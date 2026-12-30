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

function percentile(arr, p) {
  if (!arr || arr.length === 0) return 0;
  const sorted = arr.toSorted((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1))));
  return sorted[idx];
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
  const classGust = len >= 24 ? percentile(gustSlice, 0.9) : maxGust;
  const avgHum = humSlice.length ? humSlice.reduce((a, b) => a + b, 0) / humSlice.length : 80;
  const avgFreeze = frSlice.reduce((a, b) => a + b, 0) / frSlice.length;

  const res = classifySnowCondition({
    elevFt,
    tempF: avgTemp,
    maxTempF: maxTemp,
    minTempF: minTemp,
    snowIn,
    rainIn,
    windMph: avgWind,
    gustMph: classGust,
    humidityPct: avgHum,
    freezeFt: avgFreeze,
    priorMaxTempF,
    windowHours: len
  });
  res.metrics.gustMph = Number(maxGust.toFixed(1));
  return res;
}

function parseBlockLabel(startLabel, endLabel) {
  const mStart = String(startLabel || '').match(/^([A-Za-z]{3})\s+(\d{1,2})([ap])$/);
  const mEnd = String(endLabel || '').match(/^([A-Za-z]{3})\s+(\d{1,2})([ap])$/);
  if (!mStart) {
    return {
      dayLabel: '',
      shortTime: `${startLabel || ''}–${endLabel || ''}`,
      rangeLabel: `${startLabel || ''} – ${endLabel || ''}`,
      isDaylight: true
    };
  }
  const dayLabel = mStart[1];
  const sNum = Number(mStart[2]);
  const sHalf = mStart[3];
  const hr24 = (sNum % 12) + (sHalf === 'p' ? 12 : 0);
  const eTime = mEnd ? `${mEnd[2]}${mEnd[3]}` : `${endLabel || ''}`;
  const midHr24 = (hr24 + 3) % 24;
  const isDaylight = midHr24 >= 7 && midHr24 < 17;
  return {
    dayLabel,
    shortTime: `${sNum}${sHalf}–${eTime}`,
    rangeLabel: `${dayLabel} ${sNum}${sHalf} – ${mEnd && mEnd[1] !== dayLabel ? `${mEnd[1]} ` : ''}${eTime}`,
    isDaylight
  };
}

function addOneHourLabel(label) {
  const m = String(label || '').match(/^([A-Za-z]{3})\s+(\d{1,2})([ap])$/);
  if (!m) return label;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayIdx = days.indexOf(m[1]);
  const hr24 = ((Number(m[2]) % 12) + (m[3] === 'p' ? 12 : 0) + 1) % 24;
  const nextDay = dayIdx >= 0 ? days[(dayIdx + (hr24 === 0 ? 1 : 0)) % 7] : m[1];
  const h12 = hr24 % 12 === 0 ? 12 : hr24 % 12;
  return `${nextDay} ${h12}${hr24 >= 12 ? 'p' : 'a'}`;
}

/**
 * Simulate 12 consecutive 6-hour blocks (0–72h) across Summit, Mid-Mountain, and Base
 * with stateful snowpack surface memory (fresh snow buffer, melt-freeze crust, wind-pack).
 */
