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

export function setCached<T>(
  type: string,
  normalizedWord: string,
  data: T,
  ttlDays: number,
): void {
  try {
    const entry: CacheEntry<T> = { data, cachedAt: new Date().toISOString(), ttlDays };
    localStorage.setItem(cacheKey(type, normalizedWord), JSON.stringify(entry));
  } catch {
    // localStorage full or unavailable — skip silently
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
