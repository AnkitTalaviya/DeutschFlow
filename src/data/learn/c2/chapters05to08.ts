import type { LearningChapter } from '../learningPathTypes';
import { activities, completionRules } from './shared';

// ── Chapter 5 ──────────────────────────────────────────────────────────────────
export const c2Chapter05: LearningChapter = {
  id: 'c2-chapter-05-idiomatic-figurative',
  level: 'C2',
  order: 5,
  title: 'Idiomatic & Figurative Language',
  subtitle: 'Think in German idioms — use figurative language as naturally as a native speaker.',
  realLifeGoal: 'Understand every idiom in a German newspaper or novel without a dictionary, and use five new idiomatic expressions in a conversation this week.',
  estimatedMinutes: 115,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-04-precision-nuance-expression',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Use C2-level fixed idiomatic expressions naturally and register-appropriately.',
    'Understand and produce proverbial language and set phrases in context.',
    'Recognise metaphorical extensions and create original metaphors in German.',
    'Identify when idioms shift register and choose accordingly.',
  ],
  grammarTopicIds: [
    'c2-fixed-expressions-advanced',
    'c2-proverbial-language',
    'c2-metaphorical-extension',
    'c2-idiom-register-variation',
  ],
  vocabThemes: ['Idioms & Fixed Expressions', 'Figurative Language & Metaphor'],
  pronunciationFocus: ['idiom stress patterns', 'proverbial language rhythm', 'figurative expression delivery'],
  storyPrompt: {
    title: 'Im übertragenen Sinne',
    topic: 'a literary-journalistic text dense with idiomatic and figurative language — each paragraph constructed around a different metaphorical field',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-idiomatic',
  },
  listeningPrompt: {
    title: 'A native comedy sketch or satirical broadcast',
    task: 'Identify every idiom and figurative expression. For each: do you understand it immediately? What is its literal meaning vs figurative meaning? What effect does it create?',
  },
  writingPrompt: {
    title: 'Idiomatic narrative passage',
    prompt: 'Write a 120–150 word narrative passage (story, anecdote, or reflection) using at least six idiomatic or figurative expressions naturally. Underline each one. The expressions must fit naturally — forced idiom use counts against you.',
    minWords: 120,
  },
  activities: activities('c2-chapter-05-idiomatic-figurative', {
    grammar: 'Fixed idiomatic expressions, proverbial language, metaphorical extension, idiom register variation',
    flashcards: 'C2 idioms, proverbial phrases, and figurative expressions deck',
    pronunciation: 'Idiom stress patterns and figurative expression delivery',
    story: 'Im übertragenen Sinne',
    quiz: 'Idiom recognition, register identification, and figurative language quiz',
    listening: 'Native comedy or satire with idiomatic language analysis',
    writing: 'Idiomatic narrative passage with six natural idioms',
    speaking: 'Tell a story using only figurative and idiomatic language — no literal descriptions',
    reformulation: 'Reformulate literal sentences into idiomatic equivalents and annotate',
  }),
  completionRules: completionRules('c2-chapter-05-idiomatic-figurative', 45),
};

