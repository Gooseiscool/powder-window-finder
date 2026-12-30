import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.js';

test('HTTP server serves static assets, /health, and live /api/dashboard', async (t) => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const healthRes = await fetch(`${baseUrl}/health`);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.status, 'ok');

  const htmlRes = await fetch(`${baseUrl}/`);
  assert.equal(htmlRes.status, 200);
  assert.match(htmlRes.headers.get('content-type') || '', /text\/html/);
  const html = await htmlRes.text();
  assert.match(html, /PNW Backcountry Avy/);

  const jsRes = await fetch(`${baseUrl}/app.js`);
  assert.equal(jsRes.status, 200);
  assert.match(jsRes.headers.get('content-type') || '', /javascript/);

  const cssRes = await fetch(`${baseUrl}/styles.css`);
  assert.equal(cssRes.status, 200);
  assert.match(cssRes.headers.get('content-type') || '', /text\/css/);

  const missRes = await fetch(`${baseUrl}/does-not-exist`);
  assert.equal(missRes.status, 404);

  const dashRes = await fetch(`${baseUrl}/api/dashboard`, { signal: AbortSignal.timeout(20_000) });
  assert.equal(dashRes.status, 200);
  const data = await dashRes.json();

  assert.equal(data.resorts.length, 8);
  assert.ok(data.sources);
  for (const r of data.resorts) {
    assert.ok(r.elevationBands?.base?.snowType?.type);
    assert.ok(r.elevationBands?.mid?.snowType?.type);
    assert.ok(r.elevationBands?.summit?.snowType?.type);
    assert.equal(r.snowTimeline72h?.blocks?.length, 12);
    assert.ok(r.snowTimeline72h?.bestWindow);
    assert.ok(Array.isArray(r.snowTimeline72h?.keyTransitions));
    assert.equal(typeof r.snowTimeline72h.blocks[0].dateIso, 'string');
    assert.equal(r.bandForecasts?.base?.tempF?.length, 72);
    assert.equal(r.bandForecasts?.mid?.tempF?.length, 72);
    assert.equal(r.bandForecasts?.summit?.tempF?.length, 72);
    assert.ok(Array.isArray(r.forecast?.weatherCode));
    for (const blk of r.snowTimeline72h.blocks) {
      assert.ok(blk.bands?.base?.type);
      assert.ok(blk.bands?.mid?.type);
      assert.ok(blk.bands?.summit?.type);
    }
    assert.ok(
      r.metrics.avgFreezeFt >= 0 && r.metrics.avgFreezeFt < 12000,
      `Expected realistic freezing level for ${r.name}, got ${r.metrics.avgFreezeFt} ft`
    );
  }
});
