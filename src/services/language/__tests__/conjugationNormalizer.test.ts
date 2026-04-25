import { describe, it, expect } from 'vitest';
import { normalizeConjugation } from '../normalizers/conjugationNormalizer';

const RAW_MACHEN = {
  verb: 'machen',
  infinitive: 'machen',
  Präsens: {
    ich: 'mache',
    du: 'machst',
    'er/sie/es': 'macht',
    wir: 'machen',
    ihr: 'macht',
    'sie/Sie': 'machen',
  },
  Präteritum: {
    ich: 'machte',
    du: 'machtest',
    'er/sie/es': 'machte',
    wir: 'machten',
    ihr: 'machtet',
    'sie/Sie': 'machten',
  },
};

describe('normalizeConjugation', () => {
  it('maps Präsens to present', () => {
    const result = normalizeConjugation('machen', RAW_MACHEN);
    expect(result.forms['present']).toEqual(RAW_MACHEN.Präsens);
  });

  it('maps Präteritum to past', () => {
    const result = normalizeConjugation('machen', RAW_MACHEN);
    expect(result.forms['past']).toEqual(RAW_MACHEN.Präteritum);
  });

  it('uses infinitive field when present', () => {
    const result = normalizeConjugation('machen', RAW_MACHEN);
    expect(result.infinitive).toBe('machen');
  });

  it('falls back to verb field when infinitive is absent', () => {
    const { infinitive: _inf, ...withoutInfinitive } = RAW_MACHEN;
    const result = normalizeConjugation('machen', withoutInfinitive);
    expect(result.infinitive).toBe('machen');
  });

  it('falls back to passed verb argument when both fields are absent', () => {
    const result = normalizeConjugation('spielen', { Präsens: { ich: 'spiele' } });
    expect(result.infinitive).toBe('spielen');
  });

  it('sets source to german-verbs-api', () => {
    const result = normalizeConjugation('machen', RAW_MACHEN);
    expect(result.source).toBe('german-verbs-api');
  });

  it('ignores unknown keys', () => {
    const result = normalizeConjugation('machen', { ...RAW_MACHEN, unknownKey: { foo: 'bar' } });
    expect(result.forms['unknownKey']).toBeUndefined();
  });
});
