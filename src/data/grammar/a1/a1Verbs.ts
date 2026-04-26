import { GrammarTopic } from '../../../types/grammar';

export const a1Verbs: GrammarTopic[] = [
  {
    id: 'a1-regular-present-verbs',
    level: 'A1',
    category: 'Verbs',
    title: 'Regular Present Tense Verbs',
    shortDescription: 'Conjugating standard verbs (e.g., machen, lernen).',
    whyItMatters: 'The building block of almost all spoken German.',
    difficulty: 'easy',
    estimatedMinutes: 15,
    tags: ['verbs', 'present tense'],
    lesson: {
      overview: 'German verbs change their ending depending on who is doing the action.',
      coreRule: 'Drop the -en from the infinitive to get the stem. Then add: -e, -st, -t, -en, -t, -en.',
      detailedExplanation: [
        'Most German verbs end in -en (e.g., machen = to do/make).',
        'Remove the -en to get the verb stem (mach-).',
        'Add the personal ending: ich mache, du machst, er/sie/es macht, wir machen, ihr macht, sie/Sie machen.',
        'If the stem ends in -t or -d (like arbeiten), add an extra -e- before the -st and -t endings so you can pronounce it: du arbeitest, er arbeitet.'
      ],
      memoryTips: [
        'Chant the endings: e, st, t, en, t, en.'
      ],
      commonMistakes: [
        {
          mistake: 'Using the infinitive after "ich".',
          whyWrong: 'English says "I make", so learners sometimes say "Ich machen". You must conjugate to "Ich mache".',
          correctForm: 'Ich lerne Deutsch.'
        },
        {
          mistake: 'Forgetting the extra "e" in verbs like "arbeiten".',
          whyWrong: '"arbeitst" is impossible to say smoothly.',
          correctForm: 'Du arbeitest.'
        }
      ],
      examples: [
        { german: 'Ich lerne Deutsch.', english: 'I am learning German.', breakdown: 'lern + e' },
        { german: 'Du machst Pizza.', english: 'You are making pizza.', breakdown: 'mach + st' },
        { german: 'Er arbeitet heute.', english: 'He is working today.', breakdown: 'arbeit + e + t' },
        { german: 'Wir spielen Fußball.', english: 'We are playing football.', breakdown: 'spiel + en' }
      ],
      comparisons: [
        {
          concept: 'I am doing vs I do',
          explanation: 'German has no "-ing" continuous tense. "Ich mache" means both "I make" and "I am making".'
        }
      ],
      quickSummary: [
        'ich: -e',
        'du: -st',
        'er/sie/es: -t',
        'wir: -en',
        'ihr: -t',
        'sie/Sie: -en'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the ending for "du" with a regular verb?',
          answer: '-st',
          explanation: 'du always takes the -st ending.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct form: Er ___ in Berlin. (wohnen)',
          options: ['wohne', 'wohnt', 'wohnst'],
          correctIndex: 1,
          explanation: 'er takes the third-person singular ending -t: wohnt.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir ___ heute Pizza. (machen)',
          answer: 'machen',
          explanation: 'wir takes the -en ending, which looks exactly like the infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'Conjugate: ich (lernen)', back: 'lerne' },
      { front: 'Conjugate: du (machen)', back: 'machst' },
      { front: 'Conjugate: er (arbeiten)', back: 'arbeitet' }
    ]
  },
  {
    id: 'a1-irregular-present-verbs',
    level: 'A1',
    category: 'Verbs',
    title: 'Irregular/Stem-Changing Verbs in Present Tense',
    shortDescription: 'Vowel changes in du and er/sie/es forms (e.g., sprechen, sehen).',
    whyItMatters: 'Many of the most useful verbs (eat, sleep, see, speak) are irregular.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    tags: ['verbs', 'present tense'],
    lesson: {
      overview: 'Many common verbs change their stem vowel, but ONLY for "du" and "er/sie/es".',
      coreRule: 'The endings remain the same (-st, -t), but the vowel in the stem changes (e→i, e→ie, a→ä).',
      detailedExplanation: [
        'There are three main patterns for stem-vowel changes:',
        '1. e changes to i: sprechen → du sprichst, er spricht. (also: essen, geben, helfen)',
        '2. e changes to ie: sehen → du siehst, er sieht. (also: lesen)',
        '3. a changes to ä: fahren → du fährst, er fährt. (also: schlafen, tragen)',
        'Notice that "ich", "wir", "ihr", and "sie/Sie" remain completely regular!'
      ],
      memoryTips: [
        'When learning a new verb, always check its "du/er" form. (e.g., sprechen, spricht).'
      ],
      commonMistakes: [
        {
          mistake: 'Applying the vowel change to "ich" or "ihr".',
          whyWrong: 'The change ONLY happens in du and er/sie/es.',
          correctForm: 'Ich spreche (not spriche). Ihr fahrt (not fährt).'
        }
      ],
      examples: [
        { german: 'Er spricht sehr schnell.', english: 'He speaks very fast.', breakdown: 'sprechen: e -> i' },
        { german: 'Du siehst müde aus.', english: 'You look tired.', breakdown: 'sehen: e -> ie' },
        { german: 'Sie fährt mit dem Zug.', english: 'She travels by train.', breakdown: 'fahren: a -> ä' },
        { german: 'Ich lese, und du liest auch.', english: 'I read, and you read too.', breakdown: 'ich lese (regular) vs du liest (e->ie).' }
      ],
      comparisons: [
        {
          concept: 'The "He/She/It" exception',
          explanation: 'In English, "He" adds an -s (I run, He runs). In German, "He" adds a -t AND sometimes changes the vowel (Ich fahre, Er fährt).'
        }
      ],
      quickSummary: [
        'Endings stay normal.',
        'Stem vowel changes only for du, er, sie, es.',
        'e -> i (sprechen)',
        'e -> ie (sehen)',
        'a -> ä (fahren)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does the "ich" form have a vowel change?',
          answer: 'No',
          explanation: 'Only du and er/sie/es change their stem vowel.'
        }
      ],
      multipleChoice: [
        {
          question: '"du ___ heute in die Stadt." (fahren)',
          options: ['fahrst', 'fahrenst', 'fährst'],
          correctIndex: 2,
          explanation: 'fahren has an a → ä change in du form: du fährst.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Er ___ einen Apfel. (essen)',
          answer: 'isst',
          explanation: 'essen has an e -> i change for er. (ess+t = isst, one s is dropped).'
        }
      ]
    },
    reviewCards: [
      { front: 'Conjugate: er (sprechen)', back: 'spricht (e -> i)' },
      { front: 'Conjugate: du (sehen)', back: 'siehst (e -> ie)' },
      { front: 'Conjugate: sie [she] (fahren)', back: 'fährt (a -> ä)' }
    ]
  },
  {
    id: 'a1-sein-haben-werden',
    level: 'A1',
    category: 'Verbs',
    title: 'Important Verbs: sein, haben, werden',
    shortDescription: 'To be, to have, and to become.',
    whyItMatters: 'The most common verbs in the language, used as main verbs and helpers.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['verbs', 'important verbs'],
    lesson: {
      overview: 'These three verbs are highly irregular but absolutely essential.',
      coreRule: 'Memorize their forms entirely. They do not follow the standard rules.',
      detailedExplanation: [
        'sein (to be): ich bin, du bist, er ist, wir sind, ihr seid, sie sind.',
        'haben (to have): ich habe, du hast, er hat, wir haben, ihr habt, sie haben. (Note: hast and hat drop the "b").',
        'werden (to become/will): ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. (Note the vowel change and dropped "d" in du/er).'
      ],
      memoryTips: [
        'You use these words hundreds of times a day. Write out the "sein" table and tape it to your bathroom mirror.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ich ist" or "ich hat".',
          whyWrong: 'Mixing up the 3rd person and 1st person forms.',
          correctForm: 'Ich bin. Ich habe.'
        },
        {
          mistake: 'Using "sein" for age.',
          whyWrong: 'German uses "sein" for age (I am 20), just like English, but uses "haben" for hunger/thirst (I have hunger).',
          correctForm: 'Ich bin 20 Jahre alt. Ich habe Hunger.'
        }
      ],
      examples: [
        { german: 'Ich bin Lehrer.', english: 'I am a teacher.', breakdown: 'sein (identity/profession)' },
        { german: 'Du hast einen Hund.', english: 'You have a dog.', breakdown: 'haben (possession)' },
        { german: 'Es wird kalt.', english: 'It is getting cold.', breakdown: 'werden (change of state)' },
        { german: 'Seid ihr fertig?', english: 'Are you guys finished?', breakdown: 'ihr form of sein' }
      ],
      comparisons: [
        {
          concept: 'Haben for feelings',
          explanation: 'English: I am hungry / cold. German: I have hunger (Ich habe Hunger) / To me is cold (Mir ist kalt).'
        }
      ],
      quickSummary: [
        'sein = bin, bist, ist, sind, seid, sind',
        'haben = habe, hast, hat, haben, habt, haben',
        'werden = werde, wirst, wird, werden, werdet, werden'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which verb is used for "Ich ___ Hunger"?',
          answer: 'habe',
          explanation: 'In German, you HAVE hunger.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ihr ___ sehr nett." (You all are very nice.)',
          options: ['sind', 'seid', 'bist'],
          correctIndex: 1,
          explanation: 'The ihr (you all) form of sein is seid.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Er ___ ein neues Auto. (has)',
          answer: 'hat',
          explanation: 'Third-person singular of haben is hat.'
        }
      ]
    },
    reviewCards: [
      { front: 'Conjugate: ich (sein)', back: 'bin' },
      { front: 'Conjugate: du (haben)', back: 'hast' },
      { front: 'Conjugate: er (werden)', back: 'wird' }
    ]
  },
  {
    id: 'a1-separable-verbs',
    level: 'A1',
    category: 'Verbs',
    title: 'Separable Verbs',
    shortDescription: 'Verbs with prefixes that split off (e.g., aufstehen, anrufen).',
    whyItMatters: 'Extremely common for daily routines.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    tags: ['verbs', 'prefixes'],
    lesson: {
      overview: 'Separable verbs split in two: the core verb stays in position 2, and the prefix flies to the very end of the sentence.',
      coreRule: 'Subject + Core Verb + [Rest of sentence] + Prefix.',
      detailedExplanation: [
        'Prefixes like auf-, an-, aus-, ein-, mit-, vor-, zurück- attach to verbs to change their meaning (e.g., rufen = to call, anrufen = to phone).',
        'In a main clause, you conjugate the core verb normally (position 2).',
        'You detach the prefix and move it to the very end of the clause.',
        'With modal verbs (like können or müssen), the verb does NOT separate, but goes to the end as a full infinitive.'
      ],
      memoryTips: [
        'Think of the prefix as a heavy package the verb drops off at the end of the sentence.'
      ],
      commonMistakes: [
        {
          mistake: 'Keeping the prefix attached.',
          whyWrong: 'In a standard main clause, they MUST split.',
          correctForm: 'Ich stehe auf. (not Ich aufstehe)'
        },
        {
          mistake: 'Moving the prefix to the middle.',
          whyWrong: 'It must go to the VERY end.',
          correctForm: 'Ich kaufe im Supermarkt ein.'
        }
      ],
      examples: [
        { german: 'Ich stehe um 7 Uhr auf.', english: 'I get up at 7 o\'clock.', breakdown: 'aufstehen (to get up)' },
        { german: 'Sie räumen ihr Zimmer auf.', english: 'They tidy up their room.', breakdown: 'aufräumen (to tidy up)' },
        { german: 'Rufst du mich an?', english: 'Are you calling me?', breakdown: 'anrufen (to call by phone)' },
        { german: 'Ich muss früh aufstehen.', english: 'I have to get up early.', breakdown: 'With a modal (muss), it does not split!' }
      ],
      comparisons: [
        {
          concept: 'Phrasal Verbs',
          explanation: 'English: "I wake UP." German: "I wake [at 7 o clock in the morning] UP." The "up" waits until the very end.'
        }
      ],
      quickSummary: [
        'Identify the prefix (auf, an, ein, mit...)',
        'Put the conjugated verb in position 2.',
        'Put the prefix at the absolute end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does the prefix go in a main clause?',
          answer: 'The very end of the sentence',
          explanation: 'The prefix detaches and moves to the last position.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct for "ausmachen" (to turn off)?',
          options: ['Er macht aus das Licht.', 'Er macht das Licht aus.', 'Er ausmacht das Licht.'],
          correctIndex: 1,
          explanation: 'The prefix aus moves to the END of the clause.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir laden viele Freunde ___. (einladen)',
          answer: 'ein',
          explanation: 'einladen splits. "laden" goes to position 2, "ein" goes to the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Make a sentence: ich / anrufen / dich', back: 'Ich rufe dich an.' },
      { front: 'Make a sentence: wir / einkaufen / heute', back: 'Wir kaufen heute ein.' }
    ]
  },
  {
    id: 'a1-modal-verbs-basics',
    level: 'A1',
    category: 'Verbs',
    title: 'Modal Verbs Basics',
    shortDescription: 'können, müssen, wollen, dürfen, sollen, mögen.',
    whyItMatters: 'Allows you to express ability, obligation, desire, and permission.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    tags: ['verbs', 'modals'],
    lesson: {
      overview: 'Modal verbs express how you feel about an action (can, must, want to). They require a second verb in the infinitive at the end of the sentence.',
      coreRule: 'Modal verb is conjugated in position 2. Main verb stays in infinitive at the very end.',
      detailedExplanation: [
        'The 6 modals are: können (can), müssen (must), wollen (want), dürfen (may/allowed to), sollen (should/supposed to), mögen (like).',
        'All modals are irregular in the singular (ich, du, er/sie/es). The "ich" and "er/sie/es" forms are ALWAYS identical and have NO ending.',
        'Example können: ich kann, du kannst, er kann (notice: ich kann, NOT ich kanne).'
      ],
      memoryTips: [
        'The "ich" and "er/sie/es" forms are twins. They look exactly the same and have no -e or -t ending.'
      ],
      commonMistakes: [
        {
          mistake: 'Conjugating the main verb.',
          whyWrong: 'The modal verb does the work. The main verb must be the raw infinitive.',
          correctForm: 'Ich kann gut schwimmen. (not schwimme)'
        },
        {
          mistake: 'Putting the infinitive next to the modal.',
          whyWrong: 'It must go to the VERY end of the sentence.',
          correctForm: 'Ich will morgen nach Berlin fahren.'
        }
      ],
      examples: [
        { german: 'Ich kann gut schwimmen.', english: 'I can swim well.', breakdown: 'kann (pos 2) + schwimmen (end)' },
        { german: 'Du musst das Zimmer aufräumen.', english: 'You must tidy the room.', breakdown: 'musst (pos 2) + aufräumen (end)' },
        { german: 'Darf ich hier parken?', english: 'May I park here?', breakdown: 'darf (pos 1, question) + parken (end)' },
        { german: 'Er will Arzt werden.', english: 'He wants to become a doctor.', breakdown: 'will (pos 2) + werden (end)' }
      ],
      comparisons: [
        {
          concept: 'No "to" needed',
          explanation: 'English: "I want TO go." German: "Ich will gehen." Do not translate "to" (zu) with modal verbs.'
        }
      ],
      quickSummary: [
        'können (can), müssen (must), wollen (want)',
        'dürfen (may), sollen (should), mögen (like)',
        'ich/er forms have no ending.',
        'Second verb goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In a modal sentence, what happens to the second verb?',
          answer: 'It goes to the end in the infinitive form.',
          explanation: 'The modal verb is in position 2, the main verb is at the end.'
        }
      ],
      multipleChoice: [
        {
          question: '"Sie (she) ___ Deutsch sprechen."',
          options: ['kann', 'kannst', 'könnt'],
          correctIndex: 0,
          explanation: 'She takes the third-person singular form kann (identical to ich kann).'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir ___ heute gehen. (must)',
          answer: 'müssen',
          explanation: 'The wir form of modals is always the regular infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'I can', back: 'Ich kann' },
      { front: 'He must', back: 'Er muss' },
      { front: 'She wants to', back: 'Sie will' }
    ]
  },
  {
    id: 'a1-imperative-basics',
    level: 'A1',
    category: 'Verbs',
    title: 'Imperative Basics',
    shortDescription: 'Giving commands and instructions (du / ihr / Sie forms).',
    whyItMatters: 'Necessary for following directions and recipes, or asking someone to do something.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['verbs', 'commands'],
    lesson: {
      overview: 'Form commands differently depending on who you are talking to (du, ihr, or Sie).',
      coreRule: 'du = stem only. ihr = stem + t. Sie = infinitive + Sie.',
      detailedExplanation: [
        '1. "du" (informal singular): Take the infinitive, drop the -en and drop the pronoun "du". (lernen -> Lern!)',
        '2. "ihr" (informal plural): Take the normal ihr-form but drop the pronoun "ihr". (ihr lernt -> Lernt!)',
        '3. "Sie" (formal): Use the infinitive, followed by the pronoun "Sie". (lernen -> Lernen Sie!)',
        'Irregular verbs with e->i vowel changes keep the change in the du form (sprechen -> Sprich!).'
      ],
      memoryTips: [
        'du: drop everything. ihr: drop the pronoun. Sie: keep everything and swap order.'
      ],
      commonMistakes: [
        {
          mistake: 'Keeping the -en ending in the du-imperative.',
          whyWrong: 'That sounds like an infinitive, not a command.',
          correctForm: 'Komm her! (not Kommen her!)'
        },
        {
          mistake: 'Forgetting the vowel change for strong verbs in the du-form.',
          whyWrong: 'Verbs that change e to i still do so in the command form.',
          correctForm: 'Sprich! (not Sprech!)'
        }
      ],
      examples: [
        { german: 'Komm her!', english: 'Come here!', breakdown: 'du form (kommen -> komm)' },
        { german: 'Trinkt Wasser!', english: 'Drink water!', breakdown: 'ihr form (trinken -> trinkt)' },
        { german: 'Warten Sie bitte!', english: 'Please wait!', breakdown: 'Sie form (warten -> warten Sie)' },
        { german: 'Hilf mir!', english: 'Help me!', breakdown: 'du form of helfen (e->i change kept)' }
      ],
      comparisons: [
        {
          concept: 'Dropping the subject',
          explanation: 'English drops the subject "you" for all commands ("Wait!"). German drops it for informal commands, but KEEPS it for formal ones ("Warten Sie!").'
        }
      ],
      quickSummary: [
        'du: Geh!',
        'ihr: Geht!',
        'Sie: Gehen Sie!'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the du-imperative of "machen"?',
          answer: 'Mach!',
          explanation: 'Drop the -en and drop the "du".'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you formally tell someone to wait (warten)?',
          options: ['Wart!', 'Wartet!', 'Warten Sie!'],
          correctIndex: 2,
          explanation: 'Formal Sie-imperative: infinitive (Warten) + Sie.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ langsamer, bitte! (speak - du form)',
          answer: 'Sprich',
          explanation: 'sprechen changes e->i in the du form, so it becomes Sprich!'
        }
      ]
    },
    reviewCards: [
      { front: 'Command (du): kommen', back: 'Komm!' },
      { front: 'Command (ihr): trinken', back: 'Trinkt!' },
      { front: 'Command (Sie): lesen', back: 'Lesen Sie!' }
    ]
  },
  {
    id: 'a1-reflexive-verbs-intro',
    level: 'A1',
    category: 'Verbs',
    title: 'Reflexive Verbs Basics',
    shortDescription: 'Verbs used with reflexive pronouns (sich vorstellen, sich freuen).',
    whyItMatters: 'Common in personal routines and introducing oneself.',
    difficulty: 'hard',
    estimatedMinutes: 15,
    tags: ['verbs', 'reflexive'],
    lesson: {
      overview: 'Some verbs require a reflexive pronoun (myself, yourself) to make sense.',
      coreRule: 'The reflexive pronoun follows the verb and matches the subject.',
      detailedExplanation: [
        'In English, we say "I shave". In German, you say "I shave myself" (Ich rasiere mich).',
        'Reflexive pronouns in Accusative (most common): mich (myself), dich (yourself), sich (himself/herself/itself), uns (ourselves), euch (yourselves), sich (themselves/Yourself).',
        'Notice that "sich" is used for er/sie/es, plural sie, and formal Sie.'
      ],
      memoryTips: [
        'Most reflexive pronouns look exactly like accusative pronouns, except for the 3rd person "sich".'
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting the reflexive pronoun entirely.',
          whyWrong: 'The sentence will feel incomplete to a German speaker.',
          correctForm: 'Ich wasche mich. (not Ich wasche.)'
        }
      ],
      examples: [
        { german: 'Ich freue mich.', english: 'I am happy/looking forward.', breakdown: 'sich freuen' },
        { german: 'Du wäschst dich.', english: 'You are washing yourself.', breakdown: 'sich waschen' },
        { german: 'Er duscht sich.', english: 'He is showering.', breakdown: 'sich duschen (uses sich)' },
        { german: 'Wir setzen uns.', english: 'We are sitting down.', breakdown: 'sich setzen' }
      ],
      comparisons: [
        {
          concept: 'Reflexive routines',
          explanation: 'English often drops "myself" (I shower, I sit). German requires it for these actions.'
        }
      ],
      quickSummary: [
        'ich ... mich',
        'du ... dich',
        'er/sie/es/Sie ... sich',
        'wir ... uns',
        'ihr ... euch'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the reflexive pronoun for er, sie, es, and Sie?',
          answer: 'sich',
          explanation: '"sich" is the universal 3rd person reflexive pronoun.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ich freue ___ auf das Wochenende."',
          options: ['mich', 'mir', 'sich'],
          correctIndex: 0,
          explanation: 'The subject is ich, so the reflexive pronoun in accusative is mich.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Setzen Sie ___ bitte.',
          answer: 'sich',
          explanation: 'Formal Sie takes the reflexive pronoun "sich".'
        }
      ]
    },
    reviewCards: [
      { front: 'Reflexive pronoun for "ich"', back: 'mich' },
      { front: 'Reflexive pronoun for "er"', back: 'sich' }
    ]
  },
  {
    id: 'a1-verb-gern',
    level: 'A1',
    category: 'Verbs',
    title: 'Verb + gern',
    shortDescription: 'Expressing things you like doing.',
    whyItMatters: 'The most natural way to talk about hobbies and preferences.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['verbs', 'preferences'],
    lesson: {
      overview: 'Instead of using a verb for "to like", German uses the adverb "gern" (gladly) after the action verb.',
      coreRule: 'Verb + gern = I like doing [Verb].',
      detailedExplanation: [
        'In English, you say "I like swimming" (verb + verb).',
        'In German, you say "Ich schwimme gern" (verb + adverb). Literally: "I swim gladly".',
        'To say you don\'t like something, use "nicht gern".',
        'Do not use "mögen" (to like) with other verbs. "Ich mag schwimmen" is rarely used.'
      ],
      memoryTips: [
        'Think of "gern" as a smiley face you attach to the verb.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich mag tanzen".',
          whyWrong: 'Use "gern" with activities. "mögen" is mostly for nouns (Ich mag Pizza).',
          correctForm: 'Ich tanze gern.'
        },
        {
          mistake: 'Placing gern before the verb.',
          whyWrong: 'Adverbs go after the conjugated verb.',
          correctForm: 'Ich koche gern.'
        }
      ],
      examples: [
        { german: 'Ich spiele gern Fußball.', english: 'I like playing football.', breakdown: 'spiele + gern' },
        { german: 'Er kocht nicht gern.', english: 'He does not like cooking.', breakdown: 'kocht + nicht gern' },
        { german: 'Wir lesen gern.', english: 'We like reading.', breakdown: 'lesen + gern' },
        { german: 'Kaufst du gern ein?', english: 'Do you like shopping?', breakdown: 'gern goes before the separable prefix.' }
      ],
      comparisons: [
        {
          concept: 'Like to do',
          explanation: 'English uses a verb (like) to express preference. German uses an adverb (gern).'
        }
      ],
      quickSummary: [
        'Action + gern = like doing it.',
        'Action + nicht gern = do not like doing it.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you say "I do not like reading"?',
          answer: 'Ich lese nicht gern.',
          explanation: 'Verb (lese) + nicht gern.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "I like swimming"?',
          options: ['Ich mag schwimmen.', 'Ich schwimme gern.', 'Ich gern schwimme.'],
          correctIndex: 1,
          explanation: 'Verb (schwimme) + gern.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Sie trinkt ___ Kaffee. (She likes drinking coffee).',
          answer: 'gern',
          explanation: 'gern expresses that she likes the action.'
        }
      ]
    },
    reviewCards: [
      { front: 'I like cooking', back: 'Ich koche gern' },
      { front: 'I do not like running', back: 'Ich laufe nicht gern' }
    ]
  },
  {
    id: 'a1-verb-placement-modals',
    level: 'A1',
    category: 'Verbs',
    title: 'Verb Placement with Modal Verbs',
    shortDescription: 'The second verb goes to the end in the infinitive.',
    whyItMatters: 'A core rule of German sentence structure that you will use constantly.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    prerequisites: ['a1-modal-verbs-basics'],
    tags: ['verbs', 'modals', 'word order'],
    lesson: {
      overview: 'When a sentence has a modal verb, it creates a "bracket" around the rest of the sentence.',
      coreRule: 'Modal verb in Position 2. All other information. Main verb at the absolute end.',
      detailedExplanation: [
        'The modal verb is conjugated to match the subject and sits in position 2.',
        'The main action verb is left in its raw infinitive form (-en) and is pushed to the very end of the clause.',
        'This creates a sentence bracket (Satzklammer). All objects, time phrases, and places go INSIDE the bracket.',
        'Even separable prefixes re-attach to the infinitive at the end.'
      ],
      memoryTips: [
        'The modal verb kicks the main verb to the back of the line.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting the infinitive next to the modal.',
          whyWrong: 'German builds suspense. You don\'t know the main action until the end.',
          correctForm: 'Ich muss heute Abend einkaufen. (not Ich muss einkaufen heute Abend.)'
        },
        {
          mistake: 'Conjugating the verb at the end.',
          whyWrong: 'The modal is already conjugated. The end verb must be the infinitive.',
          correctForm: 'Du kannst das gut machen. (not machst)'
        }
      ],
      examples: [
        { german: 'Ich muss heute viel arbeiten.', english: 'I have to work a lot today.', breakdown: 'muss [ ... ] arbeiten.' },
        { german: 'Können Sie mir morgen helfen?', english: 'Can you help me tomorrow?', breakdown: 'Können [ ... ] helfen?' },
        { german: 'Er will am Wochenende nach Berlin fahren.', english: 'He wants to travel to Berlin on the weekend.', breakdown: 'will [ ... ] fahren.' },
        { german: 'Wir müssen um 8 Uhr aufstehen.', english: 'We have to get up at 8 o\'clock.', breakdown: 'aufstehen stays together as an infinitive.' }
      ],
      comparisons: [
        {
          concept: 'The Sentence Bracket',
          explanation: 'English puts verbs together: "I must work today." German splits them: "I must today work."'
        }
      ],
      quickSummary: [
        'Conjugated modal in position 2.',
        'Raw infinitive at the end.',
        'Everything else goes in the middle.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'If a sentence has a modal verb, what form is the main verb in?',
          answer: 'Infinitive',
          explanation: 'The main verb is not conjugated.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which word order is correct?',
          options: [
            'Wir wollen trinken ein Bier.',
            'Wir wollen ein Bier trinken.',
            'Wir ein Bier wollen trinken.'
          ],
          correctIndex: 1,
          explanation: 'wollen in pos 2, trinken at the end.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'muss / Ich / lernen / heute',
          correctAnswer: 'Ich muss heute lernen',
          explanation: 'muss in pos 2, lernen at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Where does the main verb go in a modal sentence?', back: 'At the very end (as an infinitive).' }
    ]
  }
];