// ── Chapter 6 ──────────────────────────────────────────────────────────────────
export const c2Chapter06: LearningChapter = {
  id: 'c2-chapter-06-argumentation-rhetoric',
  level: 'C2',
  order: 6,
  title: 'Argumentation Mastery & Rhetoric',
  subtitle: 'Argue with the precision of a lawyer and the persuasion of an orator.',
  realLifeGoal: 'Deliver a 5-minute structured argument in German that convinces, engages, and withstands counter-argumentation.',
  estimatedMinutes: 125,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-05-idiomatic-figurative',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Deploy rhetorical figures (Anapher, Chiasmus, Antithese) for persuasive effect.',
    'Structure an argument using ethos, pathos, and logos in German.',
    'Construct sophisticated concessions that strengthen rather than weaken a position.',
    'Anticipate and refute counter-arguments with precision and economy.',
  ],
  grammarTopicIds: [
    'c2-rhetorical-anaphora-chiasmus',
    'c2-ethos-pathos-logos-german',
    'c2-sophisticated-concession-strategy',
    'c2-refutation-patterns-advanced',
  ],
  vocabThemes: ['Rhetoric & Persuasion', 'Advanced Argumentation Language'],
  pronunciationFocus: ['rhetorical pause and build', 'anaphora rhythm', 'concession vs conviction intonation'],
  storyPrompt: {
    title: 'Das Argument',
    topic: 'a model argumentative speech on a contested topic — analyzed line by line for its rhetorical strategies',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-rhetoric',
  },
  listeningPrompt: {
    title: 'A political speech or formal debate',
    task: 'Map every rhetorical device. Rate each for effectiveness. Note the precise moment the speaker uses concession — does it make the argument stronger or weaker?',
  },
  writingPrompt: {
    title: 'Rhetorical speech opening',
    prompt: 'Write the opening 150–180 words of a persuasive speech on any contested topic. Requirements: one anaphora, one antithesis or chiasmus, at least one sophisticated concession, an ethos appeal and a pathos appeal.',
    minWords: 150,
  },
  activities: activities('c2-chapter-06-argumentation-rhetoric', {
    grammar: 'Rhetorical figures (Anapher, Chiasmus, Antithese), ethos/pathos/logos, advanced concession, refutation patterns',
    flashcards: 'Rhetoric vocabulary, persuasion phrases, and argumentation structures',
    pronunciation: 'Rhetorical pause, anaphora rhythm, and persuasive intonation arc',
    story: 'Das Argument',
    quiz: 'Rhetorical device identification, argumentation structure, and persuasion language quiz',
    listening: 'Political speech or debate with rhetorical analysis',
    writing: 'Rhetorical speech opening with full persuasion toolkit',
    speaking: 'Deliver a 4-minute structured argument — debate format with counter-argument',
    reformulation: 'Reformulate weak arguments into rhetorically powerful versions',
  }),
  completionRules: completionRules('c2-chapter-06-argumentation-rhetoric', 45),
};

// ── Chapter 7 ──────────────────────────────────────────────────────────────────
export const c2Chapter07: LearningChapter = {
  id: 'c2-chapter-07-advanced-writing',
  level: 'C2',
  order: 7,
  title: 'Advanced Writing: Essays, Reports & Publications',
  subtitle: 'Write publishable German — the essay, Feuilleton, academic paper, and executive report.',
  realLifeGoal: 'Produce a piece of written German that could appear in a German-language publication without editorial revision.',
  estimatedMinutes: 130,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-06-argumentation-rhetoric',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Write a Feuilleton-style essay that balances intellectual argument with stylistic elegance.',
    'Draft an academic paper abstract and introduction in German.',
    'Structure an executive report (Geschäftsbericht) with precision and brevity.',
    'Distinguish between publication genres and apply their conventions accurately.',
  ],
  grammarTopicIds: [
    'c2-academic-genre-conventions',
    'c2-feuilleton-style',
    'c2-executive-summary-structure',
    'c2-publication-register',
  ],
  vocabThemes: ['Academic & Publication Language', 'Genre-Specific Vocabulary'],
  pronunciationFocus: ['reading academic prose aloud', 'formal writing delivery', 'Feuilleton tone and pace'],
  storyPrompt: {
    title: 'Das Feuilleton',
    topic: 'a model Feuilleton-style essay on culture, language, or society — demonstrating the genre\'s characteristic blend of argument, anecdote, and style',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-writing',
  },
  listeningPrompt: {
    title: 'An author or journalist discussing their writing process',
    task: 'Note every comment about language choice, genre, register, and audience. How does the speaker describe the challenge of writing well in German?',
  },
  writingPrompt: {
    title: 'Short Feuilleton piece',
    prompt: 'Write a Feuilleton-style mini-essay of 180–220 words on a theme of your choice (time, language, memory, technology, place). Requirements: a striking opening sentence that hooks the reader, a clear thesis woven through rather than stated, one stylistic risk (metaphor, unusual syntax, or cultural allusion), and a memorable closing sentence.',
    minWords: 180,
  },
  activities: activities('c2-chapter-07-advanced-writing', {
    grammar: 'Academic genre conventions, Feuilleton style, executive summary structure, publication register',
    flashcards: 'Publication vocabulary, academic writing phrases, and genre-specific collocations',
    pronunciation: 'Academic prose delivery and Feuilleton reading pace',
    story: 'Das Feuilleton',
    quiz: 'Genre conventions, publication register, and academic writing quiz',
    listening: 'Author interview on writing craft and language',
    writing: 'Short Feuilleton mini-essay (180–220 words)',
    speaking: 'Pitch the idea behind your essay in 90 seconds — precise, engaging, no notes',
    reformulation: 'Reformulate a bureaucratic text into an engaging Feuilleton opening',
  }),
  completionRules: completionRules('c2-chapter-07-advanced-writing', 45),
};

