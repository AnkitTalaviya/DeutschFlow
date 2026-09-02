import { AI_SYSTEM_PROMPT } from '../../constants';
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
  JSONSchema,
} from './types';

export const AI_BASE_SYSTEM_INSTRUCTION = `${AI_SYSTEM_PROMPT}
Use concise, learner-friendly German pedagogy.
Return plain text or JSON exactly as requested.
Never wrap JSON in markdown code fences.`;

export const aiSchemas = {
  wordEnrichment: {
    type: 'object',
    properties: {
      translation: { type: 'string' },
      pronunciation: { type: 'string' },
      example: { type: 'string' },
    },
    required: ['translation', 'pronunciation', 'example'],
  } satisfies JSONSchema,
  storyResult: {
    type: 'object',
    properties: {
      title: { type: 'string' },
      content: { type: 'string' },
      translation: { type: 'string' },
      vocabulary: {
        type: 'array',
        items: {
          type: 'object',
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
    properties: {
      word: { type: 'string' },
      translation: { type: 'string' },
      pronunciation: { type: 'string' },
      example: { type: 'string' },
      grammar: { type: 'string' },
      synonyms: {
        type: 'array',
        items: { type: 'string' },
      },
      antonyms: {
        type: 'array',
        items: { type: 'string' },
      },
      examples: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            german: { type: 'string' },
            english: { type: 'string' },
          },
          required: ['german', 'english'],
        },
      },
    },
    required: ['word', 'translation', 'pronunciation', 'example', 'grammar', 'synonyms', 'antonyms', 'examples'],
  } satisfies JSONSchema,
  flashcardEnrichment: {
    type: 'object',
    properties: {
      word: { type: 'string' },
      translation: { type: 'string' },
      article: { type: 'string' },
      gender: { type: 'string' },
      partOfSpeech: { type: 'string' },
      pronunciation: { type: 'string' },
      level: { type: 'string' },
      theme: { type: 'string' },
      tags: {
        type: 'array',
        items: { type: 'string' },
      },
      examples: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            de: { type: 'string' },
            en: { type: 'string' },
          },
          required: ['de', 'en'],
        },
      },
    },
    required: ['word', 'translation', 'partOfSpeech', 'pronunciation', 'examples'],
  } satisfies JSONSchema,
  themedVocabulary: {
    type: 'array',
    items: {
      type: 'object',
      properties: {
        word: { type: 'string' },
        translation: { type: 'string' },
        pronunciation: { type: 'string' },
        article: { type: 'string' },
        gender: { type: 'string' },
        partOfSpeech: { type: 'string' },
        examples: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              de: { type: 'string' },
              en: { type: 'string' },
            },
            required: ['de', 'en'],
          },
        },
      },
      required: ['word', 'translation', 'partOfSpeech', 'pronunciation', 'examples'],
    },
  } satisfies JSONSchema,
  wordSuggestions: {
    type: 'array',
    items: { type: 'string' },
  } satisfies JSONSchema,
  grammarQuizQuestion: {
    type: 'object',
    properties: {
      question: { type: 'string' },
      options: { type: 'array', items: { type: 'string' } },
      correctIndex: { type: 'integer' },
      explanation: { type: 'string' },
    },
    required: ['question', 'options', 'correctIndex', 'explanation'],
  } satisfies JSONSchema,
};

