// ── C2 Learning Chapters ───────────────────────────────────────────────────────
//
// HOW TO ADD A CHAPTER:
//   Copy an existing chapter, give it a new unique id, increment the order field.
//   Restart the backend — it appears in the app immediately.
//
// Quiz questions live inside grammar topics (grammar.ts), not here.
//
import type { LearningChapter, LearningActivity } from '../types.js';

// ── Shared activity builder ────────────────────────────────────────────────────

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
    reformulation: string;
  },
): LearningActivity[] {
  return [
    { id: `${chapterId}-grammar`,       type: 'grammar',    title: labels.grammar,       description: 'Open the C2 grammar lesson.',                                              buttonLabel: 'Start Grammar',      estimatedMinutes: 30, required: true  },
    { id: `${chapterId}-flashcards`,    type: 'flashcards', title: labels.flashcards,    description: 'Load the near-native vocabulary deck for this chapter.',                   buttonLabel: 'Load Flashcards',    estimatedMinutes: 25, required: true  },
    { id: `${chapterId}-pronunciation`, type: 'pronunciation', title: labels.pronunciation, description: 'Near-native pronunciation: intonation, stress, and natural rhythm.',  buttonLabel: 'Start Pronunciation', estimatedMinutes: 15, required: false },
    { id: `${chapterId}-story`,         type: 'story',      title: labels.story,         description: 'Read an authentic C2-level text or generate a personalised version.',     buttonLabel: 'Load Reading',       estimatedMinutes: 20, required: false },
    { id: `${chapterId}-quiz`,          type: 'quiz',       title: labels.quiz,          description: 'A demanding C2 quiz covering mastery-level grammar and vocabulary.',      buttonLabel: 'Start Quiz',         estimatedMinutes: 20, required: true  },
    { id: `${chapterId}-listening`,     type: 'listening',  title: labels.listening,     description: 'C2-level listening: native speed, complex topics, implicit meaning.',     buttonLabel: 'Start Listening',    estimatedMinutes: 20, required: false },
    { id: `${chapterId}-writing`,       type: 'writing',    title: labels.writing,       description: 'Advanced writing task. AI essay correction and feedback available.',      buttonLabel: 'Start Writing',      estimatedMinutes: 30, required: true  },
    { id: `${chapterId}-speaking`,      type: 'speaking',   title: labels.speaking,      description: 'C2 speaking drill. AI debate simulation and extended feedback.',          buttonLabel: 'Practice Speaking',  estimatedMinutes: 20, required: false },
    { id: `${chapterId}-reformulation`, type: 'writing',    title: labels.reformulation, description: 'Reformulation and paraphrase task: rephrase and refine at C2 level.',    buttonLabel: 'Start Reformulation', estimatedMinutes: 20, required: false },
  ];
}

