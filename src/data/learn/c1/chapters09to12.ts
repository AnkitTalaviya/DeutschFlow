import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 9 ──────────────────────────────────────────────────────────────────
export const c1Chapter09: LearningChapter = {
  id: 'c1-chapter-09-participial-constructions',
  level: 'C1',
  order: 9,
  title: 'Participial Constructions & Extended Attributes',
  subtitle: 'Pack maximum information into compact, elegant noun phrases.',
  realLifeGoal: 'Read and write dense academic or literary German without slowing down over complex participial noun phrases.',
  estimatedMinutes: 115,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-08-formal-writing-advanced',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Expand a relative clause into a participial attribute (der Mann, der läuft → der laufende Mann).',
    'Form extended participial attributes with modifiers (das bereits fertiggestellte Projekt).',
    'Use participial clauses as adverbial replacements (Die Prüfung bestehend, …).',
    'Identify and unpack complex extended noun phrases in authentic academic text.',
  ],
  grammarTopicIds: [
    'c1-partizipialattribut-extended',
    'c1-participial-clause-relative-replacement',
    'c1-participial-clause-adverbial',
    'c1-complex-noun-phrase-construction',
  ],
  vocabThemes: ['Academic & Literary German', 'Complex Description'],
  pronunciationFocus: ['extended noun phrase reading strategies', 'participial attribute stress', 'left-branching clause pacing'],
  storyPrompt: {
    title: 'Der unvermutete Befund',
    topic: 'a scientific or academic report written in dense participial style — a model of how German academic German actually sounds',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-participial',
  },
  listeningPrompt: {
    title: 'An academic lecture or radio feature article read aloud',
    task: 'Pause after each sentence containing an extended noun phrase. Unpack it: what is the head noun, what is the participial modifier, and what would the equivalent relative clause be?',
  },
  writingPrompt: {
    title: 'Transform and compress',
    prompt: 'Take five sentences with relative clauses and rewrite each as a participial attribute construction (minimum 2–3 words before the noun). Then write a new 100–120 word academic paragraph using at least three extended participial attributes naturally.',
    minWords: 100,
  },
  activities: activities('c1-chapter-09-participial-constructions', {
    grammar: 'Participial attributes, extended noun phrases, adverbial participial clauses, relative clause compression',
    flashcards: 'Academic German vocabulary suited for participial constructions',
    pronunciation: 'Extended noun phrase reading pacing and stress',
    story: 'Der unvermutete Befund',
    quiz: 'Participial attribute formation and unpacking quiz',
    listening: 'Academic lecture with dense extended noun phrases',
    writing: 'Paragraph with extended participial attributes',
    speaking: 'Describe a news story using participial constructions throughout',
  }),
  completionRules: completionRules('c1-chapter-09-participial-constructions', 35),
};

// ── Chapter 10 ──────────────────────────────────────────────────────────────────
export const c1Chapter10: LearningChapter = {
  id: 'c1-chapter-10-konjunktiv-complete-mastery',
  level: 'C1',
  order: 10,
  title: 'Konjunktiv II — Complete Mastery',
  subtitle: 'Command every nuance of subjunctive: hypotheticals, counterfactuals, and polished politeness.',
  realLifeGoal: 'Use Konjunktiv II naturally in speech and writing for hypotheticals, wishes, advice, and indirect speech — without switching to würde unnecessarily.',
  estimatedMinutes: 115,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-09-participial-constructions',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Konjunktiv II for all strong verbs without falling back on würde.',
    'Construct counterfactual conditional sentences in present and past.',
    'Use Konjunktiv II for advice, wishes, and polished requests at C1 register.',
    'Combine modal verbs with Konjunktiv II for epistemic and deontic nuance.',
  ],
  grammarTopicIds: [
    'c1-konjunktiv-ii-all-forms',
    'c1-irrealis-conditions-advanced',
    'c1-konjunktiv-ii-politeness-advanced',
    'c1-modal-konjunktiv-combinations',
  ],
  vocabThemes: ['Hypothetical Language', 'Sophisticated Politeness'],
  pronunciationFocus: ['Konjunktiv II intonation for politeness', 'counterfactual sentence melody', 'modal + Konjunktiv combinations in natural speech'],
  storyPrompt: {
    title: 'Wenn es anders gewesen wäre',
    topic: 'a reflective monologue using rich Konjunktiv II — imagining how life might have been different',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-konjunktiv',
  },
  listeningPrompt: {
    title: 'A philosophical discussion on possibilities and regrets',
    task: 'Note every Konjunktiv II form. Is it a present or past counterfactual? Polite request? Advice? Modal combination? Could würde replace it — and would that be a register drop?',
  },
  writingPrompt: {
    title: 'A counterfactual reflection',
    prompt: 'Write a 120–150 word reflection imagining how something might have been different — a historical event, a personal decision, or a social scenario. Use: two past counterfactuals (Plusquamperfekt Konjunktiv II), two present conditionals with synthetic Konjunktiv II forms (not würde), and two polite/advice constructions.',
    minWords: 120,
  },
  activities: activities('c1-chapter-10-konjunktiv-complete-mastery', {
    grammar: 'All Konjunktiv II forms, irrealis conditions, politeness strategies, modal + Konjunktiv combinations',
    flashcards: 'Konjunktiv II trigger verbs, hypothetical language, and polite request phrases',
    pronunciation: 'Konjunktiv II intonation and politeness melody',
    story: 'Wenn es anders gewesen wäre',
    quiz: 'Konjunktiv II form selection, counterfactual and politeness usage quiz',
    listening: 'Philosophical reflection rich in subjunctive constructions',
    writing: 'Counterfactual reflection using full Konjunktiv II range',
    speaking: 'Discuss: "What would you do differently?" — 90 seconds in Konjunktiv II',
  }),
  completionRules: completionRules('c1-chapter-10-konjunktiv-complete-mastery', 35),
};

