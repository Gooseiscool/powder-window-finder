import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createServer } from '../src/server.js';
import { redactSecrets, safeFetchJson, sanitizeExternalUrl } from '../src/httpSafe.js';
import { getClientIp } from '../src/rateLimit.js';

function rawRequest(port, { method = 'GET', path = '/', headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, method, path, headers }, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks).toString('utf8')
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

function assertCompanionHeaders(headers) {
  assert.equal(headers['x-content-type-options'], 'nosniff');
  assert.equal(headers['referrer-policy'], 'no-referrer');
  assert.equal(headers['x-frame-options'], 'DENY');
  assert.match(headers['permissions-policy'] || '', /camera=\(\)/);
  assert.equal(headers['cross-origin-opener-policy'], 'same-origin-allow-popups');
  assert.equal(headers['cross-origin-resource-policy'], 'same-origin');
  assert.equal(headers['x-permitted-cross-domain-policies'], 'none');
  assert.match(headers['strict-transport-security'] || '', /max-age=31536000/);
}

test('security headers, unique per-request CSP nonces, and SRI attributes', async (t) => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const { port } = server.address();

  const r1 = await rawRequest(port, { path: '/' });
  const r2 = await rawRequest(port, { path: '/' });
  assert.equal(r1.status, 200);
  assert.equal(r2.status, 200);
  assertCompanionHeaders(r1.headers);
  assert.equal(r1.headers['cache-control'], 'no-store');

  const csp1 = r1.headers['content-security-policy'] || '';
  const csp2 = r2.headers['content-security-policy'] || '';
  const m1 = csp1.match(/'nonce-([^']+)'/);
  const m2 = csp2.match(/'nonce-([^']+)'/);
  assert.ok(m1 && m2, 'Expected CSP nonces in both HTML responses');
  assert.notEqual(m1[1], m2[1], 'Expected unique CSP nonce per request');
  assert.match(csp1, /'strict-dynamic'/);
  assert.match(csp1, /object-src 'none'/);
  assert.match(csp1, /base-uri 'none'/);
  assert.match(csp1, /frame-ancestors 'none'/);
  assert.doesNotMatch(r1.body, /__CSP_NONCE__/);

  const scriptTags = r1.body.match(/<script\b[^>]*>/gi) || [];
  assert.equal(scriptTags.length, 6, 'Expected 6 script tags in index.html');
  for (const tag of scriptTags) {
    assert.ok(
      tag.includes(`nonce="${m1[1]}"`),
      `Expected script tag to carry per-request nonce: ${tag}`
    );
  }
  assert.match(
    r1.body,
    /cdn\.jsdelivr\.net\/npm\/chart\.js@4\.4\.1\/dist\/chart\.umd\.min\.js"[^>]*integrity="sha384-[^"]+"[^>]*crossorigin="anonymous"[^>]*referrerpolicy="no-referrer"/
  );
  assert.match(
    r1.body,
    /unpkg\.com\/lucide@0\.460\.0\/dist\/umd\/lucide\.min\.js"[^>]*integrity="sha384-[^"]+"[^>]*crossorigin="anonymous"[^>]*referrerpolicy="no-referrer"/
  );

  const jsRes = await rawRequest(port, { path: '/app.js' });
  assert.equal(jsRes.status, 200);
  assertCompanionHeaders(jsRes.headers);

  const healthRes = await rawRequest(port, { path: '/health' });
  assert.equal(healthRes.status, 200);
  assertCompanionHeaders(healthRes.headers);
  assert.match(healthRes.headers['content-security-policy'] || '', /default-src 'none'/);

  const apiRes = await rawRequest(port, { path: '/api/dashboard' });
  assert.equal(apiRes.status, 200);
  assertCompanionHeaders(apiRes.headers);
  assert.match(apiRes.headers['content-security-policy'] || '', /default-src 'none'/);
});

test('input validation, path traversal guard, and malformed Host handling', async (t) => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const { port } = server.address();

  const badHost = await rawRequest(port, { path: '/health', headers: { Host: 'bad host:99999' } });
  assert.equal(badHost.status, 200);

  const tooLong = await rawRequest(port, { path: `/${'a'.repeat(2100)}` });
  assert.equal(tooLong.status, 400);

  const travRaw = await rawRequest(port, { path: '/../package.json' });
  assert.ok(travRaw.status === 400 || travRaw.status === 404);

  const travEnc = await rawRequest(port, { path: '/%2e%2e/package.json' });
  assert.ok(travEnc.status === 400 || travEnc.status === 404);

  const badRefresh = await rawRequest(port, { path: '/api/dashboard?refresh=invalid' });
  assert.equal(badRefresh.status, 400);

  const badApiParam = await rawRequest(port, { path: '/api/dashboard?foo=bar' });
  assert.equal(badApiParam.status, 400);

  const badHealthParam = await rawRequest(port, { path: '/health?foo=bar' });
  assert.equal(badHealthParam.status, 400);

  const badMethod = await rawRequest(port, { method: 'POST', path: '/api/dashboard' });
  assert.equal(badMethod.status, 405);
});

