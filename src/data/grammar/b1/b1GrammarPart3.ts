import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart3: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-connectors-consequence-contrast',
    category: 'Connectors',
    title: 'Consequence and Contrast Connectors',
    shortDescription: 'Use deshalb, deswegen, daher, trotzdem, dennoch, allerdings, and jedoch to connect ideas smoothly.',
    whyItMatters: 'B1 speakers need to explain problems, reasons, and surprises without sounding like every sentence is separate.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'writing', 'word order'],
    lesson: {
      overview: 'These connectors help you build clear text flow: reasons lead to consequences, and expected results can be contrasted with reality.',
      coreRule: 'Adverbial connectors such as deshalb, deswegen, daher, trotzdem, dennoch, allerdings, and jedoch usually take position 1 and cause inversion.',
      detailedExplanation: [
        'Deshalb, deswegen, and daher mean therefore or for that reason. They point back to a reason that was already mentioned.',
        'Trotzdem and dennoch mean nevertheless. They show that the second action happens even though the first fact would suggest something else.',
        'Allerdings and jedoch often mean however. They are common in written B1 emails, complaints, and short reports.',
        'When these connectors begin a clause, the conjugated verb comes immediately after them.',
        'You can often replace a long weil-clause with a shorter connector sentence to make writing clearer.'
      ],
      structurePatterns: [
        'Reason. Deshalb + verb + subject + ...',
        'Problem. Trotzdem + verb + subject + ...',
        'Statement. Allerdings/Jedoch + verb + subject + ...',
        'Main clause, deshalb/deswegen/daher + verb + subject + ...'
      ],
      memoryTips: [
        'Deshalb gives a result; trotzdem gives a surprise.',
        'Connector first means verb second.',
        'Daher sounds a little more written/formal than deshalb.'
      ],
      commonMistakes: [
        { mistake: 'Deshalb ich komme später.', whyWrong: 'Deshalb takes position 1, so the verb must be position 2.', correctForm: 'Deshalb komme ich später.' },
        { mistake: 'Trotzdem ich gehe zur Arbeit.', whyWrong: 'Trotzdem is not obwohl; it causes inversion in a main clause.', correctForm: 'Trotzdem gehe ich zur Arbeit.' },
        { mistake: 'Using deshalb for contrast.', whyWrong: 'Deshalb shows consequence, not surprise.', correctForm: 'Ich bin krank. Trotzdem gehe ich.' }
      ],
      examples: [
        { german: 'Der Zug ist ausgefallen. Deshalb komme ich später.', english: 'The train was canceled. That is why I am coming later.', breakdown: 'Deshalb introduces the consequence.' },
        { german: 'Ich habe die E-Mail nicht bekommen, deswegen konnte ich nicht antworten.', english: 'I did not receive the email, so I could not reply.', breakdown: 'Deswegen takes position 1 in the second clause.' },
        { german: 'Der Antrag war unvollständig. Daher wurde er zurückgeschickt.', english: 'The application was incomplete. Therefore it was sent back.', breakdown: 'Daher sounds suitable for written German.' },
        { german: 'Ich bin erkältet. Trotzdem gehe ich kurz einkaufen.', english: 'I have a cold. Nevertheless, I am going shopping briefly.', breakdown: 'Trotzdem creates contrast.' },
        { german: 'Die Wohnung ist klein. Dennoch gefällt sie mir sehr.', english: 'The apartment is small. Nevertheless, I like it very much.', breakdown: 'Dennoch is a more written contrast connector.' },
        { german: 'Der Preis ist gut. Allerdings liegt die Wohnung weit außerhalb.', english: 'The price is good. However, the apartment is far outside the city.', breakdown: 'Allerdings adds an important limitation.' }
      ],
      comparisons: [
        { concept: 'Weil vs deshalb', explanation: 'Weil introduces a reason clause; deshalb introduces the result in a main clause.' },
        { concept: 'Obwohl vs trotzdem', explanation: 'Obwohl sends the verb to the end; trotzdem causes inversion in a main clause.' }
      ],
      quickSummary: [
        'Deshalb/deswegen/daher show consequence.',
        'Trotzdem/dennoch show contrast.',
        'Allerdings/jedoch add a limitation or correction.',
        'Most of these connectors cause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Deshalb ich rufe später an."', answer: 'Deshalb rufe ich später an.', explanation: 'Deshalb is position 1, so the verb comes next.' },
        { question: 'Which connector shows contrast: deshalb or trotzdem?', answer: 'trotzdem', explanation: 'Trotzdem means nevertheless.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Termin wurde abgesagt. ___ brauche ich einen neuen Termin. (therefore)', answer: 'Deshalb', explanation: 'Deshalb introduces the result.' },
        { sentence: 'Ich war müde. ___ habe ich den Brief noch geschrieben. (nevertheless)', answer: 'Trotzdem', explanation: 'Trotzdem introduces a surprising contrast.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Trotzdem ich gehe zum Arzt.', 'Trotzdem gehe ich zum Arzt.', 'Trotzdem zum Arzt gehe ich.'], correctIndex: 1, explanation: 'Trotzdem causes inversion.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The train was late, therefore I missed the appointment.', correctAnswer: 'Der Zug hatte Verspätung, deshalb habe ich den Termin verpasst.', explanation: 'Use deshalb with inverted word order.' }
      ]
    },
    reviewCards: [
      { front: 'deshalb/deswegen/daher', back: 'Consequence: Deshalb komme ich später.' },
      { front: 'trotzdem/dennoch', back: 'Contrast: Trotzdem komme ich.' }
    ],
    relatedTopics: ['b1-connector-effects', 'b1-obwohl-damit-sodass']
  }),
  createB1Topic({
    id: 'b1-connectors-addition-limitation',
    category: 'Connectors',
    title: 'Addition and Limitation Connectors',
    shortDescription: 'Use außerdem, zusätzlich, allerdings, jedoch, and zwar ... aber to add or limit information.',
    whyItMatters: 'Emails, complaints, and opinions sound more mature when you can add details and then limit them clearly.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'text flow', 'formal writing'],
    lesson: {
      overview: 'B1 German often asks you to explain more than one side of a situation. Addition connectors add supporting details; limitation connectors soften or correct the point.',
      coreRule: 'Außerdem and zusätzlich add information; allerdings and jedoch limit or contrast it. Adverbial connectors normally cause inversion when they start the clause.',
      detailedExplanation: [
        'Außerdem means besides or also. It is common in spoken and written German.',
        'Zusätzlich means additionally and often appears in formal contexts, such as fees, documents, or requirements.',
        'Allerdings and jedoch introduce a limitation, exception, or contrast.',
        'Zwar ... aber means it is true that ... but. Zwar often stands near the beginning of the first clause, and aber introduces the real contrast.',
        'These connectors help you avoid repeating und and aber too often.'
      ],
      structurePatterns: [
        'Außerdem + verb + subject + ...',
        'Zusätzlich + verb + subject + ...',
        'Allerdings/Jedoch + verb + subject + ...',
        'Zwar + verb + subject + ..., aber + subject + verb + ...'
      ],
      memoryTips: [
        'Außerdem adds; allerdings limits.',
        'Zwar prepares a contrast; aber delivers it.',
        'Use zusätzlich when you mean an extra requirement, cost, or step.'
      ],
      commonMistakes: [
        { mistake: 'Außerdem ich brauche eine Kopie.', whyWrong: 'Außerdem causes inversion.', correctForm: 'Außerdem brauche ich eine Kopie.' },
        { mistake: 'Zwar die Wohnung ist teuer, aber sie ist zentral.', whyWrong: 'With zwar at the front, the verb must be second.', correctForm: 'Zwar ist die Wohnung teuer, aber sie ist zentral.' },
        { mistake: 'Using jedoch with und word order after it starts the clause.', whyWrong: 'Jedoch often behaves like an adverbial connector.', correctForm: 'Jedoch ist der Termin ungünstig.' }
      ],
      examples: [
        { german: 'Ich brauche einen Termin. Außerdem brauche ich eine neue Bescheinigung.', english: 'I need an appointment. Besides that, I need a new certificate.', breakdown: 'Außerdem adds a second point.' },
        { german: 'Zusätzlich müssen Sie den Mietvertrag mitbringen.', english: 'Additionally, you must bring the rental contract.', breakdown: 'Zusätzlich fits official instructions.' },
        { german: 'Der Kurs gefällt mir. Allerdings ist er ziemlich teuer.', english: 'I like the course. However, it is quite expensive.', breakdown: 'Allerdings limits the positive point.' },
        { german: 'Die Antwort war freundlich. Jedoch war sie nicht hilfreich.', english: 'The reply was friendly. However, it was not helpful.', breakdown: 'Jedoch sounds written and formal.' },
        { german: 'Zwar habe ich schon angerufen, aber ich habe niemanden erreicht.', english: 'It is true that I already called, but I reached no one.', breakdown: 'Zwar ... aber sets up contrast.' },
        { german: 'Der Job ist interessant, aber die Arbeitszeiten sind schwierig.', english: 'The job is interesting, but the working hours are difficult.', breakdown: 'Aber keeps normal main-clause word order.' }
      ],
      comparisons: [
        { concept: 'Außerdem vs zusätzlich', explanation: 'Außerdem is general addition; zusätzlich often means extra or in addition to what already exists.' },
        { concept: 'Aber vs jedoch', explanation: 'Aber is neutral and common; jedoch often sounds more written.' }
      ],
      quickSummary: [
        'Außerdem and zusätzlich add information.',
        'Allerdings and jedoch limit information.',
        'Zwar ... aber highlights two sides.',
        'Adverbial connectors usually cause inversion.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Außerdem ich habe eine Frage."', answer: 'Außerdem habe ich eine Frage.', explanation: 'The verb follows außerdem.' }
      ],
      fillInTheBlank: [
        { sentence: '___ ist die Wohnung klein, aber sie ist sehr hell.', answer: 'Zwar', explanation: 'Zwar prepares the contrast with aber.' }
      ],
      multipleChoice: [
        { question: 'Which connector means "additionally"?', options: ['jedoch', 'zusätzlich', 'trotzdem'], correctIndex: 1, explanation: 'Zusätzlich means additionally.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The answer was fast, however it was not clear.', correctAnswer: 'Die Antwort war schnell, jedoch war sie nicht klar.', explanation: 'Jedoch introduces the limitation.' }
      ]
    },
    reviewCards: [
      { front: 'Außerdem word order', back: 'Außerdem brauche ich...' },
      { front: 'Zwar ... aber', back: 'Zwar ist es teuer, aber es ist wichtig.' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-paired-connectors',
    category: 'Connectors',
    title: 'Paired Connectors',
    shortDescription: 'Use entweder ... oder, weder ... noch, sowohl ... als auch, and nicht nur ... sondern auch.',
    whyItMatters: 'Paired connectors help you compare options, reject options, and present balanced opinions in B1 speaking and writing.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'comparison', 'text flow'],
    lesson: {
      overview: 'Paired connectors connect two parallel ideas. They are useful for choices, lists, and stronger arguments.',
      coreRule: 'Keep the two connected parts grammatically parallel: noun with noun, verb phrase with verb phrase, or clause with clause.',
      detailedExplanation: [
        'Entweder ... oder means either ... or. It presents a choice between two possibilities.',
        'Weder ... noch means neither ... nor. It negates both options, so do not add another nicht.',
        'Sowohl ... als auch means both ... and. It is common in formal descriptions.',
        'Nicht nur ... sondern auch means not only ... but also. The second part adds something stronger or extra.',
        'These connectors often sound more advanced than repeating und, oder, and nicht.'
      ],
      structurePatterns: [
        'Entweder + option A + oder + option B',
        'Weder + option A + noch + option B',
        'Sowohl + option A + als auch + option B',
        'Nicht nur + option A + sondern auch + option B'
      ],
      memoryTips: [
        'Weder already means not; do not add nicht.',
        'Sowohl is positive; weder is negative.',
        'Keep both sides grammatically similar.'
      ],
      commonMistakes: [
        { mistake: 'Ich habe weder Zeit noch nicht Geld.', whyWrong: 'Weder ... noch already negates both parts.', correctForm: 'Ich habe weder Zeit noch Geld.' },
        { mistake: 'Sowohl der Chef und die Kollegin kommen.', whyWrong: 'Sowohl pairs with als auch, not und.', correctForm: 'Sowohl der Chef als auch die Kollegin kommen.' },
        { mistake: 'Nicht nur ich brauche Hilfe, sondern auch Dokumente.', whyWrong: 'The two parts are not parallel.', correctForm: 'Ich brauche nicht nur Hilfe, sondern auch Dokumente.' }
      ],
      examples: [
        { german: 'Entweder rufe ich heute an oder ich schreibe morgen eine E-Mail.', english: 'Either I will call today or I will write an email tomorrow.', breakdown: 'Two action choices.' },
        { german: 'Wir können entweder den früheren Zug nehmen oder später fahren.', english: 'We can either take the earlier train or travel later.', breakdown: 'Entweder ... oder connects two options.' },
        { german: 'Ich habe weder eine Antwort noch eine Bestätigung bekommen.', english: 'I received neither an answer nor a confirmation.', breakdown: 'Weder ... noch negates both nouns.' },
        { german: 'Der Kurs ist sowohl praktisch als auch gut organisiert.', english: 'The course is both practical and well organized.', breakdown: 'Two positive qualities.' },
        { german: 'Sie spricht sowohl mit dem Vermieter als auch mit der Hausverwaltung.', english: 'She speaks both with the landlord and with the property management.', breakdown: 'Parallel prepositional phrases.' },
        { german: 'Ich muss nicht nur das Formular ausfüllen, sondern auch einen Nachweis hochladen.', english: 'I must not only fill out the form, but also upload proof.', breakdown: 'The second part adds another requirement.' }
      ],
      comparisons: [
        { concept: 'Sowohl ... als auch vs nicht nur ... sondern auch', explanation: 'Both add two positive ideas; nicht nur ... sondern auch often emphasizes the second idea more strongly.' }
      ],
      quickSummary: [
        'Entweder ... oder gives choices.',
        'Weder ... noch negates both options.',
        'Sowohl ... als auch adds two positives.',
        'Parallel grammar makes paired connectors sound natural.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "weder Zeit noch nicht Geld"', answer: 'weder Zeit noch Geld', explanation: 'No extra nicht after weder.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sowohl meine Kollegin ___ auch mein Chef kommen zur Besprechung.', answer: 'als', explanation: 'The pair is sowohl ... als auch.' }
      ],
      multipleChoice: [
        { question: 'Which pair means "neither ... nor"?', options: ['entweder ... oder', 'weder ... noch', 'nicht nur ... sondern auch'], correctIndex: 1, explanation: 'Weder ... noch negates both parts.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: I need not only an appointment, but also a confirmation.', correctAnswer: 'Ich brauche nicht nur einen Termin, sondern auch eine Bestätigung.', explanation: 'Use parallel noun phrases.' }
      ]
    },
    reviewCards: [
      { front: 'weder ... noch', back: 'neither ... nor, no extra nicht' },
      { front: 'sowohl ... als auch', back: 'both ... and' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-everyday-opinions-agreement']
  }),
  createB1Topic({
    id: 'b1-einerseits-text-flow',
    category: 'Connectors',
    title: 'Einerseits ... Andererseits',
    shortDescription: 'Build balanced arguments with einerseits ... andererseits and related text-flow phrases.',
    whyItMatters: 'B1 exams and real emails often ask you to explain advantages and disadvantages clearly.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-connectors-addition-limitation'],
    tags: ['opinion', 'writing', 'connectors'],
    lesson: {
      overview: 'Einerseits ... andererseits means on the one hand ... on the other hand. It helps you present both sides of a situation.',
      coreRule: 'Use einerseits for the first side and andererseits for the second side; both often cause inversion when they begin a clause.',
      detailedExplanation: [
        'Einerseits introduces one argument, advantage, or fact.',
        'Andererseits introduces the opposing or balancing point.',
        'In written German, this pair helps your text feel organized and fair.',
        'You can combine it with opinion phrases such as meiner Meinung nach, ich finde, and ich halte das für.',
        'Do not overuse it in very short answers; use it when there are genuinely two sides.'
      ],
      structurePatterns: [
        'Einerseits + verb + subject + ..., andererseits + verb + subject + ...',
        'Einerseits ist ..., andererseits ist ...',
        'Auf der einen Seite ..., auf der anderen Seite ...',
        'Meiner Meinung nach + verb + subject + ...'
      ],
      memoryTips: [
        'Einerseits opens the first hand; andererseits opens the second hand.',
        'Use it for balanced thinking, not for random lists.',
        'Position 1 connector means verb second.'
      ],
      commonMistakes: [
        { mistake: 'Einerseits die Wohnung ist zentral.', whyWrong: 'The verb should come second after einerseits.', correctForm: 'Einerseits ist die Wohnung zentral.' },
        { mistake: 'Using andererseits without a real contrast.', whyWrong: 'Andererseits should balance or contrast the first point.', correctForm: 'Einerseits ist sie teuer, andererseits liegt sie zentral.' },
        { mistake: 'Repeating aber after andererseits unnecessarily.', whyWrong: 'Andererseits already shows contrast.', correctForm: 'Andererseits sind die Nebenkosten niedrig.' }
      ],
      examples: [
        { german: 'Einerseits ist die Wohnung teuer, andererseits liegt sie sehr zentral.', english: 'On the one hand the apartment is expensive, on the other hand it is very central.', breakdown: 'Balanced housing opinion.' },
        { german: 'Einerseits möchte ich den Job, andererseits sind die Arbeitszeiten schwierig.', english: 'On the one hand I want the job, on the other hand the working hours are difficult.', breakdown: 'Two sides of a work decision.' },
        { german: 'Auf der einen Seite ist Online-Lernen flexibel, auf der anderen Seite fehlt mir der direkte Kontakt.', english: 'On one side online learning is flexible, on the other side I miss direct contact.', breakdown: 'Alternative phrase with the same function.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Radwege bauen.', english: 'In my opinion, the city should build more bike lanes.', breakdown: 'Opinion phrase with inversion.' },
        { german: 'Ich halte den Vorschlag für sinnvoll, weil er Kosten spart.', english: 'I consider the suggestion sensible because it saves costs.', breakdown: 'B1 opinion pattern.' },
        { german: 'Trotz der Nachteile finde ich die Lösung praktisch.', english: 'Despite the disadvantages, I find the solution practical.', breakdown: 'Short balanced conclusion.' }
      ],
      comparisons: [
        { concept: 'Einerseits vs zwar', explanation: 'Einerseits presents two sides evenly; zwar ... aber often makes the second point more important.' }
      ],
      quickSummary: [
        'Use einerseits ... andererseits for two sides.',
        'Both words can cause inversion.',
        'Good B1 opinions need reasons and balance.',
        'Avoid using the pair when there is no real contrast.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Einerseits die Miete ist hoch."', answer: 'Einerseits ist die Miete hoch.', explanation: 'Verb second after einerseits.' }
      ],
      fillInTheBlank: [
        { sentence: 'Einerseits ist der Kurs teuer, ___ ist er sehr gut.', answer: 'andererseits', explanation: 'Andererseits balances the first point.' }
      ],
      multipleChoice: [
        { question: 'Which phrase gives a balanced two-sided argument?', options: ['einerseits ... andererseits', 'weder ... noch', 'seitdem ... nachdem'], correctIndex: 0, explanation: 'Einerseits ... andererseits means on the one hand ... on the other hand.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: On the one hand the job is interesting, on the other hand it is far away.', correctAnswer: 'Einerseits ist der Job interessant, andererseits ist er weit weg.', explanation: 'Use inversion after both connectors.' }
      ]
    },
    reviewCards: [
      { front: 'einerseits ... andererseits', back: 'on the one hand ... on the other hand' },
      { front: 'Opinion phrase', back: 'Meiner Meinung nach sollte...' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-everyday-opinions-agreement']
  }),
  createB1Topic({
    id: 'b1-adjective-comparison-review',
    category: 'Adjectives',
    title: 'Comparison Review for B1',
    shortDescription: 'Use comparatives and superlatives accurately in opinions and descriptions.',
    whyItMatters: 'You often compare apartments, courses, jobs, products, and cities at B1.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-comparative-superlative-irregular'],
    tags: ['adjectives', 'comparison', 'opinions'],
    lesson: {
      overview: 'B1 comparison is not just bigger/smaller. You compare options and justify decisions.',
      coreRule: 'Use comparative + als for unequal comparison, so ... wie for equal comparison, and am + -sten for superlative predicate forms.',
      detailedExplanation: [
        'Most comparatives add -er: schneller, billiger, wichtiger.',
        'Many one-syllable adjectives add an umlaut: alt -> älter, groß -> größer, jung -> jünger.',
        'Use als for than: größer als, besser als, teurer als.',
        'Use so ... wie for as ... as: so teuer wie, so gut wie.',
        'Use am besten, am liebsten, am wichtigsten when the adjective is not directly before a noun.'
      ],
      structurePatterns: [
        'Adjective + -er + als',
        'so + adjective + wie',
        'am + adjective + -sten',
        'der/die/das + adjective ending + noun'
      ],
      memoryTips: [
        'Unequal uses als; equal uses wie.',
        'Am besten is usually easier than der beste when no noun follows.',
        'Gern compares as lieber and am liebsten.'
      ],
      commonMistakes: [
        { mistake: 'größer wie', whyWrong: 'Unequal comparison uses als.', correctForm: 'größer als' },
        { mistake: 'mehr gut', whyWrong: 'Gut has an irregular comparative.', correctForm: 'besser' },
        { mistake: 'am gutesten', whyWrong: 'Gut has an irregular superlative.', correctForm: 'am besten' }
      ],
      examples: [
        { german: 'Diese Wohnung ist größer als meine alte Wohnung.', english: 'This apartment is bigger than my old apartment.', breakdown: 'Unequal comparison with als.' },
        { german: 'Der neue Kurs ist genauso teuer wie der alte.', english: 'The new course is just as expensive as the old one.', breakdown: 'Equal comparison with so/genauso ... wie.' },
        { german: 'Ich finde den zweiten Termin besser.', english: 'I find the second appointment better.', breakdown: 'Irregular comparative of gut.' },
        { german: 'Am wichtigsten ist die Krankenversicherung.', english: 'The most important thing is health insurance.', breakdown: 'Superlative predicate form.' },
        { german: 'Ich arbeite lieber vormittags als abends.', english: 'I prefer working in the morning rather than in the evening.', breakdown: 'Gern -> lieber.' },
        { german: 'Der schnellste Weg ist die U-Bahn.', english: 'The fastest way is the subway.', breakdown: 'Superlative before a noun needs adjective ending.' }
      ],
      quickSummary: [
        'Use als for unequal comparisons.',
        'Use so/genauso ... wie for equality.',
        'Gut/besser/am besten and gern/lieber/am liebsten are essential.',
        'Superlatives before nouns need endings.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "besser wie"', answer: 'besser als', explanation: 'Unequal comparisons use als.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der neue Job ist interessanter ___ der alte.', answer: 'als', explanation: 'Use als for than.' }
      ],
      multipleChoice: [
        { question: 'What is the superlative of gut?', options: ['am gutesten', 'am besten', 'mehr gut'], correctIndex: 1, explanation: 'Gut is irregular.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The train is faster than the bus.', correctAnswer: 'Der Zug ist schneller als der Bus.', explanation: 'Comparative + als.' }
      ]
    },
    reviewCards: [
      { front: 'than in comparisons', back: 'als' },
      { front: 'as ... as', back: 'so/genauso ... wie' }
    ],
    relatedTopics: ['b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-adjective-endings-all-patterns',
    category: 'Adjectives',
    title: 'Adjective Endings Across Article Patterns',
    shortDescription: 'Strengthen adjective endings after definite, indefinite, and no article patterns.',
    whyItMatters: 'Correct endings make written B1 German much clearer, especially in formal emails and descriptions.',
    difficulty: 'hard',
    estimatedMinutes: 34,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'cases', 'declension'],
    lesson: {
      overview: 'At B1, adjective endings appear in longer noun phrases: der neue Mietvertrag, einen wichtigen Nachweis, mit gutem Grund.',
      coreRule: 'If the article clearly shows gender/case, the adjective often takes -e or -en. If no article shows the signal, the adjective carries more information.',
      detailedExplanation: [
        'After der-words, the article carries most of the grammar signal, so adjectives are often weak: der neue Vertrag, mit dem neuen Vertrag.',
        'After ein-words, some forms do not show the full signal, so the adjective must help: ein neuer Vertrag, ein neues Formular.',
        'Without an article, the adjective carries the case/gender signal more strongly: mit gutem Grund, frische Luft, kaltes Wasser.',
        'Dative plural is very stable: mit den neuen Kollegen, mit neuen Kollegen.',
        'At B1, focus on high-frequency patterns instead of memorizing every table at once.'
      ],
      structurePatterns: [
        'der/die/das + adjective + -e/-en + noun',
        'ein/eine/ein + adjective signal + noun',
        'no article + stronger adjective ending + noun',
        'dative often uses -en after an article'
      ],
      memoryTips: [
        'Ask: who carries the grammar signal, the article or the adjective?',
        'Dative is an -en-friendly zone.',
        'Practice noun phrases from real life: wichtiger Termin, neue Adresse, mit gutem Grund.'
      ],
      commonMistakes: [
        { mistake: 'ein neue Vertrag', whyWrong: 'Masculine nominative after ein needs adjective -er.', correctForm: 'ein neuer Vertrag' },
        { mistake: 'mit gut Grund', whyWrong: 'Dative masculine without article needs -em.', correctForm: 'mit gutem Grund' },
        { mistake: 'die alten Wohnung', whyWrong: 'Feminine nominative with die needs -e.', correctForm: 'die alte Wohnung' }
      ],
      examples: [
        { german: 'Der neue Mietvertrag liegt auf dem Tisch.', english: 'The new rental contract is on the table.', breakdown: 'Definite article, adjective -e.' },
        { german: 'Ich habe einen wichtigen Nachweis vergessen.', english: 'I forgot an important proof/document.', breakdown: 'Masculine accusative after einen, adjective -en.' },
        { german: 'Wir suchen eine helle Wohnung mit niedrigen Nebenkosten.', english: 'We are looking for a bright apartment with low additional costs.', breakdown: 'Eine helle; dative plural after mit: niedrigen.' },
        { german: 'Mit gutem Grund habe ich den Termin verschoben.', english: 'I postponed the appointment for good reason.', breakdown: 'No article, dative masculine: gutem.' },
        { german: 'Frische Luft hilft mir bei Kopfschmerzen.', english: 'Fresh air helps me with headaches.', breakdown: 'No article feminine nominative: frische.' },
        { german: 'Das ausgefüllte Formular muss unterschrieben werden.', english: 'The completed form must be signed.', breakdown: 'Participial adjective with ending.' }
      ],
      quickSummary: [
        'Der-words usually make adjectives weak.',
        'Ein-words sometimes make adjectives carry the missing signal.',
        'No article means stronger adjective endings.',
        'Dative often pushes adjectives toward -en or strong dative endings.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "ein wichtig Termin"', answer: 'ein wichtiger Termin', explanation: 'Masculine nominative needs -er after ein.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich brauche einen neu___ Ausweis.', answer: 'en', explanation: 'Masculine accusative after einen takes -en.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is correct?', options: ['mit gutem Grund', 'mit guter Grund', 'mit guten Grund'], correctIndex: 0, explanation: 'Dative masculine without article: gutem Grund.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: I need a new certificate.', correctAnswer: 'Ich brauche eine neue Bescheinigung.', explanation: 'Feminine accusative with eine uses neue.' }
      ]
    },
    reviewCards: [
      { front: 'ein + masculine nominative adjective', back: 'ein neuer Vertrag' },
      { front: 'dative masculine no article', back: 'mit gutem Grund' }
    ],
    relatedTopics: ['b1-adjective-nominalization', 'b1-genitive-intro-articles']
  }),
  createB1Topic({
    id: 'b1-participles-as-adjectives',
    category: 'Adjectives',
    title: 'Participles as Adjectives',
    shortDescription: 'Use Partizip II and present participles before nouns: das geöffnete Fenster, ein passender Termin.',
    whyItMatters: 'Official German uses participial adjectives everywhere: signed forms, closed counters, attached documents.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-adjective-endings-all-patterns', 'b1-perfekt-vs-praeteritum'],
    tags: ['adjectives', 'participles', 'formal German'],
    lesson: {
      overview: 'Participles can behave like adjectives before nouns. They describe a state, result, or ongoing quality.',
      coreRule: 'Partizip II often describes a completed result; Partizip I often describes an active or ongoing quality. Both take adjective endings before nouns.',
      detailedExplanation: [
        'Partizip II examples: geöffnet, gekauft, unterschrieben, ausgefüllt. They often mean opened, bought, signed, filled out.',
        'Partizip I is formed with verb + -d: passend, fehlend, dringend. It often means doing or suitable.',
        'Before a noun, these forms take normal adjective endings: das geöffnete Fenster, die fehlenden Unterlagen.',
        'This structure is common in official letters because it compresses information.',
        'You do not need to use it constantly in speech, but recognizing it is important.'
      ],
      structurePatterns: [
        'der/die/das + Partizip II + adjective ending + noun',
        'ein/eine/ein + Partizip II + adjective ending + noun',
        'Partizip I: verb stem + -end + adjective ending',
        'plural: die fehlenden Unterlagen'
      ],
      memoryTips: [
        'Partizip II often feels finished.',
        'Partizip I often feels active or ongoing.',
        'After the participle, still apply adjective endings.'
      ],
      commonMistakes: [
        { mistake: 'das geöffnet Fenster', whyWrong: 'The participle needs an adjective ending before the noun.', correctForm: 'das geöffnete Fenster' },
        { mistake: 'die fehlende Unterlagen', whyWrong: 'Plural with die needs -en.', correctForm: 'die fehlenden Unterlagen' },
        { mistake: 'ein passen Termin', whyWrong: 'Present participle needs -d plus ending.', correctForm: 'ein passender Termin' }
      ],
      examples: [
        { german: 'Das ausgefüllte Formular liegt im Umschlag.', english: 'The filled-out form is in the envelope.', breakdown: 'Partizip II used as adjective.' },
        { german: 'Bitte bringen Sie den unterschriebenen Vertrag mit.', english: 'Please bring the signed contract.', breakdown: 'Masculine accusative after den: unterschriebenen.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'The missing documents must be submitted later.', breakdown: 'Partizip I adjective in plural.' },
        { german: 'Ich suche einen passenden Termin.', english: 'I am looking for a suitable appointment.', breakdown: 'Passend is present participle from passen.' },
        { german: 'Der geschlossene Schalter öffnet erst morgen.', english: 'The closed counter opens only tomorrow.', breakdown: 'Completed state.' },
        { german: 'Das gekaufte Ticket kann nicht erstattet werden.', english: 'The purchased ticket cannot be refunded.', breakdown: 'Official style with participial adjective.' }
      ],
      quickSummary: [
        'Partizip II as adjective often describes a result.',
        'Partizip I as adjective often describes active quality.',
        'Both need adjective endings before nouns.',
        'This pattern is common in formal German.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "die fehlende Unterlagen"', answer: 'die fehlenden Unterlagen', explanation: 'Plural with die takes -en.' }
      ],
      fillInTheBlank: [
        { sentence: 'Bitte bringen Sie den unterschrieben___ Vertrag mit.', answer: 'en', explanation: 'Masculine accusative after den takes -en.' }
      ],
      multipleChoice: [
        { question: 'Which means "the completed form"?', options: ['das ausgefüllte Formular', 'das ausfüllen Formular', 'das Formular ausgefüllt'], correctIndex: 0, explanation: 'Partizip II before noun needs adjective ending.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: I am looking for a suitable appointment.', correctAnswer: 'Ich suche einen passenden Termin.', explanation: 'Passend takes -en after masculine accusative einen.' }
      ]
    },
    reviewCards: [
      { front: 'signed contract', back: 'der unterschriebene Vertrag / den unterschriebenen Vertrag' },
      { front: 'missing documents', back: 'die fehlenden Unterlagen' }
    ],
    relatedTopics: ['b1-passive-present-praeteritum', 'b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-adjective-preposition-patterns',
    category: 'Adjectives',
    title: 'Adjectives with Prepositions',
    shortDescription: 'Learn useful patterns like stolz auf, interessiert an, zufrieden mit, and verantwortlich für.',
    whyItMatters: 'These patterns help you talk about feelings, opinions, responsibility, and satisfaction naturally.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-verbs-with-prepositions-depth'],
    tags: ['adjectives', 'prepositions', 'cases'],
    lesson: {
      overview: 'Some adjectives are tied to fixed prepositions, just like many verbs. The preposition often decides the case.',
      coreRule: 'Learn adjective + preposition + case as one unit: stolz auf + accusative, interessiert an + dative, zufrieden mit + dative, verantwortlich für + accusative.',
      detailedExplanation: [
        'Stolz auf takes accusative when you are proud of something or someone.',
        'Interessiert an takes dative when you are interested in a topic, job, or apartment.',
        'Zufrieden mit takes dative when you are satisfied with a service, result, or situation.',
        'Verantwortlich für takes accusative when someone is responsible for a task or area.',
        'These patterns often appear in job interviews, customer service, and complaints.'
      ],
      structurePatterns: [
        'stolz auf + accusative',
        'interessiert an + dative',
        'zufrieden mit + dative',
        'verantwortlich für + accusative'
      ],
      memoryTips: [
        'Do not translate the preposition from English.',
        'Store the case with the phrase.',
        'Für is accusative; mit and an location-like interest often use dative here.'
      ],
      commonMistakes: [
        { mistake: 'interessiert für Deutsch', whyWrong: 'The adjective interessiert uses an + dative.', correctForm: 'interessiert an Deutsch / an der Stelle' },
        { mistake: 'zufrieden über den Service', whyWrong: 'Zufrieden normally uses mit + dative.', correctForm: 'zufrieden mit dem Service' },
        { mistake: 'verantwortlich für dem Bereich', whyWrong: 'Für takes accusative.', correctForm: 'verantwortlich für den Bereich' }
      ],
      examples: [
        { german: 'Ich bin stolz auf meine Fortschritte.', english: 'I am proud of my progress.', breakdown: 'Stolz auf + accusative plural.' },
        { german: 'Sie ist an der Stelle interessiert.', english: 'She is interested in the position.', breakdown: 'Interessiert an + dative.' },
        { german: 'Wir sind mit dem Service zufrieden.', english: 'We are satisfied with the service.', breakdown: 'Mit + dative.' },
        { german: 'Wer ist für die Anmeldung verantwortlich?', english: 'Who is responsible for the registration?', breakdown: 'Für + accusative.' },
        { german: 'Ich bin dankbar für Ihre Hilfe.', english: 'I am grateful for your help.', breakdown: 'Dankbar für + accusative.' },
        { german: 'Der Vermieter ist mit der Reparatur einverstanden.', english: 'The landlord agrees with the repair.', breakdown: 'Einverstanden mit + dative.' }
      ],
      quickSummary: [
        'Many adjectives have fixed prepositions.',
        'The preposition decides the case.',
        'Learn useful patterns as chunks.',
        'These phrases are common in formal B1 situations.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which preposition: zufrieden ___ dem Service?', answer: 'mit', explanation: 'Zufrieden mit + dative.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich bin interessiert ___ der Wohnung.', answer: 'an', explanation: 'Interessiert an + dative.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is correct?', options: ['stolz mit meine Arbeit', 'stolz auf meine Arbeit', 'stolz an meiner Arbeit'], correctIndex: 1, explanation: 'Stolz auf + accusative.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: I am satisfied with the result.', correctAnswer: 'Ich bin mit dem Ergebnis zufrieden.', explanation: 'Zufrieden mit + dative.' }
      ]
    },
    reviewCards: [
      { front: 'interested in', back: 'interessiert an + dative' },
      { front: 'responsible for', back: 'verantwortlich für + accusative' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-verbs-with-prepositions-depth']
  }),
  createB1Topic({
    id: 'b1-relative-pronouns-overview',
    category: 'Pronouns',
    title: 'Relative Pronouns Overview',
    shortDescription: 'Use der, die, das, den, dem, der, denen to add information about a noun.',
    whyItMatters: 'Relative clauses let you combine ideas smoothly: the doctor who helped me, the form that I filled out.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-relative-clauses-core'],
    tags: ['relative clauses', 'pronouns', 'subordinate clauses'],
    lesson: {
      overview: 'Relative pronouns look similar to definite articles, but their case comes from their job inside the relative clause.',
      coreRule: 'Choose the relative pronoun by gender/number of the noun it refers to and by case inside the relative clause.',
      detailedExplanation: [
        'Gender and number come from the noun before the comma: der Mann, die Frau, das Formular, die Dokumente.',
        'Case comes from the role inside the relative clause. If the relative pronoun is the direct object, use accusative.',
        'Dative relative pronouns are dem for masculine/neuter, der for feminine, and denen for plural.',
        'The conjugated verb goes to the end of the relative clause.',
        'At B1, relative clauses are one of the best ways to make your German sound connected and clear.'
      ],
      structurePatterns: [
        'noun, der/die/das + ... + verb',
        'noun, den/die/das + subject + ... + verb',
        'noun, dem/der/dem/denen + subject + ... + verb',
        'preposition + relative pronoun + ... + verb'
      ],
      memoryTips: [
        'First identify the noun; then identify the pronoun job in the clause.',
        'Plural dative relative pronoun is denen.',
        'Relative clauses are verb-final.'
      ],
      commonMistakes: [
        { mistake: 'Der Mann, der ich gesehen habe', whyWrong: 'The man is the direct object in the relative clause.', correctForm: 'Der Mann, den ich gesehen habe' },
        { mistake: 'Die Frau, die ich geholfen habe', whyWrong: 'Helfen takes dative.', correctForm: 'Die Frau, der ich geholfen habe' },
        { mistake: 'Die Kollegen, denen ich kenne', whyWrong: 'Kennen takes accusative plural die.', correctForm: 'Die Kollegen, die ich kenne' }
      ],
      examples: [
        { german: 'Das ist der Arzt, der mir geholfen hat.', english: 'That is the doctor who helped me.', breakdown: 'Der is subject of the relative clause.' },
        { german: 'Das ist der Arzt, den ich gestern gesehen habe.', english: 'That is the doctor whom I saw yesterday.', breakdown: 'Den is masculine accusative.' },
        { german: 'Die Sachbearbeiterin, der ich geschrieben habe, ist heute nicht da.', english: 'The clerk whom I wrote to is not there today.', breakdown: 'Schreiben to a person uses dative.' },
        { german: 'Das Formular, das ich ausgefüllt habe, war falsch.', english: 'The form that I filled out was wrong.', breakdown: 'Das is neuter accusative.' },
        { german: 'Die Kollegen, denen ich geholfen habe, bedanken sich.', english: 'The colleagues whom I helped thank me.', breakdown: 'Dative plural relative pronoun: denen.' },
        { german: 'Die Wohnung, in der wir wohnen, ist ruhig.', english: 'The apartment in which we live is quiet.', breakdown: 'Preposition + dative relative pronoun.' }
      ],
      quickSummary: [
        'Relative pronouns refer back to a noun.',
        'Gender/number come from the noun.',
        'Case comes from the pronoun job in the relative clause.',
        'The relative clause verb goes to the end.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Der Mann, der ich gesehen habe"', answer: 'Der Mann, den ich gesehen habe', explanation: 'Masculine accusative is den.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Kollegin, ___ ich geholfen habe, ist freundlich.', answer: 'der', explanation: 'Helfen takes dative; feminine dative relative pronoun is der.' }
      ],
      multipleChoice: [
        { question: 'Which is dative plural relative pronoun?', options: ['die', 'denen', 'dessen'], correctIndex: 1, explanation: 'Denen is dative plural.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The form that I filled out was long.', correctAnswer: 'Das Formular, das ich ausgefüllt habe, war lang.', explanation: 'Neuter accusative relative pronoun is das.' }
      ]
    },
    reviewCards: [
      { front: 'dative plural relative pronoun', back: 'denen' },
      { front: 'Masculine accusative relative pronoun', back: 'den' }
    ],
    relatedTopics: ['b1-relative-clauses-core', 'b1-relative-dative-plural']
  }),
  createB1Topic({
    id: 'b1-indefinite-quantifier-pronouns',
    category: 'Pronouns',
    title: 'Indefinite and Quantity Pronouns',
    shortDescription: 'Use manche, einige, mehrere, viele, wenige, jemand, niemand, etwas, and nichts.',
    whyItMatters: 'These words help you speak generally without naming every person or thing.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-indefinite-pronouns'],
    tags: ['pronouns', 'quantity', 'general statements'],
    lesson: {
      overview: 'B1 German needs more precise vague language: some people, several documents, few options, someone, nobody, something, nothing.',
      coreRule: 'Use indefinite and quantity pronouns to refer to unclear, unknown, or general people and things; many of them can also behave like determiners before nouns.',
      detailedExplanation: [
        'Manche means some in the sense of certain people or things. Einige means some/a few.',
        'Mehrere means several. Viele means many. Wenige means few.',
        'Jemand and niemand refer to people; etwas and nichts refer to things or ideas.',
        'These words can replace nouns or stand before nouns: Viele kommen später. Viele Kollegen kommen später.',
        'With negative words like niemand and nichts, do not add another nicht in standard German.'
      ],
      structurePatterns: [
        'Manche/Einige/Mehrere/Viele/Wenige + plural noun',
        'Jemand/Niemand + singular verb',
        'Etwas/Nichts + adjective or noun idea',
        'Viele/Wenige + verb plural when used as subject'
      ],
      memoryTips: [
        'Jemand and niemand are people words.',
        'Etwas and nichts are thing/idea words.',
        'Mehrere is more than einige, less exact than viele.'
      ],
      commonMistakes: [
        { mistake: 'Niemand hat nicht angerufen.', whyWrong: 'Niemand is already negative.', correctForm: 'Niemand hat angerufen.' },
        { mistake: 'Viele kommt später.', whyWrong: 'Viele is plural.', correctForm: 'Viele kommen später.' },
        { mistake: 'Jemand haben gefragt.', whyWrong: 'Jemand uses singular verb agreement.', correctForm: 'Jemand hat gefragt.' }
      ],
      examples: [
        { german: 'Einige Kollegen arbeiten heute im Homeoffice.', english: 'Some colleagues are working from home today.', breakdown: 'Einige before plural noun.' },
        { german: 'Mehrere Dokumente fehlen noch.', english: 'Several documents are still missing.', breakdown: 'Mehrere means several.' },
        { german: 'Viele finden die neue Regel praktisch.', english: 'Many people find the new rule practical.', breakdown: 'Viele used as pronoun.' },
        { german: 'Wenige Bewerber haben Erfahrung in diesem Bereich.', english: 'Few applicants have experience in this area.', breakdown: 'Wenige before plural noun.' },
        { german: 'Hat jemand beim Bürgeramt angerufen?', english: 'Did someone call the citizens office?', breakdown: 'Jemand is singular.' },
        { german: 'Niemand konnte mir genau erklären, was passiert ist.', english: 'Nobody could explain exactly what happened to me.', breakdown: 'Niemand already negates the sentence.' }
      ],
      quickSummary: [
        'Manche/einige/mehrere/viele/wenige describe quantities.',
        'Jemand/niemand refer to people.',
        'Etwas/nichts refer to things or ideas.',
        'Avoid double negatives with niemand/nichts.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Niemand hat nicht geholfen."', answer: 'Niemand hat geholfen.', explanation: 'Niemand already makes the sentence negative.' }
      ],
      fillInTheBlank: [
        { sentence: '___ Dokumente fehlen noch. (several)', answer: 'Mehrere', explanation: 'Mehrere means several.' }
      ],
      multipleChoice: [
        { question: 'Which word refers to people?', options: ['etwas', 'jemand', 'nichts'], correctIndex: 1, explanation: 'Jemand means someone.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Some colleagues are coming later.', correctAnswer: 'Einige Kollegen kommen später.', explanation: 'Einige before plural noun.' }
      ]
    },
    reviewCards: [
      { front: 'several documents', back: 'mehrere Dokumente' },
      { front: 'Nobody called.', back: 'Niemand hat angerufen.' }
    ],
    relatedTopics: ['b1-pronoun-reference-clarity']
  }),
  createB1Topic({
    id: 'b1-irgend-derselbe-einander',
    category: 'Pronouns',
    title: 'Irgend-, Derselbe, and Einander',
    shortDescription: 'Use irgendjemand, irgendetwas, irgendwo, derselbe/dieselbe/dasselbe, and einander carefully.',
    whyItMatters: 'These words help you talk naturally about unknown people, same things, and reciprocal actions.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['b1-indefinite-quantifier-pronouns'],
    tags: ['pronouns', 'precision', 'spoken German'],
    lesson: {
      overview: 'These B1 pronouns are small but useful. They make your German more flexible when information is unknown or shared.',
      coreRule: 'Irgend- makes a word indefinite or unknown; derselbe means the same one; einander means each other.',
      detailedExplanation: [
        'Irgendjemand means somebody/anybody when you do not know who.',
        'Irgendetwas means something/anything when you do not know what.',
        'Irgendwo means somewhere/anywhere when the place is not clear.',
        'Derselbe/dieselbe/dasselbe means the very same person or thing, not just similar.',
        'Einander is a formal or compact way to say each other: Wir helfen einander.'
      ],
      structurePatterns: [
        'irgendjemand/irgendetwas/irgendwo + verb',
        'derselbe/dieselbe/dasselbe + noun',
        'subject plural + verb + einander',
        'miteinander/füreinander/aneinander as common related forms'
      ],
      memoryTips: [
        'Irgend- means the detail is open or unknown.',
        'Derselbe means identical, not only similar.',
        'Einander needs more than one person.'
      ],
      commonMistakes: [
        { mistake: 'Ich habe die selbe Formular.', whyWrong: 'Formular is neuter and derselbe/dasselbe changes.', correctForm: 'Ich habe dasselbe Formular.' },
        { mistake: 'Wir treffen einander uns.', whyWrong: 'Do not use both einander and a reflexive pronoun.', correctForm: 'Wir treffen einander.' },
        { mistake: 'Irgendjemand haben angerufen.', whyWrong: 'Irgendjemand uses singular verb agreement.', correctForm: 'Irgendjemand hat angerufen.' }
      ],
      examples: [
        { german: 'Hat irgendjemand meine Tasche gesehen?', english: 'Has anyone seen my bag?', breakdown: 'Unknown person.' },
        { german: 'Ich muss irgendetwas falsch verstanden haben.', english: 'I must have misunderstood something.', breakdown: 'Unknown thing or idea.' },
        { german: 'Der Schlüssel muss irgendwo im Büro sein.', english: 'The key must be somewhere in the office.', breakdown: 'Unknown place.' },
        { german: 'Wir haben denselben Kurs besucht.', english: 'We attended the same course.', breakdown: 'Masculine accusative: denselben.' },
        { german: 'Sie hat dieselbe Frage gestellt.', english: 'She asked the same question.', breakdown: 'Feminine accusative: dieselbe.' },
        { german: 'Die Nachbarn helfen einander oft.', english: 'The neighbors often help each other.', breakdown: 'Reciprocal action.' }
      ],
      quickSummary: [
        'Irgend- marks unknown or open information.',
        'Derselbe/dieselbe/dasselbe means the exact same.',
        'Einander means each other.',
        'These words still follow gender, case, and verb agreement.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What does irgendjemand mean?', answer: 'someone/anyone', explanation: 'It refers to an unknown person.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wir haben ___ Kurs besucht. (the same)', answer: 'denselben', explanation: 'Kurs is masculine accusative.' }
      ],
      multipleChoice: [
        { question: 'Which means "each other"?', options: ['irgendwo', 'einander', 'dasselbe'], correctIndex: 1, explanation: 'Einander means each other.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Has anyone called?', correctAnswer: 'Hat irgendjemand angerufen?', explanation: 'Irgendjemand with singular verb form.' }
      ]
    },
    reviewCards: [
      { front: 'somewhere/anywhere', back: 'irgendwo' },
      { front: 'each other', back: 'einander' }
    ],
    relatedTopics: ['b1-indefinite-quantifier-pronouns']
  }),
  createB1Topic({
    id: 'b1-pronoun-reference-clarity',
    category: 'Pronouns',
    title: 'Pronoun Reference in Longer Sentences',
    shortDescription: 'Keep pronouns clear when sentences mention several people, forms, or objects.',
    whyItMatters: 'At B1, unclear pronouns can make stories, emails, and explanations confusing.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-pronoun-position-multiple-objects'],
    tags: ['pronouns', 'clarity', 'writing'],
    lesson: {
      overview: 'Pronouns are useful, but if a sentence has many nouns, readers must know what er, sie, es, ihnen, and das refer to.',
      coreRule: 'Use a pronoun only when the reference is clear; repeat the noun or use a more specific phrase when two possible references exist.',
      detailedExplanation: [
        'German pronouns agree with grammatical gender, not natural English logic. Der Antrag becomes er; die Rechnung becomes sie; das Formular becomes es.',
        'When two nouns have the same gender, a pronoun can become unclear.',
        'In formal writing, repeating the noun is often better than being vague.',
        'Das can refer to a whole situation: Das war ein Problem.',
        'Clear reference helps especially in complaints and official emails.'
      ],
      structurePatterns: [
        'noun -> matching pronoun by German gender',
        'unclear pronoun -> repeat noun',
        'Das + verb = whole situation/comment',
        'Use dieser/diese/dieses for closer reference when helpful'
      ],
      memoryTips: [
        'Pronouns follow German noun gender.',
        'If two nouns could fit, repeat the noun.',
        'Das can summarize an entire previous idea.'
      ],
      commonMistakes: [
        { mistake: 'Der Antrag war falsch. Sie wurde zurückgeschickt.', whyWrong: 'Antrag is masculine, so use er.', correctForm: 'Der Antrag war falsch. Er wurde zurückgeschickt.' },
        { mistake: 'Die Rechnung und die Mahnung kamen gestern. Sie war falsch.', whyWrong: 'Sie could refer to either feminine noun.', correctForm: 'Die Rechnung war falsch.' },
        { mistake: 'Using English natural gender for objects.', whyWrong: 'German uses grammatical gender.', correctForm: 'Das Ticket ist teuer. Es ist nur heute gültig.' }
      ],
      examples: [
        { german: 'Der Antrag ist unvollständig. Er muss noch einmal geprüft werden.', english: 'The application is incomplete. It must be checked again.', breakdown: 'Antrag is masculine: er.' },
        { german: 'Die Rechnung ist falsch. Sie enthält eine alte Adresse.', english: 'The invoice is wrong. It contains an old address.', breakdown: 'Rechnung is feminine: sie.' },
        { german: 'Das Formular liegt im Büro. Es muss unterschrieben werden.', english: 'The form is in the office. It must be signed.', breakdown: 'Formular is neuter: es.' },
        { german: 'Die Rechnung und die Mahnung kamen gleichzeitig. Die Rechnung war falsch.', english: 'The invoice and the reminder arrived at the same time. The invoice was wrong.', breakdown: 'Repeating avoids unclear sie.' },
        { german: 'Der Termin wurde verschoben. Das war für mich schwierig.', english: 'The appointment was postponed. That was difficult for me.', breakdown: 'Das refers to the whole situation.' },
        { german: 'Ich habe diesen Vertrag gelesen, aber den anderen noch nicht.', english: 'I read this contract, but not the other one yet.', breakdown: 'Dieser/den anderen clarify reference.' }
      ],
      quickSummary: [
        'Pronouns follow German gender.',
        'Repeat nouns when pronouns are unclear.',
        'Das can refer to a whole situation.',
        'Clear pronouns make formal writing stronger.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which pronoun for der Vertrag?', answer: 'er', explanation: 'Vertrag is masculine.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular ist fertig. ___ liegt auf dem Tisch.', answer: 'Es', explanation: 'Formular is neuter.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is clearest after "Die Rechnung und die Mahnung kamen gestern"?', options: ['Sie war falsch.', 'Die Rechnung war falsch.', 'Es war falsch.'], correctIndex: 1, explanation: 'Repeating the noun avoids ambiguity.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The application is complete. It can be sent.', correctAnswer: 'Der Antrag ist vollständig. Er kann abgeschickt werden.', explanation: 'Antrag is masculine: er.' }
      ]
    },
    reviewCards: [
      { front: 'der Antrag pronoun', back: 'er' },
      { front: 'das Formular pronoun', back: 'es' }
    ],
    relatedTopics: ['b1-relative-pronouns-overview', 'b1-da-wo-compounds']
  }),
  createB1Topic({
    id: 'b1-reported-speech-dass',
    category: 'Everyday Structures',
    title: 'Reported Speech with Dass',
    shortDescription: 'Report what someone says using dass clauses without going deep into Konjunktiv I.',
    whyItMatters: 'You need this for phone calls, messages, complaints, and telling someone what an office or doctor said.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['reported speech', 'dass', 'communication'],
    lesson: {
      overview: 'At B1, you can report speech naturally with sagen, erklären, antworten, schreiben, and dass.',
      coreRule: 'Use a reporting verb plus dass, then put the conjugated verb at the end of the reported clause.',
      detailedExplanation: [
        'You can report spoken or written information: Er sagt, dass ...; Sie schreibt, dass ...',
        'Dass is a subordinating connector, so the reported clause is verb-final.',
        'Pronouns and time words may need to change depending on perspective: ich -> er/sie, morgen -> am nächsten Tag.',
        'Konjunktiv I exists for formal reported speech, but B1 everyday German often uses dass with normal indicative forms.',
        'This is especially useful when explaining what an office, landlord, doctor, or colleague told you.'
      ],
      structurePatterns: [
        'Person + sagt/erklärt/schreibt, dass + ... + verb',
        'Ich habe gehört, dass + ... + verb',
        'Mir wurde gesagt, dass + ... + verb',
        'Reported clause with modal: dass ich ... machen muss'
      ],
      memoryTips: [
        'Dass reports information; das points to a thing or idea.',
        'After dass, send the conjugated verb to the end.',
        'Check pronouns from the speaker perspective.'
      ],
      commonMistakes: [
        { mistake: 'Er sagt, dass er ist krank.', whyWrong: 'Dass sends the verb to the end.', correctForm: 'Er sagt, dass er krank ist.' },
        { mistake: 'Sie schreibt, das sie später kommt.', whyWrong: 'The reporting connector is dass, not das.', correctForm: 'Sie schreibt, dass sie später kommt.' },
        { mistake: 'Forgetting perspective changes.', whyWrong: 'Reported speech may need pronoun changes.', correctForm: 'Maria sagt: "Ich komme." -> Maria sagt, dass sie kommt.' }
      ],
      examples: [
        { german: 'Der Arzt sagt, dass ich mich ausruhen soll.', english: 'The doctor says that I should rest.', breakdown: 'Reported advice with modal at the end.' },
        { german: 'Die Sachbearbeiterin schreibt, dass ein Dokument fehlt.', english: 'The clerk writes that one document is missing.', breakdown: 'Dass clause reports written information.' },
        { german: 'Mein Vermieter erklärt, dass die Reparatur morgen beginnt.', english: 'My landlord explains that the repair starts tomorrow.', breakdown: 'Verb begins at the end of the dass clause.' },
        { german: 'Ich habe gehört, dass der Zug heute nicht fährt.', english: 'I heard that the train is not running today.', breakdown: 'Reported information.' },
        { german: 'Mir wurde gesagt, dass ich den Antrag online stellen muss.', english: 'I was told that I have to submit the application online.', breakdown: 'Passive reporting phrase plus dass.' },
        { german: 'Sie hat geantwortet, dass sie keinen freien Termin hat.', english: 'She replied that she has no free appointment.', breakdown: 'Reported answer.' }
      ],
      comparisons: [
        { concept: 'Dass vs das', explanation: 'Dass introduces a clause; das is an article or pronoun.' },
        { concept: 'B1 reported speech vs Konjunktiv I', explanation: 'B1 usually focuses on dass clauses; Konjunktiv I is a later advanced topic.' }
      ],
      quickSummary: [
        'Report statements with dass.',
        'Dass clauses are verb-final.',
        'Adjust pronouns to the new speaker perspective.',
        'Konjunktiv I is not required for everyday B1 reporting.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Er sagt, dass er kommt morgen."', answer: 'Er sagt, dass er morgen kommt.', explanation: 'Dass sends the verb to the end.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sie schreibt, ___ der Termin ausfällt.', answer: 'dass', explanation: 'Use dass to report information.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Sie sagt, dass sie müde ist.', 'Sie sagt, dass ist sie müde.', 'Sie sagt, das sie müde ist.'], correctIndex: 0, explanation: 'Dass plus verb-final order.' }
      ],
      sentenceBuild: [
        { prompt: 'Report: The doctor says: I should drink water.', correctAnswer: 'Der Arzt sagt, dass ich Wasser trinken soll.', explanation: 'Modal verb soll closes the dass clause.' }
      ]
    },
    reviewCards: [
      { front: 'Reported statement connector', back: 'dass' },
      { front: 'He says that he is sick.', back: 'Er sagt, dass er krank ist.' }
    ],
    relatedTopics: ['b1-reported-questions', 'b1-a2-subordinate-clause-review']
  }),
  createB1Topic({
    id: 'b1-reported-questions',
    category: 'Everyday Structures',
    title: 'Reported Questions',
    shortDescription: 'Report yes/no and w-questions with ob and question words.',
    whyItMatters: 'This is essential for phone calls, customer service, and asking someone to pass on information.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-indirect-questions-review', 'b1-reported-speech-dass'],
    tags: ['reported speech', 'questions', 'subordinate clauses'],
    lesson: {
      overview: 'Reported questions are indirect questions used after fragen, wissen wollen, and similar expressions.',
      coreRule: 'Use ob for yes/no questions and keep the original w-word for w-questions; put the conjugated verb at the end.',
      detailedExplanation: [
        'Direct yes/no question: Kommt er? Reported: Sie fragt, ob er kommt.',
        'Direct w-question: Wann beginnt der Kurs? Reported: Er fragt, wann der Kurs beginnt.',
        'The reported question is a subordinate clause, so the verb goes to the end.',
        'Reported questions are polite and useful in formal emails: Ich möchte wissen, ob ...',
        'When reporting someone else, change pronouns if needed.'
      ],
      structurePatterns: [
        'Person + fragt, ob + ... + verb',
        'Person + fragt, wann/wo/warum/wie + ... + verb',
        'Ich möchte wissen, ob + ... + verb',
        'Können Sie mir sagen, wann + ... + verb?'
      ],
      memoryTips: [
        'Ob means whether for yes/no questions.',
        'W-questions keep the w-word.',
        'Reported question equals verb-final.'
      ],
      commonMistakes: [
        { mistake: 'Sie fragt, kommt er morgen.', whyWrong: 'Reported yes/no questions use ob.', correctForm: 'Sie fragt, ob er morgen kommt.' },
        { mistake: 'Ich weiß nicht, wann beginnt der Kurs.', whyWrong: 'Indirect questions are verb-final.', correctForm: 'Ich weiß nicht, wann der Kurs beginnt.' },
        { mistake: 'Using ob with a w-question.', whyWrong: 'W-questions keep their w-word.', correctForm: 'Er fragt, warum der Zug ausfällt.' }
      ],
      examples: [
        { german: 'Sie fragt, ob der Termin noch frei ist.', english: 'She asks whether the appointment is still available.', breakdown: 'Yes/no question with ob.' },
        { german: 'Ich möchte wissen, ob ich eine Kopie brauche.', english: 'I would like to know whether I need a copy.', breakdown: 'Polite reported question.' },
        { german: 'Er fragt, wann die Sprechstunde beginnt.', english: 'He asks when office hours begin.', breakdown: 'W-question with wann.' },
        { german: 'Können Sie mir sagen, wo ich unterschreiben muss?', english: 'Can you tell me where I have to sign?', breakdown: 'Polite indirect question.' },
        { german: 'Die Kundin fragt, warum die Rechnung höher ist.', english: 'The customer asks why the bill is higher.', breakdown: 'Warum clause with verb-final order.' },
        { german: 'Ich weiß nicht, mit wem ich sprechen soll.', english: 'I do not know whom I should speak with.', breakdown: 'Preposition + question word with modal at the end.' }
      ],
      quickSummary: [
        'Use ob for yes/no reported questions.',
        'Use the original w-word for w-questions.',
        'The verb goes to the end.',
        'Reported questions sound polite and useful.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Report: "Kommt er?"', answer: 'Sie fragt, ob er kommt.', explanation: 'Yes/no question becomes ob clause.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich weiß nicht, ___ der Kurs beginnt. (when)', answer: 'wann', explanation: 'Keep the w-question word.' }
      ],
      multipleChoice: [
        { question: 'Which reported question is correct?', options: ['Ich frage, ob der Termin frei ist.', 'Ich frage, ist der Termin frei.', 'Ich frage, wann ist der Termin frei.'], correctIndex: 0, explanation: 'Ob plus verb-final order.' }
      ],
      sentenceBuild: [
        { prompt: 'Ask politely: Can you tell me whether the office is open?', correctAnswer: 'Können Sie mir sagen, ob das Büro geöffnet ist?', explanation: 'Polite question with ob clause.' }
      ]
    },
    reviewCards: [
      { front: 'Reported yes/no question', back: 'ob + verb at end' },
      { front: 'I do not know when it starts.', back: 'Ich weiß nicht, wann es beginnt.' }
    ],
    relatedTopics: ['b1-indirect-questions-review', 'b1-reported-speech-dass']
  }),
  createB1Topic({
    id: 'b1-everyday-opinions-agreement',
    category: 'Everyday Structures',
    title: 'Expressing Opinions and Agreement',
    shortDescription: 'Use opinion phrases, agreement, polite disagreement, and reasons in B1 conversations.',
    whyItMatters: 'B1 learners must explain what they think, react politely, and support opinions with reasons.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-einerseits-text-flow', 'b1-konjunktiv-ii-polite'],
    tags: ['opinions', 'speaking', 'politeness'],
    lesson: {
      overview: 'B1 speaking is not only grammar accuracy. You need phrases that help you agree, disagree, and explain your point respectfully.',
      coreRule: 'Use opinion frames plus reasons: Ich finde, dass ...; Meiner Meinung nach ...; Ich stimme zu, weil ...; Ich sehe das anders, denn ...',
      detailedExplanation: [
        'Ich finde/glaube/denke, dass ... introduces your opinion with a verb-final dass clause.',
        'Meiner Meinung nach starts the sentence and causes inversion.',
        'Ich stimme dir/Ihnen zu means I agree with you.',
        'Ich sehe das anders is a polite way to disagree.',
        'At B1, always connect opinions with a reason using weil, denn, deshalb, or aus diesem Grund.'
      ],
      structurePatterns: [
        'Ich finde/glaube/denke, dass + ... + verb',
        'Meiner Meinung nach + verb + subject + ...',
        'Ich stimme dir/Ihnen zu, weil + ... + verb',
        'Ich sehe das anders, denn + subject + verb + ...'
      ],
      memoryTips: [
        'Opinion plus reason sounds B1.',
        'Nach in meiner Meinung nach triggers inversion.',
        'Disagree with the idea, not the person.'
      ],
      commonMistakes: [
        { mistake: 'Ich bin agree.', whyWrong: 'Do not translate English agree directly.', correctForm: 'Ich stimme zu.' },
        { mistake: 'Meiner Meinung nach die Miete ist zu hoch.', whyWrong: 'This phrase takes position 1, so verb comes next.', correctForm: 'Meiner Meinung nach ist die Miete zu hoch.' },
        { mistake: 'Ich finde, dass ist gut.', whyWrong: 'Dass clause needs subject and verb-final order.', correctForm: 'Ich finde, dass das gut ist.' }
      ],
      examples: [
        { german: 'Ich finde, dass der Kurs sehr praktisch ist.', english: 'I think that the course is very practical.', breakdown: 'Opinion with dass clause.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Wohnungen bauen.', english: 'In my opinion, the city should build more apartments.', breakdown: 'Opinion phrase with inversion.' },
        { german: 'Ich stimme Ihnen zu, weil die Lösung fair ist.', english: 'I agree with you because the solution is fair.', breakdown: 'Formal agreement with dative Ihnen.' },
        { german: 'Ich sehe das anders, denn die Kosten sind zu hoch.', english: 'I see it differently because the costs are too high.', breakdown: 'Polite disagreement.' },
        { german: 'Das ist ein guter Punkt. Trotzdem habe ich eine andere Meinung.', english: 'That is a good point. Nevertheless, I have a different opinion.', breakdown: 'Soft disagreement.' },
        { german: 'Ich bin davon überzeugt, dass Deutsch im Alltag wichtig ist.', english: 'I am convinced that German is important in everyday life.', breakdown: 'Stronger opinion phrase.' }
      ],
      quickSummary: [
        'Use frames for opinions and reactions.',
        'Dass clauses are verb-final.',
        'Meiner Meinung nach causes inversion.',
        'Support every opinion with a reason.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Meiner Meinung nach die Idee ist gut."', answer: 'Meiner Meinung nach ist die Idee gut.', explanation: 'Verb second after fronted phrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich stimme Ihnen ___, weil Sie recht haben.', answer: 'zu', explanation: 'The verb is zustimmen.' }
      ],
      multipleChoice: [
        { question: 'Which is polite disagreement?', options: ['Du bist falsch.', 'Ich sehe das anders.', 'Das ist schlecht.'], correctIndex: 1, explanation: 'Ich sehe das anders is polite.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: I think that the solution is fair.', correctAnswer: 'Ich finde, dass die Lösung fair ist.', explanation: 'Dass sends ist to the end.' }
      ]
    },
    reviewCards: [
      { front: 'I agree with you, formal', back: 'Ich stimme Ihnen zu.' },
      { front: 'In my opinion...', back: 'Meiner Meinung nach...' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-reported-speech-dass']
  }),
  createB1Topic({
    id: 'b1-formal-emails-complaints',
    category: 'Everyday Structures',
    title: 'Formal Emails and Complaints',
    shortDescription: 'Use polite structures for formal requests, complaints, and official messages.',
    whyItMatters: 'In Germany, you often need written German for landlords, offices, banks, insurance, and customer service.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-konjunktiv-ii-polite', 'b1-passive-present-praeteritum', 'b1-connectors-addition-limitation'],
    tags: ['formal writing', 'complaints', 'email'],
    lesson: {
      overview: 'Formal B1 writing uses polite openings, clear problem descriptions, requests with Konjunktiv II, and organized connectors.',
      coreRule: 'State the reason, describe the problem clearly, request action politely, and close with a formal phrase.',
      detailedExplanation: [
        'Begin formal emails with Sehr geehrte Damen und Herren or Sehr geehrte Frau/Sehr geehrter Herr plus name.',
        'Use hiermit, bezüglich, leider, and daher to organize official information.',
        'Polite requests often use könnten, würden, ich bitte Sie, or ich wäre Ihnen dankbar.',
        'Complaints should describe facts calmly: Die Heizung funktioniert seit Montag nicht.',
        'Close with Mit freundlichen Grüßen in formal writing.'
      ],
      structurePatterns: [
        'Sehr geehrte/r ...',
        'Hiermit möchte ich ...',
        'Leider + verb + subject + ...',
        'Ich wäre Ihnen dankbar, wenn + ... + verb',
        'Mit freundlichen Grüßen'
      ],
      memoryTips: [
        'Formal email: reason, facts, request, closing.',
        'Leider is strong enough; no need to sound angry.',
        'Konjunktiv II makes requests polite.'
      ],
      commonMistakes: [
        { mistake: 'Hallo Amt', whyWrong: 'Use a formal greeting for offices.', correctForm: 'Sehr geehrte Damen und Herren,' },
        { mistake: 'Ich will, dass Sie sofort antworten.', whyWrong: 'Too direct for formal requests.', correctForm: 'Ich wäre Ihnen dankbar, wenn Sie mir bald antworten könnten.' },
        { mistake: 'Mit freundliche Grüße', whyWrong: 'Fixed closing uses dative plural ending.', correctForm: 'Mit freundlichen Grüßen' }
      ],
      examples: [
        { german: 'Sehr geehrte Damen und Herren, hiermit möchte ich einen Termin vereinbaren.', english: 'Dear Sir or Madam, I would hereby like to make an appointment.', breakdown: 'Formal opening plus purpose.' },
        { german: 'Leider funktioniert die Heizung seit Montag nicht.', english: 'Unfortunately, the heating has not worked since Monday.', breakdown: 'Calm complaint with seit.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir eine Bestätigung schicken könnten.', english: 'I would be grateful if you could send me a confirmation.', breakdown: 'Polite Konjunktiv II request.' },
        { german: 'Bezüglich meiner Rechnung habe ich eine Frage.', english: 'Regarding my invoice, I have a question.', breakdown: 'Formal topic introduction.' },
        { german: 'Daher bitte ich Sie um eine schnelle Rückmeldung.', english: 'Therefore I ask you for a quick reply.', breakdown: 'Daher connects reason and request.' },
        { german: 'Mit freundlichen Grüßen', english: 'Kind regards', breakdown: 'Standard formal closing.' }
      ],
      quickSummary: [
        'Formal emails need formal greetings and closings.',
        'Describe facts clearly and calmly.',
        'Use Konjunktiv II for polite requests.',
        'Connect reason and request with daher/deshalb.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the standard formal closing?', answer: 'Mit freundlichen Grüßen', explanation: 'This is the normal formal closing.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich wäre Ihnen dankbar, wenn Sie mir antworten ___.', answer: 'könnten', explanation: 'Könnten makes the request polite.' }
      ],
      multipleChoice: [
        { question: 'Which greeting is formal?', options: ['Hey Leute,', 'Sehr geehrte Damen und Herren,', 'Hallo Amt,'], correctIndex: 1, explanation: 'This is the standard formal greeting when no name is known.' }
      ],
      sentenceBuild: [
        { prompt: 'Write: Unfortunately, the heating has not worked since Monday.', correctAnswer: 'Leider funktioniert die Heizung seit Montag nicht.', explanation: 'Leider starts the sentence and causes inversion.' }
      ]
    },
    reviewCards: [
      { front: 'Formal unknown greeting', back: 'Sehr geehrte Damen und Herren,' },
      { front: 'Polite request frame', back: 'Ich wäre Ihnen dankbar, wenn Sie ... könnten.' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-connectors-consequence-contrast']
  }),
  createB1Topic({
    id: 'b1-experiences-plans-problems',
    category: 'Everyday Structures',
    title: 'Describing Experiences, Plans, and Problems',
    shortDescription: 'Combine tenses, connectors, and reasons to describe what happened and what you plan to do.',
    whyItMatters: 'B1 conversations often ask you to explain experiences, difficulties, next steps, and personal plans.',
    difficulty: 'medium',
    estimatedMinutes: 28,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'b1-narration-time-connectors', 'b1-connectors-consequence-contrast'],
    tags: ['speaking', 'past tense', 'plans'],
    lesson: {
      overview: 'To speak at B1, you need grammar chains: past event, reason, consequence, and future plan.',
      coreRule: 'Use Perfekt/Präteritum for experiences, connectors for sequence and reason, and present/future forms for plans.',
      detailedExplanation: [
        'Use Perfekt for most spoken experiences: Ich habe ein Praktikum gemacht.',
        'Use Präteritum for war, hatte, musste, konnte, wollte and in written stories.',
        'Connect events with zuerst, dann, danach, später, schließlich.',
        'Explain problems with weil, deshalb, trotzdem, and deshalb musste ich ...',
        'Talk about plans with present tense plus time word or werden + infinitive when you want to emphasize future.'
      ],
      structurePatterns: [
        'Zuerst ..., dann ..., danach ..., schließlich ...',
        'Ich habe ..., aber dann musste ich ...',
        'Weil + ... + verb, musste/konnte/wollte + subject + ...',
        'Morgen/Nächste Woche + verb + subject + ...'
      ],
      memoryTips: [
        'B1 story = when, what happened, problem, result.',
        'Use time connectors to make your story easy to follow.',
        'Plans often use present tense with future time words.'
      ],
      commonMistakes: [
        { mistake: 'Dann ich habe angerufen.', whyWrong: 'Dann takes position 1, so the verb comes second.', correctForm: 'Dann habe ich angerufen.' },
        { mistake: 'Ich war gemacht ein Praktikum.', whyWrong: 'Machen uses haben in Perfekt.', correctForm: 'Ich habe ein Praktikum gemacht.' },
        { mistake: 'Morgen werde ich gehen zum Amt.', whyWrong: 'Infinitive goes to the end with werden.', correctForm: 'Morgen werde ich zum Amt gehen.' }
      ],
      examples: [
        { german: 'Letztes Jahr habe ich ein Praktikum in einer Praxis gemacht.', english: 'Last year I did an internship in a medical practice.', breakdown: 'Spoken experience with Perfekt.' },
        { german: 'Zuerst war alles neu, aber später konnte ich selbstständig arbeiten.', english: 'At first everything was new, but later I could work independently.', breakdown: 'Präteritum of sein and können.' },
        { german: 'Weil mein Zug Verspätung hatte, habe ich den Termin verpasst.', english: 'Because my train was delayed, I missed the appointment.', breakdown: 'Reason clause plus result.' },
        { german: 'Trotzdem habe ich sofort angerufen und einen neuen Termin bekommen.', english: 'Nevertheless, I called immediately and got a new appointment.', breakdown: 'Contrast plus continuation.' },
        { german: 'Nächste Woche bewerbe ich mich für eine neue Stelle.', english: 'Next week I am applying for a new position.', breakdown: 'Present tense with future meaning.' },
        { german: 'Wenn ich die Zusage bekomme, werde ich im Sommer umziehen.', english: 'If I get the acceptance, I will move in summer.', breakdown: 'Wenn clause plus werden future.' }
      ],
      quickSummary: [
        'Use Perfekt for spoken experiences.',
        'Use war/hatte/modals in Präteritum often.',
        'Time connectors organize events.',
        'Future plans often use present tense plus time words.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Dann ich habe angerufen."', answer: 'Dann habe ich angerufen.', explanation: 'Dann causes inversion.' }
      ],
      fillInTheBlank: [
        { sentence: 'Letzte Woche ___ ich ein Gespräch gehabt.', answer: 'habe', explanation: 'Perfekt of haben gehabt uses habe.' }
      ],
      multipleChoice: [
        { question: 'Which connector is good for sequence?', options: ['trotzdem', 'danach', 'obwohl'], correctIndex: 1, explanation: 'Danach means after that.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Because the train was late, I called.', correctAnswer: 'Weil der Zug Verspätung hatte, habe ich angerufen.', explanation: 'Fronted weil-clause takes position 1.' }
      ]
    },
    reviewCards: [
      { front: 'After that I called.', back: 'Danach habe ich angerufen.' },
      { front: 'Next week I apply.', back: 'Nächste Woche bewerbe ich mich.' }
    ],
    relatedTopics: ['b1-narration-time-connectors', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-everyday-advice',
    category: 'Everyday Structures',
    title: 'Giving Advice and Suggestions',
    shortDescription: 'Use solltest, ich würde, an deiner Stelle, and polite suggestion structures.',
    whyItMatters: 'Advice appears in friendships, work, doctor visits, and service situations.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite'],
    tags: ['advice', 'Konjunktiv II', 'speaking'],
    lesson: {
      overview: 'B1 advice should sound helpful, not commanding. Konjunktiv II forms soften your tone.',
      coreRule: 'Use solltest/sollten, ich würde, and an deiner/Ihrer Stelle to give advice politely.',
      detailedExplanation: [
        'Du solltest means you should. It is direct but still normal advice.',
        'Ich würde ... means I would. It sounds softer because you describe your own choice.',
        'An deiner Stelle means in your place; formal: an Ihrer Stelle.',
        'Vielleicht solltest du ... makes advice even softer.',
        'In medical or official contexts, use the formal Sie form.'
      ],
      structurePatterns: [
        'Du solltest + infinitive',
        'Sie sollten + infinitive',
        'Ich würde + object/phrase + infinitive',
        'An deiner/Ihrer Stelle würde ich + ... + infinitive'
      ],
      memoryTips: [
        'Solltest gives advice; musst gives pressure.',
        'Ich würde is softer than du musst.',
        'An Ihrer Stelle is useful in formal situations.'
      ],
      commonMistakes: [
        { mistake: 'Du musst sofort kündigen.', whyWrong: 'This can sound too strong if you mean advice.', correctForm: 'An deiner Stelle würde ich zuerst mit dem Chef sprechen.' },
        { mistake: 'Ich würde gehe zum Arzt.', whyWrong: 'Würde takes an infinitive at the end.', correctForm: 'Ich würde zum Arzt gehen.' },
        { mistake: 'An Sie Stelle', whyWrong: 'Formal possessive needs Ihrer.', correctForm: 'An Ihrer Stelle' }
      ],
      examples: [
        { german: 'Du solltest früher einen Termin buchen.', english: 'You should book an appointment earlier.', breakdown: 'Solltest plus infinitive.' },
        { german: 'Sie sollten die Unterlagen noch einmal prüfen.', english: 'You should check the documents again.', breakdown: 'Formal advice.' },
        { german: 'Ich würde zuerst beim Vermieter anrufen.', english: 'I would first call the landlord.', breakdown: 'Würde plus infinitive at the end.' },
        { german: 'An deiner Stelle würde ich eine schriftliche Bestätigung verlangen.', english: 'In your place, I would ask for written confirmation.', breakdown: 'Advice phrase with würde.' },
        { german: 'Vielleicht solltest du heute zu Hause bleiben.', english: 'Maybe you should stay home today.', breakdown: 'Softer advice.' },
        { german: 'An Ihrer Stelle würde ich die Versicherung kontaktieren.', english: 'In your place, I would contact the insurance company.', breakdown: 'Formal advice.' }
      ],
      quickSummary: [
        'Use solltest/sollten for should.',
        'Use ich würde for softer advice.',
        'An deiner/Ihrer Stelle means in your place.',
        'The main infinitive goes to the end after würde.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "Ich würde zum Arzt gehe."', answer: 'Ich würde zum Arzt gehen.', explanation: 'Würde takes infinitive at the end.' }
      ],
      fillInTheBlank: [
        { sentence: 'An ___ Stelle würde ich noch einmal anrufen. (formal)', answer: 'Ihrer', explanation: 'Formal phrase: an Ihrer Stelle.' }
      ],
      multipleChoice: [
        { question: 'Which sounds like advice, not a command?', options: ['Du musst das machen.', 'Du solltest das prüfen.', 'Mach das sofort!'], correctIndex: 1, explanation: 'Solltest gives advice.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: In your place, I would write an email.', correctAnswer: 'An deiner Stelle würde ich eine E-Mail schreiben.', explanation: 'Würde plus infinitive at the end.' }
      ]
    },
    reviewCards: [
      { front: 'You should...', back: 'Du solltest... / Sie sollten...' },
      { front: 'In your place, formal', back: 'An Ihrer Stelle...' }
    ],
    relatedTopics: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite']
  }),
  createB1Topic({
    id: 'b1-appointments-symptoms-bureaucracy',
    category: 'Everyday Structures',
    title: 'Appointments, Symptoms, and Bureaucracy',
    shortDescription: 'Use B1 grammar to book appointments, describe symptoms, and explain official problems.',
    whyItMatters: 'These situations are high-value for living in Germany: doctor, office, insurance, landlord, and paperwork.',
    difficulty: 'medium',
    estimatedMinutes: 30,
    prerequisites: ['b1-reported-questions', 'b1-formal-emails-complaints', 'b1-everyday-advice'],
    tags: ['daily life', 'doctor', 'bureaucracy'],
    lesson: {
      overview: 'This topic combines many B1 structures in practical situations: polite requests, since/for time, passive, indirect questions, and problem explanations.',
      coreRule: 'Use polite questions for appointments, seit + dative/time for symptoms, and clear passive or man-structures for official procedures.',
      detailedExplanation: [
        'For appointments, use ich möchte, ich hätte gern, könnten Sie, and wäre es möglich.',
        'For symptoms, use seit plus time: seit drei Tagen, seit letzter Woche.',
        'For documents, use brauchen, fehlen, einreichen, ausfüllen, unterschreiben, and prüfen.',
        'Passive is useful for official steps: Der Antrag wird geprüft. Das Formular muss unterschrieben werden.',
        'Indirect questions make official communication polite: Können Sie mir sagen, ob ...?'
      ],
      structurePatterns: [
        'Ich hätte gern einen Termin bei ...',
        'Ich habe seit + dative/time + symptom',
        'Könnten Sie mir sagen, ob/wann/wo + ... + verb?',
        'Das Formular muss + participle + werden',
        'Mir wurde gesagt, dass + ... + verb'
      ],
      memoryTips: [
        'Appointments need polite forms.',
        'Symptoms often use seit.',
        'Bureaucracy loves passive and documents.'
      ],
      commonMistakes: [
        { mistake: 'Ich habe Kopfschmerzen seit drei Tage.', whyWrong: 'Seit takes dative and plural dative adds -n when possible.', correctForm: 'Ich habe seit drei Tagen Kopfschmerzen.' },
        { mistake: 'Kann ich Termin?', whyWrong: 'You need a verb phrase and article.', correctForm: 'Könnte ich bitte einen Termin bekommen?' },
        { mistake: 'Das Formular muss unterschreiben.', whyWrong: 'Passive with modal needs participle + werden.', correctForm: 'Das Formular muss unterschrieben werden.' }
      ],
      examples: [
        { german: 'Ich hätte gern einen Termin beim Hausarzt.', english: 'I would like an appointment with the family doctor.', breakdown: 'Polite appointment request.' },
        { german: 'Könnten Sie mir sagen, ob diese Woche noch ein Termin frei ist?', english: 'Could you tell me whether an appointment is still available this week?', breakdown: 'Indirect question with ob.' },
        { german: 'Ich habe seit drei Tagen starke Halsschmerzen.', english: 'I have had a strong sore throat for three days.', breakdown: 'Seit plus dative plural.' },
        { german: 'Mir wurde gesagt, dass ein Nachweis fehlt.', english: 'I was told that one proof document is missing.', breakdown: 'Reported information.' },
        { german: 'Der Antrag wird gerade geprüft.', english: 'The application is currently being checked.', breakdown: 'Present passive.' },
        { german: 'Das Formular muss bis Freitag unterschrieben werden.', english: 'The form must be signed by Friday.', breakdown: 'Passive with modal.' }
      ],
      quickSummary: [
        'Use polite Konjunktiv II for appointments.',
        'Use seit for ongoing symptoms.',
        'Use indirect questions in offices.',
        'Use passive for official procedures.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "seit drei Tage"', answer: 'seit drei Tagen', explanation: 'Seit takes dative plural.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular muss unterschrieben ___.', answer: 'werden', explanation: 'Passive with modal: participle + werden.' }
      ],
      multipleChoice: [
        { question: 'Which is the most polite appointment request?', options: ['Termin jetzt.', 'Ich hätte gern einen Termin.', 'Gib mir Termin.'], correctIndex: 1, explanation: 'Ich hätte gern is polite and complete.' }
      ],
      sentenceBuild: [
        { prompt: 'Ask: Could you tell me whether the application is complete?', correctAnswer: 'Könnten Sie mir sagen, ob der Antrag vollständig ist?', explanation: 'Polite indirect question with ob.' }
      ]
    },
    reviewCards: [
      { front: 'I have had pain for three days.', back: 'Ich habe seit drei Tagen Schmerzen.' },
      { front: 'The form must be signed.', back: 'Das Formular muss unterschrieben werden.' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-reported-questions']
  })
];