export function buildStoryPrompt({
  level,
  topic,
  length,
  starredWords = [],
  focusWords = [],
}: {
  level: string;
  topic: string;
  length: 'short' | 'medium' | 'long';
  starredWords?: string[];
  focusWords?: AIStoryFocusWord[];
}) {
  const lengthContext = {
    short: 'roughly 50-80 words',
    medium: 'roughly 150-220 words',
    long: 'roughly 350-500 words across several paragraphs, with a fuller, developed narrative arc (a clear beginning, middle, and end)',
  }[length];

  const focusContext =
    focusWords.length > 0
      ? `Review vocabulary to recycle. Use these learner-specific weak/starred words naturally in the German story:
${focusWords
  .map((entry, index) => {
    const reason =
      entry.reason === 'learn_again_starred'
        ? 'learn again and starred'
        : entry.reason.replace('_', ' ');
    const example = entry.example ? ` Existing example: "${entry.example}".` : '';
    const mistakes = typeof entry.mistakeCount === 'number' && entry.mistakeCount > 0 ? ` Mistakes: ${entry.mistakeCount}.` : '';
    return `${index + 1}. ${entry.word}${entry.translation ? ` = ${entry.translation}` : ''} (${reason}).${example}${mistakes}`;
  })
  .join('\n')}
Practice instructions:
- Use every review word at least once in a short story, and preferably twice in medium/long stories.
- Make the story memorable, but do not create random disconnected sentences.
- Put the review words first in the vocabulary list.
- For every review word in the vocabulary list, create a fresh German example sentence with an English meaning. Do not simply copy the existing example.`
      : '';

  const starredContext =
    focusWords.length === 0 && starredWords.length > 0
      ? `Important: naturally include these German words in the story where appropriate: ${starredWords.join(', ')}.`
      : '';

  const vocabularyRequirement =
    focusWords.length > 0
      ? '- vocabulary: include the review words first, then add any extra key words from the story; each item needs word, translation, pronunciation, example'
      : '- vocabulary: exactly 5 key words from the story, each with word, translation, pronunciation, example';

  return `Create a ${length} German story (${lengthContext}) for a ${level} learner about "${topic}".
${focusContext}
${starredContext}
Return JSON with:
- title
- content
- translation
${vocabularyRequirement}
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

/**
 * Which system-instruction scheme a call uses.
 *
 * 'v1-storyteller' is what every feature used to get — buildStorySystemInstruction()
 * above. It opened a dictionary lookup, a grammar quiz and writing feedback alike
 * with "You are a master German storyteller and linguist", and writing feedback then
 * contradicted it inside its own prompt with "You are a German language teacher".
 *
 * 'v2-per-feature' casts the model for the job it is actually doing. It ships as the
 * default but is UNMEASURED — there is no benchmark in this repo yet. v1 is kept
 * verbatim so the objective suite can A/B the two and settle it against real
 * acceptance thresholds rather than taste, and so a revert is a one-word change.
 */
export type SystemInstructionVariant = 'v1-storyteller' | 'v2-per-feature';

export const DEFAULT_SYSTEM_INSTRUCTION_VARIANT: SystemInstructionVariant = 'v2-per-feature';

/**
 * Keyed on the same `feature` string the gateway bills on and model-router.ts routes
 * on, so a feature keeps exactly one identity across cost, model and role.
 */
export const FEATURE_ROLES: Record<string, string> = {
  storyGeneration:       'You are a master German storyteller and linguist.',
  grammarExplanation:    'You are a German grammar teacher explaining one topic clearly.',
  grammarQuiz:           'You are a German grammar teacher writing exam-quality practice questions.',
  dictionaryLookup:      'You are a German lexicographer writing precise dictionary entries.',
  vocabularyGeneration:  'You are a German vocabulary curator choosing words a learner will really use.',
  flashcardGeneration:   'You are a German vocabulary curator writing flashcard content.',
  writingFeedback:       "You are a German writing tutor correcting a learner's own text.",
  // Named for what it actually receives. A speech-recognition transcript is already
  // normalised text, so no pronunciation survives in it to assess.
  pronunciationFeedback: 'You are a German tutor assessing a transcript of a learner speaking.',
  default:               'You are a German language tutor.',
};

/** Never throws: an unrecognised feature falls back to the `default` role. */
export function buildSystemInstruction(
  feature: string | undefined,
  level: string,
  variant: SystemInstructionVariant = DEFAULT_SYSTEM_INSTRUCTION_VARIANT,
) {
  if (variant === 'v1-storyteller') return buildStorySystemInstruction(level);

  const role = FEATURE_ROLES[feature ?? 'default'] ?? FEATURE_ROLES.default;

  return `${AI_BASE_SYSTEM_INSTRUCTION}
${role}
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

export function buildDailyVocabularyPrompt({
  level,
  count,
  excludeWords = [],
}: {
  level: string;
  count: number;
  excludeWords?: string[];
}) {
  const exclusionBlock =
    excludeWords.length > 0
      ? `Do not repeat any of these German words: ${excludeWords.join(', ')}.`
      : '';

  return `Generate exactly ${count} common and useful German vocabulary words for a ${level} learner.
${exclusionBlock}
For each item, return:
- word
- translation
- pos
- synonyms: 2 to 3 common synonyms
- antonyms: 2 to 3 common antonyms
Keep the list varied, practical, and appropriate for CEFR level ${level}.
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
Return JSON with:
- word
- translation
- pronunciation: simplified English-style phonetics
- grammar: short part-of-speech or grammar note
- synonyms: 2 to 3 common synonyms
- antonyms: 2 to 3 common antonyms
- examples: 1 to 2 objects with german and english
- example: the first German example sentence from the examples list
Return valid JSON only.`;
  }

  return `Find dictionary details for the German word or phrase "${searchTerm}".
Return JSON with:
- word
- translation
- pronunciation: simplified English-style phonetics
- grammar: short part-of-speech or grammar note
- synonyms: 2 to 3 common synonyms
- antonyms: 2 to 3 common antonyms
- examples: 1 to 2 objects with german and english
- example: the first German example sentence from the examples list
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
- article: der, die, das, or empty string when not needed
- gender: masculine, feminine, neuter, or empty string when not needed
- partOfSpeech: noun, verb, adjective, adverb, phrase, or other
- examples: 1 to 2 natural German example sentences with English translations, as objects with de and en
Use practical vocabulary from standard German usage.
Return valid JSON only.`;
}

