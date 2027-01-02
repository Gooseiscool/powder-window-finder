import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.js';
import { getCurrentPacificIsoHour } from '../src/feeds/openMeteo.js';

function parseIsoHourAsPseudoUtcMs(isoHour) {
  const m = String(isoHour || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2})/);
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]));
}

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
  assert.match(html, /id="theme-segmented"/);
  assert.match(html, /data-theme-mode="light"/);
  assert.match(html, /data-theme-mode="dark"/);
  assert.doesNotMatch(html, /<html[^>]*class="[^"]*\bdark\b/);

  const jsRes = await fetch(`${baseUrl}/app.js?v=5`);
  assert.equal(jsRes.status, 200);
  assert.match(jsRes.headers.get('content-type') || '', /javascript/);

  const cssRes = await fetch(`${baseUrl}/styles.css?v=5`);
  assert.equal(cssRes.status, 200);
  assert.match(cssRes.headers.get('content-type') || '', /text\/css/);

  const missRes = await fetch(`${baseUrl}/does-not-exist`);
  assert.equal(missRes.status, 404);

  const dashRes = await fetch(`${baseUrl}/api/dashboard`, { signal: AbortSignal.timeout(20_000) });
  assert.equal(dashRes.status, 200);
  const data = await dashRes.json();
  const nowPacificIso = getCurrentPacificIsoHour();
  const nowPacificMs = parseIsoHourAsPseudoUtcMs(nowPacificIso);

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
    assert.ok(Array.isArray(r.forecast?.windDirDeg), `Expected forecast.windDirDeg array for ${r.name}`);
    assert.equal(r.forecast.windDirDeg.length, 72, `Expected 72 windDirDeg entries for ${r.name}`);
    for (const deg of r.forecast.windDirDeg) {
      assert.ok(Number.isInteger(deg) && deg >= 0 && deg <= 359, `Invalid windDirDeg (${deg}) for ${r.name}`);
    }
    for (const bandKey of ['base', 'mid', 'summit']) {
      assert.equal(
        r.bandForecasts?.[bandKey]?.windDirDeg?.length,
        72,
        `Expected 72 ${bandKey}.windDirDeg entries for ${r.name}`
      );
    }
    assert.ok(Array.isArray(r.forecast?.weatherCode));
    assert.ok(
      r.metrics.maxGustMph >= r.metrics.maxWindMph,
      `Expected maxGustMph (${r.metrics.maxGustMph}) >= maxWindMph (${r.metrics.maxWindMph}) for ${r.name}`
    );
    if (data.sources.weather === 'live') {
      const firstMs = parseIsoHourAsPseudoUtcMs(r.forecast?.rawTimes?.[0]);
      assert.ok(Number.isFinite(firstMs), `Expected valid rawTimes[0] for ${r.name}`);
      const diffHours = (firstMs - nowPacificMs) / (3600 * 1000);
      assert.ok(
        Math.abs(diffHours) <= 2,
        `Expected rawTimes[0] (${r.forecast.rawTimes[0]}) within 2h of ${nowPacificIso} for ${r.name}`
      );
    }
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
