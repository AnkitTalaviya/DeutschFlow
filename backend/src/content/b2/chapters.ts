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
      description: 'Open the static grammar lessons for this chapter only when you are ready.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load a focused vocabulary deck for this chapter. Nothing is generated until you tap.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Practice the sounds and phrases that make this chapter usable in real speech.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 10,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read a sample text, or generate a personalized story if AI is configured.',
      buttonLabel: 'Load Story',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'Test the grammar and vocabulary from this chapter.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 12,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'Load a listening task with authentic B2-level German audio prompts.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 10,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Write a structured response. AI correction is optional; the prompt works offline.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'Use the prompt as a speaking drill. AI roleplay extends this offline version.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 10,
      required: false,
    },
  ];
}

function completionRules(chapterId: string, minFlashcardsReviewed = 30, minQuizScore = 70) {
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

const b2Chapter01: LearningChapter = {
  id: 'b2-chapter-01-bridge-complex-ideas',
  level: 'B2',
  order: 1,
  title: 'B2 Bridge: Expressing Complex Ideas Clearly',
  subtitle: 'Move from correct German to fluent, structured, connected German.',
  realLifeGoal: 'Hold a full conversation or write a paragraph that flows naturally with linked, complex sentences.',
  estimatedMinutes: 90,
  difficulty: 'medium',
  outcomes: [
    'Build multi-clause sentences that feel natural, not mechanical.',
    'Use B2-level connectors (indem, sodass, weshalb, woraufhin) correctly.',
    'Control verb position across main and subordinate clauses.',
    'Write a structured paragraph expressing your opinion with supporting points.',
  ],
  grammarTopicIds: [
    'b2-complex-sentences-intro',
    'b2-sentence-connectors-advanced',
    'b2-word-order-complex',
    'b2-clause-linking-sodass-indem',
  ],
  vocabThemes: ['Opinions & Views', 'Abstract Ideas'],
  pronunciationFocus: ['clause boundary pausing', 'sentence stress in complex sentences', 'connector intonation'],
  storyPrompt: {
    title: 'Der erste Tag auf dem neuen Niveau',
    topic: 'reflecting on the jump from B1 to B2 German and the challenges of expressing complex thoughts',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-bridge',
  },
  listeningPrompt: {
    title: 'A radio discussion excerpt',
    task: 'Listen for complex connectors (indem, sodass, woraufhin) and notice how clauses chain together in fluent speech.',
  },
  writingPrompt: {
    title: 'Your opinion on learning German',
    prompt: 'Write 60–80 words explaining why you are learning German and what challenges you face. Use at least three different connectors and at least one sodass or indem construction.',
    minWords: 60,
  },
  activities: activities('b2-chapter-01-bridge-complex-ideas', {
    grammar: 'Complex sentence structures, clause linking, and advanced word order',
    flashcards: 'Opinions, abstract nouns, and B2 connector vocabulary',
    pronunciation: 'Clause boundary pausing and connector stress',
    story: 'Der erste Tag auf dem neuen Niveau',
    quiz: 'Complex sentences and connector quiz',
    listening: 'Radio discussion with chained clauses',
    writing: 'Structured opinion paragraph',
    speaking: 'Explain your opinion on one topic in three connected sentences',
  }),
  completionRules: completionRules('b2-chapter-01-bridge-complex-ideas', 25),
};

// ── Chapter 2 ──────────────────────────────────────────────────────────────────

const b2Chapter02: LearningChapter = {
  id: 'b2-chapter-02-advanced-past-tenses',
  level: 'B2',
  order: 2,
  title: 'Advanced Past: Präteritum vs Perfekt vs Plusquamperfekt',
  subtitle: 'Master the three past tenses and know exactly when to use each.',
  realLifeGoal: 'Narrate a story with correct tense sequencing — switching naturally between spoken and written registers.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-01-bridge-complex-ideas',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use Präteritum fluently for all verbs in written/formal narrative.',
    'Distinguish Perfekt (conversational spoken) vs Präteritum (formal/written).',
    'Form and use Plusquamperfekt for events prior to a past moment.',
    'Write a coherent narrative with all three past tenses in correct sequence.',
  ],
  grammarTopicIds: [
    'b2-praeteritum-all-verbs',
    'b2-perfekt-vs-praeteritum-register',
    'b2-plusquamperfekt',
    'b2-tense-sequence-narrative',
  ],
  vocabThemes: ['Storytelling', 'Life Events'],
  pronunciationFocus: ['Präteritum endings (-te, -te, -ten)', 'narrative tempo and pacing', 'war/hatte natural stress'],
  storyPrompt: {
    title: 'Eine Reise, die alles veränderte',
    topic: 'a journey that changed everything — narrated with full past tense variety',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-past',
  },
  listeningPrompt: {
    title: 'A news report about a historical event',
    task: 'Note which tense is used for background information (Plusquamperfekt) versus main events (Präteritum) versus reactions (Perfekt).',
  },
  writingPrompt: {
    title: 'A turning point',
    prompt: 'Describe a significant moment in your life or a story in 70–100 words. Use Präteritum for the main events, Plusquamperfekt for background, and Perfekt for immediate past spoken reactions.',
    minWords: 70,
  },
  activities: activities('b2-chapter-02-advanced-past-tenses', {
    grammar: 'Präteritum (all verbs), Plusquamperfekt, and register-aware tense choice',
    flashcards: 'Past tense irregular forms and narrative time expressions',
    pronunciation: 'Präteritum endings and narrative pacing',
    story: 'Eine Reise, die alles veränderte',
    quiz: 'Three-tense distinction and sequencing quiz',
    listening: 'News report with layered past tenses',
    writing: 'Life-turning-point narrative',
    speaking: 'Tell a 1-minute story using all three past tenses',
  }),
  completionRules: completionRules('b2-chapter-02-advanced-past-tenses', 30),
};

