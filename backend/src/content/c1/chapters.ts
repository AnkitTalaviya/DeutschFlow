import type { LearningActivity, LearningChapter } from '../types.js';

// ── Shared helpers ─────────────────────────────────────────────────────────────

function activities(
  chapterId: string,
  labels: {
    grammar: string;
    flashcards: string;
    pronunciation: string;
    story: string;
    quiz: string;
    listening: string;
    writing: string;
    speaking: string;
  },
): LearningActivity[] {
  return [
    {
      id: `${chapterId}-grammar`,
      type: 'grammar',
      title: labels.grammar,
      description: 'Open the C1 grammar lesson. Content loads on demand — nothing is fetched until you tap.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load the advanced vocabulary deck for this chapter. Tap to begin.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Advanced pronunciation practice: register, intonation, and natural rhythm.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 12,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read an advanced C1-level text, or generate a personalized version with AI.',
      buttonLabel: 'Load Reading',
      estimatedMinutes: 18,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'A challenging C1 quiz covering grammar, vocabulary, and usage.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'C1-level listening task: complex audio, fast speech, academic register.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Advanced writing task. AI essay correction available if configured.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'Structured speaking drill. AI debate simulation extends this offline version.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 15,
      required: false,
    },
  ];
}

function completionRules(chapterId: string, minFlashcardsReviewed = 35, minQuizScore = 70) {
  return {
    requiredActivityIds: [
      `${chapterId}-grammar`,
      `${chapterId}-flashcards`,
      `${chapterId}-quiz`,
      `${chapterId}-writing`,
    ],
    minQuizScore,
    minFlashcardsReviewed,
  };
}

// ── Chapter 1 ──────────────────────────────────────────────────────────────────

