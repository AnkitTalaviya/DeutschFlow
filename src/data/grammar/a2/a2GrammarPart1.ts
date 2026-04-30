import { GrammarTopic } from '../../../types/grammar';
import { createA2Topic } from './a2GrammarHelpers';

export const a2GrammarPart1: GrammarTopic[] = [
  createA2Topic({
    id: 'a2-a1-case-bridge',
    category: 'A1 Review',
    title: 'A1 Case Bridge: Nominative, Accusative, Dative',
    shortDescription: 'Review the three cases you need before deeper A2 grammar.',
    whyItMatters: 'A2 grammar becomes easier when you can quickly see the subject, direct object, and recipient or dative phrase.',
    difficulty: 'medium',
    estimatedMinutes: 18,
    prerequisites: ['a1-nominative-case', 'a1-accusative-case', 'a1-dative-case-intro'],
    tags: ['a1 review', 'cases', 'articles'],
    lesson: {
      overview: 'A2 does not introduce cases from zero. It asks you to use them faster, with pronouns, prepositions, possessives, and longer sentences.',
      coreRule: 'Nominative marks the subject, accusative marks the direct object or movement target, and dative marks the indirect object, many fixed verbs, and many prepositional phrases.',
      detailedExplanation: [
        'Start every sentence by finding the verb. Then ask: who is doing it? That noun or pronoun is nominative.',
        'Next ask: what or whom does the action directly affect? That answer is usually accusative.',
        'Then look for a recipient, helper person, location phrase, or fixed dative preposition. Those often require dative.',
        'A2 sentences often contain more than one case: Ich gebe dem Vermieter den Schlüssel. The landlord is dative, the key is accusative.',
        'Do not try to translate every English word. German case follows German grammar, not English word order.'
      ],
      structurePatterns: [
        'Subject (nominative) + verb + direct object (accusative)',
        'Subject + verb + dative person + accusative thing',
        'Subject + verb + preposition + required case',
        'Time/place first + verb + subject + objects'
      ],
      memoryTips: [
        'Nominative does the action; accusative gets hit by the action; dative often receives, owns, helps, or sits somewhere.',
        'In many giving sentences, people are dative and things are accusative.'
      ],
      commonMistakes: [
        {
          mistake: 'Using den for every object.',
          whyWrong: 'Only masculine singular changes to den in accusative. Dative has a different set of endings.',
          correctForm: 'Ich sehe den Mann, aber ich helfe dem Mann.'
        },
        {
          mistake: 'Forgetting that dative can be triggered by a preposition, not only by meaning.',
          whyWrong: 'Mit, bei, nach, seit, von, zu always force dative.',
          correctForm: 'Ich fahre mit dem Bus.'
        },
        {
          mistake: 'Putting the dative thing and accusative person in giving sentences.',
          whyWrong: 'The recipient is usually dative; the thing given is accusative.',
          correctForm: 'Ich gebe meiner Kollegin die Datei.'
        }
      ],
      examples: [
        { german: 'Der Arzt ruft den Patienten an.', english: 'The doctor calls the patient.', breakdown: 'Der Arzt = nominative; den Patienten = accusative.' },
        { german: 'Ich helfe meiner Nachbarin.', english: 'I help my neighbor.', breakdown: 'Helfen takes dative.' },
        { german: 'Wir geben dem Beamten die Unterlagen.', english: 'We give the officer the documents.', breakdown: 'dem Beamten = recipient; die Unterlagen = thing.' },
        { german: 'Sie wartet auf den Zug.', english: 'She is waiting for the train.', breakdown: 'auf + accusative with warten auf.' },
        { german: 'Ich wohne bei meiner Schwester.', english: 'I live at my sister’s place.', breakdown: 'bei always takes dative.' },
        { german: 'Heute kauft mein Vater einen neuen Drucker.', english: 'Today my father is buying a new printer.', breakdown: 'Time first, verb second, accusative object later.' }
      ],
      comparisons: [
        {
          concept: 'English word order vs German cases',
          explanation: 'English mostly uses word order. German uses word order plus article endings, so a noun can show its role even in longer sentences.'
        }
      ],
      quickSummary: [
        'Nominative = subject.',
        'Accusative = direct object or direction with two-way prepositions.',
        'Dative = recipient, location with two-way prepositions, and many fixed verbs/prepositions.',
        'Cases become practical at A2 because sentences get longer.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "Ich gebe dem Kind den Ball", which part is dative?',
          answer: 'dem Kind',
          explanation: 'The child receives the ball, so the child is dative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich helfe ___ Frau. (die Frau)',
          answer: 'der',
          explanation: 'Helfen takes dative; feminine dative article is der.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly uses both dative and accusative?',
          options: ['Ich gebe den Mann dem Schlüssel.', 'Ich gebe dem Mann den Schlüssel.', 'Ich gebe der Mann der Schlüssel.'],
          correctIndex: 1,
          explanation: 'The man receives the key, so dem Mann is dative and den Schlüssel is accusative.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I give the landlord the contract.',
          correctAnswer: 'Ich gebe dem Vermieter den Vertrag.',
          explanation: 'Dem Vermieter is the recipient; den Vertrag is the direct object.'
        }
      ]
    },
    reviewCards: [
      { front: 'Nominative, accusative, dative in one sentence', back: 'Der Student gibt der Lehrerin das Formular.' },
      { front: 'What question often finds the dative recipient?', back: 'To whom? or for whom?' }
    ],
    relatedTopics: ['a2-article-changes-map', 'a2-accusative-vs-dative', 'a2-fixed-case-prepositions']
  }),
  createA2Topic({
    id: 'a2-article-changes-map',
    category: 'A1 Review',
    title: 'Article Changes Overview',
    shortDescription: 'See der, die, das, ein, kein, and possessives as one system.',
    whyItMatters: 'German articles are small, but they carry gender, number, and case. A2 learners need to recognize the pattern quickly.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a1-definite-articles', 'a1-accusative-article-changes', 'a1-dative-articles'],
    tags: ['articles', 'cases', 'possessives'],
    lesson: {
      overview: 'At A2, article endings are not separate facts. They are a map. Definite articles, indefinite articles, kein, and possessives follow related patterns.',
      coreRule: 'The article must show gender, number, and case. Definite articles carry the clearest signal; ein-words and possessives add endings where needed.',
      detailedExplanation: [
        'Definite articles are the strongest signal: der, die, das, den, dem, der, den.',
        'Ein-words behave like ein, kein, mein, dein, sein, ihr, unser, euer, Ihr. In nominative masculine and neuter they have no ending: ein Mann, ein Kind.',
        'In accusative, masculine singular changes: einen Mann, keinen Termin, meinen Pass.',
        'In dative, masculine and neuter use -em, feminine uses -er, plural uses -en plus often an -n on the noun.',
        'When you forget an ending, ask which article would appear with "the". That often reveals the signal you need.'
      ],
      structurePatterns: [
        'der Mann -> den Mann -> dem Mann',
        'die Frau -> die Frau -> der Frau',
        'das Kind -> das Kind -> dem Kind',
        'mein Termin -> meinen Termin -> meinem Termin'
      ],
      memoryTips: [
        'Dative loves m: dem, einem, meinem.',
        'Accusative masculine is the famous -en corner: den, einen, keinen, meinen.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "mit mein Freund".',
          whyWrong: 'Mit forces dative, so mein needs -em for masculine.',
          correctForm: 'mit meinem Freund'
        },
        {
          mistake: 'Saying "Ich habe ein Termin".',
          whyWrong: 'Termin is masculine and direct object, so ein becomes einen.',
          correctForm: 'Ich habe einen Termin.'
        },
        {
          mistake: 'Using der as feminine dative without noticing the gender.',
          whyWrong: 'Der can mean masculine nominative or feminine dative; context decides.',
          correctForm: 'Ich danke der Ärztin.'
        }
      ],
      examples: [
        { german: 'Ich habe einen Termin beim Arzt.', english: 'I have an appointment at the doctor.', breakdown: 'einen = masculine accusative; beim = bei dem.' },
        { german: 'Sie schreibt ihrer Chefin eine E-Mail.', english: 'She writes her boss an email.', breakdown: 'ihrer Chefin = feminine dative.' },
        { german: 'Wir suchen unsere Wohnungsschlüssel.', english: 'We are looking for our apartment keys.', breakdown: 'unsere = plural accusative.' },
        { german: 'Er fährt mit seinem Fahrrad zur Uni.', english: 'He rides his bike to university.', breakdown: 'mit + dative: seinem Fahrrad.' },
        { german: 'Kannst du den alten Vertrag mitbringen?', english: 'Can you bring the old contract?', breakdown: 'den Vertrag = masculine accusative.' },
        { german: 'Ich spreche mit einer Mitarbeiterin.', english: 'I am speaking with an employee.', breakdown: 'mit + dative: einer.' }
      ],
      comparisons: [
        {
          concept: 'Definite vs ein-word endings',
          explanation: 'Der-words show the case clearly by themselves. Ein-words sometimes need the adjective or possessive ending to carry the missing signal.'
        }
      ],
      quickSummary: [
        'Articles show gender, case, and number.',
        'Ein, kein, and possessives use the same basic endings.',
        'Accusative masculine: -en.',
        'Dative masculine/neuter: -em; feminine: -er; plural: -en.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What happens to "mein Pass" in accusative?',
          answer: 'meinen Pass',
          explanation: 'Pass is masculine and direct object, so mein takes -en.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich fahre mit ___ Kollegin. (meine Kollegin)',
          answer: 'meiner',
          explanation: 'Mit takes dative; feminine dative is meiner.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "without my passport".',
          options: ['ohne mein Pass', 'ohne meinen Pass', 'ohne meinem Pass'],
          correctIndex: 1,
          explanation: 'Ohne takes accusative, and Pass is masculine: meinen Pass.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am talking with my landlord.',
          correctAnswer: 'Ich spreche mit meinem Vermieter.',
          explanation: 'Mit takes dative; masculine dative possessive is meinem.'
        }
      ]
    },
    reviewCards: [
      { front: 'mein Pass in accusative', back: 'meinen Pass' },
      { front: 'mein Pass after mit', back: 'mit meinem Pass' }
    ],
    relatedTopics: ['a2-possessives-cases', 'a2-kein-cases', 'a2-adjective-endings-cases-intro']
  }),
  createA2Topic({
    id: 'a2-present-word-order-bridge',
    category: 'A1 Review',
    title: 'Present Tense and Word Order Bridge',
    shortDescription: 'Refresh present tense, V2 word order, and sentence endings before A2 clauses.',
    whyItMatters: 'Subordinate clauses, Perfekt, modals, and separable verbs all depend on knowing where the conjugated verb and second verb go.',
    difficulty: 'easy',
    estimatedMinutes: 16,
    prerequisites: ['a1-v2-rule', 'a1-regular-present-verbs', 'a1-irregular-present-verbs'],
    tags: ['present tense', 'word order', 'v2'],
    lesson: {
      overview: 'German main clauses are stable: the conjugated verb sits in position 2. Everything else can move around that rule.',
      coreRule: 'In a main clause, the conjugated verb is the second idea. If a time or place phrase starts the sentence, the subject moves after the verb.',
      detailedExplanation: [
        'Position 2 does not mean the second word. It means the second sentence element. "Morgen um acht" counts as one time element.',
        'The present tense is used for now, habits, and often future plans when a time expression is included.',
        'Stem-changing verbs still only change in du and er/sie/es forms: ich fahre, du fährst, er fährt.',
        'When a modal verb appears, the modal is conjugated in position 2 and the main verb goes to the end.',
        'When a separable verb appears, the prefix moves to the end in main clauses.'
      ],
      structurePatterns: [
        'Ich lerne heute Abend Deutsch.',
        'Heute Abend lerne ich Deutsch.',
        'Ich muss heute Abend Deutsch lernen.',
        'Ich rufe morgen den Vermieter an.'
      ],
      memoryTips: [
        'The verb is the anchor. Move other parts around it, not the verb away from position 2.',
        'If two verb pieces exist, expect a sentence bracket.'
      ],
      commonMistakes: [
        {
          mistake: 'Starting with time but keeping subject before the verb.',
          whyWrong: 'The conjugated verb must remain second.',
          correctForm: 'Morgen gehe ich zur Ausländerbehörde.'
        },
        {
          mistake: 'Putting the infinitive directly after a modal.',
          whyWrong: 'The second verb goes to the end.',
          correctForm: 'Ich muss den Antrag ausfüllen.'
        },
        {
          mistake: 'Forgetting stem changes in everyday verbs.',
          whyWrong: 'Many common verbs change in du and er/sie/es.',
          correctForm: 'Er fährt mit dem Zug.'
        }
      ],
      examples: [
        { german: 'Ich arbeite heute von zu Hause.', english: 'I am working from home today.', breakdown: 'Normal main clause.' },
        { german: 'Heute arbeite ich von zu Hause.', english: 'Today I am working from home.', breakdown: 'Time first, verb second.' },
        { german: 'Morgen fährt sie nach Köln.', english: 'Tomorrow she is going to Cologne.', breakdown: 'Present tense with future meaning.' },
        { german: 'Ich muss später den Arzt anrufen.', english: 'I have to call the doctor later.', breakdown: 'Modal + separable verb infinitive at end.' },
        { german: 'Der Kurs fängt um neun Uhr an.', english: 'The course starts at nine.', breakdown: 'Separable prefix at the end.' },
        { german: 'Am Wochenende besuchen wir Freunde.', english: 'On the weekend we are visiting friends.', breakdown: 'Future plan expressed with present tense.' }
      ],
      comparisons: [
        {
          concept: 'German present vs English present continuous',
          explanation: 'German "Ich arbeite" can mean "I work" or "I am working". The context or time phrase tells you which.'
        }
      ],
      quickSummary: [
        'Main clause verb = position 2.',
        'Time phrase first causes inversion.',
        'Present tense can describe future plans.',
        'Modals and separable verbs create sentence brackets.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "Morgen gehe ich zum Amt", why does "ich" come after "gehe"?',
          answer: 'Because the time phrase starts the sentence, so the verb stays in position 2.',
          explanation: 'This is inversion after a first-position element.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Heute ___ ich den Vermieter an. (anrufen)',
          answer: 'rufe',
          explanation: 'The conjugated verb rufe is second; an goes to the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence has correct V2 word order?',
          options: ['Morgen ich gehe zur Arbeit.', 'Morgen gehe ich zur Arbeit.', 'Morgen zur Arbeit ich gehe.'],
          correctIndex: 1,
          explanation: 'Morgen is first, so gehe must be second and ich follows.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Later I have to buy bread.',
          correctAnswer: 'Später muss ich Brot kaufen.',
          explanation: 'Später first, muss second, kaufen at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Main clause verb position', back: 'The conjugated verb is the second element.' },
      { front: 'Present tense future example', back: 'Morgen fahre ich nach Berlin.' }
    ],
    relatedTopics: ['a2-main-clause-v2', 'a2-sentence-brackets', 'a2-future-present-werden']
  }),
  createA2Topic({
    id: 'a2-accusative-vs-dative',
    category: 'Cases',
    title: 'Accusative vs Dative in Real Sentences',
    shortDescription: 'Choose between direct object, recipient, movement, and location.',
    whyItMatters: 'Most A2 mistakes come from choosing the wrong object case, especially when a sentence has both a person and a thing.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-a1-case-bridge'],
    tags: ['cases', 'accusative', 'dative'],
    lesson: {
      overview: 'Accusative and dative are not random. They answer different grammar questions and are often triggered by verbs or prepositions.',
      coreRule: 'Use accusative for the direct object or direction target; use dative for the recipient, many fixed verbs, and location after two-way prepositions.',
      detailedExplanation: [
        'In "Ich kaufe einen Kaffee", the coffee is the thing directly bought, so it is accusative.',
        'In "Ich gebe dem Kellner einen Kaffee" the waiter receives something, so the waiter is dative.',
        'With two-way prepositions, accusative often means movement into a new place; dative means location in a place.',
        'Some verbs decide the case by themselves. Helfen and danken take dative even when English feels direct.',
        'A useful A2 habit: identify the verb first, then check whether a preposition or fixed verb controls the case.'
      ],
      structurePatterns: [
        'Ich kaufe + accusative thing.',
        'Ich gebe + dative person + accusative thing.',
        'Ich gehe in + accusative place.',
        'Ich bin in + dative place.'
      ],
      memoryTips: [
        'Accusative often answers "what is affected?"',
        'Dative often answers "to/for whom?" or "where exactly?"'
      ],
      commonMistakes: [
        {
          mistake: 'Using dative for all people.',
          whyWrong: 'People can be accusative if they are direct objects.',
          correctForm: 'Ich sehe den Arzt.'
        },
        {
          mistake: 'Using accusative after a fixed dative preposition.',
          whyWrong: 'Prepositions like mit and bei decide the case automatically.',
          correctForm: 'Ich bin bei dem Arzt / beim Arzt.'
        },
        {
          mistake: 'Confusing movement and location with in.',
          whyWrong: 'In das Büro = going into; in dem Büro = being inside.',
          correctForm: 'Ich gehe ins Büro. Ich bin im Büro.'
        }
      ],
      examples: [
        { german: 'Ich suche den Schlüssel.', english: 'I am looking for the key.', breakdown: 'Suchen takes accusative.' },
        { german: 'Ich helfe dem Kollegen.', english: 'I help the colleague.', breakdown: 'Helfen takes dative.' },
        { german: 'Sie gibt ihrer Tochter das Handy.', english: 'She gives her daughter the phone.', breakdown: 'Recipient dative, thing accusative.' },
        { german: 'Wir stellen den Tisch in die Küche.', english: 'We put the table into the kitchen.', breakdown: 'Movement target: accusative.' },
        { german: 'Der Tisch steht in der Küche.', english: 'The table is standing in the kitchen.', breakdown: 'Location: dative.' },
        { german: 'Er bezahlt die Rechnung mit der Karte.', english: 'He pays the bill with the card.', breakdown: 'die Rechnung accusative; mit der Karte dative.' }
      ],
      comparisons: [
        {
          concept: 'Person does not equal dative',
          explanation: 'A person can be nominative, accusative, or dative. The sentence role decides, not whether the noun is human.'
        }
      ],
      quickSummary: [
        'Accusative = direct object or direction.',
        'Dative = recipient, location, fixed dative verbs/prepositions.',
        'A sentence can contain both cases.',
        'The verb and preposition often decide.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which case is "den Chef" in "Ich sehe den Chef"?',
          answer: 'Accusative',
          explanation: 'The boss is the direct object of sehen.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich gebe ___ Arzt die Karte. (der Arzt)',
          answer: 'dem',
          explanation: 'The doctor receives the card, so der Arzt becomes dem Arzt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence means "I am in the office"?',
          options: ['Ich gehe ins Büro.', 'Ich bin im Büro.', 'Ich stelle es ins Büro.'],
          correctIndex: 1,
          explanation: 'Location uses dative: in dem Büro -> im Büro.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I put the bag on the chair.',
          correctAnswer: 'Ich stelle die Tasche auf den Stuhl.',
          explanation: 'Movement to the chair surface uses accusative: auf den Stuhl.'
        }
      ]
    },
    reviewCards: [
      { front: 'Movement or location? Ich gehe ins Büro.', back: 'Movement/direction: accusative.' },
      { front: 'Movement or location? Ich bin im Büro.', back: 'Location: dative.' }
    ],
    relatedTopics: ['a2-two-way-prepositions-depth', 'a2-dative-verbs', 'a2-fixed-case-prepositions']
  }),
  createA2Topic({
    id: 'a2-dative-verbs',
    category: 'Cases',
    title: 'Important Dative Verbs',
    shortDescription: 'Use helfen, danken, gefallen, gehören, fehlen, and passen correctly.',
    whyItMatters: 'These verbs are extremely common in daily life, but English speakers often choose accusative by mistake.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-dative-case-intro'],
    tags: ['cases', 'dative verbs', 'verbs'],
    lesson: {
      overview: 'Some German verbs simply require a dative object. You do not need a preposition or a giving meaning.',
      coreRule: 'The verbs helfen, danken, gefallen, gehören, fehlen, and passen normally take a dative person or thing.',
      detailedExplanation: [
        'Helfen and danken are easy to understand as "to someone": Ich helfe dir; Ich danke Ihnen.',
        'Gefallen reverses the English feeling. "The apartment pleases me" means "I like the apartment": Die Wohnung gefällt mir.',
        'Gehören means "belongs to". The owner is dative: Das Fahrrad gehört meinem Bruder.',
        'Fehlen also reverses the English subject. "My passport is missing to me" means "I am missing my passport": Mir fehlt mein Pass.',
        'Passen can mean fit or suit. The person who is affected is dative: Der Termin passt mir.'
      ],
      structurePatterns: [
        'helfen + dative: Ich helfe dir.',
        'danken + dative: Wir danken Ihnen.',
        'gefallen + dative: Das Zimmer gefällt mir.',
        'gehören + dative: Die Tasche gehört meiner Frau.',
        'fehlen + dative: Mir fehlt der Ausweis.',
        'passen + dative: Der Termin passt uns.'
      ],
      memoryTips: [
        'For gefallen, fehlen, and passen, start with the thing, then add the person in dative.',
        'If the English sentence starts with "I like/miss", the German sentence may start with the thing.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich helfe dich".',
          whyWrong: 'Helfen always takes dative.',
          correctForm: 'Ich helfe dir.'
        },
        {
          mistake: 'Saying "Ich mag die Wohnung" when practicing gefallen.',
          whyWrong: 'It is understandable, but the target dative verb is gefallen.',
          correctForm: 'Die Wohnung gefällt mir.'
        },
        {
          mistake: 'Saying "Ich fehle meinen Pass".',
          whyWrong: 'The missing thing is the subject; the person missing it is dative.',
          correctForm: 'Mir fehlt mein Pass.'
        }
      ],
      examples: [
        { german: 'Kannst du mir bitte helfen?', english: 'Can you please help me?', breakdown: 'mir = dative.' },
        { german: 'Ich danke Ihnen für Ihre Zeit.', english: 'Thank you for your time.', breakdown: 'Ihnen = formal dative.' },
        { german: 'Die neue Wohnung gefällt uns sehr.', english: 'We really like the new apartment.', breakdown: 'uns = dative experiencer.' },
        { german: 'Der rote Mantel passt dir gut.', english: 'The red coat suits you well.', breakdown: 'dir = dative.' },
        { german: 'Wem gehört dieser Schlüssel?', english: 'Who does this key belong to?', breakdown: 'Wem asks for dative.' },
        { german: 'Mir fehlt noch ein Dokument für das Visum.', english: 'I am still missing one document for the visa.', breakdown: 'Mir = the person affected.' }
      ],
      comparisons: [
        {
          concept: 'I like vs gefällt mir',
          explanation: 'English: I like the room. German: The room pleases me. This is why "mir" appears.'
        }
      ],
      quickSummary: [
        'Helfen, danken, gefallen, gehören, fehlen, passen take dative.',
        'Gefallen, fehlen, and passen often reverse the English sentence.',
        'Wem asks for a dative person.',
        'Learn these verbs with their case.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is correct: "Ich helfe dich" or "Ich helfe dir"?',
          answer: 'Ich helfe dir.',
          explanation: 'Helfen takes dative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Die Jacke passt ___ gut. (du)',
          answer: 'dir',
          explanation: 'Passen takes dative: dir.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "I like the apartment" with gefallen?',
          options: ['Ich gefalle die Wohnung.', 'Die Wohnung gefällt mir.', 'Mir gefällt ich die Wohnung.'],
          correctIndex: 1,
          explanation: 'The thing liked is the subject; the person is dative.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We thank the teacher.',
          correctAnswer: 'Wir danken der Lehrerin.',
          explanation: 'Danken takes dative; feminine dative is der Lehrerin.'
        }
      ]
    },
    reviewCards: [
      { front: 'Six key A2 dative verbs', back: 'helfen, danken, gefallen, gehören, fehlen, passen' },
      { front: 'How to say "I like the room" with gefallen?', back: 'Das Zimmer gefällt mir.' }
    ],
    relatedTopics: ['a2-personal-pronouns-object-forms', 'a2-accusative-vs-dative-verbs']
  }),
  createA2Topic({
    id: 'a2-accusative-vs-dative-verbs',
    category: 'Cases',
    title: 'Accusative Verbs vs Dative Verbs',
    shortDescription: 'Learn which common verbs need which object case.',
    whyItMatters: 'Verb case patterns are one of the fastest ways to sound more accurate at A2.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-accusative-vs-dative', 'a2-dative-verbs'],
    tags: ['verbs', 'cases', 'objects'],
    lesson: {
      overview: 'Many German verbs have a default object case. The verb can be more important than English meaning.',
      coreRule: 'Most object verbs take accusative, but a small group of very common verbs takes dative and must be learned as patterns.',
      detailedExplanation: [
        'Accusative verbs include sehen, kaufen, brauchen, suchen, finden, besuchen, bezahlen, and fragen.',
        'Dative verbs include helfen, danken, gefallen, gehören, fehlen, passen, antworten, glauben, and folgen.',
        'Some verbs can have both a dative person and accusative thing: geben, schicken, zeigen, erklären, bringen.',
        'Do not guess from English. "Ask someone" is accusative in German: Ich frage den Lehrer.',
        'Keep a small personal list of dative verbs. It gives a big accuracy boost.'
      ],
      structurePatterns: [
        'accusative verb + direct object: Ich suche den Eingang.',
        'dative verb + dative object: Ich antworte dem Chef.',
        'two-object verb + dative person + accusative thing: Ich erkläre dir die Regel.'
      ],
      memoryTips: [
        'Most verbs are accusative, so mark dative verbs as special.',
        'If the verb means giving, showing, sending, or explaining, expect dative person plus accusative thing.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich frage dem Lehrer".',
          whyWrong: 'Fragen takes accusative for the person asked.',
          correctForm: 'Ich frage den Lehrer.'
        },
        {
          mistake: 'Saying "Ich antworte den Chef".',
          whyWrong: 'Antworten takes dative.',
          correctForm: 'Ich antworte dem Chef.'
        },
        {
          mistake: 'Using two accusatives with erklären.',
          whyWrong: 'The person receiving the explanation is dative.',
          correctForm: 'Ich erkläre dir die Aufgabe.'
        }
      ],
      examples: [
        { german: 'Ich suche den Eingang zum Bürgeramt.', english: 'I am looking for the entrance to the citizens office.', breakdown: 'suchen + accusative.' },
        { german: 'Wir besuchen unsere Freunde in Hamburg.', english: 'We are visiting our friends in Hamburg.', breakdown: 'besuchen + accusative.' },
        { german: 'Sie antwortet dem Kunden sofort.', english: 'She answers the customer immediately.', breakdown: 'antworten + dative.' },
        { german: 'Der Verkäufer erklärt mir die Garantie.', english: 'The salesperson explains the warranty to me.', breakdown: 'mir = dative; die Garantie = accusative.' },
        { german: 'Ich frage die Kollegin nach dem Termin.', english: 'I ask the colleague about the appointment.', breakdown: 'die Kollegin = accusative.' },
        { german: 'Kannst du ihm die Adresse schicken?', english: 'Can you send him the address?', breakdown: 'ihm = dative recipient.' }
      ],
      comparisons: [
        {
          concept: 'Default accusative vs special dative',
          explanation: 'Because most transitive verbs take accusative, it is efficient to memorize the smaller dative list.'
        }
      ],
      quickSummary: [
        'Most direct object verbs take accusative.',
        'A small important group takes dative.',
        'Geben/zeigen/schicken/erklären often use dative person + accusative thing.',
        'Fragen takes accusative in German.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does fragen take accusative or dative for the person?',
          answer: 'Accusative',
          explanation: 'Ich frage den Mann, not dem Mann.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich antworte ___ Kundin. (die Kundin)',
          answer: 'der',
          explanation: 'Antworten takes dative; feminine dative is der.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Ich frage dem Arzt.', 'Ich frage den Arzt.', 'Ich frage der Arzt.'],
          correctIndex: 1,
          explanation: 'Fragen takes accusative.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: She explains the problem to me.',
          correctAnswer: 'Sie erklärt mir das Problem.',
          explanation: 'Mir is the dative recipient; das Problem is accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'Case after fragen', back: 'Accusative: Ich frage den Lehrer.' },
      { front: 'Case pattern for erklären', back: 'Dative person + accusative thing.' }
    ],
    relatedTopics: ['a2-dative-verbs', 'a2-verbs-with-prepositions']
  }),
  createA2Topic({
    id: 'a2-two-way-prepositions-depth',
    category: 'Cases',
    title: 'Two-Way Prepositions: Movement vs Location',
    shortDescription: 'Use accusative for direction and dative for fixed location.',
    whyItMatters: 'Two-way prepositions appear constantly when talking about apartments, shops, offices, travel, and daily plans.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a1-two-way-prepositions', 'a1-location-vs-direction'],
    tags: ['prepositions', 'accusative', 'dative', 'location'],
    lesson: {
      overview: 'The two-way prepositions are an, auf, hinter, in, neben, über, unter, vor, zwischen. They can take accusative or dative.',
      coreRule: 'Use accusative when something moves toward or into a new position; use dative when something is already located somewhere.',
      detailedExplanation: [
        'Ask "Wohin?" for direction. If the answer shows a destination or placement, use accusative.',
        'Ask "Wo?" for location. If the answer shows where something is, use dative.',
        'Not all movement means accusative. Walking inside a room can still be location if the place does not change.',
        'Verbs like stellen, legen, setzen often show placement and use accusative with two-way prepositions.',
        'Verbs like stehen, liegen, sitzen often show location and use dative with two-way prepositions.'
      ],
      structurePatterns: [
        'Ich lege das Formular auf den Tisch.',
        'Das Formular liegt auf dem Tisch.',
        'Wir gehen in die Praxis.',
        'Wir warten in der Praxis.'
      ],
      memoryTips: [
        'Accusative answers "to where?"',
        'Dative answers "where?"',
        'Action into position: accusative. State in position: dative.'
      ],
      commonMistakes: [
        {
          mistake: 'Using dative because the sentence contains a place.',
          whyWrong: 'A place can be a destination, which needs accusative.',
          correctForm: 'Ich gehe in die Apotheke.'
        },
        {
          mistake: 'Using accusative for being somewhere.',
          whyWrong: 'Location after a two-way preposition takes dative.',
          correctForm: 'Ich bin in der Apotheke.'
        },
        {
          mistake: 'Thinking all movement takes accusative.',
          whyWrong: 'Movement within the same location can still answer "where?".',
          correctForm: 'Ich laufe im Park.'
        }
      ],
      examples: [
        { german: 'Ich hänge die Jacke an die Tür.', english: 'I hang the jacket on the door.', breakdown: 'Movement to a new position: accusative.' },
        { german: 'Die Jacke hängt an der Tür.', english: 'The jacket is hanging on the door.', breakdown: 'Location: dative.' },
        { german: 'Stell den Koffer neben das Bett.', english: 'Put the suitcase next to the bed.', breakdown: 'Placement: accusative.' },
        { german: 'Der Koffer steht neben dem Bett.', english: 'The suitcase is next to the bed.', breakdown: 'Location: dative.' },
        { german: 'Wir gehen ins Restaurant.', english: 'We are going into the restaurant.', breakdown: 'in + das = ins, accusative.' },
        { german: 'Wir sitzen im Restaurant.', english: 'We are sitting in the restaurant.', breakdown: 'in + dem = im, dative.' }
      ],
      comparisons: [
        {
          concept: 'stellen vs stehen',
          explanation: 'Stellen describes putting something somewhere, so it often takes accusative. Stehen describes where it stands, so it often takes dative.'
        }
      ],
      quickSummary: [
        'Two-way prepositions can be accusative or dative.',
        'Wohin? = accusative.',
        'Wo? = dative.',
        'Placement verbs often take accusative; position verbs often take dative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which question leads to accusative with two-way prepositions: Wo or Wohin?',
          answer: 'Wohin',
          explanation: 'Wohin asks about direction or destination.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich lege das Handy auf ___ Tisch. (der Tisch)',
          answer: 'den',
          explanation: 'Putting onto the table is movement to a position, so accusative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence describes location?',
          options: ['Ich gehe in die Küche.', 'Ich bin in der Küche.', 'Ich lege es in die Küche.'],
          correctIndex: 1,
          explanation: 'Being in the kitchen answers "where?", so dative.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The letter is on the table.',
          correctAnswer: 'Der Brief liegt auf dem Tisch.',
          explanation: 'Location with auf takes dative: auf dem Tisch.'
        }
      ]
    },
    reviewCards: [
      { front: 'Wohin with two-way prepositions', back: 'Accusative' },
      { front: 'Wo with two-way prepositions', back: 'Dative' }
    ],
    relatedTopics: ['a2-two-way-preposition-set', 'a2-preposition-contractions']
  }),
  createA2Topic({
    id: 'a2-fixed-case-prepositions',
    category: 'Cases',
    title: 'Prepositions with Fixed Cases',
    shortDescription: 'Recognize prepositions that always force accusative or dative.',
    whyItMatters: 'Fixed-case prepositions remove guessing. Once you know the preposition, you know the case.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-prepositions-accusative', 'a1-prepositions-dative'],
    tags: ['prepositions', 'accusative', 'dative'],
    lesson: {
      overview: 'Some prepositions are loyal to one case. At A2 you need to use them automatically in real situations.',
      coreRule: 'Durch, für, gegen, ohne, um take accusative. Aus, bei, mit, nach, seit, von, zu take dative.',
      detailedExplanation: [
        'Accusative prepositions are common in shopping, appointments, and directions: für den Kurs, ohne den Ausweis, um den Bahnhof.',
        'Dative prepositions are common in travel and daily life: mit dem Bus, bei der Bank, seit einem Jahr.',
        'The preposition controls the case even if the meaning feels different in English.',
        'Contractions are common with dative prepositions: zu dem -> zum, bei dem -> beim, von dem -> vom.',
        'At A2, aim to learn preposition plus article as chunks: mit dem, für den, ohne meine, seit einer.'
      ],
      structurePatterns: [
        'für + accusative: für den Termin',
        'ohne + accusative: ohne meinen Pass',
        'mit + dative: mit dem Zug',
        'seit + dative: seit einer Woche'
      ],
      memoryTips: [
        'DOGFU helps for accusative: durch, ohne, gegen, für, um.',
        'Sing the dative chain: aus, bei, mit, nach, seit, von, zu.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "mit den Zug" for singular masculine Zug.',
          whyWrong: 'Mit takes dative; der Zug becomes dem Zug.',
          correctForm: 'mit dem Zug'
        },
        {
          mistake: 'Saying "für dem Kurs".',
          whyWrong: 'Für takes accusative.',
          correctForm: 'für den Kurs'
        },
        {
          mistake: 'Using nach with people.',
          whyWrong: 'Nach is for countries/cities/directions; zu is common for people and places with articles.',
          correctForm: 'Ich gehe zum Arzt.'
        }
      ],
      examples: [
        { german: 'Ich brauche ein Foto für den Antrag.', english: 'I need a photo for the application.', breakdown: 'für + accusative.' },
        { german: 'Wir fahren mit dem Zug nach München.', english: 'We are going to Munich by train.', breakdown: 'mit + dative; nach for city.' },
        { german: 'Ohne meinen Ausweis kann ich nicht rein.', english: 'Without my ID I cannot get in.', breakdown: 'ohne + accusative.' },
        { german: 'Seit einem Monat lerne ich Deutsch.', english: 'I have been learning German for one month.', breakdown: 'seit + dative.' },
        { german: 'Das Geschenk ist von meiner Schwester.', english: 'The gift is from my sister.', breakdown: 'von + dative.' },
        { german: 'Der Supermarkt ist um die Ecke.', english: 'The supermarket is around the corner.', breakdown: 'um + accusative.' }
      ],
      comparisons: [
        {
          concept: 'Fixed-case vs two-way',
          explanation: 'Fixed-case prepositions do not care about movement/location. Two-way prepositions do.'
        }
      ],
      quickSummary: [
        'Durch, für, gegen, ohne, um = accusative.',
        'Aus, bei, mit, nach, seit, von, zu = dative.',
        'Learn preposition chunks.',
        'The preposition controls the case.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case follows "ohne"?',
          answer: 'Accusative',
          explanation: 'Ohne is a fixed accusative preposition.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich fahre mit ___ Bus. (der Bus)',
          answer: 'dem',
          explanation: 'Mit takes dative, so der Bus becomes dem Bus.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['für dem Termin', 'für den Termin', 'für der Termin'],
          correctIndex: 1,
          explanation: 'Für takes accusative; der Termin becomes den Termin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I have lived here for one year.',
          correctAnswer: 'Ich wohne seit einem Jahr hier.',
          explanation: 'Seit takes dative; ein Jahr becomes einem Jahr.'
        }
      ]
    },
    reviewCards: [
      { front: 'Accusative fixed prepositions', back: 'durch, für, gegen, ohne, um' },
      { front: 'Dative fixed prepositions', back: 'aus, bei, mit, nach, seit, von, zu' }
    ],
    relatedTopics: ['a2-dative-prepositions', 'a2-accusative-prepositions', 'a2-preposition-contractions']
  }),
  createA2Topic({
    id: 'a2-object-pronouns-review',
    category: 'Cases',
    title: 'Personal Pronouns in Accusative and Dative',
    shortDescription: 'Use mich, dich, ihn and mir, dir, ihm naturally.',
    whyItMatters: 'Pronouns appear constantly in speech. They make your German faster, but only if the case is correct.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-personal-pronouns-accusative', 'a1-personal-pronouns-dative'],
    tags: ['pronouns', 'accusative', 'dative'],
    lesson: {
      overview: 'Object pronouns change depending on whether they are accusative or dative. A2 sentences often use both.',
      coreRule: 'Accusative pronouns are mich, dich, ihn, sie, es, uns, euch, sie/Sie. Dative pronouns are mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen.',
      detailedExplanation: [
        'Use accusative pronouns for direct objects: Ich sehe ihn. Ich brauche es.',
        'Use dative pronouns after dative verbs and dative prepositions: Ich helfe dir. Ich fahre mit ihm.',
        'Mir and dir often appear in daily phrases: Mir geht es gut. Passt dir der Termin?',
        'When a sentence has both a pronoun and a noun, pronouns often come before nouns: Ich gebe ihm die Nummer.',
        'Be careful with sie/Sie. Lowercase sie can mean her, they, or them; capital Sie is formal you.'
      ],
      structurePatterns: [
        'Ich sehe ihn.',
        'Ich helfe ihm.',
        'Ich gebe ihm die Adresse.',
        'Kannst du mir bitte helfen?'
      ],
      memoryTips: [
        'Accusative: mich, dich. Dative: mir, dir.',
        'After mit, zu, bei, von, use dative pronouns: mit mir, zu dir, bei ihm.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich helfe dich".',
          whyWrong: 'Helfen requires dative.',
          correctForm: 'Ich helfe dir.'
        },
        {
          mistake: 'Saying "für dir".',
          whyWrong: 'Für takes accusative.',
          correctForm: 'für dich'
        },
        {
          mistake: 'Using "ihn" after mit.',
          whyWrong: 'Mit takes dative.',
          correctForm: 'mit ihm'
        }
      ],
      examples: [
        { german: 'Kannst du mich hören?', english: 'Can you hear me?', breakdown: 'mich = accusative direct object.' },
        { german: 'Der Termin passt mir gut.', english: 'The appointment suits me well.', breakdown: 'mir = dative.' },
        { german: 'Ich rufe ihn später an.', english: 'I will call him later.', breakdown: 'ihn = accusative.' },
        { german: 'Ich fahre mit ihr zur Arbeit.', english: 'I am going to work with her.', breakdown: 'mit + dative: ihr.' },
        { german: 'Wir schicken euch die Fotos.', english: 'We are sending you all the photos.', breakdown: 'euch = dative or accusative by form; here recipient.' },
        { german: 'Können Sie mir das bitte erklären?', english: 'Could you please explain that to me?', breakdown: 'mir dative; das accusative.' }
      ],
      comparisons: [
        {
          concept: 'Same form, different case',
          explanation: 'Uns and euch look the same in accusative and dative. The verb/preposition still decides the role.'
        }
      ],
      quickSummary: [
        'Accusative: mich, dich, ihn.',
        'Dative: mir, dir, ihm.',
        'Prepositions often decide pronoun case.',
        'Pronouns often come before noun objects.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the dative form of ich?',
          answer: 'mir',
          explanation: 'Ich -> mir in dative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Kannst du ___ helfen? (ich)',
          answer: 'mir',
          explanation: 'Helfen takes dative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "with him".',
          options: ['mit ihn', 'mit ihm', 'mit er'],
          correctIndex: 1,
          explanation: 'Mit takes dative; er becomes ihm.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I call her later.',
          correctAnswer: 'Ich rufe sie später an.',
          explanation: 'Sie is the accusative object, and an goes to the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'ich in accusative and dative', back: 'mich, mir' },
      { front: 'er in accusative and dative', back: 'ihn, ihm' }
    ],
    relatedTopics: ['a2-dative-verbs', 'a2-preposition-question-words']
  }),
  createA2Topic({
    id: 'a2-possessives-cases',
    category: 'Cases',
    title: 'Possessive Determiners in Accusative and Dative',
    shortDescription: 'Use mein, dein, sein, ihr, unser, euer, and Ihr with case endings.',
    whyItMatters: 'You need possessives for documents, family, apartments, work tools, and everyday problems.',
    difficulty: 'hard',
    estimatedMinutes: 25,
    prerequisites: ['a1-possessive-determiners', 'a2-article-changes-map'],
    tags: ['possessives', 'cases', 'determiners'],
    lesson: {
      overview: 'Possessive determiners behave like ein-words. They change endings according to gender, number, and case.',
      coreRule: 'Use the same endings with mein/dein/sein/ihr/unser/euer/Ihr that you use with ein-words: meinen, meinem, meiner, meine, meinen plural.',
      detailedExplanation: [
        'In nominative masculine and neuter, possessives often have no ending: mein Pass, mein Handy.',
        'In accusative masculine, add -en: meinen Pass, deinen Termin, seinen Schlüssel.',
        'In dative masculine and neuter, add -em: mit meinem Pass, auf deinem Handy.',
        'In dative feminine, add -er: mit meiner Karte, bei ihrer Ärztin.',
        'Euer loses the second e when it gets endings: euer Vater, aber eure Mutter, eurem Vater.'
      ],
      structurePatterns: [
        'mein Pass -> meinen Pass -> mit meinem Pass',
        'meine Karte -> meine Karte -> mit meiner Karte',
        'mein Handy -> mein Handy -> mit meinem Handy',
        'meine Schlüssel -> meine Schlüssel -> mit meinen Schlüsseln'
      ],
      memoryTips: [
        'Treat possessives like ein with a different beginning.',
        'Dative plural often adds -n to the noun: mit meinen Freunden.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "mit mein Handy".',
          whyWrong: 'Mit takes dative and Handy is neuter.',
          correctForm: 'mit meinem Handy'
        },
        {
          mistake: 'Saying "Ich suche mein Schlüssel".',
          whyWrong: 'Schlüssel is masculine here and direct object.',
          correctForm: 'Ich suche meinen Schlüssel.'
        },
        {
          mistake: 'Saying "euer Wohnung".',
          whyWrong: 'Wohnung is feminine, so euer becomes eure.',
          correctForm: 'eure Wohnung'
        }
      ],
      examples: [
        { german: 'Ich suche meinen Aufenthaltstitel.', english: 'I am looking for my residence permit.', breakdown: 'masculine accusative: meinen.' },
        { german: 'Wir fahren mit unserem Auto.', english: 'We are going by our car.', breakdown: 'mit + dative: unserem.' },
        { german: 'Sie spricht mit ihrer Vermieterin.', english: 'She is talking with her landlady.', breakdown: 'feminine dative: ihrer.' },
        { german: 'Hast du deine Karte dabei?', english: 'Do you have your card with you?', breakdown: 'feminine accusative same as nominative.' },
        { german: 'Ich schicke meinem Chef die Datei.', english: 'I send my boss the file.', breakdown: 'masculine dative recipient.' },
        { german: 'Können Sie bitte Ihren Namen buchstabieren?', english: 'Could you please spell your name?', breakdown: 'formal possessive, masculine accusative: Ihren.' }
      ],
      comparisons: [
        {
          concept: 'mein vs meinen vs meinem',
          explanation: 'Mein is base masculine/neuter nominative. Meinen often marks masculine accusative. Meinem often marks masculine/neuter dative.'
        }
      ],
      quickSummary: [
        'Possessives behave like ein-words.',
        'Masculine accusative: meinen/deinen/seinen.',
        'Dative masculine/neuter: meinem/deinem/seinem.',
        'Dative feminine: meiner/deiner/seiner.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is "my appointment" in accusative if appointment is der Termin?',
          answer: 'meinen Termin',
          explanation: 'Termin is masculine; accusative masculine takes -en.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich spreche mit ___ Ärztin. (meine Ärztin)',
          answer: 'meiner',
          explanation: 'Mit takes dative; feminine dative possessive is meiner.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "with your phone" (das Handy).',
          options: ['mit dein Handy', 'mit deinem Handy', 'mit deinen Handy'],
          correctIndex: 1,
          explanation: 'Mit takes dative and Handy is neuter: deinem Handy.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am looking for my key.',
          correctAnswer: 'Ich suche meinen Schlüssel.',
          explanation: 'Schlüssel is masculine; suchen takes accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'mein Pass after ohne', back: 'ohne meinen Pass' },
      { front: 'meine Karte after mit', back: 'mit meiner Karte' }
    ],
    relatedTopics: ['a2-article-changes-map', 'a2-possessive-determiners-fuller']
  }),
  createA2Topic({
    id: 'a2-adjective-endings-cases-intro',
    category: 'Cases',
    title: 'Adjective Endings as Case Signals',
    shortDescription: 'A beginner-friendly A2 bridge from cases to adjective endings.',
    whyItMatters: 'Adjective endings stop feeling random when you see them as case and article signals.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a1-adjectives-attributive', 'a2-article-changes-map'],
    tags: ['adjectives', 'cases', 'endings'],
    lesson: {
      overview: 'A2 does not require perfect adjective endings in every case, but you should understand the basic logic.',
      coreRule: 'When an adjective comes before a noun, it needs an ending. The ending depends on case, gender, number, and whether the article already shows the signal.',
      detailedExplanation: [
        'After der/die/das, the article already shows much of the grammar, so the adjective often uses weak endings: -e or -en.',
        'After ein/eine/ein, the adjective sometimes carries the missing signal: ein guter Arzt, ein gutes Handy.',
        'After no article, the adjective carries more information: guter Kaffee, frische Milch, kaltes Wasser.',
        'In many common A2 phrases, -en appears after the article has changed: den neuen Vertrag, mit dem neuen Kollegen.',
        'Do not try to memorize every table at once. Start with common chunks used in real life.'
      ],
      structurePatterns: [
        'der neue Termin, die neue Wohnung, das neue Handy',
        'einen neuen Termin',
        'mit dem neuen Kollegen',
        'ein guter Arzt, eine gute Ärztin, ein gutes Krankenhaus'
      ],
      memoryTips: [
        'After der/die/das, think "e/en endings".',
        'After ein, the adjective may need to show the missing der/das signal.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe einen neu Vertrag".',
          whyWrong: 'After masculine accusative einen, the adjective usually takes -en.',
          correctForm: 'Ich habe einen neuen Vertrag.'
        },
        {
          mistake: 'Saying "ein gute Arzt".',
          whyWrong: 'With ein + masculine nominative, the adjective carries the -er signal.',
          correctForm: 'ein guter Arzt'
        },
        {
          mistake: 'Adding endings after sein.',
          whyWrong: 'Predicate adjectives do not take endings.',
          correctForm: 'Der Vertrag ist neu.'
        }
      ],
      examples: [
        { german: 'Ich habe einen neuen Arbeitsvertrag.', english: 'I have a new work contract.', breakdown: 'masculine accusative: neuen.' },
        { german: 'Die neue Wohnung ist hell.', english: 'The new apartment is bright.', breakdown: 'feminine nominative after die: neue.' },
        { german: 'Wir sprechen mit dem netten Nachbarn.', english: 'We are talking with the nice neighbor.', breakdown: 'dative after dem: netten.' },
        { german: 'Sie braucht ein gutes Wörterbuch.', english: 'She needs a good dictionary.', breakdown: 'neuter accusative with ein: gutes.' },
        { german: 'Frischer Kaffee steht in der Küche.', english: 'Fresh coffee is in the kitchen.', breakdown: 'no article, masculine nominative: frischer.' },
        { german: 'Der Kaffee ist frisch.', english: 'The coffee is fresh.', breakdown: 'After ist, no adjective ending.' }
      ],
      comparisons: [
        {
          concept: 'Before noun vs after sein',
          explanation: 'Before noun: ein guter Kaffee. After sein: Der Kaffee ist gut. No ending after sein.'
        }
      ],
      quickSummary: [
        'Adjectives before nouns take endings.',
        'Adjectives after sein/werden/bleiben usually do not.',
        'After der/die/das, endings are often -e or -en.',
        'After ein, the adjective sometimes carries the missing signal.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does the adjective need an ending in "Der Kaffee ist gut"?',
          answer: 'No',
          explanation: 'Adjectives after sein do not take endings.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich brauche einen ___ Termin. (neu)',
          answer: 'neuen',
          explanation: 'Masculine accusative after einen uses -en.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['ein guter Arzt', 'ein gute Arzt', 'ein gutes Arzt'],
          correctIndex: 0,
          explanation: 'Arzt is masculine nominative; with ein, the adjective takes -er.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: The new apartment is expensive.',
          correctAnswer: 'Die neue Wohnung ist teuer.',
          explanation: 'Neue before the noun, but teuer after ist has no ending.'
        }
      ]
    },
    reviewCards: [
      { front: 'Adjective after sein', back: 'No ending: Der Kurs ist gut.' },
      { front: 'Masculine accusative adjective after einen', back: 'einen neuen Termin' }
    ],
    relatedTopics: ['a2-adjective-endings-definite', 'a2-adjective-endings-indefinite']
  }),
  createA2Topic({
    id: 'a2-separable-verbs-present-perfekt',
    category: 'Verbs',
    title: 'Separable Verbs in Present and Perfekt',
    shortDescription: 'Use verbs like anrufen, aufstehen, einkaufen, and mitbringen in two tenses.',
    whyItMatters: 'Separable verbs are everywhere in daily routines, phone calls, appointments, and work tasks.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-separable-verbs', 'a1-perfekt-intro'],
    tags: ['verbs', 'separable verbs', 'perfekt'],
    lesson: {
      overview: 'Separable verbs split in present-tense main clauses, but their prefix reappears at the front of the past participle in Perfekt.',
      coreRule: 'In present main clauses, the prefix goes to the end. In Perfekt, the participle often looks like prefix + ge + verb stem + t/en.',
      detailedExplanation: [
        'Present: Ich rufe den Arzt an. The conjugated verb is rufe; the prefix an goes to the end.',
        'With a modal, the separable verb stays together as an infinitive at the end: Ich muss den Arzt anrufen.',
        'Perfekt: Ich habe den Arzt angerufen. The participle is not geanrufen; it is angerufen.',
        'Regular separable verbs often form participles like eingekauft, aufgeräumt, mitgebracht.',
        'In subordinate clauses, the conjugated separable verb does not split: weil ich den Arzt anrufe.'
      ],
      structurePatterns: [
        'Present: Ich rufe dich an.',
        'Modal: Ich muss dich anrufen.',
        'Perfekt: Ich habe dich angerufen.',
        'Subordinate: ..., weil ich dich anrufe.'
      ],
      memoryTips: [
        'The prefix loves the edge: at the end in present, at the beginning of the participle in Perfekt.',
        'If a modal is present, do not split the infinitive.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich anrufe dich".',
          whyWrong: 'In a main clause, the conjugated verb is second and the prefix goes to the end.',
          correctForm: 'Ich rufe dich an.'
        },
        {
          mistake: 'Saying "Ich habe geanrufen".',
          whyWrong: 'The prefix comes before ge in the participle.',
          correctForm: 'Ich habe angerufen.'
        },
        {
          mistake: 'Splitting after a modal.',
          whyWrong: 'The infinitive stays together at the end.',
          correctForm: 'Ich muss dich anrufen.'
        }
      ],
      examples: [
        { german: 'Ich rufe morgen die Praxis an.', english: 'I will call the doctor’s office tomorrow.', breakdown: 'Present: prefix an at end.' },
        { german: 'Ich habe die Praxis gestern angerufen.', english: 'I called the doctor’s office yesterday.', breakdown: 'Perfekt participle: angerufen.' },
        { german: 'Wir kaufen nach der Arbeit ein.', english: 'We are shopping after work.', breakdown: 'einkaufen splits.' },
        { german: 'Wir haben am Samstag eingekauft.', english: 'We shopped on Saturday.', breakdown: 'eingekauft.' },
        { german: 'Kannst du die Unterlagen mitbringen?', english: 'Can you bring the documents?', breakdown: 'Modal + infinitive together.' },
        { german: 'Ich habe die Unterlagen mitgebracht.', english: 'I brought the documents.', breakdown: 'mitgebracht.' }
      ],
      comparisons: [
        {
          concept: 'Present split vs Perfekt participle',
          explanation: 'Present main clause separates the prefix; Perfekt puts the prefix back into one participle.'
        }
      ],
      quickSummary: [
        'Present: prefix goes to the end.',
        'Modal: separable infinitive stays together at the end.',
        'Perfekt: prefix + ge + participle pattern.',
        'Subordinate clauses do not split the conjugated verb.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the Perfekt participle of anrufen?',
          answer: 'angerufen',
          explanation: 'The prefix an comes before the participle core.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ dich später ___. (anrufen)',
          answer: 'rufe ... an',
          explanation: 'In present main clauses, anrufen splits.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which Perfekt sentence is correct?',
          options: ['Ich habe geanrufen.', 'Ich habe angerufen.', 'Ich habe anrufen.'],
          correctIndex: 1,
          explanation: 'The correct participle is angerufen.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I bought groceries yesterday.',
          correctAnswer: 'Ich habe gestern eingekauft.',
          explanation: 'Einkaufen forms the participle eingekauft.'
        }
      ]
    },
    reviewCards: [
      { front: 'Present: anrufen', back: 'Ich rufe dich an.' },
      { front: 'Perfekt: anrufen', back: 'Ich habe dich angerufen.' }
    ],
    relatedTopics: ['a2-separable-inseparable-perfekt', 'a2-sentence-brackets']
  }),
  createA2Topic({
    id: 'a2-inseparable-verbs-basics',
    category: 'Verbs',
    title: 'Inseparable Verbs Basics',
    shortDescription: 'Use besuchen, bekommen, bezahlen, erklären, and verstehen correctly.',
    whyItMatters: 'Inseparable prefixes are common in official, work, and daily language, and they change Perfekt formation.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-regular-present-verbs', 'a1-perfekt-intro'],
    tags: ['verbs', 'inseparable verbs', 'prefixes'],
    lesson: {
      overview: 'Inseparable verbs have prefixes that stay attached. Common prefixes include be-, ge-, er-, ver-, zer-, ent-, and emp-.',
      coreRule: 'Inseparable verbs do not split in present tense and do not take ge- in the Perfekt participle.',
      detailedExplanation: [
        'Besuchen means to visit and never splits: Ich besuche meine Freundin.',
        'Bekommen means to receive or get, not to become. This is a major false friend.',
        'Bezahlen, erklären, and verstehen stay as one word in every main clause.',
        'In Perfekt, do not add ge-: besucht, bekommen, bezahlt, erklärt, verstanden.',
        'Many inseparable verbs are very useful for bureaucracy: beantragen, bestätigen, verlängern, erklären.'
      ],
      structurePatterns: [
        'Present: Ich besuche meine Freundin.',
        'Perfekt: Ich habe meine Freundin besucht.',
        'Present: Ich verstehe die Frage.',
        'Perfekt: Ich habe die Frage verstanden.'
      ],
      memoryTips: [
        'Inseparable means "no split, no ge".',
        'Be careful: bekommen means receive, not become.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich komme ein Paket bekommen" for "I become a package".',
          whyWrong: 'Bekommen means receive, not become.',
          correctForm: 'Ich bekomme ein Paket.'
        },
        {
          mistake: 'Saying "Ich habe gebesucht".',
          whyWrong: 'Inseparable verbs do not add ge- in Perfekt.',
          correctForm: 'Ich habe besucht.'
        },
        {
          mistake: 'Splitting erklären or bezahlen.',
          whyWrong: 'Erklären and bezahlen are inseparable.',
          correctForm: 'Ich bezahle die Rechnung.'
        }
      ],
      examples: [
        { german: 'Ich besuche am Wochenende meine Eltern.', english: 'I am visiting my parents on the weekend.', breakdown: 'Besuchen stays together.' },
        { german: 'Ich habe meine Eltern besucht.', english: 'I visited my parents.', breakdown: 'No ge-: besucht.' },
        { german: 'Wir bekommen morgen die Schlüssel.', english: 'We receive the keys tomorrow.', breakdown: 'Bekommen = receive.' },
        { german: 'Haben Sie die Rechnung schon bezahlt?', english: 'Have you already paid the bill?', breakdown: 'bezahlt, not gebezahlt.' },
        { german: 'Kannst du mir den Satz erklären?', english: 'Can you explain the sentence to me?', breakdown: 'Erklären can take dative person + accusative thing.' },
        { german: 'Ich habe die Antwort nicht verstanden.', english: 'I did not understand the answer.', breakdown: 'verstanden, no ge-.' }
      ],
      comparisons: [
        {
          concept: 'Separable vs inseparable',
          explanation: 'Anrufen splits and becomes angerufen. Besuchen does not split and becomes besucht.'
        }
      ],
      quickSummary: [
        'Inseparable prefixes do not split.',
        'No ge- in Perfekt.',
        'Bekommen means receive/get.',
        'Common A2 verbs: besuchen, bekommen, bezahlen, erklären, verstehen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does besuchen split in "Ich besuche dich"?',
          answer: 'No',
          explanation: 'Be- is an inseparable prefix.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe die Rechnung ___. (bezahlen)',
          answer: 'bezahlt',
          explanation: 'Inseparable bezahlen forms bezahlt, without ge-.'
        }
      ],
      multipleChoice: [
        {
          question: 'What does bekommen mean?',
          options: ['to become', 'to receive/get', 'to begin'],
          correctIndex: 1,
          explanation: 'Bekommen is a false friend; it means receive or get.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I understood the question.',
          correctAnswer: 'Ich habe die Frage verstanden.',
          explanation: 'Verstehen forms the participle verstanden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Inseparable verbs in Perfekt', back: 'No ge-: bezahlt, besucht, verstanden.' },
      { front: 'bekommen meaning', back: 'to receive/get' }
    ],
    relatedTopics: ['a2-separable-inseparable-perfekt', 'a2-mixed-verbs']
  }),
  createA2Topic({
    id: 'a2-modal-verbs-deeper',
    category: 'Verbs',
    title: 'Modal Verbs: Deeper Present Usage',
    shortDescription: 'Use können, müssen, wollen, dürfen, sollen, mögen, and möchten with clearer meaning.',
    whyItMatters: 'Modal verbs carry ability, obligation, permission, advice, wishes, and politeness in everyday German.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-modal-verbs-basics', 'a1-verb-placement-modals'],
    tags: ['modal verbs', 'present tense', 'politeness'],
    lesson: {
      overview: 'At A2, modal verbs are not just vocabulary. You need to choose the modal that matches the social meaning.',
      coreRule: 'The modal verb is conjugated in position 2, and the main action stays as an infinitive at the end.',
      detailedExplanation: [
        'Können expresses ability or possibility: Ich kann morgen kommen.',
        'Müssen expresses necessity: Ich muss den Antrag unterschreiben.',
        'Dürfen expresses permission: Darf ich hier parken?',
        'Sollen expresses advice, assignment, or someone else’s expectation: Ich soll den Chef anrufen.',
        'Wollen can sound direct or strong. Möchten is usually softer for requests and wishes.'
      ],
      structurePatterns: [
        'Subject + modal in position 2 + rest + infinitive.',
        'Kann ich ...?',
        'Ich muss ... machen.',
        'Wir möchten ... buchen.'
      ],
      memoryTips: [
        'The modal carries the mood; the infinitive carries the action.',
        'Use möchten or könnte for polite service situations.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting the infinitive after the modal directly in long sentences.',
          whyWrong: 'The infinitive usually goes to the end.',
          correctForm: 'Ich muss heute den Antrag ausfüllen.'
        },
        {
          mistake: 'Using wollen for polite restaurant orders.',
          whyWrong: 'Ich will can sound demanding.',
          correctForm: 'Ich möchte einen Kaffee.'
        },
        {
          mistake: 'Confusing dürfen and müssen.',
          whyWrong: 'Dürfen means may/be allowed; müssen means must.',
          correctForm: 'Darf ich hier warten? Ich muss hier warten.'
        }
      ],
      examples: [
        { german: 'Ich muss morgen zur Ausländerbehörde gehen.', english: 'I have to go to the immigration office tomorrow.', breakdown: 'muss second, gehen at end.' },
        { german: 'Kannst du mir die Adresse schicken?', english: 'Can you send me the address?', breakdown: 'kannst + schicken at end.' },
        { german: 'Darf ich hier kurz telefonieren?', english: 'May I make a quick phone call here?', breakdown: 'permission.' },
        { german: 'Wir möchten einen Tisch für zwei Personen reservieren.', english: 'We would like to reserve a table for two people.', breakdown: 'polite wish.' },
        { german: 'Du solltest mehr Wasser trinken.', english: 'You should drink more water.', breakdown: 'advice with sollte.' },
        { german: 'Ich soll die Unterlagen bis Freitag schicken.', english: 'I am supposed to send the documents by Friday.', breakdown: 'external instruction.' }
      ],
      comparisons: [
        {
          concept: 'müssen vs sollen',
          explanation: 'Müssen is necessity. Sollen often means someone else expects or told you to do it.'
        }
      ],
      quickSummary: [
        'Modal in position 2, infinitive at end.',
        'Können = can; müssen = must; dürfen = may.',
        'Sollen = should/supposed to.',
        'Möchten is safer and more polite than wollen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does the main verb go with a modal?',
          answer: 'To the end in infinitive form.',
          explanation: 'Example: Ich muss heute arbeiten.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ den Vertrag unterschreiben. (must)',
          answer: 'muss',
          explanation: 'Müssen expresses necessity.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the most polite restaurant sentence?',
          options: ['Ich will Wasser.', 'Ich möchte Wasser.', 'Ich muss Wasser.'],
          correctIndex: 1,
          explanation: 'Ich möchte is polite and natural.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Can you explain that to me?',
          correctAnswer: 'Kannst du mir das erklären?',
          explanation: 'Kannst is second; erklären is at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modal verb word order', back: 'Modal position 2 + infinitive at the end.' },
      { front: 'Polite "I would like"', back: 'Ich möchte...' }
    ],
    relatedTopics: ['a2-modal-verbs-perfekt-intro', 'a2-polite-requests-invitations-excuses']
  }),
  createA2Topic({
    id: 'a2-modal-verbs-perfekt-intro',
    category: 'Verbs',
    title: 'Modal Verbs in Perfekt: Intro',
    shortDescription: 'Recognize the double infinitive pattern in spoken past.',
    whyItMatters: 'You will hear sentences like "Ich habe arbeiten müssen" in real German, even if you do not need to master every detail yet.',
    difficulty: 'hard',
    estimatedMinutes: 18,
    prerequisites: ['a2-modal-verbs-deeper', 'a2-perfekt-depth'],
    tags: ['modal verbs', 'perfekt', 'past tense'],
    lesson: {
      overview: 'Modal verbs in Perfekt often use a structure called the double infinitive. It sounds strange at first but follows a clear pattern.',
      coreRule: 'When a modal verb has another verb with it in Perfekt, German often uses haben + main infinitive + modal infinitive.',
      detailedExplanation: [
        'Simple past with modal meaning is often expressed with Präteritum: Ich musste arbeiten.',
        'In spoken German, you may also hear Perfekt with double infinitive: Ich habe arbeiten müssen.',
        'The helper is usually haben, and the two infinitives sit at the end.',
        'At A2, it is enough to recognize the pattern and use simple Präteritum forms like konnte, musste, wollte when possible.',
        'Without a second verb, a modal can have a normal participle, but this is less important for A2 speech.'
      ],
      structurePatterns: [
        'Ich habe arbeiten müssen.',
        'Wir haben warten müssen.',
        'Sie hat früher gehen können.',
        'Ich musste arbeiten. (simpler A2 alternative)'
      ],
      memoryTips: [
        'Two verbs at the end? With modals in Perfekt, that is normal.',
        'For speaking at A2, konnte/musste/wollte are often easier.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe arbeiten gemusst" in basic modal + verb sentences.',
          whyWrong: 'The double infinitive pattern is more standard with another infinitive.',
          correctForm: 'Ich habe arbeiten müssen.'
        },
        {
          mistake: 'Using sein as the helper.',
          whyWrong: 'Modal Perfekt normally uses haben.',
          correctForm: 'Ich habe gehen müssen.'
        },
        {
          mistake: 'Forgetting the simpler spoken alternative.',
          whyWrong: 'Präteritum modal forms are very common and easier.',
          correctForm: 'Ich musste gehen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange arbeiten müssen.', english: 'I had to work for a long time yesterday.', breakdown: 'haben + arbeiten + müssen.' },
        { german: 'Wir haben am Bahnhof warten müssen.', english: 'We had to wait at the station.', breakdown: 'double infinitive.' },
        { german: 'Sie hat früher nach Hause gehen können.', english: 'She was able to go home earlier.', breakdown: 'gehen können.' },
        { german: 'Ich musste den Termin absagen.', english: 'I had to cancel the appointment.', breakdown: 'Präteritum alternative.' },
        { german: 'Er konnte nicht kommen.', english: 'He could not come.', breakdown: 'Common modal Präteritum.' },
        { german: 'Wir wollten eine Wohnung besichtigen.', english: 'We wanted to view an apartment.', breakdown: 'Wollten + infinitive.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt double infinitive vs Präteritum modal',
          explanation: 'Both can express past modal meaning. At A2, Präteritum modals are often more practical to actively use.'
        }
      ],
      quickSummary: [
        'Modal Perfekt can use double infinitive.',
        'haben + main infinitive + modal infinitive.',
        'Präteritum modal forms are very common.',
        'Recognize first, master later.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which helper is normally used with modal Perfekt?',
          answer: 'haben',
          explanation: 'Modal Perfekt normally forms with haben.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe arbeiten ___.',
          answer: 'müssen',
          explanation: 'Double infinitive: arbeiten müssen.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the simpler A2 way to say "I had to go"?',
          options: ['Ich musste gehen.', 'Ich bin gehen gemusst.', 'Ich habe gegangen müssen.'],
          correctIndex: 0,
          explanation: 'Musste + infinitive is common and simple.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We had to wait.',
          correctAnswer: 'Wir haben warten müssen.',
          explanation: 'Perfekt modal pattern: haben + warten + müssen.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modal Perfekt with another verb', back: 'haben + infinitive + modal infinitive' },
      { front: 'Simple past of müssen, ich', back: 'ich musste' }
    ],
    relatedTopics: ['a2-praeteritum-sein-haben-modals', 'a2-sentence-brackets']
  }),
  createA2Topic({
    id: 'a2-reflexive-verbs-core',
    category: 'Verbs',
    title: 'Core Reflexive Verbs',
    shortDescription: 'Use sich freuen, sich interessieren, sich erinnern, sich fühlen, and sich treffen.',
    whyItMatters: 'Reflexive verbs are common for emotions, interests, memory, health, and meeting people.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-reflexive-verbs-intro'],
    tags: ['verbs', 'reflexive verbs', 'daily life'],
    lesson: {
      overview: 'Reflexive verbs use a pronoun that points back to the subject: mich, dich, sich, uns, euch, sich.',
      coreRule: 'With reflexive verbs, the subject and the reflexive pronoun belong together: ich freue mich, du interessierst dich, er erinnert sich.',
      detailedExplanation: [
        'Sich freuen means to be happy or look forward. Use auf for future events and über for current or past reasons.',
        'Sich interessieren für means to be interested in something.',
        'Sich erinnern an means to remember someone or something.',
        'Sich fühlen describes how someone feels: Ich fühle mich krank.',
        'Sich treffen means to meet up: Wir treffen uns um sechs.'
      ],
      structurePatterns: [
        'Ich freue mich auf den Urlaub.',
        'Ich freue mich über die Nachricht.',
        'Ich interessiere mich für den Kurs.',
        'Wir treffen uns vor dem Kino.'
      ],
      memoryTips: [
        'Freuen auf = looking forward to the future.',
        'Freuen über = happy about something now or already happened.'
      ],
      commonMistakes: [
        {
          mistake: 'Dropping the reflexive pronoun.',
          whyWrong: 'These verbs need the reflexive pronoun in German.',
          correctForm: 'Ich interessiere mich für Deutsch.'
        },
        {
          mistake: 'Using "Ich freue mir".',
          whyWrong: 'Sich freuen normally uses accusative reflexive pronouns.',
          correctForm: 'Ich freue mich.'
        },
        {
          mistake: 'Mixing auf and über with freuen.',
          whyWrong: 'Auf points to future; über points to a reason now/past.',
          correctForm: 'Ich freue mich auf morgen. Ich freue mich über deine Nachricht.'
        }
      ],
      examples: [
        { german: 'Ich freue mich auf das Wochenende.', english: 'I am looking forward to the weekend.', breakdown: 'Future event: auf.' },
        { german: 'Wir freuen uns über die gute Nachricht.', english: 'We are happy about the good news.', breakdown: 'Current reason: über.' },
        { german: 'Interessierst du dich für Politik?', english: 'Are you interested in politics?', breakdown: 'sich interessieren für.' },
        { german: 'Ich erinnere mich an den Termin.', english: 'I remember the appointment.', breakdown: 'sich erinnern an.' },
        { german: 'Sie fühlt sich heute besser.', english: 'She feels better today.', breakdown: 'sich fühlen.' },
        { german: 'Wir treffen uns um acht am Bahnhof.', english: 'We are meeting at the station at eight.', breakdown: 'sich treffen.' }
      ],
      comparisons: [
        {
          concept: 'English non-reflexive vs German reflexive',
          explanation: 'English says "I feel better"; German says "I feel myself better": Ich fühle mich besser.'
        }
      ],
      quickSummary: [
        'Reflexive pronoun points back to the subject.',
        'freuen auf = look forward to.',
        'freuen über = be happy about.',
        'interessieren für and erinnern an need prepositions.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Complete: Ich interessiere ___ für Deutsch.',
          answer: 'mich',
          explanation: 'Ich uses mich for accusative reflexive verbs.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir treffen ___ um sieben.',
          answer: 'uns',
          explanation: 'Wir uses uns as the reflexive pronoun.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which means "I am looking forward to tomorrow"?',
          options: ['Ich freue mich über morgen.', 'Ich freue mich auf morgen.', 'Ich freue mir auf morgen.'],
          correctIndex: 1,
          explanation: 'Freuen auf is used for future events.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: She is interested in the course.',
          correctAnswer: 'Sie interessiert sich für den Kurs.',
          explanation: 'Sich interessieren für + accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'ich / du / er reflexive pronouns', back: 'mich, dich, sich' },
      { front: 'freuen auf vs über', back: 'auf = future; über = reason now/past' }
    ],
    relatedTopics: ['a2-reflexive-pronouns-cases', 'a2-verbs-with-prepositions']
  }),
  createA2Topic({
    id: 'a2-reflexive-pronouns-cases',
    category: 'Verbs',
    title: 'Reflexive Pronouns: Accusative and Dative',
    shortDescription: 'Understand mich/mir, dich/dir, and when reflexive pronouns change case.',
    whyItMatters: 'Daily routine and personal-care verbs often use reflexive pronouns, and some need dative when there is another object.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-reflexive-verbs-core', 'a2-object-pronouns-review'],
    tags: ['reflexive verbs', 'pronouns', 'cases'],
    lesson: {
      overview: 'Most A2 reflexive verbs use accusative reflexive pronouns, but dative appears when another body part or object is the direct object.',
      coreRule: 'Use accusative reflexive pronouns when the reflexive pronoun is the direct object; use dative reflexive pronouns when another accusative object is present.',
      detailedExplanation: [
        'Accusative reflexive: Ich wasche mich. I wash myself.',
        'Dative reflexive with body part: Ich wasche mir die Hände. The hands are the direct object; mir shows whose hands.',
        'Only ich and du clearly differ: mich/mir and dich/dir. Other forms often look the same: sich, uns, euch.',
        'This pattern is common with body parts and clothing: sich die Zähne putzen, sich die Haare waschen, sich eine Jacke anziehen.',
        'Do not overuse dative. Many reflexive verbs like sich freuen and sich interessieren stay accusative.'
      ],
      structurePatterns: [
        'Ich wasche mich.',
        'Ich wasche mir die Hände.',
        'Du ziehst dich an.',
        'Du ziehst dir eine Jacke an.'
      ],
      memoryTips: [
        'If a body part is named, the body part is often accusative and the person becomes dative.',
        'Ask: am I washing myself, or washing my hands?'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich wasche mich die Hände".',
          whyWrong: 'Die Hände is the direct object, so the reflexive pronoun becomes dative.',
          correctForm: 'Ich wasche mir die Hände.'
        },
        {
          mistake: 'Saying "Ich freue mir".',
          whyWrong: 'Sich freuen uses accusative reflexive pronouns.',
          correctForm: 'Ich freue mich.'
        },
        {
          mistake: 'Using possessive where German prefers dative reflexive.',
          whyWrong: 'German often says "I brush myself the teeth".',
          correctForm: 'Ich putze mir die Zähne.'
        }
      ],
      examples: [
        { german: 'Ich wasche mich schnell.', english: 'I wash myself quickly.', breakdown: 'mich = accusative reflexive.' },
        { german: 'Ich wasche mir die Hände.', english: 'I wash my hands.', breakdown: 'die Hände = direct object; mir = dative.' },
        { german: 'Du putzt dir die Zähne.', english: 'You brush your teeth.', breakdown: 'dir = dative reflexive.' },
        { german: 'Sie zieht sich warm an.', english: 'She dresses warmly.', breakdown: 'sich = reflexive.' },
        { german: 'Ich ziehe mir eine Jacke an.', english: 'I put on a jacket.', breakdown: 'eine Jacke = accusative object.' },
        { german: 'Wir fühlen uns heute müde.', english: 'We feel tired today.', breakdown: 'uns = reflexive pronoun.' }
      ],
      comparisons: [
        {
          concept: 'English possessive vs German dative reflexive',
          explanation: 'English says "my hands"; German often says "to myself the hands": mir die Hände.'
        }
      ],
      quickSummary: [
        'Most reflexive verbs use accusative.',
        'Body part/clothing object often makes the reflexive dative.',
        'ich: mich/mir; du: dich/dir.',
        'Do not change fixed accusative reflexive verbs like sich freuen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Why is it "Ich putze mir die Zähne" and not "mich"?',
          answer: 'Because die Zähne is the direct object, so the person is dative.',
          explanation: 'This is the dative reflexive body-part pattern.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich wasche ___ die Hände.',
          answer: 'mir',
          explanation: 'Die Hände is the direct object; use dative mir.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Ich putze mich die Zähne.', 'Ich putze mir die Zähne.', 'Ich putze mein die Zähne.'],
          correctIndex: 1,
          explanation: 'Use dative reflexive mir with a body-part object.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: You put on a jacket.',
          correctAnswer: 'Du ziehst dir eine Jacke an.',
          explanation: 'Eine Jacke is accusative; dir marks the person.'
        }
      ]
    },
    reviewCards: [
      { front: 'I wash myself', back: 'Ich wasche mich.' },
      { front: 'I wash my hands', back: 'Ich wasche mir die Hände.' }
    ],
    relatedTopics: ['a2-reflexive-verbs-core', 'a2-object-pronouns-review']
  }),
  createA2Topic({
    id: 'a2-verbs-with-prepositions',
    category: 'Verbs',
    title: 'Verbs with Fixed Prepositions',
    shortDescription: 'Use warten auf, sprechen mit/über, sich interessieren für, and denken an.',
    whyItMatters: 'German often connects verbs to objects with fixed prepositions. Learning the full verb chunk prevents translation mistakes.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-fixed-case-prepositions', 'a2-reflexive-verbs-core'],
    tags: ['verbs', 'prepositions', 'questions'],
    lesson: {
      overview: 'Some verbs require a specific preposition. The preposition then controls the case.',
      coreRule: 'Learn verb + preposition + case as one unit: warten auf + accusative, sprechen mit + dative, sprechen über + accusative, sich interessieren für + accusative, denken an + accusative.',
      detailedExplanation: [
        'Warten auf is used for people, transport, appointments, and results: Ich warte auf den Bus.',
        'Sprechen mit means to speak with someone; mit takes dative.',
        'Sprechen über means to speak about a topic; über usually takes accusative in this fixed expression.',
        'Sich interessieren für uses accusative after für.',
        'Denken an means to think of/about someone or remember something: Denk an deinen Termin.'
      ],
      structurePatterns: [
        'warten auf + accusative',
        'sprechen mit + dative person',
        'sprechen über + accusative topic',
        'sich interessieren für + accusative',
        'denken an + accusative'
      ],
      memoryTips: [
        'Never learn just "warten"; learn "warten auf".',
        'The preposition is part of the verb’s address.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich warte den Bus".',
          whyWrong: 'Warten needs auf before the object.',
          correctForm: 'Ich warte auf den Bus.'
        },
        {
          mistake: 'Saying "Ich spreche über meinem Job".',
          whyWrong: 'Über in this expression takes accusative for the topic.',
          correctForm: 'Ich spreche über meinen Job.'
        },
        {
          mistake: 'Saying "Ich interessiere mich in Deutsch".',
          whyWrong: 'The fixed expression is sich interessieren für.',
          correctForm: 'Ich interessiere mich für Deutsch.'
        }
      ],
      examples: [
        { german: 'Ich warte auf den Zug.', english: 'I am waiting for the train.', breakdown: 'auf + accusative.' },
        { german: 'Wir sprechen mit dem Vermieter.', english: 'We are speaking with the landlord.', breakdown: 'mit + dative.' },
        { german: 'Sie spricht über ihre Arbeit.', english: 'She talks about her work.', breakdown: 'über + accusative topic.' },
        { german: 'Interessierst du dich für den Deutschkurs?', english: 'Are you interested in the German course?', breakdown: 'für + accusative.' },
        { german: 'Denk bitte an deinen Termin.', english: 'Please remember your appointment.', breakdown: 'an + accusative.' },
        { german: 'Ich habe mit der Ärztin über meine Schmerzen gesprochen.', english: 'I spoke with the doctor about my pain.', breakdown: 'mit dative person; über accusative topic.' }
      ],
      comparisons: [
        {
          concept: 'German preposition vs English preposition',
          explanation: 'The German preposition may not match English. "Wait for" is warten auf, but "interested in" is interessiert an only as adjective; the verb phrase is sich interessieren für.'
        }
      ],
      quickSummary: [
        'Learn verb + preposition + case together.',
        'Warten auf + accusative.',
        'Sprechen mit + dative; sprechen über + accusative.',
        'Sich interessieren für and denken an take accusative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What preposition follows warten?',
          answer: 'auf',
          explanation: 'The full expression is warten auf + accusative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich interessiere mich ___ den Kurs.',
          answer: 'für',
          explanation: 'Sich interessieren für is the fixed expression.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "with the landlord".',
          options: ['mit den Vermieter', 'mit dem Vermieter', 'über dem Vermieter'],
          correctIndex: 1,
          explanation: 'Mit takes dative: mit dem Vermieter.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am waiting for the bus.',
          correctAnswer: 'Ich warte auf den Bus.',
          explanation: 'Warten auf + accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'warten + ?', back: 'warten auf + accusative' },
      { front: 'sprechen with/about', back: 'sprechen mit + dative; sprechen über + accusative' }
    ],
    relatedTopics: ['a2-preposition-question-words', 'a2-reflexive-verbs-core']
  }),
  createA2Topic({
    id: 'a2-imperative-politeness',
    category: 'Verbs',
    title: 'Imperative and Polite Requests',
    shortDescription: 'Give instructions and make requests with du, ihr, Sie, bitte, könnte, and würde.',
    whyItMatters: 'You need this for workplaces, classrooms, appointments, service situations, and everyday coordination.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-imperative-basics', 'a2-modal-verbs-deeper'],
    tags: ['imperative', 'politeness', 'requests'],
    lesson: {
      overview: 'The imperative gives direct instructions. A2 also needs polite alternatives so you do not sound too strong.',
      coreRule: 'Use the du, ihr, or Sie imperative for commands; use bitte, könnten Sie, würdest du, or möchten for softer requests.',
      detailedExplanation: [
        'Du imperative often drops -st and sometimes the pronoun: Komm bitte! Ruf mich an!',
        'Ihr imperative is the ihr verb form without ihr: Kommt bitte! Wartet hier!',
        'Sie imperative uses verb + Sie: Kommen Sie bitte rein.',
        'In service and official situations, a question is often better than a command: Könnten Sie das bitte wiederholen?',
        'With separable verbs, the prefix still goes to the end: Ruf mich bitte an.'
      ],
      structurePatterns: [
        'du: Komm bitte um acht.',
        'ihr: Wartet bitte hier.',
        'Sie: Kommen Sie bitte mit.',
        'Polite: Könnten Sie das bitte erklären?'
      ],
      memoryTips: [
        'Sie imperative keeps Sie after the verb.',
        'Add bitte, but also soften with könnte/würde in formal situations.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Sie kommen bitte" as a command.',
          whyWrong: 'Formal imperative uses verb first.',
          correctForm: 'Kommen Sie bitte.'
        },
        {
          mistake: 'Forgetting separable prefixes in commands.',
          whyWrong: 'The prefix still belongs at the end.',
          correctForm: 'Ruf mich bitte an.'
        },
        {
          mistake: 'Using direct commands with officials or strangers.',
          whyWrong: 'It can sound rude.',
          correctForm: 'Könnten Sie mir bitte helfen?'
        }
      ],
      examples: [
        { german: 'Komm bitte pünktlich.', english: 'Please come on time.', breakdown: 'du imperative.' },
        { german: 'Wartet bitte vor dem Gebäude.', english: 'Please wait in front of the building.', breakdown: 'ihr imperative.' },
        { german: 'Füllen Sie bitte das Formular aus.', english: 'Please fill out the form.', breakdown: 'formal imperative with separable verb.' },
        { german: 'Ruf mich nach dem Termin an.', english: 'Call me after the appointment.', breakdown: 'du imperative, prefix at end.' },
        { german: 'Könnten Sie das bitte wiederholen?', english: 'Could you please repeat that?', breakdown: 'polite request.' },
        { german: 'Würdest du mir kurz helfen?', english: 'Would you help me for a moment?', breakdown: 'soft informal request.' }
      ],
      comparisons: [
        {
          concept: 'Command vs polite request',
          explanation: 'Mach das bitte is direct. Könntest du das bitte machen? is softer and often better in real life.'
        }
      ],
      quickSummary: [
        'Du command often drops the subject.',
        'Ihr command uses the ihr verb form without ihr.',
        'Sie command = verb + Sie.',
        'Könnten/Würden make requests softer.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the formal imperative for "come in"?',
          answer: 'Kommen Sie rein.',
          explanation: 'Formal imperative uses verb + Sie.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Sie bitte hier. (warten)',
          answer: 'Warten',
          explanation: 'Formal imperative: Warten Sie bitte hier.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which request is most polite?',
          options: ['Geben Sie mir das!', 'Könnten Sie mir das bitte geben?', 'Du gibst mir das.'],
          correctIndex: 1,
          explanation: 'Könnten Sie ... bitte is polite and natural.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Please call me.',
          correctAnswer: 'Ruf mich bitte an.',
          explanation: 'Anrufen is separable; an goes to the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formal imperative pattern', back: 'Verb + Sie: Kommen Sie bitte.' },
      { front: 'Polite request starter', back: 'Könnten Sie bitte ...?' }
    ],
    relatedTopics: ['a2-polite-requests-invitations-excuses', 'a2-separable-verbs-present-perfekt']
  })
];
