export const RESORTS = [
  {
    id: 'bluewood',
    name: 'Ski Bluewood',
    shortName: 'Bluewood',
    region: 'Blue Mountains · SE WA',
    lat: 46.082,
    lon: -117.851,
    baseFt: 4545,
    midFt: Math.round((4545 + 5670) / 2),
    summitFt: 5670,
    verticalFt: 1125,
    acres: 530,
    avgSnowIn: 300,
    liftsTotal: '4/4',
    website: 'https://bluewood.com',
    nwac: {
      zoneId: null,
      zoneName: 'Blue Mountains (Non-NWAC)',
      url: 'https://nwac.us/forecasts/avalanche'
    },
    snotel: {
      triplet: '824:WA:SNTL',
      name: 'Touchet',
      elevFt: 5520,
      snapshot: { depthIn: 39, sweIn: 10.2, pctMedian: 109, delta48In: 2, tempF: 30.0 }
    },
    wsdot: {
      passMatch: null,
      passName: 'North Touchet Rd (Dayton, 22 mi)',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/'
    },
    passSnapshot: {
      tempF: 28,
      elevFt: 4545,
      status: 'Winter access — check county & resort report',
      condition: 'Packed snow above 3,000 ft',
      updated: 'Snapshot Dec 29, 2026',
      source: 'local-road'
    },
    baseDepthMidIn: 37,
    baseReportedIn: 35,
    summitReportedIn: 39,
    depthGradientPer500Ft: 0.08,
    avySnapshot: {
      lower: 1,
      middle: 2,
      upper: 2,
      note: 'Outside primary NWAC daily zone; monitor local Blue Mountains wind slabs & snowpack.',
      problems: []
    },
    seed: { snowBase: 8.5, tempBase: 22, windBase: 7, freezeBase: 3100 }
  },
  {
    id: 'crystal',
    name: 'Crystal Mountain',
    shortName: 'Crystal',
    region: 'West Slopes South · Cascades',
    lat: 46.930,
    lon: -121.480,
    baseFt: 4400,
    midFt: Math.round((4400 + 7012) / 2),
    summitFt: 7012,
    verticalFt: 3100,
    acres: 2600,
    avgSnowIn: 350,
    liftsTotal: '9/11',
    website: 'https://www.crystalmountainresort.com',
    nwac: {
      zoneId: 3023,
      zoneName: 'West Slopes South',
      url: 'https://nwac.us/forecasts/avalanche/west-slopes-south'
    },
    snotel: {
      triplet: '642:WA:SNTL',
      name: 'Morse Lake',
      elevFt: 5400,
      snapshot: { depthIn: 88, sweIn: 22.0, pctMedian: 112, delta48In: 15, tempF: 30.6 }
    },
    wsdot: {
      passMatch: 'Crystal to Greenwater SR 410',
      secondaryPassMatch: 'Chinook Pass SR 410',
      passName: 'Crystal to Greenwater SR 410',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/crystal-to-greenwater'
    },
    passSnapshot: {
      tempF: 36,
      elevFt: 2600,
      status: 'Open (Chinook Pass closed for season)',
      condition: 'Wet/variable lower SR 410',
      updated: 'Dec 27, 2026 · 12:03 PM',
      source: 'snapshot'
    },
    baseDepthMidIn: 62,
    baseReportedIn: 56,
    summitReportedIn: 82,
    depthGradientPer500Ft: 0.10,
    avySnapshot: {
      lower: 2,
      middle: 2,
      upper: 3,
      note: 'Wind-drifted slabs possible near and above treeline; watch steep leeward aspects.',
      problems: []
    },
    seed: { snowBase: 14.0, tempBase: 25, windBase: 19, freezeBase: 3900 }
  },
  {
    id: 'baker',
    name: 'Mt. Baker Ski Area',
    shortName: 'Mt. Baker',
    region: 'West Slopes North · N. Cascades',
    lat: 48.862,
    lon: -121.654,
    baseFt: 3500,
    midFt: Math.round((3500 + 5089) / 2),
    summitFt: 5089,
    verticalFt: 1589,
    acres: 1000,
    avgSnowIn: 641,
    liftsTotal: '8/10',
    website: 'https://www.mtbaker.us',
    nwac: {
      zoneId: 3021,
      zoneName: 'West Slopes North',
      url: 'https://nwac.us/forecasts/avalanche/west-slopes-north'
    },
    snotel: {
      triplet: '909:WA:SNTL',
      name: 'Wells Creek',
      elevFt: 4040,
      snapshot: { depthIn: 32, sweIn: 8.1, pctMedian: 72, delta48In: 4, tempF: 32.4 }
    },
    wsdot: {
      passMatch: 'Mt. Baker Hwy SR 542',
      passName: 'Mt. Baker Hwy SR 542',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/mt.-baker'
    },
    passSnapshot: {
      tempF: 29,
      elevFt: 4250,
      status: 'Chains required except AWD · Oversize prohibited',
      condition: 'Compacted snow & ice; heavy snow',
      updated: 'Dec 26, 2026 · 7:03 AM',
      source: 'snapshot'
    },
    baseDepthMidIn: 94,
    baseReportedIn: 84,
    summitReportedIn: 112,
    depthGradientPer500Ft: 0.12,
    avySnapshot: {
      lower: 2,
      middle: 2,
      upper: 3,
      note: 'Trigger large avalanches on steep slopes where wind drifted snow near/above treeline.',
      problems: []
    },
    seed: { snowBase: 22.5, tempBase: 28, windBase: 22, freezeBase: 3450 }
  },
  {
    id: 'stevens',
    name: 'Stevens Pass',
    shortName: 'Stevens',
    region: 'West Slopes Central · Cascades',
    lat: 47.745,
    lon: -121.089,
    baseFt: 4061,
    midFt: Math.round((4061 + 5845) / 2),
    summitFt: 5845,
    verticalFt: 1800,
    acres: 1125,
    avgSnowIn: 450,
    liftsTotal: '9/10',
    website: 'https://www.stevenspass.com',
    nwac: {
      zoneId: 3024,
      zoneName: 'Stevens Pass',
      url: 'https://nwac.us/forecasts/avalanche/stevens-pass'
    },
    snotel: {
      triplet: '791:WA:SNTL',
      name: 'Stevens Pass',
      elevFt: 3940,
      snapshot: { depthIn: 55, sweIn: 13.8, pctMedian: 104, delta48In: 7, tempF: 27.5 }
    },
    wsdot: {
      passMatch: 'Stevens Pass US 2',
      passName: 'Stevens Pass US 2',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/stevens'
    },
    passSnapshot: {
      tempF: 29,
      elevFt: 4061,
      status: 'No restrictions (east & westbound)',
      condition: 'Bare & wet w/ snow/ice in places · Overcast',
      updated: 'Dec 28, 2026 · 7:10 AM',
      source: 'snapshot'
    },
    baseDepthMidIn: 68,
    baseReportedIn: 59,
    summitReportedIn: 78,
    depthGradientPer500Ft: 0.10,
    avySnapshot: {
      lower: 2,
      middle: 3,
      upper: 3,
      note: 'East winds followed by afternoon snowfall creating reactive wind-drifted slabs.',
      problems: []
    },
    seed: { snowBase: 16.5, tempBase: 26, windBase: 18, freezeBase: 3300 }
  },
  {
    id: 'snoqualmie',
    name: 'The Summit at Snoqualmie',
    shortName: 'Snoqualmie',
    region: 'West Slopes Central · I-90',
    lat: 47.424,
    lon: -121.416,
    baseFt: 2610,
    midFt: Math.round((2610 + 5420) / 2),
    summitFt: 5420,
    verticalFt: 2280,
    acres: 1914,
    avgSnowIn: 435,
    liftsTotal: '16/22',
    website: 'https://www.summitatsnoqualmie.com',
    nwac: {
      zoneId: 3028,
      zoneName: 'Snoqualmie Pass',
      url: 'https://nwac.us/forecasts/avalanche/snoqualmie-pass'
    },
    snotel: {
      triplet: '788:WA:SNTL',
      name: 'Stampede Pass',
      elevFt: 3850,
      snapshot: { depthIn: 52, sweIn: 9.6, pctMedian: 83, delta48In: 12, tempF: 27.3 }
    },
    wsdot: {
      passMatch: 'Snoqualmie Pass I-90',
      passName: 'Snoqualmie Pass I-90',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/snoqualmie'
    },
    passSnapshot: {
      tempF: 31,
      elevFt: 3022,
      status: 'Traction Tires Advised · Oversize prohibited',
      condition: 'Snow and slush on roadway · Snowing',
      updated: 'Dec 26, 2026 · 5:29 AM',
      source: 'snapshot'
    },
    baseDepthMidIn: 54,
    baseReportedIn: 42,
    summitReportedIn: 69,
    depthGradientPer500Ft: 0.11,
    avySnapshot: {
      lower: 2,
      middle: 3,
      upper: 3,
      note: 'East winds followed by storm snowfall; keep terrain choices simple around overhead slopes.',
      problems: []
    },
    seed: { snowBase: 13.0, tempBase: 31, windBase: 21, freezeBase: 3750 }
  },
  {
    id: 'mission',
    name: 'Mission Ridge',
    shortName: 'Mission',
    region: 'East Slopes Central · Wenatchee',
    lat: 47.292,
    lon: -120.399,
    baseFt: 4570,
    midFt: Math.round((4570 + 6820) / 2),
    summitFt: 6820,
    verticalFt: 2250,
    acres: 2000,
    avgSnowIn: 200,
    liftsTotal: '4/4',
    website: 'https://www.missionridge.com',
    nwac: {
      zoneId: 3030,
      zoneName: 'East Slopes Central',
      url: 'https://nwac.us/forecasts/avalanche/east-slopes-central'
    },
    snotel: {
      triplet: '352:WA:SNTL',
      name: 'Blewett Pass',
      elevFt: 4240,
      snapshot: { depthIn: 23, sweIn: 4.6, pctMedian: 92, delta48In: 3, tempF: 26.4 }
    },
    wsdot: {
      passMatch: 'Blewett Pass US 97',
      passName: 'Blewett Pass US 97 / Mission Ridge Rd',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/blewett'
    },
    passSnapshot: {
      tempF: 24,
      elevFt: 4102,
      status: 'Check US 97 Blewett Pass status',
      condition: 'Cold dry air on east slopes',
      updated: 'Snapshot Dec 29, 2026',
      source: 'snapshot'
    },
    baseDepthMidIn: 42,
    baseReportedIn: 34,
    summitReportedIn: 51,
    depthGradientPer500Ft: 0.08,
    avySnapshot: {
      lower: 1,
      middle: 2,
      upper: 2,
      note: 'Drier east-slope snowpack; watch isolated wind slabs on lee ridges.',
      problems: []
    },
    seed: { snowBase: 7.5, tempBase: 22, windBase: 12, freezeBase: 3100 }
  },
  {
    id: 'white',
    name: 'White Pass',
    shortName: 'White Pass',
    region: 'West Slopes South · US 12',
    lat: 46.638,
    lon: -121.391,
    baseFt: 4500,
    midFt: Math.round((4500 + 6500) / 2),
    summitFt: 6500,
    verticalFt: 2000,
    acres: 1402,
    avgSnowIn: 350,
    liftsTotal: '5/5',
    website: 'https://skiwhitepass.com',
    nwac: {
      zoneId: 3023,
      zoneName: 'West Slopes South',
      url: 'https://nwac.us/forecasts/avalanche/west-slopes-south'
    },
    snotel: {
      triplet: '863:WA:SNTL',
      name: 'White Pass E.S.',
      elevFt: 4440,
      snapshot: { depthIn: 39, sweIn: 9.0, pctMedian: 132, delta48In: 3, tempF: 27.9 }
    },
    wsdot: {
      passMatch: 'White Pass US 12',
      passName: 'White Pass US 12',
      passUrl: 'https://www.wsdot.com/traffic/passes/white/default.aspx'
    },
    passSnapshot: {
      tempF: 30,
      elevFt: 4500,
      status: 'No restrictions',
      condition: 'Overcast · Snow line ~3,491 ft',
      updated: 'Dec 27, 2026 · 4:00 PM',
      source: 'snapshot'
    },
    baseDepthMidIn: 60,
    baseReportedIn: 49,
    summitReportedIn: 71,
    depthGradientPer500Ft: 0.09,
    avySnapshot: {
      lower: 2,
      middle: 2,
      upper: 3,
      note: 'Recent snow & gusty ridge winds creating localized slabs above treeline.',
      problems: []
    },
    seed: { snowBase: 12.5, tempBase: 27, windBase: 15, freezeBase: 3650 }
  },
  {
    id: 'spokane',
    name: 'Mt. Spokane',
    shortName: 'Mt. Spokane',
    region: 'Selkirk Range · NE Washington',
    lat: 47.922,
    lon: -117.097,
    baseFt: 3818,
    midFt: Math.round((3818 + 5889) / 2),
    summitFt: 5889,
    verticalFt: 2071,
    acres: 1704,
    avgSnowIn: 250,
    liftsTotal: '5/6',
    website: 'https://www.mtspokane.com',
    nwac: {
      zoneId: null,
      zoneName: 'Northeast WA (Non-NWAC)',
      url: 'https://nwac.us/forecasts/avalanche'
    },
    snotel: {
      triplet: '707:WA:SNTL',
      name: 'Quartz Peak',
      elevFt: 4710,
      snapshot: { depthIn: 24, sweIn: 5.6, pctMedian: 76, delta48In: 7, tempF: 30.0 }
    },
    wsdot: {
      passMatch: null,
      passName: 'Mt. Spokane Park Dr (Spokane, 23 mi)',
      passUrl: 'https://wsdot.com/travel/real-time/mountainpasses/'
    },
    passSnapshot: {
      tempF: 25,
      elevFt: 3818,
      status: 'Check Spokane County winter road info',
      condition: 'Packed snow on upper park road',
      updated: 'Snapshot Dec 29, 2026',
      source: 'local-road'
    },
    baseDepthMidIn: 46,
    baseReportedIn: 36,
    summitReportedIn: 56,
    depthGradientPer500Ft: 0.08,
    avySnapshot: {
      lower: 1,
      middle: 2,
      upper: 2,
      note: 'Outside primary NWAC daily zone; monitor Idaho Panhandle / local conditions.',
      problems: []
    },
    seed: { snowBase: 8.0, tempBase: 23, windBase: 11, freezeBase: 2950 }
  }
];
