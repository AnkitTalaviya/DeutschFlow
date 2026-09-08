import type { GrammarTopic } from '../../../types/grammar';
import { applyGrammarDepth } from '../grammarDepth';
import { b2DepthCore } from './b2DepthCore';
import { b2DepthStyle } from './b2DepthStyle';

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
  'Meaning Differences',
  'Cases',
  'Tenses',
  'Everyday Structures',
  'Negation',
  'Pronouns',
  'Register & Style'
];

export async function loadB2GrammarTopics(): Promise<GrammarTopic[]> {
  const [part1, part2, part3, part4, part5, part6, part7, part8, part9] = await Promise.all([
    import('./b2GrammarPart1'),
    import('./b2GrammarPart2'),
    import('./b2GrammarPart3'),
    import('./b2GrammarPart4'),
    import('./b2GrammarPart5'),
    import('./b2GrammarPart6'),
    import('./b2GrammarPart7'),
    import('./b2GrammarPart8'),
    import('./b2GrammarPart9')
  ]);

  const base = [
    ...part1.b2GrammarPart1,
    ...part2.b2GrammarPart2,
    ...part3.b2GrammarPart3,
    ...part4.b2GrammarPart4,
    ...part5.b2GrammarPart5,
    ...part6.b2GrammarPart6,
    ...part7.b2GrammarPart7,
    ...part8.b2GrammarPart8,
    ...part9.b2GrammarPart9
  ];

  // Depth patches are appended, never substituted — see ../grammarDepth.ts.
  const { topics, unmatched } = applyGrammarDepth(base, b2DepthCore, b2DepthStyle);
  b2DepthUnmatchedIds = unmatched;
  return topics;
}

/** Ids in the depth maps that matched no topic; a test fails on a typo. */
export let b2DepthUnmatchedIds: string[] = [];

export async function loadB2GrammarExtras() {
  return import('./b2GrammarExtras');
}
