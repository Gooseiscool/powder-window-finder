export const ALLOWED_OUTBOUND_HOSTS = new Set([
  'api.open-meteo.com',
  'api.avalanche.org',
  'data.wsdot.wa.gov',
  'wsdot.wa.gov',
  'wcc.sc.egov.usda.gov'
]);

/**
 * Redact credential-bearing query parameters before logging or rethrowing errors.
 */
export function redactSecrets(text) {
  return String(text ?? '').replace(
    /([?&](?:access_?code|api_?key|token|secret|password|key)=)[^&\s]+/gi,
    '$1[REDACTED]'
  );
}

/**
 * Validate external links strictly to HTTPS without embedded credentials and
 * optionally restrict to an explicit hostname allowlist.
 */
export function sanitizeExternalUrl(
  rawUrl,
  allowedHosts = null,
  fallbackUrl = 'https://nwac.us/forecasts/avalanche'
) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return fallbackUrl;
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return fallbackUrl;
  }
  if (parsed.protocol !== 'https:') return fallbackUrl;
  if (parsed.username || parsed.password) return fallbackUrl;
  if (allowedHosts) {
    const hostSet = allowedHosts instanceof Set
      ? allowedHosts
      : new Set(Array.from(allowedHosts, h => String(h).toLowerCase()));
    if (!hostSet.has(parsed.hostname.toLowerCase())) return fallbackUrl;
  }
  return parsed.toString();
}

/**
 * Perform an SSRF-safe GET JSON fetch with strict host allowlisting, HTTPS-only
 * enforcement, redirect rejection, timeout, and streaming byte-size cap.
 */
export async function safeFetchJson(
  url,
  {
    timeoutMs = 10_000,
    maxBytes = 1_048_576,
    headers = {},
    allowedHosts = ALLOWED_OUTBOUND_HOSTS,
    fetchImpl = fetch
  } = {}
) {
  let parsed;
  try {
    parsed = new URL(String(url));
  } catch {
    throw new Error('Blocked outbound request to disallowed target');
  }

  const hostSet = allowedHosts instanceof Set
    ? allowedHosts
    : new Set(Array.from(allowedHosts, h => String(h).toLowerCase()));

  if (
    parsed.protocol !== 'https:' ||
    parsed.username ||
    parsed.password ||
    parsed.port ||
    !hostSet.has(parsed.hostname.toLowerCase())
  ) {
    throw new Error('Blocked outbound request to disallowed target');
  }

  let res;
  try {
    res = await fetchImpl(parsed.toString(), {
      method: 'GET',
      redirect: 'error',
      headers: {
        'User-Agent': 'PowderWindowFinder/1.0',
        ...headers
      },
      signal: AbortSignal.timeout(timeoutMs)
    });
  } catch (err) {
    throw new Error(redactSecrets(err?.message || 'Upstream fetch failed'));
  }

  if (!res.ok) {
    await res.body?.cancel?.().catch(() => {});
    throw new Error(`Upstream HTTP ${res.status} from ${parsed.hostname}`);
  }

  const contentLengthHeader = res.headers?.get?.('content-length');
  if (contentLengthHeader != null) {
    const cl = Number(contentLengthHeader);
    if (Number.isFinite(cl) && cl > maxBytes) {
      await res.body?.cancel?.().catch(() => {});
      throw new Error(`Upstream response from ${parsed.hostname} exceeded ${maxBytes} byte limit`);
    }
  }

  let text;
  if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    const chunks = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > maxBytes) {
            await reader.cancel().catch(() => {});
            throw new Error(`Upstream response from ${parsed.hostname} exceeded ${maxBytes} byte limit`);
          }
          chunks.push(Buffer.from(value));
        }
      }
    } finally {
      reader.releaseLock?.();
    }
    text = Buffer.concat(chunks, totalBytes).toString('utf8');
  } else {
    const buf = await res.arrayBuffer();
    if (buf.byteLength > maxBytes) {
      throw new Error(`Upstream response from ${parsed.hostname} exceeded ${maxBytes} byte limit`);
    }
    text = Buffer.from(buf).toString('utf8');
  }

  return JSON.parse(text);
}
