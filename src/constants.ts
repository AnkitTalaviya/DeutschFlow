export const GERMAN_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

export const LEARNING_UNITS: Record<string, { id: string; title: string; description: string; icon: string }[]> = {
  'A1': [
    { id: 'a1_unit_1', title: 'Greetings & Basics', description: 'Hallo, Wie geht es dir?', icon: '👋' },
    { id: 'a1_unit_2', title: 'Numbers & Time', description: 'Eins, Zwei, Drei...', icon: '⏰' },
    { id: 'a1_unit_3', title: 'Food & Ordering', description: 'Im Restaurant', icon: '🍲' },
    { id: 'a1_unit_4', title: 'Family & Jobs', description: 'Meine Familie', icon: '👨‍👩‍👧‍👦' },
  ],
  'A2': [
    { id: 'a2_unit_1', title: 'Health & Body', description: 'Beim Arzt', icon: '🏥' },
    { id: 'a2_unit_2', title: 'Travel & Vacation', description: 'Urlaub planen', icon: '✈️' },
    { id: 'a2_unit_3', title: 'Housing & Home', description: 'Meine Wohnung', icon: '🏠' },
  ],
  'B1': [
    { id: 'b1_unit_1', title: 'Work & Office', description: 'Im Büro', icon: '💼' },
    { id: 'b1_unit_2', title: 'Environment', description: 'Nachhaltigkeit', icon: '🌿' },
    { id: 'b1_unit_3', title: 'Politics & Society', description: 'Nachrichten', icon: '🗞️' },
  ]
};

export const GRAMMAR_TOPICS: Record<string, string[]> = {
  'A1': [
    'Definite & Indefinite Articles',
    'Verb Conjugation (Present)',
    'Nominative & Accusative Case',
    'Modal Verbs (Basics)',
    'Personal Pronouns',
    'Word Order in Simple Sentences',
    'Negation (nicht/kein)',
    'Prepositions with Accusative'
  ],
  'A2': [
    'The Perfect Tense (Perfekt)',
    'Dative Case',
    'Reflexive Verbs',
    'Comparative & Superlative',
    'Adjective Endings',
    'Verbs with Prepositions',
    'Subordinate Clauses (weil, wenn, dass)',
    'Simple Past (Präteritum) of sein/haben'
  ],
  'B1': [
    'Passive Voice (Vorgangspassiv)',
    'Subjunctive II (Konjunktiv II)',
    'Relative Clauses',
    'Future Tense (Futur I)',
    'Genitive Case',
    'Prepositions with Genitive',
    'Infinitives with "zu"',
    'Participal Attributes'
  ],
  'B2': [
    'N-Declension',
    'Passive Voice (Zustandspassiv)',
    'Alternating Prepositions (Wechselpräpositionen)',
    'Nominalization',
    'Connector Adverbs',
    'Complex Sentence Structures',
    'Subjective Use of Modal Verbs'
  ],
  'C1': [
    'Advanced Subjunctive I (Konjunktiv I)',
    'Subjunctive II in different tenses',
    'Nuances of connectors',
    'Academic Writing Structures',
    'Extended Adjective Phrases'
  ],
  'C2': [
    'Archaic vs Modern Grammar',
    'Stylistic devices',
    'Idiomatic complex structures',
    'Dialectal influences on grammar'
  ]
};

export const BADGES = [
  { id: 'first_word', name: 'First Word', icon: '🌟', description: 'Learned your first word' },
  { id: 'streak_3', name: 'Hot Streak', icon: '🔥', description: '3-day learning streak' },
  { id: 'master_a1', name: 'A1 Master', icon: '🎓', description: 'Completed A1 level' },
  { id: 'social_butterfly', name: 'Social Butterfly', icon: '🦋', description: 'Added 5 friends' },
];

export const SRS_INITIAL_INTERVAL = 1;
export const SRS_INITIAL_EASE = 2.5;

export const AI_SYSTEM_PROMPT = `You are a German Language Expert AI for the DeutschFlow app. 
Your goal is to help users learn German effectively. 
- When generating stories, keep them simple and relevant to the selected level.
- Provide clear grammar explanations.
- Give constructive feedback on pronunciation (based on phonetic transcripts).
- Encourage the user in German (with English translations).`;
