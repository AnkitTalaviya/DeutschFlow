import { GrammarTopic } from '../../../types/grammar';

export const a1WordOrder: GrammarTopic[] = [
  {
    id: 'a1-tmp-word-order',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Time-Manner-Place (TeKaMoLo)',
    shortDescription: 'The natural order of adverbial phrases in a sentence.',
    whyItMatters: 'Makes your sentences sound natural and fluent.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['word order'],
    lesson: {
      overview: 'When a sentence contains multiple adverbs, they follow a strict order: Time, Manner, Place (TMP).',
      coreRule: 'Time (when) → Manner (how) → Place (where).',
      detailedExplanation: [
        'If a German sentence has details about when, how, and where an action happens, they usually appear in that order.',
        '1. Time (Temporal): heute, morgen, um 8 Uhr.',
        '2. Manner (Modal): schnell, mit dem Auto, gern.',
        '3. Place (Lokal): in der Schule, nach Berlin, zu Hause.',
        'This rule is often taught with the acronym TeKaMoLo (Temporal, Kausal, Modal, Lokal). For A1, just remember T-M-P.'
      ],
      memoryTips: [
        'TMP: Time, Manner, Place. (Or: When, How, Where).'
      ],
      commonMistakes: [
        {
          mistake: 'Putting Place before Time (like in English).',
          whyWrong: 'English prefers Place-Time ("I go to school today"). German strictly prefers Time-Place ("Ich gehe heute zur Schule").',
          correctForm: 'Ich gehe heute zur Schule.'
        }
      ],
      examples: [
        { german: 'Ich fahre heute mit dem Auto nach Berlin.', english: 'I am driving to Berlin by car today.', breakdown: 'heute (Time) + mit dem Auto (Manner) + nach Berlin (Place).' },
        { german: 'Wir spielen am Sonntag gern im Park.', english: 'We like playing in the park on Sunday.', breakdown: 'am Sonntag (Time) + gern (Manner) + im Park (Place).' },
        { german: 'Er geht jetzt schnell nach Hause.', english: 'He is going home quickly now.', breakdown: 'jetzt (Time) + schnell (Manner) + nach Hause (Place).' }
      ],
      comparisons: [
        {
          concept: 'English vs German',
          explanation: 'English: "I went to Berlin yesterday." (Place, Time). German: "Ich bin gestern nach Berlin gefahren." (Time, Place).'
        }
      ],
      quickSummary: [
        'Time (When) comes first.',
        'Manner (How) comes second.',
        'Place (Where) comes last.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What does the acronym TMP stand for in German word order?',
          answer: 'Time, Manner, Place',
          explanation: 'This is the standard order for adverbs.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is ordered correctly?',
          options: ['Ich gehe ins Kino heute.', 'Ich gehe heute ins Kino.', 'Heute ins Kino ich gehe.'],
          correctIndex: 1,
          explanation: 'heute (Time) must come before ins Kino (Place).'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'nach München / fahre / Ich / heute',
          correctAnswer: 'Ich fahre heute nach München',
          explanation: 'Subject + Verb + Time + Place.'
        }
      ]
    },
    reviewCards: [
      { front: 'Order of adverbs (TMP)?', back: 'Time, Manner, Place' },
      { front: 'Translate using correct order: I go to the cinema today.', back: 'Ich gehe heute ins Kino.' }
    ]
  },
  {
    id: 'a1-inversion-time-place',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Inversion with Time/Place Elements',
    shortDescription: 'Starting a sentence with time or place and swapping the subject and verb.',
    whyItMatters: 'Essential for emphasizing when or where something happens.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['word order', 'inversion'],
    lesson: {
      overview: 'To sound more fluent, Germans often start sentences with Time or Place. When they do, the subject moves.',
      coreRule: 'If Time or Place is in Position 1, the Verb is in Position 2, and the Subject moves to Position 3.',
      detailedExplanation: [
        'This is a direct application of the V2 rule.',
        'Starting every sentence with "Ich..." sounds robotic.',
        'You can take any time phrase (Heute) or place phrase (In Berlin) and put it in position 1 to emphasize it.',
        'Because the verb MUST stay in position 2, the subject is forced to move behind the verb.'
      ],
      memoryTips: [
        'Time/Place + Verb + Subject. The verb is the pivot point.'
      ],
      commonMistakes: [
        {
          mistake: 'Leaving the subject in position 1 when moving the time word.',
          whyWrong: 'This pushes the verb to position 3, breaking the V2 rule.',
          correctForm: 'Heute spiele ich Fußball. (not Heute ich spiele)'
        }
      ],
      examples: [
        { german: 'Heute spiele ich Fußball.', english: 'Today I am playing football.', breakdown: 'Heute (1) + spiele (2) + ich (3)' },
        { german: 'In Berlin wohnen viele Menschen.', english: 'Many people live in Berlin.', breakdown: 'In Berlin (1) + wohnen (2) + viele Menschen (3)' },
        { german: 'Am Wochenende habe ich keine Zeit.', english: 'On the weekend I have no time.', breakdown: 'Am Wochenende (1) + habe (2) + ich (3)' }
      ],
      comparisons: [
        {
          concept: 'Inversion',
          explanation: 'English: "Today I play." German: "Today play I." The verb is strictly anchored in slot 2.'
        }
      ],
      quickSummary: [
        'Start with Time or Place.',
        'Verb always stays in position 2.',
        'Subject jumps to position 3.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'If "Morgen" is the first word, what is the second word?',
          answer: 'The conjugated verb',
          explanation: 'The verb must always be in the second position.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which inversion is correct?',
          options: ['Gestern ich war krank.', 'Gestern war ich krank.', 'War gestern ich krank.'],
          correctIndex: 1,
          explanation: 'Gestern (1) + war (2) + ich (3).'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'mache / ich / Am Montag / Sport',
          correctAnswer: 'Am Montag mache ich Sport',
          explanation: 'Time phrase (Am Montag) first, verb (mache) second, subject (ich) third.'
        }
      ]
    },
    reviewCards: [
      { front: 'Start sentence with "Heute": ich / lernen / Deutsch', back: 'Heute lerne ich Deutsch.' }
    ]
  },
  {
    id: 'a1-main-clause-connectors',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Main Clause Connectors',
    shortDescription: 'und, aber, oder, denn.',
    whyItMatters: 'How to link two simple sentences without changing word order.',
    difficulty: 'easy',
    estimatedMinutes: 15,
    tags: ['connectors', 'word order'],
    lesson: {
      overview: 'You can connect two main clauses using words like und, aber, oder, and denn.',
      coreRule: 'These connectors occupy "Position 0". They do not affect the word order of the sentence that follows them.',
      detailedExplanation: [
        'The ADUSO connectors are: Aber (but), Denn (because), Und (and), Sondern (but rather - not A1), Oder (or).',
        'When you use one, pretend it doesn\'t exist when counting positions.',
        'The word immediately after the connector is Position 1 (usually the subject), and the verb is Position 2.'
      ],
      memoryTips: [
        'ADUSO: Aber, Denn, Und, Sondern, Oder. They are invisible to the verb.'
      ],
      commonMistakes: [
        {
          mistake: 'Counting "und" as position 1 and putting the verb right after it.',
          whyWrong: '"und" is position 0.',
          correctForm: 'Ich esse, und er trinkt. (not und trinkt er)'
        },
        {
          mistake: 'Using "weil" instead of "denn" without changing the word order.',
          whyWrong: '"weil" pushes the verb to the end. "denn" keeps normal word order.',
          correctForm: '...denn ich bin müde.'
        }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, und mein Bruder lernt Englisch.', english: 'I am learning German, and my brother is learning English.', breakdown: 'und (0) + mein Bruder (1) + lernt (2).' },
        { german: 'Ich möchte kommen, aber ich habe keine Zeit.', english: 'I want to come, but I have no time.', breakdown: 'aber (0) + ich (1) + habe (2).' },
        { german: 'Trinkst du Kaffee, oder trinkst du Tee?', english: 'Are you drinking coffee, or are you drinking tea?', breakdown: 'oder (0) + trinkst (verb in pos 1 because it\'s a question).' },
        { german: 'Ich bleibe zu Hause, denn ich bin krank.', english: 'I am staying home, because I am sick.', breakdown: 'denn (0) + ich (1) + bin (2).' }
      ],
      comparisons: [
        {
          concept: 'Position 0',
          explanation: 'It\'s like a bridge between two islands. The bridge itself doesn\'t belong to the island\'s real estate.'
        }
      ],
      quickSummary: [
        'und (and), aber (but), oder (or), denn (because).',
        'They are Position 0.',
        'Normal Subject-Verb order follows them.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What position do words like "und" and "aber" take?',
          answer: 'Position 0',
          explanation: 'They do not count towards the V2 rule.'
        }
      ],
      multipleChoice: [
        {
          question: '"Er lernt Deutsch, denn ___ in Deutschland." (he lives)',
          options: ['er wohnt', 'wohnt er', 'er in Deutschland wohnt'],
          correctIndex: 0,
          explanation: 'denn is pos 0. Then subject (er) pos 1, verb (wohnt) pos 2.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich bin müde, ___ ich muss arbeiten. (but)',
          answer: 'aber',
          explanation: 'aber means but and does not change word order.'
        }
      ]
    },
    reviewCards: [
      { front: 'and, but, or, because (position 0)', back: 'und, aber, oder, denn' },
      { front: 'Does "denn" change word order?', back: 'No, it is position 0.' }
    ]
  },
  {
    id: 'a1-subordinate-clauses-weil',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Subordinate Clauses with weil',
    shortDescription: 'Giving reasons, with the verb pushed to the end.',
    whyItMatters: 'The most common way to answer "Warum?" (Why?).',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['connectors', 'word order', 'subordinate clauses'],
    lesson: {
      overview: 'When using "weil" (because), the conjugated verb is kicked to the very end of the sentence.',
      coreRule: '..., weil + Subject + [Rest] + Conjugated Verb.',
      detailedExplanation: [
        'Subordinating conjunctions introduce dependent clauses. They act like a magnet, pulling the conjugated verb to the absolute end.',
        '"weil" is the most important one to learn at A1. It means "because".',
        'Main clause: "Ich bin müde." Subordinate clause: "...weil ich müde bin."',
        'Always place a comma before "weil".'
      ],
      memoryTips: [
        'Weil sends the verb to the WALL (the end of the sentence).'
      ],
      commonMistakes: [
        {
          mistake: 'Leaving the verb in position 2 after "weil".',
          whyWrong: '"weil" strictly requires verb-final word order.',
          correctForm: '...weil ich krank bin. (not weil ich bin krank)'
        }
      ],
      examples: [
        { german: 'Ich bleibe zu Hause, weil ich krank bin.', english: 'I am staying home because I am sick.', breakdown: 'weil ... bin (end)' },
        { german: 'Er lernt Deutsch, weil er in Berlin wohnt.', english: 'He is learning German because he lives in Berlin.', breakdown: 'weil ... wohnt (end)' },
        { german: 'Wir essen Pizza, weil wir Hunger haben.', english: 'We are eating pizza because we are hungry.', breakdown: 'weil ... haben (end)' }
      ],
      comparisons: [
        {
          concept: 'Weil vs Denn',
          explanation: 'Both mean "because". "denn" leaves word order normal (denn ich bin müde). "weil" kicks the verb to the end (weil ich müde bin). "weil" is much more common in spoken German.'
        }
      ],
      quickSummary: [
        'weil = because.',
        'Conjugated verb goes to the VERY end.',
        'Always use a comma before weil.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does the conjugated verb go in a "weil" clause?',
          answer: 'The very end',
          explanation: 'Subordinating conjunctions force verb-final word order.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct?',
          options: ['Ich esse, weil ich habe Hunger.', 'Ich esse, weil Hunger ich habe.', 'Ich esse, weil ich Hunger habe.'],
          correctIndex: 2,
          explanation: 'The verb (habe) must be the last word in the weil-clause.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'weil / arbeite / ich / viel',
          correctAnswer: 'weil ich viel arbeite',
          explanation: 'weil + subject + rest + verb.'
        }
      ]
    },
    reviewCards: [
      { front: 'I learn German because I live in Berlin.', back: 'Ich lerne Deutsch, weil ich in Berlin wohne.' }
    ]
  },
  {
    id: 'a1-subordinate-clauses-dass',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Subordinate Clauses with dass',
    shortDescription: 'Saying "that" something is the case.',
    whyItMatters: 'Used after verbs like think, say, know, believe.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['connectors', 'word order', 'subordinate clauses'],
    lesson: {
      overview: '"dass" (that) connects two ideas and kicks the verb to the end, just like "weil".',
      coreRule: '..., dass + Subject + [Rest] + Conjugated Verb.',
      detailedExplanation: [
        'Used after expressing thoughts, feelings, or knowledge: Ich denke, dass... (I think that...), Ich weiß, dass... (I know that...), Ich hoffe, dass... (I hope that...).',
        'Just like "weil", "dass" is a subordinating conjunction, so the conjugated verb must go to the end of the clause.',
        'Notice it is spelled with a double-s (dass), not to be confused with the article/pronoun "das".'
      ],
      memoryTips: [
        'dass (with double-s) means the verb has to pass to the end.'
      ],
      commonMistakes: [
        {
          mistake: 'Using the article "das" instead of the connector "dass".',
          whyWrong: '"das" means "the" or "that (thing)". "dass" is the connecting word.',
          correctForm: 'Ich weiß, dass es gut ist.'
        },
        {
          mistake: 'Leaving the verb in position 2.',
          whyWrong: 'It must go to the end.',
          correctForm: 'Ich hoffe, dass du kommst.'
        }
      ],
      examples: [
        { german: 'Ich denke, dass Deutsch schwer ist.', english: 'I think that German is hard.', breakdown: 'dass ... ist (end)' },
        { german: 'Er sagt, dass er keine Zeit hat.', english: 'He says that he has no time.', breakdown: 'dass ... hat (end)' },
        { german: 'Ich hoffe, dass das Wetter schön wird.', english: 'I hope that the weather will be nice.', breakdown: 'dass ... wird (end)' }
      ],
      comparisons: [
        {
          concept: 'Dropping "that"',
          explanation: 'In English, you can drop "that" (I think he is here). In German, you must keep "dass" or use a completely different word order.'
        }
      ],
      quickSummary: [
        'dass = that (connector).',
        'Used with think, know, say, hope.',
        'Verb goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does the verb go after "dass"?',
          answer: 'The very end',
          explanation: 'dass forces verb-final word order.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which spelling is correct for the connecting word?',
          options: ['das', 'dass', 'daß'],
          correctIndex: 1,
          explanation: 'The modern spelling is "dass".'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß, ___ du recht hast. (that)',
          answer: 'dass',
          explanation: 'Connecting word "that".'
        }
      ]
    },
    reviewCards: [
      { front: 'I think that it is good.', back: 'Ich denke, dass es gut ist.' }
    ]
  },
  {
    id: 'a1-word-order-modals-time',
    level: 'A1',
    category: 'Word Order & Connectors',
    title: 'Word Order with Modal Verbs + Time + Object',
    shortDescription: 'Combining modals, TMP, and objects gracefully.',
    whyItMatters: 'Brings together all the word order rules into complex but common sentences.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['word order', 'modals'],
    lesson: {
      overview: 'This is the ultimate test of A1 word order: combining a modal verb bracket with TMP (Time, Manner, Place).',
      coreRule: 'Subject + Modal(pos2) + Time + Object/Place + Infinitive(end).',
      detailedExplanation: [
        'Let\'s build a long sentence.',
        '1. Start with the Subject: Ich.',
        '2. Add the Modal (conjugated): muss.',
        '3. Add the Time (TMP rule): heute Abend.',
        '4. Add the Object/Place: meine Hausaufgaben.',
        '5. Add the main verb (infinitive): machen.',
        'Result: Ich muss heute Abend meine Hausaufgaben machen.'
      ],
      memoryTips: [
        'The modal and the infinitive act as bookends. The time phrase wants to be as close to the front bookend as possible.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting the time phrase at the very end.',
          whyWrong: 'The infinitive must be at the very end. The time phrase goes early.',
          correctForm: 'Ich will morgen das Auto waschen. (not Ich will das Auto waschen morgen)'
        }
      ],
      examples: [
        { german: 'Wir wollen am Wochenende Fußball spielen.', english: 'We want to play football on the weekend.', breakdown: 'wollen (2) + Time + Object + spielen (end)' },
        { german: 'Er kann heute leider nicht kommen.', english: 'He cannot come today, unfortunately.', breakdown: 'kann (2) + Time + Manner + kommen (end)' },
        { german: 'Müssen Sie am Freitag lange arbeiten?', english: 'Do you have to work long on Friday?', breakdown: 'Müssen (1) + Time + Manner + arbeiten (end)' }
      ],
      comparisons: [
        {
          concept: 'The Long Wait',
          explanation: 'In English, you say "I want to wash the car tomorrow." In German, "wash" waits until after "tomorrow" and "the car".'
        }
      ],
      quickSummary: [
        'Modal verb = Position 2.',
        'Time phrase = Right after the verb/subject.',
        'Main verb = Very end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In a sentence with a modal and a time phrase, which comes first?',
          answer: 'The modal verb (in position 2)',
          explanation: 'The conjugated verb is always position 2.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'heute / einkaufen / ich / muss',
          correctAnswer: 'Ich muss heute einkaufen',
          explanation: 'Subject + Modal + Time + Infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'Translate: I must work today.', back: 'Ich muss heute arbeiten.' }
    ]
  }
];
