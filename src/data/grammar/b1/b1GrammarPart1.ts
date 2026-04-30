import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart1: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-a2-cases-longer-sentences',
    category: 'A2 Review',
    title: 'Cases in Longer B1 Sentences',
    shortDescription: 'Review nominative, accusative, dative, and prepositional cases inside longer sentences.',
    whyItMatters: 'B1 sentences often contain a subject, two objects, a prepositional phrase, and a subordinate clause. Case control keeps the meaning clear.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-accusative-vs-dative', 'a2-fixed-case-prepositions'],
    tags: ['cases', 'a2 review', 'long sentences'],
    lesson: {
      overview: 'At B1, cases are no longer isolated drills. You use them while explaining problems, telling stories, and writing emails.',
      coreRule: 'Find the verb and preposition first; they usually tell you which noun is nominative, accusative, or dative.',
      detailedExplanation: [
        'Longer German sentences still follow the same case logic as A2: subject in nominative, direct object in accusative, recipient or fixed dative phrase in dative.',
        'Prepositions remain powerful case markers. Mit, bei, seit, von, and zu force dative; für, ohne, gegen, durch, and um force accusative.',
        'Two-object verbs often use a dative person and an accusative thing: Ich schicke der Sachbearbeiterin die Unterlagen.',
        'Pronouns make the sentence shorter, but case still matters: Ich schicke sie ihr morgen.',
        'When you feel lost, reduce the sentence to its grammar skeleton before translating every detail.'
      ],
      structurePatterns: [
        'Subject + verb + dative person + accusative thing + time/place',
        'Time first + verb + subject + object + prepositional phrase',
        'Main clause + subordinate clause with its own case logic',
        'Pronoun object before noun object'
      ],
      memoryTips: [
        'In long sentences, mark the verb first, then circle prepositions.',
        'People are not automatically dative; grammar role decides.'
      ],
      commonMistakes: [
        {
          mistake: 'Changing case because the sentence is long.',
          whyWrong: 'Length does not change the core role of each noun.',
          correctForm: 'Ich habe dem Vermieter gestern den Schaden gemeldet.'
        },
        {
          mistake: 'Forgetting fixed preposition cases inside subordinate clauses.',
          whyWrong: 'Prepositions keep their case everywhere.',
          correctForm: '..., weil ich mit dem Sachbearbeiter gesprochen habe.'
        },
        {
          mistake: 'Using dative for every person object.',
          whyWrong: 'A person can be accusative after verbs like sehen, fragen, besuchen, or anrufen.',
          correctForm: 'Ich habe den Arzt angerufen.'
        }
      ],
      examples: [
        { german: 'Ich habe dem Vermieter gestern den Schaden gemeldet.', english: 'I reported the damage to the landlord yesterday.', breakdown: 'dem Vermieter = dative recipient; den Schaden = accusative thing.' },
        { german: 'Die Bank hat mir eine neue Karte geschickt.', english: 'The bank sent me a new card.', breakdown: 'mir dative; eine neue Karte accusative.' },
        { german: 'Nach dem Gespräch habe ich den Antrag noch einmal geprüft.', english: 'After the conversation, I checked the application again.', breakdown: 'nach + dative; den Antrag accusative.' },
        { german: 'Ich frage den Mitarbeiter, ob er mir helfen kann.', english: 'I ask the employee whether he can help me.', breakdown: 'den Mitarbeiter accusative; mir dative in subordinate clause.' },
        { german: 'Sie hat ihrer Freundin die Wohnung gezeigt.', english: 'She showed her friend the apartment.', breakdown: 'ihrer Freundin dative; die Wohnung accusative.' },
        { german: 'Wir sprechen mit der Versicherung über den Unfall.', english: 'We are speaking with the insurance company about the accident.', breakdown: 'mit + dative; über + accusative topic.' }
      ],
      comparisons: [
        {
          concept: 'Case roles survive complexity',
          explanation: 'A longer sentence may look harder, but each noun still has one local role controlled by a verb, preposition, or phrase.'
        }
      ],
      quickSummary: [
        'Long sentences use the same case rules as short ones.',
        'Verbs and prepositions are the best case clues.',
        'Dative person + accusative thing is common with giving/sending/showing verbs.',
        'Pronouns still keep their case.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "Ich schicke dem Amt die Unterlagen", which part is accusative?',
          answer: 'die Unterlagen',
          explanation: 'The documents are the thing being sent.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ Vermieter den Schaden gemeldet. (der Vermieter)',
          answer: 'dem',
          explanation: 'The landlord receives the report, so dative is used.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which phrase is correct after mit?',
          options: ['mit den Sachbearbeiter', 'mit dem Sachbearbeiter', 'mit der Sachbearbeiter'],
          correctIndex: 1,
          explanation: 'Mit takes dative; der Sachbearbeiter becomes dem Sachbearbeiter.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I sent the office the documents yesterday.',
          correctAnswer: 'Ich habe dem Amt gestern die Unterlagen geschickt.',
          explanation: 'Dem Amt is dative; die Unterlagen is accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'Long-sentence case strategy', back: 'Find the verb and prepositions first.' },
      { front: 'Dative person + accusative thing example', back: 'Ich schicke dir die Datei.' }
    ],
    relatedTopics: ['b1-pronoun-position-multiple-objects', 'b1-verbs-with-prepositions-depth']
  }),
  createB1Topic({
    id: 'b1-a2-past-tense-bridge',
    category: 'A2 Review',
    title: 'Perfekt and Präteritum Bridge',
    shortDescription: 'Review spoken past and the most useful simple past forms before deeper B1 narration.',
    whyItMatters: 'B1 learners need to switch between conversation, emails, and written stories without sounding unnatural.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-perfekt-depth', 'a2-praeteritum-sein-haben-modals'],
    tags: ['past tense', 'a2 review', 'perfekt', 'präteritum'],
    lesson: {
      overview: 'A2 gives you Perfekt for spoken past and Präteritum for sein, haben, and modals. B1 connects these into real narration.',
      coreRule: 'Use Perfekt for most spoken past events; use Präteritum often for sein, haben, modals, and written narration.',
      detailedExplanation: [
        'In conversation, "Ich habe gestern gearbeitet" sounds natural for most actions.',
        'For sein and haben, Präteritum is very common even in speech: Ich war krank. Ich hatte keine Zeit.',
        'Modal Präteritum is also very common: Ich musste gehen. Ich konnte nicht kommen.',
        'In written reports or stories, Präteritum appears more often for regular and irregular verbs.',
        'B1 adds Plusquamperfekt for events that happened before another past event.'
      ],
      structurePatterns: [
        'Spoken action: Ich habe den Termin abgesagt.',
        'Spoken state: Ich war krank.',
        'Spoken modal: Ich musste länger warten.',
        'Written narrative: Der Zug kam zu spät.'
      ],
      memoryTips: [
        'Conversation loves Perfekt, but war/hatte/musste are everyday speech.',
        'Use Präteritum more confidently in written stories and reports.'
      ],
      commonMistakes: [
        {
          mistake: 'Avoiding war and hatte because Perfekt was learned first.',
          whyWrong: 'War and hatte are very natural in spoken German.',
          correctForm: 'Ich war gestern krank. Ich hatte keine Zeit.'
        },
        {
          mistake: 'Using Präteritum for every spoken action.',
          whyWrong: 'It can sound bookish for many everyday verbs.',
          correctForm: 'Ich habe gestern eingekauft.'
        },
        {
          mistake: 'Forgetting modal Präteritum in excuses.',
          whyWrong: 'Ich musste/konnte/wollte is concise and common.',
          correctForm: 'Ich konnte leider nicht kommen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange gearbeitet.', english: 'I worked for a long time yesterday.', breakdown: 'Spoken action with Perfekt.' },
        { german: 'Ich war gestern sehr müde.', english: 'I was very tired yesterday.', breakdown: 'Sein in Präteritum.' },
        { german: 'Wir hatten keinen Termin.', english: 'We did not have an appointment.', breakdown: 'Haben in Präteritum.' },
        { german: 'Ich musste die Unterlagen noch schicken.', english: 'I still had to send the documents.', breakdown: 'Modal Präteritum.' },
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'The train arrived twenty minutes late.', breakdown: 'Written/narrative Präteritum.' },
        { german: 'Nachdem ich bezahlt hatte, bekam ich eine Bestätigung.', english: 'After I had paid, I received a confirmation.', breakdown: 'Plusquamperfekt before another past event.' }
      ],
      comparisons: [
        {
          concept: 'Spoken vs written past',
          explanation: 'Perfekt dominates normal speech for actions, while Präteritum becomes stronger in written narration and with sein/haben/modals.'
        }
      ],
      quickSummary: [
        'Perfekt = common spoken past for actions.',
        'War, hatte, and modal Präteritum are common in speech.',
        'Präteritum is common in written narration.',
        'Plusquamperfekt shows earlier past.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is more natural in speech: "Ich war krank" or "Ich bin krank gewesen"?',
          answer: 'Ich war krank',
          explanation: 'War is very common in spoken German.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern keine Zeit. (haben, past)',
          answer: 'hatte',
          explanation: 'Haben commonly uses Präteritum in speech.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is a natural spoken excuse?',
          options: ['Ich konnte leider nicht kommen.', 'Ich kannte leider nicht kommen.', 'Ich gekommen konnte leider nicht.'],
          correctIndex: 0,
          explanation: 'Konnte + infinitive is the common modal past pattern.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I had to wait for a long time.',
          correctAnswer: 'Ich musste lange warten.',
          explanation: 'Use modal Präteritum plus infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'Common spoken past of sein/haben', back: 'war, hatte' },
      { front: 'Natural past modal excuse', back: 'Ich konnte leider nicht kommen.' }
    ],
    relatedTopics: ['b1-perfekt-vs-praeteritum', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-a2-subordinate-clause-review',
    category: 'A2 Review',
    title: 'Subordinate Clause Review for B1',
    shortDescription: 'Refresh weil, dass, wenn, ob, verb-final order, and fronted clauses.',
    whyItMatters: 'B1 German depends on subordinate clauses for reasons, conditions, indirect questions, and more precise explanations.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-subordinate-clauses', 'a2-indirect-questions'],
    tags: ['subordinate clauses', 'a2 review', 'word order'],
    lesson: {
      overview: 'B1 adds more subordinating connectors, but the foundation is still verb-final word order after connectors like weil, dass, wenn, and ob.',
      coreRule: 'A subordinating connector sends the conjugated verb to the end of its clause.',
      detailedExplanation: [
        'Weil gives a reason: Ich komme später, weil der Zug Verspätung hat.',
        'Dass reports a thought, statement, or information: Ich glaube, dass der Brief wichtig ist.',
        'Wenn gives a condition or repeated time situation: Wenn ich Zeit habe, rufe ich an.',
        'Ob introduces indirect yes/no uncertainty: Ich weiß nicht, ob das Amt heute offen ist.',
        'If the subordinate clause comes first, the following main clause starts with the conjugated verb.'
      ],
      structurePatterns: [
        'Main clause, weil + subject + rest + verb.',
        'Ich glaube, dass + subject + rest + verb.',
        'Wenn + subject + rest + verb, verb + subject + rest.',
        'Ich weiß nicht, ob + subject + rest + verb.'
      ],
      memoryTips: [
        'Subordinating connectors are verb magnets.',
        'A fronted subordinate clause counts as position 1.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "weil ich habe keine Zeit".',
          whyWrong: 'Weil sends the conjugated verb to the end.',
          correctForm: 'weil ich keine Zeit habe'
        },
        {
          mistake: 'Saying "Wenn ich Zeit habe, ich rufe an".',
          whyWrong: 'A fronted subordinate clause causes inversion in the main clause.',
          correctForm: 'Wenn ich Zeit habe, rufe ich an.'
        },
        {
          mistake: 'Using ob for every indirect question.',
          whyWrong: 'Ob is only for yes/no questions; w-questions keep their w-word.',
          correctForm: 'Ich weiß nicht, wann der Termin ist.'
        }
      ],
      examples: [
        { german: 'Ich komme später, weil mein Zug ausgefallen ist.', english: 'I am coming later because my train was canceled.', breakdown: 'Weil clause with verb at end.' },
        { german: 'Ich hoffe, dass die Wohnung noch frei ist.', english: 'I hope that the apartment is still available.', breakdown: 'Dass clause.' },
        { german: 'Wenn ich eine Antwort bekomme, schreibe ich dir.', english: 'If I get an answer, I will write to you.', breakdown: 'Fronted subordinate clause.' },
        { german: 'Ich weiß nicht, ob ich einen neuen Termin brauche.', english: 'I do not know whether I need a new appointment.', breakdown: 'Indirect yes/no question.' },
        { german: 'Kannst du mir sagen, wann der Kurs beginnt?', english: 'Can you tell me when the course starts?', breakdown: 'Indirect w-question.' },
        { german: 'Sie sagt, dass sie die Unterlagen gestern geschickt hat.', english: 'She says that she sent the documents yesterday.', breakdown: 'Perfekt inside subordinate clause.' }
      ],
      comparisons: [
        {
          concept: 'Direct vs indirect question',
          explanation: 'Direct: Wann beginnt der Kurs? Indirect: Ich weiß nicht, wann der Kurs beginnt.'
        }
      ],
      quickSummary: [
        'Weil, dass, wenn, ob send the verb to the end.',
        'Ob is only for yes/no uncertainty.',
        'W-question words stay in indirect questions.',
        'Fronted subordinate clauses trigger main-clause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct: "weil ich habe keine Zeit"',
          answer: 'weil ich keine Zeit habe',
          explanation: 'The conjugated verb goes to the end.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ob das Büro heute offen ___.',
          answer: 'ist',
          explanation: 'The verb goes to the end of the ob-clause.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Wenn ich Zeit habe, rufe ich an.', 'Wenn ich Zeit habe, ich rufe an.', 'Wenn habe ich Zeit, rufe ich an.'],
          correctIndex: 0,
          explanation: 'The subordinate clause has verb-final order, then the main clause begins with the verb.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I think that the letter is important.',
          correctAnswer: 'Ich glaube, dass der Brief wichtig ist.',
          explanation: 'Dass sends ist to the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb position after weil/dass/wenn/ob', back: 'At the end of the subordinate clause.' },
      { front: 'Indirect yes/no question word', back: 'ob' }
    ],
    relatedTopics: ['b1-als-vs-wenn', 'b1-indirect-questions-review']
  }),
  createB1Topic({
    id: 'b1-a2-adjectives-prepositions-bridge',
    category: 'A2 Review',
    title: 'Adjective, Two-Way Preposition, and Verb-Preposition Bridge',
    shortDescription: 'Review three A2 systems that become more important in B1 texts.',
    whyItMatters: 'B1 writing and speaking often combine adjective endings, location/direction, and fixed verb-preposition pairs.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-adjective-endings-cases-intro', 'a2-two-way-prepositions-depth', 'a2-verbs-with-prepositions'],
    tags: ['a2 review', 'adjectives', 'prepositions', 'verb patterns'],
    lesson: {
      overview: 'Before B1 grammar gets heavier, it helps to reconnect three A2 systems: adjective endings, two-way prepositions, and verbs with prepositions.',
      coreRule: 'Adjectives agree with the noun phrase; two-way prepositions choose case by location/direction; fixed verb-preposition pairs must be learned as chunks.',
      detailedExplanation: [
        'Adjective endings become visible in formal emails: den neuen Vertrag, mit der zuständigen Mitarbeiterin.',
        'Two-way prepositions remain practical for describing apartments, offices, and where documents are placed.',
        'Verb-preposition chunks like warten auf, sprechen mit/über, sich kümmern um, and sich freuen auf/über are essential at B1.',
        'The preposition controls the case even when the verb meaning feels similar to English.',
        'B1 adds da-compounds and wo-compounds that build on these fixed preposition patterns.'
      ],
      structurePatterns: [
        'den neuen Antrag / mit dem neuen Antrag',
        'in die Mappe legen / in der Mappe liegen',
        'warten auf + accusative',
        'sich kümmern um + accusative'
      ],
      memoryTips: [
        'Learn noun phrases as chunks: den neuen Vertrag, mit dem neuen Vertrag.',
        'For verb-preposition pairs, memorize the case immediately.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "mit den neuen Vertrag".',
          whyWrong: 'Mit takes dative, so both article and adjective must fit dative.',
          correctForm: 'mit dem neuen Vertrag'
        },
        {
          mistake: 'Saying "Ich warte den Bescheid".',
          whyWrong: 'Warten needs auf + accusative.',
          correctForm: 'Ich warte auf den Bescheid.'
        },
        {
          mistake: 'Using dative for direction with two-way prepositions.',
          whyWrong: 'Direction/placement uses accusative.',
          correctForm: 'Ich lege den Brief in die Mappe.'
        }
      ],
      examples: [
        { german: 'Ich warte auf den neuen Bescheid.', english: 'I am waiting for the new decision/notice.', breakdown: 'warten auf + accusative; adjective ending after den.' },
        { german: 'Der Bescheid liegt in der blauen Mappe.', english: 'The notice is in the blue folder.', breakdown: 'location with dative.' },
        { german: 'Ich lege den Brief in die blaue Mappe.', english: 'I put the letter into the blue folder.', breakdown: 'direction with accusative.' },
        { german: 'Wir sprechen mit der zuständigen Mitarbeiterin.', english: 'We are speaking with the responsible employee.', breakdown: 'mit + dative adjective phrase.' },
        { german: 'Sie kümmert sich um den kaputten Wasserhahn.', english: 'She takes care of the broken faucet.', breakdown: 'sich kümmern um + accusative.' },
        { german: 'Ich freue mich auf den ersten Arbeitstag.', english: 'I am looking forward to the first workday.', breakdown: 'freuen auf + accusative future event.' }
      ],
      comparisons: [
        {
          concept: 'Three systems, one sentence',
          explanation: 'A B1 sentence may combine adjective endings, preposition case, and fixed verb-preposition grammar at the same time.'
        }
      ],
      quickSummary: [
        'Adjective endings depend on article, case, gender, and number.',
        'Two-way prepositions use dative for location and accusative for direction.',
        'Verb-preposition pairs must be learned with their case.',
        'These A2 systems power many B1 structures.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case follows "warten auf"?',
          answer: 'Accusative',
          explanation: 'Example: Ich warte auf den Bus.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich spreche mit dem ___ Mitarbeiter. (zuständig)',
          answer: 'zuständigen',
          explanation: 'After dem in dative, the adjective takes -en.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which phrase shows direction?',
          options: ['in der Mappe', 'in die Mappe', 'mit der Mappe'],
          correctIndex: 1,
          explanation: 'In die Mappe means into the folder.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am waiting for the new contract.',
          correctAnswer: 'Ich warte auf den neuen Vertrag.',
          explanation: 'Warten auf + accusative; den neuen Vertrag.'
        }
      ]
    },
    reviewCards: [
      { front: 'Location vs direction', back: 'in der Mappe / in die Mappe' },
      { front: 'warten + preposition', back: 'warten auf + accusative' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-perfekt-vs-praeteritum',
    category: 'Past Tenses',
    title: 'Perfekt vs Präteritum',
    shortDescription: 'Choose the right past tense for speech, writing, and common verbs.',
    whyItMatters: 'B1 communication includes conversations, emails, reports, and stories. Each context prefers different past-tense habits.',
    difficulty: 'medium',
    estimatedMinutes: 25,
    prerequisites: ['b1-a2-past-tense-bridge'],
    tags: ['past tense', 'perfekt', 'präteritum', 'register'],
    lesson: {
      overview: 'Perfekt and Präteritum can both talk about the past, but they are not used equally in every context.',
      coreRule: 'Use Perfekt for most spoken past actions; use Präteritum for written narration and very common verbs like sein, haben, and modals.',
      detailedExplanation: [
        'In everyday conversation, "Ich habe angerufen" is more natural than "Ich rief an" for most speakers.',
        'Sein, haben, and modals often use Präteritum even in speech: war, hatte, musste, konnte.',
        'Written reports, stories, and official descriptions use Präteritum more often.',
        'A formal email can mix them naturally: Ich war krank und habe den Termin deshalb verpasst.',
        'The meaning is often similar, but the register and text type change.'
      ],
      structurePatterns: [
        'Spoken: Ich habe den Termin abgesagt.',
        'Spoken common verb: Ich war krank.',
        'Written: Der Zug kam um 9:40 Uhr an.',
        'Mixed: Ich hatte keine Zeit und habe später angerufen.'
      ],
      memoryTips: [
        'Speak with Perfekt, but keep war/hatte/musste ready.',
        'Write stories with more Präteritum.'
      ],
      commonMistakes: [
        {
          mistake: 'Using only Perfekt in formal written narratives.',
          whyWrong: 'Written German often expects more Präteritum.',
          correctForm: 'Der Kunde meldete den Schaden und wartete auf eine Antwort.'
        },
        {
          mistake: 'Using literary Präteritum in casual speech for every action.',
          whyWrong: 'It can sound stiff or old-fashioned.',
          correctForm: 'Ich habe gestern die Bank angerufen.'
        },
        {
          mistake: 'Avoiding Präteritum modals.',
          whyWrong: 'Musste, konnte, wollte, durfte are everyday forms.',
          correctForm: 'Ich musste den Termin verschieben.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern bei der Krankenkasse angerufen.', english: 'I called the health insurance company yesterday.', breakdown: 'Natural spoken Perfekt.' },
        { german: 'Ich war letzte Woche krank.', english: 'I was sick last week.', breakdown: 'War is natural in speech.' },
        { german: 'Der Brief kam am Dienstag an.', english: 'The letter arrived on Tuesday.', breakdown: 'Written/narrative Präteritum.' },
        { german: 'Wir hatten ein Problem mit dem Konto.', english: 'We had a problem with the account.', breakdown: 'Hatten in speech or writing.' },
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'I could not open the file.', breakdown: 'Modal Präteritum.' },
        { german: 'Der Mitarbeiter prüfte den Antrag und schickte eine Antwort.', english: 'The employee checked the application and sent an answer.', breakdown: 'Written sequence in Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Register choice',
          explanation: 'Perfekt often sounds conversational. Präteritum often sounds written or narrative, except for very common verbs.'
        }
      ],
      quickSummary: [
        'Perfekt is the normal spoken past for actions.',
        'Präteritum is common in writing.',
        'War/hatte/modals are common in speech.',
        'Mixing can be natural when context supports it.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which past form is common in speech for "I was"?',
          answer: 'ich war',
          explanation: 'Sein commonly uses Präteritum in speech.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern bei der Bank angerufen.',
          answer: 'habe',
          explanation: 'Anrufen normally uses spoken Perfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sounds natural in a casual conversation?',
          options: ['Ich rief gestern an.', 'Ich habe gestern angerufen.', 'Ich anrief gestern.'],
          correctIndex: 1,
          explanation: 'Perfekt is natural for most spoken action verbs.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I was sick and had no time.',
          correctAnswer: 'Ich war krank und hatte keine Zeit.',
          explanation: 'War and hatte are common Präteritum forms.'
        }
      ]
    },
    reviewCards: [
      { front: 'Spoken past for most actions', back: 'Perfekt' },
      { front: 'Common spoken Präteritum verbs', back: 'sein, haben, modal verbs' }
    ],
    relatedTopics: ['b1-regular-praeteritum', 'b1-narrative-past-written']
  }),
  createB1Topic({
    id: 'b1-regular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum of Regular Verbs',
    shortDescription: 'Build written past forms like machte, lernte, arbeitete, and wartete.',
    whyItMatters: 'Regular Präteritum is useful for written reports, narratives, complaint descriptions, and reading official texts.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-perfekt-vs-praeteritum'],
    tags: ['präteritum', 'regular verbs', 'written German'],
    lesson: {
      overview: 'Regular Präteritum forms are predictable. They are especially useful for written German.',
      coreRule: 'For regular verbs, use stem + -te endings: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten.',
      detailedExplanation: [
        'Start with the verb stem: machen -> mach.',
        'Add -te for ich and er/sie/es: ich machte, er machte.',
        'Add person endings after -te: du machtest, ihr machtet.',
        'Stems ending in -t or -d often add -ete: arbeiten -> arbeitete, warten -> wartete.',
        'In speech, Perfekt is often more natural, but regular Präteritum is common in writing.'
      ],
      structurePatterns: [
        'ich/er machte',
        'du machtest',
        'wir/sie machten',
        'ihr machtet',
        'ich arbeitete'
      ],
      memoryTips: [
        'Regular Präteritum has a clear -te signal.',
        'If the stem is hard to pronounce, expect -ete.'
      ],
      commonMistakes: [
        {
          mistake: 'Adding ge- to Präteritum.',
          whyWrong: 'Ge- belongs to many participles, not Präteritum forms.',
          correctForm: 'Ich machte eine Pause.'
        },
        {
          mistake: 'Forgetting -ete with arbeiten.',
          whyWrong: 'Arbeitetete is wrong; the correct form is arbeitete.',
          correctForm: 'Ich arbeitete bis acht Uhr.'
        },
        {
          mistake: 'Using regular endings for irregular verbs.',
          whyWrong: 'Irregular verbs often change stems.',
          correctForm: 'Ich ging, not ich gehte.'
        }
      ],
      examples: [
        { german: 'Der Mitarbeiter prüfte den Antrag.', english: 'The employee checked the application.', breakdown: 'prüfen -> prüfte.' },
        { german: 'Ich arbeitete damals in einem Café.', english: 'At that time I worked in a café.', breakdown: 'arbeiten -> arbeitete.' },
        { german: 'Wir warteten eine Stunde auf den Bus.', english: 'We waited one hour for the bus.', breakdown: 'warten -> warteten.' },
        { german: 'Sie machte eine Ausbildung in Köln.', english: 'She did vocational training in Cologne.', breakdown: 'machen -> machte.' },
        { german: 'Der Kurs kostete 250 Euro.', english: 'The course cost 250 euros.', breakdown: 'kosten -> kostete.' },
        { german: 'Ich lernte dort viele neue Wörter.', english: 'I learned many new words there.', breakdown: 'lernen -> lernte.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt vs regular Präteritum',
          explanation: 'Ich habe gearbeitet sounds conversational; ich arbeitete sounds written or narrative.'
        }
      ],
      quickSummary: [
        'Regular Präteritum uses -te.',
        'Ich/er forms are often identical.',
        'Stems ending in -t/-d often use -ete.',
        'Use it mostly for writing and reading.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the Präteritum of "ich mache"?',
          answer: 'ich machte',
          explanation: 'Regular verbs use stem + -te.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Kurs ___ um neun Uhr. (beginnen is irregular; use regular "starten")',
          answer: 'startete',
          explanation: 'Starten is regular and adds -ete.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the regular Präteritum form of warten for wir.',
          options: ['wir warteten', 'wir gewartet', 'wir warteten haben'],
          correctIndex: 0,
          explanation: 'Regular Präteritum: wir warteten.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say in written past: The employee checked the form.',
          correctAnswer: 'Der Mitarbeiter prüfte das Formular.',
          explanation: 'Prüfen forms prüfte.'
        }
      ]
    },
    reviewCards: [
      { front: 'Regular Präteritum signal', back: '-te' },
      { front: 'machen in Präteritum', back: 'ich machte, wir machten' }
    ],
    relatedTopics: ['b1-irregular-praeteritum', 'b1-narrative-past-written']
  }),
  createB1Topic({
    id: 'b1-irregular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum of Irregular Verbs',
    shortDescription: 'Recognize common forms like ging, kam, fand, schrieb, bekam, and blieb.',
    whyItMatters: 'Irregular Präteritum appears constantly in stories, news, emails, and reading texts.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-regular-praeteritum'],
    tags: ['präteritum', 'irregular verbs', 'reading'],
    lesson: {
      overview: 'Irregular Präteritum forms usually change the stem and do not use the regular -te pattern.',
      coreRule: 'Learn common irregular Präteritum forms as vocabulary: gehen -> ging, kommen -> kam, finden -> fand, schreiben -> schrieb, bleiben -> blieb.',
      detailedExplanation: [
        'Irregular verbs often change their vowel: gehen -> ging, finden -> fand.',
        'Ich and er/sie/es forms usually have no personal ending: ich ging, er ging.',
        'Du and ihr add endings: du gingst, ihr gingt.',
        'Many irregular forms are common in written narration and reports.',
        'At B1, recognition matters as much as active production.'
      ],
      structurePatterns: [
        'gehen -> ging',
        'kommen -> kam',
        'finden -> fand',
        'schreiben -> schrieb',
        'bleiben -> blieb'
      ],
      memoryTips: [
        'Learn irregular Präteritum with the Perfekt form as a pair.',
        'Reading short news texts is excellent practice.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ich gehte".',
          whyWrong: 'Gehen is irregular.',
          correctForm: 'ich ging'
        },
        {
          mistake: 'Adding -te to finden.',
          whyWrong: 'Finden changes to fand.',
          correctForm: 'Ich fand die Adresse nicht.'
        },
        {
          mistake: 'Adding endings to ich/er irregular forms.',
          whyWrong: 'Ich and er/sie/es usually use the bare irregular stem.',
          correctForm: 'Er kam spät.'
        }
      ],
      examples: [
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'The train arrived twenty minutes late.', breakdown: 'kommen -> kam.' },
        { german: 'Ich fand die Adresse nicht sofort.', english: 'I did not find the address immediately.', breakdown: 'finden -> fand.' },
        { german: 'Sie schrieb eine Beschwerde an den Kundenservice.', english: 'She wrote a complaint to customer service.', breakdown: 'schreiben -> schrieb.' },
        { german: 'Wir gingen nach dem Termin nach Hause.', english: 'We went home after the appointment.', breakdown: 'gehen -> gingen.' },
        { german: 'Er blieb wegen des Streiks zu Hause.', english: 'He stayed home because of the strike.', breakdown: 'bleiben -> blieb.' },
        { german: 'Ich bekam später eine Antwort vom Amt.', english: 'I received an answer from the office later.', breakdown: 'bekommen -> bekam.' }
      ],
      comparisons: [
        {
          concept: 'Irregular Präteritum vs Perfekt',
          explanation: 'Der Zug kam is common in writing; Der Zug ist gekommen is possible but less concise in reports.'
        }
      ],
      quickSummary: [
        'Irregular Präteritum often changes the stem.',
        'Ich/er forms usually have no extra ending.',
        'Common forms: ging, kam, fand, schrieb, blieb, bekam.',
        'Recognition is essential for B1 reading.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the Präteritum of gehen?',
          answer: 'ging',
          explanation: 'Gehen is irregular.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Zug ___ zu spät. (kommen)',
          answer: 'kam',
          explanation: 'Kommen becomes kam.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct Präteritum of finden.',
          options: ['findete', 'fand', 'gefundet'],
          correctIndex: 1,
          explanation: 'Finden becomes fand.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say in written past: She wrote an email.',
          correctAnswer: 'Sie schrieb eine E-Mail.',
          explanation: 'Schreiben becomes schrieb.'
        }
      ]
    },
    reviewCards: [
      { front: 'gehen, kommen, finden in Präteritum', back: 'ging, kam, fand' },
      { front: 'schreiben, bleiben, bekommen in Präteritum', back: 'schrieb, blieb, bekam' }
    ],
    relatedTopics: ['b1-narrative-past-written', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-modal-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum of Modal Verbs',
    shortDescription: 'Use konnte, musste, wollte, durfte, sollte, and mochte in real explanations.',
    whyItMatters: 'Past modal verbs are central for excuses, obligations, permissions, advice, and explaining what happened.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-praeteritum-sein-haben-modals'],
    tags: ['modal verbs', 'präteritum', 'past tense'],
    lesson: {
      overview: 'Modal verbs use Präteritum very often in spoken and written German.',
      coreRule: 'Use the Präteritum modal form in position 2 and put the main verb in the infinitive at the end.',
      detailedExplanation: [
        'Können -> konnte expresses past ability or possibility.',
        'Müssen -> musste expresses past necessity.',
        'Wollen -> wollte expresses past intention.',
        'Dürfen -> durfte expresses past permission.',
        'Sollen -> sollte expresses past advice, expectation, or instruction.'
      ],
      structurePatterns: [
        'Ich konnte nicht kommen.',
        'Wir mussten lange warten.',
        'Sie wollte einen Termin machen.',
        'Er durfte früher gehen.',
        'Du solltest die Versicherung anrufen.'
      ],
      memoryTips: [
        'Past modal + infinitive is the clean B1 shortcut.',
        'Konnte and musste are everyday survival forms.'
      ],
      commonMistakes: [
        {
          mistake: 'Using the present modal for past events.',
          whyWrong: 'The time is past, so the modal needs a past form.',
          correctForm: 'Ich konnte gestern nicht kommen.'
        },
        {
          mistake: 'Forgetting the infinitive at the end.',
          whyWrong: 'The modal needs the main action.',
          correctForm: 'Ich musste den Antrag ausfüllen.'
        },
        {
          mistake: 'Confusing durfte and konnte.',
          whyWrong: 'Durfte means was allowed; konnte means was able.',
          correctForm: 'Ich durfte gehen. Ich konnte gehen.'
        }
      ],
      examples: [
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'I could not open the file.', breakdown: 'konnte + infinitive.' },
        { german: 'Wir mussten beim Amt lange warten.', english: 'We had to wait a long time at the office.', breakdown: 'mussten + infinitive.' },
        { german: 'Sie wollte den Termin verschieben.', english: 'She wanted to postpone the appointment.', breakdown: 'wollte + infinitive.' },
        { german: 'Er durfte wegen der Krankheit zu Hause bleiben.', english: 'He was allowed to stay home because of the illness.', breakdown: 'durfte + infinitive.' },
        { german: 'Du solltest die Rechnung sofort bezahlen.', english: 'You were supposed to/should pay the bill immediately.', breakdown: 'solltest + infinitive.' },
        { german: 'Ich mochte den alten Kurs sehr.', english: 'I liked the old course a lot.', breakdown: 'mochte as past of mögen.' }
      ],
      comparisons: [
        {
          concept: 'Modal Perfekt vs modal Präteritum',
          explanation: 'Ich habe arbeiten müssen is correct, but Ich musste arbeiten is simpler and very common.'
        }
      ],
      quickSummary: [
        'Past modals are common in speech.',
        'Modal form in position 2, infinitive at the end.',
        'Konnte = could/was able.',
        'Durfte = was allowed.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the Präteritum of müssen for ich?',
          answer: 'musste',
          explanation: 'Ich musste.'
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
          question: 'Which means "I was allowed to leave earlier"?',
          options: ['Ich konnte früher gehen.', 'Ich durfte früher gehen.', 'Ich wollte früher gehen.'],
          correctIndex: 1,
          explanation: 'Durfte expresses permission.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We had to wait a long time.',
          correctAnswer: 'Wir mussten lange warten.',
          explanation: 'Mussten is the past modal; warten stays infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'können/müssen/wollen/dürfen past', back: 'konnte, musste, wollte, durfte' },
      { front: 'Past modal word order', back: 'Ich musste lange warten.' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-advice-sollte']
  }),
  createB1Topic({
    id: 'b1-narrative-past-written',
    category: 'Past Tenses',
    title: 'Narrative Past in Written German',
    shortDescription: 'Use Präteritum to write short reports, stories, and formal descriptions.',
    whyItMatters: 'B1 exams and real life require short written reports, complaint descriptions, and experience narratives.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-regular-praeteritum', 'b1-irregular-praeteritum'],
    tags: ['writing', 'narration', 'präteritum'],
    lesson: {
      overview: 'Written German often uses Präteritum to narrate events in sequence.',
      coreRule: 'Use Präteritum for a chain of past events in written narration, especially in reports and formal descriptions.',
      detailedExplanation: [
        'Narrative Präteritum sounds concise and organized in writing.',
        'Time connectors help order events: zuerst, dann, danach, später, schließlich.',
        'Präteritum is common in reports about delays, accidents, service problems, and official processes.',
        'You can mix in Perfekt if the text is more personal or conversational.',
        'The goal is clarity, not literary style.'
      ],
      structurePatterns: [
        'Zuerst + Präteritum.',
        'Dann + Präteritum.',
        'Später + Präteritum.',
        'Schließlich + Präteritum.'
      ],
      memoryTips: [
        'For written sequences, think timeline.',
        'Use short, clear Präteritum verbs rather than overloaded sentences.'
      ],
      commonMistakes: [
        {
          mistake: 'Writing every event with "ich habe..." in a formal report.',
          whyWrong: 'It can sound less polished and repetitive.',
          correctForm: 'Zuerst prüfte ich die Rechnung. Dann rief ich den Kundenservice an.'
        },
        {
          mistake: 'Mixing tenses without purpose.',
          whyWrong: 'A report should feel consistent.',
          correctForm: 'Use Präteritum for the main event chain.'
        },
        {
          mistake: 'Forgetting connectors.',
          whyWrong: 'Without connectors, the sequence is harder to follow.',
          correctForm: 'Zuerst..., danach..., schließlich...'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: 'First I looked for the customer number.', breakdown: 'Written sequence starter.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Then I called customer service.', breakdown: 'Irregular/anrufen narrative form.' },
        { german: 'Danach erklärte ich das Problem.', english: 'After that I explained the problem.', breakdown: 'Regular Präteritum.' },
        { german: 'Später bekam ich eine Bestätigung per E-Mail.', english: 'Later I received a confirmation by email.', breakdown: 'bekommen -> bekam.' },
        { german: 'Schließlich wurde der Fehler korrigiert.', english: 'Finally the error was corrected.', breakdown: 'Passive in narrative.' },
        { german: 'Am Ende war alles geklärt.', english: 'In the end everything was clarified.', breakdown: 'war as state in the past.' }
      ],
      comparisons: [
        {
          concept: 'Timeline writing',
          explanation: 'Narrative Präteritum plus connectors creates a clean timeline for emails, reports, and exam tasks.'
        }
      ],
      quickSummary: [
        'Written narration often uses Präteritum.',
        'Use connectors to structure events.',
        'Keep the tense chain consistent.',
        'Clear reports beat fancy writing.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Name three connectors for past narration.',
          answer: 'zuerst, dann, danach',
          explanation: 'Später and schließlich are also useful.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Dann ___ ich den Kundenservice an. (anrufen, narrative past)',
          answer: 'rief',
          explanation: 'Anrufen uses rief ... an in Präteritum.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which connector best means "finally"?',
          options: ['zuerst', 'schließlich', 'während'],
          correctIndex: 1,
          explanation: 'Schließlich means finally/eventually.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Write: First I checked the bill.',
          correctAnswer: 'Zuerst prüfte ich die Rechnung.',
          explanation: 'Prüfen is regular: prüfte.'
        }
      ]
    },
    reviewCards: [
      { front: 'Written timeline connectors', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Narrative style tense', back: 'Präteritum' }
    ],
    relatedTopics: ['b1-narration-time-connectors', 'b1-passive-present-praeteritum']
  }),
  createB1Topic({
    id: 'b1-plusquamperfekt-intro',
    category: 'Past Tenses',
    title: 'Plusquamperfekt Introduction',
    shortDescription: 'Use hatte/war + Partizip II for the past before the past.',
    whyItMatters: 'Plusquamperfekt helps you explain why something happened by showing what had happened earlier.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'a2-perfekt-haben-vs-sein'],
    tags: ['plusquamperfekt', 'past tense', 'narration'],
    lesson: {
      overview: 'Plusquamperfekt describes an event that happened before another past event.',
      coreRule: 'Use hatte or war plus Partizip II: Ich hatte bezahlt. Ich war gegangen.',
      detailedExplanation: [
        'If Perfekt is "I have paid", Plusquamperfekt is "I had paid".',
        'Use hatte with verbs that take haben in Perfekt: Ich hatte bezahlt.',
        'Use war with verbs that take sein in Perfekt: Ich war angekommen.',
        'Plusquamperfekt often appears with nachdem: Nachdem ich bezahlt hatte, bekam ich eine Quittung.',
        'It is useful in stories, formal explanations, and complaint emails.'
      ],
      structurePatterns: [
        'hatte + Partizip II',
        'war + Partizip II',
        'Nachdem + subject + object + participle + hatte/war, main past clause',
        'Main past clause, weil earlier event + Plusquamperfekt'
      ],
      memoryTips: [
        'Plusquamperfekt is one step further back than normal past.',
        'Use the same helper logic as Perfekt, but in Präteritum: hatte/war.'
      ],
      commonMistakes: [
        {
          mistake: 'Using haben/sein instead of hatte/war.',
          whyWrong: 'Plusquamperfekt needs the past helper.',
          correctForm: 'Ich hatte die Rechnung bezahlt.'
        },
        {
          mistake: 'Using hatte with motion verbs that use sein.',
          whyWrong: 'The helper follows Perfekt logic.',
          correctForm: 'Ich war schon angekommen.'
        },
        {
          mistake: 'Using Plusquamperfekt for every past event.',
          whyWrong: 'Only use it for an event before another past event.',
          correctForm: 'Ich kam zu spät, weil der Zug ausgefallen war.'
        }
      ],
      examples: [
        { german: 'Ich hatte die Rechnung schon bezahlt.', english: 'I had already paid the bill.', breakdown: 'hatte + bezahlt.' },
        { german: 'Als ich ankam, war der Kurs schon angefangen.', english: 'When I arrived, the course had already started.', breakdown: 'war + angefangen.' },
        { german: 'Nachdem ich den Antrag abgeschickt hatte, bekam ich eine Bestätigung.', english: 'After I had sent the application, I received a confirmation.', breakdown: 'nachdem + Plusquamperfekt.' },
        { german: 'Der Zug kam zu spät, weil ein Signal ausgefallen war.', english: 'The train arrived late because a signal had failed.', breakdown: 'earlier cause.' },
        { german: 'Sie konnte nicht zahlen, weil sie ihre Karte vergessen hatte.', english: 'She could not pay because she had forgotten her card.', breakdown: 'earlier forgotten card.' },
        { german: 'Wir waren schon gegangen, als die Nachricht kam.', english: 'We had already left when the message came.', breakdown: 'war + gegangen.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt vs Plusquamperfekt',
          explanation: 'Perfekt tells a past event. Plusquamperfekt tells an event that was already finished before another past event.'
        }
      ],
      quickSummary: [
        'Plusquamperfekt = past before past.',
        'Use hatte/war + Partizip II.',
        'Helper choice follows Perfekt logic.',
        'Often used with nachdem or weil.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the helper for Plusquamperfekt of bezahlen?',
          answer: 'hatte',
          explanation: 'Bezahlen uses haben in Perfekt, so Plusquamperfekt uses hatte.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ die Rechnung schon bezahlt.',
          answer: 'hatte',
          explanation: 'Hatte + Partizip II forms Plusquamperfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which means "I had arrived"?',
          options: ['Ich hatte angekommen.', 'Ich war angekommen.', 'Ich bin angekommen hatte.'],
          correctIndex: 1,
          explanation: 'Ankommen uses sein, so Plusquamperfekt uses war.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: After I had sent the email, I called.',
          correctAnswer: 'Nachdem ich die E-Mail geschickt hatte, rief ich an.',
          explanation: 'Nachdem clause uses Plusquamperfekt; main clause can use Präteritum.'
        }
      ]
    },
    reviewCards: [
      { front: 'Plusquamperfekt formula', back: 'hatte/war + Partizip II' },
      { front: 'Past before past connector', back: 'nachdem' }
    ],
    relatedTopics: ['b1-nachdem-bevor-waehrend-seitdem', 'b1-narration-time-connectors']
  }),
  createB1Topic({
    id: 'b1-narration-time-connectors',
    category: 'Past Tenses',
    title: 'Time Connectors for Narration',
    shortDescription: 'Use zuerst, dann, danach, später, schließlich, bevor, and nachdem.',
    whyItMatters: 'Clear time connectors make your stories, reports, and complaint emails easier to follow.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-narrative-past-written', 'b1-plusquamperfekt-intro'],
    tags: ['connectors', 'narration', 'time'],
    lesson: {
      overview: 'B1 narration needs time flow. Some connectors are main-clause adverbs; others introduce subordinate clauses.',
      coreRule: 'Use zuerst/dann/danach/später/schließlich with main-clause V2; use bevor/nachdem as subordinating connectors with verb-final order.',
      detailedExplanation: [
        'Zuerst, dann, danach, später, and schließlich often start main clauses and cause inversion.',
        'Bevor means before and sends the verb to the end of its clause.',
        'Nachdem means after and often pairs with Plusquamperfekt when the earlier event is emphasized.',
        'A clean timeline helps in B1 exam writing and real complaint emails.',
        'Do not overload one sentence; split events into clear steps.'
      ],
      structurePatterns: [
        'Zuerst + verb + subject...',
        'Danach + verb + subject...',
        'Bevor + subject + rest + verb, main clause.',
        'Nachdem + subject + participle + hatte/war, main clause.'
      ],
      memoryTips: [
        'One timeline connector per step is enough.',
        'Bevor/nachdem are subordinate connectors; watch the verb.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Danach ich rief an".',
          whyWrong: 'Danach takes position 1, so the verb comes second.',
          correctForm: 'Danach rief ich an.'
        },
        {
          mistake: 'Using main-clause word order after bevor.',
          whyWrong: 'Bevor is subordinating.',
          correctForm: 'Bevor ich ging, bezahlte ich.'
        },
        {
          mistake: 'Using nachdem without showing the earlier event clearly.',
          whyWrong: 'Nachdem often works best with Plusquamperfekt for earlier past.',
          correctForm: 'Nachdem ich bezahlt hatte, ging ich.'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: 'First I looked for the customer number.', breakdown: 'Main-clause connector.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Then I called customer service.', breakdown: 'Dann causes V2.' },
        { german: 'Danach erklärte ich das Problem.', english: 'After that I explained the problem.', breakdown: 'Sequence connector.' },
        { german: 'Später bekam ich eine Antwort.', english: 'Later I received an answer.', breakdown: 'Später first, verb second.' },
        { german: 'Bevor ich ging, unterschrieb ich das Formular.', english: 'Before I left, I signed the form.', breakdown: 'Bevor clause verb final.' },
        { german: 'Nachdem ich die Bestätigung bekommen hatte, war ich beruhigt.', english: 'After I had received the confirmation, I was relieved.', breakdown: 'Nachdem + Plusquamperfekt.' }
      ],
      comparisons: [
        {
          concept: 'Adverbial vs subordinating time connectors',
          explanation: 'Danach starts a main clause with V2. Nachdem starts a subordinate clause with verb-final order.'
        }
      ],
      quickSummary: [
        'Zuerst/dann/danach/später/schließlich use V2.',
        'Bevor/nachdem send the verb to the end.',
        'Nachdem often pairs with Plusquamperfekt.',
        'Use connectors to build a clear timeline.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does "danach" cause inversion when first?',
          answer: 'Yes',
          explanation: 'Danach rief ich an.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nachdem ich bezahlt ___, ging ich nach Hause.',
          answer: 'hatte',
          explanation: 'Nachdem often uses Plusquamperfekt for the earlier event.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which connector sends the verb to the end?',
          options: ['danach', 'später', 'bevor'],
          correctIndex: 2,
          explanation: 'Bevor is a subordinating connector.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: After that I called the office.',
          correctAnswer: 'Danach rief ich beim Amt an.',
          explanation: 'Danach first, verb second, separable prefix at end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Main-clause narration connectors', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Subordinating time connectors', back: 'bevor, nachdem' }
    ],
    relatedTopics: ['b1-plusquamperfekt-intro', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-als-vs-wenn',
    category: 'Subordinate Clauses',
    title: 'als vs wenn',
    shortDescription: 'Choose the correct German word for when.',
    whyItMatters: 'English uses one word, but German separates one-time past events from repeated or conditional situations.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'als', 'wenn', 'time'],
    lesson: {
      overview: 'Als and wenn can both mean when, but they are used in different situations.',
      coreRule: 'Use als for one specific event in the past; use wenn for repeated events, present/future conditions, and if.',
      detailedExplanation: [
        'Als marks one-time past situations: Als ich in Berlin ankam, regnete es.',
        'Wenn marks repeated past situations: Wenn ich früher krank war, blieb ich zu Hause.',
        'Wenn also marks present/future conditions: Wenn ich Zeit habe, komme ich mit.',
        'Both als and wenn are subordinating connectors, so the conjugated verb goes to the end.',
        'The main clause has inversion if the subordinate clause comes first.'
      ],
      structurePatterns: [
        'Als + one-time past clause, verb + subject...',
        'Wenn + repeated/conditional clause, verb + subject...',
        'Main clause, als/wenn + subject + rest + verb.',
        'Immer wenn ... = whenever'
      ],
      memoryTips: [
        'Als = one past moment.',
        'Wenn = whenever/if.'
      ],
      commonMistakes: [
        {
          mistake: 'Using wenn for one specific past event.',
          whyWrong: 'One-time past events use als.',
          correctForm: 'Als ich in Deutschland ankam, war ich nervös.'
        },
        {
          mistake: 'Using als for future conditions.',
          whyWrong: 'Future or conditional when/if uses wenn.',
          correctForm: 'Wenn ich Zeit habe, rufe ich dich an.'
        },
        {
          mistake: 'Forgetting verb-final order after als.',
          whyWrong: 'Als is subordinating.',
          correctForm: 'Als ich den Brief bekam, war ich überrascht.'
        }
      ],
      examples: [
        { german: 'Als ich nach Deutschland kam, konnte ich nur wenig Deutsch.', english: 'When I came to Germany, I could only speak a little German.', breakdown: 'One-time past event.' },
        { german: 'Als der Brief ankam, war ich erleichtert.', english: 'When the letter arrived, I was relieved.', breakdown: 'Specific past moment.' },
        { german: 'Wenn ich früher Prüfungen hatte, war ich immer nervös.', english: 'When I used to have exams, I was always nervous.', breakdown: 'Repeated past.' },
        { german: 'Wenn ich morgen Zeit habe, komme ich mit.', english: 'If/when I have time tomorrow, I will come along.', breakdown: 'Future condition.' },
        { german: 'Immer wenn es regnet, nehme ich die U-Bahn.', english: 'Whenever it rains, I take the subway.', breakdown: 'Repeated situation.' },
        { german: 'Ich rief den Vermieter an, als die Heizung ausfiel.', english: 'I called the landlord when the heating failed.', breakdown: 'One past event.' }
      ],
      comparisons: [
        {
          concept: 'English when',
          explanation: 'English "when" splits into als for one past moment and wenn for repeated/conditional meanings.'
        }
      ],
      quickSummary: [
        'Als = one-time past when.',
        'Wenn = if/when for repeated, present, future, or conditions.',
        'Both send the verb to the end.',
        'Fronted clauses cause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which word fits one specific past event: als or wenn?',
          answer: 'als',
          explanation: 'Use als for one-time past events.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich nach Berlin kam, war ich nervös.',
          answer: 'Als',
          explanation: 'This is one specific past arrival.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the future condition.',
          options: ['Als ich morgen Zeit habe, komme ich.', 'Wenn ich morgen Zeit habe, komme ich.', 'Wann ich morgen Zeit habe, komme ich.'],
          correctIndex: 1,
          explanation: 'Future conditions use wenn.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: When the letter arrived, I was happy.',
          correctAnswer: 'Als der Brief ankam, war ich froh.',
          explanation: 'One past event uses als; the main clause begins with war.'
        }
      ]
    },
    reviewCards: [
      { front: 'One-time past when', back: 'als' },
      { front: 'Repeated/future/if when', back: 'wenn' }
    ],
    relatedTopics: ['b1-nachdem-bevor-waehrend-seitdem', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-nachdem-bevor-waehrend-seitdem',
    category: 'Subordinate Clauses',
    title: 'bevor, nachdem, während, seitdem',
    shortDescription: 'Connect events with before, after, while, and since.',
    whyItMatters: 'These connectors help you explain timelines in stories, appointments, work processes, and complaints.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-plusquamperfekt-intro', 'b1-narration-time-connectors'],
    tags: ['subordinate clauses', 'time connectors', 'narration'],
    lesson: {
      overview: 'Bevor, nachdem, während, and seitdem introduce time clauses and send the conjugated verb to the end.',
      coreRule: 'Use bevor for before, nachdem for after, während for while/during, and seitdem for since; all create subordinate clauses.',
      detailedExplanation: [
        'Bevor introduces the event that happens later in the timeline: Bevor ich ging, bezahlte ich.',
        'Nachdem introduces an earlier completed event and often uses Plusquamperfekt: Nachdem ich bezahlt hatte, ging ich.',
        'Während describes simultaneous actions or a time frame: Während ich wartete, las ich die E-Mail.',
        'Seitdem describes a starting point in the past that continues to now: Seitdem ich umgezogen bin, fahre ich länger zur Arbeit.',
        'All four connectors require verb-final word order in their clause.'
      ],
      structurePatterns: [
        'Bevor + subject + rest + verb, main clause.',
        'Nachdem + subject + participle + hatte/war, main clause.',
        'Während + subject + rest + verb, main clause.',
        'Seitdem + subject + rest + verb, main clause.'
      ],
      memoryTips: [
        'Nachdem often looks backward with Plusquamperfekt.',
        'Während means two things happen at the same time.'
      ],
      commonMistakes: [
        {
          mistake: 'Using main-clause word order after nachdem.',
          whyWrong: 'Nachdem is subordinating.',
          correctForm: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          mistake: 'Confusing bevor and nachdem.',
          whyWrong: 'Bevor means before; nachdem means after.',
          correctForm: 'Bevor ich gehe, bezahle ich. Nachdem ich bezahlt habe, gehe ich.'
        },
        {
          mistake: 'Using seitdem for a single finished event with no continuing effect.',
          whyWrong: 'Seitdem usually links past start to present effect.',
          correctForm: 'Seitdem ich hier wohne, nehme ich öfter die Bahn.'
        }
      ],
      examples: [
        { german: 'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.', english: 'Before I sign the contract, I read it carefully.', breakdown: 'Bevor clause verb final.' },
        { german: 'Nachdem ich die Rechnung bezahlt hatte, bekam ich eine Bestätigung.', english: 'After I had paid the bill, I received a confirmation.', breakdown: 'Nachdem + Plusquamperfekt.' },
        { german: 'Während ich im Wartezimmer saß, füllte ich das Formular aus.', english: 'While I was sitting in the waiting room, I filled out the form.', breakdown: 'Simultaneous actions.' },
        { german: 'Seitdem ich umgezogen bin, brauche ich länger zur Arbeit.', english: 'Since I moved, I need longer to get to work.', breakdown: 'Past change with present effect.' },
        { german: 'Ich rufe dich an, bevor ich losfahre.', english: 'I will call you before I leave.', breakdown: 'Bevor at end of sentence.' },
        { german: 'Nachdem der Techniker gekommen war, funktionierte das Internet wieder.', english: 'After the technician had come, the internet worked again.', breakdown: 'war gekommen before later event.' }
      ],
      comparisons: [
        {
          concept: 'nachdem vs danach',
          explanation: 'Nachdem introduces a subordinate clause. Danach starts a main clause and causes V2.'
        }
      ],
      quickSummary: [
        'Bevor = before.',
        'Nachdem = after, often with Plusquamperfekt.',
        'Während = while/during.',
        'Seitdem = since, with continuing effect.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which connector often pairs with Plusquamperfekt?',
          answer: 'nachdem',
          explanation: 'Nachdem often introduces the earlier completed action.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nachdem ich bezahlt ___, bekam ich eine Quittung.',
          answer: 'hatte',
          explanation: 'Plusquamperfekt uses hatte + participle.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which connector means "while"?',
          options: ['bevor', 'während', 'seitdem'],
          correctIndex: 1,
          explanation: 'Während means while/during.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Before I leave, I call you.',
          correctAnswer: 'Bevor ich losgehe, rufe ich dich an.',
          explanation: 'Bevor sends losgehe to the end; main clause begins with rufe.'
        }
      ]
    },
    reviewCards: [
      { front: 'before / after / while / since', back: 'bevor / nachdem / während / seitdem' },
      { front: 'Nachdem + earlier past', back: 'Nachdem ich bezahlt hatte, ging ich.' }
    ],
    relatedTopics: ['b1-plusquamperfekt-intro', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-obwohl-damit-sodass',
    category: 'Subordinate Clauses',
    title: 'obwohl, damit, sodass',
    shortDescription: 'Express contrast, purpose, and result with verb-final clauses.',
    whyItMatters: 'These connectors let you explain real problems and intentions more precisely than A2 weil sentences.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'obwohl', 'damit', 'sodass'],
    lesson: {
      overview: 'Obwohl, damit, and sodass all introduce subordinate clauses, but they express different logical relationships.',
      coreRule: 'Use obwohl for although, damit for so that/in order that, and sodass for so that/as a result; all send the verb to the end.',
      detailedExplanation: [
        'Obwohl introduces a contrast against expectation: Obwohl es regnete, ging ich zum Kurs.',
        'Damit expresses purpose, often with different subjects: Ich erkläre es langsam, damit du es verstehst.',
        'Sodass expresses result: Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
        'Damit points to intention; sodass points to consequence.',
        'When these clauses come first, the main clause starts with the conjugated verb.'
      ],
      structurePatterns: [
        'Obwohl + subject + rest + verb, main clause.',
        'Main clause, damit + subject + rest + verb.',
        'Main clause, sodass + subject + rest + verb.',
        'Damit purpose vs sodass result'
      ],
      memoryTips: [
        'Damit looks forward to a goal.',
        'Sodass looks back at a result.'
      ],
      commonMistakes: [
        {
          mistake: 'Using aber word order after obwohl.',
          whyWrong: 'Obwohl is subordinating and sends the verb to the end.',
          correctForm: 'Obwohl ich krank war, ging ich zur Arbeit.'
        },
        {
          mistake: 'Using damit for accidental results.',
          whyWrong: 'Damit is purpose; sodass is result.',
          correctForm: 'Der Zug war spät, sodass ich den Termin verpasste.'
        },
        {
          mistake: 'Using um...zu when subjects are different.',
          whyWrong: 'Different subjects require damit.',
          correctForm: 'Ich helfe dir, damit du schneller fertig wirst.'
        }
      ],
      examples: [
        { german: 'Obwohl ich müde war, ging ich zum Deutschkurs.', english: 'Although I was tired, I went to German class.', breakdown: 'Contrast.' },
        { german: 'Ich schreibe die Nummer auf, damit ich sie nicht vergesse.', english: 'I write down the number so that I do not forget it.', breakdown: 'Purpose.' },
        { german: 'Der Zug fiel aus, sodass viele Fahrgäste zu spät kamen.', english: 'The train was canceled, so many passengers arrived late.', breakdown: 'Result.' },
        { german: 'Ich spreche langsam, damit Sie alles verstehen.', english: 'I speak slowly so that you understand everything.', breakdown: 'Different subjects.' },
        { german: 'Obwohl die Wohnung teuer ist, gefällt sie uns.', english: 'Although the apartment is expensive, we like it.', breakdown: 'Obwohl clause first.' },
        { german: 'Die Leitung war besetzt, sodass ich später noch einmal anrufen musste.', english: 'The line was busy, so I had to call again later.', breakdown: 'Consequence.' }
      ],
      comparisons: [
        {
          concept: 'damit vs sodass',
          explanation: 'Damit expresses intended purpose. Sodass expresses the result or consequence.'
        }
      ],
      quickSummary: [
        'Obwohl = although.',
        'Damit = so that, purpose.',
        'Sodass = so that/as a result.',
        'All send the verb to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which connector expresses result: damit or sodass?',
          answer: 'sodass',
          explanation: 'Sodass introduces a consequence/result.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich krank war, ging ich zur Arbeit. (although)',
          answer: 'Obwohl',
          explanation: 'Obwohl means although.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the purpose clause.',
          options: ['Ich erkläre es langsam, damit du es verstehst.', 'Ich erkläre es langsam, sodass ich es verstand.', 'Ich erkläre es langsam, obwohl du es verstehst.'],
          correctIndex: 0,
          explanation: 'Damit expresses intended purpose.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The train was late, so I missed the appointment.',
          correctAnswer: 'Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
          explanation: 'Sodass introduces the result.'
        }
      ]
    },
    reviewCards: [
      { front: 'although / purpose / result', back: 'obwohl / damit / sodass' },
      { front: 'damit vs sodass', back: 'purpose vs result' }
    ],
    relatedTopics: ['b1-damit-vs-umzu-advanced', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-relative-clauses-core',
    category: 'Subordinate Clauses',
    title: 'Relative Clauses: der, die, das, den',
    shortDescription: 'Describe nouns with relative clauses in nominative and accusative.',
    whyItMatters: 'Relative clauses let you combine ideas and avoid repeating nouns in B1 speech and writing.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-a2-subordinate-clause-review', 'a2-article-changes-map'],
    tags: ['relative clauses', 'subordinate clauses', 'pronouns'],
    lesson: {
      overview: 'Relative clauses give extra information about a noun. The relative pronoun matches gender/number and takes the case needed inside the relative clause.',
      coreRule: 'Use der/die/das for nominative relative pronouns and den/die/das for accusative relative pronouns; the verb goes to the end.',
      detailedExplanation: [
        'First identify the noun being described: der Mann, die Frau, das Formular, die Leute.',
        'Then decide the role of that noun inside the relative clause: subject or object.',
        'If it is the subject of the relative clause, use nominative: der, die, das, die.',
        'If it is the direct object, use accusative: den, die, das, die.',
        'Relative clauses are subordinate clauses, so the conjugated verb goes to the end.'
      ],
      structurePatterns: [
        'Das ist der Mann, der hier arbeitet.',
        'Das ist der Mann, den ich gestern angerufen habe.',
        'Ich suche eine Wohnung, die hell ist.',
        'Ich suche eine Wohnung, die wir bezahlen können.'
      ],
      memoryTips: [
        'Gender comes from the noun outside; case comes from the role inside the relative clause.',
        'Always send the relative-clause verb to the end.'
      ],
      commonMistakes: [
        {
          mistake: 'Choosing the relative pronoun only by gender.',
          whyWrong: 'Case inside the relative clause also matters.',
          correctForm: 'Der Mann, den ich gefragt habe, ist sehr nett.'
        },
        {
          mistake: 'Keeping the verb in position 2 inside the relative clause.',
          whyWrong: 'Relative clauses are subordinate.',
          correctForm: 'Die Frau, die hier arbeitet, ist freundlich.'
        },
        {
          mistake: 'Repeating the noun instead of using a relative pronoun.',
          whyWrong: 'Relative clauses replace repeated nouns.',
          correctForm: 'Das ist die Wohnung, die wir besichtigt haben.'
        }
      ],
      examples: [
        { german: 'Das ist der Kollege, der mir geholfen hat.', english: 'That is the colleague who helped me.', breakdown: 'Masculine nominative relative pronoun.' },
        { german: 'Das ist der Kollegen, den ich gestern gefragt habe.', english: 'That is the colleague whom I asked yesterday.', breakdown: 'Masculine accusative relative pronoun.' },
        { german: 'Ich suche eine Wohnung, die nicht zu teuer ist.', english: 'I am looking for an apartment that is not too expensive.', breakdown: 'Feminine nominative.' },
        { german: 'Die Wohnung, die wir besichtigt haben, war sehr hell.', english: 'The apartment that we viewed was very bright.', breakdown: 'Feminine accusative looks the same.' },
        { german: 'Das Formular, das auf dem Tisch liegt, ist wichtig.', english: 'The form that is on the table is important.', breakdown: 'Neuter nominative.' },
        { german: 'Das Ticket, das ich gekauft habe, ist nicht gültig.', english: 'The ticket that I bought is not valid.', breakdown: 'Neuter accusative.' }
      ],
      comparisons: [
        {
          concept: 'Gender outside, case inside',
          explanation: 'The noun determines gender. The relative clause determines case.'
        }
      ],
      quickSummary: [
        'Relative clauses describe nouns.',
        'Relative pronoun gender follows the noun.',
        'Relative pronoun case follows its role in the relative clause.',
        'Verb goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "der Mann, den ich sehe", why is it den?',
          answer: 'Because the man is the direct object inside the relative clause.',
          explanation: 'Masculine accusative relative pronoun is den.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Arzt, ___ mich behandelt hat.',
          answer: 'der',
          explanation: 'The doctor is the subject inside the relative clause.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct pronoun: Der Vertrag, ___ ich unterschrieben habe, ist wichtig.',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanation: 'Vertrag is masculine and direct object inside the relative clause.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The apartment that we viewed was expensive.',
          correctAnswer: 'Die Wohnung, die wir besichtigt haben, war teuer.',
          explanation: 'Wohnung is feminine; accusative feminine relative pronoun is die.'
        }
      ]
    },
    reviewCards: [
      { front: 'Relative clause verb position', back: 'At the end.' },
      { front: 'Masculine accusative relative pronoun', back: 'den' }
    ],
    relatedTopics: ['b1-relative-dative-plural', 'b1-relative-pronouns-overview']
  }),
  createB1Topic({
    id: 'b1-relative-dative-plural',
    category: 'Subordinate Clauses',
    title: 'Relative Clauses: dem, der, denen',
    shortDescription: 'Use dative relative pronouns after dative verbs and prepositions.',
    whyItMatters: 'Dative relative clauses appear often when describing people, offices, institutions, and objects with prepositions.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-relative-clauses-core', 'a2-dative-verbs'],
    tags: ['relative clauses', 'dative', 'pronouns'],
    lesson: {
      overview: 'Dative relative pronouns are needed when the described noun is dative inside the relative clause.',
      coreRule: 'Use dem for masculine/neuter dative, der for feminine dative, and denen for plural dative.',
      detailedExplanation: [
        'Dative can come from a verb: helfen, danken, gefallen, gehören, fehlen, passen.',
        'Dative can also come from a preposition: mit, bei, von, zu, seit, nach, aus.',
        'Plural dative relative pronoun is denen, not die.',
        'The noun outside still gives gender and number; the role inside the relative clause gives case.',
        'Dative relative clauses are common in formal writing: die Mitarbeiterin, mit der ich gesprochen habe.'
      ],
      structurePatterns: [
        'der Mann, dem ich geholfen habe',
        'die Frau, der ich gedankt habe',
        'das Kind, dem das Spielzeug gehört',
        'die Leute, mit denen ich gesprochen habe'
      ],
      memoryTips: [
        'Denen is the plural dative relative pronoun.',
        'Preposition before relative pronoun keeps its normal case.'
      ],
      commonMistakes: [
        {
          mistake: 'Using die for plural dative relative pronouns.',
          whyWrong: 'Plural dative relative pronoun is denen.',
          correctForm: 'die Kollegen, mit denen ich arbeite'
        },
        {
          mistake: 'Ignoring the preposition before the relative pronoun.',
          whyWrong: 'Mit requires dative.',
          correctForm: 'die Frau, mit der ich gesprochen habe'
        },
        {
          mistake: 'Using den instead of dem for masculine dative.',
          whyWrong: 'Den is accusative masculine; dem is dative masculine.',
          correctForm: 'der Mann, dem ich geholfen habe'
        }
      ],
      examples: [
        { german: 'Das ist der Mann, dem ich geholfen habe.', english: 'That is the man whom I helped.', breakdown: 'Helfen takes dative: dem.' },
        { german: 'Die Ärztin, der ich gedankt habe, war sehr freundlich.', english: 'The doctor whom I thanked was very friendly.', breakdown: 'Feminine dative: der.' },
        { german: 'Das Kind, dem der Ball gehört, wohnt nebenan.', english: 'The child to whom the ball belongs lives next door.', breakdown: 'Neuter dative: dem.' },
        { german: 'Die Kollegen, mit denen ich arbeite, sind hilfsbereit.', english: 'The colleagues with whom I work are helpful.', breakdown: 'Plural dative after mit: denen.' },
        { german: 'Der Mitarbeiter, von dem ich die Information bekam, war neu.', english: 'The employee from whom I got the information was new.', breakdown: 'von + dative.' },
        { german: 'Die Frau, bei der ich gewohnt habe, war sehr nett.', english: 'The woman at whose place I lived was very nice.', breakdown: 'bei + dative feminine.' }
      ],
      comparisons: [
        {
          concept: 'Dative source',
          explanation: 'The dative may come from a verb like helfen or from a preposition like mit. The relative pronoun must show it.'
        }
      ],
      quickSummary: [
        'Dative relative pronouns: dem, der, dem, denen.',
        'Plural dative is denen.',
        'Prepositions keep their normal case.',
        'Verb still goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the plural dative relative pronoun?',
          answer: 'denen',
          explanation: 'Example: die Leute, mit denen ich spreche.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Mann, ___ ich geholfen habe.',
          answer: 'dem',
          explanation: 'Helfen takes dative; masculine dative is dem.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase: die Kollegen, mit ___ ich arbeite',
          options: ['die', 'denen', 'den'],
          correctIndex: 1,
          explanation: 'Mit takes dative; plural dative relative pronoun is denen.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The woman with whom I spoke was friendly.',
          correctAnswer: 'Die Frau, mit der ich gesprochen habe, war freundlich.',
          explanation: 'Mit takes dative; feminine dative relative pronoun is der.'
        }
      ]
    },
    reviewCards: [
      { front: 'Dative relative pronouns', back: 'dem, der, dem, denen' },
      { front: 'Plural dative relative pronoun', back: 'denen' }
    ],
    relatedTopics: ['b1-relative-clauses-core', 'b1-relative-pronouns-overview']
  }),
  createB1Topic({
    id: 'b1-indirect-questions-review',
    category: 'Subordinate Clauses',
    title: 'Indirect Questions at B1',
    shortDescription: 'Ask polite embedded questions with ob, w-words, and prepositions.',
    whyItMatters: 'Indirect questions are crucial for formal calls, emails, customer service, and appointments.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-indirect-questions', 'a2-preposition-question-words'],
    tags: ['indirect questions', 'politeness', 'word order'],
    lesson: {
      overview: 'Indirect questions make direct questions softer and more formal.',
      coreRule: 'Use ob for yes/no questions and w-words or preposition questions for information questions; the conjugated verb goes to the end.',
      detailedExplanation: [
        'Direct: Ist der Termin frei? Indirect: Können Sie mir sagen, ob der Termin frei ist?',
        'Direct: Wann beginnt der Kurs? Indirect: Wissen Sie, wann der Kurs beginnt?',
        'For things with prepositions, use wo(r)- forms: Ich weiß nicht, worauf ich achten muss.',
        'For people, use preposition + wen/wem: Ich weiß nicht, mit wem ich sprechen soll.',
        'Indirect questions are often introduced by Können Sie mir sagen, Wissen Sie, Ich möchte fragen, or Ich weiß nicht.'
      ],
      structurePatterns: [
        'Können Sie mir sagen, ob + subject + rest + verb?',
        'Wissen Sie, wann/wo/warum + subject + rest + verb?',
        'Ich weiß nicht, worauf + subject + rest + verb.',
        'Ich möchte fragen, mit wem + subject + rest + verb.'
      ],
      memoryTips: [
        'Indirect questions sound polite because the direct question is wrapped in another sentence.',
        'Ob is only for yes/no questions.'
      ],
      commonMistakes: [
        {
          mistake: 'Keeping direct question word order.',
          whyWrong: 'Indirect questions use subordinate word order.',
          correctForm: 'Können Sie mir sagen, wo der Eingang ist?'
        },
        {
          mistake: 'Using ob with a w-question.',
          whyWrong: 'Use the w-word when asking for specific information.',
          correctForm: 'Ich weiß nicht, wann der Termin ist.'
        },
        {
          mistake: 'Using worauf for a person.',
          whyWrong: 'Wo-compounds refer to things/ideas, not people.',
          correctForm: 'Auf wen warten Sie?'
        }
      ],
      examples: [
        { german: 'Können Sie mir sagen, ob der Termin noch frei ist?', english: 'Can you tell me whether the appointment is still available?', breakdown: 'Ob indirect question.' },
        { german: 'Wissen Sie, wann der Zug abfährt?', english: 'Do you know when the train departs?', breakdown: 'Wann with verb final.' },
        { german: 'Ich möchte fragen, welche Unterlagen ich brauche.', english: 'I would like to ask which documents I need.', breakdown: 'Welche as question word.' },
        { german: 'Ich weiß nicht, worauf ich achten muss.', english: 'I do not know what I have to pay attention to.', breakdown: 'Wo-compound for thing/idea.' },
        { german: 'Können Sie mir sagen, mit wem ich sprechen soll?', english: 'Can you tell me whom I should speak with?', breakdown: 'Person question with mit wem.' },
        { german: 'Ich bin mir nicht sicher, ob die Versicherung das bezahlt.', english: 'I am not sure whether the insurance pays for that.', breakdown: 'Ob clause.' }
      ],
      comparisons: [
        {
          concept: 'Polite wrapper',
          explanation: 'Wo ist der Eingang? is direct. Können Sie mir sagen, wo der Eingang ist? is softer.'
        }
      ],
      quickSummary: [
        'Ob for yes/no indirect questions.',
        'W-words remain for information questions.',
        'Wo-compounds for things, preposition + wen/wem for people.',
        'Verb goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct: "Können Sie mir sagen, wo ist der Eingang?"',
          answer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'Indirect questions use verb-final word order.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ___ der Termin morgen ist. (whether)',
          answer: 'ob',
          explanation: 'Ob introduces an indirect yes/no question.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which question asks about a person?',
          options: ['Worauf warten Sie?', 'Auf wen warten Sie?', 'Womit warten Sie?'],
          correctIndex: 1,
          explanation: 'Preposition + wen asks about a person.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Ask politely: Can you tell me where the entrance is?',
          correctAnswer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'The embedded question has verb-final word order.'
        }
      ]
    },
    reviewCards: [
      { front: 'Polite indirect question starter', back: 'Können Sie mir sagen, ...?' },
      { front: 'Verb position in indirect questions', back: 'At the end.' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-reported-questions']
  }),
  createB1Topic({
    id: 'b1-double-infinitive-basics',
    category: 'Subordinate Clauses',
    title: 'Double Infinitive Basics',
    shortDescription: 'Recognize structures like habe arbeiten müssen and hat kommen können.',
    whyItMatters: 'Double infinitives appear in real B1 listening and reading with modal verbs and lassen.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['a2-modal-verbs-perfekt-intro', 'b1-modal-praeteritum'],
    tags: ['double infinitive', 'modal verbs', 'word order'],
    lesson: {
      overview: 'When modals or lassen appear with another infinitive in Perfekt, German often uses two infinitives at the end.',
      coreRule: 'Use haben plus main infinitive plus modal/lassen infinitive: Ich habe arbeiten müssen.',
      detailedExplanation: [
        'With a modal and a main verb, the modal often does not become a normal participle.',
        'The two infinitives stand together at the end: arbeiten müssen, gehen können, warten müssen.',
        'Lassen can behave similarly: Ich habe mein Fahrrad reparieren lassen.',
        'In subordinate clauses, the helper haben can appear before the double infinitive in standard word order patterns, but B1 focus is recognition.',
        'For active speaking, modal Präteritum is often simpler: Ich musste arbeiten.'
      ],
      structurePatterns: [
        'Ich habe arbeiten müssen.',
        'Wir haben warten müssen.',
        'Sie hat früher gehen können.',
        'Ich habe das Fahrrad reparieren lassen.'
      ],
      memoryTips: [
        'Two infinitives at the end are normal with modal Perfekt.',
        'When unsure in speech, use musste/konnte/wollte plus infinitive.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe arbeiten gemusst" as the main pattern with another verb.',
          whyWrong: 'Double infinitive is standard with modal + infinitive.',
          correctForm: 'Ich habe arbeiten müssen.'
        },
        {
          mistake: 'Using sein as helper.',
          whyWrong: 'These modal/lassen structures use haben.',
          correctForm: 'Ich habe gehen müssen.'
        },
        {
          mistake: 'Trying to force this structure in every past modal sentence.',
          whyWrong: 'Präteritum modals are often simpler and very natural.',
          correctForm: 'Ich musste gehen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange arbeiten müssen.', english: 'I had to work for a long time yesterday.', breakdown: 'arbeiten müssen.' },
        { german: 'Wir haben am Bahnhof warten müssen.', english: 'We had to wait at the station.', breakdown: 'warten müssen.' },
        { german: 'Sie hat früher nach Hause gehen können.', english: 'She was able to go home earlier.', breakdown: 'gehen können.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: 'I had my bike repaired.', breakdown: 'reparieren lassen.' },
        { german: 'Er hat den Termin absagen wollen.', english: 'He wanted to cancel the appointment.', breakdown: 'absagen wollen.' },
        { german: 'Wir mussten am Bahnhof warten.', english: 'We had to wait at the station.', breakdown: 'Simpler alternative with Präteritum modal.' }
      ],
      comparisons: [
        {
          concept: 'Recognition vs active use',
          explanation: 'Recognize double infinitives, but use Präteritum modals when you need a simple spoken sentence.'
        }
      ],
      quickSummary: [
        'Double infinitive = two infinitives at the end.',
        'Common with modal Perfekt and lassen.',
        'Helper is usually haben.',
        'Präteritum modal is often simpler in speech.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which helper usually appears with modal double infinitives?',
          answer: 'haben',
          explanation: 'Example: Ich habe arbeiten müssen.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe lange warten ___.',
          answer: 'müssen',
          explanation: 'Double infinitive: warten müssen.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence has a double infinitive?',
          options: ['Ich musste warten.', 'Ich habe warten müssen.', 'Ich habe gewartet.'],
          correctIndex: 1,
          explanation: 'Warten müssen are two infinitives.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I had my phone repaired.',
          correctAnswer: 'Ich habe mein Handy reparieren lassen.',
          explanation: 'Lassen can create a double infinitive structure.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modal Perfekt pattern', back: 'haben + infinitive + modal infinitive' },
      { front: 'Simpler alternative', back: 'Ich musste arbeiten.' }
    ],
    relatedTopics: ['b1-lassen-brauchen-patterns', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-konjunktiv-ii-polite',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II for Polite Requests',
    shortDescription: 'Use könnte, würde, hätte, and wäre to sound polite and respectful.',
    whyItMatters: 'This is essential for offices, banks, doctors, customer service, and formal emails.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-polite-requests-invitations-excuses'],
    tags: ['konjunktiv ii', 'politeness', 'requests'],
    lesson: {
      overview: 'Konjunktiv II makes requests softer and less direct than simple present forms.',
      coreRule: 'Use forms like könnten, würden, hätten, and wären for polite requests and careful questions.',
      detailedExplanation: [
        'Könnten Sie ...? is one of the safest formal request patterns.',
        'Würden Sie ...? is also polite and often used with an infinitive.',
        'Hätten Sie ...? is useful for appointments, time, and availability.',
        'Wären Sie so freundlich ...? is very formal and polite.',
        'Konjunktiv II gives social distance, which is useful with strangers and institutions.'
      ],
      structurePatterns: [
        'Könnten Sie mir bitte helfen?',
        'Würden Sie das bitte unterschreiben?',
        'Hätten Sie morgen einen Termin frei?',
        'Wären Sie so freundlich, mir zu antworten?'
      ],
      memoryTips: [
        'Könnten Sie is the B1 politeness workhorse.',
        'Use hätte for polite availability: Hätten Sie Zeit?'
      ],
      commonMistakes: [
        {
          mistake: 'Using direct commands in formal situations.',
          whyWrong: 'It can sound rude or impatient.',
          correctForm: 'Könnten Sie das bitte wiederholen?'
        },
        {
          mistake: 'Mixing würde with a conjugated second verb.',
          whyWrong: 'Würde needs an infinitive at the end.',
          correctForm: 'Würden Sie mir bitte helfen?'
        },
        {
          mistake: 'Using "ich will" for official requests.',
          whyWrong: 'It sounds too strong.',
          correctForm: 'Ich hätte gern einen Termin.'
        }
      ],
      examples: [
        { german: 'Könnten Sie mir bitte helfen?', english: 'Could you please help me?', breakdown: 'Formal polite request.' },
        { german: 'Würden Sie das Formular bitte unterschreiben?', english: 'Would you please sign the form?', breakdown: 'Würde + infinitive.' },
        { german: 'Hätten Sie morgen einen freien Termin?', english: 'Would you have a free appointment tomorrow?', breakdown: 'Polite availability question.' },
        { german: 'Wären Sie so freundlich, mir die Datei zu schicken?', english: 'Would you be so kind as to send me the file?', breakdown: 'Very formal.' },
        { german: 'Ich hätte gern eine Kopie der Rechnung.', english: 'I would like a copy of the invoice.', breakdown: 'Hätte gern.' },
        { german: 'Könntest du mich später zurückrufen?', english: 'Could you call me back later?', breakdown: 'Informal polite request.' }
      ],
      comparisons: [
        {
          concept: 'Kann vs könnte',
          explanation: 'Kann is direct. Könnte is softer and more polite.'
        }
      ],
      quickSummary: [
        'Konjunktiv II softens requests.',
        'Könnten Sie ...? is very useful.',
        'Würde takes an infinitive at the end.',
        'Hätte gern is polite for wanting.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is more polite: Können Sie or Könnten Sie?',
          answer: 'Könnten Sie',
          explanation: 'Konjunktiv II sounds softer.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Sie mir bitte helfen? (could, polite)',
          answer: 'Könnten',
          explanation: 'Könnten Sie is the formal polite form.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is most polite?',
          options: ['Geben Sie mir den Termin.', 'Ich will einen Termin.', 'Hätten Sie einen Termin frei?'],
          correctIndex: 2,
          explanation: 'Hätten Sie ...? is a polite availability question.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Would you please send me the file?',
          correctAnswer: 'Würden Sie mir bitte die Datei schicken?',
          explanation: 'Würden Sie + infinitive at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Polite could you', back: 'Könnten Sie ...?' },
      { front: 'I would like', back: 'Ich hätte gern ...' }
    ],
    relatedTopics: ['b1-wuerde-infinitive-fixed-forms', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-hypothetical-wenn',
    category: 'Konjunktiv II',
    title: 'Hypothetical Sentences with wenn',
    shortDescription: 'Say what would happen if something were different.',
    whyItMatters: 'Hypothetical sentences help you talk about wishes, unreal plans, advice, and imagined situations.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-konjunktiv-ii-polite'],
    tags: ['konjunktiv ii', 'hypotheticals', 'wenn'],
    lesson: {
      overview: 'Konjunktiv II lets you describe unreal or unlikely conditions and their imagined results.',
      coreRule: 'Use wenn + Konjunktiv II condition, then würde + infinitive or a fixed Konjunktiv II form in the result.',
      detailedExplanation: [
        'The wenn-clause is subordinate, so the conjugated verb goes to the end.',
        'The main clause often starts with würde when it follows a fronted wenn-clause.',
        'Common fixed forms include hätte, wäre, könnte, müsste, sollte, and würde.',
        'You can start with the main clause or the wenn-clause.',
        'These sentences are unreal: the condition is not true or not certain.'
      ],
      structurePatterns: [
        'Wenn ich Zeit hätte, würde ich kommen.',
        'Ich würde kommen, wenn ich Zeit hätte.',
        'Wenn ich mehr Geld hätte, könnte ich umziehen.',
        'Wenn ich du wäre, würde ich anrufen.'
      ],
      memoryTips: [
        'Wenn-clause verb goes to the end; main clause answers with verb first if the wenn-clause comes first.',
        'Hätte and wäre are worth memorizing.'
      ],
      commonMistakes: [
        {
          mistake: 'Using present tense in unreal conditions.',
          whyWrong: 'Konjunktiv II marks the situation as unreal or hypothetical.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Forgetting inversion after a fronted wenn-clause.',
          whyWrong: 'The wenn-clause takes position 1.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Using würde twice when a fixed form is better.',
          whyWrong: 'Hätte, wäre, könnte are common and natural.',
          correctForm: 'Wenn ich mehr Zeit hätte, könnte ich lernen.'
        }
      ],
      examples: [
        { german: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch üben.', english: 'If I had more time, I would practice German every day.', breakdown: 'hätte + würde.' },
        { german: 'Ich würde den Job annehmen, wenn die Arbeitszeiten besser wären.', english: 'I would accept the job if the working hours were better.', breakdown: 'main clause first.' },
        { german: 'Wenn ich du wäre, würde ich die Versicherung anrufen.', english: 'If I were you, I would call the insurance company.', breakdown: 'advice-like hypothetical.' },
        { german: 'Wenn die Miete niedriger wäre, könnten wir die Wohnung nehmen.', english: 'If the rent were lower, we could take the apartment.', breakdown: 'wäre + könnten.' },
        { german: 'Ich müsste früher losfahren, wenn der Zug ausfallen würde.', english: 'I would have to leave earlier if the train were canceled.', breakdown: 'müsste + würde.' },
        { german: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.', english: 'If I had known that, I would have reacted differently.', breakdown: 'past unreal preview.' }
      ],
      comparisons: [
        {
          concept: 'Real wenn vs unreal wenn',
          explanation: 'Wenn ich Zeit habe, komme ich is real/possible. Wenn ich Zeit hätte, würde ich kommen is hypothetical.'
        }
      ],
      quickSummary: [
        'Konjunktiv II marks unreal or hypothetical situations.',
        'Wenn-clause verb goes to the end.',
        'Würde + infinitive is common in the result.',
        'Hätte/wäre/könnte are high-value fixed forms.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Complete the pattern: Wenn ich Zeit ___, würde ich kommen.',
          answer: 'hätte',
          explanation: 'Hätte is Konjunktiv II of haben.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wenn ich du ___, würde ich anrufen.',
          answer: 'wäre',
          explanation: 'Wäre is Konjunktiv II of sein.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is hypothetical?',
          options: ['Wenn ich Zeit habe, komme ich.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Ich habe Zeit und komme.'],
          correctIndex: 1,
          explanation: 'Hätte/würde marks the condition as unreal or hypothetical.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: If I had more money, I would move.',
          correctAnswer: 'Wenn ich mehr Geld hätte, würde ich umziehen.',
          explanation: 'Hätte in the wenn-clause; würde + infinitive in the main clause.'
        }
      ]
    },
    reviewCards: [
      { front: 'If I had time...', back: 'Wenn ich Zeit hätte...' },
      { front: 'würde pattern', back: 'würde + infinitive at the end' }
    ],
    relatedTopics: ['b1-wishes-advice-unreal', 'b1-wuerde-infinitive-fixed-forms']
  }),
  createB1Topic({
    id: 'b1-wishes-advice-unreal',
    category: 'Konjunktiv II',
    title: 'Wishes, Advice, and Unreal Situations',
    shortDescription: 'Use hätte gern, wäre gern, sollte, and unreal forms for wishes and advice.',
    whyItMatters: 'B1 learners need to express preferences, give advice politely, and describe situations that are not real.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-hypothetical-wenn'],
    tags: ['konjunktiv ii', 'wishes', 'advice'],
    lesson: {
      overview: 'Konjunktiv II is not only for polite requests. It also expresses wishes, advice, and unreal situations.',
      coreRule: 'Use hätte gern for would like to have, wäre gern for would like to be, sollte for should, and würde/hätte/wäre for unreal ideas.',
      detailedExplanation: [
        'Ich hätte gern is a polite wish for things or services.',
        'Ich wäre gern describes an unreal or desired identity/state: Ich wäre gern besser vorbereitet.',
        'Du solltest gives advice without sounding as strong as du musst.',
        'Unreal situations often use hätte/wäre/würde.',
        'This grammar helps you sound thoughtful instead of too direct.'
      ],
      structurePatterns: [
        'Ich hätte gern + noun.',
        'Ich wäre gern + adjective/noun.',
        'Du solltest + infinitive.',
        'Ich würde gern + infinitive.'
      ],
      memoryTips: [
        'Solltest is advice; musst is pressure.',
        'Hätte gern is your polite wish phrase.'
      ],
      commonMistakes: [
        {
          mistake: 'Using ich will for polite wishes.',
          whyWrong: 'It can sound too direct.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: 'Using sollte without an infinitive for advice.',
          whyWrong: 'Advice usually needs the recommended action.',
          correctForm: 'Du solltest die Unterlagen kopieren.'
        },
        {
          mistake: 'Confusing wäre and würde.',
          whyWrong: 'Wäre is for being; würde needs another verb.',
          correctForm: 'Ich wäre gern früher da. Ich würde gern früher kommen.'
        }
      ],
      examples: [
        { german: 'Ich hätte gern einen Beratungstermin.', english: 'I would like a consultation appointment.', breakdown: 'Polite wish.' },
        { german: 'Ich wäre gern besser vorbereitet.', english: 'I would like to be better prepared.', breakdown: 'Desired state.' },
        { german: 'Du solltest die Rechnung sofort prüfen.', english: 'You should check the invoice immediately.', breakdown: 'Advice.' },
        { german: 'Ich würde gern früher anfangen.', english: 'I would like to start earlier.', breakdown: 'Würde gern + infinitive.' },
        { german: 'An deiner Stelle würde ich den Vermieter schriftlich informieren.', english: 'In your place, I would inform the landlord in writing.', breakdown: 'Advice with hypothetical phrase.' },
        { german: 'Es wäre besser, wenn wir vorher anrufen würden.', english: 'It would be better if we called beforehand.', breakdown: 'Unreal recommendation.' }
      ],
      comparisons: [
        {
          concept: 'müssen vs sollten',
          explanation: 'Müssen sounds like obligation. Sollten gives advice and is softer.'
        }
      ],
      quickSummary: [
        'Hätte gern = would like to have.',
        'Wäre gern = would like to be.',
        'Sollte = should/advice.',
        'Würde gern + infinitive = would like to do.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is softer advice: du musst or du solltest?',
          answer: 'du solltest',
          explanation: 'Solltest gives advice; musst gives obligation.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gern einen Termin.',
          answer: 'hätte',
          explanation: 'Ich hätte gern is a polite wish.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which means "I would like to be better prepared"?',
          options: ['Ich würde gern besser vorbereitet.', 'Ich wäre gern besser vorbereitet.', 'Ich hätte gern besser vorbereitet.'],
          correctIndex: 1,
          explanation: 'Wäre is used for desired state/being.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: You should call the insurance company.',
          correctAnswer: 'Du solltest die Versicherung anrufen.',
          explanation: 'Solltest + infinitive at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Polite wish for a noun', back: 'Ich hätte gern ...' },
      { front: 'Soft advice', back: 'Du solltest ...' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-everyday-advice']
  }),
  createB1Topic({
    id: 'b1-wuerde-infinitive-fixed-forms',
    category: 'Konjunktiv II',
    title: 'würde + Infinitive and Common Fixed Forms',
    shortDescription: 'Use würde when no simple Konjunktiv II form is common, but memorize hätte, wäre, könnte, müsste, sollte.',
    whyItMatters: 'This gives you a practical B1 system for almost every hypothetical sentence.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-hypothetical-wenn', 'b1-wishes-advice-unreal'],
    tags: ['konjunktiv ii', 'würde', 'fixed forms'],
    lesson: {
      overview: 'German has many Konjunktiv II forms, but B1 learners can rely on würde + infinitive plus a small set of common fixed forms.',
      coreRule: 'Use würde + infinitive for many verbs; use fixed forms for high-frequency verbs like haben, sein, können, müssen, sollen.',
      detailedExplanation: [
        'Würde works like a modal: it is conjugated and the main verb goes to the end.',
        'Hätte and wäre are usually better than würde haben or würde sein.',
        'Könnte, müsste, and sollte are common and should be memorized.',
        'Würde + infinitive is especially useful for regular verbs: Ich würde anrufen, kaufen, schreiben.',
        'Avoid overusing würde when a short fixed form is natural.'
      ],
      structurePatterns: [
        'Ich würde + infinitive.',
        'Ich hätte / ich wäre.',
        'Ich könnte / ich müsste / ich sollte.',
        'Wenn ..., würde ich ...'
      ],
      memoryTips: [
        'Würde is the flexible backup.',
        'Hätte, wäre, könnte, müsste, sollte are the premium shortcuts.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ich würde haben" for simple wishes.',
          whyWrong: 'Hätte is shorter and more natural.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: 'Putting the infinitive too early after würde.',
          whyWrong: 'Würde sends the main verb to the end.',
          correctForm: 'Ich würde morgen anrufen.'
        },
        {
          mistake: 'Using würde with modal infinitives too heavily.',
          whyWrong: 'Könnte/müsste/sollte are natural fixed forms.',
          correctForm: 'Ich könnte morgen kommen.'
        }
      ],
      examples: [
        { german: 'Ich würde den Kundenservice noch einmal anrufen.', english: 'I would call customer service again.', breakdown: 'Würde + infinitive.' },
        { german: 'Ich hätte gern eine schriftliche Bestätigung.', english: 'I would like a written confirmation.', breakdown: 'Hätte fixed form.' },
        { german: 'Es wäre besser, vorher zu fragen.', english: 'It would be better to ask beforehand.', breakdown: 'Wäre fixed form.' },
        { german: 'Ich könnte morgen früher kommen.', english: 'I could come earlier tomorrow.', breakdown: 'Könnte fixed form.' },
        { german: 'Wir müssten die Unterlagen neu hochladen.', english: 'We would have to upload the documents again.', breakdown: 'Müssten fixed form.' },
        { german: 'Du solltest den Vertrag nicht sofort unterschreiben.', english: 'You should not sign the contract immediately.', breakdown: 'Solltest for advice.' }
      ],
      comparisons: [
        {
          concept: 'Flexible vs fixed',
          explanation: 'Würde + infinitive covers many verbs, but fixed forms are more natural for high-frequency verbs.'
        }
      ],
      quickSummary: [
        'Würde + infinitive is the flexible pattern.',
        'Use hätte, wäre, könnte, müsste, sollte often.',
        'Infinitive goes to the end after würde.',
        'Avoid würde haben/sein when hätte/wäre fits.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is more natural: ich würde sein or ich wäre?',
          answer: 'ich wäre',
          explanation: 'Wäre is the common fixed form.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich würde morgen beim Amt ___. (call)',
          answer: 'anrufen',
          explanation: 'The infinitive goes to the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the natural fixed form.',
          options: ['Ich würde können kommen.', 'Ich könnte kommen.', 'Ich würde kommen können hätte.'],
          correctIndex: 1,
          explanation: 'Könnte is the common Konjunktiv II form of können.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I would write an email.',
          correctAnswer: 'Ich würde eine E-Mail schreiben.',
          explanation: 'Würde + infinitive at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'würde word order', back: 'würde + infinitive at the end' },
      { front: 'High-value fixed forms', back: 'hätte, wäre, könnte, müsste, sollte' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-hypothetical-wenn']
  }),
  createB1Topic({
    id: 'b1-passive-present-praeteritum',
    category: 'Passive Voice',
    title: 'Vorgangspassiv: Present and Präteritum',
    shortDescription: 'Use werden + Partizip II to focus on what happens to something.',
    whyItMatters: 'Passive voice is common in official letters, forms, instructions, and service messages.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-perfekt-depth', 'b1-regular-praeteritum'],
    tags: ['passive voice', 'werden', 'official German'],
    lesson: {
      overview: 'The Vorgangspassiv describes a process or action from the perspective of the object.',
      coreRule: 'Use werden + Partizip II in the present, and wurde/wurden + Partizip II in Präteritum.',
      detailedExplanation: [
        'Active: Der Mitarbeiter prüft den Antrag. Passive: Der Antrag wird geprüft.',
        'The old object becomes the subject of the passive sentence.',
        'The person doing the action is often unimportant or unknown.',
        'Present passive uses wird/werden: Das Formular wird ausgefüllt.',
        'Präteritum passive uses wurde/wurden: Der Antrag wurde geprüft.'
      ],
      structurePatterns: [
        'Subject + wird + Partizip II.',
        'Subject + wurde + Partizip II.',
        'Plural: Die Dokumente werden/wurden geprüft.',
        'Optional agent: von + dative person/institution'
      ],
      memoryTips: [
        'Passive asks: what happens to the thing?',
        'Werden carries the tense; the participle carries the action.'
      ],
      commonMistakes: [
        {
          mistake: 'Using sein for process passive.',
          whyWrong: 'Vorgangspassiv uses werden, not sein.',
          correctForm: 'Das Formular wird geprüft.'
        },
        {
          mistake: 'Forgetting the participle.',
          whyWrong: 'Passive needs the action participle.',
          correctForm: 'Der Antrag wurde bearbeitet.'
        },
        {
          mistake: 'Keeping the old accusative object as accusative.',
          whyWrong: 'In passive, the old object becomes nominative subject.',
          correctForm: 'Der Vertrag wird unterschrieben.'
        }
      ],
      examples: [
        { german: 'Das Formular wird ausgefüllt.', english: 'The form is being filled out.', breakdown: 'Present passive.' },
        { german: 'Der Antrag wird geprüft.', english: 'The application is being checked.', breakdown: 'Object becomes subject.' },
        { german: 'Die Dokumente werden hochgeladen.', english: 'The documents are being uploaded.', breakdown: 'Plural passive.' },
        { german: 'Der Vertrag wurde gestern unterschrieben.', english: 'The contract was signed yesterday.', breakdown: 'Präteritum passive.' },
        { german: 'Die Rechnung wurde automatisch bezahlt.', english: 'The invoice was paid automatically.', breakdown: 'Wurde + participle.' },
        { german: 'Der Schaden wurde von der Versicherung geprüft.', english: 'The damage was checked by the insurance company.', breakdown: 'Optional agent with von + dative.' }
      ],
      comparisons: [
        {
          concept: 'Active vs passive focus',
          explanation: 'Active focuses on the doer. Passive focuses on the process affecting the thing.'
        }
      ],
      quickSummary: [
        'Present passive: wird/werden + Partizip II.',
        'Präteritum passive: wurde/wurden + Partizip II.',
        'Old object becomes subject.',
        'Common in official and service language.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the passive of "Der Mitarbeiter prüft den Antrag"?',
          answer: 'Der Antrag wird geprüft.',
          explanation: 'The old object becomes the passive subject.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das Formular ___ ausgefüllt.',
          answer: 'wird',
          explanation: 'Present passive uses wird + participle.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is Präteritum passive?',
          options: ['Der Antrag wird geprüft.', 'Der Antrag wurde geprüft.', 'Der Antrag ist geprüft.'],
          correctIndex: 1,
          explanation: 'Wurde + participle is Präteritum passive.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The contract was signed yesterday.',
          correctAnswer: 'Der Vertrag wurde gestern unterschrieben.',
          explanation: 'Wurde + unterschrieben.'
        }
      ]
    },
    reviewCards: [
      { front: 'Present passive formula', back: 'werden + Partizip II' },
      { front: 'Präteritum passive formula', back: 'wurde/wurden + Partizip II' }
    ],
    relatedTopics: ['b1-passive-perfect', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-passive-perfect',
    category: 'Passive Voice',
    title: 'Perfekt Passive Introduction',
    shortDescription: 'Recognize forms like ist geprüft worden.',
    whyItMatters: 'Perfekt passive appears in spoken updates and written status messages about completed processes.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['b1-passive-present-praeteritum'],
    tags: ['passive voice', 'perfekt', 'worden'],
    lesson: {
      overview: 'Perfekt passive describes that a passive process has been completed.',
      coreRule: 'Use ist/sind + Partizip II + worden for Vorgangspassiv in Perfekt.',
      detailedExplanation: [
        'Present passive: Der Antrag wird geprüft.',
        'Perfekt passive: Der Antrag ist geprüft worden.',
        'Worden is the special passive participle of werden; it is not geworden here.',
        'Plural uses sind: Die Unterlagen sind geprüft worden.',
        'At B1, recognition is more important than using this structure constantly.'
      ],
      structurePatterns: [
        'Der Antrag ist geprüft worden.',
        'Die Unterlagen sind hochgeladen worden.',
        'Das Problem ist gelöst worden.',
        'Die Rechnung ist bezahlt worden.'
      ],
      memoryTips: [
        'Passive Perfekt ends with worden.',
        'Do not use geworden in this passive structure.'
      ],
      commonMistakes: [
        {
          mistake: 'Using geworden in Perfekt passive.',
          whyWrong: 'Vorgangspassiv uses worden, not geworden.',
          correctForm: 'Der Antrag ist geprüft worden.'
        },
        {
          mistake: 'Forgetting ist/sind.',
          whyWrong: 'Perfekt passive needs the helper.',
          correctForm: 'Die Rechnung ist bezahlt worden.'
        },
        {
          mistake: 'Using haben as helper.',
          whyWrong: 'Passive Perfekt uses sein forms.',
          correctForm: 'Das Formular ist ausgefüllt worden.'
        }
      ],
      examples: [
        { german: 'Der Antrag ist geprüft worden.', english: 'The application has been checked.', breakdown: 'ist + geprüft + worden.' },
        { german: 'Die Dokumente sind hochgeladen worden.', english: 'The documents have been uploaded.', breakdown: 'Plural helper sind.' },
        { german: 'Die Rechnung ist bezahlt worden.', english: 'The invoice has been paid.', breakdown: 'Completed passive process.' },
        { german: 'Das Problem ist gestern gelöst worden.', english: 'The problem was solved yesterday.', breakdown: 'Perfekt passive with time.' },
        { german: 'Der Termin ist automatisch storniert worden.', english: 'The appointment has been automatically canceled.', breakdown: 'Official status update.' },
        { german: 'Die Karte ist noch nicht aktiviert worden.', english: 'The card has not yet been activated.', breakdown: 'Negated Perfekt passive.' }
      ],
      comparisons: [
        {
          concept: 'worden vs geworden',
          explanation: 'Geworden is used for become. Worden is used in passive Perfekt.'
        }
      ],
      quickSummary: [
        'Perfekt passive: ist/sind + participle + worden.',
        'Use worden, not geworden.',
        'Common in status updates.',
        'Recognition matters at B1.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What word closes Perfekt passive?',
          answer: 'worden',
          explanation: 'Example: ist geprüft worden.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Antrag ist geprüft ___.',
          answer: 'worden',
          explanation: 'Perfekt passive ends with worden.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct Perfekt passive.',
          options: ['Der Antrag hat geprüft worden.', 'Der Antrag ist geprüft geworden.', 'Der Antrag ist geprüft worden.'],
          correctIndex: 2,
          explanation: 'Use ist + participle + worden.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The invoice has been paid.',
          correctAnswer: 'Die Rechnung ist bezahlt worden.',
          explanation: 'Perfekt passive with ist + bezahlt + worden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Perfekt passive formula', back: 'ist/sind + Partizip II + worden' },
      { front: 'Passive Perfekt final word', back: 'worden' }
    ],
    relatedTopics: ['b1-passive-present-praeteritum', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-passive-with-modals',
    category: 'Passive Voice',
    title: 'Passive with Modal Verbs',
    shortDescription: 'Use structures like Das muss bezahlt werden.',
    whyItMatters: 'Official instructions often say what must, can, or should be done without naming the person.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-modal-verbs-deeper'],
    tags: ['passive voice', 'modal verbs', 'official German'],
    lesson: {
      overview: 'Passive with modal verbs combines obligation, possibility, or permission with a passive action.',
      coreRule: 'Use modal verb in position 2 and passive infinitive werden at the end: Das Formular muss ausgefüllt werden.',
      detailedExplanation: [
        'The modal is conjugated: muss, kann, soll, darf.',
        'The action participle stands before werden: bezahlt werden, geprüft werden.',
        'This pattern is common in rules and instructions.',
        'The doer is usually not important.',
        'Negative forms place nicht before the passive infinitive or relevant phrase.'
      ],
      structurePatterns: [
        'Das muss bezahlt werden.',
        'Der Antrag kann online gestellt werden.',
        'Die Unterlagen sollen hochgeladen werden.',
        'Hier darf nicht geraucht werden.'
      ],
      memoryTips: [
        'Modal opens the sentence bracket; werden closes it.',
        'Participle + werden acts like a passive infinitive.'
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting werden at the end.',
          whyWrong: 'Passive with modal needs werden.',
          correctForm: 'Das Formular muss ausgefüllt werden.'
        },
        {
          mistake: 'Conjugating both modal and werden.',
          whyWrong: 'Only the modal is conjugated; werden stays infinitive.',
          correctForm: 'Die Rechnung muss bezahlt werden.'
        },
        {
          mistake: 'Using sein instead of werden.',
          whyWrong: 'Process passive uses werden.',
          correctForm: 'Der Antrag kann geprüft werden.'
        }
      ],
      examples: [
        { german: 'Das Formular muss vollständig ausgefüllt werden.', english: 'The form must be filled out completely.', breakdown: 'muss + participle + werden.' },
        { german: 'Die Rechnung muss bis Freitag bezahlt werden.', english: 'The invoice must be paid by Friday.', breakdown: 'Obligation passive.' },
        { german: 'Der Antrag kann online gestellt werden.', english: 'The application can be submitted online.', breakdown: 'Possibility passive.' },
        { german: 'Die Dokumente sollen als PDF hochgeladen werden.', english: 'The documents should be uploaded as a PDF.', breakdown: 'Instruction passive.' },
        { german: 'Hier darf nicht geraucht werden.', english: 'Smoking is not allowed here.', breakdown: 'Impersonal modal passive.' },
        { german: 'Das Problem konnte schnell gelöst werden.', english: 'The problem could be solved quickly.', breakdown: 'Past modal passive.' }
      ],
      comparisons: [
        {
          concept: 'Active modal vs passive modal',
          explanation: 'Sie müssen das Formular ausfüllen names the person. Das Formular muss ausgefüllt werden focuses on the form.'
        }
      ],
      quickSummary: [
        'Modal passive = modal + Partizip II + werden.',
        'Only the modal is conjugated.',
        'Werden stays at the end.',
        'Common in rules and instructions.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Complete: Das Formular muss ausgefüllt ___.',
          answer: 'werden',
          explanation: 'Passive with modal ends in werden.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Die Rechnung muss bezahlt ___.',
          answer: 'werden',
          explanation: 'Modal passive: muss + bezahlt + werden.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct?',
          options: ['Der Antrag kann online gestellt werden.', 'Der Antrag kann online gestellt wird.', 'Der Antrag ist kann online gestellt.'],
          correctIndex: 0,
          explanation: 'The modal is conjugated; werden remains infinitive.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The documents should be uploaded.',
          correctAnswer: 'Die Unterlagen sollen hochgeladen werden.',
          explanation: 'Sollen + hochgeladen + werden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Passive with modal formula', back: 'modal + Partizip II + werden' },
      { front: 'The invoice must be paid', back: 'Die Rechnung muss bezahlt werden.' }
    ],
    relatedTopics: ['b1-passive-perfect', 'b1-man-vs-passive']
  }),
  createB1Topic({
    id: 'b1-man-vs-passive',
    category: 'Passive Voice',
    title: 'man vs Passive',
    shortDescription: 'Choose between general man-sentences and passive structures.',
    whyItMatters: 'German often uses man where English might use passive, especially in spoken explanations.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-man-kann-man-muss'],
    tags: ['passive voice', 'man', 'style'],
    lesson: {
      overview: 'Both man and passive can avoid naming a specific person, but they feel different.',
      coreRule: 'Use man for general human actions in everyday speech; use passive for formal, process-focused, or official style.',
      detailedExplanation: [
        'Man sounds direct and conversational: Man muss das Formular online ausfüllen.',
        'Passive sounds more official or process-focused: Das Formular muss online ausgefüllt werden.',
        'Man always uses third-person singular verb forms.',
        'Passive makes the affected thing the subject.',
        'Good B1 speakers can understand both and choose based on tone.'
      ],
      structurePatterns: [
        'Man muss + object + infinitive.',
        'Object + muss + Partizip II + werden.',
        'Man kann hier bezahlen.',
        'Hier kann bezahlt werden.'
      ],
      memoryTips: [
        'Man = practical spoken instruction.',
        'Passive = official process language.'
      ],
      commonMistakes: [
        {
          mistake: 'Using passive for every general instruction.',
          whyWrong: 'It can sound too formal in casual speech.',
          correctForm: 'Man kann hier mit Karte bezahlen.'
        },
        {
          mistake: 'Using man with plural verb forms.',
          whyWrong: 'Man is grammatically singular.',
          correctForm: 'Man muss warten.'
        },
        {
          mistake: 'Forgetting that passive changes the subject.',
          whyWrong: 'The affected thing becomes nominative subject.',
          correctForm: 'Der Antrag wird geprüft.'
        }
      ],
      examples: [
        { german: 'Man muss den Antrag online ausfüllen.', english: 'You have to fill out the application online.', breakdown: 'Conversational/general.' },
        { german: 'Der Antrag muss online ausgefüllt werden.', english: 'The application must be filled out online.', breakdown: 'Formal passive.' },
        { german: 'Man kann hier mit Karte bezahlen.', english: 'You can pay by card here.', breakdown: 'Everyday man sentence.' },
        { german: 'Hier kann mit Karte bezahlt werden.', english: 'Payment by card is possible here.', breakdown: 'Impersonal passive.' },
        { german: 'Man hat mir gesagt, dass ich warten soll.', english: 'I was told that I should wait.', breakdown: 'Man for unknown people.' },
        { german: 'Mir wurde gesagt, dass ich warten soll.', english: 'I was told that I should wait.', breakdown: 'Passive alternative.' }
      ],
      comparisons: [
        {
          concept: 'Tone choice',
          explanation: 'Man is often easier and more spoken. Passive is more formal and common in official text.'
        }
      ],
      quickSummary: [
        'Man is general and conversational.',
        'Passive is process-focused and formal.',
        'Man uses singular verb forms.',
        'Passive makes the old object the subject.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is more conversational: "Man muss warten" or "Es muss gewartet werden"?',
          answer: 'Man muss warten',
          explanation: 'Man-sentences are often more natural in speech.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Man ___ hier mit Karte bezahlen.',
          answer: 'kann',
          explanation: 'Man uses third-person singular.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence sounds more official?',
          options: ['Man prüft den Antrag.', 'Der Antrag wird geprüft.', 'Wir prüfen den Antrag.'],
          correctIndex: 1,
          explanation: 'Passive focuses on the process and sounds official.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Rewrite passively: Man muss die Rechnung bezahlen.',
          correctAnswer: 'Die Rechnung muss bezahlt werden.',
          explanation: 'Passive with modal: muss + bezahlt + werden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Spoken general instruction', back: 'Man muss das Formular ausfüllen.' },
      { front: 'Formal passive instruction', back: 'Das Formular muss ausgefüllt werden.' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-formal-emails-complaints']
  })
];
