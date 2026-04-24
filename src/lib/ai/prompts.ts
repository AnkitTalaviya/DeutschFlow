import { AI_SYSTEM_PROMPT } from '../../constants';
import type {
  AIDailyVocabularyEntry,
  AIDictionaryEntry,
  AIGrammarExplanation,
  AIStoryResult,
  AIThemedVocabularyItem,
  AIWordEnrichment,
  JSONSchema,
} from './types';

export const AI_BASE_SYSTEM_INSTRUCTION = `${AI_SYSTEM_PROMPT}
Use concise, learner-friendly German pedagogy.
Return plain text or JSON exactly as requested.
Never wrap JSON in markdown code fences.`;

export const aiSchemas = {
  wordEnrichment: {
    type: 'object',
    additionalProperties: false,
    properties: {
      translation: { type: 'string' },
      pronunciation: { type: 'string' },
      example: { type: 'string' },
    },
    required: ['translation', 'pronunciation', 'example'],
  } satisfies JSONSchema,
  storyResult: {
    type: 'object',
    additionalProperties: false,
    properties: {
      title: { type: 'string' },
      content: { type: 'string' },
      translation: { type: 'string' },
      vocabulary: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            word: { type: 'string' },
            translation: { type: 'string' },
            pronunciation: { type: 'string' },
            example: { type: 'string' },
          },
          required: ['word', 'translation', 'pronunciation', 'example'],
        },
      },
      grammar: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            point: { type: 'string' },
            explanation: { type: 'string' },
            usage_in_story: { type: 'string' },
          },
          required: ['point', 'explanation', 'usage_in_story'],
        },
      },
    },
    required: ['title', 'content', 'translation', 'vocabulary', 'grammar'],
  } satisfies JSONSchema,
  grammarExplanation: {
    type: 'object',
    additionalProperties: false,
    properties: {
      topic: { type: 'string' },
      explanation: { type: 'string' },
      rules: {
        type: 'array',
        items: { type: 'string' },
      },
      examples: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            german: { type: 'string' },
            english: { type: 'string' },
          },
          required: ['german', 'english'],
        },
      },
      common_pitfalls: {
        type: 'array',
        items: { type: 'string' },
      },
    },
    required: ['topic', 'explanation', 'rules', 'examples', 'common_pitfalls'],
  } satisfies JSONSchema,
  dailyVocabulary: {
    type: 'array',
    items: {
      type: 'object',
      additionalProperties: false,
      properties: {
        word: { type: 'string' },
        translation: { type: 'string' },
        pos: { type: 'string' },
        synonyms: {
          type: 'array',
          items: { type: 'string' },
        },
        antonyms: {
          type: 'array',
          items: { type: 'string' },
        },
      },
      required: ['word', 'translation', 'pos', 'synonyms', 'antonyms'],
    },
  } satisfies JSONSchema,
  dictionaryLookup: {
    type: 'object',
    additionalProperties: false,
    properties: {
      word: { type: 'string' },
      translation: { type: 'string' },
      pronunciation: { type: 'string' },
      example: { type: 'string' },
      grammar: { type: 'string' },
    },
    required: ['word', 'translation', 'pronunciation', 'example', 'grammar'],
  } satisfies JSONSchema,
  themedVocabulary: {
    type: 'array',
    items: {
      type: 'object',
      additionalProperties: false,
      properties: {
        word: { type: 'string' },
        translation: { type: 'string' },
        pronunciation: { type: 'string' },
        example: { type: 'string' },
      },
      required: ['word', 'translation', 'pronunciation', 'example'],
    },
  } satisfies JSONSchema,
  wordSuggestions: {
    type: 'array',
    items: { type: 'string' },
  } satisfies JSONSchema,
};

export function buildStoryPrompt({
  level,
  topic,
  length,
  starredWords,
}: {
  level: string;
  topic: string;
  length: 'short' | 'medium' | 'long';
  starredWords: string[];
}) {
  const lengthContext = {
    short: 'roughly 50-80 words',
    medium: 'roughly 150-220 words',
    long: 'up to 400 words with a richer narrative arc',
  }[length];

  const starredContext =
    starredWords.length > 0
      ? `Important: naturally include these German words in the story where appropriate: ${starredWords.join(', ')}.`
      : '';

  return `Create a ${length} German story (${lengthContext}) for a ${level} learner about "${topic}".
${starredContext}
Return JSON with:
- title
- content
- translation
- vocabulary: exactly 5 key words from the story, each with word, translation, pronunciation, example
- grammar: an exhaustive list of major grammar points used in the story, each with point, explanation, usage_in_story
Keep the German level accurate and pedagogically useful.
Return valid JSON only.`;
}

