import type { CEFRLevel } from '../types';

export type GrammarQuizType = 'multiple_choice' | 'fill_blank' | 'sentence_order';

export interface GrammarExample {
  german: string;
  english: string;
}

export interface GrammarQuizQuestionDefinition {
  id: string;
  type: GrammarQuizType;
  prompt: string;
  options?: string[];
  tokens?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface GrammarTopicDefinition {
  id: string;
  level: CEFRLevel;
  title: string;
  summary: string;
  explanation: string;
  whyItMatters: string;
  commonMistakes: string[];
  examples: GrammarExample[];
  quickTip: string;
  quiz: GrammarQuizQuestionDefinition[];
}

function createTopic(topic: GrammarTopicDefinition) {
  return topic;
}

export const GRAMMAR_TOPICS_BY_LEVEL: Record<CEFRLevel, GrammarTopicDefinition[]> = {
  A1: [
    createTopic({
      id: 'a1-articles',
      level: 'A1',
      title: 'Definite & Indefinite Articles',
      summary: 'Learn when German nouns use der, die, das, ein, and eine.',
      explanation:
        'German nouns carry grammatical gender. The article changes with gender and later with case, so getting the base form right early makes every later grammar topic easier.',
      whyItMatters: 'Articles help you remember noun gender and build correct phrases from day one.',
      quickTip: 'Always learn nouns together with their article, not as isolated words.',
      commonMistakes: [
        'Memorizing Auto instead of das Auto, which makes later adjective endings harder.',
        'Mixing ein and eine because English does not force noun gender.',
        'Dropping the article completely in short answers.',
      ],
      examples: [
        { german: 'Der Kaffee ist heiß.', english: 'The coffee is hot.' },
        { german: 'Ich habe eine Tasche.', english: 'I have a bag.' },
      ],
      quiz: [
        {
          id: 'a1-articles-q1',
          type: 'multiple_choice',
          prompt: 'Which article matches the noun Buch?',
          options: ['der', 'die', 'das'],
          correctAnswer: 'das',
          explanation: 'Buch is neuter, so the correct base article is das.',
        },
        {
          id: 'a1-articles-q2',
          type: 'fill_blank',
          prompt: 'Complete the phrase: Ich habe ___ Katze.',
          correctAnswer: 'eine',
          explanation: 'Katze is feminine, so the indefinite article is eine.',
        },
      ],
    }),
    createTopic({
      id: 'a1-present-tense',
      level: 'A1',
      title: 'Present Tense Verb Conjugation',
      summary: 'Use regular and common irregular verbs in the present tense.',
      explanation:
        'German verbs change depending on the subject. Present tense is the backbone of beginner communication because it covers habits, facts, and near-future plans.',
      whyItMatters: 'Conjugation is the difference between sounding like a list of words and a full sentence.',
      quickTip: 'Memorize ich, du, er/sie/es, wir, ihr, sie/Sie endings as a pattern.',
      commonMistakes: [
        'Using the infinitive after ich instead of the conjugated form.',
        'Forgetting that du often uses -st and ihr often uses -t.',
        'Applying regular endings to irregular verbs like sein or haben.',
      ],
      examples: [
        { german: 'Ich lerne Deutsch.', english: 'I am learning German.' },
        { german: 'Wir arbeiten heute von zu Hause.', english: 'We are working from home today.' },
      ],
      quiz: [
        {
          id: 'a1-present-q1',
          type: 'multiple_choice',
          prompt: 'Choose the correct form: Er ___ in Berlin.',
          options: ['wohne', 'wohnt', 'wohnst'],
          correctAnswer: 'wohnt',
          explanation: 'Er takes the third-person singular ending -t.',
        },
        {
          id: 'a1-present-q2',
          type: 'sentence_order',
          prompt: 'Put the sentence in the correct order.',
          tokens: ['jeden', 'Deutsch', 'Tag', 'lernt', 'Sie'],
          correctAnswer: ['Sie', 'lernt', 'jeden', 'Tag', 'Deutsch'],
          explanation: 'German main clauses usually place the conjugated verb in second position.',
        },
      ],
    }),
  ],
  A2: [
    createTopic({
      id: 'a2-perfekt',
      level: 'A2',
      title: 'Perfekt for Everyday Past Events',
      summary: 'Describe finished actions in spoken German with haben/sein + participle.',
      explanation:
        'Perfekt is the most common spoken past tense. Most verbs use haben, while movement and state-change verbs often use sein.',
      whyItMatters: 'If you want to talk about yesterday, last weekend, or what happened at work, Perfekt does most of the work.',
      quickTip: 'Start by learning the helper verb first, then the participle shape.',
      commonMistakes: [
        'Using sein with verbs that still take haben.',
        'Forgetting to send the participle to the end of the clause.',
        'Mixing Präteritum and Perfekt randomly in everyday conversation.',
      ],
      examples: [
        { german: 'Ich habe gestern lange gearbeitet.', english: 'I worked for a long time yesterday.' },
        { german: 'Wir sind zu spät angekommen.', english: 'We arrived too late.' },
      ],
      quiz: [
        {
          id: 'a2-perfekt-q1',
          type: 'multiple_choice',
          prompt: 'Which helper verb is correct for gehen?',
          options: ['haben', 'sein'],
          correctAnswer: 'sein',
          explanation: 'Gehen normally forms Perfekt with sein.',
        },
        {
          id: 'a2-perfekt-q2',
          type: 'fill_blank',
          prompt: 'Complete the sentence: Ich ___ das Buch gelesen.',
          correctAnswer: 'habe',
          explanation: 'Lesen forms Perfekt with haben.',
        },
      ],
    }),
    createTopic({
      id: 'a2-dative',
      level: 'A2',
      title: 'Dative Case',
      summary: 'Use the dative for recipients, locations after some prepositions, and indirect objects.',
      explanation:
        'The dative often answers to whom, for whom, or where in certain structures. It changes articles and sometimes noun endings.',
      whyItMatters: 'You need dative for common verbs like helfen, geben, danken, and for many everyday prepositions.',
      quickTip: 'If something is given to someone, that someone is often in the dative.',
      commonMistakes: [
        'Using accusative after mit, bei, nach, and von.',
        'Forgetting that masculine and neuter articles change to dem in singular.',
        'Missing the -n ending on some plural nouns.',
      ],
      examples: [
        { german: 'Ich helfe meinem Bruder.', english: 'I am helping my brother.' },
        { german: 'Wir fahren mit dem Bus.', english: 'We are going by bus.' },
      ],
      quiz: [
        {
          id: 'a2-dative-q1',
          type: 'multiple_choice',
          prompt: 'Choose the correct phrase: mit ___ Auto',
          options: ['das', 'dem', 'den'],
          correctAnswer: 'dem',
          explanation: 'Mit always takes the dative, so das Auto becomes dem Auto.',
        },
        {
          id: 'a2-dative-q2',
          type: 'sentence_order',
          prompt: 'Build the correct sentence.',
          tokens: ['meiner', 'Lehrerin', 'Ich', 'danke'],
          correctAnswer: ['Ich', 'danke', 'meiner', 'Lehrerin'],
          explanation: 'Danken takes a dative object, and the verb remains second.',
        },
      ],
    }),
  ],
  B1: [
    createTopic({
      id: 'b1-relative-clauses',
      level: 'B1',
      title: 'Relative Clauses',
      summary: 'Add extra information about people, things, and places with relative pronouns.',
      explanation:
        'Relative clauses let you connect ideas instead of using short repeated sentences. The relative pronoun matches the noun, while the verb moves to the end of the clause.',
      whyItMatters: 'They make your speaking and writing more natural, informative, and advanced.',
      quickTip: 'Find the noun first, then choose the pronoun that matches gender/number/case.',
      commonMistakes: [
        'Keeping the verb in second position inside the relative clause.',
        'Choosing the pronoun only by gender and ignoring case.',
        'Repeating the noun instead of linking with a pronoun.',
      ],
      examples: [
        { german: 'Das ist der Mann, der hier arbeitet.', english: 'That is the man who works here.' },
        { german: 'Ich suche eine Wohnung, die nicht zu teuer ist.', english: 'I am looking for an apartment that is not too expensive.' },
      ],
      quiz: [
        {
          id: 'b1-relative-q1',
          type: 'multiple_choice',
          prompt: 'Choose the correct pronoun: Das ist die Frau, ___ ich gestern getroffen habe.',
          options: ['der', 'die', 'den'],
          correctAnswer: 'die',
          explanation: 'Frau is feminine singular, and the pronoun here is accusative feminine: die.',
        },
        {
          id: 'b1-relative-q2',
          type: 'fill_blank',
          prompt: 'Complete the sentence: Das ist der Film, den wir gestern ___ .',
          correctAnswer: 'gesehen haben',
          explanation: 'In the relative clause, the verb moves to the end.',
        },
      ],
    }),
    createTopic({
      id: 'b1-konjunktiv-ii',
      level: 'B1',
      title: 'Konjunktiv II',
      summary: 'Express polite requests, wishes, and hypothetical situations.',
      explanation:
        'Konjunktiv II is used for unreal or less direct statements. In everyday German, würde + infinitive is often the most practical form to start with.',
      whyItMatters: 'It helps you sound softer, more polite, and more nuanced.',
      quickTip: 'If in doubt, start with würde + infinitive before memorizing every special form.',
      commonMistakes: [
        'Using straight present tense for polite requests and sounding too direct.',
        'Mixing Konjunktiv II and future meaning.',
        'Forgetting that some frequent verbs have special forms like hätte, wäre, könnte.',
      ],
      examples: [
        { german: 'Ich würde gern einen Termin vereinbaren.', english: 'I would like to arrange an appointment.' },
        { german: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.', english: 'If I had more time, I would read more.' },
      ],
      quiz: [
        {
          id: 'b1-k2-q1',
          type: 'multiple_choice',
          prompt: 'Which version sounds most polite?',
          options: ['Ich will einen Termin.', 'Ich hätte gern einen Termin.', 'Ich bekomme einen Termin.'],
          correctAnswer: 'Ich hätte gern einen Termin.',
          explanation: 'Konjunktiv II softens the request and sounds more polite.',
        },
      ],
    }),
  ],
  B2: [
    createTopic({
      id: 'b2-passive',
      level: 'B2',
      title: 'Passive Voice',
      summary: 'Shift focus from who does the action to the action itself.',
      explanation:
        'Passive voice is common in formal communication, reports, processes, and bureaucracy. It is formed with werden + participle.',
      whyItMatters: 'You will hear and read passive forms in offices, news, instructions, and academic contexts.',
      quickTip: 'Ask yourself whether the actor matters. If not, passive can sound more natural.',
      commonMistakes: [
        'Using sein instead of werden for the action passive.',
        'Forgetting the participle at the end.',
        'Using passive when an active sentence would sound clearer.',
      ],
      examples: [
        { german: 'Der Antrag wird heute bearbeitet.', english: 'The application is being processed today.' },
        { german: 'Die Daten werden sicher gespeichert.', english: 'The data is stored securely.' },
      ],
      quiz: [
        {
          id: 'b2-passive-q1',
          type: 'fill_blank',
          prompt: 'Complete the passive sentence: Das Paket ___ morgen geliefert.',
          correctAnswer: 'wird',
          explanation: 'Present passive uses werden + participle.',
        },
      ],
    }),
  ],
  C1: [
    createTopic({
      id: 'c1-connectors',
      level: 'C1',
      title: 'Nuanced Connectors',
      summary: 'Link ideas precisely with advanced connectors and register-sensitive choices.',
      explanation:
        'At C1 level, learners need more than basic weil and obwohl. Fine distinctions between dennoch, hingegen, zumal, sofern, and insofern improve precision and style.',
      whyItMatters: 'Connector choice changes tone, logic, and the professional feel of your German.',
      quickTip: 'Track the exact logic you want: contrast, concession, cause, condition, or limitation.',
      commonMistakes: [
        'Using one connector for every kind of contrast.',
        'Forgetting punctuation and verb placement after advanced connectors.',
        'Choosing an overly formal connector in casual speech.',
      ],
      examples: [
        { german: 'Die Frist ist kurz; dennoch schaffen wir es.', english: 'The deadline is short; nevertheless, we will manage it.' },
        { german: 'Sofern alle Unterlagen vorliegen, kann der Antrag sofort bearbeitet werden.', english: 'Provided that all documents are available, the application can be processed immediately.' },
      ],
      quiz: [
        {
          id: 'c1-connectors-q1',
          type: 'multiple_choice',
          prompt: 'Which connector best expresses “provided that”?',
          options: ['sofern', 'dennoch', 'folglich'],
          correctAnswer: 'sofern',
          explanation: 'Sofern introduces a formal condition.',
        },
      ],
    }),
  ],
  C2: [
    createTopic({
      id: 'c2-style-register',
      level: 'C2',
      title: 'Register and Stylistic Control',
      summary: 'Fine-tune tone, rhythm, idiom, and stylistic choices for native-level impact.',
      explanation:
        'At C2, the challenge is rarely simple correctness. It is choosing the most natural phrasing for the audience, medium, and social setting.',
      whyItMatters: 'Register control separates very good German from truly polished German.',
      quickTip: 'Ask not only “is it correct?” but also “would a native speaker say it this way here?”',
      commonMistakes: [
        'Using overly literal translations from English in formal writing.',
        'Mixing bureaucratic phrasing with casual spoken rhythm.',
        'Repeating the same advanced structure until it sounds forced.',
      ],
      examples: [
        { german: 'Die Formulierung ist zwar korrekt, wirkt jedoch stilistisch etwas schwerfällig.', english: 'The phrasing is correct, but stylistically it feels somewhat clumsy.' },
        { german: 'Im informellen Kontext wäre eine kürzere, direktere Variante natürlicher.', english: 'In an informal context, a shorter, more direct version would sound more natural.' },
      ],
      quiz: [
        {
          id: 'c2-register-q1',
          type: 'multiple_choice',
          prompt: 'What is the main focus at C2 level?',
          options: ['Only memorizing more vocabulary', 'Register, nuance, and stylistic precision', 'Using longer sentences everywhere'],
          correctAnswer: 'Register, nuance, and stylistic precision',
          explanation: 'C2 is about control and appropriateness, not just size of vocabulary.',
        },
      ],
    }),
  ],
};

export const GRAMMAR_TOPIC_FLAT = Object.values(GRAMMAR_TOPICS_BY_LEVEL).flat();

export function getGrammarTopicById(topicId: string) {
  return GRAMMAR_TOPIC_FLAT.find((topic) => topic.id === topicId) ?? null;
}

export function getDailyGrammarBite(level: CEFRLevel, referenceDate = new Date()) {
  const topics = GRAMMAR_TOPICS_BY_LEVEL[level];
  if (!topics.length) {
    return null;
  }

  const dayIndex = Math.floor(referenceDate.getTime() / (1000 * 60 * 60 * 24));
  return topics[dayIndex % topics.length];
}
