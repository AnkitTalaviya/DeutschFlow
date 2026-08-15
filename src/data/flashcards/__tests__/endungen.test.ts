import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { FLASHCARD_THEMES } from '../../themes';
import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * The three Endungen decks teach one idea: the ending of a German noun usually
 * tells you its article. That only works if the decks are literally true — a
 * single misfiled word ("das Museum" in the die deck) teaches the opposite of
 * the rule, and would be almost invisible in a 257-card set.
 *
 * So the tests here are content tests, not plumbing tests:
 *   · every card in a deck carries that deck's article
 *   · every word actually ends in the ending its family claims
 *   · families stay contiguous, because deck order IS the teaching order —
 *     the same promise as the Vorsilben deck
 *   · no word appears in two decks, since a noun has exactly one gender
 *
 * The last one is deliberately narrower than the app-wide rule that repeats
 * across decks are fine. Repetition elsewhere is intentional; the same headword
 * in two of THESE decks is a contradiction.
 */

const DIR = join(process.cwd(), 'src/data/flashcards/topicwise');

interface Card {
  id: string;
  german: string;
  english: string;
  gender?: string;
  plural?: string;
  level?: string;
  partOfSpeech?: string;
  tags?: string[];
  example1?: { german: string; english: string };
}

interface Deck {
  topicId: string;
  theme: string;
  flashcards: Card[];
}

const ARTICLES = ['der', 'die', 'das'] as const;
type Article = (typeof ARTICLES)[number];

const decks: Record<Article, Deck> = {
  der: JSON.parse(readFileSync(join(DIR, 'topic_endungen_der.json'), 'utf-8')),
  die: JSON.parse(readFileSync(join(DIR, 'topic_endungen_die.json'), 'utf-8')),
  das: JSON.parse(readFileSync(join(DIR, 'topic_endungen_das.json'), 'utf-8')),
};

/**
 * What each family's words must actually end in. Three families teach a rule
 * that is not an ending at all — Ge- is a prefix, the calendar/weather group is
 * a meaning, and a nominalised infinitive is a whole word form — so they are
 * exempt from the ending check and listed here as null on purpose, rather than
 * silently missing.
 */
const FAMILY_ENDINGS: Record<string, string[] | null> = {
  // die
  ung: ['ung'], heit: ['heit'], keit: ['keit'], schaft: ['schaft'], ion: ['ion'],
  taet: ['tät'], ie: ['ie'], ik: ['ik'], ur: ['ur'], anz: ['anz', 'enz'],
  ei: ['ei'], in: ['in'], e: ['e'],
  // der
  er: ['er'], ling: ['ling'], ismus: ['ismus'], ant: ['ant', 'ent'], or: ['or'],
  eur: ['eur'], ich: ['ich', 'ig'], us: ['us'], zeit: null,
  // das
  chen: ['chen'], lein: ['lein'], ment: ['ment'], um: ['um'], tum: ['tum'],
  nis: ['nis'], ma: ['ma'], ge: null, verb: null, o: ['o'],
};

const familyOf = (card: Card) => card.id.split('-')[2];
const isRule = (card: Card) => (card.tags ?? []).includes('regel');

