import { AI_SYSTEM_PROMPT } from '../../constants';
import type { FluencySignals } from '../speech/fluency';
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
  AIWritingFeedback,
  JSONSchema,
} from './types';

export const AI_BASE_SYSTEM_INSTRUCTION = `${AI_SYSTEM_PROMPT}
Use concise, learner-friendly German pedagogy.
Return plain text or JSON exactly as requested.
Never wrap JSON in markdown code fences.`;

export const aiSchemas = {
  speakingFeedback: {
    type: 'object',
    properties: {
      correctedText: { type: 'string' },
      issues: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            original:    { type: 'string' },
            corrected:   { type: 'string' },
            kind:        { type: 'string', enum: ['error', 'unnatural', 'alternative'] },
            category:    { type: 'string' },
            explanation: { type: 'string' },
            severity:    { type: 'string', enum: ['high', 'medium', 'low'] },
            confidence:  { type: 'number' },
          },
          required: ['original', 'corrected', 'kind', 'category', 'explanation', 'severity', 'confidence'],
        },
      },
      fluencyComment:    { type: 'string' },
      vocabularyComment: { type: 'string' },
      strengths:         { type: 'array', items: { type: 'string' } },
      drill:             { type: 'string' },
      cefrEstimate:      { type: 'string' },
    },
    required: ['correctedText', 'issues', 'fluencyComment', 'vocabularyComment', 'strengths', 'drill', 'cefrEstimate'],
  } satisfies JSONSchema,
  writingFeedback: {
    type: 'object',
    properties: {
      correctedText: { type: 'string' },
      issues: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            original:    { type: 'string' },
            corrected:   { type: 'string' },
            kind:        { type: 'string', enum: ['error', 'unnatural', 'alternative'] },
            category:    { type: 'string' },
            explanation: { type: 'string' },
            severity:    { type: 'string', enum: ['high', 'medium', 'low'] },
            confidence:  { type: 'number' },
          },
          required: ['original', 'corrected', 'kind', 'category', 'explanation', 'severity', 'confidence'],
        },
      },
      strengths:           { type: 'array', items: { type: 'string' } },
      vocabularyFeedback:  { type: 'string' },
      coherenceFeedback:   { type: 'string' },
      cefrEstimate:        { type: 'string' },
      recommendedPractice: { type: 'array', items: { type: 'string' } },
    },
    required: ['correctedText', 'issues', 'strengths', 'vocabularyFeedback', 'coherenceFeedback', 'cefrEstimate', 'recommendedPractice'],
  } satisfies JSONSchema,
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

/**
 * Language policy for generated grammar content — see docs/german-only-plan.md §0/§0a.
 * This does not invent a policy; it applies the one the project already settled.
 *
 *   R2  A1 and A2 grammar explanations stay ENGLISH — an explicit exception.
 *   R3  B1 and above are GERMAN ONLY.
 *   R4  Calibration follows the ITEM's level, never the learner's.
 *
 * Until now `buildGrammarPrompt` asked for an English explanation at every level, so
 * AI-generated B1–C2 grammar explanations broke the product's own rule on every call.
 */
export function isGermanOnlyGrammarLevel(level: string): boolean {
  return /^\s*(B1|B2|C1|C2)\s*$/i.test(level);
}

/**
 * §0a: teach each level in the language of the level just below it, so the learner
 * spends effort on the new structure rather than on decoding the prose. Example
 * sentences stay at the topic's real level — they are what the learner is aiming at.
 *
 * The word ceilings are §0a rule 3; sentence length carries more load than vocabulary.
 */
const EXPLANATION_REGISTER: Record<string, { prose: string; maxWords: number }> = {
  B1: { prose: 'A2–B1', maxWords: 18 },
  B2: { prose: 'B1',    maxWords: 22 },
  C1: { prose: 'B2',    maxWords: 26 },
  C2: { prose: 'C1',    maxWords: 30 },
};

