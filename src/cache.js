import { redactSecrets } from './httpSafe.js';

/**
 * In-memory TTL cache with in-flight promise deduplication and stale fallback.
 */
export function createFeedCache({ name, ttlMs, fetcher, cooldownMs = 30_000 }) {
  let value = null;
  let fetchedAt = 0;
  let inFlight = null;

  return {
    async get({ forceRefresh = false } = {}) {
      const now = Date.now();
      const fresh = value !== null && now - fetchedAt < ttlMs;
      const withinCooldown = value !== null && now - fetchedAt < cooldownMs;

      if (fresh && !forceRefresh) {
        return { data: value, source: 'live', cached: true, fetchedAt };
      }
      if (forceRefresh && withinCooldown) {
        return { data: value, source: 'live', cached: true, fetchedAt };
      }

      if (!inFlight) {
        inFlight = (async () => {
          try {
            const next = await fetcher();
            value = next;
            fetchedAt = Date.now();
            return { data: value, source: 'live', cached: false, fetchedAt };
          } catch (err) {
            const safeMsg = redactSecrets(err?.message || 'unknown error');
            if (value !== null) {
              console.warn(`[cache:${name}] refresh failed, serving stale data:`, safeMsg);
              return { data: value, source: 'stale', cached: true, fetchedAt };
            }
            console.warn(`[cache:${name}] fetch failed, no cached data:`, safeMsg);
            return { data: null, source: 'snapshot', cached: false, fetchedAt: 0 };
          } finally {
            inFlight = null;
          }
        })();
      }
      return inFlight;
    },
    peek() {
      return { value, fetchedAt };
    }
  };
}
