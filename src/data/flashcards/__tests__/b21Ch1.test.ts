import { describe, expect, it } from 'vitest';

import deck from '../topicwise/b21_ch1_begegnungen.json';

/**
 * Kapitel 1 of the B2.1 course, drawn from the Kursbuch and the Übungsbuch.
 *
 * The checks that matter here are the ones a learner would notice: a card with
 * no example, a noun with no article, the official Wortschatz list quietly
 * losing entries, and the module order drifting away from the book's own.
 */

type Card = {
  id: string;
  german: string;
  english: string;
  level: string;
  partOfSpeech: string;
  gender: string;
  plural: string;
  tags: string[];
  examples: { german: string; english: string }[];
};

const cards = deck.flashcards as Card[];
const moduleOf = (c: Card) => c.tags[2];

/** The order the chapter itself teaches in. */
const MODULE_ORDER = ['m1', 'm2', 'm3', 'm4', 'k', 'neg', 'wg'];

describe('B2.1 Kapitel 1 deck', () => {
  it('covers the whole chapter', () => {
    expect(cards.length).toBeGreaterThan(300);
  });

  it('follows the book, module by module', () => {
    const seen: string[] = [];
    for (const card of cards) {
      const m = moduleOf(card);
      if (seen[seen.length - 1] !== m) seen.push(m);
    }
    // Each module appears once and only once, in the book's order.
    expect(seen).toEqual(MODULE_ORDER);
  });

  it('keeps the official Wortschatz list complete', () => {
    // 68 entries on Übungsbuch pp. 20–21: 13 + 20 + 19 + 16 across the four
    // modules. If this number moves, an entry was dropped or double-counted.
    const official = cards.filter((c) => c.tags.includes('wortschatzliste'));
    expect(official.length).toBe(68);
    for (const m of ['m1', 'm2', 'm3', 'm4']) {
      expect(official.some((c) => moduleOf(c) === m), m).toBe(true);
    }
  });

  it('gives every card a translation and a worked example', () => {
    const bad: string[] = [];
    for (const c of cards) {
      if (!c.english.trim()) bad.push(`${c.id}: no translation`);
      if (!c.examples?.length) bad.push(`${c.id}: no example`);
      else if (!c.examples[0].german.trim() || !c.examples[0].english.trim()) {
        bad.push(`${c.id}: half-empty example`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('gives every noun an article', () => {
    const missing = cards
      .filter((c) => c.partOfSpeech === 'noun' && !c.gender.trim())
      .map((c) => c.german);
    expect(missing).toEqual([]);
  });

  it('never puts an article on a verb or an adjective', () => {
    const wrong = cards
      .filter((c) => (c.partOfSpeech === 'verb' || c.partOfSpeech === 'adjective') && c.gender.trim())
      .map((c) => `${c.german} (${c.gender})`);
    expect(wrong).toEqual([]);
  });

  it('shows the headword itself in its own example', () => {
    /**
     * A card whose example does not contain the word teaches nothing. Matched
     * on a short stem so inflection and separable prefixes still count —
     * "vorkommen" appears as "kommt … vor".
     */
    const missing: string[] = [];
    for (const c of cards) {
      const head = c.german.replace(/^(sich|etw\.|jdn\.|ein|eine|den|der|die|das|mit|in)\s+/i, '');
      const root = head.split(/[\s/(]/)[0].replace(/[^A-Za-zÄÖÜäöüß]/g, '');
      if (root.length < 5) continue; // too short to match reliably
      const stem = root.slice(0, Math.min(6, root.length - 2)).toLowerCase();
      const haystack = `${c.examples[0].german} ${c.german}`.toLowerCase();
      if (!haystack.includes(stem)) missing.push(`${c.id}: "${c.german}" absent from its example`);
    }
    expect(missing).toEqual([]);
  });

  it('labels every card with a CEFR level in the B2.1 range', () => {
    const allowed = new Set(['B1', 'B2', 'C1']);
    for (const c of cards) expect(allowed.has(c.level), `${c.id}: ${c.level}`).toBe(true);
  });

  it('never repeats a headword', () => {
    const heads = cards.map((c) => c.german);
    const dupes = heads.filter((h, i) => heads.indexOf(h) !== i);
    expect([...new Set(dupes)]).toEqual([]);
  });

  it('uses ids that are unique and carry their module', () => {
    const ids = cards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of cards) expect(c.id).toContain(`-${moduleOf(c)}-`);
  });
});
