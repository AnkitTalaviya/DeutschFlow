import { describe, expect, it } from 'vitest';

import {
  decayFactor, decayScores, HALF_LIFE_DAYS, knownConcepts,
  practicePriority, toConcept, weakness,
} from '../topic-mastery.js';

const at = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000);
const NOW = new Date();

describe('toConcept', () => {
  it('maps content topic slugs onto the taxonomy', () => {
    expect(toConcept('a1-noun-gender')).toBe('noun-gender');
    expect(toConcept('a2-perfekt-haben-vs-sein')).toBe('perfekt');
    expect(toConcept('a2-adjective-endings-definite')).toBe('adjective-endings');
    expect(toConcept('a1-separable-verbs')).toBe('separable-verbs');
  });

  it('maps the German free text a model invents for conceptTag', () => {
    // These come from the character prompts, which suggest forms like "akkusativ_maskulin".
    expect(toConcept('akkusativ_maskulin')).toBe('case-accusative');
    expect(toConcept('dativ_plural')).toBe('case-dative');
    expect(toConcept('genus_neutrum')).toBe('noun-gender');
    expect(toConcept('verbstellung_nebensatz')).toBe('verb-position');
  });

  it('files a preposition error under prepositions, not under its case', () => {
    // "Dativ after prepositions" is the concept a learner drills — sending it to
    // case-dative would scatter one weakness across two buckets.
    expect(toConcept('a1-prepositions-dative')).toBe('prepositions');
    expect(toConcept('dativ_nach_praeposition')).toBe('prepositions');
    expect(toConcept('a1-two-way-prepositions')).toBe('prepositions');
  });

  it('keeps an unrecognised tag instead of dropping the signal', () => {
    // The learner still got something wrong. A growing 'other' bucket is how we find
    // out the taxonomy needs extending; silently discarding it hides that.
    expect(toConcept('etwas_ganz_neues')).toBe('other');
    expect(toConcept('')).toBe('other');
    expect(toConcept(null)).toBe('other');
    expect(toConcept(undefined)).toBe('other');
  });

  it('is case-insensitive, because the two signal sources disagree on case', () => {
    expect(toConcept('DATIV_SINGULAR')).toBe('case-dative');
    expect(toConcept('Konjunktiv II')).toBe('konjunktiv');
  });

  it('only ever returns a concept it declares', () => {
    const declared = new Set(knownConcepts());
    for (const raw of ['a1-articles', 'passiv', 'relativsatz', 'nonsense', 'kein-negation']) {
      expect(declared.has(toConcept(raw))).toBe(true);
    }
  });
});

describe('decay', () => {
  it('halves a score over exactly one half-life', () => {
    expect(decayFactor(HALF_LIFE_DAYS)).toBeCloseTo(0.5, 10);
    expect(decayFactor(HALF_LIFE_DAYS * 2)).toBeCloseTo(0.25, 10);
  });

  it('leaves a fresh score untouched', () => {
    expect(decayFactor(0)).toBe(1);
    // Clock skew must not inflate a score above what was actually recorded.
    expect(decayFactor(-5)).toBe(1);
  });

  it('ages both scores by the same factor', () => {
    const aged = decayScores({ errorScore: 8, successScore: 4 }, at(HALF_LIFE_DAYS), NOW);
    expect(aged.errorScore).toBeCloseTo(4, 4);
    expect(aged.successScore).toBeCloseTo(2, 4);
  });

  it('fades an old mistake close to nothing', () => {
    // The requirement: old mistakes must not permanently dominate recommendations.
    const aged = decayScores({ errorScore: 10, successScore: 0 }, at(180), NOW);
    expect(aged.errorScore).toBeLessThan(0.3);
  });
});

describe('practicePriority', () => {
  it('is zero when the learner has never got it wrong', () => {
    expect(practicePriority({ errorScore: 0, successScore: 50 })).toBe(0);
  });

  it('rises with how often they get it wrong', () => {
    const few  = practicePriority({ errorScore: 2, successScore: 0 });
    const many = practicePriority({ errorScore: 9, successScore: 0 });
    expect(many).toBeGreaterThan(few);
  });

  it('ranks a recent mistake above an identical older one', () => {
    // The whole point of decay: same event, different age, different urgency.
    const recent = practicePriority(decayScores({ errorScore: 5, successScore: 0 }, at(1), NOW));
    const stale  = practicePriority(decayScores({ errorScore: 5, successScore: 0 }, at(90), NOW));
    expect(recent).toBeGreaterThan(stale * 10);
  });

  it('falls as the learner starts getting it right again', () => {
    const struggling = practicePriority({ errorScore: 6, successScore: 0 });
    const recovering = practicePriority({ errorScore: 6, successScore: 20 });
    expect(recovering).toBeLessThan(struggling);
  });

  it('never goes negative, however much practice is piled on', () => {
    expect(practicePriority({ errorScore: 1, successScore: 10_000 })).toBeGreaterThanOrEqual(0);
  });

  it('does not let one fresh mistake outrank a persistent weakness', () => {
    // Without smoothing, a single error on a brand-new concept would divide by ~0
    // and top the list ahead of something the learner fails every day.
    const oneOff     = practicePriority({ errorScore: 1, successScore: 0 });
    const persistent = practicePriority({ errorScore: 12, successScore: 3 });
    expect(persistent).toBeGreaterThan(oneOff);
  });
});

describe('weakness', () => {
  it('is zero with no history at all', () => {
    expect(weakness({ errorScore: 0, successScore: 0 })).toBe(0);
  });

  it('approaches 1 when almost everything is wrong', () => {
    expect(weakness({ errorScore: 100, successScore: 0 })).toBeGreaterThan(0.95);
  });

  it('stays low when mostly right', () => {
    expect(weakness({ errorScore: 2, successScore: 40 })).toBeLessThan(0.1);
  });

  it('separates urgency from shakiness', () => {
    // Two errors and nothing else is a higher error RATE than twenty errors mixed with
    // twelve successes — but far less urgent. The two numbers answer different
    // questions and must not track each other.
    //
    // This is the case that caught the original priority formula: errors/(1+successes)
    // let the newcomer outrank the persistent weakness, because the success count
    // cancelled the error magnitude.
    const tiny = { errorScore: 2, successScore: 0 };
    const big  = { errorScore: 20, successScore: 12 };

    expect(weakness(tiny)).toBeGreaterThan(weakness(big));
    expect(practicePriority(tiny)).toBeLessThan(practicePriority(big));
  });
});
