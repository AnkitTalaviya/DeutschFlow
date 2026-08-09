import { describe, expect, it } from 'vitest';

import { editDistance, normalise, scoreField, scoreFields, tolerance } from '../fuzzy';

/**
 * The point of this matcher is the misspelling, so that is what most of these
 * check. The ranking assertions matter just as much: a real match must never be
 * pushed below a guess, or the typo tolerance costs more than it earns.
 */

describe('normalise', () => {
  it('folds umlauts, ß and case', () => {
    expect(normalise('Präsentation')).toBe('prasentation');
    expect(normalise('Grüße')).toBe('grusse');
    expect(normalise('WECHSELPRÄPOSITIONEN')).toBe('wechselprapositionen');
  });

  it('reduces punctuation to word boundaries', () => {
    expect(normalise('Vor- und Nachteile')).toBe('vor und nachteile');
    expect(normalise('Präsentation & Meinung — Redemittel')).toBe('prasentation meinung redemittel');
  });
});

describe('editDistance', () => {
  it('counts a substitution and a deletion as one', () => {
    expect(editDistance('grammer', 'grammar', 2)).toBe(1);
    expect(editDistance('konjuktiv', 'konjunktiv', 2)).toBe(1);
  });

  it('counts an adjacent swap as one, not two', () => {
    expect(editDistance('gramamtik', 'grammatik', 2)).toBe(1);
  });

  it('gives up past the cap instead of computing the true distance', () => {
    expect(editDistance('apfel', 'zertifikat', 2)).toBeGreaterThan(2);
  });
});

describe('tolerance', () => {
  it('forgives nothing in very short words', () => {
    // One edit on a three-letter word reaches half the index.
    expect(tolerance(3)).toBe(0);
    expect(tolerance(5)).toBe(1);
    expect(tolerance(9)).toBe(2);
    expect(tolerance(14)).toBe(3);
  });
});

describe('scoreField', () => {
  it('matches exactly, by prefix and by substring, in that order', () => {
    const exact = scoreField('dativ', 'Dativ');
    const prefix = scoreField('dativ', 'Dativ und Akkusativ');
    const inside = scoreField('dativ', 'Präpositionen mit Dativ');
    expect(exact.score).toBeGreaterThan(prefix.score);
    expect(prefix.score).toBeGreaterThan(inside.score);
    expect(exact.fuzzy).toBe(false);
  });

  it('finds a topic despite a misspelling', () => {
    const hit = scoreField('prasentaton', 'Präsentation & Meinung — Redemittel');
    expect(hit.score).toBeGreaterThan(0);
    expect(hit.fuzzy).toBe(true);
  });

  it('finds an English word the learner half-remembers', () => {
    expect(scoreField('grammer', 'Grammar').score).toBeGreaterThan(0);
    expect(scoreField('vocabluary', 'Vocabulary').score).toBeGreaterThan(0);
  });

  it('handles a missing umlaut without needing the fuzzy tier', () => {
    const hit = scoreField('prasentation', 'Präsentation');
    expect(hit.score).toBe(100);
    expect(hit.fuzzy).toBe(false);
  });

  it('handles ae spelled out for an umlaut', () => {
    expect(scoreField('praesentation', 'Präsentation').score).toBeGreaterThan(0);
  });

  it('ranks a correct spelling above a typo', () => {
    const clean = scoreField('konjunktiv', 'Konjunktiv II');
    const typo = scoreField('konjuktiv', 'Konjunktiv II');
    expect(clean.score).toBeGreaterThan(typo.score);
  });

  it('requires every word of a multi-word query to land', () => {
    expect(scoreField('dativ prapositionen', 'Präpositionen mit Dativ').score).toBeGreaterThan(0);
    expect(scoreField('dativ zertifikat', 'Präpositionen mit Dativ').score).toBe(0);
  });

  it('does not match unrelated text', () => {
    expect(scoreField('zertifikat', 'Essen und Trinken').score).toBe(0);
    expect(scoreField('xyz', 'Präsentation').score).toBe(0);
  });

  it('will not fuzzy-match a very short query onto anything', () => {
    // 'der' must not drag in 'den', 'dem', 'der Weg', every article topic.
    expect(scoreField('der', 'dem').score).toBe(0);
  });
});

describe('scoreFields', () => {
  it('lets the best field win rather than averaging', () => {
    const hit = scoreFields('wortbank', [
      { text: 'Wortbank', weight: 1 },
      { text: 'something else entirely', weight: 0.5 },
    ]);
    expect(hit.score).toBe(100);
  });

  it('weights a title match above the same text in a description', () => {
    const inTitle = scoreFields('meinung', [{ text: 'Meinung', weight: 1 }]);
    const inBody = scoreFields('meinung', [{ text: 'Meinung', weight: 0.5 }]);
    expect(inTitle.score).toBeGreaterThan(inBody.score);
  });

  it('returns nothing when no field matches', () => {
    expect(scoreFields('qqq', [{ text: 'Dativ', weight: 1 }]).score).toBe(0);
  });
});