function completionRules(chapterId: string, minFlashcardsReviewed = 40, minQuizScore = 75) {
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

// ── Chapters 1–4 ──────────────────────────────────────────────────────────────

export const c2Chapter01: LearningChapter = {
  id: 'c2-chapter-01-bridge-c1-to-native', level: 'C2', order: 1,
  title: 'C2 Bridge: From Advanced to Near-Native Fluency',
  subtitle: 'Identify your remaining C1 gaps and take the leap to spontaneous native-level expression.',
  realLifeGoal: 'Communicate in German with the flexibility of a native speaker — no structural hesitation, no register errors, no learner markers.',
  estimatedMinutes: 120, difficulty: 'hard',
  outcomes: ['Identify persistent C1-level weak areas (modal particles, register control, precision gaps).', 'Produce German that a native speaker cannot identify as "learner language".', 'Switch between registers spontaneously without cognitive load.', 'Understand and reproduce the natural rhythm and prosody of authentic German.'],
  grammarTopicIds: ['c2-c1-gap-analysis', 'c2-native-sentence-flexibility', 'c2-register-spontaneity', 'c2-prosody-natural-speech'],
  vocabThemes: ['C2 Bridge Vocabulary', 'Register & Spontaneous Expression'],
  pronunciationFocus: ['natural native prosody', 'register-appropriate rhythm', 'spontaneous speech fluency markers'],
  storyPrompt: { title: 'Der Übergang', topic: 'a reflection on the moment a learner stops translating and starts thinking in German', level: 'C2', fallbackStaticReadingId: 'c2-reading-bridge' },
  listeningPrompt: { title: 'Unscripted native conversation', task: 'Listen to an unscripted dialogue between native speakers. Count learner markers you would have produced. Note any vocabulary or phrasing you did not immediately understand.' },
  writingPrompt: { title: 'C2 self-assessment', prompt: 'Write 100–130 words assessing your German at this point. Which skills feel near-native? Which still feel constructed? Which register feels most natural?', minWords: 100 },
  activities: activities('c2-chapter-01-bridge-c1-to-native', { grammar: 'C1 gap diagnosis: modal particles, register, prosody, sentence flexibility', flashcards: 'C2 bridge vocabulary — high-frequency native expressions and register markers', pronunciation: 'Natural native prosody and spontaneous speech rhythm', story: 'Der Übergang', quiz: 'C1/C2 boundary: register, particles, syntax, and native-level accuracy quiz', listening: 'Unscripted native conversation with learner-marker analysis', writing: 'C2 self-assessment: precise, register-appropriate, near-native', speaking: 'Introduce yourself at C2 level — zero learner markers, maximum naturalness', reformulation: 'Reformulate five C1-level sentences into near-native alternatives' }),
  completionRules: completionRules('c2-chapter-01-bridge-c1-to-native', 40),
};

export const c2Chapter02: LearningChapter = {
  id: 'c2-chapter-02-style-register-control', level: 'C2', order: 2,
  title: 'Style & Register Control',
  subtitle: 'Command four registers — formal, informal, academic, and colloquial — and shift between them on demand.',
  realLifeGoal: 'Write the same content in four different registers without sounding unnatural in any of them.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-01-bridge-c1-to-native', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Identify the defining markers of formal, informal, academic, and colloquial German.', 'Rewrite any text in any of the four registers without changing the core meaning.', 'Detect register errors in a text and correct them.', 'Produce spontaneous register switches in conversation without planning.'],
  grammarTopicIds: ['c2-register-four-level-mastery', 'c2-tone-shifting-written-spoken', 'c2-code-switching-register', 'c2-style-variation-same-content'],
  vocabThemes: ['Register-Specific Vocabulary', 'Style Markers & Tone Words'],
  pronunciationFocus: ['colloquial reduction patterns', 'formal speech precision', 'code-switching prosody'],
  storyPrompt: { title: 'Vier Stimmen', topic: 'the same event described in four different registers by four different narrators', level: 'C2', fallbackStaticReadingId: 'c2-reading-register' },
  listeningPrompt: { title: 'A conversation that shifts registers mid-flow', task: 'Note every register shift. What triggers the shift — topic, person, emotion? How does the speaker signal the change linguistically?' },
  writingPrompt: { title: 'Four-register rewrite', prompt: 'Take a 3–4 sentence description of a conflict at work. Rewrite it in all four registers: (1) formal business email, (2) casual message to a friend, (3) academic analysis, (4) heated colloquial argument. Each version 40–60 words.', minWords: 160 },
  activities: activities('c2-chapter-02-style-register-control', { grammar: 'Four-register system: markers, tone, syntax, vocabulary for each register', flashcards: 'Register-specific vocabulary sets and style marker collocations', pronunciation: 'Colloquial reduction, formal precision, and code-switching prosody', story: 'Vier Stimmen', quiz: 'Register identification, correction, and production quiz', listening: 'Register-shifting conversation with analysis', writing: 'Four-register parallel rewrite task', speaking: 'Describe the same situation in four registers back-to-back — 30 seconds each', reformulation: 'Reformulate academic text into colloquial German and back' }),
  completionRules: completionRules('c2-chapter-02-style-register-control', 40),
};

export const c2Chapter03: LearningChapter = {
  id: 'c2-chapter-03-advanced-syntax-variation', level: 'C2', order: 3,
  title: 'Advanced Syntax & Sentence Variation',
  subtitle: 'Move beyond correct German — master the full range of syntactic structures for deliberate stylistic effect.',
  realLifeGoal: 'Write a paragraph where every sentence has a distinct, intentional structure — with no two sentences built the same way.',
  estimatedMinutes: 115, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-02-style-register-control', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Use advanced inversion (nicht nur…sondern auch, kaum…da, weder…noch) with all subject types.', 'Construct parenthetical insertions (Einschübe) for elaboration and irony.', 'Build apposition constructions that replace relative clauses elegantly.', 'Vary sentence length and complexity rhythmically for stylistic effect.'],
  grammarTopicIds: ['c2-inversion-advanced-all-fronted', 'c2-parenthetical-constructions', 'c2-apposition-elaboration', 'c2-sentence-rhythm-variation'],
  vocabThemes: ['Syntactic Connectors', 'Structural Variation Markers'],
  pronunciationFocus: ['parenthetical intonation drop', 'inversion emphasis patterns', 'sentence-length rhythm contrast'],
  storyPrompt: { title: 'Die Architektur des Satzes', topic: 'a literary essay on how sentence structure shapes meaning — itself written with deliberate, analyzed syntactic variety', level: 'C2', fallbackStaticReadingId: 'c2-reading-syntax' },
  listeningPrompt: { title: 'A literary reading or essay spoken aloud', task: 'Map the syntactic variety: mark inversions, parentheticals, appositions, and sentence-length patterns. What is the effect of each choice?' },
  writingPrompt: { title: 'Syntactic showcase paragraph', prompt: 'Write a 130–160 word paragraph on any topic. Each of the eight sentences must use a different syntactic pattern. Include at least one inversion, one parenthetical, one apposition, one extremely short sentence (under 5 words), and one extended complex sentence.', minWords: 130 },
  activities: activities('c2-chapter-03-advanced-syntax-variation', { grammar: 'Advanced inversion, parentheticals, apposition, sentence-rhythm variation', flashcards: 'Syntactic connector vocabulary and structural variation phrases', pronunciation: 'Parenthetical intonation and sentence-length rhythm patterns', story: 'Die Architektur des Satzes', quiz: 'Advanced syntax construction and stylistic analysis quiz', listening: 'Literary reading with syntactic structure analysis', writing: 'Syntactic showcase paragraph with deliberate variety', speaking: 'Retell a story varying sentence structure deliberately — no repeated patterns', reformulation: 'Rewrite five monotonous paragraphs with syntactic variety' }),
  completionRules: completionRules('c2-chapter-03-advanced-syntax-variation', 40),
};

export const c2Chapter04: LearningChapter = {
  id: 'c2-chapter-04-precision-nuance-expression', level: 'C2', order: 4,
  title: 'Precision & Nuance in Expression',
  subtitle: 'Say exactly what you mean — at the level of a native speaker who thinks carefully about words.',
  realLifeGoal: 'Choose between near-synonyms, modal particles, and subtle constructions with the same intuitive precision as a native speaker.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-03-advanced-syntax-variation', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Master modal particles (doch, halt, eigentlich, eben, wohl, schon) in natural spoken and written German.', 'Distinguish near-synonyms by connotation, register, and semantic range.', 'Identify and use presupposition and implication for nuanced meaning.', 'Produce German that conveys not just meaning, but the right tone, stance, and relationship.'],
  grammarTopicIds: ['c2-modal-particles-depth', 'c2-near-synonym-semantic-fields', 'c2-presupposition-implication', 'c2-nuance-precision-collocations'],
  vocabThemes: ['Modal Particles', 'Near-Synonyms & Semantic Nuance'],
  pronunciationFocus: ['modal particle stress and de-stress', 'implication through intonation', 'presupposition marking in spoken German'],
  storyPrompt: { title: 'Das richtige Wort', topic: 'a character who is a translator facing the impossible task of finding the exact German equivalent for a word that has no true equivalent', level: 'C2', fallbackStaticReadingId: 'c2-reading-precision' },
  listeningPrompt: { title: 'A native conversation rich with modal particles', task: 'Identify every modal particle. For each: what attitude or stance does the speaker signal? What would change if the particle were removed?' },
  writingPrompt: { title: 'Precision rewrite', prompt: 'Take three sentences that use general, imprecise vocabulary. Rewrite each one three times with increasing precision — first with near-synonyms, then with modal particles, then with presupposition-carrying constructions. Annotate each version briefly.', minWords: 120 },
  activities: activities('c2-chapter-04-precision-nuance-expression', { grammar: 'Modal particles in depth, near-synonym semantic fields, presupposition and implication', flashcards: 'Modal particles, connotation-annotated near-synonyms, and nuance vocabulary', pronunciation: 'Modal particle stress, implication through intonation, presupposition markers', story: 'Das richtige Wort', quiz: 'Modal particle usage, near-synonym selection, and nuance precision quiz', listening: 'Native conversation with modal particle analysis', writing: 'Precision rewrite with near-synonyms, particles, and presupposition', speaking: 'Use five different modal particles in five consecutive sentences — naturally', reformulation: 'Reformulate imprecise sentences into nuanced, particle-rich equivalents' }),
  completionRules: completionRules('c2-chapter-04-precision-nuance-expression', 40),
};

