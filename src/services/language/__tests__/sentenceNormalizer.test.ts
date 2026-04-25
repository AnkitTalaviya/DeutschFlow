import { describe, it, expect } from 'vitest';
import {
  normalizeSentence,
  filterExamples,
  deduplicateExamples,
} from '../normalizers/sentenceNormalizer';
import type { ExampleSentence } from '../types';

describe('normalizeSentence', () => {
  it('trims leading/trailing whitespace', () => {
    expect(normalizeSentence('  Das ist gut.  ')).toBe('Das ist gut.');
  });

  it('collapses internal spaces', () => {
    expect(normalizeSentence('Das  ist   gut.')).toBe('Das ist gut.');
  });

  it('capitalises the first character', () => {
    expect(normalizeSentence('das ist gut.')).toBe('Das ist gut.');
  });
});

describe('filterExamples', () => {
  const good: ExampleSentence = { de: 'Das Haus ist groß.', en: 'The house is big.', source: 'tatoeba' };

  it('keeps valid examples', () => {
    expect(filterExamples([good])).toHaveLength(1);
  });

  it('removes examples with empty German text', () => {
    const bad: ExampleSentence = { de: '', en: 'something', source: 'tatoeba' };
    expect(filterExamples([bad])).toHaveLength(0);
  });

  it('removes examples where German text is too short', () => {
    const bad: ExampleSentence = { de: 'Hi', en: 'Hi', source: 'tatoeba' };
    expect(filterExamples([bad])).toHaveLength(0);
  });

  it('removes examples where German text is too long', () => {
    const bad: ExampleSentence = { de: 'a'.repeat(301), source: 'tatoeba' };
    expect(filterExamples([bad])).toHaveLength(0);
  });

  it('removes examples where present English translation is empty', () => {
    const bad: ExampleSentence = { de: 'Das Haus ist groß.', en: '', source: 'tatoeba' };
    expect(filterExamples([bad])).toHaveLength(0);
  });

  it('keeps examples where English translation is undefined', () => {
    const ok: ExampleSentence = { de: 'Das Haus ist groß.', source: 'wiktionary' };
    expect(filterExamples([ok])).toHaveLength(1);
  });
});

describe('deduplicateExamples', () => {
  it('removes duplicate German sentences regardless of case', () => {
    const examples: ExampleSentence[] = [
      { de: 'Das Haus ist groß.', en: 'The house is big.', source: 'tatoeba' },
      { de: 'das haus ist groß.', source: 'wiktionary' },
      { de: 'Er spielt Fußball.', source: 'tatoeba' },
    ];
    const result = deduplicateExamples(examples);
    expect(result).toHaveLength(2);
    expect(result[0].de).toBe('Das Haus ist groß.');
    expect(result[1].de).toBe('Er spielt Fußball.');
  });
});