export function simulateSnowConditions72h(resort, bandsForecast) {
  const specs = [
    { key: 'summit', label: 'Summit', elevFt: resort.summitFt },
    { key: 'mid', label: 'Mid-Mountain', elevFt: resort.midFt },
    { key: 'base', label: 'Base', elevFt: resort.baseFt }
  ];

  const midTimes = bandsForecast.mid?.times || [];
  const midRawTimes = bandsForecast.mid?.rawTimes || [];
  const totalH = Math.min(72, midTimes.length);
  const blockCount = Math.max(0, Math.ceil(totalH / 6));

  const mem = {
    summit: { freshSnowIn: 0, wetSurface: false, crustLayer: false, windPacked: false, priorMaxTemp: null },
    mid: { freshSnowIn: 0, wetSurface: false, crustLayer: false, windPacked: false, priorMaxTemp: null },
    base: { freshSnowIn: 0, wetSurface: false, crustLayer: false, windPacked: false, priorMaxTemp: null }
  };

  const blocks = [];
  let bestWindow = null;

  for (let b = 0; b < blockCount; b++) {
    const startHour = b * 6;
    const endHour = Math.min(totalH, startHour + 6);
    const startLbl = midTimes[startHour];
    const endLbl = endHour < midTimes.length ? midTimes[endHour] : addOneHourLabel(midTimes[endHour - 1]);
    const meta = parseBlockLabel(startLbl, endLbl);

    const bandResults = {};
    for (const spec of specs) {
      const series = bandsForecast[spec.key];
      const st = mem[spec.key];
      const snowSlice = series.snowIn.slice(startHour, endHour);
      const rainSlice = (series.rainIn || []).slice(startHour, endHour);
      const tempSlice = series.tempF.slice(startHour, endHour);
      const windSlice = series.windMph.slice(startHour, endHour);
      const gustSlice = (series.gustMph || series.windMph).slice(startHour, endHour);
      const humSlice = (series.humidityPct || []).slice(startHour, endHour);
      const frSlice = series.freezeFt.slice(startHour, endHour);

      const blockSnowIn = snowSlice.reduce((a, v) => a + v, 0);
      const rainIn = rainSlice.reduce((a, v) => a + v, 0);
      const avgTemp = tempSlice.reduce((a, v) => a + v, 0) / Math.max(1, tempSlice.length);
      const maxTemp = tempSlice.length ? Math.max(...tempSlice) : avgTemp;
      const minTemp = tempSlice.length ? Math.min(...tempSlice) : avgTemp;
      const avgWind = windSlice.reduce((a, v) => a + v, 0) / Math.max(1, windSlice.length);
      const maxGust = gustSlice.length ? Math.max(...gustSlice) : avgWind;
      const avgHum = humSlice.length ? humSlice.reduce((a, v) => a + v, 0) / humSlice.length : 80;
      const avgFreeze = frSlice.reduce((a, v) => a + v, 0) / Math.max(1, frSlice.length);

      const prevWet = st.wetSurface;
      const hadCrust = st.crustLayer;
      const prevPriorMax = st.priorMaxTemp;

      // 1) Update cumulative fresh snow buffer
      if (rainIn >= 0.05 || maxTemp >= 35) {
        st.freshSnowIn = 0;
      } else {
        let decay = 0.25;
        if (avgTemp <= 28.5) decay = 0.90;
        else if (avgTemp < 32) decay = 0.78;
        else if (avgTemp < 34) decay = 0.45;
        st.freshSnowIn = st.freshSnowIn * decay + (avgTemp < 32 ? blockSnowIn : 0);
      }

      // 2) Update melt/freeze wet & crust memory
      const nowWet =
        rainIn >= 0.04 ||
        (maxTemp >= 34.5 && avgTemp >= 32.5) ||
        (blockSnowIn >= 0.3 && avgTemp >= 32.2);
      if (nowWet) {
        st.wetSurface = true;
      } else if (avgTemp <= 30) {
        st.wetSurface = false;
      }

      let formedCrust = false;
      if ((prevWet && avgTemp <= 30) || (minTemp <= 28.5 && prevPriorMax !== null && prevPriorMax >= 34.5)) {
        if (!st.crustLayer) formedCrust = true;
        st.crustLayer = true;
      }
      let buriedCrust = false;
      if (st.crustLayer && st.freshSnowIn >= 4.0) {
        st.crustLayer = false;
        buriedCrust = true;
      } else if (st.crustLayer && avgTemp >= 34) {
        st.crustLayer = false;
      }

      // 3) Update wind-pack memory
      if ((avgWind >= 22 || maxGust >= 36) && st.freshSnowIn >= 0.8) {
        st.windPacked = true;
      } else if (blockSnowIn >= 2.0 && avgWind < 16 && maxGust < 28) {
        st.windPacked = false;
      }

      const fresh = Number(st.freshSnowIn.toFixed(1));
      const slr = estimateSlr(avgTemp, avgHum, blockSnowIn);

      let type, shortLabel, category, qualityScore, summary;
      let transitionNote = null;

      if (rainIn >= 0.03 || (blockSnowIn + rainIn >= 0.1 && avgTemp >= 34.5 && spec.elevFt < avgFreeze - 200)) {
        type = 'Rain-on-Snow';
        shortLabel = 'Rain-on-Snow';
        category = 'rain';
        qualityScore = 12;
        summary = 'Liquid precip below freezing line; wet, saturated surface.';
        transitionNote = 'Rain washes out fresh powder buffer';
      } else if ((blockSnowIn >= 0.2 || rainIn >= 0.02) && (avgTemp >= 32 || (spec.elevFt < avgFreeze + 150 && avgTemp >= 31))) {
        type = 'Wet / Slushy';
        shortLabel = 'Wet / Slush';
        category = 'wet';
        qualityScore = 32;
        summary = 'High-moisture snow near freezing; heavy, sticky turns.';
        transitionNote = 'Warming surface — may refreeze into crust overnight';
      } else if ((blockSnowIn >= 0.5 || fresh >= 1.5) && (avgWind >= 26 || maxGust >= 42) && avgTemp < 32) {
        type = 'Wind-Scoured / Slab';
        shortLabel = 'Wind Slab';
        category = 'wind';
        qualityScore = 38;
        summary = 'Strong ridge winds drifting new snow into stiff slabs and scoured patches.';
        transitionNote = 'Wind transport stiffening soft snow';
      } else if ((blockSnowIn >= 0.5 || fresh >= 1.5) && (avgWind >= 18 || maxGust >= 34) && avgTemp < 32) {
        type = 'Wind-Affected Powder';
        shortLabel = 'Wind-Affected';
        category = 'wind';
        qualityScore = 58;
        summary = 'Fresh snow with wind drift; sheltered trees hold softer stashes.';
        if (formedCrust) transitionNote = 'Refrozen layer beneath wind-affected snow';
      } else if ((blockSnowIn >= 1.0 || (fresh >= 3.5 && !st.windPacked && !st.crustLayer)) && avgTemp <= 21 && avgWind < 18 && rainIn < 0.02) {
        type = 'Blower Powder';
        shortLabel = 'Blower Pow';
        category = 'blower';
        qualityScore = 96;
        summary = 'Cold, low-density smoke with light winds — prime floaty turns.';
        if (buriedCrust) transitionNote = 'Burying earlier crust with deep cold snow';
        else if (blockSnowIn < 1.0) transitionNote = 'Fresh snow preserved from earlier snowfall';
      } else if (blockSnowIn >= 0.6 && avgTemp <= 28 && avgWind < 18 && rainIn < 0.02) {
        type = 'Dry Powder';
        shortLabel = 'Dry Powder';
        category = 'dry';
        qualityScore = 90;
        summary = 'Quality winter snowfall below freezing with manageable winds.';
        if (buriedCrust) transitionNote = 'Burying earlier crust';
        else if (st.crustLayer) transitionNote = 'Over crust base (< 4" new cushion)';
      } else if (blockSnowIn < 0.6 && fresh >= 2.5 && !st.windPacked && !st.crustLayer && avgTemp <= 28.5 && avgWind < 18) {
        type = 'Preserved Powder';
        shortLabel = 'Preserved Pow';
        category = 'fresh';
        qualityScore = 84;
        summary = 'Cold, calm conditions preserving recent dry snow for quality turns.';
        transitionNote = 'Fresh snow preserved from earlier snowfall';
      } else if ((blockSnowIn >= 0.6 || fresh >= 2.0) && avgTemp > 28 && avgTemp < 32 && rainIn < 0.03) {
        type = 'Cascade Concrete';
        shortLabel = 'Heavy / Dense';
        category = 'heavy';
        qualityScore = 66;
        summary = 'Higher-density PNW storm snow — supportive base, heavier feel.';
        if (hadCrust && st.crustLayer) transitionNote = 'Dense snow building over earlier crust';
      } else if (st.crustLayer && fresh >= 0.3 && fresh < 4.0) {
        type = 'Dust on Crust';
        shortLabel = 'Dust / Crust';
        category = 'crust';
        qualityScore = 44;
        summary = 'Thin soft dusting over a firm refrozen melt-freeze crust.';
        transitionNote = formedCrust ? 'Refrozen after earlier thaw or rain' : 'Shallow fresh layer over firm crust';
      } else if (st.crustLayer && fresh < 0.3 && avgTemp <= 30.5) {
        type = 'Refrozen Crust';
        shortLabel = 'Firm Crust';
        category = 'crust';
        qualityScore = 26;
        summary = 'Solid melt-freeze crust after earlier warmth or rain.';
        transitionNote = 'Refrozen after earlier thaw or rain';
      } else if ((st.windPacked && fresh >= 0.5) || avgWind >= 24 || maxGust >= 38) {
        type = 'Wind-Packed / Scoured';
        shortLabel = 'Wind-Scoured';
        category = 'wind';
        qualityScore = 46;
        summary = 'Wind-stiffened snow and textured hardpack from ridge gusts.';
      } else if (avgTemp >= 33.5 && rainIn < 0.03) {
        type = 'Soft / Spring Snow';
        shortLabel = 'Soft / Spring';
        category = 'wet';
        qualityScore = 54;
        summary = 'Above-freezing dry spell softening surface snow into corn/slush.';
        transitionNote = hadCrust ? 'Softening earlier crust' : null;
      } else if (avgTemp <= 24) {
        type = 'Cold Chalk / Packed';
        shortLabel = 'Cold Chalk';
        category = 'packed';
        qualityScore = 64;
        summary = 'Dry cold air keeping groomed and off-piste surfaces crisp and chalky.';
      } else {
        type = 'Packed Powder / Firm';
        shortLabel = 'Packed Pow';
        category = 'packed';
        qualityScore = 60;
        summary = 'Settled winter snow with dependable groomers and firm edges.';
      }

      const entry = {
        type,
        shortLabel,
        category,
        slr,
        qualityScore,
        summary,
        transitionNote,
        metrics: {
          elevFt: Math.round(spec.elevFt),
          tempF: Number(avgTemp.toFixed(1)),
          snowIn: Number(blockSnowIn.toFixed(1)),
          cumulativeFreshIn: fresh,
          rainIn: Number(rainIn.toFixed(2)),
          windMph: Number(avgWind.toFixed(1)),
          gustMph: Number(maxGust.toFixed(1)),
          freezeFt: Math.round(avgFreeze)
        }
      };
      bandResults[spec.key] = entry;

      const rankScore = qualityScore + (meta.isDaylight ? 3 : 0);
      if (
        !bestWindow ||
        rankScore > bestWindow._rankScore ||
        (rankScore === bestWindow._rankScore && fresh > bestWindow.cumulativeFreshIn)
      ) {
        bestWindow = {
          blockIndex: b,
          rangeLabel: meta.rangeLabel,
          bandKey: spec.key,
          bandLabel: spec.label,
          type,
          shortLabel,
          category,
          qualityScore,
          cumulativeFreshIn: fresh,
          tempF: entry.metrics.tempF,
          windMph: entry.metrics.windMph,
          isDaylight: meta.isDaylight,
          _rankScore: rankScore
        };
      }

      st.priorMaxTemp = maxTemp;
    }

    blocks.push({
      index: b,
      startHour,
      endHour,
      dateIso: typeof midRawTimes[startHour] === 'string' ? midRawTimes[startHour].slice(0, 10) : null,
      dayLabel: meta.dayLabel,
      shortTime: meta.shortTime,
      rangeLabel: meta.rangeLabel,
      isDaylight: meta.isDaylight,
      bands: bandResults
    });
  }

  if (bestWindow) {
    delete bestWindow._rankScore;
  }

  // Extract up to 3 notable snow-evolution highlights across the 72h timeline
  const keyTransitions = [];
  const usedKinds = new Set();
  for (let b = 0; b < blocks.length && keyTransitions.length < 3; b++) {
    const blk = blocks[b];
    const prev = b > 0 ? blocks[b - 1] : null;
    for (const key of ['summit', 'mid', 'base']) {
      if (keyTransitions.length >= 3) break;
      const cur = blk.bands[key];
      const pBand = prev?.bands?.[key];
      const bandName = key === 'mid' ? 'Mid-Mtn' : key === 'summit' ? 'Summit' : 'Base';

      if (!usedKinds.has('crust') && cur.category === 'crust' && pBand && pBand.category !== 'crust') {
        keyTransitions.push(`${blk.rangeLabel}: ${bandName} turns ${cur.type} after earlier warmth/rain`);
        usedKinds.add('crust');
      } else if (!usedKinds.has('powder') && (cur.category === 'blower' || cur.category === 'dry') && (!pBand || (pBand.category !== 'blower' && pBand.category !== 'dry'))) {
        keyTransitions.push(`${blk.rangeLabel}: ${cur.type} starts at ${bandName} (${cur.metrics.snowIn}" new)`);
        usedKinds.add('powder');
      } else if (!usedKinds.has('preserved') && cur.category === 'fresh' && blk.isDaylight) {
        keyTransitions.push(`${blk.rangeLabel}: Preserved Powder daylight window at ${bandName} (${cur.metrics.cumulativeFreshIn}" fresh)`);
        usedKinds.add('preserved');
      } else if (!usedKinds.has('wind') && cur.type === 'Wind-Scoured / Slab' && (!pBand || pBand.type !== 'Wind-Scoured / Slab')) {
        keyTransitions.push(`${blk.rangeLabel}: Wind-slab gusts (${cur.metrics.gustMph} mph) hit ${bandName}`);
        usedKinds.add('wind');
      } else if (!usedKinds.has('rain') && cur.category === 'rain' && (!pBand || pBand.category !== 'rain')) {
        const rainDetail = cur.metrics.rainIn > 0 ? `${cur.metrics.rainIn}" rain` : `${cur.metrics.tempF}°F`;
        keyTransitions.push(`${blk.rangeLabel}: Rain-on-Snow impacts ${bandName} (${rainDetail})`);
        usedKinds.add('rain');
      }
    }
  }

  return { blocks, bestWindow, keyTransitions };
}

/**
 * Build Base, Mid-Mountain, and Summit snow-type summaries, 12h windows, 6h evolution timeline, and 7-day daily classifications.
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

  const snowTimeline72h = simulateSnowConditions72h(resort, bandsForecast);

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

  return { elevationBands, windows12h, snowTimeline72h, tripDays };
}
