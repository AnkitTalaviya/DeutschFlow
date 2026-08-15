/**
 * ⚠️ NOT THE SHIPPING PATH — nothing imports this file.
 *
 * B2 is lazy-loaded, and the app reaches it through `loadB2GrammarTopics()` in
 * `./b2/index.ts`. This module is a second, synchronous assembly of the same
 * parts that no longer has any consumer.
 *
 * That duplication has already cost once: the depth layer was added here and
 * nowhere else, so two commits' worth of B2 content never reached a learner
 * while the tests — which also imported this file — stayed green. The test now
 * loads through `b2/index.ts` instead.
 *
 * If you are adding or deepening B2 content, edit `./b2/index.ts`. This file is
 * kept only because deleting it is a separate decision; it should probably go.
 */

import { GrammarIndex, GrammarTopic, GrammarTopicMeta } from '../../types/grammar';
import { applyGrammarDepth } from './grammarDepth';
import { b2DepthCore } from './b2/b2DepthCore';
import { b2DepthStyle } from './b2/b2DepthStyle';
import { b2GrammarPart1 } from './b2/b2GrammarPart1';
import { b2GrammarPart2 } from './b2/b2GrammarPart2';
import { b2GrammarPart3 } from './b2/b2GrammarPart3';
import { b2GrammarPart4 } from './b2/b2GrammarPart4';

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
];

const b2GrammarBase: GrammarTopic[] = [
  ...b2GrammarPart1,
  ...b2GrammarPart2,
  ...b2GrammarPart3,
  ...b2GrammarPart4,
];

/**
 * Depth patches are appended to the base topics, never substituted for them —
 * see ../grammarDepth.ts. `unmatched` is exported so a mistyped topic id fails
 * a test instead of silently losing a topic's extra questions.
 */
const deepened = applyGrammarDepth(b2GrammarBase, b2DepthCore, b2DepthStyle);

export const b2Grammar: GrammarTopic[] = deepened.topics;
export const b2DepthUnmatchedIds: string[] = deepened.unmatched;

export const b2GrammarLearningOrder = b2Grammar.map((topic) => topic.id);

export const b2GrammarIndex: Record<string, GrammarTopicMeta> = Object.fromEntries(
  b2Grammar.map(({ lesson, practice, reviewCards, ...topic }) => [topic.id, topic])
) as Record<string, GrammarTopicMeta>;

export const b2GrammarIndexData: GrammarIndex = {
  learningOrder: b2GrammarLearningOrder,
  categories: B2_CATEGORIES,
};

export { b2CommonMistakes, b2GrammarQuickRevision, b2SurvivalGrammar } from './b2/b2GrammarExtras';
