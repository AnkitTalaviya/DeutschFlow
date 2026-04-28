import { AI_PROVIDERS, getProviderDefinition, getProviderModels, getProviderName, resolveProviderModel } from './capabilities';
import type { AIFeatureId } from './types';

export { AI_PROVIDERS, getProviderDefinition, getProviderModels, getProviderName, resolveProviderModel };

export const AI_FEATURE_DETAILS: Record<AIFeatureId, { title: string; description: string }> = {
  story_generation: {
    title: 'AI Story Generator',
    description: 'Generate fresh German stories tailored to your level and topic.',
  },
  story_word_enrichment: {
    title: 'Story Word Save',
    description: 'Enrich selected story words with translation, pronunciation, and an example before saving.',
  },
  grammar_explanations: {
    title: 'Grammar Explanations',
    description: 'Unlock AI-generated rules, examples, and common pitfalls for each topic.',
  },
  daily_vocabulary: {
    title: 'Daily Vocabulary',
    description: 'Generate a personalized word list with synonyms and antonyms.',
  },
  dictionary_ai: {
    title: 'AI Dictionary Enrichment',
    description: 'Fill gaps when the public dictionary source is incomplete or missing.',
  },
  flashcard_enrichment: {
    title: 'Flashcard Autofill',
    description: 'Auto-fill translations, grammar metadata, pronunciation, and examples for new cards.',
  },
  themed_flashcards: {
    title: 'Themed AI Sessions',
    description: 'Create flashcard packs around topics like travel, routines, or emotions.',
  },
  word_suggestions: {
    title: 'Smart Suggestions',
    description: 'Get AI-generated German suggestions while you type.',
  },
};
