import type { GrammarTopic } from '../../../types/grammar';

export const C2_CATEGORIES = [
  'C1 Review',
  'Sentence Architecture',
  'Word Order',
  'Register & Style',
  'Connectors',
  'Argumentation',
  'Exam Writing',
  'Academic German',
  'Journalistic German',
  'Bureaucratic German',
  'Konjunktiv',
  'Passive Voice',
  'Nominalization',
  'Collocations',
  'Meaning Differences',
  'Particles',
  'Idioms',
  'Reformulation',
  'Error Correction',
  'Precision'
];

export async function loadC2GrammarTopics(): Promise<GrammarTopic[]> {
  const [part1, part2, part3, part4, part5] = await Promise.all([
    import('./c2GrammarPart1'),
    import('./c2GrammarPart2'),
    import('./c2GrammarPart3'),
    import('./c2GrammarPart4'),
    import('./c2GrammarPart5')
  ]);

  return [
    ...part1.c2GrammarPart1,
    ...part2.c2GrammarPart2,
    ...part3.c2GrammarPart3,
    ...part4.c2GrammarPart4,
    ...part5.c2GrammarPart5
  ];
}

export async function loadC2GrammarExtras() {
  return import('./c2GrammarExtras');
}
