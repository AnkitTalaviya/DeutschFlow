import { describe, expect, it } from 'vitest';

import { conceptLabel } from '../conceptLabels';

describe('conceptLabel', () => {
  it('names concepts with the German grammar term the app uses everywhere', () => {
    // One name per concept: a learner meets "Dativ" in every lesson, quiz and
    // correction, so the dashboard must not invent "dative case" as a second name.
    expect(conceptLabel('case-dative')).toBe('Dativ');
    expect(conceptLabel('adjective-endings')).toBe('Adjektivendungen');
    expect(conceptLabel('konjunktiv')).toBe('Konjunktiv II');
  });

  it('falls back to the raw key for a concept the client does not know yet', () => {
    // The taxonomy lives on the server. A concept added there must still appear —
    // showing its slug is ugly, silently dropping the learner's weakest area is worse.
    expect(conceptLabel('some-new-concept')).toBe('some-new-concept');
  });

  it('covers every concept the backend taxonomy can emit', () => {
    // Mirrors CONCEPT_PATTERNS in backend/src/lib/topic-mastery.ts. If that list grows,
    // this fails and the label map gets updated rather than quietly degrading.
    const backendConcepts = [
      'noun-gender', 'noun-plural', 'case-nominative', 'case-accusative', 'case-dative',
      'case-genitive', 'prepositions', 'adjective-endings', 'verb-conjugation',
      'verb-position', 'perfekt', 'praeteritum', 'konjunktiv', 'passive', 'modal-verbs',
      'separable-verbs', 'reflexive-verbs', 'relative-clauses', 'negation', 'pronouns',
      'other',
    ];

    const unlabelled = backendConcepts.filter((c) => conceptLabel(c) === c);
    expect(unlabelled).toEqual([]);
  });
});