// ── Chapters 5–8 ──────────────────────────────────────────────────────────────

export const c2Chapter05: LearningChapter = {
  id: 'c2-chapter-05-idiomatic-figurative', level: 'C2', order: 5,
  title: 'Idiomatic & Figurative Language',
  subtitle: 'Think in German idioms — use figurative language as naturally as a native speaker.',
  realLifeGoal: 'Understand every idiom in a German newspaper or novel without a dictionary, and use five new idiomatic expressions in a conversation this week.',
  estimatedMinutes: 115, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-04-precision-nuance-expression', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Use C2-level fixed idiomatic expressions naturally and register-appropriately.', 'Understand and produce proverbial language and set phrases in context.', 'Recognise metaphorical extensions and create original metaphors in German.', 'Identify when idioms shift register and choose accordingly.'],
  grammarTopicIds: ['c2-fixed-expressions-advanced', 'c2-proverbial-language', 'c2-metaphorical-extension', 'c2-idiom-register-variation'],
  vocabThemes: ['Idioms & Fixed Expressions', 'Figurative Language & Metaphor'],
  pronunciationFocus: ['idiom stress patterns', 'proverbial language rhythm', 'figurative expression delivery'],
  storyPrompt: { title: 'Im übertragenen Sinne', topic: 'a literary-journalistic text dense with idiomatic and figurative language', level: 'C2', fallbackStaticReadingId: 'c2-reading-idiomatic' },
  listeningPrompt: { title: 'A native comedy sketch or satirical broadcast', task: 'Identify every idiom and figurative expression. What is its literal meaning vs figurative meaning? What effect does it create?' },
  writingPrompt: { title: 'Idiomatic narrative passage', prompt: 'Write a 120–150 word narrative passage using at least six idiomatic or figurative expressions naturally. Underline each one. The expressions must fit naturally — forced idiom use counts against you.', minWords: 120 },
  activities: activities('c2-chapter-05-idiomatic-figurative', { grammar: 'Fixed idiomatic expressions, proverbial language, metaphorical extension, idiom register variation', flashcards: 'C2 idioms, proverbial phrases, and figurative expressions deck', pronunciation: 'Idiom stress patterns and figurative expression delivery', story: 'Im übertragenen Sinne', quiz: 'Idiom recognition, register identification, and figurative language quiz', listening: 'Native comedy or satire with idiomatic language analysis', writing: 'Idiomatic narrative passage with six natural idioms', speaking: 'Tell a story using only figurative and idiomatic language — no literal descriptions', reformulation: 'Reformulate literal sentences into idiomatic equivalents and annotate' }),
  completionRules: completionRules('c2-chapter-05-idiomatic-figurative', 45),
};

export const c2Chapter06: LearningChapter = {
  id: 'c2-chapter-06-argumentation-rhetoric', level: 'C2', order: 6,
  title: 'Argumentation Mastery & Rhetoric',
  subtitle: 'Argue with the precision of a lawyer and the persuasion of an orator.',
  realLifeGoal: 'Deliver a 5-minute structured argument in German that convinces, engages, and withstands counter-argumentation.',
  estimatedMinutes: 125, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-05-idiomatic-figurative', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Deploy rhetorical figures (Anapher, Chiasmus, Antithese) for persuasive effect.', 'Structure an argument using ethos, pathos, and logos in German.', 'Construct sophisticated concessions that strengthen rather than weaken a position.', 'Anticipate and refute counter-arguments with precision and economy.'],
  grammarTopicIds: ['c2-rhetorical-anaphora-chiasmus', 'c2-ethos-pathos-logos-german', 'c2-sophisticated-concession-strategy', 'c2-refutation-patterns-advanced'],
  vocabThemes: ['Rhetoric & Persuasion', 'Advanced Argumentation Language'],
  pronunciationFocus: ['rhetorical pause and build', 'anaphora rhythm', 'concession vs conviction intonation'],
  storyPrompt: { title: 'Das Argument', topic: 'a model argumentative speech on a contested topic — analyzed line by line for its rhetorical strategies', level: 'C2', fallbackStaticReadingId: 'c2-reading-rhetoric' },
  listeningPrompt: { title: 'A political speech or formal debate', task: 'Map every rhetorical device. Rate each for effectiveness. Note the precise moment the speaker uses concession — does it make the argument stronger or weaker?' },
  writingPrompt: { title: 'Rhetorical speech opening', prompt: 'Write the opening 150–180 words of a persuasive speech on any contested topic. Requirements: one anaphora, one antithesis or chiasmus, at least one sophisticated concession, an ethos appeal and a pathos appeal.', minWords: 150 },
  activities: activities('c2-chapter-06-argumentation-rhetoric', { grammar: 'Rhetorical figures (Anapher, Chiasmus, Antithese), ethos/pathos/logos, advanced concession, refutation patterns', flashcards: 'Rhetoric vocabulary, persuasion phrases, and argumentation structures', pronunciation: 'Rhetorical pause, anaphora rhythm, and persuasive intonation arc', story: 'Das Argument', quiz: 'Rhetorical device identification, argumentation structure, and persuasion language quiz', listening: 'Political speech or debate with rhetorical analysis', writing: 'Rhetorical speech opening with full persuasion toolkit', speaking: 'Deliver a 4-minute structured argument — debate format with counter-argument', reformulation: 'Reformulate weak arguments into rhetorically powerful versions' }),
  completionRules: completionRules('c2-chapter-06-argumentation-rhetoric', 45),
};

