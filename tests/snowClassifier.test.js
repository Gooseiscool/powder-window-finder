import test from 'node:test';
import assert from 'node:assert/strict';
import { classifySnowCondition, normalizeFreezeFeet } from '../src/snowClassifier.js';
import { normalizePassName } from '../src/feeds/wsdot.js';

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
