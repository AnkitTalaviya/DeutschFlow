import { GrammarTopic } from '../../../types/grammar';
import { createA2Topic } from './a2GrammarHelpers';

export const a2GrammarPart3: GrammarTopic[] = [
  createA2Topic({
    id: 'a2-possessive-determiners-fuller',
    category: 'Pronouns',
    title: 'Possessive Determiners in Everyday Use',
    shortDescription: 'Talk about your documents, family, home, work, and plans with mein/dein/sein/ihr.',
    whyItMatters: 'Possessives are practical for nearly every real-life conversation in Germany.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-possessives-cases'],
    tags: ['possessives', 'determiners', 'pronouns'],
    lesson: {
      overview: 'Possessive determiners show ownership, relationship, or association. They change like ein-words.',
      coreRule: 'Choose the possessor first, then add endings based on the noun’s gender, number, and case.',
      detailedExplanation: [
        'Mein means my, dein means your informal, sein means his/its, ihr means her/their, unser means our, euer means your plural, Ihr means your formal.',
        'The ending agrees with the thing owned, not the owner. Meine Mutter is feminine because Mutter is feminine, not because the owner is female.',
        'Sein and ihr can be confusing: sein Vater = his father; ihr Vater = her/their father.',
        'In formal speech, Ihr is capitalized: Ihr Name, Ihre Adresse, Ihren Pass.',
        'Euer changes to eure/eurem/eueren forms in use: eure Wohnung, mit eurem Auto.'
      ],
      structurePatterns: [
        'mein Pass, meine Karte, mein Handy, meine Dokumente',
        'deinen Termin, mit deinem Termin',
        'Ihre Adresse, Ihren Namen',
        'eure Wohnung, euer Auto'
      ],
      memoryTips: [
        'The ending follows the owned noun, not the owner.',
        'Capital Ihr belongs to formal you.'
      ],
      commonMistakes: [
        {
          mistake: 'Choosing endings based on the person who owns the thing.',
          whyWrong: 'German endings agree with the noun after the possessive.',
          correctForm: 'Seine Mutter, seine Tasche, sein Handy.'
        },
        {
          mistake: 'Forgetting capitalization in formal Ihr.',
          whyWrong: 'Formal you is capitalized.',
          correctForm: 'Wie ist Ihre Adresse?'
        },
        {
          mistake: 'Saying "euer Wohnung".',
          whyWrong: 'Wohnung is feminine, so euer becomes eure.',
          correctForm: 'eure Wohnung'
        }
      ],
      examples: [
        { german: 'Ich habe meinen Pass vergessen.', english: 'I forgot my passport.', breakdown: 'Pass is masculine accusative: meinen.' },
        { german: 'Wie ist Ihre Adresse?', english: 'What is your address?', breakdown: 'formal possessive: Ihre.' },
        { german: 'Unsere Wohnung ist im dritten Stock.', english: 'Our apartment is on the third floor.', breakdown: 'Wohnung feminine: unsere.' },
        { german: 'Er sucht seine Krankenkarte.', english: 'He is looking for his health insurance card.', breakdown: 'Karte feminine: seine.' },
        { german: 'Sie spricht mit ihrem Chef.', english: 'She is speaking with her boss.', breakdown: 'mit + dative masculine: ihrem.' },
        { german: 'Bringt bitte eure Bücher mit.', english: 'Please bring your books.', breakdown: 'plural: eure Bücher.' }
      ],
      comparisons: [
        {
          concept: 'his/her/their',
          explanation: 'Sein points to a masculine/neuter owner. Ihr can mean her or their; context decides.'
        }
      ],
      quickSummary: [
        'Possessive endings follow the owned noun.',
        'Mein/dein/sein/ihr/unser/euer/Ihr behave like ein-words.',
        'Formal Ihr is capitalized.',
        'Euer often becomes eure/eurem when endings are added.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In "seine Mutter", why is it seine?',
          answer: 'Because Mutter is feminine.',
          explanation: 'The ending follows the noun being owned.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich brauche ___ Namen. (formal your, der Name)',
          answer: 'Ihren',
          explanation: 'Formal possessive is capitalized; Name is masculine accusative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "your apartment" to multiple friends.',
          options: ['euer Wohnung', 'eure Wohnung', 'euren Wohnung'],
          correctIndex: 1,
          explanation: 'Wohnung is feminine: eure Wohnung.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: She talks with her doctor.',
          correctAnswer: 'Sie spricht mit ihrem Arzt.',
          explanation: 'Mit takes dative; Arzt is masculine: ihrem.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formal "your address"', back: 'Ihre Adresse' },
      { front: 'euer + Wohnung', back: 'eure Wohnung' }
    ],
    relatedTopics: ['a2-possessives-cases', 'a2-article-changes-map']
  }),
  createA2Topic({
    id: 'a2-demonstratives-dieser',
    category: 'Pronouns',
    title: 'Demonstratives: dieser, diese, dieses',
    shortDescription: 'Point to specific people and things with this/these.',
    whyItMatters: 'Demonstratives are useful in shops, offices, apartments, forms, and conversations where you need to be specific.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a1-demonstratives-basics', 'a2-article-changes-map'],
    tags: ['demonstratives', 'determiners', 'cases'],
    lesson: {
      overview: 'Dieser words mean this or these and behave similarly to definite articles with endings.',
      coreRule: 'Use dieser/diese/dieses and their case forms before nouns to point to a specific person, thing, or idea.',
      detailedExplanation: [
        'Nominative: dieser Mann, diese Frau, dieses Kind, diese Leute.',
        'Accusative masculine: diesen Mann. Feminine, neuter, and plural often look like nominative.',
        'Dative: diesem Mann, dieser Frau, diesem Kind, diesen Leuten.',
        'Dieser can sound more specific or contrastive than der/die/das.',
        'In speech, Germans often also use der/die/das demonstratively, but dieser is clear and useful for learners.'
      ],
      structurePatterns: [
        'dieser Termin',
        'diese Wohnung',
        'dieses Formular',
        'diesen Vertrag',
        'mit diesem Kollegen'
      ],
      memoryTips: [
        'Dieser words carry visible case endings like der-words.',
        'Use dieser when pointing: this exact one.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "diese Mann".',
          whyWrong: 'Mann is masculine nominative.',
          correctForm: 'dieser Mann'
        },
        {
          mistake: 'Saying "Ich nehme dieser Stift".',
          whyWrong: 'Stift is masculine accusative here.',
          correctForm: 'Ich nehme diesen Stift.'
        },
        {
          mistake: 'Using dieses for all genders.',
          whyWrong: 'Dieses is neuter nominative/accusative.',
          correctForm: 'dieser Termin, diese Karte, dieses Formular'
        }
      ],
      examples: [
        { german: 'Dieser Termin passt mir gut.', english: 'This appointment works well for me.', breakdown: 'Termin masculine nominative.' },
        { german: 'Ich nehme diese Jacke.', english: 'I will take this jacket.', breakdown: 'Jacke feminine accusative.' },
        { german: 'Dieses Formular ist wichtig.', english: 'This form is important.', breakdown: 'Formular neuter nominative.' },
        { german: 'Kann ich diesen Vertrag mitnehmen?', english: 'Can I take this contract with me?', breakdown: 'Vertrag masculine accusative.' },
        { german: 'Mit diesem Ticket kannst du fahren.', english: 'You can travel with this ticket.', breakdown: 'mit + dative neuter.' },
        { german: 'Diese Dokumente fehlen noch.', english: 'These documents are still missing.', breakdown: 'plural nominative.' }
      ],
      comparisons: [
        {
          concept: 'dieser vs der',
          explanation: 'Der can simply mean the; dieser clearly means this specific one.'
        }
      ],
      quickSummary: [
        'Dieser means this/these.',
        'It changes by gender, number, and case.',
        'Masculine accusative: diesen.',
        'Dative masculine/neuter: diesem; feminine: dieser.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is "this contract" in accusative? (der Vertrag)',
          answer: 'diesen Vertrag',
          explanation: 'Vertrag is masculine accusative.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Formular ist neu. (this form)',
          answer: 'Dieses',
          explanation: 'Formular is neuter nominative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase for "with this card".',
          options: ['mit diese Karte', 'mit dieser Karte', 'mit diesen Karte'],
          correctIndex: 1,
          explanation: 'Mit takes dative; Karte is feminine: dieser Karte.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I take this bus.',
          correctAnswer: 'Ich nehme diesen Bus.',
          explanation: 'Bus is masculine accusative: diesen.'
        }
      ]
    },
    reviewCards: [
      { front: 'dieser/diese/dieses meaning', back: 'this/these' },
      { front: 'dieser Vertrag in accusative', back: 'diesen Vertrag' }
    ],
    relatedTopics: ['a2-article-changes-map', 'a2-adjective-endings-definite']
  }),
  createA2Topic({
    id: 'a2-indefinite-pronouns',
    category: 'Pronouns',
    title: 'Indefinite Pronouns: man, jemand, niemand, etwas, nichts, alles',
    shortDescription: 'Talk generally or vaguely when the person or thing is not specific.',
    whyItMatters: 'These words make your German more natural in rules, signs, daily questions, and explanations.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-man-general-subject', 'a2-nie-niemand-nichts'],
    tags: ['pronouns', 'indefinite pronouns', 'negation'],
    lesson: {
      overview: 'Indefinite pronouns refer to people or things without naming them exactly.',
      coreRule: 'Use man for general people, jemand for someone, niemand for nobody, etwas for something, nichts for nothing, and alles for everything.',
      detailedExplanation: [
        'Man uses third-person singular verbs: Man kann hier parken.',
        'Jemand and niemand refer to people. In speech, their endings are often simplified, but dative forms like jemandem/niemandem are useful.',
        'Etwas and nichts refer to things or ideas: Ich brauche etwas. Ich brauche nichts.',
        'Alles means everything and is very common in phrases like Alles klar and Das ist alles.',
        'Do not confuse man with Mann. Man is the general subject; der Mann is a male person.'
      ],
      structurePatterns: [
        'Man kann hier bezahlen.',
        'Ist jemand da?',
        'Niemand antwortet.',
        'Ich brauche etwas.',
        'Ich habe nichts verstanden.',
        'Alles ist in Ordnung.'
      ],
      memoryTips: [
        'Man is like general "you/one/people".',
        'Jemand is a mystery person; etwas is a mystery thing.'
      ],
      commonMistakes: [
        {
          mistake: 'Using plural verb with man.',
          whyWrong: 'Man is grammatically singular.',
          correctForm: 'Man kann hier warten.'
        },
        {
          mistake: 'Capitalizing man like Mann.',
          whyWrong: 'Man and Mann are different words.',
          correctForm: 'Man lernt Deutsch. Der Mann lernt Deutsch.'
        },
        {
          mistake: 'Using nicht with nichts.',
          whyWrong: 'Nichts is already negative.',
          correctForm: 'Ich habe nichts gesehen.'
        }
      ],
      examples: [
        { german: 'Man muss hier leise sein.', english: 'You have to be quiet here.', breakdown: 'general rule.' },
        { german: 'Kann mir jemand helfen?', english: 'Can someone help me?', breakdown: 'unknown person.' },
        { german: 'Niemand war im Büro.', english: 'Nobody was in the office.', breakdown: 'negative person.' },
        { german: 'Ich möchte etwas trinken.', english: 'I would like something to drink.', breakdown: 'unknown thing.' },
        { german: 'Ich habe nichts verstanden.', english: 'I understood nothing.', breakdown: 'negative thing.' },
        { german: 'Alles ist vorbereitet.', english: 'Everything is prepared.', breakdown: 'alles as subject.' }
      ],
      comparisons: [
        {
          concept: 'man vs Mann',
          explanation: 'Man is the general pronoun. Mann is the noun "man" and has an article/gender.'
        }
      ],
      quickSummary: [
        'Man = general people/you.',
        'Jemand/niemand = someone/nobody.',
        'Etwas/nichts = something/nothing.',
        'Alles = everything.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does "man" use singular or plural verb forms?',
          answer: 'Singular',
          explanation: 'Man kann, man muss, man geht.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ verstanden. (nothing)',
          answer: 'nichts',
          explanation: 'Nichts means nothing.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which means "Can someone help me?"',
          options: ['Kann mir jemand helfen?', 'Kann mir niemand helfen?', 'Kann mir etwas helfen?'],
          correctIndex: 0,
          explanation: 'Jemand refers to someone.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: One can pay here by card.',
          correctAnswer: 'Man kann hier mit Karte bezahlen.',
          explanation: 'Man + singular modal kann.'
        }
      ]
    },
    reviewCards: [
      { front: 'man verb form', back: 'third-person singular: man kann, man muss' },
      { front: 'someone/nobody/something/nothing', back: 'jemand, niemand, etwas, nichts' }
    ],
    relatedTopics: ['a2-man-kann-man-muss', 'a2-nie-niemand-nichts']
  }),
  createA2Topic({
    id: 'a2-preposition-question-words',
    category: 'Pronouns',
    title: 'Question Words with Prepositions',
    shortDescription: 'Ask worauf, womit, wofür, mit wem, and auf wen correctly.',
    whyItMatters: 'These questions are common when asking about plans, tools, people, and topics.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-verbs-with-prepositions', 'a2-object-pronouns-review'],
    tags: ['questions', 'prepositions', 'pronouns'],
    lesson: {
      overview: 'German combines wo- with prepositions to ask about things, but uses preposition + wem/wen for people.',
      coreRule: 'Use wo(r)- + preposition for things or ideas; use preposition + wen/wem for people.',
      detailedExplanation: [
        'For things: Worauf wartest du? I am waiting for the bus.',
        'If the preposition starts with a vowel, add r: worauf, woran, worüber.',
        'For people, use auf wen, mit wem, über wen, an wen.',
        'The case still comes from the preposition: mit wem is dative because mit takes dative.',
        'These forms connect directly to verb-preposition chunks like warten auf and sprechen mit.'
      ],
      structurePatterns: [
        'Worauf wartest du?',
        'Womit fährst du?',
        'Wofür brauchst du das?',
        'Mit wem sprichst du?',
        'Auf wen wartest du?'
      ],
      memoryTips: [
        'Wo- for things, wen/wem for people.',
        'Use wor- before vowel sounds: worauf, woran, worüber.'
      ],
      commonMistakes: [
        {
          mistake: 'Using worauf for a person.',
          whyWrong: 'For people, use preposition + wen/wem.',
          correctForm: 'Auf wen wartest du?'
        },
        {
          mistake: 'Saying "mit wer".',
          whyWrong: 'Mit takes dative, so use wem.',
          correctForm: 'Mit wem sprichst du?'
        },
        {
          mistake: 'Saying "wofür" when asking about a person.',
          whyWrong: 'Wofür asks about a thing/purpose, not a person.',
          correctForm: 'Für wen ist das?'
        }
      ],
      examples: [
        { german: 'Worauf wartest du?', english: 'What are you waiting for?', breakdown: 'Thing/idea with warten auf.' },
        { german: 'Auf wen wartest du?', english: 'Who are you waiting for?', breakdown: 'Person with auf wen.' },
        { german: 'Womit fährst du zur Arbeit?', english: 'What do you use to get to work?', breakdown: 'Thing/transport with wo + mit.' },
        { german: 'Mit wem sprichst du?', english: 'Who are you speaking with?', breakdown: 'Person with mit wem.' },
        { german: 'Wofür brauchst du den Nachweis?', english: 'What do you need the proof for?', breakdown: 'Thing/purpose.' },
        { german: 'An wen denkst du?', english: 'Who are you thinking of?', breakdown: 'Person with an wen.' }
      ],
      comparisons: [
        {
          concept: 'Things vs people',
          explanation: 'Worauf asks about a thing or idea. Auf wen asks about a person.'
        }
      ],
      quickSummary: [
        'Wo(r)- + preposition asks about things/ideas.',
        'Preposition + wen/wem asks about people.',
        'Mit wem uses dative.',
        'Auf wen uses accusative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you ask "Who are you speaking with?"',
          answer: 'Mit wem sprichst du?',
          explanation: 'Mit takes dative, so use wem for a person.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ wartest du? (what thing, warten auf)',
          answer: 'Worauf',
          explanation: 'Use worauf for things with auf.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which question asks about a person?',
          options: ['Worauf wartest du?', 'Auf wen wartest du?', 'Womit wartest du?'],
          correctIndex: 1,
          explanation: 'Auf wen asks for a person.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Ask: What do you need that for?',
          correctAnswer: 'Wofür brauchst du das?',
          explanation: 'Wofür asks about purpose or thing.'
        }
      ]
    },
    reviewCards: [
      { front: 'Thing: waiting for what?', back: 'Worauf wartest du?' },
      { front: 'Person: with whom?', back: 'Mit wem?' }
    ],
    relatedTopics: ['a2-verbs-with-prepositions', 'a2-indirect-questions']
  }),
  createA2Topic({
    id: 'a2-nicht-position',
    category: 'Negation',
    title: 'Position of nicht',
    shortDescription: 'Place nicht naturally with verbs, adjectives, objects, prepositions, and sentence brackets.',
    whyItMatters: 'Nicht is simple in meaning but tricky in position. Correct placement makes your sentence clear.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a1-negation-nicht', 'a2-sentence-brackets'],
    tags: ['negation', 'nicht', 'word order'],
    lesson: {
      overview: 'Nicht negates verbs, adjectives, adverbs, prepositional phrases, and whole ideas. Its position depends on what you negate.',
      coreRule: 'Nicht usually comes before the element it negates, but often near the end when negating the whole verb idea.',
      detailedExplanation: [
        'Before adjectives/adverbs: Das ist nicht teuer. Er fährt nicht schnell.',
        'Before prepositional phrases when negating that phrase: Ich gehe nicht zum Arzt.',
        'Before separable prefix, infinitive, or participle at the end: Ich rufe nicht an. Ich habe nicht gearbeitet.',
        'After definite objects when negating the whole action: Ich kenne den Mann nicht.',
        'Use kein instead of nicht for nouns with indefinite or zero articles.'
      ],
      structurePatterns: [
        'nicht + adjective: nicht teuer',
        'nicht + prepositional phrase: nicht zur Arbeit',
        'object + nicht: Ich kenne den Mann nicht.',
        'nicht + final verb piece: Ich kann nicht kommen.'
      ],
      memoryTips: [
        'Nicht often stands just before the thing being denied.',
        'If a final verb piece exists, nicht often stands before it.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich nicht komme".',
          whyWrong: 'Nicht normally does not go before the conjugated verb in main clauses.',
          correctForm: 'Ich komme nicht.'
        },
        {
          mistake: 'Using nicht with indefinite nouns.',
          whyWrong: 'Use kein for no/not a.',
          correctForm: 'Ich habe keine Zeit.'
        },
        {
          mistake: 'Putting nicht after the participle.',
          whyWrong: 'Nicht usually comes before the final verb piece.',
          correctForm: 'Ich habe nicht gearbeitet.'
        }
      ],
      examples: [
        { german: 'Ich komme heute nicht.', english: 'I am not coming today.', breakdown: 'Whole action negated.' },
        { german: 'Das ist nicht teuer.', english: 'That is not expensive.', breakdown: 'Nicht before adjective.' },
        { german: 'Ich kann morgen nicht arbeiten.', english: 'I cannot work tomorrow.', breakdown: 'Nicht before infinitive.' },
        { german: 'Sie hat den Brief nicht gelesen.', english: 'She did not read the letter.', breakdown: 'Nicht before participle.' },
        { german: 'Wir fahren nicht mit dem Auto.', english: 'We are not going by car.', breakdown: 'Nicht before prepositional phrase.' },
        { german: 'Ich kenne diese Person nicht.', english: 'I do not know this person.', breakdown: 'Nicht after definite object.' }
      ],
      comparisons: [
        {
          concept: 'nicht vs kein',
          explanation: 'Nicht negates actions, qualities, and specific phrases. Kein negates nouns with no/indefinite article.'
        }
      ],
      quickSummary: [
        'Nicht usually comes before what it negates.',
        'With final verb pieces, put nicht before the final piece.',
        'Use kein for no/not a noun.',
        'Do not place nicht before the conjugated verb in normal statements.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Correct: "Ich nicht komme."',
          answer: 'Ich komme nicht.',
          explanation: 'Nicht usually follows the conjugated verb/rest of simple sentence.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich kann morgen ___ kommen.',
          answer: 'nicht',
          explanation: 'Nicht comes before the infinitive.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Ich habe nicht gearbeitet.', 'Ich habe gearbeitet nicht.', 'Ich nicht habe gearbeitet.'],
          correctIndex: 0,
          explanation: 'Nicht comes before the participle.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I do not know this woman.',
          correctAnswer: 'Ich kenne diese Frau nicht.',
          explanation: 'With a definite object, nicht often comes after the object.'
        }
      ]
    },
    reviewCards: [
      { front: 'nicht with modal', back: 'Ich kann nicht kommen.' },
      { front: 'nicht with Perfekt', back: 'Ich habe nicht gearbeitet.' }
    ],
    relatedTopics: ['a2-kein-cases', 'a2-noch-nicht-nicht-mehr-schon-noch']
  }),
  createA2Topic({
    id: 'a2-kein-cases',
    category: 'Negation',
    title: 'kein in Nominative, Accusative, and Dative',
    shortDescription: 'Say no/not a with correct case endings.',
    whyItMatters: 'Kein is essential for everyday refusals, problems, missing items, and explanations.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-negation-kein', 'a2-article-changes-map'],
    tags: ['negation', 'kein', 'cases'],
    lesson: {
      overview: 'Kein negates nouns that would use ein/eine or no article. It changes like an ein-word.',
      coreRule: 'Use kein with noun endings by gender, number, and case: kein Termin, keinen Termin, keinem Termin; keine Zeit; keine Dokumente.',
      detailedExplanation: [
        'Nominative masculine/neuter: kein Termin, kein Problem.',
        'Accusative masculine: keinen Termin, keinen Pass.',
        'Feminine nominative/accusative: keine Zeit, keine Karte.',
        'Dative masculine/neuter: keinem Arzt, keinem Kind.',
        'Plural: keine Dokumente; dative plural: mit keinen Dokumenten is possible but often rephrased.'
      ],
      structurePatterns: [
        'kein Termin',
        'keinen Termin',
        'keine Zeit',
        'mit keinem Ausweis',
        'keine Dokumente'
      ],
      memoryTips: [
        'Kein follows the same path as ein.',
        'No time = keine Zeit, a survival phrase.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe nicht Zeit".',
          whyWrong: 'Zeit is a noun with no article, so use keine.',
          correctForm: 'Ich habe keine Zeit.'
        },
        {
          mistake: 'Saying "Ich habe kein Termin".',
          whyWrong: 'Termin is masculine accusative.',
          correctForm: 'Ich habe keinen Termin.'
        },
        {
          mistake: 'Saying "mit kein Problem".',
          whyWrong: 'Mit takes dative.',
          correctForm: 'mit keinem Problem'
        }
      ],
      examples: [
        { german: 'Ich habe keinen Termin.', english: 'I do not have an appointment.', breakdown: 'Termin masculine accusative.' },
        { german: 'Wir haben keine Zeit.', english: 'We have no time.', breakdown: 'Zeit feminine accusative.' },
        { german: 'Das ist kein Problem.', english: 'That is not a problem.', breakdown: 'Problem neuter nominative.' },
        { german: 'Sie hat keine Dokumente dabei.', english: 'She does not have any documents with her.', breakdown: 'Plural accusative.' },
        { german: 'Mit keinem Ausweis geht das nicht.', english: 'That does not work with no ID.', breakdown: 'mit + dative.' },
        { german: 'Ich kenne keinen guten Arzt in der Nähe.', english: 'I do not know a good doctor nearby.', breakdown: 'masculine accusative with adjective.' }
      ],
      comparisons: [
        {
          concept: 'nicht vs kein',
          explanation: 'Use kein for "no/not a" before nouns; use nicht for verbs, adjectives, and specific phrases.'
        }
      ],
      quickSummary: [
        'Kein negates nouns.',
        'Kein changes like ein.',
        'Masculine accusative: keinen.',
        'Feminine/plural often: keine.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you say "I have no time"?',
          answer: 'Ich habe keine Zeit.',
          explanation: 'Use keine with feminine Zeit.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ Termin. (der Termin)',
          answer: 'keinen',
          explanation: 'Termin is masculine accusative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct phrase.',
          options: ['kein Zeit', 'keine Zeit', 'nicht Zeit'],
          correctIndex: 1,
          explanation: 'Zeit is feminine; use keine.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: That is not a problem.',
          correctAnswer: 'Das ist kein Problem.',
          explanation: 'Problem is neuter nominative: kein.'
        }
      ]
    },
    reviewCards: [
      { front: 'no appointment', back: 'keinen Termin' },
      { front: 'no time', back: 'keine Zeit' }
    ],
    relatedTopics: ['a2-nicht-position', 'a2-article-changes-map']
  }),
  createA2Topic({
    id: 'a2-nie-niemand-nichts',
    category: 'Negation',
    title: 'nie, niemand, nichts',
    shortDescription: 'Use never, nobody, and nothing naturally.',
    whyItMatters: 'These words are common in complaints, explanations, and everyday statements.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a2-indefinite-pronouns'],
    tags: ['negation', 'indefinite pronouns'],
    lesson: {
      overview: 'Nie, niemand, and nichts are negative words. They usually do not need an extra nicht.',
      coreRule: 'Use nie for never, niemand for nobody, and nichts for nothing.',
      detailedExplanation: [
        'Nie describes frequency: Ich rauche nie.',
        'Niemand refers to a person: Niemand ist da.',
        'Nichts refers to a thing or idea: Ich sehe nichts.',
        'German does not require double negatives in standard speech: Ich habe nichts gesehen, not Ich habe nicht nichts gesehen.',
        'These words can stand in different sentence positions while the verb-second rule still applies.'
      ],
      structurePatterns: [
        'Ich komme nie zu spät.',
        'Niemand antwortet.',
        'Ich habe nichts gehört.',
        'Heute ist niemand im Büro.'
      ],
      memoryTips: [
        'N-words are already negative.',
        'Nichts is for things; niemand is for people.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich habe nicht nichts gesehen".',
          whyWrong: 'Standard German usually avoids double negation.',
          correctForm: 'Ich habe nichts gesehen.'
        },
        {
          mistake: 'Using nichts for people.',
          whyWrong: 'Use niemand for people.',
          correctForm: 'Niemand ist hier.'
        },
        {
          mistake: 'Using nie for a thing.',
          whyWrong: 'Nie means never, not nothing.',
          correctForm: 'Ich habe nichts bekommen.'
        }
      ],
      examples: [
        { german: 'Ich trinke nie Alkohol.', english: 'I never drink alcohol.', breakdown: 'nie = never.' },
        { german: 'Niemand hat angerufen.', english: 'Nobody called.', breakdown: 'niemand as subject.' },
        { german: 'Ich habe nichts verstanden.', english: 'I understood nothing.', breakdown: 'nichts as object.' },
        { german: 'Im Büro war niemand.', english: 'Nobody was in the office.', breakdown: 'location first, verb second.' },
        { german: 'Sie kommt nie zu spät.', english: 'She is never late.', breakdown: 'frequency negation.' },
        { german: 'Es gibt nichts Neues.', english: 'There is nothing new.', breakdown: 'nichts + adjective ending.' }
      ],
      comparisons: [
        {
          concept: 'nicht vs nichts',
          explanation: 'Nicht negates an action or quality. Nichts means no thing/nothing.'
        }
      ],
      quickSummary: [
        'Nie = never.',
        'Niemand = nobody.',
        'Nichts = nothing.',
        'Do not add extra nicht in standard simple sentences.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which word means nobody?',
          answer: 'niemand',
          explanation: 'Niemand refers to people.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ gehört. (nothing)',
          answer: 'nichts',
          explanation: 'Nichts means nothing.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct sentence.',
          options: ['Niemand ist hier.', 'Nichts ist hier for people.', 'Nie ist hier.'],
          correctIndex: 0,
          explanation: 'Niemand is used for nobody.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I never come late.',
          correctAnswer: 'Ich komme nie zu spät.',
          explanation: 'Nie usually sits after the conjugated verb and subject.'
        }
      ]
    },
    reviewCards: [
      { front: 'never / nobody / nothing', back: 'nie / niemand / nichts' },
      { front: 'I understood nothing', back: 'Ich habe nichts verstanden.' }
    ],
    relatedTopics: ['a2-indefinite-pronouns', 'a2-nicht-position']
  }),
  createA2Topic({
    id: 'a2-noch-nicht-nicht-mehr-schon-noch',
    category: 'Negation',
    title: 'noch nicht, nicht mehr, schon, and noch',
    shortDescription: 'Talk about not yet, no longer, already, and still.',
    whyItMatters: 'These small words are essential for appointments, progress, waiting, and daily status updates.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-nicht-position'],
    tags: ['negation', 'time words', 'adverbs'],
    lesson: {
      overview: 'German uses noch, schon, noch nicht, and nicht mehr to describe whether something has started, continues, or has ended.',
      coreRule: 'Use schon for already, noch for still, noch nicht for not yet, and nicht mehr for no longer/not anymore.',
      detailedExplanation: [
        'Schon asks or states that something has happened earlier than expected: Hast du schon gegessen?',
        'Noch means still: Ich warte noch.',
        'Noch nicht means not yet: Ich habe noch nicht bezahlt.',
        'Nicht mehr means no longer/not anymore: Ich wohne nicht mehr in München.',
        'These words often appear around nicht or before final verb pieces.'
      ],
      structurePatterns: [
        'Hast du schon ...?',
        'Ich warte noch.',
        'Ich habe noch nicht ...',
        'Ich ... nicht mehr.'
      ],
      memoryTips: [
        'Noch nicht looks forward to a future change.',
        'Nicht mehr looks back: it used to be true, now it is not.'
      ],
      commonMistakes: [
        {
          mistake: 'Using nicht mehr for not yet.',
          whyWrong: 'Nicht mehr means it was true before and has stopped.',
          correctForm: 'Ich habe noch nicht bezahlt.'
        },
        {
          mistake: 'Using schon when you mean still.',
          whyWrong: 'Schon means already; noch means still.',
          correctForm: 'Ich warte noch.'
        },
        {
          mistake: 'Saying "Ich habe nicht noch bezahlt".',
          whyWrong: 'The fixed phrase is noch nicht.',
          correctForm: 'Ich habe noch nicht bezahlt.'
        }
      ],
      examples: [
        { german: 'Hast du schon gegessen?', english: 'Have you already eaten?', breakdown: 'schon = already.' },
        { german: 'Ich warte noch auf den Bus.', english: 'I am still waiting for the bus.', breakdown: 'noch = still.' },
        { german: 'Ich habe die Miete noch nicht bezahlt.', english: 'I have not paid the rent yet.', breakdown: 'noch nicht = not yet.' },
        { german: 'Ich wohne nicht mehr in Köln.', english: 'I no longer live in Cologne.', breakdown: 'nicht mehr = no longer.' },
        { german: 'Der Termin ist noch frei.', english: 'The appointment slot is still free.', breakdown: 'noch = still.' },
        { german: 'Der Termin ist nicht mehr frei.', english: 'The appointment slot is no longer free.', breakdown: 'nicht mehr = no longer.' }
      ],
      comparisons: [
        {
          concept: 'noch nicht vs nicht mehr',
          explanation: 'Noch nicht means it has not happened yet. Nicht mehr means it used to happen/be true, but now it does not.'
        }
      ],
      quickSummary: [
        'Schon = already.',
        'Noch = still.',
        'Noch nicht = not yet.',
        'Nicht mehr = no longer.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which means "not yet": noch nicht or nicht mehr?',
          answer: 'noch nicht',
          explanation: 'Noch nicht points to something expected later.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ nicht gegessen. (not yet)',
          answer: 'noch',
          explanation: 'Noch nicht means not yet.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence means "I no longer live there"?',
          options: ['Ich wohne noch nicht dort.', 'Ich wohne nicht mehr dort.', 'Ich wohne schon dort.'],
          correctIndex: 1,
          explanation: 'Nicht mehr means no longer.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: Have you already paid?',
          correctAnswer: 'Hast du schon bezahlt?',
          explanation: 'Schon means already.'
        }
      ]
    },
    reviewCards: [
      { front: 'not yet / no longer', back: 'noch nicht / nicht mehr' },
      { front: 'already / still', back: 'schon / noch' }
    ],
    relatedTopics: ['a2-nicht-position', 'a2-perfekt-depth']
  }),
  createA2Topic({
    id: 'a2-es-gibt-es-ist',
    category: 'Everyday Structures',
    title: 'es gibt, es ist, es sind',
    shortDescription: 'Say there is/are and describe situations correctly.',
    whyItMatters: 'These structures are useful for housing, directions, appointments, and describing problems.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a1-es-gibt'],
    tags: ['everyday grammar', 'es gibt', 'accusative'],
    lesson: {
      overview: 'Es gibt states that something exists or is available. Es ist/es sind describe identity, time, weather, distance, or location.',
      coreRule: 'Use es gibt + accusative for there is/are; use es ist/es sind to describe what something is like or where things are.',
      detailedExplanation: [
        'Es gibt always takes an accusative object: Es gibt einen Supermarkt.',
        'Use es gibt for availability: Gibt es hier WLAN?',
        'Use es ist for time, weather, distance, and general situations: Es ist spät. Es ist kalt.',
        'Use es sind when the real subject is plural: Es sind viele Leute da.',
        'In many cases, both es gibt and es ist/sind are possible but with different focus.'
      ],
      structurePatterns: [
        'Es gibt + accusative.',
        'Gibt es ...?',
        'Es ist + adjective/time/weather.',
        'Es sind + plural noun + da.'
      ],
      memoryTips: [
        'Es gibt literally gives you an accusative object.',
        'For availability, ask: Gibt es ...?'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Es gibt ein Problem ist".',
          whyWrong: 'Do not mix es gibt and es ist in one structure.',
          correctForm: 'Es gibt ein Problem. / Es ist ein Problem.'
        },
        {
          mistake: 'Using nominative masculine after es gibt.',
          whyWrong: 'Es gibt takes accusative.',
          correctForm: 'Es gibt einen Parkplatz.'
        },
        {
          mistake: 'Saying "Es ist viele Leute".',
          whyWrong: 'With plural, use es sind.',
          correctForm: 'Es sind viele Leute da.'
        }
      ],
      examples: [
        { german: 'Gibt es hier einen Geldautomaten?', english: 'Is there an ATM here?', breakdown: 'einen Geldautomaten = accusative.' },
        { german: 'Es gibt keine freien Termine.', english: 'There are no free appointments.', breakdown: 'keine plural accusative.' },
        { german: 'Es ist heute sehr kalt.', english: 'It is very cold today.', breakdown: 'weather.' },
        { german: 'Es sind viele Leute im Wartezimmer.', english: 'There are many people in the waiting room.', breakdown: 'plural subject.' },
        { german: 'Es gibt ein Problem mit der Heizung.', english: 'There is a problem with the heating.', breakdown: 'availability/existence.' },
        { german: 'Es ist wichtig, pünktlich zu sein.', english: 'It is important to be on time.', breakdown: 'impersonal es ist.' }
      ],
      comparisons: [
        {
          concept: 'Es gibt vs es ist',
          explanation: 'Es gibt introduces existence. Es ist describes a situation, quality, time, or weather.'
        }
      ],
      quickSummary: [
        'Es gibt + accusative.',
        'Use Gibt es ...? for availability.',
        'Es ist describes time/weather/situation.',
        'Es sind appears with plural real subjects.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case follows es gibt?',
          answer: 'Accusative',
          explanation: 'Es gibt einen Termin, eine Frage, ein Problem.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Es gibt ___ Supermarkt in der Nähe. (der Supermarkt)',
          answer: 'einen',
          explanation: 'Es gibt takes accusative; der Supermarkt becomes einen Supermarkt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: ['Es ist viele Leute da.', 'Es sind viele Leute da.', 'Es gibt viele Leute sind da.'],
          correctIndex: 1,
          explanation: 'With plural real subject, use es sind.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Ask: Is there Wi-Fi here?',
          correctAnswer: 'Gibt es hier WLAN?',
          explanation: 'Gibt es asks about availability.'
        }
      ]
    },
    reviewCards: [
      { front: 'es gibt case', back: 'Accusative' },
      { front: 'Is there Wi-Fi here?', back: 'Gibt es hier WLAN?' }
    ],
    relatedTopics: ['a2-kein-cases', 'a2-zu-infinitive-common']
  }),
  createA2Topic({
    id: 'a2-man-kann-man-muss',
    category: 'Everyday Structures',
    title: 'man kann / man muss',
    shortDescription: 'Talk about general possibilities, rules, and obligations.',
    whyItMatters: 'This is the easiest way to ask about rules in offices, transport, housing, and courses.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a2-indefinite-pronouns', 'a2-modal-verbs-deeper'],
    tags: ['man', 'modal verbs', 'everyday grammar'],
    lesson: {
      overview: 'Man lets you talk generally without saying exactly who. With modals, it becomes a powerful survival structure.',
      coreRule: 'Use man with third-person singular verbs: man kann, man muss, man darf, man soll.',
      detailedExplanation: [
        'Man kann asks or states what is possible: Kann man hier parken?',
        'Man muss expresses rules or requirements: Man muss den Ausweis zeigen.',
        'Man darf asks or states permission: Darf man hier rauchen?',
        'Man soll expresses recommendation or instruction: Man soll vorher anrufen.',
        'The main verb goes to the end after the modal.'
      ],
      structurePatterns: [
        'Man kann hier ...',
        'Kann man hier ...?',
        'Man muss ... mitbringen.',
        'Darf man hier ...?'
      ],
      memoryTips: [
        'Man is grammatically like er/sie/es.',
        'Man + modal + infinitive is a survival machine.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "man können".',
          whyWrong: 'Man uses third-person singular.',
          correctForm: 'man kann'
        },
        {
          mistake: 'Putting the infinitive too early.',
          whyWrong: 'With a modal, the infinitive goes to the end.',
          correctForm: 'Man muss den Ausweis mitbringen.'
        },
        {
          mistake: 'Confusing man and Mann.',
          whyWrong: 'Man is a pronoun; Mann is a noun.',
          correctForm: 'Man kann hier warten. Der Mann wartet hier.'
        }
      ],
      examples: [
        { german: 'Kann man hier mit Karte bezahlen?', english: 'Can you pay by card here?', breakdown: 'General possibility.' },
        { german: 'Man muss vorher einen Termin machen.', english: 'You have to make an appointment beforehand.', breakdown: 'General rule.' },
        { german: 'Darf man hier parken?', english: 'Are you allowed to park here?', breakdown: 'Permission.' },
        { german: 'Man soll die Unterlagen online hochladen.', english: 'You should upload the documents online.', breakdown: 'Instruction/advice.' },
        { german: 'Man kann den Antrag per Post schicken.', english: 'You can send the application by post.', breakdown: 'Possibility.' },
        { german: 'Man darf im Wartezimmer nicht telefonieren.', english: 'You are not allowed to make calls in the waiting room.', breakdown: 'Permission negative.' }
      ],
      comparisons: [
        {
          concept: 'man vs du',
          explanation: 'Du speaks directly to one person. Man states a general rule or possibility.'
        }
      ],
      quickSummary: [
        'Man uses singular verb forms.',
        'Man kann = one can/you can generally.',
        'Man muss = one must/you have to generally.',
        'Infinitive goes to the end after modal.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is correct: man kann or man können?',
          answer: 'man kann',
          explanation: 'Man uses third-person singular.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Man ___ hier nicht rauchen. (dürfen)',
          answer: 'darf',
          explanation: 'Man uses third-person singular: darf.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which asks "Can you pay here by card?" generally?',
          options: ['Kann man hier mit Karte bezahlen?', 'Kannst man hier mit Karte bezahlen?', 'Man kann hier bezahlen mit Karte?'],
          correctIndex: 0,
          explanation: 'Kann man ...? is the correct general question.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: You have to bring your passport.',
          correctAnswer: 'Man muss den Pass mitbringen.',
          explanation: 'Man muss + infinitive at end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Can one pay here by card?', back: 'Kann man hier mit Karte bezahlen?' },
      { front: 'man verb form', back: 'third-person singular: kann, muss, darf' }
    ],
    relatedTopics: ['a2-indefinite-pronouns', 'a2-sentence-brackets']
  }),
  createA2Topic({
    id: 'a2-zu-hause-nach-hause',
    category: 'Everyday Structures',
    title: 'zu Hause vs nach Hause',
    shortDescription: 'Say at home and homeward correctly.',
    whyItMatters: 'This tiny contrast appears constantly in daily plans and explanations.',
    difficulty: 'easy',
    estimatedMinutes: 14,
    prerequisites: ['a2-dative-prepositions'],
    tags: ['home', 'prepositions', 'daily life'],
    lesson: {
      overview: 'German uses two fixed phrases for home depending on location or direction.',
      coreRule: 'Use zu Hause for being at home and nach Hause for going home.',
      detailedExplanation: [
        'Zu Hause answers "where?": Ich bin zu Hause.',
        'Nach Hause answers "to where?": Ich gehe nach Hause.',
        'Von zu Hause means from home: Ich arbeite von zu Hause.',
        'Nach Hause can combine with motion verbs: fahren, gehen, kommen, laufen.',
        'Do not translate "at home" word by word as bei Hause.'
      ],
      structurePatterns: [
        'Ich bin zu Hause.',
        'Ich gehe nach Hause.',
        'Ich arbeite von zu Hause.',
        'Kommst du nach Hause?'
      ],
      memoryTips: [
        'Zu Hause = static location.',
        'Nach Hause = direction.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich bin nach Hause".',
          whyWrong: 'Nach Hause is direction, not location.',
          correctForm: 'Ich bin zu Hause.'
        },
        {
          mistake: 'Saying "Ich gehe zu Hause".',
          whyWrong: 'Going home uses nach Hause.',
          correctForm: 'Ich gehe nach Hause.'
        },
        {
          mistake: 'Saying "bei Hause".',
          whyWrong: 'The fixed phrase is zu Hause.',
          correctForm: 'Ich bin zu Hause.'
        }
      ],
      examples: [
        { german: 'Ich bin heute zu Hause.', english: 'I am at home today.', breakdown: 'location.' },
        { german: 'Nach dem Kurs gehe ich nach Hause.', english: 'After class I go home.', breakdown: 'direction.' },
        { german: 'Sie arbeitet morgen von zu Hause.', english: 'She is working from home tomorrow.', breakdown: 'from home.' },
        { german: 'Wann kommst du nach Hause?', english: 'When are you coming home?', breakdown: 'direction toward home.' },
        { german: 'Zu Hause koche ich gern.', english: 'At home I like cooking.', breakdown: 'fronted location.' },
        { german: 'Ich muss früher nach Hause fahren.', english: 'I have to drive home earlier.', breakdown: 'motion verb + nach Hause.' }
      ],
      comparisons: [
        {
          concept: 'Wo vs Wohin',
          explanation: 'Zu Hause answers Wo? Nach Hause answers Wohin?'
        }
      ],
      quickSummary: [
        'Zu Hause = at home.',
        'Nach Hause = homeward/to home.',
        'Von zu Hause = from home.',
        'Use motion verbs with nach Hause.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which phrase means at home?',
          answer: 'zu Hause',
          explanation: 'Zu Hause is location.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich gehe jetzt ___ Hause.',
          answer: 'nach',
          explanation: 'Going home uses nach Hause.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the location sentence.',
          options: ['Ich bin zu Hause.', 'Ich bin nach Hause.', 'Ich bin vom nach Hause.'],
          correctIndex: 0,
          explanation: 'Zu Hause means at home.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I work from home.',
          correctAnswer: 'Ich arbeite von zu Hause.',
          explanation: 'From home is von zu Hause.'
        }
      ]
    },
    reviewCards: [
      { front: 'at home', back: 'zu Hause' },
      { front: 'go home', back: 'nach Hause gehen' }
    ],
    relatedTopics: ['a2-two-way-prepositions-depth', 'a2-daily-life-prepositional-phrases']
  }),
  createA2Topic({
    id: 'a2-lassen-basic',
    category: 'Everyday Structures',
    title: 'lassen: Basic Intro',
    shortDescription: 'Use lassen for let, leave, and having something done.',
    whyItMatters: 'Lassen appears in practical phrases about repairs, documents, permissions, and everyday decisions.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['a2-modal-verbs-deeper', 'a2-sentence-brackets'],
    tags: ['lassen', 'verbs', 'everyday grammar'],
    lesson: {
      overview: 'Lassen has several meanings. At A2, focus on let/allow, leave something, and have something done.',
      coreRule: 'Use lassen as a conjugated verb with another infinitive at the end, or as a main verb meaning leave.',
      detailedExplanation: [
        'Let/allow: Ich lasse dich schlafen. I let you sleep.',
        'Leave something somewhere/as it is: Lass das Fenster offen.',
        'Have something done: Ich lasse mein Fahrrad reparieren.',
        'Lassen works like a modal-style verb: conjugated lassen early, infinitive at the end.',
        'The imperative Lass/Lassen Sie is common: Lass mich bitte in Ruhe.'
      ],
      structurePatterns: [
        'Ich lasse + object + infinitive.',
        'Lass das bitte hier.',
        'Ich lasse mein Handy reparieren.',
        'Lassen Sie mich bitte ausreden.'
      ],
      memoryTips: [
        'Lassen often means someone else does the second action.',
        'Look for an infinitive at the end.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich lasse repariere mein Fahrrad".',
          whyWrong: 'The second verb must be infinitive at the end.',
          correctForm: 'Ich lasse mein Fahrrad reparieren.'
        },
        {
          mistake: 'Using machen for having something done.',
          whyWrong: 'Lassen is the natural structure.',
          correctForm: 'Ich lasse den Schlüssel machen.'
        },
        {
          mistake: 'Confusing verlassen and lassen.',
          whyWrong: 'Verlassen means leave a place/person; lassen means let/leave/have done.',
          correctForm: 'Ich lasse die Tasche hier. Ich verlasse das Haus.'
        }
      ],
      examples: [
        { german: 'Ich lasse mein Fahrrad reparieren.', english: 'I am having my bike repaired.', breakdown: 'have something done.' },
        { german: 'Lass die Tür bitte offen.', english: 'Please leave the door open.', breakdown: 'leave as it is.' },
        { german: 'Meine Chefin lässt mich früher gehen.', english: 'My boss lets me leave earlier.', breakdown: 'let/allow.' },
        { german: 'Wir lassen den Schlüssel nachmachen.', english: 'We are having the key copied.', breakdown: 'service action.' },
        { german: 'Lassen Sie mich bitte kurz erklären.', english: 'Please let me explain briefly.', breakdown: 'formal request.' },
        { german: 'Ich habe mein Auto waschen lassen.', english: 'I had my car washed.', breakdown: 'Perfekt pattern with lassen, recognition level.' }
      ],
      comparisons: [
        {
          concept: 'machen vs machen lassen',
          explanation: 'Ich repariere das Fahrrad means I repair it myself. Ich lasse das Fahrrad reparieren means someone else repairs it for me.'
        }
      ],
      quickSummary: [
        'Lassen can mean let, leave, or have something done.',
        'Often used with an infinitive at the end.',
        'Useful for repairs and services.',
        'Lass/Lassen Sie are common imperative forms.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What does "Ich lasse mein Fahrrad reparieren" mean?',
          answer: 'I am having my bike repaired.',
          explanation: 'Someone else repairs it for me.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich lasse mein Handy ___. (repair)',
          answer: 'reparieren',
          explanation: 'The second verb is an infinitive at the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence means "Leave the window open"?',
          options: ['Lass das Fenster offen.', 'Verlass das Fenster offen.', 'Lässt das Fenster offen.'],
          correctIndex: 0,
          explanation: 'Lass is the du imperative of lassen.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I am having the key copied.',
          correctAnswer: 'Ich lasse den Schlüssel nachmachen.',
          explanation: 'Lassen + object + infinitive.'
        }
      ]
    },
    reviewCards: [
      { front: 'have my bike repaired', back: 'mein Fahrrad reparieren lassen' },
      { front: 'Leave the door open', back: 'Lass die Tür offen.' }
    ],
    relatedTopics: ['a2-sentence-brackets', 'a2-separable-verbs-present-perfekt']
  }),
  createA2Topic({
    id: 'a2-brauchen',
    category: 'Everyday Structures',
    title: 'brauchen + Noun and brauchen zu + Infinitive',
    shortDescription: 'Use brauchen for need, and recognize the optional brauchen zu pattern.',
    whyItMatters: 'Brauchen is one of the most useful verbs for documents, shopping, housing, and appointments.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a2-accusative-vs-dative'],
    tags: ['brauchen', 'everyday grammar', 'infinitive'],
    lesson: {
      overview: 'Brauchen most often means to need and takes an accusative noun. A special negative pattern with zu + infinitive also exists.',
      coreRule: 'Use brauchen + accusative noun for needing things. In negative sentences, nicht/kein brauchen zu + infinitive can mean do not need to.',
      detailedExplanation: [
        'The most important A2 use is simple: Ich brauche einen Termin.',
        'Brauchen takes a direct object, usually accusative: einen Pass, eine Karte, ein Foto.',
        'Nicht brauchen zu + infinitive is useful but slightly more advanced: Du brauchst nicht zu kommen.',
        'In everyday speech, many people also say "Du musst nicht kommen" for "you do not have to come".',
        'Avoid using brauchen like English "need to" without zu in formal standard German.'
      ],
      structurePatterns: [
        'Ich brauche + accusative noun.',
        'Brauchst du ...?',
        'Du brauchst nicht zu + infinitive.',
        'Alternative: Du musst nicht + infinitive.'
      ],
      memoryTips: [
        'For A2 active use: brauchen + thing.',
        'For "do not need to", "musst nicht" is always safe.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich brauche ein Termin".',
          whyWrong: 'Termin is masculine accusative.',
          correctForm: 'Ich brauche einen Termin.'
        },
        {
          mistake: 'Saying "Du brauchst nicht kommen" in careful standard writing.',
          whyWrong: 'Standard form uses zu, though colloquial speech often drops it.',
          correctForm: 'Du brauchst nicht zu kommen.'
        },
        {
          mistake: 'Using dative after brauchen.',
          whyWrong: 'Brauchen takes a direct object.',
          correctForm: 'Ich brauche den Nachweis.'
        }
      ],
      examples: [
        { german: 'Ich brauche einen Termin.', english: 'I need an appointment.', breakdown: 'Termin masculine accusative.' },
        { german: 'Wir brauchen ein neues Passwort.', english: 'We need a new password.', breakdown: 'neuter accusative.' },
        { german: 'Brauchst du Hilfe?', english: 'Do you need help?', breakdown: 'Hilfe feminine.' },
        { german: 'Sie braucht ihre Krankenkarte.', english: 'She needs her health insurance card.', breakdown: 'feminine accusative.' },
        { german: 'Du brauchst nicht zu warten.', english: 'You do not need to wait.', breakdown: 'negative brauchen zu pattern.' },
        { german: 'Du musst nicht warten.', english: 'You do not have to wait.', breakdown: 'simpler alternative.' }
      ],
      comparisons: [
        {
          concept: 'brauchen vs müssen',
          explanation: 'Ich brauche einen Pass means I need a passport. Ich muss den Pass zeigen means I must show the passport.'
        }
      ],
      quickSummary: [
        'Brauchen + noun = need something.',
        'The noun is usually accusative.',
        'Nicht brauchen zu + infinitive = do not need to.',
        'Muss nicht + infinitive is a simple alternative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case does brauchen usually take?',
          answer: 'Accusative',
          explanation: 'It takes a direct object.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich brauche ___ Pass. (der Pass)',
          answer: 'einen',
          explanation: 'Pass is masculine accusative.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is careful standard German?',
          options: ['Du brauchst nicht zu kommen.', 'Du brauchst nicht kommst.', 'Du brauchst nicht gekommen.'],
          correctIndex: 0,
          explanation: 'Nicht brauchen zu + infinitive is the standard pattern.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: We need a new password.',
          correctAnswer: 'Wir brauchen ein neues Passwort.',
          explanation: 'Passwort is neuter accusative.'
        }
      ]
    },
    reviewCards: [
      { front: 'I need an appointment', back: 'Ich brauche einen Termin.' },
      { front: 'You do not need to wait', back: 'Du brauchst nicht zu warten. / Du musst nicht warten.' }
    ],
    relatedTopics: ['a2-um-zu', 'a2-accusative-vs-dative']
  }),
  createA2Topic({
    id: 'a2-gern-lieber-am-liebsten',
    category: 'Everyday Structures',
    title: 'gern, lieber, am liebsten',
    shortDescription: 'Talk about likes and preferences in a natural German way.',
    whyItMatters: 'These words are useful for food, hobbies, work preferences, appointments, and choices.',
    difficulty: 'easy',
    estimatedMinutes: 18,
    prerequisites: ['a1-verb-gern', 'a2-comparative-superlative-irregular'],
    tags: ['preferences', 'gern', 'comparison'],
    lesson: {
      overview: 'German often uses gern with verbs to express liking an activity. Its comparison forms are lieber and am liebsten.',
      coreRule: 'Use verb + gern for like doing, verb + lieber for prefer doing, and am liebsten for favorite/prefer most.',
      detailedExplanation: [
        'Ich koche gern means I like cooking.',
        'Ich koche lieber zu Hause means I prefer cooking at home.',
        'Am liebsten koche ich am Wochenende means my favorite is cooking on the weekend.',
        'Lieber can compare two options with als: Ich trinke lieber Tee als Kaffee.',
        'This structure is often more natural than using mögen with another verb.'
      ],
      structurePatterns: [
        'Ich + verb + gern.',
        'Ich + verb + lieber + als ...',
        'Am liebsten + verb + subject ...',
        'Was machst du gern?'
      ],
      memoryTips: [
        'Gern belongs near the verb idea.',
        'Lieber is the preference version of gern, not of gut.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich mag gehen schwimmen".',
          whyWrong: 'For activities, verb + gern is more natural.',
          correctForm: 'Ich gehe gern schwimmen.'
        },
        {
          mistake: 'Saying "gerner".',
          whyWrong: 'The comparative of gern is lieber.',
          correctForm: 'Ich trinke lieber Tee.'
        },
        {
          mistake: 'Saying "am lieber".',
          whyWrong: 'The superlative is am liebsten.',
          correctForm: 'Am liebsten esse ich Pizza.'
        }
      ],
      examples: [
        { german: 'Ich lerne gern morgens.', english: 'I like studying in the morning.', breakdown: 'verb + gern.' },
        { german: 'Wir gehen gern spazieren.', english: 'We like going for walks.', breakdown: 'activity preference.' },
        { german: 'Ich trinke lieber Tee als Kaffee.', english: 'I prefer tea to coffee.', breakdown: 'lieber als.' },
        { german: 'Am liebsten arbeite ich von zu Hause.', english: 'Most of all I prefer working from home.', breakdown: 'am liebsten first.' },
        { german: 'Sie fährt lieber mit dem Fahrrad.', english: 'She prefers going by bike.', breakdown: 'preference with transport.' },
        { german: 'Was machst du am Wochenende gern?', english: 'What do you like doing on the weekend?', breakdown: 'question with gern.' }
      ],
      comparisons: [
        {
          concept: 'mögen vs gern',
          explanation: 'Ich mag Kaffee is good for nouns. Ich trinke gern Kaffee is natural for actions.'
        }
      ],
      quickSummary: [
        'Gern = like doing.',
        'Lieber = prefer doing.',
        'Am liebsten = like/prefer most.',
        'Use lieber als for comparisons.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the comparative of gern?',
          answer: 'lieber',
          explanation: 'Gern, lieber, am liebsten.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich trinke ___ Tee als Kaffee.',
          answer: 'lieber',
          explanation: 'Lieber compares preferences.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct superlative preference.',
          options: ['am gersten', 'am lieber', 'am liebsten'],
          correctIndex: 2,
          explanation: 'Gern -> lieber -> am liebsten.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I like cooking.',
          correctAnswer: 'Ich koche gern.',
          explanation: 'Use verb + gern for liking activities.'
        }
      ]
    },
    reviewCards: [
      { front: 'gern comparison', back: 'gern, lieber, am liebsten' },
      { front: 'I prefer tea to coffee', back: 'Ich trinke lieber Tee als Kaffee.' }
    ],
    relatedTopics: ['a2-comparative-superlative-irregular', 'a2-polite-requests-invitations-excuses']
  }),
  createA2Topic({
    id: 'a2-polite-requests-invitations-excuses',
    category: 'Everyday Structures',
    title: 'Polite Requests, Invitations, Appointments, and Excuses',
    shortDescription: 'Use könnte, würde, möchten, leider, and gern for social survival.',
    whyItMatters: 'Politeness grammar helps you sound respectful in shops, offices, work, and social life.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-modal-verbs-deeper', 'a2-imperative-politeness'],
    tags: ['politeness', 'requests', 'appointments'],
    lesson: {
      overview: 'A2 communication is not only correct grammar. You also need the right level of politeness.',
      coreRule: 'Use könnte/könnten, würde/würden, möchten, bitte, leider, and gern to make requests and excuses softer.',
      detailedExplanation: [
        'Könnten Sie ...? is a safe formal request: Könnten Sie das bitte wiederholen?',
        'Würdest du ...? is a softer informal request: Würdest du mir helfen?',
        'Ich möchte ... is polite for wants and bookings.',
        'Leider softens bad news or excuses: Leider kann ich nicht kommen.',
        'Gern appears in positive responses: Ja, gern. Ich komme gern.'
      ],
      structurePatterns: [
        'Könnten Sie bitte + infinitive?',
        'Würdest du bitte + infinitive?',
        'Ich möchte + noun/infinitive.',
        'Leider kann ich nicht ...',
        'Hätten Sie einen Termin frei?'
      ],
      memoryTips: [
        'Könnten Sie is your formal magic phrase.',
        'Leider before bad news makes the sentence softer.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "Ich will" in service situations.',
          whyWrong: 'It can sound too demanding.',
          correctForm: 'Ich möchte einen Termin vereinbaren.'
        },
        {
          mistake: 'Giving an excuse without leider in formal contexts.',
          whyWrong: 'Leider makes refusals and problems softer.',
          correctForm: 'Leider kann ich heute nicht kommen.'
        },
        {
          mistake: 'Using imperative when a polite question is better.',
          whyWrong: 'A command can sound rude to strangers or officials.',
          correctForm: 'Könnten Sie mir bitte helfen?'
        }
      ],
      examples: [
        { german: 'Könnten Sie mir bitte helfen?', english: 'Could you please help me?', breakdown: 'formal polite request.' },
        { german: 'Ich möchte einen Termin vereinbaren.', english: 'I would like to make an appointment.', breakdown: 'möchte + infinitive.' },
        { german: 'Hätten Sie morgen einen freien Termin?', english: 'Would you have a free appointment tomorrow?', breakdown: 'polite appointment request.' },
        { german: 'Leider kann ich heute nicht kommen.', english: 'Unfortunately I cannot come today.', breakdown: 'soft excuse.' },
        { german: 'Würdest du mich bitte zurückrufen?', english: 'Would you please call me back?', breakdown: 'soft informal request.' },
        { german: 'Möchtest du am Samstag mitkommen?', english: 'Would you like to come along on Saturday?', breakdown: 'invitation.' }
      ],
      comparisons: [
        {
          concept: 'will vs möchte',
          explanation: 'Ich will is direct. Ich möchte is polite and safer with strangers or service staff.'
        }
      ],
      quickSummary: [
        'Könnten Sie ...? is formal and polite.',
        'Würdest du ...? is soft informal.',
        'Ich möchte ... is polite for wants.',
        'Leider softens bad news.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which is more polite: Ich will einen Termin or Ich möchte einen Termin?',
          answer: 'Ich möchte einen Termin.',
          explanation: 'Möchte is softer and more polite.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Sie mir bitte helfen? (could, formal)',
          answer: 'Könnten',
          explanation: 'Könnten Sie is a polite formal request.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the soft excuse.',
          options: ['Ich komme nicht.', 'Leider kann ich nicht kommen.', 'Ich will nicht kommen.'],
          correctIndex: 1,
          explanation: 'Leider + kann nicht is polite and clear.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I would like to make an appointment.',
          correctAnswer: 'Ich möchte einen Termin vereinbaren.',
          explanation: 'Möchte is polite; vereinbaren means arrange.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formal polite request starter', back: 'Könnten Sie bitte ...?' },
      { front: 'Unfortunately I cannot come today', back: 'Leider kann ich heute nicht kommen.' }
    ],
    relatedTopics: ['a2-imperative-politeness', 'a2-modal-verbs-deeper']
  }),
  createA2Topic({
    id: 'a2-um-zu',
    category: 'Infinitive Clauses',
    title: 'um ... zu',
    shortDescription: 'Explain purpose with in order to.',
    whyItMatters: 'Um ... zu lets you explain why you do something in a compact, natural way.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a1-zu-infinitive-optional', 'a2-sentence-brackets'],
    tags: ['infinitive clauses', 'purpose', 'um zu'],
    lesson: {
      overview: 'Um ... zu expresses purpose when the subject of both actions is the same.',
      coreRule: 'Use um + details + zu + infinitive at the end to mean in order to.',
      detailedExplanation: [
        'The main clause says the action. The um...zu clause says the purpose.',
        'The infinitive goes at the end after zu: Ich lerne Deutsch, um in Deutschland zu arbeiten.',
        'If the verb is separable, zu goes between prefix and verb: anzurufen, einzukaufen, auszufüllen.',
        'Use um...zu when the subject is the same in both parts: I learn; I work.',
        'If the subjects are different, use damit instead.'
      ],
      structurePatterns: [
        'Ich lerne Deutsch, um ... zu + infinitive.',
        'Ich gehe zum Amt, um den Antrag abzugeben.',
        'Ich rufe an, um einen Termin zu machen.',
        'Separable: um das Formular auszufüllen.'
      ],
      memoryTips: [
        'Um opens the purpose door; zu closes it with the infinitive.',
        'Same subject? Um...zu is usually possible.'
      ],
      commonMistakes: [
        {
          mistake: 'Using um...zu with different subjects.',
          whyWrong: 'Um...zu usually requires the same subject.',
          correctForm: 'Ich lerne Deutsch, damit mein Alltag leichter wird.'
        },
        {
          mistake: 'Forgetting zu before the infinitive.',
          whyWrong: 'The structure needs zu.',
          correctForm: 'Ich lerne, um zu bestehen.'
        },
        {
          mistake: 'Putting zu before a separable prefix.',
          whyWrong: 'With separable verbs, zu goes between prefix and verb.',
          correctForm: 'um das Formular auszufüllen'
        }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um eine Arbeit zu finden.', english: 'I am learning German in order to find a job.', breakdown: 'same subject.' },
        { german: 'Wir gehen zum Bürgeramt, um uns anzumelden.', english: 'We are going to the citizens office to register.', breakdown: 'separable anmelden -> anzumelden.' },
        { german: 'Sie ruft an, um einen Termin zu vereinbaren.', english: 'She calls in order to make an appointment.', breakdown: 'purpose.' },
        { german: 'Ich spare Geld, um eine größere Wohnung zu mieten.', english: 'I am saving money to rent a bigger apartment.', breakdown: 'same subject.' },
        { german: 'Er geht früher los, um den Zug nicht zu verpassen.', english: 'He leaves earlier so as not to miss the train.', breakdown: 'nicht before zu infinitive.' },
        { german: 'Ich brauche Ruhe, um mich zu konzentrieren.', english: 'I need quiet in order to concentrate.', breakdown: 'reflexive infinitive.' }
      ],
      comparisons: [
        {
          concept: 'um...zu vs because',
          explanation: 'Um...zu gives purpose, not reason. Weil explains why something happened.'
        }
      ],
      quickSummary: [
        'Um...zu = in order to.',
        'Use when both actions have the same subject.',
        'Infinitive goes at the end.',
        'Separable verbs place zu inside: auszufüllen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Where does zu go with ausfüllen?',
          answer: 'auszufüllen',
          explanation: 'With separable verbs, zu goes between prefix and verb.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich lerne Deutsch, um Arbeit ___ finden.',
          answer: 'zu',
          explanation: 'Um...zu requires zu before the infinitive.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct purpose clause.',
          options: ['um eine Arbeit finden', 'um eine Arbeit zu finden', 'um zu eine Arbeit finden'],
          correctIndex: 1,
          explanation: 'Zu comes before the infinitive finden.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I call to make an appointment.',
          correctAnswer: 'Ich rufe an, um einen Termin zu machen.',
          explanation: 'Main action + purpose with um...zu.'
        }
      ]
    },
    reviewCards: [
      { front: 'um...zu meaning', back: 'in order to' },
      { front: 'ausfüllen with zu', back: 'auszufüllen' }
    ],
    relatedTopics: ['a2-damit-vs-um-zu', 'a2-zu-infinitive-common']
  }),
  createA2Topic({
    id: 'a2-zu-infinitive-common',
    category: 'Infinitive Clauses',
    title: 'zu + Infinitive after Common Expressions',
    shortDescription: 'Use phrases like es ist wichtig, Zeit haben, Lust haben, and versuchen.',
    whyItMatters: 'Zu + infinitive helps you express plans, opinions, and needs beyond short A1 sentences.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-um-zu'],
    tags: ['infinitive clauses', 'zu infinitive'],
    lesson: {
      overview: 'Some expressions naturally lead to zu + infinitive. At A2, focus on common chunks.',
      coreRule: 'Use zu before the infinitive after expressions like es ist wichtig, es ist möglich, Zeit haben, Lust haben, versuchen, anfangen, and vergessen.',
      detailedExplanation: [
        'Es ist wichtig, pünktlich zu sein means it is important to be on time.',
        'Ich habe keine Zeit, einkaufen zu gehen means I have no time to go shopping.',
        'Ich versuche, Deutsch zu sprechen means I try to speak German.',
        'With separable verbs, zu goes between prefix and verb: anzurufen, einzukaufen.',
        'No zu after modal verbs: Ich muss gehen, not ich muss zu gehen.'
      ],
      structurePatterns: [
        'Es ist wichtig, ... zu + infinitive.',
        'Ich habe Zeit, ... zu + infinitive.',
        'Ich versuche, ... zu + infinitive.',
        'Separable: anzurufen, einzukaufen.'
      ],
      memoryTips: [
        'Modal verbs do not take zu.',
        'Expression + comma + zu infinitive is a common written pattern.'
      ],
      commonMistakes: [
        {
          mistake: 'Adding zu after modal verbs.',
          whyWrong: 'Modal verbs use a bare infinitive.',
          correctForm: 'Ich muss gehen.'
        },
        {
          mistake: 'Forgetting zu after versuchen.',
          whyWrong: 'Versuchen usually takes zu + infinitive.',
          correctForm: 'Ich versuche, Deutsch zu sprechen.'
        },
        {
          mistake: 'Writing zu before a separable prefix.',
          whyWrong: 'Zu goes between prefix and verb core.',
          correctForm: 'Ich versuche, dich anzurufen.'
        }
      ],
      examples: [
        { german: 'Es ist wichtig, pünktlich zu sein.', english: 'It is important to be on time.', breakdown: 'es ist wichtig + zu.' },
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'I try to speak German every day.', breakdown: 'versuchen + zu.' },
        { german: 'Hast du Zeit, mir zu helfen?', english: 'Do you have time to help me?', breakdown: 'Zeit haben + zu.' },
        { german: 'Ich habe vergessen, den Arzt anzurufen.', english: 'I forgot to call the doctor.', breakdown: 'anrufen -> anzurufen.' },
        { german: 'Sie hat Lust, ins Kino zu gehen.', english: 'She feels like going to the cinema.', breakdown: 'Lust haben + zu.' },
        { german: 'Wir fangen an, die Wohnung zu putzen.', english: 'We start cleaning the apartment.', breakdown: 'anfangen + zu.' }
      ],
      comparisons: [
        {
          concept: 'Modal infinitive vs zu infinitive',
          explanation: 'Ich muss arbeiten has no zu. Ich versuche, zu arbeiten uses zu.'
        }
      ],
      quickSummary: [
        'Many expressions take zu + infinitive.',
        'No zu after modal verbs.',
        'Separable verbs insert zu: anzurufen.',
        'Common chunks: es ist wichtig, versuchen, Zeit haben, Lust haben.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Do modal verbs take zu before the infinitive?',
          answer: 'No',
          explanation: 'Ich muss gehen, not ich muss zu gehen.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich versuche, Deutsch ___ sprechen.',
          answer: 'zu',
          explanation: 'Versuchen takes zu + infinitive.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct separable zu form.',
          options: ['zu anrufen', 'anzurufen', 'anrufen zu'],
          correctIndex: 1,
          explanation: 'Zu goes between prefix and verb core.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: It is important to bring the documents.',
          correctAnswer: 'Es ist wichtig, die Unterlagen mitzubringen.',
          explanation: 'Mitbringen is separable: mitzubringen.'
        }
      ]
    },
    reviewCards: [
      { front: 'No zu after...', back: 'modal verbs: Ich muss gehen.' },
      { front: 'anrufen with zu', back: 'anzurufen' }
    ],
    relatedTopics: ['a2-um-zu', 'a2-sentence-brackets']
  }),
  createA2Topic({
    id: 'a2-damit-vs-um-zu',
    category: 'Infinitive Clauses',
    title: 'damit vs um ... zu',
    shortDescription: 'Choose the right purpose structure when subjects are same or different.',
    whyItMatters: 'This helps you explain goals clearly in family, work, school, and official situations.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['a2-um-zu', 'a2-subordinate-clauses'],
    tags: ['purpose clauses', 'damit', 'um zu'],
    lesson: {
      overview: 'Both damit and um...zu can express purpose, but they are used differently.',
      coreRule: 'Use um...zu when the subject is the same in both actions; use damit when the subject is different or when you want a full clause.',
      detailedExplanation: [
        'Same subject: Ich lerne Deutsch, um Arbeit zu finden. I learn; I find.',
        'Different subject: Ich spreche langsam, damit du mich verstehst. I speak; you understand.',
        'Damit is a subordinate connector, so the conjugated verb goes to the end.',
        'Um...zu has no conjugated verb in the purpose clause; it ends with zu + infinitive.',
        'At A2, use this contrast for clear practical sentences.'
      ],
      structurePatterns: [
        'same subject: ..., um ... zu + infinitive.',
        'different subject: ..., damit + subject + ... + verb.',
        'damit clause verb at end.',
        'um...zu clause infinitive at end.'
      ],
      memoryTips: [
        'Same actor? Um...zu.',
        'Different actor? Damit.'
      ],
      commonMistakes: [
        {
          mistake: 'Using um...zu with a second subject.',
          whyWrong: 'Um...zu does not contain a normal subject + conjugated verb clause.',
          correctForm: 'Ich helfe dir, damit du schneller fertig bist.'
        },
        {
          mistake: 'Forgetting verb-final word order after damit.',
          whyWrong: 'Damit introduces a subordinate clause.',
          correctForm: 'damit du mich verstehst'
        },
        {
          mistake: 'Using damit when a simple um...zu clause is cleaner.',
          whyWrong: 'With same subject, um...zu is shorter and natural.',
          correctForm: 'Ich spare Geld, um ein Auto zu kaufen.'
        }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um eine Ausbildung zu machen.', english: 'I am learning German in order to do vocational training.', breakdown: 'same subject.' },
        { german: 'Ich spreche langsam, damit du mich verstehst.', english: 'I speak slowly so that you understand me.', breakdown: 'different subjects.' },
        { german: 'Wir gehen früh los, um den Zug zu bekommen.', english: 'We leave early to catch the train.', breakdown: 'same subject.' },
        { german: 'Ich schreibe es auf, damit ich es nicht vergesse.', english: 'I write it down so that I do not forget it.', breakdown: 'damit with full clause.' },
        { german: 'Sie arbeitet mehr, um Geld zu sparen.', english: 'She works more to save money.', breakdown: 'same subject.' },
        { german: 'Er macht das Fenster zu, damit das Baby schlafen kann.', english: 'He closes the window so that the baby can sleep.', breakdown: 'different subjects.' }
      ],
      comparisons: [
        {
          concept: 'Subject test',
          explanation: 'If the doer of both actions is the same, um...zu usually works. If not, use damit.'
        }
      ],
      quickSummary: [
        'Um...zu = same subject purpose.',
        'Damit = full purpose clause, often different subject.',
        'Damit sends the verb to the end.',
        'Um...zu ends with zu + infinitive.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which structure is best when the subjects are different?',
          answer: 'damit',
          explanation: 'Damit allows a full clause with a subject.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich spreche langsam, ___ du mich verstehst.',
          answer: 'damit',
          explanation: 'Different subjects: ich speak, du understand.'
        }
      ],
      multipleChoice: [
        {
          question: 'Choose the correct same-subject sentence.',
          options: ['Ich lerne Deutsch, um Arbeit zu finden.', 'Ich lerne Deutsch, damit Arbeit zu finden.', 'Ich lerne Deutsch, um ich Arbeit finde.'],
          correctIndex: 0,
          explanation: 'Same subject uses um...zu.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Say: I close the door so that the child can sleep.',
          correctAnswer: 'Ich mache die Tür zu, damit das Kind schlafen kann.',
          explanation: 'Different subjects require damit; kann goes to clause end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Same subject purpose', back: 'um ... zu' },
      { front: 'Different subject purpose', back: 'damit + verb at end' }
    ],
    relatedTopics: ['a2-um-zu', 'a2-subordinate-clauses']
  }),
  createA2Topic({
    id: 'a2-indirect-questions',
    category: 'Infinitive Clauses',
    title: 'Indirect Questions with ob and W-Words',
    shortDescription: 'Ask polite embedded questions with verb-final word order.',
    whyItMatters: 'Indirect questions sound polite and are extremely useful in offices, phone calls, and emails.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-subordinate-clauses', 'a2-preposition-question-words'],
    tags: ['indirect questions', 'ob', 'w-questions', 'word order'],
    lesson: {
      overview: 'Indirect questions embed a question inside another sentence. The embedded clause uses subordinate word order.',
      coreRule: 'Use ob for yes/no indirect questions and w-words for information questions; put the conjugated verb at the end.',
      detailedExplanation: [
        'Direct: Kommt er? Indirect: Ich weiß nicht, ob er kommt.',
        'Direct: Wann beginnt der Kurs? Indirect: Können Sie mir sagen, wann der Kurs beginnt?',
        'Ob is only for yes/no questions, not for when/where/why.',
        'Indirect questions are useful for polite requests: Können Sie mir sagen, wo der Eingang ist?',
        'The embedded question is a subordinate clause, so the verb goes to the end.'
      ],
      structurePatterns: [
        'Ich weiß nicht, ob + subject + ... + verb.',
        'Können Sie mir sagen, wann + subject + ... + verb?',
        'Weißt du, wo + subject + ... + verb?',
        'Ich frage, wie viel ... kostet.'
      ],
      memoryTips: [
        'Indirect question = polite question with verb at the end.',
        'Ob is for yes/no uncertainty.'
      ],
      commonMistakes: [
        {
          mistake: 'Keeping direct question word order inside the indirect question.',
          whyWrong: 'Indirect questions use subordinate word order.',
          correctForm: 'Ich weiß nicht, wann der Zug kommt.'
        },
        {
          mistake: 'Using ob with a w-question.',
          whyWrong: 'Use the original w-word for information questions.',
          correctForm: 'Ich weiß nicht, wo der Eingang ist.'
        },
        {
          mistake: 'Forgetting the polite frame in formal settings.',
          whyWrong: 'Können Sie mir sagen ... sounds more polite than a bare question.',
          correctForm: 'Können Sie mir sagen, wann der Termin ist?'
        }
      ],
      examples: [
        { german: 'Ich weiß nicht, ob der Termin heute ist.', english: 'I do not know whether the appointment is today.', breakdown: 'ob + verb at end.' },
        { german: 'Können Sie mir sagen, wo der Eingang ist?', english: 'Can you tell me where the entrance is?', breakdown: 'polite indirect w-question.' },
        { german: 'Weißt du, wann der Kurs beginnt?', english: 'Do you know when the course starts?', breakdown: 'beginnt at end.' },
        { german: 'Ich frage, wie viel das Ticket kostet.', english: 'I ask how much the ticket costs.', breakdown: 'kosten at end conjugated.' },
        { german: 'Kannst du prüfen, ob die Datei angekommen ist?', english: 'Can you check whether the file arrived?', breakdown: 'Perfekt in indirect question.' },
        { german: 'Ich weiß nicht, mit wem ich sprechen soll.', english: 'I do not know whom I should speak with.', breakdown: 'preposition question + modal at end.' }
      ],
      comparisons: [
        {
          concept: 'Direct vs indirect',
          explanation: 'Direct: Wo ist der Eingang? Indirect: Können Sie mir sagen, wo der Eingang ist?'
        }
      ],
      quickSummary: [
        'Ob = whether/if for yes-no questions.',
        'W-words remain for information questions.',
        'Indirect question verb goes to the end.',
        'Very useful for polite German.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What word introduces an indirect yes/no question?',
          answer: 'ob',
          explanation: 'Ob means whether/if.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ob er morgen ___. (kommen)',
          answer: 'kommt',
          explanation: 'The conjugated verb goes to the end.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which indirect question is correct?',
          options: ['Ich weiß nicht, wo ist der Eingang.', 'Ich weiß nicht, wo der Eingang ist.', 'Ich weiß nicht, ob wo der Eingang ist.'],
          correctIndex: 1,
          explanation: 'W-question word stays, verb goes to the end.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Ask politely: Can you tell me when the train comes?',
          correctAnswer: 'Können Sie mir sagen, wann der Zug kommt?',
          explanation: 'Indirect question with wann and verb at the end.'
        }
      ]
    },
    reviewCards: [
      { front: 'Indirect yes/no question word', back: 'ob' },
      { front: 'Polite "Where is the entrance?"', back: 'Können Sie mir sagen, wo der Eingang ist?' }
    ],
    relatedTopics: ['a2-subordinate-clauses', 'a2-preposition-question-words']
  })
];