export function buildGrammarPrompt({
  topic,
  level,
}: {
  topic: string;
  level: string;
}) {
  if (!isGermanOnlyGrammarLevel(level)) {
    // A1 / A2 — English, and now it SAYS so.
    //
    // This prompt never stated a language. It happened to produce English while the
    // system instruction cast every call as "a master German storyteller and linguist",
    // and flipped to German the moment that was re-cast as "a German grammar teacher" —
    // caught by a real call, not by reading. Compliance that depends on an unrelated
    // sentence elsewhere in the request is not compliance, so the rule is explicit here.
    return `Explain the German grammar topic "${topic}" for a ${level} learner.

LANGUAGE: Write the explanation, the rules and the pitfalls in ENGLISH. A1 and A2 are
taught in English — a deliberate exception to this app's German-only rule, not an
oversight. German belongs only in the example sentences and in grammar terms
(Akkusativ, Nebensatz).

Use standard Goethe-style pedagogy.
Return JSON with:
- topic
- explanation
- rules: list of key rules
- examples: list of objects with german (the German sentence) and english (its English translation)
- common_pitfalls: list of common mistakes learners make
Return valid JSON only.`;
  }

  const register = EXPLANATION_REGISTER[level.trim().toUpperCase()] ?? EXPLANATION_REGISTER.B1;

  return `Erkläre das deutsche Grammatikthema "${topic}" für Niveau ${level}.

SPRACHE: Alles auf Deutsch. Kein Englisch — nirgends, in keinem Feld.

REGISTER DER ERKLÄRUNG: ${register.prose}-Deutsch. Die Erklärung muss LEICHTER sein als
die Grammatik, die sie erklärt. Kurze Sätze (höchstens ${register.maxWords} Wörter), ein
Gedanke pro Satz, häufige Wörter.

Erkläre eine Struktur NIE mit derselben Struktur — Konjunktiv II erklärst du im Indikativ.
Grammatikbegriffe (Akkusativ, Nebensatz, Partizip, Konjunktiv II) bleiben und werden
konsequent benutzt; sie sind auf diesem Niveau die richtigen Fachwörter.

Die Beispielsätze bleiben auf Niveau ${level} — sie sind das Ziel, nicht die Erklärung.

Antworte mit JSON:
- topic
- explanation: die Erklärung
- rules: Liste der wichtigsten Regeln
- examples: Liste von Objekten mit "german" und "english".
  ACHTUNG: Das Feld heißt "english", enthält aber eine KURZE, EINFACHE DEUTSCHE
  Erklärung des Beispiels — kein Englisch. Der Feldname bleibt nur, damit die App
  ihn weiter lesen kann.
- common_pitfalls: typische Fehler von Lernenden
Nur gültiges JSON.`;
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

/**
 * Writing feedback, structured.
 *
 * This prompt used to live inline in ChapterDetailPage.tsx and asked for a free-text
 * blob shaped by "Score: [X/100] / Mistakes: / Corrected version: / Tip:". Three things
 * were wrong with that: nothing could be validated, an unvalidated score was rendered as
 * if it meant something, and there was no way for the model to say "this is valid German
 * phrased differently" other than by calling it a mistake.
 *
 * LANGUAGE: English, deliberately and explicitly. docs/german-only-plan.md governs
 * quizzes (R1) and grammar explanations (R2/R3) and says nothing about writing feedback,
 * so making it German would be inventing policy. It is pinned rather than left to the
 * model's default, because that default is exactly what silently flipped A1/A2 grammar
 * explanations into German — see docs/ai-audit.md §11.
 */
export function buildWritingFeedbackPrompt({
  level,
  chapterTitle,
  task,
  minWords,
  text,
}: {
  level: string;
  chapterTitle: string;
  task: string;
  minWords: number;
  text: string;
}) {
  return `A learner has written a German text for a CEFR ${level} writing task. Assess it.

Chapter: ${chapterTitle}
Task: ${task}
Minimum words required: ${minWords}

Learner's text:
"""
${text}
"""

TWO FAILURES MATTER EQUALLY, and you must avoid both:

  · Marking correct German as wrong. The learner stops trusting you.
  · Missing a real mistake. The learner keeps making it.

So: report EVERY genuine grammatical error, confidently and without hedging. Wrong
auxiliary (habe/bin), wrong case, wrong gender, wrong verb position, wrong ending — these
are errors, and staying silent about them is not caution, it is a failure to teach.

At the same time, German usually allows several correct phrasings. If the learner's
wording is grammatically valid, it is NOT an error, however you would have written it.

Classify every observation:

- "error"       — grammatically wrong. It breaks a rule of German. Report all of these.
- "unnatural"   — grammatically valid, but a German speaker would rarely say it.
                  A suggestion. Never call it a mistake.
- "alternative" — valid German, simply a different choice from yours. Not a fault at all.

The distinction is about GRAMMAR, not about taste. When something is genuinely
ungrammatical, say so with high confidence. When it is merely not your preference, it
belongs in "unnatural" or "alternative".

Set "confidence" between 0 and 1: how sure you are that this classification is right.

"correctedText" must fix EVERY error you found, and change nothing else. Do not restyle
the learner's writing to your own taste — it is their text, and they should recognise it.
If there are no errors, return their text unchanged and report an empty issues list.

Write your feedback in ENGLISH. German belongs in the quoted examples and corrections.

"cefrEstimate" is an estimate of the level this text demonstrates (A1-C2). It is a
rough impression, not a placement test.

Return valid JSON only.`;
}

/**
 * Spoken-practice feedback.
 *
 * The fluency numbers are MEASURED (src/lib/speech/fluency.ts) and handed to the model
 * as facts. It interprets them; it does not estimate them. The old version asked for
 * "notes on fluency and delivery" given nothing but a normalised transcript, which is
 * an invitation to invent — a transcript has no timing, no hesitation and no sound in
 * it at all.
 */
export function buildSpeakingFeedbackPrompt({
  level,
  goal,
  transcript,
  fluency,
}: {
  level: string;
  goal: string;
  transcript: string;
  fluency: FluencySignals;
}) {
  const rate = fluency.wordsPerMinute === null
    ? 'not measurable (recording too short)'
    : `${fluency.wordsPerMinute} words per minute`;

  return `A learner spoke German for a CEFR ${level} practice task. Assess what they said.

Speaking goal: ${goal}

MEASURED from the recording — these are facts, not estimates. Use them; do not invent
your own numbers and do not contradict them:
- spoke for ${fluency.durationSeconds} seconds
- ${fluency.wordCount} words, ${rate}
- ${fluency.pauseCount} noticeable pauses, longest ${fluency.longestPauseSeconds}s
- hesitation sounds transcribed: ${fluency.hesitationMarkers.length}
- immediate word repetitions: ${fluency.possibleRepetitions.length}

Limits of this measurement, which you must respect:
${fluency.caveats.map((c) => `- ${c}`).join('\n')}

Transcript (speech recognition output — punctuation and capitalisation are the
recogniser's, not the learner's, so never treat them as mistakes):
"""
${transcript}
"""

DO NOT COMMENT ON PRONUNCIATION, ACCENT OR INTONATION. You did not hear the learner;
you are reading a transcript. Saying anything about how they sounded would be a guess
presented as feedback.

Judge only what is actually visible:
- GRAMMAR and VOCABULARY, from the words in the transcript
- FLUENCY, from the measured numbers above and from incomplete or abandoned sentences

Classify each issue the same way as written feedback:
- "error"       — grammatically wrong
- "unnatural"   — valid German, but rarely said this way
- "alternative" — valid German, simply a different choice. Not a fault.

Report every genuine grammatical error confidently, and leave valid German alone.
Spoken German is not written German: incomplete sentences, "und dann", and simple
connectors are normal in speech and are NOT errors.

Write in ENGLISH. German belongs in the quoted examples and corrections.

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
      ? `Wiederhole diese Fragen NICHT: ${existingPrompts.slice(0, 3).join(' | ')}.`
      : '';

  // R1 of docs/german-only-plan.md: quizzes are German only — prompts, options AND
  // explanations, at every level, with no A1/A2 exception. That exception (R2) covers
  // grammar *explanations*, not quizzes, and all 540 static questions were converted.
  // This prompt asked for "the question prompt in English", so every AI-generated
  // question arrived in English beside German static ones on the same screen.
  return `Schreibe eine Multiple-Choice-Frage zum deutschen Grammatikthema "${topic}" für Niveau ${level}.
${avoidBlock}
Die Frage muss die praktische Anwendung prüfen — mit einem realistischen deutschen Satz,
nicht als Definitionsfrage.

SPRACHE: Alles auf Deutsch — Frage, Antwortmöglichkeiten und Erklärung. Kein Englisch.
Halte die Sprache auf Niveau ${level}.

Antworte mit JSON:
- question: die Frage auf Deutsch
- options: genau 3 oder 4 kurze deutsche Antwortmöglichkeiten
- correctIndex: 0-basierter Index der richtigen Antwort
- explanation: ein Satz auf Deutsch, warum die Antwort richtig ist
Nur gültiges JSON.`;
}

export const aiSchemaNames = {
  speakingFeedback: createSchemaName('speaking_feedback'),
  writingFeedback: createSchemaName('writing_feedback'),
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
  writingFeedback: AIWritingFeedback;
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
