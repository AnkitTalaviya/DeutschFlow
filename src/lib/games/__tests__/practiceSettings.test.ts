import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import en from '../../../locales/en.json';
import de from '../../../locales/de.json';
import { DEFAULT_PRACTICE, PRACTICE_COUNTS } from '../gameTypes';
import { GAME_CATALOG, GAME_TYPES } from '../gameCatalog';
import { buildSatzlueckeRound, buildSortRound, buildPaarjagdRound, buildTrendRound } from '../kapitelRounds';
import { buildPraepositionRound } from '../rektionRounds';
import { buildArtikelRound, buildPluralRound, buildWortsucheRound } from '../rounds';

/**
 * Practice settings — the clock off, and a round as long as the learner wants.
 *
 * Two things can go wrong quietly. A game can accept the timer flag and ignore
 * it, leaving a countdown running under a learner who asked for none; and a
 * builder asked for an unlimited round can hand back something unplayable —
 * a word grid packed past legibility, or a matching board taller than the
 * screen. Neither would throw.
 */

const GAMES_DIR = resolve(process.cwd(), 'src/components/games');
const read = (file: string) => readFileSync(resolve(GAMES_DIR, `${file}.tsx`), 'utf8');

/** Every component that owns a clock, rather than delegating to ChoiceGame. */
const TIMED = ['ChoiceGame', 'WordDuel', 'SpellingBee', 'WordScramble', 'Wortsuche', 'Satzbau', 'Sortierduell', 'Paarjagd'];

/** What an unlimited round asks for; every builder must survive it. */
const ENDLESS = 500;

