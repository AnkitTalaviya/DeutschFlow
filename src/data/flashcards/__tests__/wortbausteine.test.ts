import { describe, expect, it } from 'vitest';

import deck from '../topicwise/topic_wortbausteine.json';

/**
 * This deck teaches what an ending DOES, so every card has to be a working
 * transformation: something goes in on the left, something comes out on the
 * right, and the thing that comes out really carries the ending its family
 * claims. A card that fails that teaches the opposite of its own rule card.
 */

type Card = {
  id: string;
  german: string;
  english: string;
  level: string;
  tags: string[];
  example1: { german: string; english: string };
};

const cards = deck.flashcards as Card[];
const family = (c: Card) => c.tags[1];
const isRule = (c: Card) => c.tags.includes('regelkarte');
const pairs = cards.filter((c) => !isRule(c));

/** What the output of each family must end in (or start with, for Ge-). */
const ENDING: Record<string, string> = {
  ung: 'ung', heit: 'heit', keit: 'keit', schaft: 'schaft', nis: 'nis',
  er: 'er', in: 'in', ei: 'ei', tum: 'tum', ismus: 'ismus',
};

describe('Wortbausteine deck', () => {
  it('opens every family with its rule card', () => {
    const seen = new Set<string>();
    for (const c of cards) {
      const f = family(c);
      if (!seen.has(f)) {
        expect(isRule(c), `family ${f} does not start with its rule card`).toBe(true);
        seen.add(f);
      }
    }
    expect(seen.size).toBe(13);
  });

  it('keeps each family contiguous', () => {
    const order = cards.map(family);
    const firstSeen = [...new Set(order)];
    expect(order.join(',')).toBe(
      firstSeen.map((f) => order.filter((x) => x === f).join(',')).join(','),
    );
  });

  it('states the ending job on every rule card', () => {
    for (const c of cards.filter(isRule)) {
      expect(c.english.startsWith('JOB'), `${c.id} does not state its job`).toBe(true);
      expect(c.english.length).toBeGreaterThan(60);
    }
  });

  it('writes every pair card as a real transformation', () => {
    for (const c of pairs) {
      expect(c.german, c.id).toContain(' → ');
      const [from, to] = c.german.split(' → ');
      expect(from.trim().length, c.id).toBeGreaterThan(0);
      expect(to.trim().length, c.id).toBeGreaterThan(0);
      expect(from.trim(), `${c.id} transforms a word into itself`).not.toBe(to.trim());
    }
  });

  it('produces a word that really carries its family ending', () => {
    const wrong: string[] = [];
    for (const c of pairs) {
      const f = family(c);
      const out = c.german.split(' → ')[1].trim().replace(/^(der|die|das) /, '');
      if (f === 'ge') {
        if (!out.startsWith('Ge')) wrong.push(`${c.id}: ${out} does not start with Ge-`);
      } else if (f === 'chen') {
        if (!out.endsWith('chen') && !out.endsWith('lein')) {
          wrong.push(`${c.id}: ${out} is neither -chen nor -lein`);
        }
      } else if (f === 'adj') {
        // adjective-forming endings: the output must be lower case, i.e. not a noun
        if (out[0] !== out[0].toLowerCase()) wrong.push(`${c.id}: ${out} is capitalised, so it is not an adjective`);
      } else if (!out.endsWith(ENDING[f])) {
        wrong.push(`${c.id}: ${out} does not end in -${ENDING[f]}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('gives every noun family an article, and the adjective family none', () => {
    const wrong: string[] = [];
    for (const c of pairs) {
      const out = c.german.split(' → ')[1].trim();
      const hasArticle = /^(der|die|das) /.test(out);
      if (family(c) === 'adj') {
        if (hasArticle) wrong.push(`${c.id}: adjective ${out} should not carry an article`);
      } else if (!hasArticle) {
        wrong.push(`${c.id}: ${out} has no article`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('shows the arithmetic in every pair card example', () => {
    for (const c of pairs) {
      expect(c.example1.german, c.id).toContain('+');
      expect(c.example1.english.length, c.id).toBeGreaterThan(10);
    }
  });

  it('keeps -chen and -lein neuter, which is the whole point of that family', () => {
    for (const c of pairs.filter((x) => family(x) === 'chen')) {
      expect(c.german, `${c.id} breaks the -chen rule`).toContain('→ das ');
    }
  });

  it('labels every card with a CEFR level', () => {
    const levels = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    for (const c of cards) expect(levels.has(c.level), `${c.id}: ${c.level}`).toBe(true);
  });
});
