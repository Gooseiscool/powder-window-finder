const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatPacificDate(dateObj) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(dateObj);
  const y = parts.find(p => p.type === 'year')?.value;
  const m = parts.find(p => p.type === 'month')?.value;
  const d = parts.find(p => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
}

function formatDailyLabel(isoDate) {
  const m = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return String(isoDate || '');
  const [, y, mo, d] = m;
  return `${MONTH_NAMES[Number(mo) - 1]} ${Number(d)}`;
}

function formatHourlyLabel(isoDateTime) {
  const m = String(isoDateTime || '').match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2})/);
  if (!m) return String(isoDateTime || '');
  const [, y, mo, d, hh] = m;
  const weekday = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d))).getUTCDay();
  const hr = Number(hh);
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  return `${DAY_NAMES[weekday]} ${h12}${hr >= 12 ? 'p' : 'a'}`;
}

function elementMap(stationRecord) {
  const map = new Map();
  for (const entry of stationRecord?.data || []) {
    const code = entry?.stationElement?.elementCode;
    if (code) map.set(code, Array.isArray(entry.values) ? entry.values : []);
  }
  return map;
}

function lastNonNull(values) {
  if (!Array.isArray(values)) return null;
  for (let i = values.length - 1; i >= 0; i--) {
    if (values[i] && values[i].value !== null && values[i].value !== undefined) {
      return values[i];
    }
  }
  return null;
}

function valueAtOrBefore(values, idx) {
  for (let i = Math.min(idx, values.length - 1); i >= 0; i--) {
    if (values[i] && values[i].value !== null && values[i].value !== undefined) {
      return values[i].value;
    }
  }
  return null;
}

function buildDailySeries(elems) {
  const snwd = elems.get('SNWD') || [];
  const wteq = elems.get('WTEQ') || [];
  const tobs = elems.get('TOBS') || [];
  const wteqByDate = new Map(wteq.map(v => [v.date, v]));
  const tobsByDate = new Map(tobs.map(v => [v.date, v.value]));
  const dates = [...new Set([...snwd, ...wteq, ...tobs].map(v => v.date))].toSorted();
  const snwdByDate = new Map(snwd.map(v => [v.date, v.value]));

  return dates.map(date => ({
    date,
    label: formatDailyLabel(date),
    depthIn: snwdByDate.get(date) ?? null,
    sweIn: wteqByDate.get(date)?.value ?? null,
    medianSweIn: wteqByDate.get(date)?.median ?? null,
    tempF: tobsByDate.get(date) ?? null
  }));
}

function buildHourlySeries(elems) {
  const snwd = elems.get('SNWD') || [];
  const wteq = elems.get('WTEQ') || [];
  const tobs = elems.get('TOBS') || [];
  const snwdByDate = new Map(snwd.map(v => [v.date, v.value]));
  const wteqByDate = new Map(wteq.map(v => [v.date, v.value]));
  const tobsByDate = new Map(tobs.map(v => [v.date, v.value]));
  const dates = [...new Set([...snwd, ...wteq, ...tobs].map(v => v.date))].toSorted();

  const full = dates.map(date => ({
    date,
    label: formatHourlyLabel(date),
    depthIn: snwdByDate.get(date) ?? null,
    sweIn: wteqByDate.get(date) ?? null,
    tempF: tobsByDate.get(date) ?? null
  }));

  // Downsample to ~24 evenly spaced 3-hour points (always including latest reading)
  if (full.length <= 24) return full;
  const sampled = [];
  for (let i = 0; i < full.length; i += 3) {
    sampled.push(full[i]);
  }
  const last = full.at(-1);
  if (sampled.at(-1)?.date !== last?.date) sampled.push(last);
  return sampled.slice(-25);
}

