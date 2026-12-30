import test from 'node:test';
import assert from 'node:assert/strict';
import { classifySnowCondition, normalizeFreezeFeet, simulateSnowConditions72h } from '../src/snowClassifier.js';
import { normalizePassName } from '../src/feeds/wsdot.js';
import { getCurrentPacificIsoHour, findForecastStartIndex } from '../src/feeds/openMeteo.js';

function makeTimes72() {
  const days = ['Wed', 'Thu', 'Fri', 'Sat'];
  const times = [];
  for (let i = 0; i < 72; i++) {
    const d = days[Math.floor((6 + i) / 24) % days.length];
    const h24 = (6 + i) % 24;
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    times.push(`${d} ${h12}${h24 >= 12 ? 'p' : 'a'}`);
  }
  return times;
}

function makeBandSeries(blockSpecs) {
  const times = makeTimes72();
  const snowIn = [];
  const rainIn = [];
  const tempF = [];
  const windMph = [];
  const gustMph = [];
  const humidityPct = [];
  const freezeFt = [];

  for (let b = 0; b < 12; b++) {
    const spec = blockSpecs[b] || blockSpecs[blockSpecs.length - 1];
    for (let h = 0; h < 6; h++) {
      snowIn.push((spec.snowIn ?? 0) / 6);
      rainIn.push((spec.rainIn ?? 0) / 6);
      tempF.push(spec.tempF ?? 24);
      windMph.push(spec.windMph ?? 8);
      gustMph.push(spec.gustMph ?? (spec.windMph ?? 8) + 5);
      humidityPct.push(spec.humidityPct ?? 80);
      freezeFt.push(spec.freezeFt ?? 3000);
    }
  }
  return { times, snowIn, rainIn, tempF, windMph, gustMph, humidityPct, freezeFt };
}

test('normalizeFreezeFeet avoids double-converting feet', () => {
  assert.equal(normalizeFreezeFeet(4330.7, 'ft'), 4331);
  assert.equal(normalizeFreezeFeet(4330.7, 'feet'), 4331);
  assert.equal(normalizeFreezeFeet(1000, 'm'), 3281);
  assert.equal(normalizeFreezeFeet(null, 'ft'), null);
});

test('normalizePassName collapses whitespace and lowercases', () => {
  assert.equal(normalizePassName('White Pass  US 12'), 'white pass us 12');
  assert.equal(normalizePassName('  Stevens Pass US 2 '), 'stevens pass us 2');
});

test('classifySnowCondition classifies Blower Powder', () => {
  const res = classifySnowCondition({
    elevFt: 5500, tempF: 17, snowIn: 8, rainIn: 0, windMph: 8, gustMph: 14, humidityPct: 68, freezeFt: 2500, windowHours: 24
  });
  assert.equal(res.type, 'Blower Powder');
  assert.equal(res.category, 'blower');
  assert.ok(res.slr);
});

test('classifySnowCondition classifies Dry Powder', () => {
  const res = classifySnowCondition({
    elevFt: 5000, tempF: 25, snowIn: 6, rainIn: 0, windMph: 12, gustMph: 18, humidityPct: 78, freezeFt: 3200, windowHours: 24
  });
  assert.equal(res.type, 'Dry Powder');
  assert.equal(res.category, 'dry');
});

test('classifySnowCondition classifies Cascade Concrete', () => {
  const res = classifySnowCondition({
    elevFt: 4200, tempF: 30, snowIn: 9, rainIn: 0.01, windMph: 10, gustMph: 16, humidityPct: 90, freezeFt: 4500, windowHours: 24
  });
  assert.equal(res.type, 'Cascade Concrete');
  assert.equal(res.category, 'heavy');
});

test('classifySnowCondition classifies Wind-Affected Powder and Wind-Scoured / Slab', () => {
  const affected = classifySnowCondition({
    elevFt: 5800, tempF: 24, snowIn: 5, rainIn: 0, windMph: 22, gustMph: 32, humidityPct: 80, freezeFt: 3500, windowHours: 24
  });
  assert.equal(affected.type, 'Wind-Affected Powder');

  const slab = classifySnowCondition({
    elevFt: 6500, tempF: 20, snowIn: 6, rainIn: 0, windMph: 31, gustMph: 45, humidityPct: 75, freezeFt: 3000, windowHours: 24
  });
  assert.equal(slab.type, 'Wind-Scoured / Slab');
});

test('classifySnowCondition classifies Wet / Slushy and Rain-on-Snow', () => {
  const wet = classifySnowCondition({
    elevFt: 3500, tempF: 32.5, snowIn: 2.5, rainIn: 0.04, windMph: 10, gustMph: 16, humidityPct: 95, freezeFt: 4000, windowHours: 24
  });
  assert.equal(wet.type, 'Wet / Slushy');

  const rain = classifySnowCondition({
    elevFt: 3000, tempF: 37, snowIn: 0.2, rainIn: 0.35, windMph: 15, gustMph: 24, humidityPct: 96, freezeFt: 5200, windowHours: 24
  });
  assert.equal(rain.type, 'Rain-on-Snow');
});

test('classifySnowCondition classifies Dust on Crust, Refrozen Crust, and Packed Powder', () => {
  const dust = classifySnowCondition({
    elevFt: 4800, tempF: 25, maxTempF: 27, snowIn: 1.0, rainIn: 0, windMph: 6, gustMph: 10, freezeFt: 3200, priorMaxTempF: 37, windowHours: 24
  });
  assert.equal(dust.type, 'Dust on Crust');

  const crust = classifySnowCondition({
    elevFt: 4800, tempF: 24, maxTempF: 27, snowIn: 0.0, rainIn: 0, windMph: 6, gustMph: 10, freezeFt: 3200, priorMaxTempF: 38, windowHours: 24
  });
  assert.equal(crust.type, 'Refrozen Crust');

  const packed = classifySnowCondition({
    elevFt: 5200, tempF: 26, maxTempF: 28, snowIn: 0.1, rainIn: 0, windMph: 8, gustMph: 12, freezeFt: 3200, priorMaxTempF: 29, windowHours: 24
  });
  assert.equal(packed.type, 'Packed Powder / Firm');
});