// ── Chapter 3 ──────────────────────────────────────────────────────────────────

const b2Chapter03: LearningChapter = {
  id: 'b2-chapter-03-complex-connectors',
  level: 'B2',
  order: 3,
  title: 'Complex Sentence Structures & Connectors',
  subtitle: 'Combine ideas fluently using advanced subordinating and adverbial connectors.',
  realLifeGoal: 'Write and speak with multi-clause, logically structured sentences that flow without hesitation.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-02-advanced-past-tenses',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use obwohl, während, sobald, indem, dadurch dass, ohne dass correctly.',
    'Distinguish formal from informal connectors.',
    'Build multi-clause sentences without breaking word order.',
    'Rewrite simple sentences into complex, logically connected structures.',
  ],
  grammarTopicIds: [
    'b2-subordinating-connectors-obwohl-waehrend',
    'b2-indem-dadurch-dass-ohne-dass',
    'b2-coordinating-vs-subordinating',
    'b2-adverbial-connectors-formal',
  ],
  vocabThemes: ['Formal Communication', 'Argumentation'],
  pronunciationFocus: ['multi-clause breath control', 'indem vs in dem disambiguation', 'formal connector tone'],
  storyPrompt: {
    title: 'Während die Stadt schläft',
    topic: 'a night-shift worker reflecting on life while the city sleeps — rich in while/although/as-soon-as clauses',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-connectors',
  },
  listeningPrompt: {
    title: 'A documentary narration excerpt',
    task: 'Identify each subordinating connector you hear and note which clause it introduces.',
  },
  writingPrompt: {
    title: 'Two sides of the same issue',
    prompt: 'Write 70–90 words describing two sides of a topic you care about. Use at least: obwohl (concession), indem (means), and dadurch dass (cause). Keep every sentence in correct word order.',
    minWords: 70,
  },
  activities: activities('b2-chapter-03-complex-connectors', {
    grammar: 'Subordinating connectors: obwohl, indem, während, sobald, dadurch dass, ohne dass',
    flashcards: 'Connectors, formal linking phrases, and multi-clause vocabulary',
    pronunciation: 'Multi-clause breath control and formal tone',
    story: 'Während die Stadt schläft',
    quiz: 'Advanced connector placement quiz',
    listening: 'Documentary narration with dense connector usage',
    writing: 'Two-sided argument with advanced connectors',
    speaking: 'Explain a decision using indem, dadurch dass, and obwohl',
  }),
  completionRules: completionRules('b2-chapter-03-complex-connectors', 30),
};

