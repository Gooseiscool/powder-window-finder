import { RESORTS } from './resorts.js';
import { createFeedCache } from './cache.js';
import { classifyElevationBands } from './snowClassifier.js';
import { fetchOpenMeteo } from './feeds/openMeteo.js';
import { fetchNwac } from './feeds/nwac.js';
import { fetchWsdot } from './feeds/wsdot.js';
import { fetchSnotel } from './feeds/snotel.js';

const weatherCache = createFeedCache({
  name: 'weather',
  ttlMs: 10 * 60 * 1000,
  fetcher: () => fetchOpenMeteo(RESORTS)
});

const nwacCache = createFeedCache({
  name: 'nwac',
  ttlMs: 15 * 60 * 1000,
  fetcher: () => fetchNwac(RESORTS)
});

const wsdotCache = createFeedCache({
  name: 'wsdot',
  ttlMs: 5 * 60 * 1000,
  fetcher: () => fetchWsdot(RESORTS)
});

const snotelCache = createFeedCache({
  name: 'snotel',
  ttlMs: 30 * 60 * 1000,
  fetcher: () => fetchSnotel(RESORTS)
});

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const PACIFIC_HOUR_FMT = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  weekday: 'short',
  hourCycle: 'h23'
});

function formatPacificHourParts(dateObj) {
  const parts = PACIFIC_HOUR_FMT.formatToParts(dateObj);
  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;
  const weekday = parts.find(p => p.type === 'weekday')?.value || DAY_NAMES[0];
  let hh = parts.find(p => p.type === 'hour')?.value || '00';
  if (hh === '24') hh = '00';
  const hr = Number(hh);
  return {
    rawTime: `${year}-${month}-${day}T${hh}:00`,
    label: `${weekday} ${hr % 12 === 0 ? 12 : hr % 12}${hr >= 12 ? 'p' : 'a'}`,
    hr
  };
}

function buildSnapshotBands(resort) {
  const start = new Date();
  start.setMinutes(0, 0, 0);
  const { snowBase, tempBase, windBase, freezeBase } = resort.seed;
  const bandSpecs = [
    { key: 'base', elevFt: resort.baseFt, snowMult: 0.85, windMult: 0.78 },
    { key: 'mid', elevFt: resort.midFt, snowMult: 1.0, windMult: 1.0 },
    { key: 'summit', elevFt: resort.summitFt, snowMult: 1.18, windMult: 1.28 }
  ];

  const bands = {};
  for (const spec of bandSpecs) {
    const elevDiffKft = (spec.elevFt - resort.midFt) / 1000;
    const times = [];
    const rawTimes = [];
    const snowIn = [];
    const rainIn = [];
    const tempF = [];
    const windMph = [];
    const gustMph = [];
    const windDirDeg = [];
    const humidityPct = [];
    const freezeFt = [];
    const weatherCode = [];

    for (let h = 0; h < 72; h++) {
      const d = new Date(start.getTime() + h * 3600 * 1000);
      const { rawTime, label, hr } = formatPacificHourParts(d);
      rawTimes.push(rawTime);
      times.push(label);

      const wave = Math.max(0, Math.sin(((h - 4) / 36) * Math.PI));
      const pulse = Math.max(0, Math.sin(((h - 44) / 22) * Math.PI)) * 0.45;
      const diurnal = Math.sin(((hr - 9) / 24) * Math.PI * 2) * 3.8;
      const coldFront = h > 20 ? -2.8 * Math.min(1, (h - 20) / 14) : 0;
      const t = Number((tempBase + diurnal + coldFront - elevDiffKft * 3.5).toFixed(1));
      const totalPrecip = (snowBase / 24) * (wave * wave * 1.1 + pulse) * (0.88 + 0.12 * Math.cos(h * 0.65)) * spec.snowMult;
      const w = Math.max(3, Number(((windBase - 3.5 + wave * 6.5 + Math.sin(h * 0.45) * 2.5) * spec.windMult).toFixed(1)));
      const sVal = t >= 34.5 ? 0 : Number(totalPrecip.toFixed(2));
      const rVal = t >= 34.5 ? Number((totalPrecip / 8).toFixed(3)) : 0;

      tempF.push(t);
      snowIn.push(sVal);
      rainIn.push(rVal);
      windMph.push(w);
      gustMph.push(Number((w * 1.4).toFixed(1)));
      windDirDeg.push(((215 + Math.round(wave * 40) + hr * 4) % 360 + 360) % 360);
      humidityPct.push(Math.min(98, Math.max(60, Math.round(78 + wave * 16))));
      freezeFt.push(Math.max(1200, Math.round(freezeBase + diurnal * 170 + coldFront * 230)));
      weatherCode.push(sVal >= 0.3 ? 75 : sVal >= 0.1 ? 73 : sVal > 0 ? 71 : rVal > 0 ? 61 : 3);
    }
    bands[spec.key] = { rawTimes, times, snowIn, rainIn, tempF, windMph, gustMph, windDirDeg, humidityPct, freezeFt, weatherCode };
  }
  return bands;
}

