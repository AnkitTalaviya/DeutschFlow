import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 1 ──────────────────────────────────────────────────────────────────
export const c1Chapter01: LearningChapter = {
  id: 'c1-chapter-01-bridge-b2-to-fluency',
  level: 'C1',
  order: 1,
  title: 'C1 Bridge: From B2 to Advanced Fluency',
  subtitle: 'Diagnose your B2 foundations and build toward near-native flexibility.',
  realLifeGoal: 'Communicate in German with fluency and precision — no gaps, no hesitation, no register errors.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  outcomes: [
    'Identify remaining B2 weak areas (register, precision, clause complexity).',
    'Use advanced sentence combinations that feel natural rather than constructed.',
    'Switch registers fluently between formal, academic, and conversational.',
    'Write a structured paragraph that a native speaker would not identify as "learner German".',
  ],
  grammarTopicIds: [
    'c1-b2-review-sentence-complexity',
    'c1-register-switching-formal-informal',
    'c1-advanced-clause-combinations',
    'c1-precision-expression-intro',
  ],
  vocabThemes: ['C1 Bridge Vocabulary', 'Register & Style'],
  pronunciationFocus: ['natural sentence rhythm at C1', 'register-appropriate intonation', 'filler word reduction'],
  storyPrompt: {
    title: 'Das erste Gespräch auf C1-Niveau',
    topic: 'a professional meeting where precise, register-appropriate German is expected — the challenge of near-native expression',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-bridge',
  },
  listeningPrompt: {
    title: 'Authentic German professional dialogue',
    task: 'Listen for register switches (formal to informal and back), notice hedging language, and identify any sentences you would struggle to produce spontaneously.',
  },
  writingPrompt: {
    title: 'C1 self-assessment',
    prompt: 'Write 80–100 words reflecting on your current German level. Which areas feel natural? Which still feel constructed? Use formal register throughout, including at least one complex relative clause and one advanced connector.',
    minWords: 80,
  },
  activities: activities('c1-chapter-01-bridge-b2-to-fluency', {
    grammar: 'B2 review: register, clause complexity, precision — diagnosing gaps',
    flashcards: 'C1 bridging vocabulary and register-specific expressions',
    pronunciation: 'Natural C1 rhythm, register-appropriate intonation',
    story: 'Das erste Gespräch auf C1-Niveau',
    quiz: 'B2/C1 boundary: register, syntax, and precision quiz',
    listening: 'Authentic professional dialogue with register switching',
    writing: 'C1 self-assessment paragraph',
    speaking: 'Introduce yourself at C1 level — precise, fluent, no learner markers',
  }),
  completionRules: completionRules('c1-chapter-01-bridge-b2-to-fluency', 30),
};

// ── Chapter 2 ──────────────────────────────────────────────────────────────────
export const c1Chapter02: LearningChapter = {
  id: 'c1-chapter-02-precision-expression',
  level: 'C1',
  order: 2,
  title: 'Precision in Expression & Advanced Sentence Structuring',
  subtitle: 'Say exactly what you mean — with emphasis, inversion, and style variation.',
  realLifeGoal: 'Express nuanced, precisely calibrated ideas in German with the full range of structural options available.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-01-bridge-b2-to-fluency',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use fronting (Topikalisierung) to shift emphasis intentionally.',
    'Build correctly inverted sentences for stylistic effect.',
    'Distinguish between synonyms with precise connotation differences.',
    'Rewrite the same idea at three different stylistic registers.',
  ],
  grammarTopicIds: [
    'c1-topicalization-emphasis-fronting',
    'c1-inversion-stylistic',
    'c1-synonym-precision-connotation',
    'c1-multi-clause-precision-structuring',
  ],
  vocabThemes: ['Precision Vocabulary', 'Synonyms & Connotations'],
  pronunciationFocus: ['emphasis through fronting', 'contrastive stress for precision', 'formal sentence cadence'],
  storyPrompt: {
    title: 'Nicht die Frage, sondern die Antwort',
    topic: 'a philosophical essay-like reflection on precision in thought and language',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-precision',
  },
  listeningPrompt: {
    title: 'A formal lecture excerpt',
    task: 'Note every sentence where the speaker uses inversion or fronting. Decide in each case: what effect does the word order choice have?',
  },
  writingPrompt: {
    title: 'Rewrite for precision and style',
    prompt: 'Take this sentence and rewrite it three times at different style levels (everyday, formal, academic): "Das Problem ist nicht einfach zu lösen." Each version should be 15–25 words and convey a meaningfully different register or emphasis.',
    minWords: 50,
  },
  activities: activities('c1-chapter-02-precision-expression', {
    grammar: 'Fronting/topicalization, inversion for emphasis, synonym precision, multi-clause structuring',
    flashcards: 'High-precision C1 vocabulary with connotation notes',
    pronunciation: 'Contrastive stress, emphasis through word order, formal cadence',
    story: 'Nicht die Frage, sondern die Antwort',
    quiz: 'Precision expression: emphasis, connotation, and structuring quiz',
    listening: 'Formal lecture with fronting and inversion examples',
    writing: 'Three-register rewrite task',
    speaking: 'Say the same idea three ways: casual, formal, academic',
  }),
  completionRules: completionRules('c1-chapter-02-precision-expression', 35),
};

