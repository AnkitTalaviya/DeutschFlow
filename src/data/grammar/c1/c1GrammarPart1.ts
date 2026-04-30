import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart1: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-b2-c1-bridge',
    category: 'B2 Review',
    title: 'B2 to C1 Grammar Bridge',
    shortDescription: 'Turn strong B2 structures into C1-level control of register, density, and argument flow.',
    whyItMatters: 'C1 grammar is less about new forms and more about choosing the right structure for the text type, audience, and level of precision.',
    difficulty: 'medium',
    estimatedMinutes: 34,
    prerequisites: ['b2-b1-review-bridge', 'b2-formal-german', 'b2-connector-advanced'],
    tags: ['b2 review', 'register', 'formal German', 'C1 bridge'],
    lesson: {
      overview: 'At C1, you combine B2 tools deliberately: subordinate clauses, passive alternatives, Konjunktiv I/II, nominal style, connectors, and register-aware word order.',
      coreRule: 'C1 grammar means structural choice: use the form that best fits the purpose, not simply the most complicated form.',
      detailedExplanation: [
        'A C1 speaker can switch between spoken, neutral, formal, bureaucratic, and academic structures without sounding unnatural.',
        'Subordinate clauses must be reliable even when they contain passive, modals, infinitive groups, or another clause.',
        'Passive and nominalization are useful in formal texts, but overusing them makes writing heavy and evasive.',
        'Konjunktiv I marks reported claims in news and formal writing; Konjunktiv II marks distance, diplomacy, unreal situations, and caution.',
        'The strongest C1 writing often alternates dense formal structures with clear active sentences to protect readability.'
      ],
      structurePatterns: [
        'Neutral: Weil die Frist kurz ist, brauchen wir eine schnelle Entscheidung.',
        'Formal: Aufgrund der kurzen Frist ist eine schnelle Entscheidung erforderlich.',
        'Reported: Die Behörde erklärte, der Antrag sei unvollständig.',
        'Diplomatic: Aus unserer Sicht wäre eine erneute Prüfung sinnvoll.',
        'Readable C1: dense sentence + clarifying sentence'
      ],
      memoryTips: [
        'C1 is control, not decoration.',
        'Ask: spoken, neutral, formal, academic, or bureaucratic?',
        'If a sentence becomes hard to read, split it before adding another clause.'
      ],
      commonMistakes: [
        {
          mistake: 'Using nominalization in every sentence.',
          whyWrong: 'Excessive noun-heavy style can obscure responsibility and meaning.',
          correctForm: 'Use nominal style for compression, then use active verbs for clarity.'
        },
        {
          mistake: 'Using Konjunktiv I in casual conversation.',
          whyWrong: 'It can sound journalistic or distant in everyday speech.',
          correctForm: 'Use dass + indicative in normal conversation: Er sagt, dass er kommt.'
        },
        {
          mistake: 'Choosing a formal connector without matching word order.',
          whyWrong: 'Register and syntax belong together.',
          correctForm: 'Folglich musste der Plan geändert werden.'
        }
      ],
      examples: [
        { german: 'Aufgrund der kurzen Frist ist eine schnelle Entscheidung erforderlich.', english: 'Due to the short deadline, a quick decision is required.', breakdown: 'Formal nominal style replacing a weil-clause.' },
        { german: 'Weil die Frist kurz ist, müssen wir schnell entscheiden.', english: 'Because the deadline is short, we have to decide quickly.', breakdown: 'Neutral spoken alternative.' },
        { german: 'Die Behörde erklärte, der Antrag sei unvollständig.', english: 'The authority stated that the application was incomplete.', breakdown: 'Konjunktiv I distances the reported claim.' },
        { german: 'Der Antrag ist unvollständig; deshalb kann er derzeit nicht bearbeitet werden.', english: 'The application is incomplete; therefore it cannot currently be processed.', breakdown: 'Clear consequence with passive.' },
        { german: 'Eine erneute Prüfung wäre aus unserer Sicht sinnvoll.', english: 'In our view, another review would be sensible.', breakdown: 'Diplomatic Konjunktiv II.' },
        { german: 'Das Problem lässt sich nur lösen, wenn alle Beteiligten rechtzeitig informiert werden.', english: 'The problem can only be solved if all parties are informed in time.', breakdown: 'Passive alternative plus subordinate clause.' },
        { german: 'Im Unterschied zur ersten Lösung ist die zweite zwar teurer, jedoch langfristig stabiler.', english: 'Unlike the first solution, the second is more expensive but more stable long term.', breakdown: 'Formal comparison with zwar/jedoch.' },
        { german: 'Die Durchführung der Maßnahme erfordert eine sorgfältige Abstimmung mit allen Abteilungen.', english: 'The implementation of the measure requires careful coordination with all departments.', breakdown: 'C1 nominal style for formal writing.' }
      ],
      comparisons: [
        { concept: 'B2 accuracy vs C1 control', explanation: 'B2 proves that you can form structures; C1 proves that you can choose, combine, and limit them appropriately.' },
        { concept: 'Formal vs bureaucratic', explanation: 'Formal is precise and polite. Bureaucratic becomes heavy when nouns and passive hide the actor unnecessarily.' }
      ],
      quickSummary: [
        'C1 grammar is register-aware grammar.',
        'Use complex structures for precision, not for decoration.',
        'Balance nominal style with readable active sentences.',
        'Match connector, word order, and text type.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the main difference between B2 and C1 grammar control?', answer: 'C1 focuses on choosing structures by register, clarity, and purpose.', explanation: 'C1 is about controlled selection, not just knowing more forms.' },
        { question: 'Which is more formal: "weil die Frist kurz ist" or "aufgrund der kurzen Frist"?', answer: 'Aufgrund der kurzen Frist.', explanation: 'It compresses the reason into a formal prepositional phrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Behörde erklärte, der Antrag ___ unvollständig.', answer: 'sei', explanation: 'Formal reported speech uses Konjunktiv I.' },
        { sentence: 'Aus unserer Sicht ___ eine erneute Prüfung sinnvoll.', answer: 'wäre', explanation: 'Konjunktiv II softens the recommendation.' }
      ],
      multipleChoice: [
        { question: 'Which sentence best balances formal tone and clarity?', options: ['Die Durchführung der Überprüfung der Bearbeitung der Unterlagen erfolgt.', 'Wir prüfen die Unterlagen erneut und informieren Sie danach.', 'Unterlagen Prüfung wir machen.'], correctIndex: 1, explanation: 'Clear active wording is often stronger than excessive nominalization.' }
      ],
      sentenceBuild: [
        { prompt: 'Make this formal: Because the deadline is short, a quick answer is necessary.', correctAnswer: 'Aufgrund der kurzen Frist ist eine schnelle Antwort erforderlich.', explanation: 'Use aufgrund + genitive/nominal phrase.' }
      ]
    },
    reviewCards: [
      { front: 'C1 grammar goal', back: 'Choose structures by register, purpose, and clarity.' },
      { front: 'Neutral -> formal', back: 'weil die Frist kurz ist -> aufgrund der kurzen Frist' }
    ],
    relatedTopics: ['c1-sentence-architecture', 'c1-register-style-control', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-sentence-architecture',
    category: 'Sentence Architecture',
    title: 'Advanced Sentence Architecture',
    shortDescription: 'Build long German sentences with clear prefield strategy, middle-field order, Nachfeld, and sentence brackets.',
    whyItMatters: 'C1 writing often needs long sentences, but long is only impressive when the reader can still follow the logic.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-word-order-advanced', 'b2-subordinate-clause-types'],
    tags: ['word order', 'sentence architecture', 'cohesion', 'Nachfeld'],
    lesson: {
      overview: 'Advanced German sentences are organized around information flow. The prefield frames the sentence, the finite verb anchors it, the middle field arranges known and new details, and the final field closes the bracket.',
      coreRule: 'Use the prefield for topic or contrast, the middle field for ordered details, the final bracket for verb information, and the Nachfeld for heavy clauses that would overload the middle.',
      detailedExplanation: [
        'The prefield is not just the first word; it is the first sentence element. It can be a time phrase, object, reason phrase, adjective phrase, or whole clause.',
        'The middle field usually prefers pronouns before nouns, known information before new information, and shorter elements before heavier elements.',
        'The sentence bracket can become dense with modal, passive, perfect, and infinitive structures; readers need clear signals before the final verb cluster arrives.',
        'The Nachfeld is useful for heavy dass-clauses, infinitive clauses, or clarifying additions placed after the final bracket.',
        'At C1, you should also know when not to build a giant sentence. A short second sentence can make an argument stronger.'
      ],
      structurePatterns: [
        'Prefield + finite verb + subject + middle field + final verb element',
        'Reason phrase in prefield: Aufgrund ... + verb + subject ...',
        'Heavy clause in Nachfeld: Es ist wichtig, dass ...',
        'Multiple bracket: hat ... geprüft werden müssen',
        'Clarifying split: complex sentence. Short conclusion.'
      ],
      memoryTips: [
        'One sentence should have one clear main job.',
        'Put the orientation early and the main new point late.',
        'Use the Nachfeld to rescue readability.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting every detail before the final verb.',
          whyWrong: 'The reader waits too long for the grammar to close.',
          correctForm: 'Move heavy dass-clauses or infinitive groups to the Nachfeld.'
        },
        {
          mistake: 'Starting every sentence with ich/wir/die Firma.',
          whyWrong: 'It creates monotonous information flow.',
          correctForm: 'Vary the prefield: Aus diesem Grund ..., Besonders wichtig ..., In der Praxis ...'
        },
        {
          mistake: 'Using English order after a long prefield.',
          whyWrong: 'German still requires V2 in main clauses.',
          correctForm: 'Wegen der Verzögerung wurde der Termin verschoben.'
        }
      ],
      examples: [
        { german: 'Wegen der kurzfristigen Änderung musste die gesamte Planung noch einmal überarbeitet werden.', english: 'Because of the last-minute change, the entire planning had to be revised again.', breakdown: 'Reason phrase in prefield; passive-modal bracket.' },
        { german: 'Besonders problematisch ist, dass die Entscheidung erst nach Ablauf der Frist getroffen wurde.', english: 'What is especially problematic is that the decision was made only after the deadline had expired.', breakdown: 'Adjective phrase in prefield; heavy dass-clause in Nachfeld.' },
        { german: 'Den Vorschlag hat die Kommission nach langer Diskussion schließlich angenommen.', english: 'The commission finally accepted the proposal after a long discussion.', breakdown: 'Object in prefield creates contrast/focus.' },
        { german: 'Es lässt sich kaum vermeiden, dass bei einem so komplexen Verfahren Rückfragen entstehen.', english: 'It can hardly be avoided that questions arise in such a complex procedure.', breakdown: 'Sich lassen and heavy dass-clause after the bracket.' },
        { german: 'Obwohl die Maßnahme teuer ist, spricht langfristig vieles für ihre Umsetzung.', english: 'Although the measure is expensive, much speaks in favor of implementing it long term.', breakdown: 'Fronted subordinate clause as sentence topic.' },
        { german: 'Die Unterlagen hätten nach Angaben der Behörde bereits vor zwei Wochen eingereicht werden müssen.', english: 'According to the authority, the documents should have been submitted two weeks ago.', breakdown: 'Dense modal-passive-perfect-like cluster.' },
        { german: 'In der Praxis zeigt sich jedoch, dass einfache Lösungen selten alle Beteiligten überzeugen.', english: 'In practice, however, it becomes clear that simple solutions rarely convince all parties.', breakdown: 'Prefield + jedoch + heavy dass-clause.' },
        { german: 'Die Studie kommt zu dem Ergebnis, dass flexible Arbeitszeiten die Zufriedenheit erhöhen können.', english: 'The study concludes that flexible working hours can increase satisfaction.', breakdown: 'Academic reporting with a Nachfeld clause.' },
        { german: 'Was zunächst wie ein technisches Problem wirkte, erwies sich später als organisatorischer Fehler.', english: 'What initially seemed like a technical problem later turned out to be an organizational error.', breakdown: 'Whole subordinate structure fills the prefield.' }
      ],
      comparisons: [
        { concept: 'Long vs overloaded', explanation: 'A long sentence is acceptable when each section has a clear function. An overloaded sentence contains too many competing ideas.' },
        { concept: 'Prefield vs Nachfeld', explanation: 'The prefield frames the sentence; the Nachfeld moves heavy information out of the middle for readability.' }
      ],
      quickSummary: [
        'Use the prefield strategically for topic, contrast, or frame.',
        'Order the middle field by pronoun/noun, known/new, short/long.',
        'Move heavy clauses to the Nachfeld when needed.',
        'C1 clarity often means splitting overloaded sentences.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What happens to the verb after a long prefield?', answer: 'The finite verb still comes in position 2.', explanation: 'German V2 applies to sentence elements, not word count.' },
        { question: 'What is the Nachfeld useful for?', answer: 'Heavy clauses or additions that would overload the middle field.', explanation: 'It protects readability.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wegen der Verzögerung ___ der Termin verschoben. (werden, Präteritum)', answer: 'wurde', explanation: 'Reason phrase in prefield, finite verb in position 2.' },
        { sentence: 'Es ist wichtig, ___ alle Beteiligten informiert werden.', answer: 'dass', explanation: 'The heavy content clause is placed after the main clause.' }
      ],
      multipleChoice: [
        { question: 'Which sentence has correct V2 order?', options: ['Wegen der Änderung der Termin wurde verschoben.', 'Wegen der Änderung wurde der Termin verschoben.', 'Wegen der Änderung der Termin verschoben wurde.'], correctIndex: 1, explanation: 'The finite verb wurde follows the prefield.' }
      ],
      sentenceBuild: [
        { prompt: 'Start with "Besonders wichtig": It is especially important that everyone is informed.', correctAnswer: 'Besonders wichtig ist, dass alle informiert werden.', explanation: 'Adjective phrase in prefield, ist in V2, dass-clause after.' }
      ]
    },
    reviewCards: [
      { front: 'Prefield rule', back: 'One sentence element before the finite verb; then V2.' },
      { front: 'Nachfeld use', back: 'Move heavy dass/zu clauses after the final bracket.' }
    ],
    relatedTopics: ['c1-advanced-connectors-cohesion', 'c1-advanced-subordinate-clauses']
  }),
  createC1Topic({
    id: 'c1-advanced-subordinate-clauses',
    category: 'Subordinate Clauses',
    title: 'Advanced Subordinate Clauses',
    shortDescription: 'Use concessive, causal, conditional, final, consecutive, comparative, and restrictive clauses with C1 precision.',
    whyItMatters: 'C1 argumentation depends on expressing exact logical relations: concession, cause, restriction, condition, purpose, and result.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-subordinate-clause-types', 'b2-connector-advanced'],
    tags: ['subordinate clauses', 'logic', 'argumentation', 'formal German'],
    lesson: {
      overview: 'Advanced subordinate clauses allow fine logical distinctions. Many connectors overlap in English, but German register and word order differ sharply.',
      coreRule: 'Choose the subordinator by logical function and register, then keep verb-final order inside the subordinate clause.',
      detailedExplanation: [
        'Concessive clauses include obwohl, obgleich, and wenngleich. Obgleich and wenngleich sound more formal or written.',
        'Causal clauses include weil, da, and zumal. Da often gives shared background; zumal adds an especially relevant reason.',
        'Conditional clauses include falls, sofern, and vorausgesetzt, dass. Sofern and vorausgesetzt sound more formal and restrictive.',
        'Consecutive clauses include sodass and so/derart ... dass. They express result, not purpose.',
        'Restrictive connectors like insofern als limit the validity of a statement and are common in academic or careful argumentation.'
      ],
      structurePatterns: [
        'obwohl/obgleich/wenngleich + ... + verb',
        'da/zumal + ... + verb',
        'sofern/vorausgesetzt, dass + ... + verb',
        'so/derart + adjective/adverb + dass + ... + verb',
        'insofern als + ... + verb',
        'ohne dass / anstatt dass + ... + verb'
      ],
      memoryTips: [
        'Trotzdem is not a subordinator; obwohl is.',
        'Zumal gives an additional strong reason.',
        'Sofern is more conditional/restrictive than wenn.'
      ],
      commonMistakes: [
        {
          mistake: 'Using trotzdem with verb-final subordinate order.',
          whyWrong: 'Trotzdem is an adverbial connector, not a subordinator.',
          correctForm: 'Obwohl die Kosten hoch sind, ist die Lösung sinnvoll. / Die Kosten sind hoch; trotzdem ist die Lösung sinnvoll.'
        },
        {
          mistake: 'Using sodass for purpose.',
          whyWrong: 'Sodass expresses result; damit expresses purpose.',
          correctForm: 'Ich erkläre es, damit alle es verstehen. / Es war klar, sodass alle es verstanden.'
        },
        {
          mistake: 'Using wenn where sofern/vorausgesetzt dass is needed in formal restrictions.',
          whyWrong: 'Wenn can sound too general for contractual or academic conditions.',
          correctForm: 'Sofern alle Unterlagen vorliegen, kann der Antrag bearbeitet werden.'
        }
      ],
      examples: [
        { german: 'Obgleich die Daten noch unvollständig sind, lässt sich bereits ein Trend erkennen.', english: 'Although the data is still incomplete, a trend can already be recognized.', breakdown: 'Formal concessive clause.' },
        { german: 'Wenngleich der Vorschlag überzeugend wirkt, bleiben praktische Fragen offen.', english: 'Although the proposal seems convincing, practical questions remain open.', breakdown: 'Written concession with balanced main clause.' },
        { german: 'Da die Frist bereits abgelaufen ist, kann der Antrag nur in Ausnahmefällen berücksichtigt werden.', english: 'Since the deadline has already expired, the application can only be considered in exceptional cases.', breakdown: 'Da gives background reason.' },
        { german: 'Zumal mehrere Beschwerden eingegangen sind, sollte der Vorgang erneut geprüft werden.', english: 'Especially since several complaints have been received, the matter should be reviewed again.', breakdown: 'Zumal strengthens the reason.' },
        { german: 'Sofern alle Nachweise vorliegen, wird die Versicherung den Fall abschließend prüfen.', english: 'Provided that all proofs are available, the insurance company will complete its review of the case.', breakdown: 'Formal condition.' },
        { german: 'Vorausgesetzt, dass die Finanzierung gesichert ist, kann das Projekt im Herbst starten.', english: 'Provided that the financing is secured, the project can start in autumn.', breakdown: 'Explicit formal condition.' },
        { german: 'Die Kritik war derart deutlich, dass die Leitung sofort reagieren musste.', english: 'The criticism was so clear that management had to react immediately.', breakdown: 'Derart ... dass expresses result.' },
        { german: 'Die Regelung ist insofern problematisch, als sie kleine Betriebe stärker belastet.', english: 'The regulation is problematic insofar as it burdens small businesses more strongly.', breakdown: 'Restrictive academic relation.' },
        { german: 'Er reichte die Unterlagen ein, ohne dass die Angaben vollständig überprüft worden waren.', english: 'He submitted the documents without the information having been fully checked.', breakdown: 'Ohne dass with different subject and passive perfect.' },
        { german: 'Anstatt dass die Beteiligten informiert wurden, entschied man intern über das weitere Vorgehen.', english: 'Instead of informing the participants, the next steps were decided internally.', breakdown: 'Anstatt dass highlights an omitted expected action.' }
      ],
      comparisons: [
        { concept: 'Obwohl vs trotzdem', explanation: 'Obwohl introduces a verb-final subordinate clause; trotzdem introduces a V2 main clause.' },
        { concept: 'Damit vs sodass', explanation: 'Damit expresses purpose; sodass expresses result.' },
        { concept: 'Wenn vs sofern', explanation: 'Wenn is broad and neutral; sofern is more restrictive and formal.' }
      ],
      quickSummary: [
        'Advanced subordinators express precise logic.',
        'Formal connectors often narrow or qualify claims.',
        'All subordinate clauses stay verb-final.',
        'Choose connector by function first, register second.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which connector is concessive and verb-final: obwohl or trotzdem?', answer: 'Obwohl.', explanation: 'Trotzdem is adverbial and triggers V2.' },
        { question: 'Does sodass express purpose or result?', answer: 'Result.', explanation: 'Damit expresses purpose.' }
      ],
      fillInTheBlank: [
        { sentence: '___ alle Unterlagen vorliegen, kann der Antrag bearbeitet werden. (provided that)', answer: 'Sofern', explanation: 'Sofern is formal and conditional.' },
        { sentence: 'Die Regelung ist insofern problematisch, ___ sie kleine Betriebe belastet.', answer: 'als', explanation: 'The fixed structure is insofern ..., als ...' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Trotzdem die Kosten hoch sind, machen wir weiter.', 'Obwohl die Kosten hoch sind, machen wir weiter.', 'Obwohl sind die Kosten hoch, machen wir weiter.'], correctIndex: 1, explanation: 'Obwohl sends sind to the end.' }
      ],
      sentenceBuild: [
        { prompt: 'Say formally: Provided that all documents are complete, the application can be reviewed.', correctAnswer: 'Sofern alle Unterlagen vollständig sind, kann der Antrag geprüft werden.', explanation: 'Sofern clause first, then V2 in main clause.' }
      ]
    },
    reviewCards: [
      { front: 'Zumal', back: 'especially since; adds a strong reason' },
      { front: 'Insofern als', back: 'insofar as; restricts or qualifies a claim' }
    ],
    relatedTopics: ['c1-advanced-connectors-cohesion', 'c1-sentence-architecture']
  }),
  createC1Topic({
    id: 'c1-advanced-connectors-cohesion',
    category: 'Connectors',
    title: 'Advanced Connectors and Text Cohesion',
    shortDescription: 'Use C1 connectors by function, register, and rhythm to make arguments coherent.',
    whyItMatters: 'Advanced German writing is judged by how clearly ideas are connected, not by how many rare connectors you know.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-connector-advanced', 'b2-einerseits-text-flow'],
    tags: ['connectors', 'cohesion', 'argumentation', 'register'],
    lesson: {
      overview: 'C1 connectors organize texts: consequence, contrast, addition, restriction, reference, summary, and shift of perspective.',
      coreRule: 'Use connectors as signposts for the reader; match the connector family to the correct word order and register.',
      detailedExplanation: [
        'Consequence connectors include folglich, infolgedessen, demzufolge, dementsprechend, daher, and somit. They usually trigger V2 when sentence-initial.',
        'Contrast connectors include hingegen, demgegenüber, gleichwohl, nichtsdestotrotz, allerdings, jedoch, and vielmehr.',
        'Addition connectors include zudem, ferner, darüber hinaus, außerdem, and nicht zuletzt. Ferner sounds formal and written.',
        'Reference connectors include diesbezüglich, in dieser Hinsicht, in Bezug darauf, and insofern.',
        'Summary connectors include zusammenfassend, abschließend, insgesamt, and unter dem Strich. Register varies strongly.'
      ],
      structurePatterns: [
        'Folglich/Demzufolge/Dementsprechend + finite verb + subject',
        'Im Gegensatz dazu / Demgegenüber + finite verb + subject',
        'Zwar + V2 ..., jedoch/allerdings + V2 ...',
        'Darüber hinaus / Ferner + finite verb + subject',
        'Diesbezüglich / In dieser Hinsicht + finite verb + subject'
      ],
      memoryTips: [
        'A connector is a promise: cause, contrast, addition, reference, or summary.',
        'Do not decorate every sentence; too many connectors feel mechanical.',
        'Formal connectors need formal syntax.'
      ],
      commonMistakes: [
        {
          mistake: 'Using rare connectors without clear logical function.',
          whyWrong: 'The reader expects each connector to signal a real relation.',
          correctForm: 'Choose the simplest connector that expresses the exact relation.'
        },
        {
          mistake: 'Writing "Folglich die Kosten steigen".',
          whyWrong: 'Folglich in position 1 triggers V2.',
          correctForm: 'Folglich steigen die Kosten.'
        },
        {
          mistake: 'Using vielmehr as a simple synonym for außerdem.',
          whyWrong: 'Vielmehr corrects or replaces a previous idea.',
          correctForm: 'Es handelt sich nicht um ein technisches, vielmehr um ein organisatorisches Problem.'
        }
      ],
      examples: [
        { german: 'Die Nachfrage ist deutlich gestiegen; folglich müssen die Kapazitäten erweitert werden.', english: 'Demand has increased significantly; consequently, capacities must be expanded.', breakdown: 'Consequence with folglich.' },
        { german: 'Infolgedessen wurde der Zeitplan vollständig überarbeitet.', english: 'As a result, the schedule was completely revised.', breakdown: 'Formal consequence connector with V2.' },
        { german: 'Demzufolge ist eine erneute Prüfung erforderlich.', english: 'Accordingly, another review is required.', breakdown: 'Formal inference.' },
        { german: 'Die erste Lösung ist kostengünstig; demgegenüber bietet die zweite mehr langfristige Sicherheit.', english: 'The first solution is inexpensive; by contrast, the second offers more long-term security.', breakdown: 'Formal contrast.' },
        { german: 'Die Maßnahme ist teuer; gleichwohl erscheint sie angesichts der Risiken notwendig.', english: 'The measure is expensive; nevertheless, it appears necessary in view of the risks.', breakdown: 'Formal concession.' },
        { german: 'Das Problem liegt nicht in der Software, vielmehr fehlt ein klarer Prozess.', english: 'The problem is not in the software; rather, a clear process is missing.', breakdown: 'Vielmehr corrects the previous assumption.' },
        { german: 'Darüber hinaus sollten die Betroffenen frühzeitig informiert werden.', english: 'Furthermore, those affected should be informed early.', breakdown: 'Formal addition.' },
        { german: 'Diesbezüglich liegen uns derzeit keine weiteren Informationen vor.', english: 'In this regard, we currently have no further information.', breakdown: 'Formal reference connector.' },
        { german: 'In dieser Hinsicht unterscheidet sich der neue Vorschlag deutlich vom alten Modell.', english: 'In this respect, the new proposal differs clearly from the old model.', breakdown: 'Perspective-limiting connector.' },
        { german: 'Zusammenfassend lässt sich festhalten, dass die Vorteile überwiegen.', english: 'In summary, it can be stated that the advantages outweigh the disadvantages.', breakdown: 'Formal summary formula.' }
      ],
      comparisons: [
        { concept: 'Jedoch vs vielmehr', explanation: 'Jedoch contrasts; vielmehr corrects or replaces a previous idea.' },
        { concept: 'Außerdem vs ferner', explanation: 'Außerdem is neutral; ferner is formal and written.' },
        { concept: 'Dennoch vs gleichwohl', explanation: 'Both signal concession; gleichwohl is more formal.' }
      ],
      quickSummary: [
        'Group connectors by function before memorizing them.',
        'Most adverbial connectors trigger V2.',
        'Vielmehr corrects, it does not merely add.',
        'Good cohesion uses enough signposts, not too many.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which connector corrects a previous idea: vielmehr or zudem?', answer: 'Vielmehr.', explanation: 'Vielmehr means rather/instead, not additionally.' },
        { question: 'What word order follows "Folglich" at the start?', answer: 'V2 word order.', explanation: 'Folglich is an adverbial connector.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Nachfrage steigt. ___ müssen die Kapazitäten erweitert werden. (consequently)', answer: 'Folglich', explanation: 'Folglich signals consequence.' },
        { sentence: 'Es ist kein technisches, ___ ein organisatorisches Problem.', answer: 'vielmehr', explanation: 'Vielmehr corrects the previous category.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Folglich die Kosten steigen.', 'Folglich steigen die Kosten.', 'Folglich steigen die Kosten sind.'], correctIndex: 1, explanation: 'Folglich triggers V2.' }
      ],
      sentenceBuild: [
        { prompt: 'Say formally: In this regard, we currently have no information.', correctAnswer: 'Diesbezüglich liegen uns derzeit keine Informationen vor.', explanation: 'Diesbezüglich in prefield; verb in position 2.' }
      ]
    },
    reviewCards: [
      { front: 'Vielmehr', back: 'rather; corrects/replaces a previous idea' },
      { front: 'Demgegenüber', back: 'by contrast; formal comparison/contrast' }
    ],
    relatedTopics: ['c1-advanced-subordinate-clauses', 'c1-formal-written-german', 'c1-register-style-control']
  })
];