describe.each(ARTICLES)('the Endungen deck for "%s"', (article) => {
  const deck = decks[article];
  const file = `topic_endungen_${article}.json`;

  it('is reachable from the theme dropdown', () => {
    expect(FLASHCARD_THEMES.map((t) => t.label)).toContain(deck.theme);
  });

  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === file);
    expect(entry).toBeTruthy();
    expect(entry!.theme).toBe(deck.theme);
    expect(entry!.count).toBe(deck.flashcards.length);
  });

  it('gives every single card this deck\'s article', () => {
    // The whole premise. One wrong gender here and the deck argues against
    // itself, and the card would also render in the wrong colour.
    const wrong = deck.flashcards.filter((c) => c.gender !== article);
    expect(wrong.map((c) => `${c.id}: ${c.german} → ${c.gender || '(none)'}`)).toEqual([]);
  });

  it('opens every family with exactly one rule card', () => {
    const families = [...new Set(deck.flashcards.map(familyOf))];
    for (const fam of families) {
      const cards = deck.flashcards.filter((c) => familyOf(c) === fam);
      const rules = cards.filter(isRule);
      expect(`${fam}: ${rules.length} rule(s)`).toBe(`${fam}: 1 rule(s)`);
      expect(`${fam}: rule first = ${isRule(cards[0])}`).toBe(`${fam}: rule first = true`);
    }
  });

  it('keeps each family contiguous, because deck order is the teaching order', () => {
    // A learner going through in deck order should meet -ung ten times in a
    // row, then -heit eight times. Interleaving would destroy the point.
    const seen: string[] = [];
    for (const card of deck.flashcards) {
      const fam = familyOf(card);
      if (seen[seen.length - 1] !== fam) seen.push(fam);
    }
    expect(seen.length).toBe(new Set(seen).size);
  });

  it('only puts a word in a family whose ending it really has', () => {
    const misfiled: string[] = [];
    for (const card of deck.flashcards) {
      if (isRule(card)) continue;
      const endings = FAMILY_ENDINGS[familyOf(card)];
      if (endings === null) continue;
      expect(endings, `unknown family ${familyOf(card)}`).toBeTruthy();
      const word = card.german.toLocaleLowerCase('de-DE');
      if (!endings!.some((e) => word.endsWith(e))) {
        misfiled.push(`${card.id}: ${card.german} is not -${endings!.join(' / -')}`);
      }
    }
    expect(misfiled).toEqual([]);
  });

  it('states the rule and shows examples on every rule card', () => {
    for (const card of deck.flashcards.filter(isRule)) {
      expect(card.english.startsWith('RULE'), card.id).toBe(true);
      expect(card.english.length, card.id).toBeGreaterThan(60);
      expect(card.example1?.german, card.id).toBeTruthy();
    }
  });

  it('gives every word card a translation, a sentence and a level', () => {
    for (const card of deck.flashcards) {
      expect(card.english.trim(), card.id).toBeTruthy();
      expect(card.example1?.german.trim(), card.id).toBeTruthy();
      expect(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], card.id).toContain(card.level);
    }
  });

  it('has unique ids and no repeated front', () => {
    const ids = deck.flashcards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const fronts = deck.flashcards.map((c) => c.german);
    expect(new Set(fronts).size).toBe(fronts.length);
  });

  it('uses the example sentence to show the word in its own gender', () => {
    // Rule cards list several words, so they are exempt; every word card should
    // demonstrate the noun rather than merely mention something else.
    const silent = deck.flashcards
      .filter((c) => !isRule(c))
      .filter((c) => !c.example1!.german.toLocaleLowerCase('de-DE').includes(
        c.german.toLocaleLowerCase('de-DE').slice(0, Math.max(4, c.german.length - 3)),
      ));
    expect(silent.map((c) => `${c.id}: ${c.german} — ${c.example1!.german}`)).toEqual([]);
  });
});

describe('the three Endungen decks together', () => {
  const all = ARTICLES.flatMap((a) => decks[a].flashcards.map((c) => ({ ...c, article: a })));

  it('never claims two different articles for the same noun', () => {
    const byWord = new Map<string, string[]>();
    for (const card of all) {
      const key = card.german.toLocaleLowerCase('de-DE');
      byWord.set(key, [...(byWord.get(key) ?? []), `${card.article} ${card.german}`]);
    }
    const clashes = [...byWord.values()].filter((v) => v.length > 1);
    expect(clashes.map((v) => v.join(' vs '))).toEqual([]);
  });

  it('covers every family listed in the ending table, and no others', () => {
    const used = new Set(all.map(familyOf));
    expect([...used].sort()).toEqual(Object.keys(FAMILY_ENDINGS).sort());
  });

  it('spans the levels it advertises', () => {
    const levels = new Set(all.map((c) => c.level));
    for (const level of ['A1', 'A2', 'B1', 'B2']) {
      expect(`${level}: ${levels.has(level)}`).toBe(`${level}: true`);
    }
  });
});
