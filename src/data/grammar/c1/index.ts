import type { GrammarTopic } from '../../../types/grammar';

export const C1_CATEGORIES = [
  'B2 Review',
  'Sentence Architecture',
  'Subordinate Clauses',
  'Connectors',
  'Konjunktiv I',
  'Konjunktiv II',
  'Passive Voice',
  'Nominalization',
  'Participles',
  'Relative Clauses',
  'Infinitive Clauses',
  'Prepositions',
  'Collocations',
  'Meaning Differences',
  'Formal German',
  'Register & Style'
];

export async function loadC1GrammarTopics(): Promise<GrammarTopic[]> {
  const [part1, part2, part3, part4] = await Promise.all([
    import('./c1GrammarPart1'),
    import('./c1GrammarPart2'),
    import('./c1GrammarPart3'),
    import('./c1GrammarPart4')
  ]);

  return [
    ...part1.c1GrammarPart1,
    ...part2.c1GrammarPart2,
    ...part3.c1GrammarPart3,
    ...part4.c1GrammarPart4
  ];
}

export async function loadC1GrammarExtras() {
  return import('./c1GrammarExtras');
}