// ── Chapter 8 ──────────────────────────────────────────────────────────────────
export const c2Chapter08: LearningChapter = {
  id: 'c2-chapter-08-reformulation-paraphrase',
  level: 'C2',
  order: 8,
  title: 'Reformulation & Paraphrasing Skills',
  subtitle: 'Rephrase anything — same meaning, different words, different register, different structure.',
  realLifeGoal: 'Reformulate any German sentence at least three different ways without loss of meaning — the sign of true lexical and syntactic flexibility.',
  estimatedMinutes: 120,
  difficulty: 'hard',
  unlockRequirement: {
    previousChapterId: 'c2-chapter-07-advanced-writing',
    minCompletionPercent: 70,
    minQuizScore: 75,
  },
  outcomes: [
    'Produce three semantically equivalent reformulations of any sentence.',
    'Apply register-shifting paraphrase (academic → colloquial, formal → spoken).',
    'Switch between nominal and verbal style (Nominalstil ↔ Verbalstil) fluently.',
    'Use reformulation as a communication strategy when precision fails.',
  ],
  grammarTopicIds: [
    'c2-paraphrase-strategies',
    'c2-sense-preserving-transformation',
    'c2-register-shifting-paraphrase',
    'c2-nominalization-verb-switching',
  ],
  vocabThemes: ['Reformulation Phrases', 'Synonym Networks & Paraphrase Tools'],
  pronunciationFocus: ['reformulation hedges in spoken German', 'paraphrase signal phrases', 'real-time rephrase fluency'],
  storyPrompt: {
    title: 'Dieselbe Sache, anders gesagt',
    topic: 'the same event narrated four times — by four different people in four registers — demonstrating the full range of German reformulation possibilities',
    level: 'C2',
    fallbackStaticReadingId: 'c2-reading-reformulation',
  },
  listeningPrompt: {
    title: 'A native speaker explaining a complex idea twice',
    task: 'Compare the two explanations. What changed? Which words were substituted? What structures were transformed? Which version is clearer, and why?',
  },
  writingPrompt: {
    title: 'Three-way reformulation',
    prompt: 'Take three sentences from a German newspaper article. For each, produce: (1) a colloquial paraphrase, (2) an academic paraphrase, (3) a structurally transformed version (e.g. active ↔ passive, nominal ↔ verbal, complex ↔ split simple sentences). Annotate each briefly.',
    minWords: 150,
  },
  activities: activities('c2-chapter-08-reformulation-paraphrase', {
    grammar: 'Paraphrase strategies, sense-preserving transformations, register-shifting paraphrase, Nominalstil ↔ Verbalstil switching',
    flashcards: 'Reformulation signal phrases, paraphrase connectors, and synonym networks',
    pronunciation: 'Reformulation hedges and real-time rephrase strategies in speech',
    story: 'Dieselbe Sache, anders gesagt',
    quiz: 'Paraphrase accuracy, transformation type identification, and register-shift quiz',
    listening: 'Dual-explanation task: comparing two reformulations',
    writing: 'Three-way newspaper sentence reformulation',
    speaking: 'Explain a concept three different ways — each under 30 seconds',
    reformulation: 'Systematic reformulation drill: 10 sentences, 3 paraphrases each',
  }),
  completionRules: completionRules('c2-chapter-08-reformulation-paraphrase', 45),
};
