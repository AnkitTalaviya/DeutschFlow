import { describe, expect, it } from 'vitest';

import raw from '../../../data/flashcards/topicwise/topic_verb_praeposition.json';
import { REKTION_POOL, REKTION_PREPS } from '../../../data/games/rektionPool.generated';
import { buildPraepositionRound } from '../rektionRounds';

/**
 * Präpositionsjagd asks the one thing in German that cannot be reasoned out,
 * so the danger is not a question being hard — it is a question being unfair.
 *
 * Two ways that happens: the gapped sentence no longer matches the deck, or a
 * wrong answer is one a learner could defend. Both are checked here, because
 * neither would show up anywhere else.
 */

type Card = {
  partOfSpeech: string;
  example1?: { german: string };
  example2?: { german: string };
};
const CARDS = (raw as { flashcards: Card[] }).flashcards;

describe('the Rektion pool', () => {
  it('was generated from the current deck', () => {
    expect(REKTION_POOL.length).toBeGreaterThanOrEqual(70);
    expect(new Set(REKTION_POOL.map((q) => q.verb)).size).toBeGreaterThanOrEqual(45);
  });

  it('gaps every sentence exactly once', () => {
    const bad = REKTION_POOL
      .filter((q) => q.gapped.split('___').length !== 2)
      .map((q) => `${q.verb}: ${q.gapped}`);
    expect(bad).toEqual([]);
  });

  it('can put every preposition back into a sentence the deck contains', () => {
    /**
     * The check that bites. `surface` is cut out of a deck example at build
     * time; if restoring it does not reproduce a sentence the deck actually
     * has, the question is about a sentence nobody wrote.
     */
    const sentences = new Set<string>();
    for (const c of CARDS) {
      if (c.example1?.german) sentences.add(c.example1.german);
      if (c.example2?.german) sentences.add(c.example2.german);
    }
    const broken = REKTION_POOL
      .filter((q) => !sentences.has(q.gapped.replace('___', q.surface)))
      .map((q) => `${q.verb} → "${q.gapped.replace('___', q.surface)}"`);
    expect(broken).toEqual([]);
  });

  it('names a case and a verb for every pair', () => {
    for (const q of REKTION_POOL) {
      expect(['AKK', 'DAT'], `${q.verb} ${q.prep}`).toContain(q.kase);
      expect(q.verb.trim().length).toBeGreaterThan(0);
    }
  });

  it('withholds a gloss only where keeping it would name the preposition', () => {
    // A couple of pairs are defined in the deck purely by contrast, so their
    // whole description is the preposition. Those show the verb alone — a
    // harder question, but a question. It should stay a couple, not a habit.
    const noGloss = REKTION_POOL.filter((q) => !q.english.trim());
    expect(noGloss.length).toBeLessThan(8);
  });

  it('never lists a preposition as its own sibling', () => {
    const wrong = REKTION_POOL
      .filter((q) => q.siblings.includes(q.prep))
      .map((q) => `${q.verb}: ${q.prep}`);
    expect(wrong).toEqual([]);
  });

  it('records the verbs that really do take two prepositions', () => {
    // bestehen auf / aus and halten für / von. If a deck edit adds a third,
    // this fails and the distractor rule gets looked at rather than assumed.
    const withSiblings = [...new Set(REKTION_POOL.filter((q) => q.siblings.length > 0).map((q) => q.verb))];
    expect(withSiblings.sort()).toEqual(['bestehen', 'halten']);
  });
});

