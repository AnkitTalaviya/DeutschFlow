import { useCallback } from 'react';

import { useAIProvider } from './useAIProvider';
import {
  aiSchemaNames,
  aiSchemas,
  buildDailyVocabularyPrompt,
  buildDictionaryPrompt,
  buildFlashcardEnrichmentPrompt,
  buildGrammarPrompt,
  buildGrammarQuizQuestionPrompt,
  buildStoryPrompt,
  buildStorySystemInstruction,
  buildThemedVocabularyPrompt,
  buildWordEnrichmentPrompt,
  buildWordSuggestionsPrompt,
} from '../lib/ai/prompts';
import type {
  AIDailyVocabularyEntry,
  AIDictionaryEntry,
  AIFlashcardEnrichmentResult,
  AIGrammarExplanation,
  AIGrammarQuizQuestion,
  AIStoryFocusWord,
  AIStoryResult,
  AIThemedVocabularyItem,
  AIWordEnrichment,
} from '../lib/ai/types';

export function useAIClient() {
  const { client } = useAIProvider();

  const requireClient = useCallback(() => {
    if (!client) {
      throw new Error('No Gemini API key is connected on this device.');
    }

    return client;
  }, [client]);

  // `feature` tags the call for both billing and server-side model routing. It was
  // missing here, so writing and speaking feedback fell through to `default` on both.
  const generateText = useCallback(
    async ({
      prompt,
      level = 'A2',
      feature,
    }: { prompt: string; level?: string; feature?: string }) => {
      const activeClient = requireClient();

      return activeClient.generateText({
        prompt,
        systemInstruction: buildStorySystemInstruction(level),
        feature,
      });
    },
    [requireClient],
  );

  const enrichWord = useCallback(
    async ({ word, level }: { word: string; level: string }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIWordEnrichment>({
        prompt: buildWordEnrichmentPrompt({ word, level }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.wordEnrichment,
        schemaName: aiSchemaNames.wordEnrichment,
        feature: 'dictionaryLookup',
      });
    },
    [requireClient],
  );

  const generateStory = useCallback(
    async ({
      level,
      topic,
      length,
      starredWords,
      focusWords,
    }: {
      level: string;
      topic: string;
      length: 'short' | 'medium' | 'long';
      starredWords?: string[];
      focusWords?: AIStoryFocusWord[];
    }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIStoryResult>({
        prompt: buildStoryPrompt({ level, topic, length, starredWords, focusWords }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.storyResult,
        schemaName: aiSchemaNames.storyResult,
        feature: 'storyGeneration',
      });
    },
    [requireClient],
  );

  const explainGrammar = useCallback(
    async ({ topic, level }: { topic: string; level: string }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIGrammarExplanation>({
        prompt: buildGrammarPrompt({ topic, level }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.grammarExplanation,
        schemaName: aiSchemaNames.grammarExplanation,
        feature: 'grammarExplanation',
      });
    },
    [requireClient],
  );

  const generateDailyVocabulary = useCallback(
    async ({
      level,
      count = 10,
      excludeWords = [],
    }: {
      level: string;
      count?: number;
      excludeWords?: string[];
    }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIDailyVocabularyEntry[]>({
        prompt: buildDailyVocabularyPrompt({ level, count, excludeWords }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.dailyVocabulary,
        schemaName: aiSchemaNames.dailyVocabulary,
        feature: 'vocabularyGeneration',
      });
    },
    [requireClient],
  );

  const lookupDictionaryFallback = useCallback(
    async ({
      searchTerm,
      publicResult,
    }: {
      searchTerm: string;
      publicResult?: Partial<AIDictionaryEntry> | null;
    }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIDictionaryEntry>({
        prompt: buildDictionaryPrompt({ searchTerm, publicResult }),
        systemInstruction: buildStorySystemInstruction('A2'),
        responseSchema: aiSchemas.dictionaryLookup,
        schemaName: aiSchemaNames.dictionaryLookup,
        feature: 'dictionaryLookup',
      });
    },
    [requireClient],
  );

  const generateWordSuggestions = useCallback(
    async ({ query }: { query: string }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<string[]>({
        prompt: buildWordSuggestionsPrompt(query),
        systemInstruction: buildStorySystemInstruction('A1'),
        responseSchema: aiSchemas.wordSuggestions,
        schemaName: aiSchemaNames.wordSuggestions,
        feature: 'dictionaryLookup',
      });
    },
    [requireClient],
  );

  const generateThemedVocabulary = useCallback(
    async ({
      level,
      theme,
      count,
    }: {
      level: string;
      theme: string;
      count: number;
    }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIThemedVocabularyItem[]>({
        prompt: buildThemedVocabularyPrompt({ level, theme, count }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.themedVocabulary,
        schemaName: aiSchemaNames.themedVocabulary,
        feature: 'vocabularyGeneration',
      });
    },
    [requireClient],
  );

  const enrichFlashcard = useCallback(
    async ({
      level,
      word,
    }: {
      level: string;
      word: string;
    }) => {
      const activeClient = requireClient();

      return activeClient.generateJSON<AIFlashcardEnrichmentResult>({
        prompt: buildFlashcardEnrichmentPrompt({ level, word }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.flashcardEnrichment,
        schemaName: aiSchemaNames.flashcardEnrichment,
        feature: 'flashcardGeneration',
      });
    },
    [requireClient],
  );

  const generateQuizQuestion = useCallback(
    async ({
      topic,
      level,
      existingPrompts = [],
    }: {
      topic: string;
      level: string;
      existingPrompts?: string[];
    }) => {
      const activeClient = requireClient();
      return activeClient.generateJSON<AIGrammarQuizQuestion>({
        prompt: buildGrammarQuizQuestionPrompt({ topic, level, existingPrompts }),
        systemInstruction: buildStorySystemInstruction(level),
        responseSchema: aiSchemas.grammarQuizQuestion,
        schemaName: aiSchemaNames.grammarQuizQuestion,
        // Same price as grammarExplanation, but a short generation rather than long
        // prose — the split lets it route to the fast model.
        feature: 'grammarQuiz',
      });
    },
    [requireClient],
  );

  const generateFlashcardsByTheme = useCallback(
    async ({
      level,
      theme,
      count,
    }: {
      level: string;
      theme: string;
      count: number;
    }) => {
      return generateThemedVocabulary({ level, theme, count });
    },
    [generateThemedVocabulary],
  );

  return {
    generateText,
    enrichWord,
    generateStory,
    explainGrammar,
    generateQuizQuestion,
    generateDailyVocabulary,
    lookupDictionaryFallback,
    generateWordSuggestions,
    enrichFlashcard,
    generateFlashcardsByTheme,
    generateThemedVocabulary,
  };
}
