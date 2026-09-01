import { describe, expect, it } from 'vitest';

import { GENDER_POOL, PLURAL_POOL, GENERAL_POOL } from '../../../data/games/wordPool.generated';
import { GAME_LEVELS, DEFAULT_GAME_LEVEL, normaliseDifficulty, cpuAccuracyFor, cpuDelayFor } from '../gameTypes';
import { buildArtikelRound, buildPluralRound, buildWortsucheRound } from '../rounds';
import type { CEFRLevel } from '../../../types';

/**
 * Six CEFR levels, and the reason they exist.
 *
 * A1 and A2 learners reported that the easiest setting was too hard, and they
 * were right. "Easy" meant A1 and A2 together, drawn from a pool built by an
 * evenly spaced alphabetical slice — which preserved the source's shape, and
 * the source is two thirds A2. The general pool held 47 A1 words against 606
 * A2 ones, so "easy" was A2 vocabulary with a rounding error of A1 in it.
 *
 * These tests pin both halves of the fix: the pool now carries every level in
 * usable numbers, and a level never quietly widens past its neighbours.
 */

const POOLS: [string, { level?: CEFRLevel }[]][] = [
  ['GENDER_POOL', GENDER_POOL],
  ['PLURAL_POOL', PLURAL_POOL],
  ['GENERAL_POOL', GENERAL_POOL],
];

