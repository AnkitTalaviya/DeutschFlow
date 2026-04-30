import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart4: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-advanced-relative-clauses',
    category: 'Relative Clauses',
    title: 'Advanced Relative Clauses',
    shortDescription: 'Use complex relative references, prepositions, was/wo/worüber, and whole-clause references elegantly.',
    whyItMatters: 'C1 writing often needs to avoid repetition while keeping references precise across long sentences.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b2-relative-clauses-advanced'],
    tags: ['relative clauses', 'reference', 'cohesion', 'formal German'],
    lesson: {
      overview: 'Advanced relative clauses connect complex ideas. They can refer to nouns, indefinite pronouns, places, abstract topics, or an entire previous clause.',
      coreRule: 'Choose the relative connector by reference type: der/die/das for nouns, was after indefinite or whole ideas, wo for places/context, and preposition + pronoun or wo-compounds for prepositional references.',
      detailedExplanation: [
        'Relative clauses with prepositions are common in formal German: die Frage, mit der wir uns beschäftigen.',
        'Was refers to indefinite antecedents such as alles, nichts, etwas, vieles, or to a whole previous idea.',
        'Wo can refer to places or abstract domains, but formal writing often prefers in dem/in der or in diesem Zusammenhang.',
        'Worüber, wofür, wodurch, womit refer to things and ideas, not people.',
        'Non-restrictive relative clauses add extra information and are set off by commas.'
      ],
      structurePatterns: [
        'noun + comma + relative pronoun + ... + verb',
        'preposition + der/die/das/dem/denen + ... + verb',
        'alles/nichts/etwas/vieles + was + ... + verb',
        'whole clause, was + ... + verb',
        'topic/idea + worüber/wofür/wodurch + ... + verb'
      ],
      memoryTips: [
        'Was is for whole ideas and indefinite references.',
        'Use preposition + relative pronoun for people.',
        'Wo-compounds are for things and ideas.'
      ],
      commonMistakes: [
        {
          mistake: 'Using worüber for a person.',
          whyWrong: 'Wo-compounds refer to things/ideas, not people.',
          correctForm: 'Der Kollege, über den wir gesprochen haben, ...'
        },
        {
          mistake: 'Using das after alles/nichts/etwas.',
          whyWrong: 'These indefinite references take was.',
          correctForm: 'Alles, was wir wissen, ...'
        },
        {
          mistake: 'Creating unclear chains of relative clauses.',
          whyWrong: 'Too many nested references overload the reader.',
          correctForm: 'Split the sentence or repeat a key noun.'
        }
      ],
      examples: [
        { german: 'Die Frage, mit der wir uns heute beschäftigen, betrifft mehrere Abteilungen.', english: 'The question we are dealing with today concerns several departments.', breakdown: 'Preposition + relative pronoun.' },
        { german: 'Der Kollege, auf dessen Einschätzung wir uns verlassen haben, war nicht anwesend.', english: 'The colleague whose assessment we relied on was not present.', breakdown: 'Genitive relative pronoun dessen.' },
        { german: 'Alles, was bisher bekannt ist, spricht für eine technische Ursache.', english: 'Everything known so far points to a technical cause.', breakdown: 'Was after alles.' },
        { german: 'Der Vertrag wurde kurzfristig geändert, was zu erheblichen Verzögerungen führte.', english: 'The contract was changed at short notice, which led to considerable delays.', breakdown: 'Was refers to the whole clause.' },
        { german: 'Das Thema, worüber gestern diskutiert wurde, bleibt weiterhin umstritten.', english: 'The topic that was discussed yesterday remains controversial.', breakdown: 'Worüber for abstract topic.' },
        { german: 'Die Stadt, in der die Studie durchgeführt wurde, weist besondere soziale Strukturen auf.', english: 'The city in which the study was conducted has special social structures.', breakdown: 'Place with in der.' },
        { german: 'Wer Verantwortung übernimmt, der muss auch Kritik akzeptieren.', english: 'Whoever takes responsibility must also accept criticism.', breakdown: 'Headless relative clause with wer ... der.' },
        { german: 'Es gibt vieles, worüber in der öffentlichen Debatte kaum gesprochen wird.', english: 'There is much that is hardly discussed in public debate.', breakdown: 'Vieles + worüber.' },
        { german: 'Die Entscheidung, deren Folgen noch nicht absehbar sind, wurde heftig kritisiert.', english: 'The decision, whose consequences are not yet foreseeable, was heavily criticized.', breakdown: 'Deren for feminine genitive.' }
      ],
      comparisons: [
        { concept: 'Was vs das', explanation: 'Das refers to a specific neuter noun; was refers to indefinite words or whole ideas.' },
        { concept: 'Worüber vs über den', explanation: 'Worüber refers to things or topics; über den/die refers to people or specific nouns.' }
      ],
      quickSummary: [
        'Advanced relative clauses manage reference and cohesion.',
        'Was can refer to whole ideas.',
        'Wo-compounds are for things and abstractions.',
        'Avoid nesting so much that reference becomes unclear.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which relative pronoun after "alles"?', answer: 'was', explanation: 'Alles, was ...' },
        { question: 'Do wo-compounds refer to people?', answer: 'No.', explanation: 'Use preposition + relative pronoun for people.' }
      ],
      fillInTheBlank: [
        { sentence: 'Alles, ___ wir wissen, wurde dokumentiert.', answer: 'was', explanation: 'Was after alles.' },
        { sentence: 'Der Kollege, über ___ wir gesprochen haben, kommt später.', answer: 'den', explanation: 'Person with preposition + relative pronoun.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct?', options: ['Die Frau, worüber wir sprechen', 'Die Frau, über die wir sprechen', 'Die Frau, was wir sprechen'], correctIndex: 1, explanation: 'For people use preposition + relative pronoun.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The decision was postponed, which surprised us.', correctAnswer: 'Die Entscheidung wurde verschoben, was uns überrascht hat.', explanation: 'Was refers to the whole previous clause.' }
      ]
    },
    reviewCards: [
      { front: 'Everything that...', back: 'Alles, was ...' },
      { front: 'Person + about whom', back: 'die Person, über die ...' }
    ],
    relatedTopics: ['c1-sentence-architecture', 'c1-participle-constructions']
  }),
  createC1Topic({
    id: 'c1-advanced-infinitive-clauses',
    category: 'Infinitive Clauses',
    title: 'Advanced Infinitive Clauses',
    shortDescription: 'Use complex zu-infinitive clauses, um/ohne/anstatt zu, haben/sein zu, and drohen/pflegen/scheinen zu.',
    whyItMatters: 'C1 texts use infinitive clauses to compress purpose, omission, contrast, obligation, and subject/object clauses.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-zu-infinitive-expanded', 'b2-verb-patterns-advanced'],
    tags: ['infinitive clauses', 'zu infinitive', 'formal German', 'verb patterns'],
    lesson: {
      overview: 'Advanced infinitive clauses can act as subjects, objects, purpose clauses, contrast clauses, and formal modal structures.',
      coreRule: 'Use zu-infinitive clauses when the subject is shared or the structure requires an infinitive; use full subordinate clauses when subjects differ or ambiguity would arise.',
      detailedExplanation: [
        'Um ... zu expresses purpose with the same subject; damit is safer when subjects differ.',
        'Ohne ... zu and anstatt ... zu usually require the same subject; different subjects need ohne dass or anstatt dass.',
        'Haben/sein + zu + infinitive expresses obligation or possibility in formal style.',
        'Scheinen zu, drohen zu, pflegen zu, and versuchen zu create advanced verb patterns.',
        'Infinitive clauses can be extraposed with es: Es ist wichtig, die Frist einzuhalten.'
      ],
      structurePatterns: [
        'Es ist + adjective, ... zu + infinitive',
        'um ... zu + infinitive',
        'ohne/anstatt ... zu + infinitive',
        'haben + zu + infinitive',
        'sein + zu + infinitive',
        'scheinen/drohen/pflegen + zu + infinitive'
      ],
      memoryTips: [
        'Same subject favors zu-infinitive.',
        'Different subjects need damit/ohne dass/anstatt dass.',
        'Sein + zu often sounds formal and passive-like.'
      ],
      commonMistakes: [
        {
          mistake: 'Using um ... zu with different subjects.',
          whyWrong: 'Um ... zu normally requires the same subject.',
          correctForm: 'Ich erkläre es, damit alle es verstehen.'
        },
        {
          mistake: 'Dropping zu after versuchen or scheinen.',
          whyWrong: 'These verbs require zu-infinitive.',
          correctForm: 'Er versucht, die Frist einzuhalten.'
        },
        {
          mistake: 'Misreading sein + zu as simple location.',
          whyWrong: 'In formal grammar it often means must/can be done.',
          correctForm: 'Die Rechnung ist zu bezahlen.'
        }
      ],
      examples: [
        { german: 'Es ist notwendig, die Frist unbedingt einzuhalten.', english: 'It is necessary to meet the deadline without fail.', breakdown: 'Infinitive clause as extraposed subject.' },
        { german: 'Die Universität plant, das Verfahren im kommenden Semester zu ändern.', english: 'The university plans to change the procedure in the coming semester.', breakdown: 'Object infinitive after planen.' },
        { german: 'Um Missverständnisse zu vermeiden, sollten alle Schritte dokumentiert werden.', english: 'To avoid misunderstandings, all steps should be documented.', breakdown: 'Purpose clause with same implied subject.' },
        { german: 'Er unterschrieb den Vertrag, ohne ihn vorher gründlich gelesen zu haben.', english: 'He signed the contract without having read it carefully beforehand.', breakdown: 'Ohne zu with perfect infinitive.' },
        { german: 'Anstatt die Kritik zu ignorieren, sollte die Leitung transparent reagieren.', english: 'Instead of ignoring the criticism, management should respond transparently.', breakdown: 'Contrast infinitive clause.' },
        { german: 'Die Rechnung ist innerhalb von vierzehn Tagen zu begleichen.', english: 'The invoice is to be settled within fourteen days.', breakdown: 'Sein + zu as formal obligation.' },
        { german: 'Die Bewerber haben die Nachweise vollständig einzureichen.', english: 'Applicants have to submit the proofs completely.', breakdown: 'Haben + zu as formal obligation.' },
        { german: 'Die Situation droht sich weiter zu verschärfen.', english: 'The situation threatens to worsen further.', breakdown: 'Drohen zu + infinitive.' },
        { german: 'Er scheint die Tragweite der Entscheidung unterschätzt zu haben.', english: 'He seems to have underestimated the significance of the decision.', breakdown: 'Scheinen + perfect infinitive.' }
      ],
      comparisons: [
        { concept: 'Um ... zu vs damit', explanation: 'Um ... zu requires same subject; damit allows a different subject.' },
        { concept: 'Sein + zu vs müssen', explanation: 'Sein + zu is formal/passive-like; müssen is direct and common.' }
      ],
      quickSummary: [
        'Zu-infinitives compress actions and purposes.',
        'Same subject matters for um/ohne/anstatt zu.',
        'Haben/sein + zu are formal modal structures.',
        'Complex infinitives can include perfect forms.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which connector when subjects differ: um ... zu or damit?', answer: 'Damit.', explanation: 'Damit allows a full clause with its own subject.' },
        { question: 'What does "Die Rechnung ist zu bezahlen" mean?', answer: 'The invoice must/is to be paid.', explanation: 'Sein + zu expresses formal obligation.' }
      ],
      fillInTheBlank: [
        { sentence: 'Er versucht, die Frist einzuhalten. Is "zu" needed?', answer: 'yes', explanation: 'Versuchen takes zu-infinitive.' },
        { sentence: 'Die Situation droht sich zu ___.', answer: 'verschärfen', explanation: 'Drohen zu + infinitive.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is correct for different subjects?', options: ['Ich spreche langsam, um Sie mich verstehen.', 'Ich spreche langsam, damit Sie mich verstehen.', 'Ich spreche langsam, zu Sie verstehen.'], correctIndex: 1, explanation: 'Different subjects require damit.' }
      ],
      sentenceBuild: [
        { prompt: 'Say formally: The documents must be submitted completely.', correctAnswer: 'Die Unterlagen sind vollständig einzureichen.', explanation: 'Sein + zu + infinitive in formal style.' }
      ]
    },
    reviewCards: [
      { front: 'Same subject purpose', back: 'um ... zu' },
      { front: 'Formal obligation', back: 'sein/haben + zu + Infinitiv' }
    ],
    relatedTopics: ['c1-passive-advanced', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-advanced-prepositions',
    category: 'Prepositions',
    title: 'Advanced Prepositions and Formal Prepositional Phrases',
    shortDescription: 'Use genitive prepositions and formal phrases such as im Hinblick auf, im Rahmen, and unter Berücksichtigung.',
    whyItMatters: 'C1 formal German relies heavily on prepositional phrases to express cause, scope, reference, restriction, and context.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-prepositions-advanced', 'c1-nominal-style'],
    tags: ['prepositions', 'genitive', 'formal German', 'nominalization'],
    lesson: {
      overview: 'Advanced prepositions create compact formal relations: angesichts der Lage, im Hinblick auf die Kosten, unter Berücksichtigung der Daten.',
      coreRule: 'Learn formal prepositions and their case as fixed chunks, then decide whether a simpler spoken alternative would be clearer.',
      detailedExplanation: [
        'Genitive prepositions include aufgrund, infolge, zugunsten, zulasten, angesichts, hinsichtlich, bezüglich, mittels, seitens, während, and trotz.',
        'Formal phrases include im Hinblick auf, in Bezug auf, im Rahmen, im Zuge, unter Berücksichtigung, and vor dem Hintergrund.',
        'Many formal prepositional phrases combine with nominalization, allowing whole clauses to be compressed.',
        'Spoken German often chooses simpler alternatives: wegen, bei, über, zu, wenn, weil.',
        'C1 control means knowing both the formal option and the clearer everyday option.'
      ],
      structurePatterns: [
        'aufgrund/infolge/angesichts + genitive',
        'zugunsten/zulasten + genitive',
        'hinsichtlich/bezüglich + genitive',
        'im Hinblick auf + accusative',
        'in Bezug auf + accusative',
        'unter Berücksichtigung + genitive',
        'vor dem Hintergrund + genitive'
      ],
      memoryTips: [
        'Genitive prepositions often sound written.',
        'Im Hinblick auf and in Bezug auf take accusative after auf.',
        'Do not stack too many formal phrases in one sentence.'
      ],
      commonMistakes: [
        {
          mistake: 'Using dative after aufgrund in formal writing.',
          whyWrong: 'Aufgrund takes genitive.',
          correctForm: 'aufgrund der aktuellen Daten'
        },
        {
          mistake: 'Mixing im Hinblick auf with dative.',
          whyWrong: 'Auf takes accusative in this fixed phrase.',
          correctForm: 'im Hinblick auf den Zeitplan'
        },
        {
          mistake: 'Using formal prepositional phrases in casual messages.',
          whyWrong: 'They can sound stiff or unnatural.',
          correctForm: 'Use wegen/bei/zu in everyday speech when appropriate.'
        }
      ],
      examples: [
        { german: 'Angesichts der aktuellen Lage erscheint eine Verschiebung sinnvoll.', english: 'In view of the current situation, a postponement seems sensible.', breakdown: 'Angesichts + genitive.' },
        { german: 'Infolge der Verzögerungen musste der Zeitplan angepasst werden.', english: 'As a result of the delays, the schedule had to be adjusted.', breakdown: 'Infolge + genitive.' },
        { german: 'Zugunsten kleiner Betriebe wurde eine Übergangsregelung eingeführt.', english: 'In favor of small businesses, a transitional regulation was introduced.', breakdown: 'Zugunsten + genitive.' },
        { german: 'Zulasten der Qualität sollte nicht an Personal gespart werden.', english: 'Staff should not be cut at the expense of quality.', breakdown: 'Zulasten + genitive.' },
        { german: 'Hinsichtlich der Kosten bestehen weiterhin erhebliche Unsicherheiten.', english: 'Regarding the costs, considerable uncertainties remain.', breakdown: 'Hinsichtlich + genitive.' },
        { german: 'Im Hinblick auf den Zeitplan müssen Prioritäten gesetzt werden.', english: 'With regard to the schedule, priorities must be set.', breakdown: 'Im Hinblick auf + accusative.' },
        { german: 'Im Rahmen des Projekts wurden mehrere Interviews durchgeführt.', english: 'Several interviews were conducted within the framework of the project.', breakdown: 'Im Rahmen + genitive.' },
        { german: 'Unter Berücksichtigung der neuen Daten wurde die Prognose angepasst.', english: 'Taking the new data into account, the forecast was adjusted.', breakdown: 'Formal prepositional nominal structure.' },
        { german: 'Vor dem Hintergrund steigender Kosten ist die Entscheidung nachvollziehbar.', english: 'Against the background of rising costs, the decision is understandable.', breakdown: 'Formal context phrase.' }
      ],
      comparisons: [
        { concept: 'Aufgrund vs wegen', explanation: 'Both express cause; aufgrund is more formal and strongly genitive.' },
        { concept: 'In Bezug auf vs über', explanation: 'In Bezug auf is formal/reference-focused; über is simpler and often spoken.' }
      ],
      quickSummary: [
        'Advanced prepositions compress logical relations.',
        'Many formal prepositions take genitive.',
        'Fixed phrases have fixed case patterns.',
        'Use formal phrases when the text type calls for them.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which case after aufgrund?', answer: 'Genitive.', explanation: 'Aufgrund der Daten.' },
        { question: 'Which case after im Hinblick auf?', answer: 'Accusative.', explanation: 'Auf governs accusative in this phrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Aufgrund ___ Ergebnisse wurde der Plan geändert. (die Ergebnisse)', answer: 'der', explanation: 'Plural genitive article is der.' },
        { sentence: 'Im Hinblick ___ den Zeitplan müssen wir priorisieren.', answer: 'auf', explanation: 'Fixed phrase: im Hinblick auf.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is formal and correct?', options: ['wegen dem Daten', 'aufgrund der Daten', 'aufgrund den Daten'], correctIndex: 1, explanation: 'Aufgrund + genitive plural der Daten.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Taking the results into account, the forecast was changed.', correctAnswer: 'Unter Berücksichtigung der Ergebnisse wurde die Prognose geändert.', explanation: 'Use unter Berücksichtigung + genitive.' }
      ]
    },
    reviewCards: [
      { front: 'In view of the situation', back: 'angesichts der Lage' },
      { front: 'with regard to the schedule', back: 'im Hinblick auf den Zeitplan' }
    ],
    relatedTopics: ['c1-nominal-style', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-verb-noun-collocations',
    category: 'Collocations',
    title: 'Verb-Noun Collocations',
    shortDescription: 'Use high-value C1 collocations such as Maßnahmen ergreifen, Stellung nehmen, and in Anspruch nehmen.',
    whyItMatters: 'Advanced German fluency depends on natural chunks. Collocations often sound more native than literal verb translations.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b2-verb-patterns-advanced'],
    tags: ['collocations', 'formal German', 'vocabulary grammar', 'style'],
    lesson: {
      overview: 'Verb-noun collocations are fixed or semi-fixed combinations that carry formal meaning: eine Entscheidung treffen, Kritik üben, Einfluss nehmen auf.',
      coreRule: 'Learn collocations as grammar chunks, including article, case, preposition, and register.',
      detailedExplanation: [
        'Many formal German actions use a light verb plus noun: eine Entscheidung treffen, Maßnahmen ergreifen, Kritik üben.',
        'Some collocations include prepositions: Einfluss nehmen auf, Rücksicht nehmen auf, Stellung nehmen zu.',
        'Collocations often decide register. Einen Antrag stellen is standard formal German; einen Antrag machen sounds non-native.',
        'The noun often carries the core meaning while the verb supports grammar and tense.',
        'C1 writers vary collocations to avoid repetition and increase precision.'
      ],
      structurePatterns: [
        'eine Entscheidung treffen',
        'Maßnahmen ergreifen',
        'Verantwortung übernehmen',
        'Kritik üben an + dative',
        'Einfluss nehmen auf + accusative',
        'Stellung nehmen zu + dative',
        'in Anspruch nehmen + accusative'
      ],
      memoryTips: [
        'Do not translate make/take literally.',
        'Store the preposition with the collocation.',
        'The noun often determines the register.'
      ],
      commonMistakes: [
        {
          mistake: 'Einen Antrag machen.',
          whyWrong: 'The natural collocation is einen Antrag stellen.',
          correctForm: 'einen Antrag stellen'
        },
        {
          mistake: 'Einfluss machen auf.',
          whyWrong: 'The fixed expression is Einfluss nehmen auf.',
          correctForm: 'Einfluss auf die Entscheidung nehmen'
        },
        {
          mistake: 'Stellung nehmen über.',
          whyWrong: 'The fixed preposition is zu + dative.',
          correctForm: 'zu dem Vorschlag Stellung nehmen'
        }
      ],
      examples: [
        { german: 'Die Kommission trifft nächste Woche eine endgültige Entscheidung.', english: 'The commission will make a final decision next week.', breakdown: 'Eine Entscheidung treffen.' },
        { german: 'Angesichts der Lage müssen sofort Maßnahmen ergriffen werden.', english: 'In view of the situation, measures must be taken immediately.', breakdown: 'Maßnahmen ergreifen in passive.' },
        { german: 'Die Leitung übernimmt die Verantwortung für die Verzögerung.', english: 'Management accepts responsibility for the delay.', breakdown: 'Verantwortung übernehmen.' },
        { german: 'Mehrere Verbände übten Kritik an der neuen Regelung.', english: 'Several associations criticized the new regulation.', breakdown: 'Kritik üben an + dative.' },
        { german: 'Die Entscheidung nimmt erheblichen Einfluss auf kleinere Betriebe.', english: 'The decision has a considerable influence on small businesses.', breakdown: 'Einfluss nehmen auf + accusative.' },
        { german: 'Bitte nehmen Sie zu dem Vorschlag schriftlich Stellung.', english: 'Please comment on the proposal in writing.', breakdown: 'Stellung nehmen zu + dative.' },
        { german: 'Viele Studierende nehmen die Beratung der Universität in Anspruch.', english: 'Many students make use of the university’s advising service.', breakdown: 'In Anspruch nehmen.' },
        { german: 'Bei der Planung sollte Rücksicht auf familiäre Verpflichtungen genommen werden.', english: 'Family obligations should be taken into consideration during planning.', breakdown: 'Rücksicht nehmen auf in passive.' },
        { german: 'Die Ergebnisse spielen in der weiteren Diskussion eine zentrale Rolle.', english: 'The results play a central role in the further discussion.', breakdown: 'Eine Rolle spielen.' }
      ],
      comparisons: [
        { concept: 'Antrag stellen vs Antrag machen', explanation: 'Stellen is the natural formal collocation; machen sounds literal.' },
        { concept: 'Kritik üben vs kritisieren', explanation: 'Both mean criticize; Kritik üben is more formal and noun-based.' }
      ],
      quickSummary: [
        'Collocations are grammar-vocabulary chunks.',
        'Learn article, verb, preposition, and case together.',
        'They are essential for natural formal German.',
        'Avoid literal translations from English.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Do you say "einen Antrag machen" or "einen Antrag stellen"?', answer: 'Einen Antrag stellen.', explanation: 'That is the natural collocation.' },
        { question: 'Which preposition follows Stellung nehmen?', answer: 'zu + dative', explanation: 'Zu dem Vorschlag Stellung nehmen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Kommission ___ eine Entscheidung.', answer: 'trifft', explanation: 'Eine Entscheidung treffen.' },
        { sentence: 'Wir nehmen die Beratung in ___ .', answer: 'Anspruch', explanation: 'In Anspruch nehmen.' }
      ],
      multipleChoice: [
        { question: 'Which collocation is correct?', options: ['Einfluss machen auf', 'Einfluss nehmen auf', 'Einfluss tun auf'], correctIndex: 1, explanation: 'The fixed expression is Einfluss nehmen auf.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Several associations criticized the rule.', correctAnswer: 'Mehrere Verbände übten Kritik an der Regelung.', explanation: 'Kritik üben an + dative.' }
      ]
    },
    reviewCards: [
      { front: 'submit an application', back: 'einen Antrag stellen' },
      { front: 'take a position on', back: 'Stellung nehmen zu + dative' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-meaning-differences',
    category: 'Meaning Differences',
    title: 'Fine-Grained Meaning Differences',
    shortDescription: 'Distinguish advanced near-synonyms such as anscheinend/scheinbar, offenbar/offensichtlich, and dennoch/trotzdem/jedoch.',
    whyItMatters: 'At C1, small word choices change certainty, register, stance, and logic.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-meaning-differences'],
    tags: ['nuance', 'meaning', 'register', 'precision'],
    lesson: {
      overview: 'C1 precision often depends on choosing between words that share an English translation but differ in stance, evidence, or register.',
      coreRule: 'Before choosing a near-synonym, ask what kind of meaning it carries: evidence, appearance, certainty, contrast, restriction, formality, or evaluation.',
      detailedExplanation: [
        'Anscheinend means apparently based on evidence; scheinbar can mean only apparently, possibly not truly.',
        'Offenbar suggests something is evident from available signs; offensichtlich is stronger and closer to obvious.',
        'Dadurch points to means/cause; damit can point to means, purpose, or reference depending on context.',
        'Während can mean while or whereas; wohingegen clearly marks contrast.',
        'Lediglich is more formal and restrictive than nur; insbesondere is more precise than besonders in formal examples.'
      ],
      structurePatterns: [
        'anscheinend/offenbar + V2 or mid-field',
        'scheinbar = apparently but maybe not really',
        'dadurch, dass + clause',
        'während/wohingegen + contrast clause',
        'lediglich + focused limitation',
        'insbesondere + highlighted example/group'
      ],
      memoryTips: [
        'Scheinbar can suggest false appearance.',
        'Offensichtlich is stronger than offenbar.',
        'Lediglich sounds more formal than nur.'
      ],
      commonMistakes: [
        {
          mistake: 'Using scheinbar when you simply mean apparently.',
          whyWrong: 'Scheinbar can imply that the appearance is false.',
          correctForm: 'Anscheinend gab es ein Missverständnis.'
        },
        {
          mistake: 'Using während for contrast where the time meaning is ambiguous.',
          whyWrong: 'Während can mean while; wohingegen is clearer for contrast.',
          correctForm: 'Das erste Modell ist günstig, wohingegen das zweite flexibler ist.'
        },
        {
          mistake: 'Using endlich when you mean finally in a neutral sequence.',
          whyWrong: 'Endlich carries relief or impatience; schließlich is often neutral argumentative finally.',
          correctForm: 'Schließlich ist zu berücksichtigen, dass ...'
        }
      ],
      examples: [
        { german: 'Anscheinend gab es bei der Übermittlung der Daten ein Problem.', english: 'Apparently there was a problem transmitting the data.', breakdown: 'Neutral evidence-based apparently.' },
        { german: 'Die scheinbar einfache Lösung erwies sich als problematisch.', english: 'The seemingly simple solution turned out to be problematic.', breakdown: 'Scheinbar suggests appearance may be misleading.' },
        { german: 'Offenbar wurde die Frist mehrfach verlängert.', english: 'Apparently, the deadline was extended several times.', breakdown: 'Inference from available signs.' },
        { german: 'Offensichtlich besteht hier weiterer Klärungsbedarf.', english: 'Obviously, further clarification is needed here.', breakdown: 'Stronger certainty.' },
        { german: 'Dadurch, dass die Daten anonymisiert wurden, konnten sie sicher ausgewertet werden.', english: 'By anonymizing the data, they could be evaluated safely.', breakdown: 'Dadurch, dass marks means/cause.' },
        { german: 'Das erste Modell ist kostengünstig, wohingegen das zweite mehr Flexibilität bietet.', english: 'The first model is inexpensive, whereas the second offers more flexibility.', breakdown: 'Clear contrast.' },
        { german: 'Es wurden lediglich kleinere Änderungen vorgenommen.', english: 'Only minor changes were made.', breakdown: 'Formal restriction.' },
        { german: 'Insbesondere kleinere Betriebe sind von der Regelung betroffen.', english: 'Smaller businesses in particular are affected by the regulation.', breakdown: 'Formal highlighting.' },
        { german: 'Schließlich muss auch die langfristige Wirkung berücksichtigt werden.', english: 'Finally, the long-term effect must also be taken into account.', breakdown: 'Argumentative final point, not emotional relief.' }
      ],
      comparisons: [
        { concept: 'Anscheinend vs scheinbar', explanation: 'Anscheinend is neutral apparent evidence; scheinbar can imply false appearance.' },
        { concept: 'Offenbar vs offensichtlich', explanation: 'Offensichtlich is stronger and more obvious than offenbar.' },
        { concept: 'Nur vs lediglich', explanation: 'Lediglich is more formal and often more restrictive.' }
      ],
      quickSummary: [
        'Near-synonyms differ by certainty, stance, and register.',
        'Scheinbar can mean only seemingly.',
        'Wohingegen is clearer than während for contrast.',
        'C1 precision comes from small choices.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which word can imply false appearance: anscheinend or scheinbar?', answer: 'Scheinbar.', explanation: 'It can mean only seemingly.' },
        { question: 'Which is more formal: nur or lediglich?', answer: 'Lediglich.', explanation: 'It is a formal restriction word.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die ___ einfache Lösung erwies sich als schwierig. (seemingly)', answer: 'scheinbar', explanation: 'The appearance was misleading.' },
        { sentence: '___ kleinere Betriebe sind betroffen. (in particular)', answer: 'Insbesondere', explanation: 'Insbesondere highlights a specific group.' }
      ],
      multipleChoice: [
        { question: 'Which connector clearly means whereas?', options: ['während', 'wohingegen', 'endlich'], correctIndex: 1, explanation: 'Wohingegen clearly marks contrast.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Apparently there was a misunderstanding.', correctAnswer: 'Anscheinend gab es ein Missverständnis.', explanation: 'Anscheinend is neutral apparent evidence.' }
      ]
    },
    reviewCards: [
      { front: 'anscheinend vs scheinbar', back: 'anscheinend = apparently; scheinbar = seemingly, possibly not truly' },
      { front: 'schließlich vs endlich', back: 'schließlich = finally in argument; endlich = finally with relief/impatience' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-advanced-connectors-cohesion']
  }),
  createC1Topic({
    id: 'c1-register-style-control',
    category: 'Register & Style',
    title: 'Register and Style Control',
    shortDescription: 'Switch between spoken, neutral, formal, bureaucratic, academic, and diplomatic German.',
    whyItMatters: 'C1 language must fit the situation. A grammatically correct sentence can still sound too direct, too stiff, or too vague.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-b2-c1-bridge', 'c1-formal-written-german'],
    tags: ['register', 'style', 'politeness', 'academic German'],
    lesson: {
      overview: 'Register control means choosing grammar and vocabulary that match the social setting, text type, and relationship between speakers.',
      coreRule: 'Match grammar density, directness, politeness, and vocabulary to the context: spoken, neutral, formal, bureaucratic, academic, or diplomatic.',
      detailedExplanation: [
        'Spoken German prefers shorter clauses, active verbs, and direct connectors.',
        'Formal German uses polite requests, passive, nominalization, and precise reference phrases.',
        'Academic German uses hedging, source attribution, cautious claims, and structured argumentation.',
        'Bureaucratic German uses fixed formulas and passive/nominal style, but can become unnecessarily obscure.',
        'Diplomatic criticism softens disagreement while keeping the message clear.'
      ],
      structurePatterns: [
        'Spoken: Ich finde, das passt nicht ganz.',
        'Formal: Aus unserer Sicht besteht hier noch Klärungsbedarf.',
        'Diplomatic: Es wäre hilfreich, wenn ...',
        'Academic: Man könnte argumentieren, dass ...',
        'Bureaucratic: Der Antrag ist vollständig einzureichen.'
      ],
      memoryTips: [
        'Correct is not always appropriate.',
        'The more formal the context, the more indirect the request often becomes.',
        'C1 style is flexible, not always formal.'
      ],
      commonMistakes: [
        {
          mistake: 'Sounding formal in a casual situation.',
          whyWrong: 'It creates distance or sounds artificial.',
          correctForm: 'Use shorter active sentences in conversation.'
        },
        {
          mistake: 'Being too direct in formal complaints.',
          whyWrong: 'Directness can sound rude or unprofessional.',
          correctForm: 'Ich wäre Ihnen dankbar, wenn Sie den Vorgang erneut prüfen könnten.'
        },
        {
          mistake: 'Using hedging so much that the point disappears.',
          whyWrong: 'Diplomacy should not remove clarity.',
          correctForm: 'Aus unserer Sicht ist eine erneute Prüfung erforderlich.'
        }
      ],
      examples: [
        { german: 'Spoken: Das passt für mich leider nicht.', english: 'Spoken: Unfortunately, that does not work for me.', breakdown: 'Natural, direct, polite enough.' },
        { german: 'Formal: Der vorgeschlagene Termin ist für mich leider nicht möglich.', english: 'Formal: Unfortunately, the proposed appointment is not possible for me.', breakdown: 'More formal noun phrase.' },
        { german: 'Diplomatic: Aus unserer Sicht wäre eine Anpassung des Zeitplans sinnvoll.', english: 'Diplomatic: From our point of view, an adjustment of the schedule would be sensible.', breakdown: 'Soft recommendation.' },
        { german: 'Academic: Die Ergebnisse deuten darauf hin, dass weitere Faktoren berücksichtigt werden müssen.', english: 'Academic: The results indicate that further factors must be taken into account.', breakdown: 'Cautious evidence-based claim.' },
        { german: 'Bureaucratic: Die Unterlagen sind vollständig und fristgerecht einzureichen.', english: 'Bureaucratic: The documents are to be submitted completely and on time.', breakdown: 'Sein + zu formal obligation.' },
        { german: 'Neutral: Wir brauchen noch ein paar Informationen.', english: 'Neutral: We still need a few pieces of information.', breakdown: 'Simple active style.' },
        { german: 'Formal: Zur abschließenden Bearbeitung benötigen wir weitere Angaben.', english: 'Formal: For final processing, we require further information.', breakdown: 'Nominal and formal vocabulary.' },
        { german: 'Too direct: Sie haben das falsch gemacht. Better: Hier scheint ein Missverständnis vorzuliegen.', english: 'Too direct: You did that wrong. Better: There appears to be a misunderstanding here.', breakdown: 'Diplomatic softening.' },
        { german: 'Cautious: Diese Entwicklung könnte langfristig zu höheren Kosten führen.', english: 'Cautious: This development could lead to higher costs in the long term.', breakdown: 'Könnte hedges prediction.' }
      ],
      comparisons: [
        { concept: 'Formal vs stiff', explanation: 'Formal is appropriate and clear; stiff is unnecessarily heavy.' },
        { concept: 'Diplomatic vs vague', explanation: 'Diplomatic softens tone; vague hides the message.' },
        { concept: 'Academic vs bureaucratic', explanation: 'Academic argues from evidence; bureaucratic often follows administrative formulas.' }
      ],
      quickSummary: [
        'C1 style means matching language to context.',
        'Formal contexts often need indirectness and structure.',
        'Spoken contexts need clarity and natural rhythm.',
        'Good style is flexible, precise, and readable.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the danger of using formal German everywhere?', answer: 'It can sound stiff or artificial.', explanation: 'Register must match context.' },
        { question: 'How can you soften criticism formally?', answer: 'Use phrases like "Aus unserer Sicht..." or "Es wäre hilfreich, wenn...".', explanation: 'They keep the message clear but less harsh.' }
      ],
      fillInTheBlank: [
        { sentence: 'Aus unserer Sicht ___ eine Anpassung sinnvoll.', answer: 'wäre', explanation: 'Konjunktiv II softens the recommendation.' },
        { sentence: 'Hier scheint ein Missverständnis ___ .', answer: 'vorzuliegen', explanation: 'Fixed diplomatic phrase: scheint ... vorzuliegen.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is most diplomatic?', options: ['Sie liegen falsch.', 'Das ist Unsinn.', 'Hier scheint ein Missverständnis vorzuliegen.'], correctIndex: 2, explanation: 'It softens criticism while keeping meaning.' }
      ],
      sentenceBuild: [
        { prompt: 'Make this formal: We need more information.', correctAnswer: 'Zur abschließenden Bearbeitung benötigen wir weitere Angaben.', explanation: 'Formal phrase with nominal purpose.' }
      ]
    },
    reviewCards: [
      { front: 'Diplomatic criticism', back: 'Hier scheint ein Missverständnis vorzuliegen.' },
      { front: 'Formal need more info', back: 'Wir benötigen weitere Angaben.' }
    ],
    relatedTopics: ['c1-formal-written-german', 'c1-meaning-differences', 'c1-verb-noun-collocations']
  })
];
