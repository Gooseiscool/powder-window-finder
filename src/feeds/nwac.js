import { safeFetchJson, sanitizeExternalUrl } from '../httpSafe.js';

const NWAC_LINK_HOSTS = new Set([
  'nwac.us',
  'www.nwac.us',
  'avalanche.org',
  'www.avalanche.org'
]);

const HTML_ENTITY_MAP = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'"
};

function stripHtml(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/gi, m => HTML_ENTITY_MAP[m.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 2000);
}

function clampDanger(val, fallback = 2) {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(5, Math.max(1, Math.round(n)));
}

function formatProblemSize(size) {
  if (Array.isArray(size) && size.length >= 2) {
    return `D${size[0]}–D${size[1]}`.slice(0, 120);
  }
  if (Array.isArray(size) && size.length === 1) {
    return `D${size[0]}`.slice(0, 120);
  }
  return size ? `D${size}`.slice(0, 120) : '';
}

export async function fetchNwac(resorts) {
  const mapUrl = 'https://api.avalanche.org/v2/public/products/map-layer/NWAC';
  const mapGeo = await safeFetchJson(mapUrl, {
    timeoutMs: 10_000,
    maxBytes: 1024 * 1024
  });
  const byZoneId = new Map();
  for (const feature of mapGeo?.features || []) {
    const id = Number(feature?.id);
    if (Number.isFinite(id)) {
      byZoneId.set(id, feature.properties || {});
    }
  }

  const uniqueZoneIds = [
    ...new Set(resorts.map(r => r.nwac?.zoneId).filter(id => Number.isInteger(id) && id > 0))
  ];

  const details = new Map();
  await Promise.allSettled(
    uniqueZoneIds.map(async zoneId => {
      const params = new URLSearchParams({
        type: 'forecast',
        center_id: 'NWAC',
        zone_id: String(Math.trunc(zoneId))
      });
      const detailUrl = `https://api.avalanche.org/v2/public/product?${params.toString()}`;
      const doc = await safeFetchJson(detailUrl, {
        timeoutMs: 10_000,
        maxBytes: 1024 * 1024
      });
      details.set(zoneId, doc);
    })
  );

  const out = {};
  for (const resort of resorts) {
    const zoneId = resort.nwac?.zoneId;
    if (!Number.isInteger(zoneId) || zoneId <= 0) {
      out[resort.id] = {
        ...resort.avySnapshot,
        source: 'non-nwac',
        zoneName: resort.nwac?.zoneName || 'Non-NWAC',
        url: sanitizeExternalUrl(resort.nwac?.url, NWAC_LINK_HOSTS, 'https://nwac.us/forecasts/avalanche'),
        problems: [],
        publishedTime: null,
        expiresTime: null
      };
      continue;
    }

    const layer = byZoneId.get(zoneId) || {};
    const doc = details.get(zoneId) || null;
    const currentDanger = Array.isArray(doc?.danger)
      ? doc.danger.find(d => d?.valid_day === 'current') || doc.danger[0]
      : null;

    const fallbackLvl = clampDanger(layer.danger_level, resort.avySnapshot.middle);
    const lower = clampDanger(currentDanger?.lower, Math.max(1, fallbackLvl - 1));
    const middle = clampDanger(currentDanger?.middle, fallbackLvl);
    const upper = clampDanger(currentDanger?.upper, fallbackLvl);

    const problems = Array.isArray(doc?.forecast_avalanche_problems)
      ? doc.forecast_avalanche_problems
          .slice(0, 10)
          .map(p => ({
            name: String(p?.name || 'Avalanche Problem').trim().slice(0, 120),
            likelihood: p?.likelihood ? String(p.likelihood).replace(/_/g, ' ').trim().slice(0, 120) : '',
            size: formatProblemSize(p?.size)
          }))
          .filter(p => p.name)
      : [];

    const bottomLine = stripHtml(doc?.bottom_line);
    const travelAdvice = stripHtml(layer.travel_advice);

    out[resort.id] = {
      lower,
      middle,
      upper,
      note: bottomLine || travelAdvice || resort.avySnapshot.note,
      problems,
      publishedTime: doc?.published_time || null,
      expiresTime: doc?.expires_time || null,
      zoneName: resort.nwac.zoneName,
      url: sanitizeExternalUrl(layer.link, NWAC_LINK_HOSTS, resort.nwac.url),
      source: doc ? 'live-detail' : (layer.danger_level ? 'live-layer' : 'snapshot')
    };
  }

  return out;
}
