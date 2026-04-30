import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart3: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-prepositions-advanced',
    category: 'Prepositions',
    title: 'Advanced Prepositions — Genitive and Two-Way',
    shortDescription: 'Master genitive prepositions, subtle two-way preposition choices, and preposition-verb combinations at B2 level.',
    whyItMatters: 'Choosing the wrong preposition or case immediately marks you as below B2. Genitive prepositions appear everywhere in formal written German.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-prepositions-depth', 'b1-genitive-case'],
    tags: ['prepositions', 'genitive', 'two-way prepositions', 'verb patterns'],
    lesson: {
      overview: 'B2 prepositions extend to genitive-case prepositions used in formal writing and to subtler distinctions in two-way prepositions (location vs. direction) with specific verbs.',
      coreRule: 'Genitive prepositions: wegen, trotz, während, aufgrund, infolge, angesichts, hinsichtlich, bezüglich, mangels, mittels, anhand, zwecks — all take genitive. In spoken German, dative often replaces genitive after wegen and trotz.',
      detailedExplanation: [
        'Core genitive prepositions: wegen (because of), trotz (despite), während (during), aufgrund (on the basis of / due to), infolge (as a result of), angesichts (in view of / given), hinsichtlich (regarding / with regard to), bezüglich (regarding), mangels (for lack of), mittels (by means of), anhand (on the basis of / using), zwecks (for the purpose of — very formal).',
        'Two-way prepositions (Wechselpräpositionen): an, auf, hinter, in, neben, über, unter, vor, zwischen. Rule: dative = location (Wo?), accusative = movement toward (Wohin?).',
        'Subtle two-way cases: "Er hängt das Bild an die Wand" (accusative, direction) vs. "Das Bild hängt an der Wand" (dative, location). Verbs like hängen, stellen, legen, setzen, stecken, legen use accusative (directional). Verbs like liegen, stehen, sitzen, hängen (intransitive), stecken (intransitive) use dative (location).',
        'Fixed verb-preposition combinations at B2: achten auf (acc), hinweisen auf (acc), verzichten auf (acc), beruhen auf (dat), bestehen aus (dat), bestehen auf (dat), Wert legen auf (acc), sich befassen mit (dat), sich beziehen auf (acc), eingehen auf (acc), verfügen über (acc), leiden unter (dat), klagen über (acc).',
        'Prepositional adverbs (da-compounds) as object placeholders for things: darauf, darüber, darunter, darin, damit, dafür, dagegen, dabei — used where the preposition verb takes a non-human object.',
        'Preposition + genitive alternative: "aufgrund der Tatsache, dass …" is common in formal writing as an extended phrase.'
      ],
      structurePatterns: [
        'Wegen + genitive noun phrase',
        'Trotz + genitive noun phrase',
        'Aufgrund + genitive / aufgrund der Tatsache, dass …',
        'Hinsichtlich / bezüglich + genitive (formal correspondence)',
        'Two-way: Dative for location (Wo?), Accusative for direction (Wohin?)',
        'Verb + auf/über/mit/aus + specific case (fixed combination)'
      ],
      memoryTips: [
        'WÄTA: Wegen, Aufgrund, Trotz, Angesichts — four essential genitive prepositions.',
        'Stellen/legen/hängen (transitive) → accusative. Stehen/liegen/hängen (intransitive) → dative.',
        'Da-compounds replace preposition + article + thing: "Ich denke daran" not "Ich denke an es".'
      ],
      commonMistakes: [
        { mistake: 'Using dative after aufgrund in formal writing.', whyWrong: 'Aufgrund requires genitive in formal/written German.', correctForm: 'aufgrund des schlechten Wetters (not: aufgrund dem schlechten Wetter)' },
        { mistake: 'Confusing transitive hängen (accusative) and intransitive hängen (dative).', whyWrong: 'Two forms of hängen: hängen (transitive: hang something = accusative goal) and hängen (intransitive: be hanging = dative location).', correctForm: 'Ich hänge das Bild an die Wand. / Das Bild hängt an der Wand.' },
        { mistake: 'Using auf ihn instead of da-compound for non-human reference.', whyWrong: 'Ihn/ihm are for people; da-compounds (darauf, dafür) are for things and ideas.', correctForm: 'Ich warte darauf, dass er kommt. (not: auf es)' }
      ],
      examples: [
        { german: 'Aufgrund der anhaltenden Verzögerungen musste der Zeitplan angepasst werden.', english: 'Due to the ongoing delays, the schedule had to be adjusted.', breakdown: 'Aufgrund + genitive plural; passive.' },
        { german: 'Trotz aller Widerstände hielt er an seinem Standpunkt fest.', english: 'Despite all resistance, he held firm to his position.', breakdown: 'Trotz + genitive plural Widerstände.' },
        { german: 'Hinsichtlich Ihrer Anfrage teilen wir Ihnen mit, dass …', english: 'With regard to your enquiry, we inform you that …', breakdown: 'Hinsichtlich + genitive — very formal correspondence opener.' },
        { german: 'Wir verfügen über umfangreiche Erfahrung in diesem Bereich.', english: 'We have extensive experience in this area.', breakdown: 'Verfügen über + accusative — fixed verb-preposition combination.' },
        { german: 'Sie stellt die Unterlagen auf den Schreibtisch.', english: 'She places the documents on the desk.', breakdown: 'Stellen + auf + accusative (Wohin? direction).' },
        { german: 'Die Unterlagen liegen auf dem Schreibtisch.', english: 'The documents are on the desk.', breakdown: 'Liegen + auf + dative (Wo? location).' },
        { german: 'Im Vergleich zu früheren Angeboten ist dieser Vertrag flexibler.', english: 'Compared with earlier offers, this contract is more flexible.', breakdown: 'Im Vergleich zu + dative creates formal comparison.' },
        { german: 'Mithilfe der neuen Software können die Anträge schneller bearbeitet werden.', english: 'With the help of the new software, the applications can be processed faster.', breakdown: 'Mithilfe often takes genitive in formal style.' }
      ],
      comparisons: [
        { concept: 'Wegen + genitive vs. wegen + dative', explanation: 'In formal writing use genitive; in colloquial speech dative is very common and widely accepted.' },
        { concept: 'Bezüglich vs. hinsichtlich', explanation: 'Both mean "regarding" and take genitive. Bezüglich is common in business correspondence; hinsichtlich is slightly more formal/academic.' }
      ],
      quickSummary: [
        'WÄTA genitive prepositions: Wegen, Aufgrund, Trotz, Angesichts — formal = genitive.',
        'Two-way prepositions: dative for location (Wo?), accusative for direction (Wohin?).',
        'Stellen/legen = transitive directional (accusative). Stehen/liegen = intransitive location (dative).',
        'Da-compounds for things after preposition verbs; preposition + person pronoun for people.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What case does "aufgrund" take?', answer: 'Genitive.', explanation: 'Aufgrund is a genitive preposition: aufgrund des Problems, aufgrund der Kosten.' },
        { question: 'Why is "Ich hänge das Bild an die Wand" accusative?', answer: 'Because stellen/hängen (transitive) express direction (Wohin?), which requires accusative with two-way prepositions.', explanation: 'An + accusative = Wohin?; an + dative = Wo?' }
      ],
      fillInTheBlank: [
        { sentence: '___ der schwierigen Lage blieb das Team ruhig. (trotz)', answer: 'Trotz', explanation: 'Trotz + genitive; the article in the genitive phrase must agree.' },
        { sentence: 'Er beruht ___ jahrelanger Forschung. (auf)', answer: 'auf', explanation: 'Beruhen auf takes dative: auf + dative → jahrelanger Forschung.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly uses a genitive preposition?',
          options: [
            'Wegen dem Regen blieben wir zu Hause.',
            'Wegen des Regens blieben wir zu Hause.',
            'Wegen dem Regen sind wir geblieben zu Hause.'
          ],
          correctIndex: 1,
          explanation: 'Formal German: wegen + genitive → wegen des Regens.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: Due to the lack of funding, the project had to be cancelled. (formal)', correctAnswer: 'Aufgrund des fehlenden Budgets musste das Projekt abgesagt werden.', explanation: 'Aufgrund + genitive; passive with musste.' }
      ]
    },
    reviewCards: [
      { front: 'Core genitive prepositions', back: 'Wegen, trotz, während, aufgrund, angesichts, hinsichtlich, bezüglich, mangels, mittels, anhand, infolge.' },
      { front: 'Two-way prepositions — case rule', back: 'Wo? → dative (location). Wohin? → accusative (direction).' }
    ],
    relatedTopics: ['b2-nominalization', 'b2-formal-german', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-verb-patterns-advanced',
    category: 'Verb Patterns',
    title: 'Advanced Verb Patterns — Valency and Complex Frames',
    shortDescription: 'Master two-object verbs, verbs with fixed prepositions, verbs with zu-infinitive frames, and factual vs. fictive object patterns.',
    whyItMatters: 'Knowing not just the verb but its full argument frame — which objects it needs, in which cases, with which prepositions — is essential for grammatically precise B2 sentences.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-verb-patterns', 'b2-prepositions-advanced'],
    tags: ['verb patterns', 'valency', 'fixed prepositions', 'zu-infinitive', 'advanced'],
    lesson: {
      overview: 'Every German verb has a valency — a set of required or optional arguments. B2 verbs often require specific prepositions, case combinations, or infinitive frames that cannot be predicted from English translations.',
      coreRule: 'Learn each B2 verb with its full frame: verb + preposition + case (+ optional da-compound placeholder) + optional dass-clause or zu-infinitive.',
      detailedExplanation: [
        'Verbs with two accusative objects are rare; most two-object verbs take dative (person) + accusative (thing): geben, schicken, zeigen, erklären, empfehlen, beschreiben, vorstellen.',
        'Verbs with genitive objects (mostly formal/literary): sich bedienen + gen, sich erinnern + gen (literary), bedürfen + gen, Erwähnung finden + gen.',
        'Verbs with fixed prepositions at B2 — a selection: sich kümmern um (acc), sich bewerben um (acc), bitten um (acc), kämpfen für (acc), plädieren für (acc), kritisieren für/an (acc/dat), zweifeln an (dat), leiden unter (dat), profitieren von (dat), stammen aus (dat), hinweisen auf (acc), verzichten auf (acc), sich verlassen auf (acc), bestehen aus (dat), sich handeln um (acc), rechnen mit (dat), warnen vor (dat), schützen vor (dat), sich unterscheiden von (dat).',
        'Zu-infinitive frames: verbs like versuchen, beschließen, beabsichtigen, sich weigern, versäumen, vergessen, drohen, anfangen/beginnen take zu + infinitive with a comma before the zu-phrase in complex sentences.',
        'Dass-clause alternation: many zu-infinitive verbs can also introduce a dass-clause if the subject differs: "Ich bitte dich, dass du kommst" vs. "Ich bitte dich zu kommen" (same subject in the infinitive clause).',
        'Factitive object: some verbs can have a clause as their object: wissen, glauben, denken, vermuten, annehmen, behaupten, zugeben, erwarten + dass-clause.',
        'Verbs with clause as subject (impersonal): Es zeigt sich, dass … / Es gilt, dass … / Es kommt darauf an, ob …'
      ],
      structurePatterns: [
        'Verb + dative person + accusative thing (two-object)',
        'Verb + preposition + accusative/dative (fixed frame)',
        'Verb + zu + infinitive (same subject)',
        'Verb + dass + full clause (different subject or emphasis)',
        'Es + verb + auf + acc, ob/dass …'
      ],
      memoryTips: [
        'Learn the preposition and case together as a chunk: sich kümmern_UM_acc, zweifeln_AN_dat.',
        'If two verbs have the same subject, prefer zu-infinitive over dass-clause.',
        'Es kommt darauf an, ob … — the ob-clause says what the outcome depends on.'
      ],
      commonMistakes: [
        { mistake: 'Using um after bitten with a dat-phrase.', whyWrong: 'Bitten um always takes accusative after um.', correctForm: 'Ich bitte Sie um Ihre Unterstützung.' },
        { mistake: 'Adding zu after a modal verb.', whyWrong: 'Modal verbs never take zu before the infinitive.', correctForm: 'Ich kann das nicht sagen. (not: zu sagen)' },
        { mistake: 'Omitting the comma before a zu-infinitive phrase with its own subject extension.', whyWrong: 'Punctuation marks the boundary of the infinitive phrase in German.', correctForm: 'Ich habe beschlossen, morgen früh aufzustehen.' }
      ],
      examples: [
        { german: 'Ich bitte Sie um eine kurze Rückmeldung bis Freitag.', english: 'I ask you for a brief reply by Friday.', breakdown: 'Bitten + um + accusative.' },
        { german: 'Die Firma verzichtet auf weitere Nachforderungen.', english: 'The company waives further claims.', breakdown: 'Verzichten + auf + accusative.' },
        { german: 'Er hat beschlossen, das Projekt zu beenden.', english: 'He has decided to end the project.', breakdown: 'Beschließen + zu-infinitive; same subject, comma before zu-phrase.' },
        { german: 'Es kommt darauf an, ob die Finanzierung gesichert ist.', english: 'It depends on whether the financing is secured.', breakdown: 'Es kommt an + darauf (da-compound placeholder) + ob-clause.' },
        { german: 'Wir haben uns geweigert, die Bedingungen zu akzeptieren.', english: 'We refused to accept the conditions.', breakdown: 'Sich weigern + zu-infinitive.' },
        { german: 'Das Team setzt sich aus zehn Experten zusammen.', english: 'The team consists of ten experts.', breakdown: 'Sich zusammensetzen + aus + dative.' },
        { german: 'Die Abteilung trifft nächste Woche eine endgültige Entscheidung.', english: 'The department will make a final decision next week.', breakdown: 'Fixed verb-noun combination: eine Entscheidung treffen.' },
        { german: 'Der Bewerber übernimmt Verantwortung für die Planung.', english: 'The applicant takes responsibility for the planning.', breakdown: 'Fixed verb-noun combination: Verantwortung übernehmen.' }
      ],
      comparisons: [
        { concept: 'Zu-infinitive vs. dass-clause', explanation: 'Same subject → prefer zu-infinitive. Different subjects → use dass-clause. Some verbs require one or the other.' },
        { concept: 'Bitten um vs. fragen nach', explanation: 'Bitten um (acc) = to ask for something (request). Fragen nach (dat) = to ask about something (inquiry).' }
      ],
      quickSummary: [
        'Learn fixed preposition + case together as a unit for each B2 verb.',
        'Zu-infinitive: same subject. Dass-clause: different subjects or emphasis.',
        'Es kommt darauf an, ob … — essential impersonal frame.',
        'Two-object verbs: dative (person) + accusative (thing).'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What case follows "zweifeln an"?', answer: 'Dative.', explanation: 'Zweifeln an + dative: Ich zweifle an seiner Entscheidung.' },
        { question: 'When do you use a zu-infinitive instead of a dass-clause?', answer: 'When the subject of the infinitive clause is the same as the main clause subject.', explanation: 'Ich versuche zu schlafen (same subject). Ich bitte dich, dass du kommst (different subjects).' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Unternehmen verzichtet ___ weitere Klagen.', answer: 'auf', explanation: 'Verzichten auf + accusative: auf weitere Klagen.' },
        { sentence: 'Sie hat sich geweigert, die Unterlagen ___ unterschreiben.', answer: 'zu', explanation: 'Sich weigern + zu + infinitive.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is correct?',
          options: [
            'Ich kümmere mich um dem Problem.',
            'Ich kümmere mich um das Problem.',
            'Ich kümmere mich von dem Problem.'
          ],
          correctIndex: 1,
          explanation: 'Sich kümmern um + accusative: um das Problem (accusative, neuter).'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: The success of the project depends on whether all team members cooperate.', correctAnswer: 'Der Erfolg des Projekts kommt darauf an, ob alle Teammitglieder kooperieren.', explanation: 'Es kommt darauf an, ob — impersonal frame with ob-clause.' }
      ]
    },
    reviewCards: [
      { front: 'Sich kümmern um', back: 'Accusative. To take care of something/someone.' },
      { front: 'Es kommt darauf an, ob …', back: 'It depends on whether … Impersonal frame with da-compound + ob-clause.' }
    ],
    relatedTopics: ['b2-prepositions-advanced', 'b2-subordinate-clause-types', 'b2-nominalization']
  }),

  createB2Topic({
    id: 'b2-formal-german',
    category: 'Formal German',
    title: 'Formal Written German — Register and Style',
    shortDescription: 'Write professional emails, reports, and academic texts using the correct vocabulary, grammar, and tone for formal German.',
    whyItMatters: 'At B2, you are expected to produce formal written German that is grammatically precise, stylistically appropriate, and clearly structured.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b2-nominalization', 'b2-connector-advanced', 'b2-reported-speech'],
    tags: ['formal writing', 'register', 'style', 'email', 'academic', 'professional'],
    lesson: {
      overview: 'Formal German has its own grammar, vocabulary, and pragmatic conventions. B2 learners must be able to switch between formal and informal register and produce correct, polished formal texts.',
      coreRule: 'Formal German favours: passive, Konjunktiv I (reported speech), Nominalstil, genitive prepositions, Konjunktiv II (polite requests), long complex sentences, formal vocabulary, and avoidance of contractions and colloquialisms.',
      detailedExplanation: [
        'Salutations: Sehr geehrte Damen und Herren (no specific recipient), Sehr geehrte Frau [Name], Sehr geehrter Herr [Name]. Closing: Mit freundlichen Grüßen (standard), Mit freundlichem Gruß (slightly less formal).',
        'Formal alternatives to common words: mitteilen instead of sagen, in Kenntnis setzen, sich erkundigen instead of fragen, zur Verfügung stellen instead of geben, in Anspruch nehmen instead of benutzen, überprüfen instead of anschauen.',
        'Formal request structures: Ich wäre Ihnen dankbar, wenn Sie … könnten. / Wir bitten Sie, … zu + infinitive. / Ich erlauben mir, Sie darauf hinzuweisen, dass …',
        'Distancing language: Es wurde darauf hingewiesen, dass … / Es ist zu beachten, dass … / Es gilt als erwiesen, dass …',
        'Abbreviations common in formal German: i.A. (im Auftrag = on behalf of), z.K. (zur Kenntnis), m.E. (meines Erachtens = in my opinion), d.h. (das heißt), bzgl. (bezüglich), ggf. (gegebenenfalls = if applicable), u.a. (unter anderem = among others).',
        'Academic writing features: hedging with könnte/dürfte, passive for objectivity, Nominalstil, formal transitions (darüber hinaus, infolgedessen, demzufolge, gleichwohl), avoidance of first person in many contexts.',
        'Paragraph structure: formal texts use clear topic sentences, supporting evidence/argument, and a concluding summary sentence. Bullet points are common in business but not academic texts.'
      ],
      structurePatterns: [
        'Sehr geehrte(r) [Title + Name], … Mit freundlichen Grüßen',
        'Ich wäre Ihnen dankbar, wenn Sie … könnten.',
        'Wir erlauben uns, Sie darüber zu informieren, dass …',
        'Es ist darauf hinzuweisen, dass … (formal passive construction)',
        'Formal transition: Darüber hinaus / Zudem / Infolgedessen + V2'
      ],
      memoryTips: [
        'Sehr geehrte Damen und Herren — always use this when you don\'t know the name.',
        'Replace ordinary verbs with their formal synonyms: sagen → mitteilen, geben → zur Verfügung stellen.',
        'Formal = longer, passive, nominal. Informal = shorter, active, verbal.'
      ],
      commonMistakes: [
        { mistake: 'Using "Hallo" or "Liebe/r" in formal emails.', whyWrong: '"Hallo" is informal; "Liebe/r" is for acquaintances and close colleagues only.', correctForm: 'Sehr geehrte Frau Müller,' },
        { mistake: 'Using first-person active in academic writing.', whyWrong: 'Academic German traditionally avoids or limits ich; use passive or impersonal constructions.', correctForm: 'Es lässt sich zeigen, dass … / Die Analyse zeigt, dass …' },
        { mistake: 'Writing contractions in formal German.', whyWrong: 'Contractions (rein, raus, gehst du → gehn, ne?) are entirely colloquial.', correctForm: 'Write out all words in full.' }
      ],
      examples: [
        { german: 'Sehr geehrte Damen und Herren, mit freundlichen Grüßen …', english: 'Dear Sir or Madam, … Yours sincerely,', breakdown: 'Standard formal salutation and closing.' },
        { german: 'Ich wäre Ihnen sehr dankbar, wenn Sie mir die Unterlagen bis Freitag zukommen lassen könnten.', english: 'I would be very grateful if you could send me the documents by Friday.', breakdown: 'Polite Konjunktiv II request frame with dankbar + wenn-clause.' },
        { german: 'Wir erlauben uns, Sie darüber zu informieren, dass die Frist verlängert wurde.', english: 'We take the liberty of informing you that the deadline has been extended.', breakdown: 'Formal frame: erlauben + sich + zu-infinitive. Passive dass-clause.' },
        { german: 'Es ist zu beachten, dass alle Anträge vollständig ausgefüllt werden müssen.', english: 'It should be noted that all applications must be completed in full.', breakdown: 'Impersonal zu + Partizip I (modal passive) + dass-clause.' },
        { german: 'Die vorliegenden Ergebnisse legen nahe, dass weitere Untersuchungen erforderlich sind.', english: 'The present results suggest that further investigations are necessary.', breakdown: 'Academic hedging; active but impersonal subject (die Ergebnisse).' },
        { german: 'Hiermit lege ich Widerspruch gegen den Bescheid vom 12. Mai ein.', english: 'I hereby file an objection against the decision dated May 12.', breakdown: 'Bureaucratic verb-noun phrase with formal hiermit.' },
        { german: 'Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.', english: 'I am gladly available to you at any time for questions.', breakdown: 'Standard formal closing sentence.' },
        { german: 'Ich bitte um eine schriftliche Bestätigung des Eingangs meiner Unterlagen.', english: 'I request written confirmation of receipt of my documents.', breakdown: 'Formal nominal style for official correspondence.' }
      ],
      comparisons: [
        { concept: 'Formal vs. colloquial equivalents', explanation: '"Ich sag Ihnen, das ist gut" (colloquial) vs. "Ich möchte Ihnen mitteilen, dass dies positiv zu bewerten ist" (formal).' }
      ],
      quickSummary: [
        'Formal emails: Sehr geehrte(r) + title + name. Closing: Mit freundlichen Grüßen.',
        'Formal vocabulary: mitteilen, überprüfen, zur Verfügung stellen, in Kenntnis setzen.',
        'Polite request: Ich wäre dankbar, wenn Sie … könnten.',
        'Academic writing: use passive, Nominalstil, hedging (könnte/dürfte), avoid first person.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the formal equivalent of "Ich sage Ihnen"?', answer: 'Ich möchte Ihnen mitteilen, dass … or Ich erlauben mir, Ihnen zu erläutern, dass …', explanation: 'Formal German replaces simple verbs with mehr formal lexical items and frames.' },
        { question: 'How do you politely ask someone to send you a document in a formal email?', answer: 'Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen zukommen lassen könnten.', explanation: 'Konjunktiv II (wäre/könnten) signals polite, indirect request.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sehr ___ Frau Hoffmann, …', answer: 'geehrte', explanation: 'Sehr geehrte (feminine) before a woman\'s title and name.' },
        { sentence: 'Mit ___ Grüßen', answer: 'freundlichen', explanation: 'Mit freundlichen Grüßen = Yours sincerely / Kind regards.' }
      ],
      multipleChoice: [
        {
          question: 'Which phrase is appropriate for a formal business email?',
          options: [
            'Hey, ich wollte mal fragen …',
            'Ich erlauben mir, Sie auf Folgendes hinzuweisen …',
            'Also, ich finde das echt wichtig …'
          ],
          correctIndex: 1,
          explanation: '"Ich erlauben mir, Sie darauf hinzuweisen" is a classic formal opening for drawing attention to something.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Write a formal request: "Could you please send us the report by next week?"', correctAnswer: 'Wir wären Ihnen dankbar, wenn Sie uns den Bericht bis nächste Woche zukommen lassen könnten.', explanation: 'Plural wären + dankbar + Konjunktiv II (könnten) + zukommen lassen (formal for schicken).' }
      ]
    },
    reviewCards: [
      { front: 'Formal email salutation (unknown recipient)', back: 'Sehr geehrte Damen und Herren,' },
      { front: 'Formal polite request frame', back: 'Ich/Wir wäre(n) Ihnen dankbar, wenn Sie … könnten.' }
    ],
    relatedTopics: ['b2-nominalization', 'b2-passive-advanced', 'b2-konjunktiv2-advanced']
  }),

  createB2Topic({
    id: 'b2-meaning-differences',
    category: 'Meaning Differences',
    title: 'Confusable Pairs and Meaning Differences',
    shortDescription: 'Distinguish between commonly confused B2 words and structures: seit/vor/nach, lassen uses, brauchen/müssen, kennen/wissen, liegen/legen and similar pairs.',
    whyItMatters: 'These are among the most persistent errors in B2 learner writing and speaking. Getting them right consistently marks you as a near-native user.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-verb-patterns', 'b1-connector-families'],
    tags: ['confusable pairs', 'meaning differences', 'lassen', 'kennen wissen', 'seit vor'],
    lesson: {
      overview: 'German has many pairs that translate to the same English word but differ in meaning, register, or grammatical frame. B2 learners must distinguish them reliably.',
      coreRule: 'When in doubt: identify the underlying semantic difference (process vs. state, location vs. direction, known fact vs. known person, duration vs. point in time) before choosing the German word.',
      detailedExplanation: [
        'Seit vs. vor vs. nach: seit + dative = since/for (ongoing up to now, present tense in German); vor + dative = ago (point in past); nach + dative = after (sequence).',
        'Lassen: (1) causal = have something done (Ich lasse das Paket liefern); (2) permissive = let/allow (Lass mich das erklären); (3) reflexive sich lassen = can be done (Das lässt sich lösen); (4) Lass uns = let\'s.',
        'Kennen vs. wissen: kennen = to know (a person, place, or thing — familiarity/acquaintance); wissen = to know (a fact, information, answer — cognitive).',
        'Liegen vs. legen, stehen vs. stellen, sitzen vs. setzen, hängen (intransitive) vs. hängen (transitive): intransitive = state/location; transitive = action/direction.',
        'Nicht müssen vs. nicht dürfen: nicht müssen means there is no obligation; nicht dürfen means something is not allowed. Brauchen nicht zu is a useful alternative for "do not need to".',
        'Als vs. wie: als = comparison with different degrees (mehr als, schneller als); wie = comparison of equality (genauso schnell wie, so groß wie); als = when (single past event — temporal).',
        'Durch vs. von in passive: durch = by means of / via (instrument, cause); von = by (agent of action). "Das Haus wurde durch Feuer zerstört" (cause) vs. "Das Haus wurde von Feuerwehrleuten gerettet" (agent).'
      ],
      structurePatterns: [
        'Seit + time expression (dative) + present tense',
        'Vor + time expression (dative) = X ago',
        'Kennen + person/thing; wissen + dass-clause or question',
        'Nicht müssen / brauchen nicht zu = no obligation; nicht dürfen = prohibition',
        'Als = comparison of unequals; wie = comparison of equals'
      ],
      memoryTips: [
        'Seit → still going on now (use present tense in German). Vor → in the past, finished.',
        'Kennen = you can picture it. Wissen = it\'s in your head as information.',
        'Nicht müssen and brauchen nicht zu remove obligation. Nicht dürfen creates prohibition.'
      ],
      commonMistakes: [
        { mistake: 'Ich weiß ihn seit drei Jahren.', whyWrong: 'Wissen is for facts; use kennen for people. Also, sein + Präsens for seit-construction.', correctForm: 'Ich kenne ihn seit drei Jahren.' },
        { mistake: 'Du darfst das nicht machen = you do not need to do it.', whyWrong: 'Nicht dürfen is prohibition. No obligation is nicht müssen or brauchen nicht zu.', correctForm: 'Du musst das nicht machen / Du brauchst das nicht zu machen (= you do not need to do it). Du darfst das nicht machen (= you are not allowed to do it).' },
        { mistake: 'Sie ist schneller als wie ich.', whyWrong: '"Als" and "wie" are not combined for comparisons; use only als for unequal comparison.', correctForm: 'Sie ist schneller als ich.' }
      ],
      examples: [
        { german: 'Ich arbeite hier seit drei Jahren.', english: 'I have been working here for three years.', breakdown: 'Seit + dative + present tense in German (not Perfekt as in English).' },
        { german: 'Das Gespräch fand vor zwei Wochen statt.', english: 'The conversation took place two weeks ago.', breakdown: 'Vor + dative = ago (completed past point).' },
        { german: 'Kennen Sie Herrn Schmidt?', english: 'Do you know Mr Schmidt?', breakdown: 'Kennen = know a person (acquaintance).' },
        { german: 'Wissen Sie, wann das Büro schließt?', english: 'Do you know when the office closes?', breakdown: 'Wissen + indirect question = know a fact.' },
        { german: 'Du brauchst morgen nicht zu kommen.', english: 'You don\'t need to come tomorrow.', breakdown: 'Brauchen nicht zu = don\'t have to (permission not to).' },
        { german: 'Du musst morgen nicht kommen.', english: 'You do not have to come tomorrow.', breakdown: 'Nicht müssen removes obligation.' },
        { german: 'Du darfst morgen nicht kommen.', english: 'You are not allowed to come tomorrow.', breakdown: 'Nicht dürfen expresses prohibition.' },
        { german: 'Er ist genauso kompetent wie seine Kollegin.', english: 'He is just as competent as his colleague.', breakdown: 'Genauso … wie = comparison of equality.' }
      ],
      comparisons: [
        { concept: 'Seit vs. vor', explanation: 'Seit = duration still ongoing (present tense). Vor = point in the past (Perfekt or Präteritum).' },
        { concept: 'Kennen vs. wissen', explanation: 'Kennen = acquaintance with persons/things. Wissen = know facts, answers, information.' }
      ],
      quickSummary: [
        'Seit = for/since (ongoing) + present tense. Vor = ago (past point) + Perfekt/Präteritum.',
        'Kennen = know (person/place). Wissen = know (fact/information).',
        'Nicht müssen / brauchen nicht zu = no obligation. Nicht dürfen = not allowed.',
        'Als = unequal comparison (more than). Wie = equal comparison (as … as).'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the difference between "nicht müssen" and "nicht dürfen"?', answer: '"Nicht müssen" = do not have to. "Nicht dürfen" = must not / not allowed to.', explanation: 'German uses dürfen for permission and prohibition.' },
        { question: 'Which verb do you use: kennen or wissen — for knowing a fact?', answer: 'Wissen.', explanation: 'Wissen is for knowing information, facts, answers. Kennen is for knowing people, places, and things by familiarity.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich studiere hier ___ zwei Semestern.', answer: 'seit', explanation: 'Seit + dative for ongoing duration up to now, with present tense.' },
        { sentence: 'Das Projekt begann ___ sechs Monaten.', answer: 'vor', explanation: 'Vor + dative = six months ago (completed past point).' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly uses "kennen" vs. "wissen"?',
          options: [
            'Ich kenne, dass er krank ist.',
            'Ich weiß diesen Ort nicht.',
            'Wissen Sie diese Stadt?'
          ],
          correctIndex: 1,
          explanation: '"Ich weiß diesen Ort nicht" — although unusual, wissen can take direct objects for facts/information. Better: "Ich kenne diesen Ort nicht" (place → kennen). This is a tricky case; normally: kennen + person/place; wissen + dass-clause/indirect question.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: You don\'t need to bring anything.', correctAnswer: 'Du brauchst nichts mitzubringen. / Du brauchst nichts zu bringen.', explanation: 'Brauchen nicht zu = no obligation. Note: mit-prefix verbs: nichts mitzubringen.' }
      ]
    },
    reviewCards: [
      { front: 'Seit vs. vor', back: 'Seit = ongoing duration (present tense). Vor = ago (completed past).' },
      { front: 'Nicht müssen vs. nicht dürfen', back: 'Nicht müssen = do not have to. Nicht dürfen = must not / not allowed.' }
    ],
    relatedTopics: ['b2-verb-patterns-advanced', 'b2-passive-advanced', 'b2-connector-advanced']
  }),
  createB2Topic({
    id: 'b2-adjective-declension-quantifiers',
    category: 'Adjectives',
    title: 'Advanced Adjective Endings with Quantifiers',
    shortDescription: 'Use adjective endings confidently after viele, einige, manche, mehrere, alle, beide, and no article.',
    whyItMatters: 'B2 writing often contains dense noun phrases such as "mehrere wichtige Unterlagen" or "alle erforderlichen Nachweise".',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-adjective-endings-all-patterns'],
    tags: ['adjectives', 'declension', 'quantifiers', 'formal German'],
    lesson: {
      overview: 'At B2, adjective endings appear with quantifiers, comparative adjectives, nominalized adjectives, and formal noun phrases.',
      coreRule: 'After many quantifiers, plural adjectives often take -e or -en depending on whether the quantifier behaves like an article signal.',
      detailedExplanation: [
        'Viele, einige, mehrere, manche, wenige often behave like no-article plural signals: viele wichtige Gründe, mehrere fehlende Unterlagen.',
        'Alle and beide behave more like der-words and usually lead to weak adjective endings: alle wichtigen Gründe, beide neuen Verträge.',
        'Comparative adjectives still take normal endings before nouns: ein besserer Vorschlag, die günstigere Lösung.',
        'Nominalized adjectives keep endings and are capitalized: etwas Wichtiges, die Verantwortlichen, ein Neuer.',
        'Formal writing often stacks several modifiers before the noun, so the final adjective ending must still match the noun phrase.'
      ],
      structurePatterns: [
        'viele/einige/mehrere/manche + adjective + plural noun',
        'alle/beide + adjective(-en) + plural noun',
        'comparative adjective + normal adjective ending + noun',
        'etwas/nichts/viel + nominalized adjective',
        'die + nominalized adjective plural: die Verantwortlichen'
      ],
      memoryTips: [
        'Quantifiers are not all the same: alle and beide are stronger article signals.',
        'The adjective ending belongs to the noun phrase, not to the English translation.',
        'Capitalized adjectives can be nouns.'
      ],
      commonMistakes: [
        { mistake: 'alle wichtige Dokumente', whyWrong: 'After alle, plural adjectives usually take -en.', correctForm: 'alle wichtigen Dokumente' },
        { mistake: 'mehrere wichtigen Gründe', whyWrong: 'Mehrere often behaves like no article in plural.', correctForm: 'mehrere wichtige Gründe' },
        { mistake: 'etwas wichtig', whyWrong: 'Nominalized adjectives after etwas are capitalized and take -es.', correctForm: 'etwas Wichtiges' }
      ],
      examples: [
        { german: 'Mehrere wichtige Unterlagen fehlen noch.', english: 'Several important documents are still missing.', breakdown: 'Mehrere + adjective plural often uses -e.' },
        { german: 'Alle erforderlichen Nachweise müssen hochgeladen werden.', english: 'All required proofs must be uploaded.', breakdown: 'Alle + plural adjective usually takes -en.' },
        { german: 'Beide neuen Verträge liegen zur Unterschrift bereit.', english: 'Both new contracts are ready for signature.', breakdown: 'Beide behaves like a strong article signal.' },
        { german: 'Einige offene Fragen sollten vor dem Termin geklärt werden.', english: 'Some open questions should be clarified before the appointment.', breakdown: 'Einige + adjective plural with -e.' },
        { german: 'Manche formalen Fehler führen zu Verzögerungen.', english: 'Some formal errors lead to delays.', breakdown: 'Manche plus plural adjective.' },
        { german: 'Wir brauchen eine bessere Lösung für das Problem.', english: 'We need a better solution for the problem.', breakdown: 'Comparative adjective with feminine accusative ending.' },
        { german: 'Nichts Neues wurde besprochen.', english: 'Nothing new was discussed.', breakdown: 'Nominalized adjective after nichts.' },
        { german: 'Die Verantwortlichen wurden bereits informiert.', english: 'The responsible people have already been informed.', breakdown: 'Nominalized adjective plural.' }
      ],
      comparisons: [
        { concept: 'Mehrere wichtige vs. alle wichtigen', explanation: 'Mehrere often works like no article; alle carries a clearer article-like signal and leads to weak -en.' }
      ],
      quickSummary: [
        'Viele/einige/mehrere/manche often use stronger plural adjective endings.',
        'Alle/beide usually lead to weak -en endings.',
        'Comparatives and participles still need adjective endings.',
        'Nominalized adjectives are capitalized and declined.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Correct: "alle wichtige Dokumente"', answer: 'alle wichtigen Dokumente', explanation: 'After alle, plural adjectives usually take -en.' },
        { question: 'Correct: "etwas wichtig"', answer: 'etwas Wichtiges', explanation: 'The adjective is nominalized after etwas.' }
      ],
      fillInTheBlank: [
        { sentence: 'Mehrere wichtig___ Gründe sprechen dafür.', answer: 'e', explanation: 'Mehrere + plural adjective commonly takes -e.' },
        { sentence: 'Alle erforderlich___ Nachweise fehlen noch.', answer: 'en', explanation: 'Alle leads to weak plural adjective ending -en.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is correct?', options: ['beide neue Verträge', 'beide neuen Verträge', 'beide neuer Verträge'], correctIndex: 1, explanation: 'Beide + plural adjective usually takes -en.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: Several important questions remain open.', correctAnswer: 'Mehrere wichtige Fragen bleiben offen.', explanation: 'Mehrere wichtige Fragen uses plural adjective -e.' }
      ]
    },
    reviewCards: [
      { front: 'all important documents', back: 'alle wichtigen Dokumente' },
      { front: 'something important', back: 'etwas Wichtiges' }
    ],
    relatedTopics: ['b2-participle-constructions-formal', 'b2-nominalization']
  }),
  createB2Topic({
    id: 'b2-participle-constructions-formal',
    category: 'Participles',
    title: 'Participle Constructions in Formal German',
    shortDescription: 'Read and build reduced relative clauses such as "die gestern eingereichten Unterlagen".',
    whyItMatters: 'B2 texts, contracts, news, and official letters often compress relative clauses into participial phrases.',
    difficulty: 'hard',
    estimatedMinutes: 34,
    prerequisites: ['b1-participles-as-adjectives', 'b2-adjective-declension-quantifiers'],
    tags: ['participles', 'formal German', 'relative clauses', 'adjectives'],
    lesson: {
      overview: 'Participial constructions let German place a lot of information before the noun. They often replace relative clauses in formal writing.',
      coreRule: 'Put modifiers before the participle, put the participle before the noun, and add the correct adjective ending.',
      detailedExplanation: [
        'Partizip II attributes often describe completed actions or states: die eingereichten Unterlagen = the documents that were submitted.',
        'Partizip I attributes often describe active or ongoing qualities: steigende Preise = prices that are rising.',
        'Extended participial attributes can include time, agent, or prepositional information before the participle.',
        'They are common in written German but can sound heavy in speech if overused.',
        'A good B2 learner can recognize them and use short, clear ones in formal texts.'
      ],
      structurePatterns: [
        'article + modifiers + Partizip II + adjective ending + noun',
        'article + Partizip I + adjective ending + noun',
        'relative clause -> participial attribute',
        'die Unterlagen, die gestern eingereicht wurden -> die gestern eingereichten Unterlagen'
      ],
      memoryTips: [
        'The participle stands before the noun, not after it.',
        'The whole phrase behaves like one big adjective.',
        'If the phrase becomes too long, use a relative clause instead.'
      ],
      commonMistakes: [
        { mistake: 'die Unterlagen gestern eingereichten', whyWrong: 'The participial phrase must stand before the noun.', correctForm: 'die gestern eingereichten Unterlagen' },
        { mistake: 'der von mir geschrieben Brief', whyWrong: 'The participle needs an adjective ending.', correctForm: 'der von mir geschriebene Brief' },
        { mistake: 'Using long participial phrases in casual speech.', whyWrong: 'They can sound stiff outside written/formal German.', correctForm: 'Use a relative clause when speaking: der Brief, den ich geschrieben habe.' }
      ],
      examples: [
        { german: 'Die gestern eingereichten Unterlagen werden noch geprüft.', english: 'The documents submitted yesterday are still being checked.', breakdown: 'Reduced relative clause before the noun.' },
        { german: 'Der von mir geschriebene Bericht enthält alle wichtigen Punkte.', english: 'The report written by me contains all important points.', breakdown: 'Agent phrase before Partizip II.' },
        { german: 'Die steigenden Preise belasten viele Haushalte.', english: 'The rising prices burden many households.', breakdown: 'Partizip I describes an ongoing process.' },
        { german: 'Das bereits bezahlte Ticket kann nicht erstattet werden.', english: 'The already paid ticket cannot be refunded.', breakdown: 'Partizip II attribute in formal service language.' },
        { german: 'Die im Vertrag genannten Bedingungen gelten ab sofort.', english: 'The conditions named in the contract apply immediately.', breakdown: 'Prepositional modifier before participle.' },
        { german: 'Ein gut vorbereiteter Antrag wird schneller bearbeitet.', english: 'A well-prepared application is processed faster.', breakdown: 'Short participial attribute, practical formal style.' },
        { german: 'Die von der Versicherung geforderten Nachweise fehlen noch.', english: 'The proofs required by the insurance company are still missing.', breakdown: 'Extended participial phrase with agent.' },
        { german: 'Bei zu komplizierten Formulierungen ist eine relative clause oft verständlicher.', english: 'With overly complicated phrasings, a relative clause is often more understandable.', breakdown: 'Warning against overuse.' }
      ],
      comparisons: [
        { concept: 'Relative clause vs participial phrase', explanation: 'Relative clauses are clearer in speech; participial phrases are compact and formal in writing.' }
      ],
      quickSummary: [
        'Participial constructions compress relative clauses.',
        'Partizip I is active/ongoing; Partizip II is completed/result-like.',
        'The phrase stands before the noun and takes adjective endings.',
        'Use them carefully; clarity matters more than density.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Turn into a phrase: "die Unterlagen, die gestern eingereicht wurden"', answer: 'die gestern eingereichten Unterlagen', explanation: 'Time phrase + Partizip II + adjective ending before noun.' },
        { question: 'What does "steigende Preise" mean?', answer: 'rising prices', explanation: 'Partizip I describes an ongoing active process.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der von mir geschrieben___ Bericht liegt vor.', answer: 'e', explanation: 'Masculine nominative after der takes -e.' },
        { sentence: 'Die gestern eingereicht___ Unterlagen fehlen.', answer: 'en', explanation: 'Plural after die takes -en.' }
      ],
      multipleChoice: [
        { question: 'Which phrase is correct?', options: ['die eingereichten gestern Unterlagen', 'die gestern eingereichten Unterlagen', 'die Unterlagen gestern eingereichten'], correctIndex: 1, explanation: 'Modifiers and participle stand before the noun.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: The documents required by the office are missing.', correctAnswer: 'Die vom Amt geforderten Unterlagen fehlen.', explanation: 'Vom Amt + Partizip II + -en + plural noun.' }
      ]
    },
    reviewCards: [
      { front: 'documents submitted yesterday', back: 'die gestern eingereichten Unterlagen' },
      { front: 'rising prices', back: 'steigende Preise' }
    ],
    relatedTopics: ['b2-relative-clauses-advanced', 'b2-formal-german', 'b2-adjective-declension-quantifiers']
  }),
];
