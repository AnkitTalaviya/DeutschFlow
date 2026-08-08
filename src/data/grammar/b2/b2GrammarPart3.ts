import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart3: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-prepositions-advanced',
    category: 'Prepositions',
    title: 'Präpositionen — Genitiv und Wechselpräpositionen',
    shortDescription: 'Genitivpräpositionen, feine Unterschiede bei den Wechselpräpositionen und feste Verb-Präposition-Verbindungen.',
    whyItMatters: 'Die falsche Präposition oder der falsche Fall zeigt sofort ein Niveau unter B2. Genitivpräpositionen stehen überall im formellen geschriebenen Deutsch.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-prepositions-depth', 'b1-genitive-case'],
    tags: ['prepositions', 'genitive', 'two-way prepositions', 'verb patterns'],
    lesson: {
      overview: 'Auf B2 kommen die Genitivpräpositionen aus dem formellen Schreiben dazu und feinere Unterschiede bei den Wechselpräpositionen (Ort oder Richtung) mit bestimmten Verben.',
      coreRule: 'Genitivpräpositionen: wegen, trotz, während, aufgrund, infolge, angesichts, hinsichtlich, bezüglich, mangels, mittels, anhand, zwecks — alle mit dem Genitiv. Im Gespräch steht nach „wegen“ und „trotz“ oft der Dativ.',
      detailedExplanation: [
        'Wichtige Genitivpräpositionen: wegen (Grund), trotz (Gegensatz), während (Zeit), aufgrund (aus dem Grund), infolge (als Folge), angesichts (angesichts von), hinsichtlich (in Bezug auf), bezüglich (in Bezug auf), mangels (aus Mangel an), mittels (mit Hilfe von), anhand (mit Hilfe von), zwecks (zu dem Zweck — sehr formell).',
        'Wechselpräpositionen: an, auf, hinter, in, neben, über, unter, vor, zwischen. Regel: Dativ = Ort (Wo?), Akkusativ = Richtung (Wohin?).',
        'Feine Fälle: „Er hängt das Bild an die Wand“ (Akkusativ, Richtung) — aber „Das Bild hängt an der Wand“ (Dativ, Ort). Verben wie hängen, stellen, legen, setzen, stecken (transitiv) nehmen den Akkusativ. Verben wie liegen, stehen, sitzen, hängen, stecken (intransitiv) nehmen den Dativ.',
        'Feste Verb-Präposition-Verbindungen auf B2: achten auf (Akk.), hinweisen auf (Akk.), verzichten auf (Akk.), beruhen auf (Dat.), bestehen aus (Dat.), bestehen auf (Dat.), Wert legen auf (Akk.), sich befassen mit (Dat.), sich beziehen auf (Akk.), eingehen auf (Akk.), verfügen über (Akk.), leiden unter (Dat.), klagen über (Akk.).',
        'da-Formen als Platzhalter für Sachen: darauf, darüber, darunter, darin, damit, dafür, dagegen, dabei — dort, wo das Verb mit Präposition eine Sache (keine Person) meint.',
        'Erweiterung: „aufgrund der Tatsache, dass …“ ist im formellen Schreiben ein häufiger längerer Ausdruck.'
      ],
      structurePatterns: [
        'Wegen + Nomengruppe im Genitiv',
        'Trotz + Nomengruppe im Genitiv',
        'Aufgrund + Genitiv / aufgrund der Tatsache, dass …',
        'Hinsichtlich / bezüglich + Genitiv (formelle Korrespondenz)',
        'Wechselpräposition: Dativ beim Ort (Wo?), Akkusativ bei der Richtung (Wohin?)',
        'Verb + auf/über/mit/aus + fester Fall'
      ],
      memoryTips: [
        'WÄTA: Wegen, Aufgrund, Trotz, Angesichts — vier wichtige Genitivpräpositionen.',
        'stellen/legen/hängen (transitiv) → Akkusativ. stehen/liegen/hängen (intransitiv) → Dativ.',
        'da-Formen ersetzen Präposition + Artikel + Sache: „Ich denke daran“, nicht „Ich denke an es“.'
      ],
      commonMistakes: [
        { mistake: 'Nach „aufgrund“ im formellen Text den Dativ benutzen.', whyWrong: '„aufgrund“ verlangt im formellen Deutsch den Genitiv.', correctForm: 'aufgrund des schlechten Wetters (nicht: aufgrund dem schlechten Wetter)' },
        { mistake: 'transitives „hängen“ (Akkusativ) und intransitives „hängen“ (Dativ) verwechseln.', whyWrong: 'Es gibt zwei Verben: hängen (transitiv: etwas hinhängen = Akkusativ) und hängen (intransitiv: irgendwo hängen = Dativ).', correctForm: 'Ich hänge das Bild an die Wand. / Das Bild hängt an der Wand.' },
        { mistake: 'Für eine Sache „auf ihn“ statt einer da-Form benutzen.', whyWrong: 'ihn/ihm stehen für Personen; da-Formen (darauf, dafür) für Sachen und Ideen.', correctForm: 'Ich warte darauf, dass er kommt. (nicht: auf es)' }
      ],
      examples: [
        { german: 'Aufgrund der anhaltenden Verzögerungen musste der Zeitplan angepasst werden.', english: '„aufgrund“ + Genitiv Plural; Passiv.', breakdown: 'aufgrund + Genitiv.' },
        { german: 'Trotz aller Widerstände hielt er an seinem Standpunkt fest.', english: '„trotz“ + Genitiv Plural „Widerstände“.', breakdown: 'trotz + Genitiv.' },
        { german: 'Hinsichtlich Ihrer Anfrage teilen wir Ihnen mit, dass …', english: '„hinsichtlich“ + Genitiv — ein sehr formeller Anfang.', breakdown: 'hinsichtlich + Genitiv.' },
        { german: 'Wir verfügen über umfangreiche Erfahrung in diesem Bereich.', english: '„verfügen über“ + Akkusativ — feste Verbindung.', breakdown: 'verfügen über + Akkusativ.' },
        { german: 'Sie stellt die Unterlagen auf den Schreibtisch.', english: '„stellen“ + auf + Akkusativ (Wohin? Richtung).', breakdown: 'auf + Akkusativ (Richtung).' },
        { german: 'Die Unterlagen liegen auf dem Schreibtisch.', english: '„liegen“ + auf + Dativ (Wo? Ort).', breakdown: 'auf + Dativ (Ort).' },
        { german: 'Im Vergleich zu früheren Angeboten ist dieser Vertrag flexibler.', english: '„im Vergleich zu“ + Dativ bildet einen formellen Vergleich.', breakdown: 'im Vergleich zu + Dativ.' },
        { german: 'Mithilfe der neuen Software können die Anträge schneller bearbeitet werden.', english: '„mithilfe“ steht im formellen Stil oft mit dem Genitiv.', breakdown: 'mithilfe + Genitiv.' }
      ],
      comparisons: [
        { concept: '„wegen“ + Genitiv oder + Dativ?', explanation: 'Im formellen Text steht der Genitiv; im Gespräch ist der Dativ sehr üblich und weit akzeptiert.' },
        { concept: '„bezüglich“ oder „hinsichtlich“?', explanation: 'Beide heißen „in Bezug auf“ und stehen mit dem Genitiv. „bezüglich“ ist üblich in Geschäftsbriefen; „hinsichtlich“ ist etwas formeller.' }
      ],
      quickSummary: [
        'WÄTA-Genitivpräpositionen: Wegen, Aufgrund, Trotz, Angesichts — formell mit Genitiv.',
        'Wechselpräpositionen: Dativ beim Ort (Wo?), Akkusativ bei der Richtung (Wohin?).',
        'stellen/legen = transitiv, Richtung (Akkusativ). stehen/liegen = intransitiv, Ort (Dativ).',
        'da-Formen für Sachen; Präposition + Pronomen für Personen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welchen Fall verlangt „aufgrund“?', answer: 'den Genitiv', explanation: '„aufgrund“ ist eine Genitivpräposition: aufgrund des Problems, aufgrund der Kosten.' },
        { question: 'Warum steht in „Ich hänge das Bild an die Wand“ der Akkusativ?', answer: 'Weil „stellen“/„hängen“ (transitiv) eine Richtung ausdrücken (Wohin?), und das verlangt bei Wechselpräpositionen den Akkusativ.', explanation: 'an + Akkusativ = Wohin?; an + Dativ = Wo?' }
      ],
      fillInTheBlank: [
        { sentence: '___ der schwierigen Lage blieb das Team ruhig. (Gegensatz)', answer: 'Trotz', explanation: '„trotz“ + Genitiv; der Artikel im Genitiv muss passen.' },
        { sentence: 'Es beruht ___ jahrelanger Forschung. (Präposition)', answer: 'auf', explanation: '„beruhen auf“ steht mit dem Dativ: auf jahrelanger Forschung.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz benutzt eine Genitivpräposition richtig?',
          options: [
            'Wegen dem Regen blieben wir zu Hause.',
            'Wegen des Regens blieben wir zu Hause.',
            'Wegen dem Regen sind wir geblieben zu Hause.'
          ],
          correctIndex: 1,
          explanation: 'Formelles Deutsch: „wegen“ + Genitiv → wegen des Regens.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Geld fehlte. Deshalb musste das Projekt abgesagt werden. (formell, mit „aufgrund“)', correctAnswer: 'Aufgrund des fehlenden Budgets musste das Projekt abgesagt werden.', explanation: '„aufgrund“ + Genitiv; Passiv mit „musste“.' }
      ]
    },
    reviewCards: [
      { front: 'Wichtige Genitivpräpositionen', back: 'wegen, trotz, während, aufgrund, angesichts, hinsichtlich, bezüglich, mangels, mittels, anhand, infolge.' },
      { front: 'Wechselpräpositionen — die Fall-Regel', back: 'Wo? → Dativ (Ort). Wohin? → Akkusativ (Richtung).' }
    ],
    relatedTopics: ['b2-nominalization', 'b2-formal-german', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-verb-patterns-advanced',
    category: 'Verb Patterns',
    title: 'Verbmuster — Valenz und komplexe Ergänzungen',
    shortDescription: 'Verben mit zwei Objekten, mit fester Präposition, mit zu-Infinitiv — und wann ein dass-Satz steht.',
    whyItMatters: 'Nicht nur das Verb zählt, sondern sein ganzer Rahmen: welche Objekte, in welchem Fall, mit welcher Präposition. Das ist für präzise B2-Sätze entscheidend.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-verb-patterns', 'b2-prepositions-advanced'],
    tags: ['verb patterns', 'valency', 'fixed prepositions', 'zu-infinitive', 'advanced'],
    lesson: {
      overview: 'Jedes deutsche Verb hat eine Valenz — eine feste Reihe von Ergänzungen. B2-Verben verlangen oft eine bestimmte Präposition, eine Fall-Kombination oder einen Infinitivsatz, den man nicht aus der eigenen Sprache ableiten kann.',
      coreRule: 'Lerne jedes B2-Verb mit dem ganzen Rahmen: Verb + Präposition + Fall (+ eventuell da-Form als Platzhalter) + eventuell dass-Satz oder zu-Infinitiv.',
      detailedExplanation: [
        'Verben mit zwei Akkusativ-Objekten sind selten; die meisten haben Dativ (Person) + Akkusativ (Sache): geben, schicken, zeigen, erklären, empfehlen, beschreiben, vorstellen.',
        'Verben mit Genitiv-Objekt (meist formell/literarisch): sich bedienen + Gen., sich erinnern + Gen. (gehoben), bedürfen + Gen., Erwähnung finden + Gen.',
        'Verben mit fester Präposition auf B2 — eine Auswahl: sich kümmern um (Akk.), sich bewerben um (Akk.), bitten um (Akk.), kämpfen für (Akk.), plädieren für (Akk.), zweifeln an (Dat.), leiden unter (Dat.), profitieren von (Dat.), stammen aus (Dat.), hinweisen auf (Akk.), verzichten auf (Akk.), sich verlassen auf (Akk.), bestehen aus (Dat.), sich handeln um (Akk.), rechnen mit (Dat.), warnen vor (Dat.), schützen vor (Dat.), sich unterscheiden von (Dat.).',
        'Verben mit zu-Infinitiv: versuchen, beschließen, beabsichtigen, sich weigern, versäumen, vergessen, drohen, anfangen/beginnen — mit „zu“ + Infinitiv und einem Komma vor dem zu-Satz.',
        'dass-Satz statt zu-Infinitiv: Bei verschiedenen Subjekten steht der dass-Satz: „Ich bitte dich, dass du kommst“. Bei gleichem Subjekt steht der zu-Infinitiv: „Ich bitte dich zu kommen.“',
        'Ein ganzer Satz als Objekt: wissen, glauben, denken, vermuten, annehmen, behaupten, zugeben, erwarten + dass-Satz.',
        'Verben mit einem Satz als Subjekt (unpersönlich): Es zeigt sich, dass … / Es gilt, dass … / Es kommt darauf an, ob …'
      ],
      structurePatterns: [
        'Verb + Person im Dativ + Sache im Akkusativ (zwei Objekte)',
        'Verb + Präposition + Akkusativ/Dativ (fester Rahmen)',
        'Verb + zu + Infinitiv (gleiches Subjekt)',
        'Verb + dass + ganzer Satz (anderes Subjekt oder Betonung)',
        'Es + Verb + auf + Akkusativ, ob/dass …'
      ],
      memoryTips: [
        'Lerne Präposition und Fall zusammen als Einheit: sich kümmern_UM_Akk., zweifeln_AN_Dat.',
        'Haben beide Verben dasselbe Subjekt, nimm lieber den zu-Infinitiv.',
        'Es kommt darauf an, ob … — der ob-Satz sagt, wovon das Ergebnis abhängt.'
      ],
      commonMistakes: [
        { mistake: 'Nach „bitten um“ einen Dativ setzen.', whyWrong: '„bitten um“ steht immer mit dem Akkusativ.', correctForm: 'Ich bitte Sie um Ihre Unterstützung.' },
        { mistake: 'Nach einem Modalverb ein „zu“ setzen.', whyWrong: 'Modalverben stehen nie mit „zu“ vor dem Infinitiv.', correctForm: 'Ich kann das nicht sagen. (nicht: zu sagen)' },
        { mistake: 'Das Komma vor einem zu-Infinitivsatz vergessen.', whyWrong: 'Das Komma markiert die Grenze des Infinitivsatzes.', correctForm: 'Ich habe beschlossen, morgen früh aufzustehen.' }
      ],
      examples: [
        { german: 'Ich bitte Sie um eine kurze Rückmeldung bis Freitag.', english: '„bitten“ + um + Akkusativ.', breakdown: 'bitten um + Akkusativ.' },
        { german: 'Die Firma verzichtet auf weitere Nachforderungen.', english: '„verzichten“ + auf + Akkusativ.', breakdown: 'verzichten auf + Akkusativ.' },
        { german: 'Er hat beschlossen, das Projekt zu beenden.', english: '„beschließen“ + zu-Infinitiv; gleiches Subjekt, Komma vor dem zu-Satz.', breakdown: 'beschließen + zu-Infinitiv.' },
        { german: 'Es kommt darauf an, ob die Finanzierung gesichert ist.', english: '„es kommt an“ + darauf (da-Form als Platzhalter) + ob-Satz.', breakdown: 'ankommen auf + ob-Satz.' },
        { german: 'Wir haben uns geweigert, die Bedingungen zu akzeptieren.', english: '„sich weigern“ + zu-Infinitiv.', breakdown: 'sich weigern + zu-Infinitiv.' },
        { german: 'Das Team setzt sich aus zehn Experten zusammen.', english: '„sich zusammensetzen“ + aus + Dativ.', breakdown: 'sich zusammensetzen aus + Dativ.' },
        { german: 'Die Abteilung trifft nächste Woche eine endgültige Entscheidung.', english: 'Feste Verb-Nomen-Verbindung: eine Entscheidung treffen.', breakdown: 'eine Entscheidung treffen.' },
        { german: 'Der Bewerber übernimmt Verantwortung für die Planung.', english: 'Feste Verb-Nomen-Verbindung: Verantwortung übernehmen.', breakdown: 'Verantwortung übernehmen.' }
      ],
      comparisons: [
        { concept: 'zu-Infinitiv oder dass-Satz?', explanation: 'Gleiches Subjekt → lieber der zu-Infinitiv. Verschiedene Subjekte → der dass-Satz. Manche Verben verlangen die eine oder die andere Form.' },
        { concept: '„bitten um“ oder „fragen nach“?', explanation: '„bitten um“ (Akk.) = um etwas bitten (eine Bitte). „fragen nach“ (Dat.) = sich nach etwas erkundigen (eine Frage).' }
      ],
      quickSummary: [
        'Lerne feste Präposition + Fall zusammen für jedes B2-Verb.',
        'zu-Infinitiv: gleiches Subjekt. dass-Satz: verschiedene Subjekte oder Betonung.',
        'Es kommt darauf an, ob … — ein wichtiger unpersönlicher Rahmen.',
        'Verben mit zwei Objekten: Dativ (Person) + Akkusativ (Sache).'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welcher Fall folgt auf „zweifeln an“?', answer: 'der Dativ', explanation: '„zweifeln an“ + Dativ: Ich zweifle an seiner Entscheidung.' },
        { question: 'Wann nimmst du den zu-Infinitiv statt eines dass-Satzes?', answer: 'Wenn das Subjekt des Infinitivsatzes gleich ist wie das des Hauptsatzes.', explanation: 'Ich versuche zu schlafen (gleiches Subjekt). Ich bitte dich, dass du kommst (verschiedene Subjekte).' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Unternehmen verzichtet ___ weitere Klagen.', answer: 'auf', explanation: '„verzichten auf“ + Akkusativ: auf weitere Klagen.' },
        { sentence: 'Sie hat sich geweigert, die Unterlagen ___ unterschreiben.', answer: 'zu', explanation: '„sich weigern“ + zu + Infinitiv.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Ich kümmere mich um dem Problem.',
            'Ich kümmere mich um das Problem.',
            'Ich kümmere mich von dem Problem.'
          ],
          correctIndex: 1,
          explanation: '„sich kümmern um“ + Akkusativ: um das Problem (Akkusativ, neutral).'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Erfolg des Projekts hängt davon ab, ob alle Teammitglieder kooperieren. (mit „darauf ankommen“)', correctAnswer: 'Der Erfolg des Projekts kommt darauf an, ob alle Teammitglieder kooperieren.', explanation: '„es kommt darauf an, ob“ — unpersönlicher Rahmen mit ob-Satz.' }
      ]
    },
    reviewCards: [
      { front: '„sich kümmern um“', back: 'Akkusativ. Sich um etwas oder jemanden kümmern.' },
      { front: '„Es kommt darauf an, ob …“', back: 'Es hängt davon ab, ob … Unpersönlicher Rahmen mit da-Form + ob-Satz.' }
    ],
    relatedTopics: ['b2-prepositions-advanced', 'b2-subordinate-clause-types', 'b2-nominalization']
  }),

  createB2Topic({
    id: 'b2-formal-german',
    category: 'Formal German',
    title: 'Formelles geschriebenes Deutsch — Register und Stil',
    shortDescription: 'Professionelle E-Mails, Berichte und wissenschaftliche Texte mit dem richtigen Wortschatz, der richtigen Grammatik und dem richtigen Ton schreiben.',
    whyItMatters: 'Auf B2 sollst du formelles geschriebenes Deutsch produzieren: grammatisch genau, stilistisch passend und klar aufgebaut.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b2-nominalization', 'b2-connector-advanced', 'b2-reported-speech'],
    tags: ['formal writing', 'register', 'style', 'email', 'academic', 'professional'],
    lesson: {
      overview: 'Formelles Deutsch hat eine eigene Grammatik, einen eigenen Wortschatz und eigene Regeln. Auf B2 musst du zwischen formell und informell wechseln und saubere formelle Texte schreiben.',
      coreRule: 'Formelles Deutsch bevorzugt: Passiv, Konjunktiv I (indirekte Rede), Nominalstil, Genitivpräpositionen, Konjunktiv II (höfliche Bitten), lange komplexe Sätze, formellen Wortschatz — und keine Umgangssprache.',
      detailedExplanation: [
        'Anreden: Sehr geehrte Damen und Herren (ohne bestimmten Empfänger), Sehr geehrte Frau [Name], Sehr geehrter Herr [Name]. Schluss: Mit freundlichen Grüßen (Standard), Mit freundlichem Gruß (etwas weniger formell).',
        'Formelle Wörter statt einfacher: „mitteilen“ statt „sagen“, „in Kenntnis setzen“, „sich erkundigen“ statt „fragen“, „zur Verfügung stellen“ statt „geben“, „in Anspruch nehmen“ statt „benutzen“, „überprüfen“ statt „anschauen“.',
        'Formelle Bitten: „Ich wäre Ihnen dankbar, wenn Sie … könnten.“ / „Wir bitten Sie, … zu + Infinitiv.“ / „Ich erlaube mir, Sie darauf hinzuweisen, dass …“',
        'Distanzsprache: „Es wurde darauf hingewiesen, dass …“ / „Es ist zu beachten, dass …“ / „Es gilt als erwiesen, dass …“',
        'Häufige Abkürzungen: i. A. (im Auftrag), z. K. (zur Kenntnis), m. E. (meines Erachtens), d. h. (das heißt), bzgl. (bezüglich), ggf. (gegebenenfalls), u. a. (unter anderem).',
        'Merkmale wissenschaftlicher Texte: vorsichtige Aussagen mit „könnte/dürfte“, Passiv für Objektivität, Nominalstil, formelle Übergänge (darüber hinaus, infolgedessen, demzufolge, gleichwohl), oft kein „ich“.',
        'Aufbau: Formelle Texte haben einen klaren ersten Satz zum Thema, Argumente oder Belege und einen zusammenfassenden Schlusssatz. Aufzählungspunkte sind im Geschäftsdeutsch üblich, in wissenschaftlichen Texten seltener.'
      ],
      structurePatterns: [
        'Sehr geehrte(r) [Anrede + Name], … Mit freundlichen Grüßen',
        'Ich wäre Ihnen dankbar, wenn Sie … könnten.',
        'Wir erlauben uns, Sie darüber zu informieren, dass …',
        'Es ist darauf hinzuweisen, dass … (formelle Passiv-Konstruktion)',
        'Formeller Übergang: Darüber hinaus / Zudem / Infolgedessen + Verb auf Position 2'
      ],
      memoryTips: [
        'Sehr geehrte Damen und Herren — immer, wenn du den Namen nicht kennst.',
        'Ersetze einfache Verben durch formelle: sagen → mitteilen, geben → zur Verfügung stellen.',
        'Formell = länger, passiv, nominal. Informell = kürzer, aktiv, verbal.'
      ],
      commonMistakes: [
        { mistake: 'In formellen E-Mails „Hallo“ oder „Liebe/r“ benutzen.', whyWrong: '„Hallo“ ist informell; „Liebe/r“ nur bei Bekannten und engen Kollegen.', correctForm: 'Sehr geehrte Frau Müller,' },
        { mistake: 'In wissenschaftlichen Texten in der Ich-Form aktiv schreiben.', whyWrong: 'Wissenschaftliches Deutsch vermeidet das „ich“; nimm Passiv oder unpersönliche Formen.', correctForm: 'Es lässt sich zeigen, dass … / Die Analyse zeigt, dass …' },
        { mistake: 'Umgangssprache im formellen Text benutzen.', whyWrong: 'Kurzformen und lockere Ausdrücke gehören nur ins Gespräch.', correctForm: 'Schreib alle Wörter vollständig aus.' }
      ],
      examples: [
        { german: 'Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen', english: 'Die Standard-Anrede und der Standard-Schluss.', breakdown: 'Anrede + Grußformel.' },
        { german: 'Ich wäre Ihnen sehr dankbar, wenn Sie mir die Unterlagen bis Freitag zukommen lassen könnten.', english: 'Höfliche Bitte im Konjunktiv II mit „dankbar“ + wenn-Satz.', breakdown: 'wäre dankbar + könnten.' },
        { german: 'Wir erlauben uns, Sie darüber zu informieren, dass die Frist verlängert wurde.', english: 'Formeller Rahmen: „erlauben“ + „sich“ + zu-Infinitiv. Passiv im dass-Satz.', breakdown: 'sich erlauben + zu-Infinitiv.' },
        { german: 'Es ist zu beachten, dass alle Anträge vollständig ausgefüllt werden müssen.', english: 'Unpersönliches „ist zu“ + dass-Satz.', breakdown: 'ist zu beachten + dass-Satz.' },
        { german: 'Die vorliegenden Ergebnisse legen nahe, dass weitere Untersuchungen erforderlich sind.', english: 'Vorsichtige Aussage; ein unpersönliches Subjekt (die Ergebnisse).', breakdown: 'nahelegen + dass-Satz.' },
        { german: 'Hiermit lege ich Widerspruch gegen den Bescheid vom 12. Mai ein.', english: 'Amtssprache: Verb-Nomen-Verbindung mit formellem „hiermit“.', breakdown: 'Widerspruch einlegen.' },
        { german: 'Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.', english: 'Ein üblicher formeller Schlusssatz.', breakdown: 'zur Verfügung stehen.' },
        { german: 'Ich bitte um eine schriftliche Bestätigung des Eingangs meiner Unterlagen.', english: 'Formeller Nominalstil für offizielle Korrespondenz.', breakdown: 'bitten um + Nominalstil.' }
      ],
      comparisons: [
        { concept: 'Formell oder umgangssprachlich?', explanation: '„Ich sag Ihnen, das ist gut“ (umgangssprachlich) im Vergleich zu „Ich möchte Ihnen mitteilen, dass dies positiv zu bewerten ist“ (formell).' }
      ],
      quickSummary: [
        'Formelle E-Mails: Sehr geehrte(r) + Anrede + Name. Schluss: Mit freundlichen Grüßen.',
        'Formeller Wortschatz: mitteilen, überprüfen, zur Verfügung stellen, in Kenntnis setzen.',
        'Höfliche Bitte: Ich wäre dankbar, wenn Sie … könnten.',
        'Wissenschaftliche Texte: Passiv, Nominalstil, vorsichtige Aussagen (könnte/dürfte), kein „ich“.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist die formelle Entsprechung von „Ich sage Ihnen“?', answer: 'Ich möchte Ihnen mitteilen, dass … oder Ich erlaube mir, Ihnen zu erläutern, dass …', explanation: 'Formelles Deutsch ersetzt einfache Verben durch formelle Ausdrücke.' },
        { question: 'Wie bittest du in einer formellen E-Mail höflich um ein Dokument?', answer: 'Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen zukommen lassen könnten.', explanation: 'Der Konjunktiv II (wäre/könnten) zeigt eine höfliche, indirekte Bitte.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sehr ___ Frau Hoffmann, …', answer: 'geehrte', explanation: '„Sehr geehrte“ (feminin) vor dem Namen einer Frau.' },
        { sentence: 'Mit ___ Grüßen', answer: 'freundlichen', explanation: '„Mit freundlichen Grüßen“ ist die formelle Grußformel.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Ausdruck passt in eine formelle Geschäfts-E-Mail?',
          options: [
            'Hey, ich wollte mal fragen …',
            'Ich erlaube mir, Sie auf Folgendes hinzuweisen …',
            'Also, ich finde das echt wichtig …'
          ],
          correctIndex: 1,
          explanation: '„Ich erlaube mir, Sie darauf hinzuweisen“ ist ein klassischer formeller Anfang.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Schreib eine formelle Bitte: „Könnten Sie uns den Bericht bis nächste Woche schicken?“ (mit „wir“ und „zukommen lassen“)', correctAnswer: 'Wir wären Ihnen dankbar, wenn Sie uns den Bericht bis nächste Woche zukommen lassen könnten.', explanation: 'wären + dankbar + Konjunktiv II (könnten) + „zukommen lassen“ (formell für „schicken“).' }
      ]
    },
    reviewCards: [
      { front: 'Formelle Anrede (Empfänger unbekannt)', back: 'Sehr geehrte Damen und Herren,' },
      { front: 'Formeller Rahmen für eine höfliche Bitte', back: 'Ich/Wir wäre(n) Ihnen dankbar, wenn Sie … könnten.' }
    ],
    relatedTopics: ['b2-nominalization', 'b2-passive-advanced', 'b2-konjunktiv2-advanced']
  }),

  createB2Topic({
    id: 'b2-meaning-differences',
    category: 'Meaning Differences',
    title: 'Verwechselbare Paare und Bedeutungsunterschiede',
    shortDescription: 'Oft verwechselte B2-Wörter unterscheiden: seit/vor/nach, „lassen“, brauchen/müssen, kennen/wissen, liegen/legen.',
    whyItMatters: 'Das sind die hartnäckigsten Fehler bei B2-Lernenden. Wer sie sicher richtig macht, klingt fast wie ein Muttersprachler.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-verb-patterns', 'b1-connector-families'],
    tags: ['confusable pairs', 'meaning differences', 'lassen', 'kennen wissen', 'seit vor'],
    lesson: {
      overview: 'Im Deutschen gibt es viele Paare, die man leicht verwechselt. Sie unterscheiden sich in Bedeutung, Register oder Satzbau. Auf B2 musst du sie sicher trennen.',
      coreRule: 'Bei Unsicherheit: Erkenne zuerst den Unterschied (Vorgang oder Zustand, Ort oder Richtung, bekannte Sache oder bekannte Person, Dauer oder Zeitpunkt), dann wähle das Wort.',
      detailedExplanation: [
        'seit / vor / nach: „seit“ + Dativ = seit (dauert bis jetzt an, im Deutschen mit Präsens); „vor“ + Dativ = vor (ein Punkt in der Vergangenheit); „nach“ + Dativ = nach (die Reihenfolge).',
        '„lassen“: (1) veranlassen = etwas machen lassen (Ich lasse das Paket liefern); (2) erlauben = zulassen (Lass mich das erklären); (3) „sich lassen“ = kann gemacht werden (Das lässt sich lösen); (4) „Lass uns …“ = ein Vorschlag.',
        'kennen / wissen: „kennen“ = eine Person, einen Ort oder eine Sache kennen (Vertrautheit); „wissen“ = eine Tatsache, eine Information, eine Antwort wissen.',
        'liegen/legen, stehen/stellen, sitzen/setzen, hängen (intransitiv)/hängen (transitiv): intransitiv = Zustand/Ort; transitiv = Handlung/Richtung.',
        '„nicht müssen“ / „nicht dürfen“: „nicht müssen“ = keine Pflicht; „nicht dürfen“ = ein Verbot. „brauchen nicht zu“ ist eine gute Alternative für „nicht müssen“.',
        '„als“ / „wie“: „als“ = Vergleich mit Unterschied (mehr als, schneller als); „wie“ = Vergleich mit Gleichheit (genauso schnell wie, so groß wie); „als“ = zeitlich für ein einmaliges Ereignis in der Vergangenheit.',
        '„durch“ / „von“ im Passiv: „durch“ = das Mittel oder die Ursache; „von“ = die handelnde Person. „Das Haus wurde durch Feuer zerstört“ (Ursache) im Vergleich zu „Das Haus wurde von Feuerwehrleuten gerettet“ (handelnde Personen).'
      ],
      structurePatterns: [
        'seit + Zeitangabe (Dativ) + Präsens',
        'vor + Zeitangabe (Dativ) = vor X',
        'kennen + Person/Sache; wissen + dass-Satz oder Frage',
        'nicht müssen / brauchen nicht zu = keine Pflicht; nicht dürfen = Verbot',
        'als = Vergleich mit Unterschied; wie = Vergleich mit Gleichheit'
      ],
      memoryTips: [
        '„seit“ → dauert bis jetzt an (im Deutschen Präsens). „vor“ → in der Vergangenheit, vorbei.',
        '„kennen“ = du kannst es dir vorstellen. „wissen“ = es steckt als Information in deinem Kopf.',
        '„nicht müssen“ und „brauchen nicht zu“ nehmen die Pflicht weg. „nicht dürfen“ schafft ein Verbot.'
      ],
      commonMistakes: [
        { mistake: '„Ich weiß ihn seit drei Jahren“ sagen.', whyWrong: '„wissen“ ist für Tatsachen; für Personen nimmt man „kennen“. Und „seit“ steht mit dem Präsens.', correctForm: 'Ich kenne ihn seit drei Jahren.' },
        { mistake: '„Du darfst das nicht machen“ als „Du musst es nicht machen“ meinen.', whyWrong: '„nicht dürfen“ ist ein Verbot. Keine Pflicht ist „nicht müssen“ oder „brauchen nicht zu“.', correctForm: 'Du musst das nicht machen (= keine Pflicht). Du darfst das nicht machen (= es ist verboten).' },
        { mistake: '„Sie ist schneller als wie ich“ sagen.', whyWrong: '„als“ und „wie“ mischt man beim Vergleich nicht; bei einem Unterschied steht nur „als“.', correctForm: 'Sie ist schneller als ich.' }
      ],
      examples: [
        { german: 'Ich arbeite hier seit drei Jahren.', english: '„seit“ + Dativ + Präsens (im Deutschen kein Perfekt).', breakdown: 'seit + Dativ.' },
        { german: 'Das Gespräch fand vor zwei Wochen statt.', english: '„vor“ + Dativ = vor (ein abgeschlossener Punkt in der Vergangenheit).', breakdown: 'vor + Dativ.' },
        { german: 'Kennen Sie Herrn Schmidt?', english: '„kennen“ = eine Person kennen.', breakdown: 'kennen + Person.' },
        { german: 'Wissen Sie, wann das Büro schließt?', english: '„wissen“ + indirekte Frage = eine Tatsache wissen.', breakdown: 'wissen + indirekte Frage.' },
        { german: 'Du brauchst morgen nicht zu kommen.', english: '„brauchen nicht zu“ = keine Pflicht.', breakdown: 'brauchen nicht zu.' },
        { german: 'Du musst morgen nicht kommen.', english: '„nicht müssen“ nimmt die Pflicht weg.', breakdown: 'nicht müssen (keine Pflicht).' },
        { german: 'Du darfst morgen nicht kommen.', english: '„nicht dürfen“ drückt ein Verbot aus.', breakdown: 'nicht dürfen (Verbot).' },
        { german: 'Er ist genauso kompetent wie seine Kollegin.', english: '„genauso … wie“ = Vergleich mit Gleichheit.', breakdown: 'genauso … wie.' }
      ],
      comparisons: [
        { concept: '„seit“ oder „vor“?', explanation: '„seit“ = eine Dauer, die noch andauert (Präsens). „vor“ = ein Punkt in der Vergangenheit (Perfekt oder Präteritum).' },
        { concept: '„kennen“ oder „wissen“?', explanation: '„kennen“ = Vertrautheit mit Personen/Sachen. „wissen“ = Tatsachen, Antworten, Informationen wissen.' }
      ],
      quickSummary: [
        '„seit“ = dauert an (Präsens). „vor“ = vorbei (Perfekt/Präteritum).',
        '„kennen“ = Person/Ort. „wissen“ = Tatsache/Information.',
        '„nicht müssen“ / „brauchen nicht zu“ = keine Pflicht. „nicht dürfen“ = verboten.',
        '„als“ = Vergleich mit Unterschied. „wie“ = Vergleich mit Gleichheit.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist der Unterschied zwischen Diagnose und Prognose?', answer: 'Die Diagnose betrifft den jetzigen Zustand, die Prognose die Zukunft.', explanation: 'Erst Diagnose, dann Prognose.' },
        { question: 'Was heißt „vergeblich"?', answer: 'Ohne Erfolg.', explanation: 'Nährstoffe sucht man in Fast Food vergeblich.' },
        { question: 'Nenne das Gegenteil von „nützlich".', answer: 'überflüssig — oder schwächer: nebensächlich.', explanation: 'nützlich = brauchbar, überflüssig = nicht nötig.' },
        { question: 'Was ist der Unterschied zwischen „nicht müssen“ und „nicht dürfen“?', answer: '„nicht müssen“ = keine Pflicht. „nicht dürfen“ = verboten / nicht erlaubt.', explanation: '„dürfen“ steht für Erlaubnis und Verbot.' },
        { question: 'Welches Verb nimmst du für eine Tatsache: kennen oder wissen?', answer: 'wissen', explanation: '„wissen“ ist für Informationen, Tatsachen und Antworten. „kennen“ ist für Personen, Orte und Sachen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Umwelt: Wir müssen die Natur besser ___. (schützen/sichern)', answer: 'schützen', explanation: 'Vor Schaden bewahren = schützen.' },
        { sentence: 'Müll: Bei uns wird der Müll konsequent ___. (getrennt/geteilt)', answer: 'getrennt', explanation: 'Müll trennen, nicht teilen.' },
        { sentence: 'Verhalten: Wir müssen unser Verhalten ___. (ändern/tauschen)', answer: 'ändern', explanation: 'Verhalten ändert man.' },
        { sentence: 'Energie: So kann man zu Hause viel Energie ___. (sparen/abnehmen)', answer: 'sparen', explanation: 'Energie sparen — abnehmen heißt Gewicht verlieren.' },
        { sentence: 'Ich ___ ihn seit Jahren. (kennen)', answer: 'kenne', explanation: 'Personen kennt man.' },
        { sentence: 'Ich ___ nicht, wann der Zug fährt. (wissen)', answer: 'weiß', explanation: 'Fakten weiß man.' },
        { sentence: 'Bitte ___ die Flasche in den Kühlschrank. (stellen)', answer: 'stell', explanation: 'Aufrecht hinstellen = stellen.' },
        { sentence: 'Er hat sich sehr für das Projekt ___. (einsetzen)', answer: 'eingesetzt', explanation: 'sich einsetzen für + Akkusativ.' },
        { sentence: 'Gestern haben Tausende gegen die Reform ___. (demonstrieren)', answer: 'demonstriert', explanation: 'demonstrieren gegen + Akkusativ.' },
        { sentence: 'Mach bitte das Licht ___, wenn du gehst. (ausmachen)', answer: 'aus', explanation: 'Trennbares Verb: mach … aus.' },
        { sentence: 'Wir haben uns letztes Jahr ein neues Sofa ___. (anschaffen)', answer: 'angeschafft', explanation: 'sich etwas anschaffen — Perfekt: hat sich … angeschafft.' },
        { sentence: 'Kannst du mir die Zeitung ___? (holen)', answer: 'holen', explanation: 'holen = irgendwohin gehen und mitbringen.' },
        { sentence: 'Definition: stark zunehmen und schnell wachsen = ___', answer: 'boomen', explanation: 'Sharing-Konzepte boomen seit Jahren.' },
        { sentence: 'Definition: auf der ganzen Welt = ___', answer: 'weltweit', explanation: 'Das Konzept wird weltweit praktiziert.' },
        { sentence: 'Definition: für längere Zeit = ___', answer: 'langfristig', explanation: 'Langfristig werden weniger Waren produziert.' },
        { sentence: 'Definition: unterstützen = ___', answer: 'fördern', explanation: 'So soll der kulturelle Austausch gefördert werden.' },
        { sentence: 'Definition: inzwischen = ___', answer: 'mittlerweile', explanation: 'Mittlerweile boomt das Konzept auf der ganzen Welt.' },
        { sentence: 'Definition: ohne Erfolg = ___', answer: 'vergeblich', explanation: 'Vitamine sucht man dort vergeblich.' },
        { sentence: 'Ich studiere hier ___ zwei Semestern.', answer: 'seit', explanation: '„seit“ + Dativ für eine Dauer, die bis jetzt andauert (Präsens).' },
        { sentence: 'Das Projekt begann ___ sechs Monaten.', answer: 'vor', explanation: '„vor“ + Dativ = vor sechs Monaten (ein abgeschlossener Punkt).' }
      ],
      multipleChoice: [
        { question: '„Wir müssen die Umwelt besser ___."', options: ['schützen', 'sichern', 'beide passen'], correctIndex: 0, explanation: 'schützen = vor Schaden bewahren. „sichern" heißt festmachen oder absichern — man sichert eine Leiter, aber man schützt die Umwelt.' },
        { question: '„Wer hat die Dose in den Restmüll geworfen? Wir ___ doch den Müll!"', options: ['trennen', 'teilen', 'beide passen'], correctIndex: 0, explanation: 'Müll trennt man (nach Sorten). „teilen" heißt etwas mit anderen gemeinsam nutzen — ein ganz anderer Vorgang.' },
        { question: '„Wir könnten uns E-Bikes ___."', options: ['anschaffen', 'kaufen', 'beide passen'], correctIndex: 2, explanation: 'Beides geht. „anschaffen" klingt etwas gehobener und betont die Anschaffung als Entscheidung; „kaufen" ist neutral.' },
        { question: '„Das allein reicht nicht — wir müssen auch unser Verhalten ___."', options: ['ändern', 'tauschen', 'beide passen'], correctIndex: 0, explanation: 'Verhalten ändert man. „tauschen" braucht zwei Dinge, die den Platz wechseln — Kleider tauschen, aber nicht Verhalten.' },
        { question: '„Wie können wir zu Hause Energie ___?"', options: ['sparen', 'abnehmen', 'beide passen'], correctIndex: 0, explanation: 'Energie spart man. „abnehmen" heißt Gewicht verlieren — oder etwas entgegennehmen. Nie Energie.' },
        { question: '„Wir könnten alle Geräte ___, wenn wir sie nicht benutzen."', options: ['ausschalten', 'ausmachen', 'beide passen'], correctIndex: 2, explanation: 'Beides ist richtig. „ausmachen" ist umgangssprachlicher, „ausschalten" etwas technischer — im Alltag austauschbar.' },
        { question: '„Toll, wie du dich für den Naturschutz ___."', options: ['engagierst', 'einsetzt', 'beide passen'], correctIndex: 2, explanation: 'Beides geht: sich engagieren für und sich einsetzen für. „einsetzen" klingt etwas aktiver, der Unterschied ist klein.' },
        { question: '„Viele Leute ___ gegen den Klimawandel."', options: ['protestieren', 'demonstrieren', 'beide passen'], correctIndex: 2, explanation: 'Beides passt. „demonstrieren" ist konkret die Straßenaktion, „protestieren" auch allgemein der Widerspruch.' },
        { question: '„Ich ___ ihn schon lange, aber ich ___ nicht, wo er wohnt."', options: ['kenne … weiß', 'weiß … kenne', 'beide passen'], correctIndex: 0, explanation: 'Personen kennt man; Fakten weiß man. Das ist einer der wenigen Fälle, wo wirklich nur eine Lösung geht.' },
        { question: '„___ das Buch bitte auf den Tisch."', options: ['Leg', 'Stell', 'beide passen'], correctIndex: 0, explanation: 'Flach hin: legen. Aufrecht hin: stellen. Ein Buch legt man normalerweise — im Regal stellt man es.' },
        { question: '„Kannst du mir bitte ein Glas Wasser ___?"', options: ['holen', 'bringen', 'beide passen'], correctIndex: 2, explanation: 'Beides ist üblich. „holen" betont den Weg hin, „bringen" den Weg zurück zu dir — im Alltag sagt man beides.' },
        { question: 'etwas genau beobachten und analysieren:', options: ['untersuchen', 'annehmen', 'ersetzen'], correctIndex: 0, explanation: 'untersuchen heißt: systematisch prüfen. „annehmen" ist vermuten, „ersetzen" austauschen.' },
        { question: 'eine Voraussage über die Zukunft:', options: ['die Prognose', 'die Diagnose', 'das Symptom'], correctIndex: 0, explanation: 'Prognose blickt nach vorn, Diagnose stellt den jetzigen Zustand fest.' },
        { question: 'die Feststellung, welche Krankheit jemand hat:', options: ['die Diagnose', 'die Prognose', 'die Therapie'], correctIndex: 0, explanation: 'Die Diagnose kommt zuerst, die Therapie danach.' },
        { question: 'etwas nicht tun oder nicht kaufen:', options: ['verzichten auf', 'verfügen über', 'vertrauen auf'], correctIndex: 0, explanation: 'verzichten auf + Akkusativ. Die anderen beiden klingen ähnlich, bedeuten aber etwas ganz anderes.' },
        { question: 'eine Person, die sich in einem Bereich nicht auskennt:', options: ['der Laie', 'der Zuschauer', 'der Anbieter'], correctIndex: 0, explanation: 'der Laie — Gegenteil: die Fachkraft, der Experte.' },
        { question: 'etwas, das man gut brauchen kann:', options: ['nützlich', 'nebensächlich', 'überflüssig'], correctIndex: 0, explanation: 'nützlich ist positiv; nebensächlich heißt unwichtig, überflüssig sogar zu viel.' },
        { question: 'freiwillig und ohne Bezahlung:', options: ['ehrenamtlich', 'hauptsächlich', 'vergeblich'], correctIndex: 0, explanation: 'ehrenamtlich beschreibt unbezahlte Arbeit. „vergeblich" heißt ohne Erfolg.' },
        { question: 'Welches Wort passt NICHT in die Reihe?', options: ['nützlich', 'praktisch', 'überflüssig'], correctIndex: 2, explanation: 'nützlich und praktisch sind positiv, überflüssig ist das Gegenteil.' },
        {
          question: 'Welcher Satz benutzt „kennen“ und „wissen“ richtig?',
          options: [
            'Ich kenne, dass er krank ist.',
            'Ich kenne diesen Ort nicht.',
            'Wissen Sie diese Stadt?'
          ],
          correctIndex: 1,
          explanation: 'Für einen Ort nimmt man „kennen“: „Ich kenne diesen Ort nicht.“ Für eine Tatsache steht „wissen“ + dass-Satz.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Bilden Sie einen Satz mit dem präziseren Wort.', correctAnswer: 'Die Studie hat den Zusammenhang genau untersucht', explanation: 'Statt „hat sich angeschaut" das präzisere Verb.' },
        { prompt: 'Sag: Du musst nichts mitbringen. (mit „brauchen“)', correctAnswer: 'Du brauchst nichts mitzubringen.', explanation: '„brauchen nicht zu“ = keine Pflicht. Bei „mitbringen“: nichts mitzubringen.' }
      ]
    },
    reviewCards: [
      { front: '„seit“ oder „vor“?', back: '„seit“ = Dauer, die andauert (Präsens). „vor“ = vor X (abgeschlossene Vergangenheit).' },
      { front: '„nicht müssen“ oder „nicht dürfen“?', back: '„nicht müssen“ = keine Pflicht. „nicht dürfen“ = verboten.' }
    ],
    relatedTopics: ['b2-verb-patterns-advanced', 'b2-passive-advanced', 'b2-connector-advanced']
  }),
  createB2Topic({
    id: 'b2-adjective-declension-quantifiers',
    category: 'Adjectives',
    title: 'Adjektivendungen nach Mengenwörtern',
    shortDescription: 'Adjektivendungen nach viele, einige, manche, mehrere, alle, beide und ohne Artikel.',
    whyItMatters: 'B2-Texte haben oft dichte Nomengruppen wie „mehrere wichtige Unterlagen“ oder „alle erforderlichen Nachweise“.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-adjective-endings-all-patterns'],
    tags: ['adjectives', 'declension', 'quantifiers', 'formal German'],
    lesson: {
      overview: 'Auf B2 stehen Adjektivendungen nach Mengenwörtern, bei Komparativen, bei Nomen aus Adjektiven und in formellen Nomengruppen.',
      coreRule: 'Nach vielen Mengenwörtern endet das Adjektiv im Plural auf -e oder -en — je nachdem, ob das Mengenwort wie ein Artikel wirkt.',
      detailedExplanation: [
        'viele, einige, mehrere, manche, wenige wirken oft wie „kein Artikel“ im Plural: viele wichtige Gründe, mehrere fehlende Unterlagen.',
        'alle und beide wirken eher wie der/die/das und führen meistens zur schwachen Endung -en: alle wichtigen Gründe, beide neuen Verträge.',
        'Komparative bekommen vor dem Nomen die normale Endung: ein besserer Vorschlag, die günstigere Lösung.',
        'Nomen aus Adjektiven behalten die Endung und werden groß geschrieben: etwas Wichtiges, die Verantwortlichen, ein Neuer.',
        'Im formellen Schreiben stehen oft mehrere Wörter vor dem Nomen; die letzte Adjektivendung muss trotzdem zur Nomengruppe passen.'
      ],
      structurePatterns: [
        'viele/einige/mehrere/manche + Adjektiv + Nomen im Plural',
        'alle/beide + Adjektiv (-en) + Nomen im Plural',
        'Komparativ + normale Adjektivendung + Nomen',
        'etwas/nichts/viel + Nomen aus Adjektiv',
        'die + Nomen aus Adjektiv im Plural: die Verantwortlichen'
      ],
      memoryTips: [
        'Die Mengenwörter sind nicht gleich: alle und beide sind stärkere Artikel-Signale.',
        'Die Adjektivendung gehört zur Nomengruppe, nicht zur eigenen Sprache.',
        'Großgeschriebene Adjektive können Nomen sein.'
      ],
      commonMistakes: [
        { mistake: '„alle wichtige Dokumente“ sagen.', whyWrong: 'Nach „alle“ endet das Adjektiv im Plural meistens auf -en.', correctForm: 'alle wichtigen Dokumente' },
        { mistake: '„mehrere wichtigen Gründe“ sagen.', whyWrong: '„mehrere“ wirkt im Plural oft wie „kein Artikel“.', correctForm: 'mehrere wichtige Gründe' },
        { mistake: '„etwas wichtig“ sagen.', whyWrong: 'Nach „etwas“ wird das Adjektiv zum Nomen, groß geschrieben und mit -es.', correctForm: 'etwas Wichtiges' }
      ],
      examples: [
        { german: 'Mehrere wichtige Unterlagen fehlen noch.', english: '„mehrere“ + Adjektiv im Plural steht oft mit -e.', breakdown: 'mehrere + -e.' },
        { german: 'Alle erforderlichen Nachweise müssen hochgeladen werden.', english: '„alle“ + Adjektiv im Plural steht meistens mit -en.', breakdown: 'alle + -en.' },
        { german: 'Beide neuen Verträge liegen zur Unterschrift bereit.', english: '„beide“ wirkt wie ein starkes Artikel-Signal.', breakdown: 'beide + -en.' },
        { german: 'Einige offene Fragen sollten vor dem Termin geklärt werden.', english: '„einige“ + Adjektiv im Plural mit -e.', breakdown: 'einige + -e.' },
        { german: 'Manche formalen Fehler führen zu Verzögerungen.', english: '„manche“ + Adjektiv im Plural.', breakdown: 'manche + -en.' },
        { german: 'Wir brauchen eine bessere Lösung für das Problem.', english: 'Ein Komparativ mit der Endung für feminin Akkusativ.', breakdown: 'Komparativ + -e.' },
        { german: 'Nichts Neues wurde besprochen.', english: 'Nomen aus Adjektiv nach „nichts“.', breakdown: 'nichts + Nomen aus Adjektiv.' },
        { german: 'Die Verantwortlichen wurden bereits informiert.', english: 'Nomen aus Adjektiv im Plural.', breakdown: 'die + Nomen aus Adjektiv.' }
      ],
      comparisons: [
        { concept: '„mehrere wichtige“ oder „alle wichtigen“?', explanation: '„mehrere“ wirkt oft wie „kein Artikel“; „alle“ trägt ein klareres Artikel-Signal und führt zur schwachen Endung -en.' }
      ],
      quickSummary: [
        'viele/einige/mehrere/manche: oft die stärkere Endung im Plural.',
        'alle/beide: meistens die schwache Endung -en.',
        'Komparative und Partizipien brauchen weiter eine Adjektivendung.',
        'Nomen aus Adjektiven werden groß geschrieben und dekliniert.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „alle wichtige Dokumente“', answer: 'alle wichtigen Dokumente', explanation: 'Nach „alle“ endet das Adjektiv im Plural meistens auf -en.' },
        { question: 'Korrigiere: „etwas wichtig“', answer: 'etwas Wichtiges', explanation: 'Nach „etwas“ wird das Adjektiv zum Nomen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Mehrere wichtig___ Gründe sprechen dafür.', answer: 'e', explanation: '„mehrere“ + Adjektiv im Plural steht meistens mit -e.' },
        { sentence: 'Alle erforderlich___ Nachweise fehlen noch.', answer: 'en', explanation: '„alle“ führt zur schwachen Endung -en.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['beide neue Verträge', 'beide neuen Verträge', 'beide neuer Verträge'], correctIndex: 1, explanation: '„beide“ + Adjektiv im Plural steht meistens mit -en.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Mehrere wichtige Fragen bleiben offen.', correctAnswer: 'Mehrere wichtige Fragen bleiben offen.', explanation: '„mehrere wichtige Fragen“ mit der Plural-Endung -e.' }
      ]
    },
    reviewCards: [
      { front: 'alle wichtigen Dokumente', back: 'Nach „alle“: Adjektiv im Plural auf -en.' },
      { front: 'etwas Wichtiges', back: 'Nach „etwas“: Nomen aus Adjektiv, groß, mit -es.' }
    ],
    relatedTopics: ['b2-participle-constructions-formal', 'b2-nominalization']
  }),
  createB2Topic({
    id: 'b2-participle-constructions-formal',
    category: 'Participles',
    title: 'Partizipialkonstruktionen im formellen Deutsch',
    shortDescription: 'Verkürzte Relativsätze lesen und bilden, zum Beispiel „die gestern eingereichten Unterlagen“.',
    whyItMatters: 'B2-Texte, Verträge, Nachrichten und Amtsschreiben verdichten Relativsätze oft zu Partizipialphrasen.',
    difficulty: 'hard',
    estimatedMinutes: 34,
    prerequisites: ['b1-participles-as-adjectives', 'b2-adjective-declension-quantifiers'],
    tags: ['participles', 'formal German', 'relative clauses', 'adjectives'],
    lesson: {
      overview: 'Mit Partizipialkonstruktionen kann man viel Information vor das Nomen stellen. Sie ersetzen im formellen Schreiben oft einen Relativsatz.',
      coreRule: 'Stell die Ergänzungen vor das Partizip, das Partizip vor das Nomen — und gib dem Partizip die richtige Adjektivendung.',
      detailedExplanation: [
        'Das Partizip II beschreibt oft eine abgeschlossene Handlung oder einen Zustand: die eingereichten Unterlagen = die Unterlagen, die eingereicht wurden.',
        'Das Partizip I beschreibt oft eine laufende Eigenschaft: steigende Preise = Preise, die steigen.',
        'Erweiterte Partizipialattribute können Zeit, handelnde Person oder eine Präposition vor dem Partizip enthalten.',
        'Sie sind im geschriebenen Deutsch häufig, klingen aber im Gespräch schwer, wenn man sie zu oft benutzt.',
        'Ein guter B2-Lernender erkennt sie und benutzt kurze, klare in formellen Texten.'
      ],
      structurePatterns: [
        'Artikel + Ergänzungen + Partizip II + Endung + Nomen',
        'Artikel + Partizip I + Endung + Nomen',
        'Relativsatz → Partizipialattribut',
        'die Unterlagen, die gestern eingereicht wurden → die gestern eingereichten Unterlagen'
      ],
      memoryTips: [
        'Das Partizip steht vor dem Nomen, nicht dahinter.',
        'Die ganze Phrase wirkt wie ein großes Adjektiv.',
        'Wird die Phrase zu lang, nimm lieber einen Relativsatz.'
      ],
      commonMistakes: [
        { mistake: '„die Unterlagen gestern eingereichten“ sagen.', whyWrong: 'Die Partizipphrase muss vor dem Nomen stehen.', correctForm: 'die gestern eingereichten Unterlagen' },
        { mistake: '„der von mir geschrieben Brief“ sagen.', whyWrong: 'Das Partizip braucht eine Adjektivendung.', correctForm: 'der von mir geschriebene Brief' },
        { mistake: 'Lange Partizipialphrasen im Gespräch benutzen.', whyWrong: 'Außerhalb des formellen Deutsch klingen sie steif.', correctForm: 'Beim Sprechen lieber ein Relativsatz: der Brief, den ich geschrieben habe.' }
      ],
      examples: [
        { german: 'Die gestern eingereichten Unterlagen werden noch geprüft.', english: 'Ein verkürzter Relativsatz vor dem Nomen.', breakdown: 'Zeit + Partizip II + Nomen.' },
        { german: 'Der von mir geschriebene Bericht enthält alle wichtigen Punkte.', english: 'Die handelnde Person steht vor dem Partizip II.', breakdown: 'von mir + Partizip II.' },
        { german: 'Die steigenden Preise belasten viele Haushalte.', english: 'Das Partizip I beschreibt einen laufenden Vorgang.', breakdown: 'Partizip I (laufend).' },
        { german: 'Das bereits bezahlte Ticket kann nicht erstattet werden.', english: 'Ein Partizip-II-Attribut in der formellen Service-Sprache.', breakdown: 'Partizip II + Endung.' },
        { german: 'Die im Vertrag genannten Bedingungen gelten ab sofort.', english: 'Eine Präposition steht vor dem Partizip.', breakdown: 'im Vertrag + Partizip II.' },
        { german: 'Ein gut vorbereiteter Antrag wird schneller bearbeitet.', english: 'Ein kurzes Partizipialattribut, praktischer formeller Stil.', breakdown: 'kurzes Attribut.' },
        { german: 'Die von der Versicherung geforderten Nachweise fehlen noch.', english: 'Eine erweiterte Partizipphrase mit handelnder Person.', breakdown: 'von der Versicherung + Partizip II.' },
        { german: 'Bei zu komplizierten Formulierungen ist ein Relativsatz oft verständlicher.', english: 'Eine Warnung: nicht übertreiben.', breakdown: 'Hinweis gegen zu viel Dichte.' }
      ],
      comparisons: [
        { concept: 'Relativsatz oder Partizipialphrase?', explanation: 'Relativsätze sind im Gespräch klarer; Partizipialphrasen sind im Schreiben kompakt und formell.' }
      ],
      quickSummary: [
        'Partizipialkonstruktionen verdichten einen Relativsatz.',
        'Partizip I = laufend; Partizip II = abgeschlossen oder Ergebnis.',
        'Die Phrase steht vor dem Nomen und bekommt eine Adjektivendung.',
        'Benutze sie mit Maß; Klarheit ist wichtiger als Dichte.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Mach eine Phrase daraus: „die Unterlagen, die gestern eingereicht wurden“', answer: 'die gestern eingereichten Unterlagen', explanation: 'Zeitangabe + Partizip II + Adjektivendung vor dem Nomen.' },
        { question: 'Was bedeutet „steigende Preise“?', answer: 'Preise, die steigen', explanation: 'Das Partizip I beschreibt einen laufenden Vorgang.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der von mir geschrieben___ Bericht liegt vor.', answer: 'e', explanation: 'Maskulin Nominativ nach „der“ → -e.' },
        { sentence: 'Die gestern eingereicht___ Unterlagen fehlen.', answer: 'en', explanation: 'Plural nach „die“ → -en.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['die eingereichten gestern Unterlagen', 'die gestern eingereichten Unterlagen', 'die Unterlagen gestern eingereichten'], correctIndex: 1, explanation: 'Ergänzungen und Partizip stehen vor dem Nomen.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Unterlagen, die das Amt fordert, fehlen. (als Partizipialphrase)', correctAnswer: 'Die vom Amt geforderten Unterlagen fehlen.', explanation: 'vom Amt + Partizip II + -en + Nomen im Plural.' }
      ]
    },
    reviewCards: [
      { front: 'die gestern eingereichten Unterlagen', back: 'Die Unterlagen, die gestern eingereicht wurden.' },
      { front: 'steigende Preise', back: 'Preise, die steigen (Partizip I).' }
    ],
    relatedTopics: ['b2-relative-clauses-advanced', 'b2-formal-german', 'b2-adjective-declension-quantifiers']
  }),
];
