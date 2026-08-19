import { GrammarIndex, GrammarTopic, GrammarTopicMeta } from '../../types/grammar';
import { a2DepthCases } from './a2/a2DepthCases';
import { a2DepthEveryday } from './a2/a2DepthEveryday';
import { a2DepthPrepositions } from './a2/a2DepthPrepositions';
import { a2DepthTenses } from './a2/a2DepthTenses';
import { a2DepthVerbs } from './a2/a2DepthVerbs';
import { a2DepthWordOrder } from './a2/a2DepthWordOrder';
import { applyA2Depth } from './a2/a2GrammarDepth';
import { a2GrammarPart1 } from './a2/a2GrammarPart1';
import { a2GrammarPart2 } from './a2/a2GrammarPart2';
import { a2GrammarPart3 } from './a2/a2GrammarPart3';
import { a2GrammarPart4 } from './a2/a2GrammarPart4';

export const A2_CATEGORIES = [
  'A1 Review',
  'Cases',
  'Verbs',
  'Tenses',
  'Word Order',
  'Adjectives',
  'Prepositions',
  'Pronouns',
  'Negation',
  'Everyday Structures',
  'Infinitive Clauses',
  'Vocabulary Building'
];

const a2GrammarBase: GrammarTopic[] = [
  ...a2GrammarPart1,
  ...a2GrammarPart2,
  ...a2GrammarPart3,
  ...a2GrammarPart4
];

/**
 * Depth patches are appended to the base topics, never substituted for them —
 * see a2/a2GrammarDepth.ts. `unmatched` is exported so a mistyped topic id
 * fails a test instead of silently losing a topic's extra questions.
 */
const deepened = applyA2Depth(a2GrammarBase, a2DepthCases, a2DepthVerbs, a2DepthTenses, a2DepthWordOrder,
  a2DepthPrepositions, a2DepthEveryday);

export const a2Grammar: GrammarTopic[] = deepened.topics;
export const a2DepthUnmatchedIds: string[] = deepened.unmatched;

export const a2GrammarLearningOrder = a2Grammar.map((topic) => topic.id);

export const a2GrammarIndex: Record<string, GrammarTopicMeta> = Object.fromEntries(
  a2Grammar.map(({ lesson, practice, reviewCards, ...topic }) => [topic.id, topic])
) as Record<string, GrammarTopicMeta>;

export const a2GrammarIndexData: GrammarIndex = {
  learningOrder: a2GrammarLearningOrder,
  categories: A2_CATEGORIES
};

export { a2CommonMistakes, a2GrammarQuickRevision, a2SurvivalGrammar } from './a2/a2GrammarExtras';