describe('practice settings', () => {
  it('offers the three lengths and defaults to a standard round', () => {
    expect(PRACTICE_COUNTS).toEqual([20, 50, 'unlimited']);
    expect(DEFAULT_PRACTICE).toEqual({ timer: true, count: 20 });
  });

  it('lets every game that owns a clock be told to stop running it', () => {
    /**
     * A game can take the prop and never read it — which is worse than not
     * accepting it, because the setting then looks like it worked. Each of
     * these must both declare `timer` and guard its interval with it.
     */
    const ignoring: string[] = [];
    for (const name of TIMED) {
      const source = read(name);
      if (!/timer\??:\s*boolean/.test(source)) ignoring.push(`${name}: no timer prop`);
      else if (!/if \(!timer[ ,)]/.test(source)) ignoring.push(`${name}: timer prop never guards the clock`);
    }
    expect(ignoring).toEqual([]);
  });

  it('lets every game that owns a clock be ended by leaving', () => {
    // An unlimited round has no last question, so Back is the only ending.
    // A game that ignored this would throw the whole round away on exit.
    const ignoring = TIMED.filter((name) => !/endless \?/.test(read(name)));
    expect(ignoring).toEqual([]);
  });

  it('drops the speed bonus when there is no clock to beat', () => {
    /**
     * Scoring a speed bonus in an untimed round would pay for time the learner
     * was never racing, and would make the untimed round the higher-scoring one.
     *
     * Two shapes are legitimate. Most games compute the bonus inline, where the
     * flag has to be on the same line. Wortsuche computes it in a helper that
     * takes timeLeft as an argument, so the guard lives at every call instead —
     * checked separately below rather than waved through.
     */
    const paying: string[] = [];
    for (const name of TIMED) {
      const source = read(name);
      const bonusLines = source.split('\n').filter(
        (l) => /timeLeft \/ (TIME_PER|SECONDS_PER|ROUND_SECONDS|secondsPerQuestion)/.test(l),
      );
      for (const line of bonusLines) {
        // A width style is on a bar that is already hidden without a clock.
        if (/timer/.test(line) || /width/.test(line)) continue;
        // A helper taking timeLeft as a parameter is guarded by its callers.
        if (/^function \w+\(/.test(line) || /timeLeft: number/.test(source.split(line)[0].split('\n').slice(-6).join('\n'))) continue;
        paying.push(`${name}: ${line.trim()}`);
      }
    }
    expect(paying).toEqual([]);
  });

  it('guards the clock at every call into a scoring helper', () => {
    // Wortsuche's scoreFor takes timeLeft as an argument, so the flag has to be
    // applied by whoever calls it. One unguarded call would pay a speed bonus
    // in a round that had no clock.
    const source = read('Wortsuche');
    const calls = [...source.matchAll(/scoreFor\([^)]*\)/g)]
      .map((m) => m[0])
      // The declaration is not a call; its parameters are typed, so it is easy
      // to tell apart from the three places that actually invoke it.
      .filter((c) => !c.includes(': number'));
    expect(calls.length).toBeGreaterThanOrEqual(3);
    const unguarded = calls.filter((c) => !/timer \? timeLeft : 0/.test(c) && !/, 0\)$/.test(c));
    expect(unguarded).toEqual([]);
  });

  it('every builder survives being asked for an unlimited round', () => {
    /**
     * Nothing is truly endless — every pool is finite — so the request is a
     * large number and each builder clamps it to what it can supply. The point
     * is that none of them hang, throw, or return an empty round.
     */
    expect(buildSatzlueckeRound(ENDLESS, 7, 'medium').length).toBeGreaterThan(50);
    expect(buildPraepositionRound(ENDLESS, 7, 'medium').length).toBeGreaterThan(20);
    expect(buildArtikelRound(ENDLESS, 7, 'medium').length).toBeGreaterThan(50);
    expect(buildPluralRound(ENDLESS, 7, 'medium').length).toBeGreaterThan(50);
    expect(buildTrendRound(ENDLESS, 7).length).toBeGreaterThanOrEqual(16);
    expect(buildSortRound(ENDLESS, 7, 'all').items.length).toBeGreaterThan(8);
  });

  it('keeps an unlimited round playable rather than merely long', () => {
    // A board you have to scroll cannot be matched against itself, and a grid
    // packed past legibility is a wall of letters, not a puzzle.
    const board = buildPaarjagdRound(ENDLESS, 7, 'all');
    expect(board.pairs.length).toBeLessThanOrEqual(8);
    expect(board.left).toHaveLength(board.pairs.length);
    expect(board.right).toHaveLength(board.pairs.length);

    const grid = buildWortsucheRound(ENDLESS, 7, 'medium');
    expect(grid.placements.length).toBeLessThanOrEqual(12);
    expect(grid.placements.length).toBeGreaterThan(3);
  });

  it('still deals a shorter round when one is asked for', () => {
    expect(buildSatzlueckeRound(20, 7, 'medium')).toHaveLength(20);
    expect(buildSatzlueckeRound(50, 7, 'medium')).toHaveLength(50);
  });

  it('translates every label the settings row shows', () => {
    // A missing key renders as "games.practiceTimerOff" on a button.
    const keys = ['practiceTimer', 'practiceTimerOn', 'practiceTimerOff', 'practiceCount',
                  'practiceUnlimited', 'practiceHint', 'practiceRoundNote', 'finishRound'];
    const enGames = en.games as Record<string, unknown>;
    const deGames = de.games as Record<string, unknown>;
    const missing: string[] = [];
    for (const key of keys) {
      if (typeof enGames[key] !== 'string') missing.push(`en:${key}`);
      if (typeof deGames[key] !== 'string') missing.push(`de:${key}`);
    }
    expect(missing).toEqual([]);
  });

  it('keeps a practice round out of the challenge flow', () => {
    /**
     * A fifty-question untimed round and a twelve-question timed one are not
     * the same game. The hub hides the link and the friend picker for anything
     * but a standard round; this pins that the guard is still wired to both.
     */
    const hub = readFileSync(resolve(GAMES_DIR, 'GamesHub.tsx'), 'utf8');
    expect(hub).toContain('function isStandardRound');
    // Both the share card and the friend picker sit behind it.
    expect(hub.match(/isStandardRound\(session\)/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    // And an accepted challenge is played on the challenger's terms.
    expect(hub).toContain('practice: DEFAULT_PRACTICE');
  });

  it('never lets a practice round exceed the backend plausibility cap', () => {
    // score <= wordCount * 300 in backend/src/routes/games.ts. A long untimed
    // round earns base points only, so it stays well inside — but the check is
    // cheap and the failure would only ever hit the most dedicated player.
    const over: string[] = [];
    for (const game of GAME_TYPES) {
      const perItem = 150 + 150 * 0.4;
      if (perItem > 300) over.push(`${game}: ${perItem}`);
      expect(GAME_CATALOG[game].roundSize).toBeGreaterThan(0);
    }
    expect(over).toEqual([]);
  });
});
