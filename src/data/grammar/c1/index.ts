import type { GrammarTopic } from '../../../types/grammar';
import { applyGrammarDepth } from '../grammarDepth';
import { c1DepthCore } from './c1DepthCore';
import { c1DepthStyle } from './c1DepthStyle';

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
  const [part1, part2, part3, part4, part5] = await Promise.all([
    import('./c1GrammarPart1'),
    import('./c1GrammarPart2'),
    import('./c1GrammarPart3'),
    import('./c1GrammarPart4'),
    import('./c1GrammarPart5')
  ]);

  const base = [
    ...part1.c1GrammarPart1,
    ...part2.c1GrammarPart2,
    ...part3.c1GrammarPart3,
    ...part4.c1GrammarPart4,
    ...part5.c1GrammarPart5
  ];

  // Depth patches are appended, never substituted — see ../grammarDepth.ts.
  const { topics, unmatched } = applyGrammarDepth(base, c1DepthCore, c1DepthStyle);
  c1DepthUnmatchedIds = unmatched;
  return topics;
}

/** Ids in the depth map that matched no topic; a test fails on a typo. */
export let c1DepthUnmatchedIds: string[] = [];

export async function loadC1GrammarExtras() {
  return import('./c1GrammarExtras');
}
