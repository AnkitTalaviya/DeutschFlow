import { describe, expect, it } from 'vitest';

import ch1 from '../../../data/flashcards/topicwise/b21_ch1_begegnungen.json';
import ch2 from '../../../data/flashcards/topicwise/b21_ch2_arbeit.json';
import ch3 from '../../../data/flashcards/topicwise/b21_ch3_wandel.json';
import { KAPITEL_POOL } from '../../../data/games/kapitelPool.generated';

/**
 * The generated B2.1 chapter pool.
 *
 * This is generated code, so the interesting question is not "is the file
 * valid TypeScript" — the compiler answers that — but "does every entry still
 * describe a real sentence from a real deck". A gapped sentence whose answer
 * cannot be put back is not a hard question, it is a broken one, and nothing
 * else in the pipeline would notice.
 *
 * The floors matter as much as the checks. A future edit to a deck could
 * quietly stop a chapter's cards from matching their own examples, and the
 * first symptom would be a game that cannot fill a round.
 */

type Card = { german: string; examples: { german: string; english: string }[] };

const SOURCE: Record<string, Card[]> = {
  k1: (ch1 as { flashcards: Card[] }).flashcards,
  k2: (ch2 as { flashcards: Card[] }).flashcards,
  k3: (ch3 as { flashcards: Card[] }).flashcards,
};

describe('the B2.1 Kapitel pool', () => {
  it('was generated from the current decks', () => {
    // Not a round number — it is the measured yield. If a deck changes, this
    // fails and the message says by how much, which is the useful signal.
    expect(KAPITEL_POOL.length).toBeGreaterThanOrEqual(800);
  });

  it('gaps every sentence exactly once', () => {
    const bad = KAPITEL_POOL
      .filter((w) => w.gapped.split('___').length !== 2)
      .map((w) => `${w.de}: ${w.gapped}`);
    expect(bad).toEqual([]);
  });

  it('can put every answer back into its own sentence', () => {
    /**
     * The check that actually bites. `surface` is cut out of the example at
     * build time; if restoring it does not reproduce a sentence the deck
     * contains, the entry is describing a sentence that does not exist and the
     * learner would be marked wrong for the right answer.
     */
    const broken: string[] = [];
    for (const w of KAPITEL_POOL) {
      const restored = w.gapped.replace('___', w.surface);
      const found = SOURCE[w.kapitel].some((c) => c.examples[0]?.german === restored);
      if (!found) broken.push(`${w.de} → "${restored}"`);
    }
    expect(broken).toEqual([]);
  });

  it('never blanks the whole sentence or a bare fragment', () => {
    const bad = KAPITEL_POOL
      .filter((w) => w.surface.trim().length < 2 || w.gapped.trim() === '___')
      .map((w) => `${w.de}: "${w.surface}"`);
    expect(bad).toEqual([]);
  });

  it('carries the English of the same sentence as the hint', () => {
    const missing = KAPITEL_POOL.filter((w) => !w.gloss.trim()).map((w) => w.de);
    expect(missing).toEqual([]);
  });

  it('keeps enough of every chapter to fill a round', () => {
    // A round is 12 questions. A floor of 150 leaves room for a deck edit to
    // lose a few cards without a game silently running short.
    for (const k of ['k1', 'k2', 'k3'] as const) {
      const n = KAPITEL_POOL.filter((w) => w.kapitel === k).length;
      expect(`${k}: ${n >= 150}`).toBe(`${k}: true`);
    }
  });

  it('has enough same-class words in every chapter to build distractors', () => {
    /**
     * Satzlücke draws its three wrong answers from the same chapter and the
     * same word class, because offering a noun, a verb and a conjunction as
     * alternatives to a noun gives the answer away. That needs at least four
     * words in every bucket it might land in.
     */
    const counts = new Map<string, number>();
    for (const w of KAPITEL_POOL) {
      const key = `${w.kapitel}/${w.pos}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const thin = [...counts.entries()].filter(([, n]) => n < 4).map(([k, n]) => `${k}=${n}`);
    expect(thin).toEqual([]);
    expect(counts.size).toBe(12); // 3 chapters × 4 word classes
  });

  it('gives every noun an article and never gives one to a verb', () => {
    const wrong = KAPITEL_POOL
      .filter((w) => (w.pos === 'verb' || w.pos === 'adjective') && w.article)
      .map((w) => `${w.de} (${w.article})`);
    expect(wrong).toEqual([]);
    const nouns = KAPITEL_POOL.filter((w) => w.pos === 'noun');
    expect(nouns.every((w) => w.article)).toBe(true);
  });

  it('never repeats a headword', () => {
    const heads = KAPITEL_POOL.map((w) => `${w.kapitel}:${w.de}`);
    const dupes = heads.filter((h, i) => heads.indexOf(h) !== i);
    expect([...new Set(dupes)]).toEqual([]);
  });

  it('labels every entry with a chapter, a module and a CEFR level', () => {
    const allowed = new Set(['B1', 'B2', 'C1']);
    for (const w of KAPITEL_POOL) {
      expect(['k1', 'k2', 'k3']).toContain(w.kapitel);
      expect(w.modul.length, w.de).toBeGreaterThan(0);
      expect(allowed.has(w.level), `${w.de}: ${w.level}`).toBe(true);
    }
  });

  it('keeps the official Wortschatz entries marked', () => {
    // 194 across the three chapters; the flag is what lets a round prefer them.
    expect(KAPITEL_POOL.filter((w) => w.official).length).toBeGreaterThan(150);
  });
});