export const c2Chapter07: LearningChapter = {
  id: 'c2-chapter-07-advanced-writing', level: 'C2', order: 7,
  title: 'Advanced Writing: Essays, Reports & Publications',
  subtitle: 'Write publishable German — the essay, Feuilleton, academic paper, and executive report.',
  realLifeGoal: 'Produce a piece of written German that could appear in a German-language publication without editorial revision.',
  estimatedMinutes: 130, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-06-argumentation-rhetoric', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Write a Feuilleton-style essay that balances intellectual argument with stylistic elegance.', 'Draft an academic paper abstract and introduction in German.', 'Structure an executive report (Geschäftsbericht) with precision and brevity.', 'Distinguish between publication genres and apply their conventions accurately.'],
  grammarTopicIds: ['c2-academic-genre-conventions', 'c2-feuilleton-style', 'c2-executive-summary-structure', 'c2-publication-register'],
  vocabThemes: ['Academic & Publication Language', 'Genre-Specific Vocabulary'],
  pronunciationFocus: ['reading academic prose aloud', 'formal writing delivery', 'Feuilleton tone and pace'],
  storyPrompt: { title: 'Das Feuilleton', topic: "a model Feuilleton-style essay on culture, language, or society — demonstrating the genre's characteristic blend of argument, anecdote, and style", level: 'C2', fallbackStaticReadingId: 'c2-reading-writing' },
  listeningPrompt: { title: 'An author or journalist discussing their writing process', task: 'Note every comment about language choice, genre, register, and audience. How does the speaker describe the challenge of writing well in German?' },
  writingPrompt: { title: 'Short Feuilleton piece', prompt: 'Write a Feuilleton-style mini-essay of 180–220 words on a theme of your choice (time, language, memory, technology, place). Requirements: a striking opening sentence, a clear thesis woven through rather than stated, one stylistic risk, and a memorable closing sentence.', minWords: 180 },
  activities: activities('c2-chapter-07-advanced-writing', { grammar: 'Academic genre conventions, Feuilleton style, executive summary structure, publication register', flashcards: 'Publication vocabulary, academic writing phrases, and genre-specific collocations', pronunciation: 'Academic prose delivery and Feuilleton reading pace', story: 'Das Feuilleton', quiz: 'Genre conventions, publication register, and academic writing quiz', listening: 'Author interview on writing craft and language', writing: 'Short Feuilleton mini-essay (180–220 words)', speaking: 'Pitch the idea behind your essay in 90 seconds — precise, engaging, no notes', reformulation: 'Reformulate a bureaucratic text into an engaging Feuilleton opening' }),
  completionRules: completionRules('c2-chapter-07-advanced-writing', 45),
};

export const c2Chapter08: LearningChapter = {
  id: 'c2-chapter-08-reformulation-paraphrase', level: 'C2', order: 8,
  title: 'Reformulation & Paraphrasing Skills',
  subtitle: 'Rephrase anything — same meaning, different words, different register, different structure.',
  realLifeGoal: 'Reformulate any German sentence at least three different ways without loss of meaning — the sign of true lexical and syntactic flexibility.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-07-advanced-writing', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Produce three semantically equivalent reformulations of any sentence.', 'Apply register-shifting paraphrase (academic → colloquial, formal → spoken).', 'Switch between nominal and verbal style (Nominalstil ↔ Verbalstil) fluently.', 'Use reformulation as a communication strategy when precision fails.'],
  grammarTopicIds: ['c2-paraphrase-strategies', 'c2-sense-preserving-transformation', 'c2-register-shifting-paraphrase', 'c2-nominalization-verb-switching'],
  vocabThemes: ['Reformulation Phrases', 'Synonym Networks & Paraphrase Tools'],
  pronunciationFocus: ['reformulation hedges in spoken German', 'paraphrase signal phrases', 'real-time rephrase fluency'],
  storyPrompt: { title: 'Dieselbe Sache, anders gesagt', topic: 'the same event narrated four times — by four different people in four registers', level: 'C2', fallbackStaticReadingId: 'c2-reading-reformulation' },
  listeningPrompt: { title: 'A native speaker explaining a complex idea twice', task: 'Compare the two explanations. What changed? Which words were substituted? What structures were transformed? Which version is clearer, and why?' },
  writingPrompt: { title: 'Three-way reformulation', prompt: 'Take three sentences from a German newspaper article. For each, produce: (1) a colloquial paraphrase, (2) an academic paraphrase, (3) a structurally transformed version. Annotate each briefly.', minWords: 150 },
  activities: activities('c2-chapter-08-reformulation-paraphrase', { grammar: 'Paraphrase strategies, sense-preserving transformations, register-shifting paraphrase, Nominalstil ↔ Verbalstil switching', flashcards: 'Reformulation signal phrases, paraphrase connectors, and synonym networks', pronunciation: 'Reformulation hedges and real-time rephrase strategies in speech', story: 'Dieselbe Sache, anders gesagt', quiz: 'Paraphrase accuracy, transformation type identification, and register-shift quiz', listening: 'Dual-explanation task: comparing two reformulations', writing: 'Three-way newspaper sentence reformulation', speaking: 'Explain a concept three different ways — each under 30 seconds', reformulation: 'Systematic reformulation drill: 10 sentences, 3 paraphrases each' }),
  completionRules: completionRules('c2-chapter-08-reformulation-paraphrase', 45),
};

