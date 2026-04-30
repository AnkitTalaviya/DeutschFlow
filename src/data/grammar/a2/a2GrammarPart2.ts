import { GrammarTopic } from '../../../types/grammar';
import { createA2Topic } from './a2GrammarHelpers';

export const a2GrammarPart2: GrammarTopic[] = [
  createA2Topic({
    id: 'a2-perfekt-depth',
    category: 'Tenses',
    title: 'Perfekt Tense in Depth',
    shortDescription: 'Speak about finished past events with haben/sein plus a participle.',
    whyItMatters: 'Perfekt is the main spoken past tense for daily life, work, travel, appointments, and personal stories.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['a1-perfekt-intro'],
    tags: ['perfekt', 'past tense', 'spoken German'],
    lesson: {
      overview: 'The Perfekt combines a helper verb and a past participle. The helper is conjugated; the participle usually goes to the end.',
      coreRule: 'Use haben or sein in position 2 and put the past participle near the end of the clause.',
      detailedExplanation: [
        'Most verbs use haben: Ich habe gearbeitet, gekauft, gelernt.',
        'Motion from A to B and change of state often use sein: Ich bin gegangen, gekommen, eingeschlafen.',
        'The participle is not conjugated. It stays the same for ich, du, er, wir, ihr, sie.',
        'Time words like gestern, letzte Woche, am Montag, and schon often appear in Perfekt sentences.',
        'In subordinate clauses, the helper moves to the end after the participle: weil ich gearbeitet habe.'
      ],
      structurePatterns: [
        'Main clause: Ich habe gestern gearbeitet.',
        'Main clause with sein: Wir sind nach Berlin gefahren.',
        'Question: Hast du schon gegessen?',
        'Subordinate clause: ..., weil ich den Bus verpasst habe.'
      ],
      memoryTips: [
        'The helper carries the grammar; the participle carries the action.',
        'Think of Perfekt as a bracket: helper early, participle late.'
      ],
      commonMistakes: [
        {
          mistake: 'Conjugating the participle.',
          whyWrong: 'The participle does not change by person.',
          correctForm: 'Ich habe gelernt. Wir haben gelernt.'
        },
        {
          mistake: 'Putting the participle after the helper directly in every sentence.',
          whyWrong: 'The participle usually closes the sentence bracket.',
          correctForm: 'Ich habe gestern im Büro gearbeitet.'
        },
        {
          mistake: 'Using Präteritum for all spoken past events.',
          whyWrong: 'Perfekt is more natural for most spoken past events.',
          correctForm: 'Ich habe gestern eingekauft.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern den Antrag ausgefüllt.', english: 'I filled out the application yesterday.', breakdown: 'haben + ausgefüllt.' },
        { german: 'Wir sind am Samstag nach Leipzig gefahren.', english: 'We went to Leipzig on Saturday.', breakdown: 'sein + gefahren for travel.' },
        { german: 'Hast du schon die Miete bezahlt?', english: 'Have you already paid the rent?', breakdown: 'question with haben first.' },
        { german: 'Sie hat beim Arzt lange gewartet.', english: 'She waited a long time at the doctor.', breakdown: 'gewartet at the end.' },
        { german: 'Ich bin um sechs aufgestanden.', english: 'I got up at six.', breakdown: 'sein + aufgestanden, change of state.' },
        { german: 'Er sagt, dass er den Termin vergessen hat.', english: 'He says that he forgot the appointment.', breakdown: 'subordinate clause: participle + helper at end.' }
      ],
      comparisons: [
        {
          concept: 'Spoken past vs story past',
          explanation: 'Perfekt is normal in conversation. Präteritum appears more with sein, haben, modals, and written stories.'
        }
      ],
      quickSummary: [
        'Perfekt = haben/sein + participle.',
        'Helper is conjugated; participle does not change.',
        'Most verbs use haben.',
        'Movement/change often uses sein.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which part is conjugated in Perfekt: helper or participle?',
          answer: 'The helper verb',
          explanation: 'Haben/sein changes; the participle stays fixed.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern lange gearbeitet.',
          answer: 'habe',
          explanation: 'Arbeiten forms Perfekt with haben.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence has correct Perfekt word order?',
          options: ['Ich habe gearbeitet gestern lange.', 'Ich habe gestern lange gearbeitet.', 'Ich gearbeitet habe gestern lange.'],
          correctIndex: 1,
          explanation: 'The helper is early and the participle closes the bracket.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We missed the train.',
          correctAnswer: 'Wir haben den Zug verpasst.',
          explanation: 'Verpassen forms Perfekt with haben.'
        }
      ]
    },
    reviewCards: [
      { front: 'Perfekt basic formula', back: 'haben/sein + past participle' },
      { front: 'Where does the participle go?', back: 'Usually near the end of the clause.' }
    ],
    relatedTopics: ['a2-perfekt-haben-vs-sein', 'a2-regular-participles', 'a2-irregular-participles']
  }),
  createA2Topic({
    id: 'a2-perfekt-haben-vs-sein',
    category: 'Tenses',
    title: 'Haben vs Sein in Perfekt',
    shortDescription: 'Choose the correct helper verb for past tense.',
    whyItMatters: 'The wrong helper is one of the most common A2 speaking errors.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-perfekt-depth'],
    tags: ['perfekt', 'haben', 'sein'],
    lesson: {
      overview: 'Most German verbs use haben in Perfekt, but a meaningful group uses sein.',
      coreRule: 'Use sein for movement from one place to another, change of state, and a few special verbs like bleiben, sein, werden. Use haben for most other verbs.',
      detailedExplanation: [
        'Use haben for actions with objects, work/study verbs, communication verbs, and most daily activities.',
        'Use sein for motion to a destination: gehen, fahren, kommen, fliegen, laufen when direction is involved.',
        'Use sein for changes of state: aufstehen, einschlafen, sterben, wachsen.',
        'Bleiben uses sein even though it is not movement: Ich bin zu Hause geblieben.',
        'Some verbs can change helper depending on meaning, but at A2 focus on the common everyday uses.'
      ],
      structurePatterns: [
        'haben: Ich habe den Kurs bezahlt.',
        'sein movement: Ich bin nach Hause gegangen.',
        'sein change: Ich bin eingeschlafen.',
        'sein special: Ich bin dort geblieben.'
      ],
      memoryTips: [
        'If your body goes from A to B, check for sein.',
        'If your state changes, check for sein.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe nach Hause gegangen".',
          whyWrong: 'Gehen to a destination uses sein.',
          correctForm: 'Ich bin nach Hause gegangen.'
        },
        {
          mistake: 'Saying "Ich bin den Kurs bezahlt".',
          whyWrong: 'Bezahlen is a normal action with an object and uses haben.',
          correctForm: 'Ich habe den Kurs bezahlt.'
        },
        {
          mistake: 'Saying "Ich habe zu Hause geblieben".',
          whyWrong: 'Bleiben uses sein.',
          correctForm: 'Ich bin zu Hause geblieben.'
        }
      ],
      examples: [
        { german: 'Ich habe meine Hausaufgaben gemacht.', english: 'I did my homework.', breakdown: 'machen uses haben.' },
        { german: 'Ich bin zur Arbeit gefahren.', english: 'I went to work.', breakdown: 'movement to destination uses sein.' },
        { german: 'Wir haben die Wohnung besichtigt.', english: 'We viewed the apartment.', breakdown: 'besichtigen uses haben.' },
        { german: 'Das Kind ist eingeschlafen.', english: 'The child fell asleep.', breakdown: 'change of state uses sein.' },
        { german: 'Sie ist in Deutschland geblieben.', english: 'She stayed in Germany.', breakdown: 'bleiben uses sein.' },
        { german: 'Hast du schon gegessen?', english: 'Have you eaten already?', breakdown: 'essen uses haben.' }
      ],
      comparisons: [
        {
          concept: 'fahren with direction',
          explanation: 'Ich bin nach Berlin gefahren means travel to Berlin. If the verb has a direct object, haben may appear in advanced uses, but A2 should learn destination travel with sein.'
        }
      ],
      quickSummary: [
        'Most verbs use haben.',
        'Movement to destination often uses sein.',
        'Change of state often uses sein.',
        'Bleiben, sein, werden use sein.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which helper does gehen usually use in Perfekt?',
          answer: 'sein',
          explanation: 'Gehen usually expresses movement to a destination.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir ___ nach Hamburg gefahren.',
          answer: 'sind',
          explanation: 'Fahren to a destination uses sein.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct sentence.',
          options: ['Ich bin den Kaffee getrunken.', 'Ich habe den Kaffee getrunken.', 'Ich bin den Kaffee getrunkt.'],
          correctIndex: 1,
          explanation: 'Trinken uses haben and the participle is getrunken.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I stayed at home.',
          correctAnswer: 'Ich bin zu Hause geblieben.',
          explanation: 'Bleiben uses sein.'
        }
      ]
    },
    reviewCards: [
      { front: 'Perfekt helper for most verbs', back: 'haben' },
      { front: 'Perfekt helper for gehen/kommen/fahren', back: 'sein when movement to a destination is meant' }
    ],
    relatedTopics: ['a2-perfekt-depth', 'a2-separable-inseparable-perfekt']
  }),
  createA2Topic({
    id: 'a2-regular-participles',
    category: 'Tenses',
    title: 'Regular Past Participles',
    shortDescription: 'Build ge-...-t participles for regular verbs.',
    whyItMatters: 'Regular participles let you speak about many everyday actions without memorizing every form separately.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a2-perfekt-depth'],
    tags: ['participles', 'regular verbs', 'perfekt'],
    lesson: {
      overview: 'Regular German verbs form predictable past participles, especially simple verbs like machen, kaufen, lernen, and warten.',
      coreRule: 'For many regular verbs, use ge + verb stem + t: machen -> gemacht, kaufen -> gekauft, lernen -> gelernt.',
      detailedExplanation: [
        'Remove the -en ending to find the stem: machen -> mach.',
        'Add ge- at the front and -t at the end: gemacht.',
        'Verbs ending in -ieren do not take ge-: studieren -> studiert.',
        'Some stems need an extra -e- for pronunciation: arbeiten -> gearbeitet, warten -> gewartet.',
        'Regular participles usually use haben unless the meaning is movement/change, which is less common with these examples.'
      ],
      structurePatterns: [
        'machen -> gemacht',
        'kaufen -> gekauft',
        'lernen -> gelernt',
        'arbeiten -> gearbeitet',
        'studieren -> studiert'
      ],
      memoryTips: [
        'Regular participle sandwich: ge + stem + t.',
        'No ge- with -ieren verbs.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe gearbeiten".',
          whyWrong: 'Arbeiten needs the participle gearbeitet.',
          correctForm: 'Ich habe gearbeitet.'
        },
        {
          mistake: 'Saying "Ich habe gestudiert".',
          whyWrong: '-ieren verbs do not take ge-.',
          correctForm: 'Ich habe studiert.'
        },
        {
          mistake: 'Forgetting the helper verb.',
          whyWrong: 'Perfekt needs haben or sein.',
          correctForm: 'Ich habe gelernt.'
        }
      ],
      examples: [
        { german: 'Ich habe heute viel gelernt.', english: 'I learned a lot today.', breakdown: 'lernen -> gelernt.' },
        { german: 'Wir haben im Supermarkt eingekauft.', english: 'We shopped at the supermarket.', breakdown: 'separable regular: eingekauft.' },
        { german: 'Sie hat die Rechnung bezahlt.', english: 'She paid the bill.', breakdown: 'inseparable: bezahlt, no ge-.' },
        { german: 'Er hat in Köln studiert.', english: 'He studied in Cologne.', breakdown: '-ieren: studiert.' },
        { german: 'Ich habe bis acht Uhr gearbeitet.', english: 'I worked until eight.', breakdown: 'arbeiten -> gearbeitet.' },
        { german: 'Hast du schon gekocht?', english: 'Have you cooked already?', breakdown: 'kochen -> gekocht.' }
      ],
      comparisons: [
        {
          concept: 'Regular vs -ieren',
          explanation: 'Regular simple verbs often take ge-. Verbs ending in -ieren normally skip ge-.'
        }
      ],
      quickSummary: [
        'Regular pattern: ge + stem + t.',
        'Arbeiten/warten add an extra e: gearbeitet, gewartet.',
        '-ieren verbs do not take ge-.',
        'Use the participle with haben/sein.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the participle of machen?',
          answer: 'gemacht',
          explanation: 'ge + mach + t.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe Deutsch ___. (lernen)',
          answer: 'gelernt',
          explanation: 'Lernen becomes gelernt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which participle is correct for studieren?',
          options: ['gestudiert', 'studiert', 'gestudieren'],
          correctIndex: 1,
          explanation: '-ieren verbs do not use ge-.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I worked yesterday.',
          correctAnswer: 'Ich habe gestern gearbeitet.',
          explanation: 'Arbeiten becomes gearbeitet.'
        }
      ]
    },
    reviewCards: [
      { front: 'Regular participle formula', back: 'ge + stem + t' },
      { front: 'Participle of studieren', back: 'studiert' }
    ],
    relatedTopics: ['a2-irregular-participles', 'a2-separable-inseparable-perfekt']
  }),
  createA2Topic({
    id: 'a2-irregular-participles',
    category: 'Tenses',
    title: 'Irregular Past Participles',
    shortDescription: 'Recognize common -en participles like gesehen, gegessen, geschrieben, and gefahren.',
    whyItMatters: 'Many of the most useful verbs have irregular participles, so memorizing the common ones pays off immediately.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-perfekt-depth'],
    tags: ['participles', 'irregular verbs', 'perfekt'],
    lesson: {
      overview: 'Irregular participles often end in -en and may change their vowel. You need to learn the common forms as vocabulary.',
      coreRule: 'Many irregular verbs form ge + changed stem + en: sehen -> gesehen, schreiben -> geschrieben, trinken -> getrunken.',
      detailedExplanation: [
        'Irregular participles are common because many high-frequency verbs are irregular.',
        'The ending is often -en, not -t: gesehen, gegessen, gelesen, geschrieben.',
        'The vowel may change: trinken -> getrunken, sprechen -> gesprochen, finden -> gefunden.',
        'Some irregular verbs use sein because of motion: gehen -> gegangen, fahren -> gefahren, kommen -> gekommen.',
        'At A2, learn irregular participles in useful phrases rather than isolated tables.'
      ],
      structurePatterns: [
        'sehen -> gesehen',
        'lesen -> gelesen',
        'essen -> gegessen',
        'trinken -> getrunken',
        'fahren -> gefahren'
      ],
      memoryTips: [
        'If the verb is very common, check whether the participle is irregular.',
        'Learn helper plus participle together: ist gefahren, hat gesehen.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "gelesst" for gelesen.',
          whyWrong: 'Lesen is irregular and forms gelesen.',
          correctForm: 'Ich habe die E-Mail gelesen.'
        },
        {
          mistake: 'Saying "getrinkt" for getrunken.',
          whyWrong: 'Trinken has a vowel change and -en ending.',
          correctForm: 'Ich habe Wasser getrunken.'
        },
        {
          mistake: 'Using haben with gegangen.',
          whyWrong: 'Gehen uses sein in Perfekt.',
          correctForm: 'Ich bin gegangen.'
        }
      ],
      examples: [
        { german: 'Ich habe die Nachricht gelesen.', english: 'I read the message.', breakdown: 'lesen -> gelesen.' },
        { german: 'Wir haben den Film gesehen.', english: 'We saw the film.', breakdown: 'sehen -> gesehen.' },
        { german: 'Hast du schon gegessen?', english: 'Have you eaten already?', breakdown: 'essen -> gegessen.' },
        { german: 'Sie hat mit dem Chef gesprochen.', english: 'She spoke with the boss.', breakdown: 'sprechen -> gesprochen.' },
        { german: 'Ich bin nach Hause gegangen.', english: 'I went home.', breakdown: 'gehen -> gegangen with sein.' },
        { german: 'Er hat die Adresse gefunden.', english: 'He found the address.', breakdown: 'finden -> gefunden.' }
      ],
      comparisons: [
        {
          concept: '-t vs -en participles',
          explanation: 'Regular verbs often end in -t. Many irregular verbs end in -en and may change vowels.'
        }
      ],
      quickSummary: [
        'Irregular participles often end in -en.',
        'Many have vowel changes.',
        'Learn helper + participle together.',
        'Common verbs are often irregular.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the participle of lesen?',
          answer: 'gelesen',
          explanation: 'Lesen is irregular.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe viel Wasser ___. (trinken)',
          answer: 'getrunken',
          explanation: 'Trinken becomes getrunken.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct participle of sehen.',
          options: ['geseht', 'gesehen', 'gesehn'],
          correctIndex: 1,
          explanation: 'The correct participle is gesehen.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I went home.',
          correctAnswer: 'Ich bin nach Hause gegangen.',
          explanation: 'Gehen uses sein and the participle gegangen.'
        }
      ]
    },
    reviewCards: [
      { front: 'lesen, sehen, essen participles', back: 'gelesen, gesehen, gegessen' },
      { front: 'trinken, sprechen, finden participles', back: 'getrunken, gesprochen, gefunden' }
    ],
    relatedTopics: ['a2-regular-participles', 'a2-mixed-verbs']
  }),
  createA2Topic({
    id: 'a2-separable-inseparable-perfekt',
    category: 'Tenses',
    title: 'Separable and Inseparable Verbs in Perfekt',
    shortDescription: 'Place ge- correctly with prefixes.',
    whyItMatters: 'Prefix verbs are everywhere. Correct participles make your past tense understandable.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-separable-verbs-present-perfekt', 'a2-inseparable-verbs-basics'],
    tags: ['perfekt', 'prefixes', 'separable verbs', 'inseparable verbs'],
    lesson: {
      overview: 'Prefix verbs form participles differently depending on whether the prefix is separable or inseparable.',
      coreRule: 'Separable verbs put ge- between prefix and verb core; inseparable verbs do not use ge-.',
      detailedExplanation: [
        'Separable examples: aufstehen -> aufgestanden, einkaufen -> eingekauft, anrufen -> angerufen.',
        'Inseparable examples: besuchen -> besucht, bezahlen -> bezahlt, erklären -> erklärt, verstehen -> verstanden.',
        'The prefix tells you what to do. Auf/ein/an/mit often separate; be/er/ver/ent/ge/zer usually do not.',
        'When you see no ge- in a participle, ask whether the verb is inseparable or ends in -ieren.',
        'This rule helps with official verbs like beantragen -> beantragt and verlängern -> verlängert.'
      ],
      structurePatterns: [
        'separable: einkaufen -> eingekauft',
        'separable irregular: anrufen -> angerufen',
        'inseparable regular: bezahlen -> bezahlt',
        'inseparable irregular: verstehen -> verstanden'
      ],
      memoryTips: [
        'Separable: prefix + ge + rest.',
        'Inseparable: the prefix blocks ge-.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "gebezahlt".',
          whyWrong: 'Bezahlen is inseparable and takes no ge-.',
          correctForm: 'bezahlt'
        },
        {
          mistake: 'Saying "geaufstanden".',
          whyWrong: 'Aufstehen puts ge after the prefix.',
          correctForm: 'aufgestanden'
        },
        {
          mistake: 'Saying "vergestanden".',
          whyWrong: 'Verstehen is inseparable and irregular.',
          correctForm: 'verstanden'
        }
      ],
      examples: [
        { german: 'Ich bin heute früh aufgestanden.', english: 'I got up early today.', breakdown: 'auf + gestanden.' },
        { german: 'Wir haben gestern eingekauft.', english: 'We shopped yesterday.', breakdown: 'ein + gekauft.' },
        { german: 'Sie hat die Rechnung bezahlt.', english: 'She paid the bill.', breakdown: 'be- blocks ge-.' },
        { german: 'Ich habe den Text verstanden.', english: 'I understood the text.', breakdown: 'verstehen -> verstanden.' },
        { german: 'Hast du den Antrag schon beantragt?', english: 'Have you already applied for the permit/application?', breakdown: 'beantragen -> beantragt.' },
        { german: 'Er hat die Tür zugemacht.', english: 'He closed the door.', breakdown: 'zu + gemacht.' }
      ],
      comparisons: [
        {
          concept: 'Prefix position',
          explanation: 'Separable prefixes stand outside the core and allow ge inside. Inseparable prefixes are glued to the verb and block ge.'
        }
      ],
      quickSummary: [
        'Separable participle: prefix + ge + verb core.',
        'Inseparable participle: no ge.',
        'Be-, er-, ver-, ent-, ge-, zer- are usually inseparable.',
        '-ieren verbs also skip ge.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the participle of einkaufen?',
          answer: 'eingekauft',
          explanation: 'Ein is separable, so ge goes after the prefix.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe den Kurs ___. (bezahlen)',
          answer: 'bezahlt',
          explanation: 'Bezahlen is inseparable and takes no ge-.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct participle of aufstehen.',
          options: ['geaufstanden', 'aufgestanden', 'aufstehen'],
          correctIndex: 1,
          explanation: 'Separable prefix + ge + participle core.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I called the doctor.',
          correctAnswer: 'Ich habe den Arzt angerufen.',
          explanation: 'Anrufen becomes angerufen.'
        }
      ]
    },
    reviewCards: [
      { front: 'einkaufen in Perfekt', back: 'eingekauft' },
      { front: 'bezahlen in Perfekt', back: 'bezahlt' }
    ],
    relatedTopics: ['a2-separable-verbs-present-perfekt', 'a2-inseparable-verbs-basics']
  }),
  createA2Topic({
    id: 'a2-mixed-verbs',
    category: 'Tenses',
    title: 'Mixed Verbs: gebracht, gedacht, gekannt',
    shortDescription: 'Learn verbs that mix regular endings with stem changes.',
    whyItMatters: 'Mixed verbs are few but common, especially bringen, denken, kennen, wissen, and nennen.',
    difficulty: 'medium',
    estimatedMinutes: 18,
    prerequisites: ['a2-regular-participles', 'a2-irregular-participles'],
    tags: ['mixed verbs', 'participles', 'perfekt'],
    lesson: {
      overview: 'Mixed verbs behave partly like regular verbs and partly like irregular verbs.',
      coreRule: 'Mixed participles usually use ge-...-t like regular verbs, but the stem changes: bringen -> gebracht, denken -> gedacht, kennen -> gekannt.',
      detailedExplanation: [
        'Bringen becomes gebracht, not gebringt.',
        'Denken becomes gedacht, not gedenkt.',
        'Kennen becomes gekannt, not gekennt.',
        'These verbs usually form Perfekt with haben.',
        'They are common enough to memorize as set forms.'
      ],
      structurePatterns: [
        'bringen -> gebracht',
        'denken -> gedacht',
        'kennen -> gekannt',
        'wissen -> gewusst',
        'nennen -> genannt'
      ],
      memoryTips: [
        'Mixed verbs: regular -t ending, irregular stem.',
        'Learn them in sentences: Ich habe daran gedacht.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "gebringt".',
          whyWrong: 'Bringen is mixed.',
          correctForm: 'gebracht'
        },
        {
          mistake: 'Saying "gedenkt" for everyday "thought".',
          whyWrong: 'Denken forms gedacht.',
          correctForm: 'Ich habe gedacht.'
        },
        {
          mistake: 'Confusing kennen and können.',
          whyWrong: 'Kennen means know a person/place; können means can.',
          correctForm: 'Ich habe ihn gekannt. Ich habe das gekonnt.'
        }
      ],
      examples: [
        { german: 'Ich habe die Unterlagen mitgebracht.', english: 'I brought the documents.', breakdown: 'mitbringen -> mitgebracht.' },
        { german: 'Hast du an deinen Termin gedacht?', english: 'Did you remember your appointment?', breakdown: 'denken -> gedacht.' },
        { german: 'Ich habe die Antwort nicht gewusst.', english: 'I did not know the answer.', breakdown: 'wissen -> gewusst.' },
        { german: 'Wir haben den Vermieter schon gekannt.', english: 'We already knew the landlord.', breakdown: 'kennen -> gekannt.' },
        { german: 'Sie hat ihren Sohn Paul genannt.', english: 'She named her son Paul.', breakdown: 'nennen -> genannt.' },
        { german: 'Er hat mir Kaffee gebracht.', english: 'He brought me coffee.', breakdown: 'bringen -> gebracht.' }
      ],
      comparisons: [
        {
          concept: 'Regular shell, irregular middle',
          explanation: 'Mixed participles often look regular on the outside with ge- and -t, but the stem changes inside.'
        }
      ],
      quickSummary: [
        'Mixed verbs use -t but change stem.',
        'bringen -> gebracht.',
        'denken -> gedacht.',
        'kennen -> gekannt.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the participle of bringen?',
          answer: 'gebracht',
          explanation: 'Bringen is a mixed verb.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe an dich ___. (denken)',
          answer: 'gedacht',
          explanation: 'Denken becomes gedacht.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct participle of kennen.',
          options: ['gekennt', 'gekannt', 'gekennen'],
          correctIndex: 1,
          explanation: 'Kennen becomes gekannt.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I brought the documents.',
          correctAnswer: 'Ich habe die Unterlagen gebracht.',
          explanation: 'Bringen becomes gebracht.'
        }
      ]
    },
    reviewCards: [
      { front: 'bringen, denken, kennen participles', back: 'gebracht, gedacht, gekannt' },
      { front: 'What is a mixed verb?', back: 'It has a stem change but often uses ge-...-t.' }
    ],
    relatedTopics: ['a2-irregular-participles', 'a2-verbs-with-prepositions']
  }),
  createA2Topic({
    id: 'a2-praeteritum-sein-haben-modals',
    category: 'Tenses',
    title: 'Präteritum of sein, haben, and Modal Verbs',
    shortDescription: 'Use war, hatte, konnte, musste, wollte, and durfte in everyday past speech.',
    whyItMatters: 'These short past forms are common in conversation and easier than long Perfekt modal sentences.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-spoken-vs-written-past', 'a2-modal-verbs-perfekt-intro'],
    tags: ['präteritum', 'modal verbs', 'past tense'],
    lesson: {
      overview: 'Even though Perfekt is the main spoken past, sein, haben, and modal verbs often use Präteritum in daily speech.',
      coreRule: 'Use war for was, hatte for had, and modal Präteritum forms like konnte, musste, wollte, durfte with an infinitive.',
      detailedExplanation: [
        'Sein: ich war, du warst, er war, wir waren, ihr wart, sie waren.',
        'Haben: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten.',
        'Können becomes konnte; müssen becomes musste; wollen becomes wollte; dürfen becomes durfte.',
        'The modal Präteritum still sends the main verb to the end: Ich musste arbeiten.',
        'These forms are especially useful for excuses, appointments, and explaining what happened.'
      ],
      structurePatterns: [
        'Ich war krank.',
        'Wir hatten keine Zeit.',
        'Ich konnte nicht kommen.',
        'Sie musste länger arbeiten.'
      ],
      memoryTips: [
        'War and hatte are spoken German essentials.',
        'Past modal + infinitive is simple: Ich musste gehen.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich bin krank gewesen" every time.',
          whyWrong: 'It is possible, but "Ich war krank" is more common and simpler.',
          correctForm: 'Ich war krank.'
        },
        {
          mistake: 'Forgetting the infinitive after a past modal.',
          whyWrong: 'The modal needs an action verb unless the context is very clear.',
          correctForm: 'Ich konnte nicht kommen.'
        },
        {
          mistake: 'Using durfte for ability.',
          whyWrong: 'Durfte means was allowed; konnte means could/was able.',
          correctForm: 'Ich konnte kommen. Ich durfte kommen.'
        }
      ],
      examples: [
        { german: 'Ich war gestern krank.', english: 'I was sick yesterday.', breakdown: 'war from sein.' },
        { german: 'Wir hatten keinen Termin.', english: 'We did not have an appointment.', breakdown: 'hatten from haben.' },
        { german: 'Ich konnte nicht zur Arbeit kommen.', english: 'I could not come to work.', breakdown: 'konnte + infinitive.' },
        { german: 'Sie musste den Zug nehmen.', english: 'She had to take the train.', breakdown: 'musste + infinitive.' },
        { german: 'Wir wollten eine größere Wohnung finden.', english: 'We wanted to find a bigger apartment.', breakdown: 'wollten + infinitive.' },
        { german: 'Durftest du früher gehen?', english: 'Were you allowed to leave earlier?', breakdown: 'durftest + infinitive.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt vs Präteritum with modals',
          explanation: 'Ich habe arbeiten müssen is correct, but Ich musste arbeiten is simpler and very common.'
        }
      ],
      quickSummary: [
        'Sein past: war.',
        'Haben past: hatte.',
        'Modal past forms: konnte, musste, wollte, durfte.',
        'Past modal + infinitive at the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the Präteritum form of ich bin?',
          answer: 'ich war',
          explanation: 'War is the common spoken past form of sein.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern nicht kommen. (können)',
          answer: 'konnte',
          explanation: 'Können becomes konnte.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is natural spoken German?',
          options: ['Ich musste arbeiten.', 'Ich gemusst arbeiten.', 'Ich war arbeiten müssen.'],
          correctIndex: 0,
          explanation: 'Musste + infinitive is a common past modal pattern.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We had no time.',
          correctAnswer: 'Wir hatten keine Zeit.',
          explanation: 'Hatten is the past of haben.'
        }
      ]
    },
    reviewCards: [
      { front: 'sein and haben in Präteritum', back: 'war, hatte' },
      { front: 'können/müssen/wollen/dürfen past', back: 'konnte, musste, wollte, durfte' }
    ],
    relatedTopics: ['a2-modal-verbs-perfekt-intro', 'a2-kein-cases']
  }),
  createA2Topic({
    id: 'a2-future-present-werden',
    category: 'Tenses',
    title: 'Future Meaning: Present Tense and werden',
    shortDescription: 'Talk about future plans naturally with present tense, and recognize werden + infinitive.',
    whyItMatters: 'German often uses present tense for future plans, especially with time expressions like morgen and nächste Woche.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a1-present-for-future', 'a2-present-word-order-bridge'],
    tags: ['future', 'present tense', 'werden'],
    lesson: {
      overview: 'You do not need werden for most everyday future plans. Present tense plus a time word is natural.',
      coreRule: 'Use present tense with a future time expression for normal plans; use werden + infinitive to emphasize prediction, assumption, or future framing.',
      detailedExplanation: [
        'Morgen gehe ich zum Arzt is a complete future sentence.',
        'Nächste Woche schreiben wir einen Test also uses present tense for a future event.',
        'Werden + infinitive places werden in position 2 and the main verb at the end: Ich werde morgen anrufen.',
        'Werden can sound more formal, planned, or predictive than simple present.',
        'At A2, actively use present tense for future and recognize werden + infinitive.'
      ],
      structurePatterns: [
        'Present future: Morgen arbeite ich.',
        'Present future: Am Freitag fahren wir nach Köln.',
        'Werden future: Ich werde dich später anrufen.',
        'Question: Wirst du morgen kommen?'
      ],
      memoryTips: [
        'If you have a clear future time word, present tense is enough.',
        'Werden is useful, but do not overuse it in daily plans.'
      ],
      commonMistakes: [
        {
          mistake: 'Using werden for every future sentence.',
          whyWrong: 'German commonly uses present tense with time expressions.',
          correctForm: 'Morgen fahre ich nach Berlin.'
        },
        {
          mistake: 'Putting the infinitive after werden immediately.',
          whyWrong: 'The infinitive goes to the end.',
          correctForm: 'Ich werde morgen nach Berlin fahren.'
        },
        {
          mistake: 'Confusing werden with bekommen.',
          whyWrong: 'Werden means become/will; bekommen means receive.',
          correctForm: 'Ich werde müde. Ich bekomme eine E-Mail.'
        }
      ],
      examples: [
        { german: 'Morgen habe ich ein Vorstellungsgespräch.', english: 'Tomorrow I have a job interview.', breakdown: 'Present tense future.' },
        { german: 'Am Montag gehen wir zur Ausländerbehörde.', english: 'On Monday we are going to the immigration office.', breakdown: 'Present tense future.' },
        { german: 'Ich rufe dich später an.', english: 'I will call you later.', breakdown: 'Present tense future with später.' },
        { german: 'Ich werde dir morgen schreiben.', english: 'I will write to you tomorrow.', breakdown: 'werden + infinitive.' },
        { german: 'Das wird bestimmt teuer.', english: 'That will probably be expensive.', breakdown: 'prediction/assumption.' },
        { german: 'Wirst du am Wochenende arbeiten?', english: 'Will you work on the weekend?', breakdown: 'werden question.' }
      ],
      comparisons: [
        {
          concept: 'Morgen gehe ich vs Ich werde gehen',
          explanation: 'Morgen gehe ich sounds normal for a plan. Ich werde gehen can sound more formal or emphatic.'
        }
      ],
      quickSummary: [
        'Present tense + future time word is normal.',
        'Werden + infinitive is useful but not always needed.',
        'With werden, infinitive goes to the end.',
        'Werden can express prediction or assumption.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Can "Morgen arbeite ich" mean "I will work tomorrow"?',
          answer: 'Yes',
          explanation: 'Present tense with a future time word often has future meaning.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich werde dich später ___. (anrufen)',
          answer: 'anrufen',
          explanation: 'With werden, the infinitive goes at the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence sounds natural for a future plan?',
          options: ['Morgen gehe ich zum Arzt.', 'Morgen ich werde zum Arzt.', 'Ich morgen werde gehen zum Arzt.'],
          correctIndex: 0,
          explanation: 'Present tense with morgen is natural.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I will send the email tomorrow.',
          correctAnswer: 'Ich werde morgen die E-Mail schicken.',
          explanation: 'Werden is second; schicken goes to the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Most common future in daily German', back: 'Present tense + future time word.' },
      { front: 'werden future pattern', back: 'werden in position 2 + infinitive at the end.' }
    ],
    relatedTopics: ['a2-main-clause-v2', 'a2-sentence-brackets']
  }),
  createA2Topic({
    id: 'a2-main-clause-v2',
    category: 'Word Order',
    title: 'Main Clause Word Order',
    shortDescription: 'Master the verb-second rule in longer A2 sentences.',
    whyItMatters: 'Correct main-clause word order makes even longer sentences easy to understand.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-present-word-order-bridge'],
    tags: ['word order', 'main clauses', 'v2'],
    lesson: {
      overview: 'Main clauses can start with the subject, time, place, object, or connector-like adverb. The conjugated verb still stays second.',
      coreRule: 'In a German main clause, the conjugated verb is the second sentence element.',
      detailedExplanation: [
        'The first element can be one word or a whole phrase: Morgen um acht is one time element.',
        'When something other than the subject is first, the subject usually comes after the verb.',
        'Objects and adverbs can move for emphasis, but the verb-second rule remains stable.',
        'Coordinating connectors like und and aber do not take position 1 when they connect two main clauses.',
        'Adverbial connectors like deshalb usually occupy position 1 and cause inversion.'
      ],
      structurePatterns: [
        'Ich gehe morgen zum Arzt.',
        'Morgen gehe ich zum Arzt.',
        'Den Termin habe ich vergessen.',
        'Deshalb rufe ich heute an.'
      ],
      memoryTips: [
        'Do not count tiny words; count sentence elements.',
        'Find the conjugated verb. It is the anchor.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Morgen ich gehe".',
          whyWrong: 'Morgen takes position 1, so the verb must be position 2.',
          correctForm: 'Morgen gehe ich.'
        },
        {
          mistake: 'Treating deshalb like und.',
          whyWrong: 'Deshalb occupies a sentence position and causes inversion.',
          correctForm: 'Deshalb bleibe ich zu Hause.'
        },
        {
          mistake: 'Putting both subject and time before the verb.',
          whyWrong: 'Only one element can come before the conjugated verb in a normal main clause.',
          correctForm: 'Heute arbeite ich im Büro.'
        }
      ],
      examples: [
        { german: 'Ich lerne jeden Abend Deutsch.', english: 'I study German every evening.', breakdown: 'Subject first, verb second.' },
        { german: 'Jeden Abend lerne ich Deutsch.', english: 'Every evening I study German.', breakdown: 'Time first, verb second.' },
        { german: 'Den neuen Vertrag unterschreibe ich morgen.', english: 'I will sign the new contract tomorrow.', breakdown: 'Object first for emphasis.' },
        { german: 'Deshalb nehme ich den Bus.', english: 'Therefore I take the bus.', breakdown: 'Deshalb first causes inversion.' },
        { german: 'Am Bahnhof wartet meine Schwester.', english: 'My sister is waiting at the station.', breakdown: 'Place first, verb second.' },
        { german: 'Heute kann ich leider nicht kommen.', english: 'Unfortunately I cannot come today.', breakdown: 'Modal stays second.' }
      ],
      comparisons: [
        {
          concept: 'Position 2 means second element',
          explanation: 'A phrase like "am Montagmorgen" counts as one element before the verb.'
        }
      ],
      quickSummary: [
        'Main clause verb = second element.',
        'First element can be subject, time, place, object, or adverb.',
        'If time/place comes first, subject comes after verb.',
        'Deshalb/deswegen/trotzdem cause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is wrong with "Heute ich arbeite"?',
          answer: 'The verb is not in position 2.',
          explanation: 'Correct: Heute arbeite ich.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Morgen ___ ich zum Arzt. (gehen)',
          answer: 'gehe',
          explanation: 'Morgen is first, so the verb must be second.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct sentence.',
          options: ['Deshalb ich bleibe zu Hause.', 'Deshalb bleibe ich zu Hause.', 'Deshalb zu Hause bleibe ich.'],
          correctIndex: 1,
          explanation: 'Deshalb causes inversion: verb then subject.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: On Friday I have an appointment.',
          correctAnswer: 'Am Freitag habe ich einen Termin.',
          explanation: 'Time phrase first, verb second.'
        }
      ]
    },
    reviewCards: [
      { front: 'German main clause anchor', back: 'The conjugated verb in position 2.' },
      { front: 'Heute + ich + arbeiten', back: 'Heute arbeite ich.' }
    ],
    relatedTopics: ['a2-inversion-time-place', 'a2-adverbial-connectors']
  }),
  createA2Topic({
    id: 'a2-inversion-time-place',
    category: 'Word Order',
    title: 'Inversion after Time and Place Expressions',
    shortDescription: 'Start sentences with time or place without breaking V2.',
    whyItMatters: 'German speakers often start with time to organize plans, stories, and explanations.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a2-main-clause-v2'],
    tags: ['word order', 'inversion', 'time', 'place'],
    lesson: {
      overview: 'Inversion means the subject moves after the conjugated verb because another element comes first.',
      coreRule: 'When a time, place, object, or adverbial phrase is in position 1, the conjugated verb stays in position 2 and the subject follows it.',
      detailedExplanation: [
        'German often starts with time: Heute, morgen, am Montag, nächste Woche.',
        'Place can also come first: Im Büro arbeite ich konzentriert.',
        'The first phrase can be long, but it still counts as one element.',
        'Inversion is not a question here. It is normal main-clause word order after a fronted element.',
        'Use inversion to make your speech less repetitive than always starting with ich.'
      ],
      structurePatterns: [
        'Heute arbeite ich bis sechs.',
        'Nach dem Kurs gehe ich einkaufen.',
        'In der Pause rufe ich dich an.',
        'Vor dem Termin trinke ich einen Kaffee.'
      ],
      memoryTips: [
        'Fronted phrase + verb + subject.',
        'After the first comma-like idea, expect the verb immediately.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Nach dem Kurs ich gehe".',
          whyWrong: 'The verb must come directly after the first phrase.',
          correctForm: 'Nach dem Kurs gehe ich.'
        },
        {
          mistake: 'Thinking inversion only happens in questions.',
          whyWrong: 'It also happens in statements after a fronted element.',
          correctForm: 'Heute habe ich Zeit.'
        },
        {
          mistake: 'Putting two separate elements before the verb.',
          whyWrong: 'Normal V2 allows one first-position element.',
          correctForm: 'Heute gehe ich nach der Arbeit einkaufen.'
        }
      ],
      examples: [
        { german: 'Nach der Arbeit kaufe ich Brot.', english: 'After work I buy bread.', breakdown: 'Time phrase first, verb second.' },
        { german: 'Im Büro trinke ich viel Kaffee.', english: 'In the office I drink a lot of coffee.', breakdown: 'Place first, verb second.' },
        { german: 'Um acht fährt mein Zug.', english: 'My train leaves at eight.', breakdown: 'Time first.' },
        { german: 'Vor dem Gespräch bin ich nervös.', english: 'Before the interview I am nervous.', breakdown: 'Fronted phrase.' },
        { german: 'Heute Abend möchte ich kochen.', english: 'This evening I would like to cook.', breakdown: 'Modal in second position.' },
        { german: 'Nach dem Essen rufen wir den Vermieter an.', english: 'After dinner we call the landlord.', breakdown: 'Separable prefix closes sentence.' }
      ],
      comparisons: [
        {
          concept: 'Question inversion vs statement inversion',
          explanation: 'Kommst du? is a question with verb first. Heute kommst du is a statement with a fronted time phrase.'
        }
      ],
      quickSummary: [
        'Time/place first causes inversion.',
        'Verb stays second.',
        'Subject often follows the verb.',
        'Use it to vary your sentences naturally.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct "Morgen ich komme später."',
          answer: 'Morgen komme ich später.',
          explanation: 'Morgen first, verb second.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nach dem Kurs ___ ich nach Hause. (gehen)',
          answer: 'gehe',
          explanation: 'The verb follows the first phrase.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Im Büro ich arbeite.', 'Im Büro arbeite ich.', 'Ich im Büro arbeite.'],
          correctIndex: 1,
          explanation: 'Place first, verb second.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: After the appointment I go shopping.',
          correctAnswer: 'Nach dem Termin gehe ich einkaufen.',
          explanation: 'Nach dem Termin first, gehe second.'
        }
      ]
    },
    reviewCards: [
      { front: 'Nach der Arbeit + ich + kochen', back: 'Nach der Arbeit koche ich.' },
      { front: 'Does inversion only mean questions?', back: 'No. It also happens after fronted time/place expressions.' }
    ],
    relatedTopics: ['a2-main-clause-v2', 'a2-adverbial-connectors']
  }),
  createA2Topic({
    id: 'a2-subordinate-clauses',
    category: 'Word Order',
    title: 'Subordinate Clauses with weil, dass, wenn, and ob',
    shortDescription: 'Put the conjugated verb at the end in dependent clauses.',
    whyItMatters: 'These clauses let you explain reasons, report information, describe conditions, and ask indirect questions.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a1-subordinate-clauses-weil', 'a1-subordinate-clauses-dass'],
    tags: ['subordinate clauses', 'word order', 'connectors'],
    lesson: {
      overview: 'Subordinate clauses do not stand fully alone. They depend on another clause and push the conjugated verb to the end.',
      coreRule: 'After weil, dass, wenn, and ob, the conjugated verb goes to the end of that clause.',
      detailedExplanation: [
        'Weil gives a reason: Ich bleibe zu Hause, weil ich krank bin.',
        'Dass reports a statement or thought: Ich glaube, dass der Termin wichtig ist.',
        'Wenn means if/when for repeated or conditional situations: Wenn ich Zeit habe, rufe ich dich an.',
        'Ob introduces yes/no uncertainty in indirect questions: Ich weiß nicht, ob er kommt.',
        'If the subordinate clause comes first, the main clause begins with the conjugated verb: Weil ich krank bin, bleibe ich zu Hause.'
      ],
      structurePatterns: [
        'Main clause + weil + subject + rest + verb.',
        'Ich glaube, dass + subject + rest + verb.',
        'Wenn + subject + rest + verb, + verb + subject...',
        'Ich weiß nicht, ob + subject + rest + verb.'
      ],
      memoryTips: [
        'Subordinate connector is a verb magnet: it pulls the conjugated verb to the end.',
        'If the subordinate clause comes first, the main clause answers with verb first.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "weil ich bin krank".',
          whyWrong: 'After weil, the conjugated verb goes to the end.',
          correctForm: 'weil ich krank bin'
        },
        {
          mistake: 'Forgetting inversion after a fronted subordinate clause.',
          whyWrong: 'The whole subordinate clause takes position 1.',
          correctForm: 'Wenn ich Zeit habe, rufe ich dich an.'
        },
        {
          mistake: 'Using ob for w-questions.',
          whyWrong: 'Ob is for yes/no uncertainty; w-words stay as w-words.',
          correctForm: 'Ich weiß nicht, wann der Zug kommt.'
        }
      ],
      examples: [
        { german: 'Ich bleibe zu Hause, weil ich Fieber habe.', english: 'I am staying home because I have a fever.', breakdown: 'habe at the end.' },
        { german: 'Sie sagt, dass der Kurs morgen beginnt.', english: 'She says that the course starts tomorrow.', breakdown: 'beginnt at the end.' },
        { german: 'Wenn ich Zeit habe, rufe ich dich an.', english: 'If I have time, I will call you.', breakdown: 'Subordinate first, main verb follows.' },
        { german: 'Ich weiß nicht, ob der Schalter noch offen ist.', english: 'I do not know whether the counter is still open.', breakdown: 'ob + verb at end.' },
        { german: 'Wir kommen später, weil der Zug Verspätung hat.', english: 'We are coming later because the train is delayed.', breakdown: 'hat at end.' },
        { german: 'Kannst du fragen, wann der Termin ist?', english: 'Can you ask when the appointment is?', breakdown: 'indirect w-question with verb at end.' }
      ],
      comparisons: [
        {
          concept: 'Denn vs weil',
          explanation: 'Denn connects two main clauses and keeps normal word order. Weil creates a subordinate clause and sends the verb to the end.'
        }
      ],
      quickSummary: [
        'Weil/dass/wenn/ob send the verb to the end.',
        'Ob is for yes/no uncertainty.',
        'Wenn can mean if or when.',
        'Fronted subordinate clause causes main-clause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct: "weil ich bin krank"',
          answer: 'weil ich krank bin',
          explanation: 'The conjugated verb goes to the end.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ob er morgen ___. (kommen)',
          answer: 'kommt',
          explanation: 'In subordinate clauses, the conjugated verb goes at the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Ich komme nicht, weil ich krank bin.', 'Ich komme nicht, weil ich bin krank.', 'Ich komme nicht, weil krank ich bin.'],
          correctIndex: 0,
          explanation: 'Weil sends bin to the end.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: If I have time, I call you.',
          correctAnswer: 'Wenn ich Zeit habe, rufe ich dich an.',
          explanation: 'Habe ends the subordinate clause; rufe starts the main clause.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb position after weil/dass/wenn/ob', back: 'At the end of the subordinate clause.' },
      { front: 'ob meaning', back: 'whether/if for yes-no uncertainty.' }
    ],
    relatedTopics: ['a2-indirect-questions', 'a2-coordinate-connectors']
  }),
  createA2Topic({
    id: 'a2-sentence-brackets',
    category: 'Word Order',
    title: 'Sentence Brackets',
    shortDescription: 'Understand how German splits verb meaning across the sentence.',
    whyItMatters: 'Sentence brackets explain why German verbs often appear in two places.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-main-clause-v2', 'a2-perfekt-depth', 'a2-modal-verbs-deeper'],
    tags: ['word order', 'sentence brackets', 'verbs'],
    lesson: {
      overview: 'German often opens a sentence bracket with the conjugated verb and closes it with an infinitive, participle, or separable prefix.',
      coreRule: 'The conjugated verb stands early; the unfinished verb part closes the bracket near the end.',
      detailedExplanation: [
        'Modal bracket: Ich muss morgen früh arbeiten. Muss opens; arbeiten closes.',
        'Perfekt bracket: Ich habe den Termin vergessen. Habe opens; vergessen closes.',
        'Separable bracket: Ich rufe dich später an. Rufe opens; an closes.',
        'Future bracket: Ich werde morgen kommen. Werde opens; kommen closes.',
        'Everything between the bracket pieces gives time, objects, manner, place, and details.'
      ],
      structurePatterns: [
        'Modal: Ich muss ... arbeiten.',
        'Perfekt: Ich habe ... gearbeitet.',
        'Separable: Ich rufe ... an.',
        'Future: Ich werde ... kommen.'
      ],
      memoryTips: [
        'If the sentence feels unfinished, wait for the closing verb piece.',
        'German likes to build suspense with the action at the end.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting the infinitive too early with modals.',
          whyWrong: 'The infinitive closes the bracket.',
          correctForm: 'Ich muss morgen zum Arzt gehen.'
        },
        {
          mistake: 'Forgetting separable prefixes.',
          whyWrong: 'The prefix is part of the verb meaning.',
          correctForm: 'Ich rufe dich an.'
        },
        {
          mistake: 'Ending Perfekt before adding important details.',
          whyWrong: 'Details often sit inside the bracket before the participle.',
          correctForm: 'Ich habe gestern im Büro gearbeitet.'
        }
      ],
      examples: [
        { german: 'Ich muss morgen früh zum Amt gehen.', english: 'I have to go to the office early tomorrow.', breakdown: 'muss ... gehen.' },
        { german: 'Wir haben den Termin leider verpasst.', english: 'Unfortunately we missed the appointment.', breakdown: 'haben ... verpasst.' },
        { german: 'Sie ruft nach der Arbeit ihre Mutter an.', english: 'She calls her mother after work.', breakdown: 'ruft ... an.' },
        { german: 'Ich werde dir später die Nummer schicken.', english: 'I will send you the number later.', breakdown: 'werde ... schicken.' },
        { german: 'Kannst du mir morgen beim Umzug helfen?', english: 'Can you help me with the move tomorrow?', breakdown: 'kannst ... helfen.' },
        { german: 'Er ist gestern um sieben aufgestanden.', english: 'He got up at seven yesterday.', breakdown: 'ist ... aufgestanden.' }
      ],
      comparisons: [
        {
          concept: 'English verb cluster vs German bracket',
          explanation: 'English keeps verb pieces closer together. German often separates them and places details between.'
        }
      ],
      quickSummary: [
        'Conjugated verb opens the bracket.',
        'Infinitive, participle, or prefix closes it.',
        'Modals, Perfekt, separable verbs, and werden all use brackets.',
        'Listen for the ending piece before translating.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "Ich habe den Bus verpasst", what closes the bracket?',
          answer: 'verpasst',
          explanation: 'Habe opens the Perfekt bracket; verpasst closes it.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich muss morgen früh ___. (arbeiten)',
          answer: 'arbeiten',
          explanation: 'The infinitive closes the modal bracket.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence has a correct modal bracket?',
          options: ['Ich muss gehen morgen.', 'Ich muss morgen gehen.', 'Ich gehen muss morgen.'],
          correctIndex: 1,
          explanation: 'Muss opens; gehen closes.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I will call you later.',
          correctAnswer: 'Ich rufe dich später an.',
          explanation: 'Anrufen splits; an closes the bracket.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modal bracket example', back: 'Ich muss morgen arbeiten.' },
      { front: 'Perfekt bracket example', back: 'Ich habe gestern gearbeitet.' }
    ],
    relatedTopics: ['a2-modal-verbs-deeper', 'a2-separable-verbs-present-perfekt', 'a2-future-present-werden']
  }),
  createA2Topic({
    id: 'a2-coordinate-connectors',
    category: 'Word Order',
    title: 'Connectors: und, aber, oder, denn, sondern',
    shortDescription: 'Connect main clauses without changing word order.',
    whyItMatters: 'These connectors make your speech smoother while keeping grammar manageable.',
    difficulty: 'easy',
    estimatedMinutes: 20,
    prerequisites: ['a1-main-clause-connectors'],
    tags: ['connectors', 'word order', 'main clauses'],
    lesson: {
      overview: 'Und, aber, oder, denn, and sondern connect equal sentence parts or main clauses.',
      coreRule: 'These coordinating connectors do not send the verb to the end. The clause after them keeps normal main-clause word order.',
      detailedExplanation: [
        'Und adds information: Ich lerne Deutsch und ich arbeite in Berlin.',
        'Aber shows contrast: Ich habe Zeit, aber ich bin müde.',
        'Oder gives alternatives: Wir fahren mit dem Zug oder wir nehmen den Bus.',
        'Denn gives a reason with main-clause word order: Ich bleibe zu Hause, denn ich bin krank.',
        'Sondern corrects a negative statement: Ich trinke keinen Kaffee, sondern Tee.'
      ],
      structurePatterns: [
        'Clause 1, und clause 2.',
        'Clause 1, aber clause 2.',
        'Clause 1, denn clause 2.',
        'nicht/kein ..., sondern ...'
      ],
      memoryTips: [
        'ADUSO-style connectors keep normal word order.',
        'Sondern needs a correction after a negative.'
      ],
      commonMistakes: [
        {
          mistake: 'Sending the verb to the end after denn.',
          whyWrong: 'Denn connects main clauses and keeps normal word order.',
          correctForm: 'Ich bleibe zu Hause, denn ich bin krank.'
        },
        {
          mistake: 'Using sondern without a negative first part.',
          whyWrong: 'Sondern corrects a negative statement.',
          correctForm: 'Ich möchte keinen Tee, sondern Kaffee.'
        },
        {
          mistake: 'Using aber when a correction after negation needs sondern.',
          whyWrong: 'After nicht/kein with correction, sondern is often the right connector.',
          correctForm: 'Das ist nicht mein Pass, sondern mein Ausweis.'
        }
      ],
      examples: [
        { german: 'Ich gehe einkaufen und danach koche ich.', english: 'I go shopping and after that I cook.', breakdown: 'Und connects main ideas.' },
        { german: 'Ich habe einen Termin, aber ich kann später kommen.', english: 'I have an appointment, but I can come later.', breakdown: 'Aber keeps normal word order.' },
        { german: 'Nimmst du den Bus oder fährst du mit dem Fahrrad?', english: 'Are you taking the bus or going by bike?', breakdown: 'Oder gives alternatives.' },
        { german: 'Ich bleibe zu Hause, denn ich bin krank.', english: 'I am staying home because I am sick.', breakdown: 'Denn + main clause.' },
        { german: 'Das ist nicht teuer, sondern sehr günstig.', english: 'That is not expensive, but very affordable.', breakdown: 'Sondern corrects.' },
        { german: 'Wir suchen keine WG, sondern eine eigene Wohnung.', english: 'We are not looking for a shared flat, but our own apartment.', breakdown: 'Kein + sondern.' }
      ],
      comparisons: [
        {
          concept: 'Denn vs weil',
          explanation: 'Denn keeps main-clause word order. Weil sends the verb to the end.'
        }
      ],
      quickSummary: [
        'Und, aber, oder, denn, sondern connect equal parts.',
        'They do not send the verb to the end.',
        'Denn = reason with main-clause order.',
        'Sondern corrects a negative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does denn send the verb to the end?',
          answer: 'No',
          explanation: 'Denn keeps main-clause word order.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich trinke keinen Kaffee, ___ Tee.',
          answer: 'sondern',
          explanation: 'Sondern corrects a negative statement.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct reason sentence with denn.',
          options: ['Ich bleibe, denn ich krank bin.', 'Ich bleibe, denn ich bin krank.', 'Ich bleibe, denn bin ich krank.'],
          correctIndex: 1,
          explanation: 'Denn keeps normal word order: ich bin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am not tired, but hungry.',
          correctAnswer: 'Ich bin nicht müde, sondern hungrig.',
          explanation: 'Nicht + correction uses sondern.'
        }
      ]
    },
    reviewCards: [
      { front: 'Does denn change word order?', back: 'No. It keeps main-clause word order.' },
      { front: 'When to use sondern?', back: 'After a negative when correcting it.' }
    ],
    relatedTopics: ['a2-subordinate-clauses', 'a2-adverbial-connectors']
  }),
  createA2Topic({
    id: 'a2-adverbial-connectors',
    category: 'Word Order',
    title: 'Adverbial Connectors: deshalb, trotzdem, dann, danach',
    shortDescription: 'Use connectors that occupy position 1 and cause inversion.',
    whyItMatters: 'These connectors let you tell stories, explain consequences, and organize plans naturally.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-main-clause-v2'],
    tags: ['connectors', 'adverbs', 'word order'],
    lesson: {
      overview: 'Words like deshalb, deswegen, trotzdem, dann, danach, zuerst, and später are connector-adverbs. They behave like a first sentence element.',
      coreRule: 'When an adverbial connector starts a main clause, the conjugated verb comes immediately after it.',
      detailedExplanation: [
        'Deshalb and deswegen show consequence: Der Zug fällt aus. Deshalb nehme ich den Bus.',
        'Trotzdem shows contrast against expectation: Es regnet. Trotzdem gehe ich spazieren.',
        'Dann and danach show sequence: Zuerst arbeite ich. Danach gehe ich einkaufen.',
        'Zuerst and später help structure daily plans or stories.',
        'These words are not like und. They take position 1, so they trigger inversion.'
      ],
      structurePatterns: [
        'Deshalb + verb + subject + rest.',
        'Trotzdem + verb + subject + rest.',
        'Danach + verb + subject + rest.',
        'Zuerst + verb + subject + rest.'
      ],
      memoryTips: [
        'If the connector can answer "when/why/how next?", it probably counts as position 1.',
        'After deshalb, trotzdem, danach: verb immediately.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Deshalb ich komme später".',
          whyWrong: 'Deshalb occupies position 1, so the verb must be second.',
          correctForm: 'Deshalb komme ich später.'
        },
        {
          mistake: 'Using trotzdem like aber without inversion.',
          whyWrong: 'Trotzdem is an adverbial connector and causes inversion.',
          correctForm: 'Trotzdem gehe ich zur Arbeit.'
        },
        {
          mistake: 'Confusing deshalb with weil.',
          whyWrong: 'Weil introduces a subordinate reason clause; deshalb introduces a consequence main clause.',
          correctForm: 'Ich bin krank. Deshalb bleibe ich zu Hause.'
        }
      ],
      examples: [
        { german: 'Der Zug ist ausgefallen. Deshalb nehme ich den Bus.', english: 'The train was canceled. Therefore I take the bus.', breakdown: 'Deshalb + verb + subject.' },
        { german: 'Es regnet. Trotzdem gehe ich zum Kurs.', english: 'It is raining. Nevertheless I am going to class.', breakdown: 'Trotzdem causes inversion.' },
        { german: 'Zuerst fülle ich das Formular aus.', english: 'First I fill out the form.', breakdown: 'Zuerst first, verb second.' },
        { german: 'Danach mache ich einen Termin.', english: 'After that I make an appointment.', breakdown: 'Sequence connector.' },
        { german: 'Später rufe ich dich zurück.', english: 'Later I will call you back.', breakdown: 'Time adverb first.' },
        { german: 'Ich habe keine Zeit. Deswegen verschiebe ich den Termin.', english: 'I have no time. That is why I postpone the appointment.', breakdown: 'Deswegen + inversion.' }
      ],
      comparisons: [
        {
          concept: 'Aber vs trotzdem',
          explanation: 'Aber does not cause inversion when connecting clauses. Trotzdem usually starts a new main clause and causes inversion.'
        }
      ],
      quickSummary: [
        'Deshalb/deswegen = consequence.',
        'Trotzdem = contrast despite something.',
        'Dann/danach/zuerst/später = sequence.',
        'These connectors cause inversion when first.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct: "Deshalb ich bin zu spät."',
          answer: 'Deshalb bin ich zu spät.',
          explanation: 'Deshalb first, verb second.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Es regnet. Trotzdem ___ ich zum Supermarkt. (gehen)',
          answer: 'gehe',
          explanation: 'Trotzdem causes inversion.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which connector expresses consequence?',
          options: ['trotzdem', 'deshalb', 'oder'],
          correctIndex: 1,
          explanation: 'Deshalb means therefore/that is why.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: First I work, then I cook.',
          correctAnswer: 'Zuerst arbeite ich, dann koche ich.',
          explanation: 'Zuerst and dann both trigger verb-second order.'
        }
      ]
    },
    reviewCards: [
      { front: 'deshalb word order', back: 'Deshalb komme ich später.' },
      { front: 'trotzdem meaning', back: 'nevertheless / despite that' }
    ],
    relatedTopics: ['a2-main-clause-v2', 'a2-coordinate-connectors']
  }),
  createA2Topic({
    id: 'a2-adjective-endings-definite',
    category: 'Adjectives',
    title: 'Adjective Endings after der, die, das',
    shortDescription: 'Use the weak adjective pattern after definite articles.',
    whyItMatters: 'This pattern appears in phrases like der neue Job, die alte Wohnung, and mit dem netten Kollegen.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-adjective-endings-cases-intro'],
    tags: ['adjectives', 'endings', 'definite articles'],
    lesson: {
      overview: 'After definite articles, the article already shows the grammar clearly. The adjective usually takes weak endings.',
      coreRule: 'After der/die/das and their case forms, adjective endings are mostly -e in simple nominative forms and -en in many other forms.',
      detailedExplanation: [
        'Nominative: der neue Job, die neue Wohnung, das neue Handy, die neuen Kollegen.',
        'Accusative masculine changes to den neuen Job.',
        'Dative forms usually use -en: mit dem neuen Chef, mit der neuen Chefin, mit den neuen Kollegen.',
        'Plural after die uses -en: die neuen Dokumente.',
        'This is called weak declension because the article does the heavy grammar work.'
      ],
      structurePatterns: [
        'der neue Termin',
        'die neue Wohnung',
        'das neue Formular',
        'den neuen Vertrag',
        'mit dem neuen Kollegen'
      ],
      memoryTips: [
        'After der-words, think "e or en".',
        'Dative almost always pushes you toward -en.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "der neuen Job" in nominative.',
          whyWrong: 'Masculine nominative after der uses -e.',
          correctForm: 'der neue Job'
        },
        {
          mistake: 'Saying "mit dem neue Chef".',
          whyWrong: 'Dative after dem uses -en.',
          correctForm: 'mit dem neuen Chef'
        },
        {
          mistake: 'Forgetting -en in plural after die.',
          whyWrong: 'Definite plural adjectives use -en.',
          correctForm: 'die neuen Dokumente'
        }
      ],
      examples: [
        { german: 'Der neue Kollege ist sehr freundlich.', english: 'The new colleague is very friendly.', breakdown: 'der + masculine nominative: neue.' },
        { german: 'Die kleine Apotheke ist um die Ecke.', english: 'The small pharmacy is around the corner.', breakdown: 'die + feminine nominative: kleine.' },
        { german: 'Ich unterschreibe den neuen Vertrag.', english: 'I am signing the new contract.', breakdown: 'den + masculine accusative: neuen.' },
        { german: 'Wir sprechen mit dem netten Vermieter.', english: 'We speak with the nice landlord.', breakdown: 'dative: netten.' },
        { german: 'Ich brauche die wichtigen Unterlagen.', english: 'I need the important documents.', breakdown: 'plural accusative after die: wichtigen.' },
        { german: 'Das neue Formular liegt auf dem Tisch.', english: 'The new form is on the table.', breakdown: 'das + neuter nominative: neue.' }
      ],
      comparisons: [
        {
          concept: 'Weak endings',
          explanation: 'The article der/die/das carries the strong signal, so the adjective usually uses lighter endings.'
        }
      ],
      quickSummary: [
        'After definite articles, use mostly -e or -en.',
        'Nominative singular often uses -e.',
        'Accusative masculine and most dative/plural forms use -en.',
        'Learn common chunks first.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Complete: der ___ Job (neu)',
          answer: 'neue',
          explanation: 'After der in masculine nominative, use -e.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich lese den ___ Vertrag. (neu)',
          answer: 'neuen',
          explanation: 'Den + masculine accusative uses -en.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['mit dem netten Kollegen', 'mit dem nette Kollegen', 'mit den nette Kollegen'],
          correctIndex: 0,
          explanation: 'After dem in dative, adjective takes -en.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The new form is here.',
          correctAnswer: 'Das neue Formular ist hier.',
          explanation: 'Das + neuter nominative uses neue.'
        }
      ]
    },
    reviewCards: [
      { front: 'der + neu + Job', back: 'der neue Job' },
      { front: 'mit dem + nett + Kollegen', back: 'mit dem netten Kollegen' }
    ],
    relatedTopics: ['a2-adjective-endings-indefinite', 'a2-adjective-endings-no-article']
  }),
  createA2Topic({
    id: 'a2-adjective-endings-indefinite',
    category: 'Adjectives',
    title: 'Adjective Endings after ein, kein, and Possessives',
    shortDescription: 'Use mixed adjective endings after ein-words.',
    whyItMatters: 'This is needed for everyday phrases like ein guter Arzt, meine neue Wohnung, and keinen freien Termin.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-adjective-endings-cases-intro', 'a2-possessives-cases'],
    tags: ['adjectives', 'ein-words', 'possessives'],
    lesson: {
      overview: 'After ein-words, the adjective sometimes carries a stronger signal because ein does not always show gender clearly.',
      coreRule: 'After ein/kein/possessives, use stronger adjective endings where the article has no ending, and -en in many changed-case forms.',
      detailedExplanation: [
        'Masculine nominative: ein guter Arzt. The adjective carries -er because ein has no ending.',
        'Neuter nominative/accusative: ein gutes Handy. The adjective carries -es.',
        'Feminine: eine gute Ärztin. Eine already shows feminine, so the adjective uses -e.',
        'Masculine accusative: einen guten Arzt. Einen shows the case, so the adjective uses -en.',
        'The same logic applies to kein and possessives: mein neuer Job, meine neue Wohnung, mein neues Handy.'
      ],
      structurePatterns: [
        'ein guter Arzt',
        'eine gute Ärztin',
        'ein gutes Krankenhaus',
        'einen guten Arzt',
        'mit meinem neuen Kollegen'
      ],
      memoryTips: [
        'If ein has no ending, the adjective must show the missing der/das signal.',
        'After einen/einem/einer, expect adjective -en in many common phrases.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ein gute Arzt".',
          whyWrong: 'Ein has no masculine signal, so the adjective takes -er.',
          correctForm: 'ein guter Arzt'
        },
        {
          mistake: 'Saying "ein gut Handy".',
          whyWrong: 'Neuter nominative needs -es on the adjective after ein.',
          correctForm: 'ein gutes Handy'
        },
        {
          mistake: 'Saying "keinen frei Termin".',
          whyWrong: 'After keinen, adjective takes -en.',
          correctForm: 'keinen freien Termin'
        }
      ],
      examples: [
        { german: 'Ich brauche einen freien Termin.', english: 'I need a free appointment slot.', breakdown: 'einen + masculine accusative: freien.' },
        { german: 'Sie hat eine nette Kollegin.', english: 'She has a nice colleague.', breakdown: 'eine + feminine: nette.' },
        { german: 'Das ist ein gutes Angebot.', english: 'That is a good offer.', breakdown: 'ein + neuter: gutes.' },
        { german: 'Mein neuer Job beginnt im Mai.', english: 'My new job starts in May.', breakdown: 'mein + masculine nominative: neuer.' },
        { german: 'Wir suchen keine teure Wohnung.', english: 'We are not looking for an expensive apartment.', breakdown: 'keine + feminine: teure.' },
        { german: 'Ich spreche mit einem freundlichen Mitarbeiter.', english: 'I am speaking with a friendly employee.', breakdown: 'dative after einem: freundlichen.' }
      ],
      comparisons: [
        {
          concept: 'der gute Arzt vs ein guter Arzt',
          explanation: 'Der already shows masculine nominative, so adjective -e. Ein does not, so adjective -er.'
        }
      ],
      quickSummary: [
        'Ein-words include kein and possessives.',
        'If the article lacks a signal, the adjective carries it.',
        'ein guter, eine gute, ein gutes.',
        'einen/einem/einer often lead to -en.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Why is it "ein guter Arzt"?',
          answer: 'Because ein has no masculine nominative ending, so gut takes -er.',
          explanation: 'The adjective carries the missing signal.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich brauche ein ___ Handy. (gut)',
          answer: 'gutes',
          explanation: 'Neuter after ein needs -es.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['keinen freien Termin', 'keinen freier Termin', 'kein freien Termin'],
          correctIndex: 0,
          explanation: 'Masculine accusative: keinen freien Termin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: My new apartment is bright.',
          correctAnswer: 'Meine neue Wohnung ist hell.',
          explanation: 'Wohnung is feminine; meine neue.'
        }
      ]
    },
    reviewCards: [
      { front: 'ein + gut + Arzt', back: 'ein guter Arzt' },
      { front: 'ein + gut + Handy', back: 'ein gutes Handy' }
    ],
    relatedTopics: ['a2-adjective-endings-definite', 'a2-possessives-cases']
  }),
  createA2Topic({
    id: 'a2-adjective-endings-no-article',
    category: 'Adjectives',
    title: 'Adjective Endings with No Article',
    shortDescription: 'Recognize strong adjective endings in phrases like frischer Kaffee.',
    whyItMatters: 'You see no-article adjective endings in menus, signs, shopping, and general statements.',
    difficulty: 'hard',
    estimatedMinutes: 18,
    prerequisites: ['a2-adjective-endings-cases-intro'],
    tags: ['adjectives', 'no article', 'endings'],
    lesson: {
      overview: 'When there is no article, the adjective has to carry more grammar information.',
      coreRule: 'Without an article, the adjective often takes endings similar to der-words: guter Kaffee, frische Milch, kaltes Wasser.',
      detailedExplanation: [
        'Masculine nominative often uses -er: frischer Kaffee.',
        'Feminine nominative/accusative often uses -e: frische Milch.',
        'Neuter nominative/accusative often uses -es: kaltes Wasser.',
        'Plural often uses -e in nominative/accusative: frische Brötchen.',
        'At A2, this is mostly for recognition and common phrases, not perfect table mastery.'
      ],
      structurePatterns: [
        'guter Kaffee',
        'frische Milch',
        'kaltes Wasser',
        'frische Brötchen',
        'mit gutem Kaffee'
      ],
      memoryTips: [
        'No article means the adjective does more work.',
        'Menus and labels love no-article adjective phrases.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "frisch Kaffee".',
          whyWrong: 'Before a noun without article, the adjective needs an ending.',
          correctForm: 'frischer Kaffee'
        },
        {
          mistake: 'Saying "kalte Wasser" for das Wasser.',
          whyWrong: 'Neuter nominative/accusative without article often uses -es.',
          correctForm: 'kaltes Wasser'
        },
        {
          mistake: 'Confusing predicate adjectives with attributive adjectives.',
          whyWrong: 'After sein, no ending; before noun, ending.',
          correctForm: 'Der Kaffee ist frisch. Frischer Kaffee ist lecker.'
        }
      ],
      examples: [
        { german: 'Frischer Kaffee kostet zwei Euro.', english: 'Fresh coffee costs two euros.', breakdown: 'masculine no article: frischer.' },
        { german: 'Ich trinke gern kaltes Wasser.', english: 'I like drinking cold water.', breakdown: 'neuter accusative: kaltes.' },
        { german: 'Frische Brötchen gibt es beim Bäcker.', english: 'Fresh rolls are available at the bakery.', breakdown: 'plural: frische.' },
        { german: 'Warme Kleidung ist wichtig.', english: 'Warm clothing is important.', breakdown: 'feminine Kleidung: warme.' },
        { german: 'Mit gutem Deutsch findet man leichter Arbeit.', english: 'With good German, one finds work more easily.', breakdown: 'dative masculine/neuter style: gutem.' },
        { german: 'Günstige Wohnungen sind schwer zu finden.', english: 'Affordable apartments are hard to find.', breakdown: 'plural adjective ending.' }
      ],
      comparisons: [
        {
          concept: 'No article vs definite article',
          explanation: 'Frischer Kaffee has a stronger adjective ending than der frische Kaffee because there is no article to carry the signal.'
        }
      ],
      quickSummary: [
        'No article means stronger adjective endings.',
        'Common pattern: guter, gute, gutes.',
        'Mostly recognize common chunks at A2.',
        'No ending after sein: Der Kaffee ist frisch.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is correct: "frisch Kaffee" or "frischer Kaffee"?',
          answer: 'frischer Kaffee',
          explanation: 'Before a noun without an article, the adjective needs an ending.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich trinke ___ Wasser. (kalt)',
          answer: 'kaltes',
          explanation: 'Wasser is neuter; no article uses kaltes.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the menu-style phrase.',
          options: ['frischer Kaffee', 'frisch Kaffee', 'frischen Kaffee ist'],
          correctIndex: 0,
          explanation: 'Masculine nominative without article: frischer Kaffee.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Fresh rolls are tasty.',
          correctAnswer: 'Frische Brötchen sind lecker.',
          explanation: 'Plural no article uses frische in nominative.'
        }
      ]
    },
    reviewCards: [
      { front: 'No-article phrase: fresh coffee', back: 'frischer Kaffee' },
      { front: 'No-article phrase: cold water', back: 'kaltes Wasser' }
    ],
    relatedTopics: ['a2-adjective-endings-definite', 'a2-adjective-endings-indefinite']
  }),
  createA2Topic({
    id: 'a2-comparative-superlative-irregular',
    category: 'Adjectives',
    title: 'Comparative, Superlative, and Irregular Forms',
    shortDescription: 'Say cheaper, better, most important, and favorite naturally.',
    whyItMatters: 'Comparisons are essential for shopping, housing, jobs, travel, and preferences.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-comparatives', 'a1-superlatives'],
    tags: ['comparisons', 'adjectives', 'preferences'],
    lesson: {
      overview: 'German comparatives usually add -er. Superlatives often use am ... -sten, and some common forms are irregular.',
      coreRule: 'Use adjective + -er for comparative and am + adjective + -sten for adverbial superlative; memorize gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten.',
      detailedExplanation: [
        'Comparative: billig -> billiger, schnell -> schneller, klein -> kleiner.',
        'Use als for "than": Die Wohnung ist größer als meine alte Wohnung.',
        'Superlative with am: am billigsten, am schnellsten, am wichtigsten.',
        'Before nouns, superlatives need adjective endings: der beste Kurs, die günstigste Wohnung.',
        'Gern has special preference forms: gern, lieber, am liebsten.'
      ],
      structurePatterns: [
        'A ist größer als B.',
        'Das ist am wichtigsten.',
        'der beste Kurs',
        'Ich trinke lieber Tee.',
        'Am liebsten koche ich zu Hause.'
      ],
      memoryTips: [
        'Than = als, not wie, for unequal comparisons.',
        'Gern compares like preference, not size: lieber, am liebsten.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "größer wie".',
          whyWrong: 'Use als for unequal comparisons.',
          correctForm: 'größer als'
        },
        {
          mistake: 'Saying "guter" for better.',
          whyWrong: 'Gut is irregular.',
          correctForm: 'besser'
        },
        {
          mistake: 'Saying "am meist" for most.',
          whyWrong: 'Viel becomes mehr and am meisten.',
          correctForm: 'am meisten'
        }
      ],
      examples: [
        { german: 'Diese Wohnung ist größer als unsere alte Wohnung.', english: 'This apartment is bigger than our old apartment.', breakdown: 'größer als.' },
        { german: 'Der Zug ist schneller als der Bus.', english: 'The train is faster than the bus.', breakdown: 'comparative + als.' },
        { german: 'Deutsch wird langsam einfacher.', english: 'German is slowly getting easier.', breakdown: 'einfacher.' },
        { german: 'Das ist der beste Termin für mich.', english: 'That is the best appointment for me.', breakdown: 'beste before noun.' },
        { german: 'Ich trinke lieber Wasser als Cola.', english: 'I prefer drinking water to cola.', breakdown: 'lieber als.' },
        { german: 'Am liebsten lerne ich morgens.', english: 'I prefer studying in the morning most of all.', breakdown: 'am liebsten.' }
      ],
      comparisons: [
        {
          concept: 'am besten vs der beste',
          explanation: 'Use am besten without a following noun. Use der/die/das beste with a noun and the right ending.'
        }
      ],
      quickSummary: [
        'Comparative usually adds -er.',
        'Use als for "than".',
        'Superlative: am ... -sten.',
        'Irregular: gut/besser/am besten; viel/mehr/am meisten; gern/lieber/am liebsten.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the comparative of gut?',
          answer: 'besser',
          explanation: 'Gut is irregular.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Bus ist langsamer ___ der Zug.',
          answer: 'als',
          explanation: 'Use als for unequal comparisons.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct preference form.',
          options: ['Ich trinke gerner Tee.', 'Ich trinke lieber Tee.', 'Ich trinke am lieber Tee.'],
          correctIndex: 1,
          explanation: 'Gern becomes lieber in comparison.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: This course is better than the old course.',
          correctAnswer: 'Dieser Kurs ist besser als der alte Kurs.',
          explanation: 'Gut becomes besser; than is als.'
        }
      ]
    },
    reviewCards: [
      { front: 'gut / viel / gern comparison', back: 'besser, mehr, lieber' },
      { front: 'Superlative of gut', back: 'am besten' }
    ],
    relatedTopics: ['a2-gern-lieber-am-liebsten', 'a2-adjective-endings-definite']
  }),
  createA2Topic({
    id: 'a2-dative-prepositions',
    category: 'Prepositions',
    title: 'Dative Prepositions',
    shortDescription: 'Use aus, bei, mit, nach, seit, von, and zu in daily life.',
    whyItMatters: 'These prepositions are among the most common words in practical German.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-fixed-case-prepositions'],
    tags: ['prepositions', 'dative'],
    lesson: {
      overview: 'Dative prepositions always take dative. Their meanings cover origin, place, company, travel, duration, source, and direction to people/places.',
      coreRule: 'After aus, bei, mit, nach, seit, von, and zu, use dative forms.',
      detailedExplanation: [
        'Aus often means from/out of: aus Indien, aus der Tasche.',
        'Bei means at/near/with a person or institution: beim Arzt, bei meiner Freundin.',
        'Mit means with or by means of transport: mit dem Zug, mit meiner Karte.',
        'Nach is used for cities, countries without article, and directions: nach Berlin, nach Hause.',
        'Seit means since/for and takes dative: seit einem Jahr.'
      ],
      structurePatterns: [
        'aus der Türkei',
        'bei dem Arzt -> beim Arzt',
        'mit dem Bus',
        'nach Hause',
        'seit einer Woche',
        'zu der Bank -> zur Bank'
      ],
      memoryTips: [
        'Mit is always dative. That one rule fixes many sentences.',
        'Zu + dem = zum; zu + der = zur.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "mit den Bus" for singular Bus.',
          whyWrong: 'Mit takes dative; der Bus becomes dem Bus.',
          correctForm: 'mit dem Bus'
        },
        {
          mistake: 'Saying "seit ein Jahr".',
          whyWrong: 'Seit takes dative.',
          correctForm: 'seit einem Jahr'
        },
        {
          mistake: 'Using nach with the doctor.',
          whyWrong: 'Use zu for people and many places with articles.',
          correctForm: 'Ich gehe zum Arzt.'
        }
      ],
      examples: [
        { german: 'Ich komme aus der Ukraine.', english: 'I come from Ukraine.', breakdown: 'aus + dative when article appears.' },
        { german: 'Sie ist beim Arzt.', english: 'She is at the doctor.', breakdown: 'bei dem -> beim.' },
        { german: 'Wir fahren mit dem Zug.', english: 'We are going by train.', breakdown: 'mit + dative.' },
        { german: 'Ich gehe nach Hause.', english: 'I am going home.', breakdown: 'fixed phrase with nach.' },
        { german: 'Er wohnt seit einem Jahr in Berlin.', english: 'He has lived in Berlin for one year.', breakdown: 'seit + dative.' },
        { german: 'Kannst du zur Bank gehen?', english: 'Can you go to the bank?', breakdown: 'zu der -> zur.' }
      ],
      comparisons: [
        {
          concept: 'zu vs nach',
          explanation: 'Nach is common for cities/countries/directions and nach Hause. Zu is common for people, institutions, and places with articles.'
        }
      ],
      quickSummary: [
        'Aus, bei, mit, nach, seit, von, zu take dative.',
        'Mit dem, bei der, seit einem are key chunks.',
        'Zum/zur are common contractions.',
        'Nach Hause but zu Hause for location.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case follows mit?',
          answer: 'Dative',
          explanation: 'Mit always takes dative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich wohne seit ___ Monat hier. (ein Monat)',
          answer: 'einem',
          explanation: 'Seit takes dative: einem Monat.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['mit der Karte', 'mit die Karte', 'mit den Karte'],
          correctIndex: 0,
          explanation: 'Mit takes dative; feminine dative is der.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am going to the doctor.',
          correctAnswer: 'Ich gehe zum Arzt.',
          explanation: 'Zu + dem Arzt contracts to zum Arzt.'
        }
      ]
    },
    reviewCards: [
      { front: 'Dative prepositions list', back: 'aus, bei, mit, nach, seit, von, zu' },
      { front: 'zu dem / zu der', back: 'zum / zur' }
    ],
    relatedTopics: ['a2-preposition-contractions', 'a2-zu-hause-nach-hause']
  }),
  createA2Topic({
    id: 'a2-accusative-prepositions',
    category: 'Prepositions',
    title: 'Accusative Prepositions',
    shortDescription: 'Use durch, für, gegen, ohne, and um with correct articles.',
    whyItMatters: 'These prepositions appear in directions, prices, appointments, reasons, and everyday needs.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a2-fixed-case-prepositions'],
    tags: ['prepositions', 'accusative'],
    lesson: {
      overview: 'Accusative prepositions always take accusative. The most important set at A2 is durch, für, gegen, ohne, um.',
      coreRule: 'After durch, für, gegen, ohne, and um, use accusative forms like den, einen, meinen for masculine singular.',
      detailedExplanation: [
        'Für means for: für den Kurs, für meine Tochter.',
        'Ohne means without: ohne meinen Pass, ohne die Karte.',
        'Gegen means against/around time: gegen den Stress, gegen acht Uhr.',
        'Durch means through: durch den Park, durch die Tür.',
        'Um means around or at a clock time: um den Bahnhof, um acht Uhr.'
      ],
      structurePatterns: [
        'für den Antrag',
        'ohne meinen Ausweis',
        'gegen acht Uhr',
        'durch den Park',
        'um die Ecke'
      ],
      memoryTips: [
        'DOGFU: durch, ohne, gegen, für, um.',
        'Masculine after these often becomes den/einen/meinen.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "für dem Antrag".',
          whyWrong: 'Für takes accusative.',
          correctForm: 'für den Antrag'
        },
        {
          mistake: 'Saying "ohne meinem Pass".',
          whyWrong: 'Ohne takes accusative, not dative.',
          correctForm: 'ohne meinen Pass'
        },
        {
          mistake: 'Using dative after durch.',
          whyWrong: 'Durch is always accusative.',
          correctForm: 'durch den Eingang'
        }
      ],
      examples: [
        { german: 'Ich brauche ein Foto für den Antrag.', english: 'I need a photo for the application.', breakdown: 'für + accusative.' },
        { german: 'Ohne meinen Pass kann ich nicht reisen.', english: 'I cannot travel without my passport.', breakdown: 'ohne + accusative.' },
        { german: 'Wir laufen durch den Park.', english: 'We walk through the park.', breakdown: 'durch + accusative.' },
        { german: 'Die Apotheke ist um die Ecke.', english: 'The pharmacy is around the corner.', breakdown: 'um + accusative.' },
        { german: 'Ich komme gegen acht Uhr.', english: 'I will come around eight o’clock.', breakdown: 'gegen for approximate time.' },
        { german: 'Das Medikament ist gegen Kopfschmerzen.', english: 'The medicine is for headaches.', breakdown: 'gegen can mean against.' }
      ],
      comparisons: [
        {
          concept: 'für vs zu',
          explanation: 'Für means for and takes accusative. Zu means to and takes dative.'
        }
      ],
      quickSummary: [
        'Durch, für, gegen, ohne, um take accusative.',
        'Remember DOGFU.',
        'Masculine singular changes to den/einen/meinen.',
        'These are fixed-case prepositions.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case follows ohne?',
          answer: 'Accusative',
          explanation: 'Ohne is a fixed accusative preposition.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist für ___ Kurs. (der Kurs)',
          answer: 'den',
          explanation: 'Für takes accusative; der Kurs becomes den Kurs.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['ohne meinem Pass', 'ohne meinen Pass', 'ohne mein Pass'],
          correctIndex: 1,
          explanation: 'Ohne takes accusative; Pass is masculine.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We walk through the station.',
          correctAnswer: 'Wir gehen durch den Bahnhof.',
          explanation: 'Durch takes accusative: den Bahnhof.'
        }
      ]
    },
    reviewCards: [
      { front: 'DOGFU prepositions', back: 'durch, ohne, gegen, für, um' },
      { front: 'für + der Antrag', back: 'für den Antrag' }
    ],
    relatedTopics: ['a2-fixed-case-prepositions', 'a2-preposition-contractions']
  }),
  createA2Topic({
    id: 'a2-two-way-preposition-set',
    category: 'Prepositions',
    title: 'The Full Two-Way Preposition Set',
    shortDescription: 'Use an, auf, hinter, in, neben, über, unter, vor, zwischen.',
    whyItMatters: 'These prepositions describe where things are and where they are going, especially in homes, offices, and cities.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-two-way-prepositions-depth'],
    tags: ['prepositions', 'two-way prepositions', 'location'],
    lesson: {
      overview: 'Two-way prepositions switch case depending on whether the phrase answers where or to where.',
      coreRule: 'Use dative for location and accusative for direction with an, auf, hinter, in, neben, über, unter, vor, zwischen.',
      detailedExplanation: [
        'An often means at/on a vertical edge: an der Wand, ans Fenster.',
        'Auf often means on top of a surface: auf dem Tisch, auf den Tisch.',
        'In means in/into: im Büro, ins Büro.',
        'Vor means in front of/before: vor dem Haus, vor das Haus.',
        'Zwischen means between: zwischen den Häusern for location plural dative, zwischen die Stühle for direction.'
      ],
      structurePatterns: [
        'an der Wand / an die Wand',
        'auf dem Tisch / auf den Tisch',
        'im Büro / ins Büro',
        'vor dem Haus / vor das Haus',
        'zwischen den Stühlen / zwischen die Stühle'
      ],
      memoryTips: [
        'Same preposition, different case, different meaning.',
        'Pair each preposition with one location phrase and one direction phrase.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "in die Arbeit" for going to work.',
          whyWrong: 'For work as destination, German usually says zur Arbeit.',
          correctForm: 'Ich gehe zur Arbeit.'
        },
        {
          mistake: 'Saying "auf dem Tisch legen".',
          whyWrong: 'Legen shows direction to a position, so accusative.',
          correctForm: 'Ich lege es auf den Tisch.'
        },
        {
          mistake: 'Saying "zwischen die Stühle steht".',
          whyWrong: 'Stehen describes location, so dative.',
          correctForm: 'Es steht zwischen den Stühlen.'
        }
      ],
      examples: [
        { german: 'Das Bild hängt an der Wand.', english: 'The picture is hanging on the wall.', breakdown: 'location: dative.' },
        { german: 'Ich hänge das Bild an die Wand.', english: 'I hang the picture on the wall.', breakdown: 'direction/placement: accusative.' },
        { german: 'Die Tasche liegt unter dem Tisch.', english: 'The bag is under the table.', breakdown: 'location.' },
        { german: 'Leg die Tasche unter den Tisch.', english: 'Put the bag under the table.', breakdown: 'movement to position.' },
        { german: 'Wir sitzen zwischen den Kindern.', english: 'We are sitting between the children.', breakdown: 'plural dative.' },
        { german: 'Stell den Stuhl neben das Fenster.', english: 'Put the chair next to the window.', breakdown: 'direction.' }
      ],
      comparisons: [
        {
          concept: 'Location verb vs placement verb',
          explanation: 'Liegen/stehen/sitzen often use dative. Legen/stellen/setzen often use accusative.'
        }
      ],
      quickSummary: [
        'Two-way set: an, auf, hinter, in, neben, über, unter, vor, zwischen.',
        'Wo? = dative.',
        'Wohin? = accusative.',
        'Learn location/direction pairs.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case is used for "on the table" as location?',
          answer: 'Dative',
          explanation: 'Location answers Wo?: auf dem Tisch.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich lege den Brief auf ___ Tisch. (der Tisch)',
          answer: 'den',
          explanation: 'Movement to the table surface uses accusative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the location phrase.',
          options: ['in die Tasche', 'in der Tasche', 'in den Tasche'],
          correctIndex: 1,
          explanation: 'Location with in uses dative: in der Tasche.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The phone is next to the laptop.',
          correctAnswer: 'Das Handy liegt neben dem Laptop.',
          explanation: 'Location with neben takes dative.'
        }
      ]
    },
    reviewCards: [
      { front: 'Full two-way preposition set', back: 'an, auf, hinter, in, neben, über, unter, vor, zwischen' },
      { front: 'auf dem Tisch vs auf den Tisch', back: 'location vs direction' }
    ],
    relatedTopics: ['a2-two-way-prepositions-depth', 'a2-preposition-contractions']
  }),
  createA2Topic({
    id: 'a2-preposition-contractions',
    category: 'Prepositions',
    title: 'Contractions and Daily Prepositional Phrases',
    shortDescription: 'Use am, im, ins, ans, zum, zur, vom, and beim naturally.',
    whyItMatters: 'Native speakers use contractions constantly, and they make your German sound smoother.',
    difficulty: 'easy',
    estimatedMinutes: 20,
    prerequisites: ['a2-dative-prepositions', 'a2-accusative-prepositions', 'a2-two-way-preposition-set'],
    tags: ['prepositions', 'contractions', 'daily life'],
    lesson: {
      overview: 'Many prepositions combine with der/das/dem. These contractions are normal in speech and writing.',
      coreRule: 'Common contractions include an dem -> am, in dem -> im, in das -> ins, an das -> ans, zu dem -> zum, zu der -> zur, von dem -> vom, bei dem -> beim.',
      detailedExplanation: [
        'Use im for location inside masculine/neuter places: im Büro, im Supermarkt.',
        'Use ins for movement into neuter places: ins Büro, ins Kino.',
        'Use am for days, dates, and locations at something: am Montag, am Bahnhof.',
        'Use zum/zur for going to people/institutions: zum Arzt, zur Bank.',
        'Beim and vom are very common: beim Arzt, vom Bahnhof.'
      ],
      structurePatterns: [
        'am Montag',
        'im Supermarkt',
        'ins Büro',
        'ans Fenster',
        'zum Arzt / zur Bank',
        'beim Bäcker / vom Bahnhof'
      ],
      memoryTips: [
        'Im is location; ins is direction into.',
        'Zum/zur often means going to a place/person.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "in das Büro" in fast everyday speech every time.',
          whyWrong: 'It is grammatical, but ins Büro is the normal contraction.',
          correctForm: 'Ich gehe ins Büro.'
        },
        {
          mistake: 'Confusing im and ins.',
          whyWrong: 'Im is location; ins is direction.',
          correctForm: 'Ich bin im Büro. Ich gehe ins Büro.'
        },
        {
          mistake: 'Saying "zu der Arzt".',
          whyWrong: 'Arzt is masculine dative after zu; zu dem contracts to zum.',
          correctForm: 'zum Arzt'
        }
      ],
      examples: [
        { german: 'Ich bin im Supermarkt.', english: 'I am in the supermarket.', breakdown: 'in dem -> im, location.' },
        { german: 'Ich gehe ins Kino.', english: 'I am going to the cinema.', breakdown: 'in das -> ins, direction.' },
        { german: 'Wir treffen uns am Bahnhof.', english: 'We meet at the train station.', breakdown: 'an dem -> am.' },
        { german: 'Ich gehe morgen zum Arzt.', english: 'I am going to the doctor tomorrow.', breakdown: 'zu dem -> zum.' },
        { german: 'Sie ist gerade beim Bäcker.', english: 'She is at the bakery right now.', breakdown: 'bei dem -> beim.' },
        { german: 'Der Bus kommt vom Flughafen.', english: 'The bus comes from the airport.', breakdown: 'von dem -> vom.' }
      ],
      comparisons: [
        {
          concept: 'im vs ins',
          explanation: 'Im means in the place already. Ins means into the place.'
        }
      ],
      quickSummary: [
        'am = an dem; im = in dem; ins = in das.',
        'zum = zu dem; zur = zu der.',
        'vom = von dem; beim = bei dem.',
        'Contractions are normal German.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What does "im" expand to?',
          answer: 'in dem',
          explanation: 'Im is a contraction of in + dem.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich gehe ___ Büro. (in das)',
          answer: 'ins',
          explanation: 'In das contracts to ins.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which phrase means location in the office?',
          options: ['im Büro', 'ins Büro', 'zum Büro'],
          correctIndex: 0,
          explanation: 'Im Büro means in the office.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am going to the bank.',
          correctAnswer: 'Ich gehe zur Bank.',
          explanation: 'Zu der Bank contracts to zur Bank.'
        }
      ]
    },
    reviewCards: [
      { front: 'in dem / in das', back: 'im / ins' },
      { front: 'zu dem / zu der', back: 'zum / zur' }
    ],
    relatedTopics: ['a2-daily-life-prepositional-phrases', 'a2-zu-hause-nach-hause']
  }),
  createA2Topic({
    id: 'a2-daily-life-prepositional-phrases',
    category: 'Prepositions',
    title: 'Prepositional Phrases for Daily Life',
    shortDescription: 'Use fixed phrases for appointments, transport, housing, and errands.',
    whyItMatters: 'Prepositional chunks are faster and more useful than isolated grammar rules in real conversations.',
    difficulty: 'easy',
    estimatedMinutes: 20,
    prerequisites: ['a2-preposition-contractions'],
    tags: ['prepositions', 'daily life', 'phrases'],
    lesson: {
      overview: 'Many daily German expressions are best learned as chunks with their preposition and case.',
      coreRule: 'Memorize practical prepositional phrases as ready-made units: beim Arzt, zur Arbeit, im Büro, nach Hause, zu Hause, am Wochenende.',
      detailedExplanation: [
        'Appointments often use bei, zu, and am: beim Arzt, zum Termin, am Montag.',
        'Transport often uses mit: mit dem Bus, mit der U-Bahn, mit dem Fahrrad.',
        'Housing uses in, bei, von, and mit: in der Wohnung, beim Vermieter, mit den Nachbarn.',
        'Work and study use an, in, zu, and nach: an der Uni, im Büro, zur Arbeit, nach Hause.',
        'Learning chunks reduces case stress because the correct article is built in.'
      ],
      structurePatterns: [
        'beim Arzt',
        'zur Arbeit',
        'mit der U-Bahn',
        'am Wochenende',
        'im dritten Stock',
        'bei der Ausländerbehörde'
      ],
      memoryTips: [
        'Save full phrases, not just prepositions.',
        'Make your own phrase bank for places you actually visit.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "in Arbeit" for going to work.',
          whyWrong: 'The daily phrase is zur Arbeit.',
          correctForm: 'Ich gehe zur Arbeit.'
        },
        {
          mistake: 'Saying "bei Ausländerbehörde" without article.',
          whyWrong: 'Many institutions need the article and dative.',
          correctForm: 'bei der Ausländerbehörde'
        },
        {
          mistake: 'Using nach for every destination.',
          whyWrong: 'Nach is not the default for people/institutions with articles.',
          correctForm: 'zum Arzt, zur Bank, zur Arbeit'
        }
      ],
      examples: [
        { german: 'Ich habe morgen einen Termin beim Arzt.', english: 'I have an appointment at the doctor tomorrow.', breakdown: 'bei dem -> beim.' },
        { german: 'Sie fährt mit der U-Bahn zur Arbeit.', english: 'She goes to work by subway.', breakdown: 'mit dative; zu der -> zur.' },
        { german: 'Wir treffen uns am Wochenende.', english: 'We meet on the weekend.', breakdown: 'am Wochenende.' },
        { german: 'Die Wohnung ist im dritten Stock.', english: 'The apartment is on the third floor.', breakdown: 'im + dative.' },
        { german: 'Ich muss zur Ausländerbehörde.', english: 'I have to go to the immigration office.', breakdown: 'zu der -> zur.' },
        { german: 'Nach dem Kurs gehe ich nach Hause.', english: 'After class I go home.', breakdown: 'nach dem + dative; nach Hause fixed phrase.' }
      ],
      comparisons: [
        {
          concept: 'Rule learning vs chunk learning',
          explanation: 'Rules explain the grammar, but chunks make daily speech fast.'
        }
      ],
      quickSummary: [
        'Learn prepositional phrases as chunks.',
        'Useful chunks include beim Arzt, zur Arbeit, im Büro.',
        'Mit is common for transport.',
        'Nach Hause and zu Hause are fixed phrases.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the natural phrase for "to work"?',
          answer: 'zur Arbeit',
          explanation: 'German says zur Arbeit gehen/fahren.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich fahre mit ___ U-Bahn. (die U-Bahn)',
          answer: 'der',
          explanation: 'Mit takes dative; feminine dative is der.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the natural phrase for "at the doctor".',
          options: ['beim Arzt', 'bei den Arzt', 'nach Arzt'],
          correctIndex: 0,
          explanation: 'Bei dem Arzt contracts to beim Arzt.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The apartment is on the third floor.',
          correctAnswer: 'Die Wohnung ist im dritten Stock.',
          explanation: 'Location uses im; ordinal adjective takes ending.'
        }
      ]
    },
    reviewCards: [
      { front: 'at the doctor', back: 'beim Arzt' },
      { front: 'to work / at home / homeward', back: 'zur Arbeit / zu Hause / nach Hause' }
    ],
    relatedTopics: ['a2-zu-hause-nach-hause', 'a2-dative-prepositions']
  })
];
