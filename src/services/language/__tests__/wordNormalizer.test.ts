import { describe, it, expect } from 'vitest';
import {
  buildGermanLookupVariants,
  normalizeGermanWord,
  stripGermanArticle,
  isLikelyVerb,
  deduplicateBy,
} from '../normalizers/wordNormalizer';

describe('stripGermanArticle', () => {
  it('strips definite articles', () => {
    expect(stripGermanArticle('die Beziehung')).toBe('Beziehung');
    expect(stripGermanArticle('der Hund')).toBe('Hund');
    expect(stripGermanArticle('das Haus')).toBe('Haus');
  });

  it('strips indefinite articles', () => {
    expect(stripGermanArticle('ein Mann')).toBe('Mann');
    expect(stripGermanArticle('eine Frau')).toBe('Frau');
    expect(stripGermanArticle('einen Tag')).toBe('Tag');
  });

  it('is case-insensitive for the article', () => {
    expect(stripGermanArticle('Die Beziehung')).toBe('Beziehung');
    expect(stripGermanArticle('DER Hund')).toBe('Hund');
  });

  it('preserves the capitalisation of the remaining word', () => {
    expect(stripGermanArticle('die Beziehung')).toBe('Beziehung');
  });

  it('leaves bare words unchanged', () => {
    expect(stripGermanArticle('Beziehung')).toBe('Beziehung');
    expect(stripGermanArticle('erfolgreich')).toBe('erfolgreich');
  });

  it('trims surrounding whitespace', () => {
    expect(stripGermanArticle('  die Beziehung  ')).toBe('Beziehung');
  });
});

describe('normalizeGermanWord', () => {
  it('lowercases and trims', () => {
    expect(normalizeGermanWord('  Haus  ')).toBe('haus');
  });

  it('preserves umlauts', () => {
    expect(normalizeGermanWord('Häuser')).toBe('häuser');
    expect(normalizeGermanWord('Öl')).toBe('öl');
    expect(normalizeGermanWord('Über')).toBe('über');
  });

  it('preserves ß', () => {
    expect(normalizeGermanWord('Straße')).toBe('straße');
  });

  it('strips article and collapses whitespace', () => {
    expect(normalizeGermanWord('ein  Haus')).toBe('haus');
    expect(normalizeGermanWord('die  Beziehung')).toBe('beziehung');
  });

  it('handles already-lowercase input unchanged', () => {
    expect(normalizeGermanWord('erfolgreich')).toBe('erfolgreich');
  });
});

describe('buildGermanLookupVariants', () => {
  it('builds article-free noun lookup variants', () => {
    expect(buildGermanLookupVariants('das Auto')).toEqual(['Auto', 'auto']);
  });

  it('keeps bare nouns searchable in both common forms', () => {
    expect(buildGermanLookupVariants('auto')).toEqual(['Auto', 'auto']);
    expect(buildGermanLookupVariants('Hund')).toEqual(['Hund', 'hund']);
  });
});

describe('isLikelyVerb', () => {
  it('returns true for explicit verb POS', () => {
    expect(isLikelyVerb('machen', ['Verb'])).toBe(true);
    expect(isLikelyVerb('sein', ['verb'])).toBe(true);
  });

  it('returns true for -en infinitive endings', () => {
    expect(isLikelyVerb('spielen')).toBe(true);
    expect(isLikelyVerb('arbeiten')).toBe(true);
  });

  it('returns true for -ern/-eln endings', () => {
    expect(isLikelyVerb('klettern')).toBe(true);
    expect(isLikelyVerb('lächeln')).toBe(true);
  });

  it('returns false for nouns not ending in verb suffixes', () => {
    expect(isLikelyVerb('Haus')).toBe(false);
    expect(isLikelyVerb('Baum')).toBe(false);
  });

  it('returns false when POS explicitly non-verb and no verb suffix', () => {
    expect(isLikelyVerb('groß', ['Adjective'])).toBe(false);
  });
});

describe('deduplicateBy', () => {
  it('removes duplicates by key function', () => {
    const items = [
      { text: 'Gebäude', source: 'openthesaurus' as const },
      { text: 'gebäude', source: 'openthesaurus' as const },
      { text: 'Bauwerk', source: 'openthesaurus' as const },
    ];
    const result = deduplicateBy(items, (i) => i.text);
    expect(result).toHaveLength(2);
    expect(result[0].text).toBe('Gebäude');
    expect(result[1].text).toBe('Bauwerk');
  });

  it('is case-insensitive', () => {
    const items = [{ text: 'Haus' }, { text: 'haus' }, { text: 'HAUS' }];
    expect(deduplicateBy(items, (i) => i.text)).toHaveLength(1);
  });

  it('returns empty array unchanged', () => {
    expect(deduplicateBy([], (i: { text: string }) => i.text)).toEqual([]);
  });
});
