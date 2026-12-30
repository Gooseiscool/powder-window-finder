import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDashboardData, getHealthSnapshot } from './aggregator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const STATIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/app.js', { file: 'app.js', type: 'text/javascript; charset=utf-8' }],
  ['/styles.css', { file: 'styles.css', type: 'text/css; charset=utf-8' }]
]);

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
}

function sendJson(res, statusCode, payload, cacheControl = 'no-store') {
  setSecurityHeaders(res);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl
  });
  res.end(JSON.stringify(payload));
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const pathname = reqUrl.pathname;

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
      }

      if (pathname === '/health') {
        sendJson(res, 200, getHealthSnapshot());
        return;
      }

      if (pathname === '/api/dashboard') {
        const forceRefresh = reqUrl.searchParams.get('refresh') === '1';
        const payload = await getDashboardData({ forceRefresh });
        sendJson(res, 200, payload, forceRefresh ? 'no-store' : 'public, max-age=60');
        return;
      }

      const staticEntry = STATIC_FILES.get(pathname);
      if (staticEntry) {
        const fullPath = path.join(PUBLIC_DIR, staticEntry.file);
        const body = await fs.readFile(fullPath);
        setSecurityHeaders(res);
        res.writeHead(200, {
          'Content-Type': staticEntry.type,
          'Cache-Control': staticEntry.file === 'index.html' ? 'no-cache' : 'public, max-age=300'
        });
        if (req.method === 'HEAD') {
          res.end();
        } else {
          res.end(body);
        }
        return;
      }

      sendJson(res, 404, { error: 'Not found' });
    } catch (err) {
      console.error('[server] unhandled error:', err);
      sendJson(res, 500, { error: 'Internal server error' });
    }
  });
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
