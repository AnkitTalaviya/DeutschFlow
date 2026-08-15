import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

/**
 * C1, part 5 — syllabus gaps.
 *
 * Textkohäsion, Emphase, Funktionsverbgefüge, Wortbildung, Modalpartikeln und
 * Idiomatik. All standard C1 material that had no topic at all: C1 shipped
 * with 17 topics against B1's 74.
 *
 * German only, explanation prose in B2 German with examples at C1, per §0a.
 */
export const c1GrammarPart5: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-textkohaesion',
    category: 'Register & Style',
    title: 'Textkohäsion — Verweise und roter Faden',
    shortDescription: 'Wie ein Text zusammenhält: Pronomen, Verweiswörter und Wiederaufnahme.',
    whyItMatters: 'Auf C1 wird nicht mehr der einzelne Satz bewertet, sondern der Zusammenhang. Kohäsion ist der Unterschied zwischen einer Liste und einem Text.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['c1-advanced-connectors-cohesion'],
    tags: ['kohäsion', 'text', 'stil'],
    lesson: {
      overview: 'Ein Text hält zusammen, wenn jeder Satz erkennbar an den vorherigen anschließt. Dafür gibt es feste sprachliche Mittel.',
      coreRule: 'Wiederhole ein Wort nicht einfach, sondern nimm es mit einem Pronomen, einem Oberbegriff oder einem Verweiswort wieder auf.',
      detailedExplanation: [
        'Das einfachste Mittel ist das Pronomen: Der Antrag ging ein. Er wird derzeit geprüft.',
        'Ein Oberbegriff vermeidet die Wiederholung und ordnet zugleich ein: … der Antrag … dieses Schreiben … der Vorgang.',
        'Verweiswörter wie dies, das, hierbei, dabei, diesbezüglich greifen ganze Aussagen auf.',
        'Das Vorfeld trägt den roten Faden: Dort steht, was der Leser schon kennt.',
        'Neue Information gehört ans Satzende. So entsteht eine Kette: Das Neue eines Satzes wird das Bekannte des nächsten.',
        'Konnektoren zeigen die Richtung: folglich, hingegen, zudem, allerdings.',
        'Achtung: Zu viele Pronomen hintereinander machen unklar, worauf sich was bezieht. Dann hilft nur die Wiederholung des Nomens.',
      ],
      structurePatterns: [
        'Wiederaufnahme: Nomen → Pronomen → Oberbegriff',
        'Verweis auf eine Aussage: dies, das, hierbei, diesbezüglich',
        'Thema-Rhema: Bekanntes ins Vorfeld, Neues ans Ende',
      ],
      memoryTips: [
        'Lies deinen Text und frag bei jedem Pronomen: Worauf bezieht es sich eindeutig? Wenn du zögerst, zögert der Leser auch.',
        'Beginne einen Satz möglichst mit etwas, das im vorigen Satz schon stand.',
      ],
      commonMistakes: [
        {
          mistake: 'Der Antrag wurde geprüft. Der Antrag wurde genehmigt. Der Antrag ist archiviert.',
          whyWrong: 'Dreimal dasselbe Nomen — der Text wirkt wie eine Liste.',
          correctForm: 'Der Antrag wurde geprüft und genehmigt. Inzwischen ist er archiviert.',
        },
        {
          mistake: 'Er sagte es ihm, nachdem er es von ihm erfahren hatte.',
          whyWrong: 'Vier Pronomen ohne klaren Bezug — niemand weiß mehr, wer wer ist.',
          correctForm: 'Herr Weber sagte es dem Kollegen, nachdem er es von der Leitung erfahren hatte.',
        },
      ],
      examples: [
        { german: 'Die Kommission hat einen Bericht vorgelegt. Dieser enthält mehrere Empfehlungen.', english: 'Wiederaufnahme mit Demonstrativpronomen.', breakdown: 'Dieser = der Bericht.' },
        { german: 'Die Frist wurde verlängert. Hierüber wurden alle Beteiligten informiert.', english: 'Verweis auf die ganze Aussage.', breakdown: 'hierüber = über die Verlängerung.' },
        { german: 'Das Verfahren dauert länger als geplant. Dies liegt vor allem an fehlenden Nachweisen.', english: 'dies greift den ganzen Satz auf.', breakdown: 'Sehr häufig in Fachtexten.' },
        { german: 'Zunächst wurden die Daten erhoben. Anschließend erfolgte die Auswertung.', english: 'Zeitliche Gliederung als Kohäsionsmittel.', breakdown: 'zunächst … anschließend.' },
        { german: 'Der Vorschlag überzeugt inhaltlich. Diesbezüglich gibt es keine Einwände.', english: 'diesbezüglich spart die Wiederholung.', breakdown: 'Formeller Verweis.' },
        { german: 'Zwei Punkte bleiben offen. Der erste betrifft die Kosten, der zweite den Zeitplan.', english: 'Ankündigung und Auflösung.', breakdown: 'Struktur schafft Zusammenhang.' },
        { german: 'Die Maßnahme greift erst 2027. Bis dahin gilt die alte Regelung weiter.', english: 'Zeitlicher Rückverweis.', breakdown: 'bis dahin verweist zurück.' },
        { german: 'Das Gerät ist ausgefallen. Der Defekt wird derzeit untersucht.', english: 'Oberbegriff statt Pronomen.', breakdown: 'der Defekt ordnet zugleich ein.' },
      ],
      comparisons: [
        {
          concept: 'Pronomen oder Nomen wiederholen?',
          explanation: 'Ein Pronomen ist eleganter, aber nur, solange der Bezug eindeutig ist. Sobald zwei mögliche Bezugswörter im Spiel sind, ist die Wiederholung des Nomens besser als eine elegante Unklarheit.',
        },
      ],
      quickSummary: [
        'Wiederaufnahme statt Wiederholung: Pronomen, Oberbegriff, Verweiswort.',
        'Bekanntes ins Vorfeld, Neues ans Satzende.',
        'Eindeutigkeit geht vor Eleganz.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Was gehört ins Vorfeld?', answer: 'Etwas, das schon bekannt ist', explanation: 'So schließt der Satz an den vorigen an.' },
        { question: 'Womit greift man eine ganze Aussage auf?', answer: 'Mit dies, das oder hierbei', explanation: 'Dies liegt vor allem an …' },
        { question: 'Wann wiederholt man lieber das Nomen?', answer: 'Wenn der Bezug des Pronomens unklar wäre', explanation: 'Eindeutigkeit geht vor.' },
      ],
      multipleChoice: [
        { question: 'Ergänze: Die Kommission hat einen Bericht vorgelegt. ___ enthält Empfehlungen.', options: ['Er', 'Dieser', 'Beides möglich'], correctIndex: 2, explanation: 'Beide Formen verweisen eindeutig zurück.' },
        { question: 'Welches Wort greift eine ganze Aussage auf?', options: ['dies', 'ihn', 'welcher'], correctIndex: 0, explanation: 'Dies liegt an fehlenden Nachweisen.' },
        { question: 'Wo steht die neue Information?', options: ['Im Vorfeld', 'Am Satzende', 'Direkt nach dem Verb'], correctIndex: 1, explanation: 'Deutsche Sätze bauen sich zum Ende hin auf.' },
        { question: 'Was ist das Problem an vier Pronomen in einem Satz?', options: ['Es ist ungrammatisch', 'Der Bezug wird unklar', 'Es ist zu formell'], correctIndex: 1, explanation: 'Niemand weiß mehr, wer wer ist.' },
        { question: 'Welches Wort ist ein formeller Verweis?', options: ['diesbezüglich', 'trotzdem', 'sowieso'], correctIndex: 0, explanation: 'Es greift das genannte Thema auf.' },
        { question: 'Was ist ein Oberbegriff als Wiederaufnahme?', options: ['Ein Synonym', 'Ein allgemeineres Wort für dieselbe Sache', 'Ein Pronomen'], correctIndex: 1, explanation: 'der Antrag → der Vorgang.' },
        { question: 'Was macht aus einer Liste einen Text?', options: ['Längere Sätze', 'Erkennbarer Anschluss zwischen den Sätzen', 'Mehr Fachwörter'], correctIndex: 1, explanation: 'Genau das ist Kohäsion.' },
      ],
      fillInTheBlank: [
        { sentence: 'Die Frist wurde verlängert. ___ wurden alle informiert. (Verweis)', answer: 'Hierüber', explanation: 'Verweist auf die ganze Aussage.' },
        { sentence: 'Das Verfahren dauert länger. ___ liegt an fehlenden Nachweisen.', answer: 'Dies', explanation: 'dies greift den Vorsatz auf.' },
        { sentence: 'Zunächst wurden die Daten erhoben. ___ erfolgte die Auswertung.', answer: 'Anschließend', explanation: 'Zeitliche Gliederung.' },
        { sentence: 'Der Vorschlag überzeugt. ___ gibt es keine Einwände. (formell)', answer: 'Diesbezüglich', explanation: 'Spart die Wiederholung.' },
        { sentence: 'Die Regel gilt ab 2027. Bis ___ gilt die alte Fassung.', answer: 'dahin', explanation: 'Zeitlicher Rückverweis.' },
        { sentence: 'Die Kommission legte einen Bericht vor. ___ enthält Empfehlungen.', answer: 'Dieser', explanation: 'Demonstrativpronomen als Wiederaufnahme.' },
      ],
      sentenceBuild: [
        { prompt: 'Vermeide die Wiederholung: Der Antrag wurde geprüft. Der Antrag wurde genehmigt.', correctAnswer: 'Der Antrag wurde geprüft und genehmigt.', explanation: 'Zusammenziehen statt wiederholen.' },
        { prompt: 'Verweise auf die Aussage: Die Frist wurde verlängert. Alle wurden darüber informiert.', correctAnswer: 'Die Frist wurde verlängert. Hierüber wurden alle informiert.', explanation: 'hierüber greift die Aussage auf.' },
        { prompt: 'Gliedere zeitlich: Erst Daten erheben, dann auswerten.', correctAnswer: 'Zunächst wurden die Daten erhoben, anschließend erfolgte die Auswertung.', explanation: 'zunächst … anschließend.' },
      ],
    },
    reviewCards: [
      { front: 'Die drei Mittel der Wiederaufnahme', back: 'Pronomen · Oberbegriff · Verweiswort.' },
      { front: 'Thema-Rhema', back: 'Bekanntes ins Vorfeld, Neues ans Satzende.' },
      { front: 'Die Grenze der Eleganz', back: 'Wird der Bezug unklar, wiederhol lieber das Nomen.' },
    ],
    relatedTopics: ['c1-advanced-connectors-cohesion', 'c1-register-style-control'],
  }),

  createC1Topic({
    id: 'c1-emphase-fokus',
    category: 'Sentence Architecture',
    title: 'Emphase und Fokus — etwas hervorheben',
    shortDescription: 'Spaltsätze, Vorfeldbesetzung und Partikeln, die betonen.',
    whyItMatters: 'Im Deutschen betont man nicht nur mit der Stimme, sondern mit dem Satzbau. Auf C1 wird genau das erwartet.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['c1-sentence-architecture'],
    tags: ['emphase', 'fokus', 'satzbau'],
    lesson: {
      overview: 'Es gibt mehrere Wege, einen Satzteil hervorzuheben, ohne die Stimme zu heben.',
      coreRule: 'Was betont werden soll, rückt entweder ins Vorfeld oder ans Satzende — oder es bekommt einen eigenen Satz.',
      detailedExplanation: [
        'Der einfachste Weg ist das Vorfeld: Den Vertrag habe ich bereits unterschrieben.',
        'Der zweite Weg ist das Satzende, weil dort die neue Information steht.',
        'Der Spaltsatz baut einen eigenen Rahmen: Es war der Preis, der uns überzeugt hat.',
        'Mit was … ist lässt sich dasselbe erreichen: Was uns überzeugt hat, war der Preis.',
        'Partikeln verstärken: gerade, genau, ausgerechnet, insbesondere, vor allem.',
        'Die Verneinung kann ebenfalls betonen: Nicht der Preis war entscheidend, sondern der Service.',
        'Achtung: Nur ein Element pro Satz betonen. Zwei Hervorhebungen heben sich gegenseitig auf.',
      ],
      structurePatterns: [
        'Vorfeld: Den Vertrag habe ich unterschrieben.',
        'Spaltsatz: Es war X, der/die/das …',
        'was-Satz: Was uns überzeugt hat, war X.',
        'Partikeln: gerade, genau, ausgerechnet, vor allem',
      ],
      memoryTips: [
        'Frag dich, welches einzelne Wort der Leser behalten soll. Genau das gehört an eine der beiden starken Stellen.',
        'Der Spaltsatz ist das stärkste Mittel — deshalb sparsam einsetzen.',
      ],
      commonMistakes: [
        {
          mistake: 'Gerade den Vertrag habe ausgerechnet ich vor allem unterschrieben.',
          whyWrong: 'Drei Hervorhebungen in einem Satz heben sich gegenseitig auf.',
          correctForm: 'Den Vertrag habe ausgerechnet ich unterschrieben.',
        },
        {
          mistake: 'Es war der Preis, was uns überzeugt hat.',
          whyWrong: 'Nach einem konkreten Nomen steht ein Relativpronomen, nicht was.',
          correctForm: 'Es war der Preis, der uns überzeugt hat.',
        },
      ],
      examples: [
        { german: 'Es war nicht die Technik, die versagt hat, sondern die Organisation.', english: 'Spaltsatz plus Korrektur.', breakdown: 'Es war X, der/die … sondern Y.' },
        { german: 'Was mich am meisten überrascht hat, war die Reaktion der Kundschaft.', english: 'was-Satz als Hervorhebung.', breakdown: 'Der Fokus steht am Ende.' },
        { german: 'Ausgerechnet am Tag der Präsentation fiel das System aus.', english: 'ausgerechnet betont das Unpassende.', breakdown: 'Partikel plus Vorfeld.' },
        { german: 'Vor allem die Kosten sprechen gegen diesen Vorschlag.', english: 'vor allem hebt ein Argument heraus.', breakdown: 'Steht direkt vor dem Fokus.' },
        { german: 'Gerade darin liegt das eigentliche Problem.', english: 'gerade plus Pronominaladverb.', breakdown: 'darin verweist zurück.' },
        { german: 'Den größten Teil der Arbeit hat das Team bereits erledigt.', english: 'Objekt im Vorfeld.', breakdown: 'Betonung ohne Zusatzwort.' },
        { german: 'Nicht die Höhe der Kosten war das Problem, sondern ihr Zeitpunkt.', english: 'Betonung durch Teilnegation.', breakdown: 'nicht … sondern.' },
        { german: 'Insbesondere kleinere Betriebe sind davon betroffen.', english: 'insbesondere schränkt ein und betont.', breakdown: 'Formeller als vor allem.' },
      ],
      comparisons: [
        {
          concept: 'Vorfeld oder Spaltsatz?',
          explanation: 'Den Preis fand ich überzeugend hebt leicht hervor. Es war der Preis, der mich überzeugt hat hebt stark hervor und schließt anderes aus. Der Spaltsatz ist das schärfere Werkzeug.',
        },
      ],
      quickSummary: [
        'Vorfeld und Satzende sind die beiden starken Stellen.',
        'Der Spaltsatz betont am stärksten.',
        'Nur ein Element pro Satz hervorheben.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Welche zwei Stellen im Satz betonen?', answer: 'Das Vorfeld und das Satzende', explanation: 'Dort steht Thema beziehungsweise neue Information.' },
        { question: 'Wie baut man einen Spaltsatz?', answer: 'Es war X, der/die/das …', explanation: 'Es war der Preis, der überzeugt hat.' },
        { question: 'Wie viele Hervorhebungen pro Satz?', answer: 'Eine', explanation: 'Mehrere heben sich gegenseitig auf.' },
      ],
      multipleChoice: [
        { question: 'Welcher Satz betont am stärksten?', options: ['Der Preis hat mich überzeugt.', 'Es war der Preis, der mich überzeugt hat.', 'Mich hat der Preis überzeugt.'], correctIndex: 1, explanation: 'Der Spaltsatz ist das schärfste Mittel.' },
        { question: 'Ergänze: Es war der Preis, ___ uns überzeugt hat.', options: ['was', 'der', 'welches'], correctIndex: 1, explanation: 'Nach einem konkreten Nomen steht ein Relativpronomen.' },
        { question: 'Welche Partikel betont das Unpassende?', options: ['insbesondere', 'ausgerechnet', 'zudem'], correctIndex: 1, explanation: 'Ausgerechnet heute fiel das System aus.' },
        { question: 'Welcher Satz nutzt einen was-Satz zur Hervorhebung?', options: ['Was mich überrascht hat, war die Reaktion.', 'Die Reaktion hat mich überrascht.', 'Mich überraschte die Reaktion.'], correctIndex: 0, explanation: 'Der Fokus steht am Ende.' },
        { question: 'Was ist an drei Hervorhebungen in einem Satz falsch?', options: ['Die Grammatik', 'Sie heben sich gegenseitig auf', 'Der Satz wird zu kurz'], correctIndex: 1, explanation: 'Betonung braucht Kontrast.' },
        { question: 'Welche Partikel ist formeller als „vor allem"?', options: ['insbesondere', 'echt', 'total'], correctIndex: 0, explanation: 'Insbesondere kleinere Betriebe …' },
        { question: 'Wie betont man mit einer Verneinung?', options: ['nicht … sondern', 'kein … noch', 'nie … immer'], correctIndex: 0, explanation: 'Nicht der Preis, sondern der Service.' },
      ],
      fillInTheBlank: [
        { sentence: 'Es war der Preis, ___ uns überzeugt hat.', answer: 'der', explanation: 'Relativpronomen nach konkretem Nomen.' },
        { sentence: '___ mich am meisten überrascht hat, war die Reaktion.', answer: 'Was', explanation: 'was-Satz als Hervorhebung.' },
        { sentence: '___ am Tag der Präsentation fiel das System aus. (unpassend)', answer: 'Ausgerechnet', explanation: 'Betont das Unglückliche.' },
        { sentence: '___ die Kosten sprechen gegen den Vorschlag. (heraushebend)', answer: 'Vor allem', explanation: 'Hebt ein Argument heraus.' },
        { sentence: 'Nicht die Kosten waren das Problem, ___ der Zeitpunkt.', answer: 'sondern', explanation: 'Betonung durch Teilnegation.' },
        { sentence: '___ kleinere Betriebe sind betroffen. (formell)', answer: 'Insbesondere', explanation: 'Formeller als vor allem.' },
      ],
      sentenceBuild: [
        { prompt: 'Betone stark: Der Preis hat uns überzeugt.', correctAnswer: 'Es war der Preis, der uns überzeugt hat.', explanation: 'Der Spaltsatz betont am stärksten.' },
        { prompt: 'Betone mit was-Satz: Die Reaktion hat mich überrascht.', correctAnswer: 'Was mich überrascht hat, war die Reaktion.', explanation: 'Fokus ans Ende.' },
        { prompt: 'Betone das Objekt: Ich habe den Vertrag unterschrieben.', correctAnswer: 'Den Vertrag habe ich unterschrieben.', explanation: 'Objekt ins Vorfeld.' },
      ],
    },
    reviewCards: [
      { front: 'Die zwei starken Stellen', back: 'Vorfeld und Satzende.' },
      { front: 'Der Spaltsatz', back: 'Es war X, der/die/das … — das stärkste Mittel.' },
      { front: 'Die Grenze', back: 'Eine Hervorhebung pro Satz, sonst hebt sie sich auf.' },
    ],
    relatedTopics: ['c1-sentence-architecture', 'c1-register-style-control'],
  }),

  createC1Topic({
    id: 'c1-funktionsverbgefuege',
    category: 'Collocations',
    title: 'Funktionsverbgefüge',
    shortDescription: 'in Betracht ziehen, zur Verfügung stellen, Kritik üben — Nomen plus blasses Verb.',
    whyItMatters: 'Amtsdeutsch und Fachtexte bestehen zu großen Teilen aus diesen Verbindungen. Wer sie nicht erkennt, liest jeden Behördenbrief doppelt.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['c1-nominal-style'],
    tags: ['funktionsverbgefüge', 'kollokation', 'formell'],
    lesson: {
      overview: 'Ein Funktionsverbgefüge besteht aus einem Nomen und einem Verb, das fast keine eigene Bedeutung mehr trägt.',
      coreRule: 'Die Bedeutung steckt im Nomen. Das Verb liefert nur noch die Grammatik.',
      detailedExplanation: [
        'in Betracht ziehen heißt erwägen. Die Bedeutung kommt von Betracht, nicht von ziehen.',
        'Häufige Funktionsverben sind kommen, bringen, stellen, nehmen, ziehen, üben, treffen und finden.',
        'Viele Gefüge unterscheiden Vorgang und Zustand: zur Anwendung kommen (Vorgang) gegen in Anwendung sein (Zustand).',
        'Einige ersetzen ein Passiv: Das Gesetz kommt zur Anwendung heißt: Es wird angewendet.',
        'Andere ersetzen ein einfaches Verb: Kritik üben statt kritisieren, eine Entscheidung treffen statt entscheiden.',
        'Die Präposition und der Artikel sind fest. Man kann sie nicht frei ändern.',
        'Achtung: Diese Gefüge machen einen Text formeller, aber auch länger. Im Zweifel ist das einfache Verb besser.',
      ],
      structurePatterns: [
        'zur Anwendung kommen = angewendet werden',
        'in Betracht ziehen = erwägen',
        'zur Verfügung stellen = bereitstellen',
        'Kritik üben an + Dativ = kritisieren',
      ],
      memoryTips: [
        'Such immer das Nomen. Es sagt dir die Bedeutung, das Verb nur die Grammatik.',
        'Lerne das ganze Gefüge samt Präposition und Artikel. Einzelteile helfen nicht.',
      ],
      commonMistakes: [
        {
          mistake: 'Wir ziehen den Vorschlag in Erwägung und in Betracht.',
          whyWrong: 'Beide Gefüge bedeuten dasselbe — eines genügt.',
          correctForm: 'Wir ziehen den Vorschlag in Betracht.',
        },
        {
          mistake: 'Er hat eine Entscheidung gemacht.',
          whyWrong: 'Das feste Verb zu Entscheidung ist treffen.',
          correctForm: 'Er hat eine Entscheidung getroffen.',
        },
      ],
      examples: [
        { german: 'Die neue Regelung kommt ab Januar zur Anwendung.', english: 'Ersetzt ein Passiv.', breakdown: '= wird angewendet.' },
        { german: 'Wir ziehen eine externe Prüfung ernsthaft in Betracht.', english: 'Ersetzt erwägen.', breakdown: 'in Betracht ziehen.' },
        { german: 'Die Unterlagen werden Ihnen selbstverständlich zur Verfügung gestellt.', english: 'Ersetzt bereitstellen.', breakdown: 'zur Verfügung stellen.' },
        { german: 'An diesem Vorgehen wurde von mehreren Seiten Kritik geübt.', english: 'Ersetzt kritisieren.', breakdown: 'Kritik üben an + Dativ.' },
        { german: 'Der Vorstand hat gestern eine Entscheidung getroffen.', english: 'Festes Verb zu Entscheidung.', breakdown: 'nicht machen.' },
        { german: 'Ihre Einwände haben bei der Prüfung Berücksichtigung gefunden.', english: 'Ersetzt berücksichtigt werden.', breakdown: 'Berücksichtigung finden.' },
        { german: 'Das Projekt wurde nach langer Diskussion zum Abschluss gebracht.', english: 'Ersetzt abschließen.', breakdown: 'zum Abschluss bringen.' },
        { german: 'Die Maßnahme steht seit Montag in Kraft.', english: 'Zustand statt Vorgang.', breakdown: 'in Kraft treten wäre der Vorgang.' },
      ],
      comparisons: [
        {
          concept: 'in Kraft treten oder in Kraft sein?',
          explanation: 'in Kraft treten ist der Moment, in dem etwas gilt. in Kraft sein ist der Zustand danach. Viele Gefüge kommen in genau diesem Paar vor — Vorgang und Zustand.',
        },
      ],
      quickSummary: [
        'Die Bedeutung steckt im Nomen, nicht im Verb.',
        'Präposition und Artikel sind fest.',
        'Formeller, aber länger — im Zweifel das einfache Verb.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Wo steckt die Bedeutung eines Funktionsverbgefüges?', answer: 'Im Nomen', explanation: 'Das Verb liefert nur die Grammatik.' },
        { question: 'Was heißt „in Betracht ziehen"?', answer: 'Erwägen', explanation: 'Wir ziehen es in Betracht.' },
        { question: 'Welches Verb gehört zu „Entscheidung"?', answer: 'treffen', explanation: 'eine Entscheidung treffen, nie machen.' },
      ],
      multipleChoice: [
        { question: 'Was bedeutet „zur Anwendung kommen"?', options: ['Ankommen', 'Angewendet werden', 'Anwendbar sein'], correctIndex: 1, explanation: 'Es ersetzt ein Passiv.' },
        { question: 'Ergänze: Der Vorstand hat eine Entscheidung ___.', options: ['gemacht', 'getroffen', 'genommen'], correctIndex: 1, explanation: 'Das feste Verb ist treffen.' },
        { question: 'Was bedeutet „Kritik üben an"?', options: ['Kritisieren', 'Loben', 'Zustimmen'], correctIndex: 0, explanation: 'Kritik üben an + Dativ.' },
        { question: 'Ergänze: Die Unterlagen werden Ihnen zur Verfügung ___.', options: ['gestellt', 'gebracht', 'genommen'], correctIndex: 0, explanation: 'zur Verfügung stellen.' },
        { question: 'Was ist der Unterschied zwischen „in Kraft treten" und „in Kraft sein"?', options: ['Keiner', 'Vorgang gegen Zustand', 'Formell gegen informell'], correctIndex: 1, explanation: 'treten ist der Moment, sein der Zustand.' },
        { question: 'Was bedeutet „Berücksichtigung finden"?', options: ['Gefunden werden', 'Berücksichtigt werden', 'Verloren gehen'], correctIndex: 1, explanation: 'Ersetzt ein Passiv.' },
        { question: 'Wann ist das einfache Verb besser?', options: ['Immer', 'Wenn der Text klar bleiben soll', 'Nie'], correctIndex: 1, explanation: 'Gefüge machen Texte länger.' },
      ],
      fillInTheBlank: [
        { sentence: 'Die Regelung kommt ab Januar zur ___. (anwenden)', answer: 'Anwendung', explanation: 'zur Anwendung kommen.' },
        { sentence: 'Wir ziehen eine externe Prüfung in ___. (erwägen)', answer: 'Betracht', explanation: 'in Betracht ziehen.' },
        { sentence: 'Die Unterlagen werden Ihnen zur Verfügung ___. (stellen)', answer: 'gestellt', explanation: 'zur Verfügung stellen.' },
        { sentence: 'An diesem Vorgehen wurde Kritik ___. (üben)', answer: 'geübt', explanation: 'Kritik üben an + Dativ.' },
        { sentence: 'Der Vorstand hat eine Entscheidung ___. (treffen)', answer: 'getroffen', explanation: 'Festes Verb zu Entscheidung.' },
        { sentence: 'Ihre Einwände haben Berücksichtigung ___. (finden)', answer: 'gefunden', explanation: 'Berücksichtigung finden.' },
      ],
      sentenceBuild: [
        { prompt: 'Formell: Wir erwägen eine externe Prüfung.', correctAnswer: 'Wir ziehen eine externe Prüfung in Betracht.', explanation: 'in Betracht ziehen.' },
        { prompt: 'Formell: Wir stellen Ihnen die Unterlagen bereit.', correctAnswer: 'Wir stellen Ihnen die Unterlagen zur Verfügung.', explanation: 'zur Verfügung stellen.' },
        { prompt: 'Formell: Mehrere haben das Vorgehen kritisiert.', correctAnswer: 'An dem Vorgehen wurde von mehreren Seiten Kritik geübt.', explanation: 'Kritik üben an + Dativ.' },
      ],
    },
    reviewCards: [
      { front: 'Wo steckt die Bedeutung?', back: 'Im Nomen. Das Verb liefert nur die Grammatik.' },
      { front: 'Vier häufige Gefüge', back: 'zur Anwendung kommen · in Betracht ziehen · zur Verfügung stellen · Kritik üben.' },
      { front: 'Entscheidung', back: 'Man trifft sie — man macht sie nie.' },
    ],
    relatedTopics: ['c1-nominal-style', 'c1-verb-noun-collocations'],
  }),

  createC1Topic({
    id: 'c1-wortbildung-advanced',
    category: 'Meaning Differences',
    title: 'Wortbildung auf hohem Niveau',
    shortDescription: 'Nachsilben, die den Sinn kippen, und Fremdwortmuster.',
    whyItMatters: 'Auf C1 begegnen ständig Wörter, die in keinem Kurs vorkamen. Die Bausteine sind der einzige Weg, sie ohne Wörterbuch zu verstehen.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b2-wortbildung'],
    tags: ['wortbildung', 'suffixe', 'fremdwörter'],
    lesson: {
      overview: 'Auf hohem Niveau geht es weniger um lange Komposita als um Nachsilben, die die Bedeutung fein verschieben.',
      coreRule: 'Eine Nachsilbe verändert Wortart und Bedeutung zugleich. Beides muss man mitlesen.',
      detailedExplanation: [
        '-bar heißt möglich, -lich oft zugehörig, -haft ähnlich und -sam mit einer Neigung.',
        'Der Unterschied ist fein: eine kindliche Freude ist wie bei einem Kind, eine kindische Reaktion ist unreif.',
        'Ebenso: sensibel heißt empfindsam, sensitiv eher technisch empfindlich.',
        'Die Vorsilbe ur- verstärkt: uralt, die Urfassung, ursprünglich.',
        'Die Nachsilbe -wesen fasst einen ganzen Bereich zusammen: das Bankwesen, das Bildungswesen.',
        'Die Nachsilbe -heit steht nach einfachen Wörtern, -keit nach Wörtern auf -ig, -lich und -bar: die Freiheit, aber die Möglichkeit.',
        'Fremdwörter folgen eigenen Mustern: -ion, -ität, -ismus. Wörter auf -ität sind ohne Ausnahme feminin, Wörter auf -ismus ohne Ausnahme maskulin.',
        'Bei -ion gilt das nur für die Nachsilbe, also für abstrakte Nomen wie die Reaktion. Wörter, die zufällig so enden, machen nicht mit: der Spion, das Stadion.',
        'Achtung: Zwei Wörter mit derselben Wurzel können weit auseinanderliegen. Nachsilben sind Bedeutungsträger, keine Dekoration.',
      ],
      structurePatterns: [
        '-bar = möglich · -lich = zugehörig · -haft = ähnlich · -sam = mit Neigung',
        '-heit nach einfachen Wörtern · -keit nach -ig, -lich, -bar',
        'Fremdwort: -ität feminin · -ismus maskulin · -ion feminin als Nachsilbe',
      ],
      memoryTips: [
        'kindlich und kindisch merkt man sich als Paar. Es ist das klarste Beispiel dafür, dass eine Silbe die Wertung kippt.',
        'Bei -ität kannst du dich blind auf feminin verlassen. Bei -ion prüfe kurz, ob das Wort abstrakt ist: die Position ja, der Spion nein.',
      ],
      commonMistakes: [
        {
          mistake: 'Seine kindische Freude war schön zu sehen.',
          whyWrong: 'kindisch ist abwertend. Gemeint ist die unbefangene Freude eines Kindes.',
          correctForm: 'Seine kindliche Freude war schön zu sehen.',
        },
        {
          mistake: 'die Möglichheit',
          whyWrong: 'Nach -lich steht -keit, nicht -heit.',
          correctForm: 'die Möglichkeit',
        },
      ],
      examples: [
        { german: 'Der Vorschlag erwies sich als praktisch nicht umsetzbar.', english: '-bar zeigt Möglichkeit.', breakdown: 'umsetzen + bar.' },
        { german: 'Ihre kindliche Neugier hat sie bis heute behalten.', english: '-lich, positiv gemeint.', breakdown: 'kindisch wäre abwertend.' },
        { german: 'Seine Reaktion wirkte ausgesprochen kindisch.', english: '-isch, abwertend.', breakdown: 'Dasselbe Wortfeld, andere Wertung.' },
        { german: 'Das gesamte Bildungswesen steht vor einem Umbruch.', english: '-wesen fasst einen Bereich zusammen.', breakdown: 'Bildung + wesen.' },
        { german: 'Die Diskussion verlief erstaunlich sachlich.', english: '-lich bildet ein Adverb.', breakdown: 'Sache + lich.' },
        { german: 'Der Text ist in seiner Urfassung deutlich schärfer.', english: 'ur- verstärkt.', breakdown: 'Ur + Fassung.' },
        { german: 'Die Konzentration auf ein einziges Ziel war entscheidend.', english: 'Nachsilbe -ion, also feminin.', breakdown: 'Abstrakt, deshalb die.' },
        { german: 'Die Kontinuität der Betreuung ist entscheidend.', english: 'Fremdwort auf -ität, feminin.', breakdown: 'die Kontinuität.' },
      ],
      comparisons: [
        {
          concept: 'kindlich oder kindisch?',
          explanation: 'kindlich beschreibt eine Eigenschaft eines Kindes und ist neutral bis positiv. kindisch beschreibt einen Erwachsenen, der sich unreif verhält, und ist abwertend. Eine Silbe kippt das Urteil.',
        },
      ],
      quickSummary: [
        'Nachsilben verschieben die Bedeutung, nicht nur die Wortart.',
        '-heit nach einfachen Wörtern, -keit nach -ig, -lich und -bar.',
        '-ität immer feminin, -ismus immer maskulin, -ion nur als Nachsilbe.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Was ist der Unterschied zwischen kindlich und kindisch?', answer: 'kindlich ist neutral, kindisch abwertend', explanation: 'Eine Silbe kippt die Wertung.' },
        { question: 'Wann steht -keit statt -heit?', answer: 'Nach -ig, -lich und -bar', explanation: 'die Möglichkeit, die Freundlichkeit.' },
        { question: 'Welches Genus haben Wörter auf -ität?', answer: 'Feminin', explanation: 'die Kontinuität, die Qualität.' },
      ],
      multipleChoice: [
        { question: 'Welche Form ist positiv gemeint?', options: ['kindische Freude', 'kindliche Freude', 'beide gleich'], correctIndex: 1, explanation: 'kindisch ist abwertend.' },
        { question: 'Welche Form ist richtig?', options: ['die Möglichheit', 'die Möglichkeit', 'die Möglichnis'], correctIndex: 1, explanation: 'Nach -lich folgt -keit.' },
        { question: 'Welches Genus hat „die Konzentration"?', options: ['maskulin', 'feminin', 'neutral'], correctIndex: 1, explanation: 'Die Nachsilbe -ion ist feminin.' },
        { question: 'Was bedeutet die Vorsilbe ur-?', options: ['Verneinung', 'Verstärkung oder Ursprung', 'Wiederholung'], correctIndex: 1, explanation: 'uralt, Urfassung.' },
        { question: 'Was fasst die Nachsilbe -wesen zusammen?', options: ['Eine Person', 'Einen ganzen Bereich', 'Eine Eigenschaft'], correctIndex: 1, explanation: 'das Bildungswesen, das Bankwesen.' },
        { question: 'Welches Genus haben Wörter auf -ismus?', options: ['maskulin', 'feminin', 'neutral'], correctIndex: 0, explanation: 'der Kapitalismus, der Journalismus.' },
        { question: 'Was zeigt die Nachsilbe -bar?', options: ['Eine Pflicht', 'Eine Möglichkeit', 'Einen Zustand'], correctIndex: 1, explanation: 'umsetzbar = kann umgesetzt werden.' },
      ],
      fillInTheBlank: [
        { sentence: 'Ihre ___ Neugier hat sie behalten. (kind-, positiv)', answer: 'kindliche', explanation: 'kindlich ist neutral bis positiv.' },
        { sentence: 'Seine Reaktion wirkte ausgesprochen ___. (kind-, abwertend)', answer: 'kindisch', explanation: 'kindisch bewertet negativ.' },
        { sentence: 'Der Vorschlag war praktisch nicht umsetz___. (möglich)', answer: 'bar', explanation: '-bar zeigt Möglichkeit.' },
        { sentence: 'Das gesamte Bildungs___ steht vor einem Umbruch. (Bereich)', answer: 'wesen', explanation: '-wesen fasst einen Bereich zusammen.' },
        { sentence: 'Die Möglich___ besteht weiterhin. (Nachsilbe)', answer: 'keit', explanation: 'Nach -lich folgt -keit.' },
        { sentence: 'Der Text ist in seiner ___fassung schärfer. (ursprünglich)', answer: 'Ur', explanation: 'ur- verstärkt oder nennt den Ursprung.' },
      ],
      sentenceBuild: [
        { prompt: 'Positiv: Sie hat die Neugier eines Kindes behalten.', correctAnswer: 'Sie hat ihre kindliche Neugier behalten.', explanation: 'kindlich, nicht kindisch.' },
        { prompt: 'Mit -bar: Man kann den Vorschlag nicht umsetzen.', correctAnswer: 'Der Vorschlag ist nicht umsetzbar.', explanation: '-bar zeigt Möglichkeit.' },
        { prompt: 'Mit -wesen: der ganze Bereich der Bildung', correctAnswer: 'das gesamte Bildungswesen', explanation: '-wesen fasst den Bereich zusammen.' },
      ],
    },
    reviewCards: [
      { front: 'kindlich gegen kindisch', back: 'kindlich neutral bis positiv · kindisch abwertend.' },
      { front: '-heit oder -keit?', back: '-keit nach -ig, -lich und -bar, sonst -heit.' },
      { front: 'Fremdwortgenus', back: '-ität feminin · -ismus maskulin · -ion feminin nur als Nachsilbe (der Spion nicht).' },
    ],
    relatedTopics: ['b2-wortbildung', 'c1-meaning-differences'],
  }),

  createC1Topic({
    id: 'c1-modalpartikeln-advanced',
    category: 'Register & Style',
    title: 'Modalpartikeln im Zusammenspiel',
    shortDescription: 'Kombinationen, Register und was sie über die Beziehung sagen.',
    whyItMatters: 'Auf C1 geht es nicht mehr darum, Partikeln zu kennen, sondern sie zu dosieren. Zu viele wirken schlampig, zu wenige distanziert.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['b2-modalpartikeln'],
    tags: ['modalpartikeln', 'register', 'gesprochen'],
    lesson: {
      overview: 'Modalpartikeln lassen sich kombinieren. Die Kombination sagt oft mehr über die Beziehung als über den Inhalt.',
      coreRule: 'Die Reihenfolge ist weitgehend fest, und mehr als zwei Partikeln in einem Satz wirken selten gut.',
      detailedExplanation: [
        'Häufige Kombinationen sind doch mal, ja wohl, denn eigentlich und doch eigentlich.',
        'Komm doch mal vorbei ist freundlicher als beide Partikeln einzeln.',
        'Das ist ja wohl nicht dein Ernst drückt Empörung aus — die Kombination trägt die ganze Wirkung.',
        'Was hast du dir denn eigentlich dabei gedacht? klingt vorwurfsvoll, obwohl kein einziges Wort vorwirft.',
        'Partikeln gehören in die gesprochene Sprache und in persönliche Nachrichten.',
        'In einer formellen Mail oder einem Bericht wirken sie fehl am Platz.',
        'Achtung: Zwei Partikeln sind die Obergrenze. Drei klingen nicht vertrauter, sondern unbeholfen.',
      ],
      structurePatterns: [
        'doch mal — freundliche Aufforderung',
        'ja wohl — Empörung oder starke Annahme',
        'denn eigentlich — vorwurfsvolle Frage',
        'Register: gesprochen ja, formell nein',
      ],
      memoryTips: [
        'Lies den Satz ohne Partikeln. Bleibt er höflich, kannst du eine hinzufügen — mehr selten.',
        'In einer Bewerbung oder einem Bericht gehört keine einzige Partikel.',
      ],
      commonMistakes: [
        {
          mistake: 'Sehr geehrte Frau Weber, könnten Sie mir doch mal eben die Unterlagen schicken?',
          whyWrong: 'Partikeln passen nicht ins formelle Register.',
          correctForm: 'Sehr geehrte Frau Weber, könnten Sie mir die Unterlagen zusenden?',
        },
        {
          mistake: 'Komm doch mal eben schnell halt vorbei.',
          whyWrong: 'Vier Partikeln wirken unbeholfen, nicht freundlich.',
          correctForm: 'Komm doch mal vorbei.',
        },
      ],
      examples: [
        { german: 'Komm doch mal vorbei, wenn du in der Nähe bist.', english: 'Freundliche, offene Einladung.', breakdown: 'doch mal als Paar.' },
        { german: 'Das ist ja wohl nicht dein Ernst.', english: 'Empörung durch Kombination.', breakdown: 'ja wohl trägt die Wirkung.' },
        { german: 'Was hast du dir denn dabei gedacht?', english: 'Vorwurf ohne vorwurfsvolles Wort.', breakdown: 'denn in der W-Frage.' },
        { german: 'Das war ja klar, dass es wieder länger dauert.', english: 'ja markiert das Erwartete.', breakdown: 'Leicht resigniert.' },
        { german: 'Du könntest ihn ja mal anrufen.', english: 'Vorsichtiger Vorschlag.', breakdown: 'ja mal plus Konjunktiv II.' },
        { german: 'Sag mal, hast du eigentlich schon geantwortet?', english: 'Beiläufige Erinnerung.', breakdown: 'Sag mal leitet ein.' },
        { german: 'Das ist eben nicht so einfach, wie es aussieht.', english: 'eben als Resignation.', breakdown: 'Schließt die Diskussion ab.' },
        { german: 'Da kann man wohl nichts machen.', english: 'wohl als vorsichtige Feststellung.', breakdown: 'Milder als eben.' },
      ],
      comparisons: [
        {
          concept: 'doch mal oder nur mal?',
          explanation: 'Komm mal vorbei ist eine beiläufige Einladung. Komm doch mal vorbei setzt voraus, dass der andere eigentlich schon wollte, und wirkt dadurch wärmer. Der Unterschied ist klein und in der Wirkung deutlich.',
        },
      ],
      quickSummary: [
        'Höchstens zwei Partikeln pro Satz.',
        'Die Kombination trägt oft die ganze Wirkung.',
        'Im formellen Register haben sie nichts verloren.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Wie viele Partikeln pro Satz sind sinnvoll?', answer: 'Höchstens zwei', explanation: 'Mehr wirkt unbeholfen.' },
        { question: 'Gehören Partikeln in eine formelle Mail?', answer: 'Nein', explanation: 'Sie gehören in die gesprochene Sprache.' },
        { question: 'Was drückt „ja wohl" aus?', answer: 'Empörung oder eine starke Annahme', explanation: 'Das ist ja wohl nicht dein Ernst.' },
      ],
      multipleChoice: [
        { question: 'Welcher Satz passt in eine formelle Mail?', options: ['Könnten Sie mir das doch mal schicken?', 'Könnten Sie mir das zusenden?', 'Schick mir das mal eben.'], correctIndex: 1, explanation: 'Formell heißt ohne Partikeln.' },
        { question: 'Was drückt „Das ist ja wohl nicht dein Ernst" aus?', options: ['Zustimmung', 'Empörung', 'Gleichgültigkeit'], correctIndex: 1, explanation: 'Die Kombination trägt die Wirkung.' },
        { question: 'Welche Kombination lädt freundlich ein?', options: ['doch mal', 'ja wohl', 'denn eigentlich'], correctIndex: 0, explanation: 'Komm doch mal vorbei.' },
        { question: 'Wie viele Partikeln sind in „Komm doch mal eben schnell halt vorbei" zu viel?', options: ['Keine', 'Zwei zu viel', 'Alle'], correctIndex: 1, explanation: 'Zwei sind die Obergrenze.' },
        { question: 'Was drückt „Das war ja klar" aus?', options: ['Überraschung', 'Etwas Erwartetes', 'Eine Frage'], correctIndex: 1, explanation: 'ja markiert das Erwartete.' },
        { question: 'Welche Partikel klingt am resigniertesten?', options: ['eben', 'mal', 'denn'], correctIndex: 0, explanation: 'Das ist eben so.' },
        { question: 'Was macht „denn" in einer W-Frage?', options: ['Sie wird schärfer', 'Sie wird freundlicher oder vorwurfsvoll', 'Sie wird formeller'], correctIndex: 1, explanation: 'Der Ton entscheidet.' },
      ],
      fillInTheBlank: [
        { sentence: 'Komm ___ ___ vorbei, wenn du Zeit hast. (freundlich, zwei Wörter)', answer: 'doch mal', explanation: 'Die häufigste freundliche Kombination.' },
        { sentence: 'Das ist ___ ___ nicht dein Ernst! (Empörung)', answer: 'ja wohl', explanation: 'Die Kombination trägt die Wirkung.' },
        { sentence: 'Was hast du dir ___ dabei gedacht? (vorwurfsvoll)', answer: 'denn', explanation: 'denn in der W-Frage.' },
        { sentence: 'Das war ___ klar. (erwartet)', answer: 'ja', explanation: 'ja markiert das Erwartete.' },
        { sentence: 'Da kann man ___ nichts machen. (vorsichtig)', answer: 'wohl', explanation: 'Milder als eben.' },
        { sentence: 'Du könntest ihn ___ mal anrufen. (Vorschlag)', answer: 'ja', explanation: 'ja mal plus Konjunktiv II.' },
      ],
      sentenceBuild: [
        { prompt: 'Freundlich einladen: Besuch mich, wenn du in der Nähe bist.', correctAnswer: 'Komm doch mal vorbei, wenn du in der Nähe bist.', explanation: 'doch mal als Paar.' },
        { prompt: 'Formell, ohne Partikeln: Schick mir das doch mal.', correctAnswer: 'Könnten Sie mir das bitte zusenden?', explanation: 'Formelles Register verzichtet auf Partikeln.' },
        { prompt: 'Vorsichtiger Vorschlag: Ruf ihn an.', correctAnswer: 'Du könntest ihn ja mal anrufen.', explanation: 'Konjunktiv II plus ja mal.' },
      ],
    },
    reviewCards: [
      { front: 'Die Obergrenze', back: 'Höchstens zwei Partikeln pro Satz.' },
      { front: 'Drei Kombinationen', back: 'doch mal (freundlich) · ja wohl (empört) · denn eigentlich (vorwurfsvoll).' },
      { front: 'Register', back: 'Gesprochen und privat ja, formell nein.' },
    ],
    relatedTopics: ['b2-modalpartikeln', 'c1-register-style-control'],
  }),

  createC1Topic({
    id: 'c1-idiomatik',
    category: 'Collocations',
    title: 'Idiomatik und feste Wendungen',
    shortDescription: 'Wendungen, deren Bedeutung sich nicht aus den Wörtern ergibt.',
    whyItMatters: 'Auf C1 wird erwartet, dass man Zeitungen und Gespräche versteht — und beide sind voll von Wendungen, die wörtlich keinen Sinn ergeben.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['c1-verb-noun-collocations'],
    tags: ['idiomatik', 'redewendungen', 'kollokation'],
    lesson: {
      overview: 'Eine feste Wendung hat eine Bedeutung, die man aus den einzelnen Wörtern nicht ableiten kann.',
      coreRule: 'Feste Wendungen lernt man ganz. Einzelne Wörter darin lassen sich nicht austauschen.',
      detailedExplanation: [
        'etwas auf die lange Bank schieben heißt aufschieben. Mit einer Bank hat es nichts zu tun.',
        'ins Gewicht fallen heißt eine Rolle spielen: Diese Kosten fallen kaum ins Gewicht.',
        'zur Sprache kommen heißt angesprochen werden: Das Thema kam gestern zur Sprache.',
        'aus dem Ruder laufen heißt außer Kontrolle geraten.',
        'unter vier Augen heißt zu zweit und vertraulich.',
        'auf dem Spiel stehen heißt gefährdet sein: Der Ruf des Unternehmens steht auf dem Spiel.',
        'Viele Wendungen haben ein festes Register: Umgangssprachliches gehört nicht in einen Bericht.',
        'Achtung: Wörtlich übersetzte Wendungen aus der eigenen Sprache klingen fast immer falsch.',
      ],
      structurePatterns: [
        'etwas auf die lange Bank schieben = aufschieben',
        'ins Gewicht fallen = eine Rolle spielen',
        'zur Sprache kommen = angesprochen werden',
        'auf dem Spiel stehen = gefährdet sein',
      ],
      memoryTips: [
        'Notiere jede Wendung mit einem ganzen Beispielsatz. Einzeln bleibt sie nicht hängen.',
        'Prüfe das Register, bevor du eine Wendung in einen formellen Text setzt.',
      ],
      commonMistakes: [
        {
          mistake: 'Wir sollten das auf die kurze Bank schieben.',
          whyWrong: 'In festen Wendungen lässt sich kein Wort austauschen.',
          correctForm: 'Wir sollten das nicht auf die lange Bank schieben.',
        },
        {
          mistake: 'Das Thema kam gestern zur Rede.',
          whyWrong: 'Die feste Wendung heißt zur Sprache kommen.',
          correctForm: 'Das Thema kam gestern zur Sprache.',
        },
      ],
      examples: [
        { german: 'Die Entscheidung wurde monatelang auf die lange Bank geschoben.', english: 'Immer wieder aufgeschoben.', breakdown: 'Feste Wendung, kein Wort austauschbar.' },
        { german: 'Diese Zusatzkosten fallen kaum ins Gewicht.', english: 'Sie spielen kaum eine Rolle.', breakdown: 'ins Gewicht fallen.' },
        { german: 'Das Thema kam in der gestrigen Sitzung zur Sprache.', english: 'Es wurde angesprochen.', breakdown: 'zur Sprache kommen.' },
        { german: 'Das Projekt drohte völlig aus dem Ruder zu laufen.', english: 'Außer Kontrolle geraten.', breakdown: 'Mit drohen zu kombiniert.' },
        { german: 'Das sollten wir besser unter vier Augen besprechen.', english: 'Vertraulich, zu zweit.', breakdown: 'unter vier Augen.' },
        { german: 'Hier steht die Glaubwürdigkeit der Behörde auf dem Spiel.', english: 'Sie ist gefährdet.', breakdown: 'auf dem Spiel stehen.' },
        { german: 'Der Vorschlag stieß auf breite Zustimmung.', english: 'Kollokation: stoßen auf.', breakdown: 'auf Zustimmung stoßen.' },
        { german: 'Damit hat sie den Nagel auf den Kopf getroffen.', english: 'Genau das Richtige gesagt.', breakdown: 'Umgangssprachlich, aber weit verbreitet.' },
      ],
      comparisons: [
        {
          concept: 'Feste Wendung oder Kollokation?',
          explanation: 'auf die lange Bank schieben ist eine Wendung: Die Bedeutung ist neu. auf Zustimmung stoßen ist eine Kollokation: Die Wörter bedeuten, was sie sagen, nur die Kombination ist fest. Beide lernt man als Einheit.',
        },
      ],
      quickSummary: [
        'Feste Wendungen lernt man ganz, nicht in Teilen.',
        'Kein Wort darin lässt sich austauschen.',
        'Das Register entscheidet, wo eine Wendung passt.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Was heißt „auf die lange Bank schieben"?', answer: 'Immer wieder aufschieben', explanation: 'Mit einer Bank hat es nichts zu tun.' },
        { question: 'Was heißt „ins Gewicht fallen"?', answer: 'Eine Rolle spielen', explanation: 'Diese Kosten fallen kaum ins Gewicht.' },
        { question: 'Kann man Wörter in einer festen Wendung austauschen?', answer: 'Nein', explanation: 'Die Wendung ist eine Einheit.' },
      ],
      multipleChoice: [
        { question: 'Was bedeutet „aus dem Ruder laufen"?', options: ['Schneller werden', 'Außer Kontrolle geraten', 'Zu Ende gehen'], correctIndex: 1, explanation: 'Häufig in Berichten über Projekte.' },
        { question: 'Was bedeutet „unter vier Augen"?', options: ['Vor Publikum', 'Vertraulich zu zweit', 'Schriftlich'], correctIndex: 1, explanation: 'Ein Gespräch ohne Dritte.' },
        { question: 'Was bedeutet „auf dem Spiel stehen"?', options: ['Gewonnen sein', 'Gefährdet sein', 'Geplant sein'], correctIndex: 1, explanation: 'Der Ruf steht auf dem Spiel.' },
        { question: 'Welche Form ist richtig?', options: ['zur Rede kommen', 'zur Sprache kommen', 'zum Sprechen kommen'], correctIndex: 1, explanation: 'Die feste Wendung lautet zur Sprache kommen.' },
        { question: 'Ergänze: Der Vorschlag stieß ___ breite Zustimmung.', options: ['auf', 'an', 'in'], correctIndex: 0, explanation: 'stoßen auf + Akkusativ.' },
        { question: 'Was bedeutet „den Nagel auf den Kopf treffen"?', options: ['Sich irren', 'Genau das Richtige sagen', 'Etwas beschädigen'], correctIndex: 1, explanation: 'Umgangssprachlich, aber verbreitet.' },
        { question: 'Was unterscheidet Wendung und Kollokation?', options: ['Nichts', 'Bei der Wendung ist die Bedeutung neu', 'Die Länge'], correctIndex: 1, explanation: 'Kollokationen bedeuten, was sie sagen.' },
      ],
      fillInTheBlank: [
        { sentence: 'Die Entscheidung wurde auf die lange ___ geschoben.', answer: 'Bank', explanation: 'Feste Wendung für aufschieben.' },
        { sentence: 'Diese Zusatzkosten fallen kaum ins ___.', answer: 'Gewicht', explanation: 'ins Gewicht fallen = eine Rolle spielen.' },
        { sentence: 'Das Thema kam gestern zur ___.', answer: 'Sprache', explanation: 'zur Sprache kommen.' },
        { sentence: 'Das Projekt drohte aus dem ___ zu laufen.', answer: 'Ruder', explanation: 'Außer Kontrolle geraten.' },
        { sentence: 'Das besprechen wir besser unter vier ___.', answer: 'Augen', explanation: 'Vertraulich zu zweit.' },
        { sentence: 'Der Vorschlag stieß ___ breite Zustimmung.', answer: 'auf', explanation: 'stoßen auf + Akkusativ.' },
      ],
      sentenceBuild: [
        { prompt: 'Mit Wendung: Die Entscheidung wurde immer wieder aufgeschoben.', correctAnswer: 'Die Entscheidung wurde auf die lange Bank geschoben.', explanation: 'Feste Wendung.' },
        { prompt: 'Mit Wendung: Diese Kosten spielen kaum eine Rolle.', correctAnswer: 'Diese Kosten fallen kaum ins Gewicht.', explanation: 'ins Gewicht fallen.' },
        { prompt: 'Mit Wendung: Der Ruf der Behörde ist gefährdet.', correctAnswer: 'Der Ruf der Behörde steht auf dem Spiel.', explanation: 'auf dem Spiel stehen.' },
      ],
    },
    reviewCards: [
      { front: 'auf die lange Bank schieben', back: 'Immer wieder aufschieben.' },
      { front: 'ins Gewicht fallen', back: 'Eine Rolle spielen, spürbar sein.' },
      { front: 'Die Regel für Wendungen', back: 'Ganz lernen — kein Wort ist austauschbar.' },
    ],
    relatedTopics: ['c1-verb-noun-collocations', 'c1-register-style-control'],
  }),
];