export async function getDashboardData({ forceRefresh = false } = {}) {
  const [weatherRes, nwacRes, wsdotRes, snotelRes] = await Promise.all([
    weatherCache.get({ forceRefresh }),
    nwacCache.get({ forceRefresh }),
    wsdotCache.get({ forceRefresh }),
    snotelCache.get({ forceRefresh })
  ]);

  const weatherById = weatherRes.data || {};
  const nwacById = nwacRes.data || {};
  const wsdotById = wsdotRes.data || {};
  const snotelById = snotelRes.data || {};

  const resorts = RESORTS.map(resort => {
    const w = weatherById[resort.id];
    const bands = w?.bands || buildSnapshotBands(resort);
    const daily = w?.daily || null;
    const { elevationBands, windows12h, tripDays, snowTimeline72h } = classifyElevationBands(resort, bands, daily);

    const mid = bands.mid;
    const totalSnow72 = Number(mid.snowIn.reduce((a, b) => a + b, 0).toFixed(1));
    const snow24 = Number(mid.snowIn.slice(0, 24).reduce((a, b) => a + b, 0).toFixed(1));
    const avgTempF = Number((mid.tempF.reduce((a, b) => a + b, 0) / Math.max(1, mid.tempF.length)).toFixed(1));
    const avgWindMph = Number((mid.windMph.reduce((a, b) => a + b, 0) / Math.max(1, mid.windMph.length)).toFixed(1));
    const maxWindMph = Number(Math.max(...mid.windMph).toFixed(1));
    const maxGustMph = Number(Math.max(...(mid.gustMph?.length ? mid.gustMph : mid.windMph)).toFixed(1));
    const avgFreezeFt = Math.round(mid.freezeFt.reduce((a, b) => a + b, 0) / Math.max(1, mid.freezeFt.length));

    const passRaw = wsdotById[resort.id] || {
      ...resort.passSnapshot,
      passName: resort.wsdot.passName,
      passUrl: resort.wsdot.passUrl
    };
    const pass = {
      ...passRaw,
      tempIsEstimated: passRaw.tempF == null,
      tempF: passRaw.tempF ?? Math.round(bands.base.tempF[0] ?? avgTempF)
    };

    const snotelRaw = snotelById[resort.id];
    const snotel = snotelRaw || {
      triplet: resort.snotel.triplet,
      name: resort.snotel.name,
      elevFt: resort.snotel.elevFt,
      ...resort.snotel.snapshot,
      medianSweIn: null,
      densityPct: resort.snotel.snapshot.depthIn > 0
        ? Math.round((resort.snotel.snapshot.sweIn / resort.snotel.snapshot.depthIn) * 100)
        : 0,
      lastObservedDate: null,
      series7d: [],
      series72h: [],
      source: 'snapshot'
    };

    const avy = nwacById[resort.id] || {
      ...resort.avySnapshot,
      zoneName: resort.nwac.zoneName,
      url: resort.nwac.url,
      problems: [],
      publishedTime: null,
      expiresTime: null,
      source: 'snapshot'
    };

    return {
      id: resort.id,
      name: resort.name,
      shortName: resort.shortName,
      region: resort.region,
      lat: resort.lat,
      lon: resort.lon,
      baseFt: resort.baseFt,
      midFt: resort.midFt,
      summitFt: resort.summitFt,
      verticalFt: resort.verticalFt,
      acres: resort.acres,
      avgSnowIn: resort.avgSnowIn,
      liftsTotal: resort.liftsTotal,
      website: resort.website,
      baseDepthMidIn: snotel.depthIn > 10 ? Math.max(resort.baseReportedIn - 10, snotel.depthIn) : resort.baseDepthMidIn,
      baseReportedIn: resort.baseReportedIn,
      summitReportedIn: resort.summitReportedIn,
      depthGradientPer500Ft: resort.depthGradientPer500Ft,
      forecast: {
        rawTimes: mid.rawTimes || [],
        times: mid.times,
        snowIn: mid.snowIn,
        rainIn: mid.rainIn,
        tempF: mid.tempF,
        windMph: mid.windMph,
        gustMph: mid.gustMph,
        windDirDeg: mid.windDirDeg || [],
        humidityPct: mid.humidityPct,
        freezeFt: mid.freezeFt,
        weatherCode: mid.weatherCode || []
      },
      bandForecasts: {
        base: {
          tempF: bands.base.tempF,
          snowIn: bands.base.snowIn,
          rainIn: bands.base.rainIn,
          windMph: bands.base.windMph,
          gustMph: bands.base.gustMph,
          windDirDeg: bands.base.windDirDeg || [],
          freezeFt: bands.base.freezeFt,
          weatherCode: bands.base.weatherCode || []
        },
        mid: {
          tempF: bands.mid.tempF,
          snowIn: bands.mid.snowIn,
          rainIn: bands.mid.rainIn,
          windMph: bands.mid.windMph,
          gustMph: bands.mid.gustMph,
          windDirDeg: bands.mid.windDirDeg || [],
          freezeFt: bands.mid.freezeFt,
          weatherCode: bands.mid.weatherCode || []
        },
        summit: {
          tempF: bands.summit.tempF,
          snowIn: bands.summit.snowIn,
          rainIn: bands.summit.rainIn,
          windMph: bands.summit.windMph,
          gustMph: bands.summit.gustMph,
          windDirDeg: bands.summit.windDirDeg || [],
          freezeFt: bands.summit.freezeFt,
          weatherCode: bands.summit.weatherCode || []
        }
      },
      elevationBands,
      windows12h,
      snowTimeline72h,
      tripDays,
      metrics: {
        totalSnow72,
        snow24,
        avgTempF,
        avgWindMph,
        maxWindMph,
        maxGustMph,
        avgFreezeFt
      },
      avy,
      pass,
      snotel
    };
  });

  const latestFetch = Math.max(
    weatherRes.fetchedAt || 0,
    nwacRes.fetchedAt || 0,
    wsdotRes.fetchedAt || 0,
    snotelRes.fetchedAt || 0
  );

  return {
    syncedAt: latestFetch ? new Date(latestFetch).toISOString() : new Date().toISOString(),
    sources: {
      weather: weatherRes.source,
      nwac: nwacRes.source,
      wsdot: wsdotRes.source,
      snotel: snotelRes.source
    },
    resorts
  };
}

export function getHealthSnapshot() {
  const w = weatherCache.peek();
  const n = nwacCache.peek();
  const p = wsdotCache.peek();
  const s = snotelCache.peek();
  const latest = Math.max(w.fetchedAt || 0, n.fetchedAt || 0, p.fetchedAt || 0, s.fetchedAt || 0);
  return {
    status: 'ok',
    uptimeSec: Math.round(process.uptime()),
    syncedAt: latest ? new Date(latest).toISOString() : null,
    sources: {
      weather: w.value ? 'cached' : 'cold',
      nwac: n.value ? 'cached' : 'cold',
      wsdot: p.value ? 'cached' : 'cold',
      snotel: s.value ? 'cached' : 'cold'
    }
  };
}
