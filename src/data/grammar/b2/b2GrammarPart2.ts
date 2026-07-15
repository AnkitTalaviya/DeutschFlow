import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart2: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-konjunktiv2-advanced',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II — anspruchsvolle Verwendung',
    shortDescription: 'Konjunktiv II für hypothetische Argumente, Distanz, vorsichtige Aussagen und komplexe Bedingungen.',
    whyItMatters: 'Auf B2 ist der Konjunktiv II mehr als nur eine höfliche Bitte. Er ist der Modus für hypothetisches Denken, diplomatische Rede und wissenschaftliches Schreiben.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-konjunktiv2-basics', 'b2-subordinate-clause-types'],
    tags: ['Konjunktiv II', 'hypothetical', 'academic', 'formal', 'conditionals'],
    lesson: {
      overview: 'Der B2-Konjunktiv II geht weit über „Ich würde gern …“ hinaus. Du brauchst ihn für irreale Vergleiche, vorsichtige Aussagen in der Wissenschaft, formelle Bitten, Distanz in der indirekten Rede und komplexe Bedingungsketten.',
      coreRule: 'Nimm den Konjunktiv II immer dann, wenn du zeigen willst: Die Situation ist hypothetisch, irreal, distanziert oder abgemildert. Du bildest ihn aus dem Präteritum-Stamm + Endungen oder mit „würde“ + Infinitiv.',
      detailedExplanation: [
        'Direkte Konjunktiv-II-Formen häufiger Verben (auswendig lernen): hätte, wäre, könnte, müsste, dürfte, sollte, wollte, wüsste, gäbe, käme, ginge, bliebe, stünde, läge, hieße, ließe.',
        '„würde“ + Infinitiv: bevorzugt bei regelmäßigen Verben und in der gesprochenen Sprache. Man nimmt es, wenn die Konjunktiv-II-Form gleich wie das Präteritum aussieht: „er würde kaufen“ (weil „er kaufte“ mehrdeutig ist).',
        'Konjunktiv II der Vergangenheit (hätte/wäre + Partizip II): drückt irreale Bedingungen in der Vergangenheit und Bedauern aus. „Wenn er rechtzeitig gekommen wäre, hätten wir begonnen.“',
        'Irreale Vergleiche mit „als ob“ / „als wenn“ + Konjunktiv II: „Er tut so, als ob er alles wüsste“ (Verb am Ende nach „als ob“); „Er tut so, als wüsste er alles“ (Verb auf Position 2 nach „als“ ohne „ob“).',
        'Vorsichtige Aussagen: könnte, dürfte, möchte, würde + vielleicht/möglicherweise, um eine Behauptung abzumildern. „Diese Ergebnisse könnten darauf hinweisen, dass …“',
        'Doppelte Konjunktiv-II-Kette: „Wenn ich Zeit gehabt hätte, wäre ich früher gekommen“ — beide Sätze stehen im Konjunktiv II der Vergangenheit.',
        'Konjunktiv II in der indirekten Rede ist die formelle Alternative zum Konjunktiv I. Wenn Konjunktiv I und Indikativ gleich aussehen, nimmst du den Konjunktiv II. „Er sagte, er käme morgen“ (käme, weil „komme“ mehrdeutig ist).'
      ],
      structurePatterns: [
        'Wenn + Konjunktiv II, Konjunktiv II (irreale Gegenwart)',
        'Wenn + hätte/wäre + Partizip II, hätte/wäre + Partizip II (irreale Vergangenheit)',
        'Als ob + Konjunktiv II + Verb am Ende',
        'Als + Konjunktiv II + Verb auf Position 2 (ohne „ob“)',
        'Verb + möglicherweise + Konjunktiv II (vorsichtige Aussage)',
        'Er sagte, er + Konjunktiv II (Distanz in der indirekten Rede)'
      ],
      memoryTips: [
        '„als ob“ → Verb am Ende; „als“ allein → Verb auf Position 2. Beide brauchen den Konjunktiv II.',
        'Bei vorsichtigen Aussagen: „dürfte“ ist stärker als „könnte“.',
        'Konjunktiv II der Vergangenheit = hätte/wäre + Partizip II. Ob „hätte“ oder „wäre“, entscheidet das normale Perfekt-Hilfsverb des Verbs.'
      ],
      commonMistakes: [
        { mistake: '„als ob“ mit dem Indikativ statt mit dem Konjunktiv II benutzen.', whyWrong: '„als ob“ braucht immer den Konjunktiv II — es zeigt einen irrealen Vergleich.', correctForm: 'Er tut so, als ob er alles wüsste.' },
        { mistake: '„würde“ + Partizip II für den Konjunktiv II der Vergangenheit benutzen.', whyWrong: 'Die Vergangenheit bildet man mit hätte oder wäre + Partizip II, nicht mit „würde“.', correctForm: 'Wenn er früher gekommen wäre, hätten wir begonnen.' },
        { mistake: 'In der indirekten Rede den Konjunktiv II vergessen, wenn der Konjunktiv I mehrdeutig ist.', whyWrong: 'Wenn der Konjunktiv I wie der Indikativ aussieht, zeigt der Konjunktiv II die indirekte Rede.', correctForm: 'Sie sagten, sie kämen morgen. (nicht: sie kommen)' }
      ],
      examples: [
        { german: 'Wenn ich mehr Zeit hätte, würde ich öfter reisen.', english: 'Irreale Gegenwart: hätte (Konjunktiv II), würde + Infinitiv.', breakdown: 'hätte + würde.' },
        { german: 'Wenn wir früher angefangen hätten, wären wir jetzt fertig.', english: 'Irreale Vergangenheit: hätten + angefangen, wären (+ fertig).', breakdown: 'hätten + wären.' },
        { german: 'Er verhält sich so, als ob er der Chef wäre.', english: '„als ob“ + Konjunktiv II „wäre“ + Verb am Ende.', breakdown: 'als ob + Verb am Ende.' },
        { german: 'Er verhält sich, als wäre er der Chef.', english: '„als“ ohne „ob“ + Konjunktiv II auf Position 2.', breakdown: 'als + Verb auf Position 2.' },
        { german: 'Diese Befunde könnten auf einen Zusammenhang hinweisen.', english: '„könnten“ als vorsichtige Aussage — Konjunktiv II von „können“.', breakdown: 'könnten (vorsichtig).' },
        { german: 'Er erklärte, er hätte die Unterlagen bereits abgeschickt.', english: 'Konjunktiv II „hätte“ in der indirekten Rede (Distanz zur behaupteten Vergangenheit).', breakdown: 'hätte (indirekte Rede).' },
        { german: 'Ich wünschte, die Entscheidung wäre früher getroffen worden.', english: 'Ein Wunsch über die irreale Vergangenheit: wäre + Partizip II + worden.', breakdown: 'wäre + Partizip II + worden.' },
        { german: 'Das dürfte in der Praxis schwer umzusetzen sein.', english: '„dürfte“ mildert eine wahrscheinliche Einschätzung ab.', breakdown: 'dürfte (Wahrscheinlichkeit).' }
      ],
      comparisons: [
        { concept: '„als ob“ (Verb am Ende) oder „als“ (Verb auf Position 2)?', explanation: 'Beide heißen „als ob“; „als ob“ braucht das Verb am Ende; „als“ allein lässt das Verb auf Position 2 stehen.' },
        { concept: 'Konjunktiv I oder Konjunktiv II in der indirekten Rede?', explanation: 'Der Konjunktiv I ist der Standard; den Konjunktiv II nimmst du, wenn der Konjunktiv I gleich wie der Indikativ aussieht.' }
      ],
      quickSummary: [
        '„als ob“ → Konjunktiv II + Verb am Ende. „als“ → Konjunktiv II + Verb auf Position 2.',
        'Irreale Vergangenheit: hätte/wäre + Partizip II in beiden Sätzen.',
        'Vorsichtige Aussagen: könnte, dürfte, möchte mildern eine Behauptung ab.',
        'Nimm in der indirekten Rede den Konjunktiv II, wenn der Konjunktiv I mehrdeutig ist.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie drückt man eine irreale Bedingung in der Vergangenheit aus?', answer: 'hätte oder wäre + Partizip II — im wenn-Satz und im Hauptsatz.', explanation: 'Das ist der Konjunktiv II der Vergangenheit — er beschreibt, was nicht passiert ist.' },
        { question: 'Welche Wortstellung folgt auf „als ob“?', answer: 'Das Verb steht am Ende (Nebensatzstellung).', explanation: '„als ob“ ist ein Nebensatz-Konnektor; „als“ allein lässt das Verb auf Position 2.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wenn er pünktlich ___ (kommen), hätten wir rechtzeitig begonnen.', answer: 'gekommen wäre', explanation: 'Irreale Vergangenheit: wäre + Partizip II im wenn-Satz.' },
        { sentence: 'Sie tut so, als ___ sie die Antwort (wissen).', answer: 'ob sie die Antwort wüsste', explanation: '„als ob“ + Konjunktiv II „wüsste“ + Verb am Ende.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz benutzt den Konjunktiv II richtig für eine vorsichtige Aussage?',
          options: [
            'Diese Ergebnisse weisen auf einen Fehler hin.',
            'Diese Ergebnisse könnten auf einen Fehler hinweisen.',
            'Diese Ergebnisse hätten auf einen Fehler hingewiesen.'
          ],
          correctIndex: 1,
          explanation: '„könnten“ + Infinitiv = Konjunktiv II der Gegenwart für eine vorsichtige Aussage.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Wir haben das nicht gewusst. Sonst hätten wir anders entschieden. (irreal, Vergangenheit)', correctAnswer: 'Wenn wir das gewusst hätten, hätten wir anders entschieden.', explanation: 'Irreale Vergangenheit: hätten + gewusst im wenn-Satz; hätten + entschieden im Hauptsatz.' }
      ]
    },
    reviewCards: [
      { front: '„als ob“ oder „als“ (Konjunktiv II)', back: '„als ob“ → Verb am Ende. „als“ allein → Verb auf Position 2. Beide brauchen den Konjunktiv II.' },
      { front: 'Konjunktiv II der Vergangenheit', back: 'hätte/wäre + Partizip II — im Bedingungssatz und im Hauptsatz.' }
    ],
    relatedTopics: ['b2-reported-speech', 'b2-passive-advanced', 'b2-subordinate-clause-types']
  }),

  createB2Topic({
    id: 'b2-passive-advanced',
    category: 'Passive Voice',
    title: 'Passiv — Zustandspassiv, Alternativen und komplexe Formen',
    shortDescription: 'Zustandspassiv, Passiv-Ersatzformen (man, sein + zu, lassen, bekommen) und Passiv in komplexen Zeiten.',
    whyItMatters: 'B2-Texte — Berichte, wissenschaftliche Arbeiten, Nachrichten — benutzen ständig das Passiv. Alle Formen und Ersatzformen zu kennen, ist für das Lesen und Schreiben wichtig.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-passive-voice', 'b2-konjunktiv2-advanced'],
    tags: ['passive', 'Zustandspassiv', 'Vorgangspassiv', 'advanced', 'formal'],
    lesson: {
      overview: 'Das einfache werden-Passiv (Vorgangspassiv) kennst du schon. Auf B2 kommen dazu: das Zustandspassiv (sein + Partizip II), das Passiv in komplexen Zeiten (auch im Konjunktiv II) und die Ersatzformen.',
      coreRule: 'Vorgangspassiv (werden + Partizip II) = der Vorgang. Zustandspassiv (sein + Partizip II) = der Zustand als Ergebnis.',
      detailedExplanation: [
        'Zeiten des Vorgangspassivs: Präsens (wird geprüft), Präteritum (wurde geprüft), Perfekt (ist geprüft worden), Plusquamperfekt (war geprüft worden), Futur I (wird geprüft werden), Konjunktiv II Gegenwart (würde geprüft werden), Konjunktiv II Vergangenheit (wäre geprüft worden).',
        'Zustandspassiv (sein-Passiv): beschreibt das Ergebnis eines abgeschlossenen Vorgangs. „Die Tür ist geöffnet“ (die Tür ist offen). Hier steht kein „worden“.',
        'Das Zustandspassiv im Perfekt („Die Tür ist geöffnet gewesen“) ist selten; man nimmt meistens das Präteritum: „Die Tür war geöffnet.“',
        'Passiv mit Modalverb: Modalverb + Partizip II + werden (im Nebensatz kann „werden“ zum Infinitiv werden). „Der Antrag muss eingereicht werden.“',
        'Passiv mit doppeltem Infinitiv: „Das hätte vermieden werden können“ (hätte + Partizip II + werden + Modalverb im Infinitiv).',
        'Ersatzformen: (1) „man“ (neutral), (2) „sein + zu“ + Infinitiv (Notwendigkeit oder Möglichkeit), (3) „sich lassen“ + Infinitiv (Möglichkeit), (4) „bekommen/kriegen“ + Partizip II (der Empfänger als Subjekt).',
        'Das bekommen-Passiv (Rezipientenpassiv): Die Person, die etwas bekommt, ist das grammatische Subjekt. „Ich bekomme die Unterlagen zugeschickt.“'
      ],
      structurePatterns: [
        'Vorgangspassiv: werden (konjugiert) + Partizip II',
        'Zustandspassiv: sein (konjugiert) + Partizip II (kein „worden“)',
        'Passiv mit Modalverb: Modalverb + Partizip II + werden',
        'sein + zu + Infinitiv (Notwendigkeit/Möglichkeit)',
        'sich lassen + Infinitiv (Möglichkeit)',
        'bekommen + Partizip II (Empfänger als Subjekt)'
      ],
      memoryTips: [
        'Vorgangspassiv = der Vorgang läuft. Zustandspassiv = das Ergebnis ist schon da.',
        '„worden“ (ohne ge-) ist das Partizip II von „werden“ im Passiv Perfekt — nicht „geworden“.',
        '„sich lassen“ + Infinitiv = kann gemacht werden: „Das lässt sich lösen“ = Das kann man lösen.'
      ],
      commonMistakes: [
        { mistake: 'Beim Zustandspassiv „worden“ dazusetzen.', whyWrong: 'Das Zustandspassiv besteht nur aus sein + Partizip II, ohne „worden“.', correctForm: 'Die Tür ist geschlossen. (nicht: ist geschlossen worden — das ist Vorgangspassiv Perfekt)' },
        { mistake: 'Bei komplexen Passiv-Modal-Formen den doppelten Infinitiv vergessen.', whyWrong: 'Das Vollverb und das Passiv-„werden“ stehen beide als Infinitiv.', correctForm: 'Das hätte vermieden werden können.' },
        { mistake: 'Das bekommen-Passiv bei Handlungen ohne Empfänger benutzen.', whyWrong: 'Das bekommen-Passiv braucht ein Verb, bei dem jemand etwas bekommt.', correctForm: 'Ich bekomme den Preis verliehen. (nicht bei Ereignissen ohne Empfänger)' }
      ],
      examples: [
        { german: 'Die Unterlagen werden morgen bearbeitet.', english: 'Vorgangspassiv Präsens: werden + Partizip II.', breakdown: 'wird/werden + Partizip II.' },
        { german: 'Die Unterlagen sind bereits bearbeitet.', english: 'Zustandspassiv: sein + Partizip II — die Bearbeitung ist fertig.', breakdown: 'sein + Partizip II (Ergebnis).' },
        { german: 'Der Antrag war geprüft worden, bevor die Entscheidung fiel.', english: 'Vorgangspassiv Plusquamperfekt: war + Partizip II + worden.', breakdown: 'war + geprüft + worden.' },
        { german: 'Das Problem lässt sich nicht so einfach lösen.', english: '„sich lassen“ + Infinitiv — Passiv der Möglichkeit.', breakdown: 'sich lassen + Infinitiv.' },
        { german: 'Sie bekam die Auszeichnung persönlich verliehen.', english: 'bekommen-Passiv: der Empfänger (sie) ist das Subjekt.', breakdown: 'bekommen + Partizip II.' },
        { german: 'Das hätte früher entschieden werden müssen.', english: 'Konjunktiv II Vergangenheit + Passiv + Modalverb: hätte + Partizip II + werden + müssen.', breakdown: 'doppelter Infinitiv am Ende.' },
        { german: 'Die Tür ist seit gestern geschlossen.', english: 'Das Zustandspassiv beschreibt den Zustand als Ergebnis.', breakdown: 'sein + Partizip II.' },
        { german: 'Der Schaden wurde durch den Sturm verursacht.', english: '„durch“ nennt die Ursache, nicht eine handelnde Person.', breakdown: 'durch + Akkusativ (Ursache).' }
      ],
      comparisons: [
        { concept: 'Vorgangspassiv oder Zustandspassiv?', explanation: '„wird gereinigt“ = die Reinigung läuft gerade. „ist gereinigt“ = das Ergebnis — es ist jetzt sauber.' },
        { concept: '„sein + zu“ oder „sich lassen“?', explanation: 'Beide drücken Möglichkeit oder Notwendigkeit aus. „sein + zu“ ist formeller und oft verpflichtend; „sich lassen“ ist etwas lockerer.' }
      ],
      quickSummary: [
        'Zustandspassiv = sein + Partizip II (kein „worden“) = das Ergebnis.',
        'Vorgangspassiv Perfekt = ist + Partizip II + worden (nicht „geworden“).',
        '„sich lassen“ + Infinitiv = kann gemacht werden.',
        '„bekommen“ + Partizip II = der Empfänger ist das Subjekt (Dativ → Nominativ).'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist der Unterschied zwischen „ist geöffnet“ und „ist geöffnet worden“?', answer: '„ist geöffnet“ ist Zustandspassiv (der Zustand: offen). „ist geöffnet worden“ ist Vorgangspassiv Perfekt (der Vorgang des Öffnens ist passiert).', explanation: 'Das Zustandspassiv hat nur sein + Partizip II; das Vorgangspassiv Perfekt hat zusätzlich „worden“.' },
        { question: 'Wie sagt man „das kann man lösen“ mit „sich lassen“?', answer: 'Das lässt sich lösen.', explanation: '„sich lassen“ + Infinitiv = Möglichkeit, kann gemacht werden.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Gebäude ist seit letztem Jahr renoviert. Welche Passivform ist das?', answer: 'Zustandspassiv', explanation: 'Das Zustandspassiv braucht kein „worden“; es beschreibt den Zustand.' },
        { sentence: 'Die Kosten ___ durch Einsparungen reduziert werden. (können)', answer: 'können', explanation: 'Modalverb „können“ + Partizip II + werden = Passiv mit Modalverb.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz benutzt das Zustandspassiv richtig?',
          options: [
            'Das Fenster wird geöffnet.',
            'Das Fenster ist geöffnet.',
            'Das Fenster ist geöffnet worden.'
          ],
          correctIndex: 1,
          explanation: '„ist geöffnet“ = Zustandspassiv (der Zustand). „wird geöffnet“ = Vorgangspassiv Präsens (der Vorgang). „ist geöffnet worden“ = Vorgangspassiv Perfekt.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das hätte man früher klären müssen. (Konjunktiv II Vergangenheit + Passiv + Modalverb)', correctAnswer: 'Das hätte früher geklärt werden müssen.', explanation: 'hätte (Konjunktiv II Vergangenheit) + Partizip II + werden + müssen — doppelter Infinitiv am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Zustandspassiv', back: 'sein + Partizip II. Kein „worden“. Beschreibt den Zustand als Ergebnis.' },
      { front: '„sich lassen“ + Infinitiv', back: 'Passiv der Möglichkeit: „Das lässt sich machen“ = Das kann man machen.' },
      { front: 'bekommen-Passiv', back: 'Der Empfänger wird zum Subjekt. „Ich bekomme den Brief zugeschickt.“' }
    ],
    relatedTopics: ['b2-konjunktiv2-advanced', 'b2-participial-attributes', 'b2-formal-german']
  }),

  createB2Topic({
    id: 'b2-reported-speech',
    category: 'Reported Speech',
    title: 'Indirekte Rede — Konjunktiv I und II',
    shortDescription: 'Konjunktiv I für die formelle indirekte Rede, Konjunktiv II als Ausweichform bei mehrdeutigen Formen.',
    whyItMatters: 'Die indirekte Rede mit Konjunktiv I steht in Zeitungen, in wissenschaftlichen Texten und in offiziellen Mitteilungen. Wer sie richtig erkennt und bildet, zeigt ein hohes Niveau.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-reported-speech', 'b2-konjunktiv2-advanced'],
    tags: ['reported speech', 'Konjunktiv I', 'indirect speech', 'news', 'academic'],
    lesson: {
      overview: 'Der Konjunktiv I ist der Modus der indirekten Rede im geschriebenen Deutsch — vor allem in Zeitungen, Berichten und Literatur. Er schafft Distanz zur Aussage: „Das wurde gesagt, es muss aber nicht wahr sein.“',
      coreRule: 'Bilde den Konjunktiv I aus dem Infinitiv-Stamm + den Endungen. Sieht die Form gleich wie der Indikativ aus, nimm stattdessen den Konjunktiv II.',
      detailedExplanation: [
        'Endungen des Konjunktiv I: -e, -est, -e, -en, -et, -en (für alle Verben gleich, an den Infinitiv-Stamm angehängt, ohne Vokalwechsel).',
        'Wichtige Konjunktiv-I-Formen: sein (sei, seiest, sei, seien, seiet, seien — am unregelmäßigsten); haben (habe, habest, habe, haben, habet, haben); kommen (komme, kommest, komme, kommen, kommet, kommen).',
        'Wann der Konjunktiv II als Ausweichform: bei der 1. Person Singular (ich komme = Indikativ = Konjunktiv I, deshalb: ich käme). Auch die 3. Person Plural ist oft gleich: sie kommen (Indikativ) = sie kommen (Konjunktiv I), deshalb: sie kämen.',
        'Indirekte Rede in der Vergangenheit: Konjunktiv I von haben oder sein + Partizip II. „Er sagte, er habe den Brief erhalten.“',
        'Indirekte Rede in der Zukunft: Konjunktiv I von werden + Infinitiv. „Sie sagte, sie werde morgen kommen.“',
        'Keine Zeitverschiebung: Im Deutschen richtet sich die Zeit der indirekten Rede nach der ursprünglichen Aussage, nicht nach dem Redeverb. Gegenwart → Konjunktiv I Gegenwart; Vergangenheit → Konjunktiv I der Vergangenheit.',
        'dass-Sätze in der indirekten Rede: entweder „Er sagte, er komme morgen“ (ohne „dass“) oder „Er sagte, dass er morgen komme“ (mit „dass“, Verb weiter am Ende). Beides ist richtig; ohne „dass“ ist formeller.'
      ],
      structurePatterns: [
        'Subjekt + Redeverb + , + Konjunktiv I Gegenwart',
        'Subjekt + Redeverb + , + Konjunktiv I der Vergangenheit',
        'Subjekt + Redeverb + , dass + Konjunktiv I + Verb am Ende',
        'Ausweichform: Konjunktiv II statt Konjunktiv I, wenn die Form gleich wie der Indikativ ist'
      ],
      memoryTips: [
        '„sei“ ist die wichtigste Konjunktiv-I-Form — sie ist eindeutig Konjunktiv.',
        'Zeitungs-Trick: Endet die 3. Person Singular auf -e (statt auf -t), ist es Konjunktiv I.',
        'Prüfe immer: Ist diese Form gleich wie der Indikativ? Wenn ja → Konjunktiv II.'
      ],
      commonMistakes: [
        { mistake: 'In der formellen indirekten Rede den Indikativ statt des Konjunktiv I benutzen.', whyWrong: 'Der Indikativ zeigt, dass du der Aussage zustimmst; der Konjunktiv I schafft Distanz.', correctForm: 'Der Sprecher erklärte, die Lage sei stabil. (nicht: ist)' },
        { mistake: 'Den Konjunktiv I benutzen, wo er gleich wie der Indikativ aussieht.', whyWrong: 'Wenn der Leser Konjunktiv I und Indikativ nicht unterscheiden kann, nimm den Konjunktiv II.', correctForm: 'Sie sagten, sie kämen morgen. (nicht: kommen — gleich wie der Indikativ)' },
        { mistake: 'Die Zeit unnötig verschieben (wie in manchen Sprachen).', whyWrong: 'Im Deutschen verschiebt man die Zeit nicht; nimm die logische Konjunktiv-I-Zeit nach dem Original.', correctForm: 'Er sagte, er habe das Dokument erhalten. (Konjunktiv I der Vergangenheit, nicht Plusquamperfekt)' }
      ],
      examples: [
        { german: 'Die Ministerin erklärte, die Lage sei unter Kontrolle.', english: '„sei“ = Konjunktiv I von „sein“ (3. Person Singular — eindeutig).', breakdown: 'sei (eindeutig Konjunktiv).' },
        { german: 'Der Zeuge sagte aus, er habe den Täter nicht erkannt.', english: '„habe“ = Konjunktiv I von „haben“; + Partizip II = Vergangenheit.', breakdown: 'habe + Partizip II.' },
        { german: 'Er behauptete, er werde die Unterlagen morgen einreichen.', english: '„werde“ = Konjunktiv I von „werden“; + Infinitiv = Zukunft.', breakdown: 'werde + Infinitiv.' },
        { german: 'Die Forscher gaben an, die Ergebnisse seien noch nicht abschließend.', english: '„seien“ = Konjunktiv I Plural von „sein“.', breakdown: 'seien (Plural).' },
        { german: 'Sie teilte mit, dass sie an der Konferenz teilnehmen werde.', english: 'dass-Satz mit Konjunktiv I „werde“ + Infinitiv (Verb am Ende).', breakdown: 'dass + Verb am Ende.' },
        { german: 'Der Sprecher forderte, alle Beteiligten sollten Ruhe bewahren.', english: 'Eine weitergegebene Aufforderung steht oft mit „sollen“.', breakdown: 'sollten (Aufforderung).' },
        { german: 'Die Zeitung berichtete, der Vertrag sei bereits unterschrieben worden.', english: 'Konjunktiv I im Passiv Perfekt — formelle Berichterstattung.', breakdown: 'sei + Partizip II + worden.' },
        { german: 'Sie fragte, ob die Frist verlängert werde.', english: 'Eine weitergegebene indirekte Frage mit „ob“ und Konjunktiv I.', breakdown: 'ob + werde.' }
      ],
      comparisons: [
        { concept: 'Konjunktiv I oder Konjunktiv II in der indirekten Rede?', explanation: 'Der Konjunktiv I ist der Standard; den Konjunktiv II nimmst du als Ausweichform, wenn der Konjunktiv I gleich wie der Indikativ wäre.' },
        { concept: 'Mit „dass“ oder ohne?', explanation: 'Beides ist richtig. Ohne „dass“ ist formeller und typisch für Nachrichten und wissenschaftliches Deutsch.' }
      ],
      quickSummary: [
        'Der Konjunktiv I entsteht aus dem Infinitiv-Stamm + -e/-est/-e/-en/-et/-en.',
        'Nimm den Konjunktiv II als Ausweichform, wenn Konjunktiv I = Indikativ.',
        'Vergangenheit: Konjunktiv I von haben/sein + Partizip II.',
        'Keine Zeitverschiebung — nimm die logische Zeit nach der ursprünglichen Aussage.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie heißt der Konjunktiv I von „sein“ in der 3. Person Singular?', answer: 'sei', explanation: '„sei“ ist die deutlichste Konjunktiv-I-Form und lässt sich nicht mit dem Indikativ „ist“ verwechseln.' },
        { question: 'Wann nimmst du den Konjunktiv II statt des Konjunktiv I in der indirekten Rede?', answer: 'Wenn die Konjunktiv-I-Form gleich wie der Indikativ aussieht.', explanation: 'Zum Beispiel „wir kommen“ (Indikativ) = „wir kommen“ (Konjunktiv I) → nimm „wir kämen“ (Konjunktiv II).' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Arzt sagte, der Patient ___ sich erholt. (haben + erholen, Konjunktiv I der Vergangenheit)', answer: 'habe sich erholt', explanation: '„habe“ = Konjunktiv I von „haben“; „sich erholt“ = Partizip II von „sich erholen“.' },
        { sentence: 'Das Unternehmen teilte mit, es ___ neue Stellen schaffen. (werden + schaffen)', answer: 'werde neue Stellen schaffen', explanation: '„werde“ = Konjunktiv I von „werden“; indirekte Rede in der Zukunft.' }
      ],
      multipleChoice: [
        {
          question: 'Welche indirekte-Rede-Form ist für „sie kommen morgen“ richtig?',
          options: ['sie kommen morgen (Konjunktiv I)', 'sie kämen morgen (Konjunktiv II als Ausweichform)', 'sie sind morgen gekommen'],
          correctIndex: 1,
          explanation: '„sie kommen“ (Konjunktiv I) ist gleich wie der Indikativ, deshalb nimmt man den Konjunktiv II „sie kämen“.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Gib formell wieder: Der Sprecher sagte: „Die Verhandlungen sind noch im Gange.“', correctAnswer: 'Der Sprecher sagte, die Verhandlungen seien noch im Gange.', explanation: '„seien“ = Konjunktiv I Plural von „sein“ — eindeutig und formell.' }
      ]
    },
    reviewCards: [
      { front: 'Konjunktiv I — wann?', back: 'Formelle indirekte Rede im geschriebenen Deutsch. Schafft Distanz zur Aussage.' },
      { front: 'Ausweichregel für den Konjunktiv I', back: 'Wenn Konjunktiv I = Indikativ → nimm den Konjunktiv II.' }
    ],
    relatedTopics: ['b2-konjunktiv2-advanced', 'b2-formal-german', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-nominalization',
    category: 'Nominalization',
    title: 'Nominalisierung und Nominalstil',
    shortDescription: 'Verben und Adjektive in Nomen umwandeln — für das dichte, formelle Register von B2-Texten.',
    whyItMatters: 'Wissenschaftliche Texte, Amtsdeutsch und formelle Berichte leben von Nominalisierungen. Sie zu beherrschen, ist auf diesem Niveau entscheidend.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-nominalized-adjectives', 'b2-passive-advanced'],
    tags: ['nominalization', 'formal writing', 'nouns', 'academic', 'Nominalstil'],
    lesson: {
      overview: 'Die Nominalisierung wandelt Verben und Adjektive in Nomen um. Dieser „Nominalstil“ ist ein Kennzeichen des formellen Deutsch und erlaubt sehr dichte, informationsreiche Sätze.',
      coreRule: 'Verben werden mit -ung, -heit/-keit, -schaft, -ion oder -ität zum Nomen — oder man nimmt den Infinitiv als neutrales Nomen (das + Infinitiv). Adjektive werden groß geschrieben und bekommen eine Endung.',
      detailedExplanation: [
        'Verb → Nomen mit Nachsilbe: -ung (die Entscheidung von „entscheiden“), -nis (das Ergebnis), -ion (die Organisation).',
        'Infinitiv als Nomen: Jeder Infinitiv kann ein neutrales Nomen werden: das Laufen, das Schreiben, das Entscheiden. Das ist im formellen Deutsch sehr häufig.',
        'Adjektiv → Nomen: Das Adjektiv bekommt eine Nomen-Endung und wird groß geschrieben: der/die/das Neue, das Gute, das Wichtigste, ein Bekannter, viel Interessantes.',
        'Verbalnomen von zusammengesetzten Verben: Vorbereitung (von „vorbereiten“), Durchführung (von „durchführen“), Überprüfung (von „überprüfen“).',
        'Nominalgruppen erweitern: Eine Nominalgruppe kann einen ganzen Satz ersetzen. „Trotz der Schwierigkeiten“ steht für „obwohl es Schwierigkeiten gab“.',
        'Genitivketten im Nominalstil: „die Durchführung der geplanten Überprüfung der vorliegenden Unterlagen“ — mehrere Nominalisierungen mit Genitiv verbunden.',
        'Wann der Nominalstil? In formellen Texten, Berichten und Amtsschreiben. Wann nicht? In der gesprochenen Sprache und in einfachen Texten.'
      ],
      structurePatterns: [
        'Verb + -ung → die [Verb]ung (die Lösung, die Entscheidung)',
        'das + Infinitiv → das Lernen, das Reisen',
        'Adjektiv + Nomen-Endung (groß) → der Alte, die Neue, das Gute',
        'Präposition + Nominalisierung statt eines Nebensatzes',
        'Genitivkette: die [Nominalisierung] + des/der + [Nominalisierung]'
      ],
      memoryTips: [
        'Jeder deutsche Infinitiv kann ein neutrales Nomen werden — einfach groß schreiben.',
        'Der Nominalstil verdichtet: „weil sich die Lage ändert“ → „wegen der veränderten Lage“.',
        'Nomen aus Adjektiven: Nach etwas, nichts, viel, wenig → neutral: etwas Interessantes.'
      ],
      commonMistakes: [
        { mistake: 'Nominalstil in der gesprochenen Sprache benutzen.', whyWrong: 'Der Nominalstil klingt im Gespräch steif und unnatürlich.', correctForm: 'Gesprochen: Ich muss die Lage überprüfen. Geschrieben: Die Überprüfung der Lage ist notwendig.' },
        { mistake: 'Artikel und Genus des nominalisierten Verbs vergessen.', whyWrong: 'Jedes -ung-Nomen ist feminin; jedes „das + Infinitiv“ ist neutral.', correctForm: 'die Entscheidung (feminin), das Entscheiden (neutral)' },
        { mistake: 'Nomen aus Adjektiven ohne richtige Endung benutzen.', whyWrong: 'Diese Nomen folgen weiter der Adjektiv-Deklination.', correctForm: 'Ich habe einem Bekannten geholfen. (nicht: einem Bekannte)' }
      ],
      examples: [
        { german: 'Die Entscheidung über das weitere Vorgehen liegt beim Vorstand.', english: '„Entscheidung“ (von „entscheiden“) + Genitiv „das weitere Vorgehen“.', breakdown: 'Verb → -ung-Nomen.' },
        { german: 'Trotz der anhaltenden Schwierigkeiten konnte das Projekt fortgeführt werden.', english: '„Trotz“ + Genitiv ersetzt „obwohl es anhaltende Schwierigkeiten gab“.', breakdown: 'Nebensatz → Nominalgruppe.' },
        { german: 'Das Erkennen von Fehlerquellen ist ein wichtiger Schritt.', english: '„das + Infinitiv“ (Erkennen) als Subjekt-Nomen.', breakdown: 'Infinitiv als Nomen.' },
        { german: 'Die Durchführung der Maßnahmen erfordert sorgfältige Planung.', english: '„Durchführung“ + Genitiv „die Maßnahmen“; auch „Planung“ ist nominalisiert.', breakdown: 'zusammengesetztes Verb → -ung.' },
        { german: 'Sie hat etwas Bedeutsames geleistet.', english: '„etwas“ + Nomen aus Adjektiv „Bedeutsames“ (neutral).', breakdown: 'etwas + Adjektiv-Nomen.' },
        { german: 'Wegen seiner Krankheit konnte er nicht an der Prüfung teilnehmen.', english: 'Der Gedanke eines Satzes verdichtet zu „wegen“ + Genitiv-Nomen.', breakdown: 'Nebensatz → wegen + Nomen.' },
        { german: 'Die Verbesserung der Kommunikation ist ein zentrales Ziel.', english: 'Das Verb „verbessern“ wird zum Nomen „Verbesserung“.', breakdown: 'Verb → -ung-Nomen.' },
        { german: 'Beim Ausfüllen des Formulars sind mehrere Fehler passiert.', english: 'Nominalisierter Infinitiv nach „beim“.', breakdown: 'bei + dem + Infinitiv-Nomen.' }
      ],
      comparisons: [
        { concept: 'Verbalstil oder Nominalstil?', explanation: 'Verbal: „Nachdem man die Unterlagen geprüft hat, kann man entscheiden.“ Nominal: „Nach der Prüfung der Unterlagen ist eine Entscheidung möglich.“' }
      ],
      quickSummary: [
        '-ung-Nomen sind immer feminin; „das + Infinitiv“ ist immer neutral.',
        'Der Nominalstil ersetzt Nebensätze durch Präpositionalphrasen + Nomen.',
        'Nomen aus Adjektiven bekommen eine Adjektiv-Endung und werden groß geschrieben.',
        'Der Nominalstil ist für formelle Texte, nicht für das Gespräch.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Genus hat ein deutsches -ung-Nomen?', answer: 'feminin (die)', explanation: 'Alle -ung-Nomen sind feminin: die Entscheidung, die Lösung, die Vorbereitung.' },
        { question: 'Wie nominalisierst du das Verb „durchführen“?', answer: 'die Durchführung', explanation: 'Zusammengesetztes Verb: an den Stamm ein -ung anhängen, die Vorsilbe bleibt Teil des neuen Worts.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die ___ der Projekte liegt in der Verantwortung des Teams. (durchführen)', answer: 'Durchführung', explanation: '„durchführen“ → die Durchführung (feminin, Nachsilbe -ung).' },
        { sentence: 'Sie hat ___ Interessantes berichtet.', answer: 'etwas', explanation: '„etwas“ + Nomen aus Adjektiv (neutral): etwas Interessantes.' }
      ],
      multipleChoice: [
        {
          question: 'Was ist die nominale Entsprechung von „obwohl es Probleme gab“?',
          options: ['trotzdem der Probleme', 'trotz der Probleme', 'ohne dass Probleme da waren'],
          correctIndex: 1,
          explanation: '„trotz“ + Genitiv ersetzt den obwohl-Satz im Nominalstil.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Formuliere im Nominalstil: „Nachdem die Unterlagen geprüft worden sind, kann man entscheiden.“', correctAnswer: 'Nach der Prüfung der Unterlagen ist eine Entscheidung möglich.', explanation: 'nachdem-Satz → „nach“ + Prüfung (Genitiv). Auch der Hauptsatz wird nominal.' }
      ]
    },
    reviewCards: [
      { front: '-ung-Nomen', back: 'Immer feminin. Aus dem Verbstamm: entscheiden → die Entscheidung.' },
      { front: 'das + Infinitiv', back: 'Jeder Infinitiv als neutrales Nomen. Das Lernen, das Schreiben.' }
    ],
    relatedTopics: ['b2-formal-german', 'b2-participial-attributes', 'b2-word-order-advanced']
  }),
];
