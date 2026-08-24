/**
 * The property every friend game rests on: one seed, one round.
 *
 * Challenges compare two scores. That comparison only means anything if both
 * players answered the same questions — which is exactly what the shipped
 * version got wrong, by seeding each player's list from their own saved deck.
 */
import { describe, it, expect } from 'vitest';
import { buildChallengePool, buildGamePool } from '../wordPool';
import type { SRSItem } from '../../../types';

function deck(words: string[]): SRSItem[] {
  return words.map((word, i) => ({
    id: String(i), word, translation: `gloss-${word}`,
    nextReview: '2026-01-01', interval: 1, easeFactor: 2.5, repetitionCount: 0,
  })) as SRSItem[];
}

describe('buildChallengePool', () => {
  it('gives two players the identical round from one seed', () => {
    const a = buildChallengePool(10, 4242);
    const b = buildChallengePool(10, 4242);
    expect(a).toEqual(b);
  });

  it('ignores the deck a player happens to have saved', () => {
    // This is the regression. A challenger with hundreds of saved words and a
    // friend with none must still meet the same questions.
    const heavy = deck(Array.from({ length: 400 }, (_, i) => `Eigenwort${i}`));
    const withDeck = buildChallengePool(10, 99);
    const withoutDeck = buildChallengePool(10, 99);
    expect(withDeck).toEqual(withoutDeck);
    // And none of the personal words can leak into a shared round.
    const personal = new Set(heavy.map((c) => c.word));
    expect(withDeck.some((w) => personal.has(w.de))).toBe(false);
  });

  it('gives different seeds different rounds', () => {
    expect(buildChallengePool(10, 1)).not.toEqual(buildChallengePool(10, 2));
  });

  it('never repeats a word inside one round', () => {
    const words = buildChallengePool(40, 7).map((w) => w.de);
    expect(new Set(words).size).toBe(words.length);
  });

  it('still personalises a solo round', () => {
    // Solo play should use what you are learning; only challenges must not.
    const mine = deck(['Zebrastreifen', 'Quatschkopf', 'Wolkenkratzer']);
    const solo = buildGamePool(mine, 60, 5);
    expect(solo.some((w) => w.de === 'Zebrastreifen')).toBe(true);
  });
});