const c1Chapter01: LearningChapter = {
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

const c1Chapter02: LearningChapter = {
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

const c1Chapter03: LearningChapter = {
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

const c1Chapter04: LearningChapter = {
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

// ── Chapter 5 ──────────────────────────────────────────────────────────────────

const c1Chapter05: LearningChapter = {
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

const c1Chapter06: LearningChapter = {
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

const c1Chapter07: LearningChapter = {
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

const c1Chapter08: LearningChapter = {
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

// ── Chapter 9 ──────────────────────────────────────────────────────────────────

const c1Chapter09: LearningChapter = {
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

const c1Chapter10: LearningChapter = {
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

const c1Chapter11: LearningChapter = {
  id: 'c1-chapter-11-text-analysis-reading',
  level: 'C1',
  order: 11,
  title: 'Advanced Text Analysis & Academic Reading',
  subtitle: 'Decode any complex German text — identify structure, stance, and implicit meaning.',
  realLifeGoal: "Read a German newspaper editorial, academic abstract, or literary passage and analyze it in German — identifying the author's intent, argument structure, and implicit assumptions.",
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
    prompt: "Read a short authentic German text (from a newspaper or academic source) and write a 120–150 word analysis. Answer: What is the author's main claim? What rhetorical strategies do they use? Is the argument convincing? Use academic meta-language throughout (Der Autor argumentiert, dass; Durch den Einsatz von; Dies suggeriert).",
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

const c1Chapter12: LearningChapter = {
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

// ── Chapter 13 ──────────────────────────────────────────────────────────────────

const c1Chapter13: LearningChapter = {
  id: 'c1-chapter-13-cultural-literary-german',
  level: 'C1',
  order: 13,
  title: 'Cultural & Literary German',
  subtitle: 'Engage with German literature, culture, and stylistic devices at near-native level.',
  realLifeGoal: 'Read an excerpt from a German novel or essay and discuss it — identifying style, tone, and cultural context without looking anything up.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-12-scientific-technical-german',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Understand and use the literary present tense (historisches Präsens) for narrative effect.',
    'Identify figurative language: Metapher, Vergleich, Personifikation, Ironie.',
    'Interpret cultural allusions and references in German texts.',
    'Write a short literary-style passage using stylistic variation.',
  ],
  grammarTopicIds: [
    'c1-literary-present-historisches-prasens',
    'c1-figurative-language-stylistic',
    'c1-cultural-allusions-references',
    'c1-stylistic-devices-identification',
  ],
  vocabThemes: ['Literary Language', 'Culture & Arts'],
  pronunciationFocus: ['literary reading aloud', 'expressive intonation for narrative', 'ironic and emphatic tone markers'],
  storyPrompt: {
    title: 'Zwischen den Zeilen',
    topic: 'a literary prose excerpt about memory and identity — rich with stylistic devices, figurative language, and cultural reference',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-literary',
  },
  listeningPrompt: {
    title: 'An author interview or literary podcast',
    task: 'Note every figurative expression or cultural reference. Can you explain it to a non-German speaker? What does it reveal about the culture?',
  },
  writingPrompt: {
    title: 'A literary micro-text',
    prompt: 'Write a short literary passage of 100–130 words in German. Choose a theme (memory, change, belonging, time). Use: at least one metaphor, the literary present tense for narration, one piece of figurative language, and deliberate stylistic variation (vary sentence length and structure).',
    minWords: 100,
  },
  activities: activities('c1-chapter-13-cultural-literary-german', {
    grammar: 'Literary present, figurative devices, cultural allusions, stylistic variation',
    flashcards: 'Literary and cultural vocabulary, figurative expressions',
    pronunciation: 'Literary reading aloud and expressive intonation',
    story: 'Zwischen den Zeilen',
    quiz: 'Stylistic device identification and literary language quiz',
    listening: 'Author interview or literary podcast',
    writing: 'Literary micro-text with stylistic devices',
    speaking: 'Read your literary passage aloud with appropriate expression',
  }),
  completionRules: completionRules('c1-chapter-13-cultural-literary-german', 35),
};

// ── Chapter 14 ──────────────────────────────────────────────────────────────────

const c1Chapter14: LearningChapter = {
  id: 'c1-chapter-14-idiomatic-collocations-register',
  level: 'C1',
  order: 14,
  title: 'Idiomatic Language, Collocations & Register Fluidity',
  subtitle: 'Sound native — master the collocations, idioms, and register shifts that mark a truly fluent speaker.',
  realLifeGoal: 'Hold a conversation with a native speaker without reaching for a dictionary — and shift registers fluidly from colloquial to academic without sounding unnatural in either.',
  estimatedMinutes: 110,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-13-cultural-literary-german',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use C1-level idiomatic expressions naturally and appropriately.',
    'Recognize and avoid false friends (Gymnasium, Handy, sympathisch).',
    'Apply German collocation patterns rather than translating from English.',
    'Shift register fluidly: same idea in colloquial, formal, and academic German.',
  ],
  grammarTopicIds: [
    'c1-idiomatic-expressions-advanced',
    'c1-collocation-patterns',
    'c1-false-friends-advanced',
    'c1-register-shifting-advanced',
  ],
  vocabThemes: ['Idioms & Collocations', 'Register & Style'],
  pronunciationFocus: ['idiomatic rhythm and stress', 'colloquial vs formal pronunciation differences', 'natural speech reduction in colloquial German'],
  storyPrompt: {
    title: 'Zwischen Amt und Stammtisch',
    topic: 'a character navigating formal and informal German in the same day — office meeting, market conversation, phone call with a friend',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-idiomatic',
  },
  listeningPrompt: {
    title: 'Authentic conversation with idiomatic native German',
    task: 'Note every idiom, collocation, or expression you could not have produced yourself. Look up any false friends. Try to identify the register of each exchange.',
  },
  writingPrompt: {
    title: 'Three-register rewrite challenge',
    prompt: 'Write the same 2–3 sentence scenario in three registers: (1) very colloquial / conversational, (2) formal business, (3) academic. Each version should be 40–60 words. The scenario: you need to explain why a deadline will be missed.',
    minWords: 120,
  },
  activities: activities('c1-chapter-14-idiomatic-collocations-register', {
    grammar: 'Idioms, collocations, false friends, register-shifting strategies',
    flashcards: 'C1 idioms, collocations, and false friends deck',
    pronunciation: 'Idiomatic rhythm and colloquial reduction patterns',
    story: 'Zwischen Amt und Stammtisch',
    quiz: 'Idiom recognition, collocation accuracy, and register choice quiz',
    listening: 'Authentic native conversation with idiomatic language',
    writing: 'Three-register scenario rewrite',
    speaking: 'Tell an anecdote first colloquially, then restate it formally',
  }),
  completionRules: completionRules('c1-chapter-14-idiomatic-collocations-register', 35),
};

// ── Chapter 15 ──────────────────────────────────────────────────────────────────

const c1Chapter15: LearningChapter = {
  id: 'c1-chapter-15-debate-rhetoric-persuasion',
  level: 'C1',
  order: 15,
  title: 'Debate, Rhetoric & Persuasion',
  subtitle: 'Command the rhetorical tools that make arguments land — at the level of a confident native speaker.',
  realLifeGoal: 'Participate in or lead a German-language debate — challenge, defend, concede, and persuade with the full toolkit of C1 rhetoric.',
  estimatedMinutes: 115,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-14-idiomatic-collocations-register',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use rhetorical questions, repetition, and tricolon for persuasive effect.',
    'Employ sophisticated disagreement (Das mag zwar sein, aber; Im Gegenteil).',
    'Deploy emotional appeal and logical framing in German speech.',
    'Structure a 3-minute persuasive speech with rhetorical devices.',
  ],
  grammarTopicIds: [
    'c1-rhetorical-devices-questions',
    'c1-debate-language-sophisticated',
    'c1-persuasion-strategies',
    'c1-sophisticated-disagreement',
  ],
  vocabThemes: ['Rhetoric & Persuasion', 'Debate Language'],
  pronunciationFocus: ['rhetorical pause and emphasis', 'persuasive intonation arc', 'debate challenge and response prosody'],
  storyPrompt: {
    title: 'Die Rede',
    topic: 'a political or academic speech using the full range of rhetorical devices — a model for analysis and imitation',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-rhetoric',
  },
  listeningPrompt: {
    title: 'A political speech or debate contribution',
    task: 'Identify: every rhetorical question, every repetition for effect, every moment of sophisticated disagreement, and every emotional appeal. What makes the speaker persuasive — or not?',
  },
  writingPrompt: {
    title: 'A persuasive speech opening',
    prompt: 'Write the opening 130–160 words of a persuasive speech on a topic you care about. Use: a rhetorical question to open, a tricolon or parallel structure, at least one sophisticated concession, and a strong closing sentence that sets up your thesis.',
    minWords: 130,
  },
  activities: activities('c1-chapter-15-debate-rhetoric-persuasion', {
    grammar: 'Rhetorical devices, sophisticated disagreement, debate language, persuasion strategies',
    flashcards: 'Rhetoric vocabulary and advanced debate phrases',
    pronunciation: 'Rhetorical pause, emphasis, and persuasive intonation',
    story: 'Die Rede',
    quiz: 'Rhetorical device identification and debate language quiz',
    listening: 'Political speech with rhetorical analysis task',
    writing: 'Persuasive speech opening with full rhetoric toolkit',
    speaking: 'Deliver a 3-minute persuasive speech — no notes after preparation',
  }),
  completionRules: completionRules('c1-chapter-15-debate-rhetoric-persuasion', 35),
};

// ── Chapter 16 ──────────────────────────────────────────────────────────────────

const c1Chapter16: LearningChapter = {
  id: 'c1-chapter-16-review-final-challenge',
  level: 'C1',
  order: 16,
  title: 'C1 Review & Final Challenge',
  subtitle: 'Demonstrate C1 mastery across all skills — and prepare for C2.',
  realLifeGoal: 'Complete a Goethe C1 / TestDaF-style writing and listening challenge — and reflect on your readiness for C2.',
  estimatedMinutes: 135,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c1-chapter-15-debate-rhetoric-persuasion',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Demonstrate mastery of all major C1 grammar structures under exam conditions.',
    'Write a 180-word Erörterung within a time constraint.',
    'Complete an extended C1 listening task with full comprehension.',
    'Identify remaining gaps before attempting C2-level material.',
  ],
  grammarTopicIds: [
    'c1-b2-review-sentence-complexity',
    'c1-topicalization-emphasis-fronting',
    'c1-connectors-dennoch-folglich-insofern',
    'c1-konjunktiv-i-full-paradigm',
    'c1-zustandspassiv-sein-passive',
    'c1-nominalization-verb-noun-conversion',
    'c1-essay-structure-erorterung',
    'c1-participial-clause-relative-replacement',
    'c1-konjunktiv-ii-all-forms',
    'c1-rhetorical-devices-questions',
  ],
  vocabThemes: ['Mixed C1 Vocabulary', 'All Themes Reviewed'],
  pronunciationFocus: ['full C1 speech fluency', 'near-native rhythm and register', 'spontaneous speech without hesitation markers'],
  storyPrompt: {
    title: 'Am Wendepunkt',
    topic: 'a reflection on mastery, growth, and what comes next — written as a model of authentic C1 German prose',
    level: 'C1',
    fallbackStaticReadingId: 'c1-reading-final',
  },
  listeningPrompt: {
    title: 'Full C1 listening challenge',
    task: 'Listen to an extended academic or political speech. Write a 80-word German summary, identify the argument structure, and note any C1 grammar structures you recognise.',
  },
  writingPrompt: {
    title: 'Final C1 Erörterung',
    prompt: 'Write a structured essay (160–200 words) on the topic: "Ist Mehrsprachigkeit ein Vorteil oder eine Herausforderung in der modernen Gesellschaft?" Use: a thesis statement, two arguments with evidence, one counter-argument with refutation, one C1 connector from each category (concession, consequence, contrast), and a synthesizing conclusion.',
    minWords: 160,
  },
  activities: [
    {
      id: 'c1-chapter-16-review-final-challenge-grammar',
      type: 'grammar',
      title: 'C1 Grammar Review — All Major Topics',
      description: 'A comprehensive review of all C1 grammar structures from the course.',
      buttonLabel: 'Start Review',
      estimatedMinutes: 30,
      required: true,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-flashcards',
      type: 'flashcards',
      title: 'C1 Vocabulary Final Review',
      description: 'A mixed deck covering all themes from the C1 course.',
      buttonLabel: 'Review Flashcards',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-quiz',
      type: 'quiz',
      title: 'C1 Final Grammar & Vocabulary Quiz',
      description: 'The C1 graduation quiz. You need at least 75% to complete the course.',
      buttonLabel: 'Start Final Quiz',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-listening',
      type: 'listening',
      title: 'Final C1 Listening Challenge',
      description: 'An extended C1-level listening task — academic or political speech.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-writing',
      type: 'writing',
      title: 'Final C1 Erörterung',
      description: 'Write a 160–200 word structured essay using full C1 grammar range.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 30,
      required: true,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-speaking',
      type: 'speaking',
      title: 'Final C1 Speaking Challenge',
      description: 'Speak for 3 minutes on a C1 topic — structured, fluent, near-native.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: 'c1-chapter-16-review-final-challenge-story',
      type: 'story',
      title: 'Am Wendepunkt',
      description: 'A final reading: a reflection on C1 mastery and the path to C2.',
      buttonLabel: 'Read Final Story',
      estimatedMinutes: 10,
      required: false,
    },
  ],
  completionRules: {
    requiredActivityIds: [
      'c1-chapter-16-review-final-challenge-grammar',
      'c1-chapter-16-review-final-challenge-flashcards',
      'c1-chapter-16-review-final-challenge-quiz',
      'c1-chapter-16-review-final-challenge-listening',
      'c1-chapter-16-review-final-challenge-writing',
    ],
    minQuizScore: 75,
    minFlashcardsReviewed: 90,
  },
};

// ── Aggregated export ──────────────────────────────────────────────────────────

export const c1Chapters: LearningChapter[] = [
  c1Chapter01,
  c1Chapter02,
  c1Chapter03,
  c1Chapter04,
  c1Chapter05,
  c1Chapter06,
  c1Chapter07,
  c1Chapter08,
  c1Chapter09,
  c1Chapter10,
  c1Chapter11,
  c1Chapter12,
  c1Chapter13,
  c1Chapter14,
  c1Chapter15,
  c1Chapter16,
];
