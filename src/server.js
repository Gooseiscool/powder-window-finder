import crypto from 'node:crypto';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDashboardData, getHealthSnapshot } from './aggregator.js';
import { redactSecrets } from './httpSafe.js';
import { createRateLimiter, getClientIp } from './rateLimit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const STATIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/app.js', { file: 'app.js', type: 'text/javascript; charset=utf-8' }],
  ['/styles.css', { file: 'styles.css', type: 'text/css; charset=utf-8' }]
]);

const API_CSP = "default-src 'none'; frame-ancestors 'none'";
const VARY_HEADER = 'Origin, Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site';

function parseAllowedOrigins(input) {
  const rawList = input === undefined
    ? String(process.env.ALLOWED_ORIGINS || '').split(',')
    : Array.isArray(input)
      ? input
      : input instanceof Set
        ? [...input]
        : String(input || '').split(',');

  const out = new Set();
  for (const item of rawList) {
    const trimmed = String(item || '').trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        out.add(parsed.origin);
      }
    } catch {
      // Ignore malformed origins in config
    }
  }
  return out;
}

function setSecurityHeaders(res, { csp = null } = {}) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (csp) {
    res.setHeader('Content-Security-Policy', csp);
  }
}

function buildHtmlCsp(nonce) {
  return [
    "default-src 'self'",
    `script-src 'nonce-${nonce}' 'strict-dynamic' 'report-sample'`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join('; ');
}

function sendJson(res, statusCode, payload, cacheControl = 'no-store', isHead = false) {
  setSecurityHeaders(res, { csp: API_CSP });
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl
  });
  if (isHead) {
    res.end();
    return;
  }
  res.end(JSON.stringify(payload));
}

