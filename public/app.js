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
      badge: 'bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-500/20 dark:text-cyan-200 dark:border-cyan-400/40',
      card: 'border-cyan-200 dark:border-cyan-500/35 bg-cyan-50/50 dark:bg-cyan-950/20'
    },
    dry: {
      badge: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/40',
      card: 'border-sky-200 dark:border-sky-500/35 bg-sky-50/50 dark:bg-sky-950/20'
    },
    heavy: {
      badge: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-400/40',
      card: 'border-indigo-200 dark:border-indigo-500/35 bg-indigo-50/50 dark:bg-indigo-950/20'
    },
    wind: {
      badge: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40',
      card: 'border-amber-200 dark:border-amber-500/35 bg-amber-50/50 dark:bg-amber-950/20'
    },
    wet: {
      badge: 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/40',
      card: 'border-orange-200 dark:border-orange-500/35 bg-orange-50/50 dark:bg-orange-950/20'
    },
    rain: {
      badge: 'bg-red-100 text-red-900 border-red-300 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/40',
      card: 'border-red-200 dark:border-red-500/35 bg-red-50/50 dark:bg-red-950/20'
    },
    crust: {
      badge: 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-500/20 dark:text-purple-200 dark:border-purple-400/40',
      card: 'border-purple-200 dark:border-purple-500/35 bg-purple-50/50 dark:bg-purple-950/20'
    },
    packed: {
      badge: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-700/50 dark:text-slate-200 dark:border-slate-600',
      card: 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40'
    },
    fresh: {
      badge: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-500/20 dark:text-teal-200 dark:border-teal-400/40',
      card: 'border-teal-200 dark:border-teal-500/35 bg-teal-50/50 dark:bg-teal-950/20'
    }
  };

  const DEFAULT_WEIGHTS = { snow: 40, freeze: 25, wind: 20, temp: 15 };
  const STORAGE_KEY_ALERTS = 'pwf_alerts_v1';
  const STORAGE_KEY_WEIGHTS = 'pwf_weights_v2';
  const STORAGE_KEY_THEME = 'pwf_theme_v1';
  const DEFAULT_ALERTS = [
    { id: 'def-1', name: 'Deep Storm Cycle (Any Resort)', resortId: 'all', minSnow72: 12, maxWind: 25, maxFreezeFt: 4200, maxAvy: 3, enabled: true },
    { id: 'def-2', name: 'Bluewood Calm Freshie', resortId: 'bluewood', minSnow72: 6, maxWind: 15, maxFreezeFt: 4200, maxAvy: 3, enabled: true },
    { id: 'def-3', name: 'Baker Powder Alert', resortId: 'baker', minSnow72: 16, maxWind: 28, maxFreezeFt: 4000, maxAvy: 3, enabled: true }
  ];

  const state = {
    theme: 'light',
    activeTab: 'overview',
    selectedResortId: 'bluewood',
    bandWindow: 'next72h',
    sortBy: 'score',
    targetElevFt: 4800,
    weights: { ...DEFAULT_WEIGHTS },
    btWeights: { ...DEFAULT_WEIGHTS },
    sources: { weather: 'snapshot', nwac: 'snapshot', wsdot: 'snapshot', snotel: 'snapshot' },
    syncedAt: null,
    resorts: [],
    forecasts: {},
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

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function snowStyle(category) {
    return SNOW_TYPE_STYLE[category] || SNOW_TYPE_STYLE.packed;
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
      tick: dark ? '#94a3b8' : '#475569',
      grid: dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)',
      legend: dark ? '#cbd5e1' : '#334155',
      title: dark ? '#94a3b8' : '#475569'
    };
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

  function loadPersistedState() {
    const savedTheme = safeGet(STORAGE_KEY_THEME);
    if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
    applyTheme(state.theme, false);

    try {
      const rawA = safeGet(STORAGE_KEY_ALERTS);
      state.alerts = rawA ? JSON.parse(rawA) : DEFAULT_ALERTS.map(a => ({ ...a }));
      if (!Array.isArray(state.alerts)) state.alerts = DEFAULT_ALERTS.map(a => ({ ...a }));
    } catch {
      state.alerts = DEFAULT_ALERTS.map(a => ({ ...a }));
    }

    try {
      const rawW = safeGet(STORAGE_KEY_WEIGHTS);
      if (rawW) {
        const pw = JSON.parse(rawW);
        if (pw && typeof pw.snow === 'number') {
          state.weights = { ...pw };
          state.btWeights = { ...pw };
        }
      }
    } catch {}
  }

  function applyTheme(mode, rerender = true) {
    state.theme = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');
    const lbl = document.getElementById('theme-label');
    const icon = document.getElementById('theme-icon');
    if (lbl) lbl.textContent = mode === 'dark' ? 'Light' : 'Dark';
    if (icon) icon.setAttribute('data-lucide', mode === 'dark' ? 'sun' : 'moon');
    safeSet(STORAGE_KEY_THEME, mode);
    if (rerender) renderAll();
  }

  function classifyFallbackClient(elevFt, tempF, snowIn, windMph, freezeFt) {
    if (snowIn >= 2 && tempF <= 21 && windMph < 20) return { type: 'Blower Powder', shortLabel: 'Blower Pow', category: 'blower', slr: '15:1', summary: 'Cold, low-density smoke with light winds.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 2 && tempF <= 28 && windMph < 20) return { type: 'Dry Powder', shortLabel: 'Dry Powder', category: 'dry', slr: '12:1', summary: 'Quality winter snowfall below freezing.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 1.5 && windMph >= 20 && tempF < 32) return { type: 'Wind-Affected Powder', shortLabel: 'Wind-Affected', category: 'wind', slr: '10:1', summary: 'Fresh snow with wind drift; trees hold softer turns.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (snowIn >= 2 && tempF > 28 && tempF < 32) return { type: 'Cascade Concrete', shortLabel: 'Heavy / Dense', category: 'heavy', slr: '8:1', summary: 'Classic PNW higher-density storm snow.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (tempF >= 34 && elevFt < freezeFt) return { type: 'Rain-on-Snow', shortLabel: 'Rain-on-Snow', category: 'rain', slr: null, summary: 'Warm precip below freezing line.', metrics: { elevFt, tempF, snowIn: 0, rainIn: 0.15, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    if (tempF >= 31.5) return { type: 'Wet / Slushy', shortLabel: 'Wet / Slush', category: 'wet', slr: '6:1', summary: 'Heavy, moist snow near freezing.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
    return { type: 'Packed Powder / Firm', shortLabel: 'Packed Pow', category: 'packed', slr: null, summary: 'Settled winter snow.', metrics: { elevFt, tempF, snowIn, rainIn: 0, windMph, gustMph: Math.round(windMph * 1.4), freezeFt } };
  }

  function buildSnapshotForecast(resort) {
    const times = [], snowIn = [], rainIn = [], tempF = [], windMph = [], gustMph = [], freezeFt = [];
    const start = new Date('2026-12-29T17:00:00-08:00');
    const { snowBase, tempBase, windBase, freezeBase } = resort.seed;
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let h = 0; h < 72; h++) {
      const d = new Date(start.getTime() + h * 3600 * 1000);
      const hr = d.getHours();
      times.push(`${dayNames[d.getDay()]} ${hr % 12 === 0 ? 12 : hr % 12}${hr >= 12 ? 'p' : 'a'}`);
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
      freezeFt.push(Math.max(1200, Math.round(freezeBase + diurnal * 170 + coldFront * 230)));
    }
    return { times, snowIn, rainIn, tempF, windMph, gustMph, freezeFt };
  }

  function initSnapshots() {
    state.resorts = FALLBACK_RESORTS.map(r => ({ ...r }));
    FALLBACK_RESORTS.forEach(r => {
      const f = buildSnapshotForecast(r);
      state.forecasts[r.id] = f;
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
        const endLbl = f.times[i1] || `H${i1}`;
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
            bestWin = { blockIndex: b, rangeLabel: `${startLbl} – ${endLbl}`, bandKey: key, bandLabel: label, type: st.type, category: st.category, qualityScore: qScore, cumulativeFreshIn: freshB[key], tempF: t6, windMph: w6 };
          }
        }
        const mS = startLbl.match(/^([A-Za-z]{3})\s+(\d{1,2}[ap])$/);
        const mE = endLbl.match(/^([A-Za-z]{3})\s+(\d{1,2}[ap])$/);
        const hrMatch = startLbl.match(/(\d{1,2})([ap])$/);
        const hr24 = hrMatch ? ((Number(hrMatch[1]) % 12) + (hrMatch[2] === 'p' ? 12 : 0)) : 9;
        blocks.push({
          index: b, startHour: i0, endHour: i1,
          dayLabel: mS ? mS[1] : '',
          shortTime: `${mS ? mS[2] : startLbl}–${mE ? mE[2] : endLbl}`,
          rangeLabel: `${startLbl} – ${mE ? mE[2] : endLbl}`,
          isDaylight: hr24 >= 6 && hr24 <= 16,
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
      website: r.website,
      nwacZone: r.avy?.zoneName || '',
      nwacUrl: r.avy?.url || 'https://nwac.us/forecasts/avalanche',
      passName: r.pass?.passName || '',
      passUrl: r.pass?.passUrl || 'https://wsdot.com/travel/real-time/mountainpasses/',
      baseDepthMidIn: r.baseDepthMidIn,
      baseReportedIn: r.baseReportedIn,
      summitReportedIn: r.summitReportedIn,
      depthGradientPer500Ft: r.depthGradientPer500Ft
    }));

    payload.resorts.forEach(r => {
      state.forecasts[r.id] = r.forecast;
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
        ? 'px-2 py-0.5 rounded-full border border-emerald-400 bg-emerald-50 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
        : 'px-2 py-0.5 rounded-full border border-amber-300 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200';
      return;
    }
    const dot = isLive ? 'bg-emerald-300' : isStale ? 'bg-yellow-300' : 'bg-amber-300';
    const box = isLive
      ? 'bg-emerald-400/20 border-emerald-300/40 text-emerald-100'
      : 'bg-amber-400/15 border-amber-300/40 text-amber-200';
    el.className = `inline-flex items-center gap-1 px-2 py-1 rounded-full border ${box}`;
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
    const peakWindowLabel = `${f.times[bestWinStart]} – ${f.times[Math.min(71, bestWinStart + 5)]}`;
    const peakWindowSnow = Number(f.snowIn.slice(bestWinStart, bestWinStart + 6).reduce((a, b) => a + b, 0).toFixed(1));
    const avy = state.avyData[resort.id] || { lower: 2, middle: 2, upper: 2, note: '', problems: [] };
    const maxAvy = Math.max(avy.lower, avy.middle, avy.upper);
    return {
      resort, totalSnow72, snow24, avgTempF, feelsLikeF: computeFeelsLike(avgTempF, avgWindMph),
      avgWindMph, maxWindMph, avgFreezeFt,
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
    if (score >= 78) return { hex: '#059669', text: 'text-emerald-700 dark:text-emerald-400', badge: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35', label: 'Prime Powder' };
    if (score >= 62) return { hex: '#0068ad', text: 'text-wu-blue dark:text-sky-400', badge: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/35', label: 'Strong Window' };
    if (score >= 46) return { hex: '#d97706', text: 'text-amber-700 dark:text-amber-400', badge: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/35', label: 'Mixed / Fair' };
    return { hex: '#dc2626', text: 'text-red-700 dark:text-red-400', badge: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/35', label: 'Hold / Watch' };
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

  function syncWeightSlidersUI() {
    const nw = normWeights(state.weights);
    ['snow', 'freeze', 'wind', 'temp'].forEach(k => {
      const el = document.getElementById(`w-${k}`);
      const lb = document.getElementById(`w-${k}-lbl`);
      if (el) el.value = Math.round(state.weights[k]);
      if (lb) lb.textContent = `${Math.round(nw[k] * 100)}%`;
    });
  }

  function renderBandCardsHtml(resortId, windowKey = 'next72h') {
    const eb = state.elevationBands[resortId];
    if (!eb) return '';
    return ['summit', 'mid', 'base'].map(key => {
      const band = eb[key];
      const st = band[windowKey] || band.snowType;
      const sty = snowStyle(st.category);
      const m = st.metrics || {};
      const slrTag = st.slr ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 tabular-nums">SLR ${escapeHtml(st.slr)}</span>` : '';
      return `
        <div class="rounded-lg border p-3.5 space-y-2 ${sty.card}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">${escapeHtml(band.label)} · ${band.elevFt.toLocaleString()} ft</div>
              <div class="mt-1 flex items-center gap-1.5 flex-wrap">
                <span class="text-xs font-bold px-2 py-0.5 rounded border ${sty.badge}">${escapeHtml(st.type)}</span>
                ${slrTag}
              </div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-base font-bold text-wu-blue dark:text-sky-400 tabular-nums leading-none">${m.snowIn ?? 0}"</div>
              <div class="text-[9px] font-semibold uppercase text-slate-500 mt-0.5">${windowKey === 'next24h' ? '24h' : '72h'} snow</div>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
            <div><span class="text-[10px] text-slate-500 dark:text-slate-400 block">Temp</span><span class="font-bold tabular-nums">${m.tempF ?? '—'}°F</span></div>
            <div><span class="text-[10px] text-slate-500 dark:text-slate-400 block">Wind / Gust</span><span class="font-bold tabular-nums">${m.windMph ?? '—'}/${m.gustMph ?? '—'}</span></div>
            <div><span class="text-[10px] text-slate-500 dark:text-slate-400 block">Rain</span><span class="font-bold tabular-nums">${m.rainIn ?? 0}"</span></div>
          </div>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">${escapeHtml(st.summary)}</p>
        </div>
      `;
    }).join('');
  }

  function renderHeroSnowTimeline(active) {
    const titleEl = document.getElementById('hero-timeline-title');
    const pillEl = document.getElementById('hero-best-surface-pill');
    const gridEl = document.getElementById('hero-snow-timeline');
    const detailEl = document.getElementById('hero-timeline-detail');
    const transEl = document.getElementById('hero-timeline-transitions');
    if (!titleEl || !pillEl || !gridEl || !detailEl || !transEl) return;

    const tl = state.snowTimeline72h[active.resort.id];
    const blocks = tl?.blocks || [];
    titleEl.textContent = `72-Hour Snow Conditions Forecast — ${active.resort.name}`;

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
        <span class="opacity-70">·</span>
        <span>${escapeHtml(bw.bandLabel)}</span>
        <span class="opacity-70">·</span>
        <span>${escapeHtml(bw.rangeLabel)}</span>
        <span class="tabular-nums opacity-80">(${bw.cumulativeFreshIn}" fresh · Q${bw.qualityScore})</span>
      </span>`;
    } else {
      pillEl.innerHTML = '';
    }

    const rawSel = state.selectedTimelineBlock[active.resort.id];
    const fallbackIdx = Number.isInteger(tl.bestWindow?.blockIndex) ? tl.bestWindow.blockIndex : 0;
    const selectedIdx = Math.max(0, Math.min(blocks.length - 1, Number.isInteger(rawSel) ? rawSel : fallbackIdx));
    const colsStyle = `grid-template-columns: 88px repeat(${blocks.length}, minmax(62px, 1fr));`;

    const headerCells = blocks.map((blk, idx) => {
      const isSel = idx === selectedIdx;
      const showDay = idx === 0 || blk.dayLabel !== blocks[idx - 1].dayLabel;
      const dayBadge = blk.isDaylight
        ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-400" title="Daylight skiing window"></span>'
        : '<span class="inline-block w-1.5 h-1.5 rounded-full bg-slate-400/70 dark:bg-indigo-400/70" title="Overnight window"></span>';
      return `<button type="button" data-timeline-block="${idx}" aria-pressed="${isSel}" class="px-1 py-1 text-center rounded-t transition ${isSel ? 'bg-blue-100/80 dark:bg-sky-500/20 text-wu-blue dark:text-sky-300 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'}">
        <div class="text-[9px] font-bold uppercase tracking-wider leading-tight flex items-center justify-center gap-1">${showDay ? escapeHtml(blk.dayLabel) : '&nbsp;'} ${dayBadge}</div>
        <div class="text-[10px] tabular-nums leading-tight mt-0.5">${escapeHtml(blk.shortTime)}</div>
      </button>`;
    }).join('');

    const bandRows = [
      ['summit', 'Summit', active.resort.summitFt],
      ['mid', 'Mid-Mtn', active.resort.midFt],
      ['base', 'Base', active.resort.baseFt]
    ].map(([key, label, elevFt]) => {
      const cells = blocks.map((blk, idx) => {
        const band = blk.bands?.[key];
        if (!band) return '<div></div>';
        const m = band.metrics || {};
        const sty = snowStyle(band.category);
        const isSel = idx === selectedIdx;
        const snowTxt = m.snowIn > 0 ? `+${m.snowIn}"` : (m.cumulativeFreshIn >= 0.5 ? `${m.cumulativeFreshIn}"f` : '—');
        const noteDot = band.transitionNote ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" aria-hidden="true"></span>' : '';
        const tooltip = `${label} · ${blk.rangeLabel}: ${band.type} (Q${band.qualityScore}) | New ${m.snowIn ?? 0}", Fresh ${m.cumulativeFreshIn ?? 0}", ${m.tempF ?? '—'}°F, Wind ${m.windMph ?? '—'}/${m.gustMph ?? '—'} mph${band.transitionNote ? ` · ${band.transitionNote}` : ''}`;
        return `<button type="button" data-timeline-block="${idx}" aria-pressed="${isSel}" title="${escapeHtml(tooltip)}" class="rounded border px-1 py-1.5 text-center transition flex flex-col items-center justify-center gap-0.5 min-h-[46px] ${sty.card} ${isSel ? 'ring-2 ring-[#0068ad] dark:ring-sky-400 shadow-sm relative z-10' : 'opacity-95 hover:opacity-100 hover:brightness-95 dark:hover:brightness-110'}">
          <span class="text-[9px] font-bold leading-tight text-slate-900 dark:text-white flex items-center justify-center gap-0.5 max-w-full"><span class="truncate">${escapeHtml(band.shortLabel || band.type)}</span>${noteDot}</span>
          <span class="text-[9px] tabular-nums text-slate-600 dark:text-slate-300 leading-none">${escapeHtml(snowTxt)} · ${Math.round(m.tempF ?? 0)}°</span>
        </button>`;
      }).join('');
      return `
        <div class="flex flex-col justify-center pr-2">
          <div class="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-tight">${label}</div>
          <div class="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">${elevFt.toLocaleString()} ft</div>
        </div>
        ${cells}
      `;
    }).join('');

    gridEl.innerHTML = `<div class="grid gap-1 items-stretch" style="${colsStyle}">
      <div class="flex items-end pb-1 pr-2 text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Band</div>
      ${headerCells}
      ${bandRows}
    </div>`;

    const selBlock = blocks[selectedIdx];
    detailEl.innerHTML = [
      ['summit', 'Summit', active.resort.summitFt],
      ['mid', 'Mid-Mountain', active.resort.midFt],
      ['base', 'Base', active.resort.baseFt]
    ].map(([key, label]) => {
      const band = selBlock.bands?.[key];
      if (!band) return '';
      const m = band.metrics || {};
      const sty = snowStyle(band.category);
      const slrTag = band.slr
        ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 tabular-nums">SLR ${escapeHtml(band.slr)}</span>`
        : '';
      const todTag = selBlock.isDaylight
        ? '<span class="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-amber-100/80 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200">Daylight</span>'
        : '<span class="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300">Overnight</span>';
      const noteHtml = band.transitionNote
        ? `<div class="text-[10px] font-semibold text-slate-800 dark:text-slate-100 bg-white/65 dark:bg-slate-900/45 border border-slate-200/80 dark:border-slate-700/70 rounded px-2 py-1">↳ ${escapeHtml(band.transitionNote)}</div>`
        : '';
      return `<div class="rounded-lg border p-3 space-y-2 ${sty.card}">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">${label} · ${(m.elevFt ?? 0).toLocaleString()} ft</span>
              ${todTag}
            </div>
            <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(selBlock.rangeLabel)}</div>
            <div class="mt-1.5 flex items-center gap-1.5 flex-wrap">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded border ${sty.badge}">${escapeHtml(band.type)}</span>
              ${slrTag}
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-lg font-bold tabular-nums leading-none ${scoreColor(band.qualityScore).text}">Q${band.qualityScore}</div>
            <div class="text-[9px] font-semibold uppercase text-slate-500 mt-0.5">quality</div>
          </div>
        </div>
        <div class="grid grid-cols-4 gap-1.5 text-[10px]">
          <div><span class="text-slate-500 dark:text-slate-400 block">New / Fresh</span><span class="font-bold tabular-nums text-slate-900 dark:text-white">${m.snowIn ?? 0}" / ${m.cumulativeFreshIn ?? 0}"</span></div>
          <div><span class="text-slate-500 dark:text-slate-400 block">Temp</span><span class="font-bold tabular-nums text-slate-900 dark:text-white">${m.tempF ?? '—'}°F</span></div>
          <div><span class="text-slate-500 dark:text-slate-400 block">Wind / Gust</span><span class="font-bold tabular-nums text-slate-900 dark:text-white">${m.windMph ?? '—'}/${m.gustMph ?? '—'}</span></div>
          <div><span class="text-slate-500 dark:text-slate-400 block">Freeze Lvl</span><span class="font-bold tabular-nums text-slate-900 dark:text-white">${(m.freezeFt ?? 0).toLocaleString()} ft</span></div>
        </div>
        <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">${escapeHtml(band.summary)}</p>
        ${noteHtml}
      </div>`;
    }).join('');

    const transitions = Array.isArray(tl.keyTransitions) ? tl.keyTransitions.slice(0, 3) : [];
    transEl.innerHTML = transitions.length > 0
      ? transitions.map(t => `<span class="inline-flex items-center gap-1 text-[10px] font-medium px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"><span class="text-wu-blue dark:text-sky-400 font-bold">•</span>${escapeHtml(t)}</span>`).join('')
      : '';

    gridEl.querySelectorAll('[data-timeline-block]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedTimelineBlock[active.resort.id] = Number(btn.getAttribute('data-timeline-block'));
        renderHeroSnowTimeline(active);
      });
    });
  }

  function renderTickerAndQuickSelect(sorted) {
    const qSel = document.getElementById('quick-resort-select');
    if (qSel.options.length === 0) {
      state.resorts.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id; opt.textContent = r.name; opt.className = 'text-slate-900';
        qSel.appendChild(opt);
      });
    }
    qSel.value = state.selectedResortId;

    document.getElementById('station-ticker').innerHTML = sorted.map(m => {
      const c = m.composite >= 78 ? 'text-emerald-300' : m.composite >= 62 ? 'text-sky-300' : 'text-amber-300';
      const active = m.resort.id === state.selectedResortId ? 'bg-white/15 border-sky-300/60' : 'bg-white/5 border-white/10 hover:bg-white/10';
      return `<button type="button" data-ticker-id="${escapeHtml(m.resort.id)}" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border transition ${active}">
        <span class="font-semibold text-white">${escapeHtml(m.resort.shortName)}</span>
        <span class="text-sky-200/80 tabular-nums">${m.avgTempF}°F</span>
        <span class="text-sky-300 tabular-nums">${m.totalSnow72}"</span>
        <span class="font-bold tabular-nums ${c}">${m.composite}</span>
      </button>`;
    }).join('');
    document.querySelectorAll('[data-ticker-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedResortId = btn.getAttribute('data-ticker-id');
        renderAll();
      });
    });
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

      const dayScore = Math.round(
        scoreSnow(snow * 2.5) * nw.snow +
        scoreFreezeRisk(r, [freeze]) * nw.freeze +
        scoreWind([wind, dayRec ? dayRec.gustMph : wind + 6]) * nw.wind +
        scoreTemp([(highF + lowF) / 2]) * nw.temp
      );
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
        <div class="p-4 sm:p-5 space-y-3 ${slotIdx === 0 && isBluewoodJan2 ? 'bg-blue-50/45 dark:bg-sky-950/20' : ''}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
                ${isBluewoodJan2 ? '<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-wu-blue text-white">Trip Pin</span>' : ''}
              </div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(cond)} · ${escapeHtml(r.liftsTotal)} lifts</p>
            </div>
            <div class="text-right shrink-0">
              <span class="text-xl font-bold tabular-nums ${sc.text}">${dayScore}</span>
              <span class="block text-[9px] uppercase font-semibold text-slate-500">score</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="wu-subcard rounded-md px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">High / Low</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${highF}°F / ${lowF}°F</span>
            </div>
            <div class="wu-subcard rounded-md px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Day Snow</span>
              <span class="font-bold text-wu-blue dark:text-sky-400 tabular-nums">${snow} in</span>
            </div>
            <div class="wu-subcard rounded-md px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Wind / Freeze</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${wind} mph · ${freeze.toLocaleString()} ft</span>
            </div>
            <div class="wu-subcard rounded-md px-2.5 py-1.5">
              <span class="text-[10px] text-slate-500 dark:text-slate-400 block">Base / Summit</span>
              <span class="font-bold text-slate-900 dark:text-white tabular-nums">${m.estBaseDepthIn}" / ${m.estSummitDepthIn}"</span>
            </div>
          </div>

          <div class="wu-subcard rounded-md p-2.5 space-y-1">
            <div class="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Snow Type by Elevation</div>
            ${renderMiniBand('Summit', dayTypes.summit)}
            ${renderMiniBand('Mid-Mtn', dayTypes.mid)}
            ${renderMiniBand('Base', dayTypes.base)}
          </div>

          <div class="text-[11px] pt-1 border-t border-slate-200 dark:border-slate-700/80">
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

    renderOverview(sorted, best, alertEval);
    if (state.activeTab === 'deepdive') renderDeepDive(sorted);
    if (state.activeTab === 'snotel') renderSnotel();
    if (state.activeTab === 'elevation') renderElevation();
    if (state.activeTab === 'lapse') renderLapse();
    if (state.activeTab === 'safety') renderSafety();
    if (state.activeTab === 'backtest') renderBacktest();
    if (state.activeTab === 'alerts') renderAlerts(alertEval);

    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  }

  function renderOverview(sorted, best, alertEval) {
    const pal = chartPalette();
    const active = sorted.find(x => x.resort.id === state.selectedResortId) || best;
    const byScore = sorted.toSorted((a, b) => b.composite - a.composite);
    const activeRank = byScore.findIndex(x => x.resort.id === active.resort.id) + 1;
    const isTop = active.resort.id === best.resort.id;
    const sc = scoreColor(active.composite);

    const kickerEl = document.getElementById('hero-kicker-label');
    if (kickerEl) {
      kickerEl.textContent = isTop
        ? 'Top 72-Hour Powder Window (#1)'
        : `Selected Ski Area · Ranked #${activeRank} of ${byScore.length} (#1: ${best.resort.shortName})`;
    }
    document.getElementById('best-resort-name').textContent = active.resort.name;
    document.getElementById('best-window-region').textContent = active.resort.region;
    document.getElementById('best-window-summary').textContent =
      `${isTop ? 'Highest-ranked' : `Ranked #${activeRank}`} 72-hour window: ${active.totalSnow72} in forecast snow, average freezing level at ${active.avgFreezeFt.toLocaleString()} ft, and ${active.avgWindMph} mph average wind (${active.maxWindMph} mph gusts).`;
    document.getElementById('best-score-val').textContent = active.composite;
    document.getElementById('best-window-time').textContent = `Peak 6h: ${active.peakWindowLabel}`;
    const ring = document.getElementById('best-score-ring');
    ring.style.setProperty('--pct', active.composite);
    ring.style.setProperty('--ring-color', sc.hex);

    document.getElementById('inspect-best-btn').onclick = () => {
      state.selectedResortId = active.resort.id;
      switchTab('deepdive');
    };

    const adm = DANGER_META[active.maxAvy] || DANGER_META[2];
    document.getElementById('wu-kpi-tiles').innerHTML = `
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Base / Summit</div>
        <div class="text-base font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">${active.estBaseDepthIn}" / ${active.estSummitDepthIn}"</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(active.resort.shortName)}</div>
      </div>
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">24h / 72h Snow</div>
        <div class="text-base font-bold tabular-nums text-wu-blue dark:text-sky-400 mt-0.5">${active.snow24}" / ${active.totalSnow72}"</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">Mid-mtn forecast</div>
      </div>
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Temp / Feels-Like</div>
        <div class="text-base font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">${active.avgTempF}°F / ${active.feelsLikeF}°F</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">Mid-mountain</div>
      </div>
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Wind Avg / Max</div>
        <div class="text-base font-bold tabular-nums text-amber-600 dark:text-amber-400 mt-0.5">${active.avgWindMph} / ${active.maxWindMph} mph</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">Ridge exposure</div>
      </div>
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Freezing Level</div>
        <div class="text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">${active.avgFreezeFt.toLocaleString()} ft</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">Base ${active.resort.baseFt.toLocaleString()} ft</div>
      </div>
      <div class="px-4 py-3">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Avy Rating</div>
        <div class="mt-1"><span class="text-xs font-bold px-2 py-0.5 rounded border ${adm.cls}">${adm.short}</span></div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${escapeHtml(active.resort.nwacZone.split('(')[0])}</div>
      </div>
    `;

    // Elevation-band Snow Type strip for active resort
    document.getElementById('hero-snowtype-title').textContent =
      `Snow Conditions by Elevation — ${active.resort.name} (${state.bandWindow === 'next24h' ? 'Next 24h' : '72-Hour Outlook'})`;
    document.querySelectorAll('.band-window-btn').forEach(btn => {
      const on = btn.getAttribute('data-band-window') === state.bandWindow;
      btn.className = on
        ? 'band-window-btn px-2.5 py-1 rounded bg-white dark:bg-sky-500/25 text-wu-blue dark:text-sky-300 font-semibold shadow-sm'
        : 'band-window-btn px-2.5 py-1 rounded text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white';
    });
    document.getElementById('hero-elevation-bands').innerHTML = renderBandCardsHtml(active.resort.id, state.bandWindow);
    renderHeroSnowTimeline(active);

    document.getElementById('hero-strip-title').textContent = `72-Hour Combined Weather Strip — ${active.resort.name}`;
    const af = state.forecasts[active.resort.id];
    destroyChart('heroStrip');
    charts.heroStrip = new Chart(document.getElementById('heroStripChart'), {
      data: {
        labels: af.times,
        datasets: [
          { type: 'bar', label: 'Snow (in/hr)', data: af.snowIn, backgroundColor: 'rgba(0,104,173,0.68)', yAxisID: 'ySnow', borderRadius: 2 },
          { type: 'line', label: 'Temp (°F)', data: af.tempF, borderColor: '#dc2626', backgroundColor: '#dc2626', borderWidth: 2, pointRadius: 0, tension: 0.32, yAxisID: 'yTemp' },
          { type: 'line', label: 'Wind (mph)', data: af.windMph, borderColor: '#d97706', borderDash: [4, 3], borderWidth: 1.5, pointRadius: 0, tension: 0.32, yAxisID: 'yWind' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          ySnow: { position: 'left', ticks: { color: '#0068ad', font: { size: 10 } }, grid: { color: pal.grid }, title: { display: true, text: 'Snow (in)', color: '#0068ad', font: { size: 10 } } },
          yTemp: { position: 'right', ticks: { color: '#dc2626', font: { size: 10 } }, grid: { drawOnChartArea: false }, title: { display: true, text: '°F', color: '#dc2626', font: { size: 10 } } },
          yWind: { display: false, min: 0, max: 45 }
        },
        plugins: { legend: { display: false } }
      }
    });

    renderTripDayCard(sorted);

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
          <span class="text-slate-500 dark:text-slate-400 font-medium">${lbl}</span>
          <span class="px-1.5 py-0.5 rounded border font-semibold ${sty.badge}">${escapeHtml(st.shortLabel || st.type)}</span>
        </div>`;
      };
      return `
        <article class="wu-card rounded-xl p-4 flex flex-col justify-between gap-3 cursor-pointer transition hover:border-wu-blue dark:hover:border-sky-400 ${isSelected ? 'ring-2 ring-[#0068ad]/40 dark:ring-sky-400/50' : ''}" data-open-resort="${escapeHtml(m.resort.id)}">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">#${idx + 1}</span>
                  ${hasAlert ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35">Alert</span>` : ''}
                </div>
                <h3 class="text-sm font-bold text-slate-900 dark:text-white mt-1.5 truncate">${escapeHtml(m.resort.name)}</h3>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(m.resort.region)}</p>
              </div>
              <div class="text-right shrink-0">
                <div class="text-2xl font-bold tabular-nums leading-none ${c.text}">${m.composite}</div>
                <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">score</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-[11px]">
              <div class="wu-subcard rounded-md px-2.5 py-1.5"><span class="text-slate-500 dark:text-slate-400 block">72h Snow</span><span class="font-bold text-wu-blue dark:text-sky-400 tabular-nums">${m.totalSnow72} in</span></div>
              <div class="wu-subcard rounded-md px-2.5 py-1.5"><span class="text-slate-500 dark:text-slate-400 block">Freeze Lvl</span><span class="font-bold text-slate-800 dark:text-slate-200 tabular-nums">${m.avgFreezeFt.toLocaleString()} ft</span></div>
            </div>
            <div class="wu-subcard rounded-md px-2.5 py-2 space-y-1">
              ${rowBadge('Sum', eb?.summit)}
              ${rowBadge('Mid', eb?.mid)}
              ${rowBadge('Base', eb?.base)}
            </div>
            <div class="flex h-2 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800">
              <div class="bg-[#0068ad]" style="width:${m.contribSnow}%"></div>
              <div class="bg-emerald-500" style="width:${m.contribFreeze}%"></div>
              <div class="bg-amber-500" style="width:${m.contribWind}%"></div>
              <div class="bg-indigo-500" style="width:${m.contribTemp}%"></div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700/80 text-[11px]">
            <span class="px-2 py-0.5 rounded border font-semibold ${dmR.cls}">Avy ${dmR.short}</span>
            <span class="text-wu-blue dark:text-sky-400 font-semibold inline-flex items-center gap-1">Forecast <i data-lucide="arrow-right" class="w-3 h-3"></i></span>
          </div>
        </article>
      `;
    }).join('');
    document.querySelectorAll('[data-open-resort]').forEach(el => {
      el.addEventListener('click', () => { state.selectedResortId = el.getAttribute('data-open-resort'); switchTab('deepdive'); });
    });

    const labels = sorted.map(m => m.resort.shortName);
    destroyChart('scoreBreakdown');
    charts.scoreBreakdown = new Chart(document.getElementById('scoreBreakdownChart'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Snowfall', data: sorted.map(m => m.contribSnow), backgroundColor: '#0068ad', borderRadius: 3 },
          { label: 'Freeze/Rain', data: sorted.map(m => m.contribFreeze), backgroundColor: '#059669', borderRadius: 3 },
          { label: 'Wind', data: sorted.map(m => m.contribWind), backgroundColor: '#d97706', borderRadius: 3 },
          { label: 'Temp', data: sorted.map(m => m.contribTemp), backgroundColor: '#4f46e5', borderRadius: 3 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { stacked: true, ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } },
          y: { stacked: true, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 }, boxWidth: 10 } } }
      }
    });

    destroyChart('snowVsFreeze');
    charts.snowVsFreeze = new Chart(document.getElementById('snowVsFreezeChart'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: '72h Snow (in)', data: sorted.map(m => m.totalSnow72), backgroundColor: 'rgba(0,104,173,0.78)', borderRadius: 5, yAxisID: 'y' },
          { label: 'Avg Freezing Lvl (ft)', data: sorted.map(m => m.avgFreezeFt), type: 'line', borderColor: '#d97706', backgroundColor: '#d97706', tension: 0.3, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: '#0068ad', font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: '#d97706', font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 }, boxWidth: 10 } } }
      }
    });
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

    document.getElementById('deepdive-header-card').innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
            <span class="text-xs px-2.5 py-0.5 rounded-full border font-semibold ${sc.badge}">${sc.label} · ${m.composite}/100</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full border font-semibold ${dm.cls}">NWAC: ${dm.short}</span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${escapeHtml(r.region)} · ${r.lat.toFixed(3)}°N, ${Math.abs(r.lon).toFixed(3)}°W · Base ${r.baseFt.toLocaleString()} ft / Summit ${r.summitFt.toLocaleString()} ft · ${r.acres.toLocaleString()} acres · Avg ${r.avgSnowIn} in/yr</p>
        </div>
        <div class="flex items-center gap-2 shrink-0 flex-wrap">
          <a href="${escapeHtml(r.website)}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-wu-blue inline-flex items-center gap-1">Resort Site <i data-lucide="external-link" class="w-3 h-3"></i></a>
          <a href="${escapeHtml(r.passUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold px-3 py-1.5 rounded-md border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 inline-flex items-center gap-1">WSDOT Pass <i data-lucide="external-link" class="w-3 h-3"></i></a>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/80">
        ${renderBandCardsHtml(r.id, 'next72h')}
      </div>
    `;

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
          { label: 'Snow (in/hr)', data: f.snowIn, backgroundColor: 'rgba(0,104,173,0.75)', yAxisID: 'y' },
          { label: 'Hourly Score', data: hourlyScore, type: 'line', borderColor: '#059669', pointRadius: 0, tension: 0.35, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: '#0068ad', font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', min: 0, max: 100, ticks: { color: '#059669', font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } }
      }
    });

    destroyChart('ddTempWind');
    charts.ddTempWind = new Chart(document.getElementById('ddTempWindChart'), {
      type: 'line',
      data: {
        labels: f.times,
        datasets: [
          { label: 'Temp (°F)', data: f.tempF, borderColor: '#4f46e5', pointRadius: 0, tension: 0.3, yAxisID: 'y' },
          { label: 'Wind (mph)', data: f.windMph, borderColor: '#d97706', pointRadius: 0, tension: 0.3, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: '#4f46e5', font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: '#d97706', font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } }
      }
    });

    destroyChart('ddFreeze');
    charts.ddFreeze = new Chart(document.getElementById('ddFreezeChart'), {
      type: 'line',
      data: {
        labels: f.times,
        datasets: [
          { label: 'Freezing Level (ft)', data: f.freezeFt, borderColor: '#0068ad', backgroundColor: 'rgba(0,104,173,0.1)', fill: true, pointRadius: 0, tension: 0.3 },
          { label: `Summit (${r.summitFt.toLocaleString()} ft)`, data: f.times.map(() => r.summitFt), borderColor: '#059669', borderDash: [6, 4], pointRadius: 0 },
          { label: `Base (${r.baseFt.toLocaleString()} ft)`, data: f.times.map(() => r.baseFt), borderColor: '#dc2626', borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 12, font: { size: 10 } }, grid: { display: false } },
          y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } }
      }
    });

    const is6h = state.deepdiveTableMode !== '12h';
    document.querySelectorAll('.dd-mode-btn').forEach(btn => {
      const on = btn.getAttribute('data-dd-mode') === (is6h ? '6h' : '12h');
      btn.className = on
        ? 'dd-mode-btn px-2.5 py-1 rounded bg-white dark:bg-sky-500/25 text-wu-blue dark:text-sky-300 font-semibold shadow-sm'
        : 'dd-mode-btn px-2.5 py-1 rounded text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white';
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
        theadEl.innerHTML = `<tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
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
        return `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
          <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">${escapeHtml(blk.rangeLabel)}${todBadge}</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap"><span class="text-wu-blue dark:text-sky-400 font-bold">${m.snowIn ?? 0}"</span> <span class="text-slate-500 dark:text-slate-400">/ ${m.cumulativeFreshIn ?? 0}" fresh</span></td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${m.tempF ?? '—'}°F</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${m.windMph ?? '—'} / ${m.gustMph ?? '—'} mph</td>
          <td class="py-2.5 px-3 tabular-nums whitespace-nowrap">${(m.freezeFt ?? 0).toLocaleString()} ft</td>
          <td class="py-2.5 px-3">${typesHtml}</td>
          <td class="py-2.5 pl-3 text-right font-bold tabular-nums ${scoreColor(q).text}">${q}</td>
        </tr>`;
      }).join('') || '<tr><td colspan="7" class="py-4 text-center text-slate-500">No 6-hour timeline data available.</td></tr>';
    } else {
      if (titleEl) titleEl.textContent = '12-Hour Summary Windows';
      if (subEl) subEl.textContent = 'Aggregated 12-hour forecast slices with Base, Mid-Mountain & Summit snow-type classifications.';
      if (theadEl) {
        theadEl.innerHTML = `<tr class="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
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

        rows.push(`<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
          <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">${escapeHtml(f.times[i])} – ${escapeHtml(f.times[Math.min(71, i + 11)])}</td>
          <td class="py-2.5 px-3 text-wu-blue dark:text-sky-400 font-bold tabular-nums">${s12.toFixed(1)} in</td>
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
      const active = btn.getAttribute('data-snotel-range') === state.snotelRange;
      btn.className = active
        ? 'snotel-range-btn px-2.5 py-1 rounded bg-white dark:bg-sky-500/25 text-wu-blue dark:text-sky-300 font-semibold shadow-sm'
        : 'snotel-range-btn px-2.5 py-1 rounded text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white';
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
      srcTag.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300';
    } else {
      srcTag.textContent = 'NRCS Baseline Snapshot';
      srcTag.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full border border-amber-300 bg-amber-50 dark:bg-amber-500/15 dark:border-amber-500/30 text-amber-800 dark:text-amber-300';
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
        temps.push(f.tempF[Math.min(71, Math.round(frac * 71))]);
      }
    }

    const windLabels = f.times.slice(0, is7d ? 72 : 24).filter((_, i) => i % (is7d ? 3 : 1) === 0);
    const winds = f.windMph.slice(0, is7d ? 72 : 24).filter((_, i) => i % (is7d ? 3 : 1) === 0);
    const density = st.densityPct ?? (st.depthIn > 0 ? Math.round((st.sweIn / st.depthIn) * 100) : 0);

    document.getElementById('snotel-kpis').innerHTML = `
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Snow Depth</div><div class="text-xl font-bold text-wu-blue dark:text-sky-400 mt-1 tabular-nums">${st.depthIn} in</div><div class="text-[11px] text-slate-500 truncate">${escapeHtml(st.name)} (${st.elevFt.toLocaleString()} ft)</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">SWE</div><div class="text-xl font-bold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">${st.sweIn} in</div><div class="text-[11px] text-slate-500">Liquid equivalent</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">% of Median</div><div class="text-xl font-bold mt-1 tabular-nums ${st.pctMedian >= 100 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">${st.pctMedian}%</div><div class="text-[11px] text-slate-500">${st.medianSweIn != null ? `Median ${st.medianSweIn}" SWE` : 'Season normal'}</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">48h Depth Δ</div><div class="text-xl font-bold ${st.delta48In >= 0 ? 'text-indigo-600 dark:text-indigo-300' : 'text-amber-700 dark:text-amber-300'} mt-1 tabular-nums">${formatSigned(st.delta48In, ' in')}</div><div class="text-[11px] text-slate-500">Net change</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Snow Density</div><div class="text-xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">${density}%</div><div class="text-[11px] text-slate-500">${density < 18 ? 'Light / Dry' : density < 25 ? 'Mid-density' : 'Dense Maritime'}</div></div>
    `;

    destroyChart('snotelDepthSwe');
    charts.snotelDepthSwe = new Chart(document.getElementById('snotelDepthSweChart'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Snow Depth (in)', data: depths, borderColor: '#0068ad', backgroundColor: 'rgba(0,104,173,0.1)', fill: true, tension: 0.3, pointRadius: 2.5, spanGaps: true, yAxisID: 'y' },
          { label: 'SWE (in)', data: swes, borderColor: '#059669', tension: 0.3, pointRadius: 2.5, spanGaps: true, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: pal.tick, maxTicksLimit: 10, font: { size: 10 } }, grid: { display: false } },
          y: { position: 'left', ticks: { color: '#0068ad', font: { size: 10 } }, grid: { color: pal.grid } },
          y1: { position: 'right', ticks: { color: '#059669', font: { size: 10 } }, grid: { drawOnChartArea: false } }
        },
        plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } }
      }
    });

    destroyChart('snotelTemp');
    charts.snotelTemp = new Chart(document.getElementById('snotelTempChart'), {
      type: 'line',
      data: { labels, datasets: [{ label: 'Air Temp (°F)', data: temps, borderColor: '#4f46e5', tension: 0.3, pointRadius: 2, spanGaps: true }, { label: 'Freezing (32°F)', data: labels.map(() => 32), borderColor: '#dc2626', borderDash: [5, 4], pointRadius: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, maxTicksLimit: 8, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    destroyChart('snotelWind');
    charts.snotelWind = new Chart(document.getElementById('snotelWindChart'), {
      type: 'line',
      data: { labels: windLabels, datasets: [{ label: 'Modeled Wind (mph)', data: winds, borderColor: '#d97706', backgroundColor: 'rgba(217,119,6,0.1)', fill: true, tension: 0.3, pointRadius: 1.5 }, { label: 'Transport (25 mph)', data: windLabels.map(() => 25), borderColor: '#dc2626', borderDash: [5, 4], pointRadius: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, maxTicksLimit: 8, font: { size: 10 } }, grid: { display: false } }, y: { min: 0, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    document.getElementById('snotel-network-tbody').innerHTML = state.resorts.map(r => {
      const s = state.snotelData[r.id];
      const den = s.densityPct ?? (s.depthIn > 0 ? Math.round((s.sweIn / s.depthIn) * 100) : 0);
      return `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer ${r.id === state.snotelResortId ? 'bg-blue-50/70 dark:bg-sky-500/10' : ''}" data-pick-snotel="${escapeHtml(r.id)}">
        <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</td>
        <td class="py-2.5 px-3">${escapeHtml(s.name)}</td>
        <td class="py-2.5 px-3 tabular-nums">${s.elevFt.toLocaleString()} ft</td>
        <td class="py-2.5 px-3 font-bold text-wu-blue dark:text-sky-400 tabular-nums">${s.depthIn} in</td>
        <td class="py-2.5 px-3 font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">${s.sweIn} in</td>
        <td class="py-2.5 px-3 tabular-nums ${s.pctMedian >= 100 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}">${s.pctMedian}%</td>
        <td class="py-2.5 px-3 tabular-nums ${s.delta48In >= 0 ? 'text-indigo-600 dark:text-indigo-300' : 'text-amber-700 dark:text-amber-300'}">${formatSigned(s.delta48In, ' in')}</td>
        <td class="py-2.5 pl-3 text-right tabular-nums">${den}%</td>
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

    destroyChart('elevDepth');
    charts.elevDepth = new Chart(document.getElementById('elevDepthChart'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Base Depth (in)', data: state.resorts.map(r => estimateDepthAtElev(r, r.baseFt)), backgroundColor: 'rgba(100,116,139,0.5)', borderRadius: 3 },
          { label: `At ${elev.toLocaleString()} ft`, data: state.resorts.map(r => estimateDepthAtElev(r, elev)), backgroundColor: '#0068ad', borderRadius: 3 },
          { label: 'Summit Depth (in)', data: state.resorts.map(r => estimateDepthAtElev(r, r.summitFt)), backgroundColor: 'rgba(5,150,105,0.75)', borderRadius: 3 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    destroyChart('elevRange');
    charts.elevRange = new Chart(document.getElementById('elevRangeChart'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Base to Summit (ft)', data: state.resorts.map(r => [r.baseFt, r.summitFt]), backgroundColor: state.resorts.map(r => elev >= r.baseFt && elev <= r.summitFt ? 'rgba(0,104,173,0.82)' : 'rgba(148,163,184,0.45)'), borderRadius: 5 },
          { label: `Target (${elev.toLocaleString()} ft)`, type: 'line', data: state.resorts.map(() => elev), borderColor: '#d97706', borderDash: [5, 5], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 2000, max: 7800, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    document.getElementById('elev-tbody').innerHTML = state.resorts.map(r => {
      const depth = estimateDepthAtElev(r, elev);
      const temp = estimateTempAtElev(r, elev);
      const phase = temp <= 21 ? 'Blower / Dry' : temp <= 28 ? 'Dry Powder' : temp <= 31.5 ? 'Dense / Maritime' : 'Wet / Rain Risk';
      const fit = elev >= r.baseFt && elev <= r.summitFt
        ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35 font-semibold">In Terrain</span>'
        : elev < r.baseFt ? '<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">Below Base</span>' : '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">Above Summit</span>';
      return `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
        <td class="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">${escapeHtml(r.name)}</td>
        <td class="py-2.5 px-3 tabular-nums">${r.baseFt.toLocaleString()}–${r.summitFt.toLocaleString()} ft</td>
        <td class="py-2.5 px-3 font-bold text-wu-blue dark:text-sky-400 tabular-nums">${depth} in</td>
        <td class="py-2.5 px-3 tabular-nums">${temp}°F</td>
        <td class="py-2.5 px-3 font-medium ${temp <= 28 ? 'text-wu-blue dark:text-sky-300' : temp <= 31.5 ? 'text-amber-700 dark:text-amber-300' : 'text-red-700 dark:text-red-300'}">${phase}</td>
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
      const active = Math.abs(Number(btn.getAttribute('data-lapse-preset')) - rate) < 0.05;
      btn.className = active
        ? 'lapse-preset-btn text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-wu-blue text-white'
        : 'lapse-preset-btn text-[11px] font-semibold px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300';
    });

    const tempAt = e => t0 - ((e - z0) / 1000) * rate;
    const freezeFt = Math.round(z0 + ((t0 - 32) / rate) * 1000);
    const snowLineFt = Math.max(0, freezeFt - 500);

    document.getElementById('lapse-kpis').innerHTML = `
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">32°F Freezing Level</div><div class="text-xl font-bold text-amber-600 dark:text-amber-300 mt-1 tabular-nums">${freezeFt > 0 ? freezeFt.toLocaleString() + ' ft' : 'Surface'}</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Est. Rain-Snow Line</div><div class="text-xl font-bold text-wu-blue dark:text-sky-400 mt-1 tabular-nums">${snowLineFt > 0 ? snowLineFt.toLocaleString() + ' ft' : 'Sea Level'}</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Temp at 5,000 ft</div><div class="text-xl font-bold mt-1 tabular-nums ${tempAt(5000) <= 32 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">${tempAt(5000).toFixed(1)}°F</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Temp at 7,000 ft</div><div class="text-xl font-bold mt-1 tabular-nums ${tempAt(7000) <= 32 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">${tempAt(7000).toFixed(1)}°F</div></div>
    `;

    const steps = []; for (let e = 0; e <= 8000; e += 500) steps.push(e);
    destroyChart('lapseProfile');
    charts.lapseProfile = new Chart(document.getElementById('lapseProfileChart'), {
      type: 'line',
      data: {
        labels: steps.map(e => `${(e / 1000).toFixed(1)}k ft`),
        datasets: [
          { label: `Temp (${rate.toFixed(1)}°F/1k ft)`, data: steps.map(e => Number(tempAt(e).toFixed(1))), borderColor: '#0068ad', backgroundColor: 'rgba(0,104,173,0.1)', fill: true, tension: 0.1, pointRadius: 2.5 },
          { label: 'Freezing (32°F)', data: steps.map(() => 32), borderColor: '#dc2626', borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } }, y: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    destroyChart('lapseResorts');
    charts.lapseResorts = new Chart(document.getElementById('lapseResortsChart'), {
      type: 'bar',
      data: {
        labels: state.resorts.map(r => r.shortName),
        datasets: [
          { label: 'Base–Summit (ft)', data: state.resorts.map(r => [r.baseFt, r.summitFt]), backgroundColor: state.resorts.map(r => snowLineFt <= r.baseFt ? 'rgba(5,150,105,0.75)' : snowLineFt <= r.summitFt ? 'rgba(217,119,6,0.75)' : 'rgba(220,38,38,0.75)'), borderRadius: 5 },
          { label: '32°F Freeze', type: 'line', data: state.resorts.map(() => Math.max(0, freezeFt)), borderColor: '#dc2626', borderDash: [5, 4], pointRadius: 0 },
          { label: 'Rain-Snow Line', type: 'line', data: state.resorts.map(() => snowLineFt), borderColor: '#0068ad', borderDash: [4, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 1500, max: 7800, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    document.getElementById('lapse-tbody').innerHTML = state.resorts.map(r => {
      const mid = Math.round((r.baseFt + r.summitFt) / 2);
      const tb = tempAt(r.baseFt), tm = tempAt(mid), ts = tempAt(r.summitFt);
      const badge = snowLineFt <= r.baseFt
        ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 font-semibold">All Snow</span>'
        : snowLineFt <= mid ? '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 font-semibold">Base Wet</span>'
        : snowLineFt < r.summitFt ? '<span class="px-2 py-0.5 rounded bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300 font-semibold">Upper Only</span>'
        : '<span class="px-2 py-0.5 rounded bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300 font-semibold">Rain to Top</span>';
      return `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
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

      return `<article class="wu-card rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white">${escapeHtml(r.name)}</h3>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">NWAC Zone: <span class="font-medium text-slate-700 dark:text-slate-200">${escapeHtml(avy.zoneName || r.nwacZone)}</span>${publishedLabel ? ` · ${escapeHtml(publishedLabel)}` : ''}</p>
          </div>
          <a href="${escapeHtml(avy.url || r.nwacUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-sky-500/15 border border-blue-200 dark:border-sky-400/35 text-wu-blue dark:text-sky-300 inline-flex items-center gap-1 shrink-0">NWAC <i data-lucide="external-link" class="w-3 h-3"></i></a>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div class="rounded-md border p-2 ${u.cls}"><div class="text-[10px] uppercase opacity-80">Above TL</div><div class="font-bold mt-0.5">${u.short}</div></div>
          <div class="rounded-md border p-2 ${md.cls}"><div class="text-[10px] uppercase opacity-80">Near TL</div><div class="font-bold mt-0.5">${md.short}</div></div>
          <div class="rounded-md border p-2 ${lw.cls}"><div class="text-[10px] uppercase opacity-80">Below TL</div><div class="font-bold mt-0.5">${lw.short}</div></div>
        </div>
        ${problemsHtml}
        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(avy.note)}</p>
        <div class="wu-subcard rounded-lg p-3 space-y-1 text-xs">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5"><i data-lucide="car-front" class="w-3.5 h-3.5"></i> ${escapeHtml(ps.passName || r.passName)} ${passBadge}</span>
            <a href="${escapeHtml(ps.passUrl || r.passUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-wu-blue dark:text-sky-400 hover:underline inline-flex items-center gap-0.5">Live Pass <i data-lucide="external-link" class="w-3 h-3"></i></a>
          </div>
          <div class="text-slate-800 dark:text-slate-200 font-medium">${escapeHtml(ps.status)}</div>
          <div class="text-slate-500 dark:text-slate-400 text-[11px]">${escapeHtml(passMeta)}</div>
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
      document.getElementById(`bt-w-${k}`).value = Math.round(state.btWeights[k]);
      document.getElementById(`bt-w-${k}-lbl`).textContent = `${Math.round(nw[k] * 100)}%`;
    });

    document.querySelectorAll('.bt-preset-btn').forEach(btn => {
      const active = btn.getAttribute('data-bt-preset') === state.btPreset;
      btn.className = active
        ? 'bt-preset-btn text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-wu-blue text-white'
        : 'bt-preset-btn text-[11px] font-semibold px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300';
    });

    const ev = evalBacktest(state.btWeights, state.btThreshold);
    document.getElementById('bt-kpis').innerHTML = `
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Overall Accuracy</div><div class="text-xl font-bold mt-1 tabular-nums ${ev.accuracy >= 85 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'}">${ev.accuracy}%</div><div class="text-[11px] text-slate-500">${ev.correctCount} / ${ev.results.length} matched</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Powder Hit Rate (TP)</div><div class="text-xl font-bold text-wu-blue dark:text-sky-400 mt-1 tabular-nums">${ev.hitRate}%</div><div class="text-[11px] text-slate-500">Good days flagged Go</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">False Alarm Rate (FP)</div><div class="text-xl font-bold mt-1 tabular-nums ${ev.fpRate === 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-300'}">${ev.fpRate}%</div><div class="text-[11px] text-slate-500">Bad days mis-flagged</div></div>
      <div class="wu-card rounded-xl p-3.5"><div class="text-[11px] text-slate-500 dark:text-slate-400">Score Separation</div><div class="text-xl font-bold text-indigo-600 dark:text-indigo-300 mt-1 tabular-nums">+${ev.separation} pts</div><div class="text-[11px] text-slate-500">Go (${Math.round(ev.avgPos)}) vs Hold (${Math.round(ev.avgNeg)})</div></div>
    `;

    destroyChart('btScenario');
    charts.btScenario = new Chart(document.getElementById('btScenarioChart'), {
      type: 'bar',
      data: {
        labels: ev.results.map(x => x.name),
        datasets: [
          { label: 'Backtest Score', data: ev.results.map(x => x.score), backgroundColor: ev.results.map(x => x.correct ? 'rgba(5,150,105,0.82)' : 'rgba(220,38,38,0.82)'), borderRadius: 5 },
          { label: `Threshold (${state.btThreshold})`, type: 'line', data: ev.results.map(() => state.btThreshold), borderColor: '#d97706', borderDash: [6, 4], pointRadius: 0 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 9 } }, grid: { display: false } }, y: { min: 0, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { labels: { color: pal.legend, font: { size: 11 } } } } }
    });

    const regimes = ['Cold Inland Powder', 'Maritime Cascade Concrete', 'Atmospheric River Trap', 'Freeze-Thaw Spring Corn'];
    const regAvg = regimes.map(rg => {
      const sub = ev.results.filter(x => x.regime === rg);
      return Math.round(sub.reduce((a, b) => a + b.score, 0) / Math.max(1, sub.length));
    });
    destroyChart('btRegime');
    charts.btRegime = new Chart(document.getElementById('btRegimeChart'), {
      type: 'bar',
      data: { labels: regimes, datasets: [{ label: 'Mean Score', data: regAvg, backgroundColor: ['#0068ad', '#4f46e5', '#dc2626', '#d97706'], borderRadius: 5 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: pal.tick, font: { size: 10 } }, grid: { display: false } }, y: { min: 0, max: 100, ticks: { color: pal.tick, font: { size: 10 } }, grid: { color: pal.grid } } }, plugins: { legend: { display: false } } }
    });

    document.getElementById('bt-tbody').innerHTML = ev.results.map(x => `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
      <td class="py-2.5 pr-3"><div class="font-semibold text-slate-900 dark:text-white">${escapeHtml(x.name)}</div><div class="text-[10px] text-slate-500">${escapeHtml(x.resortName)}</div></td>
      <td class="py-2.5 px-3">${escapeHtml(x.regime)}</td>
      <td class="py-2.5 px-3 font-semibold text-wu-blue dark:text-sky-400 tabular-nums">${x.snow72} in</td>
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
      c.innerHTML = `<div class="text-center py-8 text-xs text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg">No rules saved yet. Add one on the left or click Restore Defaults.</div>`;
      return;
    }
    c.innerHTML = state.alerts.map(rule => {
      const matches = alertEval.perRule[rule.id] || [];
      const targetName = rule.resortId === 'all' ? 'All 8 Resorts' : (state.resorts.find(r => r.id === rule.resortId)?.name || rule.resortId);
      const badge = !rule.enabled
        ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">Paused</span>'
        : matches.length > 0
          ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 font-bold">Triggered (${matches.length})</span>`
          : '<span class="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-sky-500/20 dark:text-sky-300 font-semibold">Watching</span>';
      return `<div class="wu-subcard rounded-lg p-4 space-y-2">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2 flex-wrap"><h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(rule.name)}</h3>${badge}</div>
            <p class="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">${escapeHtml(targetName)} · ≥ ${rule.minSnow72}" snow · ≤ ${rule.maxWind} mph wind · ≤ ${Number(rule.maxFreezeFt).toLocaleString()} ft freeze · ≤ ${DANGER_META[rule.maxAvy]?.short || rule.maxAvy}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-toggle-alert="${escapeHtml(rule.id)}" class="text-[11px] font-semibold px-2.5 py-1 rounded border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800">${rule.enabled ? 'Pause' : 'Enable'}</button>
            ${state.confirmDeleteId === rule.id
              ? `<button type="button" data-confirm-del="${escapeHtml(rule.id)}" class="text-[11px] font-bold px-2.5 py-1 rounded bg-red-600 text-white">Confirm</button><button type="button" data-cancel-del="${escapeHtml(rule.id)}" class="text-[11px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600">Cancel</button>`
              : `<button type="button" data-del-alert="${escapeHtml(rule.id)}" class="text-[11px] font-semibold px-2.5 py-1 rounded border border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/15">Delete</button>`}
          </div>
        </div>
        ${rule.enabled && matches.length > 0 ? `<div class="flex flex-wrap gap-1.5">${matches.map(m => `<button type="button" data-jump-resort="${escapeHtml(m.resort.id)}" class="text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/35 text-emerald-800 dark:text-emerald-200">${escapeHtml(m.resort.name)}: ${m.totalSnow72}" · ${m.avgWindMph} mph</button>`).join('')}</div>` : ''}
      </div>`;
    }).join('');
    c.querySelectorAll('[data-toggle-alert]').forEach(b => b.addEventListener('click', () => { const t = state.alerts.find(a => a.id === b.getAttribute('data-toggle-alert')); if (t) { t.enabled = !t.enabled; safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts)); renderAll(); } }));
    c.querySelectorAll('[data-del-alert]').forEach(b => b.addEventListener('click', () => { state.confirmDeleteId = b.getAttribute('data-del-alert'); renderAll(); }));
    c.querySelectorAll('[data-cancel-del]').forEach(b => b.addEventListener('click', () => { state.confirmDeleteId = null; renderAll(); }));
    c.querySelectorAll('[data-confirm-del]').forEach(b => b.addEventListener('click', () => { state.alerts = state.alerts.filter(a => a.id !== b.getAttribute('data-confirm-del')); state.confirmDeleteId = null; safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts)); showToast('Alert deleted.'); renderAll(); }));
    c.querySelectorAll('[data-jump-resort]').forEach(b => b.addEventListener('click', () => { state.selectedResortId = b.getAttribute('data-jump-resort'); switchTab('deepdive'); }));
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
      lbl.textContent = 'Refresh Feeds';
      renderAll();
    }
  }

  function bindEvents() {
    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => switchTab(b.getAttribute('data-tab'))));
    document.getElementById('theme-toggle-btn').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    document.getElementById('refresh-btn').addEventListener('click', () => fetchLiveDashboard(true));
    document.getElementById('view-alerts-btn').addEventListener('click', () => switchTab('alerts'));
    document.getElementById('open-backtest-btn').addEventListener('click', () => switchTab('backtest'));
    document.getElementById('quick-resort-select').addEventListener('change', e => { state.selectedResortId = e.target.value; renderAll(); });
    document.getElementById('sort-select').addEventListener('change', e => { state.sortBy = e.target.value; renderAll(); });

    document.querySelectorAll('.band-window-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.bandWindow = b.getAttribute('data-band-window');
        renderAll();
      });
    });

    document.querySelectorAll('.dd-mode-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.deepdiveTableMode = b.getAttribute('data-dd-mode');
        renderDeepDive(getSortedMetrics());
      });
    });

    ['snow', 'freeze', 'wind', 'temp'].forEach(k => {
      document.getElementById(`w-${k}`).addEventListener('input', e => {
        state.weights[k] = Number(e.target.value);
        state.btWeights = { ...state.weights };
        safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
        renderAll();
      });
      document.getElementById(`bt-w-${k}`).addEventListener('input', e => {
        state.btWeights[k] = Number(e.target.value);
        state.btPreset = 'custom';
        renderBacktest();
      });
    });

    document.getElementById('reset-weights-btn').addEventListener('click', () => {
      state.weights = { ...DEFAULT_WEIGHTS };
      state.btWeights = { ...DEFAULT_WEIGHTS };
      safeSet(STORAGE_KEY_WEIGHTS, JSON.stringify(state.weights));
      showToast('Scoring weights reset to 40/25/20/15%.');
      renderAll();
    });

    document.getElementById('trip-day-select').addEventListener('change', e => {
      state.tripDayDate = e.target.value;
      renderTripDayCard(getSortedMetrics());
    });
    ['trip-slot-1', 'trip-slot-2', 'trip-slot-3'].forEach((id, i) => {
      document.getElementById(id).addEventListener('change', e => {
        state.tripSlots[i] = e.target.value;
        renderTripDayCard(getSortedMetrics());
      });
    });

    document.getElementById('deepdive-resort-select').addEventListener('change', e => { state.selectedResortId = e.target.value; renderAll(); });
    document.getElementById('snotel-resort-select').addEventListener('change', e => { state.snotelResortId = e.target.value; renderSnotel(); });
    document.querySelectorAll('.snotel-range-btn').forEach(b => b.addEventListener('click', () => { state.snotelRange = b.getAttribute('data-snotel-range'); renderSnotel(); }));
    document.getElementById('elev-slider').addEventListener('input', e => { state.targetElevFt = Number(e.target.value); renderElevation(); });

    document.getElementById('lapse-temp-slider').addEventListener('input', e => { state.lapseTempF = Number(e.target.value); renderLapse(); });
    document.getElementById('lapse-elev-slider').addEventListener('input', e => { state.lapseElevFt = Number(e.target.value); renderLapse(); });
    document.getElementById('lapse-rate-slider').addEventListener('input', e => { state.lapseRate = Number(e.target.value); renderLapse(); });
    document.querySelectorAll('.lapse-preset-btn').forEach(b => b.addEventListener('click', () => { state.lapseRate = Number(b.getAttribute('data-lapse-preset')); document.getElementById('lapse-rate-slider').value = state.lapseRate; renderLapse(); }));

    document.getElementById('bt-thresh-slider').addEventListener('input', e => { state.btThreshold = Number(e.target.value); renderBacktest(); });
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
      const name = document.getElementById('alert-name').value.trim(); if (!name) return;
      state.alerts.unshift({
        id: `rule-${Date.now()}`, name, resortId: document.getElementById('alert-resort').value,
        minSnow72: Number(document.getElementById('alert-snow').value) || 0,
        maxWind: Number(document.getElementById('alert-wind').value) || 100,
        maxFreezeFt: Number(document.getElementById('alert-freeze').value) || 10000,
        maxAvy: Number(document.getElementById('alert-avy').value) || 5, enabled: true
      });
      safeSet(STORAGE_KEY_ALERTS, JSON.stringify(state.alerts));
      e.target.reset();
      showToast(`Saved rule "${name}".`, 'success');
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
