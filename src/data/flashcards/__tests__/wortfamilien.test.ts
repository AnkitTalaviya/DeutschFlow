import { describe, expect, it } from 'vitest';

import deck from '../topicwise/topic_wortfamilien.json';

/**
 * The Wortfamilien deck teaches a rule, so the cards have to obey it. A card
 * filed under "-ung" whose noun is der, or whose noun does not actually end in
 * -ung, teaches the learner the opposite of the pattern the family claims.
 *
 * These checks are content checks, not shape checks: they read the German and
 * verify the derivation really holds.
 */

type Card = {
  id: string;
  german: string;
  english: string;
  level: string;
  tags: string[];
  example1: { german: string; english: string };
  example2?: { german: string; english: string };
};

const cards = deck.flashcards as Card[];
const family = (c: Card) => c.tags[1];
const isRule = (c: Card) => c.tags.includes('regel');
const pairs = cards.filter((c) => !isRule(c));

/** "leisten -> die Leistung" split into its two halves. */
function split(c: Card): { verb: string; article: string; noun: string } {
  const [verb, right] = c.german.split(' → ');
  const [article, ...rest] = right.split(' ');
  return { verb: verb.trim(), article, noun: rest.join(' ') };
}

const ARTICLE_OF_FAMILY: Record<string, string> = {
  ung: 'die', er: 'der', null: 'der', e: 'die', t: 'die', inf: 'das', ion: 'die',
};

/** -nis is the one mixed family, which is exactly why it needs naming. */
const NIS_FEMININE = new Set(['Erlaubnis', 'Kenntnis', 'Erkenntnis']);

const ENDING_OF_FAMILY: Record<string, string> = {
  ung: 'ung', er: 'er', e: 'e', t: 't', nis: 'nis', ion: 'ion',
};

describe('Wortfamilien deck', () => {
  it('opens every family with its rule card', () => {
    const seen = new Set<string>();
    for (const c of cards) {
      const f = family(c);
      if (!seen.has(f)) {
        expect(isRule(c), `family ${f} does not start with its rule card`).toBe(true);
        seen.add(f);
      }
    }
    expect(seen.size).toBe(8);
  });

  it('keeps each family contiguous, so the pattern is visible while scrolling', () => {
    const order = cards.map(family);
    const firstSeen = [...new Set(order)];
    expect(order.join(',')).toBe(
      firstSeen.map((f) => order.filter((x) => x === f).join(',')).join(','),
    );
  });

  it('gives every pair card the article its family promises', () => {
    const wrong: string[] = [];
    for (const c of pairs) {
      const { article, noun } = split(c);
      const f = family(c);
      const want = f === 'nis' ? (NIS_FEMININE.has(noun) ? 'die' : 'das') : ARTICLE_OF_FAMILY[f];
      if (article !== want) wrong.push(`${c.id}: ${article} ${noun} (family ${f} wants ${want})`);
    }
    expect(wrong).toEqual([]);
  });

  it('builds a noun that really carries the family ending', () => {
    const wrong: string[] = [];
    for (const c of pairs) {
      const { verb, noun } = split(c);
      const f = family(c);
      if (f === 'inf') {
        const bare = verb.replace('sich ', '');
        const expected = bare[0].toUpperCase() + bare.slice(1);
        if (noun !== expected) wrong.push(`${c.id}: ${noun} is not the infinitive ${bare}`);
      } else if (f === 'null') {
        for (const suffix of ['ung', 'ion', 'nis']) {
          if (noun.endsWith(suffix)) wrong.push(`${c.id}: ${noun} belongs in the -${suffix} family`);
        }
      } else if (!noun.endsWith(ENDING_OF_FAMILY[f])) {
        wrong.push(`${c.id}: ${noun} does not end in -${ENDING_OF_FAMILY[f]}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('shows the noun at work in its own example', () => {
    const missing: string[] = [];
    for (const c of pairs) {
      const { noun } = split(c);
      expect(c.example2, `${c.id} has no noun example`).toBeDefined();
      if (!c.example2!.german.includes(noun)) missing.push(`${c.id}: "${noun}" absent from example2`);
    }
    expect(missing).toEqual([]);
  });

  it('shows the verb at work in its own example', () => {
    /**
     * Strong verbs whose present stem is unrecognisable from the infinitive:
     * sehen/sieht, wissen/weiss. A stem match cannot reach them, and rewriting
     * the sentences to suit the test would make them worse German.
     */
    const STEM_CHANGERS = new Set(['sehen', 'wissen']);
    const SEPARABLE = ['zusammen', 'zurueck', 'wieder', 'statt', 'durch', 'unter', 'fest', 'frei',
      'teil', 'nach', 'her', 'hin', 'weg', 'bei', 'los', 'ein', 'aus', 'auf', 'mit', 'vor', 'an', 'ab', 'zu', 'um'];
    const flat = (s: string) =>
      s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');

    const missing: string[] = [];
    for (const c of pairs) {
      const { verb } = split(c);
      if (STEM_CHANGERS.has(verb)) continue;
      let base = flat(verb.replace('sich ', ''));
      for (const p of SEPARABLE) {
        if (base.startsWith(p) && base.length - p.length >= 4) { base = base.slice(p.length); break; }
      }
      const stem = base.replace(/e?n$/, '').slice(0, 3);
      if (!flat(c.example1.german).includes(stem)) {
        missing.push(`${c.id}: "${verb}" (stem ${stem}) absent from example1`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('never teaches the same noun twice', () => {
    const nouns = pairs.map((c) => split(c).noun);
    const dupes = nouns.filter((n, i) => nouns.indexOf(n) !== i);
    expect([...new Set(dupes)]).toEqual([]);
  });

  it('names an English gloss for both halves of every pair', () => {
    for (const c of pairs) {
      expect(c.english, c.id).toContain('→');
    }
  });

  it('labels every card with a CEFR level', () => {
    const levels = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    for (const c of cards) expect(levels.has(c.level), `${c.id}: ${c.level}`).toBe(true);
  });
});
