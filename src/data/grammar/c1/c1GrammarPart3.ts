import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart3: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-passive-advanced',
    category: 'Passive Voice',
    title: 'Advanced Passive and Passive Alternatives',
    shortDescription: 'Control Vorgangspassiv, Zustandspassiv, impersonal passive, modal passive, and alternatives such as sich lassen and sein + zu.',
    whyItMatters: 'C1 texts use passive to focus on processes, regulations, and results, but strong writers also know when active wording is clearer.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-passive-advanced'],
    tags: ['passive', 'formal German', 'bureaucracy', 'legal German'],
    lesson: {
      overview: 'Advanced passive is a toolkit, not one form. It includes process passive, state passive, impersonal passive, modal passive, recipient passive, and alternatives that express possibility or necessity.',
      coreRule: 'Choose passive when the process or result matters more than the actor; choose an alternative when you need possibility, obligation, recipient focus, or clearer responsibility.',
      detailedExplanation: [
        'Vorgangspassiv uses werden + Partizip II and highlights a process: Der Antrag wird geprüft.',
        'Zustandspassiv uses sein + Partizip II and highlights a state: Der Antrag ist genehmigt.',
        'Impersonal passive uses es or no real subject: Es wird diskutiert; Hier wird nicht geraucht.',
        'Passive with modals can create long final clusters: Das hätte früher entschieden werden müssen.',
        'Alternatives include man, sich lassen, sein + zu + infinitive, and bekommen/erhalten + Partizip II.'
      ],
      structurePatterns: [
        'werden + Partizip II',
        'sein + Partizip II',
        'Es wird + Partizip II',
        'Modal + Partizip II + werden',
        'sein + zu + Infinitiv',
        'sich lassen + Infinitiv',
        'bekommen/erhalten + Partizip II'
      ],
      memoryTips: [
        'Werden is process; sein is state.',
        'Sich lassen means can be done.',
        'Sein + zu often means must/can be done in formal style.'
      ],
      commonMistakes: [
        {
          mistake: 'Using Zustandspassiv for a process.',
          whyWrong: 'Sein + participle describes a state, not the action of getting there.',
          correctForm: 'Der Antrag wird geprüft. (process) / Der Antrag ist geprüft. (state)'
        },
        {
          mistake: 'Adding geworden in passive perfect.',
          whyWrong: 'Vorgangspassiv perfect uses worden, not geworden.',
          correctForm: 'Der Antrag ist geprüft worden.'
        },
        {
          mistake: 'Using passive to hide responsibility when the actor matters.',
          whyWrong: 'C1 writing values clarity and accountability.',
          correctForm: 'Die Abteilung hat den Fehler korrigiert.'
        }
      ],
      examples: [
        { german: 'Der Antrag wird derzeit von der zuständigen Stelle geprüft.', english: 'The application is currently being reviewed by the responsible office.', breakdown: 'Process passive with agent.' },
        { german: 'Der Antrag ist bereits genehmigt.', english: 'The application is already approved.', breakdown: 'State passive.' },
        { german: 'In der Sitzung wurde lange über die Finanzierung diskutiert.', english: 'The financing was discussed at length in the meeting.', breakdown: 'Impersonal/passive focus on discussion.' },
        { german: 'Es wird erwartet, dass alle Unterlagen vollständig eingereicht werden.', english: 'It is expected that all documents are submitted completely.', breakdown: 'Impersonal passive plus dass-clause.' },
        { german: 'Die Entscheidung hätte transparenter begründet werden müssen.', english: 'The decision should have been justified more transparently.', breakdown: 'Konjunktiv II past with modal passive.' },
        { german: 'Das Problem lässt sich ohne zusätzliche Daten kaum beurteilen.', english: 'The problem can hardly be assessed without additional data.', breakdown: 'Sich lassen for possibility.' },
        { german: 'Die Rechnung ist innerhalb von zwei Wochen zu bezahlen.', english: 'The invoice is to be paid within two weeks.', breakdown: 'Sein + zu + infinitive, formal obligation.' },
        { german: 'Die Teilnehmer bekamen die Unterlagen erst am Morgen ausgehändigt.', english: 'The participants received the documents only in the morning.', breakdown: 'Recipient passive with bekommen.' },
        { german: 'Hier wird nicht geparkt.', english: 'No parking here.', breakdown: 'Impersonal passive rule/sign style.' },
        { german: 'Durch die neue Regelung werden kleine Betriebe stärker belastet.', english: 'Small businesses are more strongly burdened by the new regulation.', breakdown: 'Passive with durch marking cause/means.' }
      ],
      comparisons: [
        { concept: 'Vorgangspassiv vs Zustandspassiv', explanation: 'Vorgangspassiv shows the action/process; Zustandspassiv shows the resulting state.' },
        { concept: 'Passive vs man', explanation: 'Passive sounds more formal/process-focused; man sounds more general and often more spoken.' },
        { concept: 'Sich lassen vs sein + zu', explanation: 'Sich lassen often expresses possibility; sein + zu often expresses obligation or possibility in formal style.' }
      ],
      quickSummary: [
        'Werden-passive = process; sein-passive = state.',
        'Impersonal passive is common in rules and reports.',
        'Modal passive clusters require careful final order.',
        'Use passive alternatives for possibility, obligation, or clarity.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which passive describes a state: werden-passive or sein-passive?', answer: 'Sein-passive.', explanation: 'Zustandspassiv uses sein.' },
        { question: 'What does "Das lässt sich lösen" mean?', answer: 'It can be solved.', explanation: 'Sich lassen expresses passive-like possibility.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Antrag ist geprüft ___. (Vorgangspassiv Perfekt)', answer: 'worden', explanation: 'Use worden, not geworden.' },
        { sentence: 'Die Rechnung ist bis Freitag zu ___.', answer: 'bezahlen', explanation: 'Sein + zu + infinitive expresses formal obligation.' }
      ],
      multipleChoice: [
        { question: 'Which sentence describes a state?', options: ['Die Tür wird geschlossen.', 'Die Tür ist geschlossen.', 'Die Tür wurde geschlossen.'], correctIndex: 1, explanation: 'Ist geschlossen is Zustandspassiv/state.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The decision should have been explained more transparently.', correctAnswer: 'Die Entscheidung hätte transparenter begründet werden müssen.', explanation: 'Konjunktiv II + passive + modal.' }
      ]
    },
    reviewCards: [
      { front: 'Vorgangspassiv perfect', back: 'ist geprüft worden' },
      { front: 'Formal obligation', back: 'Die Rechnung ist zu bezahlen.' }
    ],
    relatedTopics: ['c1-formal-written-german', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-nominal-style',
    category: 'Nominalization',
    title: 'Nominal Style and Clause Compression',
    shortDescription: 'Convert clauses into noun phrases while keeping formal writing readable.',
    whyItMatters: 'C1 formal and academic German uses nominal style heavily, especially in reports, applications, legal texts, and essays.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-nominalization', 'b2-prepositions-advanced'],
    tags: ['nominalization', 'formal German', 'academic writing', 'genitive'],
    lesson: {
      overview: 'Nominal style compresses actions and reasons into nouns: weil er krank war -> wegen seiner Krankheit; nachdem man geprüft hatte -> nach der Prüfung.',
      coreRule: 'Use nominalization to make formal writing compact, but avoid chains that hide the actor or make the sentence difficult to process.',
      detailedExplanation: [
        'Verbs become nouns through endings such as -ung, -tion, -keit, -heit, or through das + infinitive.',
        'Adjectives can become nouns: das Wesentliche, die Verantwortlichen, etwas Entscheidendes.',
        'Prepositions such as aufgrund, infolge, angesichts, im Rahmen, unter Berücksichtigung often introduce nominalized information.',
        'Genitive chains are common but risky: die Durchführung der Prüfung der Unterlagen. Too many genitives reduce clarity.',
        'C1 writing should balance nominal style with verbal style depending on audience and purpose.'
      ],
      structurePatterns: [
        'weil + clause -> aufgrund/wegen + noun phrase',
        'nachdem + clause -> nach + nominalized noun',
        'wenn + clause -> bei/im Falle + noun phrase',
        'unter Berücksichtigung + genitive',
        'die Durchführung/Prüfung/Umsetzung + genitive'
      ],
      memoryTips: [
        'Nominal style is a compression tool, not a hiding place.',
        'If you have more than two genitives in a row, rewrite.',
        'Ask whether the actor is still clear.'
      ],
      commonMistakes: [
        {
          mistake: 'Creating long noun chains without verbs.',
          whyWrong: 'The text becomes dense and hard to follow.',
          correctForm: 'Use one nominal phrase, then a clear verb.'
        },
        {
          mistake: 'Forgetting noun gender after nominalization.',
          whyWrong: 'Nominalized forms need articles and endings.',
          correctForm: 'die Entscheidung, die Durchführung, das Lernen, etwas Wichtiges'
        },
        {
          mistake: 'Using nominal style in casual speech.',
          whyWrong: 'It can sound stiff or bureaucratic.',
          correctForm: 'Use clauses when speaking: weil ich krank war.'
        }
      ],
      examples: [
        { german: 'Aufgrund seiner Erkrankung konnte er an der Prüfung nicht teilnehmen.', english: 'Due to his illness, he could not take part in the exam.', breakdown: 'Weil er krank war compressed into aufgrund + noun.' },
        { german: 'Nach Abschluss der Untersuchung werden die Ergebnisse veröffentlicht.', english: 'After completion of the investigation, the results will be published.', breakdown: 'Nachdem die Untersuchung abgeschlossen ist -> nach Abschluss.' },
        { german: 'Die Umsetzung der Maßnahme erfordert eine enge Abstimmung mit den Beteiligten.', english: 'The implementation of the measure requires close coordination with those involved.', breakdown: 'Formal noun phrase with genitive.' },
        { german: 'Unter Berücksichtigung der aktuellen Daten erscheint die Prognose realistisch.', english: 'Taking the current data into account, the forecast appears realistic.', breakdown: 'Formal prepositional nominal structure.' },
        { german: 'Die wiederholte Verschiebung des Termins führte zu erheblicher Kritik.', english: 'The repeated postponement of the appointment led to considerable criticism.', breakdown: 'Nominalized event as subject.' },
        { german: 'Das regelmäßige Überprüfen der Angaben verhindert spätere Fehler.', english: 'Regularly checking the information prevents later errors.', breakdown: 'Das + infinitive as noun.' },
        { german: 'Die Verantwortlichen wurden über die Änderung informiert.', english: 'Those responsible were informed about the change.', breakdown: 'Nominalized adjective as person group.' },
        { german: 'Im Falle einer Ablehnung kann innerhalb eines Monats Widerspruch eingelegt werden.', english: 'In the event of a rejection, an objection can be filed within one month.', breakdown: 'Conditional clause compressed into im Falle.' },
        { german: 'Die Klärung offener Fragen sollte vor Vertragsabschluss erfolgen.', english: 'The clarification of open questions should take place before the contract is concluded.', breakdown: 'Formal nominal phrase with temporal phrase.' }
      ],
      comparisons: [
        { concept: 'Verbal style vs nominal style', explanation: 'Verbal style is clearer and more direct; nominal style is compact and formal.' },
        { concept: 'Formal vs bureaucratic', explanation: 'Formal nominalization helps precision; bureaucratic overuse hides actors and actions.' }
      ],
      quickSummary: [
        'Nominalization compresses clauses into noun phrases.',
        'It is central in formal and academic German.',
        'Too many noun chains reduce clarity.',
        'Balance nominal and verbal style.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Turn "weil er krank war" into a formal nominal phrase.', answer: 'wegen/aufgrund seiner Krankheit', explanation: 'Use preposition + noun phrase.' },
        { question: 'What is the danger of too much nominal style?', answer: 'It becomes dense and unclear.', explanation: 'C1 style values readability.' }
      ],
      fillInTheBlank: [
        { sentence: '___ der aktuellen Daten erscheint die Prognose realistisch. (taking into account)', answer: 'Unter Berücksichtigung', explanation: 'Formal nominal prepositional structure.' },
        { sentence: 'Nach ___ der Untersuchung werden die Ergebnisse veröffentlicht.', answer: 'Abschluss', explanation: 'Nach Abschluss compresses a temporal clause.' }
      ],
      multipleChoice: [
        { question: 'Which is the clearest formal sentence?', options: ['Die Durchführung der Umsetzung der Prüfung erfolgt.', 'Nach der Prüfung werden die Maßnahmen umgesetzt.', 'Maßnahmen Prüfung Durchführung Umsetzung.'], correctIndex: 1, explanation: 'It uses nominal style but keeps the verb clear.' }
      ],
      sentenceBuild: [
        { prompt: 'Make formal: If the application is rejected, an objection is possible.', correctAnswer: 'Im Falle einer Ablehnung ist ein Widerspruch möglich.', explanation: 'Use im Falle + genitive-like noun phrase.' }
      ]
    },
    reviewCards: [
      { front: 'weil er krank war -> formal', back: 'wegen/aufgrund seiner Krankheit' },
      { front: 'Nominal style danger', back: 'Too many noun chains hide action and actor.' }
    ],
    relatedTopics: ['c1-advanced-prepositions', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-participle-constructions',
    category: 'Participles',
    title: 'Advanced Participle Constructions',
    shortDescription: 'Read and write expanded participle phrases without making German unnaturally heavy.',
    whyItMatters: 'C1 texts often compress relative clauses with participles, especially in academic, legal, and official writing.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-participle-constructions-formal'],
    tags: ['participles', 'relative clauses', 'formal German', 'adjectives'],
    lesson: {
      overview: 'Participle constructions allow dense pre-noun information: die von der Kommission vorgeschlagenen Änderungen.',
      coreRule: 'Use Partizip I for active/ongoing meaning, Partizip II for completed/passive meaning, and keep the whole phrase before the noun with adjective endings.',
      detailedExplanation: [
        'Expanded participle phrases can include agents, time phrases, adverbs, and prepositional phrases before the participle.',
        'Partizip I often means who/which is doing something: die steigenden Kosten, die entscheidende Frage.',
        'Partizip II often means which has been done: die eingereichten Unterlagen, der abgelehnte Antrag.',
        'Zu + Partizip I expresses necessity or possibility: die zu klärenden Fragen.',
        'Overusing participial phrases makes speech unnatural; relative clauses are often clearer.'
      ],
      structurePatterns: [
        'article + modifiers + Partizip II + adjective ending + noun',
        'article + Partizip I + adjective ending + noun',
        'article + zu + Partizip I + adjective ending + noun',
        'relative clause -> participial attribute',
        'participle phrase before noun, not after noun'
      ],
      memoryTips: [
        'Partizip I feels active; Partizip II feels completed/passive.',
        'The phrase behaves like a long adjective.',
        'If the phrase is too long to understand, use a relative clause.'
      ],
      commonMistakes: [
        {
          mistake: 'Placing the participle phrase after the noun.',
          whyWrong: 'German participial attributes normally stand before the noun.',
          correctForm: 'die gestern eingereichten Unterlagen'
        },
        {
          mistake: 'Forgetting adjective endings.',
          whyWrong: 'Participles used before nouns decline like adjectives.',
          correctForm: 'der von mir geschriebene Bericht'
        },
        {
          mistake: 'Using participle constructions in every spoken sentence.',
          whyWrong: 'They are mostly written/formal; speech often prefers relative clauses.',
          correctForm: 'der Bericht, den ich gestern geschrieben habe'
        }
      ],
      examples: [
        { german: 'Die gestern bei der Behörde eingereichten Unterlagen sind vollständig.', english: 'The documents submitted to the authority yesterday are complete.', breakdown: 'Extended Partizip II attribute.' },
        { german: 'Die von mehreren Expertinnen geäußerte Kritik wurde ernst genommen.', english: 'The criticism expressed by several experts was taken seriously.', breakdown: 'Agent phrase with Partizip II.' },
        { german: 'Die steigenden Energiekosten belasten besonders kleine Betriebe.', english: 'Rising energy costs burden small businesses in particular.', breakdown: 'Partizip I active/ongoing meaning.' },
        { german: 'Die zu klärenden Fragen sollten vor der Sitzung gesammelt werden.', english: 'The questions to be clarified should be collected before the meeting.', breakdown: 'Zu + Partizip I for necessity.' },
        { german: 'Der im Vertrag festgelegte Zeitraum kann nicht ohne Weiteres verlängert werden.', english: 'The period specified in the contract cannot simply be extended.', breakdown: 'Prepositional phrase inside participial attribute.' },
        { german: 'Die seit Monaten diskutierte Reform soll im Herbst verabschiedet werden.', english: 'The reform discussed for months is to be passed in autumn.', breakdown: 'Time phrase before Partizip II.' },
        { german: 'Ein gut strukturierter Vortrag erleichtert dem Publikum das Verständnis.', english: 'A well-structured presentation makes understanding easier for the audience.', breakdown: 'Short useful participial adjective.' },
        { german: 'Die alle Beteiligten betreffenden Änderungen treten sofort in Kraft.', english: 'The changes affecting all parties take effect immediately.', breakdown: 'Partizip I with object before noun.' },
        { german: 'Die bereits gezahlten Beiträge werden automatisch verrechnet.', english: 'The contributions already paid will be offset automatically.', breakdown: 'Partizip II as completed result.' }
      ],
      comparisons: [
        { concept: 'Participle phrase vs relative clause', explanation: 'Participle phrases are compact and written; relative clauses are often clearer and more natural in speech.' },
        { concept: 'Partizip I vs Partizip II', explanation: 'Partizip I is active/ongoing; Partizip II is completed/passive/result-like.' }
      ],
      quickSummary: [
        'Expanded participle phrases compress relative clauses.',
        'They stand before nouns and take adjective endings.',
        'Partizip I is active; Partizip II is completed/passive.',
        'Use them when they improve precision, not when they obscure meaning.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What does "die zu klärenden Fragen" mean?', answer: 'the questions to be clarified', explanation: 'Zu + Partizip I expresses necessity.' },
        { question: 'Where does the participle phrase stand?', answer: 'Before the noun.', explanation: 'It behaves like an adjective phrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die gestern eingereicht___ Unterlagen sind vollständig.', answer: 'en', explanation: 'Plural after die takes -en.' },
        { sentence: 'Der von mir geschrieben___ Bericht liegt vor.', answer: 'e', explanation: 'Masculine nominative after der takes -e.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is correct?', options: ['die Unterlagen gestern eingereichten', 'die gestern eingereichten Unterlagen', 'die eingereicht gestern Unterlagen'], correctIndex: 1, explanation: 'Modifiers and participle stand before the noun.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The questions to be clarified are important.', correctAnswer: 'Die zu klärenden Fragen sind wichtig.', explanation: 'Zu + Partizip I + adjective ending before noun.' }
      ]
    },
    reviewCards: [
      { front: 'Partizip I meaning', back: 'active/ongoing: steigende Kosten' },
      { front: 'Zu + Partizip I', back: 'necessity: die zu klärenden Fragen' }
    ],
    relatedTopics: ['c1-advanced-relative-clauses', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-formal-written-german',
    category: 'Formal German',
    title: 'Formal Written German',
    shortDescription: 'Write formal emails, complaints, applications, reports, summaries, and arguments with C1-level grammar control.',
    whyItMatters: 'C1 German is often tested and used through formal writing: essays, applications, complaints, reports, and official correspondence.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-formal-german', 'c1-advanced-connectors-cohesion'],
    tags: ['formal writing', 'reports', 'complaints', 'academic German', 'applications'],
    lesson: {
      overview: 'Formal written German combines polite framing, precise connectors, passive/nominal style, clear paragraph logic, and register-appropriate criticism.',
      coreRule: 'State purpose clearly, organize arguments with connectors, soften demands with Konjunktiv II, and keep dense formal structures readable.',
      detailedExplanation: [
        'Formal emails need clear reference: Bezug nehmend auf ..., hinsichtlich ..., in Bezug auf Ihre Nachricht ...',
        'Complaints should separate facts, impact, request, and deadline without emotional overstatement.',
        'Reports and summaries use source phrases, passive, nominalization, and cautious claims.',
        'Argumentation benefits from einerseits/andererseits, zwar/jedoch, folglich, demgegenüber, and zusammenfassend.',
        'C1 style avoids English directness. It can be firm while remaining polite.'
      ],
      structurePatterns: [
        'Bezug nehmend auf ... möchte ich ...',
        'Ich wäre Ihnen dankbar, wenn Sie ... könnten.',
        'Hiermit lege ich Widerspruch gegen ... ein.',
        'Zusammenfassend lässt sich festhalten, dass ...',
        'Aus den vorliegenden Daten geht hervor, dass ...',
        'Es ist zu beachten, dass ...'
      ],
      memoryTips: [
        'Formal writing needs structure: reference, facts, request, closing.',
        'Firm does not mean rude.',
        'Use passive and nominal style when they make the text more objective.'
      ],
      commonMistakes: [
        {
          mistake: 'Starting formal complaints with emotional accusations.',
          whyWrong: 'German formal complaints are stronger when factual and structured.',
          correctForm: 'Leider wurde die vereinbarte Leistung bislang nicht erbracht.'
        },
        {
          mistake: 'Using casual closings in official letters.',
          whyWrong: 'Register mismatch weakens the text.',
          correctForm: 'Mit freundlichen Grüßen'
        },
        {
          mistake: 'Translating English direct requests too literally.',
          whyWrong: 'German formal style often uses indirect, conditional wording.',
          correctForm: 'Ich wäre Ihnen dankbar, wenn Sie mir zeitnah antworten könnten.'
        }
      ],
      examples: [
        { german: 'Bezug nehmend auf Ihr Schreiben vom 12. Mai bitte ich um eine kurze Rückmeldung.', english: 'Referring to your letter of May 12, I ask for a brief response.', breakdown: 'Formal reference opening.' },
        { german: 'Leider wurde die vereinbarte Leistung bislang nicht vollständig erbracht.', english: 'Unfortunately, the agreed service has not yet been fully provided.', breakdown: 'Factual complaint with passive.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir den Eingang der Unterlagen schriftlich bestätigen könnten.', english: 'I would be grateful if you could confirm receipt of the documents in writing.', breakdown: 'Polite formal request.' },
        { german: 'Hiermit lege ich Widerspruch gegen den Bescheid vom 12. Mai ein.', english: 'I hereby file an objection against the decision dated May 12.', breakdown: 'Official formula.' },
        { german: 'Aus den vorliegenden Daten geht hervor, dass die Nachfrage deutlich gestiegen ist.', english: 'The available data shows that demand has increased significantly.', breakdown: 'Report/statistics formula.' },
        { german: 'Die Grafik veranschaulicht, wie sich die Kosten im Laufe des Jahres entwickelt haben.', english: 'The graph illustrates how costs developed over the course of the year.', breakdown: 'Describing data.' },
        { german: 'Einerseits spricht die Flexibilität für das Modell, andererseits bleiben die langfristigen Kosten unklar.', english: 'On the one hand, flexibility speaks in favor of the model; on the other hand, the long-term costs remain unclear.', breakdown: 'Balanced argument.' },
        { german: 'Zusammenfassend lässt sich festhalten, dass weitere Maßnahmen erforderlich sind.', english: 'In summary, it can be stated that further measures are necessary.', breakdown: 'Formal conclusion formula.' },
        { german: 'Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.', english: 'I am gladly available at any time for questions.', breakdown: 'Formal closing sentence.' }
      ],
      comparisons: [
        { concept: 'Complaint vs accusation', explanation: 'A complaint states facts, consequences, and requested action; an accusation sounds personal and less professional.' },
        { concept: 'Academic summary vs opinion', explanation: 'A summary attributes and condenses; an opinion evaluates and argues.' }
      ],
      quickSummary: [
        'Formal writing needs clear structure and register.',
        'Konjunktiv II makes requests polite but firm.',
        'Passive and nominalization create objectivity when used carefully.',
        'C1 argumentation balances evidence, contrast, and conclusion.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What are four parts of a formal complaint?', answer: 'Reference, facts/problem, request, closing.', explanation: 'This structure keeps the tone professional.' },
        { question: 'What phrase can politely request a written confirmation?', answer: 'Ich wäre Ihnen dankbar, wenn Sie ... schriftlich bestätigen könnten.', explanation: 'Konjunktiv II softens the request.' }
      ],
      fillInTheBlank: [
        { sentence: 'Hiermit lege ich Widerspruch ___ den Bescheid ein.', answer: 'gegen', explanation: 'Widerspruch gegen + accusative.' },
        { sentence: 'Zusammenfassend lässt sich ___, dass weitere Maßnahmen nötig sind.', answer: 'festhalten', explanation: 'Fixed formal summary phrase.' }
      ],
      multipleChoice: [
        { question: 'Which complaint sentence is most formal?', options: ['Ihr habt alles falsch gemacht.', 'Leider wurde die vereinbarte Leistung bislang nicht vollständig erbracht.', 'Das ist total schlecht.'], correctIndex: 1, explanation: 'It is factual, passive, and formal.' }
      ],
      sentenceBuild: [
        { prompt: 'Write: I would be grateful if you could confirm receipt.', correctAnswer: 'Ich wäre Ihnen dankbar, wenn Sie den Eingang bestätigen könnten.', explanation: 'Polite Konjunktiv II request.' }
      ]
    },
    reviewCards: [
      { front: 'Formal objection', back: 'Hiermit lege ich Widerspruch gegen ... ein.' },
      { front: 'Formal conclusion', back: 'Zusammenfassend lässt sich festhalten, dass ...' }
    ],
    relatedTopics: ['c1-nominal-style', 'c1-register-style-control', 'c1-advanced-connectors-cohesion']
  })
];
