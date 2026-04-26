import { GrammarTopic } from '../../../types/grammar';

export const a1Cases: GrammarTopic[] = [
  {
    id: 'a1-nominative-case',
    level: 'A1',
    category: 'Cases',
    title: 'Nominative Case Basics',
    shortDescription: 'What it is and how to identify the subject.',
    whyItMatters: 'The default case for all subjects doing the action.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['cases', 'nominative'],
    lesson: {
      overview: 'The nominative case marks the subject — who or what performs the action.',
      coreRule: 'The noun performing the action is the subject, and it takes the nominative case.',
      detailedExplanation: [
        'In German, the article signals grammatical role.',
        'The nominative is the "base" form you find in dictionaries.',
        'Definite articles in nominative: der (masculine), die (feminine), das (neuter), die (plural).',
        'Indefinite: ein (masculine/neuter), eine (feminine).',
        'You use nominative every time you say who is doing something, which is every sentence with an active verb.'
      ],
      memoryTips: [
        'Ask "who or what is performing the action?" — that noun is in nominative.'
      ],
      commonMistakes: [
        {
          mistake: 'Using accusative den forms for the subject of the sentence.',
          whyWrong: 'The subject must always be nominative.',
          correctForm: 'Der Mann liest. (not Den Mann liest.)'
        },
        {
          mistake: 'Using object pronouns (mich) as subjects.',
          whyWrong: 'Subjects require nominative pronouns (ich).',
          correctForm: 'Ich sehe den Hund. (not Mich sehe den Hund.)'
        }
      ],
      examples: [
        { german: 'Der Hund bellt laut.', english: 'The dog barks loudly.', breakdown: 'masculine nominative' },
        { german: 'Eine Frau wartet draußen.', english: 'A woman is waiting outside.', breakdown: 'feminine nominative' },
        { german: 'Das Kind schläft.', english: 'The child is sleeping.', breakdown: 'neuter nominative' },
        { german: 'Die Kinder spielen.', english: 'The children are playing.', breakdown: 'plural nominative' }
      ],
      comparisons: [
        {
          concept: 'Subject',
          explanation: 'In English, "I" is nominative (subject) and "me" is accusative (object). In German, this applies to nouns as well as pronouns.'
        }
      ],
      quickSummary: [
        'Nominative = Subject.',
        'der, die, das, die',
        'ein, eine, ein'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What question helps you find the nominative subject?',
          answer: 'Who or what is performing the action?',
          explanation: 'The subject is always the doer.'
        }
      ],
      multipleChoice: [
        {
          question: '"___ Mann liest." Which article is correct for the subject?',
          options: ['Den', 'Dem', 'Der'],
          correctIndex: 2,
          explanation: 'As the subject, the masculine noun takes the nominative article der.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Buch ist interessant. (the book — neuter)',
          answer: 'Das',
          explanation: 'Buch is neuter and as the subject takes the nominative article das.'
        }
      ]
    },
    reviewCards: [
      { front: 'What is the case of the subject?', back: 'Nominative' },
      { front: 'Nominative definite articles (m/f/n/pl)', back: 'der, die, das, die' }
    ]
  },
  {
    id: 'a1-accusative-case',
    level: 'A1',
    category: 'Cases',
    title: 'Accusative Case Basics',
    shortDescription: 'Identifying and marking the direct object.',
    whyItMatters: 'Crucial for differentiating who is doing the action from who is receiving it.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    tags: ['cases', 'accusative'],
    lesson: {
      overview: 'The accusative marks the direct object — what the action directly affects.',
      coreRule: 'The noun receiving the action directly is the direct object, taking the accusative case.',
      detailedExplanation: [
        'Most verbs take a direct object (e.g., to see, to buy, to have).',
        'In English, word order tells you who is who ("The dog bites the man").',
        'In German, the article changes to show who is the object.',
        'Accusative also applies after a set of specific prepositions (durch, für, gegen, ohne, um).'
      ],
      memoryTips: [
        'Ask "Whom or what is the subject verb-ing?" That answer is the direct object.'
      ],
      commonMistakes: [
        {
          mistake: 'Confusing nominative and accusative when both subject and object are nouns.',
          whyWrong: 'Without case markers, the sentence meaning changes or becomes ambiguous.',
          correctForm: 'Der Hund beißt den Mann.'
        }
      ],
      examples: [
        { german: 'Ich sehe die Frau.', english: 'I see the woman.', breakdown: 'Frau is the direct object.' },
        { german: 'Er hat das Buch.', english: 'He has the book.', breakdown: 'Buch is the direct object.' },
        { german: 'Wir brauchen Zeit.', english: 'We need time.', breakdown: 'Zeit is the direct object.' }
      ],
      comparisons: [
        {
          concept: 'Direct Object',
          explanation: 'In "I love him", "him" is the direct object. In German, this concept extends to all nouns, not just pronouns.'
        }
      ],
      quickSummary: [
        'Accusative = Direct Object.',
        'Receives the action.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case is used for the direct object?',
          answer: 'Accusative',
          explanation: 'The accusative case marks the receiver of the action.'
        }
      ],
      multipleChoice: [
        {
          question: 'In "Ich sehe das Auto", what case is "das Auto"?',
          options: ['Nominative', 'Accusative', 'Dative'],
          correctIndex: 1,
          explanation: 'It receives the action of seeing, so it is the direct object (accusative).'
        }
      ]
    },
    reviewCards: [
      { front: 'What case is the direct object?', back: 'Accusative' }
    ]
  },
  {
    id: 'a1-accusative-article-changes',
    level: 'A1',
    category: 'Cases',
    title: 'Accusative Article Changes',
    shortDescription: 'der becomes den, ein becomes einen.',
    whyItMatters: 'The most important article shift at A1 level.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    prerequisites: ['a1-accusative-case'],
    tags: ['cases', 'articles', 'accusative'],
    lesson: {
      overview: 'In the accusative case, ONLY the masculine articles change.',
      coreRule: 'Masculine "der" changes to "den". "ein" changes to "einen". Feminine, neuter, and plural stay the same as nominative.',
      detailedExplanation: [
        'The accusative is mostly identical to the nominative EXCEPT for masculine singular.',
        'Masculine: der → den, ein → einen, kein → keinen, mein → meinen.',
        'Feminine: die (stays die), eine (stays eine).',
        'Neuter: das (stays das), ein (stays ein).',
        'Plural: die (stays die).'
      ],
      memoryTips: [
        'Only masculine changes in accusative. Remember "den" as the signal word. "Der man isst den Apfel."'
      ],
      commonMistakes: [
        {
          mistake: 'Changing feminine or neuter articles in accusative.',
          whyWrong: 'They do not change from their nominative forms.',
          correctForm: 'Ich sehe die Frau. (not den Frau)'
        },
        {
          mistake: 'Forgetting ein → einen for masculine direct objects.',
          whyWrong: 'Masculine indefinite articles must take the -en ending.',
          correctForm: 'Ich habe einen Hund.'
        }
      ],
      examples: [
        { german: 'Ich kaufe den Apfel.', english: 'I am buying the apple.', breakdown: 'masculine: der → den' },
        { german: 'Ich sehe eine Katze.', english: 'I see a cat.', breakdown: 'feminine eine — unchanged' },
        { german: 'Er liest das Buch.', english: 'He is reading the book.', breakdown: 'neuter das — unchanged' },
        { german: 'Wir brauchen einen Computer.', english: 'We need a computer.', breakdown: 'masculine: ein → einen' }
      ],
      comparisons: [
        {
          concept: 'Masculine shifts',
          explanation: 'It is a huge relief to learn that 75% of accusative forms are exactly the same as nominative!'
        }
      ],
      quickSummary: [
        'der -> den',
        'ein -> einen',
        'die, das, die stay the SAME.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which gender changes its article in the accusative case?',
          answer: 'Masculine',
          explanation: 'Feminine, neuter, and plural do not change.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ich kaufe ___ Kaffee." (der Kaffee)',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanation: 'Kaffee is masculine. As direct object in accusative, der changes to den.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir haben ___ Wohnung. (eine Wohnung — feminine)',
          answer: 'eine',
          explanation: 'Wohnung is feminine. Feminine accusative article is eine — unchanged from nominative.'
        }
      ]
    },
    reviewCards: [
      { front: 'Accusative masculine definite article', back: 'den' },
      { front: 'Accusative masculine indefinite article', back: 'einen' }
    ]
  },
  {
    id: 'a1-dative-case-intro',
    level: 'A1',
    category: 'Cases',
    title: 'Dative Case Introduction',
    shortDescription: 'The indirect object in simple sentences.',
    whyItMatters: 'Needed to say who you are giving something to or doing something for.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['cases', 'dative'],
    lesson: {
      overview: 'The dative case marks the indirect object — the receiver of the direct object.',
      coreRule: 'The dative case answers "to whom?" or "for whom?"',
      detailedExplanation: [
        'The dative marks the recipient or beneficiary of an action.',
        'If I give a book (direct object) to a man (indirect object), the man is in the dative case.',
        'Dative is also required after certain dative prepositions (mit, von, zu) and certain verbs (helfen, danken, gefallen).'
      ],
      memoryTips: [
        'Think of the "D" in Dative as "Destination" of the object.'
      ],
      commonMistakes: [
        {
          mistake: 'Using accusative for indirect objects.',
          whyWrong: 'Recipients need dative.',
          correctForm: 'Ich gebe dem Mann das Buch. (not den Mann)'
        }
      ],
      examples: [
        { german: 'Ich gebe dem Kind einen Apfel.', english: 'I give the child an apple.', breakdown: 'Kind is the indirect object (Dative).' },
        { german: 'Wir helfen der Frau.', english: 'We are helping the woman.', breakdown: 'helfen requires Dative.' }
      ],
      comparisons: [
        {
          concept: 'To whom',
          explanation: 'English: "Give the dog a bone." "dog" is the indirect object. In German, "dem Hund" marks this explicitly.'
        }
      ],
      quickSummary: [
        'Dative = Indirect Object.',
        'To whom or for whom.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What question does the dative case answer?',
          answer: 'To whom or for whom?',
          explanation: 'It marks the recipient.'
        }
      ],
      multipleChoice: [
        {
          question: 'In "Ich zeige dem Lehrer mein Bild", what is the indirect object?',
          options: ['Ich', 'dem Lehrer', 'mein Bild'],
          correctIndex: 1,
          explanation: 'The teacher is receiving the action of showing, so he is the indirect object (dative).'
        }
      ]
    },
    reviewCards: [
      { front: 'What case is the indirect object?', back: 'Dative' }
    ]
  },
  {
    id: 'a1-dative-articles',
    level: 'A1',
    category: 'Cases',
    title: 'Common Dative Articles',
    shortDescription: 'dem / der / dem, einem / einer / einem.',
    whyItMatters: 'Without these, you cannot form correct sentences with dative verbs or prepositions.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['a1-dative-case-intro'],
    tags: ['cases', 'articles', 'dative'],
    lesson: {
      overview: 'Unlike Accusative, the Dative case changes EVERY article.',
      coreRule: 'Masculine = dem, Neuter = dem, Feminine = der, Plural = den (+n on the noun).',
      detailedExplanation: [
        'Masculine & Neuter change to "dem" / "einem".',
        'Feminine changes to "der" / "einer". (Yes, feminine dative looks exactly like masculine nominative — this takes practice).',
        'Plural changes to "den", AND you must add an "-n" to the end of the plural noun (if it doesn\'t already end in -n or -s).'
      ],
      memoryTips: [
        'Masculine/Neuter share an "M" (deM, eineM). Feminine gets an "R" (deR, eineR).'
      ],
      commonMistakes: [
        {
          mistake: 'Using accusative den instead of dative dem for masculine indirect objects.',
          whyWrong: 'Den is direct object, dem is indirect object.',
          correctForm: 'Ich helfe dem Mann.'
        },
        {
          mistake: 'Mixing up der (feminine dative) with der (masculine nominative).',
          whyWrong: 'Context tells you. "Mit der Frau" = with the woman (dative).',
          correctForm: 'Ich spreche mit der Frau.'
        }
      ],
      examples: [
        { german: 'Ich helfe dem Bruder.', english: 'I help the brother.', breakdown: 'masculine: der → dem' },
        { german: 'Das Auto gehört der Frau.', english: 'The car belongs to the woman.', breakdown: 'feminine: die → der' },
        { german: 'Ich spiele mit dem Kind.', english: 'I play with the child.', breakdown: 'neuter: das → dem' },
        { german: 'Er spricht mit den Kindern.', english: 'He speaks with the children.', breakdown: 'plural: die → den + n on Kinder' }
      ],
      comparisons: [
        {
          concept: 'The Dative "M"',
          explanation: 'deM and eineM are the strong signals for masculine and neuter dative.'
        }
      ],
      quickSummary: [
        'der / das -> dem',
        'die (fem) -> der',
        'die (pl) -> den + n on noun'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the feminine dative definite article?',
          answer: 'der',
          explanation: 'die becomes der in the dative.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ich helfe ___ Bruder." (masculine dative)',
          options: ['mein', 'meinen', 'meinem'],
          correctIndex: 2,
          explanation: 'helfen takes dative. Masculine dative possessive article = meinem.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das Buch gehört ___ Lehrerin. (der Lehrerin — feminine dative)',
          answer: 'der',
          explanation: 'Feminine dative definite article = der.'
        }
      ]
    },
    reviewCards: [
      { front: 'Dative definite article (masculine/neuter)', back: 'dem' },
      { front: 'Dative definite article (feminine)', back: 'der' },
      { front: 'Dative definite article (plural)', back: 'den + n' }
    ]
  },
  {
    id: 'a1-personal-pronouns-accusative',
    level: 'A1',
    category: 'Cases',
    title: 'Personal Pronouns in Accusative',
    shortDescription: 'mich, dich, ihn, sie, es, uns, euch, sie, Sie.',
    whyItMatters: 'Used constantly (e.g., "Ich liebe dich", "Er sieht mich").',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['pronouns', 'cases', 'accusative'],
    lesson: {
      overview: 'When a pronoun is the direct object, it must be in the accusative form.',
      coreRule: 'ich → mich, du → dich, er → ihn. The rest mostly stay the same.',
      detailedExplanation: [
        'Nominative: ich, du, er, sie, es, wir, ihr, sie, Sie.',
        'Accusative: mich, dich, ihn, sie, es, uns, euch, sie, Sie.',
        'Notice that ONLY ich, du, er, wir, and ihr change! sie and es stay exactly the same.'
      ],
      memoryTips: [
        'Think of "mich" and "dich" as rhymes. "er" becomes "ihn" (just like der -> den, ending in n).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich liebe du".',
          whyWrong: '"du" is a subject pronoun. You need the object pronoun "dich".',
          correctForm: 'Ich liebe dich.'
        },
        {
          mistake: 'Using "ihm" instead of "ihn" for the direct object.',
          whyWrong: '"ihm" is dative. "ihn" is accusative.',
          correctForm: 'Ich sehe ihn.'
        }
      ],
      examples: [
        { german: 'Siehst du mich?', english: 'Do you see me?', breakdown: 'mich = me' },
        { german: 'Ich liebe dich.', english: 'I love you.', breakdown: 'dich = you (acc)' },
        { german: 'Wir rufen ihn an.', english: 'We are calling him.', breakdown: 'ihn = him' },
        { german: 'Der Hund beißt uns.', english: 'The dog bites us.', breakdown: 'uns = us' }
      ],
      comparisons: [
        {
          concept: 'I/Me, He/Him',
          explanation: 'English: I -> me, He -> him, We -> us. German: ich -> mich, er -> ihn, wir -> uns.'
        }
      ],
      quickSummary: [
        'ich -> mich',
        'du -> dich',
        'er -> ihn',
        'wir -> uns',
        'ihr -> euch',
        'sie/es -> sie/es (no change)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the accusative form of "er"?',
          answer: 'ihn',
          explanation: 'Just like der -> den, er -> ihn.'
        }
      ],
      multipleChoice: [
        {
          question: '"Kommst du ohne ___?" (without me)',
          options: ['ich', 'mir', 'mich'],
          correctIndex: 2,
          explanation: 'ohne always takes accusative. Accusative of ich is mich.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich frage ___. (you - informal singular)',
          answer: 'dich',
          explanation: 'fragen takes accusative. du -> dich.'
        }
      ]
    },
    reviewCards: [
      { front: 'Accusative of ich', back: 'mich' },
      { front: 'Accusative of du', back: 'dich' },
      { front: 'Accusative of er', back: 'ihn' }
    ]
  },
  {
    id: 'a1-personal-pronouns-dative',
    level: 'A1',
    category: 'Cases',
    title: 'Personal Pronouns in Dative',
    shortDescription: 'mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.',
    whyItMatters: 'Essential for phrases like "Wie geht es dir?" and "Ich helfe dir".',
    difficulty: 'hard',
    estimatedMinutes: 15,
    tags: ['pronouns', 'cases', 'dative'],
    lesson: {
      overview: 'When a pronoun is the indirect object, it must be in the dative form.',
      coreRule: 'ich → mir, du → dir, er/es → ihm, sie → ihr.',
      detailedExplanation: [
        'Dative Pronouns: mir (me), dir (you), ihm (him/it), ihr (her), uns (us), euch (you all), ihnen/Ihnen (them/You formal).',
        'Used when doing something FOR or TO someone.',
        'Used after dative verbs (helfen, danken, gefallen) and dative prepositions (mit, von, zu).'
      ],
      memoryTips: [
        'mir and dir rhyme. ihm and ihm (masc/neuter) match the "M" in "dem".'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich helfe dich".',
          whyWrong: 'helfen requires dative. "dich" is accusative.',
          correctForm: 'Ich helfe dir.'
        },
        {
          mistake: 'Saying "Wie geht es du?"',
          whyWrong: 'The phrase requires dative.',
          correctForm: 'Wie geht es dir?'
        }
      ],
      examples: [
        { german: 'Kommst du mit mir?', english: 'Are you coming with me?', breakdown: 'mit takes dative (mir).' },
        { german: 'Wie geht es dir?', english: 'How are you?', breakdown: 'lit: How goes it to you (dative).' },
        { german: 'Ich helfe ihm.', english: 'I am helping him.', breakdown: 'helfen takes dative (ihm).' },
        { german: 'Das Buch gehört ihr.', english: 'The book belongs to her.', breakdown: 'gehören takes dative (ihr).' }
      ],
      comparisons: [
        {
          concept: 'Me vs To me',
          explanation: 'English often just says "me" for both. German says "mich" (direct object) vs "mir" (indirect object / to me).'
        }
      ],
      quickSummary: [
        'ich -> mir',
        'du -> dir',
        'er/es -> ihm',
        'sie (she) -> ihr',
        'wir/ihr -> uns/euch',
        'sie/Sie -> ihnen/Ihnen'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the dative form of "ich"?',
          answer: 'mir',
          explanation: 'ich -> mir in the dative.'
        }
      ],
      multipleChoice: [
        {
          question: '"Das Geschenk ist von ___." (from him)',
          options: ['er', 'ihn', 'ihm'],
          correctIndex: 2,
          explanation: 'von always takes dative. Dative of er is ihm.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich danke ___. (you - formal)',
          answer: 'Ihnen',
          explanation: 'danken takes dative. Sie -> Ihnen (capitalized).'
        }
      ]
    },
    reviewCards: [
      { front: 'Dative of ich', back: 'mir' },
      { front: 'Dative of du', back: 'dir' },
      { front: 'Dative of er/es', back: 'ihm' },
      { front: 'Dative of sie (she)', back: 'ihr' }
    ]
  }
];
