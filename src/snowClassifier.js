/**
 * Normalize freezing level height to feet using the unit reported by Open-Meteo.
 * Avoids double-converting when `precipitation_unit=inch` already returns feet.
 */
export function normalizeFreezeFeet(val, unit = 'm') {
  if (val == null || !Number.isFinite(Number(val))) return null;
  const num = Number(val);
  const normUnit = String(unit || '').trim().toLowerCase();
  if (normUnit === 'ft' || normUnit === 'feet') {
    return Math.round(num);
  }
  return Math.round(num * 3.28084);
}

function estimateSlr(tempF, humidityPct, snowIn) {
  if (!Number.isFinite(snowIn) || snowIn < 0.2) return null;
  let ratio;
  if (tempF <= 12) ratio = 18;
  else if (tempF <= 18) ratio = 15;
  else if (tempF <= 23) ratio = 13;
  else if (tempF <= 27) ratio = 11;
  else if (tempF <= 30) ratio = 9;
  else if (tempF <= 31.5) ratio = 8;
  else ratio = 6;

  if (Number.isFinite(humidityPct)) {
    if (humidityPct < 70 && tempF < 28) ratio += 1;
    else if (humidityPct > 92 && tempF > 27) ratio -= 1;
  }
  ratio = Math.max(5, Math.min(22, Math.round(ratio)));
  return `${ratio}:1`;
}

/**
 * Classify expected snow surface / precipitation type for an elevation band.
 */
export function classifySnowCondition({
  elevFt = 4500,
  tempF = 28,
  maxTempF = tempF,
  minTempF = tempF,
  snowIn = 0,
  rainIn = 0,
  windMph = 0,
  gustMph = windMph,
  humidityPct = 80,
  freezeFt = elevFt - 300,
  priorMaxTempF = null,
  windowHours = 24
}) {
  const isShort = windowHours <= 12;
  const solidSnowThresh = isShort ? 1.0 : 3.0;
  const modSnowThresh = isShort ? 0.5 : 2.0;
  const windSnowThresh = isShort ? 0.5 : 1.5;
  const rainThresh = isShort ? 0.03 : 0.08;
  const freezeRef = Number.isFinite(freezeFt) ? freezeFt : elevFt;
  const slr = estimateSlr(tempF, humidityPct, snowIn);
  const thawCheck = Math.max(priorMaxTempF ?? -Infinity, maxTempF ?? -Infinity);

  let type, shortLabel, category, summary;

  if (
    rainIn >= rainThresh ||
    (snowIn + rainIn >= 0.1 && tempF >= 34.5 && elevFt < freezeRef - 200)
  ) {
    type = 'Rain-on-Snow';
    shortLabel = 'Rain-on-Snow';
    category = 'rain';
    summary = 'Liquid precip below freezing line; expect wet, saturated snow.';
  } else if (
    (snowIn >= 0.2 || rainIn >= 0.02) &&
    (tempF >= 32 || (elevFt < freezeRef + 150 && tempF >= 31))
  ) {
    type = 'Wet / Slushy';
    shortLabel = 'Wet / Slush';
    category = 'wet';
    summary = 'High-moisture snow near freezing; heavy turns and sticky glide.';
  } else if (
    snowIn >= windSnowThresh &&
    (windMph >= 28 || gustMph >= 42) &&
    tempF < 32
  ) {
    type = 'Wind-Scoured / Slab';
    shortLabel = 'Wind Slab';
    category = 'wind';
    summary = 'Strong ridge winds drifting new snow into stiff slabs and scoured patches.';
  } else if (
    snowIn >= windSnowThresh &&
    (windMph >= 20 || gustMph >= 34) &&
    tempF < 32
  ) {
    type = 'Wind-Affected Powder';
    shortLabel = 'Wind-Affected';
    category = 'wind';
    summary = 'Fresh snow with wind drift; sheltered trees hold softer stashes.';
  } else if (
    snowIn >= solidSnowThresh &&
    tempF <= 21 &&
    windMph < 20 &&
    rainIn < 0.02
  ) {
    type = 'Blower Powder';
    shortLabel = 'Blower Pow';
    category = 'blower';
    summary = 'Cold, low-density smoke with light winds — prime floaty turns.';
  } else if (
    snowIn >= modSnowThresh &&
    tempF <= 28 &&
    windMph < 20 &&
    rainIn < 0.02
  ) {
    type = 'Dry Powder';
    shortLabel = 'Dry Powder';
    category = 'dry';
    summary = 'Quality winter snowfall below freezing with manageable winds.';
  } else if (
    snowIn >= modSnowThresh &&
    tempF > 28 &&
    tempF < 32 &&
    rainIn < rainThresh
  ) {
    type = 'Cascade Concrete';
    shortLabel = 'Heavy / Dense';
    category = 'heavy';
    summary = 'Classic PNW higher-density storm snow — deep support, heavier feel.';
  } else if (snowIn >= 0.3 && snowIn < modSnowThresh && thawCheck >= 34 && tempF <= 29) {
    type = 'Dust on Crust';
    shortLabel = 'Dust / Crust';
    category = 'crust';
    summary = 'Light dusting over a refrozen melt-freeze layer beneath.';
  } else if (snowIn < 0.3 && thawCheck >= 34 && tempF <= 29) {
    type = 'Refrozen Crust';
    shortLabel = 'Firm Crust';
    category = 'crust';
    summary = 'Prior warmth above 34°F followed by freeze; stiff firm surface.';
  } else if (snowIn < windSnowThresh && (windMph >= 25 || gustMph >= 38)) {
    type = 'Wind-Scoured Firm';
    shortLabel = 'Wind-Scoured';
    category = 'wind';
    summary = 'High winds stripping loose surface snow leaving textured hardpack.';
  } else if (snowIn < 0.3 && rainIn < 0.02 && tempF >= 33.5) {
    type = 'Soft / Spring Snow';
    shortLabel = 'Soft / Spring';
    category = 'wet';
    summary = 'Above-freezing dry spell softening surface snow into corn/slush.';
  } else if (snowIn < 0.3 && tempF <= 24) {
    type = 'Cold Chalk / Packed';
    shortLabel = 'Cold Chalk';
    category = 'packed';
    summary = 'Dry cold air keeping groomed and off-piste surfaces crisp and chalky.';
  } else {
    type = 'Packed Powder / Firm';
    shortLabel = 'Packed Pow';
    category = 'packed';
    summary = 'Settled winter snow with dependable groomers and firm edges.';
  }

  return {
    type,
    shortLabel,
    category,
    slr,
    summary,
    metrics: {
      elevFt: Math.round(elevFt),
      tempF: Number(tempF.toFixed(1)),
      maxTempF: Number(maxTempF.toFixed(1)),
      minTempF: Number(minTempF.toFixed(1)),
      snowIn: Number(snowIn.toFixed(1)),
      rainIn: Number(rainIn.toFixed(2)),
      windMph: Number(windMph.toFixed(1)),
      gustMph: Number(gustMph.toFixed(1)),
      humidityPct: Number.isFinite(humidityPct) ? Math.round(humidityPct) : null,
      freezeFt: Math.round(freezeRef)
    }
  };
}

