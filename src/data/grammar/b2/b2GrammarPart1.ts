import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart1: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-b1-review-bridge',
    category: 'B1 Review',
    title: 'B1 to B2 Grammar Bridge',
    shortDescription: 'Refresh the B1 structures that become heavier and more precise at B2.',
    whyItMatters: 'B2 is not a totally new grammar world. It is B1 grammar used in longer, more formal, and more nuanced communication.',
    difficulty: 'medium',
    estimatedMinutes: 30,
    prerequisites: ['b1-relative-pronouns-overview', 'b1-passive-present-praeteritum', 'b1-konjunktiv-ii-polite'],
    tags: ['b1 review', 'bridge', 'b2 foundation'],
    lesson: {
      overview: 'Before adding B2 structures, strengthen the B1 foundations: subordinate clauses, passive, relative clauses, Konjunktiv II, sentence brackets, and formal word order.',
      coreRule: 'B2 grammar grows out of B1 by adding precision, register control, and longer sentence planning.',
      detailedExplanation: [
        'Subordinate clauses at B2 often stack with connectors, relative clauses, and infinitive clauses. The verb-final habit from B1 must be automatic.',
        'Passive voice becomes more frequent in bureaucracy, official letters, news, and workplace communication.',
        'Relative clauses are no longer just extra information; they help compress repeated ideas and avoid choppy writing.',
        'Konjunktiv II moves from simple politeness to hypothetical reasoning, soft criticism, and formal requests.',
        'Word order becomes a tool for emphasis: the first position shows topic or contrast, and the final position often carries important new information.'
      ],
      structurePatterns: [
        'Main clause + subordinate clause + relative clause',
        'Formal passive: Der Antrag wird geprüft.',
        'Polite request: Ich wäre Ihnen dankbar, wenn ...',
        'Relative compression: die Unterlagen, die noch fehlen',
        'Prefield emphasis: Wegen des Problems musste der Termin verschoben werden.'
      ],
      memoryTips: [
        'B2 means fewer short isolated sentences and more controlled connections.',
        'If the sentence feels long, find the finite verbs first.',
        'Formal German often prefers passive, nominalization, and precise connectors.'
      ],
      commonMistakes: [
        {
          mistake: 'Trying to learn B2 structures without stable verb-final subordinate clauses.',
          whyWrong: 'Most B2 structures rely on the same verb-final base.',
          correctForm: '..., weil der Antrag noch geprüft werden muss.'
        },
        {
          mistake: 'Writing every formal sentence in spoken style.',
          whyWrong: 'B2 writing expects more register control.',
          correctForm: 'Aufgrund der Verzögerung bitte ich um eine Rückmeldung.'
        },
        {
          mistake: 'Using passive and nominalization everywhere.',
          whyWrong: 'Too much formal density can sound unnatural.',
          correctForm: 'Mix clear active sentences with formal structures when useful.'
        }
      ],
      examples: [
        { german: 'Weil der Antrag noch geprüft werden muss, kann ich den Termin nicht früher bekommen.', english: 'Because the application still has to be checked, I cannot get the appointment earlier.', breakdown: 'B1 subordinate clause plus B2 passive-modal bracket.' },
        { german: 'Die Unterlagen, die noch fehlen, müssen bis Freitag eingereicht werden.', english: 'The documents that are still missing must be submitted by Friday.', breakdown: 'Relative clause plus passive with modal.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir eine schriftliche Bestätigung schicken könnten.', english: 'I would be grateful if you could send me written confirmation.', breakdown: 'B1 Konjunktiv II made formal and precise.' },
        { german: 'Wegen des Problems wurde die Besprechung auf nächste Woche verschoben.', english: 'Because of the problem, the meeting was postponed to next week.', breakdown: 'Formal prepositional phrase plus passive.' },
        { german: 'Obwohl die Wohnung teurer ist, spricht die zentrale Lage für sie.', english: 'Although the apartment is more expensive, its central location speaks in its favor.', breakdown: 'B1 concession with more formal phrasing.' },
        { german: 'Der Vertrag, den ich gestern erhalten habe, enthält mehrere unklare Punkte.', english: 'The contract that I received yesterday contains several unclear points.', breakdown: 'Relative clause avoids a second short sentence.' },
        { german: 'Nachdem ich alle Nachweise hochgeladen hatte, erhielt ich eine automatische Bestätigung.', english: 'After I had uploaded all proofs, I received an automatic confirmation.', breakdown: 'Plusquamperfekt after nachdem.' },
        { german: 'Besonders wichtig ist, dass die Frist eingehalten wird.', english: 'What is especially important is that the deadline is met.', breakdown: 'Prefield emphasis plus passive dass-clause.' }
      ],
      comparisons: [
        { concept: 'B1 vs B2', explanation: 'B1 often proves you can form structures. B2 proves you can choose and combine them for register, emphasis, and precision.' }
      ],
      quickSummary: [
        'B2 builds on B1, it does not replace it.',
        'Expect longer verb brackets and more formal structures.',
        'Relative clauses, passive, and Konjunktiv II become central.',
        'Register choice matters as much as correctness.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the key B2 habit in long subordinate clauses?', answer: 'Find the finite verb and keep subordinate clauses verb-final.', explanation: 'Many B2 structures depend on stable verb-final order.' },
        { question: 'Which structure is common in formal German: passive or only active?', answer: 'Passive is common in formal German.', explanation: 'Official German often focuses on the process, not the actor.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Unterlagen müssen bis Freitag eingereicht ___.', answer: 'werden', explanation: 'Passive with modal: participle + werden.' },
        { sentence: 'Ich wäre Ihnen dankbar, wenn Sie mir antworten ___.', answer: 'könnten', explanation: 'Konjunktiv II makes the formal request polite.' }
      ],
      multipleChoice: [
        { question: 'Which sentence sounds most B2-formal?', options: ['Ich will schnell eine Antwort.', 'Bitte antworten Sie jetzt.', 'Ich wäre Ihnen dankbar, wenn Sie mir zeitnah antworten könnten.'], correctIndex: 2, explanation: 'This uses a polite formal frame.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Because the application must still be checked, I am waiting.', correctAnswer: 'Weil der Antrag noch geprüft werden muss, warte ich.', explanation: 'Subordinate passive-modal clause closes with werden muss.' }
      ]
    },
    reviewCards: [
      { front: 'B2 bridge rule', back: 'B1 structures + longer sentence planning + register control.' },
      { front: 'Formal passive-modal example', back: 'Die Unterlagen müssen eingereicht werden.' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-passive-advanced', 'b2-konjunktiv2-advanced']
  }),
  createB2Topic({
    id: 'b2-word-order-advanced',
    category: 'Word Order',
    title: 'Advanced Word Order and Information Focus',
    shortDescription: 'Place information strategically to signal focus, contrast, and emphasis in B2 texts.',
    whyItMatters: 'German speakers move elements to the front of the sentence to highlight key information. Mastering this makes your writing feel native rather than mechanical.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-word-order-basics', 'b1-connector-families'],
    tags: ['word order', 'emphasis', 'focus', 'advanced'],
    lesson: {
      overview: 'B2 word order is not just about grammar rules — it is about information packaging. What goes first is the topic; what goes last carries the new information or emphasis.',
      coreRule: 'Put given (already-known) information early; put new or emphasised information at the end or in the front position for contrast.',
      detailedExplanation: [
        'The default main-clause order is: subject + conjugated verb + middle field + final verb element. Any element can be moved to position 1 for topicalisation.',
        'Topicalisation: placing an adverb, object, or participial phrase in position 1 forces subject inversion but signals that element as the discourse topic.',
        'The Mittelfeld (middle field) has its own internal order: pronouns before nouns, short before long, given before new, negative particle nicht near the end.',
        'The final bracket (Satzklammer) is powerful: heavy phrases like extended infinitives or participle clauses can go after the final bracket in an "extraposition" zone.',
        'Kontrastfokus: repeating a structure but swapping one element focuses that element. "Nicht Hans, sondern Klaus hat das getan."',
        'Particles like ja, doch, eigentlich, schon, and halt are placed mid-field and carry pragmatic focus that changes the entire register.',
        'Reported-speech order, indirect-question order, and relative clauses all use verb-final, but native speakers adjust focus by moving elements within those verb-final clauses too.',
      ],
      structurePatterns: [
        'Position 1 (topic) + V2 (verb) + subject + middle field + final element',
        'Extraposition: main clause + [extra zone: dass-clause / zu-infinitive]',
        'Nicht-sondern contrast: Nicht [A], sondern [B] + verb + rest',
        'Modal particle placement: subject + conjugated V + pronoun + particle + rest'
      ],
      memoryTips: [
        'Ask: what is already known? That goes early. What is the punchline? That goes late.',
        'If you want contrast, use "nicht … sondern" with exact parallel structure.',
        'Modal particles (ja, doch, schon) belong deep in the middle field, after pronouns.'
      ],
      commonMistakes: [
        {
          mistake: 'Putting the new information at the beginning of every sentence.',
          whyWrong: 'German readers interpret position 1 as the topic (given info), not as the news.',
          correctForm: 'Gestern hat er angerufen. (yesterday = topic; calling = news)'
        },
        {
          mistake: 'Placing nicht directly before the finite verb.',
          whyWrong: 'Nicht before the finite verb negates the whole clause only in specific focus contexts.',
          correctForm: 'Ich komme heute nicht. (negates the adverb, not the act of coming)'
        },
        {
          mistake: 'Extraposing a dass-clause but forgetting to leave es as a placeholder.',
          whyWrong: 'Without es, the middle field feels empty and the structure sounds wrong.',
          correctForm: 'Ich finde es wichtig, dass alle pünktlich kommen.'
        }
      ],
      examples: [
        { german: 'Den Bericht hat die Abteilungsleiterin gestern fertiggestellt.', english: 'The department head finished the report yesterday.', breakdown: 'Den Bericht topicalised; the completion is implied news.' },
        { german: 'Nicht die Kosten, sondern die Qualität ist entscheidend.', english: 'Not the costs, but the quality is decisive.', breakdown: 'Contrast focus with nicht … sondern.' },
        { german: 'Es überrascht mich, dass er so früh kommt.', english: 'It surprises me that he is coming so early.', breakdown: 'Es placeholder + extraposed dass-clause.' },
        { german: 'Sie hat mir das Dokument ja schon geschickt.', english: 'She has already sent me the document (as you might expect).', breakdown: 'ja and schon as mid-field particles adding pragmatic nuance.' },
        { german: 'Trotz der Verzögerung konnte das Projekt rechtzeitig abgeschlossen werden.', english: 'Despite the delay, the project could be completed on time.', breakdown: 'Prepositional phrase topicalised; passive in final position.' },
        { german: 'Das Problem besteht darin, die richtigen Prioritäten zu setzen.', english: 'The problem consists in setting the right priorities.', breakdown: 'Da-compound darin as topic; zu-infinitive extraposed.' },
        { german: 'Wegen der unerwarteten Kosten musste der Vertrag noch einmal geprüft werden.', english: 'Because of the unexpected costs, the contract had to be checked again.', breakdown: 'Prefield prepositional phrase plus passive-modal bracket.' },
        { german: 'Besonders schwierig fand ich die Abstimmung zwischen den verschiedenen Abteilungen.', english: 'I found the coordination between the different departments especially difficult.', breakdown: 'Adjective phrase in position 1 creates emphasis.' }
      ],
      comparisons: [
        { concept: 'Topicalisation vs. passive', explanation: 'Both move a non-subject to prominence, but topicalisation keeps the agent visible; passive removes or demotes it.' },
        { concept: 'Extraposition vs. subject clause', explanation: 'Dass er kommt, ist schön (subject clause in position 1) vs. Es ist schön, dass er kommt (extraposed, more natural).' }
      ],
      quickSummary: [
        'Position 1 signals the topic (given info); end of clause signals focus (new info).',
        'Nicht … sondern creates sharp contrast with parallel structure.',
        'Use es as a placeholder when you extrapose a dass-clause or zu-infinitive.',
        'Modal particles belong deep in the middle field after pronouns.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What does topicalisation do to sentence structure?', answer: 'It moves a non-subject to position 1 and forces subject-verb inversion.', explanation: 'Position 1 is the topic slot; the finite verb always stays in position 2.' },
        { question: 'Where does nicht usually go to negate the whole clause?', answer: 'Before the final verb element or at the very end of the middle field.', explanation: 'Nicht at the end of the middle field has scope over the whole predicate.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich finde ___ wichtig, dass alle mitarbeiten. (placeholder)', answer: 'es', explanation: 'Es is needed as a placeholder when the real subject is extraposed.' },
        { sentence: 'Nicht das Gehalt, ___ die Aufgabe motiviert mich.', answer: 'sondern', explanation: 'Nicht … sondern is the standard contrast pair.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correctly topicalised?',
          options: ['Den Vertrag hat unterschrieben der Chef.', 'Den Vertrag hat der Chef unterschrieben.', 'Der Chef hat den Vertrag unterschrieben den.'],
          correctIndex: 1,
          explanation: 'Topicalised object in position 1, finite verb in position 2, subject follows, participle at the end.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: Not the price, but the service convinced me.', correctAnswer: 'Nicht der Preis, sondern der Service hat mich überzeugt.', explanation: 'Nicht … sondern with parallel noun phrases.' }
      ]
    },
    reviewCards: [
      { front: 'What is extraposition?', back: 'Moving a dass-clause or zu-infinitive after the final bracket, leaving es as a placeholder.' },
      { front: 'Nicht … sondern', back: 'Contrastive focus: Not A but B. Requires parallel grammatical structure on both sides.' }
    ],
    relatedTopics: ['b2-subordinate-clause-types', 'b2-passive-advanced', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-subordinate-clause-types',
    category: 'Subordinate Clauses',
    title: 'Complex Subordinate Clause Types',
    shortDescription: 'Master consecutive, concessive, conditional, and causal subordinate clauses at B2 level.',
    whyItMatters: 'B2 writing and speaking require you to express nuanced relationships — cause, result, concession, condition — using a variety of complex subordinators.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-subordinate-clauses', 'b1-connector-families'],
    tags: ['subordinate clauses', 'connectors', 'complex sentences'],
    lesson: {
      overview: 'Beyond weil, obwohl, and wenn, B2 grammar introduces a wide range of subordinators that express precise logical and rhetorical relationships.',
      coreRule: 'All subordinate clauses send the conjugated verb to the end. The type of clause is determined by the subordinating conjunction and the relationship it expresses.',
      detailedExplanation: [
        'Causal clauses: da (since/as, with known cause), weil (because, new reason), zumal (especially since — adds emphasis to reason).',
        'Concessive clauses: obwohl/obgleich (although), auch wenn (even if — combines concession and condition), wenngleich (formal: even though).',
        'Consecutive clauses: sodass / so … dass (so … that — result that follows naturally from the main clause).',
        'Conditional clauses: wenn (if, general), falls (in case, contingency), sofern (provided that, with stipulation), es sei denn, dass (unless).',
        'Temporal clauses: sobald (as soon as), solange (as long as), während (while — simultaneous), nachdem (after — sequence), bevor (before), bis (until).',
        'Modal clauses: indem (by doing — method), ohne dass (without — different subject from main clause), (an)statt dass (instead of — different subject).',
        'Proportional clauses: je … desto/umso (the more … the more) — the je-clause is verb-final; the desto-clause uses V2 order.',
        'Relative clauses with wer and was: "Wer nicht wagt, der nicht gewinnt." — open relative clauses without an antecedent.',
      ],
      structurePatterns: [
        'Weil/da/zumal + subject + rest + verb',
        'Obwohl + subject + rest + verb, main clause',
        'So … dass + subject + rest + verb (result)',
        'Je mehr + verb-final clause, desto/umso mehr + V2 clause',
        'Es sei denn, dass + subject + rest + verb (unless)',
        'Indem + subject + rest + verb (by means of)'
      ],
      memoryTips: [
        'Da sounds more formal than weil and implies the reason is already known to both speakers.',
        'Je … desto is a two-part correlative: the first clause always ends in verb; the second starts with desto + adjective + verb.',
        'Es sei denn, dass = "unless" — one of the few places where conjunction + dass creates an unless meaning.'
      ],
      commonMistakes: [
        { mistake: 'Using da when the reason is new information.', whyWrong: 'Da implies shared knowledge; using it for new info sounds presumptuous.', correctForm: 'Ich gehe nach Hause, weil ich krank bin. (new reason)' },
        { mistake: 'Putting desto + adjective + subject + verb in the wrong order.', whyWrong: 'The desto-clause is main-clause (V2), not verb-final.', correctForm: 'Je mehr man übt, desto besser wird man.' },
        { mistake: 'Confusing ohne zu + infinitive and ohne dass + verb-final.', whyWrong: 'Ohne zu is used when the subject is the same; ohne dass when subjects differ.', correctForm: 'Er ging, ohne dass ich es bemerkte. (different subjects)' },
        { mistake: 'Using wenn for a single past event instead of als.', whyWrong: 'Wenn = repeated/habitual past or any conditional; als = single past event.', correctForm: 'Als ich ankam, war es dunkel.' }
      ],
      examples: [
        { german: 'Da alle Unterlagen vorliegen, können wir die Sitzung beginnen.', english: 'Since all documents are available, we can begin the meeting.', breakdown: 'Da — shared, known cause; formal tone.' },
        { german: 'Je komplexer das Thema, desto gründlicher muss man vorgehen.', english: 'The more complex the topic, the more thoroughly one must proceed.', breakdown: 'Je + adjective (verb-final) + desto + adjective + V2.' },
        { german: 'Er unterschrieb, ohne dass sein Anwalt anwesend war.', english: 'He signed without his lawyer being present.', breakdown: 'Ohne dass — different subjects on each side.' },
        { german: 'Sofern die Finanzierung gesichert ist, starten wir im März.', english: 'Provided the financing is secured, we will start in March.', breakdown: 'Sofern — stipulation/condition.' },
        { german: 'Die Präsentation war so überzeugend, dass alle zustimmten.', english: 'The presentation was so convincing that everyone agreed.', breakdown: 'So … dass — consecutive result clause.' },
        { german: 'Wer viel liest, der schreibt auch besser.', english: 'Whoever reads a lot also writes better.', breakdown: 'Open relative clause with wer; der as correlative pronoun.' },
        { german: 'Sobald die Bestätigung vorliegt, können wir den Vertrag unterschreiben.', english: 'As soon as the confirmation is available, we can sign the contract.', breakdown: 'Sobald clause marks the earliest possible time.' },
        { german: 'Falls die Versicherung nicht zahlt, müssen wir eine andere Lösung finden.', english: 'If the insurance does not pay, we have to find another solution.', breakdown: 'Falls marks a possible condition.' }
      ],
      comparisons: [
        { concept: 'Weil vs. da', explanation: 'Weil introduces new reasons; da is for shared/obvious reasons. Both send verb to end.' },
        { concept: 'Ohne zu vs. ohne dass', explanation: 'Same subject → ohne zu + infinitive; different subjects → ohne dass + verb-final clause.' }
      ],
      quickSummary: [
        'Da = known reason (formal); weil = new reason; zumal = especially since.',
        'Je … desto/umso: je-clause is verb-final; desto-clause is V2.',
        'Ohne dass and anstatt dass are used when subjects differ from the main clause.',
        'Es sei denn, dass = unless — verb goes to the end of the es-sei-denn clause.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the difference between weil and da?', answer: 'Weil introduces new reasons; da implies the reason is already known to both parties.', explanation: 'Da sounds more formal and presupposes shared knowledge.' },
        { question: 'What word order does the desto-clause use?', answer: 'V2 (main clause order): desto + adjective + conjugated verb + subject.', explanation: 'Only the je-clause is verb-final; desto starts the main clause.' }
      ],
      fillInTheBlank: [
        { sentence: '___ mehr man trainiert, desto stärker wird man.', answer: 'Je', explanation: 'Je starts the comparative subordinate clause.' },
        { sentence: 'Er kam, ohne ___ ich ihn eingeladen hatte.', answer: 'dass', explanation: 'Different subjects require ohne dass + verb-final clause.' }
      ],
      multipleChoice: [
        {
          question: 'Which connector means "provided that"?',
          options: ['obwohl', 'sofern', 'zumal', 'sodass'],
          correctIndex: 1,
          explanation: 'Sofern expresses a stipulation — the main clause is valid only under this condition.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: The more she practices, the more confident she becomes.', correctAnswer: 'Je mehr sie übt, desto selbstbewusster wird sie.', explanation: 'Je-clause verb-final; desto-clause V2.' }
      ]
    },
    reviewCards: [
      { front: 'Je … desto structure', back: 'Je [verb-final clause], desto [adjective] + V2 main clause.' },
      { front: 'Es sei denn, dass', back: 'Means "unless". The following clause is verb-final.' },
      { front: 'Da vs. weil', back: 'Da = known/shared cause (formal). Weil = new reason (neutral).' }
    ],
    relatedTopics: ['b2-connector-advanced', 'b2-word-order-advanced', 'b2-reported-speech']
  }),

  createB2Topic({
    id: 'b2-connector-advanced',
    category: 'Connectors',
    title: 'Advanced Connectors and Discourse Markers',
    shortDescription: 'Use B2-level connectors for contrast, addition, concession, consequence, and precision in formal and written German.',
    whyItMatters: 'Varied connectors are a hallmark of sophisticated German. Examiners and native readers recognise them immediately as a sign of B2+ proficiency.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-connector-families', 'b2-subordinate-clause-types'],
    tags: ['connectors', 'discourse', 'formal writing', 'advanced'],
    lesson: {
      overview: 'B2 connectors go beyond denn, weil, and trotzdem. They include nuanced contrast markers, additive pairs, concessive adverbs, and precision words that appear in academic and professional texts.',
      coreRule: 'Each connector belongs to a family: coordinating (no inversion), subordinating (verb to end), or adverbial (causes V2 inversion). Mixing families is the most common B2 error.',
      detailedExplanation: [
        'Contrast and concession adverbials: dennoch (nevertheless), gleichwohl (formal: nonetheless), wenngleich (formal: even though — subordinating), allerdings (however/admittedly — mid-field or sentence-initial).',
        'Addition: außerdem (in addition — inversion), darüber hinaus (moreover), zudem (furthermore — formal), überdies (besides — very formal), nicht zuletzt (not least).',
        'Consequence/result: infolgedessen (as a result — formal), demzufolge (consequently), folglich (consequently), somit (thus), mithin (formal: therefore).',
        'Specification and restriction: jedoch (however — can be mid-field without inversion), vielmehr (rather — corrective), insofern als (insofar as), soweit (as far as).',
        'Alternatives: entweder … oder (either … or), weder … noch (neither … nor), beziehungsweise / bzw. (respectively, or more precisely), respektive (formal: respectively).',
        'Exemplification and generalisation: etwa (for example — written), nämlich (namely, that is — mid-field, no inversion), das heißt / d.h. (that is), und zwar (to be more precise — appositional, no inversion).',
        'Nämlich is inserted mid-field after the verb and causes NO inversion, unlike deshalb or dennoch.'
      ],
      structurePatterns: [
        'Außerdem + V2 (inversion)',
        'Subject + V + nämlich + rest (no inversion)',
        'Dennoch + V2 (inversion)',
        'Entweder + A + oder + B (parallel structure)',
        'Nicht zuletzt + V2 (inversion)',
        'Das Ergebnis war positiv, und zwar aus mehreren Gründen.'
      ],
      memoryTips: [
        'Nämlich = "namely" — slips into the middle field and never triggers inversion.',
        'Allerdings can go mid-field (after verb) without inversion, or sentence-initial with inversion — both are correct.',
        'Und zwar adds precision without inversion; it is appositional.'
      ],
      commonMistakes: [
        { mistake: 'Using nämlich in position 1 with inversion.', whyWrong: 'Nämlich is a mid-field word, not a sentence-initial adverb.', correctForm: 'Das Projekt ist nämlich sehr komplex.' },
        { mistake: 'Writing "gleichwohl" with verb-final order.', whyWrong: 'Gleichwohl is an adverb, not a subordinating conjunction; it causes inversion.', correctForm: 'Es war teuer; gleichwohl haben wir es gekauft.' },
        { mistake: 'Forgetting the negative in weder … noch.', whyWrong: 'Weder … noch carries the negation; adding nicht is redundant and wrong.', correctForm: 'Weder Zeit noch Geld war vorhanden.' }
      ],
      examples: [
        { german: 'Die Ergebnisse waren überzeugend; dennoch wurden weitere Tests angeordnet.', english: 'The results were convincing; nevertheless, further tests were ordered.', breakdown: 'Dennoch — adverbial, V2 inversion.' },
        { german: 'Das Projekt ist, nämlich wegen der langen Planungsphase, sehr komplex.', english: 'The project is, namely because of the long planning phase, very complex.', breakdown: 'Nämlich inserted mid-field; no inversion.' },
        { german: 'Infolgedessen musste die Strategie grundlegend überarbeitet werden.', english: 'As a result, the strategy had to be fundamentally revised.', breakdown: 'Infolgedessen — formal consequence adverb with V2.' },
        { german: 'Das Angebot umfasst vier Workshops, und zwar zu den Themen Kommunikation, Führung, Feedback und Konflikt.', english: 'The offer includes four workshops, namely on the topics of communication, leadership, feedback, and conflict.', breakdown: 'Und zwar adds precise specification without inversion.' },
        { german: 'Weder die Kosten noch der Zeitplan waren realistisch.', english: 'Neither the costs nor the schedule were realistic.', breakdown: 'Weder … noch — correlative negation; no extra nicht.' },
        { german: 'Nicht zuletzt hat die Teamarbeit zum Erfolg beigetragen.', english: 'Last but not least, teamwork has contributed to the success.', breakdown: 'Nicht zuletzt — additive, V2 inversion.' },
        { german: 'Im Gegensatz dazu bietet die zweite Lösung deutlich mehr Flexibilität.', english: 'In contrast, the second solution offers significantly more flexibility.', breakdown: 'Contrast connector phrase in the prefield.' },
        { german: 'Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.', english: 'In summary, it can be said that the advantages outweigh the disadvantages.', breakdown: 'Summary connector plus passive alternative.' }
      ],
      comparisons: [
        { concept: 'Dennoch vs. obwohl', explanation: 'Dennoch is an adverb (V2 inversion, two sentences); obwohl is a subordinating conjunction (verb-final, one complex sentence).' },
        { concept: 'Folglich vs. sodass', explanation: 'Folglich is a sentence-initial adverb (inversion); sodass is a subordinating conjunction (verb-final clause).' }
      ],
      quickSummary: [
        'Nämlich is a mid-field word — no inversion, never sentence-initial as a primary element.',
        'Dennoch, infolgedessen, folglich — adverbs requiring V2 inversion.',
        'Weder … noch carries negation; do not add nicht.',
        'Und zwar adds precision appositionally with no change to verb position.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Does nämlich trigger inversion?', answer: 'No. Nämlich is a mid-field word and does not change word order.', explanation: 'Only sentence-initial adverbs like dennoch or infolgedessen require V2 inversion.' },
        { question: 'What is the difference between dennoch (adverb) and obwohl (conjunction)?', answer: 'Dennoch starts a new main clause (V2); obwohl starts a subordinate clause (verb-final).', explanation: 'They express similar concessive meaning but with different grammatical structures.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Ergebnis war positiv; ___ wurden weitere Kontrollen eingeführt.', answer: 'dennoch', explanation: 'Dennoch = nevertheless, adverb, triggers V2 inversion.' },
        { sentence: '___ das Gehalt ___ die Zusatzleistungen haben mich überzeugt.', answer: 'Weder / noch', explanation: 'Weder … noch = neither … nor; no extra nicht.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence uses "nämlich" correctly?',
          options: [
            'Nämlich ist das Problem sehr groß.',
            'Das Problem ist nämlich sehr groß.',
            'Das Problem ist sehr groß, nämlich aber.'
          ],
          correctIndex: 1,
          explanation: 'Nämlich belongs in the middle field after the conjugated verb, never in position 1.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: As a result, the meeting had to be postponed. (formal)', correctAnswer: 'Infolgedessen musste die Besprechung verschoben werden.', explanation: 'Infolgedessen triggers V2 inversion; passive with musste.' }
      ]
    },
    reviewCards: [
      { front: 'Nämlich — position and inversion?', back: 'Mid-field position only. No inversion.' },
      { front: 'Infolgedessen', back: 'As a result. Sentence-initial adverb. Triggers V2 inversion.' },
      { front: 'Weder … noch', back: 'Neither … nor. Carries negation — no extra nicht needed.' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-subordinate-clause-types', 'b2-formal-german']
  }),

  createB2Topic({
    id: 'b2-relative-clauses-advanced',
    category: 'Relative Clauses',
    title: 'Advanced Relative Clauses',
    shortDescription: 'Use extended relative clauses, was and wer as relative pronouns, and preposition + relative pronoun patterns.',
    whyItMatters: 'Complex relative clauses are essential for precise, formal German. They allow you to pack information efficiently and avoid repetition.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-relative-clauses', 'b2-word-order-advanced'],
    tags: ['relative clauses', 'was', 'wer', 'advanced grammar'],
    lesson: {
      overview: 'B2 relative clauses extend beyond the standard der/die/das + verb-final pattern to include was (referring to whole clauses or indefinite antecedents), wer (whoever), and preposition + relative pronoun constructions.',
      coreRule: 'The relative pronoun agrees in gender and number with its antecedent; its case is determined by its role inside the relative clause.',
      detailedExplanation: [
        'Standard relative pronouns mirror the definite article but with different genitive and dative plural: der/die/das (nom), den/die/das (acc), dem/der/dem (dat), dessen/deren/dessen (gen); denen (dative plural).',
        'Was as relative pronoun: used after neuter indefinite pronouns (alles, nichts, etwas, vieles, manches, das Beste) and after entire main clauses.',
        'Wer as a relative pronoun introduces open (headless) relative clauses: "Wer früh aufsteht, hat mehr vom Tag."',
        'Preposition + relative pronoun: wenn the antecedent is a person, use preposition + dem/der/denen; if the antecedent is a thing, use preposition + dem/der or a wo-compound.',
        'Wo-compounds in relative clauses: "Das ist das Buch, worüber wir gesprochen haben" (thing) vs. "Das ist der Kollege, über den wir gesprochen haben" (person).',
        'Extended participial attributes (Partizipialattribute) are a written-language alternative to relative clauses: "der auf dem Tisch liegende Bericht" = "der Bericht, der auf dem Tisch liegt".',
        'Stacked relative clauses can appear in formal writing: the inner clause is fully verb-final before the outer clause continues.'
      ],
      structurePatterns: [
        'Noun + [der/die/das + case] + rest + verb',
        'das Einzige, was + rest + verb',
        'Wer + verb-final clause, [der] + V2 main clause',
        'Noun + [preposition + dem/der] + rest + verb',
        'Noun + [preposition + wo(r)-] + rest + verb (things)',
        'das [participially modified noun] (= compressed relative clause)'
      ],
      memoryTips: [
        'After alles, nichts, etwas, vieles — always use was, never das.',
        'Worüber / woran / wobei — wo-compounds for things in relative clause prepositional phrases.',
        'Dessen/deren for genitive: "der Mann, dessen Frau Ärztin ist."'
      ],
      commonMistakes: [
        { mistake: 'Using das instead of was after alles.', whyWrong: 'Was is the correct relative pronoun after alles, nichts, etwas, and whole clauses.', correctForm: 'Alles, was ich weiß, habe ich gesagt.' },
        { mistake: 'Using the noun case for the relative pronoun.', whyWrong: 'The relative pronoun takes the case of its role in the relative clause, not the antecedent\'s case.', correctForm: 'Der Mann, dem ich geholfen habe, … (dem = dative role in relative clause)' },
        { mistake: 'Using worüber with a person antecedent.', whyWrong: 'Wo-compounds are for things; use über + wen/dem for persons.', correctForm: 'Das ist der Kollege, über den wir gesprochen haben.' }
      ],
      examples: [
        { german: 'Das ist alles, was ich dazu sagen kann.', english: 'That is everything I can say about it.', breakdown: 'Was after alles; relative clause verb-final.' },
        { german: 'Wer nicht hören will, muss fühlen.', english: 'Whoever does not want to listen must feel the consequences.', breakdown: 'Wer-clause = open relative; der as correlative is often omitted.' },
        { german: 'Das Projekt, an dem wir arbeiten, ist sehr ambitioniert.', english: 'The project we are working on is very ambitious.', breakdown: 'Preposition an + relative pronoun dem (neuter dative).' },
        { german: 'Das ist ein Thema, worüber ich viel nachgedacht habe.', english: 'That is a topic I have thought a lot about.', breakdown: 'Wo-compound worüber for thing-antecedent.' },
        { german: 'Die Direktorin, deren Entscheidung alle überraschte, erläuterte ihren Standpunkt.', english: 'The director, whose decision surprised everyone, explained her position.', breakdown: 'Deren = genitive relative pronoun (feminine).' },
        { german: 'Der auf dem Schreibtisch liegende Bericht muss noch unterschrieben werden.', english: 'The report lying on the desk still needs to be signed.', breakdown: 'Extended participial attribute compressing a relative clause.' },
        { german: 'Die Stadt, in der ich studiert habe, hat sich stark verändert.', english: 'The city in which I studied has changed a lot.', breakdown: 'Relative clause with preposition + dative relative pronoun.' },
        { german: 'Das Gespräch wurde verschoben, was mich ehrlich gesagt überrascht hat.', english: 'The meeting was postponed, which honestly surprised me.', breakdown: 'Was refers to the whole previous clause.' }
      ],
      comparisons: [
        { concept: 'Relative pronoun vs. demonstrative pronoun', explanation: 'Der/die/das can be both relative and demonstrative. Context (position in sentence) disambiguates.' },
        { concept: 'Participial attribute vs. relative clause', explanation: 'Both carry the same meaning. Participial attributes are compact and formal; relative clauses are clearer and more spoken-language-friendly.' }
      ],
      quickSummary: [
        'Was = relative pronoun after alles, nichts, etwas, vieles, and after whole clauses.',
        'Wer introduces open relative clauses meaning "whoever".',
        'Preposition + whom/which: use preposition + dem/der for persons; use wo-compound for things.',
        'Dessen/deren = genitive relative pronouns.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What relative pronoun follows "alles"?', answer: 'Was', explanation: 'After indefinite pronouns like alles, nichts, etwas, use was not das.' },
        { question: 'How do you express "the project on which we worked" in German?', answer: 'das Projekt, an dem wir gearbeitet haben', explanation: 'Preposition an + relative pronoun dem (neuter dative after an).' }
      ],
      fillInTheBlank: [
        { sentence: 'Das ist das Beste, ___ ich je gegessen habe.', answer: 'was', explanation: 'Was is used after superlative das Beste.' },
        { sentence: 'Das ist der Kollege, ___ ich sehr schätze.', answer: 'den', explanation: 'Masculine accusative: den (direct object of schätze).' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: [
            'Das ist ein Problem, worüber der Chef nachdenkt.',
            'Das ist ein Problem, über den der Chef nachdenkt.',
            'Das ist ein Problem, über das der Chef nachdenkt.'
          ],
          correctIndex: 0,
          explanation: 'Worüber is the correct wo-compound for a thing (Problem) with über.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: The employee whose contract expires next month is looking for a new job.', correctAnswer: 'Der Mitarbeiter, dessen Vertrag nächsten Monat ausläuft, sucht eine neue Stelle.', explanation: 'Dessen = genitive masculine relative pronoun.' }
      ]
    },
    reviewCards: [
      { front: 'Was as relative pronoun — when?', back: 'After alles, nichts, etwas, vieles, das Beste/Schlimmste, and after whole main clauses.' },
      { front: 'Wo-compounds in relative clauses', back: 'Used when the antecedent is a thing/idea: "das Thema, worüber wir sprachen."' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-participial-attributes', 'b2-subordinate-clause-types']
  }),

  createB2Topic({
    id: 'b2-participial-attributes',
    category: 'Adjectives',
    title: 'Extended Participial Attributes',
    shortDescription: 'Compress relative clauses into participial attributes — a key feature of written and formal German.',
    whyItMatters: 'Participial attributes allow dense, information-rich sentences typical of German newspapers, academic texts, and official documents.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b2-relative-clauses-advanced', 'b1-participle-adjectives'],
    tags: ['participles', 'adjectives', 'formal writing', 'Partizipialattribut'],
    lesson: {
      overview: 'A participial attribute is a participial phrase placed before a noun, functioning like a relative clause but in a much more compressed form. It is a hallmark of written German.',
      coreRule: 'Place the participial phrase (with all its modifiers) between the article and the noun. The participle takes the same adjective ending it would have as a simple attributive adjective.',
      detailedExplanation: [
        'Present participle (Partizip I) expresses ongoing/simultaneous action: "der lächelnde Mann" = "der Mann, der lächelt."',
        'Past participle (Partizip II) expresses completed or passive action: "der unterschriebene Vertrag" = "der Vertrag, der unterschrieben wurde."',
        'Extended attributes: any adverbial modifiers of the participle come between the article and the participle. "der von allen erwartete Bericht" = "der Bericht, den alle erwarten."',
        'Word order inside the extended attribute: article + adverbs/phrases + participle + noun.',
        'Adjective endings on the participle follow the same strong/weak/mixed rules as ordinary adjectives.',
        'Passive meaning: past participles used attributively often have a passive meaning without stating worden. "das besprochene Thema" = the topic that was discussed.',
        'Future/purpose with zu + Partizip I: "das zu besprechende Thema" = the topic to be discussed (= das Thema, das besprochen werden muss).'
      ],
      structurePatterns: [
        'Article + [adverb/prepositional phrase] + Partizip I/II + noun',
        'Article + zu + Partizip I + noun (= must be done)',
        'Die [gut vorbereitete] Präsentation',
        'Der [von der Kommission eingereichte] Antrag',
        'Ein [noch zu klärendes] Problem'
      ],
      memoryTips: [
        'Read from right to left: noun, then the participle, then any modifiers to the left.',
        'Zu + Partizip I = "to be + past participle" in English (something that needs doing).',
        'The adjective ending depends on the article (definite, indefinite, or none) and the noun\'s case.'
      ],
      commonMistakes: [
        { mistake: 'Placing the participial attribute after the noun.', whyWrong: 'In German, attributive adjectives and participial attributes always precede the noun.', correctForm: 'der von allen erwartete Bericht (not: der Bericht, von allen erwartet)' },
        { mistake: 'Forgetting the adjective ending on the participle.', whyWrong: 'The participle takes an adjective ending just like any other attributive adjective.', correctForm: 'das unterschrieben-e Dokument (after definite article, nominative neuter: -e)' },
        { mistake: 'Using zu + Partizip I to mean ongoing action.', whyWrong: 'Zu + Partizip I specifically means "must be done" (modal passive), not simultaneous action.', correctForm: 'das zu erledigende Problem (a problem that must be solved)' }
      ],
      examples: [
        { german: 'Der auf dem Tisch liegende Bericht gehört dem Chef.', english: 'The report lying on the table belongs to the boss.', breakdown: 'Partizip I liegend + adjective ending -e; extended attribute "auf dem Tisch".' },
        { german: 'Die von der EU beschlossenen Maßnahmen treten nächste Woche in Kraft.', english: 'The measures adopted by the EU will enter into force next week.', breakdown: 'Partizip II beschlossen + extended attribute "von der EU"; adjective ending -en (plural dative).' },
        { german: 'Das noch zu lösende Problem erfordert kreative Ansätze.', english: 'The problem still to be solved requires creative approaches.', breakdown: 'Zu + Partizip I lösend + noch; modal passive meaning.' },
        { german: 'Der seit Jahren diskutierte Vorschlag wurde endlich umgesetzt.', english: 'The proposal that has been discussed for years was finally implemented.', breakdown: 'Extended attribute "seit Jahren" before Partizip II diskutiert.' },
        { german: 'Die für alle Beteiligten geltenden Regeln müssen eingehalten werden.', english: 'The rules applicable to all parties involved must be adhered to.', breakdown: 'Partizip I geltend in extended attribute with für alle Beteiligten.' },
        { german: 'Die gestern im Sekretariat abgegebenen Unterlagen sind vollständig.', english: 'The documents handed in yesterday at the office are complete.', breakdown: 'Extended Partizip II attribute before the noun.' },
        { german: 'Steigende Mietpreise stellen viele Familien vor große Probleme.', english: 'Rising rent prices create major problems for many families.', breakdown: 'Partizip I adjective marks an ongoing development.' },
        { german: 'Das zu unterschreibende Formular liegt dem Schreiben bei.', english: 'The form to be signed is enclosed with the letter.', breakdown: 'Zu + Partizip I expresses something that must be done.' }
      ],
      comparisons: [
        { concept: 'Relative clause vs. participial attribute', explanation: 'Same information, different register. Relative clause = spoken/clear; participial attribute = formal/dense.' },
        { concept: 'Partizip I vs. Partizip II in attributes', explanation: 'Partizip I = ongoing/simultaneous. Partizip II = completed or passive.' }
      ],
      quickSummary: [
        'Participial attributes go before the noun, between article and noun.',
        'Partizip I = ongoing action; Partizip II = completed or passive action.',
        'Zu + Partizip I = must be done (modal passive meaning).',
        'The participle takes adjective endings matching the noun\'s gender, case, and number.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What does "das zu besprechende Thema" mean?', answer: 'The topic that needs to be discussed (modal passive).', explanation: 'Zu + Partizip I expresses necessity, like müssen + Passiv.' },
        { question: 'Transform into a relative clause: "der gut vorbereitete Vortrag"', answer: 'der Vortrag, der gut vorbereitet wurde', explanation: 'Past participle vorbereit-et in a relative clause with passive meaning.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die von der Behörde ___ (ausstellen) Genehmigung gilt ein Jahr.', answer: 'ausgestellte', explanation: 'Partizip II of ausstellen + adjective ending -e (feminine nominative, definite article).' },
        { sentence: 'Das noch ___ (lösen) Problem muss morgen besprochen werden.', answer: 'zu lösende', explanation: 'Zu + Partizip I lösend + adjective ending -e (neuter nominative).' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is a correct participial attribute?',
          options: [
            'Der Bericht, auf dem Tisch liegend, ist neu.',
            'Der auf dem Tisch liegende Bericht ist neu.',
            'Der Bericht ist auf dem Tisch liegend neu.'
          ],
          correctIndex: 1,
          explanation: 'Participial attributes must precede the noun; all modifiers go between article and participle.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Compress into a participial attribute: "die Unterlagen, die von der Abteilung eingereicht wurden"', correctAnswer: 'die von der Abteilung eingereichten Unterlagen', explanation: 'Partizip II eingereicht + extended attribute "von der Abteilung" + adjective ending -en (plural, definite).' }
      ]
    },
    reviewCards: [
      { front: 'Partizip I in attribute', back: 'Ongoing/simultaneous action. "der schlafende Hund" = the sleeping dog.' },
      { front: 'Zu + Partizip I', back: 'Modal passive: "must be done". "das zu lösende Problem" = the problem to be solved.' }
    ],
    relatedTopics: ['b2-relative-clauses-advanced', 'b2-passive-advanced', 'b2-formal-german']
  }),
];
