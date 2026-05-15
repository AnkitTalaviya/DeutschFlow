import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 9 ──────────────────────────────────────────────────────────────────
export const b2Chapter09: LearningChapter = {
  id: 'b2-chapter-09-konjunktiv-ii',
  level: 'B2',
  order: 9,
  title: 'Hypothetical Thinking with Konjunktiv II',
  subtitle: 'Express wishes, unreal conditions, and polite requests with Konjunktiv II.',
  realLifeGoal: 'Use Konjunktiv II naturally for hypothetical scenarios, polite requests, and unreal conditions in conversation and writing.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-08-argumentation',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Konjunktiv II with würde + Infinitiv for most verbs.',
    'Use irregular forms: wäre, hätte, könnte, müsste, dürfte, sollte.',
    'Build complex conditional sentences (Wenn…hätte/wäre… + würde/hätte).',
    'Use Konjunktiv II for polite distancing and hypothetical discourse.',
  ],
  grammarTopicIds: [
    'b2-konjunktiv-ii-wuerde-forms',
    'b2-konjunktiv-ii-irregular-haette-waere',
    'b2-conditional-complex-hypothetical',
    'b2-konjunktiv-ii-past-haette-gekonnt',
  ],
  vocabThemes: ['Hypothetical Language', 'Wishes & Regrets'],
  pronunciationFocus: ['würde vs wurde distinction', 'conditional clause intonation', 'hätte/wäre unstressed rhythm'],
  storyPrompt: {
    title: 'Wenn das Leben anders verlaufen wäre',
    topic: 'reflecting on a fork-in-the-road life decision — heavy Konjunktiv II throughout',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-konjunktiv-ii',
  },
  listeningPrompt: {
    title: 'A conversation about unfulfilled plans',
    task: 'Identify every Konjunktiv II form. Decide: is it expressing a wish, a hypothetical, a polite request, or a past regret?',
  },
  writingPrompt: {
    title: 'If things had been different',
    prompt: 'Write 70–90 words imagining how your life would be different if one thing had changed. Use: at least two würde constructions, at least two hätte/wäre irregular forms, and one complex conditional (Wenn ich…hätte, würde ich…).',
    minWords: 70,
  },
  activities: activities('b2-chapter-09-konjunktiv-ii', {
    grammar: 'Konjunktiv II: würde forms, irregular hätte/wäre, past hypotheticals, polite use',
    flashcards: 'Hypothetical expressions, wishes, and conditional vocabulary',
    pronunciation: 'würde vs wurde and conditional intonation',
    story: 'Wenn das Leben anders verlaufen wäre',
    quiz: 'Konjunktiv II formation and usage quiz',
    listening: 'Conversation about unfulfilled plans and regrets',
    writing: 'Hypothetical life reflection paragraph',
    speaking: 'Describe your ideal life using Konjunktiv II',
  }),
  completionRules: completionRules('b2-chapter-09-konjunktiv-ii', 30),
};

// ── Chapter 10 ──────────────────────────────────────────────────────────────────
export const b2Chapter10: LearningChapter = {
  id: 'b2-chapter-10-reported-speech',
  level: 'B2',
  order: 10,
  title: 'Reported Speech — Indirekte Rede',
  subtitle: 'Report what others said accurately with Konjunktiv I and its fallbacks.',
  realLifeGoal: 'Report statements, questions, and commands from news, meetings, and conversations accurately and naturally.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-09-konjunktiv-ii',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Konjunktiv I for all common verb types.',
    'Know when Konjunktiv I is ambiguous and fall back to Konjunktiv II.',
    'Report questions and commands in indirect speech.',
    'Use indirect speech in formal writing (news, academic, official).',
  ],
  grammarTopicIds: [
    'b2-konjunktiv-i-formation',
    'b2-konjunktiv-i-fallback-ii',
    'b2-reported-questions-commands',
    'b2-indirect-speech-formal-register',
  ],
  vocabThemes: ['News & Media', 'Reporting Verbs'],
  pronunciationFocus: ['Konjunktiv I ending stress (-e, -est, -e)', 'reporting verb choice rhythm', 'news-reading intonation'],
  storyPrompt: {
    title: 'Was der Minister sagte',
    topic: 'a political press conference reported in full indirect speech — Konjunktiv I throughout',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-reported-speech',
  },
  listeningPrompt: {
    title: 'A news broadcast reporting statements',
    task: 'Every time you hear a reporting verb (sagte, erklärte, behauptete), identify whether the following clause uses Konjunktiv I or II and why.',
  },
  writingPrompt: {
    title: 'Report a news story',
    prompt: 'In 70–90 words, report what someone (a politician, expert, or friend) said about a current topic. Use indirect speech with Konjunktiv I, fall back to Konjunktiv II at least once, and include a reported question.',
    minWords: 70,
  },
  activities: activities('b2-chapter-10-reported-speech', {
    grammar: 'Konjunktiv I formation, fallback to II, reported questions/commands, formal register',
    flashcards: 'Reporting verbs, news vocabulary, and indirect speech expressions',
    pronunciation: 'News reading intonation and Konjunktiv I endings',
    story: 'Was der Minister sagte',
    quiz: 'Konjunktiv I vs II indirect speech quiz',
    listening: 'News broadcast with indirect speech',
    writing: 'Report a news story in full indirect speech',
    speaking: 'Report what a friend or news figure said using Konjunktiv I',
  }),
  completionRules: completionRules('b2-chapter-10-reported-speech', 25),
};