// ── Chapter 4 ──────────────────────────────────────────────────────────────────

const b2Chapter04: LearningChapter = {
  id: 'b2-chapter-04-passive-advanced',
  level: 'B2',
  order: 4,
  title: 'Passive Voice — Advanced Usage',
  subtitle: 'Use passive in all tenses, with modal verbs, and know when to avoid it.',
  realLifeGoal: 'Read and write formal German — instructions, regulations, reports — using passive naturally.',
  estimatedMinutes: 95,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-03-complex-connectors',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Form Vorgangspassiv in all tenses (Präsens through Plusquamperfekt).',
    'Combine passive with modal verbs (muss gemacht werden).',
    'Use Zustandspassiv (sein + Partizip II) correctly.',
    'Recognize and apply passive alternatives (man, sich lassen, sein + zu).',
  ],
  grammarTopicIds: [
    'b2-passive-all-tenses',
    'b2-passive-modal-verbs',
    'b2-zustandspassiv',
    'b2-passive-alternatives-man-lassen',
  ],
  vocabThemes: ['Official Language', 'Instructions & Rules'],
  pronunciationFocus: ['werden stress in passive constructions', 'participial phrase rhythm', 'bureaucratic sentence cadence'],
  storyPrompt: {
    title: 'Das Formular',
    topic: 'navigating German bureaucracy — forms, rules, and passive-heavy official instructions',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-passive',
  },
  listeningPrompt: {
    title: 'Public announcement and workplace instructions',
    task: 'Identify passive constructions and note whether they are Vorgangs- or Zustandspassiv.',
  },
  writingPrompt: {
    title: 'A set of workplace rules',
    prompt: 'Write 5–7 workplace rules in 60–80 words using passive voice. Include at least two modal passives (e.g., muss eingehalten werden) and one Zustandspassiv.',
    minWords: 60,
  },
  activities: activities('b2-chapter-04-passive-advanced', {
    grammar: 'Passive in all tenses, modal passive, Zustandspassiv, and passive alternatives',
    flashcards: 'Formal verbs, participial forms, and official-language nouns',
    pronunciation: 'Passive sentence rhythm and participial phrases',
    story: 'Das Formular',
    quiz: 'Full passive transformation and modal passive quiz',
    listening: 'Workplace announcements with passive structures',
    writing: 'Workplace rules using passive voice',
    speaking: 'Explain three rules using passive — as if teaching a new colleague',
  }),
  completionRules: completionRules('b2-chapter-04-passive-advanced', 30),
};

// ── Chapter 5 ──────────────────────────────────────────────────────────────────

const b2Chapter05: LearningChapter = {
  id: 'b2-chapter-05-relative-clauses',
  level: 'B2',
  order: 5,
  title: 'Relative Clauses — Deep Dive',
  subtitle: 'Master relative pronouns with prepositions, genitive, and nested clauses.',
  realLifeGoal: 'Describe people, objects, and situations with precise relative clauses instead of multiple short sentences.',
  estimatedMinutes: 90,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-04-passive-advanced',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use relative pronouns after prepositions (mit dem, auf die, für den).',
    'Form genitive relative clauses (dessen/deren).',
    'Build and read nested relative clause structures.',
    'Use wo-compounds in relative clauses (womit, worüber, wofür).',
  ],
  grammarTopicIds: [
    'b2-relative-clauses-preposition',
    'b2-relative-clauses-genitive-dessen-deren',
    'b2-nested-relative-clauses',
    'b2-wo-compounds-relative',
  ],
  vocabThemes: ['Descriptions', 'People & Personalities'],
  pronunciationFocus: ['relative clause subordination drop', 'dessen/deren disambiguation', 'nested clause pacing'],
  storyPrompt: {
    title: 'Die Person, die alles verändert hat',
    topic: 'a person who changed everything — described through layered relative clauses',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-relative',
  },
  listeningPrompt: {
    title: 'An interview with a person describing their work',
    task: 'Count the relative clauses and identify which use prepositions and which use genitive (dessen/deren).',
  },
  writingPrompt: {
    title: 'Describe someone who inspires you',
    prompt: 'Write 60–80 words describing a person who inspires you. Include at least one genitive relative clause (dessen/deren), one relative clause with a preposition, and one wo-compound.',
    minWords: 60,
  },
  activities: activities('b2-chapter-05-relative-clauses', {
    grammar: 'Relative pronouns with prepositions, genitive relative clauses, and wo-compounds',
    flashcards: 'Descriptive adjectives and personality vocabulary',
    pronunciation: 'Relative clause intonation and dessen/deren stress',
    story: 'Die Person, die alles verändert hat',
    quiz: 'Relative clause construction and pronoun choice quiz',
    listening: 'Interview with dense relative clause usage',
    writing: 'Inspirational person description with complex relative clauses',
    speaking: 'Describe your ideal workplace using relative clauses',
  }),
  completionRules: completionRules('b2-chapter-05-relative-clauses', 25),
};

