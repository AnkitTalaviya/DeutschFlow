import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 5 ──────────────────────────────────────────────────────────────────
export const c1Chapter05: LearningChapter = {
  id: 'c1-chapter-05-passive-alternatives',
  level: 'C1',
  order: 5,
  title: 'Advanced Passive & Functional Alternatives',
  subtitle: 'Go beyond werden-passive — master the full system of impersonal and passive-like constructions.',
  realLifeGoal: 'Read an academic or technical German text and fully understand every passive construction — and produce equivalents naturally.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-04-indirect-speech-mastery',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Distinguish Vorgangspassiv (wird gemacht) from Zustandspassiv (ist gemacht).',
    'Use lassen + sich + Infinitiv as an elegant passive alternative.',
    'Form -bar/-lich adjectives as passive-equivalent predicates.',
    'Identify and produce man-constructions and Gerundiv in academic contexts.',
  ],
  grammarTopicIds: [
    'c1-zustandspassiv-sein-passive',
    'c1-lassen-reflexive-passive-alternatives',
    'c1-gerundiv-bar-lich',
    'c1-man-alternative-passive',
  ],
  vocabThemes: ['Technical & Scientific Language', 'Academic Register'],
  pronunciationFocus: ['Zustandspassiv vs Vorgangspassiv stress', '-bar/-lich adjective endings', 'academic sentence rhythm'],
  storyPrompt: {
    title: 'Das Experiment',
    topic: 'a scientific lab report narrated in academic German — rich with passive alternatives, -bar adjectives, and lassen-constructions',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-passive-alternatives',
  },
  listeningPrompt: {
    title: 'A science documentary excerpt',
    task: 'Identify every passive or passive-alternative construction. Decide for each: which alternative is used, and could you replace it with a different passive form without changing the meaning?',
  },
  writingPrompt: {
    title: 'A technical process description',
    prompt: 'Describe a technical, scientific, or industrial process in 100–130 words using academic German. Use at minimum: two werden-passives, one Zustandspassiv, one lassen + sich construction, and one -bar or -lich adjective.',
    minWords: 100,
  },
  activities: activities('c1-chapter-05-passive-alternatives', {
    grammar: 'Zustandspassiv, lassen-passive, Gerundiv, -bar/-lich, man-constructions',
    flashcards: 'Technical vocabulary, -bar/-lich adjectives, academic register phrases',
    pronunciation: 'Academic sentence rhythm and passive construction stress',
    story: 'Das Experiment',
    quiz: 'Passive form selection and passive alternative quiz',
    listening: 'Science documentary with diverse passive constructions',
    writing: 'Technical process description using all passive forms',
    speaking: 'Explain how something works using passive and passive alternatives',
  }),
  completionRules: completionRules('c1-chapter-05-passive-alternatives', 35),
};

// ── Chapter 6 ──────────────────────────────────────────────────────────────────
export const c1Chapter06: LearningChapter = {
  id: 'c1-chapter-06-nominalization-academic-style',
  level: 'C1',
  order: 6,
  title: 'Nominalization & Academic Writing Style',
  subtitle: 'Transform your German into the dense, precise register of academic prose.',
  realLifeGoal: 'Read a German university text without stumbling over Nominalstil — and write a paragraph that reads like an academic paper.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-05-passive-alternatives',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Convert verbs and adjectives into abstract nouns (Handlung → die Handlung, analysieren → die Analyse).',
    'Expand simple clauses into nominal phrases for academic density.',
    'Understand and produce extended attribute constructions before a noun.',
    'Balance Nominalstil with readability — know when to nominalize and when not to.',
  ],
  grammarTopicIds: [
    'c1-nominalization-verb-noun-conversion',
    'c1-nominalstil-academic',
    'c1-extended-attribute-phrases',
    'c1-abstract-noun-collocations',
  ],
  vocabThemes: ['Academic Writing', 'Abstract Nouns & Nominalizations'],
  pronunciationFocus: ['noun phrase stress in academic speech', 'reading dense Nominalstil aloud', 'abstract noun article reduction in spoken German'],
  storyPrompt: {
    title: 'Die Abhandlung',
    topic: 'an academic article excerpt on a social science topic — dense nominalization, extended attributes, and abstract reasoning',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-nominalization',
  },
  listeningPrompt: {
    title: 'A university lecture excerpt',
    task: 'Count every nominalized verb (die Entstehung, die Analyse). Where could the lecturer have used a verb clause instead? Which form is more natural in each case?',
  },
  writingPrompt: {
    title: 'Nominalized academic paragraph',
    prompt: 'Write a 110–140 word academic paragraph on a topic of your choice (education, environment, technology). Convert at least five verb constructions into nominal style (e.g. "Man untersucht" → "Die Untersuchung"). Include one extended attribute construction.',
    minWords: 110,
  },
  activities: activities('c1-chapter-06-nominalization-academic-style', {
    grammar: 'Verb-to-noun conversion, Nominalstil, extended attributes, abstract noun collocations',
    flashcards: 'Academic nominalization vocabulary and abstract noun patterns',
    pronunciation: 'Noun phrase stress and academic lecture pacing',
    story: 'Die Abhandlung',
    quiz: 'Nominalization conversion and academic style quiz',
    listening: 'University lecture with dense Nominalstil',
    writing: 'Academic paragraph with systematic nominalization',
    speaking: 'Explain a complex idea using Nominalstil — then restate it in plain German',
  }),
  completionRules: completionRules('c1-chapter-06-nominalization-academic-style', 35),
};

