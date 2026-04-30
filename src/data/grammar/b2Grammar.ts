import { GrammarIndex, GrammarTopic, GrammarTopicMeta } from '../../types/grammar';
import { b2GrammarPart1 } from './b2/b2GrammarPart1';
import { b2GrammarPart2 } from './b2/b2GrammarPart2';
import { b2GrammarPart3 } from './b2/b2GrammarPart3';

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
];

export const b2Grammar: GrammarTopic[] = [
  ...b2GrammarPart1,
  ...b2GrammarPart2,
  ...b2GrammarPart3,
];

export const b2GrammarLearningOrder = b2Grammar.map((topic) => topic.id);

export const b2GrammarIndex: Record<string, GrammarTopicMeta> = Object.fromEntries(
  b2Grammar.map(({ lesson, practice, reviewCards, ...topic }) => [topic.id, topic])
) as Record<string, GrammarTopicMeta>;

export const b2GrammarIndexData: GrammarIndex = {
  learningOrder: b2GrammarLearningOrder,
  categories: B2_CATEGORIES,
};

export { b2CommonMistakes, b2GrammarQuickRevision, b2SurvivalGrammar } from './b2/b2GrammarExtras';