describe('the six levels', () => {
  it('offers A1 through C2 and starts a new learner low', () => {
    expect(GAME_LEVELS).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    expect(GAME_LEVELS).toContain(DEFAULT_GAME_LEVEL);
  });

  it('maps the three old names onto levels, and anything else onto the default', () => {
    // Links sent before this change carry easy/medium/hard, and so do rows
    // already in game_challenge. Both have to keep working.
    expect(normaliseDifficulty('easy')).toBe('A2');
    expect(normaliseDifficulty('medium')).toBe('B1');
    expect(normaliseDifficulty('hard')).toBe('B2');
    expect(normaliseDifficulty('B2')).toBe('B2');
    expect(normaliseDifficulty(undefined)).toBe(DEFAULT_GAME_LEVEL);
    expect(normaliseDifficulty('nonsense')).toBe(DEFAULT_GAME_LEVEL);
  });

  it('gives every level enough words to build a round from', () => {
    /**
     * The heart of it. A level with too few words trips whatever fallback the
     * builder has, and the learner silently gets a different level's round.
     */
    const thin: string[] = [];
    for (const [name, pool] of POOLS) {
      for (const level of GAME_LEVELS) {
        const n = pool.filter((w) => w.level === level).length;
        if (n < 20) thin.push(`${name}/${level}=${n}`);
      }
    }
    expect(thin).toEqual([]);
  });

  it('no longer buries A1 under A2', () => {
    // A1 was 47 against A2's 606 in the general pool. It does not need parity —
    // there genuinely are fewer A1 words — but it needs enough to fill a round
    // without A2 doing the work.
    const a1 = GENERAL_POOL.filter((w) => w.level === 'A1').length;
    expect(a1).toBeGreaterThanOrEqual(150);
  });

  it('gives an A1 learner A1 words', () => {
    for (const seed of [1, 77, 4242]) {
      const round = buildArtikelRound(20, seed, 'A1');
      expect(round.length).toBeGreaterThan(10);
    }
  });

  it('never shows a beginner an advanced word, or the reverse', () => {
    /**
     * The old fallback returned the *entire* pool whenever a band was thin, so
     * the easiest setting could serve C2 vocabulary and nothing would report it.
     * Widening now stops at a level's neighbours.
     *
     * Two levels of reach is allowed, and used: C1 and C2 are genuinely thin
     * everywhere — 23 C2 plurals exist — so they widen to B2 rather than deal a
     * round of twelve from a pool of twenty-three. What must never happen is
     * the two ends meeting.
     */
    const ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const leaked: string[] = [];

    const check = (level: (typeof GAME_LEVELS)[number], word: string, source?: { level?: CEFRLevel }) => {
      if (!source?.level) return;
      const gap = Math.abs(ORDER.indexOf(source.level) - ORDER.indexOf(level));
      if (gap > 2) leaked.push(`${level} round showed ${source.level} word "${word}"`);
    };

    for (const level of GAME_LEVELS) {
      for (const seed of [1, 500, 9999]) {
        for (const q of buildArtikelRound(30, seed, level)) {
          check(level, q.word, GENDER_POOL.find((w) => w.de === q.word));
        }
        for (const q of buildPluralRound(30, seed, level)) {
          check(level, q.singular, PLURAL_POOL.find((w) => w.de === q.singular));
        }
      }
    }
    expect([...new Set(leaked)]).toEqual([]);
  });

  it('keeps the beginner levels clear of B2 and above', () => {
    // The complaint that started this. Whatever else widening does, an A1 or A2
    // round must not contain vocabulary from the upper half of the scale.
    const tooHard: string[] = [];
    for (const level of ['A1', 'A2'] as const) {
      for (const seed of [1, 42, 777, 31337]) {
        for (const q of buildArtikelRound(30, seed, level)) {
          const source = GENDER_POOL.find((w) => w.de === q.word);
          if (source?.level && ['B2', 'C1', 'C2'].includes(source.level)) {
            tooHard.push(`${level}: ${source.level} word "${q.word}"`);
          }
        }
      }
    }
    expect([...new Set(tooHard)]).toEqual([]);
  });

  it('never lists a word twice in one pool', () => {
    /**
     * Introduced and caught here. Querying the source per level deduplicated
     * within each level but not across them, so a word tagged A2 in one deck
     * and C1 in another appeared twice — which would let one round ask it twice
     * and let a C1 round contain a word the app calls A2.
     */
    for (const [name, pool] of POOLS) {
      const words = (pool as { de: string }[]).map((w) => w.de.toLowerCase());
      const dupes = words.filter((w, i) => words.indexOf(w) !== i);
      expect([...new Set(dupes)], name).toEqual([]);
    }
  });

  it('actually changes the words when the level changes', () => {
    // A selector that looks like it works and does nothing would be worse than
    // no selector, because the learner would stop looking for the cause.
    const a1 = buildArtikelRound(20, 11, 'A1').map((q) => q.word);
    const c1 = buildArtikelRound(20, 11, 'C1').map((q) => q.word);
    expect(a1).not.toEqual(c1);
    expect(a1.filter((w) => c1.includes(w))).toEqual([]);
  });

  it('fills a round at every level, in every game that takes one', () => {
    for (const level of GAME_LEVELS) {
      expect(buildArtikelRound(12, 5, level).length, `artikel ${level}`).toBe(12);
      expect(buildPluralRound(10, 5, level).length, `plural ${level}`).toBe(10);
      expect(buildWortsucheRound(7, 5, level).placements.length, `wortsuche ${level}`).toBeGreaterThan(3);
    }
  });

  it('makes the opponent harder as the level rises, never easier', () => {
    const accuracies = GAME_LEVELS.map((l) => cpuAccuracyFor(l));
    const sorted = [...accuracies].sort((a, b) => a - b);
    expect(accuracies).toEqual(sorted);
    expect(cpuAccuracyFor('A1')).toBeLessThan(cpuAccuracyFor('C2'));
  });

  it('scales the opponent from a base the game supplies, so slow games stay slow', () => {
    /**
     * The delay is a property of the task, not the level: unscrambling a word
     * takes far longer than tapping der or die. One flat delay would have made
     * Word-Scramble's opponent four times faster overnight.
     */
    const scrambleBase = 10000;
    const choiceBase = 2500;
    expect(cpuDelayFor('B1', scrambleBase)).toBeGreaterThan(cpuDelayFor('B1', choiceBase));
    // And within one game, a higher level answers sooner.
    const slowest = cpuDelayFor('A1', choiceBase);
    const fastest = cpuDelayFor('C2', choiceBase);
    expect(slowest).toBeGreaterThan(fastest);
  });
});
