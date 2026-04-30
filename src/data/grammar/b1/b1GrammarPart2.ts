import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart2: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-genitive-intro-articles',
    category: 'Cases',
    title: 'Genitive Case Introduction',
    shortDescription: 'Recognize possession and formal relationships with des, der, des, der.',
    whyItMatters: 'Genitive appears in official letters, written German, signs, and formal phrases.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-article-changes-map'],
    tags: ['genitive', 'cases', 'formal German'],
    lesson: {
      overview: 'The genitive case often shows possession or relationship, especially in written and formal German.',
      coreRule: 'Genitive articles are des for masculine/neuter singular, der for feminine singular, and der for plural.',
      detailedExplanation: [
        'Masculine and neuter genitive singular often add -s or -es to the noun: des Vertrags, des Kindes.',
        'Feminine and plural nouns usually do not add a genitive noun ending: der Wohnung, der Dokumente.',
        'In everyday speech, von + dative often replaces genitive: der Schlüssel von meinem Bruder.',
        'In formal writing, genitive is still common: die Prüfung des Antrags.',
        'At B1, focus on recognizing and using common formal phrases.'
      ],
      structurePatterns: [
        'des Mannes / des Vertrags',
        'der Frau / der Wohnung',
        'des Kindes / des Formulars',
        'der Leute / der Dokumente'
      ],
      memoryTips: [
        'Genitive masculine/neuter loves des + noun-s.',
        'Von + dative is common in speech; genitive is common in writing.'
      ],
      commonMistakes: [
        { mistake: 'Forgetting -s/-es on masculine or neuter singular nouns.', whyWrong: 'Genitive singular often marks the noun too.', correctForm: 'die Kopie des Vertrags' },
        { mistake: 'Using dem instead of des in formal genitive phrases.', whyWrong: 'Dem is dative; des is genitive masculine/neuter.', correctForm: 'wegen des Termins' },
        { mistake: 'Overusing genitive in casual speech.', whyWrong: 'Von + dative is often more natural in everyday conversation.', correctForm: 'der Schlüssel von meinem Bruder' }
      ],
      examples: [
        { german: 'Die Prüfung des Antrags dauert zwei Wochen.', english: 'The review of the application takes two weeks.', breakdown: 'des Antrags = masculine genitive.' },
        { german: 'Die Adresse der Vermieterin steht im Vertrag.', english: 'The landlady’s address is in the contract.', breakdown: 'der Vermieterin = feminine genitive.' },
        { german: 'Das Ende des Kurses ist im Juli.', english: 'The end of the course is in July.', breakdown: 'des Kurses = masculine genitive.' },
        { german: 'Die Bearbeitung der Dokumente hat begonnen.', english: 'The processing of the documents has begun.', breakdown: 'plural genitive: der Dokumente.' },
        { german: 'Wegen des Streiks fahren keine Züge.', english: 'Because of the strike, no trains are running.', breakdown: 'wegen often takes genitive in formal German.' },
        { german: 'Der Preis des Tickets ist gestiegen.', english: 'The price of the ticket has increased.', breakdown: 'des Tickets = neuter genitive.' }
      ],
      comparisons: [
        { concept: 'Genitive vs von + dative', explanation: 'Genitive sounds more written/formal. Von + dative is common in everyday speech.' }
      ],
      quickSummary: [
        'Genitive shows possession/relationship.',
        'Articles: des, der, des, der.',
        'Masculine/neuter singular often add noun -s/-es.',
        'Common in formal writing.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What is the genitive article for masculine/neuter singular?', answer: 'des', explanation: 'Masculine and neuter genitive singular use des.' }],
      fillInTheBlank: [{ sentence: 'Die Prüfung ___ Antrags dauert lange. (der Antrag)', answer: 'des', explanation: 'Antrag is masculine genitive: des Antrags.' }],
      multipleChoice: [{ question: 'Choose the formal genitive phrase.', options: ['die Kopie dem Vertrag', 'die Kopie des Vertrags', 'die Kopie den Vertrag'], correctIndex: 1, explanation: 'Des Vertrags is masculine genitive.' }],
      sentenceBuild: [{ prompt: 'Say: The price of the ticket is high.', correctAnswer: 'Der Preis des Tickets ist hoch.', explanation: 'Ticket is neuter genitive: des Tickets.' }]
    },
    reviewCards: [
      { front: 'Genitive articles', back: 'des, der, des, der' },
      { front: 'Formal "because of the strike"', back: 'wegen des Streiks' }
    ],
    relatedTopics: ['b1-genitive-names-possession', 'b1-n-declension-weak-masculine']
  }),
  createB1Topic({
    id: 'b1-genitive-names-possession',
    category: 'Cases',
    title: 'Genitive with Names and Possession',
    shortDescription: 'Use names, von + dative, and written genitive possession naturally.',
    whyItMatters: 'You need possession for people, documents, workplaces, landlords, and formal writing.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['b1-genitive-intro-articles'],
    tags: ['genitive', 'names', 'possession'],
    lesson: {
      overview: 'German can show possession with name + s, genitive noun phrases, or von + dative.',
      coreRule: 'Use -s with many names, genitive in formal noun phrases, and von + dative in everyday speech.',
      detailedExplanation: [
        'Names often take -s without apostrophe: Annas Wohnung, Peters Auto.',
        'If a name already ends in s-sound, written German often uses an apostrophe: Max’ Wohnung.',
        'Formal noun phrases use genitive: die Entscheidung des Amtes.',
        'Everyday speech often uses von + dative: die Wohnung von Anna.',
        'Avoid English apostrophe-s patterns like Anna’s in German spelling.'
      ],
      structurePatterns: [
        'Annas Wohnung',
        'Peters Konto',
        'Max’ Vertrag',
        'die Entscheidung des Amtes',
        'die Wohnung von meiner Schwester'
      ],
      memoryTips: [
        'German name possession uses -s, usually without apostrophe.',
        'Von + dative is your spoken fallback.'
      ],
      commonMistakes: [
        { mistake: 'Writing Anna’s Wohnung.', whyWrong: 'German does not use English apostrophe-s for normal names.', correctForm: 'Annas Wohnung' },
        { mistake: 'Using genitive where casual von sounds more natural.', whyWrong: 'Everyday spoken German often prefers von + dative.', correctForm: 'Das ist das Auto von meinem Bruder.' },
        { mistake: 'Forgetting the genitive article in formal phrases.', whyWrong: 'Formal possession often needs des/der.', correctForm: 'die Entscheidung des Amtes' }
      ],
      examples: [
        { german: 'Annas Wohnung liegt in Neukölln.', english: 'Anna’s apartment is in Neukölln.', breakdown: 'Name + s.' },
        { german: 'Peters Konto wurde gesperrt.', english: 'Peter’s account was blocked.', breakdown: 'Name + s.' },
        { german: 'Max’ Vertrag endet im Juni.', english: 'Max’s contract ends in June.', breakdown: 'Name ending in s-sound.' },
        { german: 'Die Antwort des Amtes kam gestern.', english: 'The office’s answer came yesterday.', breakdown: 'Formal genitive.' },
        { german: 'Das ist der Schlüssel von meiner Nachbarin.', english: 'That is my neighbor’s key.', breakdown: 'Spoken von + dative.' },
        { german: 'Die Nummer der Versicherung steht im Brief.', english: 'The insurance company’s number is in the letter.', breakdown: 'Feminine genitive.' }
      ],
      comparisons: [
        { concept: 'Written vs spoken possession', explanation: 'Genitive sounds compact and formal; von + dative sounds natural in daily speech.' }
      ],
      quickSummary: [
        'Names often add -s.',
        'No English apostrophe-s in normal German names.',
        'Formal noun possession uses genitive.',
        'Spoken possession often uses von + dative.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'How do you write "Anna’s apartment" in German?', answer: 'Annas Wohnung', explanation: 'German uses name + s without English apostrophe.' }],
      fillInTheBlank: [{ sentence: 'Die Entscheidung ___ Amtes ist wichtig. (das Amt)', answer: 'des', explanation: 'Amt is neuter genitive: des Amtes.' }],
      multipleChoice: [{ question: 'Which is correct German spelling?', options: ['Anna’s Wohnung', 'Annas Wohnung', 'Anna Wohnung'], correctIndex: 1, explanation: 'German name possession normally uses -s without apostrophe.' }],
      sentenceBuild: [{ prompt: 'Say: The office’s answer came today.', correctAnswer: 'Die Antwort des Amtes kam heute.', explanation: 'Formal genitive: des Amtes.' }]
    },
    reviewCards: [
      { front: 'Anna’s apartment', back: 'Annas Wohnung' },
      { front: 'Spoken possession fallback', back: 'von + dative' }
    ],
    relatedTopics: ['b1-genitive-intro-articles', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-dative-plural-n-rule',
    category: 'Cases',
    title: 'Dative Plural -n Rule',
    shortDescription: 'Add -n to many plural nouns in dative phrases.',
    whyItMatters: 'This small ending appears constantly after mit, bei, von, zu, aus, seit, and nach.',
    difficulty: 'medium',
    estimatedMinutes: 18,
    prerequisites: ['a2-dative-prepositions'],
    tags: ['dative', 'plural', 'noun endings'],
    lesson: {
      overview: 'In dative plural, many German nouns add an extra -n if the plural does not already end in -n or -s.',
      coreRule: 'Dative plural uses den + plural noun + often -n: mit den Kindern, bei den Freunden, von den Kollegen.',
      detailedExplanation: [
        'The article is usually den in dative plural.',
        'If the plural noun does not already end in -n or -s, add -n: Kinder -> Kindern.',
        'If the plural already ends in -n, do not add another: Frauen -> Frauen.',
        'If the plural ends in -s, usually do not add -n: Autos -> Autos.',
        'This rule matters most after dative prepositions.'
      ],
      structurePatterns: [
        'mit den Kindern',
        'bei den Freunden',
        'von den Kollegen',
        'mit den Frauen',
        'mit den Autos'
      ],
      memoryTips: [
        'Dative plural likes den + noun-n.',
        'No extra -n after plural -n or -s.'
      ],
      commonMistakes: [
        { mistake: 'Saying "mit den Kinder".', whyWrong: 'Kinder needs dative plural -n.', correctForm: 'mit den Kindern' },
        { mistake: 'Adding -n after Autos.', whyWrong: 'Plural nouns ending in -s usually do not add dative -n.', correctForm: 'mit den Autos' },
        { mistake: 'Using die in dative plural.', whyWrong: 'Dative plural article is den.', correctForm: 'bei den Freunden' }
      ],
      examples: [
        { german: 'Ich spiele mit den Kindern im Park.', english: 'I play with the children in the park.', breakdown: 'Kinder -> Kindern.' },
        { german: 'Wir sprechen mit den Nachbarn.', english: 'We speak with the neighbors.', breakdown: 'Nachbarn already ends in -n.' },
        { german: 'Sie fährt mit den Kollegen zur Messe.', english: 'She goes to the trade fair with the colleagues.', breakdown: 'Kollegen already ends in -n.' },
        { german: 'Ich komme mit den neuen Freunden.', english: 'I am coming with the new friends.', breakdown: 'Freunde -> Freunden.' },
        { german: 'Der Parkplatz ist hinter den Autos.', english: 'The parking space is behind the cars.', breakdown: 'Autos keeps -s.' },
        { german: 'Seit den Ferien arbeitet er mehr.', english: 'Since the holidays he works more.', breakdown: 'Dative plural after seit.' }
      ],
      comparisons: [
        { concept: 'Article and noun both signal dative plural', explanation: 'The article changes to den, and many nouns add -n too.' }
      ],
      quickSummary: [
        'Dative plural article is den.',
        'Many plural nouns add -n.',
        'No extra -n after plural -n or -s.',
        'Common after dative prepositions.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What is the dative plural of "die Kinder"?', answer: 'den Kindern', explanation: 'Dative plural article den plus noun -n.' }],
      fillInTheBlank: [{ sentence: 'Ich arbeite mit den ___. (Kollege, plural)', answer: 'Kollegen', explanation: 'Kollegen already ends in -n.' }],
      multipleChoice: [{ question: 'Choose the correct phrase.', options: ['mit den Kinder', 'mit die Kindern', 'mit den Kindern'], correctIndex: 2, explanation: 'Dative plural: den Kindern.' }],
      sentenceBuild: [{ prompt: 'Say: I am speaking with the friends.', correctAnswer: 'Ich spreche mit den Freunden.', explanation: 'Freunde gets dative plural -n.' }]
    },
    reviewCards: [
      { front: 'Dative plural pattern', back: 'den + plural noun + often -n' },
      { front: 'with the children', back: 'mit den Kindern' }
    ],
    relatedTopics: ['b1-n-declension-weak-masculine', 'b1-adjective-endings-deeper-review']
  }),
  createB1Topic({
    id: 'b1-n-declension-weak-masculine',
    category: 'Cases',
    title: 'n-Declension and Weak Masculine Nouns',
    shortDescription: 'Use forms like den Studenten, dem Kollegen, and des Patienten.',
    whyItMatters: 'Weak masculine nouns are common for people: students, colleagues, customers, patients, and officials.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-accusative-vs-dative', 'b1-genitive-intro-articles'],
    tags: ['n-declension', 'weak nouns', 'cases'],
    lesson: {
      overview: 'Some masculine nouns add -n or -en in every case except nominative singular.',
      coreRule: 'Weak masculine nouns like der Student, der Kollege, der Kunde, der Patient become den/dem/des Studenten, Kollegen, Kunden, Patienten.',
      detailedExplanation: [
        'Nominative singular is the base form: Der Student wartet.',
        'Accusative, dative, and genitive singular add -en or -n: den Studenten, dem Studenten, des Studenten.',
        'Many weak nouns refer to people or animals.',
        'Common B1 examples: der Student, der Kollege, der Kunde, der Patient, der Nachbar, der Herr.',
        'Der Herr becomes Herrn in accusative/dative/genitive singular: Ich frage den Herrn.'
      ],
      structurePatterns: [
        'der Student -> den/dem/des Studenten',
        'der Kollege -> den/dem/des Kollegen',
        'der Kunde -> den/dem/des Kunden',
        'der Herr -> den/dem/des Herrn'
      ],
      memoryTips: [
        'Weak masculine nouns are often people.',
        'If the masculine person noun ends in -e, check for n-declension.'
      ],
      commonMistakes: [
        { mistake: 'Saying "Ich frage den Student".', whyWrong: 'Student is a weak masculine noun and needs -en.', correctForm: 'Ich frage den Studenten.' },
        { mistake: 'Saying "mit dem Kollege".', whyWrong: 'Kollege takes -n in dative.', correctForm: 'mit dem Kollegen' },
        { mistake: 'Forgetting Herrn.', whyWrong: 'Herr has the special form Herrn outside nominative.', correctForm: 'Guten Tag, Herrn Müller schreibe ich später.' }
      ],
      examples: [
        { german: 'Der Student wartet vor dem Büro.', english: 'The student is waiting in front of the office.', breakdown: 'Nominative base form.' },
        { german: 'Ich frage den Studenten nach dem Raum.', english: 'I ask the student about the room.', breakdown: 'Accusative: Studenten.' },
        { german: 'Ich helfe dem Kollegen mit dem Drucker.', english: 'I help the colleague with the printer.', breakdown: 'Dative: Kollegen.' },
        { german: 'Die Ärztin untersucht den Patienten.', english: 'The doctor examines the patient.', breakdown: 'Accusative: Patienten.' },
        { german: 'Wir antworten dem Kunden morgen.', english: 'We answer the customer tomorrow.', breakdown: 'Dative: Kunden.' },
        { german: 'Die E-Mail des Kunden war sehr höflich.', english: 'The customer’s email was very polite.', breakdown: 'Genitive: des Kunden.' }
      ],
      comparisons: [
        { concept: 'Normal masculine vs weak masculine', explanation: 'Der Lehrer -> den Lehrer, but der Student -> den Studenten.' }
      ],
      quickSummary: [
        'Weak masculine nouns add -n/-en outside nominative singular.',
        'Many refer to people.',
        'Common: Student, Kollege, Kunde, Patient, Nachbar, Herr.',
        'Watch for masculine nouns ending in -e.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What is the accusative of "der Student"?', answer: 'den Studenten', explanation: 'Student is a weak masculine noun.' }],
      fillInTheBlank: [{ sentence: 'Ich spreche mit dem ___. (Kollege)', answer: 'Kollegen', explanation: 'Kollege takes -n in dative.' }],
      multipleChoice: [{ question: 'Choose the correct sentence.', options: ['Ich frage den Student.', 'Ich frage den Studenten.', 'Ich frage dem Studenten.'], correctIndex: 1, explanation: 'Fragen takes accusative; weak noun adds -en.' }],
      sentenceBuild: [{ prompt: 'Say: We answer the customer.', correctAnswer: 'Wir antworten dem Kunden.', explanation: 'Antworten takes dative; Kunde becomes Kunden.' }]
    },
    reviewCards: [
      { front: 'der Student in accusative', back: 'den Studenten' },
      { front: 'der Kollege after mit', back: 'mit dem Kollegen' }
    ],
    relatedTopics: ['b1-dative-plural-n-rule', 'b1-genitive-intro-articles']
  }),
  createB1Topic({
    id: 'b1-adjective-endings-deeper-review',
    category: 'Cases',
    title: 'Adjective Endings Deeper Review',
    shortDescription: 'Review adjective endings after definite, indefinite, and zero articles.',
    whyItMatters: 'B1 writing needs more reliable noun phrases like mit dem neuen Vertrag and wegen eines wichtigen Termins.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['a2-adjective-endings-definite', 'a2-adjective-endings-indefinite', 'a2-adjective-endings-no-article'],
    tags: ['adjective endings', 'cases', 'declension'],
    lesson: {
      overview: 'Adjective endings show grammar when an adjective stands before a noun.',
      coreRule: 'After definite articles, adjectives usually take weak -e/-en endings; after ein-words or no article, adjectives may carry stronger case/gender signals.',
      detailedExplanation: [
        'Definite pattern: der neue Vertrag, den neuen Vertrag, mit dem neuen Vertrag.',
        'Ein-word pattern: ein wichtiger Termin, einen wichtigen Termin, mit einem wichtigen Termin.',
        'Zero-article pattern: wichtiger Termin, frische Milch, kaltes Wasser.',
        'Dative and plural forms often push adjectives toward -en.',
        'For B1 writing, learn common phrase chunks rather than trying to calculate every ending from scratch.'
      ],
      structurePatterns: [
        'der neue Vertrag / den neuen Vertrag / mit dem neuen Vertrag',
        'ein wichtiger Termin / einen wichtigen Termin / mit einem wichtigen Termin',
        'frischer Kaffee / frische Milch / kaltes Wasser',
        'die wichtigen Unterlagen'
      ],
      memoryTips: [
        'After der-words: mostly -e/-en.',
        'After ein with no ending, the adjective carries the missing signal.'
      ],
      commonMistakes: [
        { mistake: 'Saying "ein wichtige Termin".', whyWrong: 'Ein has no masculine signal, so the adjective needs -er.', correctForm: 'ein wichtiger Termin' },
        { mistake: 'Saying "mit dem neue Vertrag".', whyWrong: 'After dem in dative, adjective takes -en.', correctForm: 'mit dem neuen Vertrag' },
        { mistake: 'Adding endings after sein.', whyWrong: 'Predicate adjectives do not take endings.', correctForm: 'Der Vertrag ist wichtig.' }
      ],
      examples: [
        { german: 'Ich habe einen wichtigen Termin beim Amt.', english: 'I have an important appointment at the office.', breakdown: 'Masculine accusative after einen: wichtigen.' },
        { german: 'Mit dem neuen Vertrag bin ich zufrieden.', english: 'I am satisfied with the new contract.', breakdown: 'Dative after dem: neuen.' },
        { german: 'Wir suchen eine günstigere Wohnung.', english: 'We are looking for a more affordable apartment.', breakdown: 'Feminine accusative: günstigere.' },
        { german: 'Frische Brötchen gibt es beim Bäcker.', english: 'Fresh rolls are available at the bakery.', breakdown: 'Zero article plural.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'The missing documents must be submitted later.', breakdown: 'Plural after die: fehlenden.' },
        { german: 'Wegen eines wichtigen Problems rufe ich an.', english: 'I am calling because of an important problem.', breakdown: 'Genitive-ish phrase with eines wichtigen Problems.' }
      ],
      comparisons: [
        { concept: 'Before noun vs after sein', explanation: 'Ein wichtiger Vertrag, but der Vertrag ist wichtig.' }
      ],
      quickSummary: [
        'Adjectives before nouns need endings.',
        'Definite articles usually lead to -e/-en.',
        'Ein-words and zero articles may need stronger endings.',
        'No adjective ending after sein/werden/bleiben.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Does "wichtig" need an ending in "Der Vertrag ist wichtig"?', answer: 'No', explanation: 'Predicate adjectives after ist take no ending.' }],
      fillInTheBlank: [{ sentence: 'Ich habe einen ___ Termin. (wichtig)', answer: 'wichtigen', explanation: 'Masculine accusative after einen takes -en.' }],
      multipleChoice: [{ question: 'Choose the correct phrase.', options: ['mit dem neuen Vertrag', 'mit dem neue Vertrag', 'mit den neuen Vertrag'], correctIndex: 0, explanation: 'Dative after dem uses neuen.' }],
      sentenceBuild: [{ prompt: 'Say: We are looking for an affordable apartment.', correctAnswer: 'Wir suchen eine günstige Wohnung.', explanation: 'Feminine accusative after eine: günstige.' }]
    },
    reviewCards: [
      { front: 'After der/die/das adjective endings', back: 'Mostly -e or -en' },
      { front: 'ein + wichtig + Termin', back: 'ein wichtiger Termin' }
    ],
    relatedTopics: ['b1-adjective-endings-all-patterns', 'b1-adjective-nominalization']
  }),
  createB1Topic({
    id: 'b1-adjective-nominalization',
    category: 'Cases',
    title: 'Adjective Nominalization Intro',
    shortDescription: 'Recognize forms like der Alte, die Neue, etwas Schönes, and nichts Wichtiges.',
    whyItMatters: 'Nominalized adjectives are common in signs, formal texts, and everyday phrases.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'nominalization', 'nouns'],
    lesson: {
      overview: 'German can turn adjectives into nouns. These words are capitalized and keep adjective endings.',
      coreRule: 'Nominalized adjectives are capitalized and decline like adjectives: der Alte, die Neue, etwas Wichtiges.',
      detailedExplanation: [
        'People can be described with nominalized adjectives: der Alte, die Neue, die Kranken.',
        'Abstract things often use etwas/nichts/viel/wenig + adjective ending: etwas Schönes, nichts Neues.',
        'Because they behave like nouns, nominalized adjectives are capitalized.',
        'The ending still depends on article, case, gender, and number.',
        'At B1, focus on recognizing common phrases and using etwas/nichts + adjective.'
      ],
      structurePatterns: [
        'der Neue / die Neue / die Neuen',
        'etwas Schönes',
        'nichts Wichtiges',
        'viel Interessantes',
        'die Kranken'
      ],
      memoryTips: [
        'If an adjective acts like a noun, capitalize it.',
        'Etwas/nichts often pair with -es: etwas Neues, nichts Wichtiges.'
      ],
      commonMistakes: [
        { mistake: 'Writing "etwas neues" lowercase.', whyWrong: 'Nominalized adjectives are capitalized.', correctForm: 'etwas Neues' },
        { mistake: 'Dropping the ending after etwas.', whyWrong: 'Etwas usually needs a neuter adjective ending.', correctForm: 'etwas Wichtiges' },
        { mistake: 'Treating nominalized adjectives as normal predicate adjectives.', whyWrong: 'They function as nouns and need noun-like capitalization/endings.', correctForm: 'Die Neue arbeitet im Büro.' }
      ],
      examples: [
        { german: 'Gibt es etwas Neues?', english: 'Is there anything new?', breakdown: 'Etwas + nominalized adjective.' },
        { german: 'Ich habe nichts Wichtiges gehört.', english: 'I heard nothing important.', breakdown: 'Nichts Wichtiges.' },
        { german: 'Der Neue arbeitet seit Montag bei uns.', english: 'The new guy has worked with us since Monday.', breakdown: 'Masculine person.' },
        { german: 'Die Neue ist sehr freundlich.', english: 'The new woman/employee is very friendly.', breakdown: 'Feminine person.' },
        { german: 'In der E-Mail steht viel Interessantes.', english: 'There is a lot of interesting information in the email.', breakdown: 'Abstract nominalized adjective.' },
        { german: 'Die Kranken müssen im Wartezimmer bleiben.', english: 'The sick people must stay in the waiting room.', breakdown: 'Plural people group.' }
      ],
      comparisons: [
        { concept: 'Adjective vs noun-like adjective', explanation: 'Das ist neu uses lowercase adjective. Etwas Neues uses capitalized nominalized adjective.' }
      ],
      quickSummary: [
        'Nominalized adjectives act like nouns.',
        'They are capitalized.',
        'Etwas/nichts often use -es endings.',
        'Common in phrases like etwas Neues and nichts Wichtiges.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Why is "Neues" capitalized in "etwas Neues"?', answer: 'Because it is a nominalized adjective.', explanation: 'It acts like a noun.' }],
      fillInTheBlank: [{ sentence: 'Ich habe nichts ___ gehört. (wichtig)', answer: 'Wichtiges', explanation: 'Nichts + nominalized adjective; capitalize it.' }],
      multipleChoice: [{ question: 'Choose the correct spelling.', options: ['etwas neues', 'etwas Neues', 'etwas neu'], correctIndex: 1, explanation: 'Nominalized adjectives are capitalized and take endings.' }],
      sentenceBuild: [{ prompt: 'Ask: Is there anything new?', correctAnswer: 'Gibt es etwas Neues?', explanation: 'Etwas Neues is a common phrase.' }]
    },
    reviewCards: [
      { front: 'anything new', back: 'etwas Neues' },
      { front: 'nothing important', back: 'nichts Wichtiges' }
    ],
    relatedTopics: ['b1-adjective-endings-deeper-review', 'b1-indefinite-quantifier-pronouns']
  }),
  createB1Topic({
    id: 'b1-verbs-with-prepositions-depth',
    category: 'Verb Patterns',
    title: 'Verbs with Prepositions in Depth',
    shortDescription: 'Learn common B1 verb-preposition chunks and their cases.',
    whyItMatters: 'These chunks are essential for opinions, complaints, applications, work, and relationships.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['a2-verbs-with-prepositions'],
    tags: ['verbs with prepositions', 'cases', 'B1 vocabulary'],
    lesson: {
      overview: 'Many B1 verbs require a fixed preposition. The preposition, not English translation, decides the case.',
      coreRule: 'Learn verb + preposition + case as one unit: sich kümmern um, sich bewerben um, sich beschweren über, teilnehmen an, abhängen von, sich freuen auf/über.',
      detailedExplanation: [
        'Sich kümmern um + accusative means to take care of something.',
        'Sich bewerben um + accusative means to apply for a job/place.',
        'Sich beschweren über + accusative means to complain about something.',
        'Teilnehmen an + dative means to participate in something.',
        'Abhängen von + dative means to depend on something.'
      ],
      structurePatterns: [
        'sich kümmern um + accusative',
        'sich bewerben um + accusative',
        'sich beschweren über + accusative',
        'teilnehmen an + dative',
        'abhängen von + dative'
      ],
      memoryTips: [
        'Write verb-preposition-case flashcards, not just verbs.',
        'The same preposition can take different cases in fixed expressions, so learn the chunk.'
      ],
      commonMistakes: [
        { mistake: 'Saying "ich kümmere mich für".', whyWrong: 'The fixed phrase is sich kümmern um.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: 'Saying "teilnehmen an den Kurs" when the noun is masculine.', whyWrong: 'An takes dative in this fixed expression.', correctForm: 'Ich nehme an dem Kurs teil.' },
        { mistake: 'Translating "apply for" as für.', whyWrong: 'German says sich bewerben um.', correctForm: 'Ich bewerbe mich um die Stelle.' }
      ],
      examples: [
        { german: 'Ich kümmere mich um die Rechnung.', english: 'I take care of the invoice.', breakdown: 'um + accusative.' },
        { german: 'Sie bewirbt sich um eine Stelle bei der Bank.', english: 'She is applying for a position at the bank.', breakdown: 'sich bewerben um.' },
        { german: 'Wir beschweren uns über den schlechten Service.', english: 'We complain about the bad service.', breakdown: 'über + accusative.' },
        { german: 'Ich nehme an einem Deutschkurs teil.', english: 'I participate in a German course.', breakdown: 'an + dative.' },
        { german: 'Das hängt von der Versicherung ab.', english: 'That depends on the insurance company.', breakdown: 'von + dative.' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: 'I am happy about your quick reply.', breakdown: 'freuen über current/past reason.' }
      ],
      comparisons: [
        { concept: 'English prepositions do not decide German prepositions', explanation: 'Apply for = sich bewerben um, not für. Depend on = abhängen von, not auf.' }
      ],
      quickSummary: [
        'Learn verb + preposition + case together.',
        'Sich kümmern/bewerben use um.',
        'Teilnehmen an takes dative.',
        'Abhängen von takes dative.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What preposition follows sich kümmern?', answer: 'um', explanation: 'Sich kümmern um + accusative.' }],
      fillInTheBlank: [{ sentence: 'Ich bewerbe mich ___ die Stelle.', answer: 'um', explanation: 'Sich bewerben um is the fixed phrase.' }],
      multipleChoice: [{ question: 'Choose the correct phrase.', options: ['teilnehmen an einem Kurs', 'teilnehmen auf einen Kurs', 'teilnehmen über einen Kurs'], correctIndex: 0, explanation: 'Teilnehmen an + dative.' }],
      sentenceBuild: [{ prompt: 'Say: That depends on the insurance.', correctAnswer: 'Das hängt von der Versicherung ab.', explanation: 'Abhängen von + dative, separable ab at end.' }]
    },
    reviewCards: [
      { front: 'take care of something', back: 'sich kümmern um + accusative' },
      { front: 'apply for a job', back: 'sich bewerben um eine Stelle' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-reflexive-verbs-with-prepositions']
  }),
  createB1Topic({
    id: 'b1-da-wo-compounds',
    category: 'Verb Patterns',
    title: 'Da-Compounds and Wo-Compounds',
    shortDescription: 'Use darauf, daran, damit, worauf, woran, and womit for things and ideas.',
    whyItMatters: 'These forms make B1 speech and writing more natural when referring back to topics, problems, and plans.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-preposition-question-words', 'b1-verbs-with-prepositions-depth'],
    tags: ['da-compounds', 'wo-compounds', 'prepositions'],
    lesson: {
      overview: 'Da-compounds refer back to things or ideas; wo-compounds ask about things or ideas.',
      coreRule: 'Use da(r)- + preposition for "it/that" with things, and wo(r)- + preposition for questions about things.',
      detailedExplanation: [
        'Darauf can mean on it/for it/to it, depending on the verb-preposition chunk: Ich warte darauf.',
        'Damit means with it/with that: Ich bin damit zufrieden.',
        'Daran means on it/about it: Ich denke daran.',
        'Worauf asks what...for/on: Worauf wartest du?',
        'For people, use preposition + pronoun, not da/wo-compounds: auf ihn, mit ihr, auf wen.'
      ],
      structurePatterns: [
        'warten auf etwas -> darauf warten / worauf warten?',
        'zufrieden mit etwas -> damit zufrieden sein / womit zufrieden?',
        'denken an etwas -> daran denken / woran denken?',
        'sich freuen über etwas -> sich darüber freuen / worüber?'
      ],
      memoryTips: [
        'Da-compounds point back; wo-compounds ask.',
        'Add r before vowel prepositions: darauf, daran, darüber.'
      ],
      commonMistakes: [
        { mistake: 'Using darauf for a person.', whyWrong: 'Da-compounds refer to things or ideas, not people.', correctForm: 'Ich warte auf ihn.' },
        { mistake: 'Forgetting r before vowel prepositions.', whyWrong: 'German adds r for smoother pronunciation.', correctForm: 'darauf, daran, darüber' },
        { mistake: 'Using English "about it" word order.', whyWrong: 'German often uses a da-compound.', correctForm: 'Ich freue mich darüber.' }
      ],
      examples: [
        { german: 'Ich warte auf den Bescheid. Ich warte darauf.', english: 'I am waiting for the notice. I am waiting for it.', breakdown: 'warten auf -> darauf.' },
        { german: 'Worauf wartest du?', english: 'What are you waiting for?', breakdown: 'wo-compound question.' },
        { german: 'Ich bin mit der Lösung zufrieden. Ich bin damit zufrieden.', english: 'I am satisfied with the solution. I am satisfied with it.', breakdown: 'mit -> damit.' },
        { german: 'Womit bist du zufrieden?', english: 'What are you satisfied with?', breakdown: 'womit question.' },
        { german: 'Denk bitte an den Termin. Denk bitte daran.', english: 'Please remember the appointment. Please remember it.', breakdown: 'an -> daran.' },
        { german: 'Ich freue mich über die Antwort. Ich freue mich darüber.', english: 'I am happy about the answer. I am happy about it.', breakdown: 'über -> darüber.' }
      ],
      comparisons: [
        { concept: 'Things vs people', explanation: 'Use da/wo-compounds for things and ideas. Use preposition + pronoun/question pronoun for people.' }
      ],
      quickSummary: [
        'Da-compounds refer back to things/ideas.',
        'Wo-compounds ask about things/ideas.',
        'Add r before vowel prepositions.',
        'For people, use auf ihn/mit ihr/auf wen/mit wem.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What does "darauf" often replace?', answer: 'auf das / auf etwas', explanation: 'It refers back to a thing or idea with auf.' }],
      fillInTheBlank: [{ sentence: 'Ich warte ___. (on it)', answer: 'darauf', explanation: 'Warten auf -> darauf warten.' }],
      multipleChoice: [{ question: 'Which asks about a thing?', options: ['Auf wen wartest du?', 'Worauf wartest du?', 'Auf ihn wartest du?'], correctIndex: 1, explanation: 'Worauf asks about a thing/idea.' }],
      sentenceBuild: [{ prompt: 'Say: I am satisfied with it.', correctAnswer: 'Ich bin damit zufrieden.', explanation: 'Zufrieden mit -> damit zufrieden.' }]
    },
    reviewCards: [
      { front: 'warten auf it / what?', back: 'darauf / worauf' },
      { front: 'mit it / with what?', back: 'damit / womit' }
    ],
    relatedTopics: ['b1-verbs-with-prepositions-depth', 'b1-indirect-questions-review']
  }),
  createB1Topic({
    id: 'b1-lassen-brauchen-patterns',
    category: 'Verb Patterns',
    title: 'lassen and brauchen Patterns',
    shortDescription: 'Use lassen for having something done and brauchen nicht zu for not needing to.',
    whyItMatters: 'These patterns are practical for repairs, services, official tasks, and everyday obligations.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-lassen-basic', 'a2-brauchen'],
    tags: ['lassen', 'brauchen', 'verb patterns'],
    lesson: {
      overview: 'Lassen and brauchen behave like useful semi-modal patterns in many everyday situations.',
      coreRule: 'Use lassen + object + infinitive for having/letting something happen; use nicht brauchen zu + infinitive for not needing to do something.',
      detailedExplanation: [
        'Ich lasse mein Fahrrad reparieren means someone else repairs it for me.',
        'Lassen can also mean let/allow: Meine Chefin lässt mich früher gehen.',
        'Nicht brauchen zu means do not need to: Du brauchst nicht zu warten.',
        'In speech, du musst nicht warten is a simpler alternative.',
        'Lassen can form double infinitive structures in Perfekt: Ich habe es reparieren lassen.'
      ],
      structurePatterns: [
        'lassen + object + infinitive',
        'jemanden + infinitive + lassen',
        'nicht brauchen zu + infinitive',
        'haben + infinitive + lassen'
      ],
      memoryTips: [
        'Lassen often means someone else does the action.',
        'Brauchen zu appears mainly in negative or limiting expressions.'
      ],
      commonMistakes: [
        { mistake: 'Saying "Ich lasse repariere mein Auto".', whyWrong: 'The second verb must be infinitive at the end.', correctForm: 'Ich lasse mein Auto reparieren.' },
        { mistake: 'Using brauchen zu after modal verbs.', whyWrong: 'Brauchen zu is its own pattern, not used after a modal.', correctForm: 'Du brauchst nicht zu kommen. / Du musst nicht kommen.' },
        { mistake: 'Forgetting zu in careful standard German.', whyWrong: 'Standard negative brauchen normally uses zu.', correctForm: 'Du brauchst nicht zu warten.' }
      ],
      examples: [
        { german: 'Ich lasse mein Handy reparieren.', english: 'I am having my phone repaired.', breakdown: 'Service pattern.' },
        { german: 'Wir lassen die Wohnung streichen.', english: 'We are having the apartment painted.', breakdown: 'Someone else paints it.' },
        { german: 'Meine Chefin lässt mich früher gehen.', english: 'My boss lets me leave earlier.', breakdown: 'Let/allow.' },
        { german: 'Du brauchst nicht zu warten.', english: 'You do not need to wait.', breakdown: 'Negative brauchen zu.' },
        { german: 'Sie braucht den Antrag nicht neu auszufüllen.', english: 'She does not need to fill out the application again.', breakdown: 'Brauchen nicht zu with separable verb.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: 'I had my bike repaired.', breakdown: 'Perfekt double infinitive.' }
      ],
      comparisons: [
        { concept: 'selbst machen vs machen lassen', explanation: 'Ich repariere das Handy = I repair it. Ich lasse das Handy reparieren = someone repairs it for me.' }
      ],
      quickSummary: [
        'Lassen + infinitive can mean let or have something done.',
        'Nicht brauchen zu = do not need to.',
        'Du musst nicht is a simpler spoken alternative.',
        'Perfekt with lassen can use double infinitive.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What does "Ich lasse mein Auto reparieren" mean?', answer: 'I am having my car repaired.', explanation: 'Someone else repairs it for me.' }],
      fillInTheBlank: [{ sentence: 'Du brauchst nicht ___ warten.', answer: 'zu', explanation: 'Standard negative brauchen uses zu.' }],
      multipleChoice: [{ question: 'Choose the correct structure.', options: ['Ich lasse mein Handy reparieren.', 'Ich lasse repariere mein Handy.', 'Ich lasse mein Handy repariert.'], correctIndex: 0, explanation: 'Lassen + object + infinitive.' }],
      sentenceBuild: [{ prompt: 'Say: We are having the apartment painted.', correctAnswer: 'Wir lassen die Wohnung streichen.', explanation: 'Lassen + object + infinitive.' }]
    },
    reviewCards: [
      { front: 'have my phone repaired', back: 'mein Handy reparieren lassen' },
      { front: 'do not need to wait', back: 'nicht zu warten brauchen / nicht warten müssen' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-haben-sein-zu-infinitive']
  }),
  createB1Topic({
    id: 'b1-scheinen-anfangen-aufhoeren-versuchen',
    category: 'Verb Patterns',
    title: 'scheinen, anfangen, aufhören, versuchen + zu',
    shortDescription: 'Use common verb patterns that lead to zu + infinitive.',
    whyItMatters: 'These verbs help you describe attempts, beginnings, endings, and impressions in B1-level speech.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-zu-infinitive-common'],
    tags: ['zu infinitive', 'verb patterns'],
    lesson: {
      overview: 'Several common verbs connect to a second action with zu + infinitive.',
      coreRule: 'Use zu + infinitive after versuchen, anfangen, aufhören, and scheinen.',
      detailedExplanation: [
        'Versuchen means to try: Ich versuche, pünktlich zu kommen.',
        'Anfangen means to start: Ich fange an, Deutsch zu lernen.',
        'Aufhören means to stop: Er hört auf, zu rauchen.',
        'Scheinen means to seem: Das Problem scheint gelöst zu sein.',
        'With separable verbs, zu goes between prefix and verb: anzurufen, aufzuhören, anzufangen.'
      ],
      structurePatterns: [
        'versuchen, ... zu + infinitive',
        'anfangen, ... zu + infinitive',
        'aufhören, ... zu + infinitive',
        'scheinen, ... zu + infinitive'
      ],
      memoryTips: [
        'These verbs open a second action with zu.',
        'Separable infinitives hide zu inside the verb.'
      ],
      commonMistakes: [
        { mistake: 'Saying "Ich versuche komme pünktlich".', whyWrong: 'Versuchen needs zu + infinitive.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: 'Saying "Ich fange zu lernen an" in a main clause.', whyWrong: 'The separable main verb frames the sentence; zu infinitive follows as a clause.', correctForm: 'Ich fange an, Deutsch zu lernen.' },
        { mistake: 'Forgetting zu with scheinen.', whyWrong: 'Scheinen usually connects with zu + infinitive.', correctForm: 'Das scheint richtig zu sein.' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'I try to speak German every day.', breakdown: 'Versuchen + zu.' },
        { german: 'Wir fangen an, die Unterlagen zu sortieren.', english: 'We start sorting the documents.', breakdown: 'Anfangen + zu.' },
        { german: 'Er hört auf, so spät zu arbeiten.', english: 'He stops working so late.', breakdown: 'Aufhören + zu.' },
        { german: 'Das Problem scheint gelöst zu sein.', english: 'The problem seems to be solved.', breakdown: 'Scheinen + zu.' },
        { german: 'Ich versuche, dich später anzurufen.', english: 'I try to call you later.', breakdown: 'Anrufen -> anzurufen.' },
        { german: 'Sie hat angefangen, sich um die Bewerbung zu kümmern.', english: 'She started taking care of the application.', breakdown: 'Complex zu infinitive.' }
      ],
      comparisons: [
        { concept: 'Modal vs zu-infinitive verb', explanation: 'Modal verbs do not use zu. Versuchen/anfangen/aufhören/scheinen usually do.' }
      ],
      quickSummary: [
        'Versuchen, anfangen, aufhören, scheinen use zu + infinitive.',
        'Separable verbs place zu inside.',
        'No zu after modal verbs.',
        'Useful for attempts and process descriptions.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Which word is needed after versuchen before an infinitive?', answer: 'zu', explanation: 'Ich versuche, pünktlich zu kommen.' }],
      fillInTheBlank: [{ sentence: 'Ich versuche, dich später ___. (anrufen)', answer: 'anzurufen', explanation: 'Zu goes inside separable anrufen.' }],
      multipleChoice: [{ question: 'Choose the correct sentence.', options: ['Ich fange an, Deutsch zu lernen.', 'Ich fange zu Deutsch lernen an.', 'Ich fange an Deutsch lernen.'], correctIndex: 0, explanation: 'Anfangen + zu infinitive clause.' }],
      sentenceBuild: [{ prompt: 'Say: The problem seems to be solved.', correctAnswer: 'Das Problem scheint gelöst zu sein.', explanation: 'Scheinen + zu sein.' }]
    },
    reviewCards: [
      { front: 'try to call', back: 'versuchen, anzurufen' },
      { front: 'seems to be', back: 'scheint ... zu sein' }
    ],
    relatedTopics: ['b1-zu-infinitive-expanded', 'b1-infinitive-after-adjectives-nouns']
  }),
  createB1Topic({
    id: 'b1-reflexive-verbs-with-prepositions',
    category: 'Verb Patterns',
    title: 'Reflexive Verbs with Prepositions',
    shortDescription: 'Use sich freuen auf/über, sich interessieren für, sich kümmern um, and sich beschweren über.',
    whyItMatters: 'These patterns are common in opinions, complaints, plans, and official communication.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-reflexive-verbs-core', 'b1-verbs-with-prepositions-depth'],
    tags: ['reflexive verbs', 'prepositions', 'verb patterns'],
    lesson: {
      overview: 'Some reflexive verbs require both a reflexive pronoun and a fixed preposition.',
      coreRule: 'Keep both parts: reflexive pronoun plus preposition. The preposition controls the following case.',
      detailedExplanation: [
        'Sich freuen auf + accusative points to a future event.',
        'Sich freuen über + accusative points to a current or past reason.',
        'Sich interessieren für + accusative means to be interested in something.',
        'Sich kümmern um + accusative means to take care of something.',
        'Sich beschweren über + accusative means to complain about something.'
      ],
      structurePatterns: [
        'ich freue mich auf/über + accusative',
        'ich interessiere mich für + accusative',
        'ich kümmere mich um + accusative',
        'ich beschwere mich über + accusative'
      ],
      memoryTips: [
        'Do not drop the reflexive pronoun just because there is a preposition.',
        'Freuen auf = future; freuen über = reason now/past.'
      ],
      commonMistakes: [
        { mistake: 'Saying "Ich interessiere für Politik".', whyWrong: 'The reflexive pronoun is required.', correctForm: 'Ich interessiere mich für Politik.' },
        { mistake: 'Saying "Ich kümmere mich für das Problem".', whyWrong: 'The fixed preposition is um.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: 'Mixing freuen auf and freuen über.', whyWrong: 'Auf points forward; über points to a reason already present.', correctForm: 'Ich freue mich auf den Urlaub. Ich freue mich über die Nachricht.' }
      ],
      examples: [
        { german: 'Ich freue mich auf das Vorstellungsgespräch.', english: 'I am looking forward to the job interview.', breakdown: 'Future event with auf.' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: 'I am happy about your quick reply.', breakdown: 'Reason with über.' },
        { german: 'Sie interessiert sich für eine Ausbildung im Pflegebereich.', english: 'She is interested in vocational training in nursing.', breakdown: 'Sich interessieren für.' },
        { german: 'Wir kümmern uns um die fehlenden Unterlagen.', english: 'We take care of the missing documents.', breakdown: 'Sich kümmern um.' },
        { german: 'Der Kunde beschwert sich über die lange Wartezeit.', english: 'The customer complains about the long waiting time.', breakdown: 'Sich beschweren über.' },
        { german: 'Ich erinnere mich an das Gespräch mit der Sachbearbeiterin.', english: 'I remember the conversation with the case worker.', breakdown: 'Sich erinnern an.' }
      ],
      comparisons: [
        { concept: 'Two-part verb pattern', explanation: 'Reflexive verb + preposition means you must remember both the reflexive pronoun and the preposition.' }
      ],
      quickSummary: [
        'Reflexive pronoun stays required.',
        'Preposition controls the following case.',
        'Freuen auf = future.',
        'Freuen über = current/past reason.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Complete: Ich interessiere ___ für den Kurs.', answer: 'mich', explanation: 'Sich interessieren is reflexive.' }],
      fillInTheBlank: [{ sentence: 'Wir kümmern uns ___ die Rechnung.', answer: 'um', explanation: 'Sich kümmern um is fixed.' }],
      multipleChoice: [{ question: 'Which means "I am looking forward to the vacation"?', options: ['Ich freue mich über den Urlaub.', 'Ich freue mich auf den Urlaub.', 'Ich freue mir auf den Urlaub.'], correctIndex: 1, explanation: 'Future event uses freuen auf.' }],
      sentenceBuild: [{ prompt: 'Say: The customer complains about the service.', correctAnswer: 'Der Kunde beschwert sich über den Service.', explanation: 'Sich beschweren über + accusative.' }]
    },
    reviewCards: [
      { front: 'interested in', back: 'sich interessieren für + accusative' },
      { front: 'complain about', back: 'sich beschweren über + accusative' }
    ],
    relatedTopics: ['b1-verbs-with-prepositions-depth', 'b1-da-wo-compounds']
  }),
  createB1Topic({
    id: 'b1-zu-infinitive-expanded',
    category: 'Infinitive Clauses',
    title: 'zu + Infinitive Expanded',
    shortDescription: 'Use zu-infinitive clauses after common verbs, nouns, and adjectives.',
    whyItMatters: 'Zu-infinitive clauses make your German more flexible for goals, plans, feelings, and formal explanations.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-zu-infinitive-common', 'b1-scheinen-anfangen-aufhoeren-versuchen'],
    tags: ['infinitive clauses', 'zu infinitive'],
    lesson: {
      overview: 'B1 expands zu-infinitive use beyond a few common phrases.',
      coreRule: 'Use zu + infinitive after many verbs, adjectives, and nouns; do not use zu after modal verbs.',
      detailedExplanation: [
        'Common verbs: versuchen, vergessen, anfangen, aufhören, planen, hoffen.',
        'Common adjectives: wichtig, möglich, schwer, einfach, schön.',
        'Common nouns: Zeit, Lust, Möglichkeit, Plan, Angst.',
        'Separable infinitives place zu between prefix and verb: auszufüllen, anzurufen.',
        'A comma is often used before longer zu-infinitive clauses.'
      ],
      structurePatterns: [
        'Ich versuche, ... zu + infinitive.',
        'Es ist wichtig, ... zu + infinitive.',
        'Ich habe keine Zeit, ... zu + infinitive.',
        'Separable: anzurufen, auszufüllen'
      ],
      memoryTips: [
        'Modal verbs reject zu.',
        'Separable verbs hide zu in the middle.'
      ],
      commonMistakes: [
        { mistake: 'Adding zu after modal verbs.', whyWrong: 'Modals take a bare infinitive.', correctForm: 'Ich muss gehen.' },
        { mistake: 'Forgetting zu after versuchen.', whyWrong: 'Versuchen normally requires zu + infinitive.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: 'Putting zu before the separable prefix.', whyWrong: 'Zu goes between prefix and verb.', correctForm: 'das Formular auszufüllen' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'I try to speak German every day.', breakdown: 'Verb + zu.' },
        { german: 'Es ist wichtig, die Frist einzuhalten.', english: 'It is important to meet the deadline.', breakdown: 'Adjective + zu; separable einhalten.' },
        { german: 'Ich habe keine Zeit, den Antrag heute auszufüllen.', english: 'I have no time to fill out the application today.', breakdown: 'Noun phrase + zu.' },
        { german: 'Sie hat vergessen, die Rechnung zu bezahlen.', english: 'She forgot to pay the invoice.', breakdown: 'Vergessen + zu.' },
        { german: 'Wir planen, nächsten Monat umzuziehen.', english: 'We plan to move next month.', breakdown: 'Planen + zu; umziehen -> umzuziehen.' },
        { german: 'Es ist schwer, einen günstigen Termin zu finden.', english: 'It is hard to find a convenient appointment.', breakdown: 'Adjective phrase + zu.' }
      ],
      comparisons: [
        { concept: 'Bare infinitive vs zu-infinitive', explanation: 'Modals use bare infinitive; many other verbs and expressions need zu.' }
      ],
      quickSummary: [
        'Zu-infinitives follow many verbs, nouns, and adjectives.',
        'No zu after modal verbs.',
        'Separable verbs insert zu.',
        'Useful for B1 writing and explanations.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Does "Ich muss gehen" need zu?', answer: 'No', explanation: 'Modal verbs take a bare infinitive.' }],
      fillInTheBlank: [{ sentence: 'Ich versuche, pünktlich ___ kommen.', answer: 'zu', explanation: 'Versuchen uses zu + infinitive.' }],
      multipleChoice: [{ question: 'Choose the correct separable infinitive.', options: ['auszufüllen', 'zu ausfüllen', 'ausfüllen zu'], correctIndex: 0, explanation: 'Zu goes between prefix and verb.' }],
      sentenceBuild: [{ prompt: 'Say: It is important to meet the deadline.', correctAnswer: 'Es ist wichtig, die Frist einzuhalten.', explanation: 'Einhalten becomes einzuhalten.' }]
    },
    reviewCards: [
      { front: 'No zu after...', back: 'modal verbs' },
      { front: 'ausfüllen with zu', back: 'auszufüllen' }
    ],
    relatedTopics: ['b1-ohne-statt-um-zu', 'b1-infinitive-after-adjectives-nouns']
  }),
  createB1Topic({
    id: 'b1-ohne-statt-um-zu',
    category: 'Infinitive Clauses',
    title: 'um ... zu, ohne ... zu, statt ... zu',
    shortDescription: 'Express purpose, without doing, and instead of doing.',
    whyItMatters: 'These structures help you write compact explanations and contrast actions clearly.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-um-zu', 'b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'um zu', 'ohne zu', 'statt zu'],
    lesson: {
      overview: 'Infinitive connectors let you express purpose and contrast without a full subordinate clause.',
      coreRule: 'Use um...zu for purpose, ohne...zu for without doing, and statt...zu for instead of doing when the subject is the same.',
      detailedExplanation: [
        'Um...zu answers why/for what purpose: Ich lerne Deutsch, um Arbeit zu finden.',
        'Ohne...zu describes something not done: Er ging, ohne zu bezahlen.',
        'Statt...zu contrasts the expected action with the real one: Statt anzurufen, schrieb sie eine E-Mail.',
        'These structures normally require the same subject in both parts.',
        'With different subjects, use a full clause such as damit or ohne dass.'
      ],
      structurePatterns: [
        'um + object/details + zu + infinitive',
        'ohne + zu + infinitive',
        'statt + zu + infinitive',
        'separable: anzurufen, auszufüllen'
      ],
      memoryTips: [
        'Um = goal, ohne = missing action, statt = replacement action.',
        'Same subject is the key test.'
      ],
      commonMistakes: [
        { mistake: 'Using um...zu with different subjects.', whyWrong: 'Infinitive clauses usually need the same subject.', correctForm: 'Ich erkläre es, damit du es verstehst.' },
        { mistake: 'Forgetting zu after ohne/statt.', whyWrong: 'The structure requires zu + infinitive.', correctForm: 'ohne zu bezahlen' },
        { mistake: 'Putting zu before separable prefix.', whyWrong: 'Separable verbs place zu inside.', correctForm: 'statt anzurufen' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um bessere Chancen zu haben.', english: 'I am learning German to have better chances.', breakdown: 'Purpose.' },
        { german: 'Er ging aus dem Laden, ohne zu bezahlen.', english: 'He left the shop without paying.', breakdown: 'Without doing.' },
        { german: 'Statt anzurufen, schrieb sie eine E-Mail.', english: 'Instead of calling, she wrote an email.', breakdown: 'Instead of doing.' },
        { german: 'Wir sparen Geld, um später umzuziehen.', english: 'We are saving money to move later.', breakdown: 'Separable umziehen -> umzuziehen.' },
        { german: 'Sie unterschrieb den Vertrag, ohne ihn genau zu lesen.', english: 'She signed the contract without reading it carefully.', breakdown: 'Ohne...zu with object.' },
        { german: 'Statt den Termin abzusagen, kam er einfach nicht.', english: 'Instead of canceling the appointment, he simply did not come.', breakdown: 'Absagen -> abzusagen.' }
      ],
      comparisons: [
        { concept: 'Infinitive clause vs full clause', explanation: 'Same subject allows um/ohne/statt...zu. Different subjects require a full clause.' }
      ],
      quickSummary: [
        'Um...zu = in order to.',
        'Ohne...zu = without doing.',
        'Statt...zu = instead of doing.',
        'Usually same subject in both actions.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Which structure means "without doing"?', answer: 'ohne ... zu', explanation: 'Example: ohne zu bezahlen.' }],
      fillInTheBlank: [{ sentence: 'Er ging, ohne ___ bezahlen.', answer: 'zu', explanation: 'Ohne requires zu + infinitive.' }],
      multipleChoice: [{ question: 'Which sentence means "instead of calling"?', options: ['statt anzurufen', 'ohne anzurufen', 'um anzurufen'], correctIndex: 0, explanation: 'Statt...zu means instead of doing.' }],
      sentenceBuild: [{ prompt: 'Say: I learn German to find work.', correctAnswer: 'Ich lerne Deutsch, um Arbeit zu finden.', explanation: 'Um...zu expresses purpose.' }]
    },
    reviewCards: [
      { front: 'Purpose / without / instead', back: 'um...zu / ohne...zu / statt...zu' },
      { front: 'instead of calling', back: 'statt anzurufen' }
    ],
    relatedTopics: ['b1-damit-vs-umzu-advanced', 'b1-zu-infinitive-expanded']
  }),
  createB1Topic({
    id: 'b1-haben-sein-zu-infinitive',
    category: 'Infinitive Clauses',
    title: 'haben/sein + zu + Infinitive Intro',
    shortDescription: 'Recognize obligation and possibility in formal structures.',
    whyItMatters: 'These forms appear in instructions, formal texts, contracts, and official German.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-zu-infinitive-expanded', 'b1-passive-with-modals'],
    tags: ['zu infinitive', 'formal German', 'obligation'],
    lesson: {
      overview: 'Haben + zu and sein + zu are formal structures that often replace modal meanings.',
      coreRule: 'Haben + zu often means must/has to; sein + zu often means can be or must be in a passive-like way.',
      detailedExplanation: [
        'Ich habe die Rechnung zu bezahlen can mean I have to pay the invoice.',
        'Das Formular ist auszufüllen can mean the form must be filled out.',
        'Die Regel ist leicht zu verstehen means the rule can be understood easily.',
        'These structures are more formal than müssen/können.',
        'At B1, recognition is more important than frequent active use.'
      ],
      structurePatterns: [
        'subject + haben + object + zu + infinitive',
        'thing + sein + zu + infinitive',
        'leicht/schwer + zu + infinitive',
        'formal instruction: ist ... zu beachten'
      ],
      memoryTips: [
        'Haben zu often feels active obligation.',
        'Sein zu often feels passive or possible.'
      ],
      commonMistakes: [
        { mistake: 'Using these forms in every casual conversation.', whyWrong: 'They can sound formal or stiff.', correctForm: 'Ich muss die Rechnung bezahlen.' },
        { mistake: 'Forgetting zu.', whyWrong: 'The structure requires zu + infinitive.', correctForm: 'Das Formular ist auszufüllen.' },
        { mistake: 'Confusing sein zu with normal future/passive.', whyWrong: 'Sein zu expresses obligation or possibility.', correctForm: 'Die Regel ist leicht zu verstehen.' }
      ],
      examples: [
        { german: 'Ich habe die Rechnung bis Freitag zu bezahlen.', english: 'I have to pay the invoice by Friday.', breakdown: 'Formal obligation.' },
        { german: 'Das Formular ist vollständig auszufüllen.', english: 'The form must be filled out completely.', breakdown: 'Passive-like obligation.' },
        { german: 'Die Hinweise sind zu beachten.', english: 'The instructions must be observed.', breakdown: 'Formal instruction.' },
        { german: 'Die Regel ist leicht zu verstehen.', english: 'The rule is easy to understand.', breakdown: 'Possibility/ease.' },
        { german: 'Der Fehler ist schwer zu finden.', english: 'The error is hard to find.', breakdown: 'Difficulty.' },
        { german: 'Alle Unterlagen sind online hochzuladen.', english: 'All documents must be uploaded online.', breakdown: 'Formal passive-like instruction.' }
      ],
      comparisons: [
        { concept: 'Formal vs everyday modal', explanation: 'Das Formular ist auszufüllen is formal. Man muss das Formular ausfüllen is more everyday.' }
      ],
      quickSummary: [
        'Haben + zu often means must.',
        'Sein + zu often means must be/can be.',
        'Common in formal instructions.',
        'Recognize first, use carefully.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Does "Das Formular ist auszufüllen" sound formal or casual?', answer: 'formal', explanation: 'Sein + zu is common in formal instructions.' }],
      fillInTheBlank: [{ sentence: 'Die Hinweise sind ___ beachten.', answer: 'zu', explanation: 'Sein + zu + infinitive.' }],
      multipleChoice: [{ question: 'Which everyday sentence matches "Das Formular ist auszufüllen"?', options: ['Man muss das Formular ausfüllen.', 'Man hat das Formular ausgefüllt.', 'Das Formular füllt aus.'], correctIndex: 0, explanation: 'Sein + zu can express passive-like obligation.' }],
      sentenceBuild: [{ prompt: 'Say formally: The instructions must be observed.', correctAnswer: 'Die Hinweise sind zu beachten.', explanation: 'Sein + zu + infinitive.' }]
    },
    reviewCards: [
      { front: 'haben + zu meaning', back: 'often must/has to' },
      { front: 'sein + zu meaning', back: 'often must be/can be' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-damit-vs-umzu-advanced',
    category: 'Infinitive Clauses',
    title: 'damit vs um ... zu Advanced',
    shortDescription: 'Choose between full purpose clauses and compact infinitive clauses.',
    whyItMatters: 'This helps you explain goals in a precise and natural B1 way.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-ohne-statt-um-zu'],
    tags: ['purpose clauses', 'damit', 'um zu'],
    lesson: {
      overview: 'Both damit and um...zu express purpose, but the subject relationship decides the structure.',
      coreRule: 'Use um...zu when the subject is the same; use damit when the subjects are different or when you need a full finite clause.',
      detailedExplanation: [
        'Same subject: Ich lerne Deutsch, um eine Ausbildung zu machen.',
        'Different subject: Ich spreche langsam, damit Sie mich verstehen.',
        'Damit uses subordinate word order with the conjugated verb at the end.',
        'Um...zu has no conjugated verb in the infinitive clause.',
        'For formal writing, both structures are useful and common.'
      ],
      structurePatterns: [
        'same subject: um ... zu + infinitive',
        'different subject: damit + subject + rest + verb',
        'negative purpose: um ... nicht zu + infinitive',
        'formal: damit + modal at end'
      ],
      memoryTips: [
        'Same actor: um...zu.',
        'Different actor: damit.'
      ],
      commonMistakes: [
        { mistake: 'Using um...zu with different subjects.', whyWrong: 'Infinitive clauses do not have their own normal subject.', correctForm: 'Ich helfe dir, damit du fertig wirst.' },
        { mistake: 'Using damit without verb-final order.', whyWrong: 'Damit is subordinating.', correctForm: 'damit Sie alles verstehen' },
        { mistake: 'Putting nicht after the infinitive in um...zu.', whyWrong: 'Nicht usually comes before zu + infinitive phrase.', correctForm: 'um den Termin nicht zu verpassen' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um eine bessere Arbeit zu finden.', english: 'I am learning German to find a better job.', breakdown: 'Same subject.' },
        { german: 'Ich spreche langsam, damit alle mich verstehen.', english: 'I speak slowly so that everyone understands me.', breakdown: 'Different subjects.' },
        { german: 'Wir gehen früher los, um den Zug nicht zu verpassen.', english: 'We leave earlier so as not to miss the train.', breakdown: 'Negative purpose.' },
        { german: 'Ich schicke Ihnen die Datei, damit Sie sie prüfen können.', english: 'I send you the file so that you can check it.', breakdown: 'Different subjects with modal.' },
        { german: 'Sie spart Geld, um später umzuziehen.', english: 'She saves money to move later.', breakdown: 'Same subject with separable verb.' },
        { german: 'Ich schreibe es auf, damit ich es nicht vergesse.', english: 'I write it down so that I do not forget it.', breakdown: 'Full clause with subject.' }
      ],
      comparisons: [
        { concept: 'Subject test', explanation: 'Ask who does action 1 and who does action 2. Same = um...zu. Different = damit.' }
      ],
      quickSummary: [
        'Um...zu is compact and same-subject.',
        'Damit is a full subordinate clause.',
        'Damit can handle different subjects.',
        'Both express purpose.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Which structure handles different subjects?', answer: 'damit', explanation: 'Damit introduces a full clause with its own subject.' }],
      fillInTheBlank: [{ sentence: 'Ich erkläre es, ___ du es verstehst.', answer: 'damit', explanation: 'Different subjects: ich explain, du understand.' }],
      multipleChoice: [{ question: 'Choose the same-subject purpose clause.', options: ['um Arbeit zu finden', 'damit Arbeit findet', 'um ich Arbeit finde'], correctIndex: 0, explanation: 'Um...zu works when the subject is the same.' }],
      sentenceBuild: [{ prompt: 'Say: I leave earlier so as not to miss the train.', correctAnswer: 'Ich gehe früher los, um den Zug nicht zu verpassen.', explanation: 'Use um...nicht zu for negative purpose.' }]
    },
    reviewCards: [
      { front: 'Same subject purpose', back: 'um ... zu' },
      { front: 'Different subject purpose', back: 'damit + verb at end' }
    ],
    relatedTopics: ['b1-ohne-statt-um-zu', 'b1-obwohl-damit-sodass']
  }),
  createB1Topic({
    id: 'b1-infinitive-after-adjectives-nouns',
    category: 'Infinitive Clauses',
    title: 'Infinitive Clauses after Adjectives and Nouns',
    shortDescription: 'Use phrases like Es ist wichtig, keine Zeit haben, and die Möglichkeit haben.',
    whyItMatters: 'These structures are very useful for formal emails, opinions, and planning.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'adjectives', 'nouns'],
    lesson: {
      overview: 'Many adjectives and nouns can introduce a zu-infinitive clause.',
      coreRule: 'Use zu + infinitive after adjective phrases like es ist wichtig/schwer/möglich and noun phrases like Zeit, Lust, Möglichkeit, Plan.',
      detailedExplanation: [
        'Adjective frame: Es ist wichtig, pünktlich zu sein.',
        'Noun frame: Ich habe keine Zeit, heute anzurufen.',
        'Possibility frame: Ich habe die Möglichkeit, online zu bezahlen.',
        'Plan frame: Unser Plan ist, nächstes Jahr umzuziehen.',
        'Long zu-infinitive clauses are often separated by a comma.'
      ],
      structurePatterns: [
        'Es ist + adjective, ... zu + infinitive.',
        'Ich habe keine Zeit, ... zu + infinitive.',
        'die Möglichkeit haben, ... zu + infinitive',
        'der Plan ist, ... zu + infinitive'
      ],
      memoryTips: [
        'Adjective/noun gives the frame; zu-infinitive gives the action.',
        'Use commas to keep long written sentences readable.'
      ],
      commonMistakes: [
        { mistake: 'Forgetting zu after wichtig.', whyWrong: 'The adjective phrase introduces a zu-infinitive.', correctForm: 'Es ist wichtig, pünktlich zu sein.' },
        { mistake: 'Using a conjugated verb after keine Zeit.', whyWrong: 'The pattern uses zu + infinitive.', correctForm: 'Ich habe keine Zeit, anzurufen.' },
        { mistake: 'Putting zu before a separable prefix.', whyWrong: 'Zu goes inside separable verbs.', correctForm: 'den Antrag auszufüllen' }
      ],
      examples: [
        { german: 'Es ist wichtig, den Antrag rechtzeitig abzugeben.', english: 'It is important to submit the application on time.', breakdown: 'Adjective + zu.' },
        { german: 'Es ist schwer, eine günstige Wohnung zu finden.', english: 'It is hard to find an affordable apartment.', breakdown: 'Adjective phrase.' },
        { german: 'Ich habe keine Zeit, heute beim Amt anzurufen.', english: 'I have no time to call the office today.', breakdown: 'Noun phrase + zu.' },
        { german: 'Wir haben die Möglichkeit, online zu bezahlen.', english: 'We have the possibility to pay online.', breakdown: 'Möglichkeit + zu.' },
        { german: 'Mein Plan ist, im Herbst eine Ausbildung zu beginnen.', english: 'My plan is to start vocational training in autumn.', breakdown: 'Plan + zu.' },
        { german: 'Es ist schön, von Ihnen zu hören.', english: 'It is nice to hear from you.', breakdown: 'Common email phrase.' }
      ],
      comparisons: [
        { concept: 'Full dass clause vs zu-infinitive', explanation: 'When the subject is general or the same, zu-infinitive is often shorter than a dass clause.' }
      ],
      quickSummary: [
        'Adjectives like wichtig/schwer/möglich often take zu-infinitive.',
        'Nouns like Zeit/Möglichkeit/Plan can take zu-infinitive.',
        'Separable verbs insert zu.',
        'Useful for formal writing.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Complete: Es ist wichtig, pünktlich ___ sein.', answer: 'zu', explanation: 'Adjective phrases often use zu + infinitive.' }],
      fillInTheBlank: [{ sentence: 'Ich habe keine Zeit, dich ___. (anrufen)', answer: 'anzurufen', explanation: 'Anrufen becomes anzurufen.' }],
      multipleChoice: [{ question: 'Choose the correct phrase.', options: ['Es ist wichtig, pünktlich zu sein.', 'Es ist wichtig, pünktlich sein.', 'Es ist wichtig, bist pünktlich.'], correctIndex: 0, explanation: 'Use zu + infinitive.' }],
      sentenceBuild: [{ prompt: 'Say: It is hard to find an apartment.', correctAnswer: 'Es ist schwer, eine Wohnung zu finden.', explanation: 'Es ist schwer + zu-infinitive.' }]
    },
    reviewCards: [
      { front: 'It is important to...', back: 'Es ist wichtig, ... zu ...' },
      { front: 'No time to call', back: 'keine Zeit, anzurufen' }
    ],
    relatedTopics: ['b1-zu-infinitive-expanded', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-sentence-brackets-advanced',
    category: 'Word Order',
    title: 'Sentence Brackets Advanced',
    shortDescription: 'Handle longer brackets with modals, Perfekt, passive, separable verbs, and zu-infinitives.',
    whyItMatters: 'B1 sentences often delay the key verb information until the end.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-sentence-brackets', 'b1-passive-with-modals'],
    tags: ['word order', 'sentence brackets', 'verb-final'],
    lesson: {
      overview: 'German sentence brackets become longer at B1 because several verb systems can combine.',
      coreRule: 'The conjugated verb opens the bracket; infinitives, participles, prefixes, passive werden, or zu-infinitives close it.',
      detailedExplanation: [
        'Modal bracket: Ich muss die Unterlagen morgen hochladen.',
        'Perfekt bracket: Ich habe die Unterlagen gestern hochgeladen.',
        'Passive modal bracket: Die Unterlagen müssen morgen hochgeladen werden.',
        'Separable verbs may close the bracket with a prefix: Ich lade die Datei hoch.',
        'Zu-infinitive clauses create their own mini bracket: den Antrag auszufüllen.'
      ],
      structurePatterns: [
        'modal + ... + infinitive',
        'haben/sein + ... + participle',
        'modal + ... + participle + werden',
        'separable verb + ... + prefix',
        'zu-infinitive at clause end'
      ],
      memoryTips: [
        'Wait for the ending before deciding the full action.',
        'Long official sentences often hide the action at the end.'
      ],
      commonMistakes: [
        { mistake: 'Ending the sentence before the final verb piece.', whyWrong: 'The bracket is incomplete.', correctForm: 'Die Unterlagen müssen hochgeladen werden.' },
        { mistake: 'Putting passive werden too early after a modal.', whyWrong: 'Werden closes the passive modal bracket.', correctForm: 'Das muss bezahlt werden.' },
        { mistake: 'Forgetting separable prefixes in long sentences.', whyWrong: 'The prefix carries meaning.', correctForm: 'Ich fülle den Antrag morgen aus.' }
      ],
      examples: [
        { german: 'Ich muss die Unterlagen bis Freitag hochladen.', english: 'I have to upload the documents by Friday.', breakdown: 'Modal bracket.' },
        { german: 'Ich habe die Unterlagen gestern hochgeladen.', english: 'I uploaded the documents yesterday.', breakdown: 'Perfekt bracket.' },
        { german: 'Die Unterlagen müssen bis Freitag hochgeladen werden.', english: 'The documents must be uploaded by Friday.', breakdown: 'Passive modal bracket.' },
        { german: 'Ich fülle den Antrag nach der Arbeit aus.', english: 'I fill out the application after work.', breakdown: 'Separable prefix closes bracket.' },
        { german: 'Es ist wichtig, den Antrag vollständig auszufüllen.', english: 'It is important to fill out the application completely.', breakdown: 'Zu-infinitive bracket.' },
        { german: 'Der Antrag ist gestern geprüft worden.', english: 'The application was checked yesterday.', breakdown: 'Passive Perfekt bracket.' }
      ],
      comparisons: [
        { concept: 'Bracket length', explanation: 'A2 brackets are often short. B1 brackets can include more objects, times, reasons, and passive pieces.' }
      ],
      quickSummary: [
        'Conjugated verb opens the bracket.',
        'Final verb piece closes it.',
        'Modal, Perfekt, passive, separable, and zu-infinitive structures all create brackets.',
        'Read to the end before translating.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What closes the bracket in "Das muss bezahlt werden"?', answer: 'werden', explanation: 'Passive with modal ends with werden.' }],
      fillInTheBlank: [{ sentence: 'Die Unterlagen müssen hochgeladen ___.', answer: 'werden', explanation: 'Modal passive requires werden at the end.' }],
      multipleChoice: [{ question: 'Which sentence has a complete passive modal bracket?', options: ['Das Formular muss ausgefüllt.', 'Das Formular muss ausgefüllt werden.', 'Das Formular werden muss ausgefüllt.'], correctIndex: 1, explanation: 'Muss opens, werden closes.' }],
      sentenceBuild: [{ prompt: 'Say: I filled out the application yesterday.', correctAnswer: 'Ich habe den Antrag gestern ausgefüllt.', explanation: 'Habe opens the Perfekt bracket; ausgefüllt closes it.' }]
    },
    reviewCards: [
      { front: 'Passive modal bracket', back: 'muss ... bezahlt werden' },
      { front: 'Perfekt bracket', back: 'habe ... bezahlt' }
    ],
    relatedTopics: ['b1-subordinate-modal-perfect-order', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-nicht-position-advanced',
    category: 'Word Order',
    title: 'Position of nicht at B1',
    shortDescription: 'Place nicht with sentence brackets, prepositional phrases, adjectives, and specific contrasts.',
    whyItMatters: 'Correct nicht placement prevents misunderstandings in longer B1 sentences.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-nicht-position', 'b1-sentence-brackets-advanced'],
    tags: ['negation', 'nicht', 'word order'],
    lesson: {
      overview: 'Nicht usually stands before what it negates, but longer sentences make that choice more meaningful.',
      coreRule: 'Place nicht before the specific element you negate; when negating the whole verb idea, it often stands before the final verb piece or near the end.',
      detailedExplanation: [
        'Before adjectives: Das ist nicht möglich.',
        'Before prepositional phrases: Ich fahre nicht mit dem Auto.',
        'Before final infinitive/participle: Ich kann nicht kommen. Ich habe nicht bezahlt.',
        'After definite objects when negating the whole action: Ich kenne den Mitarbeiter nicht.',
        'Move nicht earlier to create contrast: Ich fahre nicht morgen, sondern am Freitag.'
      ],
      structurePatterns: [
        'nicht + adjective',
        'nicht + prepositional phrase',
        'nicht + final verb piece',
        'definite object + nicht',
        'nicht X, sondern Y'
      ],
      memoryTips: [
        'Nicht is a spotlight: it shines on the thing after it.',
        'For final verb pieces, nicht often stands right before the ending action.'
      ],
      commonMistakes: [
        { mistake: 'Putting nicht before the conjugated verb in normal statements.', whyWrong: 'German usually keeps the conjugated verb in position 2.', correctForm: 'Ich komme nicht.' },
        { mistake: 'Negating a noun with nicht instead of kein.', whyWrong: 'Use kein for no/not a noun.', correctForm: 'Ich habe keine Zeit.' },
        { mistake: 'Placing nicht so late that the contrast changes.', whyWrong: 'Nicht placement changes meaning.', correctForm: 'Ich fahre nicht morgen, sondern am Freitag.' }
      ],
      examples: [
        { german: 'Ich kann morgen leider nicht kommen.', english: 'Unfortunately I cannot come tomorrow.', breakdown: 'Nicht before infinitive.' },
        { german: 'Die Rechnung wurde noch nicht bezahlt.', english: 'The invoice has not been paid yet.', breakdown: 'Nicht before participle.' },
        { german: 'Ich fahre nicht mit dem Auto, sondern mit der Bahn.', english: 'I am not going by car, but by train.', breakdown: 'Negating prepositional phrase.' },
        { german: 'Das ist nicht möglich.', english: 'That is not possible.', breakdown: 'Nicht before adjective.' },
        { german: 'Ich kenne den neuen Mitarbeiter nicht.', english: 'I do not know the new employee.', breakdown: 'After definite object.' },
        { german: 'Wir treffen uns nicht heute, sondern morgen.', english: 'We are not meeting today, but tomorrow.', breakdown: 'Specific contrast.' }
      ],
      comparisons: [
        { concept: 'Whole sentence vs specific contrast', explanation: 'Nicht near the end often negates the action; nicht before a phrase creates a specific contrast.' }
      ],
      quickSummary: [
        'Nicht usually stands before what it negates.',
        'With final verb pieces, put nicht before the final piece.',
        'Use kein for nouns.',
        'Nicht placement can change contrast.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Where does nicht go in "Ich kann ___ kommen"?', answer: 'before kommen', explanation: 'Nicht stands before the final infinitive.' }],
      fillInTheBlank: [{ sentence: 'Ich kann heute leider ___ kommen.', answer: 'nicht', explanation: 'Nicht before the infinitive.' }],
      multipleChoice: [{ question: 'Which sentence negates the transport method?', options: ['Ich fahre nicht mit dem Auto.', 'Ich fahre mit dem Auto nicht.', 'Nicht ich fahre mit dem Auto.'], correctIndex: 0, explanation: 'Nicht before the prepositional phrase negates that method.' }],
      sentenceBuild: [{ prompt: 'Say: We are not meeting today, but tomorrow.', correctAnswer: 'Wir treffen uns nicht heute, sondern morgen.', explanation: 'Nicht before heute creates the contrast.' }]
    },
    reviewCards: [
      { front: 'nicht with modal', back: 'Ich kann nicht kommen.' },
      { front: 'not by car but by train', back: 'nicht mit dem Auto, sondern mit der Bahn' }
    ],
    relatedTopics: ['b1-pronoun-position-multiple-objects', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-pronoun-position-multiple-objects',
    category: 'Word Order',
    title: 'Pronoun Position and Multiple Objects',
    shortDescription: 'Place pronouns before nouns and handle accusative/dative object order.',
    whyItMatters: 'Object order becomes important when you explain, send, give, or show things in real conversations.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-object-pronouns-review', 'b1-a2-cases-longer-sentences'],
    tags: ['word order', 'pronouns', 'objects'],
    lesson: {
      overview: 'German object order changes when nouns become pronouns.',
      coreRule: 'With two noun objects, dative person often comes before accusative thing; with two pronouns, accusative often comes before dative.',
      detailedExplanation: [
        'Two nouns: Ich gebe dem Kollegen die Datei.',
        'Pronoun + noun: Ich gebe ihm die Datei. Pronouns usually come before noun objects.',
        'Two pronouns: Ich gebe sie ihm. Accusative pronoun often comes before dative pronoun.',
        'Time usually comes before objects if it is short and important: Ich gebe ihm morgen die Datei.',
        'Do not separate tiny pronouns too far from the verb.'
      ],
      structurePatterns: [
        'dative noun + accusative noun',
        'dative pronoun + accusative noun',
        'accusative pronoun + dative pronoun',
        'verb + pronouns + time/details'
      ],
      memoryTips: [
        'Pronouns like to move left.',
        'Two pronouns: accusative before dative is the key B1 rule.'
      ],
      commonMistakes: [
        { mistake: 'Saying "Ich gebe ihm sie".', whyWrong: 'With two pronouns, accusative usually comes before dative.', correctForm: 'Ich gebe sie ihm.' },
        { mistake: 'Putting a noun before a short pronoun unnecessarily.', whyWrong: 'Pronouns usually come before noun objects.', correctForm: 'Ich schicke ihm die Datei.' },
        { mistake: 'Forgetting case when changing nouns to pronouns.', whyWrong: 'Pronouns must keep the original case.', correctForm: 'den Vertrag -> ihn; dem Chef -> ihm' }
      ],
      examples: [
        { german: 'Ich gebe dem Kollegen die Datei.', english: 'I give the colleague the file.', breakdown: 'Two nouns: dative before accusative.' },
        { german: 'Ich gebe ihm die Datei.', english: 'I give him the file.', breakdown: 'Dative pronoun before noun object.' },
        { german: 'Ich gebe sie ihm.', english: 'I give it/her to him.', breakdown: 'Two pronouns: accusative before dative.' },
        { german: 'Kannst du mir den Link schicken?', english: 'Can you send me the link?', breakdown: 'Dative pronoun before accusative noun.' },
        { german: 'Kannst du ihn mir schicken?', english: 'Can you send it to me?', breakdown: 'Accusative pronoun before dative pronoun.' },
        { german: 'Sie erklärt es uns morgen.', english: 'She will explain it to us tomorrow.', breakdown: 'Two pronouns before time.' }
      ],
      comparisons: [
        { concept: 'Nouns vs pronouns', explanation: 'Noun order and pronoun order are not identical. Pronouns tend to come earlier.' }
      ],
      quickSummary: [
        'Two noun objects: often dative person before accusative thing.',
        'Pronoun before noun.',
        'Two pronouns: accusative before dative.',
        'Keep case when replacing nouns with pronouns.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Replace "dem Chef die Datei" with two pronouns.', answer: 'sie ihm', explanation: 'Die Datei -> sie; dem Chef -> ihm; accusative before dative.' }],
      fillInTheBlank: [{ sentence: 'Ich gebe ___ ___. (the file to him = sie/ihm)', answer: 'sie ihm', explanation: 'Two pronouns: accusative before dative.' }],
      multipleChoice: [{ question: 'Choose the correct two-pronoun order.', options: ['Ich gebe ihm sie.', 'Ich gebe sie ihm.', 'Ich sie gebe ihm.'], correctIndex: 1, explanation: 'Accusative pronoun before dative pronoun.' }],
      sentenceBuild: [{ prompt: 'Say: Can you send it to me?', correctAnswer: 'Kannst du ihn mir schicken?', explanation: 'Ihn accusative before mir dative.' }]
    },
    reviewCards: [
      { front: 'Two pronouns order', back: 'accusative before dative: Ich gebe sie ihm.' },
      { front: 'Pronoun + noun object', back: 'Ich gebe ihm die Datei.' }
    ],
    relatedTopics: ['b1-a2-cases-longer-sentences', 'b1-pronoun-reference-clarity']
  }),
  createB1Topic({
    id: 'b1-tekamolo-deeper',
    category: 'Word Order',
    title: 'TeKaMoLo Deeper',
    shortDescription: 'Organize time, cause, manner, and place in longer sentences.',
    whyItMatters: 'Natural adverb order helps your B1 sentences sound clearer and less translated from English.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-tmp-word-order', 'b1-sentence-brackets-advanced'],
    tags: ['word order', 'tekamolo', 'adverbs'],
    lesson: {
      overview: 'TeKaMoLo is a helpful guideline for ordering details: temporal, causal, modal, local.',
      coreRule: 'A common neutral order is time, cause, manner, place; context and emphasis can move elements.',
      detailedExplanation: [
        'Temporal: when? heute, morgen, am Montag.',
        'Causal: why? wegen des Streiks, aus diesem Grund.',
        'Modal: how? mit dem Bus, schnell, online.',
        'Local: where/to where? im Büro, nach Berlin.',
        'This is a guideline, not a prison. German can move elements for emphasis while keeping V2 and brackets.'
      ],
      structurePatterns: [
        'Ich fahre morgen wegen des Streiks mit dem Bus zur Arbeit.',
        'Heute arbeite ich wegen des Termins online von zu Hause.',
        'Wir schicken die Unterlagen morgen aus Sicherheitsgründen per Post ans Amt.',
        'Time before place is a strong beginner-friendly rule.'
      ],
      memoryTips: [
        'TeKaMoLo: when, why, how, where.',
        'Use it when you do not know what order sounds natural.'
      ],
      commonMistakes: [
        { mistake: 'Always copying English adverb order.', whyWrong: 'German often places time before place.', correctForm: 'Ich fahre morgen nach Berlin.' },
        { mistake: 'Putting all details before the verb.', whyWrong: 'V2 allows only one first-position element in normal main clauses.', correctForm: 'Morgen fahre ich wegen des Streiks mit dem Bus.' },
        { mistake: 'Treating TeKaMoLo as absolute.', whyWrong: 'Emphasis and short pronouns can change order.', correctForm: 'Use it as a neutral guideline.' }
      ],
      examples: [
        { german: 'Ich fahre morgen mit dem Zug nach Hamburg.', english: 'I am going to Hamburg by train tomorrow.', breakdown: 'Time, manner, place.' },
        { german: 'Wir arbeiten heute wegen der Baustelle von zu Hause.', english: 'We are working from home today because of the construction site.', breakdown: 'Time, cause, place.' },
        { german: 'Sie schickt die Dokumente morgen per E-Mail ans Amt.', english: 'She sends the documents to the office by email tomorrow.', breakdown: 'Time, manner, direction.' },
        { german: 'Er wartet seit einer Stunde nervös im Wartezimmer.', english: 'He has been waiting nervously in the waiting room for an hour.', breakdown: 'Time duration, manner, place.' },
        { german: 'Heute gehe ich wegen des Termins früher nach Hause.', english: 'Today I am going home earlier because of the appointment.', breakdown: 'Fronted time, cause, manner, place.' },
        { german: 'Wir haben gestern aus Versehen die falsche Datei hochgeladen.', english: 'Yesterday we accidentally uploaded the wrong file.', breakdown: 'Time, cause/manner, object, final verb.' }
      ],
      comparisons: [
        { concept: 'Guideline vs rule', explanation: 'V2 is a hard rule. TeKaMoLo is a natural-order guideline.' }
      ],
      quickSummary: [
        'TeKaMoLo = time, cause, manner, place.',
        'It helps with neutral detail order.',
        'V2 and sentence brackets still matter more.',
        'Emphasis can change the order.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'What does TeKaMoLo stand for?', answer: 'Temporal, causal, modal, local', explanation: 'When, why, how, where.' }],
      fillInTheBlank: [{ sentence: 'Ich fahre ___ mit dem Zug nach Berlin. (tomorrow)', answer: 'morgen', explanation: 'Time normally comes before manner and place.' }],
      multipleChoice: [{ question: 'Which order is most neutral?', options: ['Ich fahre nach Berlin morgen mit dem Zug.', 'Ich fahre morgen mit dem Zug nach Berlin.', 'Ich morgen fahre nach Berlin mit dem Zug.'], correctIndex: 1, explanation: 'Time, manner, place works naturally.' }],
      sentenceBuild: [{ prompt: 'Say: I am going to work tomorrow by bus.', correctAnswer: 'Ich fahre morgen mit dem Bus zur Arbeit.', explanation: 'Time, manner, place/direction.' }]
    },
    reviewCards: [
      { front: 'TeKaMoLo', back: 'Temporal, causal, modal, local' },
      { front: 'Neutral: tomorrow by train to Berlin', back: 'morgen mit dem Zug nach Berlin' }
    ],
    relatedTopics: ['b1-sentence-brackets-advanced', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-subordinate-modal-perfect-order',
    category: 'Word Order',
    title: 'Subordinate Clause Order with Modal and Perfect',
    shortDescription: 'Handle verb-final structures when clauses contain modals, Perfekt, passive, or double infinitives.',
    whyItMatters: 'This is where many B1 sentences break, especially in emails and explanations.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-a2-subordinate-clause-review', 'b1-sentence-brackets-advanced', 'b1-double-infinitive-basics'],
    tags: ['subordinate clauses', 'word order', 'verb-final'],
    lesson: {
      overview: 'Subordinate clauses send conjugated verbs to the end, but complex verb groups need careful ordering.',
      coreRule: 'In normal subordinate clauses, the conjugated helper/modal goes to the end; with double infinitives, special helper placement can appear.',
      detailedExplanation: [
        'Simple: ..., weil ich krank bin.',
        'Perfekt: ..., weil ich den Termin verpasst habe.',
        'Modal: ..., weil ich länger warten musste.',
        'Passive modal: ..., weil das Formular ausgefüllt werden muss.',
        'Double infinitive forms may place haben before the two infinitives in subordinate clauses: ..., weil ich habe arbeiten müssen. At B1, recognition is enough.'
      ],
      structurePatterns: [
        'weil + subject + object + participle + helper',
        'weil + subject + object + infinitive + modal',
        'weil + subject + participle + werden + modal',
        'weil + subject + haben + infinitive + modal infinitive'
      ],
      memoryTips: [
        'Subordinate clauses stack verbs at the end.',
        'Identify the whole verb group before judging the sentence.'
      ],
      commonMistakes: [
        { mistake: 'Using main-clause order after weil.', whyWrong: 'Weil requires verb-final order.', correctForm: 'weil ich den Termin verpasst habe' },
        { mistake: 'Putting the modal too early in a normal subordinate clause.', whyWrong: 'The conjugated modal usually closes the clause.', correctForm: 'weil ich arbeiten musste' },
        { mistake: 'Forgetting passive werden before modal in subordinate clauses.', whyWrong: 'Passive modal still needs werden.', correctForm: 'weil das Formular geprüft werden muss' }
      ],
      examples: [
        { german: 'Ich kam zu spät, weil ich den Zug verpasst habe.', english: 'I arrived late because I missed the train.', breakdown: 'Perfekt helper at end.' },
        { german: 'Sie blieb zu Hause, weil sie arbeiten musste.', english: 'She stayed home because she had to work.', breakdown: 'Modal at end.' },
        { german: 'Ich bin unsicher, ob das Formular neu ausgefüllt werden muss.', english: 'I am unsure whether the form has to be filled out again.', breakdown: 'Passive modal at end.' },
        { german: 'Er sagt, dass er die Rechnung schon bezahlt hat.', english: 'He says that he already paid the invoice.', breakdown: 'Perfekt in dass clause.' },
        { german: 'Ich weiß nicht, ob ich hätte früher anrufen sollen.', english: 'I do not know whether I should have called earlier.', breakdown: 'Recognition of complex modal perfect.' },
        { german: 'Sie erklärte, dass sie habe lange warten müssen.', english: 'She explained that she had to wait a long time.', breakdown: 'Double infinitive recognition.' }
      ],
      comparisons: [
        { concept: 'Simple vs complex verb-final', explanation: 'Simple subordinate clauses end with one verb. B1 clauses can end with a cluster of two or three verb pieces.' }
      ],
      quickSummary: [
        'Subordinate clauses push verbs to the end.',
        'Perfekt helper usually closes the clause.',
        'Modal often closes the clause after the infinitive.',
        'Passive modal ends with werden + modal.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Correct: "weil ich habe den Zug verpasst"', answer: 'weil ich den Zug verpasst habe', explanation: 'Perfekt helper goes to the end.' }],
      fillInTheBlank: [{ sentence: '..., weil ich arbeiten ___. (musste/müssen)', answer: 'musste', explanation: 'The conjugated modal closes the subordinate clause.' }],
      multipleChoice: [{ question: 'Which clause is correct?', options: ['weil das Formular muss ausgefüllt werden', 'weil das Formular ausgefüllt werden muss', 'weil muss das Formular ausgefüllt werden'], correctIndex: 1, explanation: 'Passive modal verb group goes to the end.' }],
      sentenceBuild: [{ prompt: 'Say: because I missed the train', correctAnswer: 'weil ich den Zug verpasst habe', explanation: 'Participle before helper at the end.' }]
    },
    reviewCards: [
      { front: 'Perfekt subordinate order', back: '..., weil ich bezahlt habe.' },
      { front: 'Passive modal subordinate order', back: '..., weil es bezahlt werden muss.' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-connector-effects',
    category: 'Word Order',
    title: 'Connector Effects on Word Order',
    shortDescription: 'Compare coordinating, subordinating, and adverbial connectors.',
    whyItMatters: 'Choosing a connector also means choosing the correct word order.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-coordinate-connectors', 'a2-adverbial-connectors', 'b1-a2-subordinate-clause-review'],
    tags: ['connectors', 'word order', 'sentence structure'],
    lesson: {
      overview: 'German connectors fall into groups. Each group affects word order differently.',
      coreRule: 'Coordinating connectors keep main-clause order, subordinating connectors send the verb to the end, and adverbial connectors take position 1 and cause inversion.',
      detailedExplanation: [
        'Coordinating connectors: und, aber, oder, denn, sondern. They do not move the verb to the end.',
        'Subordinating connectors: weil, dass, wenn, obwohl, damit, nachdem. They send the conjugated verb to the end.',
        'Adverbial connectors: deshalb, trotzdem, danach, außerdem, allerdings. They usually take position 1 and cause inversion.',
        'The meaning may be similar but the grammar changes: denn vs weil; aber vs trotzdem.',
        'B1 writing improves quickly when connector word order is stable.'
      ],
      structurePatterns: [
        '..., denn ich bin krank.',
        '..., weil ich krank bin.',
        'Trotzdem gehe ich zur Arbeit.',
        'Ich bin krank, aber ich gehe zur Arbeit.'
      ],
      memoryTips: [
        'Connector choice is also word-order choice.',
        'Learn connectors in grammar families.'
      ],
      commonMistakes: [
        { mistake: 'Using verb-final order after denn.', whyWrong: 'Denn is coordinating.', correctForm: '..., denn ich bin krank.' },
        { mistake: 'Using main-clause order after weil.', whyWrong: 'Weil is subordinating.', correctForm: '..., weil ich krank bin.' },
        { mistake: 'Using no inversion after trotzdem.', whyWrong: 'Trotzdem is an adverbial connector.', correctForm: 'Trotzdem gehe ich.' }
      ],
      examples: [
        { german: 'Ich bleibe zu Hause, denn ich bin krank.', english: 'I am staying home because I am sick.', breakdown: 'Denn keeps main-clause order.' },
        { german: 'Ich bleibe zu Hause, weil ich krank bin.', english: 'I am staying home because I am sick.', breakdown: 'Weil sends verb to end.' },
        { german: 'Ich bin krank, aber ich gehe zur Arbeit.', english: 'I am sick, but I am going to work.', breakdown: 'Aber keeps main-clause order.' },
        { german: 'Ich bin krank. Trotzdem gehe ich zur Arbeit.', english: 'I am sick. Nevertheless, I am going to work.', breakdown: 'Trotzdem causes inversion.' },
        { german: 'Der Zug fiel aus. Deshalb kam ich zu spät.', english: 'The train was canceled. Therefore I arrived late.', breakdown: 'Deshalb causes inversion.' },
        { german: 'Nachdem ich angerufen hatte, bekam ich einen neuen Termin.', english: 'After I had called, I got a new appointment.', breakdown: 'Nachdem sends verb to end.' }
      ],
      comparisons: [
        { concept: 'Same logic, different grammar', explanation: 'Denn and weil both give reasons, but their word order differs.' }
      ],
      quickSummary: [
        'Coordinating connectors keep main-clause order.',
        'Subordinating connectors send the verb to the end.',
        'Adverbial connectors cause inversion.',
        'Meaning and grammar must be learned together.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Which connector sends the verb to the end: denn or weil?', answer: 'weil', explanation: 'Weil is subordinating.' }],
      fillInTheBlank: [{ sentence: 'Ich bin krank. Trotzdem ___ ich zur Arbeit. (gehen)', answer: 'gehe', explanation: 'Trotzdem causes inversion.' }],
      multipleChoice: [{ question: 'Which sentence is correct?', options: ['Ich bleibe, denn ich krank bin.', 'Ich bleibe, weil ich krank bin.', 'Ich bleibe, weil bin ich krank.'], correctIndex: 1, explanation: 'Weil sends bin to the end.' }],
      sentenceBuild: [{ prompt: 'Say: I am sick, therefore I stay home.', correctAnswer: 'Ich bin krank, deshalb bleibe ich zu Hause.', explanation: 'Deshalb causes inversion.' }]
    },
    reviewCards: [
      { front: 'Denn vs weil word order', back: 'denn ich bin / weil ich bin? -> weil ich krank bin' },
      { front: 'Trotzdem word order', back: 'Trotzdem gehe ich...' }
    ],
    relatedTopics: ['b1-connectors-consequence-contrast', 'b1-subordinate-modal-perfect-order']
  })
];
