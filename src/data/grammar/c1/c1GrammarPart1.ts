import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart1: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-b2-c1-bridge',
    category: 'B2 Review',
    title: 'Die Brücke von B2 zu C1',
    shortDescription: 'Starke B2-Strukturen zu einer C1-sicheren Kontrolle von Register, Dichte und Argumentation ausbauen.',
    whyItMatters: 'C1-Grammatik bringt kaum neue Formen. Es geht darum, die passende Struktur für Textsorte, Publikum und Genauigkeit zu wählen.',
    difficulty: 'medium',
    estimatedMinutes: 34,
    prerequisites: ['b2-b1-review-bridge', 'b2-formal-german', 'b2-connector-advanced'],
    tags: ['b2 review', 'register', 'formal German', 'C1 bridge'],
    lesson: {
      overview: 'Auf C1 setzt du die B2-Mittel bewusst ein: Nebensätze, Passiv-Ersatzformen, Konjunktiv I/II, Nominalstil, Konnektoren und eine registerbewusste Wortstellung.',
      coreRule: 'C1-Grammatik heißt strukturelle Wahl: Nimm die Form, die dem Zweck am besten dient — nicht einfach die komplizierteste.',
      detailedExplanation: [
        'Auf C1 wechselst du zwischen gesprochenen, neutralen, formellen, amtlichen und wissenschaftlichen Strukturen, ohne unnatürlich zu klingen.',
        'Nebensätze müssen sicher sitzen — auch wenn sie Passiv, Modalverben, Infinitivgruppen oder einen weiteren Satz enthalten.',
        'Passiv und Nominalisierung sind in formellen Texten nützlich; zu viel davon macht den Text schwer und ausweichend.',
        'Der Konjunktiv I kennzeichnet weitergegebene Aussagen in Nachrichten und formellen Texten; der Konjunktiv II markiert Distanz, Diplomatie, irreale Situationen und Vorsicht.',
        'Die stärksten C1-Texte wechseln zwischen dichten formellen Strukturen und klaren Aktivsätzen, damit sie lesbar bleiben.'
      ],
      structurePatterns: [
        'Neutral: Weil die Frist kurz ist, brauchen wir eine schnelle Entscheidung.',
        'Formell: Aufgrund der kurzen Frist ist eine schnelle Entscheidung erforderlich.',
        'Weitergegeben: Die Behörde erklärte, der Antrag sei unvollständig.',
        'Diplomatisch: Aus unserer Sicht wäre eine erneute Prüfung sinnvoll.',
        'Lesbares C1: dichter Satz + klärender Satz'
      ],
      memoryTips: [
        'C1 ist Kontrolle, keine Dekoration.',
        'Frag dich: gesprochen, neutral, formell, wissenschaftlich oder amtlich?',
        'Wird ein Satz schwer lesbar, teile ihn — bevor du noch einen Nebensatz anhängst.'
      ],
      commonMistakes: [
        {
          mistake: 'In jedem Satz nominalisieren.',
          whyWrong: 'Zu viel Nominalstil verdeckt die Verantwortung und die Bedeutung.',
          correctForm: 'Nimm den Nominalstil zum Verdichten und danach Aktivverben für die Klarheit.'
        },
        {
          mistake: 'Den Konjunktiv I im lockeren Gespräch benutzen.',
          whyWrong: 'Er klingt dort journalistisch und distanziert.',
          correctForm: 'Im Gespräch: dass + Indikativ — Er sagt, dass er kommt.'
        },
        {
          mistake: 'Einen formellen Konnektor ohne die passende Wortstellung wählen.',
          whyWrong: 'Register und Satzbau gehören zusammen.',
          correctForm: 'Folglich musste der Plan geändert werden.'
        }
      ],
      examples: [
        { german: 'Aufgrund der kurzen Frist ist eine schnelle Entscheidung erforderlich.', english: 'Formeller Nominalstil ersetzt einen weil-Satz.', breakdown: 'aufgrund + Nominalgruppe.' },
        { german: 'Weil die Frist kurz ist, müssen wir schnell entscheiden.', english: 'Die neutrale, gesprochene Variante.', breakdown: 'weil-Satz.' },
        { german: 'Die Behörde erklärte, der Antrag sei unvollständig.', english: 'Der Konjunktiv I schafft Distanz zur weitergegebenen Aussage.', breakdown: 'Konjunktiv I (indirekte Rede).' },
        { german: 'Der Antrag ist unvollständig; deshalb kann er derzeit nicht bearbeitet werden.', english: 'Eine klare Folge mit Passiv.', breakdown: 'deshalb + Passiv.' },
        { german: 'Eine erneute Prüfung wäre aus unserer Sicht sinnvoll.', english: 'Ein diplomatischer Konjunktiv II.', breakdown: 'wäre (diplomatisch).' },
        { german: 'Das Problem lässt sich nur lösen, wenn alle Beteiligten rechtzeitig informiert werden.', english: 'Eine Passiv-Ersatzform plus Nebensatz.', breakdown: 'sich lassen + wenn-Satz.' },
        { german: 'Im Unterschied zur ersten Lösung ist die zweite zwar teurer, jedoch langfristig stabiler.', english: 'Ein formeller Vergleich mit „zwar … jedoch“.', breakdown: 'zwar … jedoch.' },
        { german: 'Die Durchführung der Maßnahme erfordert eine sorgfältige Abstimmung mit allen Abteilungen.', english: 'C1-Nominalstil für formelle Texte.', breakdown: 'Nominalstil.' }
      ],
      comparisons: [
        { concept: 'B2-Genauigkeit oder C1-Kontrolle?', explanation: 'Auf B2 zeigst du, dass du Strukturen bilden kannst; auf C1, dass du sie passend wählst, kombinierst und begrenzt.' },
        { concept: 'Formell oder amtlich?', explanation: 'Formell ist genau und höflich. Amtlich wird schwer, wenn Nomen und Passiv die handelnde Person unnötig verstecken.' }
      ],
      quickSummary: [
        'C1-Grammatik ist registerbewusste Grammatik.',
        'Nimm komplexe Strukturen für die Genauigkeit, nicht zur Dekoration.',
        'Halte den Nominalstil und lesbare Aktivsätze im Gleichgewicht.',
        'Konnektor, Wortstellung und Textsorte müssen zusammenpassen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist der Hauptunterschied zwischen B2- und C1-Kontrolle?', answer: 'C1 wählt die Struktur nach Register, Klarheit und Zweck.', explanation: 'C1 ist die kontrollierte Auswahl, nicht nur das Wissen um mehr Formen.' },
        { question: 'Was ist formeller: „weil die Frist kurz ist“ oder „aufgrund der kurzen Frist“?', answer: 'aufgrund der kurzen Frist', explanation: 'Es verdichtet den Grund zu einer formellen Präpositionalphrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Behörde erklärte, der Antrag ___ unvollständig.', answer: 'sei', explanation: 'Formelle indirekte Rede nimmt den Konjunktiv I.' },
        { sentence: 'Aus unserer Sicht ___ eine erneute Prüfung sinnvoll.', answer: 'wäre', explanation: 'Der Konjunktiv II mildert die Empfehlung ab.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz hält formellen Ton und Klarheit am besten im Gleichgewicht?', options: ['Die Durchführung der Überprüfung der Bearbeitung der Unterlagen erfolgt.', 'Wir prüfen die Unterlagen erneut und informieren Sie danach.', 'Unterlagen Prüfung wir machen.'], correctIndex: 1, explanation: 'Klare Aktivsätze sind oft stärker als zu viel Nominalstil.' }
      ],
      sentenceBuild: [
        { prompt: 'Formuliere formell: Weil die Frist kurz ist, ist eine schnelle Antwort nötig. (mit „aufgrund“)', correctAnswer: 'Aufgrund der kurzen Frist ist eine schnelle Antwort erforderlich.', explanation: '„aufgrund“ + Genitiv/Nominalgruppe.' }
      ]
    },
    reviewCards: [
      { front: 'Das Ziel der C1-Grammatik', back: 'Strukturen nach Register, Zweck und Klarheit wählen.' },
      { front: 'Neutral → formell', back: 'weil die Frist kurz ist → aufgrund der kurzen Frist' }
    ],
    relatedTopics: ['c1-sentence-architecture', 'c1-register-style-control', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-sentence-architecture',
    category: 'Sentence Architecture',
    title: 'Der Satzbau auf hohem Niveau',
    shortDescription: 'Lange Sätze bauen — mit klarer Strategie für Vorfeld, Mittelfeld, Nachfeld und Satzklammer.',
    whyItMatters: 'C1-Texte brauchen oft lange Sätze. Aber lang ist nur dann beeindruckend, wenn der Leser der Logik noch folgen kann.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-word-order-advanced', 'b2-subordinate-clause-types'],
    tags: ['word order', 'sentence architecture', 'cohesion', 'Nachfeld'],
    lesson: {
      overview: 'Anspruchsvolle deutsche Sätze sind nach dem Informationsfluss geordnet. Das Vorfeld rahmt den Satz, das konjugierte Verb verankert ihn, das Mittelfeld ordnet Bekanntes und Neues, und der letzte Teil schließt die Klammer.',
      coreRule: 'Nimm das Vorfeld für Thema oder Gegensatz, das Mittelfeld für geordnete Details, die Satzklammer für die Verbinformation — und das Nachfeld für schwere Sätze, die das Mittelfeld überladen würden.',
      detailedExplanation: [
        'Das Vorfeld ist nicht nur das erste Wort, sondern das erste Satzglied. Es kann eine Zeitangabe, ein Objekt, eine Grundangabe, eine Adjektivphrase oder ein ganzer Satz sein.',
        'Das Mittelfeld ordnet meistens: Pronomen vor Nomen, Bekanntes vor Neuem, Kürzeres vor Längerem.',
        'Die Satzklammer wird mit Modalverb, Passiv, Perfekt und Infinitiv dicht; der Leser braucht klare Signale, bevor die Verbgruppe am Ende kommt.',
        'Das Nachfeld ist nützlich für schwere dass-Sätze, Infinitivsätze oder klärende Zusätze hinter der Satzklammer.',
        'Auf C1 musst du auch wissen, wann du KEINEN Riesensatz baust. Ein kurzer zweiter Satz kann ein Argument stärker machen.'
      ],
      structurePatterns: [
        'Vorfeld + konjugiertes Verb + Subjekt + Mittelfeld + letzter Verbteil',
        'Grundangabe im Vorfeld: Aufgrund … + Verb + Subjekt …',
        'Schwerer Satz im Nachfeld: Es ist wichtig, dass …',
        'Mehrfache Klammer: hat … geprüft werden müssen',
        'Klärende Teilung: komplexer Satz. Kurzer Schluss.'
      ],
      memoryTips: [
        'Ein Satz sollte eine klare Hauptaufgabe haben.',
        'Setze die Orientierung nach vorne und den neuen Hauptpunkt nach hinten.',
        'Nutze das Nachfeld, um die Lesbarkeit zu retten.'
      ],
      commonMistakes: [
        {
          mistake: 'Alle Details vor den letzten Verbteil stellen.',
          whyWrong: 'Der Leser wartet zu lange, bis die Grammatik schließt.',
          correctForm: 'Verschiebe schwere dass-Sätze oder Infinitivgruppen ins Nachfeld.'
        },
        {
          mistake: 'Jeden Satz mit ich/wir/die Firma beginnen.',
          whyWrong: 'Das ergibt einen eintönigen Informationsfluss.',
          correctForm: 'Variiere das Vorfeld: Aus diesem Grund …, Besonders wichtig …, In der Praxis …'
        },
        {
          mistake: 'Nach einem langen Vorfeld die Verbstellung der eigenen Sprache übernehmen.',
          whyWrong: 'Im Hauptsatz steht das Verb weiter auf Position 2.',
          correctForm: 'Wegen der Verzögerung wurde der Termin verschoben.'
        }
      ],
      examples: [
        { german: 'Wegen der kurzfristigen Änderung musste die gesamte Planung noch einmal überarbeitet werden.', english: 'Grundangabe im Vorfeld; Passiv-Modal-Klammer.', breakdown: 'Vorfeld + „werden“ am Ende.' },
        { german: 'Besonders problematisch ist, dass die Entscheidung erst nach Ablauf der Frist getroffen wurde.', english: 'Adjektivphrase im Vorfeld; schwerer dass-Satz im Nachfeld.', breakdown: 'Vorfeld + dass-Satz.' },
        { german: 'Den Vorschlag hat die Kommission nach langer Diskussion schließlich angenommen.', english: 'Das Objekt im Vorfeld schafft Fokus.', breakdown: 'Objekt im Vorfeld.' },
        { german: 'Es lässt sich kaum vermeiden, dass bei einem so komplexen Verfahren Rückfragen entstehen.', english: '„sich lassen“ und schwerer dass-Satz hinter der Klammer.', breakdown: 'sich lassen + Nachfeld.' },
        { german: 'Obwohl die Maßnahme teuer ist, spricht langfristig vieles für ihre Umsetzung.', english: 'Der vorangestellte Nebensatz ist das Satzthema.', breakdown: 'Nebensatz im Vorfeld.' },
        { german: 'Die Unterlagen hätten nach Angaben der Behörde bereits vor zwei Wochen eingereicht werden müssen.', english: 'Eine dichte Modal-Passiv-Perfekt-Gruppe.', breakdown: 'komplexe Verbgruppe.' },
        { german: 'In der Praxis zeigt sich jedoch, dass einfache Lösungen selten alle Beteiligten überzeugen.', english: 'Vorfeld + „jedoch“ + schwerer dass-Satz.', breakdown: 'Vorfeld + Nachfeld.' },
        { german: 'Die Studie kommt zu dem Ergebnis, dass flexible Arbeitszeiten die Zufriedenheit erhöhen können.', english: 'Wissenschaftliche Wiedergabe mit einem Satz im Nachfeld.', breakdown: 'Ergebnis + Nachfeld.' },
        { german: 'Was zunächst wie ein technisches Problem wirkte, erwies sich später als organisatorischer Fehler.', english: 'Ein ganzer Nebensatz füllt das Vorfeld.', breakdown: 'Nebensatz als Vorfeld.' }
      ],
      comparisons: [
        { concept: 'Lang oder überladen?', explanation: 'Ein langer Satz ist in Ordnung, wenn jeder Teil eine klare Aufgabe hat. Ein überladener Satz enthält zu viele konkurrierende Gedanken.' },
        { concept: 'Vorfeld oder Nachfeld?', explanation: 'Das Vorfeld rahmt den Satz; das Nachfeld schiebt schwere Information aus dem Mittelfeld heraus — für die Lesbarkeit.' }
      ],
      quickSummary: [
        'Nutze das Vorfeld gezielt für Thema, Gegensatz oder Rahmen.',
        'Ordne das Mittelfeld: Pronomen/Nomen, Bekanntes/Neues, Kurzes/Langes.',
        'Verschiebe schwere Sätze bei Bedarf ins Nachfeld.',
        'C1-Klarheit heißt oft: überladene Sätze teilen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was passiert mit dem Verb nach einem langen Vorfeld?', answer: 'Das konjugierte Verb steht weiter auf Position 2.', explanation: 'Position 2 gilt für Satzglieder, nicht für die Wortzahl.' },
        { question: 'Wofür ist das Nachfeld gut?', answer: 'Für schwere Sätze oder Zusätze, die das Mittelfeld überladen würden.', explanation: 'Es schützt die Lesbarkeit.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wegen der Verzögerung ___ der Termin verschoben. (werden, Präteritum)', answer: 'wurde', explanation: 'Grundangabe im Vorfeld, konjugiertes Verb auf Position 2.' },
        { sentence: 'Es ist wichtig, ___ alle Beteiligten informiert werden.', answer: 'dass', explanation: 'Der schwere Inhaltssatz steht hinter dem Hauptsatz.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz hat das Verb richtig auf Position 2?', options: ['Wegen der Änderung der Termin wurde verschoben.', 'Wegen der Änderung wurde der Termin verschoben.', 'Wegen der Änderung der Termin verschoben wurde.'], correctIndex: 1, explanation: 'Das konjugierte Verb „wurde“ folgt dem Vorfeld.' }
      ],
      sentenceBuild: [
        { prompt: 'Beginn mit „Besonders wichtig“: Es ist besonders wichtig, dass alle informiert werden.', correctAnswer: 'Besonders wichtig ist, dass alle informiert werden.', explanation: 'Adjektivphrase im Vorfeld, „ist“ auf Position 2, danach der dass-Satz.' }
      ]
    },
    reviewCards: [
      { front: 'Die Vorfeld-Regel', back: 'Ein Satzglied vor dem konjugierten Verb; dann Position 2.' },
      { front: 'Das Nachfeld nutzen', back: 'Schwere dass-/zu-Sätze hinter die Satzklammer schieben.' }
    ],
    relatedTopics: ['c1-advanced-connectors-cohesion', 'c1-advanced-subordinate-clauses']
  }),
  createC1Topic({
    id: 'c1-advanced-subordinate-clauses',
    category: 'Subordinate Clauses',
    title: 'Anspruchsvolle Nebensätze',
    shortDescription: 'Konzessive, kausale, konditionale, finale, konsekutive und einschränkende Sätze mit C1-Genauigkeit.',
    whyItMatters: 'C1-Argumentation lebt von genauen logischen Beziehungen: Einräumung, Grund, Einschränkung, Bedingung, Zweck und Folge.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-subordinate-clause-types', 'b2-connector-advanced'],
    tags: ['subordinate clauses', 'logic', 'argumentation', 'formal German'],
    lesson: {
      overview: 'Anspruchsvolle Nebensätze erlauben feine logische Unterschiede. Viele Konnektoren klingen ähnlich, aber Register und Wortstellung sind im Deutschen sehr verschieden.',
      coreRule: 'Wähle den Konnektor nach der logischen Funktion und dem Register — und halte im Nebensatz das Verb am Ende.',
      detailedExplanation: [
        'Konzessivsätze (Einräumung): obwohl, obgleich, wenngleich. „obgleich“ und „wenngleich“ klingen formeller oder geschrieben.',
        'Kausalsätze (Grund): weil, da, zumal. „da“ nennt oft einen bekannten Hintergrund; „zumal“ fügt einen besonders wichtigen Grund hinzu.',
        'Konditionalsätze (Bedingung): falls, sofern, vorausgesetzt, dass. „sofern“ und „vorausgesetzt“ klingen formeller und einschränkender.',
        'Konsekutivsätze (Folge): sodass und so/derart … dass. Sie drücken eine Folge aus, keinen Zweck.',
        'Einschränkende Konnektoren wie „insofern als“ begrenzen die Gültigkeit einer Aussage und sind in wissenschaftlicher oder sorgfältiger Argumentation häufig.'
      ],
      structurePatterns: [
        'obwohl/obgleich/wenngleich + … + Verb',
        'da/zumal + … + Verb',
        'sofern/vorausgesetzt, dass + … + Verb',
        'so/derart + Adjektiv/Adverb + dass + … + Verb',
        'insofern als + … + Verb',
        'ohne dass / anstatt dass + … + Verb'
      ],
      memoryTips: [
        '„trotzdem“ ist kein Nebensatz-Konnektor, „obwohl“ schon.',
        '„zumal“ nennt einen zusätzlichen starken Grund.',
        '„sofern“ ist bedingter und einschränkender als „wenn“.'
      ],
      commonMistakes: [
        {
          mistake: 'Nach „trotzdem“ das Verb ans Ende stellen.',
          whyWrong: '„trotzdem“ ist ein Adverb, kein Nebensatz-Konnektor.',
          correctForm: 'Obwohl die Kosten hoch sind, ist die Lösung sinnvoll. / Die Kosten sind hoch; trotzdem ist die Lösung sinnvoll.'
        },
        {
          mistake: '„sodass“ für einen Zweck benutzen.',
          whyWrong: '„sodass“ drückt eine Folge aus; „damit“ einen Zweck.',
          correctForm: 'Ich erkläre es, damit alle es verstehen. / Es war klar, sodass alle es verstanden.'
        },
        {
          mistake: 'In formellen Bedingungen „wenn“ statt „sofern/vorausgesetzt, dass“ benutzen.',
          whyWrong: '„wenn“ klingt für vertragliche oder wissenschaftliche Bedingungen zu allgemein.',
          correctForm: 'Sofern alle Unterlagen vorliegen, kann der Antrag bearbeitet werden.'
        }
      ],
      examples: [
        { german: 'Obgleich die Daten noch unvollständig sind, lässt sich bereits ein Trend erkennen.', english: 'Ein formeller Konzessivsatz.', breakdown: 'obgleich (formell).' },
        { german: 'Wenngleich der Vorschlag überzeugend wirkt, bleiben praktische Fragen offen.', english: 'Eine geschriebene Einräumung mit ausgewogenem Hauptsatz.', breakdown: 'wenngleich (geschrieben).' },
        { german: 'Da die Frist bereits abgelaufen ist, kann der Antrag nur in Ausnahmefällen berücksichtigt werden.', english: '„da“ nennt einen bekannten Grund.', breakdown: 'da (Hintergrund).' },
        { german: 'Zumal mehrere Beschwerden eingegangen sind, sollte der Vorgang erneut geprüft werden.', english: '„zumal“ verstärkt den Grund.', breakdown: 'zumal (verstärkend).' },
        { german: 'Sofern alle Nachweise vorliegen, wird die Versicherung den Fall abschließend prüfen.', english: 'Eine formelle Bedingung.', breakdown: 'sofern (Bedingung).' },
        { german: 'Vorausgesetzt, dass die Finanzierung gesichert ist, kann das Projekt im Herbst starten.', english: 'Eine ausdrückliche formelle Bedingung.', breakdown: 'vorausgesetzt, dass.' },
        { german: 'Die Kritik war derart deutlich, dass die Leitung sofort reagieren musste.', english: '„derart … dass“ drückt eine Folge aus.', breakdown: 'derart … dass (Folge).' },
        { german: 'Die Regelung ist insofern problematisch, als sie kleine Betriebe stärker belastet.', english: 'Eine einschränkende, wissenschaftliche Beziehung.', breakdown: 'insofern … als.' },
        { german: 'Er reichte die Unterlagen ein, ohne dass die Angaben vollständig überprüft worden waren.', english: '„ohne dass“ mit anderem Subjekt und Passiv Plusquamperfekt.', breakdown: 'ohne dass + Passiv.' },
        { german: 'Anstatt dass die Beteiligten informiert wurden, entschied man intern über das weitere Vorgehen.', english: '„anstatt dass“ hebt eine erwartete, aber ausgelassene Handlung hervor.', breakdown: 'anstatt dass.' }
      ],
      comparisons: [
        { concept: '„obwohl“ oder „trotzdem“?', explanation: '„obwohl“ leitet einen Nebensatz ein (Verb am Ende); „trotzdem“ leitet einen Hauptsatz ein (Verb auf Position 2).' },
        { concept: '„damit“ oder „sodass“?', explanation: '„damit“ drückt einen Zweck aus; „sodass“ eine Folge.' },
        { concept: '„wenn“ oder „sofern“?', explanation: '„wenn“ ist breit und neutral; „sofern“ ist einschränkender und formeller.' }
      ],
      quickSummary: [
        'Anspruchsvolle Konnektoren drücken genaue Logik aus.',
        'Formelle Konnektoren schränken eine Aussage oft ein.',
        'In allen Nebensätzen steht das Verb am Ende.',
        'Wähle den Konnektor zuerst nach der Funktion, dann nach dem Register.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welcher Konnektor ist konzessiv und steht mit dem Verb am Ende: obwohl oder trotzdem?', answer: 'obwohl', explanation: '„trotzdem“ ist ein Adverb und stellt um.' },
        { question: 'Drückt „sodass“ einen Zweck oder eine Folge aus?', answer: 'eine Folge', explanation: '„damit“ drückt den Zweck aus.' }
      ],
      fillInTheBlank: [
        { sentence: '___ alle Unterlagen vorliegen, kann der Antrag bearbeitet werden. (formelle Bedingung)', answer: 'Sofern', explanation: '„sofern“ ist formell und bedingend.' },
        { sentence: 'Die Regelung ist insofern problematisch, ___ sie kleine Betriebe belastet.', answer: 'als', explanation: 'Die feste Struktur ist „insofern …, als …“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Trotzdem die Kosten hoch sind, machen wir weiter.', 'Obwohl die Kosten hoch sind, machen wir weiter.', 'Obwohl sind die Kosten hoch, machen wir weiter.'], correctIndex: 1, explanation: '„obwohl“ schickt „sind“ ans Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag formell: Der Antrag kann geprüft werden, wenn alle Unterlagen vollständig sind. (mit „sofern“ am Anfang)', correctAnswer: 'Sofern alle Unterlagen vollständig sind, kann der Antrag geprüft werden.', explanation: 'Der sofern-Satz zuerst, dann das Verb auf Position 2 im Hauptsatz.' }
      ]
    },
    reviewCards: [
      { front: '„zumal“', back: 'besonders weil; nennt einen starken zusätzlichen Grund' },
      { front: '„insofern als“', back: 'insofern; schränkt eine Aussage ein' }
    ],
    relatedTopics: ['c1-advanced-connectors-cohesion', 'c1-sentence-architecture']
  }),
  createC1Topic({
    id: 'c1-advanced-connectors-cohesion',
    category: 'Connectors',
    title: 'Anspruchsvolle Konnektoren und Textzusammenhang',
    shortDescription: 'C1-Konnektoren nach Funktion, Register und Rhythmus einsetzen, damit ein Argument zusammenhält.',
    whyItMatters: 'Anspruchsvolles Deutsch bewertet man danach, wie klar die Gedanken verbunden sind — nicht danach, wie viele seltene Konnektoren du kennst.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-connector-advanced', 'b2-einerseits-text-flow'],
    tags: ['connectors', 'cohesion', 'argumentation', 'register'],
    lesson: {
      overview: 'C1-Konnektoren ordnen den Text: Folge, Gegensatz, Ergänzung, Einschränkung, Bezug, Zusammenfassung und Perspektivenwechsel.',
      coreRule: 'Nutze Konnektoren als Wegweiser für den Leser; verbinde die Konnektorgruppe mit der richtigen Wortstellung und dem richtigen Register.',
      detailedExplanation: [
        'Folge-Konnektoren: folglich, infolgedessen, demzufolge, dementsprechend, daher, somit. Am Satzanfang stellen sie meistens um (Verb auf Position 2).',
        'Gegensatz-Konnektoren: hingegen, demgegenüber, gleichwohl, nichtsdestotrotz, allerdings, jedoch, vielmehr.',
        'Ergänzungs-Konnektoren: zudem, ferner, darüber hinaus, außerdem, nicht zuletzt. „ferner“ klingt formell und geschrieben.',
        'Bezugs-Konnektoren: diesbezüglich, in dieser Hinsicht, in Bezug darauf, insofern.',
        'Zusammenfassungs-Konnektoren: zusammenfassend, abschließend, insgesamt, unter dem Strich. Das Register ist sehr unterschiedlich.'
      ],
      structurePatterns: [
        'Folglich/Demzufolge/Dementsprechend + konjugiertes Verb + Subjekt',
        'Im Gegensatz dazu / Demgegenüber + konjugiertes Verb + Subjekt',
        'Zwar + Verb auf Position 2 …, jedoch/allerdings + Verb auf Position 2 …',
        'Darüber hinaus / Ferner + konjugiertes Verb + Subjekt',
        'Diesbezüglich / In dieser Hinsicht + konjugiertes Verb + Subjekt'
      ],
      memoryTips: [
        'Ein Konnektor ist ein Versprechen: Grund, Gegensatz, Ergänzung, Bezug oder Zusammenfassung.',
        'Schmücke nicht jeden Satz; zu viele Konnektoren wirken mechanisch.',
        'Formelle Konnektoren brauchen einen formellen Satzbau.'
      ],
      commonMistakes: [
        {
          mistake: 'Seltene Konnektoren ohne klare logische Funktion benutzen.',
          whyWrong: 'Der Leser erwartet, dass jeder Konnektor eine echte Beziehung anzeigt.',
          correctForm: 'Nimm den einfachsten Konnektor, der die genaue Beziehung ausdrückt.'
        },
        {
          mistake: '„Folglich die Kosten steigen“ schreiben.',
          whyWrong: '„folglich“ auf Position 1 stellt um.',
          correctForm: 'Folglich steigen die Kosten.'
        },
        {
          mistake: '„vielmehr“ als einfaches Synonym für „außerdem“ benutzen.',
          whyWrong: '„vielmehr“ verbessert oder ersetzt einen vorherigen Gedanken.',
          correctForm: 'Es handelt sich nicht um ein technisches, vielmehr um ein organisatorisches Problem.'
        }
      ],
      examples: [
        { german: 'Die Nachfrage ist deutlich gestiegen; folglich müssen die Kapazitäten erweitert werden.', english: 'Eine Folge mit „folglich“.', breakdown: 'folglich + Umstellung.' },
        { german: 'Infolgedessen wurde der Zeitplan vollständig überarbeitet.', english: 'Formeller Folge-Konnektor mit Umstellung.', breakdown: 'infolgedessen + Umstellung.' },
        { german: 'Demzufolge ist eine erneute Prüfung erforderlich.', english: 'Eine formelle Schlussfolgerung.', breakdown: 'demzufolge (formell).' },
        { german: 'Die erste Lösung ist kostengünstig; demgegenüber bietet die zweite mehr langfristige Sicherheit.', english: 'Ein formeller Gegensatz.', breakdown: 'demgegenüber (Gegensatz).' },
        { german: 'Die Maßnahme ist teuer; gleichwohl erscheint sie angesichts der Risiken notwendig.', english: 'Eine formelle Einräumung.', breakdown: 'gleichwohl (Einräumung).' },
        { german: 'Das Problem liegt nicht in der Software, vielmehr fehlt ein klarer Prozess.', english: '„vielmehr“ verbessert die vorherige Annahme.', breakdown: 'vielmehr (verbessernd).' },
        { german: 'Darüber hinaus sollten die Betroffenen frühzeitig informiert werden.', english: 'Eine formelle Ergänzung.', breakdown: 'darüber hinaus (Ergänzung).' },
        { german: 'Diesbezüglich liegen uns derzeit keine weiteren Informationen vor.', english: 'Ein formeller Bezugs-Konnektor.', breakdown: 'diesbezüglich (Bezug).' },
        { german: 'In dieser Hinsicht unterscheidet sich der neue Vorschlag deutlich vom alten Modell.', english: 'Ein Konnektor, der die Perspektive einschränkt.', breakdown: 'in dieser Hinsicht.' },
        { german: 'Zusammenfassend lässt sich festhalten, dass die Vorteile überwiegen.', english: 'Eine formelle Zusammenfassungsformel.', breakdown: 'zusammenfassend (Zusammenfassung).' }
      ],
      comparisons: [
        { concept: '„jedoch“ oder „vielmehr“?', explanation: '„jedoch“ stellt einen Gegensatz her; „vielmehr“ verbessert oder ersetzt einen vorherigen Gedanken.' },
        { concept: '„außerdem“ oder „ferner“?', explanation: '„außerdem“ ist neutral; „ferner“ ist formell und geschrieben.' },
        { concept: '„dennoch“ oder „gleichwohl“?', explanation: 'Beide zeigen eine Einräumung; „gleichwohl“ ist formeller.' }
      ],
      quickSummary: [
        'Ordne die Konnektoren zuerst nach der Funktion, dann lerne sie.',
        'Die meisten Adverb-Konnektoren stellen um (Verb auf Position 2).',
        '„vielmehr“ verbessert, es ergänzt nicht nur.',
        'Guter Zusammenhang nutzt genug Wegweiser, aber nicht zu viele.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welcher Konnektor verbessert einen vorherigen Gedanken: vielmehr oder zudem?', answer: 'vielmehr', explanation: '„vielmehr“ heißt „eher/stattdessen“, nicht „außerdem“.' },
        { question: 'Welche Wortstellung folgt am Satzanfang auf „Folglich“?', answer: 'Das Verb steht auf Position 2.', explanation: '„folglich“ ist ein Adverb-Konnektor.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Nachfrage steigt. ___ müssen die Kapazitäten erweitert werden. (Folge)', answer: 'Folglich', explanation: '„folglich“ zeigt eine Folge.' },
        { sentence: 'Es ist kein technisches, ___ ein organisatorisches Problem.', answer: 'vielmehr', explanation: '„vielmehr“ verbessert die vorherige Einordnung.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Folglich die Kosten steigen.', 'Folglich steigen die Kosten.', 'Folglich steigen die Kosten sind.'], correctIndex: 1, explanation: '„folglich“ stellt um.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag formell: Dazu haben wir derzeit keine Informationen. (mit „diesbezüglich“)', correctAnswer: 'Diesbezüglich liegen uns derzeit keine Informationen vor.', explanation: '„diesbezüglich“ im Vorfeld; das Verb auf Position 2.' }
      ]
    },
    reviewCards: [
      { front: '„vielmehr“', back: 'eher/stattdessen; verbessert oder ersetzt einen vorherigen Gedanken' },
      { front: '„demgegenüber“', back: 'im Gegensatz dazu; formeller Vergleich/Gegensatz' }
    ],
    relatedTopics: ['c1-advanced-subordinate-clauses', 'c1-formal-written-german', 'c1-register-style-control']
  })
];
