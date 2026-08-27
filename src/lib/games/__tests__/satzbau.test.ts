/**
 * Satzbau's whole risk is marking correct German wrong, so these tests are
 * about the sentence data rather than the UI.
 */
import { describe, it, expect } from 'vitest';
import { SATZBAU_ITEMS } from '../../../data/games/satzbau';
import { buildSatzbauRound, isValidArrangement } from '../satzbau';

describe('satzbau sentence data', () => {
  it('gives every sentence at least one correct order', () => {
    for (const item of SATZBAU_ITEMS) {
      expect(item.valid.length, item.english).toBeGreaterThan(0);
    }
  });

  it('lists orders that use each chunk exactly once', () => {
    for (const item of SATZBAU_ITEMS) {
      for (const arrangement of item.valid) {
        expect(arrangement).toHaveLength(item.chunks.length);
        expect(new Set(arrangement).size).toBe(item.chunks.length);
      }
    }
  });

  it('never lists the same order twice', () => {
    for (const item of SATZBAU_ITEMS) {
      const seen = item.valid.map((v) => v.join(','));
      expect(new Set(seen).size, item.english).toBe(seen.length);
    }
  });

  it('puts the finite verb second in every main clause', () => {
    // The rule the game exists to teach. If the data broke it, the game would
    // be marking the error as the answer.
    for (const item of SATZBAU_ITEMS.filter((i) => i.rule === 'v2')) {
      for (const arrangement of item.valid) {
        const verbSlot = arrangement.indexOf(item.valid[0][1]);
        expect(verbSlot, `${item.english}: verb not second`).toBe(1);
      }
    }
  });

  it('puts the verb last in every subordinate clause, and the conjunction first', () => {
    for (const item of SATZBAU_ITEMS.filter((i) => i.rule === 'verbFinal')) {
      expect(item.valid, `${item.english}: only one order is correct`).toHaveLength(1);
      const [arrangement] = item.valid;
      expect(arrangement[0]).toBe(0);
      expect(arrangement[arrangement.length - 1]).toBe(item.chunks.length - 1);
    }
  });

  it('holds the bracket: auxiliary second, participle last', () => {
    for (const item of SATZBAU_ITEMS.filter((i) => i.rule === 'bracket')) {
      for (const arrangement of item.valid) {
        const auxIndex = item.valid[0][1];
        const participleIndex = item.valid[0][item.valid[0].length - 1];
        expect(arrangement[1], `${item.english}: aux not second`).toBe(auxIndex);
        expect(arrangement[arrangement.length - 1], `${item.english}: participle not last`).toBe(participleIndex);
      }
    }
  });

  it('accepts every stored order and rejects a shuffled one', () => {
    for (const item of SATZBAU_ITEMS) {
      for (const arrangement of item.valid) {
        expect(isValidArrangement(item, arrangement)).toBe(true);
      }
    }
    // Verb third is the classic English-speaker mistake and must be refused.
    const kino = SATZBAU_ITEMS[0]; // ich / gehe / heute / ins Kino
    expect(isValidArrangement(kino, [0, 2, 1, 3])).toBe(false);
  });

  it('really does accept both natural orders, not just the first', () => {
    // This is the regression the whole file is designed around.
    const kino = SATZBAU_ITEMS[0];
    expect(kino.valid.length).toBe(2);
    expect(isValidArrangement(kino, [0, 1, 2, 3])).toBe(true); // ich gehe heute …
    expect(isValidArrangement(kino, [2, 1, 0, 3])).toBe(true); // heute gehe ich …
  });
});

describe('buildSatzbauRound', () => {
  it('is reproducible from the seed, shuffled chunks included', () => {
    expect(buildSatzbauRound(6, 314, 'medium')).toEqual(buildSatzbauRound(6, 314, 'medium'));
  });

  it('does not repeat a sentence inside a round', () => {
    const round = buildSatzbauRound(8, 7, 'medium');
    const seen = round.map((q) => q.item.english);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it('presents the chunks out of order, so there is something to solve', () => {
    const round = buildSatzbauRound(12, 21, 'medium');
    const alreadySolved = round.filter((q) => q.shuffled.every((c, i) => c === i));
    expect(alreadySolved.length).toBeLessThan(round.length);
  });

  it('keeps the shuffled chunks a permutation of the sentence', () => {
    for (const q of buildSatzbauRound(10, 5, 'hard')) {
      expect([...q.shuffled].sort((a, b) => a - b)).toEqual(q.item.chunks.map((_, i) => i));
    }
  });
});
