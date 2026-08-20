import { GrammarIndex, GrammarTopic, GrammarTopicMeta } from '../../types/grammar';
import { b1GrammarPart1 } from './b1/b1GrammarPart1';
import { b1GrammarPart2 } from './b1/b1GrammarPart2';
import { b1GrammarPart3 } from './b1/b1GrammarPart3';
import { b1GrammarPart4 } from './b1/b1GrammarPart4';
import { b1GrammarPart5 } from './b1/b1GrammarPart5';
import { b1GrammarPart6 } from './b1/b1GrammarPart6';
import { b1GrammarPart7 } from './b1/b1GrammarPart7';

export const B1_CATEGORIES = [
  'A2 Review',
  'Past Tenses',
  'Subordinate Clauses',
  'Konjunktiv II',
  'Passive Voice',
  'Cases',
  'Verb Patterns',
  'Infinitive Clauses',
  'Word Order',
  'Connectors',
  'Adjectives',
  'Pronouns',
  'Everyday Structures',
  'Satzbausteine',
  'Wortbausteine'
];

export const b1Grammar: GrammarTopic[] = [
  ...b1GrammarPart1,
  ...b1GrammarPart2,
  ...b1GrammarPart3,
  ...b1GrammarPart4,
  ...b1GrammarPart5,
  ...b1GrammarPart6,
  ...b1GrammarPart7
];

export const b1GrammarLearningOrder = b1Grammar.map((topic) => topic.id);

export const b1GrammarIndex: Record<string, GrammarTopicMeta> = Object.fromEntries(
  b1Grammar.map(({ lesson, practice, reviewCards, ...topic }) => [topic.id, topic])
) as Record<string, GrammarTopicMeta>;

export const b1GrammarIndexData: GrammarIndex = {
  learningOrder: b1GrammarLearningOrder,
  categories: B1_CATEGORIES
};

export { b1CommonMistakes, b1GrammarQuickRevision, b1SurvivalGrammar } from './b1/b1GrammarExtras';