// ── Chapter 6 ──────────────────────────────────────────────────────────────────

const b2Chapter06: LearningChapter = {
  id: 'b2-chapter-06-advanced-modal-verbs',
  level: 'B2',
  order: 6,
  title: 'Advanced Modal Verbs & Subtle Meanings',
  subtitle: 'Go beyond basic modals — master nuance, modal perfect, and ambiguity.',
  realLifeGoal: 'Understand and use the subtle differences between sollen/müssen, dürfen/können, and modal + Perfekt constructions.',
  estimatedMinutes: 90,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-05-relative-clauses',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Distinguish sollen (external obligation) vs müssen (internal/logical necessity).',
    'Use dürfen for permission versus prohibition.',
    'Form and interpret modal + Perfekt (muss gemacht haben, soll gesagt haben).',
    'Identify modal ambiguity (kann can mean "may" or "is able to") in context.',
  ],
  grammarTopicIds: [
    'b2-modal-nuance-sollen-muessen',
    'b2-modal-nuance-duerfen-koennen',
    'b2-modal-perfect-epistemic',
    'b2-modal-ambiguity-context',
  ],
  vocabThemes: ['Workplace Obligations', 'Permissions & Rules'],
  pronunciationFocus: ['modal stress for epistemic vs deontic meaning', 'modal + haben/sein rhythm', "sollen vs soll'n contraction"],
  storyPrompt: {
    title: 'Er soll es gewusst haben',
    topic: 'a workplace mystery — what did the manager know, and what was he supposed to do?',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-modals',
  },
  listeningPrompt: {
    title: 'Office conversation with obligation and speculation',
    task: 'Listen for modal verbs and decide for each: is the speaker expressing obligation, speculation, permission, or ability?',
  },
  writingPrompt: {
    title: 'Rules and speculation at work',
    prompt: 'Write 60–80 words about a workplace situation. Include: one müssen (logical necessity), one sollen (external instruction), one modal + Perfekt (speculation about past), and one dürfen.',
    minWords: 60,
  },
  activities: activities('b2-chapter-06-advanced-modal-verbs', {
    grammar: 'Modal nuance (sollen/müssen/dürfen/können), modal + Perfekt, and epistemic modals',
    flashcards: 'Obligation, permission, and speculation vocabulary',
    pronunciation: 'Modal stress and epistemic vs deontic distinction',
    story: 'Er soll es gewusst haben',
    quiz: 'Modal meaning disambiguation quiz',
    listening: 'Office dialogue with modal verbs in context',
    writing: 'Workplace scenario using modal variety',
    speaking: 'Speculate about what might have happened using modal + Perfekt',
  }),
  completionRules: completionRules('b2-chapter-06-advanced-modal-verbs', 25),
};

// ── Chapter 7 ──────────────────────────────────────────────────────────────────