// ── Chapters 9–12 ─────────────────────────────────────────────────────────────

export const c2Chapter09: LearningChapter = {
  id: 'c2-chapter-09-academic-discourse', level: 'C2', order: 9,
  title: 'Academic Discourse & Research Language',
  subtitle: 'Master the language of German scholarship — from abstract to peer review.',
  realLifeGoal: 'Read a German academic article cold and discuss its argument, methodology, and implications in German without preparation.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-08-reformulation-paraphrase', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Use C2-level citation and attribution language (Laut X zufolge, X vertritt die These, dass).', 'Apply advanced academic hedging (Es ist nicht auszuschließen, dass).', 'Synthesize arguments from multiple sources into a coherent academic paragraph.', 'Produce peer-review-style commentary on a written argument.'],
  grammarTopicIds: ['c2-citation-language-advanced', 'c2-academic-hedging-complete', 'c2-argument-synthesis', 'c2-peer-review-discourse'],
  vocabThemes: ['Academic Research Language', 'Citation & Synthesis Phrases'],
  pronunciationFocus: ['academic lecture fluency', 'citation formula delivery', 'formal conference register'],
  storyPrompt: { title: 'Die Forschungslücke', topic: 'the introduction and abstract of a German academic paper on a social science topic — annotated for genre conventions', level: 'C2', fallbackStaticReadingId: 'c2-reading-academic' },
  listeningPrompt: { title: 'A German academic conference presentation', task: 'Identify: thesis statement, evidence type, hedging language, citation formulas, and the moment where the speaker transitions from review to original contribution.' },
  writingPrompt: { title: 'Academic paragraph: synthesis and citation', prompt: 'Write a 150–180 word academic paragraph that synthesizes three imaginary sources on a topic of your choice. Use: three different citation formulas, two hedging expressions, one concession, and a clear analytical conclusion.', minWords: 150 },
  activities: activities('c2-chapter-09-academic-discourse', { grammar: 'Citation language, academic hedging advanced, argument synthesis, peer review discourse', flashcards: 'Academic research vocabulary, citation formulas, and synthesis phrases', pronunciation: 'Academic lecture fluency and conference register delivery', story: 'Die Forschungslücke', quiz: 'Citation formula accuracy, hedging levels, and synthesis structure quiz', listening: 'Academic conference presentation with structure analysis', writing: 'Academic synthesis paragraph with citation and hedging', speaking: 'Present a one-minute research argument as if at an academic conference', reformulation: 'Reformulate informal source summaries into academic citations' }),
  completionRules: completionRules('c2-chapter-09-academic-discourse', 50),
};

export const c2Chapter10: LearningChapter = {
  id: 'c2-chapter-10-critical-reading', level: 'C2', order: 10,
  title: 'Critical Reading & Interpretation',
  subtitle: 'Read between the lines — decode presupposition, inference, and authorial stance in complex German texts.',
  realLifeGoal: 'Read any German editorial, literary text, or academic piece and immediately identify what is stated, what is implied, and what is assumed.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-09-academic-discourse', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Identify inference markers and follow chains of implication in complex texts.', 'Detect presuppositions — what the text assumes without saying.', 'Analyse authorial stance using linguistic evidence.', 'Write a critical commentary that responds to a text at C2 analytical level.'],
  grammarTopicIds: ['c2-inference-markers', 'c2-presupposition-identification', 'c2-authorial-stance-advanced', 'c2-coherence-cohesion-analysis'],
  vocabThemes: ['Critical Analysis Language', 'Inference & Interpretation Vocabulary'],
  pronunciationFocus: ['critical commentary delivery', 'stance and certainty intonation', 'question-raising prosody'],
  storyPrompt: { title: 'Der implizite Text', topic: 'a dense newspaper opinion piece annotated with analysis of its presuppositions, implied claims, and authorial stance', level: 'C2', fallbackStaticReadingId: 'c2-reading-critical' },
  listeningPrompt: { title: 'A radio interview where the interviewer asks subtly challenging questions', task: 'Note what each question presupposes about the interviewee. How does the interviewee respond to implied criticism? What is never said but always present?' },
  writingPrompt: { title: 'Critical commentary', prompt: "Choose a paragraph from any German-language newspaper. Write a 150–180 word critical commentary analyzing: the author's stance (with linguistic evidence), two presuppositions embedded in the text, and at least one inference the reader is expected to make.", minWords: 150 },
  activities: activities('c2-chapter-10-critical-reading', { grammar: 'Inference markers, presupposition detection, authorial stance analysis, coherence and cohesion', flashcards: 'Critical analysis vocabulary, stance language, and interpretation phrases', pronunciation: 'Critical commentary delivery and stance intonation', story: 'Der implizite Text', quiz: 'Presupposition detection, inference identification, and stance analysis quiz', listening: 'Subtly challenging interview with implied-meaning analysis', writing: 'Critical commentary on an authentic German text', speaking: 'Analyze a text aloud: state thesis, stance, presuppositions — 2 minutes', reformulation: 'Reformulate biased text to make presuppositions explicit' }),
  completionRules: completionRules('c2-chapter-10-critical-reading', 50),
};

