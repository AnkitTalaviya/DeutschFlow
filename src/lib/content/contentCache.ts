interface CacheRecord<T> {
  value: T;
  contentVersion?: string;
  cachedAt: number;
}

const CACHE_PREFIX = 'deutschflow:content-cache:';
const DEFAULT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7;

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

export function writeContentCache<T>(key: string, value: T, contentVersion?: string) {
  if (typeof window === 'undefined') {
    return;
  }

  const record: CacheRecord<T> = {
    value,
    contentVersion,
    cachedAt: Date.now(),
  };
  window.localStorage.setItem(keyFor(key), JSON.stringify(record));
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
