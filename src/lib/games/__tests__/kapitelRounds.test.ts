import { describe, expect, it } from 'vitest';

import { buildSatzlueckeRound, scopedPool, isKapitelScope } from '../kapitelRounds';

/**
 * The invariant these tests exist for: one seed, one game.
 *
 * A challenge sends a friend a seed and compares two scores. If the two devices
 * build even slightly different rounds — a different word, a different set of
 * wrong answers, a different order — the comparison is meaningless and nothing
 * anywhere would report an error. Everything else here is secondary to that.
 */
describe('Satzlücke rounds', () => {
  it('gives two players the same round from one seed', () => {
    const a = buildSatzlueckeRound(12, 4242, 'B1');
    const b = buildSatzlueckeRound(12, 4242, 'B1');
    expect(a).toEqual(b);
  });

  it('gives the same wrong answers, not just the same right ones', () => {
    // "Stammgäste against three other Kapitel-1 nouns" is a different question
    // from "Stammgäste against three verbs", so the distractors have to be
    // seeded too or the two players are answering different questions.
    const a = buildSatzlueckeRound(8, 77, 'B2');
    const b = buildSatzlueckeRound(8, 77, 'B2');
    expect(a.map((q) => q.options)).toEqual(b.map((q) => q.options));
  });

  it('gives different seeds different rounds', () => {
    const a = buildSatzlueckeRound(12, 1, 'B1');
    const b = buildSatzlueckeRound(12, 2, 'B1');
    expect(a.map((q) => q.answer)).not.toEqual(b.map((q) => q.answer));
  });

  it('never asks the same sentence twice in one round', () => {
    const round = buildSatzlueckeRound(20, 999, 'B1');
    const gaps = round.map((q) => q.gapped);
    expect(new Set(gaps).size).toBe(gaps.length);
  });

  it('always offers four options with the answer among them', () => {
    const round = buildSatzlueckeRound(20, 31337, 'B1');
    for (const q of round) {
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.answer);
    }
  });

  it('never offers the same option twice in one question', () => {
    // A duplicated option is two correct answers or two identical wrong ones;
    // either way one tap is unfairly marked wrong.
    for (const seed of [1, 500, 12345, 98765]) {
      for (const q of buildSatzlueckeRound(20, seed, 'B1')) {
        expect(`${q.answer}: ${new Set(q.options).size}`).toBe(`${q.answer}: 4`);
      }
    }
  });

  it('shows a sentence with exactly one gap, and its translation', () => {
    for (const q of buildSatzlueckeRound(20, 8080, 'B2')) {
      expect(q.gapped.split('___')).toHaveLength(2);
      expect(q.gloss.trim().length).toBeGreaterThan(0);
    }
  });

  it('draws distractors from the same word class', () => {
    /**
     * The pedagogical point of the game. If the options are a noun, a verb and
     * two adjectives, the shape of the gap gives the answer away and the
     * sentence never gets read.
     */
    const round = buildSatzlueckeRound(20, 606, 'B1');
    const pool = scopedPool('all', 'B1');
    const classOf = (surface: string) =>
      new Set(pool.filter((w) => w.surface === surface).map((w) => w.pos));

    const mixed: string[] = [];
    for (const q of round) {
      const answerClasses = classOf(q.answer);
      for (const opt of q.options) {
        const optClasses = classOf(opt);
        // Some surface forms are genuinely shared across classes; the option is
        // fine as long as one of its readings matches the answer's class.
        if (![...optClasses].some((c) => answerClasses.has(c))) {
          mixed.push(`${q.answer} (${[...answerClasses]}) vs ${opt} (${[...optClasses]})`);
        }
      }
    }
    expect(mixed).toEqual([]);
  });

  it('keeps a chapter round inside its chapter', () => {
    for (const scope of ['k1', 'k2', 'k3'] as const) {
      const pool = scopedPool(scope, 'B1');
      expect(pool.length).toBeGreaterThan(40);
      expect(pool.every((w) => w.kapitel === scope)).toBe(true);
    }
  });

  it('gives a chapter scope a different round from the mixed one', () => {
    const mixed = buildSatzlueckeRound(12, 555, 'B1', 'all');
    const k1 = buildSatzlueckeRound(12, 555, 'B1', 'k1');
    expect(k1.map((q) => q.answer)).not.toEqual(mixed.map((q) => q.answer));
  });

  it('never shows a beginner the hardest words in the chapter', () => {
    /**
     * The chapter decks are B2.1, so they hold B1, B2 and C1 and nothing below.
     * The six levels map onto those three: the lower levels get the B1 end —
     * the words the chapter assumes you already know — and only the top levels
     * reach C1. A learner who picks A1 must never be handed C1 vocabulary.
     */
    for (const low of ['A1', 'A2'] as const) {
      const levels = new Set(scopedPool('all', low).map((w) => w.level));
      expect(`${low} has B1: ${levels.has('B1')}`).toBe(`${low} has B1: true`);
      expect(`${low} has C1: ${levels.has('C1')}`).toBe(`${low} has C1: false`);
    }
    expect(new Set(scopedPool('all', 'C1').map((w) => w.level)).has('C1')).toBe(true);
    expect(new Set(scopedPool('all', 'C2').map((w) => w.level)).has('C1')).toBe(true);
  });

  it('keeps the chapter when a level band would leave the round short', () => {
    // The learner chose the chapter; the band is the app's own subdivision, so
    // the band is what gives way. An empty round would be the worst outcome.
    for (const scope of ['k1', 'k2', 'k3'] as const) {
      for (const d of ['A2', 'B1', 'B2'] as const) {
        const pool = scopedPool(scope, d);
        expect(`${scope}/${d}: ${pool.every((w) => w.kapitel === scope)}`).toBe(`${scope}/${d}: true`);
        expect(pool.length).toBeGreaterThanOrEqual(12);
      }
    }
  });

  it('recognises a valid scope and rejects anything else', () => {
    expect(isKapitelScope('k2')).toBe(true);
    expect(isKapitelScope('all')).toBe(true);
    expect(isKapitelScope('k9')).toBe(false);
    expect(isKapitelScope(undefined)).toBe(false);
  });
});
