/**
 * Memory-bounded fixed-window per-key rate limiter.
 */
export function createRateLimiter({
  windowMs = 60_000,
  max = 60,
  maxEntries = 10_000
} = {}) {
  const buckets = new Map();

  function sweep(now) {
    for (const [key, entry] of buckets) {
      if (now >= entry.resetAt) {
        buckets.delete(key);
      }
    }
    if (buckets.size >= maxEntries) {
      const toDelete = buckets.size - maxEntries + 1;
      let removed = 0;
      for (const key of buckets.keys()) {
        buckets.delete(key);
        removed += 1;
        if (removed >= toDelete) break;
      }
    }
  }

  return {
    check(rawKey, now = Date.now()) {
      const key = String(rawKey || 'unknown');
      let entry = buckets.get(key);

      if (!entry || now >= entry.resetAt) {
        if (!entry && buckets.size >= maxEntries) {
          sweep(now);
        }
        entry = { count: 0, resetAt: now + windowMs };
        buckets.set(key, entry);
      }

      if (entry.count >= max) {
        const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
        return {
          allowed: false,
          limit: max,
          remaining: 0,
          resetAt: entry.resetAt,
          retryAfterSec
        };
      }

      entry.count += 1;
      return {
        allowed: true,
        limit: max,
        remaining: Math.max(0, max - entry.count),
        resetAt: entry.resetAt,
        retryAfterSec: 0
      };
    }
  };
}

/**
 * Extract client IP safely. When behind Cloud Run or a trusted reverse proxy,
 * use the rightmost X-Forwarded-For hop so clients cannot spoof left-side values.
 */
export function getClientIp(
  req,
  { trustProxy = Boolean(process.env.K_SERVICE || process.env.TRUST_PROXY === '1') } = {}
) {
  if (trustProxy) {
    const xff = req?.headers?.['x-forwarded-for'];
    if (typeof xff === 'string' && xff.trim()) {
      const hops = xff
        .split(',')
        .map(part => part.trim())
        .filter(Boolean);
      if (hops.length > 0) {
        return hops[hops.length - 1];
      }
    }
  }
  return req?.socket?.remoteAddress || 'unknown';
}