const b2Chapter07: LearningChapter = {
  id: 'b2-chapter-07-formal-communication',
  level: 'B2',
  order: 7,
  title: 'Formal Communication & Professional Emails',
  subtitle: 'Write and speak professionally — from emails to formal requests.',
  realLifeGoal: "Write a formal email in German that is polite, clear, and indistinguishable from a native speaker's.",
  estimatedMinutes: 100,
  difficulty: 'medium',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-06-advanced-modal-verbs',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Structure a formal email with correct opening, body, and closing.',
    'Use indirect language and softeners (Ich würde mich freuen, Wäre es möglich).',
    'Distinguish formal from informal register consistently.',
    'Write a polite complaint or request without sounding aggressive.',
  ],
  grammarTopicIds: [
    'b2-formal-email-structure',
    'b2-indirect-requests-konjunktiv',
    'b2-formal-register-phrases',
    'b2-polite-complaint-structure',
  ],
  vocabThemes: ['Professional Communication', 'Office Language'],
  pronunciationFocus: ['formal telephone phrases', 'polite rising intonation', 'Konjunktiv II politeness markers'],
  storyPrompt: {
    title: 'Die wichtige E-Mail',
    topic: 'an employee writing a critical formal email that could decide a promotion',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-formal-email',
  },
  listeningPrompt: {
    title: 'A formal phone call at work',
    task: 'Note the formal phrases used when making a request and how the speaker softens potentially demanding statements.',
  },
  writingPrompt: {
    title: 'A formal request email',
    prompt: 'Write a formal email (70–100 words) requesting a meeting with a professor or manager. Include: a formal greeting, an indirect request using Ich würde mich freuen or Wäre es möglich, and a formal closing.',
    minWords: 70,
  },
  activities: activities('b2-chapter-07-formal-communication', {
    grammar: 'Email structure, indirect language, Konjunktiv II for politeness, formal phrases',
    flashcards: 'Professional email vocabulary and formal register expressions',
    pronunciation: 'Formal phone phrases and polite intonation patterns',
    story: 'Die wichtige E-Mail',
    quiz: 'Formal vs informal register quiz and email structure quiz',
    listening: 'Formal phone call with softened requests',
    writing: 'Formal request or complaint email',
    speaking: 'Make a polite formal request as if on a phone call',
  }),
  completionRules: completionRules('b2-chapter-07-formal-communication', 30),
};

// ── Chapter 8 ──────────────────────────────────────────────────────────────────

const b2Chapter08: LearningChapter = {
  id: 'b2-chapter-08-argumentation',
  level: 'B2',
  order: 8,
  title: 'Argumentation & Structured Opinions',
  subtitle: 'Build clear, logical arguments in German — for discussions, essays, and debates.',
  realLifeGoal: 'Give a structured opinion in a discussion or write an argumentative paragraph that sounds convincing and well-organized.',
  estimatedMinutes: 100,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-07-formal-communication',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Structure an argument: thesis → argument → example → conclusion.',
    'Use pro/con connectors (einerseits/andererseits, zwar…aber, jedoch).',
    'Open and close a discussion contribution politely.',
    'Express partial agreement and concession naturally.',
  ],
  grammarTopicIds: [
    'b2-argument-structure-thesis',
    'b2-concession-connectors-zwar-jedoch',
    'b2-discussion-phrases-agreement',
    'b2-pro-contra-framework',
  ],
  vocabThemes: ['Argumentation', 'Discussion Phrases'],
  pronunciationFocus: ['emphasis on contrast words (einerseits, zwar, jedoch)', 'rising tone for open points', 'measured debate pacing'],
  storyPrompt: {
    title: 'Das Streitgespräch',
    topic: 'two colleagues debating remote work policy — structured argument, counter-argument, concession',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-argumentation',
  },
  listeningPrompt: {
    title: 'A radio debate panel excerpt',
    task: 'Map the argument structure: find the thesis, supporting points, counter-arguments, and conclusion.',
  },
  writingPrompt: {
    title: 'For and against: a topical question',
    prompt: 'Write a structured argument (80–110 words) for or against one position on a current topic (social media, remote work, AI, etc.). Use: einerseits/andererseits, zwar…aber or jedoch, and one concession phrase (auch wenn, trotzdem).',
    minWords: 80,
  },
  activities: activities('b2-chapter-08-argumentation', {
    grammar: 'Argument structure, concession connectors, pro/contra framework, discussion phrases',
    flashcards: 'Argumentation vocabulary and discussion idioms',
    pronunciation: 'Contrast word emphasis and debate pacing',
    story: 'Das Streitgespräch',
    quiz: 'Argumentation structure and connector quiz',
    listening: 'Radio debate with structured arguments',
    writing: 'Structured for/against argument paragraph',
    speaking: 'Give a 90-second structured opinion on a topic of your choice',
  }),
  completionRules: completionRules('b2-chapter-08-argumentation', 30),
};