// ── Chapter 3 ──────────────────────────────────────────────────────────────────
export const c1Chapter03: LearningChapter = {
  id: 'c1-chapter-03-advanced-connectors',
  level: 'C1',
  order: 3,
  title: 'Advanced Connectors & Discourse Markers',
  subtitle: 'Build cohesive arguments with the full range of C1 discourse connectors.',
  realLifeGoal: 'Write and speak with the paragraph-level cohesion of a native academic speaker — no connector gaps, no unnatural transitions.',
  estimatedMinutes: 105,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-02-precision-expression',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use C1-level connectors: dennoch, folglich, insofern, infolgedessen, gleichwohl, nichtsdestotrotz.',
    'Distinguish subtle differences: jedoch vs dennoch, daher vs folglich.',
    'Structure multi-paragraph academic text with appropriate discourse flow.',
    'Identify and correct weak transitions in sample texts.',
  ],
  grammarTopicIds: [
    'c1-connectors-dennoch-folglich-insofern',
    'c1-connectors-infolgedessen-gleichwohl',
    'c1-discourse-marker-distinctions',
    'c1-paragraph-cohesion-academic',
  ],
  vocabThemes: ['Academic Discourse', 'Formal Connectors'],
  pronunciationFocus: ['connector prominence in academic speech', 'multi-sentence paragraph pacing', 'formal spoken discourse rhythm'],
  storyPrompt: {
    title: 'Der Zusammenhang',
    topic: 'an academic essay excerpt on a social question — dense with formal connectors showing their natural use in flow',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-connectors',
  },
  listeningPrompt: {
    title: 'Academic lecture or panel discussion',
    task: 'Map the discourse structure: identify every connector used, note its function (concession, consequence, contrast, addition), and decide whether a simpler connector would sound more natural or less precise.',
  },
  writingPrompt: {
    title: 'A 150-word academic paragraph',
    prompt: 'Write a 120–150 word academic paragraph arguing a position on any topic. Use at least: one dennoch or gleichwohl (concession), one folglich or infolgedessen (consequence), one insofern (qualification), and one nichtsdestotrotz or dessen ungeachtet.',
    minWords: 120,
  },
  activities: activities('c1-chapter-03-advanced-connectors', {
    grammar: 'C1 connectors: dennoch, folglich, insofern, infolgedessen, gleichwohl, nichtsdestotrotz',
    flashcards: 'C1 formal connector vocabulary and academic discourse phrases',
    pronunciation: 'Connector prominence and paragraph pacing',
    story: 'Der Zusammenhang',
    quiz: 'Connector choice, placement, and register quiz',
    listening: 'Academic lecture with dense discourse marker usage',
    writing: '150-word academic paragraph with C1 connectors',
    speaking: 'Summarize an argument using only C1-level connectors — no weil, aber, oder',
  }),
  completionRules: completionRules('c1-chapter-03-advanced-connectors', 35),
};

// ── Chapter 4 ──────────────────────────────────────────────────────────────────
export const c1Chapter04: LearningChapter = {
  id: 'c1-chapter-04-indirect-speech-mastery',
  level: 'C1',
  order: 4,
  title: 'Indirect Speech — Konjunktiv I & II Mastery',
  subtitle: 'Report any statement, question, or command with complete accuracy and natural fluency.',
  realLifeGoal: 'Read a German newspaper article and reproduce any quoted statement in perfect indirect speech — including ambiguous cases and formal register.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-03-advanced-connectors',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Konjunktiv I for all person/tense combinations without hesitation.',
    'Identify when Konjunktiv I is ambiguous and apply the correct Konjunktiv II fallback.',
    'Handle indirect questions, commands, and exclamations.',
    'Write a journalistic paragraph that reports multiple sources in indirect speech.',
  ],
  grammarTopicIds: [
    'c1-konjunktiv-i-full-paradigm',
    'c1-konjunktiv-i-ii-ambiguity-fallback',
    'c1-indirect-questions-commands',
    'c1-indirect-speech-journalistic',
  ],
  vocabThemes: ['Reporting Verbs Advanced', 'News & Academic Citations'],
  pronunciationFocus: ['journalistic reading intonation', 'Konjunktiv I distinctive endings in speech', 'citation vs direct speech contrast'],
  storyPrompt: {
    title: 'Der Bericht',
    topic: 'a political news report using extended indirect speech — multiple sources, multiple moods, journalistic style',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-indirect-speech',
  },
  listeningPrompt: {
    title: 'A news broadcast with multiple source citations',
    task: 'For each reported statement, identify: which mood is used? Is it Konjunktiv I or II? Is there a fallback? Which reporting verb introduces each statement?',
  },
  writingPrompt: {
    title: 'A journalistic paragraph with reported speech',
    prompt: 'Write 100–130 words as a journalist reporting on a press conference. Use indirect speech throughout with Konjunktiv I, apply Konjunktiv II fallbacks where required, include at least one indirect question and one reported command.',
    minWords: 100,
  },
  activities: activities('c1-chapter-04-indirect-speech-mastery', {
    grammar: 'Konjunktiv I full paradigm, fallback rules, indirect questions/commands, journalistic usage',
    flashcards: 'Advanced reporting verbs and journalism vocabulary',
    pronunciation: 'Journalistic intonation and Konjunktiv I endings in natural speech',
    story: 'Der Bericht',
    quiz: 'Konjunktiv I/II selection, fallback rules, and indirect speech structures',
    listening: 'News broadcast with complex indirect speech',
    writing: 'Journalistic paragraph with reported speech',
    speaking: 'Report a conversation you had — in full Konjunktiv I, formal register',
  }),
  completionRules: completionRules('c1-chapter-04-indirect-speech-mastery', 35),
};