test('simulateSnowConditions72h tracks rain -> refrozen crust -> dust on crust', () => {
  const resort = { baseFt: 4000, midFt: 5000, summitFt: 6000 };
  const series = makeBandSeries([
    { rainIn: 0.4, snowIn: 0, tempF: 37, windMph: 8, gustMph: 14, freezeFt: 6800 },
    { rainIn: 0, snowIn: 0, tempF: 24, windMph: 6, gustMph: 10, freezeFt: 2500 },
    { rainIn: 0, snowIn: 0.5, tempF: 24, windMph: 6, gustMph: 10, freezeFt: 2500 },
    { rainIn: 0, snowIn: 0, tempF: 24, windMph: 6, gustMph: 10, freezeFt: 2500 }
  ]);

  const tl = simulateSnowConditions72h(resort, { base: series, mid: series, summit: series });
  assert.equal(tl.blocks.length, 12);
  assert.ok(tl.bestWindow);
  assert.ok(Array.isArray(tl.keyTransitions));
  assert.equal(tl.blocks[0].bands.mid.type, 'Rain-on-Snow');
  assert.equal(tl.blocks[1].bands.mid.type, 'Refrozen Crust');
  assert.ok(tl.blocks[1].bands.mid.transitionNote);
  assert.equal(tl.blocks[2].bands.mid.type, 'Dust on Crust');
});

test('simulateSnowConditions72h preserves powder and tracks wind-packing', () => {
  const resort = { baseFt: 4000, midFt: 5000, summitFt: 6000 };
  const preservedSeries = makeBandSeries([
    { snowIn: 5.0, tempF: 24, windMph: 6, gustMph: 10, freezeFt: 2200 },
    { snowIn: 0, tempF: 24, windMph: 6, gustMph: 10, freezeFt: 2200 }
  ]);
  const tlPow = simulateSnowConditions72h(resort, { base: preservedSeries, mid: preservedSeries, summit: preservedSeries });
  assert.equal(tlPow.blocks[0].bands.mid.type, 'Dry Powder');
  assert.equal(tlPow.blocks[1].bands.mid.type, 'Preserved Powder');
  assert.equal(tlPow.blocks[1].bands.mid.category, 'fresh');
  assert.ok(tlPow.bestWindow);

  const windSeries = makeBandSeries([
    { snowIn: 3.0, tempF: 22, windMph: 8, gustMph: 14, freezeFt: 2400 },
    { snowIn: 0, tempF: 22, windMph: 24, gustMph: 45, freezeFt: 2400 },
    { snowIn: 0, tempF: 22, windMph: 10, gustMph: 16, freezeFt: 2400 }
  ]);
  const tlWind = simulateSnowConditions72h(resort, { base: windSeries, mid: windSeries, summit: windSeries });
  assert.equal(tlWind.blocks[1].bands.mid.type, 'Wind-Scoured / Slab');
  assert.equal(tlWind.blocks[2].bands.mid.type, 'Wind-Packed / Scoured');
});

test('getCurrentPacificIsoHour formats PST and PDT correctly', () => {
  assert.equal(getCurrentPacificIsoHour(new Date('2026-12-30T06:35:00Z')), '2026-12-29T22:00');
  assert.equal(getCurrentPacificIsoHour(new Date('2026-07-15T18:45:00Z')), '2026-07-15T11:00');
});

test('findForecastStartIndex matches exact hour, clamps near end, and handles empty array', () => {
  const times = [];
  const base = Date.UTC(2026, 11, 29, 0);
  for (let i = 0; i < 168; i++) {
    const d = new Date(base + i * 3600 * 1000);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    const hh = String(d.getUTCHours()).padStart(2, '0');
    times.push(`${yyyy}-${mm}-${dd}T${hh}:00`);
  }
  assert.equal(findForecastStartIndex(times, times[22], 72), 22);
  assert.equal(findForecastStartIndex(times, times[150], 72), 96);
  assert.equal(findForecastStartIndex([], '2026-12-29T22:00', 72), 0);
});

test('simulateSnowConditions72h uses 6-hour block midpoint for isDaylight', () => {
  const resort = { baseFt: 4000, midFt: 5000, summitFt: 6000 };
  const makeTimesFromHour = (startHr) => {
    const days = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const times = [];
    for (let i = 0; i < 72; i++) {
      const d = days[Math.floor((startHr + i) / 24) % days.length];
      const h24 = (startHr + i) % 24;
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      times.push(`${d} ${h12}${h24 >= 12 ? 'p' : 'a'}`);
    }
    return times;
  };
  const seriesBase = makeBandSeries([{ snowIn: 1, tempF: 24, windMph: 8, gustMph: 14, freezeFt: 2500 }]);

  const eveningSeries = { ...seriesBase, times: makeTimesFromHour(17) };
  const tlEvening = simulateSnowConditions72h(resort, { base: eveningSeries, mid: eveningSeries, summit: eveningSeries });
  assert.equal(tlEvening.blocks[0].isDaylight, false);

  const morningSeries = { ...seriesBase, times: makeTimesFromHour(6) };
  const tlMorning = simulateSnowConditions72h(resort, { base: morningSeries, mid: morningSeries, summit: morningSeries });
  assert.equal(tlMorning.blocks[0].isDaylight, true);
});