describe('Präpositionsjagd rounds', () => {
  it('gives two players the same round from one seed', () => {
    expect(buildPraepositionRound(12, 4242, 'medium')).toEqual(buildPraepositionRound(12, 4242, 'medium'));
  });

  it('gives the same wrong answers, not just the same right ones', () => {
    const a = buildPraepositionRound(12, 77, 'hard');
    const b = buildPraepositionRound(12, 77, 'hard');
    expect(a.map((q) => q.options)).toEqual(b.map((q) => q.options));
  });

  it('gives different seeds different rounds', () => {
    const a = buildPraepositionRound(12, 1, 'medium').map((q) => q.gapped);
    const b = buildPraepositionRound(12, 2, 'medium').map((q) => q.gapped);
    expect(a).not.toEqual(b);
  });

  it('always offers four options with the answer among them', () => {
    for (const seed of [1, 500, 12345]) {
      for (const q of buildPraepositionRound(12, seed, 'medium')) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.answer);
        expect(new Set(q.options).size).toBe(4);
      }
    }
  });

  it('never offers a preposition the same verb also takes', () => {
    /**
     * The unfairness check. bestehen takes auf and aus with different meanings;
     * offering the other one as a wrong answer risks marking a learner wrong
     * for something they could argue for. The sentence usually settles it —
     * usually is not enough when that is the cost.
     */
    const bad: string[] = [];
    for (const seed of [1, 7, 99, 4242, 90210]) {
      for (const q of buildPraepositionRound(20, seed, 'hard')) {
        const source = REKTION_POOL.find((r) => r.gapped === q.gapped && r.surface === q.answer);
        if (!source) continue;
        for (const opt of q.options) {
          if (source.siblings.includes(opt.toLowerCase())) {
            bad.push(`${source.verb}: offered "${opt}" beside "${q.answer}"`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('matches the shape of the answer, so the options give nothing away', () => {
    /**
     * A gap that removed "am" must be answered with "am". If its three wrong
     * answers were plain prepositions, the only contracted option would be the
     * right one and the sentence would never need reading. Same for a
     * capitalised, sentence-initial gap.
     */
    const CONTRACTED = new Set(['am', 'ans', 'im', 'ins', 'beim', 'vom', 'zum', 'zur', 'aufs', 'übers', 'fürs', 'vorm', 'durchs']);
    const bad: string[] = [];
    for (const seed of [3, 33, 333, 3333]) {
      for (const q of buildPraepositionRound(20, seed, 'medium')) {
        const answerContracted = CONTRACTED.has(q.answer.toLowerCase());
        const answerCapital = q.answer[0] === q.answer[0].toUpperCase();
        for (const opt of q.options) {
          if (CONTRACTED.has(opt.toLowerCase()) !== answerContracted) {
            bad.push(`${q.answer}: "${opt}" is the odd shape out`);
          }
          if ((opt[0] === opt[0].toUpperCase()) !== answerCapital) {
            bad.push(`${q.answer}: "${opt}" is capitalised differently`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('never repeats a sentence within a round', () => {
    for (const seed of [1, 55, 909]) {
      const gaps = buildPraepositionRound(20, seed, 'medium').map((q) => q.gapped);
      expect(new Set(gaps).size).toBe(gaps.length);
    }
  });

  it('names the verb and its case', () => {
    for (const q of buildPraepositionRound(20, 606, 'medium')) {
      expect(q.verb.length).toBeGreaterThan(1);
      expect(q.note).toMatch(/(Akkusativ|Dativ)$/);
    }
  });

  it('never prints the answer in the hint', () => {
    /**
     * This caught a real one. The deck's `english` is a teaching note, not a
     * gloss, and several spell the pair out — "auf = something still ahead ·
     * über = something that has already happened". Shown while choosing, that
     * is the answer written above the options, and it affected 26 questions.
     *
     * The generator now takes only the leading gloss and drops it entirely if
     * it still names the preposition.
     */
    const leaks: string[] = [];
    for (const q of REKTION_POOL) {
      const words = q.english.toLowerCase().split(/[^a-zäöüß]+/);
      if (words.includes(q.prep.toLowerCase()) || words.includes(q.surface.toLowerCase())) {
        leaks.push(`${q.verb}: "${q.english}" names "${q.prep}"`);
      }
    }
    expect(leaks).toEqual([]);
  });

  it('never builds a question out of a comparison card', () => {
    // "fragen + AKK (Person) ↔ fragen nach + DAT" sets two pairs against each
    // other. The headword regex read the half after the arrow and produced a
    // question whose verb was a fragment of a heading.
    const junk = REKTION_POOL
      .filter((q) => q.verb.includes('↔') || q.verb.includes('+') || q.verb.includes('('))
      .map((q) => q.verb);
    expect(junk).toEqual([]);
  });

  it('shifts which pairs get asked with difficulty', () => {
    const easy = new Set(buildPraepositionRound(40, 11, 'easy').map((q) => q.verb));
    const hard = new Set(buildPraepositionRound(40, 11, 'hard').map((q) => q.verb));
    expect(easy).not.toEqual(hard);
  });

  it('only ever offers a real preposition', () => {
    const known = new Set([
      ...REKTION_PREPS,
      'am', 'ans', 'im', 'ins', 'beim', 'vom', 'zum', 'zur', 'aufs', 'übers', 'fürs', 'vorm', 'durchs',
    ]);
    for (const q of buildPraepositionRound(20, 8080, 'hard')) {
      for (const opt of q.options) expect(known, opt).toContain(opt.toLowerCase());
    }
  });
});
