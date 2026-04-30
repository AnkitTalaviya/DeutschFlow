import { GrammarIndex, GrammarTopic, GrammarTopicMeta } from '../../types/grammar';
import { a2GrammarPart1 } from './a2/a2GrammarPart1';
import { a2GrammarPart2 } from './a2/a2GrammarPart2';
import { a2GrammarPart3 } from './a2/a2GrammarPart3';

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
  'Infinitive Clauses'
];

export const a2Grammar: GrammarTopic[] = [
  ...a2GrammarPart1,
  ...a2GrammarPart2,
  ...a2GrammarPart3
];

export const a2GrammarLearningOrder = a2Grammar.map((topic) => topic.id);

export const a2GrammarIndex: Record<string, GrammarTopicMeta> = Object.fromEntries(
  a2Grammar.map(({ lesson, practice, reviewCards, ...topic }) => [topic.id, topic])
) as Record<string, GrammarTopicMeta>;

export const a2GrammarIndexData: GrammarIndex = {
  learningOrder: a2GrammarLearningOrder,
  categories: A2_CATEGORIES
};

export { a2CommonMistakes, a2GrammarQuickRevision, a2SurvivalGrammar } from './a2/a2GrammarExtras';
