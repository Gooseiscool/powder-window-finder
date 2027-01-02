(() => {
  'use strict';

  const FALLBACK_RESORTS = [
    {
      id: 'bluewood', name: 'Ski Bluewood', shortName: 'Bluewood', region: 'Blue Mountains · SE WA',
      lat: 46.082, lon: -117.851, baseFt: 4545, midFt: 5108, summitFt: 5670, verticalFt: 1125, acres: 530, avgSnowIn: 300,
      liftsTotal: '4/4', website: 'https://bluewood.com',
      nwacZone: 'Blue Mountains (Non-NWAC)', nwacUrl: 'https://nwac.us/forecasts/avalanche',
      passName: 'North Touchet Rd (Dayton, 22 mi)', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/',
      passSnapshot: { tempF: 28, tempIsEstimated: true, elevFt: 4545, status: 'Winter access — check county & resort report', condition: 'Packed snow above 3,000 ft', updated: null, source: 'local-road' },
      baseDepthMidIn: 37, baseReportedIn: 35, summitReportedIn: 39, depthGradientPer500Ft: 0.08,
      avySnapshot: { lower: 1, middle: 2, upper: 2, note: 'Outside primary NWAC daily zone; monitor local Blue Mountains wind slabs & snowpack.', problems: [], source: 'non-nwac' },
      snotelSnapshot: { name: 'Touchet', elevFt: 5520, depthIn: 39, sweIn: 10.2, pctMedian: 109, delta48In: 2, densityPct: 26, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 8.5, tempBase: 22, windBase: 7, freezeBase: 3100 }
    },
    {
      id: 'crystal', name: 'Crystal Mountain', shortName: 'Crystal', region: 'West Slopes South · Cascades',
      lat: 46.930, lon: -121.480, baseFt: 4400, midFt: 5706, summitFt: 7012, verticalFt: 3100, acres: 2600, avgSnowIn: 350,
      liftsTotal: '9/11', website: 'https://www.crystalmountainresort.com',
      nwacZone: 'West Slopes South', nwacUrl: 'https://nwac.us/forecasts/avalanche/west-slopes-south',
      passName: 'Crystal to Greenwater SR 410', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/crystal-to-greenwater',
      passSnapshot: { tempF: 36, tempIsEstimated: true, elevFt: 2600, status: 'Open (Chinook Pass closed for season)', condition: 'Wet/variable lower SR 410', updated: null, source: 'snapshot' },
      baseDepthMidIn: 62, baseReportedIn: 56, summitReportedIn: 82, depthGradientPer500Ft: 0.10,
      avySnapshot: { lower: 2, middle: 2, upper: 3, note: 'Wind-drifted slabs possible near and above treeline; watch steep leeward aspects.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'Morse Lake', elevFt: 5400, depthIn: 88, sweIn: 22.0, pctMedian: 112, delta48In: 15, densityPct: 25, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 14.0, tempBase: 25, windBase: 19, freezeBase: 3900 }
    },
    {
      id: 'baker', name: 'Mt. Baker Ski Area', shortName: 'Mt. Baker', region: 'West Slopes North · N. Cascades',
      lat: 48.862, lon: -121.654, baseFt: 3500, midFt: 4295, summitFt: 5089, verticalFt: 1589, acres: 1000, avgSnowIn: 641,
      liftsTotal: '8/10', website: 'https://www.mtbaker.us',
      nwacZone: 'West Slopes North', nwacUrl: 'https://nwac.us/forecasts/avalanche/west-slopes-north',
      passName: 'Mt. Baker Hwy SR 542', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/mt.-baker',
      passSnapshot: { tempF: 29, tempIsEstimated: true, elevFt: 4250, status: 'Chains required except AWD · Oversize prohibited', condition: 'Compacted snow & ice; heavy snow', updated: null, source: 'snapshot' },
      baseDepthMidIn: 94, baseReportedIn: 84, summitReportedIn: 112, depthGradientPer500Ft: 0.12,
      avySnapshot: { lower: 2, middle: 2, upper: 3, note: 'Trigger large avalanches on steep slopes where wind drifted snow near/above treeline.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'Wells Creek', elevFt: 4040, depthIn: 32, sweIn: 8.1, pctMedian: 72, delta48In: 4, densityPct: 25, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 22.5, tempBase: 28, windBase: 22, freezeBase: 3450 }
    },
    {
      id: 'stevens', name: 'Stevens Pass', shortName: 'Stevens', region: 'West Slopes Central · Cascades',
      lat: 47.745, lon: -121.089, baseFt: 4061, midFt: 4953, summitFt: 5845, verticalFt: 1800, acres: 1125, avgSnowIn: 450,
      liftsTotal: '9/10', website: 'https://www.stevenspass.com',
      nwacZone: 'Stevens Pass', nwacUrl: 'https://nwac.us/forecasts/avalanche/stevens-pass',
      passName: 'Stevens Pass US 2', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/stevens',
      passSnapshot: { tempF: 29, tempIsEstimated: true, elevFt: 4061, status: 'No restrictions (east & westbound)', condition: 'Bare & wet w/ snow/ice in places · Overcast', updated: null, source: 'snapshot' },
      baseDepthMidIn: 68, baseReportedIn: 59, summitReportedIn: 78, depthGradientPer500Ft: 0.10,
      avySnapshot: { lower: 2, middle: 3, upper: 3, note: 'East winds followed by afternoon snowfall creating reactive wind-drifted slabs.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'Stevens Pass', elevFt: 3940, depthIn: 55, sweIn: 13.8, pctMedian: 104, delta48In: 7, densityPct: 25, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 16.5, tempBase: 26, windBase: 18, freezeBase: 3300 }
    },
    {
      id: 'snoqualmie', name: 'The Summit at Snoqualmie', shortName: 'Snoqualmie', region: 'West Slopes Central · I-90',
      lat: 47.424, lon: -121.416, baseFt: 2610, midFt: 4015, summitFt: 5420, verticalFt: 2280, acres: 1914, avgSnowIn: 435,
      liftsTotal: '16/22', website: 'https://www.summitatsnoqualmie.com',
      nwacZone: 'Snoqualmie Pass', nwacUrl: 'https://nwac.us/forecasts/avalanche/snoqualmie-pass',
      passName: 'Snoqualmie Pass I-90', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/snoqualmie',
      passSnapshot: { tempF: 31, tempIsEstimated: true, elevFt: 3022, status: 'Traction Tires Advised · Oversize prohibited', condition: 'Snow and slush on roadway · Snowing', updated: null, source: 'snapshot' },
      baseDepthMidIn: 54, baseReportedIn: 42, summitReportedIn: 69, depthGradientPer500Ft: 0.11,
      avySnapshot: { lower: 2, middle: 3, upper: 3, note: 'East winds followed by storm snowfall; keep terrain choices simple around overhead slopes.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'Stampede Pass', elevFt: 3850, depthIn: 52, sweIn: 9.6, pctMedian: 83, delta48In: 12, densityPct: 18, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 13.0, tempBase: 31, windBase: 21, freezeBase: 3750 }
    },
    {
      id: 'mission', name: 'Mission Ridge', shortName: 'Mission', region: 'East Slopes Central · Wenatchee',
      lat: 47.292, lon: -120.399, baseFt: 4570, midFt: 5695, summitFt: 6820, verticalFt: 2250, acres: 2000, avgSnowIn: 200,
      liftsTotal: '4/4', website: 'https://www.missionridge.com',
      nwacZone: 'East Slopes Central', nwacUrl: 'https://nwac.us/forecasts/avalanche/east-slopes-central',
      passName: 'Blewett Pass US 97 / Mission Ridge Rd', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/blewett',
      passSnapshot: { tempF: 24, tempIsEstimated: true, elevFt: 4102, status: 'Check US 97 Blewett Pass status', condition: 'Cold dry air on east slopes', updated: null, source: 'snapshot' },
      baseDepthMidIn: 42, baseReportedIn: 34, summitReportedIn: 51, depthGradientPer500Ft: 0.08,
      avySnapshot: { lower: 1, middle: 2, upper: 2, note: 'Drier east-slope snowpack; watch isolated wind slabs on lee ridges.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'Blewett Pass', elevFt: 4240, depthIn: 23, sweIn: 4.6, pctMedian: 92, delta48In: 3, densityPct: 20, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 7.5, tempBase: 22, windBase: 12, freezeBase: 3100 }
    },
    {
      id: 'white', name: 'White Pass', shortName: 'White Pass', region: 'West Slopes South · US 12',
      lat: 46.638, lon: -121.391, baseFt: 4500, midFt: 5500, summitFt: 6500, verticalFt: 2000, acres: 1402, avgSnowIn: 350,
      liftsTotal: '5/5', website: 'https://skiwhitepass.com',
      nwacZone: 'West Slopes South', nwacUrl: 'https://nwac.us/forecasts/avalanche/west-slopes-south',
      passName: 'White Pass US 12', passUrl: 'https://www.wsdot.com/traffic/passes/white/default.aspx',
      passSnapshot: { tempF: 30, tempIsEstimated: true, elevFt: 4500, status: 'No restrictions', condition: 'Overcast · Snow line ~3,491 ft', updated: null, source: 'snapshot' },
      baseDepthMidIn: 60, baseReportedIn: 49, summitReportedIn: 71, depthGradientPer500Ft: 0.09,
      avySnapshot: { lower: 2, middle: 2, upper: 3, note: 'Recent snow & gusty ridge winds creating localized slabs above treeline.', problems: [], source: 'snapshot' },
      snotelSnapshot: { name: 'White Pass E.S.', elevFt: 4440, depthIn: 39, sweIn: 9.0, pctMedian: 132, delta48In: 3, densityPct: 23, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 12.5, tempBase: 27, windBase: 15, freezeBase: 3650 }
    },
    {
      id: 'spokane', name: 'Mt. Spokane', shortName: 'Mt. Spokane', region: 'Selkirk Range · NE Washington',
      lat: 47.922, lon: -117.097, baseFt: 3818, midFt: 4854, summitFt: 5889, verticalFt: 2071, acres: 1704, avgSnowIn: 250,
      liftsTotal: '5/6', website: 'https://www.mtspokane.com',
      nwacZone: 'Northeast WA (Non-NWAC)', nwacUrl: 'https://nwac.us/forecasts/avalanche',
      passName: 'Mt. Spokane Park Dr (Spokane, 23 mi)', passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/',
      passSnapshot: { tempF: 25, tempIsEstimated: true, elevFt: 3818, status: 'Check Spokane County winter road info', condition: 'Packed snow on upper park road', updated: null, source: 'local-road' },
      baseDepthMidIn: 46, baseReportedIn: 36, summitReportedIn: 56, depthGradientPer500Ft: 0.08,
      avySnapshot: { lower: 1, middle: 2, upper: 2, note: 'Outside primary NWAC daily zone; monitor Idaho Panhandle / local conditions.', problems: [], source: 'non-nwac' },
      snotelSnapshot: { name: 'Quartz Peak', elevFt: 4710, depthIn: 24, sweIn: 5.6, pctMedian: 76, delta48In: 7, densityPct: 23, series7d: [], series72h: [], source: 'snapshot' },
      seed: { snowBase: 8.0, tempBase: 23, windBase: 11, freezeBase: 2950 }
    }
  ];

  const BACKTEST_SCENARIOS = [
    { id: 's1', name: 'Inland Cold Smoke', resortId: 'bluewood', regime: 'Cold Inland Powder', snow72: 14, avgTemp: 19, avgWind: 10, maxWind: 16, freezeFt: 2400, expectedGo: true },
    { id: 's2', name: 'Mission Dry Refresh', resortId: 'mission', regime: 'Cold Inland Powder', snow72: 11, avgTemp: 21, avgWind: 11, maxWind: 18, freezeFt: 2600, expectedGo: true },
    { id: 's3', name: 'Baker Heavy Storm', resortId: 'baker', regime: 'Maritime Cascade Concrete', snow72: 24, avgTemp: 30, avgWind: 21, maxWind: 31, freezeFt: 3900, expectedGo: true },
    { id: 's4', name: 'Stevens Wind-Loaded Slab', resortId: 'stevens', regime: 'Maritime Cascade Concrete', snow72: 16, avgTemp: 31, avgWind: 26, maxWind: 38, freezeFt: 4300, expectedGo: false },
    { id: 's5', name: 'Snoqualmie Pineapple Express', resortId: 'snoqualmie', regime: 'Atmospheric River Trap', snow72: 4, avgTemp: 37, avgWind: 27, maxWind: 42, freezeFt: 5800, expectedGo: false },
    { id: 's6', name: 'White Pass Warm Rain Line', resortId: 'white', regime: 'Atmospheric River Trap', snow72: 6, avgTemp: 35, avgWind: 23, maxWind: 34, freezeFt: 5900, expectedGo: false },
    { id: 's7', name: 'Crystal Spring Freeze-Thaw', resortId: 'crystal', regime: 'Freeze-Thaw Spring Corn', snow72: 1, avgTemp: 34, avgWind: 8, maxWind: 14, freezeFt: 6100, expectedGo: false },
    { id: 's8', name: 'Spokane High-Pressure Bluebird', resortId: 'spokane', regime: 'Freeze-Thaw Spring Corn', snow72: 2, avgTemp: 32, avgWind: 9, maxWind: 15, freezeFt: 5200, expectedGo: false }
  ];

  const DANGER_META = {
    1: { label: 'Low', short: '1-Low', cls: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35' },
    2: { label: 'Moderate', short: '2-Mod', cls: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/35' },
    3: { label: 'Considerable', short: '3-Cons', cls: 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/35' },
    4: { label: 'High', short: '4-High', cls: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/35' },
    5: { label: 'Extreme', short: '5-Extr', cls: 'bg-slate-900 text-rose-200 border-rose-500/60' }
  };

  const SNOW_TYPE_STYLE = {
    blower: {
      badge: 'bg-cyan-500/15 text-cyan-900 border-cyan-500/35 dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-300/35',
      card: 'border-cyan-500/25 dark:border-cyan-300/25 bg-cyan-500/10 dark:bg-cyan-400/10'
    },
    dry: {
      badge: 'bg-sky-500/15 text-sky-900 border-sky-500/35 dark:bg-sky-400/20 dark:text-sky-200 dark:border-sky-300/35',
      card: 'border-sky-500/25 dark:border-sky-300/25 bg-sky-500/10 dark:bg-sky-400/10'
    },
    fresh: {
      badge: 'bg-teal-500/15 text-teal-900 border-teal-500/35 dark:bg-teal-400/20 dark:text-teal-200 dark:border-teal-300/35',
      card: 'border-teal-500/25 dark:border-teal-300/25 bg-teal-500/10 dark:bg-teal-400/10'
    },
    heavy: {
      badge: 'bg-blue-500/15 text-blue-900 border-blue-500/35 dark:bg-blue-400/20 dark:text-blue-200 dark:border-blue-300/35',
      card: 'border-blue-500/25 dark:border-blue-300/25 bg-blue-500/10 dark:bg-blue-400/10'
    },
    wind: {
      badge: 'bg-amber-500/15 text-amber-900 border-amber-500/35 dark:bg-amber-400/20 dark:text-amber-200 dark:border-amber-300/35',
      card: 'border-amber-500/25 dark:border-amber-300/25 bg-amber-500/10 dark:bg-amber-400/10'
    },
    wet: {
      badge: 'bg-orange-500/15 text-orange-900 border-orange-500/35 dark:bg-orange-400/20 dark:text-orange-200 dark:border-orange-300/35',
      card: 'border-orange-500/25 dark:border-orange-300/25 bg-orange-500/10 dark:bg-orange-400/10'
    },
    rain: {
      badge: 'bg-red-500/15 text-red-900 border-red-500/35 dark:bg-red-400/20 dark:text-red-200 dark:border-red-300/35',
      card: 'border-red-500/25 dark:border-red-300/25 bg-red-500/10 dark:bg-red-400/10'
    },
    crust: {
      badge: 'bg-rose-500/15 text-rose-900 border-rose-500/35 dark:bg-rose-400/15 dark:text-rose-200 dark:border-rose-300/30',
      card: 'border-rose-500/25 dark:border-rose-300/25 bg-rose-500/10 dark:bg-rose-950/25'
    },
    packed: {
      badge: 'bg-slate-500/15 text-slate-900 border-slate-500/30 dark:bg-white/15 dark:text-slate-100 dark:border-white/20',
      card: 'border-slate-500/20 dark:border-white/15 bg-slate-500/10 dark:bg-white/5'
    }
  };

  const DEFAULT_WEIGHTS = { snow: 40, freeze: 25, wind: 20, temp: 15 };
  const STORAGE_KEY_ALERTS = 'pwf_alerts_v1';
  const STORAGE_KEY_WEIGHTS = 'pwf_weights_v2';
  const STORAGE_KEY_THEME = 'pwf_theme_v2';
  const DEFAULT_ALERTS = [
    { id: 'def-1', name: 'Deep Storm Cycle (Any Resort)', resortId: 'all', minSnow72: 12, maxWind: 25, maxFreezeFt: 4200, maxAvy: 3, enabled: true },
    { id: 'def-2', name: 'Bluewood Calm Freshie', resortId: 'bluewood', minSnow72: 6, maxWind: 15, maxFreezeFt: 4200, maxAvy: 3, enabled: true },
    { id: 'def-3', name: 'Baker Powder Alert', resortId: 'baker', minSnow72: 16, maxWind: 28, maxFreezeFt: 4000, maxAvy: 3, enabled: true }
  ];

  const state = {
    theme: 'dark',
    activeTab: 'overview',
    selectedResortId: 'bluewood',
    bandWindow: 'next72h',
    hourlyBand: 'mid',
    ddBand: 'mid',
    ddDayFilter: 'all',
    ddMetric: 'actual',
    sortBy: 'score',
    targetElevFt: 4800,
    weights: { ...DEFAULT_WEIGHTS },
    btWeights: { ...DEFAULT_WEIGHTS },
    sources: { weather: 'snapshot', nwac: 'snapshot', wsdot: 'snapshot', snotel: 'snapshot' },
    syncedAt: null,
    resorts: [],
    forecasts: {},
    bandForecasts: {},
    avyData: {},
    passData: {},
    snotelData: {},
    elevationBands: {},
    windows12h: {},
    snowTimeline72h: {},
    selectedTimelineBlock: {},
    deepdiveTableMode: '6h',
    tripDaysByResort: {},
    alerts: [],
    confirmDeleteId: null,
    snotelResortId: 'bluewood',
    snotelRange: '7d',
    lapseTempF: 36.0,
    lapseElevFt: 2000,
    lapseRate: 3.5,
    btThreshold: 62,
    btPreset: 'current',
    tripDayDate: null,
    tripSlots: ['bluewood', 'mission', 'white']
  };

  const charts = {};

  const VALID_RESORT_IDS = new Set(FALLBACK_RESORTS.map(r => r.id));

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function safeExternalUrl(rawUrl, fallback = 'https://nwac.us/forecasts/avalanche') {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return fallback;
    try {
      const u = new URL(rawUrl.trim());
      if (u.protocol !== 'https:' || u.username || u.password) return fallback;
      return u.toString();
    } catch {
      return fallback;
    }
  }

  function safeNum(val, fallback = 0, min = -Infinity, max = Infinity) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function sanitizeWeights(raw) {
    return {
      snow: safeNum(raw?.snow, DEFAULT_WEIGHTS.snow, 5, 75),
      freeze: safeNum(raw?.freeze, DEFAULT_WEIGHTS.freeze, 5, 75),
      wind: safeNum(raw?.wind, DEFAULT_WEIGHTS.wind, 5, 75),
      temp: safeNum(raw?.temp, DEFAULT_WEIGHTS.temp, 5, 75)
    };
  }

  function sanitizeAlertRule(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const name = String(raw.name ?? '').trim().slice(0, 80);
    if (!name) return null;
    const id = String(raw.id ?? `rule-${Date.now()}`).trim().slice(0, 64) || `rule-${Date.now()}`;
    const resortIdRaw = String(raw.resortId ?? 'all');
    const resortId = resortIdRaw === 'all' || VALID_RESORT_IDS.has(resortIdRaw) ? resortIdRaw : 'all';
    return {
      id,
      name,
      resortId,
      minSnow72: safeNum(raw.minSnow72, 0, 0, 100),
      maxWind: safeNum(raw.maxWind, 25, 5, 100),
      maxFreezeFt: safeNum(raw.maxFreezeFt, 4500, 0, 15000),
      maxAvy: Math.round(safeNum(raw.maxAvy, 3, 1, 5)),
      enabled: Boolean(raw.enabled)
    };
  }

  function snowStyle(category) {
    return SNOW_TYPE_STYLE[category] || SNOW_TYPE_STYLE.packed;
  }

  function snowIconName(category, isDaylight = true) {
    if (category === 'blower' || category === 'dry' || category === 'fresh') return 'snowflake';
    if (category === 'heavy') return 'cloud-snow';
    if (category === 'wind') return 'wind';
    if (category === 'rain') return 'cloud-rain';
    if (category === 'wet') return 'cloud-drizzle';
    if (category === 'crust') return 'mountain-snow';
    return isDaylight ? 'cloud-sun' : 'cloud-moon';
  }

  function applyAtmosphericSky(category) {
    let sky = 'clear';
    if (category === 'blower' || category === 'dry' || category === 'fresh' || category === 'heavy') sky = 'powder';
    else if (category === 'wind') sky = 'storm';
    else if (category === 'rain' || category === 'wet') sky = 'rain';
    document.body.dataset.sky = sky;
  }

  function formatSigned(val, suffix = '') {
    const n = Number(val);
    if (!Number.isFinite(n)) return `0${suffix}`;
    return `${n > 0 ? '+' : ''}${n}${suffix}`;
  }

  function formatDateHeading(isoDate) {
    const m = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return String(isoDate || '—');
    const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
    }).format(dt);
  }

  function formatFullDateHeading(isoDate) {
    const m = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return String(isoDate || '—');
    const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
    }).format(dt);
  }

  function formatShortHourLabel(label) {
    const m = String(label || '').match(/(\d{1,2})([ap])$/i);
    if (!m) return String(label || '');
    return `${m[1]}${m[2].toUpperCase()}M`;
  }

  function formatPublishedTime(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return String(isoStr);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
      timeZone: 'America/Los_Angeles', timeZoneName: 'short'
    }).format(d);
  }

  function chartPalette() {
    const dark = document.documentElement.classList.contains('dark');
    return {
      tick: dark ? 'rgba(226,232,240,0.72)' : '#334155',
      grid: dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,35,66,0.08)',
      legend: dark ? '#e2e8f0' : '#1e293b',
      title: dark ? 'rgba(226,232,240,0.72)' : '#475569',
      sky: dark ? '#38bdf8' : '#0284c7',
      emerald: dark ? '#34d399' : '#047857',
      amber: dark ? '#fbbf24' : '#b45309',
      rose: dark ? '#fb7185' : '#e11d48',
      teal: dark ? '#2dd4bf' : '#0d9488',
      tooltip: {
        backgroundColor: dark ? 'rgba(15,23,42,0.94)' : 'rgba(255,255,255,0.96)',
        titleColor: dark ? '#f8fafc' : '#0f172a',
        bodyColor: dark ? '#e2e8f0' : '#334155',
        borderColor: dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,35,66,0.12)',
        borderWidth: 1
      }
    };
  }

  function hydrateIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const cls = {
      info: 'bg-white dark:bg-slate-800 border-sky-300 dark:border-sky-500/40 text-slate-900 dark:text-sky-100',
      success: 'bg-emerald-50 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-500/50 text-emerald-900 dark:text-emerald-100',
      warn: 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-500/50 text-amber-900 dark:text-amber-100'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto text-xs font-medium px-3.5 py-2.5 rounded-lg border shadow-lg transition-opacity duration-300 ${cls[type] || cls.info}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 3500);
  }

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch {}
  }

  function getSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function resolveStoredTheme() {
    const saved = safeGet(STORAGE_KEY_THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark';
  }

  function loadPersistedState() {
    state.theme = resolveStoredTheme();
    applyTheme(state.theme, { persist: false, rerender: false });

    try {
      const rawA = safeGet(STORAGE_KEY_ALERTS);
      const parsedA = rawA ? JSON.parse(rawA) : null;
      state.alerts = Array.isArray(parsedA)
        ? parsedA.map(sanitizeAlertRule).filter(Boolean).slice(0, 50)
        : DEFAULT_ALERTS.map(a => ({ ...a }));
    } catch {
      state.alerts = DEFAULT_ALERTS.map(a => ({ ...a }));
    }

    try {
      const rawW = safeGet(STORAGE_KEY_WEIGHTS);
      if (rawW) {
        const pw = JSON.parse(rawW);
        if (pw && typeof pw === 'object') {
          const cleanW = sanitizeWeights(pw);
          state.weights = { ...cleanW };
          state.btWeights = { ...cleanW };
        }
      }
    } catch {}
  }

  function applyTheme(mode, { persist = true, rerender = true } = {}) {
    const next = mode === 'light' ? 'light' : 'dark';
    state.theme = next;
    document.documentElement.classList.toggle('dark', next === 'dark');

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (persist) {
      safeSet(STORAGE_KEY_THEME, next);
    }
    if (meta) meta.content = next;

    document.querySelectorAll('.theme-mode-btn').forEach(btn => {
      const isActive = btn.getAttribute('data-theme-mode') === next;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (rerender) renderAll();
    else hydrateIcons();
  }

  function classifyFallbackClient(elevFt, tempF, snowIn, windMph, freezeFt) {
    if (snowIn >= 2 && tempF <= 21 && windMph < 20) return { type: 'Blower Powder', shortLabel: 'Blower Pow', category: 'blower', slr: '15:1', summary: 'Cold, low-density smoke with light winds.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 2 && tempF <= 28 && windMph < 20) return { type: 'Dry Powder', shortLabel: 'Dry Powder', category: 'dry', slr: '12:1', summary: 'Quality winter snowfall below freezing.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 1.5 && windMph >= 20 && tempF < 32) return { type: 'Wind-Affected Powder', shortLabel: 'Wind-Affected', category: 'wind', slr: '10:1', summary: 'Fresh snow with wind drift; trees hold softer turns.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 2 && tempF > 28 && tempF < 32) return { type: 'Cascade Concrete', shortLabel: 'Heavy / Dense', category: 'heavy', slr: '8:1', summary: 'Classic PNW higher-density storm snow.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (tempF >= 34 && elevFt < freezeFt) return { type: 'Rain-on-Snow', shortLabel: 'Rain-on-Snow', category: 'rain', slr: null, summary: 'Warm precip below freezing line.', metrics: { elevFt, tempF, snowIn: 0, rainIn: 0.15, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (tempF >= 31.5) return { type: 'Wet / Slushy', shortLabel: 'Wet / Slush', category: 'wet', slr: '6:1', summary: 'Heavy, moist snow near freezing.', metrics: { elevFt, tempF, snowIn: 0, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    return { type: 'Packed Powder / Firm', shortLabel: 'Packed Pow', category: 'packed', slr: null, summary: 'Settled winter snow.', metrics: { elevFt, tempF, snowIn: 0, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
  }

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
    const weekday = parts.find(p => p.type === 'weekday')?.value || 'Sun';
    let hh = parts.find(p => p.type === 'hour')?.value || '00';
    if (hh === '24') hh = '00';
    const hr = Number(hh);
    return {
      rawTime: `${year}-${month}-${day}T${hh}:00`,
      label: `${weekday} ${hr % 12 === 0 ? 12 : hr % 12}${hr >= 12 ? 'p' : 'a'}`,
      hr
    };
  }

  function addOneHourLabelClient(label) {
    const m = String(label || '').match(/^([A-Za-z]{3})\s+(\d{1,2})([ap])$/);
    if (!m) return label;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayIdx = days.indexOf(m[1]);
    const hr24 = ((Number(m[2]) % 12) + (m[3] === 'p' ? 12 : 0) + 1) % 24;
    const nextDay = dayIdx >= 0 ? days[(dayIdx + (hr24 === 0 ? 1 : 0)) % 7] : m[1];
    const h12 = hr24 % 12 === 0 ? 12 : hr24 % 12;
    return `${nextDay} ${h12}${hr24 >= 12 ? 'p' : 'a'}`;
  }

  function isHourDaylight(label, rawTime) {
    const rm = typeof rawTime === 'string' ? rawTime.match(/T(\d{2})/) : null;
    if (rm) {
      const hr = Number(rm[1]);
      return hr >= 7 && hr < 17;
    }
    const lm = String(label || '').match(/(\d{1,2})([ap])$/i);
    if (!lm) return true;
    const hr = (Number(lm[1]) % 12) + (lm[2].toLowerCase() === 'p' ? 12 : 0);
    return hr >= 7 && hr < 17;
  }

  function buildSnapshotForecast(resort) {
    const rawTimes = [], times = [], snowIn = [], rainIn = [], tempF = [], windMph = [], gustMph = [], windDirDeg = [], freezeFt = [], weatherCode = [];
    const start = new Date();
    start.setMinutes(0, 0, 0);
    const { snowBase, tempBase, windBase, freezeBase } = resort.seed;
    for (let h = 0; h < 72; h++) {
      const d = new Date(start.getTime() + h * 3600 * 1000);
      const { rawTime, label, hr } = formatPacificHourParts(d);
      rawTimes.push(rawTime);
      times.push(label);
      const wave = Math.max(0, Math.sin(((h - 4) / 36) * Math.PI));
      const pulse = Math.max(0, Math.sin(((h - 44) / 22) * Math.PI)) * 0.45;
      const diurnal = Math.sin(((hr - 9) / 24) * Math.PI * 2) * 3.8;
      const coldFront = h > 20 ? -2.8 * Math.min(1, (h - 20) / 14) : 0;
      const s = Number(((snowBase / 24) * (wave * wave * 1.1 + pulse) * (0.88 + 0.12 * Math.cos(h * 0.65))).toFixed(2));
      const t = Number((tempBase + diurnal + coldFront).toFixed(1));
      const w = Math.max(3, Number((windBase - 3.5 + wave * 6.5 + Math.sin(h * 0.45) * 2.5).toFixed(1)));
      snowIn.push(s);
      rainIn.push(0);
      tempF.push(t);
      windMph.push(w);
      gustMph.push(Number((w * 1.4).toFixed(1)));
      windDirDeg.push(((215 + Math.round(wave * 40) + hr * 4) % 360 + 360) % 360);
      freezeFt.push(Math.max(1200, Math.round(freezeBase + diurnal * 170 + coldFront * 230)));
      weatherCode.push(s >= 0.3 ? 75 : s >= 0.1 ? 73 : s > 0 ? 71 : 3);
    }
    return { rawTimes, times, snowIn, rainIn, tempF, windMph, gustMph, windDirDeg, freezeFt, weatherCode };
  }

  function deriveBandForecasts(resort, f) {
    const mk = (tOff, wMult, sMult) => ({
      tempF: f.tempF.map(v => Number((v + tOff).toFixed(1))),
      snowIn: f.snowIn.map(v => Number((v * sMult).toFixed(2))),
      rainIn: (f.rainIn || []).map(v => v),
      windMph: f.windMph.map(v => Number((v * wMult).toFixed(1))),
      gustMph: (f.gustMph || f.windMph.map(w => w * 1.4)).map(v => Number((v * wMult).toFixed(1))),
      windDirDeg: (f.windDirDeg || []).slice(),
      freezeFt: f.freezeFt.slice(),
      weatherCode: (f.weatherCode || []).slice()
    });
    return {
      summit: mk(-((resort.summitFt - resort.midFt) / 1000) * 3.5, 1.28, 1.18),
      mid: mk(0, 1.0, 1.0),
      base: mk(((resort.midFt - resort.baseFt) / 1000) * 3.5, 0.78, 0.85)
    };
  }

  function initSnapshots() {
    state.resorts = FALLBACK_RESORTS.map(r => ({ ...r }));
    FALLBACK_RESORTS.forEach(r => {
      const f = buildSnapshotForecast(r);
      state.forecasts[r.id] = f;
      state.bandForecasts[r.id] = deriveBandForecasts(r, f);
      state.avyData[r.id] = { ...r.avySnapshot, zoneName: r.nwacZone, url: r.nwacUrl };
      state.passData[r.id] = { ...r.passSnapshot, passName: r.passName, passUrl: r.passUrl };
      state.snotelData[r.id] = { ...r.snotelSnapshot };

      const avgT = f.tempF.reduce((a, b) => a + b, 0) / f.tempF.length;
      const avgW = f.windMph.reduce((a, b) => a + b, 0) / f.windMph.length;
      const avgFr = Math.round(f.freezeFt.reduce((a, b) => a + b, 0) / f.freezeFt.length);
      const totSnow = Number(f.snowIn.reduce((a, b) => a + b, 0).toFixed(1));
      const s24 = Number(f.snowIn.slice(0, 24).reduce((a, b) => a + b, 0).toFixed(1));

      const makeBand = (label, elevFt, tOff, wMult, sMult) => {
        const st = classifyFallbackClient(elevFt, Number((avgT + tOff).toFixed(1)), Number((totSnow * sMult).toFixed(1)), Number((avgW * wMult).toFixed(1)), avgFr);
        const st24 = classifyFallbackClient(elevFt, Number((avgT + tOff).toFixed(1)), Number((s24 * sMult).toFixed(1)), Number((avgW * wMult).toFixed(1)), avgFr);
        return { label, elevFt, snowType: st, next24h: st24, next72h: st, snow24In: Number((s24 * sMult).toFixed(1)), snow72In: Number((totSnow * sMult).toFixed(1)), avgTempF: Number((avgT + tOff).toFixed(1)), avgWindMph: Number((avgW * wMult).toFixed(1)), maxGustMph: Number((avgW * wMult * 1.4).toFixed(1)) };
      };
      state.elevationBands[r.id] = {
        base: makeBand('Base', r.baseFt, ((r.midFt - r.baseFt) / 1000) * 3.5, 0.78, 0.85),
        mid: makeBand('Mid-Mountain', r.midFt, 0, 1.0, 1.0),
        summit: makeBand('Summit', r.summitFt, -((r.summitFt - r.midFt) / 1000) * 3.5, 1.28, 1.18)
      };
      state.windows12h[r.id] = [];
      state.tripDaysByResort[r.id] = [];

      // Client-side offline fallback timeline (12 x 6h blocks)
      const blocks = [];
      let bestWin = null;
      let freshB = { summit: 0, mid: 0, base: 0 };
      for (let b = 0; b < 12; b++) {
        const i0 = b * 6, i1 = Math.min(72, i0 + 6);
        const startLbl = f.times[i0] || `H${i0}`;
        const endLbl = i1 < f.times.length ? f.times[i1] : addOneHourLabelClient(f.times[i1 - 1]);
        const dateIso = typeof f.rawTimes?.[i0] === 'string' ? f.rawTimes[i0].slice(0, 10) : null;
        const bands = {};
        for (const [key, label, elevFt, tOff, wMult, sMult] of [
          ['summit', 'Summit', r.summitFt, -((r.summitFt - r.midFt) / 1000) * 3.5, 1.28, 1.18],
          ['mid', 'Mid-Mountain', r.midFt, 0, 1.0, 1.0],
          ['base', 'Base', r.baseFt, ((r.midFt - r.baseFt) / 1000) * 3.5, 0.78, 0.85]
        ]) {
          const s6 = Number((f.snowIn.slice(i0, i1).reduce((a, v) => a + v, 0) * sMult).toFixed(1));
          const t6 = Number((f.tempF.slice(i0, i1).reduce((a, v) => a + v, 0) / Math.max(1, i1 - i0) + tOff).toFixed(1));
          const w6 = Number(((f.windMph.slice(i0, i1).reduce((a, v) => a + v, 0) / Math.max(1, i1 - i0)) * wMult).toFixed(1));
          const fr6 = Math.round(f.freezeFt.slice(i0, i1).reduce((a, v) => a + v, 0) / Math.max(1, i1 - i0));
          freshB[key] = Number(((freshB[key] * (t6 <= 28.5 ? 0.9 : 0.7)) + (t6 < 32 ? s6 : 0)).toFixed(1));
          const st = classifyFallbackClient(elevFt, t6, s6, w6, fr6);
          const qScore = st.category === 'blower' ? 94 : st.category === 'dry' ? 88 : st.category === 'heavy' ? 66 : st.category === 'wind' ? 50 : st.category === 'rain' ? 14 : st.category === 'wet' ? 36 : 60;
          bands[key] = {
            ...st,
            qualityScore: qScore,
            transitionNote: null,
            metrics: { elevFt, tempF: t6, snowIn: s6, cumulativeFreshIn: freshB[key], rainIn: 0, windMph: w6, gustMph: Number((w6 * 1.4).toFixed(1)), freezeFt: fr6 }
          };
          if (!bestWin || qScore > bestWin.qualityScore) {
            bestWin = { blockIndex: b, rangeLabel: `${startLbl} – ${endLbl}`, bandKey: key, bandLabel: label, type: st.type, shortLabel: st.shortLabel, category: st.category, qualityScore: qScore, cumulativeFreshIn: freshB[key], tempF: t6, windMph: w6 };
          }
        }
        const mS = startLbl.match(/^([A-Za-z]{3})\s+(\d{1,2}[ap])$/);
        const mE = endLbl.match(/^([A-Za-z]{3})\s+(\d{1,2}[ap])$/);
        const hrMatch = startLbl.match(/(\d{1,2})([ap])$/);
        const hr24 = hrMatch ? ((Number(hrMatch[1]) % 12) + (hrMatch[2] === 'p' ? 12 : 0)) : 9;
        const midHr24 = (hr24 + 3) % 24;
        blocks.push({
          index: b, startHour: i0, endHour: i1, dateIso,
          dayLabel: mS ? mS[1] : '',
          shortTime: `${mS ? mS[2] : startLbl}–${mE ? mE[2] : endLbl}`,
          rangeLabel: `${startLbl} – ${mE ? mE[2] : endLbl}`,
          isDaylight: midHr24 >= 7 && midHr24 < 17,
          bands
        });
      }
      state.snowTimeline72h[r.id] = { blocks, bestWindow: bestWin, keyTransitions: [] };
    });
  }

  function applyDashboardPayload(payload) {
    if (!payload || !Array.isArray(payload.resorts) || payload.resorts.length === 0) return;
    state.syncedAt = payload.syncedAt || null;
    state.sources = {
      weather: payload.sources?.weather || 'snapshot',
      nwac: payload.sources?.nwac || 'snapshot',
      wsdot: payload.sources?.wsdot || 'snapshot',
      snotel: payload.sources?.snotel || 'snapshot'
    };

    state.resorts = payload.resorts.map(r => ({
      id: r.id,
      name: r.name,
      shortName: r.shortName,
      region: r.region,
      lat: r.lat,
      lon: r.lon,
      baseFt: r.baseFt,
      midFt: r.midFt,
      summitFt: r.summitFt,
      verticalFt: r.verticalFt,
      acres: r.acres,
      avgSnowIn: r.avgSnowIn,
      liftsTotal: r.liftsTotal,
      website: safeExternalUrl(r.website, FALLBACK_RESORTS.find(fr => fr.id === r.id)?.website || 'https://nwac.us/forecasts/avalanche'),
      nwacZone: r.avy?.zoneName || '',
      nwacUrl: safeExternalUrl(r.avy?.url, 'https://nwac.us/forecasts/avalanche'),
      passName: r.pass?.passName || '',
      passUrl: safeExternalUrl(r.pass?.passUrl, 'https://wsdot.com/travel/real-time/mountainpasses/'),
      baseDepthMidIn: r.baseDepthMidIn,
      baseReportedIn: r.baseReportedIn,
      summitReportedIn: r.summitReportedIn,
      depthGradientPer500Ft: r.depthGradientPer500Ft
    }));

    payload.resorts.forEach(r => {
      state.forecasts[r.id] = r.forecast;
      state.bandForecasts[r.id] = r.bandForecasts || deriveBandForecasts(r, r.forecast);
      state.avyData[r.id] = r.avy;
      state.passData[r.id] = r.pass;
      state.snotelData[r.id] = r.snotel;
      state.elevationBands[r.id] = r.elevationBands;
      state.windows12h[r.id] = r.windows12h || [];
      if (r.snowTimeline72h) state.snowTimeline72h[r.id] = r.snowTimeline72h;
      state.tripDaysByResort[r.id] = r.tripDays || [];
    });

    const sampleDays = state.tripDaysByResort[state.resorts[0]?.id] || [];
    if (sampleDays.length > 0 && !sampleDays.some(d => d.date === state.tripDayDate)) {
      const jan2 = sampleDays.find(d => d.date === '2027-01-02');
      const weekend = sampleDays.find(d => {
        const dt = new Date(`${d.date}T12:00:00Z`);
        return dt.getUTCDay() === 6 || dt.getUTCDay() === 0;
      });
      state.tripDayDate = (jan2 || weekend || sampleDays[0]).date;
    }

    updateSourceBadges();
  }

  function badgeVisual(el, label, status, compact = false) {
    if (!el) return;
    const isLive = status === 'live';
    const isStale = status === 'stale';
    if (compact) {
      el.textContent = `${label}: ${isLive ? 'Live' : isStale ? 'Stale' : 'Snap'}`;
      el.className = isLive
        ? 'px-2.5 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
        : 'px-2.5 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-900 dark:text-amber-200';
      return;
    }
    const dot = isLive ? 'bg-emerald-500 dark:bg-emerald-400' : isStale ? 'bg-yellow-500 dark:bg-yellow-300' : 'bg-amber-500 dark:bg-amber-300';
    const box = isLive
      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-900 dark:text-emerald-200'
      : 'bg-amber-500/15 border-amber-500/35 text-amber-900 dark:text-amber-200';
    el.className = `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${box}`;
    el.replaceChildren();
    const dotEl = document.createElement('span');
    dotEl.className = `w-1.5 h-1.5 rounded-full ${dot}`;
    el.appendChild(dotEl);
    el.appendChild(document.createTextNode(`${label}: ${isLive ? 'Live' : isStale ? 'Stale' : 'Snapshot'}`));
  }

  function updateSourceBadges() {
    badgeVisual(document.getElementById('weather-source-badge'), 'Weather', state.sources.weather, false);
    badgeVisual(document.getElementById('nwac-source-badge'), 'NWAC', state.sources.nwac, false);
    badgeVisual(document.getElementById('wsdot-source-badge'), 'WSDOT', state.sources.wsdot, false);
    badgeVisual(document.getElementById('snotel-source-badge'), 'SNOTEL', state.sources.snotel, false);

    badgeVisual(document.getElementById('m-weather-badge'), 'Weather', state.sources.weather, true);
    badgeVisual(document.getElementById('m-nwac-badge'), 'NWAC', state.sources.nwac, true);
    badgeVisual(document.getElementById('m-wsdot-badge'), 'WSDOT', state.sources.wsdot, true);
    badgeVisual(document.getElementById('m-snotel-badge'), 'SNOTEL', state.sources.snotel, true);

    const syncedEl = document.getElementById('last-synced-label');
    if (syncedEl && state.syncedAt) {
      syncedEl.textContent = `Synced ${formatPublishedTime(state.syncedAt)}`;
    }
  }

  function normWeights(w) {
    const s = (w.snow + w.freeze + w.wind + w.temp) || 1;
    return { snow: w.snow / s, freeze: w.freeze / s, wind: w.wind / s, temp: w.temp / s };
  }

  function scoreSnow(totalSnow72) {
    return Math.min(100, Math.max(0, Math.round(10 + (totalSnow72 / 20) * 90)));
  }

  function scoreFreezeRisk(resort, freezeArr) {
    const midFt = (resort.baseFt + resort.summitFt) / 2;
    let totalRisk = 0;
    for (const f of freezeArr) {
      if (f <= resort.baseFt - 400) totalRisk += 0;
      else if (f <= resort.baseFt + 300) totalRisk += 0.25;
      else if (f <= midFt) totalRisk += 0.55;
      else if (f <= resort.summitFt) totalRisk += 0.85;
      else totalRisk += 1.0;
    }
    return Math.round(Math.max(0, Math.min(100, (1 - totalRisk / Math.max(1, freezeArr.length)) * 100)));
  }

  function scoreWind(windArr) {
    const avg = windArr.reduce((a, b) => a + b, 0) / Math.max(1, windArr.length);
    const max = Math.max(...windArr);
    return Math.round(Math.max(5, Math.min(100, 100 - Math.max(0, avg - 8) * 2.4 - Math.max(0, max - 22) * 1.1)));
  }

  function scoreTemp(tempArr) {
    let total = 0;
    for (const t of tempArr) {
      if (t >= 18 && t <= 29) total += 100;
      else if (t > 29) total += Math.max(10, 100 - (t - 29) * 11);
      else total += Math.max(25, 100 - (18 - t) * 4.5);
    }
    return Math.round(total / Math.max(1, tempArr.length));
  }

  function computeFeelsLike(tempF, windMph) {
    if (tempF > 50 || windMph < 3) return Math.round(tempF);
    const v = Math.pow(windMph, 0.16);
    return Math.round(35.74 + 0.6215 * tempF - 35.75 * v + 0.4275 * tempF * v);
  }

  function estimateDepthAtElev(resort, targetFt) {
    const midFt = (resort.baseFt + resort.summitFt) / 2;
    const multiplier = Math.max(0.32, Math.min(1.65, 1 + ((targetFt - midFt) / 500) * resort.depthGradientPer500Ft));
    return Math.round(resort.baseDepthMidIn * multiplier);
  }

  function estimateTempAtElev(resort, targetFt) {
    const f = state.forecasts[resort.id];
    const midFt = (resort.baseFt + resort.summitFt) / 2;
    const avgMid = f.tempF.reduce((a, b) => a + b, 0) / Math.max(1, f.tempF.length);
    return Number((avgMid - ((targetFt - midFt) / 1000) * 3.5).toFixed(1));
  }

  function computeResortMetrics(resort) {
    const f = state.forecasts[resort.id];
    const totalSnow72 = Number(f.snowIn.reduce((a, b) => a + b, 0).toFixed(1));
    const snow24 = Number(f.snowIn.slice(0, 24).reduce((a, b) => a + b, 0).toFixed(1));
    const avgTempF = Number((f.tempF.reduce((a, b) => a + b, 0) / f.tempF.length).toFixed(1));
    const avgWindMph = Number((f.windMph.reduce((a, b) => a + b, 0) / f.windMph.length).toFixed(1));
    const maxWindMph = Number(Math.max(...f.windMph).toFixed(1));
    const maxGustMph = Number(Math.max(...(f.gustMph?.length ? f.gustMph : f.windMph)).toFixed(1));
    const avgFreezeFt = Math.round(f.freezeFt.reduce((a, b) => a + b, 0) / f.freezeFt.length);
    const subSnow = scoreSnow(totalSnow72);
    const subFreeze = scoreFreezeRisk(resort, f.freezeFt);
    const subWind = scoreWind(f.windMph);
    const subTemp = scoreTemp(f.tempF);
    const nw = normWeights(state.weights);
    const composite = Math.round(subSnow * nw.snow + subFreeze * nw.freeze + subWind * nw.wind + subTemp * nw.temp);

    let bestWinScore = -1, bestWinStart = 0;
    for (let i = 0; i <= f.snowIn.length - 6; i++) {
      const s6 = f.snowIn.slice(i, i + 6).reduce((a, b) => a + b, 0);
      const ws = Math.min(100, 15 + (s6 / 3.5) * 85) * nw.snow +
        scoreFreezeRisk(resort, f.freezeFt.slice(i, i + 6)) * nw.freeze +
        scoreWind(f.windMph.slice(i, i + 6)) * nw.wind +
        scoreTemp(f.tempF.slice(i, i + 6)) * nw.temp;
      if (ws > bestWinScore) { bestWinScore = ws; bestWinStart = i; }
    }
    const peakWindowLabel = `${f.times[bestWinStart]} – ${f.times[Math.min(Math.max(0, f.times.length - 1), bestWinStart + 5)]}`;
    const peakWindowSnow = Number(f.snowIn.slice(bestWinStart, bestWinStart + 6).reduce((a, b) => a + b, 0).toFixed(1));
    const avy = state.avyData[resort.id] || { lower: 2, middle: 2, upper: 2, note: '', problems: [] };
    const maxAvy = Math.max(avy.lower, avy.middle, avy.upper);
    return {
      resort, totalSnow72, snow24, avgTempF, feelsLikeF: computeFeelsLike(avgTempF, avgWindMph),
      avgWindMph, maxWindMph, maxGustMph, avgFreezeFt,
      subSnow, subFreeze, subWind, subTemp,
      contribSnow: Math.round(subSnow * nw.snow),
      contribFreeze: Math.round(subFreeze * nw.freeze),
      contribWind: Math.round(subWind * nw.wind),
      contribTemp: Math.round(subTemp * nw.temp),
      composite, peakWindowLabel, peakWindowSnow,
      maxAvy, avy,
      estBaseDepthIn: resort.baseReportedIn || estimateDepthAtElev(resort, resort.baseFt),
      estMidDepthIn: estimateDepthAtElev(resort, (resort.baseFt + resort.summitFt) / 2),
      estSummitDepthIn: resort.summitReportedIn || estimateDepthAtElev(resort, resort.summitFt)
    };
  }

  function scoreColor(score) {
    if (score >= 78) return { hex: '#34d399', text: 'text-emerald-700 dark:text-emerald-300', badge: 'bg-emerald-500/15 text-emerald-900 border-emerald-500/35 dark:bg-emerald-400/20 dark:text-emerald-200 dark:border-emerald-300/35', label: 'Prime Powder' };
    if (score >= 62) return { hex: '#38bdf8', text: 'text-sky-700 dark:text-sky-300', badge: 'bg-sky-500/15 text-sky-900 border-sky-500/35 dark:bg-sky-400/20 dark:text-sky-200 dark:border-sky-300/35', label: 'Strong Window' };
    if (score >= 46) return { hex: '#fbbf24', text: 'text-amber-700 dark:text-amber-300', badge: 'bg-amber-500/15 text-amber-900 border-amber-500/35 dark:bg-amber-400/20 dark:text-amber-200 dark:border-amber-300/35', label: 'Mixed / Fair' };
    return { hex: '#f87171', text: 'text-red-700 dark:text-red-300', badge: 'bg-red-500/15 text-red-900 border-red-500/35 dark:bg-red-400/20 dark:text-red-200 dark:border-red-300/35', label: 'Hold / Watch' };
  }

  function getSortedMetrics() {
    const list = state.resorts.map(computeResortMetrics);
    if (state.sortBy === 'snow72') return list.toSorted((a, b) => b.totalSnow72 - a.totalSnow72);
    if (state.sortBy === 'base') return list.toSorted((a, b) => b.estBaseDepthIn - a.estBaseDepthIn);
    if (state.sortBy === 'summit') return list.toSorted((a, b) => b.resort.summitFt - a.resort.summitFt);
    if (state.sortBy === 'wind') return list.toSorted((a, b) => a.avgWindMph - b.avgWindMph);
    return list.toSorted((a, b) => b.composite - a.composite);
  }

  function evaluateAlerts(metricsList) {
    const triggered = [], perRule = {};
    state.alerts.forEach(rule => {
      if (!rule.enabled) { perRule[rule.id] = []; return; }
      const matches = metricsList.filter(m =>
        (rule.resortId === 'all' || m.resort.id === rule.resortId) &&
        m.totalSnow72 >= Number(rule.minSnow72) &&
        m.maxWindMph <= Number(rule.maxWind) &&
        m.avgFreezeFt <= Number(rule.maxFreezeFt) &&
        m.maxAvy <= Number(rule.maxAvy)
      );
      perRule[rule.id] = matches;
      matches.forEach(m => triggered.push({ rule, resort: m.resort, metrics: m }));
    });
    return { triggered, perRule };
  }

  function destroyChart(key) {
    if (charts[key]) { charts[key].destroy(); charts[key] = null; }
  }

  function preserveViewportAnchor(anchorEl, fn) {
    if (!anchorEl || typeof anchorEl.getBoundingClientRect !== 'function') {
      fn();
      return;
    }
    const beforeTop = anchorEl.getBoundingClientRect().top;
    fn();
    const afterTop = anchorEl.getBoundingClientRect().top;
    const delta = afterTop - beforeTop;
    if (Math.abs(delta) >= 0.5) {
      window.scrollBy(0, delta);
    }
  }

  function upsertChart(key, canvasId, config) {
    const canvasEl = document.getElementById(canvasId);
    if (!canvasEl) return;
    const themeKey = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const existing = charts[key];
    if (
      existing &&
      existing.canvas === canvasEl &&
      existing.config.type === config.type &&
      existing._pwfTheme === themeKey &&
      existing.data.datasets.length === config.data.datasets.length
    ) {
      existing.data.labels = config.data.labels;
      config.data.datasets.forEach((ds, i) => {
        const target = existing.data.datasets[i];
        target.data = ds.data;
        target.label = ds.label;
        target.backgroundColor = ds.backgroundColor;
        target.borderColor = ds.borderColor;
      });
      existing.update('none');
      return;
    }
    destroyChart(key);
    charts[key] = new Chart(canvasEl, config);
    charts[key]._pwfTheme = themeKey;
  }

  function syncWeightSlidersUI() {
    const nw = normWeights(state.weights);
    ['snow', 'freeze', 'wind', 'temp'].forEach(k => {
      const el = document.getElementById(`w-${k}`);
      const lb = document.getElementById(`w-${k}-lbl`);
      if (el && el !== document.activeElement) el.value = Math.round(state.weights[k]);
      if (lb) lb.textContent = `${Math.round(nw[k] * 100)}%`;
    });
  }

  function getBandHourlySeries(resortId, bandKey = 'mid') {
    const mid = state.forecasts[resortId] || { times: [], rawTimes: [], tempF: [], snowIn: [], rainIn: [], windMph: [], gustMph: [], windDirDeg: [], freezeFt: [], weatherCode: [] };
    const b = state.bandForecasts[resortId]?.[bandKey];
    if (!b) return mid;
    return {
      times: mid.times || [],
      rawTimes: mid.rawTimes || [],
      tempF: b.tempF || mid.tempF || [],
      snowIn: b.snowIn || mid.snowIn || [],
      rainIn: b.rainIn || mid.rainIn || [],
      windMph: b.windMph || mid.windMph || [],
      gustMph: b.gustMph || mid.gustMph || b.windMph || [],
      windDirDeg: b.windDirDeg || mid.windDirDeg || [],
      freezeFt: b.freezeFt || mid.freezeFt || [],
      weatherCode: b.weatherCode || mid.weatherCode || []
    };
  }

  function getHourSnowCondition(resortId, hourIdx, bandKey = 'mid') {
    const blocks = state.snowTimeline72h[resortId]?.blocks || [];
    const blockIdx = Math.max(0, Math.min(blocks.length - 1, Math.floor(hourIdx / 6)));
    const series = state.forecasts[resortId];
    const hourDay = isHourDaylight(series?.times?.[hourIdx], series?.rawTimes?.[hourIdx]);
    const cond = blocks[blockIdx]?.bands?.[bandKey];
    if (cond) return { ...cond, isDaylight: hourDay, rangeLabel: blocks[blockIdx]?.rangeLabel || '' };
    const eb = state.elevationBands[resortId]?.[bandKey]?.snowType;
    return eb ? { ...eb, isDaylight: hourDay, rangeLabel: '' } : null;
  }

  function renderBandCardsHtml(resortId, windowKey = 'next72h') {
    const eb = state.elevationBands[resortId];
    if (!eb) return '';
    return ['summit', 'mid', 'base'].map(key => {
      const band = eb[key];
      const st = band[windowKey] || band.snowType;
      const sty = snowStyle(st.category);
      const m = st.metrics || {};
      const slrTag = st.slr ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white/60 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 text-slate-800 dark:text-slate-200 tabular-nums">SLR ${escapeHtml(st.slr)}</span>` : '';
      return `
        <div class="rounded-2xl border p-3.5 space-y-2 ${sty.card}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300/75">${escapeHtml(band.label)} · ${band.elevFt.toLocaleString()} ft</div>
              <div class="mt-1 flex items-center gap-1.5 flex-wrap">
                <span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${sty.badge}">
                  <i data-lucide="${snowIconName(st.category)}" class="w-3 h-3"></i>
                  ${escapeHtml(st.type)}
                </span>
                ${slrTag}
              </div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-base font-semibold text-sky-700 dark:text-sky-300 tabular-nums leading-none">${safeNum(m.snowIn, 0, 0, 500)}"</div>
              <div class="text-[9px] font-semibold uppercase text-slate-500 dark:text-slate-400 mt-0.5">${windowKey === 'next24h' ? '24h' : '72h'} snow</div>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-1.5 text-[11px] text-slate-800 dark:text-slate-200">
            <div><span class="text-[10px] text-slate-600 dark:text-slate-400 block">Temp</span><span class="font-semibold tabular-nums">${m.tempF != null ? escapeHtml(m.tempF) : '—'}°F</span></div>
            <div><span class="text-[10px] text-slate-600 dark:text-slate-400 block">Wind / Gust</span><span class="font-semibold tabular-nums">${m.windMph != null ? escapeHtml(m.windMph) : '—'}/${m.gustMph != null ? escapeHtml(m.gustMph) : '—'}</span></div>
            <div><span class="text-[10px] text-slate-600 dark:text-slate-400 block">Rain</span><span class="font-semibold tabular-nums">${safeNum(m.rainIn, 0, 0, 50)}"</span></div>
          </div>
          <p class="text-[11px] text-slate-700 dark:text-slate-300/85 leading-snug">${escapeHtml(st.summary)}</p>
        </div>
      `;
    }).join('');
  }

  function renderSnowTimelineWidget(resort, ids) {
    const titleEl = document.getElementById(ids.titleId);
    const pillEl = document.getElementById(ids.pillId);
    const gridEl = document.getElementById(ids.gridId);
    const detailEl = document.getElementById(ids.detailId);
    const transEl = document.getElementById(ids.transId);
    if (!titleEl || !pillEl || !gridEl || !detailEl || !transEl) return;

    const tl = state.snowTimeline72h[resort.id];
    const blocks = tl?.blocks || [];
    titleEl.textContent = `${ids.titlePrefix || '72-Hour Snow Conditions Forecast'} — ${resort.name}`;

    if (blocks.length === 0) {
      pillEl.innerHTML = '';
      gridEl.innerHTML = '<div class="text-xs text-slate-500 dark:text-slate-400 py-3">72-hour snow evolution timeline unavailable.</div>';
      detailEl.innerHTML = '';
      transEl.innerHTML = '';
      return;
    }

    if (tl.bestWindow) {
      const bw = tl.bestWindow;
      const bwSty = snowStyle(bw.category);
      pillEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-semibold ${bwSty.badge}">
        <span class="uppercase tracking-wider text-[9px] opacity-80">Best Window:</span>
        <span>${escapeHtml(bw.type)}</span>
        <span class="opacity-60">·</span>
        <span>${escapeHtml(bw.bandLabel)}</span>
        <span class="opacity-60">·</span>
        <span>${escapeHtml(bw.rangeLabel)}</span>
        <span class="tabular-nums opacity-80">(${safeNum(bw.cumulativeFreshIn, 0, 0, 500)}" fresh · Q${Math.round(safeNum(bw.qualityScore, 0, 0, 100))})</span>
      </span>`;
    } else {
      pillEl.innerHTML = '';
    }

    const rawSel = state.selectedTimelineBlock[resort.id];
    const fallbackIdx = Number.isInteger(tl.bestWindow?.blockIndex) ? tl.bestWindow.blockIndex : 0;
    const selectedIdx = Math.max(0, Math.min(blocks.length - 1, Number.isInteger(rawSel) ? rawSel : fallbackIdx));
    const colsStyle = `grid-template-columns: 88px repeat(${blocks.length}, minmax(76px, 1fr));`;

    const headerCells = blocks.map((blk, idx) => {
      const isSel = idx === selectedIdx;
      const showDay = idx === 0 || blk.dayLabel !== blocks[idx - 1].dayLabel;
      const dayBadge = blk.isDaylight
        ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-400" title="Daylight skiing window"></span>'
        : '<span class="inline-block w-1.5 h-1.5 rounded-full bg-slate-400/70" title="Overnight window"></span>';
      return `<button type="button" data-timeline-block="${idx}" aria-pressed="${isSel}" class="px-1 py-1 text-center rounded-lg transition ${isSel ? 'bg-slate-900/10 dark:bg-white/20 text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-300/75 hover:bg-slate-900/5 dark:hover:bg-white/10'}">
        <div class="text-[9px] font-semibold uppercase tracking-wider leading-tight flex items-center justify-center gap-1">${showDay ? escapeHtml(blk.dayLabel) : '&nbsp;'} ${dayBadge}</div>
        <div class="text-[10px] tabular-nums leading-tight mt-0.5">${escapeHtml(blk.shortTime)}</div>
      </button>`;
    }).join('');

    const bandRows = [
      ['summit', 'Summit', resort.summitFt],
      ['mid', 'Mid-Mtn', resort.midFt],
      ['base', 'Base', resort.baseFt]
    ].map(([key, label, elevFt]) => {
      const cells = blocks.map((blk, idx) => {
        const band = blk.bands?.[key];
        if (!band) return '<div></div>';
        const m = band.metrics || {};
        const sty = snowStyle(band.category);
        const isSel = idx === selectedIdx;
        const snowTxt = m.snowIn > 0 ? `+${m.snowIn}"` : (m.cumulativeFreshIn >= 0.5 ? `${m.cumulativeFreshIn}"f` : '—');
        const noteDot = band.transitionNote ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-65 shrink-0" aria-hidden="true"></span>' : '';
        const tooltip = `${label} · ${blk.rangeLabel}: ${band.type} (Q${band.qualityScore}) | New ${m.snowIn ?? 0}", Fresh ${m.cumulativeFreshIn ?? 0}", ${m.tempF ?? '—'}°F, Wind ${m.windMph ?? '—'}/${m.gustMph ?? '—'} mph${band.transitionNote ? ` · ${band.transitionNote}` : ''}`;
        return `<button type="button" data-timeline-block="${idx}" aria-pressed="${isSel}" title="${escapeHtml(tooltip)}" class="rounded-xl border px-1 py-1.5 text-center transition flex flex-col items-center justify-center gap-0.5 min-h-[48px] ${sty.card} ${isSel ? 'ring-2 ring-sky-500 dark:ring-white/80 shadow-sm relative z-10' : 'opacity-90 hover:opacity-100'}">
          <span class="text-[9px] font-semibold leading-tight text-slate-900 dark:text-white flex items-center justify-center gap-0.5 max-w-full"><span class="truncate">${escapeHtml(band.shortLabel || band.type)}</span>${noteDot}</span>
          <span class="text-[9px] tabular-nums text-slate-700 dark:text-slate-200/80 leading-none">${escapeHtml(snowTxt)} · ${Math.round(m.tempF ?? 0)}°</span>
        </button>`;
      }).join('');
      return `
        <div class="flex flex-col justify-center pr-2">
          <div class="text-[11px] font-semibold text-slate-900 dark:text-white leading-tight">${label}</div>
          <div class="text-[10px] text-slate-600 dark:text-slate-300/70 tabular-nums">${elevFt.toLocaleString()} ft</div>
        </div>
        ${cells}
      `;
    }).join('');

    gridEl.innerHTML = `<div class="grid gap-1.5 items-stretch" style="${colsStyle}">
      <div class="flex items-end pb-1 pr-2 text-[9px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Band</div>
      ${headerCells}
      ${bandRows}
    </div>`;

    const selBlock = blocks[selectedIdx];
    detailEl.innerHTML = [
      ['summit', 'Summit', resort.summitFt],
      ['mid', 'Mid-Mountain', resort.midFt],
      ['base', 'Base', resort.baseFt]
    ].map(([key, label]) => {
      const band = selBlock.bands?.[key];
      if (!band) return '';
      const m = band.metrics || {};
      const sty = snowStyle(band.category);
      const slrTag = band.slr
        ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/60 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 text-slate-800 dark:text-slate-200 tabular-nums">SLR ${escapeHtml(band.slr)}</span>`
        : '';
      const todTag = selBlock.isDaylight
        ? '<span class="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-200">Daylight</span>'
        : '<span class="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-slate-500/15 text-slate-700 dark:text-slate-300">Overnight</span>';
      const noteHtml = band.transitionNote
        ? `<div class="text-[10px] font-medium text-slate-800 dark:text-slate-100 bg-white/50 dark:bg-white/10 rounded-lg px-2.5 py-1.5">↳ ${escapeHtml(band.transitionNote)}</div>`
        : '';
      return `<div class="rounded-2xl border p-3.5 space-y-2 ${sty.card}">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300/75">${label} · ${(m.elevFt ?? 0).toLocaleString()} ft</span>
              ${todTag}
            </div>
            <div class="text-[10px] text-slate-600 dark:text-slate-300/70 mt-0.5">${escapeHtml(selBlock.rangeLabel)}</div>
            <div class="mt-1.5 flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${sty.badge}">
                <i data-lucide="${snowIconName(band.category, selBlock.isDaylight)}" class="w-3 h-3"></i>
                ${escapeHtml(band.type)}
              </span>
              ${slrTag}
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-lg font-semibold tabular-nums leading-none ${scoreColor(safeNum(band.qualityScore, 0, 0, 100)).text}">Q${Math.round(safeNum(band.qualityScore, 0, 0, 100))}</div>
            <div class="text-[9px] font-semibold uppercase text-slate-500 dark:text-slate-400 mt-0.5">quality</div>
          </div>
        </div>
        <div class="grid grid-cols-4 gap-1.5 text-[10px]">
          <div><span class="text-slate-600 dark:text-slate-400 block">New / Fresh</span><span class="font-semibold tabular-nums text-slate-900 dark:text-white">${safeNum(m.snowIn, 0, 0, 500)}" / ${safeNum(m.cumulativeFreshIn, 0, 0, 500)}"</span></div>
          <div><span class="text-slate-600 dark:text-slate-400 block">Temp</span><span class="font-semibold tabular-nums text-slate-900 dark:text-white">${m.tempF != null ? escapeHtml(m.tempF) : '—'}°F</span></div>
          <div><span class="text-slate-600 dark:text-slate-400 block">Wind / Gust</span><span class="font-semibold tabular-nums text-slate-900 dark:text-white">${m.windMph != null ? escapeHtml(m.windMph) : '—'}/${m.gustMph != null ? escapeHtml(m.gustMph) : '—'}</span></div>
          <div><span class="text-slate-600 dark:text-slate-400 block">Freeze Lvl</span><span class="font-semibold tabular-nums text-slate-900 dark:text-white">${Math.round(safeNum(m.freezeFt, 0, 0, 30000)).toLocaleString()} ft</span></div>
        </div>
        <p class="text-[11px] text-slate-700 dark:text-slate-200/85 leading-snug">${escapeHtml(band.summary)}</p>
        ${noteHtml}
      </div>`;
    }).join('');

    const transitions = Array.isArray(tl.keyTransitions) ? tl.keyTransitions.slice(0, 3) : [];
    transEl.innerHTML = transitions.length > 0
      ? transitions.map(t => `<span class="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-white/60 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 text-slate-800 dark:text-slate-200"><span class="text-sky-600 dark:text-sky-300 font-bold">•</span>${escapeHtml(t)}</span>`).join('')
      : '';

    gridEl.querySelectorAll('[data-timeline-block]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedTimelineBlock[resort.id] = Number(btn.getAttribute('data-timeline-block'));
        renderSnowTimelineWidget(resort, ids);
        if (ids.onSelect) ids.onSelect(state.selectedTimelineBlock[resort.id]);
        hydrateIcons();
      });
    });
  }

  function renderHeroSnowTimeline(active) {
    renderSnowTimelineWidget(active.resort, {
      titleId: 'hero-timeline-title',
      titlePrefix: '72-Hour Snow Conditions Forecast',
      pillId: 'hero-best-surface-pill',
      gridId: 'hero-snow-timeline',
      detailId: 'hero-timeline-detail',
      transId: 'hero-timeline-transitions'
    });
  }

  /* ------------------------------------------------------------------
     Apple Weather micro-visualization helpers
     ------------------------------------------------------------------ */
  const COMPASS_POINTS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const SUNRISE_HOUR = 7.87; // 7:52 AM Pacific — mid-winter northern latitude
  const SUNSET_HOUR = 16.4;  // 4:24 PM Pacific

  let svgGradUid = 0;
  const PACIFIC_CLOCK_FMT = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });

  function getCurrentPacificDecimalHour(fallbackRawTime) {
    try {
      const parts = PACIFIC_CLOCK_FMT.formatToParts(new Date());
      let hh = Number(parts.find(p => p.type === 'hour')?.value);
      const mm = Number(parts.find(p => p.type === 'minute')?.value);
      if (hh === 24) hh = 0;
      if (Number.isFinite(hh) && Number.isFinite(mm)) return hh + mm / 60;
    } catch {}
    const m = String(fallbackRawTime || '').match(/T(\d{2})/);
    return m ? Number(m[1]) : new Date().getHours();
  }

  function compassLabel(deg) {
    const n = Number(deg);
    if (!Number.isFinite(n)) return '—';
    const idx = Math.round((((n % 360) + 360) % 360) / 22.5) % 16;
    return COMPASS_POINTS[idx];
  }

  function formatClockHour(decHour) {
    const total = Math.round(decHour * 60);
    const hr24 = Math.floor(total / 60) % 24;
    const mm = total % 60;
    const hr12 = hr24 % 12 === 0 ? 12 : hr24 % 12;
    return `${hr12}:${String(mm).padStart(2, '0')} ${hr24 >= 12 ? 'PM' : 'AM'}`;
  }

  function hoursFromNowLabel(hours) {
    const h = Math.max(0, Math.round(hours));
    if (h === 0) return 'now';
    if (h < 24) return `${h}h`;
    const d = Math.floor(h / 24);
    const rem = h % 24;
    return rem === 0 ? `${d}d` : `${d}d ${rem}h`;
  }

  function formatDaylightCountdown(label, hours) {
    const mins = Math.max(0, Math.round(hours * 60));
    if (mins < 2) return `${label} now`;
    if (mins < 60) return `${label} in ${mins}m`;
    return `${label} in ${hoursFromNowLabel(hours)}`;
  }

  function formatHeroSummary(active, af) {
    const snowArr = Array.isArray(af?.snowIn) ? af.snowIn : [];
    const curSnow = Number(snowArr[0] ?? 0);
    const nextSnowHr = snowArr.findIndex(v => Number(v) >= 0.05);
    const peakBlock = state.snowTimeline72h[active.resort.id]?.bestWindow;
    const peakStartsInH = Math.max(0, (peakBlock?.blockIndex ?? 0) * 6);
    if (curSnow >= 0.05) {
      return `Snow is falling now — ${active.snow24}" expected over the next 24 hours.`;
    }
    if (nextSnowHr > 0) {
      return `Fresh snow starts in ${hoursFromNowLabel(nextSnowHr)} — ${active.totalSnow72}" expected over 72h${active.peakWindowSnow > 0 ? ` (${active.peakWindowSnow}" peak 6h)` : ''}.`;
    }
    if (peakBlock) {
      return `Dry stretch ahead — best surface (${peakBlock.type}) ${peakStartsInH === 0 ? 'now' : `in ${hoursFromNowLabel(peakStartsInH)}`} at ${peakBlock.bandLabel}.`;
    }
    return `Dry stretch ahead — freezing level near ${active.avgFreezeFt.toLocaleString()} ft, winds ${active.avgWindMph} mph.`;
  }

  function sunArcGeometry(nowHour) {
    const dayLen = SUNSET_HOUR - SUNRISE_HOUR;
    const t = Math.max(0, Math.min(1, (nowHour - SUNRISE_HOUR) / dayLen));
    const radius = 62;
    const cx = 84;
    const cy = 74;
    const angle = Math.PI * (1 - t);
    return {
      t,
      x: Number((cx + radius * Math.cos(angle)).toFixed(1)),
      y: Number((cy - radius * Math.sin(angle)).toFixed(1)),
      isDay: nowHour >= SUNRISE_HOUR && nowHour <= SUNSET_HOUR,
      hoursToSunset: SUNSET_HOUR - nowHour,
      hoursToSunrise: nowHour < SUNRISE_HOUR ? SUNRISE_HOUR - nowHour : 24 - nowHour + SUNRISE_HOUR
    };
  }

  function sparklineSvg(values, { stroke = '#38bdf8', fill = 'rgba(56,189,248,0.26)', width = 240, height = 56 } = {}) {
    const vals = (values || []).map(Number).filter(v => Number.isFinite(v));
    if (vals.length < 2) return '';
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const isFlat = max === min;
    const span = Math.max(0.01, max - min);
    const padY = 7;
    const pts = vals.map((v, i) => {
      const x = (i / (vals.length - 1)) * width;
      const y = isFlat
        ? height / 2
        : height - padY - ((v - min) / span) * (height - padY * 2);
      return [Number(x.toFixed(2)), Number(y.toFixed(2))];
    });
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const [cx, cy] = pts[i];
      const mx = (px + cx) / 2;
      d += ` Q ${px} ${py} ${mx.toFixed(2)} ${((py + cy) / 2).toFixed(2)}`;
      if (i === pts.length - 1) d += ` L ${cx} ${cy}`;
    }
    const area = `${d} L ${width} ${height} L 0 ${height} Z`;
    const last = pts[pts.length - 1];
    const gradId = `awSparkFill-${++svgGradUid}`;
    return `<svg class="aw-sparkline" viewBox="0 0 ${width} ${height}" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${fill}" />
          <stop offset="100%" stop-color="rgba(0,0,0,0)" />
        </linearGradient>
      </defs>
      <path d="${area}" fill="url(#${gradId})" class="aw-spark-area" />
      <path d="${d}" stroke="${stroke}" class="aw-spark-stroke" />
      <circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="#ffffff" stroke="rgba(0,0,0,0.25)" stroke-width="1" />
    </svg>`;
  }

  /* Micro-map: resort vertical profile with the freezing line drawn across it */
  function elevationProfileSvg(resort, freezeFt) {
    const w = 300;
    const h = 94;
    const padX = 6;
    const padY = 12;
    const base = Number(resort.baseFt) || 0;
    const summit = Number(resort.summitFt) || base + 1200;
    const span = Math.max(1, summit - base);
    const yFor = ft => {
      const t = Math.max(0, Math.min(1, (ft - base) / span));
      return h - padY - t * (h - padY * 2);
    };
    const top = h - padY;
    const usable = h - padY * 2;
    const ridge = [
      [padX, top],
      [w * 0.16, top - usable * 0.14],
      [w * 0.3, top - usable * 0.42],
      [w * 0.44, top - usable * 0.28],
      [w * 0.6, top - usable * 0.74],
      [w * 0.78, top - usable * 0.58],
      [w - padX, yFor(summit)],
      [w - padX, top]
    ];
    const poly = ridge.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const inRange = freezeFt >= base && freezeFt <= summit;
    const freezeY = yFor(freezeFt).toFixed(1);
    const labelY = Number(freezeY) < 20 ? Number(freezeY) + 10 : Number(freezeY) - 4;
    const freezeLine = inRange
      ? `<line x1="0" y1="${freezeY}" x2="${w}" y2="${freezeY}" stroke="var(--aw-freeze-stroke, #fbbf24)" stroke-width="1" stroke-dasharray="3 4" opacity="0.9" />
         <text x="${w - 2}" y="${labelY}" text-anchor="end" font-size="8" font-weight="600" fill="var(--aw-freeze-stroke, #fbbf24)">Freezing level</text>`
      : '';

    const midFt = (base + summit) / 2;
    const gradId = `awRidgeFill-${++svgGradUid}`;
    return `<svg viewBox="0 0 ${w} ${h}" class="w-full" style="height:94px" role="img" aria-label="Elevation profile of ${escapeHtml(resort.shortName)} with freezing level">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(148,190,232,0.5)" />
          <stop offset="100%" stop-color="rgba(148,190,232,0.06)" />
        </linearGradient>
      </defs>
      <polygon points="${poly}" fill="url(#${gradId})" stroke="rgba(148,190,232,0.55)" stroke-width="1" stroke-linejoin="round" />
      ${freezeLine}
      <text x="${padX}" y="${h - 1}" font-size="8" fill="currentColor" opacity="0.55">${base.toLocaleString()} ft</text>
      <text x="${w / 2}" y="${h - 1}" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55">${Math.round(midFt).toLocaleString()} ft</text>
      <text x="${w - padX}" y="${h - 1}" text-anchor="end" font-size="8" fill="currentColor" opacity="0.55">${summit.toLocaleString()} ft</text>
    </svg>`;
  }

  function renderAppleHourlyStrip(active) {
    const el = document.getElementById('aw-hourly-strip');
    if (!el) return;
    document.querySelectorAll('.hourly-band-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-hourly-band') === state.hourlyBand);
    });
    const series = getBandHourlySeries(active.resort.id, state.hourlyBand);
    const hourCount = Math.min(72, series.times.length);
    const peakSnow = Math.max(0.1, ...series.snowIn.slice(0, hourCount).map(v => Number(v) || 0));
    const items = [];
    for (let h = 0; h < hourCount; h++) {
      const label = series.times[h] || '';
      const dayPart = label.split(' ')[0] || '';
      const prevDayPart = h > 0 ? ((series.times[h - 1] || '').split(' ')[0] || '') : dayPart;
      if (h > 0 && dayPart && dayPart !== prevDayPart) {
        items.push(`<div class="flex flex-col items-center justify-center px-2.5 border-l border-slate-900/15 dark:border-white/15 text-[10px] font-semibold uppercase tracking-wider aw-t-muted">${escapeHtml(dayPart)}</div>`);
      }
      const cond = getHourSnowCondition(active.resort.id, h, state.hourlyBand);
      const iconName = snowIconName(cond?.category || 'packed', cond?.isDaylight ?? true);
      const s = Number(series.snowIn[h] ?? 0);
      const rIn = Number(series.rainIn?.[h] ?? 0);
      const precipText = s >= 0.05 ? `${s.toFixed(1)}"` : rIn >= 0.02 ? `${rIn.toFixed(2)}"r` : '·';
      const precipCls = s >= 0.05 ? 'text-sky-700 dark:text-sky-400 font-semibold' : rIn >= 0.02 ? 'text-amber-700 dark:text-amber-400 font-semibold' : 'aw-t-muted';
      const t = Math.round(series.tempF[h] ?? 0);
      const shortCond = cond?.shortLabel || cond?.type || '—';
      const isNow = h === 0;
      const barPct = s > 0 ? Math.max(12, Math.min(100, Math.round((s / peakSnow) * 100))) : 0;
      const iconTint = cond?.category === 'blower' || cond?.category === 'dry' || cond?.category === 'fresh'
        ? 'text-sky-600 dark:text-sky-300'
        : cond?.category === 'wind'
          ? 'text-amber-600 dark:text-amber-300'
          : cond?.category === 'rain'
            ? 'text-rose-600 dark:text-rose-300'
            : cond?.category === 'heavy'
              ? 'text-sky-700 dark:text-sky-200'
              : 'aw-t-muted';
      const tip = `${label}: ${cond?.type || '—'} | Temp ${t}°F, Snow ${s}", Wind ${series.windMph[h] ?? '—'} mph`;
      items.push(`<div title="${escapeHtml(tip)}" class="flex flex-col items-center gap-1.5 w-[76px] shrink-0 px-1.5 py-2.5 rounded-2xl transition ${isNow ? 'bg-slate-900/10 ring-1 ring-slate-900/15 dark:bg-white/[0.1] dark:ring-white/15' : 'hover:bg-slate-900/5 dark:hover:bg-white/[0.05]'}">
        <span class="text-[11px] font-semibold tracking-wide ${isNow ? 'aw-t-white' : 'aw-t-muted'}">${isNow ? 'Now' : escapeHtml(formatShortHourLabel(label))}</span>
        <i data-lucide="${iconName}" class="w-[18px] h-[18px] ${iconTint}"></i>
        <span class="text-[15px] font-medium tabular-nums aw-t-white leading-none">${t}°</span>
        <span class="text-[10px] tabular-nums leading-none ${precipCls}">${precipText}</span>
        <span class="aw-hour-bar"><i style="height:${barPct}%"></i></span>
        <span class="text-[9px] font-medium text-center leading-tight aw-t-muted truncate w-full">${escapeHtml(shortCond)}</span>
      </div>`);
    }
    el.innerHTML = items.join('');
  }

  function renderAppleBentoTiles(active) {
    const el = document.getElementById('aw-bento-tiles');
    if (!el) return;

    const resort = active.resort;
    const rid = resort.id;
    const f = state.forecasts[rid] || { tempF: [26], windMph: [10], gustMph: [15], snowIn: [0], freezeFt: [3000], windDirDeg: [225], rawTimes: [], times: [] };
    const curTemp = Math.round(f.tempF?.[0] ?? active.avgTempF);
    const curWind = Math.round(f.windMph?.[0] ?? active.avgWindMph);
    const curGust = Math.round(f.gustMph?.[0] ?? curWind);
    const rawDir = Number(f.windDirDeg?.[0]);
    const curDir = Number.isFinite(rawDir) ? ((Math.round(rawDir) % 360) + 360) % 360 : 225;
    const sc = scoreColor(active.composite);
    const adm = DANGER_META[Math.max(1, Math.min(5, Math.round(safeNum(active.maxAvy, 2, 1, 5))))] || DANGER_META[2];

    /* 1 — Powder score range slider */
    const scorePct = Math.max(4, Math.min(96, active.composite));

    /* 2 — Sun arc: daylight cycle + next powder window countdown */
    const nowHour = getCurrentPacificDecimalHour(f.rawTimes?.[0]);
    const arc = sunArcGeometry(nowHour);
    const bw = state.snowTimeline72h[rid]?.bestWindow;
    const bwStartH = Math.max(0, (bw?.blockIndex ?? 0) * 6);
    const windowHeadline = !bw
      ? 'Quiet stretch'
      : bwStartH === 0
        ? 'Active now'
        : `Opens in ${hoursFromNowLabel(bwStartH)}`;
    const daylightText = arc.isDay
      ? formatDaylightCountdown('Sunset', arc.hoursToSunset)
      : formatDaylightCountdown('Sunrise', arc.hoursToSunrise);

    /* 3 — Compass: current wind + direction */
    /* 4 — Freezing level range slider along the resort's vertical */
    const span = Math.max(500, resort.summitFt - resort.baseFt);
    const frPct = Math.max(4, Math.min(96, ((active.avgFreezeFt - resort.baseFt) / span) * 100));
    const frLabel = active.avgFreezeFt <= resort.baseFt
      ? 'Below base — all-mountain snow'
      : active.avgFreezeFt >= resort.summitFt
        ? 'Above summit — wet / rain risk'
        : 'Snow line sits mid-mountain';

    /* 5 — Avalanche danger segmented gauge */
    const avy = active.avy || { lower: 2, middle: 2, upper: 2 };
    const avyLevel = Math.max(1, Math.min(5, Math.round(safeNum(active.maxAvy, 2, 1, 5))));
    const avyColors = ['#34d399', '#fbbf24', '#fb923c', '#f87171', '#b91c1c'];
    const avyMarkerPct = ((avyLevel - 0.5) / 5) * 100;
    const uD = DANGER_META[avy.upper] || DANGER_META[2];
    const mD = DANGER_META[avy.middle] || DANGER_META[2];
    const lD = DANGER_META[avy.lower] || DANGER_META[2];

    /* 6 — Narrative insight + micro trend + elevation micro-map */
    const snowArray = (f.snowIn || []).map(v => Number(v) || 0);
    const next24 = Number(snowArray.slice(0, 24).reduce((a, b) => a + b, 0).toFixed(1));
    const following24 = Number(snowArray.slice(24, 48).reduce((a, b) => a + b, 0).toFixed(1));
    const tempSeries24 = (f.tempF || []).slice(0, 24).map(v => Number(v));
    const hasTemps = tempSeries24.length > 1 && tempSeries24.every(Number.isFinite);
    const snowTrend = next24 > following24 ? 'more' : next24 < following24 ? 'less' : 'the same as';
    const insightText = next24 === 0 && following24 === 0
      ? `${resort.shortName} stays dry over the next 48 hours. Freezing level near ${active.avgFreezeFt.toLocaleString()} ft.`
      : next24 === following24
        ? `${resort.shortName} holds steady: ${next24}" over the next 24 hours, the same as the following day. Freezing level near ${active.avgFreezeFt.toLocaleString()} ft.`
        : `${resort.shortName} sees ${next24}" over the next 24 hours — ${snowTrend} than the following day's ${following24}". Freezing level near ${active.avgFreezeFt.toLocaleString()} ft.`;

    el.innerHTML = `
      <!-- Module 1 · Powder Score range slider -->
      <div class="aw-module col-span-1 lg:col-span-4">
        <div class="aw-module-head">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Powder Score
        </div>
        <div>
          <div id="bento-score-val" class="aw-module-value">${active.composite}</div>
          <div id="bento-score-label" class="text-sm font-semibold mt-1 ${sc.text}">${sc.label}</div>
        </div>
        <div class="space-y-1.5">
          <div class="aw-score-track">
            <span id="bento-score-dot" class="aw-score-dot" style="left:${scorePct}%"></span>
          </div>
          <div class="flex items-center justify-between text-[10px] tabular-nums aw-t-muted">
            <span>0</span><span>100</span>
          </div>
          <div id="bento-score-peak" class="aw-module-sub truncate">Peak 6h · ${escapeHtml(active.peakWindowLabel)}</div>
        </div>
      </div>

      <!-- Module 2 · Next window — sun arc -->
      <div class="aw-module col-span-1 lg:col-span-4">
        <div class="aw-module-head">
          <i data-lucide="sun" class="w-3.5 h-3.5"></i> Next Window
        </div>
        <div>
          <div class="aw-module-value aw-module-value--text">${escapeHtml(windowHeadline)}</div>
          <div class="aw-module-sub mt-1 truncate">${bw ? escapeHtml(bw.rangeLabel) : 'No clear window in the next 72 hours'}</div>
        </div>
        <div>
          <svg viewBox="0 0 168 88" class="w-full aw-t-muted" style="height:82px" aria-hidden="true">
            <path d="M 22 74 A 62 62 0 0 1 146 74" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="1 6" stroke-linecap="round" opacity="0.4"/>
            <line x1="0" y1="74" x2="168" y2="74" stroke="currentColor" stroke-width="1" opacity="0.2"/>
            <circle cx="${arc.x}" cy="${arc.y}" r="7" fill="rgba(251,191,36,0.28)"/>
            <circle cx="${arc.x}" cy="${arc.y}" r="3.4" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>
          </svg>
          <div class="flex items-center justify-between gap-1 text-[10px] tabular-nums aw-t-muted">
            <span>${formatClockHour(SUNRISE_HOUR)}</span>
            <span>${formatClockHour(SUNSET_HOUR)}</span>
          </div>
          <div class="text-center text-[10px] tabular-nums aw-t-muted mt-0.5">${escapeHtml(daylightText)}</div>
        </div>
      </div>

      <!-- Module 3 · Wind — compass dial -->
      <div class="aw-module col-span-2 lg:col-span-4">
        <div class="aw-module-head">
          <i data-lucide="wind" class="w-3.5 h-3.5"></i> Wind
        </div>
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="aw-module-value">${curWind}<span class="aw-module-unit">mph</span></div>
            <div class="aw-module-sub mt-1 tabular-nums">${compassLabel(curDir)} · ${curDir}°</div>
          </div>
          <svg viewBox="0 0 88 88" class="w-[74px] h-[74px] shrink-0 aw-t-muted" aria-hidden="true">
            <circle cx="44" cy="44" r="34" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22"/>
            <circle cx="44" cy="44" r="28" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1 5" opacity="0.35"/>
            <g fill="currentColor" font-size="7" font-weight="600" text-anchor="middle" opacity="0.55">
              <text x="44" y="11">N</text>
              <text x="79" y="47">E</text>
              <text x="44" y="82">S</text>
              <text x="9" y="47">W</text>
            </g>
            <g class="aw-compass-needle" style="transform:rotate(${curDir}deg)">
              <line x1="44" y1="44" x2="44" y2="18" stroke="var(--aw-accent)" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="44" cy="18" r="3" fill="#ffffff" stroke="var(--aw-accent)" stroke-width="1.5"/>
            </g>
            <circle cx="44" cy="44" r="3" fill="currentColor" opacity="0.5"/>
          </svg>
        </div>
        <div class="aw-module-sub tabular-nums">Gusts ${curGust} mph · 72h peak ${Math.round(active.maxGustMph)} mph</div>
      </div>

      <!-- Module 4 · Freezing level range slider -->
      <div class="aw-module col-span-2 lg:col-span-6">
        <div class="aw-module-head">
          <i data-lucide="thermometer-snowflake" class="w-3.5 h-3.5"></i> Freezing Level
        </div>
        <div class="flex items-end justify-between gap-3">
          <div class="aw-module-value">${active.avgFreezeFt.toLocaleString()}<span class="aw-module-unit">ft</span></div>
          <div class="aw-module-sub text-right">${escapeHtml(frLabel)}</div>
        </div>
        <div class="space-y-1.5">
          <div class="aw-temp-track">
            <div class="aw-temp-bar" style="left:0%;width:${frPct}%"></div>
            <span class="aw-temp-dot" style="left:${frPct}%"></span>
          </div>
          <div class="flex items-center justify-between text-[10px] tabular-nums aw-t-muted">
            <span>Base ${resort.baseFt.toLocaleString()} ft</span>
            <span>${curTemp}°F at mid-mountain</span>
            <span>Summit ${resort.summitFt.toLocaleString()} ft</span>
          </div>
        </div>
      </div>

      <!-- Module 5 · Avalanche danger segmented gauge -->
      <div class="aw-module col-span-2 lg:col-span-6">
        <div class="aw-module-head">
          <i data-lucide="shield-alert" class="w-3.5 h-3.5"></i> Avalanche Danger
        </div>
        <div class="flex items-end justify-between gap-3 flex-wrap">
          <div>
            <div class="aw-module-value aw-module-value--text">${escapeHtml(adm.label)}</div>
            <div class="aw-module-sub mt-1 truncate">${escapeHtml(resort.nwacZone.split('(')[0].trim())}</div>
          </div>
          <div class="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <div class="rounded-lg border px-2.5 py-1 ${uD.cls}"><span class="block opacity-75">Upper</span><span class="font-bold">${Math.round(safeNum(avy.upper, 2, 1, 5))}</span></div>
            <div class="rounded-lg border px-2.5 py-1 ${mD.cls}"><span class="block opacity-75">Near</span><span class="font-bold">${Math.round(safeNum(avy.middle, 2, 1, 5))}</span></div>
            <div class="rounded-lg border px-2.5 py-1 ${lD.cls}"><span class="block opacity-75">Below</span><span class="font-bold">${Math.round(safeNum(avy.lower, 2, 1, 5))}</span></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="aw-seg-gauge">
            ${avyColors.map((c, i) => `<span style="color:${c}" class="${i < avyLevel ? 'is-lit' : ''}"></span>`).join('')}
            <span class="aw-seg-marker" style="left:${avyMarkerPct.toFixed(1)}%"></span>
          </div>
          <div class="flex items-center justify-between text-[9px] aw-t-muted">
            <span>Low</span><span>Moderate</span><span>Considerable</span><span>High</span><span>Extreme</span>
          </div>
        </div>
      </div>

      <!-- Module 6 · Narrative insight + micro trend + elevation micro-map -->
      <div class="aw-module col-span-2 lg:col-span-12">
        <div class="aw-module-head">
          <i data-lucide="message-square-quote" class="w-3.5 h-3.5"></i> Outlook
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <p class="text-[15px] leading-snug aw-t-white">${escapeHtml(insightText)}</p>
            <ul class="space-y-1.5 text-[12px] aw-t-muted">
              <li class="flex items-start gap-2"><span class="mt-[7px] w-1 h-1 rounded-full bg-sky-400 shrink-0"></span>Peak winds ${Math.round(active.maxWindMph)} mph, gusting to ${Math.round(active.maxGustMph)} mph.</li>
              <li class="flex items-start gap-2"><span class="mt-[7px] w-1 h-1 rounded-full bg-sky-400 shrink-0"></span>Best 6-hour window ${escapeHtml(active.peakWindowLabel)} — ${escapeHtml(String(active.snow24))}" expected in the first 24 hours.</li>
              <li class="flex items-start gap-2"><span class="mt-[7px] w-1 h-1 rounded-full bg-sky-400 shrink-0"></span>Estimated base depth ${active.estBaseDepthIn}" · summit ${active.estSummitDepthIn}".</li>
            </ul>
          </div>
          <div class="space-y-3">
            <div class="aw-mini-panel">
              <div class="flex items-center justify-between text-[10px] uppercase tracking-wider aw-t-muted mb-1">
                <span>Temperature · next 24 h</span>
                <span class="tabular-nums">${hasTemps ? `${Math.round(Math.min(...tempSeries24))}°–${Math.round(Math.max(...tempSeries24))}°` : '—'}</span>
              </div>
              ${hasTemps ? sparklineSvg(tempSeries24, { stroke: '#fb7185', fill: 'rgba(251,113,133,0.28)' }) : ''}
            </div>
            <div class="aw-mini-panel">
              <div class="flex items-center justify-between text-[10px] uppercase tracking-wider aw-t-muted mb-1">
                <span>Snow line · ${escapeHtml(resort.shortName)}</span>
                <span class="tabular-nums">${active.avgFreezeFt.toLocaleString()} ft</span>
              </div>
              ${elevationProfileSvg(resort, active.avgFreezeFt)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderApple7DayList(active) {
    const el = document.getElementById('aw-7day-list');
    if (!el) return;
    const days = state.tripDaysByResort[active.resort.id] || [];
    if (days.length === 0) {
      el.innerHTML = '<div class="py-4 text-xs text-slate-500 dark:text-slate-400">7-day forecast unavailable in offline snapshot.</div>';
      return;
    }
    const minLo = Math.min(...days.map(d => d.lowF ?? 20));
    const maxHi = Math.max(...days.map(d => d.highF ?? 32));
    const span = Math.max(4, maxHi - minLo);
    const curTemp = state.forecasts[active.resort.id]?.tempF?.[0] ?? active.avgTempF;

    el.innerHTML = days.map((day, idx) => {
      const dt = new Date(`${day.date}T12:00:00Z`);
      const dayLbl = idx === 0 ? 'Today' : new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(dt);
      const midCond = day.snowTypes?.mid || state.elevationBands[active.resort.id]?.mid?.snowType;
      const sty = snowStyle(midCond?.category || 'packed');
      const leftPct = Math.max(0, Math.min(92, (((day.lowF ?? minLo) - minLo) / span) * 100));
      const widthPct = Math.max(8, Math.min(100 - leftPct, (((day.highF ?? maxHi) - (day.lowF ?? minLo)) / span) * 100));
      const curDotPct = idx === 0 ? Math.max(0, Math.min(100, ((curTemp - minLo) / span) * 100)) : null;
      const snowVal = Number(day.snowIn ?? 0);
      const isSelected = state.tripDayDate === day.date;

      return `<button type="button" data-pick-day="${escapeHtml(day.date)}" class="w-full py-2.5 px-2 rounded-xl flex items-center gap-2 sm:gap-3 text-left transition ${isSelected ? 'bg-slate-900/10 dark:bg-white/10' : 'hover:bg-slate-900/5 dark:hover:bg-white/10'}">
        <span class="w-11 text-xs font-semibold aw-t-white shrink-0">${escapeHtml(dayLbl)}</span>
        <div class="flex flex-col items-center w-9 shrink-0">
          <i data-lucide="${snowIconName(midCond?.category || 'packed', true)}" class="w-4 h-4 ${snowVal >= 1 ? 'text-sky-600 dark:text-sky-400' : 'aw-t-muted'}"></i>
          ${snowVal >= 0.1 ? `<span class="text-[9px] font-semibold text-sky-700 dark:text-sky-400 tabular-nums">${snowVal}"</span>` : `<span class="text-[9px] text-transparent">0"</span>`}
        </div>
        <span class="px-2 py-0.5 rounded-full border text-[10px] font-semibold shrink-0 w-[96px] text-center truncate ${sty.badge}">${escapeHtml(midCond?.shortLabel || midCond?.type || '—')}</span>
        <span class="text-xs aw-t-muted tabular-nums w-7 text-right shrink-0">${Math.round(safeNum(day.lowF, 0, -60, 120))}°</span>
        <div class="aw-temp-track flex-1 min-w-[44px]">
          <div class="aw-temp-bar" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div>
          ${curDotPct !== null ? `<span class="aw-temp-dot" style="left:${curDotPct.toFixed(1)}%"></span>` : ''}
        </div>
        <span class="text-xs font-semibold text-slate-900 dark:text-white tabular-nums w-7 shrink-0">${Math.round(safeNum(day.highF, 0, -60, 120))}°</span>
      </button>`;
    }).join('');

    el.querySelectorAll('[data-pick-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tripDayDate = btn.getAttribute('data-pick-day');
        renderApple7DayList(active);
        renderTripDayCard(getSortedMetrics());
        hydrateIcons();
      });
    });
  }

  function renderTickerAndQuickSelect(sorted) {
    const qSel = document.getElementById('quick-resort-select');
    if (qSel.options.length === 0) {
      state.resorts.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id; opt.textContent = r.name;
        qSel.appendChild(opt);
      });
    }
    qSel.value = state.selectedResortId;

    const tickerEl = document.getElementById('station-ticker');
    const prevTickerScroll = tickerEl.scrollLeft;
    tickerEl.innerHTML = sorted.map(m => {
      const c = m.composite >= 78 ? 'text-emerald-700 dark:text-emerald-300' : m.composite >= 62 ? 'text-sky-700 dark:text-sky-300' : 'text-amber-700 dark:text-amber-300';
      const active = m.resort.id === state.selectedResortId
        ? 'bg-white/95 dark:bg-white/20 border-slate-900/15 dark:border-white/30 text-slate-900 dark:text-white shadow-sm'
        : 'bg-white/45 dark:bg-white/5 border-slate-900/10 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:bg-white/75 dark:hover:bg-white/15';
      return `<button type="button" data-ticker-id="${escapeHtml(m.resort.id)}" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border transition ${active}">
        <span class="font-semibold">${escapeHtml(m.resort.shortName)}</span>
        <span class="opacity-75 tabular-nums">${Math.round(state.forecasts[m.resort.id]?.tempF?.[0] ?? m.avgTempF)}°</span>
        <span class="text-sky-700 dark:text-sky-300 tabular-nums">${m.totalSnow72}"</span>
        <span class="font-bold tabular-nums ${c}">${m.composite}</span>
      </button>`;
    }).join('');
    tickerEl.scrollLeft = prevTickerScroll;
    document.querySelectorAll('[data-ticker-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedResortId = btn.getAttribute('data-ticker-id');
        state.snotelResortId = state.selectedResortId;
        renderAll();
      });
    });
  }

  function computeTripDayScore(resort, m, dayRec, nw) {
    const highF = dayRec ? dayRec.highF : Math.round(m.avgTempF + 4);
    const lowF = dayRec ? dayRec.lowF : Math.round(m.avgTempF - 6);
    const wind = dayRec ? dayRec.windMph : Math.round(m.avgWindMph);
    const snow = dayRec ? dayRec.snowIn : Number((m.totalSnow72 / 3).toFixed(1));
    const freeze = dayRec ? dayRec.freezeFt : m.avgFreezeFt;
    return Math.round(
      scoreSnow(snow * 2.5) * nw.snow +
      scoreFreezeRisk(resort, [freeze]) * nw.freeze +
      scoreWind([wind, dayRec ? dayRec.gustMph : wind + 6]) * nw.wind +
      scoreTemp([(highF + lowF) / 2]) * nw.temp
    );
  }

  function renderTripDayCard(sorted) {
    const daySel = document.getElementById('trip-day-select');
    const firstDays = state.tripDaysByResort[state.resorts[0]?.id] || [];
    const desiredDates = firstDays.length > 0 ? firstDays.map(d => d.date) : [];

    if (desiredDates.length > 0) {
      const currentOpts = Array.from(daySel.options).map(o => o.value).join(',');
      if (currentOpts !== desiredDates.join(',')) {
        daySel.replaceChildren();
        desiredDates.forEach(dateStr => {
          const opt = document.createElement('option');
          opt.value = dateStr;
          opt.textContent = formatDateHeading(dateStr) + (dateStr === '2027-01-02' ? ' (Bluewood Trip)' : '');
          daySel.appendChild(opt);
        });
      }
      if (!desiredDates.includes(state.tripDayDate)) state.tripDayDate = desiredDates[0];
      daySel.value = state.tripDayDate;
      document.getElementById('trip-day-heading').textContent = formatDateHeading(state.tripDayDate);
    } else {
      document.getElementById('trip-day-heading').textContent = 'Next 72 Hours (Snapshot)';
    }

    ['trip-slot-1', 'trip-slot-2', 'trip-slot-3'].forEach((id, i) => {
      const sel = document.getElementById(id);
      if (sel.options.length === 0) {
        state.resorts.forEach(r => {
          const opt = document.createElement('option');
          opt.value = r.id; opt.textContent = r.name;
          sel.appendChild(opt);
        });
      }
      sel.value = state.tripSlots[i];
    });

    const nw = normWeights(state.weights);
    const cards = state.tripSlots.map((rid, slotIdx) => {
      const m = sorted.find(x => x.resort.id === rid) || sorted[0];
      const r = m.resort;
      const days = state.tripDaysByResort[rid] || [];
      const dayRec = days.find(d => d.date === state.tripDayDate) || days[0] || null;
      const isBluewoodJan2 = rid === 'bluewood' && state.tripDayDate === '2027-01-02';

      const highF = dayRec ? dayRec.highF : Math.round(m.avgTempF + 4);
      const lowF = dayRec ? dayRec.lowF : Math.round(m.avgTempF - 6);
      const wind = dayRec ? dayRec.windMph : Math.round(m.avgWindMph);
      const snow = dayRec ? dayRec.snowIn : Number((m.totalSnow72 / 3).toFixed(1));
      const freeze = dayRec ? dayRec.freezeFt : m.avgFreezeFt;
      const cond = snow >= 4 ? 'Fresh snowfall' : snow >= 1.5 ? 'Light snow' : (dayRec?.rainIn >= 0.08 ? 'Rain / mix' : 'Partly sunny / dry');

      const dayScore = computeTripDayScore(r, m, dayRec, nw);
      const sc = scoreColor(dayScore);
      const eb = state.elevationBands[rid];
      const dayTypes = dayRec?.snowTypes || {
        base: eb?.base?.snowType,
        mid: eb?.mid?.snowType,
        summit: eb?.summit?.snowType
      };

      const renderMiniBand = (lbl, st) => {
        if (!st) return '';
        const sty = snowStyle(st.category);
        return `<div class="flex items-center justify-between gap-2 text-[11px]">
          <span class="text-slate-500 dark:text-slate-400">${lbl}</span>
          <span class="font-semibold px-1.5 py-0.5 rounded border text-[10px] ${sty.badge}">${escapeHtml(st.shortLabel || st.type)}</span>
        </div>`;
      };

      const layerTip = highF <= 22 ? 'Midweight fleece + insulated shell · Low-light rose lens' : highF <= 30 ? 'Light base + shell · Amber/yellow lens' : 'Breathable softshell · Clear or polarized lens';

      return `
        <div class="p-4 sm:p-5 space-y-3 ${slotIdx === 0 && isBluewoodJan2 ? 'bg-sky-500/10' : ''}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
                ${isBluewoodJan2 ? '<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-wu-blue text-white">Trip Pin</span>' : ''}
              </div>
              <p class="text-[11px] text-slate-600 dark:text-slate-300/75">${escapeHtml(cond)} · ${escapeHtml(r.liftsTotal)} lifts</p>
            </div>
            <div class="text-right shrink-0">
              <span data-trip-score-slot="${slotIdx}" class="text-xl font-bold tabular-nums ${sc.text}">${dayScore}</span>
              <span class="block text-[9px] uppercase font-semibold text-slate-500 dark:text-slate-400">score</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="wu-subcard px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">High / Low</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${highF}°F / ${lowF}°F</span>
            </div>
            <div class="wu-subcard px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Day Snow</span>
              <span class="font-bold text-sky-700 dark:text-sky-300 tabular-nums">${snow} in</span>
            </div>
            <div class="wu-subcard px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Wind / Freeze</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${wind} mph · ${freeze.toLocaleString()} ft</span>
            </div>
            <div class="wu-subcard px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Base / Summit</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${m.estBaseDepthIn}" / ${m.estSummitDepthIn}"</span>
            </div>
          </div>

          <div class="wu-subcard p-2.5 space-y-1">
            <div class="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Snow Type by Elevation</div>
            ${renderMiniBand('Summit', dayTypes.summit)}
            ${renderMiniBand('Mid-Mtn', dayTypes.mid)}
            ${renderMiniBand('Base', dayTypes.base)}
          </div>

          <div class="text-[11px] pt-1 border-t border-slate-900/10 dark:border-white/10">
            <span class="font-semibold text-slate-700 dark:text-slate-200">Kit / Lens:</span>
            <span class="text-slate-600 dark:text-slate-300">${escapeHtml(layerTip)}</span>
          </div>
        </div>
      `;
    });
    document.getElementById('trip-comparison-grid').innerHTML = cards.join('');
  }

  function renderAll() {
    syncWeightSlidersUI();
    const sorted = getSortedMetrics();
    const best = sorted.toSorted((a, b) => b.composite - a.composite)[0];
    if (!best) return;
    const alertEval = evaluateAlerts(sorted);
    renderTickerAndQuickSelect(sorted);

    const navBadge = document.getElementById('nav-alert-count');
    const banner = document.getElementById('triggered-banner');
    if (alertEval.triggered.length > 0) {
      navBadge.textContent = String(alertEval.triggered.length);
      navBadge.classList.remove('hidden');
      banner.classList.remove('hidden');
      const names = [...new Set(alertEval.triggered.map(t => t.resort.name))];
      document.getElementById('triggered-banner-title').textContent = `${alertEval.triggered.length} alert match${alertEval.triggered.length === 1 ? '' : 'es'} active`;
      document.getElementById('triggered-banner-detail').textContent = `for ${names.slice(0, 3).join(', ')}${names.length > 3 ? ` +${names.length - 3} more` : ''}.`;
    } else {
      navBadge.classList.add('hidden');
      banner.classList.add('hidden');
    }

    const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
    const curCond = getHourSnowCondition(active.resort.id, 0, 'mid') || state.elevationBands[active.resort.id]?.mid?.snowType;
    applyAtmosphericSky(curCond?.category || 'packed');

    if (state.activeTab === 'overview') renderOverview(sorted, best, alertEval);
    if (state.activeTab === 'deepdive') renderDeepDive(sorted);
    if (state.activeTab === 'snotel') renderSnotel();
    if (state.activeTab === 'elevation') renderElevation();
    if (state.activeTab === 'lapse') renderLapse();
    if (state.activeTab === 'safety') renderSafety();
    if (state.activeTab === 'backtest') renderBacktest();
    if (state.activeTab === 'alerts') renderAlerts(alertEval);

    hydrateIcons();
  }

  function makeSnowTooltipCallbacks(resortId, getBandKey, hourOffset = 0) {
    return {
      afterTitle: (items) => {
        if (!items?.length) return '';
        const hIdx = items[0].dataIndex + hourOffset;
        const cond = getHourSnowCondition(resortId, hIdx, getBandKey());
        if (!cond) return '';
        const fresh = cond.metrics?.cumulativeFreshIn ?? 0;
        return `Snow: ${cond.type} (${fresh}" fresh)`;
      },
      afterBody: (items) => {
        if (!items?.length) return '';
        const hIdx = items[0].dataIndex + hourOffset;
        const cond = getHourSnowCondition(resortId, hIdx, getBandKey());
        return cond?.transitionNote ? [`↳ ${cond.transitionNote}`] : [];
      }
    };
  }

  function renderOverview(sorted, best, alertEval) {
    const pal = chartPalette();
    const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
    const byScore = sorted.toSorted((a, b) => b.composite - a.composite);
    const activeRank = byScore.findIndex(x => x.resort.id === active.resort.id) + 1;
    const isTop = active.resort.id === best.resort.id;
    const sc = scoreColor(active.composite);
    const af = state.forecasts[active.resort.id];

    const curTemp = Math.round(af.tempF[0] ?? active.avgTempF);
    const curWind = Math.round(af.windMph[0] ?? active.avgWindMph);
    const curFeels = computeFeelsLike(curTemp, curWind);
    const day24Temps = af.tempF.slice(0, Math.min(24, af.tempF.length));
    const hi24 = Math.round(Math.max(...day24Temps));
    const lo24 = Math.round(Math.min(...day24Temps));
    const curCond = getHourSnowCondition(active.resort.id, 0, 'mid') || state.elevationBands[active.resort.id]?.mid?.snowType;
    applyAtmosphericSky(curCond?.category || 'packed');

    const kickerEl = document.getElementById('hero-kicker-label');
    if (kickerEl) {
      kickerEl.textContent = isTop
        ? 'TOP 72-HOUR POWDER WINDOW · #1'
        : `SELECTED SKI AREA · RANKED #${activeRank} OF ${byScore.length}`;
    }
    document.getElementById('best-resort-name').textContent = active.resort.name;
    document.getElementById('best-window-region').textContent = `${active.resort.region} · ${active.resort.baseFt.toLocaleString()}–${active.resort.summitFt.toLocaleString()} ft`;
    const bigTempEl = document.getElementById('hero-big-temp');
    if (bigTempEl) bigTempEl.textContent = `${curTemp}°`;

    const snowCondEl = document.getElementById('hero-snow-condition');
    if (snowCondEl) {
      const sty = snowStyle(curCond?.category || 'packed');
      snowCondEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${sty.badge}">
        <i data-lucide="${snowIconName(curCond?.category || 'packed', curCond?.isDaylight ?? true)}" class="w-3.5 h-3.5"></i>
        ${escapeHtml(curCond?.type || 'Packed Powder')}
      </span>
      <span class="aw-t-muted text-sm">Feels Like: ${curFeels}°</span>`;
    }

    const hiLoEl = document.getElementById('hero-hi-lo');
    if (hiLoEl) hiLoEl.textContent = `H:${hi24}°  L:${lo24}°  ·  72h Snow: ${active.totalSnow72}"`;

    document.getElementById('best-window-summary').textContent = formatHeroSummary(active, af);

    const scorePillEl = document.getElementById('hero-score-pill');
    if (scorePillEl) {
      scorePillEl.innerHTML = `<span class="${sc.text} font-bold tabular-nums">${active.composite}/100</span>
        <span class="opacity-50">·</span>
        <span>${escapeHtml(sc.label)}</span>
        <span class="opacity-50 hidden sm:inline">·</span>
        <span class="hidden sm:inline aw-t-muted font-medium">Peak 6h: ${escapeHtml(active.peakWindowLabel)}</span>`;
    }

    // #inspect-best-btn click handler is bound once in bindEvents()

    renderAppleHourlyStrip(active);
    renderAppleBentoTiles(active);
    renderApple7DayList(active);

    // Elevation-band Snow Type strip for active resort
    document.getElementById('hero-snowtype-title').textContent =
      `Snow Conditions by Elevation — ${active.resort.shortName} (${state.bandWindow === 'next24h' ? 'Next 24h' : '72-Hr'})`;
    document.querySelectorAll('.band-window-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-band-window') === state.bandWindow);
    });
    document.getElementById('hero-elevation-bands').innerHTML = renderBandCardsHtml(active.resort.id, state.bandWindow);
    renderHeroSnowTimeline(active);

    document.getElementById('hero-strip-title').textContent = `72-Hour Combined Weather Strip — ${active.resort.name}`;
    destroyChart('heroStrip');
    charts.heroStrip = new Chart(document.getElementById('heroStripChart'), {
      data: {
        labels: af.times,
        datasets: [
          { type: 'bar', label: 'Snow (in/hr)', data: af.snowIn, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.68)' : 'rgba(2,132,199,0.72)', yAxisID: 'ySnow', borderRadius: 3 },
          { type: 'line', label: 'Temp (°F)', data: af.tempF, borderColor: pal.rose, backgroundColor: pal.rose, borderWidth: 2, pointRadius: 0, tension: 0.34, yAxisID: 'yTemp' },
          { type: 'line', label: 'Wind (mph)', data: af.windMph, borderColor: pal.amber, borderDash: [4, 3], borderWidth: 1.5, pointRadius: 0, tension: 0.34, yAxisID: 'yWind' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          ySnow: { position: 'left', ticks: { color: pal.sky, font: { size: 10 } }, grid: { color: pal.grid }, title: { display: true, text: 'Snow (in)', color: pal.sky, font: { size: 10 } } },
          yTemp: { position: 'right', ticks: { color: pal.rose, font: { size: 10 } }, grid: { drawOnChartArea: false }, title: { display: true, text: '°F', color: pal.rose, font: { size: 10 } } },
          yWind: { display: false, min: 0, suggestedMax: 45 }
        },
        plugins: {
          legend: { display: false },
          tooltip: { ...pal.tooltip, callbacks: makeSnowTooltipCallbacks(active.resort.id, () => 'mid') }
        }
      }
    });

    renderTripDayCard(sorted);

    renderOverviewResortGrid(sorted, alertEval);
    renderOverviewComparativeCharts(sorted, pal);
  }

  function renderOverviewResortGrid(sorted, alertEval) {
    const triggeredIds = new Set(alertEval.triggered.map(t => t.resort.id));
    document.getElementById('resort-grid').innerHTML = sorted.map((m, idx) => {
      const c = scoreColor(m.composite);
      const dmR = DANGER_META[m.maxAvy] || DANGER_META[2];
      const hasAlert = triggeredIds.has(m.resort.id);
      const isSelected = m.resort.id === state.selectedResortId;
      const eb = state.elevationBands[m.resort.id];
      const rowBadge = (lbl, band) => {
        if (!band) return '';
        const st = band[state.bandWindow] || band.snowType;
        const sty = snowStyle(st.category);
        return `<div class="flex items-center justify-between gap-2 text-[10px]">
          <span class="text-slate-600 dark:text-slate-300/75 font-medium">${lbl}</span>
          <span class="px-2 py-0.5 rounded-full border font-semibold ${sty.badge}">${escapeHtml(st.shortLabel || st.type)}</span>
        </div>`;
      };
      return `
        <article class="wu-card p-4 flex flex-col justify-between gap-3 cursor-pointer transition hover:brightness-105 ${isSelected ? 'ring-2 ring-sky-500 dark:ring-white/60' : ''}" data-open-resort="${escapeHtml(m.resort.id)}">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900/10 dark:bg-white/15 text-slate-800 dark:text-slate-200">#${idx + 1}</span>
                  ${hasAlert ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 border border-emerald-500/35">Alert</span>` : ''}
                </div>
                <h3 class="text-sm font-semibold text-slate-900 dark:text-white mt-1.5 truncate">${escapeHtml(m.resort.name)}</h3>
                <p class="text-[11px] text-slate-600 dark:text-slate-300/70 truncate">${escapeHtml(m.resort.region)}</p>
              </div>
              <div class="text-right shrink-0">
                <div class="text-2xl font-light tabular-nums leading-none ${c.text}">${m.composite}</div>
                <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">score</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-[11px]">
              <div class="wu-subcard px-2.5 py-1.5"><span class="text-slate-600 dark:text-slate-400 block">72h Snow</span><span class="font-semibold text-sky-700 dark:text-sky-300 tabular-nums">${m.totalSnow72} in</span></div>
              <div class="wu-subcard px-2.5 py-1.5"><span class="text-slate-600 dark:text-slate-400 block">Freeze Lvl</span><span class="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">${m.avgFreezeFt.toLocaleString()} ft</span></div>
            </div>
            <div class="wu-subcard px-2.5 py-2 space-y-1">
              ${rowBadge('Sum', eb?.summit)}
              ${rowBadge('Mid', eb?.mid)}
              ${rowBadge('Base', eb?.base)}
            </div>
            <div class="flex h-1.5 rounded-full overflow-hidden bg-slate-900/10 dark:bg-white/10">
              <div class="bg-sky-400" style="width:${m.contribSnow}%"></div>
              <div class="bg-emerald-400" style="width:${m.contribFreeze}%"></div>
              <div class="bg-amber-400" style="width:${m.contribWind}%"></div>
              <div class="bg-cyan-300" style="width:${m.contribTemp}%"></div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-900/10 dark:border-white/10 text-[11px]">
            <span class="px-2 py-0.5 rounded-full border font-semibold ${dmR.cls}">Avy ${dmR.short}</span>
            <span class="text-sky-700 dark:text-sky-300 font-semibold inline-flex items-center gap-1">Forecast <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
          </div>
        </article>
      `;
    }).join('');
    document.querySelectorAll('[data-open-resort]').forEach(el => {
      el.addEventListener('click', () => {
        state.selectedResortId = el.getAttribute('data-open-resort');
        state.snotelResortId = state.selectedResortId;
        switchTab('deepdive');
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });
  }

  function renderOverviewComparativeCharts(sorted, pal) {
    const labels = sorted.map(m => m.resort.shortName);
    upsertChart('scoreBreakdown', 'scoreBreakdownChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Snowfall', data: sorted.map(m => m.contribSnow), backgroundColor: pal.sky, borderRadius: 4 },
          { label: 'Freeze/Rain', data: sorted.map(m => m.contribFreeze), backgroundColor: pal.emerald, borderRadius: 4 },
          { label: 'Wind', data: sorted.map(m => m.contribWind), backgroundColor: pal.amber, borderRadius: 4 },
          { label: 'Temp', data: sorted.map(m => m.contribTemp), backgroundColor: pal.teal, borderRadius: 4 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { stacked: true, ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } },
          y: { stacked: true, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 }, boxWidth: 10 } }, tooltip: { ...pal.tooltip } }
      }
    });

    upsertChart('snowVsFreeze', 'snowVsFreezeChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: '72h Snow (in)', data: sorted.map(m => m.totalSnow72), backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.75)' : 'rgba(2,132,199,0.78)', borderRadius: 5, yAxisID: 'y' },
          { label: 'Avg Freezing Lvl (ft)', data: sorted.map(m => m.avgFreezeFt), type: 'line', borderColor: pal.amber, backgroundColor: pal.amber, tension: 0.3, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: pal.sky, font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: pal.amber, font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 }, boxWidth: 10 } }, tooltip: { ...pal.tooltip } }
      }
    });
  }

  function updateOverviewForWeights(anchorEl) {
    preserveViewportAnchor(anchorEl, () => {
      syncWeightSlidersUI();
      const sorted = getSortedMetrics();
      const best = sorted.toSorted((a, b) => b.composite - a.composite)[0];
      if (!best) return;
      const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
      const byScore = sorted.toSorted((a, b) => b.composite - a.composite);
      const activeRank = byScore.findIndex(x => x.resort.id === active.resort.id) + 1;
      const isTop = active.resort.id === best.resort.id;
      const sc = scoreColor(active.composite);
      const alertEval = evaluateAlerts(sorted);

      renderTickerAndQuickSelect(sorted);

      const kickerEl = document.getElementById('hero-kicker-label');
      if (kickerEl) {
        kickerEl.textContent = isTop
          ? 'TOP 72-HOUR POWDER WINDOW · #1'
          : `SELECTED SKI AREA · RANKED #${activeRank} OF ${byScore.length}`;
      }
      const sumEl = document.getElementById('best-window-summary');
      if (sumEl) {
        sumEl.textContent = formatHeroSummary(active, state.forecasts[active.resort.id]);
      }
      const scorePillEl = document.getElementById('hero-score-pill');
      if (scorePillEl) {
        scorePillEl.innerHTML = `<span class="${sc.text} font-bold tabular-nums">${active.composite}/100</span>
          <span class="opacity-50">·</span>
          <span>${escapeHtml(sc.label)}</span>
          <span class="opacity-50 hidden sm:inline">·</span>
          <span class="hidden sm:inline aw-t-muted font-medium">Peak 6h: ${escapeHtml(active.peakWindowLabel)}</span>`;
      }

      const bVal = document.getElementById('bento-score-val');
      if (bVal) bVal.textContent = String(active.composite);
      const bLbl = document.getElementById('bento-score-label');
      if (bLbl) {
        bLbl.textContent = sc.label;
        bLbl.className = `text-sm font-semibold mt-1 ${sc.text}`;
      }
      const bDot = document.getElementById('bento-score-dot');
      if (bDot) bDot.style.left = `${Math.max(4, Math.min(96, active.composite))}%`;
      const bPeak = document.getElementById('bento-score-peak');
      if (bPeak) bPeak.textContent = `Peak 6h · ${active.peakWindowLabel}`;

      const nw = normWeights(state.weights);
      state.tripSlots.forEach((rid, slotIdx) => {
        const el = document.querySelector(`[data-trip-score-slot="${slotIdx}"]`);
        if (!el) return;
        const m = sorted.find(x => x.resort.id === rid) || sorted[0];
        const days = state.tripDaysByResort[rid] || [];
        const dayRec = days.find(d => d.date === state.tripDayDate) || days[0] || null;
        const dayScore = computeTripDayScore(m.resort, m, dayRec, nw);
        const dsc = scoreColor(dayScore);
        el.textContent = String(dayScore);
        el.className = `text-xl font-bold tabular-nums ${dsc.text}`;
      });

      renderOverviewResortGrid(sorted, alertEval);
      renderOverviewComparativeCharts(sorted, chartPalette());
    });
  }

  function renderDeepDiveConditionsSheet(m) {
    const r = m.resort;
    const pal = chartPalette();
    const dark = document.documentElement.classList.contains('dark');
    const tl = state.snowTimeline72h[r.id];
    const allBlocks = tl?.blocks || [];
    const series = getBandHourlySeries(r.id, state.ddBand);

    // Sync elevation band switcher
    document.querySelectorAll('.dd-band-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-dd-band') === state.ddBand);
    });
    document.querySelectorAll('.dd-metric-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-dd-metric') === state.ddMetric);
    });

    // Build day selector options from unique dateIso values in 72h blocks
    const dayMap = [];
    const seenDates = new Set();
    allBlocks.forEach(blk => {
      const key = blk.dateIso || blk.dayLabel;
      if (!key || seenDates.has(key)) return;
      seenDates.add(key);
      let letter = (blk.dayLabel || '?').slice(0, 1);
      let num = blk.dayLabel || '';
      if (blk.dateIso) {
        const dt = new Date(`${blk.dateIso}T12:00:00Z`);
        letter = new Intl.DateTimeFormat('en-US', { weekday: 'narrow', timeZone: 'UTC' }).format(dt);
        num = String(dt.getUTCDate());
      }
      dayMap.push({ key, dateIso: blk.dateIso, dayLabel: blk.dayLabel, letter, num });
    });

    if (state.ddDayFilter !== 'all' && !dayMap.some(d => d.key === state.ddDayFilter)) {
      state.ddDayFilter = 'all';
    }

    const pillsEl = document.getElementById('dd-day-pills');
    if (pillsEl) {
      const allBtn = `<button type="button" data-dd-day="all" class="aw-day-pill ${state.ddDayFilter === 'all' ? 'active' : ''}">
        <span class="text-[9px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300/75">ALL</span>
        <span class="aw-day-circle px-2 w-auto min-w-[42px] text-[11px]">72h</span>
      </button>`;
      const dayBtns = dayMap.map(d => `<button type="button" data-dd-day="${escapeHtml(d.key)}" class="aw-day-pill ${state.ddDayFilter === d.key ? 'active' : ''}">
        <span class="text-[9px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300/75">${escapeHtml(d.letter)}</span>
        <span class="aw-day-circle">${escapeHtml(d.num)}</span>
      </button>`).join('');
      pillsEl.innerHTML = allBtn + dayBtns;
      pillsEl.querySelectorAll('[data-dd-day]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.ddDayFilter = btn.getAttribute('data-dd-day');
          renderDeepDiveConditionsSheet(m);
          hydrateIcons();
        });
      });
    }

    // Slice blocks & hours for active day filter
    const filteredBlocks = state.ddDayFilter === 'all'
      ? allBlocks
      : allBlocks.filter(b => (b.dateIso || b.dayLabel) === state.ddDayFilter);
    const activeBlocks = filteredBlocks.length > 0 ? filteredBlocks : allBlocks;
    const startH = activeBlocks.length > 0 ? activeBlocks[0].startHour : 0;
    const endH = activeBlocks.length > 0 ? activeBlocks[activeBlocks.length - 1].endHour : Math.min(72, series.times.length);

    const dateHeadingEl = document.getElementById('dd-date-heading');
    if (dateHeadingEl) {
      const bandLabel = state.ddBand === 'summit' ? 'Summit' : state.ddBand === 'base' ? 'Base' : 'Mid-Mountain';
      const elevFt = state.ddBand === 'summit' ? r.summitFt : state.ddBand === 'base' ? r.baseFt : r.midFt;
      if (state.ddDayFilter === 'all') {
        dateHeadingEl.textContent = `Next 72 Hours · ${bandLabel} (${elevFt.toLocaleString()} ft)`;
      } else {
        const chosen = dayMap.find(d => d.key === state.ddDayFilter);
        dateHeadingEl.textContent = `${chosen?.dateIso ? formatFullDateHeading(chosen.dateIso) : (chosen?.dayLabel || '')} · ${bandLabel} (${elevFt.toLocaleString()} ft)`;
      }
    }

    const tempSlice = series.tempF.slice(startH, endH);
    const windSlice = series.windMph.slice(startH, endH);
    const gustSlice = series.gustMph.slice(startH, endH);
    const snowSlice = series.snowIn.slice(startH, endH);
    const frSlice = series.freezeFt.slice(startH, endH);
    const timeSlice = series.times.slice(startH, endH);
    const feelsSlice = tempSlice.map((t, i) => computeFeelsLike(t, windSlice[i] ?? 0));

    const hi = tempSlice.length ? Math.round(Math.max(...tempSlice)) : 0;
    const lo = tempSlice.length ? Math.round(Math.min(...tempSlice)) : 0;
    const totalSnow = Number(snowSlice.reduce((a, v) => a + v, 0).toFixed(1));

    // Identify dominant / peak snow condition in this slice
    const counts = {};
    let bestBlkCond = null;
    activeBlocks.forEach(blk => {
      const bc = blk.bands?.[state.ddBand];
      if (!bc) return;
      counts[bc.type] = (counts[bc.type] || 0) + 1;
      if (!bestBlkCond || bc.qualityScore > bestBlkCond.qualityScore) bestBlkCond = bc;
    });
    let domType = bestBlkCond?.type || 'Packed Powder / Firm';
    let maxCnt = -1;
    for (const [k, v] of Object.entries(counts)) {
      if (v > maxCnt) { maxCnt = v; domType = k; }
    }
    const domBand = activeBlocks.find(b => b.bands?.[state.ddBand]?.type === domType)?.bands?.[state.ddBand] || bestBlkCond;
    const domSty = snowStyle(domBand?.category || 'packed');

    const rangeEl = document.getElementById('dd-hero-temp-range');
    if (rangeEl) {
      rangeEl.innerHTML = `<span class="text-4xl font-light tabular-nums text-slate-900 dark:text-white">${hi}°</span>
        <span class="text-4xl font-light tabular-nums text-slate-500 dark:text-slate-400">${lo}°</span>
        <i data-lucide="${snowIconName(domBand?.category || 'packed', true)}" class="w-7 h-7 text-sky-600 dark:text-sky-300 self-center ml-1"></i>`;
    }

    const condEl = document.getElementById('dd-hero-snow-cond');
    if (condEl) {
      const slrPill = domBand?.slr
        ? `<span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-900/10 dark:bg-white/10 text-slate-800 dark:text-slate-200 tabular-nums">SLR ${escapeHtml(domBand.slr)}</span>`
        : '';
      condEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs sm:text-sm font-semibold ${domSty.badge}">
          <i data-lucide="${snowIconName(domBand?.category || 'packed', true)}" class="w-3.5 h-3.5"></i>
          ${escapeHtml(domBand?.type || '—')}
        </span>
        ${slrPill}
        <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-800 dark:text-sky-200 tabular-nums">${totalSnow}" snow</span>`;
    }

    const subMetricMap = {
      actual: 'Actual air temperature (°F) vs. wind-adjusted feels-like',
      feelslike: 'What temperature feels like accounting for ridge wind chill',
      snow: 'Hourly snowfall accumulation (in/hr) & predicted snow quality (Q)',
      wind: 'Sustained wind speed (mph) and peak wind gusts',
      freeze: 'Freezing level (ft AMSL) relative to base & summit elevations'
    };
    const subMetricEl = document.getElementById('dd-hero-metric-sub');
    if (subMetricEl) subMetricEl.textContent = subMetricMap[state.ddMetric] || subMetricMap.actual;

    // Aligned Snow-Condition Prediction Strip directly above chart
    const stripEl = document.getElementById('dd-cond-strip');
    if (stripEl) {
      const rawSel = state.selectedTimelineBlock[r.id];
      const fallbackIdx = Number.isInteger(tl?.bestWindow?.blockIndex) ? tl.bestWindow.blockIndex : 0;
      const selIdx = Math.max(0, Math.min(allBlocks.length - 1, Number.isInteger(rawSel) ? rawSel : fallbackIdx));
      stripEl.className = activeBlocks.length > 6 ? 'grid gap-1.5 min-w-[680px]' : 'grid gap-1.5';
      stripEl.style.gridTemplateColumns = `repeat(${Math.max(1, activeBlocks.length)}, minmax(68px, 1fr))`;
      stripEl.innerHTML = activeBlocks.map(blk => {
        const bc = blk.bands?.[state.ddBand];
        if (!bc) return '<div></div>';
        const sty = snowStyle(bc.category);
        const isSel = blk.index === selIdx;
        const snowTxt = (bc.metrics?.snowIn ?? 0) > 0 ? `+${bc.metrics.snowIn}"` : `${bc.metrics?.cumulativeFreshIn ?? 0}"f`;
        const safeBlkIdx = Math.round(safeNum(blk.index, 0, 0, 100));
        const safeQ = Math.round(safeNum(bc.qualityScore, 0, 0, 100));
        return `<button type="button" data-sheet-block="${safeBlkIdx}" title="${escapeHtml(`${blk.rangeLabel}: ${bc.type} (Q${safeQ})${bc.transitionNote ? ' · ' + bc.transitionNote : ''}`)}" class="rounded-xl border px-1.5 py-2 flex flex-col items-center justify-center gap-0.5 transition ${sty.card} ${isSel ? 'ring-2 ring-sky-500 dark:ring-white/80' : 'opacity-90 hover:opacity-100'}">
          <i data-lucide="${snowIconName(bc.category, blk.isDaylight)}" class="w-3.5 h-3.5 text-slate-900 dark:text-white"></i>
          <span class="text-[9px] font-semibold leading-tight text-slate-900 dark:text-white truncate max-w-full">${escapeHtml(bc.shortLabel || bc.type)}</span>
          <span class="text-[9px] tabular-nums text-slate-700 dark:text-slate-200/80">${escapeHtml(snowTxt)} · Q${safeQ}</span>
        </button>`;
      }).join('');
      stripEl.querySelectorAll('[data-sheet-block]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedTimelineBlock[r.id] = Number(btn.getAttribute('data-sheet-block'));
          renderDeepDiveConditionsSheet(m);
          renderSnowTimelineWidget(r, {
            titleId: 'dd-timeline-title',
            titlePrefix: '72-Hour Snow Conditions Matrix',
            pillId: 'dd-best-surface-pill',
            gridId: 'dd-snow-timeline',
            detailId: 'dd-timeline-detail',
            transId: 'dd-timeline-transitions',
            onSelect: () => renderDeepDiveConditionsSheet(m)
          });
          hydrateIcons();
        });
      });
    }

    // Build smooth Apple Weather Chart
    const qSlice = timeSlice.map((_, i) => {
      const cond = getHourSnowCondition(r.id, startH + i, state.ddBand);
      return cond?.qualityScore ?? 60;
    });

    let datasets = [];
    let yScale = { position: 'right', ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } };
    if (state.ddMetric === 'feelslike') {
      datasets = [
        { label: 'Feels Like (°F)', data: feelsSlice, borderColor: pal.sky, backgroundColor: dark ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', borderWidth: 3, fill: true, pointRadius: 0, tension: 0.36 },
        { label: 'Actual (°F)', data: tempSlice, borderColor: dark ? 'rgba(226,232,240,0.38)' : 'rgba(71,85,105,0.45)', borderWidth: 2, pointRadius: 0, tension: 0.36 }
      ];
      yScale.ticks.callback = v => `${v}°`;
    } else if (state.ddMetric === 'snow') {
      datasets = [
        { type: 'bar', label: 'Snow (in/hr)', data: snowSlice, backgroundColor: dark ? 'rgba(56,189,248,0.75)' : 'rgba(2,132,199,0.75)', borderRadius: 4, yAxisID: 'y' },
        { type: 'line', label: 'Snow Quality (Q)', data: qSlice, borderColor: pal.emerald, borderWidth: 2.5, pointRadius: 0, tension: 0.32, yAxisID: 'y1' }
      ];
    } else if (state.ddMetric === 'wind') {
      datasets = [
        { label: 'Sustained Wind (mph)', data: windSlice, borderColor: pal.amber, backgroundColor: dark ? 'rgba(251,191,36,0.12)' : 'rgba(180,83,9,0.12)', borderWidth: 2.5, fill: true, pointRadius: 0, tension: 0.34 },
        { label: 'Gusts (mph)', data: gustSlice, borderColor: pal.rose, borderDash: [5, 4], borderWidth: 2, pointRadius: 0, tension: 0.34 }
      ];
      yScale.min = 0;
    } else if (state.ddMetric === 'freeze') {
      datasets = [
        { label: 'Freezing Level (ft)', data: frSlice, borderColor: pal.sky, backgroundColor: dark ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', borderWidth: 2.5, fill: true, pointRadius: 0, tension: 0.34 },
        { label: `Summit (${r.summitFt.toLocaleString()} ft)`, data: timeSlice.map(() => r.summitFt), borderColor: pal.emerald, borderDash: [6, 4], borderWidth: 1.5, pointRadius: 0 },
        { label: `Base (${r.baseFt.toLocaleString()} ft)`, data: timeSlice.map(() => r.baseFt), borderColor: pal.rose, borderDash: [6, 4], borderWidth: 1.5, pointRadius: 0 }
      ];
    } else {
      datasets = [
        { label: 'Actual (°F)', data: tempSlice, borderColor: pal.sky, backgroundColor: dark ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', borderWidth: 3, fill: true, pointRadius: 0, tension: 0.36 },
        { label: 'Feels Like (°F)', data: feelsSlice, borderColor: dark ? 'rgba(226,232,240,0.38)' : 'rgba(71,85,105,0.45)', borderWidth: 2, pointRadius: 0, tension: 0.36 }
      ];
      yScale.ticks.callback = v => `${v}°`;
    }

    const scales = state.ddMetric === 'snow'
      ? {
          x: { ticks: { color: pal.tick, maxTicksLimit: 10, font: { size: 10 } }, grid: { color: pal.grid, tickBorderDash: [4, 4] } },
          y: { position: 'right', ticks: { color: pal.sky, font: { size: 10 }, callback: v => `${v}"` }, grid: { color: pal.grid } },
          y1: { position: 'left', min: 0, max: 100, ticks: { color: pal.emerald, font: { size: 10 }, callback: v => `Q${v}` }, grid: { drawOnChartArea: false } }
        }
      : {
          x: { ticks: { color: pal.tick, maxTicksLimit: 10, font: { size: 10 } }, grid: { color: pal.grid } },
          y: yScale
        };

    destroyChart('ddConditions');
    charts.ddConditions = new Chart(document.getElementById('ddConditionsChart'), {
      type: state.ddMetric === 'snow' ? 'bar' : 'line',
      data: { labels: timeSlice, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales,
        plugins: {
          legend: { display: state.ddMetric === 'freeze' || state.ddMetric === 'wind' || state.ddMetric === 'snow', labels: { color: pal.legend, font: { size: 10 }, boxWidth: 10 } },
          tooltip: { ...pal.tooltip, callbacks: makeSnowTooltipCallbacks(r.id, () => state.ddBand, startH) }
        }
      }
    });

    const captionEl = document.getElementById('dd-metric-caption');
    if (captionEl) {
      const capPrefix = {
        actual: 'Air temperature forecast at the selected elevation band.',
        feelslike: 'What the temperature feels like as a result of wind chill and exposure.',
        snow: 'Hourly snowfall rate overlaid with the stateful 6-hour snow quality score (0–100).',
        wind: 'Sustained wind speed and peak gusts — sustained winds ≥20 mph drift fresh snow into wind slabs.',
        freeze: 'Elevation of the 32°F freezing line relative to base and summit terrain.'
      }[state.ddMetric] || '';
      const condSummary = domBand ? `Predicted primary surface: ${domBand.type} — ${domBand.summary}` : '';
      captionEl.textContent = `${capPrefix} ${condSummary}`.trim();
    }
  }

  function renderDeepDive(sorted) {
    const pal = chartPalette();
    const sel = document.getElementById('deepdive-resort-select');
    if (sel.options.length === 0) {
      state.resorts.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id; opt.textContent = `${r.name} (${r.baseFt.toLocaleString()}–${r.summitFt.toLocaleString()} ft)`;
        sel.appendChild(opt);
      });
    }
    sel.value = state.selectedResortId;
    const m = sorted.find(x => x.resort.id === state.selectedResortId) || sorted[0];
    const r = m.resort, f = state.forecasts[r.id], sc = scoreColor(m.composite), dm = DANGER_META[m.maxAvy] || DANGER_META[2];

    renderDeepDiveConditionsSheet(m);

    document.getElementById('deepdive-header-card').innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-xl font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
            <span class="text-xs px-2.5 py-0.5 rounded-full border font-semibold ${sc.badge}">${sc.label} · ${m.composite}/100</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full border font-semibold ${dm.cls}">NWAC: ${dm.short}</span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-300/75 mt-1">${escapeHtml(r.region)} · ${r.lat.toFixed(3)}°N, ${Math.abs(r.lon).toFixed(3)}°W · Base ${safeNum(r.baseFt, 0, 0, 30000).toLocaleString()} ft / Summit ${safeNum(r.summitFt, 0, 0, 30000).toLocaleString()} ft · ${safeNum(r.acres, 0, 0, 100000).toLocaleString()} acres · Avg ${safeNum(r.avgSnowIn, 0, 0, 2000)} in/yr</p>
        </div>
        <div class="flex items-center gap-2 shrink-0 flex-wrap">
          <a href="${escapeHtml(safeExternalUrl(r.website))}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-900/15 dark:border-white/20 text-slate-800 dark:text-slate-100 hover:bg-slate-900/5 dark:hover:bg-white/10 inline-flex items-center gap-1">Resort Site <i data-lucide="external-link" class="w-3 h-3"></i></a>
          <a href="${escapeHtml(safeExternalUrl(r.passUrl, 'https://wsdot.com/travel/real-time/mountainpasses/'))}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 text-amber-900 dark:text-amber-200 inline-flex items-center gap-1">WSDOT Pass <i data-lucide="external-link" class="w-3 h-3"></i></a>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-900/10 dark:border-white/10">
        ${renderBandCardsHtml(r.id, 'next72h')}
      </div>
    `;

    renderSnowTimelineWidget(r, {
      titleId: 'dd-timeline-title',
      titlePrefix: '72-Hour Snow Conditions Matrix',
      pillId: 'dd-best-surface-pill',
      gridId: 'dd-snow-timeline',
      detailId: 'dd-timeline-detail',
      transId: 'dd-timeline-transitions',
      onSelect: () => renderDeepDiveConditionsSheet(m)
    });

    const nw = normWeights(state.weights);
    const hourlyScore = f.times.map((_, i) => Math.round(
      Math.min(100, 15 + (f.snowIn[i] / 0.65) * 85) * nw.snow +
      scoreFreezeRisk(r, [f.freezeFt[i]]) * nw.freeze +
      scoreWind([f.windMph[i]]) * nw.wind +
      scoreTemp([f.tempF[i]]) * nw.temp
    ));

    destroyChart('ddSnow');
    charts.ddSnow = new Chart(document.getElementById('ddSnowChart'), {
      type: 'bar',
      data: {
        labels: f.times,
        datasets: [
          { label: 'Snow (in/hr)', data: f.snowIn, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.75)' : 'rgba(2,132,199,0.75)', borderRadius: 3, yAxisID: 'y' },
          { label: 'Hourly Score', data: hourlyScore, type: 'line', borderColor: pal.emerald, pointRadius: 0, tension: 0.35, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: pal.sky, font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', min: 0, max: 100, ticks: { color: pal.emerald, font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: {
          legend: { labels: { color: pal.legend, font: { size: 11 } } },
          tooltip: { ...pal.tooltip, callbacks: makeSnowTooltipCallbacks(r.id, () => 'mid') }
        }
      }
    });

    destroyChart('ddTempWind');
    charts.ddTempWind = new Chart(document.getElementById('ddTempWindChart'), {
      type: 'line',
      data: {
        labels: f.times,
        datasets: [
          { label: 'Temp (°F)', data: f.tempF, borderColor: pal.sky, pointRadius: 0, tension: 0.3, yAxisID: 'y' },
          { label: 'Wind (mph)', data: f.windMph, borderColor: pal.amber, pointRadius: 0, tension: 0.3, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: pal.sky, font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: pal.amber, font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: {
          legend: { labels: { color: pal.legend, font: { size: 11 } } },
          tooltip: { ...pal.tooltip, callbacks: makeSnowTooltipCallbacks(r.id, () => 'mid') }
        }
      }
    });

    destroyChart('ddFreeze');
    charts.ddFreeze = new Chart(document.getElementById('ddFreezeChart'), {
      type: 'line',
      data: {
        labels: f.times,
        datasets: [
          { label: 'Freezing Level (ft)', data: f.freezeFt, borderColor: pal.sky, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', fill: true, pointRadius: 0, tension: 0.3 },
          { label: `Summit (${r.summitFt.toLocaleString()} ft)`, data: f.times.map(() => r.summitFt), borderColor: pal.emerald, borderDash: [6, 4], pointRadius: 0 },
          { label: `Base (${r.baseFt.toLocaleString()} ft)`, data: f.times.map(() => r.baseFt), borderColor: pal.rose, borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }
        },
        plugins: {
          legend: { labels: { color: pal.legend, font: { size: 11 } } },
          tooltip: { ...pal.tooltip, callbacks: makeSnowTooltipCallbacks(r.id, () => 'mid') }
        }
      }
    });

    const is6h = state.deepdiveTableMode !== '12h';
    document.querySelectorAll('.dd-mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-dd-mode') === (is6h ? '6h' : '12h'));
    });

    const titleEl = document.getElementById('dd-windows-title');
    const subEl = document.getElementById('dd-windows-subtitle');
    const theadEl = document.getElementById('dd-windows-thead');
    const tbodyEl = document.getElementById('dd-windows-tbody');

    const pill = (st) => {
      if (!st) return '';
      const sty = snowStyle(st.category);
      const note = st.transitionNote ? ` title="${escapeHtml(st.transitionNote)}"` : '';
      const dot = st.transitionNote ? '<span class="ml-0.5 opacity-60">•</span>' : '';
      return `<span class="inline-block px-1.5 py-0.5 rounded border text-[10px] font-semibold whitespace-nowrap ${sty.badge}"${note}>${escapeHtml(st.shortLabel || st.type)}${dot}</span>`;
    };

    if (is6h) {
      if (titleEl) titleEl.textContent = '72-Hour Snow Evolution (6-Hour Blocks)';
      if (subEl) subEl.textContent = 'Tracks fresh snow buffer, wind-packing, and melt-freeze crusts across Base, Mid-Mountain & Summit.';
      if (theadEl) {
        theadEl.innerHTML = `<tr class="border-b border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300/70 uppercase tracking-wider text-[10px]">
          <th class="py-2 pr-3">Window</th>
          <th class="py-2 px-3">New / Fresh</th>
          <th class="py-2 px-3">Temp</th>
          <th class="py-2 px-3">Wind / Gust</th>
          <th class="py-2 px-3">Freezing Lvl</th>
          <th class="py-2 px-3">Snow Type (Base / Mid / Summit)</th>
          <th class="py-2 pl-3 text-right">Score</th>
        </tr>`;
      }
      const blocks = state.snowTimeline72h[r.id]?.blocks || [];
      tbodyEl.innerHTML = blocks.map(blk => {
        const baseB = blk.bands?.base;
        const midB = blk.bands?.mid;
        const sumB = blk.bands?.summit;
        const m = midB?.metrics || {};
        const note = midB?.transitionNote || sumB?.transitionNote || baseB?.transitionNote || null;
        const todBadge = blk.isDaylight
          ? '<span class="ml-1.5 text-[9px] font-semibold px-1 py-0.5 rounded bg-amber-100/80 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200">Day</span>'
          : '<span class="ml-1.5 text-[9px] font-semibold px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300">Night</span>';
        const typesHtml = (baseB || midB || sumB)
          ? `<div class="space-y-0.5">
              <div class="flex items-center gap-1 flex-wrap">${pill(baseB)}<span class="text-slate-400">/</span>${pill(midB)}<span class="text-slate-400">/</span>${pill(sumB)}</div>
              ${note ? `<div class="text-[10px] text-slate-500 dark:text-slate-400">↳ ${escapeHtml(note)}</div>` : ''}
            </div>`
          : '<span class="text-slate-500">—</span>';
        const q = midB?.qualityScore ?? 0;
        return `<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10">
          <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">${escapeHtml(blk.rangeLabel)}${todBadge}</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap"><span class="text-sky-700 dark:text-sky-300 font-bold">${safeNum(m.snowIn, 0, 0, 500)}"</span> <span class="text-slate-500 dark:text-slate-400">/ ${safeNum(m.cumulativeFreshIn, 0, 0, 500)}" fresh</span></td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${m.tempF != null ? escapeHtml(m.tempF) : '—'}°F</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${m.windMph != null ? escapeHtml(m.windMph) : '—'} / ${m.gustMph != null ? escapeHtml(m.gustMph) : '—'} mph</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${Math.round(safeNum(m.freezeFt, 0, 0, 30000)).toLocaleString()} ft</td>
          <td class="py-2.5 px-3">${typesHtml}</td>
          <td class="py-2.5 pl-3 text-right font-bold tabular-nums ${scoreColor(q).text}">${q}</td>
        </tr>`;
      }).join('') || '<tr><td colspan="7" class="py-4 text-center text-slate-500">No 6-hour timeline data available.</td></tr>';
    } else {
      if (titleEl) titleEl.textContent = '12-Hour Summary Windows';
      if (subEl) subEl.textContent = 'Aggregated 12-hour forecast slices with Base, Mid-Mountain & Summit snow-type classifications.';
      if (theadEl) {
        theadEl.innerHTML = `<tr class="border-b border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300/70 uppercase tracking-wider text-[10px]">
          <th class="py-2 pr-3">Window</th>
          <th class="py-2 px-3">Snow (12h)</th>
          <th class="py-2 px-3">Avg Temp</th>
          <th class="py-2 px-3">Wind Avg / Max</th>
          <th class="py-2 px-3">Freezing Lvl</th>
          <th class="py-2 px-3">Snow Type (Base / Mid / Summit)</th>
          <th class="py-2 pl-3 text-right">Score</th>
        </tr>`;
      }
      const wins = state.windows12h[r.id] || [];
      const rows = [];
      for (let i = 0; i < Math.min(72, f.times.length); i += 12) {
        const s12 = f.snowIn.slice(i, i + 12).reduce((a, b) => a + b, 0);
        const t12 = f.tempF.slice(i, i + 12), w12 = f.windMph.slice(i, i + 12), fr12 = f.freezeFt.slice(i, i + 12);
        const avgT = (t12.reduce((a, b) => a + b, 0) / t12.length).toFixed(1);
        const avgW = (w12.reduce((a, b) => a + b, 0) / w12.length).toFixed(1);
        const maxW = Math.max(...w12).toFixed(1);
        const avgFr = Math.round(fr12.reduce((a, b) => a + b, 0) / fr12.length);
        const ws = Math.round(Math.min(100, 12 + (s12 / 5.5) * 88) * nw.snow + scoreFreezeRisk(r, fr12) * nw.freeze + scoreWind(w12) * nw.wind + scoreTemp(t12) * nw.temp);
        const winObj = wins.find(x => x.startIdx === i);
        const typesHtml = winObj?.snowTypes
          ? `<div class="flex items-center gap-1 flex-wrap">${pill(winObj.snowTypes.base)}<span class="text-slate-400">/</span>${pill(winObj.snowTypes.mid)}<span class="text-slate-400">/</span>${pill(winObj.snowTypes.summit)}</div>`
          : `<span class="text-slate-500">—</span>`;

        rows.push(`<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10">
          <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">${escapeHtml(f.times[i])} – ${escapeHtml(f.times[Math.min(Math.max(0, f.times.length - 1), i + 11)])}</td>
          <td class="py-2.5 px-3 text-sky-700 dark:text-sky-300 font-bold tabular-nums">${s12.toFixed(1)} in</td>
          <td class="py-2.5 px-3 tabular-nums">${avgT}°F</td>
          <td class="py-2.5 px-3 tabular-nums">${avgW} / ${maxW} mph</td>
          <td class="py-2.5 px-3 tabular-nums">${avgFr.toLocaleString()} ft</td>
          <td class="py-2.5 px-3">${typesHtml}</td>
          <td class="py-2.5 pl-3 text-right font-bold tabular-nums ${scoreColor(ws).text}">${ws}</td>
        </tr>`);
      }
      tbodyEl.innerHTML = rows.join('');
    }
  }

  function renderSnotel() {
    const pal = chartPalette();
    const sel = document.getElementById('snotel-resort-select');
    if (sel.options.length === 0) {
      state.resorts.forEach(r => {
        const st = state.snotelData[r.id];
        const opt = document.createElement('option');
        opt.value = r.id; opt.textContent = `${r.name} · ${st.name} (${st.elevFt.toLocaleString()} ft)`;
        sel.appendChild(opt);
      });
    }
    sel.value = state.snotelResortId;
    document.querySelectorAll('.snotel-range-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-snotel-range') === state.snotelRange);
    });

    const resort = state.resorts.find(r => r.id === state.snotelResortId) || state.resorts[0];
    const st = state.snotelData[resort.id];
    const f = state.forecasts[resort.id];
    const is7d = state.snotelRange === '7d';
    const rawSeries = is7d ? st.series7d : st.series72h;
    const hasReal = Array.isArray(rawSeries) && rawSeries.length >= 2;

    const srcTag = document.getElementById('snotel-source-tag');
    if (st.source === 'live' && hasReal) {
      srcTag.textContent = `Live NRCS AWDB${st.lastObservedDate ? ` · ${st.lastObservedDate}` : ''}`;
      srcTag.className = 'text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
    } else {
      srcTag.textContent = 'NRCS Baseline Snapshot';
      srcTag.className = 'text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-900 dark:text-amber-200';
    }

    let labels = [], depths = [], swes = [], temps = [];
    if (hasReal) {
      labels = rawSeries.map(p => p.label);
      depths = rawSeries.map(p => p.depthIn);
      swes = rawSeries.map(p => p.sweIn);
      temps = rawSeries.map(p => p.tempF);
    } else {
      const steps = is7d ? 8 : 24;
      const baseDepth = Math.max(8, st.depthIn - st.delta48In);
      const baseSwe = Math.max(1.5, st.sweIn - st.delta48In * 0.25);
      for (let i = 0; i < steps; i++) {
        const frac = i / Math.max(1, steps - 1);
        labels.push(`T-${steps - 1 - i}`);
        depths.push(Number((baseDepth + (st.depthIn - baseDepth) * frac).toFixed(1)));
        swes.push(Number((baseSwe + (st.sweIn - baseSwe) * frac).toFixed(1)));
        temps.push(f.tempF[Math.min(Math.max(0, f.tempF.length - 1), Math.round(frac * Math.max(0, f.tempF.length - 1)))]);
      }
    }

    const windLabels = f.times.slice(0, is7d ? 72 : 24).filter((_, i) => i % (is7d ? 3 : 1) === 0);
    const winds = f.windMph.slice(0, is7d ? 72 : 24).filter((_, i) => i % (is7d ? 3 : 1) === 0);
    const density = st.densityPct ?? (st.depthIn > 0 ? Math.round((st.sweIn / st.depthIn) * 100) : 0);

    document.getElementById('snotel-kpis').innerHTML = `
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Snow Depth</div><div class="text-xl font-semibold text-sky-700 dark:text-sky-300 mt-1 tabular-nums">${Math.round(safeNum(st.depthIn, 0, 0, 1000))} in</div><div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(st.name)} (${Math.round(safeNum(st.elevFt, 0, 0, 30000)).toLocaleString()} ft)</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">SWE</div><div class="text-xl font-semibold text-emerald-700 dark:text-emerald-300 mt-1 tabular-nums">${safeNum(st.sweIn, 0, 0, 500)} in</div><div class="text-[11px] text-slate-500 dark:text-slate-400">Liquid equivalent</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">% of Median</div><div class="text-xl font-semibold mt-1 tabular-nums ${safeNum(st.pctMedian, 0, 0, 1000) >= 100 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">${Math.round(safeNum(st.pctMedian, 0, 0, 1000))}%</div><div class="text-[11px] text-slate-500 dark:text-slate-400">${st.medianSweIn != null ? `Median ${safeNum(st.medianSweIn, 0, 0, 500)}" SWE` : 'Season normal'}</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">48h Depth Δ</div><div class="text-xl font-semibold ${safeNum(st.delta48In, 0, -500, 500) >= 0 ? 'text-cyan-700 dark:text-cyan-300' : 'text-amber-700 dark:text-amber-300'} mt-1 tabular-nums">${formatSigned(Math.round(safeNum(st.delta48In, 0, -500, 500)), ' in')}</div><div class="text-[11px] text-slate-500 dark:text-slate-400">Net change</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Snow Density</div><div class="text-xl font-semibold text-slate-900 dark:text-white mt-1 tabular-nums">${Math.round(safeNum(density, 0, 0, 100))}%</div><div class="text-[11px] text-slate-500 dark:text-slate-400">${safeNum(density, 0, 0, 100) < 18 ? 'Light / Dry' : safeNum(density, 0, 0, 100) < 25 ? 'Mid-density' : 'Dense Maritime'}</div></div>
    `;

    destroyChart('snotelDepthSwe');
    charts.snotelDepthSwe = new Chart(document.getElementById('snotelDepthSweChart'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Snow Depth (in)', data: depths, borderColor: pal.sky, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', fill: true, tension: 0.3, pointRadius: 2.5, spanGaps: true, yAxisID: 'y' },
          { label: 'SWE (in)', data: swes, borderColor: pal.emerald, tension: 0.3, pointRadius: 2.5, spanGaps: true, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 10, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: pal.sky, font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: pal.emerald, font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } }
      }
    });

    destroyChart('snotelTemp');
    charts.snotelTemp = new Chart(document.getElementById('snotelTempChart'), {
      type: 'line',
      data: { labels, datasets: [{ label: 'Air Temp (°F)', data: temps, borderColor: pal.sky, tension: 0.3, pointRadius: 2, spanGaps: true }, { label: 'Freezing (32°F)', data: labels.map(() => 32), borderColor: pal.rose, borderDash: [5, 4], pointRadius: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, maxTicksLimit: 8, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    destroyChart('snotelWind');
    charts.snotelWind = new Chart(document.getElementById('snotelWindChart'), {
      type: 'line',
      data: { labels: windLabels, datasets: [{ label: 'Modeled Wind (mph)', data: winds, borderColor: pal.amber, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(251,191,36,0.1)' : 'rgba(180,83,9,0.12)', fill: true, tension: 0.3, pointRadius: 1.5 }, { label: 'Transport (25 mph)', data: windLabels.map(() => 25), borderColor: pal.rose, borderDash: [5, 4], pointRadius: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, maxTicksLimit: 8, font: { size: 10 } }, grid: { display: false } }, y: { min: 0, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    document.getElementById('snotel-network-tbody').innerHTML = state.resorts.map(r => {
      const s = state.snotelData[r.id];
      const den = s.densityPct ?? (s.depthIn > 0 ? Math.round((s.sweIn / s.depthIn) * 100) : 0);
      return `<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10 cursor-pointer ${r.id === state.snotelResortId ? 'bg-sky-500/10' : ''}" data-pick-snotel="${escapeHtml(r.id)}">
        <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</td>
        <td class="py-2.5 px-3">${escapeHtml(s.name)}</td>
        <td class="py-2.5 px-3 tabular-nums">${s.elevFt.toLocaleString()} ft</td>
        <td class="py-2.5 px-3 font-semibold text-sky-700 dark:text-sky-300 tabular-nums">${Math.round(safeNum(s.depthIn, 0, 0, 1000))} in</td>
        <td class="py-2.5 px-3 font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">${safeNum(s.sweIn, 0, 0, 500)} in</td>
        <td class="py-2.5 px-3 tabular-nums ${safeNum(s.pctMedian, 0, 0, 1000) >= 100 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">${Math.round(safeNum(s.pctMedian, 0, 0, 1000))}%</td>
        <td class="py-2.5 px-3 tabular-nums ${safeNum(s.delta48In, 0, -500, 500) >= 0 ? 'text-cyan-700 dark:text-cyan-300' : 'text-amber-700 dark:text-amber-300'}">${formatSigned(Math.round(safeNum(s.delta48In, 0, -500, 500)), ' in')}</td>
        <td class="py-2.5 pl-3 text-right tabular-nums">${Math.round(safeNum(den, 0, 0, 100))}%</td>
      </tr>`;
    }).join('');
    document.querySelectorAll('[data-pick-snotel]').forEach(tr => tr.addEventListener('click', () => { state.snotelResortId = tr.getAttribute('data-pick-snotel'); renderSnotel(); }));
  }

  function renderElevation() {
    const pal = chartPalette();
    const elev = state.targetElevFt;
    document.getElementById('elev-slider-val').textContent = `${elev.toLocaleString()} ft`;
    document.getElementById('elev-table-target').textContent = `${elev.toLocaleString()} ft`;
    const labels = state.resorts.map(r => r.shortName);

    upsertChart('elevDepth', 'elevDepthChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Base Depth (in)', data: state.resorts.map(r => estimateDepthAtElev(r, r.baseFt)), backgroundColor: 'rgba(100,116,139,0.5)', borderRadius: 3 },
          { label: `At ${elev.toLocaleString()} ft`, data: state.resorts.map(r => estimateDepthAtElev(r, elev)), backgroundColor: pal.sky, borderRadius: 3 },
          { label: 'Summit Depth (in)', data: state.resorts.map(r => estimateDepthAtElev(r, r.summitFt)), backgroundColor: pal.emerald, borderRadius: 3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    upsertChart('elevRange', 'elevRangeChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Base to Summit (ft)', data: state.resorts.map(r => [r.baseFt, r.summitFt]), backgroundColor: state.resorts.map(r => elev >= r.baseFt && elev <= r.summitFt ? pal.sky : 'rgba(148,163,184,0.45)'), borderRadius: 5 },
          { label: `Target (${elev.toLocaleString()} ft)`, type: 'line', data: state.resorts.map(() => elev), borderColor: pal.amber, borderDash: [5, 5], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 2000, max: 7800, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    document.getElementById('elev-tbody').innerHTML = state.resorts.map(r => {
      const depth = estimateDepthAtElev(r, elev);
      const temp = estimateTempAtElev(r, elev);
      const phase = temp <= 21 ? 'Blower / Dry' : temp <= 28 ? 'Dry Powder' : temp <= 31.5 ? 'Dense / Maritime' : 'Wet / Rain Risk';
      const fit = elev >= r.baseFt && elev <= r.summitFt
        ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35 font-semibold">In Terrain</span>'
        : elev < r.baseFt ? '<span class="px-2 py-0.5 rounded bg-slate-500/15 text-slate-700 dark:text-slate-300">Below Base</span>' : '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">Above Summit</span>';
      return `<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10">
        <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</td>
        <td class="py-2.5 px-3 tabular-nums">${r.baseFt.toLocaleString()}–${r.summitFt.toLocaleString()} ft</td>
        <td class="py-2.5 px-3 font-bold text-sky-700 dark:text-sky-300 tabular-nums">${depth} in</td>
        <td class="py-2.5 px-3 tabular-nums">${temp}°F</td>
        <td class="py-2.5 px-3 font-medium ${temp <= 28 ? 'text-sky-700 dark:text-sky-300' : temp <= 31.5 ? 'text-amber-700 dark:text-amber-300' : 'text-red-700 dark:text-red-300'}">${phase}</td>
        <td class="py-2.5 pl-3 text-right">${fit}</td>
      </tr>`;
    }).join('');
  }

  function renderLapse() {
    const pal = chartPalette();
    const t0 = state.lapseTempF, z0 = state.lapseElevFt, rate = state.lapseRate;
    document.getElementById('lapse-temp-val').textContent = `${t0.toFixed(1)}°F`;
    document.getElementById('lapse-elev-val').textContent = `${z0.toLocaleString()} ft`;
    document.getElementById('lapse-rate-val').textContent = `${rate.toFixed(1)}°F / 1k ft`;

    document.querySelectorAll('.lapse-preset-btn').forEach(btn => {
      btn.classList.toggle('active', Math.abs(Number(btn.getAttribute('data-lapse-preset')) - rate) < 0.05);
    });

    const tempAt = e => t0 - ((e - z0) / 1000) * rate;
    const freezeFt = Math.round(z0 + ((t0 - 32) / rate) * 1000);
    const snowLineFt = Math.max(0, freezeFt - 500);

    document.getElementById('lapse-kpis').innerHTML = `
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">32°F Freezing Level</div><div class="text-xl font-bold text-amber-700 dark:text-amber-300 mt-1 tabular-nums">${freezeFt > 0 ? freezeFt.toLocaleString() + ' ft' : 'Surface'}</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Est. Rain-Snow Line</div><div class="text-xl font-bold text-sky-700 dark:text-sky-300 mt-1 tabular-nums">${snowLineFt > 0 ? snowLineFt.toLocaleString() + ' ft' : 'Sea Level'}</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Temp at 5,000 ft</div><div class="text-xl font-bold mt-1 tabular-nums ${tempAt(5000) <= 32 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">${tempAt(5000).toFixed(1)}°F</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Temp at 7,000 ft</div><div class="text-xl font-bold mt-1 tabular-nums ${tempAt(7000) <= 32 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">${tempAt(7000).toFixed(1)}°F</div></div>
    `;

    const steps = []; for (let e = 0; e <= 8000; e += 500) steps.push(e);
    upsertChart('lapseProfile', 'lapseProfileChart', {
      type: 'line',
      data: {
        labels: steps.map(e => `${(e / 1000).toFixed(1)}k ft`),
        datasets: [
          { label: `Temp (${rate.toFixed(1)}°F/1k ft)`, data: steps.map(e => Number(tempAt(e).toFixed(1))), borderColor: pal.sky, backgroundColor: pal.sky === '#38bdf8' ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.14)', fill: true, tension: 0.1, pointRadius: 2.5 },
          { label: 'Freezing (32°F)', data: steps.map(() => 32), borderColor: pal.rose, borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    upsertChart('lapseResorts', 'lapseResortsChart', {
      type: 'bar',
      data: {
        labels: state.resorts.map(r => r.shortName),
        datasets: [
          { label: 'Base–Summit (ft)', data: state.resorts.map(r => [r.baseFt, r.summitFt]), backgroundColor: state.resorts.map(r => snowLineFt <= r.baseFt ? 'rgba(5,150,105,0.75)' : snowLineFt <= r.summitFt ? 'rgba(217,119,6,0.75)' : 'rgba(220,38,38,0.75)'), borderRadius: 5 },
          { label: '32°F Freeze', type: 'line', data: state.resorts.map(() => Math.max(0, freezeFt)), borderColor: pal.rose, borderDash: [5, 4], pointRadius: 0 },
          { label: 'Rain-Snow Line', type: 'line', data: state.resorts.map(() => snowLineFt), borderColor: pal.sky, borderDash: [4, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 1500, max: 7800, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    document.getElementById('lapse-tbody').innerHTML = state.resorts.map(r => {
      const mid = Math.round((r.baseFt + r.summitFt) / 2);
      const tb = tempAt(r.baseFt), tm = tempAt(mid), ts = tempAt(r.summitFt);
      const badge = snowLineFt <= r.baseFt
        ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 font-semibold">All Snow</span>'
        : snowLineFt <= mid ? '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 font-semibold">Base Wet</span>'
        : snowLineFt < r.summitFt ? '<span class="px-2 py-0.5 rounded bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300 font-semibold">Upper Only</span>'
        : '<span class="px-2 py-0.5 rounded bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300 font-semibold">Rain to Top</span>';
      return `<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10">
        <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</td>
        <td class="py-2.5 px-3 tabular-nums">${tb.toFixed(1)}°F</td>
        <td class="py-2.5 px-3 tabular-nums">${tm.toFixed(1)}°F</td>
        <td class="py-2.5 px-3 tabular-nums">${ts.toFixed(1)}°F</td>
        <td class="py-2.5 px-3 tabular-nums">${formatSigned(r.summitFt - freezeFt, ' ft')}</td>
        <td class="py-2.5 pl-3 text-right">${badge}</td>
      </tr>`;
    }).join('');
  }

  function renderSafety() {
    document.getElementById('safety-grid').innerHTML = state.resorts.map(r => {
      const avy = state.avyData[r.id] || { lower: 2, middle: 2, upper: 2, note: '', problems: [] };
      const ps = state.passData[r.id] || { passName: r.passName, passUrl: r.passUrl, status: 'Check WSDOT', condition: '', tempF: null, elevFt: r.baseFt, source: 'snapshot' };
      const u = DANGER_META[avy.upper] || DANGER_META[2];
      const md = DANGER_META[avy.middle] || DANGER_META[2];
      const lw = DANGER_META[avy.lower] || DANGER_META[2];

      const problemsHtml = Array.isArray(avy.problems) && avy.problems.length > 0
        ? `<div class="flex flex-wrap gap-1.5">${avy.problems.map(p => {
            const parts = [p.name, p.likelihood, p.size].filter(Boolean).join(' · ');
            return `<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-500/15 border border-orange-300 dark:border-orange-500/40 text-orange-900 dark:text-orange-200">${escapeHtml(parts)}</span>`;
          }).join('')}</div>`
        : '';

      const passBadge = ps.source === 'wsdot-gis' || ps.source === 'wsdot-api'
        ? '<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40">Live WSDOT</span>'
        : ps.source === 'local-road'
          ? '<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">Local / County</span>'
          : '<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">Snapshot</span>';

      const publishedLabel = avy.publishedTime ? `Issued ${formatPublishedTime(avy.publishedTime)}` : '';
      const tempLabel = ps.tempF != null ? `${ps.tempF}°F${ps.tempIsEstimated ? ' (est.)' : ''}` : '';
      const elevLabel = ps.elevFt != null ? `at ${Number(ps.elevFt).toLocaleString()} ft` : '';
      const updLabel = ps.updated ? formatPublishedTime(ps.updated) : '';
      const passMeta = [ps.condition, [tempLabel, elevLabel].filter(Boolean).join(' '), updLabel].filter(Boolean).join(' · ');

      return `<article class="wu-card p-4 sm:p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
            <p class="text-[11px] text-slate-600 dark:text-slate-300/75">NWAC Zone: <span class="font-medium text-slate-800 dark:text-slate-200">${escapeHtml(avy.zoneName || r.nwacZone)}</span>${publishedLabel ? ` · ${escapeHtml(publishedLabel)}` : ''}</p>
          </div>
          <a href="${escapeHtml(safeExternalUrl(avy.url || r.nwacUrl, 'https://nwac.us/forecasts/avalanche'))}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-800 dark:text-sky-200 inline-flex items-center gap-1 shrink-0">NWAC <i data-lucide="external-link" class="w-3 h-3"></i></a>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div class="rounded-xl border p-2 ${u.cls}"><div class="text-[10px] uppercase opacity-80">Above TL</div><div class="font-bold mt-0.5">${u.short}</div></div>
          <div class="rounded-xl border p-2 ${md.cls}"><div class="text-[10px] uppercase opacity-80">Near TL</div><div class="font-bold mt-0.5">${md.short}</div></div>
          <div class="rounded-xl border p-2 ${lw.cls}"><div class="text-[10px] uppercase opacity-80">Below TL</div><div class="font-bold mt-0.5">${lw.short}</div></div>
        </div>
        ${problemsHtml}
        <p class="text-xs text-slate-700 dark:text-slate-200/85 leading-relaxed">${escapeHtml(avy.note)}</p>
        <div class="wu-subcard p-3 space-y-1 text-xs">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5"><i data-lucide="car-front" class="w-3.5 h-3.5"></i> ${escapeHtml(ps.passName || r.passName)} ${passBadge}</span>
            <a href="${escapeHtml(safeExternalUrl(ps.passUrl || r.passUrl, 'https://wsdot.com/travel/real-time/mountainpasses/'))}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:underline inline-flex items-center gap-0.5">Live Pass <i data-lucide="external-link" class="w-3 h-3"></i></a>
          </div>
          <div class="text-slate-800 dark:text-slate-200 font-medium">${escapeHtml(ps.status)}</div>
          <div class="text-slate-600 dark:text-slate-300/75 text-[11px]">${escapeHtml(passMeta)}</div>
        </div>
      </article>`;
    }).join('');
  }

  function evalBacktest(weights, thresh) {
    const nw = normWeights(weights);
    const results = BACKTEST_SCENARIOS.map(sc => {
      const r = state.resorts.find(x => x.id === sc.resortId) || state.resorts[0];
      const score = Math.round(
        scoreSnow(sc.snow72) * nw.snow +
        scoreFreezeRisk(r, [sc.freezeFt]) * nw.freeze +
        scoreWind([sc.avgWind, sc.maxWind]) * nw.wind +
        scoreTemp([sc.avgTemp]) * nw.temp
      );
      const predictedGo = score >= thresh;
      const correct = predictedGo === sc.expectedGo;
      const label = correct ? (predictedGo ? 'Hit (TP)' : 'Hold (TN)') : (predictedGo ? 'False Go (FP)' : 'Miss (FN)');
      return { ...sc, resortName: r.name, score, predictedGo, correct, label };
    });
    const correctCount = results.filter(x => x.correct).length;
    const accuracy = (correctCount / results.length) * 100;
    const pos = results.filter(x => x.expectedGo), neg = results.filter(x => !x.expectedGo);
    const hitRate = Math.round((pos.filter(x => x.predictedGo).length / Math.max(1, pos.length)) * 100);
    const fpRate = Math.round((neg.filter(x => x.predictedGo).length / Math.max(1, neg.length)) * 100);
    const avgPos = pos.reduce((a, b) => a + b.score, 0) / Math.max(1, pos.length);
    const avgNeg = neg.reduce((a, b) => a + b.score, 0) / Math.max(1, neg.length);
    return { results, correctCount, accuracy: Math.round(accuracy), hitRate, fpRate, avgPos, avgNeg, separation: Math.round(avgPos - avgNeg) };
  }

  function autoTuneWeights() {
    const before = evalBacktest(state.btWeights, state.btThreshold);
    let bestObj = -1e9;
    let bestW = { ...state.btWeights };
    let bestT = state.btThreshold;
    for (let snow = 10; snow <= 65; snow += 5) {
      for (let freeze = 10; freeze <= 55; freeze += 5) {
        for (let wind = 10; wind <= 55; wind += 5) {
          const temp = 100 - snow - freeze - wind;
          if (temp < 5 || temp > 45) continue;
          const w = { snow, freeze, wind, temp };
          for (let t = 54; t <= 72; t += 2) {
            const ev = evalBacktest(w, t);
            const obj = ev.accuracy * 2.5 + ev.separation - ev.fpRate * 0.5;
            if (obj > bestObj) { bestObj = obj; bestW = { ...w }; bestT = t; }
          }
        }
      }
    }
    state.btWeights = bestW;
    state.btThreshold = bestT;
    state.btPreset = 'custom';
    document.getElementById('bt-thresh-slider').value = String(bestT);
    const after = evalBacktest(bestW, bestT);
    const status = document.getElementById('bt-tune-status');
    status.classList.remove('hidden');
    status.textContent = `Auto-Tuned! Accuracy: ${before.accuracy}% → ${after.accuracy}% · Separation: +${before.separation} → +${after.separation} pts · Optimal Go threshold: ${bestT}. Click "Apply to Rankings" to push live.`;
    showToast(`Auto-Tuned: ${after.accuracy}% accuracy (+${after.separation} pt separation)`, 'success');
    renderBacktest();
  }

  function renderBacktest() {
    const pal = chartPalette();
    const nw = normWeights(state.btWeights);
    document.getElementById('bt-thresh-val').textContent = String(state.btThreshold);
    ['snow', 'freeze', 'wind', 'temp'].forEach(k => {
      const btEl = document.getElementById(`bt-w-${k}`);
      if (btEl && btEl !== document.activeElement) btEl.value = Math.round(state.btWeights[k]);
      document.getElementById(`bt-w-${k}-lbl`).textContent = `${Math.round(nw[k] * 100)}%`;
    });

    document.querySelectorAll('.bt-preset-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-bt-preset') === state.btPreset);
    });

    const ev = evalBacktest(state.btWeights, state.btThreshold);
    document.getElementById('bt-kpis').innerHTML = `
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Overall Accuracy</div><div class="text-xl font-semibold mt-1 tabular-nums ${ev.accuracy >= 85 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">${ev.accuracy}%</div><div class="text-[11px] text-slate-500 dark:text-slate-400">${ev.correctCount} / ${ev.results.length} matched</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Powder Hit Rate (TP)</div><div class="text-xl font-semibold text-sky-700 dark:text-sky-300 mt-1 tabular-nums">${ev.hitRate}%</div><div class="text-[11px] text-slate-500 dark:text-slate-400">Good days flagged Go</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">False Alarm Rate (FP)</div><div class="text-xl font-semibold mt-1 tabular-nums ${ev.fpRate === 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">${ev.fpRate}%</div><div class="text-[11px] text-slate-500 dark:text-slate-400">Bad days mis-flagged</div></div>
      <div class="wu-card p-3.5"><div class="text-[11px] text-slate-600 dark:text-slate-300/75">Score Separation</div><div class="text-xl font-semibold text-cyan-700 dark:text-cyan-300 mt-1 tabular-nums">+${ev.separation} pts</div><div class="text-[11px] text-slate-500 dark:text-slate-400">Go (${Math.round(ev.avgPos)}) vs Hold (${Math.round(ev.avgNeg)})</div></div>
    `;

    upsertChart('btScenario', 'btScenarioChart', {
      type: 'bar',
      data: {
        labels: ev.results.map(x => x.name),
        datasets: [
          { label: 'Backtest Score', data: ev.results.map(x => x.score), backgroundColor: ev.results.map(x => x.correct ? (pal.emerald === '#34d399' ? 'rgba(52,211,153,0.82)' : 'rgba(4,120,87,0.8)') : (pal.rose === '#fb7185' ? 'rgba(248,113,113,0.82)' : 'rgba(225,29,72,0.8)')), borderRadius: 5 },
          { label: `Threshold (${state.btThreshold})`, type: 'line', data: ev.results.map(() => state.btThreshold), borderColor: pal.amber, borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 9 } }, grid: { display: false } }, y: { min: 0, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } }, tooltip: { ...pal.tooltip } } }
    });

    const regimes = ['Cold Inland Powder', 'Maritime Cascade Concrete', 'Atmospheric River Trap', 'Freeze-Thaw Spring Corn'];
    const regAvg = regimes.map(rg => {
      const sub = ev.results.filter(x => x.regime === rg);
      return Math.round(sub.reduce((a, b) => a + b.score, 0) / Math.max(1, sub.length));
    });
    upsertChart('btRegime', 'btRegimeChart', {
      type: 'bar',
      data: { labels: regimes, datasets: [{ label: 'Mean Score', data: regAvg, backgroundColor: [pal.sky, pal.teal, pal.rose, pal.amber], borderRadius: 5 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 0, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { display: false }, tooltip: { ...pal.tooltip } } }
    });

    document.getElementById('bt-tbody').innerHTML = ev.results.map(x => `<tr class="hover:bg-slate-900/5 dark:hover:bg-white/10">
      <td class="py-2.5 pr-3"><div class="font-semibold text-slate-900 dark:text-white">${escapeHtml(x.name)}</div><div class="text-[10px] text-slate-500 dark:text-slate-400">${escapeHtml(x.resortName)}</div></td>
      <td class="py-2.5 px-3">${escapeHtml(x.regime)}</td>
      <td class="py-2.5 px-3 font-semibold text-sky-700 dark:text-sky-300 tabular-nums">${x.snow72} in</td>
      <td class="py-2.5 px-3 tabular-nums">${x.avgTemp}°F</td>
      <td class="py-2.5 px-3 tabular-nums">${x.avgWind} / ${x.maxWind} mph</td>
      <td class="py-2.5 px-3 tabular-nums">${x.freezeFt.toLocaleString()} ft</td>
      <td class="py-2.5 px-3 font-bold tabular-nums ${x.score >= state.btThreshold ? 'text-emerald-700 dark:text-emerald-300' : ''}">${x.score}</td>
      <td class="py-2.5 px-3">${x.expectedGo ? 'Go' : 'Hold'}</td>
      <td class="py-2.5 pl-3 text-right"><span class="px-2 py-0.5 rounded border text-[10px] font-bold ${x.correct ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35' : 'bg-red-100 text-red-800 border-red-300 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/35'}">${escapeHtml(x.label)}</span></td>
    </tr>`).join('');
  }

  function renderAlerts(alertEval) {
    const sel = document.getElementById('alert-resort');
    if (sel.options.length === 1) {
      state.resorts.forEach(r => { const o = document.createElement('option'); o.value = r.id; o.textContent = r.name; sel.appendChild(o); });
    }
    const c = document.getElementById('alerts-list');
    if (state.alerts.length === 0) {
      c.innerHTML = `<div class="text-center py-8 text-xs text-slate-600 dark:text-slate-300/75 border border-dashed border-slate-900/15 dark:border-white/15 rounded-2xl">No rules saved yet. Add one on the left or click Restore Defaults.</div>`;
      return;
    }
    c.innerHTML = state.alerts.map(rule => {
      const matches = alertEval.perRule[rule.id] || [];
      const targetName = rule.resortId === 'all' ? 'All 8 Resorts' : (state.resorts.find(r => r.id === rule.resortId)?.name || rule.resortId);
      const badge = !rule.enabled
        ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-500/15 text-slate-700 dark:text-slate-300 font-semibold">Paused</span>'
        : matches.length > 0
          ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 font-bold">Triggered (${matches.length})</span>`
          : '<span class="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-800 dark:text-sky-300 font-semibold">Watching</span>';
      return `<div class="wu-subcard p-4 space-y-2">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2 flex-wrap"><h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(rule.name)}</h3>${badge}</div>
            <p class="text-[11px] text-slate-600 dark:text-slate-300/75 mt-0.5">${escapeHtml(targetName)} · ≥ ${safeNum(rule.minSnow72, 0, 0, 100)}" snow · ≤ ${safeNum(rule.maxWind, 25, 5, 100)} mph wind · ≤ ${safeNum(rule.maxFreezeFt, 4500, 0, 15000).toLocaleString()} ft freeze · ≤ ${escapeHtml(DANGER_META[rule.maxAvy]?.short || String(safeNum(rule.maxAvy, 3, 1, 5)))}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-toggle-alert="${escapeHtml(rule.id)}" class="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-900/15 dark:border-white/20 hover:bg-slate-900/5 dark:hover:bg-white/10">${rule.enabled ? 'Pause' : 'Enable'}</button>
            ${state.confirmDeleteId === rule.id
              ? `<button type="button" data-confirm-del="${escapeHtml(rule.id)}" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-red-600 text-white">Confirm</button><button type="button" data-cancel-del="${escapeHtml(rule.id)}" class="text-[11px] px-2.5 py-1 rounded-full border border-slate-900/15 dark:border-white/20">Cancel</button>`
              : `<button type="button" data-del-alert="${escapeHtml(rule.id)}" class="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-red-400/40 text-red-700 dark:text-red-300 hover:bg-red-500/10">Delete</button>`}
          </div>
        </div>
        ${rule.enabled && matches.length > 0 ? `<div class="flex flex-wrap gap-1.5">${matches.map(m => `<button type="button" data-jump-resort="${escapeHtml(m.resort.id)}" class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200">${escapeHtml(m.resort.name)}: ${m.totalSnow72}" · peak ${m.maxWindMph} mph</button>`).join('')}</div>` : ''}
      </div>`;
    }).join('');
    c.querySelectorAll('[data-toggle-alert]').forEach(b => b.addEventListener('click', () => { const t = state.alerts.find(a => a.id === b.getAttribute('data-toggle-alert')); if (t) { t.enabled = !t.enabled; safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts)); renderAll(); } }));
    c.querySelectorAll('[data-del-alert]').forEach(b => b.addEventListener('click', () => { state.confirmDeleteId = b.getAttribute('data-del-alert'); renderAll(); }));
    c.querySelectorAll('[data-cancel-del]').forEach(b => b.addEventListener('click', () => { state.confirmDeleteId = null; renderAll(); }));
    c.querySelectorAll('[data-confirm-del]').forEach(b => b.addEventListener('click', () => { state.alerts = state.alerts.filter(a => a.id !== b.getAttribute('data-confirm-del')); state.confirmDeleteId = null; safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts)); showToast('Alert deleted.'); renderAll(); }));
    c.querySelectorAll('[data-jump-resort]').forEach(b => b.addEventListener('click', () => {
      state.selectedResortId = b.getAttribute('data-jump-resort');
      state.snotelResortId = state.selectedResortId;
      switchTab('deepdive');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }));
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName));
    ['overview', 'deepdive', 'snotel', 'elevation', 'lapse', 'safety', 'backtest', 'alerts'].forEach(id => {
      document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== tabName);
    });
    renderAll();
  }

  async function fetchLiveDashboard(forceRefresh = false) {
    const btn = document.getElementById('refresh-btn');
    const lbl = document.getElementById('refresh-label');
    btn.disabled = true;
    lbl.textContent = 'Syncing…';
    try {
      const url = forceRefresh ? '/api/dashboard?refresh=1' : '/api/dashboard';
      const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      applyDashboardPayload(payload);
      const liveNames = Object.entries(state.sources)
        .filter(([, v]) => v === 'live')
        .map(([k]) => k.toUpperCase());
      showToast(
        liveNames.length > 0
          ? `Live feeds synced: ${liveNames.join(', ')}`
          : 'Live feeds unavailable — showing snapshot.',
        liveNames.length > 0 ? 'success' : 'warn'
      );
    } catch {
      updateSourceBadges();
      showToast('Backend API unreachable — displaying built-in snapshot.', 'warn');
    } finally {
      btn.disabled = false;
      lbl.textContent = 'Refresh';
      renderAll();
    }
  }

  function bindEvents() {
    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => switchTab(b.getAttribute('data-tab'))));
    document.querySelectorAll('.theme-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.getAttribute('data-theme-mode'), { persist: true, rerender: true });
      });
    });
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY_THEME) {
        applyTheme(resolveStoredTheme(), { persist: false, rerender: true });
      }
    });
    document.getElementById('refresh-btn').addEventListener('click', () => fetchLiveDashboard(true));
    document.getElementById('view-alerts-btn').addEventListener('click', () => switchTab('alerts'));
    document.getElementById('inspect-best-btn').addEventListener('click', () => {
      const sorted = getSortedMetrics();
      const best = sorted.toSorted((a, b) => b.composite - a.composite)[0];
      const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
      if (!active) return;
      state.selectedResortId = active.resort.id;
      state.snotelResortId = active.resort.id;
      switchTab('deepdive');
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    document.getElementById('open-backtest-btn').addEventListener('click', () => switchTab('backtest'));
    document.getElementById('quick-resort-select').addEventListener('change', e => { state.selectedResortId = e.target.value; state.snotelResortId = state.selectedResortId; renderAll(); });
    document.getElementById('sort-select').addEventListener('change', e => {
      state.sortBy = e.target.value;
      if (state.activeTab === 'overview') updateOverviewForWeights(document.getElementById('scoring-model-card'));
      else renderAll();
    });

    document.querySelectorAll('.band-window-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.bandWindow = b.getAttribute('data-band-window');
        renderAll();
      });
    });

    document.querySelectorAll('.hourly-band-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.hourlyBand = b.getAttribute('data-hourly-band');
        const sorted = getSortedMetrics();
        const best = sorted.toSorted((a, b2) => b2.composite - a.composite)[0];
        const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
        if (active) renderAppleHourlyStrip(active);
        hydrateIcons();
      });
    });

    document.querySelectorAll('.dd-band-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.ddBand = b.getAttribute('data-dd-band');
        const sorted = getSortedMetrics();
        const m = sorted.find(x => x.resort.id === state.selectedResortId) || sorted[0];
        if (m) renderDeepDiveConditionsSheet(m);
        hydrateIcons();
      });
    });

    document.querySelectorAll('.dd-metric-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.ddMetric = b.getAttribute('data-dd-metric');
        const sorted = getSortedMetrics();
        const m = sorted.find(x => x.resort.id === state.selectedResortId) || sorted[0];
        if (m) renderDeepDiveConditionsSheet(m);
        hydrateIcons();
      });
    });

    document.querySelectorAll('.dd-mode-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.deepdiveTableMode = b.getAttribute('data-dd-mode');
        renderDeepDive(getSortedMetrics());
        hydrateIcons();
      });
    });

    let weightsRafId = 0;
    let btRafId = 0;
    let elevRafId = 0;
    let lapseRafId = 0;
    const scheduleAnchored = (currentId, setId, anchorEl, fn) => {
      if (currentId) cancelAnimationFrame(currentId);
      setId(requestAnimationFrame(() => {
        setId(0);
        preserveViewportAnchor(anchorEl, fn);
      }));
    };

    ['snow', 'freeze', 'wind', 'temp'].forEach(k => {
      const wEl = document.getElementById(`w-${k}`);
      wEl.addEventListener('input', e => {
        state.weights[k] = Number(e.target.value);
        state.btWeights = { ...state.weights };
        syncWeightSlidersUI();
        scheduleAnchored(weightsRafId, id => { weightsRafId = id; }, document.getElementById('scoring-model-card'), () => {
          safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
          if (state.activeTab === 'overview') updateOverviewForWeights(document.getElementById('scoring-model-card'));
          else renderAll();
        });
      });
      wEl.addEventListener('change', () => {
        safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
      });
      document.getElementById(`bt-w-${k}`).addEventListener('input', e => {
        state.btWeights[k] = Number(e.target.value);
        state.btPreset = 'custom';
        const anchor = e.target;
        scheduleAnchored(btRafId, id => { btRafId = id; }, anchor, () => renderBacktest());
      });
    });

    document.getElementById('reset-weights-btn').addEventListener('click', () => {
      state.weights = { ...DEFAULT_WEIGHTS };
      state.btWeights = { ...DEFAULT_WEIGHTS };
      safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
      showToast('Scoring weights reset to 40/25/20/15%.');
      if (state.activeTab === 'overview') updateOverviewForWeights(document.getElementById('scoring-model-card'));
      else renderAll();
    });

    document.getElementById('trip-day-select').addEventListener('change', e => {
      state.tripDayDate = e.target.value;
      const sorted = getSortedMetrics();
      const best = sorted.toSorted((a, b) => b.composite - a.composite)[0];
      const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
      if (active) renderApple7DayList(active);
      renderTripDayCard(sorted);
      hydrateIcons();
    });
    ['trip-slot-1', 'trip-slot-2', 'trip-slot-3'].forEach((id, i) => {
      document.getElementById(id).addEventListener('change', e => {
        state.tripSlots[i] = e.target.value;
        renderTripDayCard(getSortedMetrics());
      });
    });

    document.getElementById('deepdive-resort-select').addEventListener('change', e => { state.selectedResortId = e.target.value; state.snotelResortId = state.selectedResortId; renderAll(); });
    document.getElementById('snotel-resort-select').addEventListener('change', e => { state.snotelResortId = e.target.value; renderSnotel(); });
    document.querySelectorAll('.snotel-range-btn').forEach(b => b.addEventListener('click', () => { state.snotelRange = b.getAttribute('data-snotel-range'); renderSnotel(); }));
    document.getElementById('elev-slider').addEventListener('input', e => {
      state.targetElevFt = Number(e.target.value);
      const anchor = e.target;
      scheduleAnchored(elevRafId, id => { elevRafId = id; }, anchor, () => renderElevation());
    });

    document.getElementById('lapse-temp-slider').addEventListener('input', e => {
      state.lapseTempF = Number(e.target.value);
      const anchor = e.target;
      scheduleAnchored(lapseRafId, id => { lapseRafId = id; }, anchor, () => renderLapse());
    });
    document.getElementById('lapse-elev-slider').addEventListener('input', e => {
      state.lapseElevFt = Number(e.target.value);
      const anchor = e.target;
      scheduleAnchored(lapseRafId, id => { lapseRafId = id; }, anchor, () => renderLapse());
    });
    document.getElementById('lapse-rate-slider').addEventListener('input', e => {
      state.lapseRate = Number(e.target.value);
      const anchor = e.target;
      scheduleAnchored(lapseRafId, id => { lapseRafId = id; }, anchor, () => renderLapse());
    });
    document.querySelectorAll('.lapse-preset-btn').forEach(b => b.addEventListener('click', () => { state.lapseRate = Number(b.getAttribute('data-lapse-preset')); document.getElementById('lapse-rate-slider').value = state.lapseRate; renderLapse(); }));

    document.getElementById('bt-thresh-slider').addEventListener('input', e => {
      state.btThreshold = Number(e.target.value);
      const anchor = e.target;
      scheduleAnchored(btRafId, id => { btRafId = id; }, anchor, () => renderBacktest());
    });
    document.querySelectorAll('.bt-preset-btn').forEach(b => b.addEventListener('click', () => {
      const p = b.getAttribute('data-bt-preset');
      state.btPreset = p;
      if (p === 'powder') state.btWeights = { snow: 55, freeze: 20, wind: 10, temp: 15 };
      else if (p === 'safety') state.btWeights = { snow: 15, freeze: 35, wind: 35, temp: 15 };
      else if (p === 'balanced') state.btWeights = { snow: 25, freeze: 25, wind: 25, temp: 25 };
      else state.btWeights = { ...state.weights };
      renderBacktest();
    }));
    document.getElementById('bt-autotune-btn').addEventListener('click', autoTuneWeights);
    document.getElementById('bt-apply-btn').addEventListener('click', () => {
      state.weights = { ...state.btWeights };
      safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
      showToast('Backtest weights applied live across Rankings & Overview!', 'success');
      renderAll();
    });

    document.getElementById('alert-form').addEventListener('submit', e => {
      e.preventDefault();
      if (state.alerts.length >= 50) {
        showToast('Maximum of 50 saved alert rules reached.', 'warn');
        return;
      }
      const rule = sanitizeAlertRule({
        id: `rule-${Date.now()}`,
        name: document.getElementById('alert-name').value,
        resortId: document.getElementById('alert-resort').value,
        minSnow72: document.getElementById('alert-snow').value,
        maxWind: document.getElementById('alert-wind').value,
        maxFreezeFt: document.getElementById('alert-freeze').value,
        maxAvy: document.getElementById('alert-avy').value,
        enabled: true
      });
      if (!rule) return;
      state.alerts.unshift(rule);
      safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts));
      e.target.reset();
      showToast(`Saved rule "${rule.name}".`, 'success');
      renderAll();
    });
    document.getElementById('restore-default-alerts').addEventListener('click', () => {
      state.alerts = DEFAULT_ALERTS.map(a => ({ ...a }));
      safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts));
      showToast('Default alert rules restored.');
      renderAll();
    });
  }

  initSnapshots();
  loadPersistedState();
  bindEvents();
  updateSourceBadges();
  renderAll();
  fetchLiveDashboard(false);
})();
