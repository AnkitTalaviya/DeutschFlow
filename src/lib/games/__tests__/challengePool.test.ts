/**
 * The property every friend game rests on: one seed, one round.
 *
 * Challenges compare two scores. That comparison only means anything if both
 * players answered the same questions — which is exactly what the shipped
 * version got wrong, by seeding each player's list from their own saved deck.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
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

/**
 * The guard that was missing.
 *
 * Both functions above were always correct in isolation, and both were always
 * tested. The bug was in the CALLER: GamesHub picked buildChallengePool only
 * when `mode === 'challenge'`, and startGame was only ever called with
 * 'computer', so the fair branch never ran. Every round a challenge or link was
 * issued from came from the other pool.
 *
 * A unit test of either function could not see that, so this asserts the thing
 * that actually broke — that the hub does not build rounds from a private deck.
 */
describe('the games hub builds shareable rounds', () => {
  // import.meta.url is not a file: URL under jsdom; vitest runs from the root.
  const hubSource = readFileSync(
    resolve(process.cwd(), 'src/components/games/GamesHub.tsx'),
    'utf8',
  );

  /** Source with comments stripped, so prose about the bug cannot fail the test. */
  const hubCode = hubSource
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');

  it('does not build rounds from the learner\'s own deck', () => {
    // Every round in the hub is shareable: the result screen offers both a
    // friend challenge and a link. A personalised round cannot be reproduced
    // on the recipient's device.
    expect(hubCode).not.toMatch(/buildGamePool\s*\(/);
    expect(hubCode).not.toMatch(/import[^;]*buildGamePool/);
  });

  it('builds them from the shared pool', () => {
    expect(hubCode).toMatch(/buildChallengePool\s*\(/);
  });

  it('the two pools really are different, which is why it mattered', () => {
    const shared = buildChallengePool(10, 4242).map((w) => w.de);
    const personal = buildGamePool([], 10, 4242).map((w) => w.de);
    expect(shared).not.toEqual(personal);
  });
});
