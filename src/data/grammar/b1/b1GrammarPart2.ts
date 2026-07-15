import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart2: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-genitive-intro-articles',
    category: 'Cases',
    title: 'Der Genitiv — der Anfang',
    shortDescription: 'Besitz und formelle Beziehungen mit des, der, des, der.',
    whyItMatters: 'Der Genitiv steht in offiziellen Briefen, in geschriebenen Texten, auf Schildern und in formellen Ausdrücken.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['a2-article-changes-map'],
    tags: ['genitive', 'cases', 'formal German'],
    lesson: {
      overview: 'Der Genitiv zeigt meistens einen Besitz oder eine Beziehung — vor allem im geschriebenen und formellen Deutsch.',
      coreRule: 'Die Artikel im Genitiv: des (maskulin/neutral Singular), der (feminin Singular), der (Plural).',
      detailedExplanation: [
        'Maskulin und neutral bekommen im Singular meistens ein -s oder -es am Nomen: des Vertrags, des Kindes.',
        'Feminine Nomen und Nomen im Plural bekommen keine Endung: der Wohnung, der Dokumente.',
        'Im Gespräch nimmt man oft „von“ + Dativ statt Genitiv: der Schlüssel von meinem Bruder.',
        'In formellen Texten steht weiter der Genitiv: die Prüfung des Antrags.',
        'Auf B1 sollst du den Genitiv erkennen und die häufigen formellen Ausdrücke benutzen.'
      ],
      structurePatterns: [
        'des Mannes / des Vertrags',
        'der Frau / der Wohnung',
        'des Kindes / des Formulars',
        'der Leute / der Dokumente'
      ],
      memoryTips: [
        'Maskulin und neutral: des + Nomen mit -s.',
        '„von“ + Dativ im Gespräch, Genitiv im Text.'
      ],
      commonMistakes: [
        { mistake: 'Das -s oder -es am maskulinen oder neutralen Nomen vergessen.', whyWrong: 'Im Genitiv Singular bekommt auch das Nomen eine Endung.', correctForm: 'die Kopie des Vertrags' },
        { mistake: 'In formellen Ausdrücken „dem“ statt „des“ benutzen.', whyWrong: '„dem“ ist Dativ, „des“ ist Genitiv (maskulin/neutral).', correctForm: 'wegen des Termins' },
        { mistake: 'Den Genitiv im lockeren Gespräch zu oft benutzen.', whyWrong: 'Im Alltag klingt „von“ + Dativ natürlicher.', correctForm: 'der Schlüssel von meinem Bruder' }
      ],
      examples: [
        { german: 'Die Prüfung des Antrags dauert zwei Wochen.', english: 'Wessen Prüfung? Die des Antrags — maskulin, also „des“ + -s.', breakdown: 'des Antrags = Genitiv maskulin.' },
        { german: 'Die Adresse der Vermieterin steht im Vertrag.', english: 'Feminin → „der“, das Nomen bleibt gleich.', breakdown: 'der Vermieterin = Genitiv feminin.' },
        { german: 'Das Ende des Kurses ist im Juli.', english: 'Maskulin → des Kurses.', breakdown: 'des Kurses = Genitiv maskulin.' },
        { german: 'Die Bearbeitung der Dokumente hat begonnen.', english: 'Im Plural heißt der Artikel „der“.', breakdown: 'der Dokumente = Genitiv Plural.' },
        { german: 'Wegen des Streiks fahren keine Züge.', english: '„wegen“ steht in formellen Texten mit dem Genitiv.', breakdown: 'wegen + Genitiv.' },
        { german: 'Der Preis des Tickets ist gestiegen.', english: 'Neutral → des Tickets.', breakdown: 'des Tickets = Genitiv neutral.' }
      ],
      comparisons: [
        { concept: 'Genitiv oder „von“ + Dativ?', explanation: 'Der Genitiv klingt geschrieben und formell. „von“ + Dativ klingt normal im Gespräch.' }
      ],
      quickSummary: [
        'Der Genitiv zeigt Besitz oder eine Beziehung.',
        'Die Artikel: des, der, des, der.',
        'Maskulin und neutral im Singular: Nomen mit -s oder -es.',
        'Sehr häufig in formellen Texten.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wie heißt der Genitiv-Artikel bei maskulin und neutral im Singular?', answer: 'des', explanation: 'Maskulin und neutral im Genitiv Singular: des.' }],
      fillInTheBlank: [{ sentence: 'Die Prüfung ___ Antrags dauert lange. (der Antrag)', answer: 'des', explanation: '„Antrag“ ist maskulin: des Antrags.' }],
      multipleChoice: [{ question: 'Wähle den formellen Genitiv-Ausdruck.', options: ['die Kopie dem Vertrag', 'die Kopie des Vertrags', 'die Kopie den Vertrag'], correctIndex: 1, explanation: '„des Vertrags“ ist der Genitiv maskulin.' }],
      sentenceBuild: [{ prompt: 'Sag: Das Ticket hat einen hohen Preis. (mit Genitiv)', correctAnswer: 'Der Preis des Tickets ist hoch.', explanation: '„Ticket“ ist neutral: des Tickets.' }]
    },
    reviewCards: [
      { front: 'Die Artikel im Genitiv', back: 'des, der, des, der' },
      { front: 'Formeller Grund', back: 'wegen des Streiks' }
    ],
    relatedTopics: ['b1-genitive-names-possession', 'b1-n-declension-weak-masculine']
  }),
  createB1Topic({
    id: 'b1-genitive-names-possession',
    category: 'Cases',
    title: 'Genitiv bei Namen und Besitz',
    shortDescription: 'Namen mit -s, „von“ + Dativ und der Genitiv im Text.',
    whyItMatters: 'Du brauchst den Besitz für Personen, Dokumente, den Arbeitsplatz, den Vermieter und für formelle Texte.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['b1-genitive-intro-articles'],
    tags: ['genitive', 'names', 'possession'],
    lesson: {
      overview: 'Im Deutschen zeigst du Besitz mit Name + s, mit dem Genitiv oder mit „von“ + Dativ.',
      coreRule: 'Namen bekommen -s. Formelle Ausdrücke nehmen den Genitiv. Im Gespräch nimmst du „von“ + Dativ.',
      detailedExplanation: [
        'Namen bekommen ein -s, ohne Apostroph: Annas Wohnung, Peters Auto.',
        'Endet der Name schon auf einen s-Laut, schreibt man einen Apostroph: Max’ Wohnung.',
        'Formelle Ausdrücke nehmen den Genitiv: die Entscheidung des Amtes.',
        'Im Alltag sagt man oft „von“ + Dativ: die Wohnung von Anna.',
        'Schreib nie „Anna’s“ — das ist im Deutschen falsch.'
      ],
      structurePatterns: [
        'Annas Wohnung',
        'Peters Konto',
        'Max’ Vertrag',
        'die Entscheidung des Amtes',
        'die Wohnung von meiner Schwester'
      ],
      memoryTips: [
        'Namen: -s, normalerweise ohne Apostroph.',
        '„von“ + Dativ ist deine sichere Lösung beim Sprechen.'
      ],
      commonMistakes: [
        { mistake: '„Anna’s Wohnung“ schreiben.', whyWrong: 'Im Deutschen steht bei normalen Namen kein Apostroph.', correctForm: 'Annas Wohnung' },
        { mistake: 'Den Genitiv benutzen, wo „von“ natürlicher klingt.', whyWrong: 'Im Gespräch nimmt man meistens „von“ + Dativ.', correctForm: 'Das ist das Auto von meinem Bruder.' },
        { mistake: 'In formellen Ausdrücken den Artikel vergessen.', whyWrong: 'Der formelle Besitz braucht „des“ oder „der“.', correctForm: 'die Entscheidung des Amtes' }
      ],
      examples: [
        { german: 'Annas Wohnung liegt in Neukölln.', english: 'Name + s, ohne Apostroph.', breakdown: 'Anna → Annas.' },
        { german: 'Peters Konto wurde gesperrt.', english: 'Auch hier: Name + s.', breakdown: 'Peter → Peters.' },
        { german: 'Max’ Vertrag endet im Juni.', english: '„Max“ endet schon auf einen s-Laut — deshalb nur ein Apostroph.', breakdown: 'Name auf s-Laut → Apostroph.' },
        { german: 'Die Antwort des Amtes kam gestern.', english: 'Der formelle Genitiv.', breakdown: 'des Amtes = Genitiv neutral.' },
        { german: 'Das ist der Schlüssel von meiner Nachbarin.', english: 'So sagt man es im Gespräch.', breakdown: 'von + Dativ.' },
        { german: 'Die Nummer der Versicherung steht im Brief.', english: 'Feminin → der Versicherung.', breakdown: 'der Versicherung = Genitiv feminin.' }
      ],
      comparisons: [
        { concept: 'Geschrieben oder gesprochen?', explanation: 'Der Genitiv ist kurz und formell. „von“ + Dativ klingt im Alltag natürlich.' }
      ],
      quickSummary: [
        'Namen bekommen ein -s.',
        'Kein Apostroph bei normalen Namen.',
        'Formeller Besitz: Genitiv.',
        'Besitz im Gespräch: „von“ + Dativ.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wie schreibt man „die Wohnung von Anna“ mit dem Namen zuerst?', answer: 'Annas Wohnung', explanation: 'Name + s, ohne Apostroph.' }],
      fillInTheBlank: [{ sentence: 'Die Entscheidung ___ Amtes ist wichtig. (das Amt)', answer: 'des', explanation: '„Amt“ ist neutral: des Amtes.' }],
      multipleChoice: [{ question: 'Welche Schreibweise ist im Deutschen richtig?', options: ['Anna’s Wohnung', 'Annas Wohnung', 'Anna Wohnung'], correctIndex: 1, explanation: 'Bei Namen steht ein -s ohne Apostroph.' }],
      sentenceBuild: [{ prompt: 'Sag: Das Amt hat heute geantwortet. (mit Genitiv, im Präteritum)', correctAnswer: 'Die Antwort des Amtes kam heute.', explanation: 'Formeller Genitiv: des Amtes.' }]
    },
    reviewCards: [
      { front: 'Besitz bei einem Namen', back: 'Annas Wohnung' },
      { front: 'Besitz im Gespräch', back: '„von“ + Dativ' }
    ],
    relatedTopics: ['b1-genitive-intro-articles', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-dative-plural-n-rule',
    category: 'Cases',
    title: 'Die -n-Regel im Dativ Plural',
    shortDescription: 'Viele Nomen bekommen im Dativ Plural ein zusätzliches -n.',
    whyItMatters: 'Diese kleine Endung brauchst du ständig nach mit, bei, von, zu, aus, seit und nach.',
    difficulty: 'medium',
    estimatedMinutes: 18,
    prerequisites: ['a2-dative-prepositions'],
    tags: ['dative', 'plural', 'noun endings'],
    lesson: {
      overview: 'Im Dativ Plural bekommen viele Nomen ein extra -n. Aber nur dann, wenn der Plural nicht schon auf -n oder -s endet.',
      coreRule: 'Dativ Plural: den + Nomen im Plural + oft -n. mit den Kindern, bei den Freunden, von den Kollegen.',
      detailedExplanation: [
        'Der Artikel im Dativ Plural ist immer „den“.',
        'Endet der Plural nicht auf -n oder -s, kommt ein -n dazu: Kinder → Kindern.',
        'Endet der Plural schon auf -n, kommt kein zweites -n: Frauen → Frauen.',
        'Endet der Plural auf -s, kommt normalerweise kein -n: Autos → Autos.',
        'Diese Regel ist besonders nach den Dativ-Präpositionen wichtig.'
      ],
      structurePatterns: [
        'mit den Kindern',
        'bei den Freunden',
        'von den Kollegen',
        'mit den Frauen',
        'mit den Autos'
      ],
      memoryTips: [
        'Dativ Plural: den + Nomen + -n.',
        'Kein extra -n, wenn der Plural schon auf -n oder -s endet.'
      ],
      commonMistakes: [
        { mistake: '„mit den Kinder“ sagen.', whyWrong: '„Kinder“ braucht im Dativ Plural ein -n.', correctForm: 'mit den Kindern' },
        { mistake: 'Bei „Autos“ noch ein -n anhängen.', whyWrong: 'Ein Plural auf -s bekommt kein extra -n.', correctForm: 'mit den Autos' },
        { mistake: 'Im Dativ Plural „die“ benutzen.', whyWrong: 'Der Artikel im Dativ Plural ist „den“.', correctForm: 'bei den Freunden' }
      ],
      examples: [
        { german: 'Ich spiele mit den Kindern im Park.', english: 'Der Plural endet nicht auf -n, deshalb kommt ein -n dazu.', breakdown: 'Kinder → Kindern.' },
        { german: 'Wir sprechen mit den Nachbarn.', english: '„Nachbarn“ endet schon auf -n — kein zweites -n.', breakdown: 'Nachbarn bleibt Nachbarn.' },
        { german: 'Sie fährt mit den Kollegen zur Messe.', english: 'Auch „Kollegen“ endet schon auf -n.', breakdown: 'Kollegen bleibt Kollegen.' },
        { german: 'Ich komme mit den neuen Freunden.', english: 'Freunde → Freunden, und das Adjektiv endet auf -en.', breakdown: 'Freunde → Freunden.' },
        { german: 'Der Parkplatz ist hinter den Autos.', english: 'Plural auf -s → kein extra -n.', breakdown: 'Autos bleibt Autos.' },
        { german: 'Seit den Ferien arbeitet er mehr.', english: '„seit“ verlangt den Dativ.', breakdown: 'seit + Dativ Plural.' }
      ],
      comparisons: [
        { concept: 'Artikel und Nomen zeigen den Dativ', explanation: 'Der Artikel wird zu „den“ — und viele Nomen bekommen zusätzlich ein -n.' }
      ],
      quickSummary: [
        'Der Artikel im Dativ Plural ist „den“.',
        'Viele Nomen bekommen ein -n.',
        'Kein extra -n nach -n oder -s.',
        'Sehr häufig nach den Dativ-Präpositionen.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wie heißt der Dativ Plural von „die Kinder“?', answer: 'den Kindern', explanation: 'Artikel „den“ plus Nomen mit -n.' }],
      fillInTheBlank: [{ sentence: 'Ich arbeite mit den ___. (Kollege, Plural)', answer: 'Kollegen', explanation: '„Kollegen“ endet schon auf -n.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Ausdruck.', options: ['mit den Kinder', 'mit die Kindern', 'mit den Kindern'], correctIndex: 2, explanation: 'Dativ Plural: den Kindern.' }],
      sentenceBuild: [{ prompt: 'Sag: Du sprichst mit den Freunden.', correctAnswer: 'Ich spreche mit den Freunden.', explanation: '„Freunde“ bekommt im Dativ Plural ein -n.' }]
    },
    reviewCards: [
      { front: 'Muster im Dativ Plural', back: 'den + Nomen im Plural + oft -n' },
      { front: 'mit den Kindern', back: 'Kinder → Kindern' }
    ],
    relatedTopics: ['b1-n-declension-weak-masculine', 'b1-adjective-endings-deeper-review']
  }),
  createB1Topic({
    id: 'b1-n-declension-weak-masculine',
    category: 'Cases',
    title: 'Die n-Deklination (schwache maskuline Nomen)',
    shortDescription: 'Formen wie den Studenten, dem Kollegen und des Patienten.',
    whyItMatters: 'Diese Nomen bezeichnen fast immer Menschen: Studenten, Kollegen, Kunden, Patienten und Beamte.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-accusative-vs-dative', 'b1-genitive-intro-articles'],
    tags: ['n-declension', 'weak nouns', 'cases'],
    lesson: {
      overview: 'Manche maskulinen Nomen bekommen in JEDEM Fall ein -n oder -en — nur im Nominativ Singular nicht.',
      coreRule: 'der Student, der Kollege, der Kunde, der Patient → den/dem/des Studenten, Kollegen, Kunden, Patienten.',
      detailedExplanation: [
        'Im Nominativ Singular steht die Grundform: Der Student wartet.',
        'Im Akkusativ, Dativ und Genitiv Singular kommt -en oder -n dazu: den Studenten, dem Studenten, des Studenten.',
        'Die meisten dieser Nomen bezeichnen Menschen oder Tiere.',
        'Häufig auf B1: der Student, der Kollege, der Kunde, der Patient, der Nachbar, der Herr.',
        '„der Herr“ wird zu „Herrn“: Ich frage den Herrn.'
      ],
      structurePatterns: [
        'der Student → den/dem/des Studenten',
        'der Kollege → den/dem/des Kollegen',
        'der Kunde → den/dem/des Kunden',
        'der Herr → den/dem/des Herrn'
      ],
      memoryTips: [
        'Diese Nomen bezeichnen fast immer Menschen.',
        'Endet ein maskulines Nomen für eine Person auf -e, gehört es meistens zur n-Deklination.'
      ],
      commonMistakes: [
        { mistake: '„Ich frage den Student“ sagen.', whyWrong: '„Student“ gehört zur n-Deklination und braucht -en.', correctForm: 'Ich frage den Studenten.' },
        { mistake: '„mit dem Kollege“ sagen.', whyWrong: '„Kollege“ bekommt im Dativ ein -n.', correctForm: 'mit dem Kollegen' },
        { mistake: '„Herrn“ vergessen.', whyWrong: '„Herr“ hat außerhalb des Nominativs die Form „Herrn“.', correctForm: 'Ich schreibe Herrn Müller später.' }
      ],
      examples: [
        { german: 'Der Student wartet vor dem Büro.', english: 'Nominativ Singular — hier steht die Grundform.', breakdown: 'Nominativ: der Student.' },
        { german: 'Ich frage den Studenten nach dem Raum.', english: '„fragen“ verlangt den Akkusativ, deshalb -en.', breakdown: 'Akkusativ: den Studenten.' },
        { german: 'Ich helfe dem Kollegen mit dem Drucker.', english: '„helfen“ verlangt den Dativ, deshalb -n.', breakdown: 'Dativ: dem Kollegen.' },
        { german: 'Die Ärztin untersucht den Patienten.', english: 'Akkusativ → den Patienten.', breakdown: 'Akkusativ: den Patienten.' },
        { german: 'Wir antworten dem Kunden morgen.', english: '„antworten“ verlangt den Dativ.', breakdown: 'Dativ: dem Kunden.' },
        { german: 'Die E-Mail des Kunden war sehr höflich.', english: 'Auch im Genitiv steht die Form mit -n.', breakdown: 'Genitiv: des Kunden.' }
      ],
      comparisons: [
        { concept: 'Normal oder n-Deklination?', explanation: 'der Lehrer → den Lehrer (normal). Aber: der Student → den Studenten.' }
      ],
      quickSummary: [
        'Diese Nomen bekommen -n oder -en in allen Fällen außer im Nominativ Singular.',
        'Sie bezeichnen fast immer Menschen.',
        'Häufig: Student, Kollege, Kunde, Patient, Nachbar, Herr.',
        'Achte auf maskuline Nomen, die auf -e enden.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wie heißt der Akkusativ von „der Student“?', answer: 'den Studenten', explanation: '„Student“ gehört zur n-Deklination.' }],
      fillInTheBlank: [{ sentence: 'Ich spreche mit dem ___. (Kollege)', answer: 'Kollegen', explanation: '„Kollege“ bekommt im Dativ ein -n.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Satz.', options: ['Ich frage den Student.', 'Ich frage den Studenten.', 'Ich frage dem Studenten.'], correctIndex: 1, explanation: '„fragen“ verlangt den Akkusativ; das Nomen bekommt -en.' }],
      sentenceBuild: [{ prompt: 'Sag: Ihr antwortet dem Kunden. (mit „wir“)', correctAnswer: 'Wir antworten dem Kunden.', explanation: '„antworten“ verlangt den Dativ; Kunde → Kunden.' }]
    },
    reviewCards: [
      { front: '„der Student“ im Akkusativ', back: 'den Studenten' },
      { front: '„der Kollege“ nach „mit“', back: 'mit dem Kollegen' }
    ],
    relatedTopics: ['b1-dative-plural-n-rule', 'b1-genitive-intro-articles']
  }),
  createB1Topic({
    id: 'b1-adjective-endings-deeper-review',
    category: 'Cases',
    title: 'Adjektivendungen — die große Wiederholung',
    shortDescription: 'Die Endungen nach dem bestimmten Artikel, nach „ein“ und ganz ohne Artikel.',
    whyItMatters: 'Auf B1 schreibst du Ausdrücke wie „mit dem neuen Vertrag“ und „wegen eines wichtigen Termins“. Da muss die Endung sitzen.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['a2-adjective-endings-definite', 'a2-adjective-endings-indefinite', 'a2-adjective-endings-no-article'],
    tags: ['adjective endings', 'cases', 'declension'],
    lesson: {
      overview: 'Ein Adjektiv vor einem Nomen bekommt immer eine Endung. Die Endung zeigt Fall, Genus und Numerus.',
      coreRule: 'Nach der/die/das endet das Adjektiv meistens auf -e oder -en. Nach „ein“ oder ohne Artikel muss das Adjektiv das Signal selbst tragen.',
      detailedExplanation: [
        'Mit bestimmtem Artikel: der neue Vertrag, den neuen Vertrag, mit dem neuen Vertrag.',
        'Mit „ein“: ein wichtiger Termin, einen wichtigen Termin, mit einem wichtigen Termin.',
        'Ohne Artikel: wichtiger Termin, frische Milch, kaltes Wasser.',
        'Im Dativ und im Plural endet das Adjektiv sehr oft auf -en.',
        'Lerne ganze Ausdrücke auswendig. Das ist schneller, als jedes Mal neu zu rechnen.'
      ],
      structurePatterns: [
        'der neue Vertrag / den neuen Vertrag / mit dem neuen Vertrag',
        'ein wichtiger Termin / einen wichtigen Termin / mit einem wichtigen Termin',
        'frischer Kaffee / frische Milch / kaltes Wasser',
        'die wichtigen Unterlagen'
      ],
      memoryTips: [
        'Nach der/die/das: fast immer -e oder -en.',
        'Wenn „ein“ keine Endung hat, trägt das Adjektiv das Signal: ein wichtiger Termin.'
      ],
      commonMistakes: [
        { mistake: '„ein wichtige Termin“ sagen.', whyWrong: '„ein“ zeigt hier nichts. Deshalb braucht das Adjektiv das -er.', correctForm: 'ein wichtiger Termin' },
        { mistake: '„mit dem neue Vertrag“ sagen.', whyWrong: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.', correctForm: 'mit dem neuen Vertrag' },
        { mistake: 'Nach „sein“ eine Endung anhängen.', whyWrong: 'Steht das Adjektiv nach sein/werden/bleiben, hat es keine Endung.', correctForm: 'Der Vertrag ist wichtig.' }
      ],
      examples: [
        { german: 'Ich habe einen wichtigen Termin beim Amt.', english: 'Nach „einen“ (maskulin Akkusativ) endet das Adjektiv auf -en.', breakdown: 'einen + wichtigen.' },
        { german: 'Mit dem neuen Vertrag bin ich zufrieden.', english: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.', breakdown: 'dem + neuen.' },
        { german: 'Wir suchen eine günstigere Wohnung.', english: 'Feminin im Akkusativ: eine + Adjektiv auf -e.', breakdown: 'eine + günstigere.' },
        { german: 'Frische Brötchen gibt es beim Bäcker.', english: 'Ohne Artikel trägt das Adjektiv die Endung allein.', breakdown: 'ohne Artikel, Plural.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'Nach „die“ im Plural endet das Adjektiv auf -en.', breakdown: 'die + fehlenden.' },
        { german: 'Wegen eines wichtigen Problems rufe ich an.', english: 'Im Genitiv: eines + Adjektiv auf -en.', breakdown: 'eines + wichtigen.' }
      ],
      comparisons: [
        { concept: 'Vor dem Nomen oder nach „sein“?', explanation: 'Vor dem Nomen: ein wichtiger Vertrag. Nach „sein“: Der Vertrag ist wichtig — ohne Endung.' }
      ],
      quickSummary: [
        'Ein Adjektiv vor einem Nomen braucht immer eine Endung.',
        'Nach der/die/das: meistens -e oder -en.',
        'Nach „ein“ und ohne Artikel: das Adjektiv trägt das Signal.',
        'Nach sein/werden/bleiben: keine Endung.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Braucht „wichtig“ in „Der Vertrag ist wichtig“ eine Endung?', answer: 'Nein', explanation: 'Nach „ist“ steht das Adjektiv ohne Endung.' }],
      fillInTheBlank: [{ sentence: 'Ich habe einen ___ Termin. (wichtig)', answer: 'wichtigen', explanation: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Ausdruck.', options: ['mit dem neuen Vertrag', 'mit dem neue Vertrag', 'mit den neuen Vertrag'], correctIndex: 0, explanation: 'Nach „dem“ im Dativ: neuen.' }],
      sentenceBuild: [{ prompt: 'Sag: Ihr sucht eine günstige Wohnung. (mit „wir“)', correctAnswer: 'Wir suchen eine günstige Wohnung.', explanation: 'Feminin im Akkusativ: eine günstige.' }]
    },
    reviewCards: [
      { front: 'Endung nach der/die/das', back: 'Meistens -e oder -en' },
      { front: 'ein + wichtig + Termin', back: 'ein wichtiger Termin' }
    ],
    relatedTopics: ['b1-adjective-endings-all-patterns', 'b1-adjective-nominalization']
  }),
  createB1Topic({
    id: 'b1-adjective-nominalization',
    category: 'Cases',
    title: 'Adjektive als Nomen — der Anfang',
    shortDescription: 'Formen wie der Alte, die Neue, etwas Schönes und nichts Wichtiges.',
    whyItMatters: 'Diese Formen stehen auf Schildern, in formellen Texten und in ganz normalen Alltagssätzen.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'nominalization', 'nouns'],
    lesson: {
      overview: 'Im Deutschen kann ein Adjektiv zu einem Nomen werden. Dann schreibt man es groß — die Adjektivendung bleibt.',
      coreRule: 'Ein Adjektiv als Nomen schreibt man groß und dekliniert es wie ein Adjektiv. Beispiele: der Alte, die Neue, etwas Wichtiges.',
      detailedExplanation: [
        'Für Menschen: der Alte, die Neue, die Kranken.',
        'Für abstrakte Dinge nimmst du etwas/nichts/viel/wenig + Adjektiv mit -es: etwas Schönes, nichts Neues.',
        'Weil das Wort wie ein Nomen funktioniert, schreibt man es groß.',
        'Die Endung hängt weiter von Artikel, Fall, Genus und Numerus ab.',
        'Auf B1 reicht es, die häufigen Ausdrücke zu kennen und etwas/nichts + Adjektiv zu benutzen.'
      ],
      structurePatterns: [
        'der Neue / die Neue / die Neuen',
        'etwas Schönes',
        'nichts Wichtiges',
        'viel Interessantes',
        'die Kranken'
      ],
      memoryTips: [
        'Funktioniert das Adjektiv wie ein Nomen? Dann schreib es groß.',
        'Nach etwas und nichts kommt fast immer die Endung -es: etwas Neues, nichts Wichtiges.'
      ],
      commonMistakes: [
        { mistake: '„etwas neues“ klein schreiben.', whyWrong: 'Ein Adjektiv als Nomen schreibt man groß.', correctForm: 'etwas Neues' },
        { mistake: 'Nach „etwas“ die Endung weglassen.', whyWrong: 'Nach „etwas“ braucht das Adjektiv die Endung -es.', correctForm: 'etwas Wichtiges' },
        { mistake: 'Das Wort wie ein normales Adjektiv behandeln.', whyWrong: 'Es funktioniert als Nomen — also groß schreiben und deklinieren.', correctForm: 'Die Neue arbeitet im Büro.' }
      ],
      examples: [
        { german: 'Gibt es etwas Neues?', english: 'Nach „etwas“ kommt die Endung -es, und das Wort wird großgeschrieben.', breakdown: 'etwas + Neues.' },
        { german: 'Ich habe nichts Wichtiges gehört.', english: 'Nach „nichts“ genauso: -es und groß.', breakdown: 'nichts + Wichtiges.' },
        { german: 'Der Neue arbeitet seit Montag bei uns.', english: 'Hier steht das Adjektiv für eine männliche Person.', breakdown: 'maskulin: der Neue.' },
        { german: 'Die Neue ist sehr freundlich.', english: 'Hier steht es für eine weibliche Person.', breakdown: 'feminin: die Neue.' },
        { german: 'In der E-Mail steht viel Interessantes.', english: 'Auch nach „viel“ kommt die Endung -es.', breakdown: 'viel + Interessantes.' },
        { german: 'Die Kranken müssen im Wartezimmer bleiben.', english: 'Im Plural steht es für eine Gruppe von Menschen.', breakdown: 'Plural: die Kranken.' }
      ],
      comparisons: [
        { concept: 'Adjektiv oder Nomen?', explanation: '„Das ist neu“ — hier ist es ein normales Adjektiv, klein. „etwas Neues“ — hier ist es ein Nomen, groß.' }
      ],
      quickSummary: [
        'Ein Adjektiv kann wie ein Nomen funktionieren.',
        'Dann schreibt man es groß.',
        'Nach etwas/nichts/viel steht die Endung -es.',
        'Sehr häufig: etwas Neues, nichts Wichtiges.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Warum schreibt man „Neues“ in „etwas Neues“ groß?', answer: 'Weil das Adjektiv hier wie ein Nomen funktioniert.', explanation: 'Adjektive als Nomen schreibt man groß.' }],
      fillInTheBlank: [{ sentence: 'Ich habe nichts ___ gehört. (wichtig)', answer: 'Wichtiges', explanation: 'Nach „nichts“ steht die Endung -es — und das Wort wird großgeschrieben.' }],
      multipleChoice: [{ question: 'Wähle die richtige Schreibweise.', options: ['etwas neues', 'etwas Neues', 'etwas neu'], correctIndex: 1, explanation: 'Groß schreiben und die Endung -es.' }],
      sentenceBuild: [{ prompt: 'Frag: Gibt es Neuigkeiten? (mit „etwas“)', correctAnswer: 'Gibt es etwas Neues?', explanation: '„etwas Neues“ ist ein sehr häufiger Ausdruck.' }]
    },
    reviewCards: [
      { front: 'Gibt es Neuigkeiten?', back: 'Gibt es etwas Neues?' },
      { front: 'Nach „nichts“', back: 'nichts Wichtiges' }
    ],
    relatedTopics: ['b1-adjective-endings-deeper-review', 'b1-indefinite-quantifier-pronouns']
  }),
  createB1Topic({
    id: 'b1-verbs-with-prepositions-depth',
    category: 'Verb Patterns',
    title: 'Verben mit Präpositionen — genauer',
    shortDescription: 'Die wichtigsten festen Ausdrücke auf B1 — immer mit ihrem Fall.',
    whyItMatters: 'Du brauchst sie für Meinungen, für Beschwerden, für Bewerbungen, für die Arbeit und für Beziehungen.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['a2-verbs-with-prepositions'],
    tags: ['verbs with prepositions', 'cases', 'B1 vocabulary'],
    lesson: {
      overview: 'Viele Verben auf B1 haben eine feste Präposition. Diese Präposition bestimmt den Fall — nicht deine Muttersprache.',
      coreRule: 'Lerne Verb + Präposition + Fall als eine Einheit: sich kümmern um, sich bewerben um, sich beschweren über, teilnehmen an, abhängen von, sich freuen auf/über.',
      detailedExplanation: [
        'sich kümmern um + Akkusativ: Du machst etwas für eine Sache oder eine Person.',
        'sich bewerben um + Akkusativ: Du willst eine Stelle oder einen Platz bekommen.',
        'sich beschweren über + Akkusativ: Du sagst, dass etwas schlecht war.',
        'teilnehmen an + Dativ: Du machst bei etwas mit.',
        'abhängen von + Dativ: Etwas anderes entscheidet.'
      ],
      structurePatterns: [
        'sich kümmern um + Akkusativ',
        'sich bewerben um + Akkusativ',
        'sich beschweren über + Akkusativ',
        'teilnehmen an + Dativ',
        'abhängen von + Dativ'
      ],
      memoryTips: [
        'Schreib dir Karten mit Verb + Präposition + Fall — nicht nur mit dem Verb.',
        'Die gleiche Präposition kann in verschiedenen Ausdrücken verschiedene Fälle haben. Lerne deshalb den ganzen Ausdruck.'
      ],
      commonMistakes: [
        { mistake: '„ich kümmere mich für“ sagen.', whyWrong: 'Der feste Ausdruck heißt „sich kümmern um“.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: '„teilnehmen an den Kurs“ sagen.', whyWrong: 'In diesem festen Ausdruck steht „an“ mit dem Dativ.', correctForm: 'Ich nehme an dem Kurs teil.' },
        { mistake: 'Bei einer Bewerbung „für“ benutzen.', whyWrong: 'Im Deutschen heißt es „sich bewerben um“.', correctForm: 'Ich bewerbe mich um die Stelle.' }
      ],
      examples: [
        { german: 'Ich kümmere mich um die Rechnung.', english: 'um + Akkusativ.', breakdown: 'sich kümmern um + Akkusativ.' },
        { german: 'Sie bewirbt sich um eine Stelle bei der Bank.', english: 'Auch hier: um + Akkusativ.', breakdown: 'sich bewerben um + Akkusativ.' },
        { german: 'Wir beschweren uns über den schlechten Service.', english: 'über + Akkusativ.', breakdown: 'sich beschweren über + Akkusativ.' },
        { german: 'Ich nehme an einem Deutschkurs teil.', english: 'an + Dativ — und „teil“ steht am Ende.', breakdown: 'teilnehmen an + Dativ.' },
        { german: 'Das hängt von der Versicherung ab.', english: 'von + Dativ — und „ab“ steht am Ende.', breakdown: 'abhängen von + Dativ.' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: '„über“ für etwas, das schon da ist. „auf“ für etwas in der Zukunft.', breakdown: 'sich freuen über + Akkusativ.' }
      ],
      comparisons: [
        { concept: 'Die Präposition ist nicht logisch', explanation: 'Du kannst die Präposition nicht aus deiner Sprache übersetzen. Lerne sie einfach mit dem Verb zusammen.' }
      ],
      quickSummary: [
        'Lerne Verb + Präposition + Fall zusammen.',
        'sich kümmern und sich bewerben stehen mit „um“.',
        'teilnehmen an steht mit dem Dativ.',
        'abhängen von steht mit dem Dativ.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Welche Präposition steht nach „sich kümmern“?', answer: 'um', explanation: 'sich kümmern um + Akkusativ.' }],
      fillInTheBlank: [{ sentence: 'Ich bewerbe mich ___ die Stelle.', answer: 'um', explanation: 'Der feste Ausdruck ist „sich bewerben um“.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Ausdruck.', options: ['teilnehmen an einem Kurs', 'teilnehmen auf einen Kurs', 'teilnehmen über einen Kurs'], correctIndex: 0, explanation: 'teilnehmen an + Dativ.' }],
      sentenceBuild: [{ prompt: 'Sag: Die Versicherung entscheidet das. (mit „abhängen von“)', correctAnswer: 'Das hängt von der Versicherung ab.', explanation: 'abhängen von + Dativ; die Vorsilbe „ab“ steht am Ende.' }]
    },
    reviewCards: [
      { front: 'sich kümmern', back: 'sich kümmern um + Akkusativ' },
      { front: 'sich bewerben', back: 'sich bewerben um eine Stelle' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-reflexive-verbs-with-prepositions']
  }),
  createB1Topic({
    id: 'b1-da-wo-compounds',
    category: 'Verb Patterns',
    title: 'Die Formen mit da(r)- und wo(r)-',
    shortDescription: 'darauf, daran, damit, worauf, woran und womit — für Sachen und Ideen.',
    whyItMatters: 'Mit diesen Formen klingt dein Deutsch viel natürlicher. Das gilt, wenn du auf ein Thema, ein Problem oder einen Plan zurückkommst.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-preposition-question-words', 'b1-verbs-with-prepositions-depth'],
    tags: ['da-compounds', 'wo-compounds', 'prepositions'],
    lesson: {
      overview: 'Die da(r)-Formen zeigen zurück auf eine Sache. Die wo(r)-Formen fragen nach einer Sache.',
      coreRule: 'da(r)- + Präposition für „es/das“ bei Sachen. wo(r)- + Präposition für die Frage nach einer Sache.',
      detailedExplanation: [
        '„darauf“ steht für „auf die Sache“: Ich warte auf den Bescheid. → Ich warte darauf.',
        '„damit“ steht für „mit der Sache“: Ich bin damit zufrieden.',
        '„daran“ steht für „an die Sache“: Ich denke daran.',
        '„worauf“ fragt nach einer Sache: Worauf wartest du?',
        'Bei PERSONEN nimmst du Präposition + Pronomen — nie eine da/wo-Form: auf ihn, mit ihr, auf wen.'
      ],
      structurePatterns: [
        'warten auf etwas → darauf warten / worauf warten?',
        'zufrieden sein mit etwas → damit zufrieden sein / womit zufrieden?',
        'denken an etwas → daran denken / woran denken?',
        'sich freuen über etwas → sich darüber freuen / worüber?'
      ],
      memoryTips: [
        'da(r)- zeigt zurück, wo(r)- fragt.',
        'Beginnt die Präposition mit einem Vokal, kommt ein -r- dazu: darauf, daran, darüber.'
      ],
      commonMistakes: [
        { mistake: '„darauf“ für eine Person benutzen.', whyWrong: 'da-Formen stehen nur für Sachen und Ideen, nie für Personen.', correctForm: 'Ich warte auf ihn.' },
        { mistake: 'Das -r- vor einem Vokal vergessen.', whyWrong: 'Das -r- macht die Aussprache leichter.', correctForm: 'darauf, daran, darüber' },
        { mistake: 'Die Präposition und das Pronomen getrennt lassen.', whyWrong: 'Bei Sachen zieht man beides zu einer da-Form zusammen.', correctForm: 'Ich freue mich darüber.' }
      ],
      examples: [
        { german: 'Ich warte auf den Bescheid. Ich warte darauf.', english: 'auf + Sache → darauf.', breakdown: 'warten auf → darauf.' },
        { german: 'Worauf wartest du?', english: 'Die Frage nach einer Sache.', breakdown: 'auf + Frage → worauf.' },
        { german: 'Ich bin mit der Lösung zufrieden. Ich bin damit zufrieden.', english: 'mit + Sache → damit (kein -r-, weil „mit“ mit einem Konsonanten beginnt).', breakdown: 'mit → damit.' },
        { german: 'Womit bist du zufrieden?', english: 'Die Frage: mit + Sache → womit.', breakdown: 'mit + Frage → womit.' },
        { german: 'Denk bitte an den Termin. Denk bitte daran.', english: 'an + Sache → daran.', breakdown: 'an → daran.' },
        { german: 'Ich freue mich über die Antwort. Ich freue mich darüber.', english: 'über + Sache → darüber.', breakdown: 'über → darüber.' }
      ],
      comparisons: [
        { concept: 'Sache oder Person?', explanation: 'Bei Sachen: da/wo-Formen. Bei Personen: Präposition + Pronomen (auf ihn) oder Präposition + wen/wem (auf wen).' }
      ],
      quickSummary: [
        'da(r)-Formen zeigen zurück auf eine Sache.',
        'wo(r)-Formen fragen nach einer Sache.',
        'Vor einem Vokal kommt ein -r- dazu.',
        'Bei Personen: auf ihn, mit ihr, auf wen, mit wem.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wofür steht „darauf“?', answer: 'auf die Sache / auf das', explanation: 'Es zeigt zurück auf eine Sache mit der Präposition „auf“.' }],
      fillInTheBlank: [{ sentence: 'Ich warte ___. (auf den Bescheid)', answer: 'darauf', explanation: 'warten auf → darauf.' }],
      multipleChoice: [{ question: 'Welche Frage fragt nach einer Sache?', options: ['Auf wen wartest du?', 'Worauf wartest du?', 'Auf ihn wartest du?'], correctIndex: 1, explanation: '„worauf“ fragt nach einer Sache.' }],
      sentenceBuild: [{ prompt: 'Sag: Du bist mit der Lösung zufrieden. (mit einer da-Form)', correctAnswer: 'Ich bin damit zufrieden.', explanation: 'zufrieden mit → damit zufrieden.' }]
    },
    reviewCards: [
      { front: 'warten auf: Sache und Frage', back: 'darauf / worauf' },
      { front: 'mit: Sache und Frage', back: 'damit / womit' }
    ],
    relatedTopics: ['b1-verbs-with-prepositions-depth', 'b1-indirect-questions-review']
  }),
  createB1Topic({
    id: 'b1-lassen-brauchen-patterns',
    category: 'Verb Patterns',
    title: 'Die Muster mit lassen und brauchen',
    shortDescription: '„lassen“ für Dinge, die jemand anders macht — und „nicht brauchen zu“ für: Es ist nicht nötig.',
    whyItMatters: 'Du brauchst diese Muster für Reparaturen, für Dienstleistungen, für Behördengänge und für Pflichten im Alltag.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-lassen-basic', 'a2-brauchen'],
    tags: ['lassen', 'brauchen', 'verb patterns'],
    lesson: {
      overview: '„lassen“ und „brauchen“ funktionieren fast wie Modalverben. Du brauchst sie in vielen Alltagssituationen.',
      coreRule: 'lassen + Objekt + Infinitiv: Jemand anders macht es für dich. nicht brauchen zu + Infinitiv: Es ist nicht nötig.',
      detailedExplanation: [
        '„Ich lasse mein Fahrrad reparieren“ heißt: Eine andere Person repariert es für mich.',
        '„lassen“ kann auch „erlauben“ heißen: Meine Chefin lässt mich früher gehen.',
        '„nicht brauchen zu“ heißt: Es ist nicht nötig. Du brauchst nicht zu warten.',
        'Im Gespräch sagt man einfacher: Du musst nicht warten.',
        'Im Perfekt bildet „lassen“ einen doppelten Infinitiv: Ich habe es reparieren lassen.'
      ],
      structurePatterns: [
        'lassen + Objekt + Infinitiv',
        'jemanden + Infinitiv + lassen',
        'nicht brauchen zu + Infinitiv',
        'haben + Infinitiv + lassen'
      ],
      memoryTips: [
        '„lassen“ heißt fast immer: Eine andere Person macht die Arbeit.',
        '„brauchen zu“ steht fast nur in verneinten Sätzen.'
      ],
      commonMistakes: [
        { mistake: '„Ich lasse repariere mein Auto“ sagen.', whyWrong: 'Das zweite Verb muss als Infinitiv am Ende stehen.', correctForm: 'Ich lasse mein Auto reparieren.' },
        { mistake: '„brauchen zu“ nach einem Modalverb benutzen.', whyWrong: '„brauchen zu“ ist ein eigenes Muster und steht nicht nach einem Modalverb.', correctForm: 'Du brauchst nicht zu kommen. / Du musst nicht kommen.' },
        { mistake: 'Das „zu“ vergessen.', whyWrong: 'Im sorgfältigen Standarddeutsch steht bei „brauchen“ ein „zu“.', correctForm: 'Du brauchst nicht zu warten.' }
      ],
      examples: [
        { german: 'Ich lasse mein Handy reparieren.', english: 'Eine Werkstatt repariert es — nicht ich selbst.', breakdown: 'lassen + Objekt + Infinitiv.' },
        { german: 'Wir lassen die Wohnung streichen.', english: 'Jemand anders streicht die Wohnung.', breakdown: 'lassen + Objekt + Infinitiv.' },
        { german: 'Meine Chefin lässt mich früher gehen.', english: 'Hier heißt „lassen“: erlauben.', breakdown: 'lassen = erlauben.' },
        { german: 'Du brauchst nicht zu warten.', english: 'Es ist nicht nötig.', breakdown: 'nicht brauchen zu + Infinitiv.' },
        { german: 'Sie braucht den Antrag nicht neu auszufüllen.', english: 'Bei einem trennbaren Verb steht das „zu“ in der Mitte: aus-zu-füllen.', breakdown: 'nicht brauchen zu + trennbares Verb.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: 'Im Perfekt stehen zwei Infinitive am Ende.', breakdown: 'haben + reparieren + lassen.' }
      ],
      comparisons: [
        { concept: 'selbst machen oder machen lassen?', explanation: '„Ich repariere das Handy“ — ich mache es selbst. „Ich lasse das Handy reparieren“ — jemand anders macht es.' }
      ],
      quickSummary: [
        'lassen + Infinitiv: erlauben oder etwas machen lassen.',
        'nicht brauchen zu: Es ist nicht nötig.',
        '„Du musst nicht“ ist die einfachere Variante im Gespräch.',
        'Im Perfekt bildet „lassen“ einen doppelten Infinitiv.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Was bedeutet „Ich lasse mein Auto reparieren“?', answer: 'Eine andere Person repariert das Auto für mich.', explanation: 'Ich mache es nicht selbst.' }],
      fillInTheBlank: [{ sentence: 'Du brauchst nicht ___ warten.', answer: 'zu', explanation: 'Im Standarddeutsch steht bei „brauchen“ ein „zu“.' }],
      multipleChoice: [{ question: 'Wähle die richtige Struktur.', options: ['Ich lasse mein Handy reparieren.', 'Ich lasse repariere mein Handy.', 'Ich lasse mein Handy repariert.'], correctIndex: 0, explanation: 'lassen + Objekt + Infinitiv am Ende.' }],
      sentenceBuild: [{ prompt: 'Sag: Ein Maler streicht eure Wohnung. (mit „lassen“, mit „wir“)', correctAnswer: 'Wir lassen die Wohnung streichen.', explanation: 'lassen + Objekt + Infinitiv.' }]
    },
    reviewCards: [
      { front: 'Jemand repariert mein Handy', back: 'mein Handy reparieren lassen' },
      { front: 'Es ist nicht nötig zu warten', back: 'Du brauchst nicht zu warten. / Du musst nicht warten.' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-haben-sein-zu-infinitive']
  }),
  createB1Topic({
    id: 'b1-scheinen-anfangen-aufhoeren-versuchen',
    category: 'Verb Patterns',
    title: 'scheinen, anfangen, aufhören, versuchen + zu',
    shortDescription: 'Häufige Verben, nach denen ein Infinitiv mit „zu“ folgt.',
    whyItMatters: 'Mit diesen Verben beschreibst du Versuche, den Anfang, das Ende und deinen Eindruck.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-zu-infinitive-common'],
    tags: ['zu infinitive', 'verb patterns'],
    lesson: {
      overview: 'Einige häufige Verben verbinden sich mit einer zweiten Handlung — immer mit „zu“ + Infinitiv.',
      coreRule: 'Nach versuchen, anfangen, aufhören und scheinen steht „zu“ + Infinitiv.',
      detailedExplanation: [
        'versuchen: Ich versuche, pünktlich zu kommen.',
        'anfangen: Ich fange an, Deutsch zu lernen.',
        'aufhören: Er hört auf, zu rauchen.',
        'scheinen (= es sieht so aus): Das Problem scheint gelöst zu sein.',
        'Bei trennbaren Verben steht „zu“ in der Mitte: anzurufen, aufzuhören, anzufangen.'
      ],
      structurePatterns: [
        'versuchen, … zu + Infinitiv',
        'anfangen, … zu + Infinitiv',
        'aufhören, … zu + Infinitiv',
        'scheinen … zu + Infinitiv'
      ],
      memoryTips: [
        'Diese Verben öffnen eine zweite Handlung mit „zu“.',
        'Bei trennbaren Verben versteckt sich das „zu“ in der Mitte.'
      ],
      commonMistakes: [
        { mistake: '„Ich versuche komme pünktlich“ sagen.', whyWrong: 'Nach „versuchen“ steht „zu“ + Infinitiv.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: '„Ich fange zu lernen an“ sagen.', whyWrong: 'Das trennbare Verb bildet den Rahmen; der zu-Satz kommt danach.', correctForm: 'Ich fange an, Deutsch zu lernen.' },
        { mistake: 'Bei „scheinen“ das „zu“ vergessen.', whyWrong: '„scheinen“ verbindet sich mit „zu“ + Infinitiv.', correctForm: 'Das scheint richtig zu sein.' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'Nach „versuchen“ steht der Infinitiv mit „zu“.', breakdown: 'versuchen + zu + Infinitiv.' },
        { german: 'Wir fangen an, die Unterlagen zu sortieren.', english: '„an“ bleibt beim Verb, der zu-Satz folgt danach.', breakdown: 'anfangen + zu-Satz.' },
        { german: 'Er hört auf, so spät zu arbeiten.', english: 'Auch hier steht das trennbare „auf“ beim Verb.', breakdown: 'aufhören + zu-Satz.' },
        { german: 'Das Problem scheint gelöst zu sein.', english: '„scheinen“ heißt: Es sieht so aus.', breakdown: 'scheinen + zu sein.' },
        { german: 'Ich versuche, dich später anzurufen.', english: 'Bei „anrufen“ steht das „zu“ in der Mitte: an-zu-rufen.', breakdown: 'anrufen → anzurufen.' },
        { german: 'Sie hat angefangen, sich um die Bewerbung zu kümmern.', english: 'Auch ein reflexives Verb kann im zu-Satz stehen.', breakdown: 'sich kümmern → zu kümmern.' }
      ],
      comparisons: [
        { concept: 'Modalverb oder zu-Verb?', explanation: 'Nach einem Modalverb steht NIE „zu“. Nach versuchen/anfangen/aufhören/scheinen steht fast immer „zu“.' }
      ],
      quickSummary: [
        'versuchen, anfangen, aufhören und scheinen stehen mit „zu“ + Infinitiv.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Nach Modalverben steht kein „zu“.',
        'Sehr nützlich, um Versuche und Abläufe zu beschreiben.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Welches Wort steht nach „versuchen“ vor dem Infinitiv?', answer: 'zu', explanation: 'Ich versuche, pünktlich zu kommen.' }],
      fillInTheBlank: [{ sentence: 'Ich versuche, dich später ___. (anrufen)', answer: 'anzurufen', explanation: 'Bei trennbaren Verben steht „zu“ in der Mitte: an-zu-rufen.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Satz.', options: ['Ich fange an, Deutsch zu lernen.', 'Ich fange zu Deutsch lernen an.', 'Ich fange an Deutsch lernen.'], correctIndex: 0, explanation: 'anfangen + zu-Satz.' }],
      sentenceBuild: [{ prompt: 'Sag: Es sieht so aus, als wäre das Problem gelöst. (mit „scheinen“)', correctAnswer: 'Das Problem scheint gelöst zu sein.', explanation: 'scheinen + zu sein.' }]
    },
    reviewCards: [
      { front: 'versuchen + trennbares Verb', back: 'versuchen, anzurufen' },
      { front: '„Es sieht so aus“', back: 'scheint … zu sein' }
    ],
    relatedTopics: ['b1-zu-infinitive-expanded', 'b1-infinitive-after-adjectives-nouns']
  }),
  createB1Topic({
    id: 'b1-reflexive-verbs-with-prepositions',
    category: 'Verb Patterns',
    title: 'Reflexive Verben mit Präposition',
    shortDescription: 'sich freuen auf/über, sich interessieren für, sich kümmern um und sich beschweren über.',
    whyItMatters: 'Diese Muster brauchst du für Meinungen, für Beschwerden, für Pläne und für offizielle Briefe.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-reflexive-verbs-core', 'b1-verbs-with-prepositions-depth'],
    tags: ['reflexive verbs', 'prepositions', 'verb patterns'],
    lesson: {
      overview: 'Manche Verben brauchen ZWEI Teile: ein Reflexivpronomen und eine feste Präposition.',
      coreRule: 'Vergiss keinen der beiden Teile. Das Reflexivpronomen bleibt, und die Präposition bestimmt den Fall.',
      detailedExplanation: [
        'sich freuen auf + Akkusativ: für etwas in der ZUKUNFT.',
        'sich freuen über + Akkusativ: für etwas, das schon da ist oder schon passiert ist.',
        'sich interessieren für + Akkusativ: Du findest etwas interessant.',
        'sich kümmern um + Akkusativ: Du machst etwas für eine Sache oder Person.',
        'sich beschweren über + Akkusativ: Du sagst, dass etwas schlecht war.'
      ],
      structurePatterns: [
        'ich freue mich auf/über + Akkusativ',
        'ich interessiere mich für + Akkusativ',
        'ich kümmere mich um + Akkusativ',
        'ich beschwere mich über + Akkusativ'
      ],
      memoryTips: [
        'Lass das Reflexivpronomen nie weg — auch nicht, wenn eine Präposition da ist.',
        'freuen auf = Zukunft. freuen über = der Grund ist schon da.'
      ],
      commonMistakes: [
        { mistake: '„Ich interessiere für Politik“ sagen.', whyWrong: 'Das Reflexivpronomen „mich“ fehlt.', correctForm: 'Ich interessiere mich für Politik.' },
        { mistake: '„Ich kümmere mich für das Problem“ sagen.', whyWrong: 'Die feste Präposition ist „um“.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: '„freuen auf“ und „freuen über“ verwechseln.', whyWrong: '„auf“ zeigt nach vorne, „über“ zeigt auf etwas, das schon da ist.', correctForm: 'Ich freue mich auf den Urlaub. Ich freue mich über die Nachricht.' }
      ],
      examples: [
        { german: 'Ich freue mich auf das Vorstellungsgespräch.', english: 'Das Gespräch kommt erst noch — deshalb „auf“.', breakdown: 'sich freuen auf + Akkusativ (Zukunft).' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: 'Die Antwort ist schon da — deshalb „über“.', breakdown: 'sich freuen über + Akkusativ.' },
        { german: 'Sie interessiert sich für eine Ausbildung im Pflegebereich.', english: 'Reflexivpronomen „sich“ und Präposition „für“.', breakdown: 'sich interessieren für + Akkusativ.' },
        { german: 'Wir kümmern uns um die fehlenden Unterlagen.', english: 'Bei „wir“ heißt das Reflexivpronomen „uns“.', breakdown: 'sich kümmern um + Akkusativ.' },
        { german: 'Der Kunde beschwert sich über die lange Wartezeit.', english: 'Bei „er/sie/es“ heißt es „sich“.', breakdown: 'sich beschweren über + Akkusativ.' },
        { german: 'Ich erinnere mich an das Gespräch mit der Sachbearbeiterin.', english: 'Auch „sich erinnern“ braucht beide Teile.', breakdown: 'sich erinnern an + Akkusativ.' }
      ],
      comparisons: [
        { concept: 'Zwei Teile, ein Verb', explanation: 'Bei diesen Verben musst du dir beides merken: das Reflexivpronomen UND die Präposition.' }
      ],
      quickSummary: [
        'Das Reflexivpronomen bleibt immer.',
        'Die Präposition bestimmt den Fall.',
        'freuen auf = Zukunft.',
        'freuen über = der Grund ist schon da.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Ergänze: Ich interessiere ___ für den Kurs.', answer: 'mich', explanation: '„sich interessieren“ ist reflexiv.' }],
      fillInTheBlank: [{ sentence: 'Wir kümmern uns ___ die Rechnung.', answer: 'um', explanation: 'Der feste Ausdruck ist „sich kümmern um“.' }],
      multipleChoice: [{ question: 'Welcher Satz spricht über den Urlaub in der Zukunft?', options: ['Ich freue mich über den Urlaub.', 'Ich freue mich auf den Urlaub.', 'Ich freue mir auf den Urlaub.'], correctIndex: 1, explanation: 'Für die Zukunft: sich freuen auf.' }],
      sentenceBuild: [{ prompt: 'Sag: Der Kunde findet den Service schlecht. (mit „sich beschweren über“)', correctAnswer: 'Der Kunde beschwert sich über den Service.', explanation: 'sich beschweren über + Akkusativ.' }]
    },
    reviewCards: [
      { front: 'sich interessieren', back: 'sich interessieren für + Akkusativ' },
      { front: 'sich beschweren', back: 'sich beschweren über + Akkusativ' }
    ],
    relatedTopics: ['b1-verbs-with-prepositions-depth', 'b1-da-wo-compounds']
  }),
  createB1Topic({
    id: 'b1-zu-infinitive-expanded',
    category: 'Infinitive Clauses',
    title: 'zu + Infinitiv — erweitert',
    shortDescription: 'Infinitivsätze mit „zu“ nach Verben, nach Nomen und nach Adjektiven.',
    whyItMatters: 'Mit dem Infinitivsatz wird dein Deutsch flexibler: für Ziele, Pläne, Gefühle und formelle Erklärungen.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-zu-infinitive-common', 'b1-scheinen-anfangen-aufhoeren-versuchen'],
    tags: ['infinitive clauses', 'zu infinitive'],
    lesson: {
      overview: 'Auf B1 steht der Infinitiv mit „zu“ nicht mehr nur in ein paar festen Sätzen. Du brauchst ihn jetzt überall.',
      coreRule: '„zu“ + Infinitiv steht nach vielen Verben, Adjektiven und Nomen. Nach einem Modalverb steht NIE „zu“.',
      detailedExplanation: [
        'Häufige Verben: versuchen, vergessen, anfangen, aufhören, planen, hoffen.',
        'Häufige Adjektive: wichtig, möglich, schwer, einfach, schön.',
        'Häufige Nomen: Zeit, Lust, Möglichkeit, Plan, Angst.',
        'Bei trennbaren Verben steht „zu“ in der Mitte: auszufüllen, anzurufen.',
        'Vor einem längeren Infinitivsatz steht meistens ein Komma.'
      ],
      structurePatterns: [
        'Ich versuche, … zu + Infinitiv.',
        'Es ist wichtig, … zu + Infinitiv.',
        'Ich habe keine Zeit, … zu + Infinitiv.',
        'Trennbar: anzurufen, auszufüllen'
      ],
      memoryTips: [
        'Nach einem Modalverb steht nie „zu“.',
        'Bei trennbaren Verben versteckt sich das „zu“ in der Mitte.'
      ],
      commonMistakes: [
        { mistake: 'Nach einem Modalverb ein „zu“ setzen.', whyWrong: 'Modalverben stehen mit dem reinen Infinitiv.', correctForm: 'Ich muss gehen.' },
        { mistake: 'Nach „versuchen“ das „zu“ vergessen.', whyWrong: '„versuchen“ braucht „zu“ + Infinitiv.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Das „zu“ steht zwischen Vorsilbe und Verb.', correctForm: 'das Formular auszufüllen' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'Nach dem Verb „versuchen“ folgt der Infinitivsatz.', breakdown: 'Verb + zu-Satz.' },
        { german: 'Es ist wichtig, die Frist einzuhalten.', english: 'Nach dem Adjektiv „wichtig“ folgt der Infinitivsatz.', breakdown: 'Adjektiv + zu-Satz; einhalten → einzuhalten.' },
        { german: 'Ich habe keine Zeit, den Antrag heute auszufüllen.', english: 'Nach dem Nomen „Zeit“ folgt der Infinitivsatz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Sie hat vergessen, die Rechnung zu bezahlen.', english: 'Auch nach „vergessen“ steht „zu“.', breakdown: 'vergessen + zu-Satz.' },
        { german: 'Wir planen, nächsten Monat umzuziehen.', english: 'umziehen ist trennbar → um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Es ist schwer, einen günstigen Termin zu finden.', english: 'Nach „Es ist schwer“ folgt der Infinitivsatz.', breakdown: 'Adjektiv + zu-Satz.' }
      ],
      comparisons: [
        { concept: 'Mit „zu“ oder ohne?', explanation: 'Modalverben stehen mit dem reinen Infinitiv. Sehr viele andere Verben und Ausdrücke brauchen „zu“.' }
      ],
      quickSummary: [
        'Der Infinitiv mit „zu“ steht nach vielen Verben, Nomen und Adjektiven.',
        'Nach Modalverben steht kein „zu“.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Sehr nützlich beim Schreiben auf B1.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Braucht „Ich muss gehen“ ein „zu“?', answer: 'Nein', explanation: 'Modalverben stehen mit dem reinen Infinitiv.' }],
      fillInTheBlank: [{ sentence: 'Ich versuche, pünktlich ___ kommen.', answer: 'zu', explanation: '„versuchen“ steht mit „zu“ + Infinitiv.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Infinitiv mit „zu“.', options: ['auszufüllen', 'zu ausfüllen', 'ausfüllen zu'], correctIndex: 0, explanation: 'Das „zu“ steht zwischen Vorsilbe und Verb.' }],
      sentenceBuild: [{ prompt: 'Sag: Man muss die Frist einhalten — das ist wichtig. (mit „Es ist wichtig“)', correctAnswer: 'Es ist wichtig, die Frist einzuhalten.', explanation: 'einhalten → einzuhalten.' }]
    },
    reviewCards: [
      { front: 'Nach welchen Verben steht kein „zu“?', back: 'Nach den Modalverben' },
      { front: '„ausfüllen“ mit „zu“', back: 'auszufüllen' }
    ],
    relatedTopics: ['b1-ohne-statt-um-zu', 'b1-infinitive-after-adjectives-nouns']
  }),
  createB1Topic({
    id: 'b1-ohne-statt-um-zu',
    category: 'Infinitive Clauses',
    title: 'um ... zu, ohne ... zu, statt ... zu',
    shortDescription: 'Ein Ziel nennen, etwas NICHT tun und etwas anderes tun.',
    whyItMatters: 'Mit diesen Strukturen schreibst du kurze, klare Erklärungen und stellst zwei Handlungen gegenüber.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-um-zu', 'b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'um zu', 'ohne zu', 'statt zu'],
    lesson: {
      overview: 'Mit diesen Infinitivsätzen nennst du ein Ziel oder einen Gegensatz — ohne einen ganzen Nebensatz zu bauen.',
      coreRule: 'um … zu = das Ziel. ohne … zu = etwas passiert NICHT. statt … zu = etwas anderes passiert. Bedingung: Beide Teile haben dasselbe Subjekt.',
      detailedExplanation: [
        '„um … zu“ antwortet auf die Frage „Warum?“: Ich lerne Deutsch, um Arbeit zu finden.',
        '„ohne … zu“ sagt, was NICHT passiert ist: Er ging, ohne zu bezahlen.',
        '„statt … zu“ stellt die erwartete Handlung der echten gegenüber: Statt anzurufen, schrieb sie eine E-Mail.',
        'Alle drei brauchen in beiden Teilen dasselbe Subjekt.',
        'Bei zwei verschiedenen Subjekten brauchst du einen ganzen Nebensatz — zum Beispiel mit „damit“ oder „ohne dass“.'
      ],
      structurePatterns: [
        'um + Details + zu + Infinitiv',
        'ohne + zu + Infinitiv',
        'statt + zu + Infinitiv',
        'trennbar: anzurufen, auszufüllen'
      ],
      memoryTips: [
        'um = das Ziel. ohne = die fehlende Handlung. statt = die andere Handlung.',
        'Der Test ist immer: Ist das Subjekt in beiden Teilen gleich?'
      ],
      commonMistakes: [
        { mistake: '„um … zu“ bei zwei verschiedenen Subjekten benutzen.', whyWrong: 'Der Infinitivsatz braucht dasselbe Subjekt.', correctForm: 'Ich erkläre es, damit du es verstehst.' },
        { mistake: 'Nach „ohne“ oder „statt“ das „zu“ vergessen.', whyWrong: 'Die Struktur braucht „zu“ + Infinitiv.', correctForm: 'ohne zu bezahlen' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Bei trennbaren Verben steht „zu“ in der Mitte.', correctForm: 'statt anzurufen' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um bessere Chancen zu haben.', english: 'Das ist mein Ziel.', breakdown: 'um … zu = Ziel.' },
        { german: 'Er ging aus dem Laden, ohne zu bezahlen.', english: 'Das Bezahlen ist NICHT passiert.', breakdown: 'ohne … zu = fehlende Handlung.' },
        { german: 'Statt anzurufen, schrieb sie eine E-Mail.', english: 'Man erwartet einen Anruf — sie schreibt aber.', breakdown: 'statt … zu = andere Handlung.' },
        { german: 'Wir sparen Geld, um später umzuziehen.', english: 'umziehen ist trennbar → um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Sie unterschrieb den Vertrag, ohne ihn genau zu lesen.', english: 'Auch ein Objekt kann im ohne-Satz stehen.', breakdown: 'ohne + Objekt + zu + Infinitiv.' },
        { german: 'Statt den Termin abzusagen, kam er einfach nicht.', english: 'absagen ist trennbar → ab-zu-sagen.', breakdown: 'absagen → abzusagen.' }
      ],
      comparisons: [
        { concept: 'Infinitivsatz oder Nebensatz?', explanation: 'Gleiches Subjekt → um/ohne/statt … zu. Verschiedene Subjekte → ein ganzer Nebensatz.' }
      ],
      quickSummary: [
        'um … zu = das Ziel.',
        'ohne … zu = etwas passiert nicht.',
        'statt … zu = etwas anderes passiert.',
        'Immer dasselbe Subjekt in beiden Teilen.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Welche Struktur sagt, dass etwas NICHT passiert ist?', answer: 'ohne … zu', explanation: 'Beispiel: ohne zu bezahlen.' }],
      fillInTheBlank: [{ sentence: 'Er ging, ohne ___ bezahlen.', answer: 'zu', explanation: 'Nach „ohne“ steht „zu“ + Infinitiv.' }],
      multipleChoice: [{ question: 'Welcher Ausdruck sagt: Sie hat NICHT angerufen, sondern etwas anderes gemacht?', options: ['statt anzurufen', 'ohne anzurufen', 'um anzurufen'], correctIndex: 0, explanation: '„statt … zu“ nennt die andere Handlung.' }],
      sentenceBuild: [{ prompt: 'Sag: Dein Ziel beim Deutschlernen ist es, Arbeit zu finden. (mit „um … zu“)', correctAnswer: 'Ich lerne Deutsch, um Arbeit zu finden.', explanation: '„um … zu“ nennt das Ziel.' }]
    },
    reviewCards: [
      { front: 'Ziel / nicht getan / stattdessen', back: 'um … zu / ohne … zu / statt … zu' },
      { front: 'Sie hat nicht angerufen, sondern geschrieben', back: 'statt anzurufen' }
    ],
    relatedTopics: ['b1-damit-vs-umzu-advanced', 'b1-zu-infinitive-expanded']
  }),
  createB1Topic({
    id: 'b1-haben-sein-zu-infinitive',
    category: 'Infinitive Clauses',
    title: 'haben/sein + zu + Infinitiv — der Anfang',
    shortDescription: 'Pflicht und Möglichkeit in formellen Strukturen erkennen.',
    whyItMatters: 'Diese Formen stehen in Anleitungen, in formellen Texten, in Verträgen und in der Amtssprache.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-zu-infinitive-expanded', 'b1-passive-with-modals'],
    tags: ['zu infinitive', 'formal German', 'obligation'],
    lesson: {
      overview: '„haben + zu“ und „sein + zu“ sind formelle Strukturen. Sie ersetzen oft ein Modalverb.',
      coreRule: '„haben + zu“ heißt meistens „müssen“. „sein + zu“ heißt meistens „muss/kann gemacht werden“.',
      detailedExplanation: [
        '„Ich habe die Rechnung zu bezahlen“ heißt: Ich muss die Rechnung bezahlen.',
        '„Das Formular ist auszufüllen“ heißt: Das Formular muss ausgefüllt werden.',
        '„Die Regel ist leicht zu verstehen“ heißt: Man kann die Regel leicht verstehen.',
        'Diese Formen klingen formeller als „müssen“ und „können“.',
        'Auf B1 musst du sie vor allem erkennen — du musst sie nicht oft selbst benutzen.'
      ],
      structurePatterns: [
        'Subjekt + haben + Objekt + zu + Infinitiv',
        'Sache + sein + zu + Infinitiv',
        'leicht/schwer + zu + Infinitiv',
        'Formelle Anweisung: ist … zu beachten'
      ],
      memoryTips: [
        '„haben + zu“ fühlt sich nach aktiver Pflicht an.',
        '„sein + zu“ fühlt sich nach Passiv oder nach Möglichkeit an.'
      ],
      commonMistakes: [
        { mistake: 'Diese Formen in jedem Gespräch benutzen.', whyWrong: 'Sie klingen formell und steif.', correctForm: 'Ich muss die Rechnung bezahlen.' },
        { mistake: 'Das „zu“ vergessen.', whyWrong: 'Die Struktur braucht immer „zu“ + Infinitiv.', correctForm: 'Das Formular ist auszufüllen.' },
        { mistake: '„sein + zu“ mit einem normalen Passiv verwechseln.', whyWrong: '„sein + zu“ zeigt eine Pflicht oder eine Möglichkeit.', correctForm: 'Die Regel ist leicht zu verstehen.' }
      ],
      examples: [
        { german: 'Ich habe die Rechnung bis Freitag zu bezahlen.', english: 'Formell für: Ich muss die Rechnung bezahlen.', breakdown: 'haben + zu = müssen.' },
        { german: 'Das Formular ist vollständig auszufüllen.', english: 'Formell für: Das Formular muss ausgefüllt werden.', breakdown: 'sein + zu = Pflicht.' },
        { german: 'Die Hinweise sind zu beachten.', english: 'So steht es in einer offiziellen Anleitung.', breakdown: 'sein + zu + Infinitiv.' },
        { german: 'Die Regel ist leicht zu verstehen.', english: 'Hier heißt „sein + zu“: Man KANN es leicht verstehen.', breakdown: 'sein + zu = Möglichkeit.' },
        { german: 'Der Fehler ist schwer zu finden.', english: 'Auch hier: Man kann ihn nur schwer finden.', breakdown: 'schwer + zu + Infinitiv.' },
        { german: 'Alle Unterlagen sind online hochzuladen.', english: 'hochladen ist trennbar → hoch-zu-laden.', breakdown: 'hochladen → hochzuladen.' }
      ],
      comparisons: [
        { concept: 'Formell oder Alltag?', explanation: '„Das Formular ist auszufüllen“ ist formell. „Man muss das Formular ausfüllen“ sagt man im Alltag.' }
      ],
      quickSummary: [
        '„haben + zu“ heißt meistens „müssen“.',
        '„sein + zu“ heißt „muss gemacht werden“ oder „kann gemacht werden“.',
        'Sehr häufig in formellen Anweisungen.',
        'Erst erkennen, dann vorsichtig benutzen.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Klingt „Das Formular ist auszufüllen“ formell oder locker?', answer: 'formell', explanation: '„sein + zu“ steht in offiziellen Anweisungen.' }],
      fillInTheBlank: [{ sentence: 'Die Hinweise sind ___ beachten.', answer: 'zu', explanation: 'sein + zu + Infinitiv.' }],
      multipleChoice: [{ question: 'Welcher Alltagssatz passt zu „Das Formular ist auszufüllen“?', options: ['Man muss das Formular ausfüllen.', 'Man hat das Formular ausgefüllt.', 'Das Formular füllt aus.'], correctIndex: 0, explanation: '„sein + zu“ drückt hier eine Pflicht aus.' }],
      sentenceBuild: [{ prompt: 'Sag formell: Man muss die Hinweise beachten. (mit „sein + zu“)', correctAnswer: 'Die Hinweise sind zu beachten.', explanation: 'sein + zu + Infinitiv.' }]
    },
    reviewCards: [
      { front: 'Was heißt „haben + zu“?', back: 'meistens: müssen' },
      { front: 'Was heißt „sein + zu“?', back: 'muss gemacht werden / kann gemacht werden' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-damit-vs-umzu-advanced',
    category: 'Infinitive Clauses',
    title: 'damit oder um … zu? — genauer',
    shortDescription: 'Ganzer Nebensatz oder kurzer Infinitivsatz — welcher passt wann?',
    whyItMatters: 'So nennst du dein Ziel genau richtig und klingst dabei natürlich.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-ohne-statt-um-zu'],
    tags: ['purpose clauses', 'damit', 'um zu'],
    lesson: {
      overview: '„damit“ und „um … zu“ nennen beide ein Ziel. Die Subjekte entscheiden, welche Form du nimmst.',
      coreRule: 'Gleiches Subjekt → „um … zu“. Verschiedene Subjekte → „damit“.',
      detailedExplanation: [
        'Gleiches Subjekt: Ich lerne Deutsch, um eine Ausbildung zu machen. (Beide Male „ich“.)',
        'Verschiedene Subjekte: Ich spreche langsam, damit Sie mich verstehen. (ich / Sie.)',
        'Im damit-Satz steht das konjugierte Verb am Ende.',
        'Im um-zu-Satz gibt es kein konjugiertes Verb — nur „zu“ + Infinitiv.',
        'In formellen Texten sind beide Formen üblich.'
      ],
      structurePatterns: [
        'gleiches Subjekt: um … zu + Infinitiv',
        'verschiedene Subjekte: damit + Subjekt + Rest + Verb',
        'negatives Ziel: um … nicht zu + Infinitiv',
        'formell: damit + Modalverb am Ende'
      ],
      memoryTips: [
        'Gleiche Person → um … zu.',
        'Andere Person → damit.'
      ],
      commonMistakes: [
        { mistake: '„um … zu“ bei verschiedenen Subjekten benutzen.', whyWrong: 'Der Infinitivsatz hat kein eigenes Subjekt.', correctForm: 'Ich helfe dir, damit du fertig wirst.' },
        { mistake: 'Im damit-Satz das Verb nicht ans Ende stellen.', whyWrong: '„damit“ leitet einen Nebensatz ein.', correctForm: 'damit Sie alles verstehen' },
        { mistake: '„nicht“ falsch stellen.', whyWrong: '„nicht“ steht vor „zu“ + Infinitiv.', correctForm: 'um den Termin nicht zu verpassen' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um eine bessere Arbeit zu finden.', english: 'Beide Male ist „ich“ das Subjekt.', breakdown: 'gleiches Subjekt → um … zu.' },
        { german: 'Ich spreche langsam, damit alle mich verstehen.', english: 'Zwei Subjekte: ich und alle.', breakdown: 'verschiedene Subjekte → damit.' },
        { german: 'Wir gehen früher los, um den Zug nicht zu verpassen.', english: 'Ein negatives Ziel: „nicht“ steht vor „zu“.', breakdown: 'um … nicht zu + Infinitiv.' },
        { german: 'Ich schicke Ihnen die Datei, damit Sie sie prüfen können.', english: 'Im damit-Satz steht das Modalverb am Ende.', breakdown: 'damit + Modalverb am Ende.' },
        { german: 'Sie spart Geld, um später umzuziehen.', english: 'Gleiches Subjekt, trennbares Verb: um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Ich schreibe es auf, damit ich es nicht vergesse.', english: 'Auch bei gleichem Subjekt darfst du „damit“ nehmen.', breakdown: 'damit + Verb am Ende.' }
      ],
      comparisons: [
        { concept: 'Der Subjekt-Test', explanation: 'Frag: Wer macht Handlung 1? Wer macht Handlung 2? Gleich → um … zu. Verschieden → damit.' }
      ],
      quickSummary: [
        '„um … zu“ ist kurz — und braucht dasselbe Subjekt.',
        '„damit“ ist ein ganzer Nebensatz.',
        'Nur „damit“ funktioniert bei verschiedenen Subjekten.',
        'Beide nennen ein Ziel.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Welche Struktur funktioniert bei verschiedenen Subjekten?', answer: 'damit', explanation: 'Der damit-Satz hat ein eigenes Subjekt.' }],
      fillInTheBlank: [{ sentence: 'Ich erkläre es, ___ du es verstehst.', answer: 'damit', explanation: 'Zwei Subjekte: ich und du.' }],
      multipleChoice: [{ question: 'Wähle den Zielsatz mit gleichem Subjekt.', options: ['um Arbeit zu finden', 'damit Arbeit findet', 'um ich Arbeit finde'], correctIndex: 0, explanation: '„um … zu“ funktioniert bei gleichem Subjekt.' }],
      sentenceBuild: [{ prompt: 'Sag: Du gehst früher los. Dein Ziel: den Zug nicht verpassen.', correctAnswer: 'Ich gehe früher los, um den Zug nicht zu verpassen.', explanation: 'Negatives Ziel: um … nicht zu.' }]
    },
    reviewCards: [
      { front: 'Ziel, gleiches Subjekt', back: 'um … zu' },
      { front: 'Ziel, anderes Subjekt', back: 'damit + Verb am Ende' }
    ],
    relatedTopics: ['b1-ohne-statt-um-zu', 'b1-obwohl-damit-sodass']
  }),
  createB1Topic({
    id: 'b1-infinitive-after-adjectives-nouns',
    category: 'Infinitive Clauses',
    title: 'Infinitivsätze nach Adjektiven und Nomen',
    shortDescription: 'Ausdrücke wie „Es ist wichtig …“, „keine Zeit haben …“ und „die Möglichkeit haben …“.',
    whyItMatters: 'Diese Strukturen brauchst du für formelle E-Mails, für Meinungen und für Pläne.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'adjectives', 'nouns'],
    lesson: {
      overview: 'Nach vielen Adjektiven und Nomen kann ein Infinitivsatz mit „zu“ folgen.',
      coreRule: '„zu“ + Infinitiv steht nach Adjektiven wie wichtig/schwer/möglich und nach Nomen wie Zeit, Lust, Möglichkeit, Plan.',
      detailedExplanation: [
        'Nach einem Adjektiv: Es ist wichtig, pünktlich zu sein.',
        'Nach einem Nomen: Ich habe keine Zeit, heute anzurufen.',
        'Möglichkeit: Ich habe die Möglichkeit, online zu bezahlen.',
        'Plan: Unser Plan ist, nächstes Jahr umzuziehen.',
        'Vor einem längeren Infinitivsatz steht ein Komma.'
      ],
      structurePatterns: [
        'Es ist + Adjektiv, … zu + Infinitiv.',
        'Ich habe keine Zeit, … zu + Infinitiv.',
        'die Möglichkeit haben, … zu + Infinitiv',
        'Mein Plan ist, … zu + Infinitiv'
      ],
      memoryTips: [
        'Das Adjektiv oder das Nomen gibt den Rahmen. Der Infinitivsatz nennt die Handlung.',
        'Das Komma macht lange Sätze lesbar.'
      ],
      commonMistakes: [
        { mistake: 'Nach „wichtig“ das „zu“ vergessen.', whyWrong: 'Nach dem Adjektiv folgt ein Infinitivsatz mit „zu“.', correctForm: 'Es ist wichtig, pünktlich zu sein.' },
        { mistake: 'Nach „keine Zeit“ ein konjugiertes Verb benutzen.', whyWrong: 'Hier steht „zu“ + Infinitiv.', correctForm: 'Ich habe keine Zeit, anzurufen.' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Bei trennbaren Verben steht „zu“ in der Mitte.', correctForm: 'den Antrag auszufüllen' }
      ],
      examples: [
        { german: 'Es ist wichtig, den Antrag rechtzeitig abzugeben.', english: 'Nach dem Adjektiv „wichtig“ folgt der Infinitivsatz.', breakdown: 'abgeben → abzugeben.' },
        { german: 'Es ist schwer, eine günstige Wohnung zu finden.', english: 'Nach „Es ist schwer“ folgt „zu finden“.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Ich habe keine Zeit, heute beim Amt anzurufen.', english: 'Nach dem Nomen „Zeit“ folgt der Infinitivsatz.', breakdown: 'anrufen → anzurufen.' },
        { german: 'Wir haben die Möglichkeit, online zu bezahlen.', english: 'Nach „die Möglichkeit“ folgt „zu bezahlen“.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Mein Plan ist, im Herbst eine Ausbildung zu beginnen.', english: 'Nach „Mein Plan ist“ folgt der Infinitivsatz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Es ist schön, von Ihnen zu hören.', english: 'Ein sehr häufiger Satz in E-Mails.', breakdown: 'Adjektiv + zu-Satz.' }
      ],
      comparisons: [
        { concept: 'dass-Satz oder Infinitivsatz?', explanation: 'Wenn das Subjekt allgemein oder gleich ist, ist der Infinitivsatz mit „zu“ kürzer als ein dass-Satz.' }
      ],
      quickSummary: [
        'Adjektive wie wichtig/schwer/möglich nehmen einen zu-Satz.',
        'Nomen wie Zeit/Möglichkeit/Plan nehmen auch einen zu-Satz.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Sehr nützlich beim formellen Schreiben.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Ergänze: Es ist wichtig, pünktlich ___ sein.', answer: 'zu', explanation: 'Nach einem Adjektiv folgt „zu“ + Infinitiv.' }],
      fillInTheBlank: [{ sentence: 'Ich habe keine Zeit, dich ___. (anrufen)', answer: 'anzurufen', explanation: 'anrufen → anzurufen.' }],
      multipleChoice: [{ question: 'Wähle den richtigen Satz.', options: ['Es ist wichtig, pünktlich zu sein.', 'Es ist wichtig, pünktlich sein.', 'Es ist wichtig, bist pünktlich.'], correctIndex: 0, explanation: 'Es braucht „zu“ + Infinitiv.' }],
      sentenceBuild: [{ prompt: 'Sag: Eine Wohnung zu finden ist schwer. (mit „Es ist schwer“)', correctAnswer: 'Es ist schwer, eine Wohnung zu finden.', explanation: '„Es ist schwer“ + Infinitivsatz mit „zu“.' }]
    },
    reviewCards: [
      { front: '„Es ist wichtig …“', back: 'Es ist wichtig, … zu …' },
      { front: 'Keine Zeit zum Anrufen', back: 'keine Zeit, anzurufen' }
    ],
    relatedTopics: ['b1-zu-infinitive-expanded', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-sentence-brackets-advanced',
    category: 'Word Order',
    title: 'Die Satzklammer — genauer',
    shortDescription: 'Lange Klammern mit Modalverb, Perfekt, Passiv, trennbaren Verben und zu-Infinitiv.',
    whyItMatters: 'Auf B1 kommt die wichtigste Information über das Verb oft erst ganz am Ende.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-sentence-brackets', 'b1-passive-with-modals'],
    tags: ['word order', 'sentence brackets', 'verb-final'],
    lesson: {
      overview: 'Auf B1 werden die Satzklammern länger, weil mehrere Verb-Systeme zusammenkommen.',
      coreRule: 'Das konjugierte Verb öffnet die Klammer. Am Ende schließt sie: ein Infinitiv, ein Partizip, eine Vorsilbe, das Passiv-„werden“ oder ein zu-Infinitiv.',
      detailedExplanation: [
        'Mit Modalverb: Ich muss die Unterlagen morgen hochladen.',
        'Im Perfekt: Ich habe die Unterlagen gestern hochgeladen.',
        'Passiv mit Modalverb: Die Unterlagen müssen morgen hochgeladen werden.',
        'Bei trennbaren Verben schließt die Vorsilbe die Klammer: Ich lade die Datei hoch.',
        'Ein Infinitivsatz mit „zu“ bildet eine eigene kleine Klammer: den Antrag auszufüllen.'
      ],
      structurePatterns: [
        'Modalverb + … + Infinitiv',
        'haben/sein + … + Partizip II',
        'Modalverb + … + Partizip II + werden',
        'trennbares Verb + … + Vorsilbe',
        'zu-Infinitiv am Satzende'
      ],
      memoryTips: [
        'Warte bis zum Ende — erst dort steht die ganze Handlung.',
        'In langen offiziellen Sätzen versteckt sich die Handlung ganz hinten.'
      ],
      commonMistakes: [
        { mistake: 'Den Satz beenden, bevor der letzte Verbteil kommt.', whyWrong: 'Dann ist die Klammer nicht geschlossen.', correctForm: 'Die Unterlagen müssen hochgeladen werden.' },
        { mistake: 'Das Passiv-„werden“ zu früh setzen.', whyWrong: '„werden“ schließt die Klammer und steht ganz am Ende.', correctForm: 'Das muss bezahlt werden.' },
        { mistake: 'In langen Sätzen die trennbare Vorsilbe vergessen.', whyWrong: 'Die Vorsilbe trägt die Bedeutung.', correctForm: 'Ich fülle den Antrag morgen aus.' }
      ],
      examples: [
        { german: 'Ich muss die Unterlagen bis Freitag hochladen.', english: '„muss“ öffnet, „hochladen“ schließt.', breakdown: 'Modalverb + Infinitiv.' },
        { german: 'Ich habe die Unterlagen gestern hochgeladen.', english: '„habe“ öffnet, das Partizip schließt.', breakdown: 'haben + Partizip II.' },
        { german: 'Die Unterlagen müssen bis Freitag hochgeladen werden.', english: 'Hier schließen ZWEI Teile die Klammer: Partizip + werden.', breakdown: 'Modalverb + Partizip II + werden.' },
        { german: 'Ich fülle den Antrag nach der Arbeit aus.', english: 'Die Vorsilbe „aus“ schließt die Klammer.', breakdown: 'trennbares Verb.' },
        { german: 'Es ist wichtig, den Antrag vollständig auszufüllen.', english: 'Der zu-Infinitiv steht am Ende des Nebensatzes.', breakdown: 'zu-Infinitiv am Ende.' },
        { german: 'Der Antrag ist gestern geprüft worden.', english: 'Im Perfekt Passiv schließt „worden“ die Klammer.', breakdown: 'ist + Partizip II + worden.' }
      ],
      comparisons: [
        { concept: 'Wie lang ist die Klammer?', explanation: 'Auf A2 ist die Klammer kurz. Auf B1 stehen mehr Objekte, Zeiten und Gründe dazwischen.' }
      ],
      quickSummary: [
        'Das konjugierte Verb öffnet die Klammer.',
        'Der letzte Verbteil schließt sie.',
        'Modalverb, Perfekt, Passiv, trennbares Verb und zu-Infinitiv bilden alle eine Klammer.',
        'Lies immer bis zum Ende.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Was schließt die Klammer in „Das muss bezahlt werden“?', answer: 'werden', explanation: 'Im Passiv mit Modalverb steht „werden“ ganz am Ende.' }],
      fillInTheBlank: [{ sentence: 'Die Unterlagen müssen hochgeladen ___.', answer: 'werden', explanation: 'Das Passiv mit Modalverb endet auf „werden“.' }],
      multipleChoice: [{ question: 'Welcher Satz hat eine vollständige Klammer?', options: ['Das Formular muss ausgefüllt.', 'Das Formular muss ausgefüllt werden.', 'Das Formular werden muss ausgefüllt.'], correctIndex: 1, explanation: '„muss“ öffnet, „werden“ schließt.' }],
      sentenceBuild: [{ prompt: 'Sag im Perfekt: Du füllst den Antrag aus. (gestern)', correctAnswer: 'Ich habe den Antrag gestern ausgefüllt.', explanation: '„habe“ öffnet die Klammer, „ausgefüllt“ schließt sie.' }]
    },
    reviewCards: [
      { front: 'Klammer im Passiv mit Modalverb', back: 'muss … bezahlt werden' },
      { front: 'Klammer im Perfekt', back: 'habe … bezahlt' }
    ],
    relatedTopics: ['b1-subordinate-modal-perfect-order', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-nicht-position-advanced',
    category: 'Word Order',
    title: 'Die Position von „nicht“ auf B1',
    shortDescription: '„nicht“ richtig stellen — bei der Satzklammer, bei Präpositionen, bei Adjektiven und beim Gegensatz.',
    whyItMatters: 'Die Position von „nicht“ ändert die Bedeutung. In langen Sätzen entstehen sonst Missverständnisse.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-nicht-position', 'b1-sentence-brackets-advanced'],
    tags: ['negation', 'nicht', 'word order'],
    lesson: {
      overview: '„nicht“ steht meistens direkt vor dem Teil, den es verneint. In langen Sätzen wird diese Wahl wichtig.',
      coreRule: 'Stell „nicht“ vor genau den Teil, den du verneinst. Verneinst du die ganze Handlung, steht „nicht“ vor dem letzten Verbteil.',
      detailedExplanation: [
        'Vor einem Adjektiv: Das ist nicht möglich.',
        'Vor einer Präposition: Ich fahre nicht mit dem Auto.',
        'Vor dem letzten Verbteil: Ich kann nicht kommen. Ich habe nicht bezahlt.',
        'Nach einem bestimmten Objekt, wenn du die ganze Handlung verneinst: Ich kenne den Mitarbeiter nicht.',
        'Stell „nicht“ früher, wenn du einen Gegensatz zeigen willst: Ich fahre nicht morgen, sondern am Freitag.'
      ],
      structurePatterns: [
        'nicht + Adjektiv',
        'nicht + Präposition',
        'nicht + letzter Verbteil',
        'bestimmtes Objekt + nicht',
        'nicht X, sondern Y'
      ],
      memoryTips: [
        '„nicht“ ist wie ein Scheinwerfer: Es leuchtet auf das, was danach kommt.',
        'Bei der Satzklammer steht „nicht“ direkt vor dem letzten Verbteil.'
      ],
      commonMistakes: [
        { mistake: '„nicht“ vor das konjugierte Verb stellen.', whyWrong: 'Das konjugierte Verb bleibt auf Position 2.', correctForm: 'Ich komme nicht.' },
        { mistake: 'Ein Nomen mit „nicht“ statt mit „kein“ verneinen.', whyWrong: 'Für Nomen nimmt man „kein“.', correctForm: 'Ich habe keine Zeit.' },
        { mistake: '„nicht“ so spät stellen, dass der Gegensatz verloren geht.', whyWrong: 'Die Position ändert die Bedeutung.', correctForm: 'Ich fahre nicht morgen, sondern am Freitag.' }
      ],
      examples: [
        { german: 'Ich kann morgen leider nicht kommen.', english: '„nicht“ steht vor dem Infinitiv.', breakdown: 'nicht + Infinitiv.' },
        { german: 'Die Rechnung wurde noch nicht bezahlt.', english: '„nicht“ steht vor dem Partizip.', breakdown: 'nicht + Partizip II.' },
        { german: 'Ich fahre nicht mit dem Auto, sondern mit der Bahn.', english: 'Hier verneint „nicht“ nur das Verkehrsmittel.', breakdown: 'nicht + Präposition.' },
        { german: 'Das ist nicht möglich.', english: '„nicht“ steht vor dem Adjektiv.', breakdown: 'nicht + Adjektiv.' },
        { german: 'Ich kenne den neuen Mitarbeiter nicht.', english: 'Hier wird die ganze Handlung verneint — „nicht“ steht am Ende.', breakdown: 'bestimmtes Objekt + nicht.' },
        { german: 'Wir treffen uns nicht heute, sondern morgen.', english: '„nicht“ vor „heute“ zeigt den Gegensatz.', breakdown: 'nicht X, sondern Y.' }
      ],
      comparisons: [
        { concept: 'Ganzer Satz oder Gegensatz?', explanation: '„nicht“ am Ende verneint die ganze Handlung. „nicht“ vor einem Ausdruck zeigt einen bestimmten Gegensatz.' }
      ],
      quickSummary: [
        '„nicht“ steht vor dem Teil, den es verneint.',
        'Bei der Satzklammer: vor dem letzten Verbteil.',
        'Für Nomen nimmst du „kein“.',
        'Die Position ändert die Bedeutung.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wo steht „nicht“ in „Ich kann ___ kommen“?', answer: 'vor „kommen“', explanation: '„nicht“ steht vor dem Infinitiv am Ende.' }],
      fillInTheBlank: [{ sentence: 'Ich kann heute leider ___ kommen.', answer: 'nicht', explanation: '„nicht“ steht vor dem Infinitiv.' }],
      multipleChoice: [{ question: 'Welcher Satz verneint nur das Verkehrsmittel?', options: ['Ich fahre nicht mit dem Auto.', 'Ich fahre mit dem Auto nicht.', 'Nicht ich fahre mit dem Auto.'], correctIndex: 0, explanation: '„nicht“ vor der Präposition verneint genau dieses Verkehrsmittel.' }],
      sentenceBuild: [{ prompt: 'Sag: Ihr trefft euch morgen, nicht heute. (mit „nicht … sondern“, mit „wir“)', correctAnswer: 'Wir treffen uns nicht heute, sondern morgen.', explanation: '„nicht“ vor „heute“ baut den Gegensatz.' }]
    },
    reviewCards: [
      { front: '„nicht“ beim Modalverb', back: 'Ich kann nicht kommen.' },
      { front: 'Gegensatz mit „sondern“', back: 'nicht mit dem Auto, sondern mit der Bahn' }
    ],
    relatedTopics: ['b1-pronoun-position-multiple-objects', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-pronoun-position-multiple-objects',
    category: 'Word Order',
    title: 'Pronomen und zwei Objekte',
    shortDescription: 'Pronomen stehen vor Nomen — und die Reihenfolge von Akkusativ und Dativ.',
    whyItMatters: 'Du brauchst das jedes Mal, wenn du jemandem etwas gibst, schickst, zeigst oder erklärst.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-object-pronouns-review', 'b1-a2-cases-longer-sentences'],
    tags: ['word order', 'pronouns', 'objects'],
    lesson: {
      overview: 'Die Reihenfolge der Objekte ändert sich, wenn aus einem Nomen ein Pronomen wird.',
      coreRule: 'Zwei Nomen: Dativ vor Akkusativ. Zwei Pronomen: Akkusativ vor Dativ.',
      detailedExplanation: [
        'Zwei Nomen: Ich gebe dem Kollegen die Datei. (Dativ vor Akkusativ.)',
        'Pronomen + Nomen: Ich gebe ihm die Datei. Das Pronomen steht vor dem Nomen.',
        'Zwei Pronomen: Ich gebe sie ihm. Jetzt steht der Akkusativ VOR dem Dativ.',
        'Eine kurze Zeitangabe steht oft vor den Objekten: Ich gebe ihm morgen die Datei.',
        'Kurze Pronomen stehen gern nah beim Verb.'
      ],
      structurePatterns: [
        'Nomen im Dativ + Nomen im Akkusativ',
        'Pronomen im Dativ + Nomen im Akkusativ',
        'Pronomen im Akkusativ + Pronomen im Dativ',
        'Verb + Pronomen + Zeit/Details'
      ],
      memoryTips: [
        'Pronomen rutschen nach links — nah zum Verb.',
        'Die wichtigste Regel: Zwei Pronomen → Akkusativ zuerst.'
      ],
      commonMistakes: [
        { mistake: '„Ich gebe ihm sie“ sagen.', whyWrong: 'Bei zwei Pronomen steht der Akkusativ zuerst.', correctForm: 'Ich gebe sie ihm.' },
        { mistake: 'Ein Nomen vor ein kurzes Pronomen stellen.', whyWrong: 'Das Pronomen steht vor dem Nomen.', correctForm: 'Ich schicke ihm die Datei.' },
        { mistake: 'Den Fall vergessen, wenn aus dem Nomen ein Pronomen wird.', whyWrong: 'Das Pronomen behält immer den Fall des Nomens.', correctForm: 'den Vertrag → ihn; dem Chef → ihm' }
      ],
      examples: [
        { german: 'Ich gebe dem Kollegen die Datei.', english: 'Zwei Nomen: erst der Dativ, dann der Akkusativ.', breakdown: 'Dativ vor Akkusativ.' },
        { german: 'Ich gebe ihm die Datei.', english: 'Das Pronomen steht vor dem Nomen.', breakdown: 'Pronomen vor Nomen.' },
        { german: 'Ich gebe sie ihm.', english: 'Zwei Pronomen: jetzt steht der Akkusativ zuerst.', breakdown: 'Akkusativ vor Dativ.' },
        { german: 'Kannst du mir den Link schicken?', english: 'Pronomen im Dativ vor dem Nomen im Akkusativ.', breakdown: 'mir + den Link.' },
        { german: 'Kannst du ihn mir schicken?', english: 'Jetzt sind es zwei Pronomen — Akkusativ zuerst.', breakdown: 'ihn (Akkusativ) + mir (Dativ).' },
        { german: 'Sie erklärt es uns morgen.', english: 'Beide Pronomen stehen vor der Zeitangabe.', breakdown: 'es (Akkusativ) + uns (Dativ) + morgen.' }
      ],
      comparisons: [
        { concept: 'Nomen oder Pronomen?', explanation: 'Die Reihenfolge ist nicht gleich! Zwei Nomen: Dativ zuerst. Zwei Pronomen: Akkusativ zuerst.' }
      ],
      quickSummary: [
        'Zwei Nomen: Dativ vor Akkusativ.',
        'Pronomen steht vor Nomen.',
        'Zwei Pronomen: Akkusativ vor Dativ.',
        'Das Pronomen behält den Fall des Nomens.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Ersetze „dem Chef die Datei“ durch zwei Pronomen.', answer: 'sie ihm', explanation: 'die Datei → sie; dem Chef → ihm. Akkusativ zuerst.' }],
      fillInTheBlank: [{ sentence: 'Ich gebe ___ ___. (die Datei = sie; dem Chef = ihm)', answer: 'sie ihm', explanation: 'Zwei Pronomen: Akkusativ vor Dativ.' }],
      multipleChoice: [{ question: 'Wähle die richtige Reihenfolge bei zwei Pronomen.', options: ['Ich gebe ihm sie.', 'Ich gebe sie ihm.', 'Ich sie gebe ihm.'], correctIndex: 1, explanation: 'Akkusativ („sie“) vor Dativ („ihm“).' }],
      sentenceBuild: [{ prompt: 'Frag: Kann die Person dir den Link schicken? (mit zwei Pronomen)', correctAnswer: 'Kannst du ihn mir schicken?', explanation: '„ihn“ (Akkusativ) steht vor „mir“ (Dativ).' }]
    },
    reviewCards: [
      { front: 'Zwei Pronomen — Reihenfolge', back: 'Akkusativ vor Dativ: Ich gebe sie ihm.' },
      { front: 'Pronomen + Nomen', back: 'Ich gebe ihm die Datei.' }
    ],
    relatedTopics: ['b1-a2-cases-longer-sentences', 'b1-pronoun-reference-clarity']
  }),
  createB1Topic({
    id: 'b1-tekamolo-deeper',
    category: 'Word Order',
    title: 'TeKaMoLo — genauer',
    shortDescription: 'Zeit, Grund, Art und Ort in langen Sätzen richtig ordnen.',
    whyItMatters: 'Mit der natürlichen Reihenfolge klingen deine Sätze klarer — und nicht wie eine Übersetzung.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a1-tmp-word-order', 'b1-sentence-brackets-advanced'],
    tags: ['word order', 'tekamolo', 'adverbs'],
    lesson: {
      overview: 'TeKaMoLo ist eine Hilfe für die Reihenfolge der Details: temporal, kausal, modal, lokal.',
      coreRule: 'Die neutrale Reihenfolge ist: Zeit — Grund — Art — Ort. Für die Betonung darfst du davon abweichen.',
      detailedExplanation: [
        'Temporal — wann? heute, morgen, am Montag.',
        'Kausal — warum? wegen des Streiks, aus diesem Grund.',
        'Modal — wie? mit dem Bus, schnell, online.',
        'Lokal — wo? wohin? im Büro, nach Berlin.',
        'Das ist eine Hilfe, kein Gefängnis. Für die Betonung kannst du Teile verschieben — aber Position 2 und die Satzklammer bleiben.'
      ],
      structurePatterns: [
        'Ich fahre morgen wegen des Streiks mit dem Bus zur Arbeit.',
        'Heute arbeite ich wegen des Termins online von zu Hause.',
        'Wir schicken die Unterlagen morgen aus Sicherheitsgründen per Post ans Amt.',
        'Merke dir vor allem: Zeit vor Ort.'
      ],
      memoryTips: [
        'TeKaMoLo = wann, warum, wie, wo.',
        'Nimm es, wenn du nicht weißt, was natürlich klingt.'
      ],
      commonMistakes: [
        { mistake: 'Die Reihenfolge aus der eigenen Sprache übernehmen.', whyWrong: 'Im Deutschen steht die Zeit meistens vor dem Ort.', correctForm: 'Ich fahre morgen nach Berlin.' },
        { mistake: 'Alle Details vor das Verb stellen.', whyWrong: 'Vor dem Verb steht im Hauptsatz nur EIN Teil.', correctForm: 'Morgen fahre ich wegen des Streiks mit dem Bus.' },
        { mistake: 'TeKaMoLo als harte Regel sehen.', whyWrong: 'Betonung und kurze Pronomen ändern die Reihenfolge.', correctForm: 'Nimm es als neutrale Hilfe.' }
      ],
      examples: [
        { german: 'Ich fahre morgen mit dem Zug nach Hamburg.', english: 'Zeit — Art — Ort.', breakdown: 'morgen (Zeit), mit dem Zug (Art), nach Hamburg (Ort).' },
        { german: 'Wir arbeiten heute wegen der Baustelle von zu Hause.', english: 'Zeit — Grund — Ort.', breakdown: 'heute, wegen der Baustelle, von zu Hause.' },
        { german: 'Sie schickt die Dokumente morgen per E-Mail ans Amt.', english: 'Zeit — Art — Richtung.', breakdown: 'morgen, per E-Mail, ans Amt.' },
        { german: 'Er wartet seit einer Stunde nervös im Wartezimmer.', english: 'Zeit — Art — Ort.', breakdown: 'seit einer Stunde, nervös, im Wartezimmer.' },
        { german: 'Heute gehe ich wegen des Termins früher nach Hause.', english: 'Die Zeit steht vorne, danach kommt sofort das Verb.', breakdown: 'Zeit auf Position 1.' },
        { german: 'Wir haben gestern aus Versehen die falsche Datei hochgeladen.', english: 'Zeit — Grund — Objekt — Verbteil am Ende.', breakdown: 'gestern, aus Versehen, die falsche Datei, hochgeladen.' }
      ],
      comparisons: [
        { concept: 'Regel oder Hilfe?', explanation: 'Das Verb auf Position 2 ist eine harte Regel. TeKaMoLo ist nur eine Hilfe für die natürliche Reihenfolge.' }
      ],
      quickSummary: [
        'TeKaMoLo = Zeit, Grund, Art, Ort.',
        'Es hilft bei der neutralen Reihenfolge.',
        'Position 2 und die Satzklammer sind wichtiger.',
        'Für die Betonung darfst du verschieben.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Wofür steht TeKaMoLo?', answer: 'temporal, kausal, modal, lokal', explanation: 'Wann, warum, wie, wo.' }],
      fillInTheBlank: [{ sentence: 'Ich fahre ___ mit dem Zug nach Berlin. (Zeit)', answer: 'morgen', explanation: 'Die Zeit steht vor der Art und vor dem Ort.' }],
      multipleChoice: [{ question: 'Welche Reihenfolge ist am natürlichsten?', options: ['Ich fahre nach Berlin morgen mit dem Zug.', 'Ich fahre morgen mit dem Zug nach Berlin.', 'Ich morgen fahre nach Berlin mit dem Zug.'], correctIndex: 1, explanation: 'Zeit — Art — Ort klingt natürlich.' }],
      sentenceBuild: [{ prompt: 'Sag: Du fährst morgen mit dem Bus zur Arbeit.', correctAnswer: 'Ich fahre morgen mit dem Bus zur Arbeit.', explanation: 'Zeit — Art — Ort.' }]
    },
    reviewCards: [
      { front: 'TeKaMoLo', back: 'temporal, kausal, modal, lokal' },
      { front: 'Neutrale Reihenfolge', back: 'morgen mit dem Zug nach Berlin' }
    ],
    relatedTopics: ['b1-sentence-brackets-advanced', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-subordinate-modal-perfect-order',
    category: 'Word Order',
    title: 'Der Nebensatz mit Modalverb und Perfekt',
    shortDescription: 'Das Verb am Ende — auch bei Modalverb, Perfekt, Passiv und doppeltem Infinitiv.',
    whyItMatters: 'Genau hier machen viele B1-Lernende Fehler — besonders in E-Mails und Erklärungen.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-a2-subordinate-clause-review', 'b1-sentence-brackets-advanced', 'b1-double-infinitive-basics'],
    tags: ['subordinate clauses', 'word order', 'verb-final'],
    lesson: {
      overview: 'Im Nebensatz steht das konjugierte Verb am Ende. Wenn mehrere Verbteile zusammenkommen, musst du die Reihenfolge genau kennen.',
      coreRule: 'Im Nebensatz steht das konjugierte Verb (das Hilfsverb oder das Modalverb) ganz am Ende. Es steht hinter dem Partizip oder dem Infinitiv.',
      detailedExplanation: [
        'Einfach: …, weil ich krank bin.',
        'Perfekt: …, weil ich den Termin verpasst habe. (Erst das Partizip, dann „habe“.)',
        'Modalverb: …, weil ich länger warten musste. (Erst der Infinitiv, dann „musste“.)',
        'Passiv mit Modalverb: …, weil das Formular ausgefüllt werden muss.',
        'Beim doppelten Infinitiv steht „haben“ ausnahmsweise VOR den zwei Infinitiven: …, weil ich habe arbeiten müssen. Auf B1 reicht es, das zu erkennen.'
      ],
      structurePatterns: [
        'weil + Subjekt + Objekt + Partizip II + Hilfsverb',
        'weil + Subjekt + Objekt + Infinitiv + Modalverb',
        'weil + Subjekt + Partizip II + werden + Modalverb',
        'weil + Subjekt + haben + Infinitiv + Modalverb im Infinitiv'
      ],
      memoryTips: [
        'Im Nebensatz stapeln sich die Verben am Ende.',
        'Such zuerst die ganze Verbgruppe, dann verstehst du den Satz.'
      ],
      commonMistakes: [
        { mistake: 'Nach „weil“ die Wortstellung des Hauptsatzes benutzen.', whyWrong: 'Nach „weil“ steht das Verb am Ende.', correctForm: 'weil ich den Termin verpasst habe' },
        { mistake: 'Das Modalverb zu früh stellen.', whyWrong: 'Das konjugierte Modalverb schließt den Nebensatz ab.', correctForm: 'weil ich arbeiten musste' },
        { mistake: 'Im Nebensatz das Passiv-„werden“ vergessen.', whyWrong: 'Auch im Nebensatz braucht das Passiv „werden“.', correctForm: 'weil das Formular geprüft werden muss' }
      ],
      examples: [
        { german: 'Ich kam zu spät, weil ich den Zug verpasst habe.', english: 'Erst das Partizip, dann „habe“ ganz am Ende.', breakdown: 'Partizip II + Hilfsverb.' },
        { german: 'Sie blieb zu Hause, weil sie arbeiten musste.', english: 'Erst der Infinitiv, dann das Modalverb.', breakdown: 'Infinitiv + Modalverb.' },
        { german: 'Ich bin unsicher, ob das Formular neu ausgefüllt werden muss.', english: 'Drei Verbteile am Ende: ausgefüllt — werden — muss.', breakdown: 'Partizip + werden + Modalverb.' },
        { german: 'Er sagt, dass er die Rechnung schon bezahlt hat.', english: 'Auch im dass-Satz steht „hat“ am Ende.', breakdown: 'Partizip II + Hilfsverb.' },
        { german: 'Ich weiß nicht, ob ich hätte früher anrufen sollen.', english: 'Hier steht „hätte“ ausnahmsweise vorne — das ist der doppelte Infinitiv.', breakdown: 'hätte + Infinitiv + Modalverb.' },
        { german: 'Sie erklärte, dass sie habe lange warten müssen.', english: 'Auch hier steht das Hilfsverb vor den zwei Infinitiven.', breakdown: 'habe + warten + müssen.' }
      ],
      comparisons: [
        { concept: 'Einfach oder komplex?', explanation: 'Im einfachen Nebensatz steht ein Verb am Ende. Auf B1 können dort zwei oder drei Verbteile stehen.' }
      ],
      quickSummary: [
        'Im Nebensatz stehen die Verben am Ende.',
        'Im Perfekt schließt das Hilfsverb den Satz.',
        'Beim Modalverb steht erst der Infinitiv, dann das Modalverb.',
        'Im Passiv mit Modalverb: Partizip + werden + Modalverb.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Korrigiere: „weil ich habe den Zug verpasst“', answer: 'weil ich den Zug verpasst habe', explanation: 'Das Hilfsverb steht ganz am Ende.' }],
      fillInTheBlank: [{ sentence: '…, weil ich arbeiten ___. (müssen, Präteritum)', answer: 'musste', explanation: 'Das konjugierte Modalverb schließt den Nebensatz.' }],
      multipleChoice: [{ question: 'Welcher Nebensatz ist richtig?', options: ['weil das Formular muss ausgefüllt werden', 'weil das Formular ausgefüllt werden muss', 'weil muss das Formular ausgefüllt werden'], correctIndex: 1, explanation: 'Die ganze Verbgruppe steht am Ende.' }],
      sentenceBuild: [{ prompt: 'Nenne den Grund: Du hast den Zug verpasst. (mit „weil“)', correctAnswer: 'weil ich den Zug verpasst habe', explanation: 'Erst das Partizip, dann das Hilfsverb.' }]
    },
    reviewCards: [
      { front: 'Perfekt im Nebensatz', back: '…, weil ich bezahlt habe.' },
      { front: 'Passiv mit Modalverb im Nebensatz', back: '…, weil es bezahlt werden muss.' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-connector-effects',
    category: 'Word Order',
    title: 'Konnektoren und ihre Wortstellung',
    shortDescription: 'Drei Gruppen von Konnektoren — und jede stellt das Verb anders.',
    whyItMatters: 'Wenn du einen Konnektor wählst, wählst du immer auch eine Wortstellung.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-coordinate-connectors', 'a2-adverbial-connectors', 'b1-a2-subordinate-clause-review'],
    tags: ['connectors', 'word order', 'sentence structure'],
    lesson: {
      overview: 'Die deutschen Konnektoren bilden drei Gruppen. Jede Gruppe wirkt anders auf das Verb.',
      coreRule: 'Gruppe 1 ändert nichts. Gruppe 2 schickt das Verb ans Ende. Gruppe 3 steht auf Position 1 — danach kommt sofort das Verb.',
      detailedExplanation: [
        'Gruppe 1 (Hauptsatz + Hauptsatz): und, aber, oder, denn, sondern. Das Verb bleibt auf Position 2.',
        'Gruppe 2 (Nebensatz): weil, dass, wenn, obwohl, damit, nachdem. Das Verb geht ans ENDE.',
        'Gruppe 3 (Adverbien): deshalb, trotzdem, danach, außerdem, allerdings. Sie stehen auf Position 1 — danach kommt das Verb.',
        'Die Bedeutung kann gleich sein, die Grammatik ist es nicht: denn und weil; aber und trotzdem.',
        'Wenn du diese drei Gruppen sicher kannst, wird dein Schreiben auf B1 sofort besser.'
      ],
      structurePatterns: [
        '…, denn ich bin krank. (Gruppe 1)',
        '…, weil ich krank bin. (Gruppe 2)',
        'Trotzdem gehe ich zur Arbeit. (Gruppe 3)',
        'Ich bin krank, aber ich gehe zur Arbeit. (Gruppe 1)'
      ],
      memoryTips: [
        'Der Konnektor entscheidet auch über die Wortstellung.',
        'Lerne die Konnektoren immer in ihrer Gruppe.'
      ],
      commonMistakes: [
        { mistake: 'Nach „denn“ das Verb ans Ende stellen.', whyWrong: '„denn“ gehört zu Gruppe 1 — das Verb bleibt auf Position 2.', correctForm: '…, denn ich bin krank.' },
        { mistake: 'Nach „weil“ die Wortstellung des Hauptsatzes benutzen.', whyWrong: '„weil“ gehört zu Gruppe 2 — das Verb geht ans Ende.', correctForm: '…, weil ich krank bin.' },
        { mistake: 'Nach „trotzdem“ das Subjekt zuerst stellen.', whyWrong: '„trotzdem“ steht auf Position 1 — danach kommt sofort das Verb.', correctForm: 'Trotzdem gehe ich.' }
      ],
      examples: [
        { german: 'Ich bleibe zu Hause, denn ich bin krank.', english: 'Nach „denn“ bleibt das Verb auf Position 2.', breakdown: 'Gruppe 1.' },
        { german: 'Ich bleibe zu Hause, weil ich krank bin.', english: 'Nach „weil“ steht „bin“ ganz am Ende.', breakdown: 'Gruppe 2.' },
        { german: 'Ich bin krank, aber ich gehe zur Arbeit.', english: 'Nach „aber“ bleibt das Verb auf Position 2.', breakdown: 'Gruppe 1.' },
        { german: 'Ich bin krank. Trotzdem gehe ich zur Arbeit.', english: '„Trotzdem“ ist Position 1 — danach kommt „gehe“.', breakdown: 'Gruppe 3.' },
        { german: 'Der Zug fiel aus. Deshalb kam ich zu spät.', english: '„Deshalb“ ist Position 1 — danach kommt „kam“.', breakdown: 'Gruppe 3.' },
        { german: 'Nachdem ich angerufen hatte, bekam ich einen neuen Termin.', english: 'Nach „nachdem“ steht das Verb am Ende.', breakdown: 'Gruppe 2.' }
      ],
      comparisons: [
        { concept: 'Gleiche Bedeutung, andere Grammatik', explanation: '„denn“ und „weil“ nennen beide einen Grund — aber die Wortstellung ist verschieden.' }
      ],
      quickSummary: [
        'Gruppe 1 (und, aber, denn): Verb bleibt auf Position 2.',
        'Gruppe 2 (weil, dass, wenn): Verb geht ans Ende.',
        'Gruppe 3 (deshalb, trotzdem): Konnektor auf Position 1, dann das Verb.',
        'Lerne Bedeutung und Grammatik immer zusammen.'
      ]
    },
    practice: {
      quickChecks: [{ question: 'Welcher Konnektor schickt das Verb ans Ende: denn oder weil?', answer: 'weil', explanation: '„weil“ leitet einen Nebensatz ein.' }],
      fillInTheBlank: [{ sentence: 'Ich bin krank. Trotzdem ___ ich zur Arbeit. (gehen)', answer: 'gehe', explanation: 'Nach „Trotzdem“ kommt sofort das Verb.' }],
      multipleChoice: [{ question: 'Welcher Satz ist richtig?', options: ['Ich bleibe, denn ich krank bin.', 'Ich bleibe, weil ich krank bin.', 'Ich bleibe, weil bin ich krank.'], correctIndex: 1, explanation: 'Nach „weil“ steht „bin“ am Ende.' }],
      sentenceBuild: [{ prompt: 'Sag: Du bist krank. Die Folge: Du bleibst zu Hause. (mit „deshalb“)', correctAnswer: 'Ich bin krank, deshalb bleibe ich zu Hause.', explanation: 'Nach „deshalb“ kommt sofort das Verb.' }]
    },
    reviewCards: [
      { front: '„denn“ oder „weil“?', back: 'denn ich bin krank / weil ich krank bin' },
      { front: 'Wortstellung nach „trotzdem“', back: 'Trotzdem gehe ich …' }
    ],
    relatedTopics: ['b1-connectors-consequence-contrast', 'b1-subordinate-modal-perfect-order']
  })
];
