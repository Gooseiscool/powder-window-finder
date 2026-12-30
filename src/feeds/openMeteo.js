import { normalizeFreezeFeet } from '../snowClassifier.js';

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
    hourly: 'temperature_2m,relative_humidity_2m,precipitation,rain,snowfall,wind_speed_10m,wind_gusts_10m,freezing_level_height,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,snowfall_sum,rain_sum,wind_speed_10m_max,wind_gusts_10m_max,weather_code',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
    forecast_days: '7',
    timezone: 'America/Los_Angeles'
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'PowderWindowFinder/1.0' },
    signal: AbortSignal.timeout(12_000)
  });
  if (!res.ok) {
    throw new Error(`Open-Meteo HTTP ${res.status}`);
  }

  const raw = await res.json();
  const items = Array.isArray(raw) ? raw : [raw];
  if (items.length < resorts.length * BAND_KEYS.length) {
    throw new Error(`Open-Meteo returned ${items.length} points, expected ${resorts.length * BAND_KEYS.length}`);
  }

  const result = {};
  resorts.forEach((resort, rIdx) => {
    const bands = {};
    const daily = {};

    BAND_KEYS.forEach((key, bIdx) => {
      const item = items[rIdx * BAND_KEYS.length + bIdx];
      const h = item?.hourly || {};
      const freezeUnit = item?.hourly_units?.freezing_level_height || 'm';
      const timesRaw = (h.time || []).slice(0, 72);

      bands[key] = {
        rawTimes: timesRaw,
        times: timesRaw.map(formatLocalIsoHour),
        tempF: (h.temperature_2m || []).slice(0, 72).map(v => Number((v ?? 28).toFixed(1))),
        humidityPct: (h.relative_humidity_2m || []).slice(0, 72).map(v => Math.round(v ?? 80)),
        precipIn: (h.precipitation || []).slice(0, 72).map(v => Number((v ?? 0).toFixed(3))),
        rainIn: (h.rain || []).slice(0, 72).map(v => Number((v ?? 0).toFixed(3))),
        snowIn: (h.snowfall || []).slice(0, 72).map(v => Number((v ?? 0).toFixed(2))),
        windMph: (h.wind_speed_10m || []).slice(0, 72).map(v => Number((v ?? 10).toFixed(1))),
        gustMph: (h.wind_gusts_10m || []).slice(0, 72).map(v => Number((v ?? 15).toFixed(1))),
        freezeFt: (h.freezing_level_height || []).slice(0, 72).map(v => {
          const norm = normalizeFreezeFeet(v, freezeUnit);
          return norm !== null ? Math.max(0, norm) : 3500;
        }),
        weatherCode: (h.weather_code || []).slice(0, 72)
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
