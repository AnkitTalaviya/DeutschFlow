import { describe, expect, it } from 'vitest';

import { getStaticFlashcards, getStaticFlashcardsForTheme } from '../staticDecks';
import { TOPICWISE_DECKS } from '../topicwise/index';

/**
 * Two things a curated deck depends on, neither of which the type system can see.
 *
 * The theme picker defaults to deck order because the order is authored: the
 * Endungen and Wortfamilien decks open each family with a rule card and then
 * list its words. Both of these used to break silently.
 *
 *   · Gathering a theme across levels returned it grouped by CEFR level, so the
 *     authored order survived only in single-level decks — 44 of the 64 topic
 *     decks span more than one level.
 *   · Filtering a theme to one level dropped every rule card belonging to a
 *     different level, leaving families as bare word lists with no rule.
 */

type Deck = { topicId: string; theme: string; flashcards: { id: string; level?: string; tags?: string[] }[] };
const decks = TOPICWISE_DECKS as unknown as Deck[];

// Not 'regel': the auto-verkehr deck uses that as a topic tag for real
// traffic rules (rechts vor links), and keying off it would inject that
// deck's C1 cards into every level.
const RULE_TAG = 'regelkarte';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

describe('curated deck order', () => {
  it('has decks that actually span several levels, or these tests prove nothing', () => {
    const multi = decks.filter((d) => new Set(d.flashcards.map((c) => c.level)).size > 1);
    expect(multi.length).toBeGreaterThan(20);
  });

  it('hands back every deck in the order it was authored', async () => {
    const broken: string[] = [];
    for (const deck of decks) {
      const authored = deck.flashcards.map((c) => c.id);
      const runtime = (await getStaticFlashcardsForTheme(deck.theme)).map((c) => c.id);
      if (authored.join(',') !== runtime.join(',')) broken.push(deck.topicId);
    }
    expect(broken).toEqual([]);
  });
});

describe('rule cards under a level filter', () => {
  const patternDecks = decks.filter((d) => d.flashcards.some((c) => c.tags?.includes(RULE_TAG)));

  it('finds the pattern decks', () => {
    // The four Endungen decks plus Wortfamilien.
    expect(patternDecks.length).toBeGreaterThanOrEqual(5);
  });

  it('keeps every rule card at every level the theme appears in', async () => {
    const missing: string[] = [];
    for (const deck of patternDecks) {
      const expected = deck.flashcards.filter((c) => c.tags?.includes(RULE_TAG)).map((c) => c.id);
      for (const level of LEVELS) {
        const cards = await getStaticFlashcards(level, deck.theme);
        if (cards.length === 0) continue; // theme absent at this level
        const present = new Set(cards.filter((c) => c.tags.includes(RULE_TAG)).map((c) => c.id));
        const gone = expected.filter((id) => !present.has(id));
        if (gone.length) missing.push(`${deck.topicId} @ ${level}: ${gone.length} rule cards dropped`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('still opens each family with its rule, not with a word', async () => {
    for (const deck of patternDecks) {
      for (const level of ['A1', 'B2']) {
        const cards = await getStaticFlashcards(level, deck.theme);
        if (cards.length === 0) continue;
        expect(`${deck.topicId} @ ${level}: ${cards[0].tags.includes(RULE_TAG)}`)
          .toBe(`${deck.topicId} @ ${level}: true`);
      }
    }
  });

  it('leaves a level with no cards empty rather than rule-cards-only', async () => {
    const wf = decks.find((d) => d.topicId === 'wortfamilien')!;
    expect(wf.flashcards.some((c) => c.level === 'C2')).toBe(false);
    expect(await getStaticFlashcards('C2', wf.theme)).toEqual([]);
  });

  it('leaves decks without rule cards exactly as they were', async () => {
    // Chapter and letter decks carry no rule cards, so a level filter must
    // still return that level and nothing else.
    const cards = await getStaticFlashcards('B1', 'Chapter 3 · Living & Homes');
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((c) => c.level === 'B1')).toBe(true);
  });
});
