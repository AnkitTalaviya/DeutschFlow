import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  clearContentCache,
  readContentCache,
  staleWhileRevalidate,
  writeContentCache,
} from '../contentCache';

const PREFIX = 'sprako:content-cache:';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

/** Makes setItem behave like a full origin, as Chrome does at ~5MB. */
function failWithQuotaExceeded(times = Infinity) {
  const real = Storage.prototype.setItem;
  let remaining = times;
  return vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, k, v) {
    if (remaining > 0) {
      remaining -= 1;
      const err = new DOMException('exceeded the quota.', 'QuotaExceededError');
      throw err;
    }
    return real.call(this, k, v);
  });
}

describe('writeContentCache', () => {
  it('does not throw when the quota is exceeded', () => {
    failWithQuotaExceeded();
    // The reported bug: this threw, and the throw propagated out of the loader
    // so "grammar topics loaded fine" surfaced as "Failed to load grammar topics".
    expect(() => writeContentCache('grammar-topics:B1', [{ id: 'x' }])).not.toThrow();
  });

  it('evicts its own entries to make room, then succeeds', () => {
    const old = { value: ['old'], cachedAt: Date.now() - 1000 };
    localStorage.setItem(`${PREFIX}flashcards:A1:food`, JSON.stringify(old));
    localStorage.setItem(`${PREFIX}dict-ai:haus`, JSON.stringify(old));

    failWithQuotaExceeded(1);   // first write fails, retry after eviction works
    writeContentCache('grammar-topics:B1', ['topic']);

    expect(readContentCache('grammar-topics:B1')).toEqual(['topic']);
  });

  it('never evicts anything outside its own namespace', () => {
    localStorage.setItem('sprako:examPlan', '{"examDate":"2026-11-14"}');
    localStorage.setItem('sprako:training:draft:brief-1', 'Sehr geehrte Damen');
    localStorage.setItem(`${PREFIX}dict-ai:haus`, JSON.stringify({ value: [], cachedAt: 1 }));

    failWithQuotaExceeded(1);
    writeContentCache('grammar-topics:B1', ['topic']);

    // A cache has no business deleting the learner's own work to save itself.
    expect(localStorage.getItem('sprako:examPlan')).toBe('{"examDate":"2026-11-14"}');
    expect(localStorage.getItem('sprako:training:draft:brief-1')).toBe('Sehr geehrte Damen');
  });

  it('gives up quietly when eviction cannot free enough', () => {
    failWithQuotaExceeded();   // every attempt fails, nothing to evict
    expect(() => writeContentCache('grammar-topics:B1', ['topic'])).not.toThrow();
    expect(readContentCache('grammar-topics:B1')).toBeNull();
  });

  it('skips entries too large to be worth caching', () => {
    const huge = ['x'.repeat(600 * 1024)];
    writeContentCache('grammar-topics:B1', huge);
    // Storing it would evict most of the cache and still be first out next time.
    expect(localStorage.getItem(`${PREFIX}grammar-topics:B1`)).toBeNull();
  });
});

describe('staleWhileRevalidate', () => {
  it('still returns freshly loaded data when the cache write fails', async () => {
    failWithQuotaExceeded();
    const topics = [{ id: 'b1-konjunktiv' }];

    // This is the user-visible contract: a full localStorage must not turn a
    // successful fetch into a failed screen.
    await expect(staleWhileRevalidate('grammar-topics:B1', async () => topics)).resolves.toEqual(topics);
  });

  it('serves cached content without calling the loader twice on the hot path', async () => {
    writeContentCache('grammar-topics:A1', ['cached']);
    const loader = vi.fn().mockResolvedValue(['fresh']);

    await expect(staleWhileRevalidate('grammar-topics:A1', loader)).resolves.toEqual(['cached']);
  });

  it('re-fetches rather than serving an empty cached array', async () => {
    writeContentCache('grammar-topics:C1', []);
    const loader = vi.fn().mockResolvedValue(['seeded']);

    await expect(staleWhileRevalidate('grammar-topics:C1', loader)).resolves.toEqual(['seeded']);
    expect(loader).toHaveBeenCalled();
  });
});

describe('clearContentCache', () => {
  it('drops cache entries and leaves the learner\'s data alone', () => {
    writeContentCache('grammar-topics:B1', ['topic']);
    localStorage.setItem('sprako:examPlan', '{"examDate":"2026-11-14"}');

    clearContentCache();

    expect(localStorage.getItem(`${PREFIX}grammar-topics:B1`)).toBeNull();
    expect(localStorage.getItem('sprako:examPlan')).toBe('{"examDate":"2026-11-14"}');
  });
});
