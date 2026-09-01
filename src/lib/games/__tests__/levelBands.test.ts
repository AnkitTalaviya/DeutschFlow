import { describe, expect, it } from 'vitest';

import { buildChallengePool, buildDistractorPool } from '../wordPool';
import { atLevel, NEIGHBOURS } from '../levelBands';
import { GAME_LEVELS } from '../gameTypes';
import { GENERAL_POOL } from '../../../data/games/wordPool.generated';
import type { CEFRLevel } from '../../../types';

/**
 * The level a learner picks has to reach the word games.
 *
 * It did not. buildChallengePool took no difficulty at all, so Word-Duel,
 * Spelling-Bee and Word-Scramble drew from the whole A1-to-C2 pool whatever the
 * setting said — three of the eleven games silently ignored it.
 *
 * Worse, Word-Duel's wrong answers came from the round's words plus a
 * hand-written list of a hundred A1 nouns. A B1 round could ask for "payment in
 * instalments" and offer Ratenzahlung beside Bibliothek, Kind and Stuhl. The
 * answer was whichever word looked unfamiliar; the question never had to be
 * read, and the level made no difference to that either.
 */

const ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const levelOf = (de: string) => GENERAL_POOL.find((w) => w.de === de)?.level;

/** How far apart two levels are, or null when one is unknown. */
function distance(a: CEFRLevel | undefined, b: CEFRLevel | undefined): number | null {
  if (!a || !b) return null;
  return Math.abs(ORDER.indexOf(a) - ORDER.indexOf(b));
}

describe('the level reaches the word games', () => {
  it('asks words from the level that was chosen', () => {
    const wrong: string[] = [];
    for (const level of GAME_LEVELS) {
      const allowed = new Set(NEIGHBOURS[level]);
      for (const seed of [1, 4242, 90210]) {
        for (const word of buildChallengePool(12, seed, level)) {
          const actual = levelOf(word.de);
          if (actual && !allowed.has(actual)) wrong.push(`${level} asked ${actual} word "${word.de}"`);
        }
      }
    }
    expect([...new Set(wrong)]).toEqual([]);
  });

  it('actually changes the words when the level changes', () => {
    // The bug this replaces was invisible precisely because nothing changed.
    const a1 = buildChallengePool(12, 4242, 'A1').map((w) => w.de);
    const c1 = buildChallengePool(12, 4242, 'C1').map((w) => w.de);
    expect(a1).not.toEqual(c1);
    expect(a1.filter((w) => c1.includes(w))).toEqual([]);
  });

  it('draws wrong answers from the same level as the right one', () => {
    /**
     * The reported symptom. A C1 answer among three A1 nouns can be picked by
     * shape — the unfamiliar one is the answer — so the round tests nothing.
     * Every option must be within one level of every other.
     */
    const mismatched: string[] = [];
    for (const level of GAME_LEVELS) {
      for (const seed of [1, 4242, 90210]) {
        const questions = buildChallengePool(12, seed, level);
        const distractors = buildDistractorPool(seed, level);
        for (const q of questions) {
          for (const d of distractors.slice(0, 30)) {
            const gap = distance(levelOf(q.de), levelOf(d.de));
            if (gap !== null && gap > 1) {
              mismatched.push(`${level}: "${q.de}" (${levelOf(q.de)}) beside "${d.de}" (${levelOf(d.de)})`);
            }
          }
        }
      }
    }
    expect([...new Set(mismatched)].slice(0, 10)).toEqual([]);
  });

  it('gives the options enough depth that a wrong answer is never a question', () => {
    // Three per question over twelve questions cannot come from the twelve
    // words being asked, or every option would already have been an answer.
    for (const level of GAME_LEVELS) {
      expect(buildDistractorPool(5, level).length, level).toBeGreaterThan(50);
    }
  });

  it('fills a round at every level', () => {
    for (const level of GAME_LEVELS) {
      expect(buildChallengePool(12, 5, level).length, level).toBe(12);
      expect(buildChallengePool(20, 5, level).length, level).toBe(20);
    }
  });

  it('gives two players the same words from one seed', () => {
    // Adding a level parameter must not break the invariant a challenge rests on.
    expect(buildChallengePool(12, 777, 'B1')).toEqual(buildChallengePool(12, 777, 'B1'));
    expect(buildDistractorPool(777, 'B1')).toEqual(buildDistractorPool(777, 'B1'));
  });

  it('widens one neighbour at a time, never to the whole pool', () => {
    /**
     * The shared band logic, checked directly. An earlier version fell back to
     * every level whenever a band was thin, so the easiest setting could serve
     * C2 vocabulary and nothing would report it.
     */
    for (const level of GAME_LEVELS) {
      const picked = atLevel(GENERAL_POOL, level, 120);
      const levels = new Set(picked.map((w) => w.level));
      for (const l of levels) {
        expect(NEIGHBOURS[level], `${level} pulled in ${l}`).toContain(l);
      }
    }
  });
});
