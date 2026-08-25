import type { CacheEntry } from '../types';

const CACHE_PREFIX = 'language:de:word:';

function cacheKey(type: string, normalizedWord: string): string {
  return `${CACHE_PREFIX}${normalizedWord}:${type}`;
}

function isExpired(entry: CacheEntry<unknown>): boolean {
  const expiresAt = new Date(entry.cachedAt).getTime() + entry.ttlDays * 86_400_000;
  return Date.now() > expiresAt;
}

export function getCached<T>(type: string, normalizedWord: string): T | null {
  try {
    const raw = localStorage.getItem(cacheKey(type, normalizedWord));
    if (!raw) return null;
    const entry = JSON.parse(raw) as CacheEntry<T>;
    if (isExpired(entry)) {
      localStorage.removeItem(cacheKey(type, normalizedWord));
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

/**
 * Deletes expired entries in this cache's namespace.
 *
 * Entries are otherwise only dropped when someone happens to look one up again
 * after it expired, so a word looked up once and never revisited stays forever.
 * Over time that is what fills the origin's quota — and the cost lands on
 * whatever writes next, not on this cache.
 *
 * @returns how many entries were removed.
 */
function pruneExpired(): number {
  const stale: string[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(CACHE_PREFIX)) continue;
    try {
      const raw = localStorage.getItem(key);
      if (raw && isExpired(JSON.parse(raw) as CacheEntry<unknown>)) stale.push(key);
    } catch {
      stale.push(key);   // unparseable — no use to anyone
    }
  }

  for (const key of stale) {
    try { localStorage.removeItem(key); } catch { /* best effort */ }
  }
  return stale.length;
}

export function setCached<T>(
  type: string,
  normalizedWord: string,
  data: T,
  ttlDays: number,
): void {
  const entry: CacheEntry<T> = { data, cachedAt: new Date().toISOString(), ttlDays };
  const key = cacheKey(type, normalizedWord);
  let payload: string;
  try {
    payload = JSON.stringify(entry);
  } catch {
    return;
  }

  try {
    localStorage.setItem(key, payload);
    return;
  } catch {
    // Out of quota. Without the retry below this cache goes permanently cold —
    // it keeps failing silently and never caches another word.
  }

  if (pruneExpired() === 0) return;

  try {
    localStorage.setItem(key, payload);
  } catch {
    // Still full. Skip silently — the caller already has its data.
  }
}

export function clearCache(normalizedWord?: string): void {
  const prefix = normalizedWord ? `${CACHE_PREFIX}${normalizedWord}` : CACHE_PREFIX;
  const toRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(prefix)) toRemove.push(k);
  }
  toRemove.forEach((k) => localStorage.removeItem(k));
}