test('explicit CORS allowlist and Fetch Metadata isolation', async (t) => {
  const server = createServer({ allowedOrigins: ['https://trusted.example'] });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const { port } = server.address();

  const evilGet = await rawRequest(port, {
    path: '/health',
    headers: { Origin: 'https://evil.example' }
  });
  assert.equal(evilGet.status, 200);
  assert.equal(evilGet.headers['access-control-allow-origin'], undefined);

  const evilOpt = await rawRequest(port, {
    method: 'OPTIONS',
    path: '/api/dashboard',
    headers: { Origin: 'https://evil.example' }
  });
  assert.equal(evilOpt.status, 403);

  const goodGet = await rawRequest(port, {
    path: '/health',
    headers: { Origin: 'https://trusted.example' }
  });
  assert.equal(goodGet.status, 200);
  assert.equal(goodGet.headers['access-control-allow-origin'], 'https://trusted.example');
  assert.match(goodGet.headers['vary'] || '', /Origin/);

  const goodOpt = await rawRequest(port, {
    method: 'OPTIONS',
    path: '/api/dashboard',
    headers: { Origin: 'https://trusted.example' }
  });
  assert.equal(goodOpt.status, 204);
  assert.equal(goodOpt.headers['access-control-allow-origin'], 'https://trusted.example');

  const crossSiteApi = await rawRequest(port, {
    path: '/api/dashboard',
    headers: { 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Mode': 'cors', 'Sec-Fetch-Dest': 'empty' }
  });
  assert.equal(crossSiteApi.status, 403);

  const sameOriginApi = await rawRequest(port, {
    path: '/health',
    headers: { 'Sec-Fetch-Site': 'same-origin', 'Sec-Fetch-Mode': 'cors', 'Sec-Fetch-Dest': 'empty' }
  });
  assert.equal(sameOriginApi.status, 200);

  const crossSiteNav = await rawRequest(port, {
    path: '/',
    headers: { 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'document' }
  });
  assert.equal(crossSiteNav.status, 200);
});

test('per-IP rate limiting and proxy-safe client IP extraction', async (t) => {
  const server = createServer({
    rateLimits: {
      api: { windowMs: 60_000, max: 2 },
      refresh: { windowMs: 60_000, max: 1 },
      general: { windowMs: 60_000, max: 5 }
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const { port } = server.address();

  const a1 = await rawRequest(port, { path: '/api/dashboard' });
  const a2 = await rawRequest(port, { path: '/api/dashboard' });
  const a3 = await rawRequest(port, { path: '/api/dashboard' });
  assert.equal(a1.status, 200);
  assert.equal(a2.status, 200);
  assert.equal(a3.status, 429);
  assert.ok(Number(a3.headers['retry-after']) >= 1);

  assert.equal(
    getClientIp(
      { headers: { 'x-forwarded-for': '203.0.113.1, 198.51.100.7' }, socket: { remoteAddress: '10.0.0.1' } },
      { trustProxy: true }
    ),
    '198.51.100.7'
  );
  assert.equal(
    getClientIp(
      { headers: { 'x-forwarded-for': '203.0.113.1' }, socket: { remoteAddress: '10.0.0.1' } },
      { trustProxy: false }
    ),
    '10.0.0.1'
  );
});

test('safeFetchJson SSRF guard, redirect error, byte limit, and redactSecrets', async () => {
  const blockedUrls = [
    'http://api.open-meteo.com/v1/forecast',
    'https://169.254.169.254/computeMetadata/v1/',
    'https://metadata.google.internal/computeMetadata/v1/',
    'https://evil.example/data.json',
    'https://user:pass@api.open-meteo.com/v1/forecast',
    'https://api.open-meteo.com:8443/v1/forecast'
  ];
  for (const url of blockedUrls) {
    await assert.rejects(() => safeFetchJson(url), /Blocked outbound request/);
  }

  let capturedInit = null;
  const okData = await safeFetchJson('https://api.open-meteo.com/v1/forecast', {
    fetchImpl: async (_url, init) => {
      capturedInit = init;
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      });
    }
  });
  assert.deepEqual(okData, { ok: true });
  assert.equal(capturedInit.redirect, 'error');

  await assert.rejects(
    () =>
      safeFetchJson('https://api.open-meteo.com/v1/forecast', {
        maxBytes: 10,
        fetchImpl: async () => {
          const stream = new ReadableStream({
            start(controller) {
              controller.enqueue(new Uint8Array(8).fill(65));
              controller.enqueue(new Uint8Array(8).fill(66));
              controller.close();
            }
          });
          return new Response(stream, { status: 200 });
        }
      }),
    /exceeded 10 byte limit/
  );

  assert.equal(
    redactSecrets('https://wsdot.wa.gov/api?AccessCode=super-secret-123&foo=bar'),
    'https://wsdot.wa.gov/api?AccessCode=[REDACTED]&foo=bar'
  );
  assert.equal(
    redactSecrets('https://example.com/?api_key=abc123&token=xyz789'),
    'https://example.com/?api_key=[REDACTED]&token=[REDACTED]'
  );
});

test('sanitizeExternalUrl enforces https and host allowlist', () => {
  const hosts = new Set(['nwac.us', 'www.nwac.us']);
  const fb = 'https://nwac.us/forecasts/avalanche';
  assert.equal(sanitizeExternalUrl('javascript:alert(1)', hosts, fb), fb);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>', hosts, fb), fb);
  assert.equal(sanitizeExternalUrl('http://nwac.us/forecasts/avalanche', hosts, fb), fb);
  assert.equal(sanitizeExternalUrl('https://evil.example/nwac', hosts, fb), fb);
  assert.equal(sanitizeExternalUrl('https://user:pass@nwac.us/', hosts, fb), fb);
  assert.equal(
    sanitizeExternalUrl('https://nwac.us/forecasts/avalanche/stevens-pass', hosts, fb),
    'https://nwac.us/forecasts/avalanche/stevens-pass'
  );
});