// ── Chapter 9 ──────────────────────────────────────────────────────────────────

const b2Chapter09: LearningChapter = {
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

const b2Chapter10: LearningChapter = {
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

const b2Chapter11: LearningChapter = {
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

const b2Chapter12: LearningChapter = {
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

// ── Chapter 13 ──────────────────────────────────────────────────────────────────

const b2Chapter13: LearningChapter = {
  id: 'b2-chapter-13-workplace-discussions',
  level: 'B2',
  order: 13,
  title: 'Workplace & Professional Discussions',
  subtitle: 'Participate fluently in meetings, negotiations, and professional exchanges.',
  realLifeGoal: 'Contribute to a German-language meeting — present an idea, agree or disagree politely, and summarize a decision.',
  estimatedMinutes: 100,
  difficulty: 'medium',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-12-academic-language',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Use meeting phrases: presenting, agreeing, disagreeing, and clarifying.',
    'Interrupt politely and take the floor in a discussion.',
    'Summarize and conclude a point professionally.',
    'Write a meeting summary (Protokoll) in formal German.',
  ],
  grammarTopicIds: [
    'b2-workplace-discourse-phrases',
    'b2-polite-interruption-floor-taking',
    'b2-presenting-structuring-ideas',
    'b2-meeting-summary-protokoll',
  ],
  vocabThemes: ['Workplace Language', 'Professional Communication'],
  pronunciationFocus: ['meeting register tone', 'confident presentation pacing', 'polite interruption intonation'],
  storyPrompt: {
    title: 'Die Teambesprechung',
    topic: 'a team meeting where a new project direction is being decided — full professional dialogue',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-workplace',
  },
  listeningPrompt: {
    title: 'A recorded team meeting excerpt',
    task: 'Identify: who takes the floor, how they do it, and what phrases are used to agree, disagree, or redirect the conversation.',
  },
  writingPrompt: {
    title: 'Meeting minutes (Protokoll)',
    prompt: 'Write 70–100 words as a professional meeting summary (Protokoll) for a fictional team meeting. Include: the topic, three key points discussed, the outcome, and next steps.',
    minWords: 70,
  },
  activities: activities('b2-chapter-13-workplace-discussions', {
    grammar: 'Meeting discourse phrases, polite interruption, presenting ideas, Protokoll writing',
    flashcards: 'Workplace vocabulary and professional communication phrases',
    pronunciation: 'Meeting register and presentation tone',
    story: 'Die Teambesprechung',
    quiz: 'Workplace discourse and professional language quiz',
    listening: 'Team meeting recording with floor-taking and decisions',
    writing: 'Meeting summary (Protokoll)',
    speaking: 'Present a 2-minute idea as if in a team meeting',
  }),
  completionRules: completionRules('b2-chapter-13-workplace-discussions', 30),
};

// ── Chapter 14 ──────────────────────────────────────────────────────────────────

const b2Chapter14: LearningChapter = {
  id: 'b2-chapter-14-society-politics-culture',
  level: 'B2',
  order: 14,
  title: 'Society, Politics & Culture Topics',
  subtitle: 'Discuss real-world German-speaking society topics with confidence.',
  realLifeGoal: 'Engage in a discussion about current social or political topics in Germany without vocabulary gaps or structural hesitation.',
  estimatedMinutes: 105,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-13-workplace-discussions',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Discuss social issues using topic-specific vocabulary.',
    'Give a structured opinion on a political or cultural topic.',
    'Understand and use political and societal German terminology.',
    'Write a commentary (Kommentar) on a current topic.',
  ],
  grammarTopicIds: [
    'b2-society-discourse-vocabulary',
    'b2-opinion-expressions-gesellschaft',
    'b2-political-language-register',
    'b2-commentary-text-structure',
  ],
  vocabThemes: ['Society & Politics', 'Culture & Values'],
  pronunciationFocus: ['political speech patterns', 'emphasis in opinion statements', 'formal vs media register'],
  storyPrompt: {
    title: 'Eine Frage der Gerechtigkeit',
    topic: 'a social debate about fairness and inequality in a German city neighbourhood',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-society',
  },
  listeningPrompt: {
    title: 'A radio programme discussion about a social issue',
    task: "Map the positions of the speakers. What is each person's main argument? What evidence do they use? What is their tone?",
  },
  writingPrompt: {
    title: 'A newspaper commentary (Kommentar)',
    prompt: 'Write a short newspaper-style commentary (80–110 words) on a social issue you feel strongly about. Use: a clear opening position, two supporting arguments with examples, and a strong closing sentence.',
    minWords: 80,
  },
  activities: activities('b2-chapter-14-society-politics-culture', {
    grammar: 'Society vocabulary, opinion expressions, political register, commentary text structure',
    flashcards: 'Social, political, and cultural vocabulary',
    pronunciation: 'Political speech patterns and formal emphasis',
    story: 'Eine Frage der Gerechtigkeit',
    quiz: 'Society vocabulary and commentary structure quiz',
    listening: 'Radio discussion on a social issue',
    writing: 'Newspaper commentary (Kommentar)',
    speaking: 'Give a 90-second opinion on a current German social topic',
  }),
  completionRules: completionRules('b2-chapter-14-society-politics-culture', 35),
};

// ── Chapter 15 ──────────────────────────────────────────────────────────────────

const b2Chapter15: LearningChapter = {
  id: 'b2-chapter-15-media-technology',
  level: 'B2',
  order: 15,
  title: 'Media, Technology & Critical Thinking',
  subtitle: 'Analyze media, discuss AI and technology, and evaluate sources in German.',
  realLifeGoal: 'Read a German tech article or watch a documentary and discuss it critically in German — with opinions, evidence, and nuance.',
  estimatedMinutes: 105,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-14-society-politics-culture',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Discuss media, AI, and technology topics with relevant vocabulary.',
    'Analyze information sources critically in German.',
    'Write an opinion essay on a technology topic.',
    'Use hedging language to express uncertainty and nuance.',
  ],
  grammarTopicIds: [
    'b2-media-technology-vocabulary',
    'b2-critical-thinking-hedging-language',
    'b2-opinion-essay-structure',
    'b2-source-evaluation-phrases',
  ],
  vocabThemes: ['Technology & Digital Life', 'Media & News'],
  pronunciationFocus: ['English loanword pronunciation in German', 'hedging tone', 'analytical sentence rhythm'],
  storyPrompt: {
    title: 'Die KI und der Journalist',
    topic: 'a journalist investigating whether AI is replacing human creativity — modern vocabulary and critical analysis',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-media-tech',
  },
  listeningPrompt: {
    title: 'A podcast episode on digital life in Germany',
    task: 'Identify claims made without evidence, hedged statements, and strong opinions. Which statements would you challenge, and how?',
  },
  writingPrompt: {
    title: 'Opinion essay: technology and society',
    prompt: 'Write an opinion essay (90–120 words) on a technology topic (AI, social media, data privacy). Structure: clear thesis → two arguments → counter-argument → conclusion. Use hedging language (Es scheint, dass; Es lässt sich fragen, ob) at least twice.',
    minWords: 90,
  },
  activities: activities('b2-chapter-15-media-technology', {
    grammar: 'Tech vocabulary, hedging language, opinion essay structure, source evaluation phrases',
    flashcards: 'Technology, digital life, and media vocabulary',
    pronunciation: 'English loanwords in German and analytical pacing',
    story: 'Die KI und der Journalist',
    quiz: 'Media vocabulary and critical analysis quiz',
    listening: 'Podcast on digital life with argumentation',
    writing: 'Opinion essay on technology and society',
    speaking: 'Analyze a claim from a news headline in 60 seconds',
  }),
  completionRules: completionRules('b2-chapter-15-media-technology', 35),
};

// ── Chapter 16 ──────────────────────────────────────────────────────────────────

const b2Chapter16: LearningChapter = {
  id: 'b2-chapter-16-review-final-challenge',
  level: 'B2',
  order: 16,
  title: 'B2 Review & Final Challenge',
  subtitle: 'Consolidate everything — and prove you are ready for C1.',
  realLifeGoal: 'Demonstrate B2 mastery across all skills: grammar, writing, listening, and speaking — and identify your strongest areas and gaps before C1.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'b2-chapter-15-media-technology',
    minCompletionPercent: 70,
    minQuizScore: 70,
  },
  outcomes: [
    'Demonstrate command of all major B2 grammar topics.',
    'Write a 120-word argumentative text under timed conditions.',
    'Identify personal weak areas to address before C1.',
    'Complete a full listening and speaking challenge at B2 level.',
  ],
  grammarTopicIds: [
    'b2-complex-sentences-intro',
    'b2-praeteritum-all-verbs',
    'b2-passive-all-tenses',
    'b2-konjunktiv-ii-wuerde-forms',
    'b2-konjunktiv-i-formation',
    'b2-nominalization-verb-to-noun',
    'b2-relative-clauses-preposition',
    'b2-modal-nuance-sollen-muessen',
  ],
  vocabThemes: ['Mixed B2 Vocabulary', 'All Themes Reviewed'],
  pronunciationFocus: ['full B2 speech sample', 'natural sentence linking', 'near-native rhythm review'],
  storyPrompt: {
    title: 'Am Ende des Weges',
    topic: 'a final reflection — what was learned, what comes next, looking ahead to C1',
    level: 'B2',
    fallbackStaticReadingId: 'b2-reading-final',
  },
  listeningPrompt: {
    title: 'Full B2 listening challenge',
    task: 'Listen to an extended German conversation or monologue. Summarize the main points in German and identify any grammar structures from this course.',
  },
  writingPrompt: {
    title: 'Final B2 writing challenge',
    prompt: 'Write a structured argumentative text of 100–130 words on any topic covered in this B2 course. Your text must include: at least two B2 grammar structures (Konjunktiv II, passive, relative clause, indirect speech, or Nominalstil), a clear structure, and your personal position.',
    minWords: 100,
  },
  activities: [
    {
      id: 'b2-chapter-16-review-final-challenge-grammar',
      type: 'grammar',
      title: 'B2 Grammar Review — All Major Topics',
      description: 'A review of all major B2 grammar structures covered in this course.',
      buttonLabel: 'Start Review',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-flashcards',
      type: 'flashcards',
      title: 'B2 Vocabulary Final Review',
      description: 'A mixed deck covering all themes from the B2 course.',
      buttonLabel: 'Review Flashcards',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-quiz',
      type: 'quiz',
      title: 'B2 Final Grammar & Vocabulary Quiz',
      description: 'The B2 graduation quiz. You need at least 75% to complete the course.',
      buttonLabel: 'Start Final Quiz',
      estimatedMinutes: 20,
      required: true,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-listening',
      type: 'listening',
      title: 'Final Listening Challenge',
      description: 'An extended B2-level listening task with comprehension questions.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-writing',
      type: 'writing',
      title: 'Final Writing Challenge',
      description: 'Write a 100–130 word structured argumentative text using B2 grammar.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 25,
      required: true,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-speaking',
      type: 'speaking',
      title: 'Final Speaking Challenge',
      description: 'Speak for 2 minutes on a B2 topic — structured, fluent, and accurate.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 15,
      required: false,
    },
    {
      id: 'b2-chapter-16-review-final-challenge-story',
      type: 'story',
      title: 'Am Ende des Weges',
      description: 'A final reading: reflect on the B2 journey and what comes next.',
      buttonLabel: 'Read Final Story',
      estimatedMinutes: 10,
      required: false,
    },
  ],
  completionRules: {
    requiredActivityIds: [
      'b2-chapter-16-review-final-challenge-grammar',
      'b2-chapter-16-review-final-challenge-flashcards',
      'b2-chapter-16-review-final-challenge-quiz',
      'b2-chapter-16-review-final-challenge-listening',
      'b2-chapter-16-review-final-challenge-writing',
    ],
    minQuizScore: 75,
    minFlashcardsReviewed: 80,
  },
};

// ── Aggregated export ──────────────────────────────────────────────────────────

export const b2Chapters: LearningChapter[] = [
  b2Chapter01,
  b2Chapter02,
  b2Chapter03,
  b2Chapter04,
  b2Chapter05,
  b2Chapter06,
  b2Chapter07,
  b2Chapter08,
  b2Chapter09,
  b2Chapter10,
  b2Chapter11,
  b2Chapter12,
  b2Chapter13,
  b2Chapter14,
  b2Chapter15,
  b2Chapter16,
];
