import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart4: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-advanced-relative-clauses',
    category: 'Relative Clauses',
    title: 'Anspruchsvolle Relativsätze',
    shortDescription: 'Komplexe Bezüge, Präpositionen, was/wo/worüber und Bezüge auf einen ganzen Satz elegant benutzen.',
    whyItMatters: 'C1-Texte müssen Wiederholungen vermeiden und den Bezug über lange Sätze hinweg genau halten.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b2-relative-clauses-advanced'],
    tags: ['relative clauses', 'reference', 'cohesion', 'formal German'],
    lesson: {
      overview: 'Anspruchsvolle Relativsätze verbinden komplexe Gedanken. Sie beziehen sich auf Nomen, auf unbestimmte Pronomen, auf Orte, auf abstrakte Themen oder auf einen ganzen vorherigen Satz.',
      coreRule: 'Wähle das Relativwort nach der Art des Bezugs: der/die/das für Nomen, „was“ nach unbestimmten Wörtern oder ganzen Ideen, „wo“ für Orte/Kontext, und Präposition + Pronomen oder wo-Formen für präpositionale Bezüge.',
      detailedExplanation: [
        'Relativsätze mit Präposition sind im formellen Deutsch häufig: die Frage, mit der wir uns beschäftigen.',
        '„was“ bezieht sich auf unbestimmte Bezugswörter wie alles, nichts, etwas, vieles — oder auf einen ganzen vorherigen Gedanken.',
        '„wo“ kann sich auf Orte oder abstrakte Bereiche beziehen; formelle Texte nehmen aber oft „in dem/in der“ oder „in diesem Zusammenhang“.',
        'worüber, wofür, wodurch, womit beziehen sich auf Sachen und Ideen, nicht auf Personen.',
        'Nicht einschränkende Relativsätze fügen eine Zusatzinformation hinzu und stehen zwischen Kommas.'
      ],
      structurePatterns: [
        'Nomen + Komma + Relativpronomen + … + Verb',
        'Präposition + der/die/das/dem/denen + … + Verb',
        'alles/nichts/etwas/vieles + was + … + Verb',
        'ganzer Satz, was + … + Verb',
        'Thema/Idee + worüber/wofür/wodurch + … + Verb'
      ],
      memoryTips: [
        '„was“ steht für ganze Ideen und unbestimmte Bezüge.',
        'Bei Personen: Präposition + Relativpronomen.',
        'wo-Formen sind für Sachen und Ideen.'
      ],
      commonMistakes: [
        {
          mistake: '„worüber“ für eine Person benutzen.',
          whyWrong: 'wo-Formen beziehen sich auf Sachen/Ideen, nicht auf Personen.',
          correctForm: 'Der Kollege, über den wir gesprochen haben, …'
        },
        {
          mistake: 'Nach alles/nichts/etwas „das“ benutzen.',
          whyWrong: 'Diese unbestimmten Bezüge nehmen „was“.',
          correctForm: 'Alles, was wir wissen, …'
        },
        {
          mistake: 'Unklare Ketten von Relativsätzen bilden.',
          whyWrong: 'Zu viele verschachtelte Bezüge überladen den Leser.',
          correctForm: 'Teile den Satz oder wiederhole ein Schlüsselnomen.'
        }
      ],
      examples: [
        { german: 'Die Frage, mit der wir uns heute beschäftigen, betrifft mehrere Abteilungen.', english: 'Präposition + Relativpronomen.', breakdown: 'mit + der.' },
        { german: 'Der Kollege, auf dessen Einschätzung wir uns verlassen haben, war nicht anwesend.', english: 'Relativpronomen im Genitiv: dessen.', breakdown: 'auf + dessen.' },
        { german: 'Alles, was bisher bekannt ist, spricht für eine technische Ursache.', english: '„was“ nach „alles“.', breakdown: 'was (nach alles).' },
        { german: 'Der Vertrag wurde kurzfristig geändert, was zu erheblichen Verzögerungen führte.', english: '„was“ bezieht sich auf den ganzen Satz.', breakdown: 'was (ganzer Satz).' },
        { german: 'Das Thema, worüber gestern diskutiert wurde, bleibt weiterhin umstritten.', english: '„worüber“ für ein abstraktes Thema.', breakdown: 'worüber (Thema).' },
        { german: 'Die Stadt, in der die Studie durchgeführt wurde, weist besondere soziale Strukturen auf.', english: 'Ein Ort mit „in der“.', breakdown: 'in + der (Ort).' },
        { german: 'Wer Verantwortung übernimmt, der muss auch Kritik akzeptieren.', english: 'Ein freier Relativsatz mit „wer … der“.', breakdown: 'wer … der.' },
        { german: 'Es gibt vieles, worüber in der öffentlichen Debatte kaum gesprochen wird.', english: '„vieles“ + „worüber“.', breakdown: 'vieles + worüber.' },
        { german: 'Die Entscheidung, deren Folgen noch nicht absehbar sind, wurde heftig kritisiert.', english: '„deren“ für den femininen Genitiv.', breakdown: 'deren (Genitiv).' }
      ],
      comparisons: [
        { concept: '„was“ oder „das“?', explanation: '„das“ bezieht sich auf ein bestimmtes neutrales Nomen; „was“ auf unbestimmte Wörter oder ganze Ideen.' },
        { concept: '„worüber“ oder „über den“?', explanation: '„worüber“ bezieht sich auf Sachen oder Themen; „über den/die“ auf Personen oder bestimmte Nomen.' }
      ],
      quickSummary: [
        'Anspruchsvolle Relativsätze steuern Bezug und Zusammenhang.',
        '„was“ kann sich auf ganze Ideen beziehen.',
        'wo-Formen sind für Sachen und Abstraktes.',
        'Verschachtle nicht so stark, dass der Bezug unklar wird.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Relativpronomen steht nach „alles“?', answer: 'was', explanation: 'Alles, was …' },
        { question: 'Beziehen sich wo-Formen auf Personen?', answer: 'Nein.', explanation: 'Bei Personen: Präposition + Relativpronomen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Alles, ___ wir wissen, wurde dokumentiert.', answer: 'was', explanation: '„was“ nach „alles“.' },
        { sentence: 'Der Kollege, über ___ wir gesprochen haben, kommt später.', answer: 'den', explanation: 'Bei einer Person: Präposition + Relativpronomen.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Die Frau, worüber wir sprechen', 'Die Frau, über die wir sprechen', 'Die Frau, was wir sprechen'], correctIndex: 1, explanation: 'Bei Personen: Präposition + Relativpronomen.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Entscheidung wurde verschoben. Das hat uns überrascht. (mit „was“ als Bezug auf den ganzen Satz)', correctAnswer: 'Die Entscheidung wurde verschoben, was uns überrascht hat.', explanation: '„was“ bezieht sich auf den ganzen vorherigen Satz.' }
      ]
    },
    reviewCards: [
      { front: 'Alles, das/was …?', back: 'Alles, was …' },
      { front: 'Person + über die/den', back: 'die Person, über die …' }
    ],
    relatedTopics: ['c1-sentence-architecture', 'c1-participle-constructions']
  }),
  createC1Topic({
    id: 'c1-advanced-infinitive-clauses',
    category: 'Infinitive Clauses',
    title: 'Anspruchsvolle Infinitivsätze',
    shortDescription: 'Komplexe zu-Infinitivsätze, um/ohne/anstatt zu, haben/sein zu und drohen/pflegen/scheinen zu.',
    whyItMatters: 'C1-Texte nutzen Infinitivsätze, um Zweck, Auslassung, Gegensatz, Pflicht und Subjekt-/Objektsätze zu verdichten.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-zu-infinitive-expanded', 'b2-verb-patterns-advanced'],
    tags: ['infinitive clauses', 'zu infinitive', 'formal German', 'verb patterns'],
    lesson: {
      overview: 'Anspruchsvolle Infinitivsätze können als Subjekt, Objekt, Zielsatz, Gegensatzsatz und formelle Modalstruktur dienen.',
      coreRule: 'Nimm den zu-Infinitivsatz, wenn das Subjekt gleich ist oder die Struktur einen Infinitiv verlangt; nimm einen ganzen Nebensatz, wenn die Subjekte verschieden sind oder es sonst mehrdeutig würde.',
      detailedExplanation: [
        '„um … zu“ drückt einen Zweck bei gleichem Subjekt aus; „damit“ ist sicherer, wenn die Subjekte verschieden sind.',
        '„ohne … zu“ und „anstatt … zu“ verlangen meistens dasselbe Subjekt; verschiedene Subjekte brauchen „ohne dass“ oder „anstatt dass“.',
        '„haben/sein + zu“ + Infinitiv drückt im formellen Stil Pflicht oder Möglichkeit aus.',
        'scheinen zu, drohen zu, pflegen zu und versuchen zu bilden anspruchsvolle Verbmuster.',
        'Infinitivsätze kann man mit „es“ ausklammern: Es ist wichtig, die Frist einzuhalten.'
      ],
      structurePatterns: [
        'Es ist + Adjektiv, … zu + Infinitiv',
        'um … zu + Infinitiv',
        'ohne/anstatt … zu + Infinitiv',
        'haben + zu + Infinitiv',
        'sein + zu + Infinitiv',
        'scheinen/drohen/pflegen + zu + Infinitiv'
      ],
      memoryTips: [
        'Gleiches Subjekt spricht für den zu-Infinitiv.',
        'Verschiedene Subjekte brauchen damit/ohne dass/anstatt dass.',
        '„sein + zu“ klingt formell und passivartig.'
      ],
      commonMistakes: [
        {
          mistake: '„um … zu“ bei verschiedenen Subjekten benutzen.',
          whyWrong: '„um … zu“ verlangt normalerweise dasselbe Subjekt.',
          correctForm: 'Ich erkläre es, damit alle es verstehen.'
        },
        {
          mistake: 'Nach „versuchen“ oder „scheinen“ das „zu“ weglassen.',
          whyWrong: 'Diese Verben verlangen den zu-Infinitiv.',
          correctForm: 'Er versucht, die Frist einzuhalten.'
        },
        {
          mistake: '„sein + zu“ als einfache Ortsangabe missverstehen.',
          whyWrong: 'In der formellen Grammatik heißt es oft: muss/kann gemacht werden.',
          correctForm: 'Die Rechnung ist zu bezahlen.'
        }
      ],
      examples: [
        { german: 'Es ist notwendig, die Frist unbedingt einzuhalten.', english: 'Ein Infinitivsatz als ausgeklammertes Subjekt.', breakdown: 'es + zu-Satz.' },
        { german: 'Die Universität plant, das Verfahren im kommenden Semester zu ändern.', english: 'Ein Objekt-Infinitivsatz nach „planen“.', breakdown: 'planen + zu-Satz.' },
        { german: 'Um Missverständnisse zu vermeiden, sollten alle Schritte dokumentiert werden.', english: 'Ein Zielsatz mit gleichem (mitgedachtem) Subjekt.', breakdown: 'um … zu (Ziel).' },
        { german: 'Er unterschrieb den Vertrag, ohne ihn vorher gründlich gelesen zu haben.', english: '„ohne … zu“ mit einem Infinitiv Perfekt.', breakdown: 'ohne … zu (Perfekt).' },
        { german: 'Anstatt die Kritik zu ignorieren, sollte die Leitung transparent reagieren.', english: 'Ein Gegensatz-Infinitivsatz.', breakdown: 'anstatt … zu (Gegensatz).' },
        { german: 'Die Rechnung ist innerhalb von vierzehn Tagen zu begleichen.', english: '„sein + zu“ als formelle Pflicht.', breakdown: 'sein + zu (Pflicht).' },
        { german: 'Die Bewerber haben die Nachweise vollständig einzureichen.', english: '„haben + zu“ als formelle Pflicht.', breakdown: 'haben + zu (Pflicht).' },
        { german: 'Die Situation droht sich weiter zu verschärfen.', english: '„drohen zu“ + Infinitiv.', breakdown: 'drohen zu.' },
        { german: 'Er scheint die Tragweite der Entscheidung unterschätzt zu haben.', english: '„scheinen“ + Infinitiv Perfekt.', breakdown: 'scheinen + Infinitiv Perfekt.' }
      ],
      comparisons: [
        { concept: '„um … zu“ oder „damit“?', explanation: '„um … zu“ verlangt dasselbe Subjekt; „damit“ erlaubt ein anderes Subjekt.' },
        { concept: '„sein + zu“ oder „müssen“?', explanation: '„sein + zu“ ist formell/passivartig; „müssen“ ist direkt und häufig.' }
      ],
      quickSummary: [
        'zu-Infinitive verdichten Handlungen und Ziele.',
        'Bei um/ohne/anstatt zu zählt das gleiche Subjekt.',
        '„haben/sein + zu“ sind formelle Modalstrukturen.',
        'Komplexe Infinitive können Perfektformen enthalten.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welcher Konnektor bei verschiedenen Subjekten: „um … zu“ oder „damit“?', answer: 'damit', explanation: '„damit“ erlaubt einen ganzen Satz mit eigenem Subjekt.' },
        { question: 'Was bedeutet „Die Rechnung ist zu bezahlen“?', answer: 'Die Rechnung muss bezahlt werden.', explanation: '„sein + zu“ drückt eine formelle Pflicht aus.' }
      ],
      fillInTheBlank: [
        { sentence: 'Er versucht, die Frist ___. (einhalten)', answer: 'einzuhalten', explanation: '„versuchen“ nimmt den zu-Infinitiv; bei „einhalten“ steht das „zu“ in der Mitte.' },
        { sentence: 'Die Situation droht sich zu ___.', answer: 'verschärfen', explanation: '„drohen zu“ + Infinitiv.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist bei verschiedenen Subjekten richtig?', options: ['Ich spreche langsam, um Sie mich verstehen.', 'Ich spreche langsam, damit Sie mich verstehen.', 'Ich spreche langsam, zu Sie verstehen.'], correctIndex: 1, explanation: 'Verschiedene Subjekte verlangen „damit“.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag formell: Man muss die Unterlagen vollständig einreichen. (mit „sein + zu“)', correctAnswer: 'Die Unterlagen sind vollständig einzureichen.', explanation: '„sein + zu“ + Infinitiv im formellen Stil.' }
      ]
    },
    reviewCards: [
      { front: 'Ziel bei gleichem Subjekt', back: 'um … zu' },
      { front: 'Formelle Pflicht', back: 'sein/haben + zu + Infinitiv' }
    ],
    relatedTopics: ['c1-passive-advanced', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-advanced-prepositions',
    category: 'Prepositions',
    title: 'Präpositionen und formelle Präpositionalphrasen',
    shortDescription: 'Genitivpräpositionen und formelle Phrasen wie „im Hinblick auf“, „im Rahmen“ und „unter Berücksichtigung“.',
    whyItMatters: 'Formelles C1-Deutsch stützt sich stark auf Präpositionalphrasen — für Grund, Umfang, Bezug, Einschränkung und Kontext.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-prepositions-advanced', 'c1-nominal-style'],
    tags: ['prepositions', 'genitive', 'formal German', 'nominalization'],
    lesson: {
      overview: 'Anspruchsvolle Präpositionen schaffen kompakte formelle Beziehungen: angesichts der Lage, im Hinblick auf die Kosten, unter Berücksichtigung der Daten.',
      coreRule: 'Lerne die formellen Präpositionen und ihren Fall als feste Einheit — und entscheide dann, ob eine einfachere gesprochene Variante klarer wäre.',
      detailedExplanation: [
        'Genitivpräpositionen: aufgrund, infolge, zugunsten, zulasten, angesichts, hinsichtlich, bezüglich, mittels, seitens, während und trotz.',
        'Formelle Phrasen: im Hinblick auf, in Bezug auf, im Rahmen, im Zuge, unter Berücksichtigung und vor dem Hintergrund.',
        'Viele formelle Präpositionalphrasen verbinden sich mit einer Nominalisierung und verdichten so ganze Nebensätze.',
        'Das gesprochene Deutsch wählt oft einfachere Varianten: wegen, bei, über, zu, wenn, weil.',
        'C1-Kontrolle heißt: Du kennst die formelle Option UND die klarere Alltagsoption.'
      ],
      structurePatterns: [
        'aufgrund/infolge/angesichts + Genitiv',
        'zugunsten/zulasten + Genitiv',
        'hinsichtlich/bezüglich + Genitiv',
        'im Hinblick auf + Akkusativ',
        'in Bezug auf + Akkusativ',
        'unter Berücksichtigung + Genitiv',
        'vor dem Hintergrund + Genitiv'
      ],
      memoryTips: [
        'Genitivpräpositionen klingen oft geschrieben.',
        '„im Hinblick auf“ und „in Bezug auf“ stehen nach „auf“ mit dem Akkusativ.',
        'Häufe nicht zu viele formelle Phrasen in einem Satz.'
      ],
      commonMistakes: [
        {
          mistake: 'Nach „aufgrund“ im formellen Text den Dativ benutzen.',
          whyWrong: '„aufgrund“ verlangt den Genitiv.',
          correctForm: 'aufgrund der aktuellen Daten'
        },
        {
          mistake: '„im Hinblick auf“ mit dem Dativ mischen.',
          whyWrong: 'In dieser festen Phrase steht „auf“ mit dem Akkusativ.',
          correctForm: 'im Hinblick auf den Zeitplan'
        },
        {
          mistake: 'Formelle Präpositionalphrasen in lockeren Nachrichten benutzen.',
          whyWrong: 'Sie klingen steif oder unnatürlich.',
          correctForm: 'Nimm im Alltag wegen/bei/zu, wenn es passt.'
        }
      ],
      examples: [
        { german: 'Angesichts der aktuellen Lage erscheint eine Verschiebung sinnvoll.', english: '„angesichts“ + Genitiv.', breakdown: 'angesichts + Genitiv.' },
        { german: 'Infolge der Verzögerungen musste der Zeitplan angepasst werden.', english: '„infolge“ + Genitiv.', breakdown: 'infolge + Genitiv.' },
        { german: 'Zugunsten kleiner Betriebe wurde eine Übergangsregelung eingeführt.', english: '„zugunsten“ + Genitiv.', breakdown: 'zugunsten + Genitiv.' },
        { german: 'Zulasten der Qualität sollte nicht an Personal gespart werden.', english: '„zulasten“ + Genitiv.', breakdown: 'zulasten + Genitiv.' },
        { german: 'Hinsichtlich der Kosten bestehen weiterhin erhebliche Unsicherheiten.', english: '„hinsichtlich“ + Genitiv.', breakdown: 'hinsichtlich + Genitiv.' },
        { german: 'Im Hinblick auf den Zeitplan müssen Prioritäten gesetzt werden.', english: '„im Hinblick auf“ + Akkusativ.', breakdown: 'im Hinblick auf + Akkusativ.' },
        { german: 'Im Rahmen des Projekts wurden mehrere Interviews durchgeführt.', english: '„im Rahmen“ + Genitiv.', breakdown: 'im Rahmen + Genitiv.' },
        { german: 'Unter Berücksichtigung der neuen Daten wurde die Prognose angepasst.', english: 'Eine formelle nominale Präpositionalstruktur.', breakdown: 'unter Berücksichtigung + Genitiv.' },
        { german: 'Vor dem Hintergrund steigender Kosten ist die Entscheidung nachvollziehbar.', english: 'Eine formelle Kontext-Phrase.', breakdown: 'vor dem Hintergrund + Genitiv.' }
      ],
      comparisons: [
        { concept: '„aufgrund“ oder „wegen“?', explanation: 'Beide nennen einen Grund; „aufgrund“ ist formeller und steht klar mit dem Genitiv.' },
        { concept: '„in Bezug auf“ oder „über“?', explanation: '„in Bezug auf“ ist formell und bezugsorientiert; „über“ ist einfacher und oft gesprochen.' }
      ],
      quickSummary: [
        'Anspruchsvolle Präpositionen verdichten logische Beziehungen.',
        'Viele formelle Präpositionen stehen mit dem Genitiv.',
        'Feste Phrasen haben feste Fall-Muster.',
        'Nimm formelle Phrasen, wenn die Textsorte sie verlangt.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welchen Fall verlangt „aufgrund“?', answer: 'den Genitiv', explanation: 'aufgrund der Daten.' },
        { question: 'Welchen Fall verlangt „im Hinblick auf“?', answer: 'den Akkusativ', explanation: '„auf“ regiert in dieser Phrase den Akkusativ.' }
      ],
      fillInTheBlank: [
        { sentence: 'Aufgrund ___ Ergebnisse wurde der Plan geändert. (die Ergebnisse)', answer: 'der', explanation: 'Der Genitiv-Artikel im Plural ist „der“.' },
        { sentence: 'Im Hinblick ___ den Zeitplan müssen wir priorisieren.', answer: 'auf', explanation: 'Feste Phrase: im Hinblick auf.' }
      ],
      multipleChoice: [
        { question: 'Welche Phrase ist formell und richtig?', options: ['wegen dem Daten', 'aufgrund der Daten', 'aufgrund den Daten'], correctIndex: 1, explanation: '„aufgrund“ + Genitiv Plural „der Daten“.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Man hat die Ergebnisse berücksichtigt und die Prognose geändert. (mit „unter Berücksichtigung“)', correctAnswer: 'Unter Berücksichtigung der Ergebnisse wurde die Prognose geändert.', explanation: '„unter Berücksichtigung“ + Genitiv.' }
      ]
    },
    reviewCards: [
      { front: 'Angesichts der Lage', back: 'angesichts + Genitiv' },
      { front: 'Im Hinblick auf den Zeitplan', back: 'im Hinblick auf + Akkusativ' }
    ],
    relatedTopics: ['c1-nominal-style', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-verb-noun-collocations',
    category: 'Collocations',
    title: 'Nomen-Verb-Verbindungen',
    shortDescription: 'Wichtige C1-Verbindungen wie „Maßnahmen ergreifen“, „Stellung nehmen“ und „in Anspruch nehmen“.',
    whyItMatters: 'Flüssiges Deutsch lebt von festen Verbindungen. Sie klingen oft muttersprachlicher als eine wörtliche Übersetzung des Verbs.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b2-verb-patterns-advanced'],
    tags: ['collocations', 'formal German', 'vocabulary grammar', 'style'],
    lesson: {
      overview: 'Nomen-Verb-Verbindungen sind feste oder halbfeste Kombinationen mit formeller Bedeutung: eine Entscheidung treffen, Kritik üben, Einfluss nehmen auf.',
      coreRule: 'Lerne diese Verbindungen als Einheit — mit Artikel, Fall, Präposition und Register.',
      detailedExplanation: [
        'Viele formelle Handlungen nutzen ein „leichtes“ Verb plus Nomen: eine Entscheidung treffen, Maßnahmen ergreifen, Kritik üben.',
        'Manche Verbindungen enthalten eine Präposition: Einfluss nehmen auf, Rücksicht nehmen auf, Stellung nehmen zu.',
        'Die Verbindung entscheidet oft über das Register. „einen Antrag stellen“ ist normales formelles Deutsch; „einen Antrag machen“ klingt falsch.',
        'Das Nomen trägt oft die Hauptbedeutung, das Verb liefert Grammatik und Zeit.',
        'C1-Schreiber variieren die Verbindungen, um Wiederholungen zu vermeiden und genauer zu sein.'
      ],
      structurePatterns: [
        'eine Entscheidung treffen',
        'Maßnahmen ergreifen',
        'Verantwortung übernehmen',
        'Kritik üben an + Dativ',
        'Einfluss nehmen auf + Akkusativ',
        'Stellung nehmen zu + Dativ',
        'in Anspruch nehmen + Akkusativ'
      ],
      memoryTips: [
        'Übersetze „machen“ und „nehmen“ nicht wörtlich.',
        'Merk dir die Präposition zusammen mit der Verbindung.',
        'Das Nomen bestimmt oft das Register.'
      ],
      commonMistakes: [
        {
          mistake: '„einen Antrag machen“ sagen.',
          whyWrong: 'Die natürliche Verbindung ist „einen Antrag stellen“.',
          correctForm: 'einen Antrag stellen'
        },
        {
          mistake: '„Einfluss machen auf“ sagen.',
          whyWrong: 'Der feste Ausdruck ist „Einfluss nehmen auf“.',
          correctForm: 'Einfluss auf die Entscheidung nehmen'
        },
        {
          mistake: '„Stellung nehmen über“ sagen.',
          whyWrong: 'Die feste Präposition ist „zu“ + Dativ.',
          correctForm: 'zu dem Vorschlag Stellung nehmen'
        }
      ],
      examples: [
        { german: 'Die Kommission trifft nächste Woche eine endgültige Entscheidung.', english: '„eine Entscheidung treffen“.', breakdown: 'eine Entscheidung treffen.' },
        { german: 'Angesichts der Lage müssen sofort Maßnahmen ergriffen werden.', english: '„Maßnahmen ergreifen“ im Passiv.', breakdown: 'Maßnahmen ergreifen.' },
        { german: 'Die Leitung übernimmt die Verantwortung für die Verzögerung.', english: '„Verantwortung übernehmen“.', breakdown: 'Verantwortung übernehmen.' },
        { german: 'Mehrere Verbände übten Kritik an der neuen Regelung.', english: '„Kritik üben an“ + Dativ.', breakdown: 'Kritik üben an + Dativ.' },
        { german: 'Die Entscheidung nimmt erheblichen Einfluss auf kleinere Betriebe.', english: '„Einfluss nehmen auf“ + Akkusativ.', breakdown: 'Einfluss nehmen auf + Akkusativ.' },
        { german: 'Bitte nehmen Sie zu dem Vorschlag schriftlich Stellung.', english: '„Stellung nehmen zu“ + Dativ.', breakdown: 'Stellung nehmen zu + Dativ.' },
        { german: 'Viele Studierende nehmen die Beratung der Universität in Anspruch.', english: '„in Anspruch nehmen“.', breakdown: 'in Anspruch nehmen.' },
        { german: 'Bei der Planung sollte Rücksicht auf familiäre Verpflichtungen genommen werden.', english: '„Rücksicht nehmen auf“ im Passiv.', breakdown: 'Rücksicht nehmen auf.' },
        { german: 'Die Ergebnisse spielen in der weiteren Diskussion eine zentrale Rolle.', english: '„eine Rolle spielen“.', breakdown: 'eine Rolle spielen.' }
      ],
      comparisons: [
        { concept: '„Antrag stellen“ oder „Antrag machen“?', explanation: '„stellen“ ist die natürliche formelle Verbindung; „machen“ klingt wörtlich übersetzt.' },
        { concept: '„Kritik üben“ oder „kritisieren“?', explanation: 'Beide heißen „kritisieren“; „Kritik üben“ ist formeller und nomenbasiert.' }
      ],
      quickSummary: [
        'Feste Verbindungen sind Grammatik-Wortschatz-Einheiten.',
        'Lerne Artikel, Verb, Präposition und Fall zusammen.',
        'Sie sind für natürliches formelles Deutsch wichtig.',
        'Vermeide wörtliche Übersetzungen aus der eigenen Sprache.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Verb gehört zu „eine Entscheidung"?', answer: 'treffen.', explanation: 'Nie „machen".' },
        { question: 'Welches Verb gehört zu „einen Vortrag"?', answer: 'halten.', explanation: 'Einen Vortrag halten, eine Rede halten.' },
        { question: 'Welches Verb gehört zu „Maßnahmen"?', answer: 'ergreifen.', explanation: 'Maßnahmen ergreifen — gehobene Verwaltungssprache.' },
        { question: 'Warum lohnt sich der Aufwand, diese Paare zu lernen?', answer: 'Weil sie der deutlichste Schritt von korrektem zu natürlichem Deutsch sind.', explanation: 'Sie fallen sofort auf — in beide Richtungen.' },
        { question: 'Sagt man „einen Antrag machen“ oder „einen Antrag stellen“?', answer: 'einen Antrag stellen', explanation: 'Das ist die natürliche Verbindung.' },
        { question: 'Welche Präposition folgt auf „Stellung nehmen“?', answer: 'zu + Dativ', explanation: 'zu dem Vorschlag Stellung nehmen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Fest: Das Gesetz tritt am 1. Januar in ___. (Kraft)', answer: 'Kraft', explanation: 'in Kraft treten.' },
        { sentence: 'Fest: Ich möchte das Problem zur ___ bringen. (Sprache)', answer: 'Sprache', explanation: 'etwas zur Sprache bringen.' },
        { sentence: 'Fest: Nehmen Sie bitte ___ auf die anderen Gäste. (Rücksicht)', answer: 'Rücksicht', explanation: 'Rücksicht nehmen auf + Akkusativ.' },
        { sentence: 'Fest: Der Preis spielt dabei keine ___. (Rolle)', answer: 'Rolle', explanation: 'eine Rolle spielen.' },
        { sentence: 'Fest: Wir sollten diesem Punkt mehr ___ schenken. (Beachtung)', answer: 'Beachtung', explanation: 'Beachtung schenken.' },
        { sentence: 'Fest: Sie hat die ___ für den Fehler übernommen. (Verantwortung)', answer: 'Verantwortung', explanation: 'Verantwortung übernehmen.' },
        { sentence: 'Fest: Die Behörde hat entsprechende ___ ergriffen. (Maßnahmen)', answer: 'Maßnahmen', explanation: 'Maßnahmen ergreifen.' },
        { sentence: 'Fest: Gegen den Bescheid hat er ___ eingelegt. (Widerspruch)', answer: 'Widerspruch', explanation: 'Widerspruch einlegen.' },
        { sentence: 'Fest: Auf diese Zahlung haben nur Versicherte ___. (Anspruch)', answer: 'Anspruch', explanation: 'Anspruch haben auf + Akkusativ.' },
        { sentence: 'Fest: Der Ausschuss hat eine Entscheidung ___. (fällen)', answer: 'gefällt', explanation: 'eine Entscheidung fällen — Partizip: gefällt.' },
        { sentence: 'Fest: An dem Verfahren wurde scharfe Kritik ___. (üben)', answer: 'geübt', explanation: 'Kritik üben an + Dativ, Passiv: wurde Kritik geübt.' },
        { sentence: 'Fest: Den Antrag müssen Sie bis Freitag ___. (einreichen)', answer: 'einreichen', explanation: 'einen Antrag einreichen.' },
        { sentence: 'Wir müssen bald eine Entscheidung ___.', answer: 'treffen', explanation: 'eine Entscheidung treffen, nicht machen.' },
        { sentence: 'Ich möchte einen Termin ___.', answer: 'vereinbaren', explanation: 'einen Termin vereinbaren klingt natürlicher als „machen".' },
        { sentence: 'Nächste Woche ___ ich die Prüfung ab.', answer: 'lege', explanation: 'eine Prüfung ablegen.' },
        { sentence: 'Der Verein ___ die Ausrüstung zur Verfügung.', answer: 'stellt', explanation: 'zur Verfügung stellen.' },
        { sentence: 'In kurzer Zeit hat sie große Fortschritte ___.', answer: 'erzielt', explanation: 'Fortschritte erzielen.' },
        { sentence: 'Bitte ___ Sie Rücksicht auf die Nachbarn.', answer: 'nehmen', explanation: 'Rücksicht nehmen auf + Akkusativ.' },
        { sentence: 'Die Kommission ___ eine Entscheidung.', answer: 'trifft', explanation: '„eine Entscheidung treffen“.' },
        { sentence: 'Wir nehmen die Beratung in ___ .', answer: 'Anspruch', explanation: '„in Anspruch nehmen“.' }
      ],
      multipleChoice: [
        { question: '„Der Vorstand muss noch eine Entscheidung ___."', options: ['treffen', 'fällen', 'beide passen'], correctIndex: 2, explanation: 'Beides ist korrekt: eine Entscheidung treffen und eine Entscheidung fällen. „fällen" klingt förmlicher, oft in Gerichts- oder Gremienkontexten.' },
        { question: '„Der Bericht ___ deutliche Kritik an dem Verfahren."', options: ['übt', 'äußert', 'beide passen'], correctIndex: 2, explanation: 'Beides geht: Kritik üben an + Dativ und Kritik äußern. „üben" ist etwas gehobener.' },
        { question: '„Die Regierung will schnell Maßnahmen ___."', options: ['ergreifen', 'treffen', 'beide passen'], correctIndex: 2, explanation: 'Maßnahmen ergreifen und Maßnahmen treffen sind beide üblich. „machen" wäre falsch.' },
        { question: '„Für die Verzögerung müssen wir die Verantwortung ___."', options: ['übernehmen', 'tragen', 'beide passen'], correctIndex: 2, explanation: 'Beides existiert, mit Nuance: übernehmen ist der Moment, in dem man sie annimmt; tragen der Zustand danach.' },
        { question: '„Sie hat den Antrag gestern ___."', options: ['gestellt', 'eingereicht', 'beide passen'], correctIndex: 2, explanation: 'einen Antrag stellen und einen Antrag einreichen sind beide richtig. „einreichen" betont die Abgabe der Unterlagen.' },
        { question: '„Das neue Gesetz ___ im Januar in Kraft."', options: ['tritt', 'kommt', 'beide passen'], correctIndex: 0, explanation: 'Die feste Verbindung heißt in Kraft treten. „kommen" passt hier nicht.' },
        { question: '„Ich möchte das Thema kurz zur Sprache ___."', options: ['bringen', 'stellen', 'beide passen'], correctIndex: 0, explanation: 'Die Wendung ist etwas zur Sprache bringen — feststehend, nicht austauschbar.' },
        { question: '„Bitte ___ Sie Rücksicht auf die Nachbarn."', options: ['nehmen', 'geben', 'beide passen'], correctIndex: 0, explanation: 'Rücksicht nimmt man — auf + Akkusativ.' },
        { question: '„Auf diese Leistung ___ nur Versicherte Anspruch."', options: ['haben', 'erheben', 'beide passen'], correctIndex: 0, explanation: 'Anspruch haben auf = berechtigt sein. Anspruch erheben = eine Forderung stellen — das ist etwas anderes.' },
        { question: '„Der Preis ___ bei dieser Entscheidung kaum eine Rolle."', options: ['spielt', 'macht', 'beide passen'], correctIndex: 0, explanation: 'eine Rolle spielen ist fest. „machen" geht hier nicht.' },
        { question: '„Wir sollten dem Punkt mehr Beachtung ___."', options: ['schenken', 'geben', 'beide passen'], correctIndex: 0, explanation: 'Beachtung schenken ist die idiomatische Verbindung — wie auch Aufmerksamkeit schenken.' },
        { question: 'Verständlich, aber nicht idiomatisch: „Wir müssen eine Entscheidung machen."', options: ['treffen', 'stellen', 'halten'], correctIndex: 0, explanation: 'Eine Entscheidung trifft man. „machen" ist verständlich, markiert den Satz aber sofort als Lernerdeutsch.' },
        { question: '„Darf ich eine Frage ___?"', options: ['stellen', 'machen', 'geben'], correctIndex: 0, explanation: 'Eine Frage stellt man — nie „machen".' },
        { question: '„Sie ___ morgen einen Vortrag über Ernährung."', options: ['hält', 'macht', 'gibt'], correctIndex: 0, explanation: 'Einen Vortrag hält man.' },
        { question: '„Dabei habe ich einen schweren Fehler ___."', options: ['begangen', 'gemacht', 'getroffen'], correctIndex: 0, explanation: '„einen Fehler machen" ist umgangssprachlich möglich, „begehen" ist die gehobene und in Texten erwartete Form.' },
        { question: '„Die Stadt hat Maßnahmen gegen den Lärm ___."', options: ['ergriffen', 'gemacht', 'genommen'], correctIndex: 0, explanation: 'Maßnahmen ergreift man.' },
        { question: '„Die Klinik ___ die Untersuchung morgen ___."', options: ['führt … durch', 'macht … fertig', 'stellt … auf'], correctIndex: 0, explanation: 'Eine Untersuchung führt man durch.' },
        { question: '„Damit ___ jeder einen Beitrag zum Umweltschutz."', options: ['leistet', 'macht', 'gibt'], correctIndex: 0, explanation: 'Einen Beitrag leistet man.' },
        { question: 'Warum ist „machen" hier ein Problem?', options: ['Weil Deutsch für die meisten dieser Nomen ein eigenes Verb hat.', 'Weil „machen" grammatisch falsch ist.', 'Weil „machen" nur mit Akkusativ geht.'], correctIndex: 0, explanation: '„machen" ist selten falsch, aber fast immer unpräzise — und genau daran erkennt man Lernerdeutsch.' },
        { question: 'Welche Verbindung ist richtig?', options: ['Einfluss machen auf', 'Einfluss nehmen auf', 'Einfluss tun auf'], correctIndex: 1, explanation: 'Der feste Ausdruck ist „Einfluss nehmen auf“.' }
      ],
      sentenceBuild: [
        { prompt: 'Ersetzen Sie „machen" durch das passende Verb.', correctAnswer: 'Wir müssen heute eine Entscheidung treffen', explanation: 'Eine Entscheidung trifft man.' },
        { prompt: 'Sag: Mehrere Verbände kritisierten die Regelung. (mit „Kritik üben an“)', correctAnswer: 'Mehrere Verbände übten Kritik an der Regelung.', explanation: '„Kritik üben an“ + Dativ.' }
      ]
    },
    reviewCards: [
      { front: 'einen Antrag …', back: 'einen Antrag stellen' },
      { front: 'sich zu etwas äußern', back: 'Stellung nehmen zu + Dativ' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-meaning-differences',
    category: 'Meaning Differences',
    title: 'Feine Bedeutungsunterschiede',
    shortDescription: 'Anspruchsvolle Fast-Synonyme unterscheiden: anscheinend/scheinbar, offenbar/offensichtlich, dennoch/trotzdem/jedoch.',
    whyItMatters: 'Auf C1 verändern kleine Wortwahlen die Sicherheit, das Register, die Haltung und die Logik.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-meaning-differences'],
    tags: ['nuance', 'meaning', 'register', 'precision'],
    lesson: {
      overview: 'C1-Genauigkeit hängt oft davon ab, zwischen Wörtern zu wählen, die in der Übersetzung gleich sind, aber sich in Haltung, Beleg oder Register unterscheiden.',
      coreRule: 'Frag vor der Wahl eines Fast-Synonyms, welche Bedeutung es trägt: Beleg, Anschein, Sicherheit, Gegensatz, Einschränkung, Formalität oder Bewertung.',
      detailedExplanation: [
        '„anscheinend“ heißt: dem Anschein nach, aufgrund von Hinweisen; „scheinbar“ kann heißen: nur dem Schein nach, vielleicht nicht wirklich.',
        '„offenbar“ deutet an: etwas ist an den Anzeichen erkennbar; „offensichtlich“ ist stärker und näher an „ganz klar“.',
        '„dadurch“ deutet auf Mittel/Ursache; „damit“ kann je nach Kontext Mittel, Zweck oder Bezug meinen.',
        '„während“ kann „gleichzeitig“ oder „wohingegen“ heißen; „wohingegen“ markiert klar einen Gegensatz.',
        '„lediglich“ ist formeller und einschränkender als „nur“; „insbesondere“ ist in formellen Beispielen genauer als „besonders“.'
      ],
      structurePatterns: [
        'anscheinend/offenbar + Verb auf Position 2 oder im Mittelfeld',
        'scheinbar = dem Schein nach, vielleicht nicht wirklich',
        'dadurch, dass + Satz',
        'während/wohingegen + Gegensatzsatz',
        'lediglich + gezielte Einschränkung',
        'insbesondere + hervorgehobenes Beispiel/Gruppe'
      ],
      memoryTips: [
        '„scheinbar“ kann einen falschen Anschein andeuten.',
        '„offensichtlich“ ist stärker als „offenbar“.',
        '„lediglich“ klingt formeller als „nur“.'
      ],
      commonMistakes: [
        {
          mistake: '„scheinbar“ benutzen, wenn du einfach „dem Anschein nach“ meinst.',
          whyWrong: '„scheinbar“ kann andeuten, dass der Anschein falsch ist.',
          correctForm: 'Anscheinend gab es ein Missverständnis.'
        },
        {
          mistake: '„während“ für einen Gegensatz benutzen, wenn die Zeit-Bedeutung mehrdeutig ist.',
          whyWrong: '„während“ kann „gleichzeitig“ heißen; „wohingegen“ ist für den Gegensatz klarer.',
          correctForm: 'Das erste Modell ist günstig, wohingegen das zweite flexibler ist.'
        },
        {
          mistake: '„endlich“ benutzen, wenn du in einer neutralen Reihe „schließlich“ meinst.',
          whyWrong: '„endlich“ trägt Erleichterung oder Ungeduld; „schließlich“ ist oft das neutrale „zuletzt“ im Argument.',
          correctForm: 'Schließlich ist zu berücksichtigen, dass …'
        }
      ],
      examples: [
        { german: 'Anscheinend gab es bei der Übermittlung der Daten ein Problem.', english: 'Ein neutrales „dem Anschein nach“, auf Hinweisen beruhend.', breakdown: 'anscheinend (neutral).' },
        { german: 'Die scheinbar einfache Lösung erwies sich als problematisch.', english: '„scheinbar“ deutet an: der Anschein täuscht vielleicht.', breakdown: 'scheinbar (falscher Anschein).' },
        { german: 'Offenbar wurde die Frist mehrfach verlängert.', english: 'Ein Schluss aus den vorhandenen Anzeichen.', breakdown: 'offenbar (Schluss).' },
        { german: 'Offensichtlich besteht hier weiterer Klärungsbedarf.', english: 'Eine stärkere Sicherheit.', breakdown: 'offensichtlich (stark).' },
        { german: 'Dadurch, dass die Daten anonymisiert wurden, konnten sie sicher ausgewertet werden.', english: '„dadurch, dass“ nennt Mittel/Ursache.', breakdown: 'dadurch, dass (Mittel).' },
        { german: 'Das erste Modell ist kostengünstig, wohingegen das zweite mehr Flexibilität bietet.', english: 'Ein klarer Gegensatz.', breakdown: 'wohingegen (Gegensatz).' },
        { german: 'Es wurden lediglich kleinere Änderungen vorgenommen.', english: 'Eine formelle Einschränkung.', breakdown: 'lediglich (Einschränkung).' },
        { german: 'Insbesondere kleinere Betriebe sind von der Regelung betroffen.', english: 'Eine formelle Hervorhebung.', breakdown: 'insbesondere (Hervorhebung).' },
        { german: 'Schließlich muss auch die langfristige Wirkung berücksichtigt werden.', english: 'Ein letzter Punkt im Argument, keine Erleichterung.', breakdown: 'schließlich (Argument).' }
      ],
      comparisons: [
        { concept: '„anscheinend“ oder „scheinbar“?', explanation: '„anscheinend“ ist ein neutraler Anschein mit Beleg; „scheinbar“ kann einen falschen Anschein andeuten.' },
        { concept: '„offenbar“ oder „offensichtlich“?', explanation: '„offensichtlich“ ist stärker und klarer als „offenbar“.' },
        { concept: '„nur“ oder „lediglich“?', explanation: '„lediglich“ ist formeller und oft einschränkender.' }
      ],
      quickSummary: [
        'Fast-Synonyme unterscheiden sich in Sicherheit, Haltung und Register.',
        '„scheinbar“ kann „nur dem Schein nach“ heißen.',
        '„wohingegen“ ist für den Gegensatz klarer als „während“.',
        'C1-Genauigkeit entsteht aus kleinen Entscheidungen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Nenne drei Alternativen zu „sagen".', answer: 'äußern, betonen, mitteilen — je nach Absicht.', explanation: 'Auch: erwähnen, behaupten, ergänzen.' },
        { question: 'Was ersetzt „sehr viele" in einem Wort?', answer: 'zahlreiche.', explanation: 'Zahlreiche Studien belegen das.' },
        { question: 'Welches Verb ist formeller als „bekommen"?', answer: 'erhalten.', explanation: 'Sie erhalten in Kürze eine Bestätigung.' },
        { question: 'Wann benutzt man „behaupten"?', answer: 'Wenn man andeuten will, dass der Beleg fehlt.', explanation: 'Die Werbung behauptet, das Mittel wirke sofort.' },
        { question: 'Welches Wort kann einen falschen Anschein andeuten: anscheinend oder scheinbar?', answer: 'scheinbar', explanation: 'Es kann „nur dem Schein nach“ heißen.' },
        { question: 'Was ist formeller: nur oder lediglich?', answer: 'lediglich', explanation: 'Es ist ein formelles Einschränkungswort.' }
      ],
      fillInTheBlank: [
        { sentence: 'Feiner Unterschied: Man ___ einen Unfall, indem man rechtzeitig bremst. (verhindern)', answer: 'verhindert', explanation: 'Aktiv aufhalten = verhindern.' },
        { sentence: 'Auf der Reise haben wir viel Schönes ___. (erleben)', answer: 'erlebt', explanation: 'selbst durchmachen = erleben.' },
        { sentence: 'Ich habe gestern ___, dass der Kurs ausfällt. (erfahren)', answer: 'erfahren', explanation: 'Information bekommen = erfahren.' },
        { sentence: 'Der Verein ___ junge Sportlerinnen mit Stipendien. (fördern)', answer: 'fördert', explanation: 'unterstützen = fördern.' },
        { sentence: 'Die Gewerkschaft ___ höhere Löhne. (fordern)', answer: 'fordert', explanation: 'verlangen = fordern.' },
        { sentence: 'Ein Kühlschrank ___ auch nachts Strom. (verbrauchen)', answer: 'verbraucht', explanation: 'Strom wird verbraucht, nicht benutzt.' },
        { sentence: 'Diese Ausnahme ___ nur für Kinder unter sechs. (gelten)', answer: 'gilt', explanation: 'in Kraft sein für = gelten.' },
        { sentence: 'Der Vorschlag hat mich wirklich ___. (beeindrucken)', answer: 'beeindruckt', explanation: 'Eindruck machen = beeindrucken.' },
        { sentence: 'Werbung soll unser Kaufverhalten ___. (beeinflussen)', answer: 'beeinflussen', explanation: 'Verhalten verändern = beeinflussen.' },
        { sentence: 'Die Änderung ___ alle Mieterinnen und Mieter. (betreffen)', answer: 'betrifft', explanation: 'angehen = betreffen.' },
        { sentence: 'Er hat das Angebot höflich ___. (ablehnen)', answer: 'abgelehnt', explanation: 'nicht annehmen = ablehnen.' },
        { sentence: 'Sie ___ sehr zufrieden mit dem Ergebnis. (wirken)', answer: 'wirkt', explanation: 'Eindruck auf andere = wirken.' },
        { sentence: 'Dazu möchte ich noch etwas ___. (= hinzufügen)', answer: 'ergänzen', explanation: 'ergänzen und hinzufügen sind beide möglich.' },
        { sentence: 'Das Essen war ___. (= sehr gut)', answer: 'hervorragend', explanation: 'hervorragend, ausgezeichnet — beide ersetzen „sehr gut".' },
        { sentence: 'Ihre Argumente waren ___. (= sie haben überzeugt)', answer: 'überzeugend', explanation: 'überzeugend statt „sehr gut" bei Argumenten.' },
        { sentence: 'Sie ___ in Kürze eine Bestätigung. (formeller als „bekommen")', answer: 'erhalten', explanation: 'erhalten ist die Schriftform von bekommen.' },
        { sentence: '___ Sie die Grafik genau. (statt: sehen Sie)', answer: 'Betrachten', explanation: 'betrachten heißt: aufmerksam ansehen.' },
        { sentence: 'Lärm wird sehr unterschiedlich ___. (= empfunden)', answer: 'wahrgenommen', explanation: 'wahrnehmen ist das präzise Verb für sinnliche Eindrücke.' },
        { sentence: 'Die ___ einfache Lösung erwies sich als schwierig. (der Anschein täuschte)', answer: 'scheinbar', explanation: 'Der Anschein war falsch.' },
        { sentence: '___ kleinere Betriebe sind betroffen. (vor allem)', answer: 'Insbesondere', explanation: '„insbesondere“ hebt eine bestimmte Gruppe hervor.' }
      ],
      multipleChoice: [
        { question: '„Mit dieser Maßnahme wollen wir Unfälle ___."', options: ['verhindern', 'vermeiden', 'beide passen'], correctIndex: 2, explanation: 'Beides geht, mit einem feinen Unterschied: verhindern heißt aktiv aufhalten, vermeiden eher: gar nicht erst entstehen lassen.' },
        { question: '„Der Bericht hat mich sehr ___."', options: ['beeindruckt', 'beeinflusst', 'beide passen'], correctIndex: 0, explanation: 'beeindrucken = Eindruck machen. beeinflussen = das Verhalten oder die Meinung verändern. Hier geht es um den Eindruck.' },
        { question: '„Auf der Reise haben wir viel ___."', options: ['erlebt', 'erfahren', 'beide passen'], correctIndex: 0, explanation: 'erleben = selbst durchmachen. erfahren = herausfinden, Information bekommen. Auf einer Reise erlebt man etwas.' },
        { question: '„Ich habe erst gestern ___, dass sie umgezogen ist."', options: ['erfahren', 'erlebt', 'beide passen'], correctIndex: 0, explanation: 'Hier geht es um Information, also erfahren.' },
        { question: '„Die Firma ___ jetzt eine höhere Beteiligung."', options: ['fordert', 'fördert', 'beide passen'], correctIndex: 0, explanation: 'fordern = verlangen. fördern = unterstützen. Ein Buchstabe, gegenteilige Richtung.' },
        { question: '„Das Gerät ___ sehr wenig Strom."', options: ['verbraucht', 'benutzt', 'beide passen'], correctIndex: 0, explanation: 'verbrauchen = aufbrauchen, bis nichts mehr da ist. benutzen = einsetzen. Strom wird verbraucht.' },
        { question: '„Sie ___ müde, obwohl sie gut geschlafen hat."', options: ['wirkt', 'scheint', 'beide passen'], correctIndex: 2, explanation: 'Beides ist möglich. „wirken" beschreibt den Eindruck auf andere, „scheinen" die Vermutung des Sprechers.' },
        { question: '„Diese Regelung ___ auch für Studierende."', options: ['gilt', 'zählt', 'beide passen'], correctIndex: 0, explanation: 'gelten = in Kraft sein, sich auf jemanden beziehen. zählen = mitgerechnet werden.' },
        { question: '„Was ___ dieses Wort auf Deutsch?"', options: ['bedeutet', 'heißt', 'beide passen'], correctIndex: 2, explanation: 'Beides ist üblich. „heißen" ist etwas alltäglicher, „bedeuten" etwas formeller — bei Wörtern sind sie austauschbar.' },
        { question: '„Die neuen Regeln ___ vor allem kleine Betriebe."', options: ['betreffen', 'betreiben', 'beide passen'], correctIndex: 0, explanation: 'betreffen = angehen, sich auswirken auf. betreiben = führen, unterhalten (ein Geschäft betreiben).' },
        { question: '„Er hat die Stelle ___, weil das Gehalt zu niedrig war."', options: ['abgelehnt', 'verweigert', 'beide passen'], correctIndex: 0, explanation: 'ablehnen = nicht annehmen (ein Angebot). verweigern = etwas Verlangtes nicht tun — das ist schärfer.' },
        { question: 'Gehobener als „Sie sagte deutliche Kritik":', options: ['Sie äußerte deutliche Kritik.', 'Sie machte deutliche Kritik.', 'Sie gab deutliche Kritik.'], correctIndex: 0, explanation: 'Kritik äußert man — oder übt man an etwas.' },
        { question: '„Die Ärztin ___, wie wichtig Bewegung ist."', options: ['betonte', 'sagte', 'erzählte'], correctIndex: 0, explanation: 'betonen hebt einen Punkt hervor; „sagen" ist neutral und schwächer.' },
        { question: '„Wir ___ Ihnen das Ergebnis schriftlich mit."', options: ['teilen', 'sagen', 'geben'], correctIndex: 0, explanation: 'mitteilen ist die formelle Variante für offizielle Schreiben.' },
        { question: 'Statt „sehr wichtig" im schriftlichen Deutsch:', options: ['äußerst wichtig', 'viel wichtig', 'ganz wichtig'], correctIndex: 0, explanation: '„äußerst" ist die schriftsprachliche Steigerung von „sehr".' },
        { question: 'Statt „sehr viele Studien":', options: ['zahlreiche Studien', 'viele viele Studien', 'große Studien'], correctIndex: 0, explanation: '„zahlreich" ersetzt „sehr viele" in einem Wort.' },
        { question: '„Die Kosten sind ___ gestiegen." (= stark, deutlich)', options: ['erheblich', 'sehr viel', 'groß'], correctIndex: 0, explanation: 'erheblich ist das schriftsprachliche Wort für eine deutliche Zunahme.' },
        { question: 'Was ist der Unterschied zwischen „behaupten" und „sagen"?', options: ['„behaupten" signalisiert, dass der Beleg fehlt.', '„behaupten" ist nur höflicher.', 'Es gibt keinen Unterschied.'], correctIndex: 0, explanation: 'Wer etwas behauptet, hat es nicht bewiesen — das Wort ist nie neutral.' },
        { question: '„Bitte ___ Sie sich zum Ausgang." (formelle Durchsage)', options: ['begeben', 'gehen', 'laufen'], correctIndex: 0, explanation: 'sich begeben ist die formelle Variante für Durchsagen und Schilder.' },
        { question: 'Welcher Konnektor bedeutet klar „wohingegen“?', options: ['während', 'wohingegen', 'endlich'], correctIndex: 1, explanation: '„wohingegen“ markiert klar einen Gegensatz.' }
      ],
      sentenceBuild: [
        { prompt: 'Formulieren Sie den Satz schriftsprachlich.', correctAnswer: 'Die Kosten sind erheblich gestiegen', explanation: 'Statt „sehr viel mehr geworden" ein präzises Adverb plus Verb.' },
        { prompt: 'Sag: Dem Anschein nach gab es ein Missverständnis. (mit „anscheinend“)', correctAnswer: 'Anscheinend gab es ein Missverständnis.', explanation: '„anscheinend“ ist ein neutraler Anschein mit Beleg.' }
      ]
    },
    reviewCards: [
      { front: '„anscheinend“ oder „scheinbar“?', back: 'anscheinend = dem Anschein nach; scheinbar = nur dem Schein nach, vielleicht nicht wirklich' },
      { front: '„schließlich“ oder „endlich“?', back: 'schließlich = zuletzt (im Argument); endlich = endlich, mit Erleichterung/Ungeduld' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-advanced-connectors-cohesion']
  }),
  createC1Topic({
    id: 'c1-register-style-control',
    category: 'Register & Style',
    title: 'Register und Stil steuern',
    shortDescription: 'Zwischen gesprochenem, neutralem, formellem, amtlichem, wissenschaftlichem und diplomatischem Deutsch wechseln.',
    whyItMatters: 'C1-Sprache muss zur Situation passen. Ein grammatisch richtiger Satz kann trotzdem zu direkt, zu steif oder zu vage klingen.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-b2-c1-bridge', 'c1-formal-written-german'],
    tags: ['register', 'style', 'politeness', 'academic German'],
    lesson: {
      overview: 'Register-Kontrolle heißt: Grammatik und Wortschatz zur sozialen Situation, zur Textsorte und zur Beziehung der Sprecher passend wählen.',
      coreRule: 'Passe Grammatikdichte, Direktheit, Höflichkeit und Wortschatz an den Kontext an: gesprochen, neutral, formell, amtlich, wissenschaftlich oder diplomatisch.',
      detailedExplanation: [
        'Das gesprochene Deutsch bevorzugt kürzere Sätze, Aktivverben und direkte Konnektoren.',
        'Das formelle Deutsch nutzt höfliche Bitten, Passiv, Nominalisierung und genaue Bezugs-Ausdrücke.',
        'Das wissenschaftliche Deutsch nutzt vorsichtige Aussagen, Quellenangaben und eine gegliederte Argumentation.',
        'Das amtliche Deutsch nutzt feste Formeln und Passiv-/Nominalstil, kann aber unnötig undurchsichtig werden.',
        'Diplomatische Kritik mildert den Widerspruch ab und hält die Botschaft trotzdem klar.'
      ],
      structurePatterns: [
        'Gesprochen: Ich finde, das passt nicht ganz.',
        'Formell: Aus unserer Sicht besteht hier noch Klärungsbedarf.',
        'Diplomatisch: Es wäre hilfreich, wenn …',
        'Wissenschaftlich: Man könnte argumentieren, dass …',
        'Amtlich: Der Antrag ist vollständig einzureichen.'
      ],
      memoryTips: [
        'Richtig ist nicht immer passend.',
        'Je formeller der Kontext, desto indirekter wird die Bitte oft.',
        'Der C1-Stil ist flexibel, nicht immer formell.'
      ],
      commonMistakes: [
        {
          mistake: 'In einer lockeren Situation formell klingen.',
          whyWrong: 'Das schafft Distanz oder klingt künstlich.',
          correctForm: 'Im Gespräch kürzere Aktivsätze nehmen.'
        },
        {
          mistake: 'In formellen Beschwerden zu direkt sein.',
          whyWrong: 'Direktheit kann unhöflich oder unprofessionell klingen.',
          correctForm: 'Ich wäre Ihnen dankbar, wenn Sie den Vorgang erneut prüfen könnten.'
        },
        {
          mistake: 'So vorsichtig formulieren, dass die Aussage verschwindet.',
          whyWrong: 'Diplomatie soll die Klarheit nicht wegnehmen.',
          correctForm: 'Aus unserer Sicht ist eine erneute Prüfung erforderlich.'
        }
      ],
      examples: [
        { german: 'Das passt für mich leider nicht.', english: 'Gesprochen: natürlich, direkt, höflich genug.', breakdown: 'gesprochener Stil.' },
        { german: 'Der vorgeschlagene Termin ist für mich leider nicht möglich.', english: 'Formell: eine formellere Nomengruppe.', breakdown: 'formeller Stil.' },
        { german: 'Aus unserer Sicht wäre eine Anpassung des Zeitplans sinnvoll.', english: 'Diplomatisch: eine sanfte Empfehlung.', breakdown: 'diplomatischer Stil.' },
        { german: 'Die Ergebnisse deuten darauf hin, dass weitere Faktoren berücksichtigt werden müssen.', english: 'Wissenschaftlich: eine vorsichtige, belegbasierte Aussage.', breakdown: 'wissenschaftlicher Stil.' },
        { german: 'Die Unterlagen sind vollständig und fristgerecht einzureichen.', english: 'Amtlich: „sein + zu“ als formelle Pflicht.', breakdown: 'amtlicher Stil.' },
        { german: 'Wir brauchen noch ein paar Informationen.', english: 'Neutral: ein einfacher Aktivstil.', breakdown: 'neutraler Stil.' },
        { german: 'Zur abschließenden Bearbeitung benötigen wir weitere Angaben.', english: 'Formell: nominaler und formeller Wortschatz.', breakdown: 'formeller Stil.' },
        { german: 'Zu direkt: „Sie haben das falsch gemacht.“ Besser: „Hier scheint ein Missverständnis vorzuliegen.“', english: 'Diplomatische Abmilderung.', breakdown: 'diplomatische Abmilderung.' },
        { german: 'Diese Entwicklung könnte langfristig zu höheren Kosten führen.', english: 'Vorsichtig: „könnte“ mildert die Vorhersage ab.', breakdown: 'könnte (vorsichtig).' }
      ],
      comparisons: [
        { concept: 'Formell oder steif?', explanation: 'Formell ist passend und klar; steif ist unnötig schwer.' },
        { concept: 'Diplomatisch oder vage?', explanation: 'Diplomatisch mildert den Ton ab; vage versteckt die Botschaft.' },
        { concept: 'Wissenschaftlich oder amtlich?', explanation: 'Wissenschaftlich argumentiert aus Belegen; amtlich folgt oft Verwaltungsformeln.' }
      ],
      quickSummary: [
        'C1-Stil heißt: die Sprache dem Kontext anpassen.',
        'Formelle Kontexte brauchen oft Indirektheit und Struktur.',
        'Gesprochene Kontexte brauchen Klarheit und einen natürlichen Rhythmus.',
        'Guter Stil ist flexibel, genau und lesbar.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist die Gefahr, überall formelles Deutsch zu benutzen?', answer: 'Es kann steif oder künstlich klingen.', explanation: 'Das Register muss zum Kontext passen.' },
        { question: 'Wie milderst du Kritik formell ab?', answer: 'Mit Ausdrücken wie „Aus unserer Sicht …“ oder „Es wäre hilfreich, wenn …“.', explanation: 'Sie halten die Botschaft klar, aber weniger hart.' }
      ],
      fillInTheBlank: [
        { sentence: 'Aus unserer Sicht ___ eine Anpassung sinnvoll.', answer: 'wäre', explanation: 'Der Konjunktiv II mildert die Empfehlung ab.' },
        { sentence: 'Hier scheint ein Missverständnis ___ .', answer: 'vorzuliegen', explanation: 'Feste diplomatische Wendung: scheint … vorzuliegen.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist am diplomatischsten?', options: ['Sie liegen falsch.', 'Das ist Unsinn.', 'Hier scheint ein Missverständnis vorzuliegen.'], correctIndex: 2, explanation: 'Er mildert die Kritik ab und hält die Bedeutung.' }
      ],
      sentenceBuild: [
        { prompt: 'Formuliere formell: Wir brauchen mehr Informationen. (mit „benötigen“)', correctAnswer: 'Zur abschließenden Bearbeitung benötigen wir weitere Angaben.', explanation: 'Eine formelle Wendung mit nominalem Zweck.' }
      ]
    },
    reviewCards: [
      { front: 'Diplomatische Kritik', back: 'Hier scheint ein Missverständnis vorzuliegen.' },
      { front: 'Formell: mehr Informationen', back: 'Wir benötigen weitere Angaben.' }
    ],
    relatedTopics: ['c1-formal-written-german', 'c1-meaning-differences', 'c1-verb-noun-collocations']
  })
];
