import { describe, expect, it } from 'vitest';

import ch1 from '../topicwise/b21_ch1_begegnungen.json';
import ch2 from '../topicwise/b21_ch2_arbeit.json';
import ch3 from '../topicwise/b21_ch3_wandel.json';

/**
 * The B2.1 course chapters, drawn from each Kursbuch and Übungsbuch pair.
 *
 * One suite for all of them, parametrised, so every chapter added later is held
 * to the same bar without the checks being written out again.
 *
 * The checks are the ones a learner would notice: a card with no example, a
 * noun with no article, the official Wortschatz list quietly losing entries,
 * the module order drifting away from the book's, and — the one that matters
 * most — a headword that never actually appears in its own example sentence.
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

type Chapter = {
  name: string;
  deck: { topicId: string; theme: string; flashcards: unknown[] };
  /** The order the chapter itself teaches in. */
  modules: string[];
  /** Entries on the official Wortschatz list, counted from the book. */
  official: number;
  /** Modules the official list is drawn from. */
  officialModules: string[];
};

const CHAPTERS: Chapter[] = [
  {
    name: 'Kapitel 1 — Begegnungen',
    deck: ch1 as never,
    modules: ['m1', 'm2', 'm3', 'm4', 'k', 'neg', 'wg'],
    official: 68,
    officialModules: ['m1', 'm2', 'm3', 'm4'],
  },
  {
    name: 'Kapitel 2 — An die Arbeit',
    deck: ch2 as never,
    modules: ['m1', 'm2', 'm3', 'm4', 'k', 'p', 'v', 'w'],
    official: 62,
    officialModules: ['m1', 'm2', 'm3', 'm4'],
  },
  {
    name: 'Kapitel 3 — Alles im Wandel',
    deck: ch3 as never,
    modules: ['m1', 'm2', 'm3', 'm4', 'k', 'p', 'v', 'w'],
    official: 64,
    officialModules: ['m1', 'm2', 'm3', 'm4'],
  },
];

/** Tag layout is ['b2.1', 'kapitel-n', module, partOfSpeech, …]. */
const moduleOf = (c: Card) => c.tags[2];

describe.each(CHAPTERS)('$name', ({ deck, modules, official, officialModules }) => {
  const cards = deck.flashcards as Card[];

  it('covers the whole chapter', () => {
    expect(cards.length).toBeGreaterThan(200);
  });

  it('carries a distinct name, not a repeat of another deck', () => {
    // "Chapter 1 · Time & Everyday Life" already exists; a second deck called
    // "Kapitel 1" would be indistinguishable in the picker.
    expect(deck.theme).not.toMatch(/^Chapter \d/);
    expect(deck.theme).not.toMatch(/Kapitel \d/);
    expect(deck.theme.length).toBeGreaterThan(10);
  });

  it('follows the book, module by module', () => {
    const seen: string[] = [];
    for (const card of cards) {
      const m = moduleOf(card);
      if (seen[seen.length - 1] !== m) seen.push(m);
    }
    // Each module appears once and only once, in the book's order.
    expect(seen).toEqual(modules);
  });

  it('keeps the official Wortschatz list complete', () => {
    const list = cards.filter((c) => c.tags.includes('wortschatzliste'));
    expect(list.length).toBe(official);
    for (const m of officialModules) {
      expect(list.some((c) => moduleOf(c) === m), m).toBe(true);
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

  it('shows the headword at work in its own example', () => {
    /**
     * The example is the only haystack. An earlier version of this check also
     * searched the headword itself, which meant it could never fail — every
     * word trivially contains its own stem. It found nothing until that was
     * removed, and then found a card whose example never used the word at all.
     *
     * Three things have to be forgiven, because they are German rather than
     * mistakes: the plural umlaut (Vorgang → Vorgänge), the hyphen inside a
     * compound (Start-up-Unternehmen), and the separable prefix that ends up
     * at the far end of the clause (darstellen → stellen … dar).
     *
     * Nothing else is forgiven. Where a strong verb hides its stem in the
     * participle (beworben, gezwungen), the example gets rewritten rather than
     * the check loosened — a learner reading it has exactly the same problem.
     */
    const flat = (s: string) => s
      .toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/-/g, '');

    const SEPARABLE = /^(dazu|zuruck|zusammen|wieder|unter|durch|statt|nach|uber|auf|aus|ein|mit|vor|her|hin|fest|frei|teil|weg|bei|los|dar|an|ab|um|zu)(?=[a-z]{4})/;

    /**
     * Strong verbs whose stem vowel changes in the form the example uses:
     * nehmen → nahm, sprechen → gesprochen, ziehen → gezogen. No prefix match
     * can reach those, and the examples are right as they stand — "Er nahm
     * mich mit" is exactly what a learner should see for mitnehmen. Listing
     * them is honest; loosening the check for everything would not be.
     */
    const VOWEL_CHANGERS = new Set(['mitnehmen', 'ansprechen', 'einziehen', 'zunehmen', 'abnehmen']);

    const missing: string[] = [];
    for (const c of cards) {
      if (VOWEL_CHANGERS.has(c.german)) continue;
      const head = c.german.replace(/^(sich|etw\.|jdn\.)\s+/i, '');
      const haystack = flat(c.examples[0].german);

      // A multi-word headword passes if ANY of its content words appears —
      // "ein neues Leben aufbauen" is carried by aufbauen, not by ein.
      const words = head.split(/[\s/(]+/).map((w) => flat(w).replace(/[^a-z]/g, ''));
      const found = words.some((root) => {
        // Short words (stur, Mut, Teig) get an exact match, which is stricter
        // than a stem and the only thing a three-letter root can support.
        if (root.length < 5) return root.length >= 3 && haystack.includes(root);
        if (haystack.includes(root.slice(0, Math.min(5, root.length - 2)))) return true;
        const bare = root.replace(SEPARABLE, '');
        return bare !== root && bare.length >= 4 && haystack.includes(bare.slice(0, 4));
      });
      if (!found) missing.push(`${c.id} "${c.german}" — ${c.examples[0].german}`);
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

describe('the B2.1 chapters as a set', () => {
  it('never gives two chapters the same name', () => {
    const names = CHAPTERS.map((c) => c.deck.theme);
    expect(new Set(names).size).toBe(names.length);
  });
});
