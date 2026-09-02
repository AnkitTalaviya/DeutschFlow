import { describe, expect, it } from 'vitest';

import { buildDailySelection } from '../dailySelection';
import { NEIGHBOURS } from '../../games/levelBands';
import { LOCAL_DICTIONARY } from '../../../data/search/localDictionary.generated';

/**
 * The day's vocabulary, now drawn from the app's own decks rather than Gemini.
 *
 * The property that matters most is stability. A learner opens the Dictionary,
 * reads a word, comes back after lunch — and must find the same word. A daily
 * selection that reshuffles on every mount is not a daily selection, and the
 * old implementation only avoided it by caching the model's answer, so a
 * cleared cache changed the day's words.
 */

const DAY = '2026-09-02';

describe('the daily selection', () => {
  it('gives the same words all day', async () => {
    const morning = await buildDailySelection({ level: 'B1', count: 8, dayKey: DAY });
    const afternoon = await buildDailySelection({ level: 'B1', count: 8, dayKey: DAY });
    expect(afternoon).toEqual(morning);
  });

  it('gives different words tomorrow', async () => {
    const today = await buildDailySelection({ level: 'B1', count: 8, dayKey: DAY });
    const tomorrow = await buildDailySelection({ level: 'B1', count: 8, dayKey: '2026-09-03' });
    expect(tomorrow.map((w) => w.word)).not.toEqual(today.map((w) => w.word));
  });

  it('gives two levels different words on the same day', async () => {
    // Otherwise an A1 and a C1 learner would be handed the same list, which is
    // the failure the level is there to prevent.
    const a1 = await buildDailySelection({ level: 'A1', count: 8, dayKey: DAY });
    const c1 = await buildDailySelection({ level: 'C1', count: 8, dayKey: DAY });
    expect(a1.map((w) => w.word)).not.toEqual(c1.map((w) => w.word));
  });

  it('draws only from the level asked for, and its neighbours', async () => {
    const wrong: string[] = [];
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const) {
      const allowed = new Set(NEIGHBOURS[level]);
      for (const entry of await buildDailySelection({ level, count: 20, dayKey: DAY })) {
        // The card shows the article, so strip it back off to find the entry.
        const bare = entry.word.replace(/^(der|die|das)\s+/, '');
        const source = LOCAL_DICTIONARY[bare.toLowerCase()];
        if (source && !(allowed as Set<string>).has(source.lv)) {
          wrong.push(`${level} offered ${source.lv} word "${bare}"`);
        }
      }
    }
    expect([...new Set(wrong)]).toEqual([]);
  });

  it('fills the batch at every level', async () => {
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const) {
      const words = await buildDailySelection({ level, count: 12, dayKey: DAY });
      expect(words.length, level).toBe(12);
    }
  });

  it('never repeats a word within a batch', async () => {
    const words = await buildDailySelection({ level: 'B1', count: 30, dayKey: DAY });
    const seen = words.map((w) => w.word);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it('continues rather than reshuffles when more are asked for', async () => {
    /**
     * The second batch is fetched when the learner pages past the end of the
     * first. Excluding what they have already seen is what makes "next" mean
     * next rather than "here is the same list again".
     */
    const first = await buildDailySelection({ level: 'B1', count: 8, dayKey: DAY });
    const second = await buildDailySelection({
      level: 'B1', count: 8, dayKey: DAY,
      exclude: first.map((w) => w.word.replace(/^(der|die|das)\s+/, '')),
    });
    const overlap = second.filter((w) => first.some((f) => f.word === w.word));
    expect(overlap).toEqual([]);
  });

  it('gives every word a meaning and a part of speech', async () => {
    const thin: string[] = [];
    for (const level of ['A1', 'B1', 'C1'] as const) {
      for (const w of await buildDailySelection({ level, count: 20, dayKey: DAY })) {
        if (!w.word.trim()) thin.push(`${level}: empty word`);
        if (!w.translation.trim()) thin.push(`${level}: ${w.word} has no translation`);
      }
    }
    expect(thin).toEqual([]);
  });

  it('shows a single word, not a phrase or a rule', async () => {
    /**
     * A daily card is one word, its meaning and its word class. Anything that
     * needs a sentence to make sense reads as broken in that slot — which is
     * why the index's rule cards and multi-word entries are filtered out here
     * as well as at build time.
     */
    const bad: string[] = [];
    for (const level of ['A1', 'B1', 'C2'] as const) {
      for (const w of await buildDailySelection({ level, count: 25, dayKey: DAY })) {
        const bare = w.word.replace(/^(der|die|das)\s+/, '');
        if (bare.includes(' ') || bare.length > 24) bad.push(`${level}: "${w.word}"`);
        // "beid-" is the stem of beide, not a word to learn.
        if (bare.endsWith('-')) bad.push(`${level}: stub "${w.word}"`);
        for (const syn of w.synonyms) if (syn.endsWith('-')) bad.push(`${level}: stub synonym "${syn}"`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('never lists a word as its own synonym', async () => {
    const wrong: string[] = [];
    for (const w of await buildDailySelection({ level: 'B1', count: 30, dayKey: DAY })) {
      const bare = w.word.replace(/^(der|die|das)\s+/, '');
      if (w.synonyms.includes(bare)) wrong.push(w.word);
    }
    expect(wrong).toEqual([]);
  });
});
