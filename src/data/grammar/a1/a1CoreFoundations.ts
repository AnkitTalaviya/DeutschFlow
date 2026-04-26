import { GrammarTopic } from '../../../types/grammar';

export const a1CoreFoundations: GrammarTopic[] = [
  {
    id: 'a1-sentence-basics',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Basic German Sentence Structure',
    shortDescription: 'Learn the Subject-Verb-Object pattern in main clauses.',
    whyItMatters: 'It forms the backbone of all simple German sentences.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['foundations', 'word order', 'main clause'],
    lesson: {
      overview: 'German main clauses follow a Subject–Verb–Object baseline before any variation.',
      coreRule: 'In the simplest German sentences the subject comes first, the conjugated verb comes second, and the object or other information follows.',
      detailedExplanation: [
        'In the simplest German sentences the subject comes first, the conjugated verb comes second, and the object or other information follows.',
        'This Subject–Verb–Object order is the foundation.',
        'Once you know it, you can learn inversions and subordinate clauses as deliberate departures from this base.'
      ],
      structurePatterns: [
        'Subject + Verb + Object/Rest'
      ],
      memoryTips: [
        'Build every new sentence as Subject → Verb → Rest until inversion feels natural.'
      ],
      commonMistakes: [
        {
          mistake: 'Placing the verb at the end of a main clause.',
          whyWrong: 'That only happens in subordinate clauses.',
          correctForm: 'Ich kaufe Brot.'
        },
        {
          mistake: 'Putting the object before the verb without inverting the subject.',
          whyWrong: 'If an object is fronted, the verb must still be second.',
          correctForm: 'Brot kaufe ich.'
        },
        {
          mistake: 'Omitting the subject pronoun.',
          whyWrong: 'English sometimes drops it colloquially, but German rarely does in standard statements.',
          correctForm: 'Ich trinke Wasser.'
        }
      ],
      examples: [
        { german: 'Ich kaufe Brot.', english: 'I am buying bread.', breakdown: 'Ich (Subject) + kaufe (Verb) + Brot (Object).' },
        { german: 'Meine Schwester lernt Deutsch.', english: 'My sister is learning German.' },
        { german: 'Wir essen jetzt Abendessen.', english: 'We are eating dinner now.' },
        { german: 'Der Hund schläft auf dem Sofa.', english: 'The dog is sleeping on the sofa.' }
      ],
      comparisons: [
        {
          concept: 'Subject-Verb-Object',
          explanation: 'Like English, the basic active sentence starts with the subject doing the action, followed by the verb, followed by what is being acted upon.'
        }
      ],
      quickSummary: [
        'Start with the subject.',
        'Conjugated verb goes exactly in position 2.',
        'Objects and rest of the sentence follow.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What goes in position 2 of a basic main clause?',
          answer: 'The conjugated verb',
          explanation: 'The verb is the anchor of the German sentence.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence follows correct SVO order?',
          options: ['Brot kaufe ich.', 'Ich kaufe Brot.', 'Kaufe Brot ich.'],
          correctIndex: 1,
          explanation: 'Subject (Ich) + verb (kaufe) + object (Brot) is the standard SVO order.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Arrange into a correct German sentence: Kaffee / trinkt / Meine / Mutter',
          correctAnswer: 'Meine Mutter trinkt Kaffee',
          explanation: 'Subject (Meine Mutter) first, conjugated verb (trinkt) second, object (Kaffee) last.'
        }
      ]
    },
    reviewCards: [
      { front: 'Basic Sentence Structure', back: 'Subject + Verb + Object/Rest' },
      { front: 'Where does the verb go in a simple sentence?', back: 'Position 2' }
    ]
  },
  {
    id: 'a1-v2-rule',
    level: 'A1',
    category: 'Core Foundations',
    title: 'The Verb-Second (V2) Rule',
    shortDescription: 'The conjugated verb is always the second element in a main clause.',
    whyItMatters: 'Essential for correct sentence building when moving time or place to the front.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    prerequisites: ['a1-sentence-basics'],
    tags: ['foundations', 'word order', 'verbs'],
    lesson: {
      overview: 'In German main clauses, the conjugated verb always occupies exactly the second position.',
      coreRule: 'No matter what element starts the sentence, the conjugated verb MUST be in position 2.',
      detailedExplanation: [
        'German allows almost any element — a time expression, a place, an adverb — to move to the front of the sentence for emphasis.',
        'When this happens, the subject and verb swap positions to keep the verb in slot 2. This is called inversion.',
        'The rule is strict: position 2, always, no matter what is in position 1.'
      ],
      structurePatterns: [
        'Time/Place/Object + Verb + Subject + Rest'
      ],
      memoryTips: [
        'Count the verb position every time you write a sentence. If it is not second, something needs to move.'
      ],
      commonMistakes: [
        {
          mistake: 'Keeping the subject in first position even after a fronted element.',
          whyWrong: 'This pushes the verb to third place, breaking the V2 rule.',
          correctForm: 'Heute lerne ich Deutsch.'
        },
        {
          mistake: 'Thinking inversion only applies to time words.',
          whyWrong: 'It applies to anything (place, object, adverb) in position 1.',
          correctForm: 'In der Schule sprechen wir Deutsch.'
        }
      ],
      examples: [
        { german: 'Heute lerne ich Deutsch.', english: 'Today I am learning German.', breakdown: 'Heute (1) + lerne (2) + ich (3)...' },
        { german: 'Um 8 Uhr fährt der Bus ab.', english: 'The bus departs at 8 o\'clock.' },
        { german: 'In der Schule sprechen wir viel Deutsch.', english: 'In school we speak a lot of German.' },
        { german: 'Morgen kaufe ich ein neues Buch.', english: 'Tomorrow I am buying a new book.' }
      ],
      comparisons: [
        {
          concept: 'Inversion',
          explanation: 'English says "Tomorrow I go". German says "Tomorrow go I" to protect the second position of the verb.'
        }
      ],
      quickSummary: [
        'Verb = Position 2.',
        'If you start with Time or Place, the Subject must go AFTER the verb.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'If "Morgen" is in position 1, what is in position 2?',
          answer: 'The conjugated verb',
          explanation: 'The V2 rule applies regardless of what is in position 1.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly applies the V2 rule after "Morgen"?',
          options: ['Morgen ich gehe zur Schule.', 'Morgen gehe ich zur Schule.', 'Morgen zur Schule ich gehe.'],
          correctIndex: 1,
          explanation: 'After Morgen (position 1), the verb gehe takes position 2, then subject ich follows.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Put the words in the correct order (time word first): Deutsch / Heute / lerne / ich',
          correctAnswer: 'Heute lerne ich Deutsch',
          explanation: 'Heute is in position 1, so the verb lerne stays in position 2 and subject ich follows.'
        }
      ]
    },
    reviewCards: [
      { front: 'V2 Rule', back: 'Verb is ALWAYS in position 2 in a main clause.' },
      { front: 'Sentence starting with "Heute":', back: 'Heute + Verb + Subject...' }
    ]
  },
  {
    id: 'a1-yes-no-questions',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Yes/No Questions',
    shortDescription: 'Move the conjugated verb to position 1 to ask a yes/no question.',
    whyItMatters: 'The easiest way to start asking questions in everyday conversation.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    prerequisites: ['a1-sentence-basics'],
    tags: ['questions', 'foundations'],
    lesson: {
      overview: 'Turn any statement into a yes/no question by moving the conjugated verb to position 1.',
      coreRule: 'Verb (position 1) + Subject (position 2) + Rest = Yes/No Question.',
      detailedExplanation: [
        'Unlike English, German does not use a helper verb like "do" or "does".',
        'Simply move the conjugated verb to the very first position and the subject follows.',
        'The answer is usually ja (yes) or nein (no). To contradict a negative statement or question use doch.'
      ],
      structurePatterns: [
        'Verb + Subject + Rest?'
      ],
      memoryTips: [
        'Take your statement, swap positions 1 and 2 (verb moves to front), add a question mark.'
      ],
      commonMistakes: [
        {
          mistake: 'Adding "Machst du" or "Tust du" like English "Do you".',
          whyWrong: 'German doesn\'t use "do" as an auxiliary for questions.',
          correctForm: 'Trinkst du Kaffee?'
        },
        {
          mistake: 'Saying nein in response to a negative question when you mean to agree.',
          whyWrong: 'Use doch to positively answer a negative question.',
          correctForm: 'Hast du kein Geld? Doch! (Yes, I do!)'
        }
      ],
      examples: [
        { german: 'Kommst du heute?', english: 'Are you coming today?', breakdown: 'Kommst (Verb) + du (Subject)...' },
        { german: 'Sprichst du Deutsch?', english: 'Do you speak German?' },
        { german: 'Hat sie einen Bruder?', english: 'Does she have a brother?' },
        { german: 'Arbeiten Sie morgen?', english: 'Are you working tomorrow?' }
      ],
      comparisons: [
        {
          concept: 'No "Do" Support',
          explanation: 'English: "Do you speak German?" German: "Speak you German?" (Sprichst du Deutsch?)'
        }
      ],
      quickSummary: [
        'Move verb to the front.',
        'No "do/does" helper verbs.',
        'Answer with Ja, Nein, or Doch.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you say "Yes, I do!" to a negative question like "Kommst du nicht?"',
          answer: 'Doch',
          explanation: '"Doch" contradicts a negative statement or question.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ du morgen frei? (haben)',
          answer: 'Hast',
          explanation: 'haben conjugated for du is hast, and in a question it moves to position 1.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you turn "Du trinkst Kaffee." into a yes/no question?',
          options: ['Du trinkst Kaffee?', 'Trinkst du Kaffee?', 'Machst du Kaffee trinken?'],
          correctIndex: 1,
          explanation: 'Move the verb trinkst to position 1, then place the subject du after it.'
        }
      ]
    },
    reviewCards: [
      { front: 'Yes/No Question Structure', back: 'Verb + Subject + Rest?' },
      { front: 'How to answer a negative question positively?', back: 'Doch' }
    ]
  },
  {
    id: 'a1-w-questions',
    level: 'A1',
    category: 'Core Foundations',
    title: 'W-Questions',
    shortDescription: 'Ask who, what, where, when, why, and how.',
    whyItMatters: 'Crucial for gathering information in any real-life situation.',
    difficulty: 'easy',
    estimatedMinutes: 15,
    prerequisites: ['a1-v2-rule'],
    tags: ['questions', 'vocabulary'],
    lesson: {
      overview: 'Use question words (Wer, Was, Wo, Wann, Wie, Warum, Woher, Wohin) in position 1 with the verb in position 2.',
      coreRule: 'W-Word + Verb + Subject + Rest?',
      detailedExplanation: [
        'German question words all begin with W.',
        'The question word takes position 1, the conjugated verb takes position 2, and the subject follows.',
        'Important distinction: Wo asks about location, Wohin asks about direction to a place, and Woher asks about origin.'
      ],
      structurePatterns: [
        'W-Word + Verb + Subject + Rest?'
      ],
      memoryTips: [
        'Wo? (where at) vs Wohin? (where to) vs Woher? (where from) — learn them as a trio.'
      ],
      commonMistakes: [
        {
          mistake: 'Mixing up Wo and Wohin.',
          whyWrong: '"Wo gehst du?" is wrong because going involves direction.',
          correctForm: 'Wohin gehst du?'
        },
        {
          mistake: 'Putting the subject before the verb after the question word.',
          whyWrong: 'The verb MUST be in position 2.',
          correctForm: 'Was machst du?'
        }
      ],
      examples: [
        { german: 'Wer ist das?', english: 'Who is that?' },
        { german: 'Was machst du?', english: 'What are you doing?' },
        { german: 'Wo wohnst du?', english: 'Where do you live? (Location)' },
        { german: 'Wann kommt der Bus?', english: 'When does the bus come?' },
        { german: 'Wie heißt du?', english: 'What is your name? (Lit: How are you called?)' },
        { german: 'Woher kommst du?', english: 'Where do you come from? (Origin)' },
        { german: 'Wohin gehst du?', english: 'Where are you going? (Destination)' }
      ],
      comparisons: [
        {
          concept: 'Wer vs. Wo',
          explanation: 'Careful! "Wer" means WHO, and "Wo" means WHERE. They look like English "Where" and "Who" but mean the opposite!'
        }
      ],
      quickSummary: [
        'W-word first.',
        'Verb second.',
        'Subject third.',
        'Wer = Who, Wo = Where.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What does "Wer" mean in English?',
          answer: 'Who',
          explanation: 'Do not confuse it with "Where" (Wo).'
        }
      ],
      multipleChoice: [
        {
          question: 'Which question word asks about a destination (direction to a place)?',
          options: ['Wo', 'Woher', 'Wohin'],
          correctIndex: 2,
          explanation: 'Wohin asks where someone is going TO. Wo asks about location, Woher asks about origin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Arrange into a correct W-question: du / Wie / heißt',
          correctAnswer: 'Wie heißt du',
          explanation: 'Question word Wie in position 1, verb heißt in position 2, subject du after.'
        }
      ]
    },
    reviewCards: [
      { front: 'W-Question Structure', back: 'W-Word + Verb + Subject...?' },
      { front: 'Wo vs Wohin vs Woher', back: 'Where at vs Where to vs Where from' },
      { front: 'Wer / Was / Wann', back: 'Who / What / When' }
    ]
  },
  {
    id: 'a1-negation-nicht',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Negation with nicht',
    shortDescription: 'How to negate verbs, adjectives, and entire sentences.',
    whyItMatters: 'Without "nicht", you cannot express disagreement or falsehood.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['negation'],
    lesson: {
      overview: 'nicht negates verbs, adjectives, adverbs, and definite-article nouns.',
      coreRule: 'nicht usually goes near the end of a sentence, or immediately before the adjective/adverb it negates.',
      detailedExplanation: [
        'nicht is the most flexible negation word.',
        'When negating the whole sentence, it usually goes near the end.',
        'When negating a specific adjective or adverb, it goes directly before that element.',
        'nicht does not replace articles — use kein for that.'
      ],
      structurePatterns: [
        'Subject + Verb + (Object) + nicht.',
        'Subject + Verb + nicht + Adjective.'
      ],
      memoryTips: [
        'When in doubt, place nicht at the very end of the clause — that is correct in the majority of simple sentences.'
      ],
      commonMistakes: [
        {
          mistake: 'Placing nicht before the verb.',
          whyWrong: 'In English we say "I do not know", putting "not" before the verb. In German, the verb is always second.',
          correctForm: 'Ich kenne ihn nicht.'
        },
        {
          mistake: 'Using kein where nicht is needed.',
          whyWrong: 'kein only works with nouns replacing an indefinite article.',
          correctForm: 'Das ist nicht schwer.'
        }
      ],
      examples: [
        { german: 'Ich lerne heute nicht.', english: 'I am not learning today.', breakdown: 'Negating the whole action.' },
        { german: 'Das ist nicht schwer.', english: 'That is not difficult.', breakdown: 'Negating the adjective "schwer".' },
        { german: 'Sie arbeitet nicht hier.', english: 'She does not work here.' },
        { german: 'Ich kenne den Mann nicht.', english: 'I do not know the man.', breakdown: 'Negating a noun with a definite article.' }
      ],
      comparisons: [
        {
          concept: 'Position of "not"',
          explanation: 'English: "I am not going." German: "I go not." (Ich gehe nicht.)'
        }
      ],
      quickSummary: [
        'Use "nicht" for verbs, adjectives, and definite nouns.',
        'Usually goes at the end of simple sentences.',
        'Goes right before an adjective.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does "nicht" go before or after the conjugated verb in a main clause?',
          answer: 'After',
          explanation: 'The verb must stay in position 2, so "nicht" must come after it.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist ___ richtig.',
          answer: 'nicht',
          explanation: 'To negate the predicate adjective richtig, place nicht directly before it.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly negates "Ich gehe ins Kino."?',
          options: ['Nicht ich gehe ins Kino.', 'Ich gehe nicht ins Kino.', 'Ich gehe ins nicht Kino.'],
          correctIndex: 1,
          explanation: 'nicht goes before the prepositional phrase (ins Kino) when negating the action.'
        }
      ]
    },
    reviewCards: [
      { front: 'Where to put "nicht" to negate a sentence?', back: 'Near the end (after the verb and objects).' },
      { front: 'Where to put "nicht" to negate an adjective?', back: 'Directly before the adjective.' }
    ]
  },
  {
    id: 'a1-negation-kein',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Negation with kein / keine',
    shortDescription: 'How to negate nouns that use an indefinite article or no article.',
    whyItMatters: 'A very common structure that beginners often confuse with "nicht".',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['negation', 'nouns'],
    lesson: {
      overview: 'kein replaces ein/eine (and the zero article) to negate nouns.',
      coreRule: 'If you can put ein/eine before the noun, use kein/keine to negate it.',
      detailedExplanation: [
        'Where English says "not a" or "no," German uses kein.',
        'It declines exactly like the indefinite article ein: kein (masculine/neuter nominative), keine (feminine nominative), keine (plural).',
        'Use kein instead of nicht whenever the noun has an indefinite article or no article at all.'
      ],
      structurePatterns: [
        'kein + Noun'
      ],
      memoryTips: [
        'ein → kein. eine → keine. If there is a "k", there is no "ein".'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe nicht Hunger".',
          whyWrong: 'Hunger is a noun without an article here. You must use kein.',
          correctForm: 'Ich habe keinen Hunger.'
        },
        {
          mistake: 'Using kein with a definite article noun.',
          whyWrong: 'kein replaces indefinite articles. For definite articles, use nicht.',
          correctForm: 'Ich kenne den Mann nicht.'
        }
      ],
      examples: [
        { german: 'Ich habe kein Geld.', english: 'I have no money.', breakdown: 'Geld has no article, so we negate with kein.' },
        { german: 'Das ist keine gute Idee.', english: 'That is not a good idea.', breakdown: 'eine Idee → keine Idee.' },
        { german: 'Hier gibt es keine Parkplätze.', english: 'There are no parking spaces here.' },
        { german: 'Ich trinke keinen Alkohol.', english: 'I do not drink alcohol.', breakdown: 'Alkohol is masculine accusative, so einen → keinen.' }
      ],
      comparisons: [
        {
          concept: 'Nicht vs Kein',
          explanation: 'Use kein for "not a" or "no" + noun. Use nicht for everything else.'
        }
      ],
      quickSummary: [
        'kein = not a / no.',
        'Use only for nouns.',
        'Matches gender: kein (masc/neut), keine (fem/plural).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Do you use "nicht" or "keine" to negate "Zeit" (time)?',
          answer: 'keine',
          explanation: 'Zeit is a noun, and we are saying "I have NO time", so we use keine.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Er hat ___ Auto. (He has no car. Auto is neuter)',
          answer: 'kein',
          explanation: 'Auto is neuter, so use kein (like ein but negated).'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct? "Ich habe ___ Zeit."',
          options: ['keine', 'nicht', 'kein'],
          correctIndex: 0,
          explanation: 'Zeit is feminine, so the form is keine (replacing eine Zeit).'
        }
      ]
    },
    reviewCards: [
      { front: 'When to use kein?', back: 'To negate nouns (meaning "not a" or "no").' },
      { front: 'Negate: ein Buch', back: 'kein Buch' },
      { front: 'Negate: eine Katze', back: 'keine Katze' }
    ]
  },
  {
    id: 'a1-personal-pronouns',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Personal Pronouns',
    shortDescription: 'ich, du, er, sie, es, wir, ihr, sie, Sie.',
    whyItMatters: 'Used in almost every sentence to refer to people or things.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['pronouns'],
    lesson: {
      overview: 'Learn the subject pronouns: ich, du, er, sie, es, wir, ihr, sie, Sie.',
      coreRule: 'Pronouns replace nouns and determine how the verb is conjugated.',
      detailedExplanation: [
        'German has three third-person singular pronouns — er, sie, es — that match the grammatical gender of the noun they replace, not biological sex.',
        'Wir covers first-person plural (we).',
        'ihr is the informal second-person plural (you all).',
        'sie (lowercase) means they.',
        'Sie (capitalized) is the formal you (singular and plural).'
      ],
      memoryTips: [
        'Replace every noun you know with its pronoun in practice sentences to build the habit automatically.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "er" for all people regardless of grammatical gender.',
          whyWrong: 'A girl is "das Mädchen", so the pronoun is "es".',
          correctForm: 'Das Mädchen ist nett. Es lernt Deutsch.'
        },
        {
          mistake: 'Writing sie (she or they) without enough context.',
          whyWrong: 'It can cause ambiguity. Conjugation helps differentiate "she" from "they".',
          correctForm: 'Sie lernt. (She learns) vs. Sie lernen. (They learn)'
        }
      ],
      examples: [
        { german: 'Ich lerne Deutsch.', english: 'I am learning German.' },
        { german: 'Er kommt aus Berlin.', english: 'He comes from Berlin.' },
        { german: 'Das Buch ist neu — es ist interessant.', english: 'The book is new — it is interesting.', breakdown: 'Buch is das (neuter), so we use es.' },
        { german: 'Wir fahren morgen nach München.', english: 'We are going to Munich tomorrow.' },
        { german: 'Sie arbeiten zusammen.', english: 'They work together.', breakdown: 'Plural sie (they).' }
      ],
      comparisons: [
        {
          concept: 'Three types of "Sie/sie"',
          explanation: 'sie (she, verb takes -t), sie (they, verb takes -en), Sie (formal you, verb takes -en, capitalized).'
        }
      ],
      quickSummary: [
        'ich = I',
        'du = you (informal)',
        'er/sie/es = he/she/it',
        'wir = we',
        'ihr = you all',
        'sie = they',
        'Sie = you (formal)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What pronoun replaces "der Tisch"?',
          answer: 'er',
          explanation: 'Because Tisch is a masculine noun.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Meine Eltern kommen spät. ___ essen nicht zu Hause.',
          answer: 'Sie',
          explanation: 'Eltern (parents) is plural, so the plural pronoun sie (they) is used. (Capitalized because start of sentence).'
        }
      ],
      multipleChoice: [
        {
          question: '"Das Mädchen ist nett." Which pronoun replaces "das Mädchen"?',
          options: ['er', 'sie', 'es'],
          correctIndex: 2,
          explanation: 'Mädchen is grammatically neuter (das), so the pronoun is es, even though biologically female.'
        }
      ]
    },
    reviewCards: [
      { front: 'Pronoun for "der Mann"', back: 'er' },
      { front: 'Pronoun for "die Frau"', back: 'sie' },
      { front: 'Pronoun for "das Buch"', back: 'es' }
    ]
  },
  {
    id: 'a1-formal-informal-you',
    level: 'A1',
    category: 'Core Foundations',
    title: 'Formal vs Informal You',
    shortDescription: 'When to use "du", "ihr", and "Sie".',
    whyItMatters: 'Using the wrong form can be seen as impolite or overly distant.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['pronouns', 'culture'],
    lesson: {
      overview: 'Use du for friends, family, and peers; use Sie (capitalized) for strangers and professional contexts.',
      coreRule: 'Default to Sie with adults you don\'t know. Use du with friends, family, and children.',
      detailedExplanation: [
        'German has a strict two-tier address system.',
        'Du is the informal second-person singular and implies closeness or equal social standing.',
        'ihr is the plural of du (you all / guys).',
        'Sie (always capitalized when formal) is used with strangers, customers, supervisors, and anyone you have not been invited to address informally.',
        'Using du with a stranger can feel presumptuous or rude.'
      ],
      memoryTips: [
        'Default to Sie with any adult you have just met; wait for them to offer the du.'
      ],
      commonMistakes: [
        {
          mistake: 'Using du with a shop assistant, teacher, or colleague you just met.',
          whyWrong: 'It violates professional boundaries.',
          correctForm: 'Können Sie mir helfen?'
        },
        {
          mistake: 'Writing sie (lowercase) when you mean the formal Sie.',
          whyWrong: 'Lowercase "sie" means she or they.',
          correctForm: 'Wie heißen Sie?'
        }
      ],
      examples: [
        { german: 'Wie heißt du?', english: 'What is your name? (informal singular)' },
        { german: 'Wie heißen Sie?', english: 'What is your name? (formal singular/plural)' },
        { german: 'Kannst du mir helfen?', english: 'Can you help me? (informal singular)' },
        { german: 'Können Sie mir helfen?', english: 'Can you help me? (formal singular/plural)' },
        { german: 'Kommt ihr heute?', english: 'Are you guys coming today? (informal plural)' }
      ],
      comparisons: [
        {
          concept: 'Plural "You"',
          explanation: 'English uses "you" for singular and plural. German uses "ihr" for informal plural (friends) and "Sie" for formal plural (colleagues/strangers).'
        }
      ],
      quickSummary: [
        'du = 1 friend/child',
        'ihr = 2+ friends/children',
        'Sie = 1 or more strangers/colleagues/adults'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you address your boss?',
          answer: 'Sie',
          explanation: 'Always use Sie in formal or professional relationships until offered otherwise.'
        }
      ],
      multipleChoice: [
        {
          question: 'You are meeting your new boss for the first time. Which greeting is correct?',
          options: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie ist dein Name?'],
          correctIndex: 1,
          explanation: 'With a new boss you use the formal Sie form.'
        },
        {
          question: 'Which pronoun addresses a group of close friends?',
          options: ['Sie', 'du', 'ihr'],
          correctIndex: 2,
          explanation: 'ihr is the informal plural "you" for addressing multiple friends or family members.'
        }
      ]
    },
    reviewCards: [
      { front: 'Informal You (Singular)', back: 'du' },
      { front: 'Informal You (Plural / "you guys")', back: 'ihr' },
      { front: 'Formal You', back: 'Sie (capitalized)' }
    ]
  }
];