export const c2Chapter11: LearningChapter = {
  id: 'c2-chapter-11-listening-native-speed', level: 'C2', order: 11,
  title: 'Listening at Native Speed & in Complex Contexts',
  subtitle: 'Understand everything — fast speech, overlapping voices, regional colour, and implicit meaning.',
  realLifeGoal: 'Sit in a meeting, watch a documentary, or listen to a radio debate in German and understand 95% without any accommodation for your language level.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-10-critical-reading', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Understand reduced speech forms (assimilation, elision, liaison) in fast native German.', 'Recognise regional accent features without loss of comprehension.', 'Extract implied meaning, irony, and hedged claims from spoken German.', 'Take notes in German during a lecture or complex spoken monologue.'],
  grammarTopicIds: ['c2-reduced-speech-forms', 'c2-dialect-recognition-features', 'c2-fast-speech-comprehension', 'c2-implied-meaning-listening'],
  vocabThemes: ['Spoken Register Vocabulary', 'Listening Strategy Language'],
  pronunciationFocus: ['connected speech recognition', 'elision and assimilation patterns', 'regional feature identification'],
  storyPrompt: { title: 'Die Stimme', topic: 'a transcript of authentic unscripted native German speech — annotated for reduced forms, regional features, and implicit meaning markers', level: 'C2', fallbackStaticReadingId: 'c2-reading-listening' },
  listeningPrompt: { title: 'An unscripted German podcast or debate at full native speed', task: 'After one listen: summarise the main argument in German. After a second listen: identify three implied claims, two examples of reduced speech, and one moment of irony or pragmatic implication.' },
  writingPrompt: { title: 'Spoken-language transcript analysis', prompt: 'Transcribe 60–80 seconds of authentic German speech. Mark every reduced form, hesitation, and repair. Write a 100-word analysis of the features that make it recognisably native and spontaneous.', minWords: 100 },
  activities: activities('c2-chapter-11-listening-native-speed', { grammar: 'Reduced speech forms, dialect recognition, fast speech comprehension, implied meaning in listening', flashcards: 'Spoken register vocabulary and listening strategy phrases', pronunciation: 'Connected speech production — elision, assimilation, liaison', story: 'Die Stimme', quiz: 'Fast speech comprehension, implied meaning, and dialect feature quiz', listening: 'Full native-speed unscripted content with multiple listening tasks', writing: 'Authentic speech transcript and native-feature analysis', speaking: "Mirror a native speaker's rhythm and reduced forms — shadowing exercise", reformulation: 'Reformulate written transcript into natural spoken German' }),
  completionRules: completionRules('c2-chapter-11-listening-native-speed', 50),
};

export const c2Chapter12: LearningChapter = {
  id: 'c2-chapter-12-speaking-debate-public', level: 'C2', order: 12,
  title: 'Speaking: Debate, Persuasion & Public Speaking',
  subtitle: 'Speak as confidently as a native — in debates, presentations, and unscripted high-stakes conversations.',
  realLifeGoal: 'Give a 5-minute structured presentation or hold your own in a formal German-language debate without preparation time.',
  estimatedMinutes: 125, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-11-listening-native-speed', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Structure and deliver an impromptu 3-minute speech on any topic.', 'Use debate turn-taking strategies (interrupting, yielding, challenging) at native level.', 'Deploy self-repair strategies to maintain fluency when a word fails.', 'Present complex ideas accessibly to a mixed audience.'],
  grammarTopicIds: ['c2-impromptu-speech-strategies', 'c2-debate-turn-taking-advanced', 'c2-monologue-structuring', 'c2-self-repair-strategies'],
  vocabThemes: ['Debate & Public Speaking Language', 'Fluency Maintenance Strategies'],
  pronunciationFocus: ['presentation intonation arc', 'debate challenge prosody', 'self-repair and pause strategies'],
  storyPrompt: { title: 'Das Podium', topic: 'a panel debate transcript with analysis — showing turn-taking strategies, interruption, self-repair, and persuasive delivery at native level', level: 'C2', fallbackStaticReadingId: 'c2-reading-speaking' },
  listeningPrompt: { title: 'A German-language debate or panel discussion', task: 'Track one speaker throughout. Note every turn-taking move, self-repair, and persuasive phrase. When do they use short sentences for impact?' },
  writingPrompt: { title: 'Debate preparation sheet', prompt: 'Choose a controversial proposition. Write a structured debate preparation sheet (130–160 words) for the side you would argue: thesis, three main arguments with supporting evidence, two anticipated counter-arguments with your rebuttals.', minWords: 130 },
  activities: activities('c2-chapter-12-speaking-debate-public', { grammar: 'Impromptu speech strategies, debate turn-taking, monologue structuring, self-repair strategies', flashcards: 'Debate language, public speaking phrases, and fluency maintenance vocabulary', pronunciation: 'Presentation intonation, debate prosody, and self-repair pacing', story: 'Das Podium', quiz: 'Turn-taking strategy identification, self-repair options, and debate language quiz', listening: 'Panel debate with speaker tracking analysis', writing: 'Structured debate preparation sheet', speaking: 'Deliver a 4-minute impromptu speech — topic revealed 2 minutes before', reformulation: 'Reformulate written argument into spoken debate language' }),
  completionRules: completionRules('c2-chapter-12-speaking-debate-public', 50),
};

// ── Chapters 13–16 ────────────────────────────────────────────────────────────

export const c2Chapter13: LearningChapter = {
  id: 'c2-chapter-13-cultural-context-pragmatics', level: 'C2', order: 13,
  title: 'Cultural Context & Pragmatics',
  subtitle: 'Understand what German speakers mean, not just what they say.',
  realLifeGoal: 'Interpret cultural allusions, humor, irony, and politeness strategies in German as naturally as a native speaker.',
  estimatedMinutes: 115, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-12-speaking-debate-public', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Apply advanced politeness strategies (negative face, positive face, indirectness) in German.', 'Understand intertextual and cultural allusions without explanation.', 'Identify and produce German irony, sarcasm, and understatement naturally.', 'Navigate pragmatic failures — when something grammatically correct is socially wrong.'],
  grammarTopicIds: ['c2-politeness-strategies-advanced', 'c2-cultural-intertextuality', 'c2-face-saving-language', 'c2-humor-irony-german'],
  vocabThemes: ['Cultural References', 'Pragmatic & Politeness Language'],
  pronunciationFocus: ['irony and sarcasm intonation', 'politeness prosody', 'understatement delivery'],
  storyPrompt: { title: 'Was man so sagt', topic: 'a culturally dense short story exploring what characters actually mean versus what they say — irony, face-saving, and cultural allusion throughout', level: 'C2', fallbackStaticReadingId: 'c2-reading-cultural' },
  listeningPrompt: { title: 'A German comedy show or satirical dialogue', task: 'Identify every moment of irony, understatement, or cultural allusion. Could a non-native speaker have caught each one? What background knowledge is required?' },
  writingPrompt: { title: 'Pragmatic and cultural commentary', prompt: 'Write a 130–160 word analysis of a short German conversation focusing on what the speakers imply but do not say. Identify at least two politeness strategies, one cultural allusion, and one use of irony or understatement.', minWords: 130 },
  activities: activities('c2-chapter-13-cultural-context-pragmatics', { grammar: 'Politeness strategies (face theory), cultural intertextuality, face-saving language, irony and humor in German', flashcards: 'Cultural references, pragmatic phrases, and irony/politeness vocabulary', pronunciation: 'Irony intonation, understatement delivery, and politeness prosody', story: 'Was man so sagt', quiz: 'Pragmatic interpretation, irony recognition, and politeness strategy quiz', listening: 'German comedy or satire with cultural and pragmatic analysis', writing: 'Pragmatic and cultural commentary on a conversation', speaking: 'Deliver the same message four ways: literal, ironic, polite, and blunt', reformulation: 'Reformulate blunt statements into culturally appropriate indirect language' }),
  completionRules: completionRules('c2-chapter-13-cultural-context-pragmatics', 50),
};

