const UA = 'PowderWindowFinder/1.0';

function stripHtml(html) {
  if (!html || typeof html !== 'string') return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function clampDanger(val, fallback = 2) {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(5, Math.max(1, Math.round(n)));
}

function formatProblemSize(size) {
  if (Array.isArray(size) && size.length >= 2) {
    return `D${size[0]}–D${size[1]}`;
  }
  if (Array.isArray(size) && size.length === 1) {
    return `D${size[0]}`;
  }
  return size ? `D${size}` : '';
}

export async function fetchNwac(resorts) {
  const mapUrl = 'https://api.avalanche.org/v2/public/products/map-layer/NWAC';
  const mapRes = await fetch(mapUrl, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(10_000)
  });
  if (!mapRes.ok) {
    throw new Error(`NWAC map-layer HTTP ${mapRes.status}`);
  }
  const mapGeo = await mapRes.json();
  const byZoneId = new Map();
  for (const feature of mapGeo?.features || []) {
    const id = Number(feature?.id);
    if (Number.isFinite(id)) {
      byZoneId.set(id, feature.properties || {});
    }
  }

  const uniqueZoneIds = [
    ...new Set(resorts.map(r => r.nwac?.zoneId).filter(id => Number.isFinite(id)))
  ];

  const details = new Map();
  await Promise.allSettled(
    uniqueZoneIds.map(async zoneId => {
      const detailUrl = `https://api.avalanche.org/v2/public/product?type=forecast&center_id=NWAC&zone_id=${zoneId}`;
      const res = await fetch(detailUrl, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(10_000)
      });
      if (!res.ok) return;
      const doc = await res.json();
      details.set(zoneId, doc);
    })
  );

  const out = {};
  for (const resort of resorts) {
    const zoneId = resort.nwac?.zoneId;
    if (!Number.isFinite(zoneId)) {
      out[resort.id] = {
        ...resort.avySnapshot,
        source: 'non-nwac',
        zoneName: resort.nwac?.zoneName || 'Non-NWAC',
        url: resort.nwac?.url || 'https://nwac.us/forecasts/avalanche',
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
          .map(p => ({
            name: String(p?.name || 'Avalanche Problem').trim(),
            likelihood: p?.likelihood ? String(p.likelihood).replace(/_/g, ' ') : '',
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
      url: layer.link || resort.nwac.url,
      source: doc ? 'live-detail' : (layer.danger_level ? 'live-layer' : 'snapshot')
    };
  }

  return out;
}
