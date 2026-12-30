const WSDOT_GIS_URL =
  'https://data.wsdot.wa.gov/arcgis/rest/services/TravelInformation/TravelInfoMtPassReports/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json';

export function normalizePassName(name) {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function cleanText(val) {
  return String(val ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

function combineDirections(dir1, msg1, dir2, msg2) {
  const d1 = cleanText(dir1);
  const m1 = cleanText(msg1);
  const d2 = cleanText(dir2);
  const m2 = cleanText(msg2);

  if (!m1 && !m2) return 'Check WSDOT for current restrictions';
  if (m1 && m2 && m1.toLowerCase() === m2.toLowerCase()) {
    return `${m1} (${d1 && d2 ? 'both directions' : d1 || d2})`;
  }
  const parts = [];
  if (m1) parts.push(d1 ? `${d1}: ${m1}` : m1);
  if (m2) parts.push(d2 ? `${d2}: ${m2}` : m2);
  return parts.join(' · ');
}

function parseWsdotDotNetDate(val) {
  if (!val) return null;
  if (typeof val === 'number') return new Date(val).toISOString();
  const m = String(val).match(/\/Date\((-?\d+)/);
  if (m) return new Date(Number(m[1])).toISOString();
  const parsed = Date.parse(val);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : null;
}

async function fetchViaOfficialApi(accessCode) {
  const params = new URLSearchParams({ AccessCode: accessCode });
  const url = `https://wsdot.wa.gov/Traffic/api/MountainPassConditions/MountainPassConditionsREST.svc/GetMountainPassConditionsAsJson?${params.toString()}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'PowderWindowFinder/1.0' },
    signal: AbortSignal.timeout(10_000)
  });
  if (!res.ok) {
    throw new Error(`WSDOT REST API HTTP ${res.status}`);
  }
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('WSDOT REST API returned empty pass list');
  }
  const byName = new Map();
  for (const row of rows) {
    const key = normalizePassName(row.MountainPassName);
    if (!key) continue;
    byName.set(key, {
      passName: cleanText(row.MountainPassName),
      elevFt: Number.isFinite(Number(row.ElevationInFeet)) ? Number(row.ElevationInFeet) : null,
      tempF: Number.isFinite(Number(row.TemperatureInFahrenheit)) ? Number(row.TemperatureInFahrenheit) : null,
      status: combineDirections(
        row.RestrictionOne?.TravelDirection,
        row.RestrictionOne?.RestrictionText,
        row.RestrictionTwo?.TravelDirection,
        row.RestrictionTwo?.RestrictionText
      ),
      condition: [cleanText(row.RoadCondition), cleanText(row.WeatherCondition)].filter(Boolean).join(' · ') || 'No condition note',
      updated: parseWsdotDotNetDate(row.DateUpdated),
      source: 'wsdot-api'
    });
  }
  return byName;
}

async function fetchViaPublicGis() {
  const res = await fetch(WSDOT_GIS_URL, {
    headers: { 'User-Agent': 'PowderWindowFinder/1.0' },
    signal: AbortSignal.timeout(10_000)
  });
  if (!res.ok) {
    throw new Error(`WSDOT GIS HTTP ${res.status}`);
  }
  const data = await res.json();
  const features = data?.features;
  if (!Array.isArray(features) || features.length === 0) {
    throw new Error('WSDOT GIS returned empty pass features');
  }
  const byName = new Map();
  for (const feat of features) {
    const a = feat?.attributes || {};
    const key = normalizePassName(a.PassName);
    if (!key) continue;
    const road = cleanText(a.RoadCondition);
    const weather = cleanText(a.Weather);
    byName.set(key, {
      passName: cleanText(a.PassName),
      elevFt: Number.isFinite(Number(a.Elevation)) ? Number(a.Elevation) : null,
      tempF: null,
      status: combineDirections(a.TravelDirection1, a.PublicMessage1, a.TravelDirection2, a.PublicMessage2),
      condition: [road, weather].filter(Boolean).join(' · ') || 'No condition note',
      updated: a.DisplayDate ? new Date(a.DisplayDate).toISOString() : null,
      source: 'wsdot-gis'
    });
  }
  return byName;
}

export async function fetchWsdot(resorts) {
  let byName = null;
  const accessCode = process.env.WSDOT_ACCESS_CODE?.trim();

  if (accessCode) {
    try {
      byName = await fetchViaOfficialApi(accessCode);
    } catch (err) {
      console.warn('[wsdot] official REST API failed, falling back to public GIS:', err.message);
    }
  }
  if (!byName) {
    byName = await fetchViaPublicGis();
  }

  const out = {};
  for (const resort of resorts) {
    const target = resort.wsdot?.passMatch;
    if (!target) {
      out[resort.id] = {
        ...resort.passSnapshot,
        passName: resort.wsdot.passName,
        passUrl: resort.wsdot.passUrl,
        source: 'local-road'
      };
      continue;
    }

    const match = byName.get(normalizePassName(target));
    if (!match) {
      out[resort.id] = {
        ...resort.passSnapshot,
        passName: resort.wsdot.passName,
        passUrl: resort.wsdot.passUrl,
        source: 'snapshot'
      };
      continue;
    }

    let status = match.status;
    let secondaryNote = null;
    if (resort.wsdot.secondaryPassMatch) {
      const sec = byName.get(normalizePassName(resort.wsdot.secondaryPassMatch));
      if (sec && /closed/i.test(`${sec.status} ${sec.condition}`)) {
        secondaryNote = `${sec.passName}: Closed for season`;
        if (!/chinook/i.test(status)) {
          status = `${status} (Chinook Pass closed for season)`;
        }
      }
    }

    out[resort.id] = {
      passName: resort.wsdot.passName,
      passUrl: resort.wsdot.passUrl,
      elevFt: match.elevFt ?? resort.passSnapshot.elevFt,
      tempF: match.tempF,
      status,
      condition: match.condition,
      secondaryNote,
      updated: match.updated,
      source: match.source
    };
  }

  return out;
}