export function buildStorySystemInstruction(level: string) {
  return `${AI_BASE_SYSTEM_INSTRUCTION}
You are a master German storyteller and linguist.
Match CEFR level ${level} precisely.
Prefer natural, modern standard German.`;
}

export function buildWordEnrichmentPrompt({
  word,
  level,
}: {
  word: string;
  level: string;
}) {
  return `Explain the German word "${word}" for a ${level} learner.
Return JSON with:
- translation: concise English meaning
- pronunciation: simplified English-style phonetics
- example: one natural German example sentence
Return valid JSON only.`;
}

export function buildGrammarPrompt({
  topic,
  level,
}: {
  topic: string;
  level: string;
}) {
  return `Explain the German grammar topic "${topic}" for a ${level} learner.
Use standard Goethe-style pedagogy.
Return JSON with:
- topic
- explanation
- rules: list of key rules
- examples: list of objects with german and english
- common_pitfalls: list of common mistakes learners make
Return valid JSON only.`;
}

export function buildDailyVocabularyPrompt(level: string) {
  return `Generate 8 common and useful German vocabulary words for a ${level} learner.
For each item, return:
- word
- translation
- pos
- synonyms: 2 to 3 common synonyms
- antonyms: 2 to 3 common antonyms
Keep the list varied and practical.
Return valid JSON only.`;
}

export function buildWordSuggestionsPrompt(query: string) {
  return `Provide 5 common German word suggestions that start with or strongly relate to "${query}".
Return a JSON array of strings only.`;
}

export function buildDictionaryPrompt({
  searchTerm,
  publicResult,
}: {
  searchTerm: string;
  publicResult?: Partial<AIDictionaryEntry> | null;
}) {
  if (publicResult?.word) {
    return `Improve this German dictionary entry and fill any missing details.
Current known data:
- word: ${publicResult.word}
- translation: ${publicResult.translation ?? ''}
- pronunciation: ${publicResult.pronunciation ?? ''}
- example: ${publicResult.example ?? ''}
- grammar: ${publicResult.grammar ?? ''}
Return JSON with word, translation, pronunciation, example, grammar.
Return valid JSON only.`;
  }

  return `Find dictionary details for the German word or phrase "${searchTerm}".
Return JSON with:
- word
- translation
- pronunciation: simplified English-style phonetics
- example: one natural German example sentence
- grammar: short part-of-speech or grammar note
Return valid JSON only.`;
}

export function buildThemedVocabularyPrompt({
  level,
  theme,
  count,
}: {
  level: string;
  theme: string;
  count: number;
}) {
  return `Generate ${count} standard German vocabulary items for a ${level} learner.
Theme: "${theme}".
For each item return:
- word
- translation
- pronunciation: simplified English-style phonetics
- example: one natural German example sentence
Use practical vocabulary from standard German usage.
Return valid JSON only.`;
}

export function createSchemaName(base: string) {
  return `deutschflow_${base}`;
}

export const aiSchemaNames = {
  wordEnrichment: createSchemaName('word_enrichment'),
  storyResult: createSchemaName('story_result'),
  grammarExplanation: createSchemaName('grammar_explanation'),
  dailyVocabulary: createSchemaName('daily_vocabulary'),
  dictionaryLookup: createSchemaName('dictionary_lookup'),
  themedVocabulary: createSchemaName('themed_vocabulary'),
  wordSuggestions: createSchemaName('word_suggestions'),
};

export type PromptResultTypes = {
  wordEnrichment: AIWordEnrichment;
  storyResult: AIStoryResult;
  grammarExplanation: AIGrammarExplanation;
  dailyVocabulary: AIDailyVocabularyEntry[];
  dictionaryLookup: AIDictionaryEntry;
  themedVocabulary: AIThemedVocabularyItem[];
  wordSuggestions: string[];
};
