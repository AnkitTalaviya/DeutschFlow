import type { Conjugation, ConjugationForms } from '../types';

/** Raw shape returned by german-verbs-api (keys are German tense names). */
export type RawConjugation = Record<string, unknown>;

const TENSE_MAP: Record<string, string> = {
  Präsens: 'present',
  Präteritum: 'past',
  Perfekt: 'perfect',
  Plusquamperfekt: 'pluperfect',
  Futur1: 'future1',
  Futur2: 'future2',
  Imperativ: 'imperative',
  Konjunktiv1: 'subjunctive1',
  Konjunktiv2: 'subjunctive2',
  // some APIs use English keys already
  present: 'present',
  past: 'past',
  perfect: 'perfect',
  imperative: 'imperative',
};

export function normalizeConjugation(verb: string, raw: RawConjugation): Conjugation {
  const forms: ConjugationForms = {};

  for (const [rawKey, value] of Object.entries(raw)) {
    const normalized = TENSE_MAP[rawKey];
    if (normalized && typeof value === 'object' && value !== null) {
      forms[normalized] = value as Record<string, string>;
    }
  }

  const infinitive =
    typeof raw['infinitive'] === 'string'
      ? raw['infinitive']
      : typeof raw['verb'] === 'string'
        ? raw['verb']
        : verb;

  return { infinitive, forms, source: 'german-verbs-api' };
}