export function createServer({ allowedOrigins, rateLimits, trustProxy } = {}) {
  const originAllowlist = parseAllowedOrigins(allowedOrigins);
  const refreshLimiter = createRateLimiter({
    windowMs: rateLimits?.refresh?.windowMs ?? 60_000,
    max: rateLimits?.refresh?.max ?? 6
  });
  const apiLimiter = createRateLimiter({
    windowMs: rateLimits?.api?.windowMs ?? 60_000,
    max: rateLimits?.api?.max ?? 60
  });
  const generalLimiter = createRateLimiter({
    windowMs: rateLimits?.general?.windowMs ?? 60_000,
    max: rateLimits?.general?.max ?? 180
  });

  const server = http.createServer(async (req, res) => {
    const isHead = req.method === 'HEAD';
    try {
      const rawUrl = req.url;
      if (
        typeof rawUrl !== 'string' ||
        rawUrl.length > 2048 ||
        rawUrl.includes('\0') ||
        /%00|%2e%2e/i.test(rawUrl)
      ) {
        sendJson(res, 400, { error: 'Bad request' }, 'no-store', isHead);
        return;
      }

      let reqUrl;
      try {
        reqUrl = new URL(rawUrl || '/', 'http://localhost');
      } catch {
        sendJson(res, 400, { error: 'Bad request' }, 'no-store', isHead);
        return;
      }

      const pathname = reqUrl.pathname;
      let decodedPathname;
      try {
        decodedPathname = decodeURIComponent(pathname);
      } catch {
        sendJson(res, 400, { error: 'Bad request' }, 'no-store', isHead);
        return;
      }
      if (pathname.includes('..') || decodedPathname.includes('..') || decodedPathname.includes('\0')) {
        sendJson(res, 400, { error: 'Bad request' }, 'no-store', isHead);
        return;
      }

      const isApiOrHealth = pathname === '/health' || pathname.startsWith('/api/');
      if (isApiOrHealth) {
        res.setHeader('Vary', VARY_HEADER);
      }

      const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
      const isAllowedOrigin = Boolean(origin && originAllowlist.has(origin));

      if (req.method === 'OPTIONS') {
        setSecurityHeaders(res, { csp: API_CSP });
        if (isAllowedOrigin) {
          res.setHeader('Access-Control-Allow-Origin', origin);
          res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
          res.setHeader('Access-Control-Max-Age', '600');
          res.writeHead(204);
          res.end();
        } else {
          sendJson(res, 403, { error: 'Forbidden' }, 'no-store', false);
        }
        return;
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendJson(res, 405, { error: 'Method not allowed' }, 'no-store', isHead);
        return;
      }

      if (isAllowedOrigin) {
        res.setHeader('Access-Control-Allow-Origin', origin);
      }

      const site = typeof req.headers['sec-fetch-site'] === 'string' ? req.headers['sec-fetch-site'] : '';
      const mode = typeof req.headers['sec-fetch-mode'] === 'string' ? req.headers['sec-fetch-mode'] : '';
      const dest = typeof req.headers['sec-fetch-dest'] === 'string' ? req.headers['sec-fetch-dest'] : '';
      if (site && site !== 'same-origin' && site !== 'none') {
        const isSafeTopNav =
          site === 'cross-site' &&
          mode === 'navigate' &&
          req.method === 'GET' &&
          !['object', 'embed'].includes(dest) &&
          (pathname === '/' || pathname === '/index.html');
        if (!isAllowedOrigin && !isSafeTopNav) {
          sendJson(res, 403, { error: 'Forbidden' }, 'no-store', isHead);
          return;
        }
      }

      const clientIp = getClientIp(req, { trustProxy });
      let rlResult;
      if (pathname === '/api/dashboard' && reqUrl.searchParams.get('refresh') === '1') {
        const apiRes = apiLimiter.check(clientIp);
        if (!apiRes.allowed) {
          rlResult = apiRes;
        } else {
          const refreshRes = refreshLimiter.check(clientIp);
          rlResult = !refreshRes.allowed
            ? refreshRes
            : (refreshRes.remaining < apiRes.remaining ? refreshRes : apiRes);
        }
      } else if (pathname === '/api/dashboard') {
        rlResult = apiLimiter.check(clientIp);
      } else {
        rlResult = generalLimiter.check(clientIp);
      }

      res.setHeader('X-RateLimit-Limit', String(rlResult.limit));
      res.setHeader('X-RateLimit-Remaining', String(rlResult.remaining));
      if (!rlResult.allowed) {
        res.setHeader('Retry-After', String(rlResult.retryAfterSec));
        sendJson(res, 429, { error: 'Too many requests' }, 'no-store', isHead);
        return;
      }

      if (pathname === '/health') {
        if ([...reqUrl.searchParams.keys()].length > 0) {
          sendJson(res, 400, { error: 'Invalid query parameters' }, 'no-store', isHead);
          return;
        }
        sendJson(res, 200, getHealthSnapshot(), 'no-store', isHead);
        return;
      }

      if (pathname === '/api/dashboard') {
        const keys = [...reqUrl.searchParams.keys()];
        const refreshVal = reqUrl.searchParams.get('refresh');
        if (
          keys.some(k => k !== 'refresh') ||
          reqUrl.searchParams.getAll('refresh').length > 1 ||
          (refreshVal !== null && refreshVal !== '0' && refreshVal !== '1')
        ) {
          sendJson(res, 400, { error: 'Invalid query parameters' }, 'no-store', isHead);
          return;
        }
        const forceRefresh = refreshVal === '1';
        const payload = await getDashboardData({ forceRefresh });
        sendJson(res, 200, payload, forceRefresh ? 'no-store' : 'public, max-age=60', isHead);
        return;
      }

      const staticEntry = STATIC_FILES.get(pathname);
      if (staticEntry) {
        const fullPath = path.resolve(PUBLIC_DIR, staticEntry.file);
        if (!fullPath.startsWith(PUBLIC_DIR + path.sep)) {
          sendJson(res, 403, { error: 'Forbidden' }, 'no-store', isHead);
          return;
        }

        if (staticEntry.file === 'index.html') {
          const nonce = crypto.randomBytes(16).toString('base64');
          const html = (await fs.readFile(fullPath, 'utf8')).replaceAll('__CSP_NONCE__', nonce);
          setSecurityHeaders(res, { csp: buildHtmlCsp(nonce) });
          res.writeHead(200, {
            'Content-Type': staticEntry.type,
            'Cache-Control': 'no-store'
          });
          if (isHead) {
            res.end();
          } else {
            res.end(html);
          }
          return;
        }

        const body = await fs.readFile(fullPath);
        setSecurityHeaders(res);
        res.writeHead(200, {
          'Content-Type': staticEntry.type,
          'Cache-Control': 'public, max-age=300'
        });
        if (isHead) {
          res.end();
        } else {
          res.end(body);
        }
        return;
      }

      sendJson(res, 404, { error: 'Not found' }, 'no-store', isHead);
    } catch (err) {
      console.error('[server] unhandled error:', redactSecrets(err?.message || 'unknown error'));
      sendJson(res, 500, { error: 'Internal server error' }, 'no-store', isHead);
    }
  });

  server.requestTimeout = 15_000;
  server.headersTimeout = 10_000;
  server.keepAliveTimeout = 5_000;
  server.maxHeadersCount = 64;

  return server;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`Powder Window Finder listening on http://${host}:${port}`);
  });
}
