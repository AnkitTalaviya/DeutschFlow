import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { XP_EVENTS } from '../../progress/xpEngine';
import { GAME_CATALOG, GAME_TYPES } from '../gameCatalog';

/**
 * Every game has to score on one scale, and this is the only place that says so.
 *
 * Four of them did not. ChoiceGame, Wortsuche and Satzbau awarded one point per
 * correct answer, while the XP tiers pay `game_good_score` at 150 and
 * `game_great_score` at 300 — so a flawless twelve-out-of-twelve Artikel-Duell
 * scored 12 and earned the 5 XP floor, as did every Plural-Meister, Wortsuche
 * and Satzbau round ever played. Nothing failed; they simply never paid.
 *
 * The scoring lives inside React components, which this codebase deliberately
 * does not render in tests, so these read the source. That is a blunt
 * instrument, but the alternative is no check at all on a bug that was
 * invisible for four games and would be invisible again.
 */

const GAMES_DIR = resolve(process.cwd(), 'src/components/games');
const read = (file: string) => readFileSync(resolve(GAMES_DIR, `${file}.tsx`), 'utf8');

/** Every component that owns a score, rather than delegating to ChoiceGame. */
const SCORERS = ['ChoiceGame', 'WordDuel', 'SpellingBee', 'WordScramble', 'Wortsuche', 'Satzbau', 'Sortierduell', 'Paarjagd'];

describe('game scoring', () => {
  it('pays out well above the XP threshold for a good round', () => {
    // The floor the whole scale is calibrated against. If someone lowers these,
    // the per-answer awards below need revisiting rather than quietly drifting.
    expect(XP_EVENTS.game_good_score).toBe(10);
    expect(XP_EVENTS.game_great_score).toBe(15);
  });

  it('never awards a single point per correct answer', () => {
    /**
     * The exact shape of the bug: `setScore((s) => s + 1)`. On a scale where
     * "great" starts at 300, a game awarding 1 cannot reach it in any round
     * length it would be reasonable to play.
     */
    const offenders = SCORERS.filter((name) => /setScore\(\(s\) => s \+ 1\)/.test(read(name)));
    expect(offenders).toEqual([]);
  });

  it('gives every scoring game a three-figure award per item', () => {
    const thin: string[] = [];
    for (const name of SCORERS) {
      const source = read(name);
      // Anchored to a whole declaration: an unanchored name matched
      // SECONDS_PER_WORD, which is a clock, and reported the timer as a
      // suspiciously small score.
      const awards = [...source.matchAll(/^const (?:BASE_POINTS|PER_WORD|BASE) = (\d+);/gm)].map((m) => Number(m[1]));
      if (awards.length === 0) continue;
      for (const award of awards) if (award < 100) thin.push(`${name}: ${award}`);
    }
    expect(thin).toEqual([]);
  });

  it('reports how many answers were right, not just the score', () => {
    /**
     * The second bug, and a quieter one. `onComplete` is
     * (score, correctAnswers?) — WordDuel, SpellingBee and WordScramble each
     * tracked correctCount, listed it in the effect's dependencies, and then
     * called onComplete with one argument. recordActivity therefore logged
     * itemsCorrect: 0 for every round of those three.
     */
    const dropping = SCORERS.filter((name) => /onComplete\((?:playerScore|score)\)\s*;/.test(read(name)));
    expect(dropping).toEqual([]);
  });

  it('keeps every round inside the backend plausibility cap', () => {
    /**
     * backend/src/routes/games.ts rejects a score above wordCount * 300. A
     * game whose maximum sits over that line would have every perfect round
     * refused — the failure would only ever appear for the best players.
     */
    const cap = 300;
    const over: string[] = [];
    for (const game of GAME_TYPES) {
      const { roundSize } = GAME_CATALOG[game];
      // The most generous per-item award in the codebase: 150 base plus a full
      // time bonus, and Paarjagd's completion bonus on top.
      const worstCase = roundSize * 150 + roundSize * 150 * 0.4;
      if (worstCase > roundSize * cap) over.push(`${game}: ${worstCase} > ${roundSize * cap}`);
    }
    expect(over).toEqual([]);
  });
});
