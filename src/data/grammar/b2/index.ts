import type { GrammarTopic } from '../../../types/grammar';

export const B2_CATEGORIES = [
  'B1 Review',
  'Word Order',
  'Subordinate Clauses',
  'Connectors',
  'Konjunktiv II',
  'Passive Voice',
  'Reported Speech',
  'Nominalization',
  'Participles',
  'Adjectives',
  'Prepositions',
  'Verb Patterns',
  'Relative Clauses',
  'Formal German',
  'Meaning Differences'
];

export async function loadB2GrammarTopics(): Promise<GrammarTopic[]> {
  const [part1, part2, part3] = await Promise.all([
    import('./b2GrammarPart1'),
    import('./b2GrammarPart2'),
    import('./b2GrammarPart3')
  ]);

  return [
    ...part1.b2GrammarPart1,
    ...part2.b2GrammarPart2,
    ...part3.b2GrammarPart3
  ];
}

export async function loadB2GrammarExtras() {
  return import('./b2GrammarExtras');
}