function summarizeSlice(elevFt, series, startIdx, endIdx, priorMaxTempF = null) {
  const len = Math.max(0, endIdx - startIdx);
  if (len === 0) {
    return classifySnowCondition({ elevFt, tempF: 28, windowHours: 1 });
  }
  const snowSlice = series.snowIn.slice(startIdx, endIdx);
  const rainSlice = (series.rainIn || []).slice(startIdx, endIdx);
  const tempSlice = series.tempF.slice(startIdx, endIdx);
  const windSlice = series.windMph.slice(startIdx, endIdx);
  const gustSlice = (series.gustMph || series.windMph).slice(startIdx, endIdx);
  const humSlice = (series.humidityPct || []).slice(startIdx, endIdx);
  const frSlice = series.freezeFt.slice(startIdx, endIdx);

  const snowIn = snowSlice.reduce((a, b) => a + b, 0);
  const rainIn = rainSlice.reduce((a, b) => a + b, 0);
  const avgTemp = tempSlice.reduce((a, b) => a + b, 0) / tempSlice.length;
  const maxTemp = Math.max(...tempSlice);
  const minTemp = Math.min(...tempSlice);
  const avgWind = windSlice.reduce((a, b) => a + b, 0) / windSlice.length;
  const maxGust = Math.max(...gustSlice);
  const avgHum = humSlice.length ? humSlice.reduce((a, b) => a + b, 0) / humSlice.length : 80;
  const avgFreeze = frSlice.reduce((a, b) => a + b, 0) / frSlice.length;

  return classifySnowCondition({
    elevFt,
    tempF: avgTemp,
    maxTempF: maxTemp,
    minTempF: minTemp,
    snowIn,
    rainIn,
    windMph: avgWind,
    gustMph: maxGust,
    humidityPct: avgHum,
    freezeFt: avgFreeze,
    priorMaxTempF,
    windowHours: len
  });
}

/**
 * Build Base, Mid-Mountain, and Summit snow-type summaries, 12h windows, and 7-day daily classifications.
 */
