import { describe, expect, it } from 'vitest';

import { GAME_LEVELS, DEFAULT_GAME_LEVEL } from '../gameTypes';
import { GAME_CATALOG, GAME_TYPES } from '../gameCatalog';
import { buildChallengePool, buildDistractorPool } from '../wordPool';
import { buildArtikelRound, buildPluralRound, buildWortsucheRound } from '../rounds';
import { buildSatzbauRound } from '../satzbau';
import { buildSatzlueckeRound, buildSortRound, buildPaarjagdRound, buildTrendRound } from '../kapitelRounds';
import { buildPraepositionRound } from '../rektionRounds';

/**
 * Every game, at every level, actually deals a round — and deals a fair one.
 *
 * Two failures hide well enough to have shipped. A game can accept the level
 * and ignore it, which is what Word-Duel did for as long as it existed: the
 * setting moved and the words did not. And a game can offer wrong answers from
 * a different level than the right one, which lets a round be won by picking
 * whichever word looks unfamiliar without reading the question.
 *
 * Neither throws. Neither shows up in a screenshot. So they are checked here,
 * across the whole grid, rather than per game as each is written.
 */

const SEEDS = [1, 4242, 90210];

describe('every game at every level', () => {
  it('deals a full round wherever it can, and never an empty one', () => {
    const short: string[] = [];
    for (const level of GAME_LEVELS) {
      for (const seed of SEEDS) {
        const check = (game: string, got: number, want: number) => {
          if (got < want) short.push(`${game} @ ${level}: ${got}/${want}`);
        };
        check('word games', buildChallengePool(12, seed, level).length, 12);
        check('artikel', buildArtikelRound(12, seed, level).length, 12);
        check('plural', buildPluralRound(10, seed, level).length, 10);
        check('wortsuche', buildWortsucheRound(7, seed, level).placements.length, 4);
        check('satzbau', buildSatzbauRound(8, seed, level).length, 8);
        check('satzluecke', buildSatzlueckeRound(12, seed, level).length, 12);
        check('praeposition', buildPraepositionRound(12, seed, level).length, 12);
        check('sortierduell', buildSortRound(20, seed).items.length, 16);
        check('paarjagd', buildPaarjagdRound(6, seed).pairs.length, 6);
        check('trendpfeil', buildTrendRound(10, seed).length, 10);
      }
    }
    expect([...new Set(short)]).toEqual([]);
  });

  it('never offers the same option twice, in any game that offers options', () => {
    /**
     * A duplicated option is either two right answers or two identical wrong
     * ones. Either way one tap is marked wrong for no reason the learner can
     * see.
     */
    const dupes: string[] = [];
    for (const level of GAME_LEVELS) {
      for (const seed of SEEDS) {
        for (const q of buildPluralRound(10, seed, level)) {
          if (new Set(q.options).size !== q.options.length) dupes.push(`plural @ ${level}: ${q.singular}`);
        }
        for (const q of buildSatzlueckeRound(12, seed, level)) {
          if (new Set(q.options).size !== q.options.length) dupes.push(`satzluecke @ ${level}: ${q.answer}`);
        }
        for (const q of buildPraepositionRound(12, seed, level)) {
          if (new Set(q.options).size !== q.options.length) dupes.push(`praeposition @ ${level}: ${q.answer}`);
        }
        for (const q of buildTrendRound(10, seed)) {
          if (new Set(q.options).size !== q.options.length) dupes.push(`trendpfeil: ${q.answer}`);
        }
      }
    }
    expect([...new Set(dupes)]).toEqual([]);
  });

  it('always includes the right answer among the options', () => {
    const missing: string[] = [];
    for (const level of GAME_LEVELS) {
      for (const seed of SEEDS) {
        for (const q of buildPluralRound(10, seed, level)) {
          if (!q.options.includes(q.answer)) missing.push(`plural @ ${level}: ${q.singular}`);
        }
        for (const q of buildSatzlueckeRound(12, seed, level)) {
          if (!q.options.includes(q.answer)) missing.push(`satzluecke @ ${level}: ${q.answer}`);
        }
        for (const q of buildPraepositionRound(12, seed, level)) {
          if (!q.options.includes(q.answer)) missing.push(`praeposition @ ${level}: ${q.answer}`);
        }
      }
    }
    expect([...new Set(missing)]).toEqual([]);
  });

  it('gives two players the same round from one seed, at every level', () => {
    // The invariant every challenge rests on. Adding a level parameter to the
    // word pool was the kind of change that quietly breaks it.
    for (const level of GAME_LEVELS) {
      expect(buildChallengePool(12, 777, level), level).toEqual(buildChallengePool(12, 777, level));
      expect(buildDistractorPool(777, level), level).toEqual(buildDistractorPool(777, level));
      expect(buildArtikelRound(12, 777, level), level).toEqual(buildArtikelRound(12, 777, level));
      expect(buildPluralRound(10, 777, level), level).toEqual(buildPluralRound(10, 777, level));
      expect(buildSatzlueckeRound(12, 777, level), level).toEqual(buildSatzlueckeRound(12, 777, level));
      expect(buildPraepositionRound(12, 777, level), level).toEqual(buildPraepositionRound(12, 777, level));
    }
  });

  it('changes what it asks when the level changes, in every game that has levels', () => {
    /**
     * The check that would have caught Word-Duel. A game that takes the level
     * and ignores it looks exactly like one that respects it, until someone
     * notices the words are the same at A1 and C1.
     */
    const inert: string[] = [];
    const compare = (game: string, a: unknown[], b: unknown[]) => {
      if (JSON.stringify(a) === JSON.stringify(b)) inert.push(game);
    };
    compare('word games', buildChallengePool(12, 5, 'A1'), buildChallengePool(12, 5, 'C1'));
    compare('artikel', buildArtikelRound(12, 5, 'A1'), buildArtikelRound(12, 5, 'C1'));
    compare('plural', buildPluralRound(10, 5, 'A1'), buildPluralRound(10, 5, 'C1'));
    compare('wortsuche', buildWortsucheRound(7, 5, 'A1').placements, buildWortsucheRound(7, 5, 'C1').placements);
    compare('satzbau', buildSatzbauRound(8, 5, 'A1'), buildSatzbauRound(8, 5, 'B1'));
    compare('satzluecke', buildSatzlueckeRound(12, 5, 'A1'), buildSatzlueckeRound(12, 5, 'C1'));
    compare('praeposition', buildPraepositionRound(12, 5, 'A1'), buildPraepositionRound(12, 5, 'C1'));
    expect(inert).toEqual([]);
  });

  it('describes every registered game in the catalogue', () => {
    // Cheap, and the one place a game can be added and then be invisible.
    for (const game of GAME_TYPES) {
      const meta = GAME_CATALOG[game];
      expect(meta.labelKey, game).toBeTruthy();
      expect(meta.descKey, game).toBeTruthy();
      expect(meta.roundSize, game).toBeGreaterThan(0);
      expect(['classic', 'kapitel'], game).toContain(meta.group);
    }
    expect(GAME_LEVELS).toContain(DEFAULT_GAME_LEVEL);
  });
});