export async function fetchSnotel(resorts) {
  const triplets = resorts.map(r => r.snotel.triplet).join(',');
  const now = new Date();
  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
  const dailyParams = new URLSearchParams({
    stationTriplets: triplets,
    elements: 'SNWD,WTEQ,TOBS',
    duration: 'DAILY',
    beginDate: '-8',
    endDate: '0',
    centralTendencyType: 'MEDIAN'
  });
  const hourlyParams = new URLSearchParams({
    stationTriplets: triplets,
    elements: 'SNWD,WTEQ,TOBS',
    duration: 'HOURLY',
    beginDate: formatPacificDate(threeDaysAgo),
    endDate: formatPacificDate(now)
  });

  const base = 'https://wcc.sc.egov.usda.gov/awdbRestApi/services/v1/data';
  const [dailyRes, hourlyRes] = await Promise.all([
    fetch(`${base}?${dailyParams.toString()}`, {
      headers: { 'User-Agent': 'PowderWindowFinder/1.0' },
      signal: AbortSignal.timeout(12_000)
    }),
    fetch(`${base}?${hourlyParams.toString()}`, {
      headers: { 'User-Agent': 'PowderWindowFinder/1.0' },
      signal: AbortSignal.timeout(12_000)
    }).catch(() => null)
  ]);

  if (!dailyRes.ok) {
    throw new Error(`NRCS SNOTEL daily HTTP ${dailyRes.status}`);
  }
  const dailyRows = await dailyRes.json();
  const hourlyRows = hourlyRes?.ok ? await hourlyRes.json() : [];

  const dailyMap = new Map((Array.isArray(dailyRows) ? dailyRows : []).map(r => [r.stationTriplet, r]));
  const hourlyMap = new Map((Array.isArray(hourlyRows) ? hourlyRows : []).map(r => [r.stationTriplet, r]));

  const out = {};
  for (const resort of resorts) {
    const meta = resort.snotel;
    const dRec = dailyMap.get(meta.triplet);
    const hRec = hourlyMap.get(meta.triplet);
    const dElems = elementMap(dRec);
    const hElems = elementMap(hRec);

    const series7d = buildDailySeries(dElems);
    const series72h = buildHourlySeries(hElems);

    const dSnwd = dElems.get('SNWD') || [];
    const dWteq = dElems.get('WTEQ') || [];
    const dTobs = dElems.get('TOBS') || [];
    const hSnwd = hElems.get('SNWD') || [];
    const hWteq = hElems.get('WTEQ') || [];
    const hTobs = hElems.get('TOBS') || [];

    const latestSnwd = lastNonNull(hSnwd) || lastNonNull(dSnwd);
    const latestWteq = lastNonNull(hWteq) || lastNonNull(dWteq);
    const latestDailyWteq = lastNonNull(dWteq);
    const latestTobs = lastNonNull(hTobs) || lastNonNull(dTobs);

    const depthIn = latestSnwd ? Math.round(Number(latestSnwd.value)) : meta.snapshot.depthIn;
    const sweIn = latestWteq ? Number(Number(latestWteq.value).toFixed(1)) : meta.snapshot.sweIn;
    const medianSweIn = latestDailyWteq?.median != null ? Number(latestDailyWteq.median) : null;
    const pctMedian =
      medianSweIn && medianSweIn > 0
        ? Math.round((sweIn / medianSweIn) * 100)
        : meta.snapshot.pctMedian;
    const tempF = latestTobs ? Number(Number(latestTobs.value).toFixed(1)) : meta.snapshot.tempF;

    let delta48In = meta.snapshot.delta48In;
    if (dSnwd.length >= 3) {
      const endVal = valueAtOrBefore(dSnwd, dSnwd.length - 1);
      const prevVal = valueAtOrBefore(dSnwd, dSnwd.length - 3);
      if (endVal !== null && prevVal !== null) {
        delta48In = Math.round(Number(endVal) - Number(prevVal));
      }
    }

    const densityPct = depthIn > 0 ? Math.round((sweIn / depthIn) * 100) : 0;

    out[resort.id] = {
      triplet: meta.triplet,
      name: meta.name,
      elevFt: meta.elevFt,
      depthIn,
      sweIn,
      medianSweIn,
      pctMedian,
      delta48In,
      tempF,
      densityPct,
      lastObservedDate: latestSnwd?.date || latestWteq?.date || null,
      series7d,
      series72h: series72h.length >= 6 ? series72h : series7d,
      source: dRec ? 'live' : 'snapshot'
    };
  }

  return out;
}
