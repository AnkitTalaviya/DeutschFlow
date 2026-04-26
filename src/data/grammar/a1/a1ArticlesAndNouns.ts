import { GrammarTopic } from '../../../types/grammar';

export const a1ArticlesAndNouns: GrammarTopic[] = [
  {
    id: 'a1-definite-articles',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Definite Articles (der, die, das)',
    shortDescription: 'The German words for "the".',
    whyItMatters: 'Articles are the foundation for learning noun gender and cases.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['articles', 'nouns'],
    lesson: {
      overview: 'German nouns have grammatical gender. The definite article (the) changes based on this gender.',
      coreRule: 'Masculine = der, Feminine = die, Neuter = das, Plural = die.',
      detailedExplanation: [
        'Every noun in German has a gender: masculine, feminine, or neuter.',
        'The definite article (meaning "the") matches this gender: der for masculine, die for feminine, and das for neuter.',
        'In the plural, the definite article is always die, regardless of the noun\'s original gender.',
        'Gender is grammatical, not biological (e.g., "das Mädchen" - the girl is neuter).'
      ],
      memoryTips: [
        'Always learn a new word with its article. Do not learn "Tisch" (table), learn "der Tisch".'
      ],
      commonMistakes: [
        {
          mistake: 'Assuming "die" is always plural.',
          whyWrong: '"die" is also the singular feminine article.',
          correctForm: 'die Frau (singular), die Frauen (plural).'
        },
        {
          mistake: 'Guessing gender based on English or logic.',
          whyWrong: 'Gender is often arbitrary in German.',
          correctForm: 'das Auto (neuter), not der Auto.'
        }
      ],
      examples: [
        { german: 'Der Kaffee ist heiß.', english: 'The coffee is hot.', breakdown: 'Kaffee is masculine.' },
        { german: 'Die Lehrerin ist sehr nett.', english: 'The teacher is very nice.', breakdown: 'Lehrerin is feminine.' },
        { german: 'Das Kind schläft.', english: 'The child is sleeping.', breakdown: 'Kind is neuter.' },
        { german: 'Die Autos sind schnell.', english: 'The cars are fast.', breakdown: 'Plural takes die.' }
      ],
      comparisons: [
        {
          concept: 'One "The" vs Many',
          explanation: 'English has one word for "the". German has der, die, das, and die (plural).'
        }
      ],
      quickSummary: [
        'der = masculine',
        'die = feminine',
        'das = neuter',
        'die = plural (all genders)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the plural definite article for all genders?',
          answer: 'die',
          explanation: 'In the plural, the article is always "die".'
        }
      ],
      multipleChoice: [
        {
          question: 'Which article matches the noun Buch (book, neuter)?',
          options: ['der', 'die', 'das'],
          correctIndex: 2,
          explanation: 'Buch is neuter, so the correct base article is das.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Mann wartet hier.',
          answer: 'Der',
          explanation: 'Mann is masculine, so it takes "der".'
        }
      ]
    },
    reviewCards: [
      { front: 'Definite article: Masculine', back: 'der' },
      { front: 'Definite article: Feminine', back: 'die' },
      { front: 'Definite article: Neuter', back: 'das' }
    ]
  },
  {
    id: 'a1-indefinite-articles',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Indefinite Articles (ein, eine, ein)',
    shortDescription: 'The German words for "a" or "an".',
    whyItMatters: 'Used constantly for non-specific items.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    prerequisites: ['a1-definite-articles'],
    tags: ['articles', 'nouns'],
    lesson: {
      overview: 'The indefinite article ("a" or "an") also changes based on the noun\'s gender.',
      coreRule: 'Masculine = ein, Neuter = ein, Feminine = eine. There is no plural indefinite article.',
      detailedExplanation: [
        'Use "ein" for masculine and neuter nouns.',
        'Use "eine" for feminine nouns.',
        'Just like English has no plural for "a" (we don\'t say "a cars"), German has no plural indefinite article. You just say the noun.'
      ],
      memoryTips: [
        'Feminine "die" ends in -e, and feminine "eine" ends in -e. Masculine and neuter share "ein" in the nominative case.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "eine" for masculine or neuter nouns.',
          whyWrong: 'eine is strictly for feminine nouns.',
          correctForm: 'ein Auto (not eine Auto).'
        },
        {
          mistake: 'Trying to use "ein" in the plural.',
          whyWrong: 'There is no plural "a". Just drop the article.',
          correctForm: 'Ich sehe Autos. (I see cars.)'
        }
      ],
      examples: [
        { german: 'Das ist ein Tisch.', english: 'That is a table.', breakdown: 'Tisch is masculine.' },
        { german: 'Ich habe eine Tasche.', english: 'I have a bag.', breakdown: 'Tasche is feminine.' },
        { german: 'Er kauft ein Buch.', english: 'He is buying a book.', breakdown: 'Buch is neuter.' },
        { german: 'Wir haben Fragen.', english: 'We have questions.', breakdown: 'Plural: no article.' }
      ],
      comparisons: [
        {
          concept: 'A/An vs Ein/Eine',
          explanation: 'English uses a/an based on the next sound. German uses ein/eine based on the noun\'s grammatical gender.'
        }
      ],
      quickSummary: [
        'ein = masculine & neuter',
        'eine = feminine',
        'No plural form.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the indefinite article for a feminine noun?',
          answer: 'eine',
          explanation: 'Feminine nouns take "eine" in the nominative case.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence uses the correct indefinite article? "Das ist ___ Computer." (der Computer)',
          options: ['ein', 'eine', 'der'],
          correctIndex: 0,
          explanation: 'Computer is masculine, so the indefinite article is ein.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ Katze. (die Katze)',
          answer: 'eine',
          explanation: 'Katze is feminine, so the indefinite article is eine.'
        }
      ]
    },
    reviewCards: [
      { front: 'Indefinite article: Masculine', back: 'ein' },
      { front: 'Indefinite article: Feminine', back: 'eine' },
      { front: 'Indefinite article: Neuter', back: 'ein' }
    ]
  },
  {
    id: 'a1-noun-gender',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Noun Gender Basics',
    shortDescription: 'Masculine, feminine, and neuter patterns.',
    whyItMatters: 'Everything from adjectives to pronouns depends on getting the gender right.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['nouns', 'gender'],
    lesson: {
      overview: 'Noun gender cannot always be guessed from meaning, but word endings provide reliable clues.',
      coreRule: 'Learn the article with the noun. Memorize common suffixes that guarantee a specific gender.',
      detailedExplanation: [
        'While gender often feels random, certain endings always take a specific article.',
        'Always Feminine (die): words ending in -ung, -heit, -keit, -schaft, -tion, -tät, -ik.',
        'Always Neuter (das): diminutives ending in -chen or -lein, and most metals/materials.',
        'Usually Masculine (der): days, months, seasons, and many professions ending in -er.'
      ],
      memoryTips: [
        'Sing it: "-ung, -heit, -keit, -schaft, -tion... are always DIE!"'
      ],
      commonMistakes: [
        {
          mistake: 'Guessing gender from natural sex.',
          whyWrong: 'Grammar trumps biology. das Mädchen (the girl) is neuter because of the -chen ending.',
          correctForm: 'Das Mädchen spielt.'
        },
        {
          mistake: 'Assuming all -er ending nouns are masculine.',
          whyWrong: 'While many are (der Lehrer), some are not (das Messer - knife, die Mutter - mother).',
          correctForm: 'das Messer'
        }
      ],
      examples: [
        { german: 'die Wohnung', english: 'the apartment', breakdown: '-ung ending = feminine' },
        { german: 'die Freiheit', english: 'freedom', breakdown: '-heit ending = feminine' },
        { german: 'das Mädchen', english: 'the girl', breakdown: '-chen ending = neuter' },
        { german: 'der Lehrer', english: 'the teacher', breakdown: 'Male person/profession = masculine' }
      ],
      comparisons: [
        {
          concept: 'Grammatical Gender',
          explanation: 'In English, a table is an "it". In German, a table is a "he" (der Tisch), a door is a "she" (die Tür), and a window is an "it" (das Fenster).'
        }
      ],
      quickSummary: [
        '-ung, -tion, -heit, -keit = die (Feminine)',
        '-chen, -lein = das (Neuter)',
        'Days, Months, Male professions = der (Masculine)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What gender is a noun ending in "-ung"?',
          answer: 'Feminine (die)',
          explanation: 'All nouns ending in -ung are feminine.'
        }
      ],
      multipleChoice: [
        {
          question: 'What is the grammatical gender of "Mädchen"?',
          options: ['masculine', 'feminine', 'neuter'],
          correctIndex: 2,
          explanation: 'The suffix -chen makes any noun neuter, overriding natural sex.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Information ist wichtig. (information)',
          answer: 'Die',
          explanation: 'Words ending in -tion are feminine.'
        }
      ]
    },
    reviewCards: [
      { front: 'Gender of words ending in -ung, -heit, -tion?', back: 'Feminine (die)' },
      { front: 'Gender of words ending in -chen?', back: 'Neuter (das)' }
    ]
  },
  {
    id: 'a1-plural-basics',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Plural Basics',
    shortDescription: 'How to form plural nouns in German.',
    whyItMatters: 'Essential for talking about more than one thing.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['nouns', 'plural'],
    lesson: {
      overview: 'Unlike English, which mostly adds -s, German has five main ways to make a plural.',
      coreRule: 'The safest approach is to learn the plural form with each new noun. The plural definite article is ALWAYS die.',
      detailedExplanation: [
        'The 5 common plural endings: -e, -er, -(e)n, -s, or no ending at all.',
        'Often, you also add an umlaut (ä, ö, ü) to the main vowel.',
        'Feminine nouns often take -(e)n (die Frau -> die Frauen).',
        'Masculine/Neuter nouns often take -e or -er (der Tisch -> die Tische, das Kind -> die Kinder).',
        'Loanwords (from English/French) often take -s (das Auto -> die Autos).'
      ],
      memoryTips: [
        'When you write down a noun, write: der Tisch, die Tische. Write them together.'
      ],
      commonMistakes: [
        {
          mistake: 'Adding -s to everything.',
          whyWrong: 'German rarely uses -s for plurals, mostly just for foreign words.',
          correctForm: 'Kinder (not Kinds)'
        },
        {
          mistake: 'Forgetting the umlaut change.',
          whyWrong: 'Many plurals require changing a/o/u to ä/ö/ü.',
          correctForm: 'Mütter (not Muttern)'
        }
      ],
      examples: [
        { german: 'die Bücher', english: 'the books', breakdown: 'das Buch -> add -er and umlaut.' },
        { german: 'die Frauen', english: 'the women', breakdown: 'die Frau -> add -en.' },
        { german: 'die Autos', english: 'the cars', breakdown: 'das Auto -> add -s (loanword).' },
        { german: 'die Lehrer', english: 'the teachers', breakdown: 'der Lehrer -> no change.' }
      ],
      comparisons: [
        {
          concept: 'Plural Chaos',
          explanation: 'English: cat -> cats, dog -> dogs. German: Katze -> Katzen, Hund -> Hunde, Haus -> Häuser.'
        }
      ],
      quickSummary: [
        'Plural article is always die.',
        'Endings can be: -e, -er, -en, -s, or nothing.',
        'Vowels often get an umlaut (a->ä).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the plural article for ALL nouns?',
          answer: 'die',
          explanation: 'Regardless of original gender, plurals use "die".'
        }
      ],
      multipleChoice: [
        {
          question: 'What is the plural of "das Kind"?',
          options: ['Kinds', 'Kinder', 'Kinde'],
          correctIndex: 1,
          explanation: 'Kind belongs to the -er plural group, giving Kinder.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist ein Buch. Ich habe drei ___.',
          answer: 'Bücher',
          explanation: 'The plural of Buch is Bücher (adding -er with umlaut on the u).'
        }
      ]
    },
    reviewCards: [
      { front: 'Plural of das Buch', back: 'die Bücher' },
      { front: 'Plural of die Frau', back: 'die Frauen' },
      { front: 'Plural of das Auto', back: 'die Autos' }
    ]
  },
  {
    id: 'a1-noun-capitalization',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Capitalization of Nouns',
    shortDescription: 'Every noun is capitalized in German.',
    whyItMatters: 'Fundamental spelling rule in German writing.',
    difficulty: 'easy',
    estimatedMinutes: 5,
    tags: ['spelling', 'nouns'],
    lesson: {
      overview: 'In German, EVERY noun must be capitalized, not just names and places.',
      coreRule: 'If it is a person, place, thing, or concept, capitalize the first letter.',
      detailedExplanation: [
        'Unlike English, which only capitalizes proper nouns (John, London), German capitalizes all nouns (Tisch, Liebe, Auto).',
        'Pronouns (ich, er, sie) are NOT capitalized unless they start a sentence, except for the formal "Sie" (You).',
        'Adjectives and verbs are NOT capitalized unless they start a sentence or are turned into a noun (e.g., das Lesen - the reading).'
      ],
      memoryTips: [
        'If you can put "der", "die", or "das" in front of it, capitalize it.'
      ],
      commonMistakes: [
        {
          mistake: 'Writing nouns in lowercase like in English.',
          whyWrong: 'It looks like a major spelling error to Germans.',
          correctForm: 'Ich habe einen Hund. (not hund)'
        },
        {
          mistake: 'Capitalizing "ich" in the middle of a sentence.',
          whyWrong: 'Unlike English "I", German "ich" is lowercase.',
          correctForm: 'Gestern war ich krank. (not Ich)'
        }
      ],
      examples: [
        { german: 'Der Tisch ist groß.', english: 'The table is big.', breakdown: 'Tisch is a noun.' },
        { german: 'Ich liebe meine Katze.', english: 'I love my cat.', breakdown: 'Katze is a noun. "ich" is lowercase.' },
        { german: 'Geduld ist wichtig.', english: 'Patience is important.', breakdown: 'Geduld (patience) is an abstract noun.' }
      ],
      comparisons: [
        {
          concept: 'Capitalization',
          explanation: 'English: the red car. German: das rote Auto.'
        }
      ],
      quickSummary: [
        'Capitalize ALL nouns.',
        'Do not capitalize "ich" unless at the start of a sentence.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Do you capitalize "ich" in the middle of a sentence?',
          answer: 'No',
          explanation: 'Only formal "Sie" is capitalized mid-sentence.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence has correct capitalization?',
          options: ['Ich kaufe ein neues auto.', 'ich kaufe ein neues Auto.', 'Ich kaufe ein neues Auto.'],
          correctIndex: 2,
          explanation: '"Ich" is capitalized (start of sentence) and "Auto" is capitalized (noun).'
        }
      ]
    },
    reviewCards: [
      { front: 'Rule for nouns in German writing?', back: 'Always capitalize them.' }
    ]
  },
  {
    id: 'a1-possessive-determiners',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Possessive Determiners',
    shortDescription: 'mein, dein, sein, ihr, unser, euer, Ihr.',
    whyItMatters: 'Needed to express ownership or relationship.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['articles', 'possession'],
    lesson: {
      overview: 'Possessive determiners show ownership (my, your, his) and take endings based on the noun that follows them.',
      coreRule: 'The root word tells you WHO owns it. The ending tells you the GENDER of what is owned.',
      detailedExplanation: [
        'The roots are: mein (my), dein (your inf.), sein (his/its), ihr (her/their), unser (our), euer (your pl.), Ihr (Your formal).',
        'These act exactly like "ein" and "kein". They take the same endings.',
        'If the owned thing is masculine or neuter (nominative), add no ending: mein Vater, mein Buch.',
        'If the owned thing is feminine or plural (nominative), add -e: meine Mutter, meine Bücher.'
      ],
      memoryTips: [
        'Treat possessives exactly like kein: kein Hund → mein Hund, keine Katze → meine Katze.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "sein" for a female subject.',
          whyWrong: '"sein" means "his". Use "ihr" for "her".',
          correctForm: 'Maria liebt ihren Hund.'
        },
        {
          mistake: 'Forgetting that euer loses the middle "e" before an ending.',
          whyWrong: 'It becomes eure, not euere.',
          correctForm: 'Wo ist eure Schwester?'
        }
      ],
      examples: [
        { german: 'Mein Vater arbeitet.', english: 'My father is working.', breakdown: 'mein + Vater (masc)' },
        { german: 'Das ist seine Tasche.', english: 'That is his bag.', breakdown: 'sein (his) + -e (feminine Tasche)' },
        { german: 'Wo ist euer Auto?', english: 'Where is your car?', breakdown: 'euer + Auto (neuter)' },
        { german: 'Ihre Kinder sind hier.', english: 'Her/Their children are here.', breakdown: 'ihr + -e (plural Kinder)' }
      ],
      comparisons: [
        {
          concept: 'Two layers of gender',
          explanation: 'In "seine Tasche", "sein" tells us a man owns it, and the "-e" ending tells us the bag is feminine.'
        }
      ],
      quickSummary: [
        'mein = my, dein = your, sein = his/its, ihr = her/their',
        'unser = our, euer = your(pl), Ihr = Your(formal)',
        'Add -e for feminine and plural nouns (nominative).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the possessive determiner for "our"?',
          answer: 'unser',
          explanation: 'unser means our.'
        }
      ],
      multipleChoice: [
        {
          question: '"My sister" — which is correct?',
          options: ['mein Schwester', 'meine Schwester', 'meinen Schwester'],
          correctIndex: 1,
          explanation: 'Schwester is feminine, so the nominative possessive takes an -e: meine.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ist das ___ Buch? (your — informal singular)',
          answer: 'dein',
          explanation: 'dein is the informal singular possessive for neuter nouns (Buch) in nominative.'
        }
      ]
    },
    reviewCards: [
      { front: 'My', back: 'mein' },
      { front: 'His', back: 'sein' },
      { front: 'Her', back: 'ihr' }
    ]
  },
  {
    id: 'a1-demonstratives-basics',
    level: 'A1',
    category: 'Articles & Nouns',
    title: 'Demonstratives Basics',
    shortDescription: 'Using "dieser", "diese", "dieses" (this/these).',
    whyItMatters: 'Useful for pointing out specific items.',
    difficulty: 'medium',
    estimatedMinutes: 10,
    tags: ['articles', 'demonstratives'],
    lesson: {
      overview: 'Demonstratives like "dies-" mean "this" or "these" and take the same endings as definite articles (der/die/das).',
      coreRule: 'dies + the last letter of the definite article (der -> dieser).',
      detailedExplanation: [
        'To point at something specific ("this table" instead of "the table"), use the root "dies-".',
        'Add the ending that matches the definite article: der -> dieser, die -> diese, das -> dieses, die (pl) -> diese.',
        'They replace the normal article.'
      ],
      memoryTips: [
        'Look at the definite article: dER -> diesER. dAS -> diesES.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "das" as a demonstrative for everything.',
          whyWrong: '"das" can mean "that" generally (Das ist gut), but when paired with a noun, you must use "dieser/diese/dieses" to mean "this specific [noun]".',
          correctForm: 'Dieser Mann (not das Mann).'
        }
      ],
      examples: [
        { german: 'Dieser Tisch ist reserviert.', english: 'This table is reserved.', breakdown: 'der Tisch -> dieser' },
        { german: 'Ich mag dieses Buch.', english: 'I like this book.', breakdown: 'das Buch -> dieses' },
        { german: 'Diese Frau ist meine Chefin.', english: 'This woman is my boss.', breakdown: 'die Frau -> diese' },
        { german: 'Diese Schuhe sind teuer.', english: 'These shoes are expensive.', breakdown: 'die Schuhe (pl) -> diese' }
      ],
      comparisons: [
        {
          concept: 'This vs That',
          explanation: 'German doesn\'t strictly distinguish between "this" and "that" at A1. "Dieser" covers both, emphasizing a specific item.'
        }
      ],
      quickSummary: [
        'dieser = this (masculine)',
        'diese = this (feminine) / these (plural)',
        'dieses = this (neuter)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which demonstrative goes with a neuter noun (das)?',
          answer: 'dieses',
          explanation: 'das -> diesES.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "this dog" (der Hund)?',
          options: ['das Hund', 'dieses Hund', 'dieser Hund'],
          correctIndex: 2,
          explanation: 'Hund is masculine (der), so dies + er = dieser.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Jacke ist sehr schön. (This jacket - die Jacke)',
          answer: 'Diese',
          explanation: 'Jacke is feminine, so dies + e = diese.'
        }
      ]
    },
    reviewCards: [
      { front: 'This (masculine)', back: 'dieser' },
      { front: 'This (neuter)', back: 'dieses' },
      { front: 'This (feminine) / These (plural)', back: 'diese' }
    ]
  }
];
