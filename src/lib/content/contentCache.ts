interface CacheRecord<T> {
  value: T;
  contentVersion?: string;
  cachedAt: number;
}

const CACHE_PREFIX = 'sprako:content-cache:';
const DEFAULT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7;

/**
 * Entries larger than this are not cached at all.
 *
 * localStorage gives an origin around 5MB. A single entry big enough to need a
 * meaningful slice of that would evict most of the cache to make room and still
 * be the first thing dropped next time — so it is cheaper to re-fetch it.
 */
const MAX_ENTRY_CHARS = 512 * 1024;

function keyFor(key: string) {
  return `${CACHE_PREFIX}${key}`;
}

export function readContentCache<T>(key: string, maxAgeMs = DEFAULT_MAX_AGE_MS): T | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(keyFor(key));
    if (!raw) {
      return null;
    }

    const record = JSON.parse(raw) as CacheRecord<T>;
    if (Date.now() - record.cachedAt > maxAgeMs) {
      return null;
    }

    return record.value;
  } catch {
    return null;
  }
}

/** Every content-cache entry, newest first, with the size it occupies. */
function cacheEntries(): { key: string; cachedAt: number; chars: number }[] {
  const entries: { key: string; cachedAt: number; chars: number }[] = [];

  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (!key?.startsWith(CACHE_PREFIX)) continue;

    const raw = window.localStorage.getItem(key);
    if (raw === null) continue;

    // Pull cachedAt out with a regex rather than JSON.parse — this runs while
    // the cache is already full, and parsing several megabytes of JSON just to
    // read one number is the wrong thing to do on that path.
    const stamp = /"cachedAt"\s*:\s*(\d+)/.exec(raw);
    entries.push({ key, cachedAt: stamp ? Number(stamp[1]) : 0, chars: raw.length });
  }

  return entries;
}

/**
 * Frees room by dropping this cache's own entries — expired ones first, then
 * oldest — until `needed` characters are available.
 *
 * Only ever touches keys under CACHE_PREFIX. The rest of localStorage holds
 * things the learner would notice losing (drafts, exam plan, progress), and a
 * cache has no business evicting those to save itself.
 *
 * @returns whether anything was actually removed.
 */
function evictForSpace(needed: number, protectKey: string): boolean {
  const entries = cacheEntries().filter((e) => e.key !== protectKey);
  if (entries.length === 0) return false;

  const now = Date.now();
  const expired = entries.filter((e) => now - e.cachedAt > DEFAULT_MAX_AGE_MS);
  const fresh   = entries
    .filter((e) => now - e.cachedAt <= DEFAULT_MAX_AGE_MS)
    .sort((a, b) => a.cachedAt - b.cachedAt);   // oldest first

  let freed = 0;
  let removed = false;

  // Take a little more than asked for, so a burst of writes does not have to
  // evict on every single one.
  const target = needed * 2;

  for (const entry of [...expired, ...fresh]) {
    if (freed >= target) break;
    try {
      window.localStorage.removeItem(entry.key);
      freed += entry.chars;
      removed = true;
    } catch { /* keep going — freeing some is better than none */ }
  }

  return removed;
}

/**
 * Stores a cache entry. Never throws.
 *
 * This is the whole point of the function: it used to call setItem bare, so a
 * full localStorage turned "we fetched your grammar topics successfully" into
 * "Failed to load grammar topics". A cache is an optimisation — failing to
 * write one must never fail the read it was meant to speed up.
 */
export function writeContentCache<T>(key: string, value: T, contentVersion?: string) {
  if (typeof window === 'undefined') {
    return;
  }

  const record: CacheRecord<T> = {
    value,
    contentVersion,
    cachedAt: Date.now(),
  };

  let payload: string;
  try {
    payload = JSON.stringify(record);
  } catch {
    return;   // circular or otherwise unserialisable — nothing to cache
  }

  if (payload.length > MAX_ENTRY_CHARS) return;

  const storageKey = keyFor(key);
  try {
    window.localStorage.setItem(storageKey, payload);
    return;
  } catch {
    // Out of quota (or storage is disabled entirely). Make room and try once
    // more — without this the cache stays wedged and every future write fails.
  }

  if (!evictForSpace(payload.length, storageKey)) return;

  try {
    window.localStorage.setItem(storageKey, payload);
  } catch {
    // Still no room, or storage is unavailable. Give up quietly: the caller
    // already has the data it asked for.
  }
}

/** Drops every entry this cache owns. Leaves the rest of localStorage alone. */
export function clearContentCache() {
  if (typeof window === 'undefined') return;
  for (const entry of cacheEntries()) {
    try { window.localStorage.removeItem(entry.key); } catch { /* best effort */ }
  }
}

function isEmptyContent(value: unknown): boolean {
  return Array.isArray(value) && value.length === 0;
}

export async function staleWhileRevalidate<T>(
  key: string,
  loader: () => Promise<T>,
  onFresh?: (value: T) => void,
): Promise<T> {
  const cached = readContentCache<T>(key);

  // Don't serve an empty array from cache — always re-fetch so seeded content
  // becomes visible without needing a manual cache clear.
  if (cached !== null && !isEmptyContent(cached)) {
    void loader()
      .then((fresh) => {
        writeContentCache(key, fresh);
        onFresh?.(fresh);
      })
      .catch(() => {
        // Cached content remains usable offline.
      });
    return cached;
  }

  const fresh = await loader();
  // Only persist non-empty content so the next visit doesn't serve a stale blank.
  if (!isEmptyContent(fresh)) {
    writeContentCache(key, fresh);
  }
  return fresh;
}
