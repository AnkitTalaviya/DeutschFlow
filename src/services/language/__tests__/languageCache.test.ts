import { describe, it, expect, beforeEach } from 'vitest';
import { getCached, setCached, clearCache } from '../cache/languageCache';

beforeEach(() => {
  localStorage.clear();
});

describe('setCached / getCached', () => {
  it('stores and retrieves data', () => {
    setCached('synonyms', 'haus', { synonyms: ['Gebäude'] }, 14);
    const result = getCached<{ synonyms: string[] }>('synonyms', 'haus');
    expect(result).toEqual({ synonyms: ['Gebäude'] });
  });

  it('returns null for unknown keys', () => {
    expect(getCached('synonyms', 'unknown-word')).toBeNull();
  });

  it('returns null after TTL expires', () => {
    // Write entry with past cachedAt so it's already expired
    const expired = JSON.stringify({
      data: { synonyms: ['Gebäude'] },
      cachedAt: new Date(Date.now() - 15 * 86_400_000).toISOString(), // 15 days ago
      ttlDays: 14,
    });
    localStorage.setItem('language:de:word:haus:synonyms', expired);

    expect(getCached('synonyms', 'haus')).toBeNull();
    // Entry should be cleaned up
    expect(localStorage.getItem('language:de:word:haus:synonyms')).toBeNull();
  });

  it('returns data before TTL expires', () => {
    const fresh = JSON.stringify({
      data: { synonyms: ['Gebäude'] },
      cachedAt: new Date(Date.now() - 1 * 86_400_000).toISOString(), // 1 day ago
      ttlDays: 14,
    });
    localStorage.setItem('language:de:word:haus:synonyms', fresh);

    expect(getCached('synonyms', 'haus')).toEqual({ synonyms: ['Gebäude'] });
  });
});

describe('clearCache', () => {
  it('clears all language cache entries when no word given', () => {
    setCached('synonyms', 'haus', {}, 7);
    setCached('examples', 'baum', {}, 7);
    localStorage.setItem('other:key', 'untouched');

    clearCache();

    expect(localStorage.getItem('language:de:word:haus:synonyms')).toBeNull();
    expect(localStorage.getItem('language:de:word:baum:examples')).toBeNull();
    expect(localStorage.getItem('other:key')).toBe('untouched');
  });

  it('clears only entries for the specified word', () => {
    setCached('synonyms', 'haus', {}, 7);
    setCached('synonyms', 'baum', {}, 7);

    clearCache('haus');

    expect(getCached('synonyms', 'haus')).toBeNull();
    expect(getCached('synonyms', 'baum')).not.toBeNull();
  });
});