export function classifyElevationBands(resort, bandsForecast, dailyByBand = null) {
  const specs = [
    { key: 'base', label: 'Base', elevFt: resort.baseFt },
    { key: 'mid', label: 'Mid-Mountain', elevFt: resort.midFt },
    { key: 'summit', label: 'Summit', elevFt: resort.summitFt }
  ];

  const elevationBands = {};
  for (const spec of specs) {
    const series = bandsForecast[spec.key];
    const hours = series.snowIn.length;
    const h24 = Math.min(24, hours);
    const h72 = Math.min(72, hours);
    const next24h = summarizeSlice(spec.elevFt, series, 0, h24);
    const next72h = summarizeSlice(spec.elevFt, series, 0, h72);

    elevationBands[spec.key] = {
      label: spec.label,
      elevFt: spec.elevFt,
      snowType: next72h,
      next24h,
      next72h,
      snow24In: Number(series.snowIn.slice(0, h24).reduce((a, b) => a + b, 0).toFixed(1)),
      snow72In: Number(series.snowIn.slice(0, h72).reduce((a, b) => a + b, 0).toFixed(1)),
      rain72In: Number((series.rainIn || []).slice(0, h72).reduce((a, b) => a + b, 0).toFixed(2)),
      avgTempF: next72h.metrics.tempF,
      avgWindMph: next72h.metrics.windMph,
      maxGustMph: next72h.metrics.gustMph
    };
  }

  // 12-hour windows for Deep Dive table
  const midSeries = bandsForecast.mid;
  const totalH = Math.min(72, midSeries.times.length);
  const windows12h = [];
  for (let i = 0; i < totalH; i += 12) {
    const end = Math.min(totalH, i + 12);
    const priorMax = i >= 12 ? Math.max(...midSeries.tempF.slice(Math.max(0, i - 24), i)) : null;
    const basePrior = i >= 12 ? Math.max(...bandsForecast.base.tempF.slice(Math.max(0, i - 24), i)) : null;
    const sumPrior = i >= 12 ? Math.max(...bandsForecast.summit.tempF.slice(Math.max(0, i - 24), i)) : null;

    windows12h.push({
      startIdx: i,
      endIdx: end - 1,
      label: `${midSeries.times[i]} – ${midSeries.times[end - 1]}`,
      snowTypes: {
        base: summarizeSlice(resort.baseFt, bandsForecast.base, i, end, basePrior),
        mid: summarizeSlice(resort.midFt, bandsForecast.mid, i, end, priorMax),
        summit: summarizeSlice(resort.summitFt, bandsForecast.summit, i, end, sumPrior)
      }
    });
  }

  // Daily trip-day classifications (up to 7 days from dailyByBand, or derived from 72h hourly)
  const tripDays = [];
  if (dailyByBand?.mid?.dates?.length) {
    const count = dailyByBand.mid.dates.length;
    for (let d = 0; d < count; d++) {
      const dateStr = dailyByBand.mid.dates[d];
      const bands = {};
      for (const spec of specs) {
        const db = dailyByBand[spec.key];
        const hi = db.maxTempF[d] ?? 28;
        const lo = db.minTempF[d] ?? 18;
        const avgT = (hi + lo) / 2;
        const snowIn = db.snowIn[d] ?? 0;
        const rainIn = db.rainIn[d] ?? 0;
        const maxW = db.maxWindMph[d] ?? 10;
        const maxG = db.maxGustMph[d] ?? maxW + 6;
        const priorMax = d > 0 ? (db.maxTempF[d - 1] ?? null) : null;
        // Approximate daily freezing level from elevation + avg temp using moist lapse rate
        const estFreezeFt = Math.max(0, Math.round(spec.elevFt + ((avgT - 32) / 3.5) * 1000));
        bands[spec.key] = classifySnowCondition({
          elevFt: spec.elevFt,
          tempF: avgT,
          maxTempF: hi,
          minTempF: lo,
          snowIn,
          rainIn,
          windMph: Math.max(4, maxW * 0.65),
          gustMph: maxG,
          humidityPct: 80,
          freezeFt: estFreezeFt,
          priorMaxTempF: priorMax,
          windowHours: 24
        });
      }
      const midD = dailyByBand.mid;
      const hi = Math.round(midD.maxTempF[d] ?? 28);
      const lo = Math.round(midD.minTempF[d] ?? 18);
      const freezeFt = Math.max(0, Math.round(resort.midFt + ((((midD.maxTempF[d] ?? 28) + (midD.minTempF[d] ?? 18)) / 2 - 32) / 3.5) * 1000));
      tripDays.push({
        date: dateStr,
        highF: hi,
        lowF: lo,
        snowIn: Number((midD.snowIn[d] ?? 0).toFixed(1)),
        rainIn: Number((midD.rainIn[d] ?? 0).toFixed(2)),
        windMph: Math.round(Math.max(4, (midD.maxWindMph[d] ?? 10) * 0.65)),
        gustMph: Math.round(midD.maxGustMph[d] ?? 15),
        freezeFt,
        weatherCode: midD.weatherCode?.[d] ?? null,
        snowTypes: bands
      });
    }
  }

  return { elevationBands, windows12h, tripDays };
}
