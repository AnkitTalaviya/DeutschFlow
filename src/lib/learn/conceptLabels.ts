/**
 * Display names for the grammar concepts the error memory aggregates on.
 *
 * The labels are German in both UI languages, and that is the project's naming rule
 * rather than an oversight: Dativ, Akkusativ and Konjunktiv II are the terms a learner
 * meets in every lesson, quiz and correction in this app. Translating them to "dative
 * case" on one screen would teach a second name for the same thing.
 *
 * Keyed by the backend's concept strings (lib/topic-mastery.ts). An unknown key falls
 * back to the raw value, so a concept added on the server shows up as itself rather
 * than disappearing from the card.
 */
const CONCEPT_LABELS: Record<string, string> = {
  'noun-gender':      'Genus',
  'noun-plural':      'Plural',
  'case-nominative':  'Nominativ',
  'case-accusative':  'Akkusativ',
  'case-dative':      'Dativ',
  'case-genitive':    'Genitiv',
  'prepositions':     'Präpositionen',
  'adjective-endings':'Adjektivendungen',
  'verb-conjugation': 'Konjugation',
  'verb-position':    'Verbstellung',
  'perfekt':          'Perfekt',
  'praeteritum':      'Präteritum',
  'konjunktiv':       'Konjunktiv II',
  'passive':          'Passiv',
  'modal-verbs':      'Modalverben',
  'separable-verbs':  'Trennbare Verben',
  'reflexive-verbs':  'Reflexive Verben',
  'relative-clauses': 'Relativsätze',
  'negation':         'Negation',
  'pronouns':         'Pronomen',
  'other':            'Sonstiges',
};

export function conceptLabel(concept: string): string {
  return CONCEPT_LABELS[concept] ?? concept;
}