// ── Chapter 11 ──────────────────────────────────────────────────────────────────
export const b2Chapter11: LearningChapter = {
  id: 'b2-chapter-11-nominalization',
  level: 'B2',
  order: 11,
  title: 'Nominalization — Nominalstil',
  subtitle: 'Understand and produce the formal nominalized style of academic and official German.',
  realLifeGoal: 'Read and write formal German documents, reports, and academic texts without feeling lost by the dense noun-heavy style.',
  estimatedMinutes: 90,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-10-reported-speech',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Convert verbs and adjectives into nouns (die Entscheidung, das Scheitern, die Möglichkeit).',
    'Recognize and produce Nominalstil in formal sentences.',
    'Understand prepositional phrases that replace subordinate clauses.',
    'Simplify overly nominalized texts by converting to verbal style.',
  ],
  grammarTopicIds: [
    'b2-nominalization-verb-to-noun',
    'b2-nominalization-adj-to-noun',
    'b2-nominalstil-formal-phrases',
    'b2-nominalstil-vs-verbalstil',
  ],
  vocabThemes: ['Academic Language', 'Official Documents'],
  pronunciationFocus: ['compound noun stress (main stress = first element)', 'bureaucratic sentence cadence', 'abstract noun endings'],
  storyPrompt: {
    title: 'Die Genehmigung',
    topic: 'navigating official German paperwork — a formally written document full of Nominalstil',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-nominalization',
  },
  listeningPrompt: {
    title: 'An official announcement or report',
    task: 'Find five nominalized nouns and write the verbal version of each (e.g., die Einführung → einführen / man führt ein).',
  },
  writingPrompt: {
    title: 'A formal report paragraph',
    prompt: 'Write 60–80 words summarizing a real or fictional situation in formal Nominalstil. Then rewrite the same content in everyday verbal style. Compare the two versions below your submission.',
    minWords: 60,
  },
  activities: activities('b2-chapter-11-nominalization', {
    grammar: 'Verb/adjective → noun conversion, Nominalstil, prepositional phrase replacement',
    flashcards: 'Abstract nouns and formal German vocabulary',
    pronunciation: 'Compound noun stress and bureaucratic cadence',
    story: 'Die Genehmigung',
    quiz: 'Nominalization transformation and recognition quiz',
    listening: 'Official report with dense Nominalstil',
    writing: 'Formal report in Nominalstil + verbal-style rewrite',
    speaking: 'Read a Nominalstil sentence aloud, then paraphrase it in simple German',
  }),
  completionRules: completionRules('b2-chapter-11-nominalization', 30),
};

// ── Chapter 12 ──────────────────────────────────────────────────────────────────
export const b2Chapter12: LearningChapter = {
  id: 'b2-chapter-12-academic-language',
  level: 'B2',
  order: 12,
  title: 'Academic & Abstract Language',
  subtitle: 'Understand generalization, abstraction, and academic discourse patterns in German.',
  realLifeGoal: 'Read a German newspaper editorial, university text, or formal report and understand it without frustration.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-11-nominalization',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use generalization phrases (Im Allgemeinen, Es lässt sich sagen, dass).',
    'Handle abstract vocabulary (die Auswirkung, der Zusammenhang, die Tendenz).',
    'Follow argumentation logic in academic texts.',
    'Write in academic style: impersonal, nominalized, and referenced.',
  ],
  grammarTopicIds: [
    'b2-academic-generalization-phrases',
    'b2-impersonal-constructions-es-laesst-sich',
    'b2-abstract-vocabulary-building',
    'b2-academic-text-structure',
  ],
  vocabThemes: ['Academic Vocabulary', 'Abstract Concepts'],
  pronunciationFocus: ['academic lecture pacing', 'abstract noun stress patterns', 'impersonal construction rhythm'],
  storyPrompt: {
    title: 'Der Forschungsbericht',
    topic: 'a researcher presenting findings at a conference — academic language throughout',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-academic',
  },
  listeningPrompt: {
    title: 'A university lecture excerpt',
    task: 'Identify generalizations, impersonal constructions, and abstract nouns. Note which you could replace with simpler language and which are essential to the academic register.',
  },
  writingPrompt: {
    title: 'A short academic summary',
    prompt: 'Write 70–90 words summarizing a topic of your choice (education, environment, technology) in academic style. Include at least: one generalization phrase, one es lässt sich construction, and three abstract nouns.',
    minWords: 70,
  },
  activities: activities('b2-chapter-12-academic-language', {
    grammar: 'Generalization phrases, impersonal constructions, academic text structure',
    flashcards: 'Academic vocabulary and abstract German nouns',
    pronunciation: 'Lecture pacing and abstract noun stress',
    story: 'Der Forschungsbericht',
    quiz: 'Academic language comprehension and production quiz',
    listening: 'University lecture excerpt with academic vocabulary',
    writing: 'Short academic summary paragraph',
    speaking: 'Summarize a topic in 60 seconds using academic-register German',
  }),
  completionRules: completionRules('b2-chapter-12-academic-language', 35),
};