export const c2Chapter14: LearningChapter = {
  id: 'c2-chapter-14-specialized-language', level: 'C2', order: 14,
  title: 'Specialized Language: Work, Law, Technology & Society',
  subtitle: 'Navigate domain-specific German without hesitation — the registers that define professional mastery.',
  realLifeGoal: 'Read a German legal contract, technical specification, or policy document and understand it without a specialist dictionary.',
  estimatedMinutes: 120, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-13-cultural-context-pragmatics', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Decode basic German legal language (Vertragsklauseln, Haftungsausschlüsse, Klageerhebung).', 'Produce technical documentation-style German for IT and engineering contexts.', 'Write advanced business German (Berichte, Gutachten, Stellungnahmen).', 'Engage with German sociopolitical discourse on current policy issues.'],
  grammarTopicIds: ['c2-legal-register-basics', 'c2-technical-documentation-language', 'c2-business-german-advanced', 'c2-sociopolitical-discourse'],
  vocabThemes: ['Legal German', 'Technical & Business Language', 'Policy Discourse'],
  pronunciationFocus: ['legal reading register', 'professional presentation tone', 'technical term pronunciation'],
  storyPrompt: { title: 'Der Vertrag', topic: 'a short story where a character must read and understand a legal contract with significant consequences — annotated for legal language and register features', level: 'C2', fallbackStaticReadingId: 'c2-reading-specialized' },
  listeningPrompt: { title: 'A professional podcast on law, technology, or policy', task: 'Note every piece of domain-specific vocabulary. Which terms are transparent from context? Which require specialist knowledge? Could you explain each one to a non-specialist in German?' },
  writingPrompt: { title: 'Domain-specific writing task', prompt: 'Choose one domain: (A) legal — write a 120-word Haftungsausschluss, (B) technical — write a 120-word user manual section, or (C) business — write a 130-word Stellungnahme on a business decision. Use accurate domain register throughout.', minWords: 120 },
  activities: activities('c2-chapter-14-specialized-language', { grammar: 'Legal register, technical documentation language, advanced business German, sociopolitical discourse', flashcards: 'Legal vocabulary, technical documentation phrases, and business German collocations', pronunciation: 'Legal register reading and professional presentation tone', story: 'Der Vertrag', quiz: 'Domain-specific register identification and specialized vocabulary quiz', listening: 'Professional podcast on law, technology, or policy', writing: 'Domain-specific writing task (legal, technical, or business)', speaking: 'Present a policy position or technical specification in 2 minutes', reformulation: 'Reformulate legal text into plain German (leichte Sprache) and back' }),
  completionRules: completionRules('c2-chapter-14-specialized-language', 50),
};

export const c2Chapter15: LearningChapter = {
  id: 'c2-chapter-15-error-analysis-self-correction', level: 'C2', order: 15,
  title: 'Error Analysis & Self-Correction',
  subtitle: 'Become your own language teacher — detect, understand, and eliminate persistent errors.',
  realLifeGoal: 'Read your own German texts and identify every error independently — and never repeat the same structural mistake twice.',
  estimatedMinutes: 115, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-14-specialized-language', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Identify the most common advanced error types for English-speaking learners of German.', 'Analyse interference errors (Anglicisms, false structure transfers) and correct them.', 'Apply self-monitoring strategies for real-time spoken error detection and repair.', 'Develop a personal error log and correction strategy for continued improvement.'],
  grammarTopicIds: ['c2-advanced-error-typology', 'c2-interference-patterns', 'c2-self-monitoring-strategies', 'c2-correction-techniques'],
  vocabThemes: ['Error Analysis Language', 'Self-Correction & Monitoring Vocabulary'],
  pronunciationFocus: ['real-time self-repair in speech', 'natural correction prosody', 'fluency despite correction'],
  storyPrompt: { title: 'Die Fehleranalyse', topic: 'a text written by an advanced learner, annotated by a native-speaker teacher — each error explained, each correction justified, each pattern named', level: 'C2', fallbackStaticReadingId: 'c2-reading-errors' },
  listeningPrompt: { title: 'A recording of an advanced learner speaking German', task: 'Identify every error — grammatical, lexical, pragmatic, register. Decide for each: is this an interference error? A fossilised pattern? A processing failure? How would you correct it?' },
  writingPrompt: { title: 'Error log and correction analysis', prompt: 'Write 150–180 words about an error you have made repeatedly in German. Describe the error, explain why it occurs, show three examples of the error and three corrected versions, and write your personal correction strategy.', minWords: 150 },
  activities: activities('c2-chapter-15-error-analysis-self-correction', { grammar: 'Advanced error typology, interference patterns (English→German), self-monitoring strategies, correction techniques', flashcards: 'Common advanced-learner error patterns and their corrections', pronunciation: 'Real-time self-repair and natural correction prosody', story: 'Die Fehleranalyse', quiz: 'Error identification, interference pattern recognition, and correction strategy quiz', listening: 'Advanced learner speech with error identification task', writing: 'Personal error log and correction analysis', speaking: 'Record yourself speaking — then transcribe and self-correct every error', reformulation: 'Reformulate error-laden sentences into accurate, natural German' }),
  completionRules: completionRules('c2-chapter-15-error-analysis-self-correction', 55),
};

