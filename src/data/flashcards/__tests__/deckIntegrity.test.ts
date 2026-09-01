import { describe, expect, it } from 'vitest';

import { getStaticThemesForLevel, getStaticFlashcardsForTheme } from '../staticDecks';

/**
 * Every deck the app offers must actually open.
 *
 * This exists because one did not. Three cards in a2Flashcards.json had their
 * values written one key out of step, so `tags` held the frequency rank — the
 * number 400 — and a helper that called `.includes` on it threw. That helper
 * runs inside a `.some()` over every card of a theme, so one malformed field
 * took down a whole deck: A2 / a2-chapter-10-reasons-connectors would not open
 * at all, and nothing anywhere reported it. 277 other themes were fine, which
 * is exactly why it went unnoticed.
 *
 * Nothing else in the pipeline validates card shape. The content database
 * build would have caught it, but it is a separate step that can go unrun.
 */

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/**
 * These walk every level of every theme, which pulls in each lazily-loaded deck
 * module. That is the point — a deck nobody loads is a deck nobody checks — but
 * it runs past vitest's five-second default when the whole suite is in flight.
 */
const WALK_TIMEOUT = 30_000;

describe('every deck the picker offers', () => {
  it('serves its cards without throwing', async () => {
    const broken: string[] = [];
    let served = 0;

    for (const level of LEVELS) {
      for (const theme of await getStaticThemesForLevel(level)) {
        try {
          await getStaticFlashcardsForTheme(theme, level);
          served += 1;
        } catch (e) {
          broken.push(`${level} / ${theme}: ${(e as Error).message}`);
        }
      }
    }

    expect(broken).toEqual([]);
    // A floor, so a theme quietly disappearing is also a failure.
    expect(served).toBeGreaterThan(250);
  }, WALK_TIMEOUT);

  it('gives every card a tags array, or none at all', async () => {
    /**
     * The shape that broke. A string would not have thrown — strings have
     * .includes — so it would have silently matched nothing instead, which is
     * the harder bug to find. Both are caught here.
     */
    const wrong: string[] = [];
    for (const level of LEVELS) {
      for (const theme of await getStaticThemesForLevel(level)) {
        for (const card of await getStaticFlashcardsForTheme(theme, level)) {
          if (card.tags !== undefined && !Array.isArray(card.tags)) {
            wrong.push(`${card.id}: tags is ${typeof card.tags}`);
          }
        }
      }
    }
    expect(wrong).toEqual([]);
 }, WALK_TIMEOUT);

  it('never puts a sentence where a word class belongs', async () => {
    /**
     * The same three cards also had "Ich kann schwimmen. (ability)" as their
     * part of speech and "I can swim." as their article, because the shift ran
     * through the whole object. A part of speech is one word; anything with a
     * space in it means the columns have slipped again.
     */
    const suspicious: string[] = [];
    for (const level of LEVELS) {
      for (const theme of await getStaticThemesForLevel(level)) {
        for (const card of await getStaticFlashcardsForTheme(theme, level)) {
          if (card.partOfSpeech && / /.test(card.partOfSpeech) && card.partOfSpeech.length > 20) {
            suspicious.push(`${card.id}: partOfSpeech "${card.partOfSpeech}"`);
          }
          if (card.article && !['der', 'die', 'das'].includes(card.article)) {
            suspicious.push(`${card.id}: article "${card.article}"`);
          }
        }
      }
    }
    expect(suspicious).toEqual([]);
 }, WALK_TIMEOUT);

  it('gives every card a word and a translation', async () => {
    const empty: string[] = [];
    for (const level of LEVELS) {
      for (const theme of await getStaticThemesForLevel(level)) {
        for (const card of await getStaticFlashcardsForTheme(theme, level)) {
          if (!card.word?.trim()) empty.push(`${card.id}: no word`);
          else if (!card.translation?.trim()) empty.push(`${card.id}: no translation`);
        }
      }
    }
    expect(empty).toEqual([]);
 }, WALK_TIMEOUT);
});