// ── Chapter 11 ──────────────────────────────────────────────────────────────────
export const c1Chapter11: LearningChapter = {
  id: 'c1-chapter-11-text-analysis-reading',
  level: 'C1',
  order: 11,
  title: 'Advanced Text Analysis & Academic Reading',
  subtitle: 'Decode any complex German text — identify structure, stance, and implicit meaning.',
  realLifeGoal: 'Read a German newspaper editorial, academic abstract, or literary passage and analyze it in German — identifying the author\'s intent, argument structure, and implicit assumptions.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-10-konjunktiv-complete-mastery',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Identify expository, argumentative, and narrative text structures in German.',
    'Analyze author stance using linguistic markers (hedging, modal verbs, presuppositions).',
    'Infer implicit meaning and unstated assumptions in complex texts.',
    'Write a structured text analysis in German using appropriate meta-language.',
  ],
  grammarTopicIds: [
    'c1-text-analysis-structure',
    'c1-author-stance-language',
    'c1-implicit-meaning-inference',
    'c1-cohesion-devices-advanced',
  ],
  vocabThemes: ['Text Analysis', 'Academic Meta-Language'],
  pronunciationFocus: ['analytical language delivery', 'citation reading aloud', 'quotation integration in speech'],
  storyPrompt: {
    title: 'Der Leitartikel',
    topic: 'a newspaper editorial that takes a subtle but clear position on a contested social issue — model for stance analysis',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-text-analysis',
  },
  listeningPrompt: {
    title: 'A radio commentary or feuilleton',
    task: 'After listening, answer: What is the main thesis? What evidence is used? Where does the author hedge? Where do they make assumptions the listener must fill in?',
  },
  writingPrompt: {
    title: 'Text analysis paragraph',
    prompt: 'Read a short authentic German text (from a newspaper or academic source) and write a 120–150 word analysis. Answer: What is the author\'s main claim? What rhetorical strategies do they use? Is the argument convincing? Use academic meta-language throughout (Der Autor argumentiert, dass; Durch den Einsatz von; Dies suggeriert).',
    minWords: 120,
  },
  activities: activities('c1-chapter-11-text-analysis-reading', {
    grammar: 'Text analysis structure, author stance markers, cohesion devices, academic meta-language',
    flashcards: 'Text analysis vocabulary and academic commentary phrases',
    pronunciation: 'Analytical delivery and formal commentary prosody',
    story: 'Der Leitartikel',
    quiz: 'Text analysis strategy and stance identification quiz',
    listening: 'Radio commentary with textual analysis task',
    writing: 'Structured analysis of an authentic German text',
    speaking: 'Summarize and analyze a text in 2 minutes — from notes only',
  }),
  completionRules: completionRules('c1-chapter-11-text-analysis-reading', 35),
};

// ── Chapter 12 ──────────────────────────────────────────────────────────────────
export const c1Chapter12: LearningChapter = {
  id: 'c1-chapter-12-scientific-technical-german',
  level: 'C1',
  order: 12,
  title: 'Scientific & Technical German',
  subtitle: 'Navigate the register of German science, technology, and specialist discourse.',
  realLifeGoal: 'Read a German scientific abstract or technical manual and understand 95% without pausing — and reproduce that register when writing.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-11-text-analysis-reading',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Identify defining features of scientific German register (objectivity, nominalization, passive).',
    'Use cause-effect connectors at C1 academic level (infolgedessen, daraus folgt, daraus ergibt sich).',
    'Describe data, results, and processes in academic German.',
    'Define technical terms using formal German definition structures.',
  ],
  grammarTopicIds: [
    'c1-scientific-register-features',
    'c1-cause-effect-academic-connectors',
    'c1-data-description-language',
    'c1-technical-definition-structures',
  ],
  vocabThemes: ['Science & Technology', 'Academic Data Language'],
  pronunciationFocus: ['scientific vocabulary pronunciation', 'reading technical text fluently', 'compound noun stress patterns'],
  storyPrompt: {
    title: 'Der Forschungsbericht',
    topic: 'an academic research report excerpt — introduction, methodology, findings, interpretation — authentic scientific German',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-scientific',
  },
  listeningPrompt: {
    title: 'A German science documentary or lecture',
    task: 'Note the vocabulary for describing data and results. How does the speaker express causality? How are technical terms introduced and defined?',
  },
  writingPrompt: {
    title: 'Scientific findings description',
    prompt: 'Write 120–150 words describing the results of a fictional study in formal scientific German. Include: a statement of the main finding, a cause-effect relationship (using infolgedessen or daraus ergibt sich), a comparison with previous research, and one technical definition.',
    minWords: 120,
  },
  activities: activities('c1-chapter-12-scientific-technical-german', {
    grammar: 'Scientific register, cause-effect connectors, data language, technical definition structures',
    flashcards: 'Scientific vocabulary, academic data phrases, and technical register',
    pronunciation: 'Scientific vocabulary pronunciation and compound noun stress',
    story: 'Der Forschungsbericht',
    quiz: 'Scientific register, connector usage, and data description quiz',
    listening: 'German science documentary with comprehension analysis',
    writing: 'Scientific findings paragraph',
    speaking: 'Present a fictional research finding as if at an academic conference',
  }),
  completionRules: completionRules('c1-chapter-12-scientific-technical-german', 35),
};
