import { GrammarTopic } from '../../../types/grammar';

export const a1TimeAndTense: GrammarTopic[] = [
  {
    id: 'a1-present-for-future',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Present Tense for Future Meaning',
    shortDescription: 'Using the present tense with time words to talk about the future.',
    whyItMatters: 'Germans rarely use future tense; they just use present tense + tomorrow.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['tense', 'future'],
    lesson: {
      overview: 'In German, you do not need a special "will" tense to talk about the future.',
      coreRule: 'Use the regular present tense and just add a future time word (morgen, nächste Woche).',
      detailedExplanation: [
        'While German has a future tense (werden + infinitive), it is rarely used in everyday conversation for plans.',
        'Instead, Germans use the present tense. The context or a time word makes it clear you are talking about the future.',
        'This is identical to saying "I am flying to Berlin tomorrow" in English, but German does it for almost all future actions.'
      ],
      memoryTips: [
        'Present Tense + Time Word = Future.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "will" to mean the future.',
          whyWrong: '"will" in German comes from "wollen" and means "want to", not future intent.',
          correctForm: 'Ich gehe morgen ins Kino. (I will go to the cinema tomorrow.)'
        },
        {
          mistake: 'Overusing "werden" (future tense auxiliary).',
          whyWrong: 'It sounds overly dramatic or formal for simple plans.',
          correctForm: 'Wir essen später. (not Wir werden später essen.)'
        }
      ],
      examples: [
        { german: 'Ich fahre morgen nach Berlin.', english: 'I am travelling to Berlin tomorrow.', breakdown: 'fahre (present) + morgen (time)' },
        { german: 'Der Zug kommt gleich.', english: 'The train is coming shortly.', breakdown: 'kommt (present) + gleich (time)' },
        { german: 'Wir sehen uns nächste Woche.', english: 'We will see each other next week.', breakdown: 'sehen (present) + nächste Woche (time)' }
      ],
      comparisons: [
        {
          concept: 'No "Will"',
          explanation: 'English: "I WILL call you tomorrow." German: "I call you tomorrow." (Ich rufe dich morgen an.)'
        }
      ],
      quickSummary: [
        'Don\'t use "werden" for simple plans.',
        'Just use the present tense.',
        'Add a word like "morgen" or "später".'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do Germans usually talk about future plans?',
          answer: 'By using the present tense with a time word.',
          explanation: 'The actual future tense is rarely used for daily plans.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "I will work tomorrow"?',
          options: ['Ich will morgen arbeiten.', 'Ich arbeite morgen.', 'Ich werde arbeiten morgen.'],
          correctIndex: 1,
          explanation: 'Present tense (arbeite) + time word (morgen) is the standard way.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir ___ heute Abend ins Restaurant. (go)',
          answer: 'gehen',
          explanation: 'Just use the present tense "gehen" to talk about tonight.'
        }
      ]
    },
    reviewCards: [
      { front: 'How to express the future easily?', back: 'Present tense + Time word (morgen, später)' }
    ]
  },
  {
    id: 'a1-time-expressions',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Time Expressions',
    shortDescription: 'heute, morgen, jetzt, später, am Montag, um 8 Uhr.',
    whyItMatters: 'Needed to make plans and schedule events.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['time', 'vocabulary'],
    lesson: {
      overview: 'Common time expressions are used to anchor when an action happens.',
      coreRule: 'Memorize the core words: jetzt (now), heute (today), morgen (tomorrow), gestern (yesterday).',
      detailedExplanation: [
        'Basic time adverbs: jetzt (now), gleich (shortly/in a moment), später (later), heute (today), morgen (tomorrow), übermorgen (day after tomorrow), gestern (yesterday).',
        'Prepositions with time: "um" is for clock time (um 8 Uhr). "am" is for days/parts of days (am Montag, am Morgen).',
        'Note: "morgen" (lowercase) means tomorrow. "der Morgen" (capitalized noun) means morning. "morgen Morgen" is awkward, so we say "morgen früh" for tomorrow morning.'
      ],
      memoryTips: [
        'um = clock (um drei Uhr). am = days (am Montag).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "an 8 Uhr".',
          whyWrong: '"an" (am) is for days. "um" is for specific clock times.',
          correctForm: 'um 8 Uhr'
        },
        {
          mistake: 'Saying "morgen Morgen".',
          whyWrong: 'It sounds silly. Germans say "morgen früh" (tomorrow early).',
          correctForm: 'Ich komme morgen früh.'
        }
      ],
      examples: [
        { german: 'Ich habe jetzt keine Zeit.', english: 'I have no time now.' },
        { german: 'Wir treffen uns am Freitag.', english: 'We are meeting on Friday.' },
        { german: 'Der Kurs beginnt um 9 Uhr.', english: 'The course starts at 9 o\'clock.' },
        { german: 'Gestern war das Wetter schön.', english: 'Yesterday the weather was nice.' }
      ],
      comparisons: [
        {
          concept: 'In vs At vs On',
          explanation: 'English: AT 8 o clock, ON Monday, IN the morning. German: UM 8 Uhr, AM Montag, AM Morgen.'
        }
      ],
      quickSummary: [
        'jetzt = now, heute = today, morgen = tomorrow',
        'um + clock time',
        'am + days / parts of day'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which preposition do you use for clock times (e.g., 5 o\'clock)?',
          answer: 'um',
          explanation: 'um is used for specific times on the clock.'
        }
      ],
      multipleChoice: [
        {
          question: '"Wir sehen uns ___ Wochenende." (on the weekend)',
          options: ['um', 'am', 'im'],
          correctIndex: 1,
          explanation: '"am" is used for days and the weekend (am Wochenende).'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich gehe ___ ins Bett. (later)',
          answer: 'später',
          explanation: 'später means later.'
        }
      ]
    },
    reviewCards: [
      { front: 'At 8 o\'clock', back: 'Um 8 Uhr' },
      { front: 'On Monday', back: 'Am Montag' },
      { front: 'Tomorrow morning', back: 'Morgen früh' }
    ]
  },
  {
    id: 'a1-perfekt-intro',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Basic Perfekt Introduction',
    shortDescription: 'The spoken past tense.',
    whyItMatters: 'The main way Germans talk about the past in everyday life.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['tense', 'past', 'perfekt'],
    lesson: {
      overview: 'The Perfekt is the primary tense used for talking about the past in spoken German.',
      coreRule: 'It requires two parts: a helper verb (haben or sein) + a Past Participle (ge-...-t / -en) at the end.',
      detailedExplanation: [
        'Unlike English, which uses the simple past ("I worked") for speaking, German prefers the Perfekt ("I have worked" = Ich habe gearbeitet).',
        'You conjugate the helper verb (haben or sein) in position 2.',
        'The main action is turned into a Past Participle and goes to the VERY END of the sentence, creating a bracket.',
        'This is the most important tense to master for daily conversation.'
      ],
      memoryTips: [
        'Helper verb in Pos 2. Action verb at the End. It forms a bracket around the rest of the sentence.'
      ],
      commonMistakes: [
        {
          mistake: 'Using the simple past (Präteritum) too much in speaking.',
          whyWrong: 'Saying "Ich kaufte ein Brot" sounds like a fairy tale. You should say "Ich habe ein Brot gekauft".',
          correctForm: 'Ich habe gearbeitet.'
        },
        {
          mistake: 'Putting the participle next to the helper verb.',
          whyWrong: 'The participle MUST go to the absolute end.',
          correctForm: 'Ich habe gestern den ganzen Tag gearbeitet.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern Pizza gegessen.', english: 'I ate pizza yesterday.', breakdown: 'habe (pos 2) ... gegessen (end)' },
        { german: 'Wir sind nach Berlin gefahren.', english: 'We travelled to Berlin.', breakdown: 'sind (pos 2) ... gefahren (end)' },
        { german: 'Was hast du gemacht?', english: 'What did you do?', breakdown: 'hast (pos 2) ... gemacht (end)' }
      ],
      comparisons: [
        {
          concept: 'I did vs I have done',
          explanation: 'English distinguishes between "I ate" (finished) and "I have eaten" (recent). German uses "Ich habe gegessen" for both in conversation.'
        }
      ],
      quickSummary: [
        'Perfekt = spoken past tense.',
        'Uses "haben" or "sein" as a helper.',
        'Main verb goes to the end as a Participle (usually ge-).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does the main verb (past participle) go in a Perfekt sentence?',
          answer: 'At the very end.',
          explanation: 'It creates a sentence bracket with the helper verb.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the natural spoken way to say "I learned German"?',
          options: ['Ich lernte Deutsch.', 'Ich habe Deutsch gelernt.', 'Ich Deutsch gelernt habe.'],
          correctIndex: 1,
          explanation: '"Ich habe Deutsch gelernt" uses the Perfekt and puts the participle at the end.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'gespielt / hat / Er / Fußball',
          correctAnswer: 'Er hat Fußball gespielt',
          explanation: 'Helper (hat) in pos 2, Participle (gespielt) at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'What tense is used most for speaking about the past?', back: 'Das Perfekt' }
    ]
  },
  {
    id: 'a1-perfekt-haben',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Perfekt with haben',
    shortDescription: 'Using "haben" + past participle for most actions.',
    whyItMatters: 'Covers 80% of all past tense statements.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    prerequisites: ['a1-perfekt-intro'],
    tags: ['tense', 'past', 'perfekt'],
    lesson: {
      overview: 'Most verbs use "haben" as their helper verb in the Perfekt tense.',
      coreRule: 'If an action takes a direct object, or does NOT involve moving from A to B, use haben.',
      detailedExplanation: [
        'About 80% of German verbs form their past tense with "haben".',
        'Conjugate "haben" in position 2: ich habe, du hast, er hat, wir haben, ihr habt, sie haben.',
        'Place the past participle (e.g., gemacht, gekauft, gelesen) at the end.',
        'Verbs that take an accusative object (transitive verbs) ALWAYS take haben (e.g., I bought a car -> Ich habe ein Auto gekauft).'
      ],
      memoryTips: [
        'Default to "haben". Only change to "sein" if the verb implies travel or a change of state.'
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to conjugate "haben".',
          whyWrong: '"haben" must match the subject.',
          correctForm: 'Wir haben gespielt. (not Wir haben gespielt -> wait, that is correct. I mean "Er haben gespielt" is wrong. It must be Er hat gespielt.)'
        }
      ],
      examples: [
        { german: 'Ich habe das Buch gelesen.', english: 'I read the book.', breakdown: 'haben + gelesen' },
        { german: 'Sie hat gestern viel gearbeitet.', english: 'She worked a lot yesterday.', breakdown: 'haben + gearbeitet' },
        { german: 'Wir haben einen Film geschaut.', english: 'We watched a film.', breakdown: 'haben + geschaut' },
        { german: 'Hast du den Chef gefragt?', english: 'Did you ask the boss?', breakdown: 'hast (pos 1 for question) + gefragt (end)' }
      ],
      comparisons: [
        {
          concept: 'Direct Objects force Haben',
          explanation: 'If you can say "I [verb] IT", it takes haben. I bought IT -> Ich habe gekauft.'
        }
      ],
      quickSummary: [
        'Most verbs use haben.',
        'All verbs that take a direct object use haben.',
        'Conjugate haben (pos 2), Participle (end).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Do verbs with a direct object use haben or sein?',
          answer: 'haben',
          explanation: 'Transitive verbs always use haben.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct?',
          options: ['Wir sind ein Auto gekauft.', 'Wir haben ein Auto gekauft.', 'Wir haben gekauft ein Auto.'],
          correctIndex: 1,
          explanation: 'kaufen takes haben, and the participle goes to the end.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Er ___ gestern viel gelernt.',
          answer: 'hat',
          explanation: 'Third person singular of haben.'
        }
      ]
    },
    reviewCards: [
      { front: 'Helper verb for "machen" (to make)?', back: 'haben' },
      { front: 'Helper verb for "essen" (to eat)?', back: 'haben' }
    ]
  },
  {
    id: 'a1-perfekt-sein',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Perfekt with sein',
    shortDescription: 'Using "sein" + past participle for motion and state change.',
    whyItMatters: 'Crucial for common verbs like gehen, fahren, kommen, bleiben.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    prerequisites: ['a1-perfekt-intro'],
    tags: ['tense', 'past', 'perfekt'],
    lesson: {
      overview: 'A specific group of verbs uses "sein" (to be) instead of "haben" as the helper verb.',
      coreRule: 'Use sein for verbs of MOTION (A to B) and CHANGE OF STATE.',
      detailedExplanation: [
        'You use conjugated "sein" (bin, bist, ist, sind, seid, sind) in position 2.',
        'Motion verbs: gehen (walk/go), fahren (drive), fliegen (fly), kommen (come), laufen (run).',
        'Change of state verbs: aufwachen (wake up), einschlafen (fall asleep), sterben (die), werden (become).',
        'Exceptions (Memorize these!): bleiben (to stay) and sein (to be) ALSO use sein, even though they imply no motion!'
      ],
      memoryTips: [
        'If you are moving your body from point A to point B, or your state of being is changing, use "sein".'
      ],
      commonMistakes: [
        {
          mistake: 'Using haben with gehen or fahren.',
          whyWrong: 'Motion verbs must use sein.',
          correctForm: 'Ich bin nach Hause gegangen. (not Ich habe gegangen)'
        },
        {
          mistake: 'Thinking "bleiben" (stay) uses haben because it means not moving.',
          whyWrong: 'bleiben is a famous exception. It takes sein.',
          correctForm: 'Wir sind zu Hause geblieben.'
        }
      ],
      examples: [
        { german: 'Ich bin in die Stadt gefahren.', english: 'I drove to the city.', breakdown: 'sein + gefahren (motion)' },
        { german: 'Er ist früh aufgewacht.', english: 'He woke up early.', breakdown: 'sein + aufgewacht (change of state)' },
        { german: 'Wir sind zu spät gekommen.', english: 'We arrived too late.', breakdown: 'sein + gekommen (motion)' },
        { german: 'Bist du gestern zu Hause geblieben?', english: 'Did you stay home yesterday?', breakdown: 'sein + geblieben (exception)' }
      ],
      comparisons: [
        {
          concept: 'I am gone',
          explanation: 'In English, we say "I have gone". In German, you say "I am gone" (Ich bin gegangen) because going involves movement.'
        }
      ],
      quickSummary: [
        'Use sein for:',
        '1. Motion (A to B: gehen, fahren)',
        '2. Change of state (aufwachen, sterben)',
        '3. Exceptions (bleiben, sein, passieren)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does "gehen" take haben or sein in the Perfekt?',
          answer: 'sein',
          explanation: 'It is a verb of motion.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahren.', 'Ich bin nach Berlin gefahrt.'],
          correctIndex: 1,
          explanation: 'fahren takes sein (bin) and the irregular participle gefahren.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir ___ gestern zu Hause geblieben. (stayed)',
          answer: 'sind',
          explanation: 'bleiben is an exception that takes sein.'
        }
      ]
    },
    reviewCards: [
      { front: 'Helper verb for "gehen"?', back: 'sein' },
      { front: 'Helper verb for "bleiben"?', back: 'sein' }
    ]
  },
  {
    id: 'a1-past-participle-basics',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Past Participle Basics',
    shortDescription: 'Regular (ge-...-t) and irregular forms.',
    whyItMatters: 'You cannot form the Perfekt without knowing how to make the participle.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['tense', 'past', 'participles'],
    lesson: {
      overview: 'To form the past tense, you must change the main verb into its Past Participle (Partizip II).',
      coreRule: 'Regular verbs: ge + stem + t. Irregular verbs: ge + [changed stem] + en.',
      detailedExplanation: [
        'Regular (Weak) Verbs: Add "ge-" to the front, and "-t" to the end of the stem. (machen -> ge-mach-t -> gemacht).',
        'Irregular (Strong) Verbs: Add "ge-", but the ending is "-en", and the vowel often changes. (sehen -> ge-seh-en -> gesehen, trinken -> ge-trunk-en -> getrunken). You just have to memorize these.',
        'Verbs ending in -ieren (studieren, telefonieren): No "ge-", just add "-t". (studiert).',
        'Inseparable prefix verbs (be-, er-, ver-): No "ge-". (besuchen -> besucht, verstehen -> verstanden).'
      ],
      memoryTips: [
        'Most words start with "ge-". If a verb starts with be-, er-, ver-, or ends in -ieren, drop the "ge-".'
      ],
      commonMistakes: [
        {
          mistake: 'Adding "ge-" to verbs with inseparable prefixes.',
          whyWrong: 'Verbs starting with be, emp, ent, er, ge, miss, ver, zer never get a "ge-".',
          correctForm: 'Ich habe das verstanden. (not geverstanden)'
        },
        {
          mistake: 'Applying regular "-t" endings to irregular verbs.',
          whyWrong: 'Irregular verbs end in "-en" and often change vowels.',
          correctForm: 'getrunken (not getrinkt)'
        }
      ],
      examples: [
        { german: 'machen -> gemacht', english: 'made/done', breakdown: 'Regular: ge + mach + t' },
        { german: 'trinken -> getrunken', english: 'drunk', breakdown: 'Irregular: ge + trunk + en' },
        { german: 'studieren -> studiert', english: 'studied', breakdown: '-ieren verb: no ge-, add t' },
        { german: 'besuchen -> besucht', english: 'visited', breakdown: 'inseparable prefix be-: no ge-, add t' }
      ],
      comparisons: [
        {
          concept: 'Irregular Verbs',
          explanation: 'Just like English (drink -> drunk, NOT drinked), German has strong verbs that change vowels and don\'t take the standard ending.'
        }
      ],
      quickSummary: [
        'Regular: ge- ... -t (gemacht)',
        'Irregular: ge- ... -en (gesehen)',
        '-ieren verbs: no ge- (studiert)',
        'be-/er-/ver- verbs: no ge- (besucht)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the past participle of a regular verb like "lernen"?',
          answer: 'gelernt',
          explanation: 'ge + lern + t.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the correct participle for "studieren"?',
          options: ['gestudiert', 'studieren', 'studiert'],
          correctIndex: 2,
          explanation: '-ieren verbs do not take the ge- prefix.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe das nicht ___. (verstehen - irregular)',
          answer: 'verstanden',
          explanation: 'verstehen is irregular (verstanden) and has an inseparable prefix (ver-), so no ge-.'
        }
      ]
    },
    reviewCards: [
      { front: 'Participle of machen', back: 'gemacht' },
      { front: 'Participle of trinken', back: 'getrunken' },
      { front: 'Participle of studieren', back: 'studiert' }
    ]
  },
  {
    id: 'a1-spoken-vs-written-past',
    level: 'A1',
    category: 'Time & Tense',
    title: 'Spoken vs Written Past',
    shortDescription: 'Why we use Perfekt instead of Präteritum in speaking.',
    whyItMatters: 'Saves you from sounding like a book when you speak.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['tense', 'culture'],
    lesson: {
      overview: 'German has two main past tenses, but they are used in different contexts.',
      coreRule: 'Use Perfekt for speaking and casual writing. Use Präteritum for formal writing (books, news).',
      detailedExplanation: [
        'The Perfekt (Ich habe gemacht) is used in conversation, texts to friends, and emails.',
        'The Präteritum (Ich machte) is the narrative past. It is used in novels, fairy tales, and newspaper articles.',
        'If you speak in Präteritum ("Ich kaufte ein Brot"), you sound very formal or robotic.',
        'EXCEPTION: The verbs "sein" (to be) and "haben" (to have), as well as modal verbs, are very commonly used in Präteritum even in speaking ("Ich war" instead of "Ich bin gewesen", "Ich hatte" instead of "Ich habe gehabt").'
      ],
      memoryTips: [
        'For speaking: Use Perfekt for everything, except "war" (was) and "hatte" (had).'
      ],
      commonMistakes: [
        {
          mistake: 'Using Präteritum for normal verbs in conversation.',
          whyWrong: 'It sounds unnatural to native ears.',
          correctForm: 'Ich habe gestern Fußball gespielt. (Not: Ich spielte gestern Fußball.)'
        },
        {
          mistake: 'Using Perfekt for "sein" and "haben" excessively.',
          whyWrong: '"Ich bin gestern krank gewesen" is grammatically fine, but "Ich war gestern krank" is much more natural and preferred in speech.',
          correctForm: 'Ich war krank.'
        }
      ],
      examples: [
        { german: 'Ich habe das Buch gelesen.', english: 'I read the book. (Spoken/Casual)', breakdown: 'Perfekt tense.' },
        { german: 'Er las das Buch.', english: 'He read the book. (Written/Formal)', breakdown: 'Präteritum tense.' },
        { german: 'Ich war gestern müde.', english: 'I was tired yesterday. (Spoken/Natural)', breakdown: 'Präteritum of sein is preferred in speech.' },
        { german: 'Wir hatten keine Zeit.', english: 'We had no time. (Spoken/Natural)', breakdown: 'Präteritum of haben is preferred in speech.' }
      ],
      comparisons: [
        {
          concept: 'Two pasts',
          explanation: 'In English, we say "I ate" (simple past). In German, you must translate "I ate" as "I have eaten" (Ich habe gegessen) when talking to someone.'
        }
      ],
      quickSummary: [
        'Speaking = Perfekt (habe/sein + Participle).',
        'Books = Präteritum.',
        'Exception: Use "war" (was) and "hatte" (had) when speaking.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which past tense do you use when talking to a friend?',
          answer: 'Perfekt',
          explanation: 'Perfekt is the conversational past tense.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the most natural way to say "I was at home" in conversation?',
          options: ['Ich bin zu Hause gewesen.', 'Ich war zu Hause.', 'Ich zu Hause war.'],
          correctIndex: 1,
          explanation: '"war" (Präteritum of sein) is an exception and is highly preferred in spoken German over the Perfekt form.'
        }
      ]
    },
    reviewCards: [
      { front: 'Which past tense for speaking?', back: 'Perfekt (except war/hatte)' },
      { front: 'Which past tense for writing a book?', back: 'Präteritum' }
    ]
  }
];