export const c2Chapter16: LearningChapter = {
  id: 'c2-chapter-16-mastery-final-challenge', level: 'C2', order: 16,
  title: 'C2 Mastery & Final Challenge',
  subtitle: 'The final test — demonstrate near-native mastery across all skills.',
  realLifeGoal: 'Complete a Goethe C2 / Großes Deutsches Sprachdiplom-style integrated challenge and demonstrate that you communicate in German at the level of an educated native speaker.',
  estimatedMinutes: 160, difficulty: 'hard',
  unlockRequirement: { previousChapterId: 'c2-chapter-15-error-analysis-self-correction', minCompletionPercent: 70, minQuizScore: 75 },
  outcomes: ['Demonstrate command of all C2 grammar, vocabulary, and discourse structures.', 'Write a 200-word Feuilleton or argumentative essay under timed conditions.', 'Complete an extended native-speed listening task with high comprehension.', 'Perform a 5-minute debate contribution without preparation.', 'Reformulate a complex text in three different registers.'],
  grammarTopicIds: ['c2-register-four-level-mastery', 'c2-modal-particles-depth', 'c2-rhetorical-anaphora-chiasmus', 'c2-paraphrase-strategies', 'c2-academic-hedging-complete', 'c2-politeness-strategies-advanced', 'c2-legal-register-basics', 'c2-self-monitoring-strategies', 'c2-idiom-register-variation', 'c2-sentence-rhythm-variation'],
  vocabThemes: ['Mixed C2 Vocabulary', 'All Themes Reviewed'],
  pronunciationFocus: ['full near-native speech sample', 'spontaneous fluency without preparation', 'zero learner markers'],
  storyPrompt: { title: 'Am Ende — und weiter', topic: 'a literary reflection on language mastery — the paradox that achieving native-level fluency means the language stops feeling foreign and starts feeling like thought itself', level: 'C2', fallbackStaticReadingId: 'c2-reading-final' },
  listeningPrompt: { title: 'Full C2 listening challenge', task: 'Listen to an extended, fast, unscripted native German discourse. Write a 100-word summary in German. Identify three implied claims and two uses of irony or understatement.' },
  writingPrompt: { title: 'Final C2 writing challenge', prompt: 'Write a Feuilleton-style essay (200–240 words) on the theme: "Was bedeutet es, eine Sprache zu beherrschen?" Requirements: a striking opening, a clear but unstated thesis, at least one rhetorical figure, one cultural or literary allusion, modal particles, and a memorable closing sentence. Register: literary-journalistic.', minWords: 200 },
  activities: [
    { id: 'c2-chapter-16-mastery-final-challenge-grammar',       type: 'grammar',    title: 'C2 Grammar Review — All Major Topics',        description: 'A comprehensive review of all C2 grammar structures and discourse features.',   buttonLabel: 'Start Review',        estimatedMinutes: 35, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-flashcards',    type: 'flashcards', title: 'C2 Vocabulary Final Review — All Themes',      description: 'A mixed deck covering all vocabulary themes from the C2 course.',             buttonLabel: 'Review Flashcards',   estimatedMinutes: 30, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-quiz',          type: 'quiz',       title: 'C2 Final Mastery Quiz',                        description: 'The C2 graduation quiz. You need at least 85% to complete the course.',      buttonLabel: 'Start Final Quiz',    estimatedMinutes: 25, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-listening',     type: 'listening',  title: 'Final C2 Listening Challenge',                  description: 'Full native-speed unscripted content — documentary, debate, or literary reading.', buttonLabel: 'Start Listening',  estimatedMinutes: 25, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-writing',       type: 'writing',    title: 'Final C2 Feuilleton Essay',                     description: 'Write a 200–240 word literary-journalistic essay under timed conditions.',   buttonLabel: 'Start Writing',       estimatedMinutes: 35, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-speaking',      type: 'speaking',   title: 'Final C2 Speaking Challenge',                   description: 'A 5-minute debate contribution — topic revealed 3 minutes before start.',   buttonLabel: 'Practice Speaking',   estimatedMinutes: 20, required: false },
    { id: 'c2-chapter-16-mastery-final-challenge-reformulation', type: 'writing',    title: 'Final Reformulation Challenge',                  description: 'Reformulate a complex text in three different registers under time pressure.', buttonLabel: 'Start Reformulation', estimatedMinutes: 25, required: true  },
    { id: 'c2-chapter-16-mastery-final-challenge-story',         type: 'story',      title: 'Am Ende — und weiter',                          description: 'A final literary reading: a reflection on mastery and what language means.', buttonLabel: 'Read Final Text',     estimatedMinutes: 15, required: false },
  ],
  completionRules: {
    requiredActivityIds: ['c2-chapter-16-mastery-final-challenge-grammar', 'c2-chapter-16-mastery-final-challenge-flashcards', 'c2-chapter-16-mastery-final-challenge-quiz', 'c2-chapter-16-mastery-final-challenge-listening', 'c2-chapter-16-mastery-final-challenge-writing', 'c2-chapter-16-mastery-final-challenge-reformulation'],
    minQuizScore: 85,
    minFlashcardsReviewed: 150,
  },
};

export const c2Chapters: LearningChapter[] = [
  c2Chapter01, c2Chapter02, c2Chapter03, c2Chapter04,
  c2Chapter05, c2Chapter06, c2Chapter07, c2Chapter08,
  c2Chapter09, c2Chapter10, c2Chapter11, c2Chapter12,
  c2Chapter13, c2Chapter14, c2Chapter15, c2Chapter16,
];
