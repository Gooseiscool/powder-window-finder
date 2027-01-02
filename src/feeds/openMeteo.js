import { normalizeFreezeFeet } from '../snowClassifier.js';
import { safeFetchJson } from '../httpSafe.js';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const BAND_KEYS = ['base', 'mid', 'summit'];

export function formatLocalIsoHour(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return '';
  const match = isoStr.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2})/);
  if (!match) return isoStr;
  const [, y, m, d, hh] = match;
  const weekday = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d))).getUTCDay();
  const hr = Number(hh);
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  return `${DAY_NAMES[weekday]} ${h12}${hr >= 12 ? 'p' : 'a'}`;
}

export function getCurrentPacificIsoHour(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(now);
  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;
  let hh = parts.find(p => p.type === 'hour')?.value || '00';
  if (hh === '24') hh = '00';
  return `${year}-${month}-${day}T${hh}:00`;
}

export function findForecastStartIndex(times, nowIsoHour, windowHours = 72) {
  if (!Array.isArray(times) || times.length === 0) return 0;
  let idx = times.findIndex(t => typeof t === 'string' && t >= nowIsoHour);
  if (idx === -1) idx = Math.max(0, times.length - windowHours);
  return Math.min(idx, Math.max(0, times.length - windowHours));
}

export async function fetchOpenMeteo(resorts) {
  const lats = [];
  const lons = [];
  const elevs = [];

  for (const r of resorts) {
    for (const key of BAND_KEYS) {
      const elevFt = key === 'base' ? r.baseFt : key === 'mid' ? r.midFt : r.summitFt;
      lats.push(r.lat);
      lons.push(r.lon);
      elevs.push(Math.round(elevFt * 0.3048));
    }
  }

  const params = new URLSearchParams({
    latitude: lats.join(','),
    longitude: lons.join(','),
    elevation: elevs.join(','),
    hourly: 'temperature_2m,relative_humidity_2m,precipitation,rain,snowfall,wind_speed_10m,wind_gusts_10m,wind_direction_10m,freezing_level_height,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,snowfall_sum,rain_sum,wind_speed_10m_max,wind_gusts_10m_max,weather_code',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
    forecast_days: '7',
    timezone: 'America/Los_Angeles'
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const raw = await safeFetchJson(url, {
    timeoutMs: 12_000,
    maxBytes: 2 * 1024 * 1024
  });
  const items = Array.isArray(raw) ? raw : [raw];
  if (items.length < resorts.length * BAND_KEYS.length) {
    throw new Error(`Open-Meteo returned ${items.length} points, expected ${resorts.length * BAND_KEYS.length}`);
  }

  const nowIsoHour = getCurrentPacificIsoHour();
  const result = {};
  resorts.forEach((resort, rIdx) => {
    const bands = {};
    const daily = {};

    BAND_KEYS.forEach((key, bIdx) => {
      const item = items[rIdx * BAND_KEYS.length + bIdx];
      const h = item?.hourly || {};
      const freezeUnit = item?.hourly_units?.freezing_level_height || 'm';
      const allTimes = h.time || [];
      const startIdx = findForecastStartIndex(allTimes, nowIsoHour, 72);
      const endIdx = startIdx + 72;
      const timesRaw = allTimes.slice(startIdx, endIdx);

      bands[key] = {
        rawTimes: timesRaw,
        times: timesRaw.map(formatLocalIsoHour),
        tempF: (h.temperature_2m || []).slice(startIdx, endIdx).map(v => Number((v ?? 28).toFixed(1))),
        humidityPct: (h.relative_humidity_2m || []).slice(startIdx, endIdx).map(v => Math.round(v ?? 80)),
        precipIn: (h.precipitation || []).slice(startIdx, endIdx).map(v => Number((v ?? 0).toFixed(3))),
        rainIn: (h.rain || []).slice(startIdx, endIdx).map(v => Number((v ?? 0).toFixed(3))),
        snowIn: (h.snowfall || []).slice(startIdx, endIdx).map(v => Number((v ?? 0).toFixed(2))),
        windMph: (h.wind_speed_10m || []).slice(startIdx, endIdx).map(v => Number((v ?? 10).toFixed(1))),
        gustMph: (h.wind_gusts_10m || []).slice(startIdx, endIdx).map(v => Number((v ?? 15).toFixed(1))),
        windDirDeg: (h.wind_direction_10m || []).slice(startIdx, endIdx).map(v => {
          if (v == null || v === '') return 225;
          const n = Number(v);
          return Number.isFinite(n) ? ((Math.round(n) % 360) + 360) % 360 : 225;
        }),
        freezeFt: (h.freezing_level_height || []).slice(startIdx, endIdx).map(v => {
          const norm = normalizeFreezeFeet(v, freezeUnit);
          return norm !== null ? Math.max(0, norm) : 3500;
        }),
        weatherCode: (h.weather_code || []).slice(startIdx, endIdx)
      };

      const d = item?.daily || {};
      daily[key] = {
        dates: (d.time || []).slice(0, 7),
        maxTempF: (d.temperature_2m_max || []).slice(0, 7).map(v => Number((v ?? 30).toFixed(1))),
        minTempF: (d.temperature_2m_min || []).slice(0, 7).map(v => Number((v ?? 20).toFixed(1))),
        snowIn: (d.snowfall_sum || []).slice(0, 7).map(v => Number((v ?? 0).toFixed(1))),
        rainIn: (d.rain_sum || []).slice(0, 7).map(v => Number((v ?? 0).toFixed(2))),
        maxWindMph: (d.wind_speed_10m_max || []).slice(0, 7).map(v => Number((v ?? 10).toFixed(1))),
        maxGustMph: (d.wind_gusts_10m_max || []).slice(0, 7).map(v => Number((v ?? 15).toFixed(1))),
        weatherCode: (d.weather_code || []).slice(0, 7)
      };
    });

    result[resort.id] = { bands, daily };
  });

  return result;
}