// ── Chapter 7 ──────────────────────────────────────────────────────────────────
export const c1Chapter07: LearningChapter = {
  id: 'c1-chapter-07-argumentation-essay',
  level: 'C1',
  order: 7,
  title: 'Argumentation & Essay Writing (Erörterung)',
  subtitle: 'Write a fully structured C1-level essay — thesis, argument, counter-argument, conclusion.',
  realLifeGoal: 'Write an Erörterung that would receive a passing score on the Goethe C1 or TestDaF writing section.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-06-nominalization-academic-style',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Structure a C1 essay: introduction with thesis, two-sided argumentation, counter-argument refutation, conclusion.',
    'Use C1 academic hedging language (Es lässt sich argumentieren, dass; Man könnte einwenden).',
    'Integrate evidence and examples with appropriate academic phrases.',
    'Write a conclusion that synthesizes rather than merely summarizes.',
  ],
  grammarTopicIds: [
    'c1-essay-structure-erorterung',
    'c1-thesis-refutation-language',
    'c1-academic-hedging-language',
    'c1-concession-refutation-advanced',
  ],
  vocabThemes: ['Argumentation', 'Academic Essay Phrases'],
  pronunciationFocus: ['essay structure signal phrases aloud', 'hedging and modal intonation', 'argument-conclusion prosody'],
  storyPrompt: {
    title: 'Für und wider den Fortschritt',
    topic: 'a structured argumentative essay on technological progress and its social consequences — model essay structure',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-argumentation',
  },
  listeningPrompt: {
    title: 'A structured academic debate',
    task: 'Map the essay structure you hear: thesis → argument 1 → argument 2 → counter-argument → refutation → conclusion. Which concession and hedging phrases does the speaker use?',
  },
  writingPrompt: {
    title: 'C1 Erörterung',
    prompt: 'Write a structured essay of 160–200 words arguing for or against a proposition (e.g. "Soziale Medien haben mehr Schaden als Nutzen" or choose your own). Include: a thesis statement, two supporting arguments with evidence, one counter-argument with refutation, and a synthesizing conclusion. Use at least three C1 discourse connectors and two hedging phrases.',
    minWords: 160,
  },
  activities: activities('c1-chapter-07-argumentation-essay', {
    grammar: 'Erörterung structure, thesis language, hedging, concession and refutation strategies',
    flashcards: 'Essay phrases, argumentation vocabulary, and academic connectors',
    pronunciation: 'Academic debate language and argument signal phrases',
    story: 'Für und wider den Fortschritt',
    quiz: 'Essay structure, hedging language, and argumentation quiz',
    listening: 'Academic debate with full essay-like structure',
    writing: 'Full 160–200 word C1 Erörterung',
    speaking: 'Give a 2-minute structured argument on any topic — no notes',
  }),
  completionRules: completionRules('c1-chapter-07-argumentation-essay', 35),
};

// ── Chapter 8 ──────────────────────────────────────────────────────────────────
export const c1Chapter08: LearningChapter = {
  id: 'c1-chapter-08-formal-writing-advanced',
  level: 'C1',
  order: 8,
  title: 'Advanced Formal Writing: Applications, Reports & Complaints',
  subtitle: 'Master the full range of formal German document types at C1 register.',
  realLifeGoal: 'Write a formal application, official complaint, or structured report that would be accepted without correction by a German authority, employer, or institution.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-07-argumentation-essay',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Write a formal Bewerbung (job application) with correct structure and register.',
    'Draft an official Beschwerde (complaint) that is precise, polite, and legally appropriate.',
    'Structure a formal Bericht (report) with heading, findings, and recommendation.',
    'Distinguish between levels of formal register: business, institutional, and legal German.',
  ],
  grammarTopicIds: [
    'c1-formal-application-bewerbung',
    'c1-official-complaint-beschwerde',
    'c1-report-writing-bericht',
    'c1-formal-register-precision',
  ],
  vocabThemes: ['Formal Documents', 'Business & Institutional Language'],
  pronunciationFocus: ['formal telephone register', 'professional voicemail tone', 'dictation-style formal phrasing'],
  storyPrompt: {
    title: 'Die Bewerbung',
    topic: 'a candidate drafting and submitting a formal job application — with model text and analysis of register choices',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-formal-writing',
  },
  listeningPrompt: {
    title: 'A formal HR phone call or official voicemail',
    task: 'Transcribe the key formal phrases used. What would be said informally? What is the register difference? Could you reproduce this call from scratch?',
  },
  writingPrompt: {
    title: 'Formal Beschwerde or Bewerbung',
    prompt: 'Choose one task: (A) Write a formal complaint letter (Beschwerde, 120–150 words) about a defective product or poor service, OR (B) Write a formal job application opening paragraph (Bewerbung, 100–130 words). Both must use Sie-form throughout, correct formal opening/closing, and indirect Konjunktiv II where appropriate.',
    minWords: 100,
  },
  activities: activities('c1-chapter-08-formal-writing-advanced', {
    grammar: 'Bewerbung, Beschwerde, Bericht structures; formal register precision; Konjunktiv II for polite requests',
    flashcards: 'Formal document vocabulary and institutional language',
    pronunciation: 'Formal telephone register and professional tone',
    story: 'Die Bewerbung',
    quiz: 'Formal register quiz and document structure quiz',
    listening: 'Formal phone call or HR voicemail',
    writing: 'Formal Beschwerde or Bewerbung',
    speaking: 'Make a formal phone inquiry using professional register — role play',
  }),
  completionRules: completionRules('c1-chapter-08-formal-writing-advanced', 35),
};
