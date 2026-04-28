import { GrammarTopic } from '../../types/grammar';
import { a1Adjectives } from './a1/a1Adjectives';
import { a1ArticlesAndNouns } from './a1/a1ArticlesAndNouns';
import { a1Cases } from './a1/a1Cases';
import { a1CoreFoundations } from './a1/a1CoreFoundations';
import { a1EverydayGrammar } from './a1/a1EverydayGrammar';
import { a1Prepositions } from './a1/a1Prepositions';
import { a1TimeAndTense } from './a1/a1TimeAndTense';
import { a1Verbs } from './a1/a1Verbs';
import { a1WordOrder } from './a1/a1WordOrder';

export const a1Grammar: GrammarTopic[] = [
  ...a1CoreFoundations,
  ...a1ArticlesAndNouns,
  ...a1Cases,
  ...a1Verbs,
  ...a1TimeAndTense,
  ...a1Adjectives,
  ...a1Prepositions,
  ...a1WordOrder,
  ...a1EverydayGrammar
];

// Re-export specific packs for convenience
export { a1CommonMistakes } from './a1/a1CommonMistakes';
export { a1QuickRevision } from './a1/a1QuickRevision';
export { a1GrammarIndex, a1GrammarIndexData, a1GrammarLearningOrder, A1_CATEGORIES } from './a1GrammarIndex';