export function buildFlashcardEnrichmentPrompt({
  level,
  word,
}: {
  level: string;
  word: string;
}) {
  return `Create a learner-ready German flashcard for the word or phrase "${word}" at CEFR level ${level}.
Return JSON with:
- word: normalized German word or phrase
- translation: concise English translation
- article: der, die, das, or empty string when not needed
- gender: masculine, feminine, neuter, or empty string when not needed
- partOfSpeech: noun, verb, adjective, adverb, phrase, or other
- pronunciation: simplified English-style phonetics
- level: best-fit CEFR level from A1, A2, B1, B2, C1, or C2
- theme: short useful theme label when one is obvious, otherwise empty string
- tags: 2 to 4 short practical tags
- examples: 1 to 2 natural German example sentences with English translations, as objects with de and en
Keep the wording practical, correct, and appropriate for level ${level}.
Return valid JSON only.`;
}

export function createSchemaName(base: string) {
  return `sprako_${base}`;
}

export function buildGrammarQuizQuestionPrompt({
  topic,
  level,
  existingPrompts = [],
}: {
  topic: string;
  level: string;
  existingPrompts?: string[];
}) {
  const avoidBlock =
    existingPrompts.length > 0
      ? `Do not repeat these existing questions: ${existingPrompts.slice(0, 3).join(' | ')}.`
      : '';
  return `Generate one multiple-choice quiz question about the German grammar topic "${topic}" for a ${level} learner.
${avoidBlock}
The question must test practical usage with a realistic German sentence, not just definitions.
Return JSON with:
- question: the question prompt in English
- options: array of exactly 3 or 4 short German answer strings
- correctIndex: 0-based index of the correct option
- explanation: one sentence explaining why the answer is correct
Return valid JSON only.`;
}

export const aiSchemaNames = {
  wordEnrichment: createSchemaName('word_enrichment'),
  storyResult: createSchemaName('story_result'),
  grammarExplanation: createSchemaName('grammar_explanation'),
  dailyVocabulary: createSchemaName('daily_vocabulary'),
  dictionaryLookup: createSchemaName('dictionary_lookup'),
  flashcardEnrichment: createSchemaName('flashcard_enrichment'),
  themedVocabulary: createSchemaName('themed_vocabulary'),
  wordSuggestions: createSchemaName('word_suggestions'),
  grammarQuizQuestion: createSchemaName('grammar_quiz_question'),
};

export type PromptResultTypes = {
  wordEnrichment: AIWordEnrichment;
  storyResult: AIStoryResult;
  grammarExplanation: AIGrammarExplanation;
  dailyVocabulary: AIDailyVocabularyEntry[];
  dictionaryLookup: AIDictionaryEntry;
  flashcardEnrichment: AIFlashcardEnrichmentResult;
  themedVocabulary: AIThemedVocabularyItem[];
  wordSuggestions: string[];
  grammarQuizQuestion: AIGrammarQuizQuestion;
};
