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
    estimatedMinutes: 38,
    prerequisites: ['a2-article-changes-map'],
    tags: ['genitive', 'cases', 'formal German', 'wessen'],
    lesson: {
      overview: 'Der Genitiv zeigt meistens einen Besitz oder eine Beziehung — vor allem im geschriebenen und formellen Deutsch.',
      coreRule: 'Die Artikel im Genitiv: des (maskulin/neutral Singular), der (feminin Singular), der (Plural).',
      detailedExplanation: [
        'Maskulin und neutral bekommen im Singular meistens ein -s oder -es am Nomen: des Vertrags, des Kindes.',
        'Feminine Nomen und Nomen im Plural bekommen keine Endung: der Wohnung, der Dokumente.',
        'Im Gespräch nimmt man oft „von“ + Dativ statt Genitiv: der Schlüssel von meinem Bruder.',
        'In formellen Texten steht weiter der Genitiv: die Prüfung des Antrags.',
        'Auf B1 sollst du den Genitiv erkennen und die häufigen formellen Ausdrücke benutzen.',
        'Die Frage zum Genitiv lautet „Wessen?“. Wessen Adresse? Die Adresse der Vermieterin.',
        'Wann -s und wann -es? Bei kurzen Wörtern mit einer Silbe steht meistens -es: des Kindes, des Hauses.',
        'Auch nach -s, -ß, -z, -x und -tz steht -es: des Platzes, des Hauses.',
        'Bei längeren Wörtern reicht ein -s: des Vertrags, des Lehrers, des Formulars.',
        'Achtung: Das Genitiv-Attribut steht nach dem Nomen, nicht davor: die Prüfung des Antrags.',
        'Auch ein, kein und mein bekommen Genitiv-Endungen: eines Vertrags, meiner Wohnung, keines Kindes.',
        'Die Endungen sind: eines (mask./neutr.), einer (fem.), meiner (Plural).',
        'Ein Adjektiv im Genitiv endet fast immer auf -en: des neuen Vertrags, der neuen Wohnung.',
        'Einige Präpositionen stehen mit dem Genitiv: wegen, während, trotz und statt.',
        'Dazu kommen außerhalb, innerhalb und aufgrund. Sie stehen oft in offiziellen Texten.',
        'Beispiel: Wegen des Streiks fahren keine Züge. Während der Woche arbeite ich viel.',
        'Im Gespräch hört man bei diesen Präpositionen oft den Dativ: wegen dem Streik. Das ist umgangssprachlich.',
        'Für die B1-Prüfung gilt: Schreib den Genitiv, aber im Gespräch darfst du „von“ + Dativ nehmen.'
      ],
      structurePatterns: [
        'des Mannes / des Vertrags',
        'der Frau / der Wohnung',
        'des Kindes / des Formulars',
        'der Leute / der Dokumente',
        'Frage: Wessen …?',
        'eines / einer / eines / meiner',
        'Adjektiv im Genitiv: immer -en (des neuen Vertrags)',
        'Genitiv-Präpositionen: wegen, während, trotz, statt, außerhalb, innerhalb',
        'Gespräch: von + Dativ (der Schlüssel von meinem Bruder)'
      ],
      memoryTips: [
        'Maskulin und neutral: des + Nomen mit -s.',
        '„von“ + Dativ im Gespräch, Genitiv im Text.',
        'Die Frage lautet immer „Wessen?“.',
        'Kurzes Wort → -es. Längeres Wort → -s.',
        'Das Adjektiv endet im Genitiv immer auf -en.',
        'Merke vier Präpositionen: wegen, während, trotz, statt.'
      ],
      commonMistakes: [
        { mistake: 'Das -s oder -es am maskulinen oder neutralen Nomen vergessen.', whyWrong: 'Im Genitiv Singular bekommt auch das Nomen eine Endung.', correctForm: 'die Kopie des Vertrags' },
        { mistake: 'In formellen Ausdrücken „dem“ statt „des“ benutzen.', whyWrong: '„dem“ ist Dativ, „des“ ist Genitiv (maskulin/neutral).', correctForm: 'wegen des Termins' },
        { mistake: 'Den Genitiv im lockeren Gespräch zu oft benutzen.', whyWrong: 'Im Alltag klingt „von“ + Dativ natürlicher.', correctForm: 'der Schlüssel von meinem Bruder' },
        { mistake: 'des Antrags Prüfung dauert lange', whyWrong: 'Das Genitiv-Attribut steht nach dem Nomen, nicht davor.', correctForm: 'Die Prüfung des Antrags dauert lange.' },
        { mistake: 'die Kopie des neuen Vertrages — aber: des neuer Vertrag', whyWrong: 'Ein Adjektiv im Genitiv endet immer auf -en.', correctForm: 'die Kopie des neuen Vertrags' },
        { mistake: 'wegen der Streik', whyWrong: '„wegen“ steht mit dem Genitiv, also des Streiks.', correctForm: 'wegen des Streiks' },
        { mistake: 'die Adresse des Vermieterin', whyWrong: '„Vermieterin“ ist feminin. Der Genitiv-Artikel heißt „der“.', correctForm: 'die Adresse der Vermieterin' },
        { mistake: 'das Ende des Kurs', whyWrong: 'Im Genitiv Singular braucht das maskuline Nomen ein -es.', correctForm: 'das Ende des Kurses' }
      ],
      examples: [
        { german: 'Die Prüfung des Antrags dauert zwei Wochen.', english: 'Wessen Prüfung? Die des Antrags — maskulin, also „des“ + -s.', breakdown: 'des Antrags = Genitiv maskulin.' },
        { german: 'Die Adresse der Vermieterin steht im Vertrag.', english: 'Feminin → „der“, das Nomen bleibt gleich.', breakdown: 'der Vermieterin = Genitiv feminin.' },
        { german: 'Das Ende des Kurses ist im Juli.', english: 'Maskulin → des Kurses.', breakdown: 'des Kurses = Genitiv maskulin.' },
        { german: 'Die Bearbeitung der Dokumente hat begonnen.', english: 'Im Plural heißt der Artikel „der“.', breakdown: 'der Dokumente = Genitiv Plural.' },
        { german: 'Wegen des Streiks fahren keine Züge.', english: '„wegen“ steht in formellen Texten mit dem Genitiv.', breakdown: 'wegen + Genitiv.' },
        { german: 'Der Preis des Tickets ist gestiegen.', english: 'Neutral → des Tickets.', breakdown: 'des Tickets = Genitiv neutral.' },
        { german: 'Wessen Unterlagen liegen hier auf dem Tisch?', english: 'Die Frage zum Genitiv lautet „Wessen?“.', breakdown: 'Fragewort für den Genitiv.' },
        { german: 'Das Dach des Hauses ist alt.', english: 'Kurzes Wort mit einer Silbe → -es.', breakdown: 'des Hauses = Genitiv neutral.' },
        { german: 'Die Nummer des Formulars steht oben rechts.', english: 'Längeres Wort → nur -s.', breakdown: 'des Formulars = Genitiv neutral.' },
        { german: 'Die Kopie des neuen Vertrags liegt im Ordner.', english: 'Ein Adjektiv im Genitiv endet immer auf -en.', breakdown: 'des neuen Vertrags.' },
        { german: 'Die Farbe der neuen Wohnung gefällt mir.', english: 'Auch bei feminin endet das Adjektiv auf -en.', breakdown: 'der neuen Wohnung.' },
        { german: 'Das ist die Tasche eines Kollegen.', english: 'Auch „ein“ bekommt eine Genitiv-Endung.', breakdown: 'eines = Genitiv maskulin.' },
        { german: 'Während der Woche arbeite ich sehr viel.', english: '„während“ steht mit dem Genitiv.', breakdown: 'während + Genitiv feminin.' },
        { german: 'Trotz des schlechten Wetters sind wir gelaufen.', english: '„trotz“ steht ebenfalls mit dem Genitiv.', breakdown: 'trotz + Genitiv neutral.' },
        { german: 'Innerhalb einer Woche bekommen Sie eine Antwort.', english: '„innerhalb“ ist typisch für offizielle Texte.', breakdown: 'innerhalb + Genitiv feminin.' },
        { german: 'Der Schlüssel von meinem Bruder liegt hier.', english: 'Im Gespräch nimmt man oft „von“ + Dativ.', breakdown: 'von + Dativ statt Genitiv.' },
        { german: 'Aufgrund der hohen Nachfrage dauert es länger.', english: 'Ein sehr formeller Ausdruck aus Behördentexten.', breakdown: 'aufgrund + Genitiv.' },
        { german: 'Die Öffnungszeiten des Amtes stehen im Internet.', english: 'Auch hier: neutral mit -es.', breakdown: 'des Amtes = Genitiv neutral.' }
      ],
      comparisons: [
        { concept: 'Genitiv oder „von“ + Dativ?', explanation: 'Der Genitiv klingt geschrieben und formell. „von“ + Dativ klingt normal im Gespräch.' },
        { concept: '-s oder -es?', explanation: 'Kurze Wörter mit einer Silbe und Wörter auf -s, -ß, -z, -x, -tz bekommen -es: des Kindes, des Platzes. Längere Wörter bekommen nur -s: des Vertrags, des Lehrers.' },
        { concept: 'Wo steht der Genitiv?', explanation: 'Nach dem Nomen, das er beschreibt: die Prüfung des Antrags. Nur bei Namen steht er davor: Annas Buch.' },
        { concept: 'Die vier Genitiv-Präpositionen', explanation: 'wegen (Grund), während (Zeit), trotz (Gegensatz), statt (Ersatz). Dazu kommen außerhalb, innerhalb und aufgrund in offiziellen Texten.' }
      ],
      quickSummary: [
        'Der Genitiv zeigt Besitz oder eine Beziehung.',
        'Die Artikel: des, der, des, der.',
        'Maskulin und neutral im Singular: Nomen mit -s oder -es.',
        'Sehr häufig in formellen Texten.',
        'Die Frage lautet „Wessen?“.',
        'Kurzes Wort → -es, längeres Wort → -s.',
        'Das Adjektiv endet immer auf -en.',
        'Genitiv-Präpositionen: wegen, während, trotz, statt.',
        'Im Gespräch: von + Dativ.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie heißt der Genitiv-Artikel bei maskulin und neutral im Singular?', answer: 'des', explanation: 'Maskulin und neutral im Genitiv Singular: des.' },
        { question: 'Wie lauten alle vier Genitiv-Artikel?', answer: 'des, der, des, der', explanation: 'maskulin, feminin, neutral, Plural.' },
        { question: 'Wie lautet die Frage zum Genitiv?', answer: 'Wessen?', explanation: 'Wessen Adresse? Die Adresse der Vermieterin.' },
        { question: 'Wann bekommt das Nomen -es statt -s?', answer: 'Bei kurzen Wörtern und nach -s, -ß, -z, -x, -tz.', explanation: 'des Kindes, des Hauses, des Platzes.' },
        { question: 'Bekommen feminine Nomen eine Endung?', answer: 'Nein.', explanation: 'der Wohnung, der Vermieterin — ohne -s.' },
        { question: 'Wo steht das Genitiv-Attribut?', answer: 'Nach dem Nomen.', explanation: 'die Prüfung des Antrags.' },
        { question: 'Welche Endung hat ein Adjektiv im Genitiv?', answer: 'Immer -en.', explanation: 'des neuen Vertrags, der neuen Wohnung.' },
        { question: 'Nenne vier Präpositionen mit Genitiv.', answer: 'wegen, während, trotz, statt', explanation: 'Dazu kommen außerhalb, innerhalb und aufgrund.' },
        { question: 'Wie heißt „ein“ im Genitiv maskulin?', answer: 'eines', explanation: 'die Tasche eines Kollegen.' },
        { question: 'Was sagt man im Gespräch statt Genitiv?', answer: 'von + Dativ.', explanation: 'der Schlüssel von meinem Bruder.' },
        { question: 'Wie heißt der Genitiv von „das Haus“?', answer: 'des Hauses', explanation: 'Kurzes Wort → -es.' },
        { question: 'Wie heißt der Genitiv von „der Vertrag“?', answer: 'des Vertrags', explanation: 'Längeres Wort → nur -s.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Prüfung ___ Antrags dauert lange. (der Antrag)', answer: 'des', explanation: '„Antrag“ ist maskulin: des Antrags.' },
        { sentence: 'Die Adresse ___ Vermieterin steht im Vertrag. (die Vermieterin)', answer: 'der', explanation: 'Feminin im Genitiv: der.' },
        { sentence: 'Die Bearbeitung ___ Dokumente hat begonnen. (die Dokumente, Plural)', answer: 'der', explanation: 'Im Plural heißt der Genitiv-Artikel „der“.' },
        { sentence: 'Der Preis ___ Tickets ist gestiegen. (das Ticket)', answer: 'des', explanation: 'Neutral im Genitiv: des.' },
        { sentence: 'Das Dach des ___ ist alt. (das Haus, Genitiv)', answer: 'Hauses', explanation: 'Kurzes Wort → -es.' },
        { sentence: 'Die Nummer des ___ steht oben rechts. (das Formular, Genitiv)', answer: 'Formulars', explanation: 'Längeres Wort → nur -s.' },
        { sentence: 'Die Kopie des ___ Vertrags liegt im Ordner. (neu)', answer: 'neuen', explanation: 'Ein Adjektiv im Genitiv endet immer auf -en.' },
        { sentence: '___ des Streiks fahren keine Züge. (Grund)', answer: 'Wegen', explanation: '„wegen“ steht mit dem Genitiv.' },
        { sentence: '___ der Woche arbeite ich sehr viel. (Zeit)', answer: 'Während', explanation: '„während“ steht mit dem Genitiv.' },
        { sentence: '___ des schlechten Wetters sind wir gelaufen. (Gegensatz)', answer: 'Trotz', explanation: '„trotz“ steht mit dem Genitiv.' },
        { sentence: '___ einer Woche bekommen Sie eine Antwort. (Zeitrahmen)', answer: 'Innerhalb', explanation: '„innerhalb“ ist typisch für offizielle Texte.' },
        { sentence: 'Das ist die Tasche ___ Kollegen. (ein Kollege, Genitiv)', answer: 'eines', explanation: 'Auch „ein“ bekommt eine Genitiv-Endung.' },
        { sentence: '___ Unterlagen liegen hier? (Frage nach dem Besitzer)', answer: 'Wessen', explanation: 'Die Frage zum Genitiv.' },
        { sentence: 'Die Öffnungszeiten des ___ stehen im Internet. (das Amt, Genitiv)', answer: 'Amtes', explanation: 'Kurzes Wort → -es.' }
      ],
      multipleChoice: [
        { question: 'Wähle den formellen Genitiv-Ausdruck.', options: ['die Kopie dem Vertrag', 'die Kopie des Vertrags', 'die Kopie den Vertrag'], correctIndex: 1, explanation: '„des Vertrags“ ist der Genitiv maskulin.' },
        { question: 'Wie lautet die Frage zum Genitiv?', options: ['Wem?', 'Wessen?', 'Wen?'], correctIndex: 1, explanation: 'Wessen Adresse? Die Adresse der Vermieterin.' },
        { question: 'Welcher Genitiv ist richtig? (die Vermieterin)', options: ['des Vermieterin', 'der Vermieterin', 'dem Vermieterin'], correctIndex: 1, explanation: 'Feminin im Genitiv: der.' },
        { question: 'Welche Form ist richtig? (das Haus)', options: ['des Haus', 'des Hauses', 'des Hausen'], correctIndex: 1, explanation: 'Kurzes Wort mit einer Silbe → -es.' },
        { question: 'Welche Form ist richtig? (der Vertrag)', options: ['des Vertrages oder des Vertrags', 'des Vertrag', 'der Vertrags'], correctIndex: 0, explanation: 'Beide Endungen sind möglich, -s ist häufiger.' },
        { question: 'Welche Adjektivendung steht im Genitiv?', options: ['-e', '-en', '-es'], correctIndex: 1, explanation: 'des neuen Vertrags, der neuen Wohnung.' },
        { question: 'Welche Präposition steht mit dem Genitiv?', options: ['mit', 'wegen', 'bei'], correctIndex: 1, explanation: 'wegen des Streiks.' },
        { question: 'Welcher Satz ist richtig?', options: ['wegen der Streik', 'wegen des Streiks', 'wegen dem Streiks'], correctIndex: 1, explanation: '„wegen“ verlangt den Genitiv.' },
        { question: 'Wo steht das Genitiv-Attribut?', options: ['vor dem Nomen', 'nach dem Nomen', 'am Satzanfang'], correctIndex: 1, explanation: 'die Prüfung des Antrags.' },
        { question: 'Was sagt man im Gespräch lieber?', options: ['der Schlüssel meines Bruders', 'der Schlüssel von meinem Bruder', 'der Schlüssel dem Bruder'], correctIndex: 1, explanation: 'Im Alltag klingt „von“ + Dativ natürlicher.' },
        { question: 'Wie heißt „ein“ im Genitiv maskulin?', options: ['einem', 'eines', 'einen'], correctIndex: 1, explanation: 'die Tasche eines Kollegen.' },
        { question: 'Bekommen feminine Nomen im Genitiv eine Endung?', options: ['ja, immer -s', 'nein', 'nur im Plural'], correctIndex: 1, explanation: 'der Wohnung, der Vermieterin.' },
        { question: 'Welcher Genitiv-Artikel steht im Plural?', options: ['des', 'der', 'den'], correctIndex: 1, explanation: 'die Bearbeitung der Dokumente.' },
        { question: 'Welche Präposition ist besonders formell?', options: ['aufgrund', 'mit', 'für'], correctIndex: 0, explanation: 'Aufgrund der hohen Nachfrage dauert es länger.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Ticket hat einen hohen Preis. (mit Genitiv)', correctAnswer: 'Der Preis des Tickets ist hoch.', explanation: '„Ticket“ ist neutral: des Tickets.' },
        { prompt: 'Sag mit Genitiv: Der Antrag wird geprüft. Die Prüfung dauert zwei Wochen.', correctAnswer: 'Die Prüfung des Antrags dauert zwei Wochen.', explanation: 'des Antrags = Genitiv maskulin.' },
        { prompt: 'Sag mit Genitiv: Die Vermieterin hat eine Adresse. Sie steht im Vertrag.', correctAnswer: 'Die Adresse der Vermieterin steht im Vertrag.', explanation: 'Feminin im Genitiv: der.' },
        { prompt: 'Sag mit Genitiv: Der Kurs endet im Juli.', correctAnswer: 'Das Ende des Kurses ist im Juli.', explanation: 'des Kurses = Genitiv maskulin mit -es.' },
        { prompt: 'Sag mit „wegen“: Es gibt einen Streik. Deshalb fahren keine Züge.', correctAnswer: 'Wegen des Streiks fahren keine Züge.', explanation: 'wegen + Genitiv; danach kommt das Verb.' },
        { prompt: 'Sag mit „während“: In der Woche arbeitest du viel.', correctAnswer: 'Während der Woche arbeite ich viel.', explanation: 'während + Genitiv feminin.' },
        { prompt: 'Sag mit Genitiv und Adjektiv: Der Vertrag ist neu. Die Kopie liegt im Ordner.', correctAnswer: 'Die Kopie des neuen Vertrags liegt im Ordner.', explanation: 'Das Adjektiv endet auf -en.' },
        { prompt: 'Sag im Gespräch mit „von“: der Schlüssel meines Bruders',  correctAnswer: 'Der Schlüssel von meinem Bruder liegt hier.', explanation: 'Im Alltag nimmt man „von“ + Dativ.' },
        { prompt: 'Sag mit Genitiv: Das Amt hat Öffnungszeiten. Sie stehen im Internet.', correctAnswer: 'Die Öffnungszeiten des Amtes stehen im Internet.', explanation: 'des Amtes = Genitiv neutral mit -es.' }
      ]
    },
    reviewCards: [
      { front: 'Die Artikel im Genitiv', back: 'des, der, des, der' },
      { front: 'Formeller Grund', back: 'wegen des Streiks' },
      { front: 'Die Frage', back: 'Wessen? — Wessen Adresse? Die Adresse der Vermieterin.' },
      { front: '-s oder -es?', back: 'Kurzes Wort und nach -s/-ß/-z/-x/-tz → -es (des Hauses). Sonst -s (des Vertrags).' },
      { front: 'Feminin und Plural', back: 'Kein -s am Nomen: der Wohnung, der Dokumente.' },
      { front: 'Position', back: 'Das Genitiv-Attribut steht nach dem Nomen.' },
      { front: 'Adjektiv im Genitiv', back: 'Immer -en: des neuen Vertrags, der neuen Wohnung.' },
      { front: 'ein im Genitiv', back: 'eines · einer · eines · (Plural) meiner' },
      { front: 'Genitiv-Präpositionen', back: 'wegen, während, trotz, statt — dazu außerhalb, innerhalb, aufgrund' },
      { front: 'Im Gespräch', back: 'von + Dativ: der Schlüssel von meinem Bruder' },
      { front: 'Sehr formell', back: 'Aufgrund der hohen Nachfrage dauert es länger.' },
      { front: 'Für die Prüfung', back: 'Schreiben: Genitiv. Sprechen: von + Dativ ist erlaubt.' }
    ],
    relatedTopics: [
      'b1-genitive-names-possession',
      'b1-n-declension-weak-masculine',
      'b1-a2-cases-longer-sentences',
      'b1-adjective-endings-all-patterns'
    ]
  }),
  createB1Topic({
    id: 'b1-genitive-names-possession',
    category: 'Cases',
    title: 'Genitiv bei Namen und Besitz',
    shortDescription: 'Namen mit -s, „von“ + Dativ und der Genitiv im Text.',
    whyItMatters: 'Du brauchst den Besitz für Personen, Dokumente, den Arbeitsplatz, den Vermieter und für formelle Texte.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-genitive-intro-articles'],
    tags: ['genitive', 'names', 'possession', 'apostroph'],
    lesson: {
      overview: 'Im Deutschen zeigst du Besitz mit Name + s, mit dem Genitiv oder mit „von“ + Dativ.',
      coreRule: 'Namen bekommen -s. Formelle Ausdrücke nehmen den Genitiv. Im Gespräch nimmst du „von“ + Dativ.',
      detailedExplanation: [
        'Namen bekommen ein -s, ohne Apostroph: Annas Wohnung, Peters Auto.',
        'Endet der Name schon auf einen s-Laut, schreibt man einen Apostroph: Max’ Wohnung.',
        'Formelle Ausdrücke nehmen den Genitiv: die Entscheidung des Amtes.',
        'Im Alltag sagt man oft „von“ + Dativ: die Wohnung von Anna.',
        'Schreib nie „Anna’s“ — das ist im Deutschen falsch.',
        'Wichtig: Bei einem Namen steht der Besitz VOR dem Nomen. Annas Wohnung, nicht die Wohnung Annas.',
        'Bei einem normalen Nomen ist es umgekehrt: die Wohnung der Nachbarin.',
        'Welche Namen enden auf einen s-Laut? Zum Beispiel Max, Hans, Thomas, Lukas und Alex.',
        'Statt des Apostrophs kannst du auch „von“ nehmen: die Wohnung von Max. Das ist oft einfacher.',
        'Auch Familiennamen funktionieren so: Frau Müllers Büro, Herrn Schmidts Termin.',
        'Bei „Herr“ kommt noch die n-Deklination dazu: Herrn Schmidts Termin.',
        'Es gibt drei Wege für den Besitz. Erstens der Name mit -s: Annas Auto.',
        'Zweitens der Genitiv mit Artikel: das Auto der Nachbarin.',
        'Drittens „von“ + Dativ: das Auto von der Nachbarin.',
        'Alle drei sind richtig. Der Unterschied ist der Ton: -s und Genitiv wirken kürzer, „von“ klingt gesprochen.',
        'Bei Personen ohne Artikel geht der Genitiv nicht gut. Dann nimmst du „von“: die Meinung von Kollegen.',
        'Für Länder und Städte nimmt man auch den Genitiv: die Hauptstadt Deutschlands, das Zentrum Berlins.',
        'Im Gespräch hört man aber öfter: die Hauptstadt von Deutschland.'
      ],
      structurePatterns: [
        'Annas Wohnung',
        'Peters Konto',
        'Max’ Vertrag',
        'die Entscheidung des Amtes',
        'die Wohnung von meiner Schwester',
        'Name + s steht VOR dem Nomen',
        'Nomen im Genitiv steht NACH dem Nomen',
        'Frau Müllers Büro / Herrn Schmidts Termin',
        'Länder: die Hauptstadt Deutschlands'
      ],
      memoryTips: [
        'Namen: -s, normalerweise ohne Apostroph.',
        '„von“ + Dativ ist deine sichere Lösung beim Sprechen.',
        'Name + s steht vorn, ein Genitiv mit Artikel steht hinten.',
        'Name endet auf s-Laut? Nimm einen Apostroph oder besser „von“.',
        'Nie „Anna’s“ schreiben — das ist Englisch.',
        'Drei Wege: Annas Auto · das Auto der Nachbarin · das Auto von der Nachbarin.'
      ],
      commonMistakes: [
        { mistake: '„Anna’s Wohnung“ schreiben.', whyWrong: 'Im Deutschen steht bei normalen Namen kein Apostroph.', correctForm: 'Annas Wohnung' },
        { mistake: 'Den Genitiv benutzen, wo „von“ natürlicher klingt.', whyWrong: 'Im Gespräch nimmt man meistens „von“ + Dativ.', correctForm: 'Das ist das Auto von meinem Bruder.' },
        { mistake: 'In formellen Ausdrücken den Artikel vergessen.', whyWrong: 'Der formelle Besitz braucht „des“ oder „der“.', correctForm: 'die Entscheidung des Amtes' },
        { mistake: 'die Wohnung Annas', whyWrong: 'Ein Name mit -s steht vor dem Nomen, nicht dahinter.', correctForm: 'Annas Wohnung' },
        { mistake: 'der Nachbarin Auto', whyWrong: 'Ein Nomen im Genitiv steht nach dem Nomen.', correctForm: 'das Auto der Nachbarin' },
        { mistake: 'Maxs Vertrag', whyWrong: 'Namen auf einen s-Laut bekommen nur einen Apostroph.', correctForm: 'Max’ Vertrag' },
        { mistake: 'Herr Schmidts Termin', whyWrong: '„Herr“ folgt der n-Deklination: Herrn Schmidt.', correctForm: 'Herrn Schmidts Termin' }
      ],
      examples: [
        { german: 'Annas Wohnung liegt in Neukölln.', english: 'Name + s, ohne Apostroph.', breakdown: 'Anna → Annas.' },
        { german: 'Peters Konto wurde gesperrt.', english: 'Auch hier: Name + s.', breakdown: 'Peter → Peters.' },
        { german: 'Max’ Vertrag endet im Juni.', english: '„Max“ endet schon auf einen s-Laut — deshalb nur ein Apostroph.', breakdown: 'Name auf s-Laut → Apostroph.' },
        { german: 'Die Antwort des Amtes kam gestern.', english: 'Der formelle Genitiv.', breakdown: 'des Amtes = Genitiv neutral.' },
        { german: 'Das ist der Schlüssel von meiner Nachbarin.', english: 'So sagt man es im Gespräch.', breakdown: 'von + Dativ.' },
        { german: 'Die Nummer der Versicherung steht im Brief.', english: 'Feminin → der Versicherung.', breakdown: 'der Versicherung = Genitiv feminin.' },
        { german: 'Der Vertrag von Max endet im Juni.', english: 'Mit „von“ brauchst du keinen Apostroph.', breakdown: 'von + Name.' },
        { german: 'Frau Müllers Büro ist im zweiten Stock.', english: 'Auch Familiennamen bekommen ein -s.', breakdown: 'Frau Müller → Frau Müllers.' },
        { german: 'Herrn Schmidts Termin wurde verschoben.', english: '„Herr“ bekommt in dieser Form ein -n.', breakdown: 'Herr → Herrn Schmidts.' },
        { german: 'Das Auto der Nachbarin steht vor dem Haus.', english: 'Ein Nomen im Genitiv steht nach dem Nomen.', breakdown: 'der Nachbarin = Genitiv feminin.' },
        { german: 'Das Auto von der Nachbarin steht vor dem Haus.', english: 'Der gleiche Inhalt im Gespräch.', breakdown: 'von + Dativ.' },
        { german: 'Berlin ist die Hauptstadt Deutschlands.', english: 'Auch Ländernamen bekommen ein -s.', breakdown: 'Deutschland → Deutschlands.' },
        { german: 'Das Zentrum Berlins ist immer voll.', english: 'Genauso funktionieren Städtenamen.', breakdown: 'Berlin → Berlins.' },
        { german: 'Die Hauptstadt von Deutschland ist Berlin.', english: 'Im Gespräch hört man öfter „von“.', breakdown: 'von + Ländername.' },
        { german: 'Die Meinung von Kollegen ist mir wichtig.', english: 'Ohne Artikel nimmt man besser „von“.', breakdown: 'von + Dativ Plural.' },
        { german: 'Die Unterschrift des Vermieters fehlt noch.', english: 'Formell und kurz: der Genitiv.', breakdown: 'des Vermieters = Genitiv maskulin.' },
        { german: 'Ist das Peters Jacke oder deine?', english: 'Name + s auch in einer Frage.', breakdown: 'Peters = Besitz.' },
        { german: 'Die Katze von meinem Bruder ist sehr alt.', english: 'Die häufigste Form im Alltag.', breakdown: 'von + Dativ.' }
      ],
      comparisons: [
        { concept: 'Geschrieben oder gesprochen?', explanation: 'Der Genitiv ist kurz und formell. „von“ + Dativ klingt im Alltag natürlich.' },
        { concept: 'Wo steht der Besitz?', explanation: 'Ein Name mit -s steht VOR dem Nomen: Annas Wohnung. Ein Nomen im Genitiv steht NACH dem Nomen: die Wohnung der Nachbarin.' },
        { concept: 'Die drei Wege', explanation: 'Annas Auto (Name + s) · das Auto der Nachbarin (Genitiv) · das Auto von der Nachbarin (von + Dativ). Alle drei sind richtig.' },
        { concept: 'Apostroph — wann?', explanation: 'Nur wenn der Name schon auf einen s-Laut endet: Max’, Hans’, Thomas’. Sonst nie. „Anna’s“ ist immer falsch.' }
      ],
      quickSummary: [
        'Namen bekommen ein -s.',
        'Kein Apostroph bei normalen Namen.',
        'Formeller Besitz: Genitiv.',
        'Besitz im Gespräch: „von“ + Dativ.',
        'Name + s steht vor dem Nomen.',
        'Genitiv mit Artikel steht nach dem Nomen.',
        'Name auf s-Laut → Apostroph oder besser „von“.',
        'Herr wird zu Herrn: Herrn Schmidts Termin.',
        'Länder und Städte: die Hauptstadt Deutschlands.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie schreibt man „die Wohnung von Anna“ mit dem Namen zuerst?', answer: 'Annas Wohnung', explanation: 'Name + s, ohne Apostroph.' },
        { question: 'Wo steht ein Name mit -s?', answer: 'Vor dem Nomen.', explanation: 'Annas Wohnung — nicht die Wohnung Annas.' },
        { question: 'Wo steht ein Nomen im Genitiv?', answer: 'Nach dem Nomen.', explanation: 'das Auto der Nachbarin.' },
        { question: 'Wann schreibt man einen Apostroph?', answer: 'Nur wenn der Name auf einen s-Laut endet.', explanation: 'Max’ Vertrag, Hans’ Auto.' },
        { question: 'Ist „Anna’s Wohnung“ richtig?', answer: 'Nein, das ist Englisch.', explanation: 'Im Deutschen heißt es Annas Wohnung.' },
        { question: 'Nenne drei Wege für den Besitz.', answer: 'Name + s, Genitiv mit Artikel, von + Dativ.', explanation: 'Annas Auto · das Auto der Nachbarin · das Auto von der Nachbarin.' },
        { question: 'Wie heißt es mit „Herr“?', answer: 'Herrn Schmidts Termin.', explanation: '„Herr“ folgt der n-Deklination.' },
        { question: 'Wie sagst du den Besitz bei einem Ländernamen?', answer: 'Mit -s: die Hauptstadt Deutschlands.', explanation: 'Im Gespräch auch: von Deutschland.' },
        { question: 'Was nimmst du bei Personen ohne Artikel?', answer: '„von“ + Dativ.', explanation: 'die Meinung von Kollegen.' },
        { question: 'Welche Form klingt im Gespräch am natürlichsten?', answer: 'von + Dativ.', explanation: 'die Katze von meinem Bruder.' },
        { question: 'Bekommen Familiennamen auch ein -s?', answer: 'Ja.', explanation: 'Frau Müllers Büro.' },
        { question: 'Welche Namen enden auf einen s-Laut?', answer: 'Max, Hans, Thomas, Lukas, Alex.', explanation: 'Dort steht ein Apostroph.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Entscheidung ___ Amtes ist wichtig. (das Amt)', answer: 'des', explanation: '„Amt“ ist neutral: des Amtes.' },
        { sentence: '___ Wohnung liegt in Neukölln. (Anna, Besitz)', answer: 'Annas', explanation: 'Name + s, ohne Apostroph.' },
        { sentence: '___ Konto wurde gesperrt. (Peter, Besitz)', answer: 'Peters', explanation: 'Auch hier: Name + s.' },
        { sentence: 'Das Auto ___ Nachbarin steht vor dem Haus. (die Nachbarin, Genitiv)', answer: 'der', explanation: 'Feminin im Genitiv: der.' },
        { sentence: 'Das ist der Schlüssel ___ meiner Nachbarin. (Gespräch)', answer: 'von', explanation: 'Im Alltag nimmt man „von“ + Dativ.' },
        { sentence: 'Die Nummer ___ Versicherung steht im Brief. (die Versicherung)', answer: 'der', explanation: 'Feminin im Genitiv: der.' },
        { sentence: 'Berlin ist die Hauptstadt ___. (Deutschland, Besitz)', answer: 'Deutschlands', explanation: 'Auch Ländernamen bekommen ein -s.' },
        { sentence: 'Das Zentrum ___ ist immer voll. (Berlin, Besitz)', answer: 'Berlins', explanation: 'Städtenamen funktionieren genauso.' },
        { sentence: '___ Büro ist im zweiten Stock. (Frau Müller, Besitz)', answer: 'Frau Müllers', explanation: 'Familiennamen bekommen ein -s.' },
        { sentence: 'Die Unterschrift ___ Vermieters fehlt noch. (der Vermieter)', answer: 'des', explanation: 'Maskulin im Genitiv: des.' },
        { sentence: 'Ist das ___ Jacke oder deine? (Peter, Besitz)', answer: 'Peters', explanation: 'Name + s auch in einer Frage.' },
        { sentence: 'Die Katze ___ meinem Bruder ist sehr alt. (Gespräch)', answer: 'von', explanation: 'Die häufigste Form im Alltag.' },
        { sentence: 'Die Meinung ___ Kollegen ist mir wichtig. (ohne Artikel)', answer: 'von', explanation: 'Ohne Artikel nimmt man besser „von“.' },
        { sentence: 'Die Antwort ___ Amtes kam gestern. (das Amt)', answer: 'des', explanation: 'Der formelle Genitiv.' }
      ],
      multipleChoice: [
        { question: 'Welche Schreibweise ist im Deutschen richtig?', options: ['Anna’s Wohnung', 'Annas Wohnung', 'Anna Wohnung'], correctIndex: 1, explanation: 'Bei Namen steht ein -s ohne Apostroph.' },
        { question: 'Wo steht ein Name mit -s?', options: ['vor dem Nomen', 'nach dem Nomen', 'am Satzende'], correctIndex: 0, explanation: 'Annas Wohnung.' },
        { question: 'Welcher Ausdruck ist richtig?', options: ['die Wohnung Annas', 'Annas Wohnung', 'die Anna Wohnung'], correctIndex: 1, explanation: 'Der Name mit -s steht vorn.' },
        { question: 'Welcher Ausdruck mit einem Nomen im Genitiv ist richtig?', options: ['der Nachbarin Auto', 'das Auto der Nachbarin', 'das der Nachbarin Auto'], correctIndex: 1, explanation: 'Ein Nomen im Genitiv steht nach dem Nomen.' },
        { question: 'Welche Form ist bei „Max“ richtig?', options: ['Maxs Vertrag', 'Max’ Vertrag', 'Max Vertrag'], correctIndex: 1, explanation: 'Namen auf einen s-Laut bekommen nur einen Apostroph.' },
        { question: 'Welche Form ist bei „Herr Schmidt“ richtig?', options: ['Herr Schmidts Termin', 'Herrn Schmidts Termin', 'Herren Schmidts Termin'], correctIndex: 1, explanation: '„Herr“ folgt der n-Deklination.' },
        { question: 'Was klingt im Gespräch am natürlichsten?', options: ['die Katze meines Bruders', 'die Katze von meinem Bruder', 'meines Bruders Katze'], correctIndex: 1, explanation: 'Im Alltag nimmt man „von“ + Dativ.' },
        { question: 'Welcher Ausdruck ist formell?', options: ['die Antwort vom Amt', 'die Antwort des Amtes', 'dem Amt seine Antwort'], correctIndex: 1, explanation: 'Der Genitiv ist die formelle Form.' },
        { question: 'Wie sagst du den Besitz bei einem Land?', options: ['die Hauptstadt Deutschlands', 'die Hauptstadt Deutschland', 'die Deutschlands Hauptstadt'], correctIndex: 0, explanation: 'Ländernamen bekommen ein -s.' },
        { question: 'Was nimmst du bei Personen ohne Artikel?', options: ['den Genitiv', '„von“ + Dativ', 'den Akkusativ'], correctIndex: 1, explanation: 'die Meinung von Kollegen.' },
        { question: 'Welche Namen bekommen einen Apostroph?', options: ['alle Namen', 'Namen auf einen s-Laut', 'keine Namen'], correctIndex: 1, explanation: 'Max’, Hans’, Thomas’.' },
        { question: 'Wie viele Wege gibt es für den Besitz?', options: ['einen', 'drei', 'fünf'], correctIndex: 1, explanation: 'Name + s, Genitiv, von + Dativ.' },
        { question: 'Welcher Satz ist richtig?', options: ['Frau Müller Büro ist oben.', 'Frau Müllers Büro ist oben.', 'Frau Müller’s Büro ist oben.'], correctIndex: 1, explanation: 'Familiennamen bekommen ein -s ohne Apostroph.' },
        { question: 'Wie vermeidest du den Apostroph bei „Max“?', options: ['mit „von“', 'mit dem Dativ', 'gar nicht'], correctIndex: 0, explanation: 'Der Vertrag von Max endet im Juni.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Amt hat heute geantwortet. (mit Genitiv, im Präteritum)', correctAnswer: 'Die Antwort des Amtes kam heute.', explanation: 'Formeller Genitiv: des Amtes.' },
        { prompt: 'Sag mit dem Namen zuerst: Die Wohnung von Anna liegt in Neukölln.', correctAnswer: 'Annas Wohnung liegt in Neukölln.', explanation: 'Name + s steht vor dem Nomen.' },
        { prompt: 'Sag mit Genitiv: Die Nachbarin hat ein Auto. Es steht vor dem Haus.', correctAnswer: 'Das Auto der Nachbarin steht vor dem Haus.', explanation: 'Der Genitiv steht nach dem Nomen.' },
        { prompt: 'Sag den gleichen Satz im Gespräch mit „von“.', correctAnswer: 'Das Auto von der Nachbarin steht vor dem Haus.', explanation: 'von + Dativ klingt gesprochen.' },
        { prompt: 'Sag mit „von“ statt Apostroph: Max’ Vertrag endet im Juni.', correctAnswer: 'Der Vertrag von Max endet im Juni.', explanation: 'Mit „von“ brauchst du keinen Apostroph.' },
        { prompt: 'Sag mit Namen: Frau Müller hat ein Büro im zweiten Stock.', correctAnswer: 'Frau Müllers Büro ist im zweiten Stock.', explanation: 'Familiennamen bekommen ein -s.' },
        { prompt: 'Sag mit Genitiv: Deutschland hat eine Hauptstadt. Sie heißt Berlin.', correctAnswer: 'Berlin ist die Hauptstadt Deutschlands.', explanation: 'Ländernamen bekommen ein -s.' },
        { prompt: 'Sag mit Genitiv: Der Vermieter hat noch nicht unterschrieben.', correctAnswer: 'Die Unterschrift des Vermieters fehlt noch.', explanation: 'des Vermieters = Genitiv maskulin.' },
        { prompt: 'Sag im Gespräch mit „von“: die Katze meines Bruders',  correctAnswer: 'Die Katze von meinem Bruder ist sehr alt.', explanation: 'Die häufigste Form im Alltag.' }
      ]
    },
    reviewCards: [
      { front: 'Besitz bei einem Namen', back: 'Annas Wohnung' },
      { front: 'Besitz im Gespräch', back: '„von“ + Dativ' },
      { front: 'Position', back: 'Name + s steht vorn · Genitiv mit Artikel steht hinten' },
      { front: 'Apostroph', back: 'Nur bei Namen auf einen s-Laut: Max’, Hans’, Thomas’' },
      { front: 'Nie schreiben', back: 'Anna’s — das ist Englisch, nicht Deutsch.' },
      { front: 'Die drei Wege', back: 'Annas Auto · das Auto der Nachbarin · das Auto von der Nachbarin' },
      { front: 'Herr', back: 'Herrn Schmidts Termin — n-Deklination' },
      { front: 'Familiennamen', back: 'Frau Müllers Büro' },
      { front: 'Länder und Städte', back: 'die Hauptstadt Deutschlands · das Zentrum Berlins' },
      { front: 'Ohne Artikel', back: 'Nimm „von“: die Meinung von Kollegen' },
      { front: 'Formell', back: 'die Unterschrift des Vermieters' },
      { front: 'Apostroph vermeiden', back: 'Der Vertrag von Max endet im Juni.' }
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
    estimatedMinutes: 34,
    prerequisites: ['a2-dative-prepositions'],
    tags: ['dative', 'plural', 'noun endings', 'präpositionen'],
    lesson: {
      overview: 'Im Dativ Plural bekommen viele Nomen ein extra -n. Aber nur dann, wenn der Plural nicht schon auf -n oder -s endet.',
      coreRule: 'Dativ Plural: den + Nomen im Plural + oft -n. mit den Kindern, bei den Freunden, von den Kollegen.',
      detailedExplanation: [
        'Der Artikel im Dativ Plural ist immer „den“.',
        'Endet der Plural nicht auf -n oder -s, kommt ein -n dazu: Kinder → Kindern.',
        'Endet der Plural schon auf -n, kommt kein zweites -n: Frauen → Frauen.',
        'Endet der Plural auf -s, kommt normalerweise kein -n: Autos → Autos.',
        'Diese Regel ist besonders nach den Dativ-Präpositionen wichtig.',
        'Der Test ist einfach: Schau dir die Pluralform an, nicht die Singularform.',
        'Frag dich: Endet der Plural schon auf -n oder -s? Wenn ja, ändert sich nichts.',
        'Wenn nein, hängst du ein -n an. Das ist die ganze Regel.',
        'Beispiele ohne -n: die Frauen → mit den Frauen. Die Autos → mit den Autos.',
        'Beispiele mit -n: die Kinder → mit den Kindern. Die Freunde → mit den Freunden.',
        'Weitere häufige Fälle: die Tage → an den Tagen. Die Bücher → in den Büchern.',
        'Auch die Länder → in den Ländern. Die Häuser → in den Häusern.',
        'Achtung: Es geht nur um den Dativ. Im Nominativ und Akkusativ Plural steht kein extra -n.',
        'Vergleiche: Ich sehe die Kinder (Akkusativ). Ich spiele mit den Kindern (Dativ).',
        'Ein Adjektiv im Dativ Plural endet immer auf -en: mit den neuen Kollegen.',
        'Die -n-Regel gilt auch nach anderen Wörtern im Dativ Plural, nicht nur nach Präpositionen.',
        'Beispiel mit einem Dativ-Verb: Ich helfe den Kindern bei den Hausaufgaben.',
        'Die wichtigsten Dativ-Präpositionen sind mit, nach, bei, seit, von, zu und aus.',
        'Diese Endung ist klein, aber sie fällt Muttersprachlern sofort auf. Deshalb lohnt sich das Üben.'
      ],
      structurePatterns: [
        'mit den Kindern',
        'bei den Freunden',
        'von den Kollegen',
        'mit den Frauen',
        'mit den Autos',
        'Plural auf -n oder -s → keine Änderung',
        'Plural ohne -n/-s → plus -n',
        'Adjektiv im Dativ Plural: immer -en',
        'Auch bei Dativ-Verben: Ich helfe den Kindern.'
      ],
      memoryTips: [
        'Dativ Plural: den + Nomen + -n.',
        'Kein extra -n, wenn der Plural schon auf -n oder -s endet.',
        'Schau auf die Pluralform, nicht auf den Singular.',
        'Nur im Dativ — nicht im Nominativ oder Akkusativ.',
        'Das Adjektiv endet im Dativ Plural immer auf -en.',
        'Die Endung ist klein, aber sie fällt sofort auf.'
      ],
      commonMistakes: [
        { mistake: '„mit den Kinder“ sagen.', whyWrong: '„Kinder“ braucht im Dativ Plural ein -n.', correctForm: 'mit den Kindern' },
        { mistake: 'Bei „Autos“ noch ein -n anhängen.', whyWrong: 'Ein Plural auf -s bekommt kein extra -n.', correctForm: 'mit den Autos' },
        { mistake: 'Im Dativ Plural „die“ benutzen.', whyWrong: 'Der Artikel im Dativ Plural ist „den“.', correctForm: 'bei den Freunden' },
        { mistake: 'Ich sehe die Kindern im Park.', whyWrong: 'Im Akkusativ Plural gibt es kein extra -n. Die Regel gilt nur im Dativ.', correctForm: 'Ich sehe die Kinder im Park.' },
        { mistake: 'in den Bücher', whyWrong: '„Bücher“ endet nicht auf -n oder -s, also kommt ein -n dazu.', correctForm: 'in den Büchern' },
        { mistake: 'mit den Frauen — aber: mit den Frauenn', whyWrong: 'Der Plural endet schon auf -n. Ein zweites -n gibt es nicht.', correctForm: 'mit den Frauen' },
        { mistake: 'mit den neuen Kollege', whyWrong: 'Im Dativ Plural endet auch das Adjektiv auf -en.', correctForm: 'mit den neuen Kollegen' }
      ],
      examples: [
        { german: 'Ich spiele mit den Kindern im Park.', english: 'Der Plural endet nicht auf -n, deshalb kommt ein -n dazu.', breakdown: 'Kinder → Kindern.' },
        { german: 'Wir sprechen mit den Nachbarn.', english: '„Nachbarn“ endet schon auf -n — kein zweites -n.', breakdown: 'Nachbarn bleibt Nachbarn.' },
        { german: 'Sie fährt mit den Kollegen zur Messe.', english: 'Auch „Kollegen“ endet schon auf -n.', breakdown: 'Kollegen bleibt Kollegen.' },
        { german: 'Ich komme mit den neuen Freunden.', english: 'Freunde → Freunden, und das Adjektiv endet auf -en.', breakdown: 'Freunde → Freunden.' },
        { german: 'Der Parkplatz ist hinter den Autos.', english: 'Plural auf -s → kein extra -n.', breakdown: 'Autos bleibt Autos.' },
        { german: 'Seit den Ferien arbeitet er mehr.', english: '„seit“ verlangt den Dativ.', breakdown: 'seit + Dativ Plural.' },
        { german: 'Ich sehe die Kinder im Park.', english: 'Im Akkusativ Plural gibt es kein extra -n.', breakdown: 'Akkusativ: die Kinder.' },
        { german: 'In den Büchern stehen viele Beispiele.', english: 'Bücher → Büchern.', breakdown: 'Plural ohne -n/-s → plus -n.' },
        { german: 'An den Tagen war das Büro geschlossen.', english: 'Tage → Tagen.', breakdown: 'an + Dativ Plural.' },
        { german: 'In den Ländern gibt es andere Regeln.', english: 'Länder → Ländern.', breakdown: 'in + Dativ Plural.' },
        { german: 'Ich helfe den Kindern bei den Hausaufgaben.', english: 'Auch bei einem Dativ-Verb gilt die Regel.', breakdown: 'helfen + Dativ Plural.' },
        { german: 'Nach den Prüfungen fahre ich in den Urlaub.', english: 'Prüfungen endet schon auf -n.', breakdown: 'nach + Dativ Plural.' },
        { german: 'Bei den Nachbarn ist es immer laut.', english: '„bei“ verlangt den Dativ.', breakdown: 'bei + Dativ Plural.' },
        { german: 'Aus den Fenstern sieht man den Park.', english: 'Fenster → Fenstern.', breakdown: 'aus + Dativ Plural.' },
        { german: 'Von den Kolleginnen habe ich viel gelernt.', english: 'Kolleginnen endet schon auf -n.', breakdown: 'von + Dativ Plural.' },
        { german: 'Zu den Terminen komme ich immer pünktlich.', english: 'Termine → Terminen.', breakdown: 'zu + Dativ Plural.' },
        { german: 'Mit den kleinen Kindern dauert alles länger.', english: 'Adjektiv auf -en, Nomen mit -n.', breakdown: 'den kleinen Kindern.' },
        { german: 'In den Hotels waren alle Zimmer frei.', english: 'Plural auf -s → kein extra -n.', breakdown: 'Hotels bleibt Hotels.' }
      ],
      comparisons: [
        { concept: 'Artikel und Nomen zeigen den Dativ', explanation: 'Der Artikel wird zu „den“ — und viele Nomen bekommen zusätzlich ein -n.' },
        { concept: 'Der Test in einem Schritt', explanation: 'Schau auf die Pluralform. Endet sie auf -n oder -s? Dann ändert sich nichts. Sonst hängst du ein -n an.' },
        { concept: 'Dativ oder Akkusativ?', explanation: 'Nur im Dativ: Ich spiele mit den Kindern. Im Akkusativ bleibt es normal: Ich sehe die Kinder.' },
        { concept: 'Auch das Adjektiv', explanation: 'Im Dativ Plural endet das Adjektiv immer auf -en: mit den neuen Kollegen, mit den kleinen Kindern.' }
      ],
      quickSummary: [
        'Der Artikel im Dativ Plural ist „den“.',
        'Viele Nomen bekommen ein -n.',
        'Kein extra -n nach -n oder -s.',
        'Sehr häufig nach den Dativ-Präpositionen.',
        'Schau auf die Pluralform, nicht auf den Singular.',
        'Die Regel gilt nur im Dativ.',
        'Das Adjektiv endet immer auf -en.',
        'Auch bei Dativ-Verben: Ich helfe den Kindern.',
        'Dativ-Präpositionen: mit, nach, bei, seit, von, zu, aus.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie heißt der Dativ Plural von „die Kinder“?', answer: 'den Kindern', explanation: 'Artikel „den“ plus Nomen mit -n.' },
        { question: 'Wie lautet der Artikel im Dativ Plural?', answer: 'den', explanation: 'Immer „den“, egal welches Genus.' },
        { question: 'Wann kommt KEIN extra -n dazu?', answer: 'Wenn der Plural schon auf -n oder -s endet.', explanation: 'Frauen bleibt Frauen, Autos bleibt Autos.' },
        { question: 'Worauf schaust du bei dieser Regel?', answer: 'Auf die Pluralform, nicht auf den Singular.', explanation: 'die Kinder → mit den Kindern.' },
        { question: 'Gilt die Regel auch im Akkusativ Plural?', answer: 'Nein, nur im Dativ.', explanation: 'Ich sehe die Kinder. Ich spiele mit den Kindern.' },
        { question: 'Wie heißt der Dativ Plural von „die Bücher“?', answer: 'den Büchern', explanation: 'Der Plural endet nicht auf -n oder -s.' },
        { question: 'Wie heißt der Dativ Plural von „die Autos“?', answer: 'den Autos', explanation: 'Plural auf -s → kein extra -n.' },
        { question: 'Welche Endung hat das Adjektiv im Dativ Plural?', answer: 'Immer -en.', explanation: 'mit den neuen Kollegen.' },
        { question: 'Gilt die Regel nur nach Präpositionen?', answer: 'Nein, auch bei Dativ-Verben.', explanation: 'Ich helfe den Kindern.' },
        { question: 'Nenne die wichtigsten Dativ-Präpositionen.', answer: 'mit, nach, bei, seit, von, zu, aus', explanation: 'Nach ihnen brauchst du die Regel ständig.' },
        { question: 'Wie heißt der Dativ Plural von „die Freunde“?', answer: 'den Freunden', explanation: 'Freunde → Freunden.' },
        { question: 'Wie heißt der Dativ Plural von „die Nachbarn“?', answer: 'den Nachbarn', explanation: 'Endet schon auf -n — keine Änderung.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich arbeite mit den ___. (Kollege, Plural)', answer: 'Kollegen', explanation: '„Kollegen“ endet schon auf -n.' },
        { sentence: 'Ich spiele mit den ___ im Park. (Kind, Plural, Dativ)', answer: 'Kindern', explanation: 'Kinder → Kindern.' },
        { sentence: 'In den ___ stehen viele Beispiele. (Buch, Plural, Dativ)', answer: 'Büchern', explanation: 'Bücher → Büchern.' },
        { sentence: 'Der Parkplatz ist hinter den ___. (Auto, Plural, Dativ)', answer: 'Autos', explanation: 'Plural auf -s → kein extra -n.' },
        { sentence: 'An den ___ war das Büro geschlossen. (Tag, Plural, Dativ)', answer: 'Tagen', explanation: 'Tage → Tagen.' },
        { sentence: 'In den ___ gibt es andere Regeln. (Land, Plural, Dativ)', answer: 'Ländern', explanation: 'Länder → Ländern.' },
        { sentence: 'Ich komme mit den ___ Freunden. (neu)', answer: 'neuen', explanation: 'Das Adjektiv endet im Dativ Plural auf -en.' },
        { sentence: 'Aus den ___ sieht man den Park. (Fenster, Plural, Dativ)', answer: 'Fenstern', explanation: 'Fenster → Fenstern.' },
        { sentence: 'Zu den ___ komme ich immer pünktlich. (Termin, Plural, Dativ)', answer: 'Terminen', explanation: 'Termine → Terminen.' },
        { sentence: 'Ich sehe die ___ im Park. (Kind, Plural, Akkusativ)', answer: 'Kinder', explanation: 'Im Akkusativ gibt es kein extra -n.' },
        { sentence: 'Bei den ___ ist es immer laut. (Nachbar, Plural, Dativ)', answer: 'Nachbarn', explanation: 'Endet schon auf -n.' },
        { sentence: 'Ich helfe den ___ bei den Hausaufgaben. (Kind, Plural, Dativ)', answer: 'Kindern', explanation: 'Auch bei einem Dativ-Verb gilt die Regel.' },
        { sentence: 'In den ___ waren alle Zimmer frei. (Hotel, Plural, Dativ)', answer: 'Hotels', explanation: 'Plural auf -s → kein extra -n.' },
        { sentence: 'Ich spreche mit ___ Kolleginnen. (Artikel im Dativ Plural)', answer: 'den', explanation: 'Der Artikel im Dativ Plural ist immer „den“.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Ausdruck.', options: ['mit den Kinder', 'mit die Kindern', 'mit den Kindern'], correctIndex: 2, explanation: 'Dativ Plural: den Kindern.' },
        { question: 'Wie lautet der Artikel im Dativ Plural?', options: ['die', 'den', 'dem'], correctIndex: 1, explanation: 'Immer „den“.' },
        { question: 'Welcher Ausdruck mit „Bücher“ ist richtig?', options: ['in den Bücher', 'in den Büchern', 'in die Büchern'], correctIndex: 1, explanation: 'Bücher → Büchern.' },
        { question: 'Welcher Ausdruck mit „Autos“ ist richtig?', options: ['mit den Autosn', 'mit den Autos', 'mit den Auton'], correctIndex: 1, explanation: 'Plural auf -s → kein extra -n.' },
        { question: 'Welcher Ausdruck mit „Frauen“ ist richtig?', options: ['mit den Frauen', 'mit den Frauenn', 'mit die Frauen'], correctIndex: 0, explanation: 'Der Plural endet schon auf -n.' },
        { question: 'Worauf schaust du bei dieser Regel?', options: ['auf den Singular', 'auf die Pluralform', 'auf das Genus'], correctIndex: 1, explanation: 'die Kinder → mit den Kindern.' },
        { question: 'In welchem Fall gilt die -n-Regel?', options: ['im Akkusativ', 'im Dativ', 'im Nominativ'], correctIndex: 1, explanation: 'Nur im Dativ Plural.' },
        { question: 'Welcher Satz ist richtig?', options: ['Ich sehe die Kindern.', 'Ich sehe die Kinder.', 'Ich sehe den Kindern.'], correctIndex: 1, explanation: 'Im Akkusativ Plural gibt es kein extra -n.' },
        { question: 'Welche Adjektivendung steht im Dativ Plural?', options: ['-e', '-en', '-er'], correctIndex: 1, explanation: 'mit den neuen Kollegen.' },
        { question: 'Welcher Ausdruck mit „Tage“ ist richtig?', options: ['an den Tage', 'an den Tagen', 'an die Tagen'], correctIndex: 1, explanation: 'Tage → Tagen.' },
        { question: 'Gilt die Regel auch ohne Präposition?', options: ['nein, nur nach Präpositionen', 'ja, auch bei Dativ-Verben', 'nur im Genitiv'], correctIndex: 1, explanation: 'Ich helfe den Kindern.' },
        { question: 'Welcher Ausdruck mit „Fenster“ ist richtig?', options: ['aus den Fenster', 'aus den Fenstern', 'aus die Fenstern'], correctIndex: 1, explanation: 'Fenster → Fenstern.' },
        { question: 'Welches Wort bekommt KEIN extra -n?', options: ['Kinder', 'Freunde', 'Hotels'], correctIndex: 2, explanation: 'Plural auf -s → keine Änderung.' },
        { question: 'Welcher Ausdruck mit Adjektiv ist richtig?', options: ['mit den kleinen Kindern', 'mit den kleine Kindern', 'mit den kleinen Kinder'], correctIndex: 0, explanation: 'Adjektiv auf -en, Nomen mit -n.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du sprichst mit den Freunden.', correctAnswer: 'Ich spreche mit den Freunden.', explanation: '„Freunde“ bekommt im Dativ Plural ein -n.' },
        { prompt: 'Sag: Du spielst mit den Kindern im Park.', correctAnswer: 'Ich spiele mit den Kindern im Park.', explanation: 'Kinder → Kindern.' },
        { prompt: 'Sag: Du fährst mit den Kollegen zur Messe.', correctAnswer: 'Ich fahre mit den Kollegen zur Messe.', explanation: '„Kollegen“ endet schon auf -n.' },
        { prompt: 'Sag: Du hilfst den Kindern bei den Hausaufgaben.', correctAnswer: 'Ich helfe den Kindern bei den Hausaufgaben.', explanation: 'Auch bei einem Dativ-Verb gilt die Regel.' },
        { prompt: 'Sag: Du kommst mit den neuen Freunden.', correctAnswer: 'Ich komme mit den neuen Freunden.', explanation: 'Adjektiv auf -en, Nomen mit -n.' },
        { prompt: 'Sag im Akkusativ: Du siehst die Kinder im Park.', correctAnswer: 'Ich sehe die Kinder im Park.', explanation: 'Im Akkusativ gibt es kein extra -n.' },
        { prompt: 'Sag: Du kommst zu den Terminen immer pünktlich.', correctAnswer: 'Ich komme zu den Terminen immer pünktlich.', explanation: 'Termine → Terminen.' },
        { prompt: 'Sag: Du hast von den Kolleginnen viel gelernt.', correctAnswer: 'Ich habe von den Kolleginnen viel gelernt.', explanation: 'Kolleginnen endet schon auf -n.' },
        { prompt: 'Sag: Du fährst nach den Prüfungen in den Urlaub.', correctAnswer: 'Ich fahre nach den Prüfungen in den Urlaub.', explanation: 'Prüfungen endet schon auf -n.' }
      ]
    },
    reviewCards: [
      { front: 'Muster im Dativ Plural', back: 'den + Nomen im Plural + oft -n' },
      { front: 'mit den Kindern', back: 'Kinder → Kindern' },
      { front: 'Der Artikel', back: 'Im Dativ Plural immer „den“.' },
      { front: 'Der Test', back: 'Endet der Plural auf -n oder -s? Dann keine Änderung.' },
      { front: 'Kein extra -n', back: 'Frauen → mit den Frauen · Autos → mit den Autos' },
      { front: 'Mit extra -n', back: 'Kinder → Kindern · Bücher → Büchern · Tage → Tagen' },
      { front: 'Nur im Dativ', back: 'Ich sehe die Kinder. Aber: Ich spiele mit den Kindern.' },
      { front: 'Das Adjektiv', back: 'Im Dativ Plural immer -en: mit den neuen Kollegen.' },
      { front: 'Auch ohne Präposition', back: 'Ich helfe den Kindern.' },
      { front: 'Dativ-Präpositionen', back: 'mit, nach, bei, seit, von, zu, aus' },
      { front: 'Worauf schauen?', back: 'Auf die Pluralform, nicht auf den Singular.' },
      { front: 'Warum wichtig?', back: 'Die Endung ist klein, fällt Muttersprachlern aber sofort auf.' }
    ],
    relatedTopics: [
      'b1-n-declension-weak-masculine',
      'b1-adjective-endings-deeper-review',
      'b1-a2-cases-longer-sentences',
      'b1-relative-dative-plural'
    ]
  }),
  createB1Topic({
    id: 'b1-n-declension-weak-masculine',
    category: 'Cases',
    title: 'Die n-Deklination (schwache maskuline Nomen)',
    shortDescription: 'Formen wie den Studenten, dem Kollegen und des Patienten.',
    whyItMatters: 'Diese Nomen bezeichnen fast immer Menschen: Studenten, Kollegen, Kunden, Patienten und Beamte.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['a2-accusative-vs-dative', 'b1-genitive-intro-articles'],
    tags: ['n-declension', 'weak nouns', 'cases', 'personen'],
    lesson: {
      overview: 'Manche maskulinen Nomen bekommen in JEDEM Fall ein -n oder -en — nur im Nominativ Singular nicht.',
      coreRule: 'der Student, der Kollege, der Kunde, der Patient → den/dem/des Studenten, Kollegen, Kunden, Patienten.',
      detailedExplanation: [
        'Im Nominativ Singular steht die Grundform: Der Student wartet.',
        'Im Akkusativ, Dativ und Genitiv Singular kommt -en oder -n dazu: den Studenten, dem Studenten, des Studenten.',
        'Die meisten dieser Nomen bezeichnen Menschen oder Tiere.',
        'Häufig auf B1: der Student, der Kollege, der Kunde, der Patient, der Nachbar, der Herr.',
        '„der Herr“ wird zu „Herrn“: Ich frage den Herrn.',
        'Das Besondere ist: Sonst ändert sich bei Nomen fast nie etwas. Nur der Artikel ändert sich.',
        'Vergleiche: der Lehrer → den Lehrer, dem Lehrer. Das Nomen bleibt gleich.',
        'Bei der n-Deklination ändert sich auch das Nomen: der Student → den Studenten.',
        'Es gibt drei Gruppen, an denen du diese Nomen erkennst.',
        'Erste Gruppe: maskuline Nomen für Personen, die auf -e enden. der Kollege, der Kunde, der Junge, der Name.',
        'Zweite Gruppe: internationale Wörter auf -ent, -ant, -ist, -at, -oge. der Student, der Praktikant, der Polizist, der Soldat, der Biologe.',
        'Dritte Gruppe: ein paar Einzelfälle. der Herr, der Nachbar, der Mensch, der Bauer.',
        'Die Endung ist meistens -en. Nach einem -e am Wortende reicht ein -n: Kollege → Kollegen.',
        '„der Herr“ ist besonders: im Singular „Herrn“, im Plural „Herren“.',
        'Achtung: Der Fehler passiert am häufigsten im Akkusativ, weil man dort das Nomen leicht vergisst.',
        'Also: Ich frage den Studenten — nicht: Ich frage den Student.',
        'Auch nach Präpositionen musst du aufpassen: mit dem Kollegen, für den Kunden, ohne den Nachbarn.',
        'Im Plural enden diese Nomen fast immer auf -en: die Studenten, die Kollegen, die Kunden.',
        'Ein Wort hat eine Extra-Endung im Genitiv: der Name → des Namens.'
      ],
      structurePatterns: [
        'der Student → den/dem/des Studenten',
        'der Kollege → den/dem/des Kollegen',
        'der Kunde → den/dem/des Kunden',
        'der Herr → den/dem/des Herrn',
        'Gruppe 1: maskulin auf -e (Kollege, Kunde, Junge, Name)',
        'Gruppe 2: -ent, -ant, -ist, -at, -oge (Student, Praktikant, Polizist)',
        'Gruppe 3: Einzelfälle (Herr, Nachbar, Mensch, Bauer)',
        'Plural: die Studenten, die Kollegen, die Kunden',
        'Sonderfall: der Name → des Namens'
      ],
      memoryTips: [
        'Diese Nomen bezeichnen fast immer Menschen.',
        'Endet ein maskulines Nomen für eine Person auf -e, gehört es meistens zur n-Deklination.',
        'Nur im Nominativ Singular fehlt die Endung — sonst überall -n oder -en.',
        'Internationale Wörter auf -ent, -ant, -ist, -at gehören fast immer dazu.',
        'Der häufigste Fehler passiert im Akkusativ: den Studenten, nicht den Student.',
        'Nach -e reicht ein -n: Kollege → Kollegen.'
      ],
      commonMistakes: [
        { mistake: '„Ich frage den Student“ sagen.', whyWrong: '„Student“ gehört zur n-Deklination und braucht -en.', correctForm: 'Ich frage den Studenten.' },
        { mistake: '„mit dem Kollege“ sagen.', whyWrong: '„Kollege“ bekommt im Dativ ein -n.', correctForm: 'mit dem Kollegen' },
        { mistake: '„Herrn“ vergessen.', whyWrong: '„Herr“ hat außerhalb des Nominativs die Form „Herrn“.', correctForm: 'Ich schreibe Herrn Müller später.' },
        { mistake: 'Ich warte auf den Kunde.', whyWrong: '„Kunde“ gehört zur n-Deklination und braucht im Akkusativ ein -n.', correctForm: 'Ich warte auf den Kunden.' },
        { mistake: 'Das ist der Name des Kollege.', whyWrong: 'Auch im Genitiv steht die Form mit -n.', correctForm: 'Das ist der Name des Kollegen.' },
        { mistake: 'Ich frage den Lehreren.', whyWrong: '„Lehrer“ gehört NICHT zur n-Deklination und bleibt gleich.', correctForm: 'Ich frage den Lehrer.' },
        { mistake: 'Die Adresse des Names steht oben.', whyWrong: '„Name“ hat im Genitiv die Sonderform „des Namens“.', correctForm: 'Die Schreibweise des Namens ist wichtig.' }
      ],
      examples: [
        { german: 'Der Student wartet vor dem Büro.', english: 'Nominativ Singular — hier steht die Grundform.', breakdown: 'Nominativ: der Student.' },
        { german: 'Ich frage den Studenten nach dem Raum.', english: '„fragen“ verlangt den Akkusativ, deshalb -en.', breakdown: 'Akkusativ: den Studenten.' },
        { german: 'Ich helfe dem Kollegen mit dem Drucker.', english: '„helfen“ verlangt den Dativ, deshalb -n.', breakdown: 'Dativ: dem Kollegen.' },
        { german: 'Die Ärztin untersucht den Patienten.', english: 'Akkusativ → den Patienten.', breakdown: 'Akkusativ: den Patienten.' },
        { german: 'Wir antworten dem Kunden morgen.', english: '„antworten“ verlangt den Dativ.', breakdown: 'Dativ: dem Kunden.' },
        { german: 'Die E-Mail des Kunden war sehr höflich.', english: 'Auch im Genitiv steht die Form mit -n.', breakdown: 'Genitiv: des Kunden.' },
        { german: 'Ich frage den Lehrer nach den Hausaufgaben.', english: '„Lehrer“ gehört nicht dazu und bleibt gleich.', breakdown: 'normales Nomen: den Lehrer.' },
        { german: 'Ich habe mit dem Nachbarn gesprochen.', english: '„Nachbar“ ist ein Einzelfall der n-Deklination.', breakdown: 'Dativ: dem Nachbarn.' },
        { german: 'Ich schreibe Herrn Müller später eine E-Mail.', english: '„Herr“ wird im Singular zu „Herrn“.', breakdown: 'Herr → Herrn.' },
        { german: 'Sehr geehrte Herren, vielen Dank für Ihre Nachricht.', english: 'Im Plural heißt es „Herren“.', breakdown: 'Plural: die Herren.' },
        { german: 'Der Polizist hat den Ausweis kontrolliert.', english: 'Nominativ — hier ohne Endung.', breakdown: 'Nominativ: der Polizist.' },
        { german: 'Ich habe dem Polizisten meinen Ausweis gezeigt.', english: 'Wörter auf -ist gehören zur n-Deklination.', breakdown: 'Dativ: dem Polizisten.' },
        { german: 'Wir suchen einen neuen Praktikanten.', english: 'Auch Wörter auf -ant gehören dazu.', breakdown: 'Akkusativ: einen Praktikanten.' },
        { german: 'Der Junge spielt draußen mit dem Hund.', english: '„Junge“ endet auf -e — Gruppe 1.', breakdown: 'Nominativ: der Junge.' },
        { german: 'Ich kenne den Jungen aus dem Kurs.', english: 'Nach -e reicht ein -n.', breakdown: 'Akkusativ: den Jungen.' },
        { german: 'Viele Menschen warten vor dem Amt.', english: '„Mensch“ ist ein Einzelfall; im Plural: Menschen.', breakdown: 'Plural: die Menschen.' },
        { german: 'Die Schreibweise des Namens ist wichtig.', english: '„Name“ hat im Genitiv ein extra -s.', breakdown: 'Genitiv: des Namens.' },
        { german: 'Ohne den Kollegen schaffen wir das nicht.', english: '„ohne“ verlangt den Akkusativ.', breakdown: 'Akkusativ: den Kollegen.' }
      ],
      comparisons: [
        { concept: 'Normal oder n-Deklination?', explanation: 'der Lehrer → den Lehrer (normal). Aber: der Student → den Studenten.' },
        { concept: 'Die drei Gruppen', explanation: '1. maskulin auf -e: Kollege, Kunde, Junge. 2. auf -ent, -ant, -ist, -at, -oge: Student, Praktikant, Polizist. 3. Einzelfälle: Herr, Nachbar, Mensch, Bauer.' },
        { concept: '-n oder -en?', explanation: 'Endet das Wort schon auf -e, reicht ein -n: Kollege → Kollegen. Sonst kommt -en dazu: Student → Studenten.' },
        { concept: 'Wo fehlt die Endung?', explanation: 'Nur im Nominativ Singular: Der Student wartet. In allen anderen Fällen steht die Endung.' }
      ],
      quickSummary: [
        'Diese Nomen bekommen -n oder -en in allen Fällen außer im Nominativ Singular.',
        'Sie bezeichnen fast immer Menschen.',
        'Häufig: Student, Kollege, Kunde, Patient, Nachbar, Herr.',
        'Achte auf maskuline Nomen, die auf -e enden.',
        'Auch Wörter auf -ent, -ant, -ist, -at, -oge gehören dazu.',
        'Nach -e reicht ein -n, sonst kommt -en.',
        'der Herr → Herrn (Singular), Herren (Plural).',
        'Der häufigste Fehler passiert im Akkusativ.',
        'Sonderfall: der Name → des Namens.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie heißt der Akkusativ von „der Student“?', answer: 'den Studenten', explanation: '„Student“ gehört zur n-Deklination.' },
        { question: 'In welchem Fall fehlt die Endung?', answer: 'Nur im Nominativ Singular.', explanation: 'Der Student wartet.' },
        { question: 'Welche drei Gruppen gehören zur n-Deklination?', answer: 'Maskulin auf -e, Wörter auf -ent/-ant/-ist/-at, und Einzelfälle.', explanation: 'Kollege · Student · Herr, Nachbar, Mensch.' },
        { question: 'Wann reicht ein -n statt -en?', answer: 'Wenn das Wort schon auf -e endet.', explanation: 'Kollege → Kollegen.' },
        { question: 'Wie heißt „der Herr“ im Akkusativ Singular?', answer: 'den Herrn', explanation: 'Im Plural heißt es „die Herren“.' },
        { question: 'Was bezeichnen diese Nomen fast immer?', answer: 'Menschen oder Tiere.', explanation: 'Student, Kollege, Kunde, Patient, Junge.' },
        { question: 'Gehört „der Lehrer“ zur n-Deklination?', answer: 'Nein.', explanation: 'Ich frage den Lehrer — ohne Endung.' },
        { question: 'Wie heißt der Genitiv von „der Name“?', answer: 'des Namens', explanation: 'Ein Sonderfall mit extra -s.' },
        { question: 'In welchem Fall passiert der häufigste Fehler?', answer: 'Im Akkusativ.', explanation: 'den Studenten, nicht den Student.' },
        { question: 'Welche Endungen zeigen Gruppe 2 an?', answer: '-ent, -ant, -ist, -at, -oge', explanation: 'Student, Praktikant, Polizist, Soldat, Biologe.' },
        { question: 'Wie heißt „der Kunde“ im Dativ?', answer: 'dem Kunden', explanation: 'Wir antworten dem Kunden.' },
        { question: 'Wie enden diese Nomen im Plural?', answer: 'Fast immer auf -en.', explanation: 'die Studenten, die Kollegen, die Kunden.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich spreche mit dem ___. (Kollege)', answer: 'Kollegen', explanation: '„Kollege“ bekommt im Dativ ein -n.' },
        { sentence: 'Ich frage den ___ nach dem Raum. (Student)', answer: 'Studenten', explanation: '„fragen“ verlangt den Akkusativ.' },
        { sentence: 'Die Ärztin untersucht den ___. (Patient)', answer: 'Patienten', explanation: 'Akkusativ mit -en.' },
        { sentence: 'Wir antworten dem ___ morgen. (Kunde)', answer: 'Kunden', explanation: '„antworten“ verlangt den Dativ.' },
        { sentence: 'Die E-Mail des ___ war sehr höflich. (Kunde, Genitiv)', answer: 'Kunden', explanation: 'Auch im Genitiv steht die Form mit -n.' },
        { sentence: 'Ich habe mit dem ___ gesprochen. (Nachbar)', answer: 'Nachbarn', explanation: '„Nachbar“ ist ein Einzelfall der n-Deklination.' },
        { sentence: 'Ich schreibe ___ Müller später eine E-Mail. (Herr)', answer: 'Herrn', explanation: '„Herr“ wird im Singular zu „Herrn“.' },
        { sentence: 'Ich habe dem ___ meinen Ausweis gezeigt. (Polizist)', answer: 'Polizisten', explanation: 'Wörter auf -ist gehören zur n-Deklination.' },
        { sentence: 'Wir suchen einen neuen ___. (Praktikant)', answer: 'Praktikanten', explanation: 'Auch Wörter auf -ant gehören dazu.' },
        { sentence: 'Ich kenne den ___ aus dem Kurs. (Junge)', answer: 'Jungen', explanation: 'Nach -e reicht ein -n.' },
        { sentence: 'Die Schreibweise des ___ ist wichtig. (Name, Genitiv)', answer: 'Namens', explanation: 'Ein Sonderfall mit extra -s.' },
        { sentence: 'Ohne den ___ schaffen wir das nicht. (Kollege)', answer: 'Kollegen', explanation: '„ohne“ verlangt den Akkusativ.' },
        { sentence: 'Ich frage den ___ nach den Hausaufgaben. (Lehrer)', answer: 'Lehrer', explanation: '„Lehrer“ gehört nicht zur n-Deklination.' },
        { sentence: 'Viele ___ warten vor dem Amt. (Mensch, Plural)', answer: 'Menschen', explanation: 'Im Plural enden diese Nomen auf -en.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Satz.', options: ['Ich frage den Student.', 'Ich frage den Studenten.', 'Ich frage dem Studenten.'], correctIndex: 1, explanation: '„fragen“ verlangt den Akkusativ; das Nomen bekommt -en.' },
        { question: 'In welchem Fall fehlt die Endung?', options: ['im Akkusativ', 'im Nominativ Singular', 'im Genitiv'], correctIndex: 1, explanation: 'Der Student wartet.' },
        { question: 'Welches Nomen gehört NICHT zur n-Deklination?', options: ['der Kollege', 'der Lehrer', 'der Student'], correctIndex: 1, explanation: '„Lehrer“ bleibt in allen Fällen gleich.' },
        { question: 'Welcher Ausdruck mit „Kollege“ ist richtig?', options: ['mit dem Kollege', 'mit dem Kollegen', 'mit den Kollege'], correctIndex: 1, explanation: '„Kollege“ bekommt im Dativ ein -n.' },
        { question: 'Wie heißt „der Herr“ im Akkusativ Singular?', options: ['den Herr', 'den Herrn', 'den Herren'], correctIndex: 1, explanation: 'Im Plural heißt es „die Herren“.' },
        { question: 'Welche Endung zeigt Gruppe 2 an?', options: ['-er', '-ist', '-ung'], correctIndex: 1, explanation: 'Polizist, Journalist, Tourist.' },
        { question: 'Welcher Satz mit „Kunde“ ist richtig?', options: ['Ich warte auf den Kunde.', 'Ich warte auf den Kunden.', 'Ich warte auf dem Kunden.'], correctIndex: 1, explanation: '„auf warten“ verlangt den Akkusativ.' },
        { question: 'Wie heißt der Genitiv von „der Name“?', options: ['des Name', 'des Namen', 'des Namens'], correctIndex: 2, explanation: 'Ein Sonderfall mit extra -s.' },
        { question: 'Wann reicht ein -n statt -en?', options: ['nie', 'wenn das Wort auf -e endet', 'immer im Dativ'], correctIndex: 1, explanation: 'Kollege → Kollegen.' },
        { question: 'Welcher Genitiv-Satz ist richtig?', options: ['Das ist der Name des Kollege.', 'Das ist der Name des Kollegen.', 'Das ist der Name dem Kollegen.'], correctIndex: 1, explanation: 'Auch im Genitiv steht die Form mit -n.' },
        { question: 'Was bezeichnen diese Nomen fast immer?', options: ['Gegenstände', 'Menschen oder Tiere', 'Orte'], correctIndex: 1, explanation: 'Student, Kollege, Kunde, Patient.' },
        { question: 'Welcher Satz mit „Herr“ ist richtig?', options: ['Ich schreibe Herr Müller.', 'Ich schreibe Herrn Müller.', 'Ich schreibe Herren Müller.'], correctIndex: 1, explanation: 'Im Singular heißt es „Herrn“.' },
        { question: 'Wie enden diese Nomen im Plural?', options: ['auf -er', 'auf -en', 'auf -s'], correctIndex: 1, explanation: 'die Studenten, die Kollegen, die Kunden.' },
        { question: 'In welchem Fall passiert der häufigste Fehler?', options: ['im Nominativ', 'im Akkusativ', 'im Plural'], correctIndex: 1, explanation: 'Man vergisst dort leicht die Endung.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ihr antwortet dem Kunden. (mit „wir“)', correctAnswer: 'Wir antworten dem Kunden.', explanation: '„antworten“ verlangt den Dativ; Kunde → Kunden.' },
        { prompt: 'Sag: Du fragst den Studenten nach dem Raum.', correctAnswer: 'Ich frage den Studenten nach dem Raum.', explanation: 'Akkusativ mit -en.' },
        { prompt: 'Sag: Du hilfst dem Kollegen mit dem Drucker.', correctAnswer: 'Ich helfe dem Kollegen mit dem Drucker.', explanation: '„helfen“ verlangt den Dativ.' },
        { prompt: 'Sag: Du hast mit dem Nachbarn gesprochen.', correctAnswer: 'Ich habe mit dem Nachbarn gesprochen.', explanation: '„Nachbar“ gehört zur n-Deklination.' },
        { prompt: 'Sag: Du schreibst Herrn Müller später eine E-Mail.', correctAnswer: 'Ich schreibe Herrn Müller später eine E-Mail.', explanation: '„Herr“ wird zu „Herrn“.' },
        { prompt: 'Sag: Du hast dem Polizisten deinen Ausweis gezeigt.', correctAnswer: 'Ich habe dem Polizisten meinen Ausweis gezeigt.', explanation: 'Wörter auf -ist gehören dazu.' },
        { prompt: 'Sag: Du kennst den Jungen aus dem Kurs.', correctAnswer: 'Ich kenne den Jungen aus dem Kurs.', explanation: 'Nach -e reicht ein -n.' },
        { prompt: 'Sag: Ihr sucht einen neuen Praktikanten.', correctAnswer: 'Wir suchen einen neuen Praktikanten.', explanation: 'Akkusativ mit -en.' },
        { prompt: 'Sag: Du fragst den Lehrer nach den Hausaufgaben.', correctAnswer: 'Ich frage den Lehrer nach den Hausaufgaben.', explanation: '„Lehrer“ bleibt gleich.' }
      ]
    },
    reviewCards: [
      { front: '„der Student“ im Akkusativ', back: 'den Studenten' },
      { front: '„der Kollege“ nach „mit“', back: 'mit dem Kollegen' },
      { front: 'Wo fehlt die Endung?', back: 'Nur im Nominativ Singular.' },
      { front: 'Gruppe 1', back: 'Maskulin auf -e: Kollege, Kunde, Junge, Name' },
      { front: 'Gruppe 2', back: '-ent, -ant, -ist, -at, -oge: Student, Praktikant, Polizist, Soldat' },
      { front: 'Gruppe 3', back: 'Einzelfälle: Herr, Nachbar, Mensch, Bauer' },
      { front: '-n oder -en?', back: 'Nach -e reicht -n (Kollegen). Sonst -en (Studenten).' },
      { front: 'der Herr', back: 'Singular: Herrn · Plural: Herren' },
      { front: 'Sonderfall', back: 'der Name → des Namens' },
      { front: 'Nicht dazu gehören', back: 'der Lehrer → den Lehrer (normales Nomen)' },
      { front: 'Der häufigste Fehler', back: 'Im Akkusativ: den Studenten, nicht den Student.' },
      { front: 'Plural', back: 'Fast immer -en: die Studenten, die Kollegen, die Kunden' }
    ],
    relatedTopics: [
      'b1-dative-plural-n-rule',
      'b1-genitive-intro-articles',
      'b1-a2-cases-longer-sentences',
      'b1-genitive-names-possession'
    ]
  }),
  createB1Topic({
    id: 'b1-adjective-endings-deeper-review',
    category: 'Cases',
    title: 'Adjektivendungen — die große Wiederholung',
    shortDescription: 'Die Endungen nach dem bestimmten Artikel, nach „ein“ und ganz ohne Artikel.',
    whyItMatters: 'Auf B1 schreibst du Ausdrücke wie „mit dem neuen Vertrag“ und „wegen eines wichtigen Termins“. Da muss die Endung sitzen.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['a2-adjective-endings-definite', 'a2-adjective-endings-indefinite', 'a2-adjective-endings-no-article'],
    tags: ['adjective endings', 'cases', 'declension', 'system'],
    lesson: {
      overview: 'Ein Adjektiv vor einem Nomen bekommt immer eine Endung. Die Endung zeigt Fall, Genus und Numerus.',
      coreRule: 'Nach der/die/das endet das Adjektiv meistens auf -e oder -en. Nach „ein“ oder ohne Artikel muss das Adjektiv das Signal selbst tragen.',
      detailedExplanation: [
        'Mit bestimmtem Artikel: der neue Vertrag, den neuen Vertrag, mit dem neuen Vertrag.',
        'Mit „ein“: ein wichtiger Termin, einen wichtigen Termin, mit einem wichtigen Termin.',
        'Ohne Artikel: wichtiger Termin, frische Milch, kaltes Wasser.',
        'Im Dativ und im Plural endet das Adjektiv sehr oft auf -en.',
        'Lerne ganze Ausdrücke auswendig. Das ist schneller, als jedes Mal neu zu rechnen.',
        'Dahinter steckt eine einfache Idee: Das Signal für Fall und Genus muss genau einmal im Ausdruck stehen.',
        'Steht das Signal schon im Artikel, ist das Adjektiv frei und nimmt nur -e oder -en.',
        'Fehlt das Signal im Artikel, muss das Adjektiv es übernehmen.',
        'Deshalb heißt es „der neue Vertrag“, aber „ein neuer Vertrag“. „ein“ zeigt nichts, „der“ zeigt alles.',
        'Nach der, die, das gibt es nur zwei Endungen: -e und -en.',
        '-e steht im Nominativ Singular und im Akkusativ bei feminin und neutral. Sonst immer -en.',
        'Also: der neue Vertrag, die neue Karte, das neue Formular — aber den neuen Vertrag.',
        'Im Dativ und im ganzen Plural steht nach dem bestimmten Artikel immer -en.',
        'Nach ein, kein, mein gilt: Wo „ein“ keine Endung hat, trägt das Adjektiv das Signal.',
        'Das betrifft drei Stellen: ein neuer Vertrag (mask. Nom.), ein neues Formular (neutr. Nom. und Akk.).',
        'Überall sonst funktioniert es wie nach dem bestimmten Artikel: einen neuen, einem neuen, einer neuen.',
        'Achtung: kein und mein haben im Plural eine Endung. Deshalb heißt es meine neuen Kollegen.',
        'Ohne Artikel trägt das Adjektiv das volle Signal: frischer Kaffee, frische Milch, kaltes Wasser.',
        'Die Endungen ohne Artikel sehen fast wie der bestimmte Artikel aus: -er, -e, -es, -e.',
        'Merke die drei sichersten Regeln: Im Dativ fast immer -en. Im Plural mit Artikel immer -en. Im Genitiv immer -en.',
        'Nach sein, werden und bleiben steht das Adjektiv ohne Endung: Der Vertrag ist neu.'
      ],
      structurePatterns: [
        'der neue Vertrag / den neuen Vertrag / mit dem neuen Vertrag',
        'ein wichtiger Termin / einen wichtigen Termin / mit einem wichtigen Termin',
        'frischer Kaffee / frische Milch / kaltes Wasser',
        'die wichtigen Unterlagen',
        'Signal genau einmal: im Artikel ODER im Adjektiv',
        'Nach der/die/das: nur -e oder -en',
        'Drei Stellen mit Signal am Adjektiv: ein neuer / ein neues (Nom. + Akk. neutr.)',
        'Dativ: fast immer -en · Plural mit Artikel: immer -en · Genitiv: immer -en',
        'Nach sein/werden/bleiben: keine Endung'
      ],
      memoryTips: [
        'Nach der/die/das: fast immer -e oder -en.',
        'Wenn „ein“ keine Endung hat, trägt das Adjektiv das Signal: ein wichtiger Termin.',
        'Das Signal steht genau einmal — im Artikel oder im Adjektiv.',
        'Im Dativ, im Genitiv und im Plural mit Artikel: immer -en.',
        'Nur drei Stellen sind nach „ein“ anders: ein neuer, ein neues (zweimal).',
        'Nach sein/werden/bleiben hat das Adjektiv nie eine Endung.'
      ],
      commonMistakes: [
        { mistake: '„ein wichtige Termin“ sagen.', whyWrong: '„ein“ zeigt hier nichts. Deshalb braucht das Adjektiv das -er.', correctForm: 'ein wichtiger Termin' },
        { mistake: '„mit dem neue Vertrag“ sagen.', whyWrong: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.', correctForm: 'mit dem neuen Vertrag' },
        { mistake: 'Nach „sein“ eine Endung anhängen.', whyWrong: 'Steht das Adjektiv nach sein/werden/bleiben, hat es keine Endung.', correctForm: 'Der Vertrag ist wichtig.' },
        { mistake: '„ein neues Vertrag“ sagen.', whyWrong: '„Vertrag“ ist maskulin. Im Nominativ heißt es „ein neuer Vertrag“.', correctForm: 'ein neuer Vertrag' },
        { mistake: '„die wichtige Unterlagen“ sagen.', whyWrong: 'Im Plural nach „die“ endet das Adjektiv immer auf -en.', correctForm: 'die wichtigen Unterlagen' },
        { mistake: '„meine neue Kollegen“ sagen.', whyWrong: '„meine“ hat im Plural eine Endung, also endet das Adjektiv auf -en.', correctForm: 'meine neuen Kollegen' },
        { mistake: '„frisches Milch“ sagen.', whyWrong: '„Milch“ ist feminin. Ohne Artikel heißt es „frische Milch“.', correctForm: 'frische Milch' }
      ],
      examples: [
        { german: 'Ich habe einen wichtigen Termin beim Amt.', english: 'Nach „einen“ (maskulin Akkusativ) endet das Adjektiv auf -en.', breakdown: 'einen + wichtigen.' },
        { german: 'Mit dem neuen Vertrag bin ich zufrieden.', english: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.', breakdown: 'dem + neuen.' },
        { german: 'Wir suchen eine günstigere Wohnung.', english: 'Feminin im Akkusativ: eine + Adjektiv auf -e.', breakdown: 'eine + günstigere.' },
        { german: 'Frische Brötchen gibt es beim Bäcker.', english: 'Ohne Artikel trägt das Adjektiv die Endung allein.', breakdown: 'ohne Artikel, Plural.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'Nach „die“ im Plural endet das Adjektiv auf -en.', breakdown: 'die + fehlenden.' },
        { german: 'Wegen eines wichtigen Problems rufe ich an.', english: 'Im Genitiv: eines + Adjektiv auf -en.', breakdown: 'eines + wichtigen.' },
        { german: 'Der neue Vertrag liegt schon im Büro.', english: 'Nominativ maskulin nach „der“: nur -e.', breakdown: 'der + neue.' },
        { german: 'Das ist ein neuer Vertrag.', english: '„ein“ zeigt nichts, deshalb trägt das Adjektiv das -er.', breakdown: 'ein + neuer.' },
        { german: 'Wir brauchen ein neues Formular.', english: 'Neutral: Das Adjektiv trägt das -es.', breakdown: 'ein + neues.' },
        { german: 'Ich habe eine neue Karte bekommen.', english: 'Feminin: „eine“ zeigt schon das Genus, also nur -e.', breakdown: 'eine + neue.' },
        { german: 'Ich fahre mit meinen neuen Kollegen zum Kunden.', english: '„meinen“ hat eine Endung, also endet das Adjektiv auf -en.', breakdown: 'meinen + neuen.' },
        { german: 'Frischer Kaffee steht in der Küche.', english: 'Ohne Artikel: maskulin trägt das -er.', breakdown: 'ohne Artikel: frischer.' },
        { german: 'Frische Milch ist im Kühlschrank.', english: 'Ohne Artikel: feminin trägt das -e.', breakdown: 'ohne Artikel: frische.' },
        { german: 'Kaltes Wasser hilft bei Kopfschmerzen.', english: 'Ohne Artikel: neutral trägt das -es.', breakdown: 'ohne Artikel: kaltes.' },
        { german: 'Der Vertrag ist neu.', english: 'Nach „ist“ hat das Adjektiv keine Endung.', breakdown: 'kein Nomen dahinter.' },
        { german: 'Die Wohnung wird bald frei.', english: 'Auch nach „werden“ steht das Adjektiv ohne Endung.', breakdown: 'werden + Adjektiv.' },
        { german: 'In der kleinen Wohnung ist es sehr eng.', english: 'Dativ feminin: das Adjektiv endet auf -en.', breakdown: 'der + kleinen.' },
        { german: 'Trotz des schlechten Wetters gehen wir raus.', english: 'Im Genitiv endet das Adjektiv immer auf -en.', breakdown: 'des + schlechten.' }
      ],
      comparisons: [
        { concept: 'Vor dem Nomen oder nach „sein“?', explanation: 'Vor dem Nomen: ein wichtiger Vertrag. Nach „sein“: Der Vertrag ist wichtig — ohne Endung.' },
        { concept: 'Die Idee dahinter', explanation: 'Das Signal für Fall und Genus steht genau einmal. Zeigt der Artikel es schon (der, dem, die), nimmt das Adjektiv nur -e oder -en. Zeigt er nichts (ein), trägt das Adjektiv das Signal.' },
        { concept: 'der neue oder ein neuer?', explanation: 'der neue Vertrag — „der“ zeigt schon alles. ein neuer Vertrag — „ein“ zeigt nichts, also übernimmt das Adjektiv das -er.' },
        { concept: 'Die drei sicheren Regeln', explanation: 'Im Dativ fast immer -en. Im Plural mit Artikel immer -en. Im Genitiv immer -en. Damit liegst du sehr oft richtig.' }
      ],
      quickSummary: [
        'Ein Adjektiv vor einem Nomen braucht immer eine Endung.',
        'Nach der/die/das: meistens -e oder -en.',
        'Nach „ein“ und ohne Artikel: das Adjektiv trägt das Signal.',
        'Nach sein/werden/bleiben: keine Endung.',
        'Das Signal steht genau einmal im Ausdruck.',
        'Im Dativ, Genitiv und Plural mit Artikel: immer -en.',
        'Nur drei Stellen nach „ein“ sind anders: ein neuer, ein neues.',
        'Ohne Artikel: -er, -e, -es, -e.',
        'kein und mein haben im Plural eine Endung → Adjektiv auf -en.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Braucht „wichtig“ in „Der Vertrag ist wichtig“ eine Endung?', answer: 'Nein', explanation: 'Nach „ist“ steht das Adjektiv ohne Endung.' },
        { question: 'Wie oft steht das Signal für Fall und Genus?', answer: 'Genau einmal — im Artikel oder im Adjektiv.', explanation: 'der neue Vertrag / ein neuer Vertrag.' },
        { question: 'Welche Endungen gibt es nach der, die, das?', answer: 'Nur -e und -en.', explanation: 'Mehr brauchst du dort nicht.' },
        { question: 'Wann steht -e nach dem bestimmten Artikel?', answer: 'Im Nominativ Singular und im Akkusativ bei feminin und neutral.', explanation: 'der neue, die neue, das neue.' },
        { question: 'Welche Endung steht im Dativ fast immer?', answer: '-en', explanation: 'mit dem neuen Vertrag, in der kleinen Wohnung.' },
        { question: 'Welche Endung steht im Genitiv immer?', answer: '-en', explanation: 'trotz des schlechten Wetters.' },
        { question: 'Welche Endung steht im Plural mit Artikel?', answer: 'Immer -en.', explanation: 'die wichtigen Unterlagen, meine neuen Kollegen.' },
        { question: 'An welchen Stellen trägt das Adjektiv nach „ein“ das Signal?', answer: 'ein neuer (mask. Nom.) und ein neues (neutr. Nom. und Akk.).', explanation: 'Überall sonst endet es auf -en oder -e.' },
        { question: 'Warum heißt es „meine neuen Kollegen“?', answer: 'Weil „meine“ im Plural schon eine Endung hat.', explanation: 'Dann endet das Adjektiv auf -en.' },
        { question: 'Welche Endungen stehen ohne Artikel?', answer: '-er, -e, -es, -e', explanation: 'frischer Kaffee, frische Milch, kaltes Wasser.' },
        { question: 'Nach welchen Verben hat das Adjektiv keine Endung?', answer: 'Nach sein, werden und bleiben.', explanation: 'Der Vertrag ist neu.' },
        { question: 'Was ist die schnellste Lernmethode?', answer: 'Ganze Ausdrücke auswendig lernen.', explanation: 'mit dem neuen Vertrag, ein wichtiger Termin.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich habe einen ___ Termin. (wichtig)', answer: 'wichtigen', explanation: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.' },
        { sentence: 'Das ist ein ___ Vertrag. (neu, Nominativ maskulin)', answer: 'neuer', explanation: '„ein“ zeigt nichts, also trägt das Adjektiv das -er.' },
        { sentence: 'Der ___ Vertrag liegt im Büro. (neu, Nominativ)', answer: 'neue', explanation: 'Nach „der“ im Nominativ nur -e.' },
        { sentence: 'Wir brauchen ein ___ Formular. (neu, neutral)', answer: 'neues', explanation: 'Neutral: Das Adjektiv trägt das -es.' },
        { sentence: 'Ich habe eine ___ Karte bekommen. (neu, feminin)', answer: 'neue', explanation: '„eine“ zeigt das Genus, also nur -e.' },
        { sentence: 'Mit dem ___ Vertrag bin ich zufrieden. (neu, Dativ)', answer: 'neuen', explanation: 'Im Dativ endet das Adjektiv auf -en.' },
        { sentence: 'Die ___ Unterlagen fehlen noch. (wichtig, Plural)', answer: 'wichtigen', explanation: 'Im Plural nach „die“ immer -en.' },
        { sentence: 'Ich fahre mit meinen ___ Kollegen zum Kunden. (neu)', answer: 'neuen', explanation: '„meinen“ hat eine Endung, also -en.' },
        { sentence: '___ Kaffee steht in der Küche. (frisch, ohne Artikel, maskulin)', answer: 'Frischer', explanation: 'Ohne Artikel trägt das Adjektiv das -er.' },
        { sentence: '___ Milch ist im Kühlschrank. (frisch, ohne Artikel, feminin)', answer: 'Frische', explanation: 'Ohne Artikel: feminin trägt das -e.' },
        { sentence: '___ Wasser hilft bei Kopfschmerzen. (kalt, ohne Artikel, neutral)', answer: 'Kaltes', explanation: 'Ohne Artikel: neutral trägt das -es.' },
        { sentence: 'In der ___ Wohnung ist es sehr eng. (klein, Dativ feminin)', answer: 'kleinen', explanation: 'Im Dativ endet das Adjektiv auf -en.' },
        { sentence: 'Trotz des ___ Wetters gehen wir raus. (schlecht, Genitiv)', answer: 'schlechten', explanation: 'Im Genitiv immer -en.' },
        { sentence: 'Der Vertrag ist ___. (neu, nach „ist“)', answer: 'neu', explanation: 'Nach „sein“ hat das Adjektiv keine Endung.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Ausdruck.', options: ['mit dem neuen Vertrag', 'mit dem neue Vertrag', 'mit den neuen Vertrag'], correctIndex: 0, explanation: 'Nach „dem“ im Dativ: neuen.' },
        { question: 'Welcher Ausdruck mit „ein“ ist richtig?', options: ['ein neues Vertrag', 'ein neuer Vertrag', 'ein neue Vertrag'], correctIndex: 1, explanation: '„Vertrag“ ist maskulin, „ein“ zeigt nichts → -er.' },
        { question: 'Welcher Ausdruck im Plural ist richtig?', options: ['die wichtige Unterlagen', 'die wichtigen Unterlagen', 'die wichtiger Unterlagen'], correctIndex: 1, explanation: 'Im Plural mit Artikel immer -en.' },
        { question: 'Welcher Ausdruck mit „meine“ ist richtig?', options: ['meine neue Kollegen', 'meine neuen Kollegen', 'meine neuer Kollegen'], correctIndex: 1, explanation: '„meine“ hat im Plural eine Endung → -en.' },
        { question: 'Welcher Ausdruck ohne Artikel ist richtig?', options: ['frisches Milch', 'frische Milch', 'frischer Milch'], correctIndex: 1, explanation: '„Milch“ ist feminin → -e.' },
        { question: 'Wie oft steht das Signal für Fall und Genus?', options: ['nie', 'genau einmal', 'immer zweimal'], correctIndex: 1, explanation: 'Im Artikel oder im Adjektiv.' },
        { question: 'Welche Endung steht im Genitiv?', options: ['-e', '-en', '-es'], correctIndex: 1, explanation: 'trotz des schlechten Wetters.' },
        { question: 'Welche Endung steht im Dativ fast immer?', options: ['-e', '-er', '-en'], correctIndex: 2, explanation: 'mit dem neuen Vertrag.' },
        { question: 'Wie viele Endungen gibt es nach der/die/das?', options: ['zwei', 'vier', 'sechs'], correctIndex: 0, explanation: 'Nur -e und -en.' },
        { question: 'Welcher Satz ist richtig?', options: ['Der Vertrag ist neuer.', 'Der Vertrag ist neu.', 'Der Vertrag ist neues.'], correctIndex: 1, explanation: 'Nach „sein“ hat das Adjektiv keine Endung.' },
        { question: 'Welcher Ausdruck mit „ein“ und neutral ist richtig?', options: ['ein neuer Formular', 'ein neues Formular', 'ein neue Formular'], correctIndex: 1, explanation: 'Neutral: das Adjektiv trägt das -es.' },
        { question: 'Welcher Ausdruck im Dativ feminin ist richtig?', options: ['in der kleine Wohnung', 'in der kleinen Wohnung', 'in die kleinen Wohnung'], correctIndex: 1, explanation: 'Im Dativ endet das Adjektiv auf -en.' },
        { question: 'Warum heißt es „der neue“, aber „ein neuer“?', options: [
            'Das ist Zufall.',
            'Weil „ein“ kein Signal zeigt und das Adjektiv es übernimmt.',
            'Weil „ein“ immer -er verlangt.'
          ], correctIndex: 1, explanation: 'Das Signal steht genau einmal.' },
        { question: 'Welche Endungen stehen ohne Artikel?', options: ['-e, -en, -e, -en', '-er, -e, -es, -e', 'immer -en'], correctIndex: 1, explanation: 'frischer Kaffee, frische Milch, kaltes Wasser.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ihr sucht eine günstige Wohnung. (mit „wir“)', correctAnswer: 'Wir suchen eine günstige Wohnung.', explanation: 'Feminin im Akkusativ: eine günstige.' },
        { prompt: 'Sag: Du hast einen wichtigen Termin beim Amt.', correctAnswer: 'Ich habe einen wichtigen Termin beim Amt.', explanation: 'Nach „einen“ endet das Adjektiv auf -en.' },
        { prompt: 'Sag: Du bist mit dem neuen Vertrag zufrieden.', correctAnswer: 'Ich bin mit dem neuen Vertrag zufrieden.', explanation: 'Im Dativ endet das Adjektiv auf -en.' },
        { prompt: 'Sag mit „ein“: Der Vertrag ist neu. (Nominativ maskulin)', correctAnswer: 'Das ist ein neuer Vertrag.', explanation: '„ein“ zeigt nichts, also trägt das Adjektiv das -er.' },
        { prompt: 'Sag mit „ein“: Das Formular ist neu. (Akkusativ)', correctAnswer: 'Wir brauchen ein neues Formular.', explanation: 'Neutral: das Adjektiv trägt das -es.' },
        { prompt: 'Sag: Du fährst mit deinen neuen Kollegen zum Kunden.', correctAnswer: 'Ich fahre mit meinen neuen Kollegen zum Kunden.', explanation: '„meinen“ hat eine Endung → Adjektiv auf -en.' },
        { prompt: 'Sag ohne Artikel: Die Milch ist frisch. Sie ist im Kühlschrank.', correctAnswer: 'Frische Milch ist im Kühlschrank.', explanation: 'Ohne Artikel: feminin trägt das -e.' },
        { prompt: 'Sag mit Genitiv: Das Wetter ist schlecht. Trotzdem geht ihr raus.', correctAnswer: 'Trotz des schlechten Wetters gehen wir raus.', explanation: 'Im Genitiv endet das Adjektiv auf -en.' },
        { prompt: 'Sag ohne Endung: Der Vertrag hat die Eigenschaft „neu“.', correctAnswer: 'Der Vertrag ist neu.', explanation: 'Nach „sein“ hat das Adjektiv keine Endung.' }
      ]
    },
    reviewCards: [
      { front: 'Endung nach der/die/das', back: 'Meistens -e oder -en' },
      { front: 'ein + wichtig + Termin', back: 'ein wichtiger Termin' },
      { front: 'Die Idee dahinter', back: 'Das Signal für Fall und Genus steht genau einmal.' },
      { front: 'Nach der/die/das', back: 'Nur zwei Endungen: -e und -en.' },
      { front: 'Wann -e?', back: 'Nominativ Singular und Akkusativ bei feminin/neutral.' },
      { front: 'Die drei sicheren Regeln', back: 'Dativ, Genitiv und Plural mit Artikel → immer -en.' },
      { front: 'Nach „ein“ anders', back: 'ein neuer (mask. Nom.) · ein neues (neutr. Nom. + Akk.)' },
      { front: 'kein und mein im Plural', back: 'Haben eine Endung → Adjektiv auf -en: meine neuen Kollegen.' },
      { front: 'Ohne Artikel', back: '-er, -e, -es, -e: frischer Kaffee, frische Milch, kaltes Wasser' },
      { front: 'Nach sein/werden/bleiben', back: 'Keine Endung: Der Vertrag ist neu.' },
      { front: 'Dativ-Beispiel', back: 'in der kleinen Wohnung, mit dem neuen Vertrag' },
      { front: 'Die schnellste Methode', back: 'Ganze Ausdrücke auswendig lernen.' }
    ],
    relatedTopics: [
      'b1-adjective-endings-all-patterns',
      'b1-adjective-nominalization',
      'b1-genitive-intro-articles',
      'b1-dative-plural-n-rule'
    ]
  }),
  createB1Topic({
    id: 'b1-adjective-nominalization',
    category: 'Cases',
    title: 'Adjektive als Nomen — der Anfang',
    shortDescription: 'Formen wie der Alte, die Neue, etwas Schönes und nichts Wichtiges.',
    whyItMatters: 'Diese Formen stehen auf Schildern, in formellen Texten und in ganz normalen Alltagssätzen.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'nominalization', 'nouns', 'großschreibung'],
    lesson: {
      overview: 'Im Deutschen kann ein Adjektiv zu einem Nomen werden. Dann schreibt man es groß — die Adjektivendung bleibt.',
      coreRule: 'Ein Adjektiv als Nomen schreibt man groß und dekliniert es wie ein Adjektiv. Beispiele: der Alte, die Neue, etwas Wichtiges.',
      detailedExplanation: [
        'Für Menschen: der Alte, die Neue, die Kranken.',
        'Für abstrakte Dinge nimmst du etwas/nichts/viel/wenig + Adjektiv mit -es: etwas Schönes, nichts Neues.',
        'Weil das Wort wie ein Nomen funktioniert, schreibt man es groß.',
        'Die Endung hängt weiter von Artikel, Fall, Genus und Numerus ab.',
        'Auf B1 reicht es, die häufigen Ausdrücke zu kennen und etwas/nichts + Adjektiv zu benutzen.',
        'Das ist das Besondere: Das Wort wird groß geschrieben, aber es behält seine Adjektivendung.',
        'Es wird also nicht zu einem normalen Nomen. Es bleibt ein Adjektiv in Nomen-Funktion.',
        'Deshalb heißt es der Neue, aber die Neue und im Plural die Neuen.',
        'Bei Personen zeigt der Artikel das Geschlecht: der Deutsche (Mann), die Deutsche (Frau).',
        'Nach „ein“ gelten die gleichen Regeln wie sonst: ein Deutscher, eine Deutsche.',
        'Häufige Wörter für Personen: der/die Deutsche, der/die Verwandte, der/die Bekannte, der/die Angestellte.',
        'Dazu kommen der/die Erwachsene, der/die Jugendliche, der/die Kranke, der/die Arbeitslose.',
        'Für Sachen und Ideen brauchst du etwas, nichts, viel und wenig.',
        'Nach diesen Wörtern steht die Endung -es: etwas Neues, nichts Wichtiges, viel Interessantes.',
        'Es gibt eine wichtige Ausnahme: nach „alles“ steht -e, nicht -es.',
        'Also: alles Gute, alles Klare — aber etwas Gutes, nichts Klares.',
        'Sehr häufig im Alltag: Alles Gute zum Geburtstag! Und: Gibt es etwas Neues?',
        'Achtung: Steht das Adjektiv normal nach „sein“, bleibt es klein: Das ist neu.',
        'Der Unterschied ist also die Funktion. Ist es ein Nomen? Dann groß. Ist es ein normales Adjektiv? Dann klein.'
      ],
      structurePatterns: [
        'der Neue / die Neue / die Neuen',
        'etwas Schönes',
        'nichts Wichtiges',
        'viel Interessantes',
        'die Kranken',
        'ein Deutscher / eine Deutsche',
        'nach etwas, nichts, viel, wenig → -es',
        'nach alles → -e (alles Gute)',
        'normales Adjektiv nach „sein“ → klein (Das ist neu.)'
      ],
      memoryTips: [
        'Funktioniert das Adjektiv wie ein Nomen? Dann schreib es groß.',
        'Nach etwas und nichts kommt fast immer die Endung -es: etwas Neues, nichts Wichtiges.',
        'Die Adjektivendung bleibt — das Wort wird kein normales Nomen.',
        'Bei Personen zeigt der Artikel das Geschlecht: der/die Deutsche.',
        'Ausnahme: nach „alles“ steht -e, nicht -es.',
        'Nach „sein“ bleibt das Adjektiv klein: Das ist neu.'
      ],
      commonMistakes: [
        { mistake: '„etwas neues“ klein schreiben.', whyWrong: 'Ein Adjektiv als Nomen schreibt man groß.', correctForm: 'etwas Neues' },
        { mistake: 'Nach „etwas“ die Endung weglassen.', whyWrong: 'Nach „etwas“ braucht das Adjektiv die Endung -es.', correctForm: 'etwas Wichtiges' },
        { mistake: 'Das Wort wie ein normales Adjektiv behandeln.', whyWrong: 'Es funktioniert als Nomen — also groß schreiben und deklinieren.', correctForm: 'Die Neue arbeitet im Büro.' },
        { mistake: '„alles Gutes“ sagen.', whyWrong: 'Nach „alles“ steht die Endung -e, nicht -es.', correctForm: 'alles Gute' },
        { mistake: '„etwas Gute“ sagen.', whyWrong: 'Nach „etwas“ steht dagegen die Endung -es.', correctForm: 'etwas Gutes' },
        { mistake: '„Das ist Neu“ groß schreiben.', whyWrong: 'Nach „sein“ ist es ein normales Adjektiv und bleibt klein.', correctForm: 'Das ist neu.' },
        { mistake: '„ein Deutsche“ sagen.', whyWrong: 'Nach „ein“ trägt das Wort die Endung -er für eine männliche Person.', correctForm: 'ein Deutscher' }
      ],
      examples: [
        { german: 'Gibt es etwas Neues?', english: 'Nach „etwas“ kommt die Endung -es, und das Wort wird großgeschrieben.', breakdown: 'etwas + Neues.' },
        { german: 'Ich habe nichts Wichtiges gehört.', english: 'Nach „nichts“ genauso: -es und groß.', breakdown: 'nichts + Wichtiges.' },
        { german: 'Der Neue arbeitet seit Montag bei uns.', english: 'Hier steht das Adjektiv für eine männliche Person.', breakdown: 'maskulin: der Neue.' },
        { german: 'Die Neue ist sehr freundlich.', english: 'Hier steht es für eine weibliche Person.', breakdown: 'feminin: die Neue.' },
        { german: 'In der E-Mail steht viel Interessantes.', english: 'Auch nach „viel“ kommt die Endung -es.', breakdown: 'viel + Interessantes.' },
        { german: 'Die Kranken müssen im Wartezimmer bleiben.', english: 'Im Plural steht es für eine Gruppe von Menschen.', breakdown: 'Plural: die Kranken.' },
        { german: 'Alles Gute zum Geburtstag!', english: 'Nach „alles“ steht -e statt -es.', breakdown: 'alles + Gute.' },
        { german: 'Ich wünsche dir alles Liebe.', english: 'Auch hier: nach „alles“ die Endung -e.', breakdown: 'alles + Liebe.' },
        { german: 'Das ist neu für mich.', english: 'Nach „sein“ bleibt das Adjektiv klein.', breakdown: 'normales Adjektiv.' },
        { german: 'Er ist ein Deutscher.', english: 'Nach „ein“ trägt das Wort die Endung -er.', breakdown: 'ein + Deutscher.' },
        { german: 'Sie ist eine Deutsche.', english: 'Bei einer Frau heißt es „eine Deutsche“.', breakdown: 'eine + Deutsche.' },
        { german: 'Ich habe mit einer Bekannten gesprochen.', english: 'Im Dativ endet das Wort auf -en.', breakdown: 'einer + Bekannten.' },
        { german: 'Viele Jugendliche warten vor dem Kino.', english: 'Auch im Plural bleibt die Adjektivendung.', breakdown: 'Plural: Jugendliche.' },
        { german: 'Die Angestellten bekommen einen neuen Vertrag.', english: 'Nach „die“ im Plural endet es auf -en.', breakdown: 'die + Angestellten.' },
        { german: 'Erwachsene zahlen zwölf Euro.', english: 'Ohne Artikel im Plural: die Endung -e.', breakdown: 'ohne Artikel: Erwachsene.' },
        { german: 'Wir haben wenig Neues erfahren.', english: 'Auch nach „wenig“ steht die Endung -es.', breakdown: 'wenig + Neues.' },
        { german: 'Ich habe einen Verwandten in Hamburg.', english: 'Im Akkusativ maskulin endet es auf -en.', breakdown: 'einen + Verwandten.' },
        { german: 'Das Wichtigste steht ganz unten.', english: 'Auch ein Superlativ kann ein Nomen werden.', breakdown: 'das + Wichtigste.' }
      ],
      comparisons: [
        { concept: 'Adjektiv oder Nomen?', explanation: '„Das ist neu“ — hier ist es ein normales Adjektiv, klein. „etwas Neues“ — hier ist es ein Nomen, groß.' },
        { concept: 'etwas oder alles?', explanation: 'Nach etwas, nichts, viel und wenig steht -es: etwas Gutes. Nach alles steht -e: alles Gute. Das ist die einzige echte Ausnahme.' },
        { concept: 'Personen: Mann oder Frau?', explanation: 'Der Artikel zeigt es: der Deutsche (Mann), die Deutsche (Frau). Nach „ein“: ein Deutscher, eine Deutsche.' },
        { concept: 'Groß oder klein?', explanation: 'Frag nach der Funktion. Steht ein Artikel oder etwas/nichts davor und ersetzt es ein Nomen? Dann groß. Steht es nach sein/werden? Dann klein.' }
      ],
      quickSummary: [
        'Ein Adjektiv kann wie ein Nomen funktionieren.',
        'Dann schreibt man es groß.',
        'Nach etwas/nichts/viel steht die Endung -es.',
        'Sehr häufig: etwas Neues, nichts Wichtiges.',
        'Die Adjektivendung bleibt erhalten.',
        'Bei Personen zeigt der Artikel das Geschlecht.',
        'Ausnahme: nach „alles“ steht -e (alles Gute).',
        'Nach sein/werden bleibt das Adjektiv klein.',
        'Häufig: der/die Deutsche, Bekannte, Angestellte, Jugendliche.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Warum schreibt man „Neues“ in „etwas Neues“ groß?', answer: 'Weil das Adjektiv hier wie ein Nomen funktioniert.', explanation: 'Adjektive als Nomen schreibt man groß.' },
        { question: 'Verliert das Wort seine Adjektivendung?', answer: 'Nein, sie bleibt.', explanation: 'der Neue, die Neue, die Neuen.' },
        { question: 'Welche Endung steht nach etwas, nichts, viel und wenig?', answer: '-es', explanation: 'etwas Neues, nichts Wichtiges, viel Interessantes.' },
        { question: 'Welche Endung steht nach „alles“?', answer: '-e', explanation: 'alles Gute — das ist die Ausnahme.' },
        { question: 'Wie zeigst du bei Personen das Geschlecht?', answer: 'Mit dem Artikel.', explanation: 'der Deutsche (Mann), die Deutsche (Frau).' },
        { question: 'Wie heißt es nach „ein“ bei einem Mann?', answer: 'ein Deutscher', explanation: 'Nach „ein“ trägt das Wort das -er.' },
        { question: 'Bleibt das Adjektiv nach „sein“ groß?', answer: 'Nein, es bleibt klein.', explanation: 'Das ist neu.' },
        { question: 'Nenne vier häufige Personen-Nomen aus Adjektiven.', answer: 'der/die Deutsche, Bekannte, Angestellte, Jugendliche', explanation: 'Dazu Verwandte, Erwachsene, Kranke.' },
        { question: 'Wie heißt der Glückwunsch zum Geburtstag?', answer: 'Alles Gute zum Geburtstag!', explanation: 'Nach „alles“ steht -e.' },
        { question: 'Wie fragst du nach Neuigkeiten?', answer: 'Gibt es etwas Neues?', explanation: 'Ein sehr häufiger Ausdruck.' },
        { question: 'Wie heißt „der Bekannte“ im Dativ nach „einer“?', answer: 'einer Bekannten', explanation: 'Im Dativ endet es auf -en.' },
        { question: 'Woran erkennst du, ob du groß schreiben musst?', answer: 'An der Funktion: Ersetzt das Wort ein Nomen?', explanation: 'Dann groß. Sonst klein.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich habe nichts ___ gehört. (wichtig)', answer: 'Wichtiges', explanation: 'Nach „nichts“ steht die Endung -es — und das Wort wird großgeschrieben.' },
        { sentence: 'Gibt es etwas ___? (neu)', answer: 'Neues', explanation: 'Nach „etwas“ steht -es.' },
        { sentence: 'In der E-Mail steht viel ___. (interessant)', answer: 'Interessantes', explanation: 'Auch nach „viel“ steht -es.' },
        { sentence: '___ Gute zum Geburtstag! (alles)', answer: 'Alles', explanation: 'Nach „alles“ steht die Endung -e.' },
        { sentence: 'Ich wünsche dir alles ___. (lieb)', answer: 'Liebe', explanation: 'Nach „alles“ steht -e, nicht -es.' },
        { sentence: 'Der ___ arbeitet seit Montag bei uns. (neu, männlich)', answer: 'Neue', explanation: 'Nach „der“ endet es auf -e.' },
        { sentence: 'Er ist ein ___. (deutsch, männlich)', answer: 'Deutscher', explanation: 'Nach „ein“ trägt das Wort das -er.' },
        { sentence: 'Sie ist eine ___. (deutsch, weiblich)', answer: 'Deutsche', explanation: 'Nach „eine“ endet es auf -e.' },
        { sentence: 'Die ___ müssen im Wartezimmer bleiben. (krank, Plural)', answer: 'Kranken', explanation: 'Nach „die“ im Plural endet es auf -en.' },
        { sentence: 'Ich habe mit einer ___ gesprochen. (bekannt, Dativ)', answer: 'Bekannten', explanation: 'Im Dativ endet es auf -en.' },
        { sentence: 'Die ___ bekommen einen neuen Vertrag. (angestellt, Plural)', answer: 'Angestellten', explanation: 'Nach „die“ im Plural: -en.' },
        { sentence: 'Ich habe einen ___ in Hamburg. (verwandt, Akkusativ)', answer: 'Verwandten', explanation: 'Im Akkusativ maskulin: -en.' },
        { sentence: 'Wir haben wenig ___ erfahren. (neu)', answer: 'Neues', explanation: 'Nach „wenig“ steht -es.' },
        { sentence: 'Das ist ___ für mich. (neu, nach „ist“)', answer: 'neu', explanation: 'Nach „sein“ bleibt das Adjektiv klein.' }
      ],
      multipleChoice: [
        { question: 'Wähle die richtige Schreibweise.', options: ['etwas neues', 'etwas Neues', 'etwas neu'], correctIndex: 1, explanation: 'Groß schreiben und die Endung -es.' },
        { question: 'Welche Endung steht nach „alles“?', options: ['-es', '-e', '-en'], correctIndex: 1, explanation: 'alles Gute — die einzige echte Ausnahme.' },
        { question: 'Welcher Glückwunsch ist richtig?', options: ['Alles Gutes zum Geburtstag!', 'Alles Gute zum Geburtstag!', 'Alles gut zum Geburtstag!'], correctIndex: 1, explanation: 'Nach „alles“ steht -e.' },
        { question: 'Welcher Ausdruck ist richtig?', options: ['etwas Gute', 'etwas Gutes', 'etwas gut'], correctIndex: 1, explanation: 'Nach „etwas“ steht -es.' },
        { question: 'Wie sagst du „ein deutscher Mann“ kurz?', options: ['ein Deutsche', 'ein Deutscher', 'ein deutscher'], correctIndex: 1, explanation: 'Nach „ein“ trägt das Wort das -er.' },
        { question: 'Wie sagst du „eine deutsche Frau“ kurz?', options: ['eine Deutsche', 'eine Deutscher', 'eine deutsche'], correctIndex: 0, explanation: 'Nach „eine“ endet es auf -e.' },
        { question: 'Welcher Satz ist richtig?', options: ['Das ist Neu.', 'Das ist neu.', 'Das ist Neues.'], correctIndex: 1, explanation: 'Nach „sein“ bleibt das Adjektiv klein.' },
        { question: 'Verliert das Wort seine Adjektivendung?', options: ['ja, es wird ein normales Nomen', 'nein, sie bleibt', 'nur im Plural'], correctIndex: 1, explanation: 'der Neue, die Neue, die Neuen.' },
        { question: 'Welcher Ausdruck im Plural ist richtig?', options: ['die Kranke', 'die Kranken', 'die Krankes'], correctIndex: 1, explanation: 'Nach „die“ im Plural: -en.' },
        { question: 'Welcher Ausdruck im Dativ ist richtig?', options: ['mit einer Bekannte', 'mit einer Bekannten', 'mit einer Bekanntes'], correctIndex: 1, explanation: 'Im Dativ endet es auf -en.' },
        { question: 'Woran erkennst du die Großschreibung?', options: [
            'am Satzanfang',
            'an der Funktion: Es ersetzt ein Nomen.',
            'an der Länge des Wortes'
          ], correctIndex: 1, explanation: 'Dann schreibt man es groß.' },
        { question: 'Welches Wort gehört NICHT zu dieser Gruppe?', options: ['der Angestellte', 'der Jugendliche', 'der Lehrer'], correctIndex: 2, explanation: '„Lehrer“ ist ein normales Nomen, kein Adjektiv.' },
        { question: 'Welche Endung steht nach „nichts“?', options: ['-e', '-es', '-en'], correctIndex: 1, explanation: 'nichts Wichtiges.' },
        { question: 'Kann auch ein Superlativ ein Nomen werden?', options: ['nein', 'ja: das Wichtigste', 'nur im Plural'], correctIndex: 1, explanation: 'Das Wichtigste steht ganz unten.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag: Gibt es Neuigkeiten? (mit „etwas“)', correctAnswer: 'Gibt es etwas Neues?', explanation: '„etwas Neues“ ist ein sehr häufiger Ausdruck.' },
        { prompt: 'Sag: Du hast nichts Wichtiges gehört.', correctAnswer: 'Ich habe nichts Wichtiges gehört.', explanation: 'Nach „nichts“ steht -es, und das Wort wird großgeschrieben.' },
        { prompt: 'Gratuliere zum Geburtstag. (mit „alles“)', correctAnswer: 'Alles Gute zum Geburtstag!', explanation: 'Nach „alles“ steht -e.' },
        { prompt: 'Sag: Der neue Kollege arbeitet seit Montag bei euch. (kurz, mit „der“)', correctAnswer: 'Der Neue arbeitet seit Montag bei uns.', explanation: 'Das Adjektiv ersetzt das Nomen.' },
        { prompt: 'Sag: Er kommt aus Deutschland. (mit „ein“)', correctAnswer: 'Er ist ein Deutscher.', explanation: 'Nach „ein“ trägt das Wort das -er.' },
        { prompt: 'Sag: Sie kommt aus Deutschland. (mit „eine“)', correctAnswer: 'Sie ist eine Deutsche.', explanation: 'Nach „eine“ endet es auf -e.' },
        { prompt: 'Sag: Du hast mit einer Bekannten gesprochen.', correctAnswer: 'Ich habe mit einer Bekannten gesprochen.', explanation: 'Im Dativ endet es auf -en.' },
        { prompt: 'Sag: In der E-Mail steht viel Interessantes.', correctAnswer: 'In der E-Mail steht viel Interessantes.', explanation: 'Nach „viel“ steht -es.' },
        { prompt: 'Sag ohne Großschreibung: Die Sache ist neu für dich.', correctAnswer: 'Das ist neu für mich.', explanation: 'Nach „sein“ bleibt das Adjektiv klein.' }
      ]
    },
    reviewCards: [
      { front: 'Gibt es Neuigkeiten?', back: 'Gibt es etwas Neues?' },
      { front: 'Nach „nichts“', back: 'nichts Wichtiges' },
      { front: 'Das Besondere', back: 'Groß geschrieben, aber die Adjektivendung bleibt.' },
      { front: 'Nach etwas/nichts/viel/wenig', back: 'Endung -es: etwas Neues, nichts Wichtiges' },
      { front: 'Die Ausnahme', back: 'Nach „alles“ steht -e: alles Gute, alles Liebe' },
      { front: 'Personen: Geschlecht', back: 'der Deutsche (Mann) · die Deutsche (Frau)' },
      { front: 'Nach „ein“', back: 'ein Deutscher · eine Deutsche' },
      { front: 'Häufige Personen-Wörter', back: 'Deutsche, Bekannte, Verwandte, Angestellte, Jugendliche, Erwachsene' },
      { front: 'Plural mit Artikel', back: 'die Kranken, die Angestellten — Endung -en' },
      { front: 'Nach sein/werden', back: 'Klein: Das ist neu.' },
      { front: 'Superlativ als Nomen', back: 'Das Wichtigste steht ganz unten.' },
      { front: 'Der Test', back: 'Ersetzt das Wort ein Nomen? Dann groß.' }
    ],
    relatedTopics: [
      'b1-adjective-endings-deeper-review',
      'b1-indefinite-quantifier-pronouns',
      'b1-adjective-endings-all-patterns',
      'b1-participles-as-adjectives'
    ]
  }),
  createB1Topic({
    id: 'b1-verbs-with-prepositions-depth',
    category: 'Verb Patterns',
    title: 'Verben mit Präpositionen — genauer',
    shortDescription: 'Die wichtigsten festen Ausdrücke auf B1 — immer mit ihrem Fall.',
    whyItMatters: 'Du brauchst sie für Meinungen, für Beschwerden, für Bewerbungen, für die Arbeit und für Beziehungen.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['a2-verbs-with-prepositions'],
    tags: ['verbs with prepositions', 'cases', 'B1 vocabulary', 'feste ausdrücke'],
    lesson: {
      overview: 'Viele Verben auf B1 haben eine feste Präposition. Diese Präposition bestimmt den Fall — nicht deine Muttersprache.',
      coreRule: 'Lerne Verb + Präposition + Fall als eine Einheit: sich kümmern um, sich bewerben um, sich beschweren über, teilnehmen an, abhängen von, sich freuen auf/über.',
      detailedExplanation: [
        'sich kümmern um + Akkusativ: Du machst etwas für eine Sache oder eine Person.',
        'sich bewerben um + Akkusativ: Du willst eine Stelle oder einen Platz bekommen.',
        'sich beschweren über + Akkusativ: Du sagst, dass etwas schlecht war.',
        'teilnehmen an + Dativ: Du machst bei etwas mit.',
        'abhängen von + Dativ: Etwas anderes entscheidet.',
        'Wichtig ist die Grundidee: Die Präposition hat hier keine eigene Bedeutung mehr.',
        'Sie gehört einfach zum Verb, so wie eine Endung. Deshalb kannst du sie nicht übersetzen.',
        'In deiner Sprache steht vielleicht „für“, im Deutschen aber „um“. Das musst du einzeln lernen.',
        'Ordne dir die Ausdrücke nach der Präposition. Dann merkst du sie dir viel leichter.',
        'Mit „auf“ + Akkusativ: warten auf, sich freuen auf, achten auf, sich vorbereiten auf, aufpassen auf.',
        'Mit „über“ + Akkusativ: sprechen über, sich freuen über, sich ärgern über, sich beschweren über, nachdenken über.',
        'Mit „für“ + Akkusativ: sich interessieren für, sich bedanken für, sorgen für, sich entschuldigen für.',
        'Mit „um“ + Akkusativ: sich kümmern um, sich bewerben um, bitten um, sich handeln um.',
        'Mit „an“ + Akkusativ: denken an, sich erinnern an, sich gewöhnen an, glauben an.',
        'Mit „an“ + Dativ: teilnehmen an, arbeiten an, leiden an. Die gleiche Präposition, ein anderer Fall.',
        'Mit „mit“ + Dativ: sprechen mit, anfangen mit, aufhören mit, rechnen mit, sich treffen mit.',
        'Mit „von“ + Dativ: abhängen von, träumen von, erzählen von, sich verabschieden von.',
        'Mit „vor“ + Dativ: Angst haben vor, sich fürchten vor, warnen vor.',
        'Mit „nach“ + Dativ: fragen nach, suchen nach, sich erkundigen nach, riechen nach.',
        'Achtung: Manche Verben haben zwei Präpositionen mit verschiedener Bedeutung.',
        'sich freuen auf = etwas kommt noch. sich freuen über = etwas ist schon da.',
        'Bei einem trennbaren Verb steht die Vorsilbe trotzdem am Satzende: Ich nehme an dem Kurs teil.'
      ],
      structurePatterns: [
        'sich kümmern um + Akkusativ',
        'sich bewerben um + Akkusativ',
        'sich beschweren über + Akkusativ',
        'teilnehmen an + Dativ',
        'abhängen von + Dativ',
        'auf + Akkusativ: warten auf, sich freuen auf, achten auf',
        'über + Akkusativ: sprechen über, sich ärgern über, nachdenken über',
        'für + Akkusativ: sich interessieren für, sich bedanken für, sorgen für',
        'mit / von / vor / nach + Dativ: anfangen mit, abhängen von, Angst haben vor, fragen nach'
      ],
      memoryTips: [
        'Schreib dir Karten mit Verb + Präposition + Fall — nicht nur mit dem Verb.',
        'Die gleiche Präposition kann in verschiedenen Ausdrücken verschiedene Fälle haben. Lerne deshalb den ganzen Ausdruck.',
        'Die Präposition hat hier keine eigene Bedeutung — nicht übersetzen, sondern lernen.',
        'Lerne in Gruppen: alle mit „auf“ zusammen, alle mit „über“ zusammen.',
        'auf, über, für und um stehen fast immer mit dem Akkusativ.',
        'mit, von, vor und nach stehen immer mit dem Dativ.'
      ],
      commonMistakes: [
        { mistake: '„ich kümmere mich für“ sagen.', whyWrong: 'Der feste Ausdruck heißt „sich kümmern um“.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: '„teilnehmen an den Kurs“ sagen.', whyWrong: 'In diesem festen Ausdruck steht „an“ mit dem Dativ.', correctForm: 'Ich nehme an dem Kurs teil.' },
        { mistake: 'Bei einer Bewerbung „für“ benutzen.', whyWrong: 'Im Deutschen heißt es „sich bewerben um“.', correctForm: 'Ich bewerbe mich um die Stelle.' },
        { mistake: '„Ich warte für den Bus“ sagen.', whyWrong: 'Der feste Ausdruck heißt „warten auf“ + Akkusativ.', correctForm: 'Ich warte auf den Bus.' },
        { mistake: '„Ich interessiere mich über Musik“ sagen.', whyWrong: 'Der Ausdruck heißt „sich interessieren für“.', correctForm: 'Ich interessiere mich für Musik.' },
        { mistake: '„Ich habe Angst von der Prüfung“ sagen.', whyWrong: 'Der Ausdruck heißt „Angst haben vor“ + Dativ.', correctForm: 'Ich habe Angst vor der Prüfung.' },
        { mistake: '„sich freuen auf“ und „sich freuen über“ verwechseln.', whyWrong: '„auf“ zeigt in die Zukunft, „über“ auf etwas, das schon da ist.', correctForm: 'Ich freue mich auf den Urlaub. Ich freue mich über dein Geschenk.' },
        { mistake: '„Ich denke über dich“ sagen.', whyWrong: 'Für eine Person heißt es „denken an“ + Akkusativ.', correctForm: 'Ich denke oft an dich.' }
      ],
      examples: [
        { german: 'Ich kümmere mich um die Rechnung.', english: 'um + Akkusativ.', breakdown: 'sich kümmern um + Akkusativ.' },
        { german: 'Sie bewirbt sich um eine Stelle bei der Bank.', english: 'Auch hier: um + Akkusativ.', breakdown: 'sich bewerben um + Akkusativ.' },
        { german: 'Wir beschweren uns über den schlechten Service.', english: 'über + Akkusativ.', breakdown: 'sich beschweren über + Akkusativ.' },
        { german: 'Ich nehme an einem Deutschkurs teil.', english: 'an + Dativ — und „teil“ steht am Ende.', breakdown: 'teilnehmen an + Dativ.' },
        { german: 'Das hängt von der Versicherung ab.', english: 'von + Dativ — und „ab“ steht am Ende.', breakdown: 'abhängen von + Dativ.' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: '„über“ für etwas, das schon da ist. „auf“ für etwas in der Zukunft.', breakdown: 'sich freuen über + Akkusativ.' },
        { german: 'Ich freue mich schon auf den Urlaub.', english: '„auf“ zeigt in die Zukunft.', breakdown: 'sich freuen auf + Akkusativ.' },
        { german: 'Wir warten seit zwanzig Minuten auf den Bus.', english: 'warten auf steht immer mit dem Akkusativ.', breakdown: 'auf + Akkusativ.' },
        { german: 'Ich interessiere mich sehr für alte Filme.', english: 'sich interessieren für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Ich habe Angst vor der Prüfung.', english: 'Angst haben vor + Dativ.', breakdown: 'vor + Dativ.' },
        { german: 'Ich denke oft an meine Familie.', english: 'denken an + Akkusativ — auch bei Personen.', breakdown: 'an + Akkusativ.' },
        { german: 'Erinnerst du dich an den Termin?', english: 'sich erinnern an + Akkusativ.', breakdown: 'an + Akkusativ.' },
        { german: 'Ich muss mich noch an das Wetter gewöhnen.', english: 'sich gewöhnen an + Akkusativ.', breakdown: 'an + Akkusativ.' },
        { german: 'Wir haben gestern lange über das Problem gesprochen.', english: 'sprechen über + Akkusativ.', breakdown: 'über + Akkusativ.' },
        { german: 'Ich ärgere mich über den langen Weg.', english: 'sich ärgern über + Akkusativ.', breakdown: 'über + Akkusativ.' },
        { german: 'Wir fangen morgen mit dem neuen Projekt an.', english: 'anfangen mit + Dativ; „an“ steht am Ende.', breakdown: 'mit + Dativ.' },
        { german: 'Ich habe mich bei der Nachbarin nach dem Weg erkundigt.', english: 'sich erkundigen nach + Dativ.', breakdown: 'nach + Dativ.' },
        { german: 'Vielen Dank — ich bedanke mich für Ihre Hilfe.', english: 'sich bedanken für + Akkusativ.', breakdown: 'für + Akkusativ.' }
      ],
      comparisons: [
        { concept: 'Die Präposition ist nicht logisch', explanation: 'Du kannst die Präposition nicht aus deiner Sprache übersetzen. Lerne sie einfach mit dem Verb zusammen.' },
        { concept: 'Nach Präposition sortieren', explanation: 'auf, über, für und um stehen fast immer mit dem Akkusativ. mit, von, vor und nach stehen immer mit dem Dativ. „an“ kann beides — deshalb lernst du dort den ganzen Ausdruck.' },
        { concept: 'sich freuen auf oder über?', explanation: 'auf = etwas kommt noch: Ich freue mich auf den Urlaub. über = etwas ist schon da: Ich freue mich über dein Geschenk.' },
        { concept: 'an + Akkusativ oder an + Dativ?', explanation: 'denken an, sich erinnern an, sich gewöhnen an → Akkusativ. teilnehmen an, arbeiten an, leiden an → Dativ.' }
      ],
      quickSummary: [
        'Lerne Verb + Präposition + Fall zusammen.',
        'sich kümmern und sich bewerben stehen mit „um“.',
        'teilnehmen an steht mit dem Dativ.',
        'abhängen von steht mit dem Dativ.',
        'Die Präposition hat keine eigene Bedeutung — nicht übersetzen.',
        'auf, über, für, um → meistens Akkusativ.',
        'mit, von, vor, nach → immer Dativ.',
        '„an“ kann Akkusativ oder Dativ sein.',
        'sich freuen auf = Zukunft, sich freuen über = jetzt.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche Präposition steht nach „sich kümmern“?', answer: 'um', explanation: 'sich kümmern um + Akkusativ.' },
        { question: 'Hat die Präposition hier eine eigene Bedeutung?', answer: 'Nein, sie gehört fest zum Verb.', explanation: 'Deshalb kann man sie nicht übersetzen.' },
        { question: 'Welche Präpositionen stehen fast immer mit dem Akkusativ?', answer: 'auf, über, für und um.', explanation: 'warten auf, sprechen über, sorgen für, bitten um.' },
        { question: 'Welche Präpositionen stehen immer mit dem Dativ?', answer: 'mit, von, vor und nach.', explanation: 'anfangen mit, abhängen von, Angst haben vor, fragen nach.' },
        { question: 'Welche Präposition kann beide Fälle haben?', answer: '„an“.', explanation: 'denken an + Akkusativ, teilnehmen an + Dativ.' },
        { question: 'Was ist der Unterschied zwischen „sich freuen auf“ und „sich freuen über“?', answer: 'auf = Zukunft, über = etwas ist schon da.', explanation: 'Ich freue mich auf den Urlaub. Ich freue mich über dein Geschenk.' },
        { question: 'Welche Präposition steht nach „warten“?', answer: 'auf + Akkusativ.', explanation: 'Ich warte auf den Bus.' },
        { question: 'Welche Präposition steht nach „sich interessieren“?', answer: 'für + Akkusativ.', explanation: 'Ich interessiere mich für Musik.' },
        { question: 'Welche Präposition steht nach „Angst haben“?', answer: 'vor + Dativ.', explanation: 'Ich habe Angst vor der Prüfung.' },
        { question: 'Welche Präposition steht nach „denken“ bei einer Person?', answer: 'an + Akkusativ.', explanation: 'Ich denke oft an dich.' },
        { question: 'Wo steht die Vorsilbe bei einem trennbaren Verb?', answer: 'Am Satzende.', explanation: 'Ich nehme an dem Kurs teil.' },
        { question: 'Wie lernst du diese Ausdrücke am besten?', answer: 'In Gruppen nach der Präposition.', explanation: 'Alle mit „auf“ zusammen, alle mit „über“ zusammen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich bewerbe mich ___ die Stelle.', answer: 'um', explanation: 'Der feste Ausdruck ist „sich bewerben um“.' },
        { sentence: 'Ich kümmere mich ___ die Rechnung.', answer: 'um', explanation: 'sich kümmern um + Akkusativ.' },
        { sentence: 'Wir beschweren uns ___ den schlechten Service.', answer: 'über', explanation: 'sich beschweren über + Akkusativ.' },
        { sentence: 'Ich nehme ___ einem Deutschkurs teil.', answer: 'an', explanation: 'teilnehmen an + Dativ.' },
        { sentence: 'Das hängt ___ der Versicherung ab.', answer: 'von', explanation: 'abhängen von + Dativ.' },
        { sentence: 'Wir warten seit zwanzig Minuten ___ den Bus.', answer: 'auf', explanation: 'warten auf + Akkusativ.' },
        { sentence: 'Ich interessiere mich sehr ___ alte Filme.', answer: 'für', explanation: 'sich interessieren für + Akkusativ.' },
        { sentence: 'Ich habe Angst ___ der Prüfung.', answer: 'vor', explanation: 'Angst haben vor + Dativ.' },
        { sentence: 'Ich denke oft ___ meine Familie.', answer: 'an', explanation: 'denken an + Akkusativ.' },
        { sentence: 'Erinnerst du dich ___ den Termin?', answer: 'an', explanation: 'sich erinnern an + Akkusativ.' },
        { sentence: 'Wir haben lange ___ das Problem gesprochen.', answer: 'über', explanation: 'sprechen über + Akkusativ.' },
        { sentence: 'Wir fangen morgen ___ dem neuen Projekt an.', answer: 'mit', explanation: 'anfangen mit + Dativ.' },
        { sentence: 'Ich bedanke mich ___ Ihre Hilfe.', answer: 'für', explanation: 'sich bedanken für + Akkusativ.' },
        { sentence: 'Ich freue mich schon ___ den Urlaub. (Zukunft)', answer: 'auf', explanation: '„auf“ zeigt in die Zukunft.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Ausdruck.', options: ['teilnehmen an einem Kurs', 'teilnehmen auf einen Kurs', 'teilnehmen über einen Kurs'], correctIndex: 0, explanation: 'teilnehmen an + Dativ.' },
        { question: 'Welche Präposition passt? Ich warte ___ den Bus.', options: ['für', 'auf', 'über'], correctIndex: 1, explanation: 'warten auf + Akkusativ.' },
        { question: 'Welche Präposition passt? Ich interessiere mich ___ Musik.', options: ['über', 'für', 'an'], correctIndex: 1, explanation: 'sich interessieren für + Akkusativ.' },
        { question: 'Welche Präposition passt? Ich habe Angst ___ der Prüfung.', options: ['von', 'vor', 'für'], correctIndex: 1, explanation: 'Angst haben vor + Dativ.' },
        { question: 'Welcher Satz zeigt die Zukunft?', options: ['Ich freue mich über den Urlaub.', 'Ich freue mich auf den Urlaub.', 'Ich freue mich für den Urlaub.'], correctIndex: 1, explanation: '„auf“ zeigt in die Zukunft.' },
        { question: 'Welcher Satz passt zu einem Geschenk, das du schon hast?', options: ['Ich freue mich auf dein Geschenk.', 'Ich freue mich über dein Geschenk.', 'Ich freue mich für dein Geschenk.'], correctIndex: 1, explanation: '„über“ steht für etwas, das schon da ist.' },
        { question: 'Welche Präpositionen stehen immer mit dem Dativ?', options: ['auf, über, für', 'mit, von, vor, nach', 'um, an, in'], correctIndex: 1, explanation: 'anfangen mit, abhängen von, Angst haben vor.' },
        { question: 'Welcher Ausdruck steht mit dem Dativ?', options: ['denken an', 'teilnehmen an', 'sich erinnern an'], correctIndex: 1, explanation: 'teilnehmen an + Dativ, die anderen mit Akkusativ.' },
        { question: 'Welche Präposition passt? Ich denke oft ___ dich.', options: ['über', 'an', 'für'], correctIndex: 1, explanation: 'denken an + Akkusativ.' },
        { question: 'Welche Präposition passt? Wir fangen ___ dem Projekt an.', options: ['mit', 'auf', 'von'], correctIndex: 0, explanation: 'anfangen mit + Dativ.' },
        { question: 'Welcher Satz ist richtig?', options: ['Ich bewerbe mich für die Stelle.', 'Ich bewerbe mich um die Stelle.', 'Ich bewerbe mich auf die Stelle.'], correctIndex: 1, explanation: 'sich bewerben um + Akkusativ.' },
        { question: 'Warum kannst du die Präposition nicht übersetzen?', options: [
            'Weil sie immer falsch ist.',
            'Weil sie fest zum Verb gehört und keine eigene Bedeutung hat.',
            'Weil sie im Deutschen fehlt.'
          ], correctIndex: 1, explanation: 'Deshalb lernst du den ganzen Ausdruck.' },
        { question: 'Wo steht „teil“ in „teilnehmen an“?', options: ['direkt nach dem Verb', 'am Satzende', 'vor der Präposition'], correctIndex: 1, explanation: 'Ich nehme an dem Kurs teil.' },
        { question: 'Welche Präposition passt? Ich bedanke mich ___ Ihre Hilfe.', options: ['für', 'über', 'um'], correctIndex: 0, explanation: 'sich bedanken für + Akkusativ.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Versicherung entscheidet das. (mit „abhängen von“)', correctAnswer: 'Das hängt von der Versicherung ab.', explanation: 'abhängen von + Dativ; die Vorsilbe „ab“ steht am Ende.' },
        { prompt: 'Sag: Du kümmerst dich um die Rechnung.', correctAnswer: 'Ich kümmere mich um die Rechnung.', explanation: 'sich kümmern um + Akkusativ.' },
        { prompt: 'Sag: Du bewirbst dich um eine Stelle bei der Bank.', correctAnswer: 'Ich bewerbe mich um eine Stelle bei der Bank.', explanation: 'sich bewerben um + Akkusativ.' },
        { prompt: 'Sag: Ihr beschwert euch über den schlechten Service.', correctAnswer: 'Wir beschweren uns über den schlechten Service.', explanation: 'sich beschweren über + Akkusativ.' },
        { prompt: 'Sag: Du nimmst an einem Deutschkurs teil.', correctAnswer: 'Ich nehme an einem Deutschkurs teil.', explanation: '„teil“ steht am Satzende.' },
        { prompt: 'Sag: Du wartest seit zwanzig Minuten auf den Bus.', correctAnswer: 'Ich warte seit zwanzig Minuten auf den Bus.', explanation: 'warten auf + Akkusativ.' },
        { prompt: 'Sag: Du hast Angst vor der Prüfung.', correctAnswer: 'Ich habe Angst vor der Prüfung.', explanation: 'Angst haben vor + Dativ.' },
        { prompt: 'Sag über die Zukunft: Du freust dich auf den Urlaub.', correctAnswer: 'Ich freue mich schon auf den Urlaub.', explanation: '„auf“ zeigt in die Zukunft.' },
        { prompt: 'Sag: Ihr fangt morgen mit dem neuen Projekt an.', correctAnswer: 'Wir fangen morgen mit dem neuen Projekt an.', explanation: 'anfangen mit + Dativ; „an“ am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'sich kümmern', back: 'sich kümmern um + Akkusativ' },
      { front: 'sich bewerben', back: 'sich bewerben um eine Stelle' },
      { front: 'Die Grundidee', back: 'Die Präposition gehört fest zum Verb — nicht übersetzen, sondern lernen.' },
      { front: 'auf + Akkusativ', back: 'warten auf, sich freuen auf, achten auf, sich vorbereiten auf' },
      { front: 'über + Akkusativ', back: 'sprechen über, sich ärgern über, sich beschweren über, nachdenken über' },
      { front: 'für + Akkusativ', back: 'sich interessieren für, sich bedanken für, sorgen für' },
      { front: 'um + Akkusativ', back: 'sich kümmern um, sich bewerben um, bitten um' },
      { front: 'an + Akkusativ', back: 'denken an, sich erinnern an, sich gewöhnen an' },
      { front: 'an + Dativ', back: 'teilnehmen an, arbeiten an, leiden an' },
      { front: 'Immer Dativ', back: 'mit, von, vor, nach: anfangen mit, abhängen von, Angst haben vor, fragen nach' },
      { front: 'auf oder über?', back: 'sich freuen auf = Zukunft · sich freuen über = jetzt' },
      { front: 'Trennbare Verben', back: 'Die Vorsilbe steht am Ende: Ich nehme an dem Kurs teil.' }
    ],
    relatedTopics: [
      'b1-da-wo-compounds',
      'b1-reflexive-verbs-with-prepositions',
      'b1-a2-adjectives-prepositions-bridge',
      'b1-adjective-preposition-patterns'
    ]
  }),
  createB1Topic({
    id: 'b1-da-wo-compounds',
    category: 'Verb Patterns',
    title: 'Die Formen mit da(r)- und wo(r)-',
    shortDescription: 'darauf, daran, damit, worauf, woran und womit — für Sachen und Ideen.',
    whyItMatters: 'Mit diesen Formen klingt dein Deutsch viel natürlicher. Das gilt, wenn du auf ein Thema, ein Problem oder einen Plan zurückkommst.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['a2-preposition-question-words', 'b1-verbs-with-prepositions-depth'],
    tags: ['da-compounds', 'wo-compounds', 'prepositions', 'pronomen'],
    lesson: {
      overview: 'Die da(r)-Formen zeigen zurück auf eine Sache. Die wo(r)-Formen fragen nach einer Sache.',
      coreRule: 'da(r)- + Präposition für „es/das“ bei Sachen. wo(r)- + Präposition für die Frage nach einer Sache.',
      detailedExplanation: [
        '„darauf“ steht für „auf die Sache“: Ich warte auf den Bescheid. → Ich warte darauf.',
        '„damit“ steht für „mit der Sache“: Ich bin damit zufrieden.',
        '„daran“ steht für „an die Sache“: Ich denke daran.',
        '„worauf“ fragt nach einer Sache: Worauf wartest du?',
        'Bei PERSONEN nimmst du Präposition + Pronomen — nie eine da/wo-Form: auf ihn, mit ihr, auf wen.',
        'Die Regel ist also einfach: Sache oder Person? Das entscheidet alles.',
        'Sache → da(r)- oder wo(r)-. Person → Präposition + Pronomen oder Präposition + wen/wem.',
        'Das -r- kommt nur, wenn die Präposition mit einem Vokal beginnt.',
        'Mit -r-: darauf, daran, darüber, darum, darin, darunter. Und: worauf, woran, worüber, worin.',
        'Ohne -r-: damit, davon, dafür, dazu, danach, dabei. Und: womit, wovon, wofür, wozu.',
        'Der Grund ist nur die Aussprache. „daauf“ wäre schwer zu sprechen, „darauf“ ist leichter.',
        'Es gibt noch eine zweite Funktion. Eine da-Form kann auf einen ganzen Nebensatz zeigen.',
        'Beispiel: Ich freue mich darüber, dass du kommst. Das „darüber“ kündigt den dass-Satz an.',
        'Genauso mit einem zu-Infinitiv: Ich denke daran, morgen anzurufen.',
        'Diese Struktur ist auf B1 sehr wichtig. Das Verb braucht seine Präposition, aber danach kommt ein ganzer Satz.',
        'Deshalb steht die da-Form als Platzhalter im Hauptsatz, und der Nebensatz folgt.',
        'Ohne diese Form klingt der Satz falsch: nicht „Ich freue mich, dass du kommst“ bei „sich freuen über“.',
        'Bei Fragen im Nebensatz gilt das Gleiche: Ich weiß nicht, worauf ich achten muss.',
        'Kurz gesagt: da(r)- zeigt zurück oder nach vorn, wo(r)- fragt — und beides nur bei Sachen.'
      ],
      structurePatterns: [
        'warten auf etwas → darauf warten / worauf warten?',
        'zufrieden sein mit etwas → damit zufrieden sein / womit zufrieden?',
        'denken an etwas → daran denken / woran denken?',
        'sich freuen über etwas → sich darüber freuen / worüber?',
        'Mit -r- (Vokal): darauf, daran, darüber, darum, worin',
        'Ohne -r- (Konsonant): damit, davon, dafür, dazu, womit',
        'Platzhalter + dass-Satz: Ich freue mich darüber, dass du kommst.',
        'Platzhalter + zu-Infinitiv: Ich denke daran, morgen anzurufen.',
        'Person: auf ihn, mit ihr, auf wen, mit wem'
      ],
      memoryTips: [
        'da(r)- zeigt zurück, wo(r)- fragt.',
        'Beginnt die Präposition mit einem Vokal, kommt ein -r- dazu: darauf, daran, darüber.',
        'Sache oder Person? Das ist die erste Frage.',
        'Personen bekommen nie eine da- oder wo-Form.',
        'Eine da-Form kann auch einen dass-Satz ankündigen.',
        'Das -r- gibt es nur wegen der Aussprache.'
      ],
      commonMistakes: [
        { mistake: '„darauf“ für eine Person benutzen.', whyWrong: 'da-Formen stehen nur für Sachen und Ideen, nie für Personen.', correctForm: 'Ich warte auf ihn.' },
        { mistake: 'Das -r- vor einem Vokal vergessen.', whyWrong: 'Das -r- macht die Aussprache leichter.', correctForm: 'darauf, daran, darüber' },
        { mistake: 'Die Präposition und das Pronomen getrennt lassen.', whyWrong: 'Bei Sachen zieht man beides zu einer da-Form zusammen.', correctForm: 'Ich freue mich darüber.' },
        { mistake: '„Ich warte auf es“ sagen.', whyWrong: 'Für eine Sache nimmt man die da-Form, nicht „es“.', correctForm: 'Ich warte darauf.' },
        { mistake: '„Ich freue mich, dass du kommst“ bei „sich freuen über“.', whyWrong: 'Das Verb braucht seine Präposition. Sie steht als da-Form im Hauptsatz.', correctForm: 'Ich freue mich darüber, dass du kommst.' },
        { mistake: '„damit“ statt „darüber“ benutzen.', whyWrong: 'Die da-Form muss zur Präposition des Verbs passen.', correctForm: 'Ich ärgere mich darüber.' },
        { mistake: '„dafür“ statt „darauf“ bei „warten“.', whyWrong: 'warten steht mit „auf“, also heißt die Form „darauf“.', correctForm: 'Ich warte darauf.' }
      ],
      examples: [
        { german: 'Ich warte auf den Bescheid. Ich warte darauf.', english: 'auf + Sache → darauf.', breakdown: 'warten auf → darauf.' },
        { german: 'Worauf wartest du?', english: 'Die Frage nach einer Sache.', breakdown: 'auf + Frage → worauf.' },
        { german: 'Ich bin mit der Lösung zufrieden. Ich bin damit zufrieden.', english: 'mit + Sache → damit (kein -r-, weil „mit“ mit einem Konsonanten beginnt).', breakdown: 'mit → damit.' },
        { german: 'Womit bist du zufrieden?', english: 'Die Frage: mit + Sache → womit.', breakdown: 'mit + Frage → womit.' },
        { german: 'Denk bitte an den Termin. Denk bitte daran.', english: 'an + Sache → daran.', breakdown: 'an → daran.' },
        { german: 'Ich freue mich über die Antwort. Ich freue mich darüber.', english: 'über + Sache → darüber.', breakdown: 'über → darüber.' },
        { german: 'Ich warte auf meinen Kollegen. Ich warte auf ihn.', english: 'Bei einer Person nimmt man das Pronomen.', breakdown: 'Person → auf ihn.' },
        { german: 'Auf wen wartest du?', english: 'Die Frage nach einer Person.', breakdown: 'auf + wen (Akkusativ).' },
        { german: 'Mit wem hast du gesprochen?', english: '„mit“ verlangt den Dativ: mit wem.', breakdown: 'mit + wem (Dativ).' },
        { german: 'Ich freue mich darüber, dass du kommst.', english: 'Die da-Form kündigt den dass-Satz an.', breakdown: 'darüber + dass-Satz.' },
        { german: 'Ich denke daran, morgen anzurufen.', english: 'Die da-Form kündigt einen zu-Infinitiv an.', breakdown: 'daran + zu-Infinitiv.' },
        { german: 'Wir haben lange darüber gesprochen.', english: 'über + Sache → darüber.', breakdown: 'sprechen über → darüber.' },
        { german: 'Ich habe mich noch nicht daran gewöhnt.', english: 'sich gewöhnen an → daran.', breakdown: 'an → daran.' },
        { german: 'Wofür brauchst du das Formular?', english: 'für beginnt mit einem Konsonanten — kein -r-.', breakdown: 'für → wofür.' },
        { german: 'Davon habe ich nichts gewusst.', english: 'von + Sache → davon.', breakdown: 'von → davon.' },
        { german: 'Ich interessiere mich sehr dafür.', english: 'sich interessieren für → dafür.', breakdown: 'für → dafür.' },
        { german: 'Woran erkennt man ein gutes Angebot?', english: 'an beginnt mit einem Vokal — mit -r-.', breakdown: 'an → woran.' },
        { german: 'Ich habe Angst davor.', english: 'Angst haben vor → davor.', breakdown: 'vor → davor.' }
      ],
      comparisons: [
        { concept: 'Sache oder Person?', explanation: 'Bei Sachen: da/wo-Formen. Bei Personen: Präposition + Pronomen (auf ihn) oder Präposition + wen/wem (auf wen).' },
        { concept: 'Wann kommt das -r-?', explanation: 'Nur vor einem Vokal: darauf, daran, darüber, worin. Bei einem Konsonanten nicht: damit, davon, dafür, womit.' },
        { concept: 'Die zweite Funktion', explanation: 'Eine da-Form kann auch nach vorn zeigen und einen Nebensatz ankündigen: Ich freue mich darüber, dass du kommst. Ich denke daran, anzurufen.' },
        { concept: 'Welche da-Form?', explanation: 'Sie richtet sich nach der Präposition des Verbs. warten auf → darauf. sich ärgern über → darüber. Angst haben vor → davor.' }
      ],
      quickSummary: [
        'da(r)-Formen zeigen zurück auf eine Sache.',
        'wo(r)-Formen fragen nach einer Sache.',
        'Vor einem Vokal kommt ein -r- dazu.',
        'Bei Personen: auf ihn, mit ihr, auf wen, mit wem.',
        'Sache oder Person? Das ist die erste Frage.',
        'Die da-Form richtet sich nach der Präposition des Verbs.',
        'Eine da-Form kann auch einen dass-Satz ankündigen.',
        'Auch vor einem zu-Infinitiv: Ich denke daran, anzurufen.',
        'Ohne -r-: damit, davon, dafür, dazu, womit, wofür.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wofür steht „darauf“?', answer: 'auf die Sache / auf das', explanation: 'Es zeigt zurück auf eine Sache mit der Präposition „auf“.' },
        { question: 'Was ist die erste Frage bei diesen Formen?', answer: 'Geht es um eine Sache oder um eine Person?', explanation: 'Sache → da/wo-Form. Person → Präposition + Pronomen.' },
        { question: 'Wann kommt ein -r- dazu?', answer: 'Wenn die Präposition mit einem Vokal beginnt.', explanation: 'darauf, daran, darüber — aber damit, davon.' },
        { question: 'Warum gibt es das -r- überhaupt?', answer: 'Wegen der Aussprache.', explanation: '„daauf“ wäre schwer zu sprechen.' },
        { question: 'Wie fragst du nach einer Person mit „auf“?', answer: 'Auf wen?', explanation: '„auf“ verlangt den Akkusativ.' },
        { question: 'Wie fragst du nach einer Person mit „mit“?', answer: 'Mit wem?', explanation: '„mit“ verlangt den Dativ.' },
        { question: 'Welche zweite Funktion hat eine da-Form?', answer: 'Sie kann einen Nebensatz ankündigen.', explanation: 'Ich freue mich darüber, dass du kommst.' },
        { question: 'Wie heißt die da-Form zu „warten auf“?', answer: 'darauf', explanation: 'Sie richtet sich nach der Präposition des Verbs.' },
        { question: 'Wie heißt die da-Form zu „Angst haben vor“?', answer: 'davor', explanation: 'vor beginnt mit einem Konsonanten — kein -r-.' },
        { question: 'Wie heißt die wo-Form zu „sich interessieren für“?', answer: 'wofür', explanation: 'für beginnt mit einem Konsonanten.' },
        { question: 'Kannst du „darauf“ für eine Person benutzen?', answer: 'Nein, nie.', explanation: 'Bei Personen heißt es „auf ihn“.' },
        { question: 'Wie sagst du „Ich warte auf es“ richtig?', answer: 'Ich warte darauf.', explanation: 'Für Sachen nimmt man die da-Form.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich warte ___. (auf den Bescheid)', answer: 'darauf', explanation: 'warten auf → darauf.' },
        { sentence: 'Ich bin ___ zufrieden. (mit der Lösung)', answer: 'damit', explanation: 'mit + Sache → damit, ohne -r-.' },
        { sentence: 'Denk bitte ___. (an den Termin)', answer: 'daran', explanation: 'an + Sache → daran.' },
        { sentence: 'Ich freue mich ___. (über die Antwort)', answer: 'darüber', explanation: 'über + Sache → darüber.' },
        { sentence: '___ wartest du? (Frage nach einer Sache)', answer: 'Worauf', explanation: 'auf + Frage → worauf.' },
        { sentence: '___ bist du zufrieden? (Frage nach einer Sache)', answer: 'Womit', explanation: 'mit + Frage → womit.' },
        { sentence: 'Ich warte auf ___. (mein Kollege, Person)', answer: 'ihn', explanation: 'Bei Personen nimmt man das Pronomen.' },
        { sentence: 'Auf ___ wartest du? (Frage nach einer Person)', answer: 'wen', explanation: '„auf“ verlangt den Akkusativ.' },
        { sentence: 'Mit ___ hast du gesprochen? (Frage nach einer Person)', answer: 'wem', explanation: '„mit“ verlangt den Dativ.' },
        { sentence: 'Ich freue mich ___, dass du kommst.', answer: 'darüber', explanation: 'Die da-Form kündigt den dass-Satz an.' },
        { sentence: 'Ich denke ___, morgen anzurufen.', answer: 'daran', explanation: 'Die da-Form kündigt den zu-Infinitiv an.' },
        { sentence: '___ brauchst du das Formular? (für, Frage)', answer: 'Wofür', explanation: 'für beginnt mit einem Konsonanten — kein -r-.' },
        { sentence: 'Ich habe Angst ___. (vor der Prüfung)', answer: 'davor', explanation: 'vor + Sache → davor.' },
        { sentence: 'Ich interessiere mich sehr ___. (für den Kurs)', answer: 'dafür', explanation: 'für + Sache → dafür.' }
      ],
      multipleChoice: [
        { question: 'Welche Frage fragt nach einer Sache?', options: ['Auf wen wartest du?', 'Worauf wartest du?', 'Auf ihn wartest du?'], correctIndex: 1, explanation: '„worauf“ fragt nach einer Sache.' },
        { question: 'Welche Frage fragt nach einer Person?', options: ['Worauf wartest du?', 'Auf wen wartest du?', 'Wofür wartest du?'], correctIndex: 1, explanation: 'Bei Personen: Präposition + wen/wem.' },
        { question: 'Welche Form ist richtig? (auf + Sache)', options: ['daauf', 'darauf', 'da auf'], correctIndex: 1, explanation: 'Vor einem Vokal kommt ein -r-.' },
        { question: 'Welche Form ist richtig? (mit + Sache)', options: ['darmit', 'damit', 'da mit'], correctIndex: 1, explanation: '„mit“ beginnt mit einem Konsonanten — kein -r-.' },
        { question: 'Wie sagst du „Ich warte auf es“ richtig?', options: ['Ich warte auf es.', 'Ich warte darauf.', 'Ich warte dafür.'], correctIndex: 1, explanation: 'Für Sachen nimmt man die da-Form.' },
        { question: 'Welcher Satz mit einer Person ist richtig?', options: ['Ich warte darauf.', 'Ich warte auf ihn.', 'Ich warte darum.'], correctIndex: 1, explanation: 'Personen bekommen nie eine da-Form.' },
        { question: 'Welcher Satz kündigt einen dass-Satz richtig an?', options: [
            'Ich freue mich, dass du kommst.',
            'Ich freue mich darüber, dass du kommst.',
            'Ich freue mich damit, dass du kommst.'
          ], correctIndex: 1, explanation: 'sich freuen über → darüber als Platzhalter.' },
        { question: 'Welche da-Form passt zu „Angst haben vor“?', options: ['darauf', 'davor', 'dafür'], correctIndex: 1, explanation: 'Die Form richtet sich nach der Präposition des Verbs.' },
        { question: 'Welche da-Form passt zu „sich interessieren für“?', options: ['dafür', 'darüber', 'daran'], correctIndex: 0, explanation: 'für → dafür.' },
        { question: 'Welche Form hat KEIN -r-?', options: ['darüber', 'daran', 'davon'], correctIndex: 2, explanation: '„von“ beginnt mit einem Konsonanten.' },
        { question: 'Warum gibt es das -r-?', options: ['aus Grammatikgründen', 'wegen der Aussprache', 'nur im Plural'], correctIndex: 1, explanation: '„daauf“ wäre schwer zu sprechen.' },
        { question: 'Welcher Satz mit einem zu-Infinitiv ist richtig?', options: [
            'Ich denke, morgen anzurufen.',
            'Ich denke daran, morgen anzurufen.',
            'Ich denke darüber, morgen anzurufen.'
          ], correctIndex: 1, explanation: 'denken an → daran.' },
        { question: 'Wie fragst du nach einer Sache mit „an“?', options: ['woran', 'wovon', 'wofür'], correctIndex: 0, explanation: 'an beginnt mit einem Vokal — mit -r-.' },
        { question: 'Wovon hängt die Wahl der da-Form ab?', options: [
            'vom Genus des Nomens',
            'von der Präposition des Verbs',
            'vom Fall'
          ], correctIndex: 1, explanation: 'warten auf → darauf, sich ärgern über → darüber.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du bist mit der Lösung zufrieden. (mit einer da-Form)', correctAnswer: 'Ich bin damit zufrieden.', explanation: 'zufrieden mit → damit zufrieden.' },
        { prompt: 'Sag mit einer da-Form: Du wartest auf den Bescheid.', correctAnswer: 'Ich warte darauf.', explanation: 'warten auf → darauf.' },
        { prompt: 'Sag mit einer da-Form: Du freust dich über die Antwort.', correctAnswer: 'Ich freue mich darüber.', explanation: 'über + Sache → darüber.' },
        { prompt: 'Sag mit einer da-Form: Du hast Angst vor der Prüfung.', correctAnswer: 'Ich habe Angst davor.', explanation: 'vor + Sache → davor.' },
        { prompt: 'Sag mit einem Pronomen: Du wartest auf deinen Kollegen.', correctAnswer: 'Ich warte auf ihn.', explanation: 'Bei Personen nimmt man das Pronomen.' },
        { prompt: 'Frag nach einer Sache: Du wartest auf etwas.', correctAnswer: 'Worauf wartest du?', explanation: 'auf + Frage → worauf.' },
        { prompt: 'Frag nach einer Person: Du wartest auf jemanden.', correctAnswer: 'Auf wen wartest du?', explanation: 'Bei Personen: Präposition + wen.' },
        { prompt: 'Bau den Satz mit Platzhalter: Du freust dich. Grund: Er kommt.', correctAnswer: 'Ich freue mich darüber, dass er kommt.', explanation: 'Die da-Form kündigt den dass-Satz an.' },
        { prompt: 'Bau den Satz mit Platzhalter: Du denkst an das Anrufen morgen.', correctAnswer: 'Ich denke daran, morgen anzurufen.', explanation: 'daran + zu-Infinitiv.' }
      ]
    },
    reviewCards: [
      { front: 'warten auf: Sache und Frage', back: 'darauf / worauf' },
      { front: 'mit: Sache und Frage', back: 'damit / womit' },
      { front: 'Die erste Frage', back: 'Sache oder Person? Person bekommt nie eine da-Form.' },
      { front: 'Wann -r-?', back: 'Nur vor einem Vokal: darauf, daran, darüber, worin' },
      { front: 'Ohne -r-', back: 'damit, davon, dafür, dazu, womit, wofür' },
      { front: 'Personen', back: 'auf ihn, mit ihr · Auf wen? Mit wem?' },
      { front: 'Zweite Funktion', back: 'Platzhalter für einen dass-Satz: Ich freue mich darüber, dass du kommst.' },
      { front: 'Mit zu-Infinitiv', back: 'Ich denke daran, morgen anzurufen.' },
      { front: 'Welche da-Form?', back: 'Sie richtet sich nach der Präposition des Verbs.' },
      { front: 'Angst haben vor', back: 'davor · Wovor?' },
      { front: 'sich interessieren für', back: 'dafür · Wofür?' },
      { front: 'Warum das -r-?', back: 'Nur wegen der Aussprache.' }
    ],
    relatedTopics: [
      'b1-verbs-with-prepositions-depth',
      'b1-indirect-questions-review',
      'b1-reflexive-verbs-with-prepositions',
      'b1-pronoun-reference-clarity'
    ]
  }),
  createB1Topic({
    id: 'b1-lassen-brauchen-patterns',
    category: 'Verb Patterns',
    title: 'Die Muster mit lassen und brauchen',
    shortDescription: '„lassen“ für Dinge, die jemand anders macht — und „nicht brauchen zu“ für: Es ist nicht nötig.',
    whyItMatters: 'Du brauchst diese Muster für Reparaturen, für Dienstleistungen, für Behördengänge und für Pflichten im Alltag.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['a2-lassen-basic', 'a2-brauchen'],
    tags: ['lassen', 'brauchen', 'verb patterns', 'dienstleistung'],
    lesson: {
      overview: '„lassen“ und „brauchen“ funktionieren fast wie Modalverben. Du brauchst sie in vielen Alltagssituationen.',
      coreRule: 'lassen + Objekt + Infinitiv: Jemand anders macht es für dich. nicht brauchen zu + Infinitiv: Es ist nicht nötig.',
      detailedExplanation: [
        '„Ich lasse mein Fahrrad reparieren“ heißt: Eine andere Person repariert es für mich.',
        '„lassen“ kann auch „erlauben“ heißen: Meine Chefin lässt mich früher gehen.',
        '„nicht brauchen zu“ heißt: Es ist nicht nötig. Du brauchst nicht zu warten.',
        'Im Gespräch sagt man einfacher: Du musst nicht warten.',
        'Im Perfekt bildet „lassen“ einen doppelten Infinitiv: Ich habe es reparieren lassen.',
        '„lassen“ hat also drei Bedeutungen. Erstens: eine Dienstleistung. Ich lasse die Haare schneiden.',
        'Zweitens: erlauben. Meine Eltern lassen mich nicht so lange draußen bleiben.',
        'Drittens: etwas irgendwo liegen lassen. Ich habe meinen Schlüssel zu Hause gelassen.',
        'In der dritten Bedeutung ist „lassen“ ein normales Verb. Dann heißt das Partizip „gelassen“.',
        'Bei den ersten beiden Bedeutungen steht ein zweites Verb dabei. Dann heißt es im Perfekt „lassen“.',
        'Vergleiche: Ich habe den Schlüssel gelassen. Aber: Ich habe den Schlüssel machen lassen.',
        'Die Formen von „lassen“ im Präsens: ich lasse, du lässt, er lässt, wir lassen, ihr lasst, sie lassen.',
        'Im Präteritum heißt es ließ: Ich ließ das Auto reparieren.',
        'Es gibt auch „sich lassen“ mit passiver Bedeutung: Das Fenster lässt sich nicht öffnen.',
        'Das heißt: Man kann das Fenster nicht öffnen. Diese Form ist sehr praktisch und kurz.',
        'Bei „brauchen“ ist die wichtigste Regel: Es steht fast nur mit „nicht“ oder „nur“.',
        'Ohne Verneinung nimmt man „müssen“: Du musst warten. Nicht: Du brauchst zu warten.',
        'Mit „nur“ geht es aber: Du brauchst nur anzurufen. Das heißt: Mehr ist nicht nötig.',
        'Bei einem trennbaren Verb steht das „zu“ in der Mitte: Du brauchst nicht anzurufen.',
        'Merke den Unterschied zu „müssen“: „Du musst nicht“ und „Du brauchst nicht zu“ bedeuten das Gleiche.'
      ],
      structurePatterns: [
        'lassen + Objekt + Infinitiv',
        'jemanden + Infinitiv + lassen',
        'nicht brauchen zu + Infinitiv',
        'haben + Infinitiv + lassen',
        'lassen Präsens: lasse, lässt, lässt, lassen, lasst, lassen',
        'lassen Präteritum: ließ',
        'sich lassen (passiv): Das Fenster lässt sich nicht öffnen.',
        'nur brauchen zu: Du brauchst nur anzurufen.',
        'Trennbar: nicht anzurufen brauchen'
      ],
      memoryTips: [
        '„lassen“ heißt fast immer: Eine andere Person macht die Arbeit.',
        '„brauchen zu“ steht fast nur in verneinten Sätzen.',
        'Drei Bedeutungen von lassen: machen lassen, erlauben, irgendwo lassen.',
        'Mit zweitem Verb → Perfekt mit „lassen“. Ohne zweites Verb → „gelassen“.',
        'Ohne „nicht“ oder „nur“ nimm „müssen“ statt „brauchen“.',
        '„sich lassen“ ist eine kurze Alternative zum Passiv.'
      ],
      commonMistakes: [
        { mistake: '„Ich lasse repariere mein Auto“ sagen.', whyWrong: 'Das zweite Verb muss als Infinitiv am Ende stehen.', correctForm: 'Ich lasse mein Auto reparieren.' },
        { mistake: '„brauchen zu“ nach einem Modalverb benutzen.', whyWrong: '„brauchen zu“ ist ein eigenes Muster und steht nicht nach einem Modalverb.', correctForm: 'Du brauchst nicht zu kommen. / Du musst nicht kommen.' },
        { mistake: 'Das „zu“ vergessen.', whyWrong: 'Im sorgfältigen Standarddeutsch steht bei „brauchen“ ein „zu“.', correctForm: 'Du brauchst nicht zu warten.' },
        { mistake: '„Du brauchst zu warten“ ohne Verneinung sagen.', whyWrong: '„brauchen zu“ steht fast nur mit „nicht“ oder „nur“.', correctForm: 'Du musst warten.' },
        { mistake: '„Ich habe das Auto reparieren gelassen“ sagen.', whyWrong: 'Mit einem zweiten Verb heißt das Partizip „lassen“, nicht „gelassen“.', correctForm: 'Ich habe das Auto reparieren lassen.' },
        { mistake: '„Du brauchst nicht zu anrufen“ sagen.', whyWrong: 'Bei einem trennbaren Verb steht das „zu“ in der Mitte.', correctForm: 'Du brauchst nicht anzurufen.' },
        { mistake: '„du lasst“ statt „du lässt“ sagen.', whyWrong: 'Bei „du“ und „er“ bekommt „lassen“ einen Umlaut.', correctForm: 'Du lässt das Auto reparieren.' }
      ],
      examples: [
        { german: 'Ich lasse mein Handy reparieren.', english: 'Eine Werkstatt repariert es — nicht ich selbst.', breakdown: 'lassen + Objekt + Infinitiv.' },
        { german: 'Wir lassen die Wohnung streichen.', english: 'Jemand anders streicht die Wohnung.', breakdown: 'lassen + Objekt + Infinitiv.' },
        { german: 'Meine Chefin lässt mich früher gehen.', english: 'Hier heißt „lassen“: erlauben.', breakdown: 'lassen = erlauben.' },
        { german: 'Du brauchst nicht zu warten.', english: 'Es ist nicht nötig.', breakdown: 'nicht brauchen zu + Infinitiv.' },
        { german: 'Sie braucht den Antrag nicht neu auszufüllen.', english: 'Bei einem trennbaren Verb steht das „zu“ in der Mitte: aus-zu-füllen.', breakdown: 'nicht brauchen zu + trennbares Verb.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: 'Im Perfekt stehen zwei Infinitive am Ende.', breakdown: 'haben + reparieren + lassen.' },
        { german: 'Ich lasse mir die Haare schneiden.', english: 'Eine Dienstleistung — der Friseur schneidet.', breakdown: 'lassen + Dativ + Infinitiv.' },
        { german: 'Du lässt das Auto in der Werkstatt reparieren.', english: 'Bei „du“ heißt es „lässt“ mit Umlaut.', breakdown: 'du lässt.' },
        { german: 'Ich habe meinen Schlüssel zu Hause gelassen.', english: 'Ohne zweites Verb heißt das Partizip „gelassen“.', breakdown: 'lassen als normales Verb.' },
        { german: 'Ich ließ das Auto letzte Woche reparieren.', english: 'Im Präteritum heißt es „ließ“.', breakdown: 'lassen → ließ.' },
        { german: 'Das Fenster lässt sich nicht öffnen.', english: 'Bedeutet: Man kann es nicht öffnen.', breakdown: 'sich lassen = passiv.' },
        { german: 'Das Problem lässt sich schnell lösen.', english: 'Eine kurze Alternative zum Passiv mit Modalverb.', breakdown: 'lässt sich + Infinitiv.' },
        { german: 'Du brauchst nur kurz anzurufen.', english: 'Mit „nur“ funktioniert „brauchen zu“ auch ohne Verneinung.', breakdown: 'nur brauchen zu.' },
        { german: 'Sie müssen den Antrag heute abgeben.', english: 'Ohne Verneinung nimmt man „müssen“.', breakdown: 'müssen statt brauchen.' },
        { german: 'Du musst nicht warten.', english: 'Die einfachere Variante im Gespräch.', breakdown: 'müssen + nicht.' },
        { german: 'Meine Eltern haben mich nicht gehen lassen.', english: 'Im Perfekt mit der Bedeutung „erlauben“.', breakdown: 'haben + gehen + lassen.' },
        { german: 'Lass mich bitte kurz ausreden.', english: 'Ein Imperativ mit „lassen“.', breakdown: 'Lass + mich + Infinitiv.' },
        { german: 'Wir lassen den Vertrag noch einmal prüfen.', english: 'Jemand anders prüft den Vertrag.', breakdown: 'lassen + Objekt + Infinitiv.' }
      ],
      comparisons: [
        { concept: 'selbst machen oder machen lassen?', explanation: '„Ich repariere das Handy“ — ich mache es selbst. „Ich lasse das Handy reparieren“ — jemand anders macht es.' },
        { concept: 'Die drei Bedeutungen von lassen', explanation: '1. Dienstleistung: Ich lasse die Haare schneiden. 2. Erlauben: Sie lässt mich früher gehen. 3. Zurücklassen: Ich habe den Schlüssel zu Hause gelassen.' },
        { concept: 'lassen oder gelassen im Perfekt?', explanation: 'Mit zweitem Verb: Ich habe es reparieren lassen. Ohne zweites Verb: Ich habe es zu Hause gelassen.' },
        { concept: 'brauchen oder müssen?', explanation: 'Mit „nicht“ oder „nur“ geht brauchen: Du brauchst nicht zu warten. Ohne Verneinung nimm müssen: Du musst warten.' }
      ],
      quickSummary: [
        'lassen + Infinitiv: erlauben oder etwas machen lassen.',
        'nicht brauchen zu: Es ist nicht nötig.',
        '„Du musst nicht“ ist die einfachere Variante im Gespräch.',
        'Im Perfekt bildet „lassen“ einen doppelten Infinitiv.',
        'Drei Bedeutungen: machen lassen, erlauben, zurücklassen.',
        'Ohne zweites Verb heißt das Partizip „gelassen“.',
        'du lässt, er lässt — mit Umlaut. Präteritum: ließ.',
        'sich lassen = eine kurze Passiv-Alternative.',
        'Ohne „nicht“ oder „nur“ nimm „müssen“.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „Ich lasse mein Auto reparieren“?', answer: 'Eine andere Person repariert das Auto für mich.', explanation: 'Ich mache es nicht selbst.' },
        { question: 'Welche drei Bedeutungen hat „lassen“?', answer: 'machen lassen, erlauben, zurücklassen.', explanation: 'Haare schneiden lassen · früher gehen lassen · den Schlüssel zu Hause lassen.' },
        { question: 'Wie heißt das Partizip mit einem zweiten Verb?', answer: 'lassen', explanation: 'Ich habe es reparieren lassen.' },
        { question: 'Wie heißt das Partizip ohne zweites Verb?', answer: 'gelassen', explanation: 'Ich habe den Schlüssel zu Hause gelassen.' },
        { question: 'Wie heißt „lassen“ bei „du“?', answer: 'du lässt', explanation: 'Bei du und er kommt ein Umlaut dazu.' },
        { question: 'Wie heißt „lassen“ im Präteritum?', answer: 'ließ', explanation: 'Ich ließ das Auto reparieren.' },
        { question: 'Was bedeutet „Das Fenster lässt sich nicht öffnen“?', answer: 'Man kann es nicht öffnen.', explanation: 'sich lassen ist eine kurze Passiv-Alternative.' },
        { question: 'Mit welchen Wörtern steht „brauchen zu“?', answer: 'Mit „nicht“ oder „nur“.', explanation: 'Ohne Verneinung nimmt man „müssen“.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: anzurufen.', explanation: 'Du brauchst nicht anzurufen.' },
        { question: 'Was bedeutet „Du brauchst nur anzurufen“?', answer: 'Mehr ist nicht nötig.', explanation: '„nur“ zeigt: Das reicht schon.' },
        { question: 'Was ist die einfachere Variante im Gespräch?', answer: 'Du musst nicht warten.', explanation: 'Sie bedeutet das Gleiche wie „Du brauchst nicht zu warten“.' },
        { question: 'Wo steht der Infinitiv nach „lassen“?', answer: 'Am Satzende.', explanation: 'Ich lasse mein Handy reparieren.' }
      ],
      fillInTheBlank: [
        { sentence: 'Du brauchst nicht ___ warten.', answer: 'zu', explanation: 'Im Standarddeutsch steht bei „brauchen“ ein „zu“.' },
        { sentence: 'Ich lasse mein Handy ___. (reparieren)', answer: 'reparieren', explanation: 'Der Infinitiv steht am Satzende.' },
        { sentence: 'Du ___ das Auto in der Werkstatt reparieren. (lassen)', answer: 'lässt', explanation: 'Bei „du“ kommt ein Umlaut dazu.' },
        { sentence: 'Ich habe mein Fahrrad reparieren ___. (lassen, Perfekt)', answer: 'lassen', explanation: 'Mit zweitem Verb heißt das Partizip „lassen“.' },
        { sentence: 'Ich habe meinen Schlüssel zu Hause ___. (lassen, ohne zweites Verb)', answer: 'gelassen', explanation: 'Ohne zweites Verb heißt es „gelassen“.' },
        { sentence: 'Ich ___ das Auto letzte Woche reparieren. (lassen, Präteritum)', answer: 'ließ', explanation: 'Im Präteritum heißt es „ließ“.' },
        { sentence: 'Das Fenster ___ sich nicht öffnen. (lassen)', answer: 'lässt', explanation: 'sich lassen mit passiver Bedeutung.' },
        { sentence: 'Das Problem lässt ___ schnell lösen. (Reflexivpronomen)', answer: 'sich', explanation: 'Eine kurze Alternative zum Passiv.' },
        { sentence: 'Du brauchst nicht ___. (anrufen, mit zu)', answer: 'anzurufen', explanation: 'Bei trennbaren Verben steht das „zu“ in der Mitte.' },
        { sentence: 'Du brauchst ___ kurz anzurufen. (Mehr ist nicht nötig.)', answer: 'nur', explanation: 'Mit „nur“ geht „brauchen zu“ ohne Verneinung.' },
        { sentence: 'Sie ___ den Antrag heute abgeben. (müssen, ohne Verneinung)', answer: 'müssen', explanation: 'Ohne „nicht“ oder „nur“ nimmt man „müssen“.' },
        { sentence: 'Meine Chefin ___ mich früher gehen. (lassen = erlauben)', answer: 'lässt', explanation: 'Hier bedeutet „lassen“ erlauben.' },
        { sentence: 'Wir ___ die Wohnung streichen. (lassen)', answer: 'lassen', explanation: 'Jemand anders streicht die Wohnung.' },
        { sentence: 'Ich lasse ___ die Haare schneiden. (ich, Dativ)', answer: 'mir', explanation: 'Bei einer Dienstleistung an dir steht der Dativ.' }
      ],
      multipleChoice: [
        { question: 'Wähle die richtige Struktur.', options: ['Ich lasse mein Handy reparieren.', 'Ich lasse repariere mein Handy.', 'Ich lasse mein Handy repariert.'], correctIndex: 0, explanation: 'lassen + Objekt + Infinitiv am Ende.' },
        { question: 'Welches Perfekt mit zweitem Verb ist richtig?', options: ['Ich habe das Auto reparieren gelassen.', 'Ich habe das Auto reparieren lassen.', 'Ich habe das Auto repariert lassen.'], correctIndex: 1, explanation: 'Mit zweitem Verb heißt das Partizip „lassen“.' },
        { question: 'Welches Perfekt ohne zweites Verb ist richtig?', options: ['Ich habe den Schlüssel zu Hause lassen.', 'Ich habe den Schlüssel zu Hause gelassen.', 'Ich bin den Schlüssel zu Hause gelassen.'], correctIndex: 1, explanation: 'Ohne zweites Verb heißt es „gelassen“.' },
        { question: 'Welche Form ist bei „du“ richtig?', options: ['du lasst', 'du lässt', 'du lässest'], correctIndex: 1, explanation: 'Bei du und er kommt ein Umlaut dazu.' },
        { question: 'Was bedeutet „Das Fenster lässt sich nicht öffnen“?', options: ['Das Fenster will nicht.', 'Man kann es nicht öffnen.', 'Man darf es nicht öffnen.'], correctIndex: 1, explanation: 'sich lassen ist eine Passiv-Alternative.' },
        { question: 'Welcher Satz mit „brauchen“ ist richtig?', options: ['Du brauchst zu warten.', 'Du brauchst nicht zu warten.', 'Du brauchst warten.'], correctIndex: 1, explanation: '„brauchen zu“ steht mit „nicht“ oder „nur“.' },
        { question: 'Welcher Satz mit einem trennbaren Verb ist richtig?', options: ['Du brauchst nicht zu anrufen.', 'Du brauchst nicht anzurufen.', 'Du brauchst nicht anrufen zu.'], correctIndex: 1, explanation: 'Das „zu“ steht in der Mitte.' },
        { question: 'Was sagst du ohne Verneinung?', options: ['Du brauchst zu warten.', 'Du musst warten.', 'Du brauchst warten.'], correctIndex: 1, explanation: 'Ohne „nicht“ oder „nur“ nimmt man „müssen“.' },
        { question: 'In welchem Satz heißt „lassen“ erlauben?', options: ['Ich lasse das Auto reparieren.', 'Meine Chefin lässt mich früher gehen.', 'Ich habe den Schlüssel gelassen.'], correctIndex: 1, explanation: 'Hier gibt jemand die Erlaubnis.' },
        { question: 'Welcher Satz beschreibt eine Dienstleistung?', options: ['Ich repariere mein Handy.', 'Ich lasse mein Handy reparieren.', 'Mein Handy ist repariert.'], correctIndex: 1, explanation: 'Jemand anders macht die Arbeit.' },
        { question: 'Wie heißt „lassen“ im Präteritum?', options: ['lasste', 'ließ', 'gelassen'], correctIndex: 1, explanation: 'Ich ließ das Auto reparieren.' },
        { question: 'Was bedeutet „Du brauchst nur anzurufen“?', options: ['Du darfst nicht anrufen.', 'Mehr als anrufen ist nicht nötig.', 'Du musst oft anrufen.'], correctIndex: 1, explanation: '„nur“ zeigt: Das reicht schon.' },
        { question: 'Wo steht der Infinitiv nach „lassen“?', options: ['direkt nach „lassen“', 'am Satzende', 'vor dem Objekt'], correctIndex: 1, explanation: 'Ich lasse mein Handy reparieren.' },
        { question: 'Welcher Satz bedeutet das Gleiche wie „Du musst nicht warten“?', options: ['Du darfst nicht warten.', 'Du brauchst nicht zu warten.', 'Du sollst warten.'], correctIndex: 1, explanation: 'Beide heißen: Es ist nicht nötig.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ein Maler streicht eure Wohnung. (mit „lassen“, mit „wir“)', correctAnswer: 'Wir lassen die Wohnung streichen.', explanation: 'lassen + Objekt + Infinitiv.' },
        { prompt: 'Sag: Eine Werkstatt repariert dein Handy. (mit „lassen“)', correctAnswer: 'Ich lasse mein Handy reparieren.', explanation: 'Der Infinitiv steht am Satzende.' },
        { prompt: 'Sag im Perfekt: Eine Werkstatt hat dein Fahrrad repariert. (mit „lassen“)', correctAnswer: 'Ich habe mein Fahrrad reparieren lassen.', explanation: 'Zwei Infinitive am Ende.' },
        { prompt: 'Sag: Es ist nicht nötig zu warten. (mit „brauchen zu“)', correctAnswer: 'Du brauchst nicht zu warten.', explanation: 'nicht brauchen zu + Infinitiv.' },
        { prompt: 'Sag das Gleiche einfacher. (mit „müssen“)', correctAnswer: 'Du musst nicht warten.', explanation: 'Die einfachere Variante im Gespräch.' },
        { prompt: 'Sag: Es ist nicht nötig anzurufen. (mit „brauchen zu“)', correctAnswer: 'Du brauchst nicht anzurufen.', explanation: 'Bei trennbaren Verben steht das „zu“ in der Mitte.' },
        { prompt: 'Sag mit „sich lassen“: Man kann das Fenster nicht öffnen.', correctAnswer: 'Das Fenster lässt sich nicht öffnen.', explanation: 'Eine kurze Passiv-Alternative.' },
        { prompt: 'Sag: Deine Chefin erlaubt dir, früher zu gehen. (mit „lassen“)', correctAnswer: 'Meine Chefin lässt mich früher gehen.', explanation: 'Hier heißt „lassen“ erlauben.' },
        { prompt: 'Sag im Präteritum: Du ließest das Auto reparieren.', correctAnswer: 'Ich ließ das Auto reparieren.', explanation: 'Im Präteritum heißt es „ließ“.' }
      ]
    },
    reviewCards: [
      { front: 'Jemand repariert mein Handy', back: 'mein Handy reparieren lassen' },
      { front: 'Es ist nicht nötig zu warten', back: 'Du brauchst nicht zu warten. / Du musst nicht warten.' },
      { front: 'Die drei Bedeutungen von lassen', back: 'machen lassen · erlauben · zurücklassen' },
      { front: 'Perfekt mit zweitem Verb', back: 'Ich habe es reparieren lassen.' },
      { front: 'Perfekt ohne zweites Verb', back: 'Ich habe den Schlüssel gelassen.' },
      { front: 'Formen von lassen', back: 'lasse, lässt, lässt, lassen, lasst, lassen · Präteritum: ließ' },
      { front: 'sich lassen', back: 'Das Fenster lässt sich nicht öffnen. = Man kann es nicht öffnen.' },
      { front: 'brauchen zu — wann?', back: 'Nur mit „nicht“ oder „nur“.' },
      { front: 'Ohne Verneinung', back: 'Nimm „müssen“: Du musst warten.' },
      { front: 'Trennbare Verben', back: 'Du brauchst nicht anzurufen. — zu in der Mitte' },
      { front: 'nur brauchen zu', back: 'Du brauchst nur anzurufen. = Mehr ist nicht nötig.' },
      { front: 'Wo steht der Infinitiv?', back: 'Nach „lassen“ immer am Satzende.' }
    ],
    relatedTopics: [
      'b1-double-infinitive-basics',
      'b1-haben-sein-zu-infinitive',
      'b1-man-vs-passive',
      'b1-passive-with-modals'
    ]
  }),
  createB1Topic({
    id: 'b1-scheinen-anfangen-aufhoeren-versuchen',
    category: 'Verb Patterns',
    title: 'scheinen, anfangen, aufhören, versuchen + zu',
    shortDescription: 'Häufige Verben, nach denen ein Infinitiv mit „zu“ folgt.',
    whyItMatters: 'Mit diesen Verben beschreibst du Versuche, den Anfang, das Ende und deinen Eindruck.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['a2-zu-infinitive-common'],
    tags: ['zu infinitive', 'verb patterns', 'satzbau'],
    lesson: {
      overview: 'Einige häufige Verben verbinden sich mit einer zweiten Handlung — immer mit „zu“ + Infinitiv.',
      coreRule: 'Nach versuchen, anfangen, aufhören und scheinen steht „zu“ + Infinitiv.',
      detailedExplanation: [
        'versuchen: Ich versuche, pünktlich zu kommen.',
        'anfangen: Ich fange an, Deutsch zu lernen.',
        'aufhören: Er hört auf, zu rauchen.',
        'scheinen (= es sieht so aus): Das Problem scheint gelöst zu sein.',
        'Bei trennbaren Verben steht „zu“ in der Mitte: anzurufen, aufzuhören, anzufangen.',
        'Diese Verben sind keine Modalverben. Deshalb brauchen sie das „zu“.',
        'Vergleiche: Ich will pünktlich kommen (Modalverb, kein zu). Ich versuche, pünktlich zu kommen (mit zu).',
        'Das ist der häufigste Fehler in diesem Thema. Merke dir die zwei Gruppen genau.',
        'Bei den meisten dieser Verben steht ein Komma vor dem zu-Satz.',
        'Ist der zu-Satz sehr kurz, kann das Komma auch fehlen: Er hört auf zu rauchen.',
        'Achtung: „scheinen“ funktioniert anders. Dort steht kein Komma.',
        'Bei „scheinen“ steht das „zu“ direkt vor dem Infinitiv am Satzende: Das Problem scheint gelöst zu sein.',
        '„scheinen“ heißt: Es sieht so aus. Es ist aber vielleicht nicht sicher.',
        'Beispiel: Er scheint müde zu sein. Das heißt: Ich glaube, er ist müde.',
        'Weitere Verben mit dem gleichen Muster: vergessen, vorhaben, beginnen, planen und hoffen.',
        'Beispiel: Ich habe vergessen, den Antrag abzuschicken. Ich habe vor, morgen anzurufen.',
        'Bei trennbaren Verben rutscht das „zu“ zwischen Vorsilbe und Verb.',
        'Also: anrufen → anzurufen, abschicken → abzuschicken, aufstehen → aufzustehen.',
        'Achtung: Auch das Hauptverb kann trennbar sein. Dann bleibt seine Vorsilbe vorn: Ich fange an, …',
        'Der zu-Satz hat kein eigenes Subjekt. Es ist immer das gleiche wie im Hauptsatz.'
      ],
      structurePatterns: [
        'versuchen, … zu + Infinitiv',
        'anfangen, … zu + Infinitiv',
        'aufhören, … zu + Infinitiv',
        'scheinen … zu + Infinitiv',
        'Trennbar: anrufen → anzurufen, abschicken → abzuschicken',
        'Modalverb: kein zu (Ich will kommen.)',
        'Weitere Verben: vergessen, vorhaben, planen, hoffen, beginnen',
        'scheinen: ohne Komma, zu direkt vor dem Infinitiv',
        'Der zu-Satz hat kein eigenes Subjekt.'
      ],
      memoryTips: [
        'Diese Verben öffnen eine zweite Handlung mit „zu“.',
        'Bei trennbaren Verben versteckt sich das „zu“ in der Mitte.',
        'Modalverb → kein zu. Diese Verben → immer zu.',
        'Bei „scheinen“ steht kein Komma.',
        '„scheinen“ heißt: Es sieht so aus, ist aber nicht sicher.',
        'Der zu-Satz hat immer das gleiche Subjekt wie der Hauptsatz.'
      ],
      commonMistakes: [
        { mistake: '„Ich versuche komme pünktlich“ sagen.', whyWrong: 'Nach „versuchen“ steht „zu“ + Infinitiv.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: '„Ich fange zu lernen an“ sagen.', whyWrong: 'Das trennbare Verb bildet den Rahmen; der zu-Satz kommt danach.', correctForm: 'Ich fange an, Deutsch zu lernen.' },
        { mistake: 'Bei „scheinen“ das „zu“ vergessen.', whyWrong: '„scheinen“ verbindet sich mit „zu“ + Infinitiv.', correctForm: 'Das scheint richtig zu sein.' },
        { mistake: '„Ich will zu kommen“ sagen.', whyWrong: 'Nach einem Modalverb steht nie ein „zu“.', correctForm: 'Ich will kommen.' },
        { mistake: '„Ich versuche, dich später zu anrufen“ sagen.', whyWrong: 'Bei trennbaren Verben steht das „zu“ in der Mitte.', correctForm: 'Ich versuche, dich später anzurufen.' },
        { mistake: 'Bei „scheinen“ ein Komma setzen.', whyWrong: '„scheinen“ bildet keinen eigenen Nebensatz.', correctForm: 'Er scheint müde zu sein.' },
        { mistake: '„Ich habe vergessen, den Antrag zu abschicken“ sagen.', whyWrong: 'abschicken ist trennbar: ab-zu-schicken.', correctForm: 'Ich habe vergessen, den Antrag abzuschicken.' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'Nach „versuchen“ steht der Infinitiv mit „zu“.', breakdown: 'versuchen + zu + Infinitiv.' },
        { german: 'Wir fangen an, die Unterlagen zu sortieren.', english: '„an“ bleibt beim Verb, der zu-Satz folgt danach.', breakdown: 'anfangen + zu-Satz.' },
        { german: 'Er hört auf, so spät zu arbeiten.', english: 'Auch hier steht das trennbare „auf“ beim Verb.', breakdown: 'aufhören + zu-Satz.' },
        { german: 'Das Problem scheint gelöst zu sein.', english: '„scheinen“ heißt: Es sieht so aus.', breakdown: 'scheinen + zu sein.' },
        { german: 'Ich versuche, dich später anzurufen.', english: 'Bei „anrufen“ steht das „zu“ in der Mitte: an-zu-rufen.', breakdown: 'anrufen → anzurufen.' },
        { german: 'Sie hat angefangen, sich um die Bewerbung zu kümmern.', english: 'Auch ein reflexives Verb kann im zu-Satz stehen.', breakdown: 'sich kümmern → zu kümmern.' },
        { german: 'Ich will morgen früher kommen.', english: 'Nach einem Modalverb steht kein „zu“.', breakdown: 'Modalverb + Infinitiv.' },
        { german: 'Ich versuche, morgen früher zu kommen.', english: 'Der gleiche Inhalt mit „versuchen“ — hier mit „zu“.', breakdown: 'versuchen + zu-Satz.' },
        { german: 'Er scheint müde zu sein.', english: 'Ich bin nicht sicher, aber es sieht so aus.', breakdown: 'scheinen ohne Komma.' },
        { german: 'Die Heizung scheint kaputt zu sein.', english: 'Auch hier: eine Vermutung.', breakdown: 'scheint + zu sein.' },
        { german: 'Ich habe vergessen, den Antrag abzuschicken.', english: 'abschicken ist trennbar: ab-zu-schicken.', breakdown: 'vergessen + zu-Satz.' },
        { german: 'Ich habe vor, morgen beim Amt anzurufen.', english: '„vorhaben“ folgt dem gleichen Muster.', breakdown: 'vorhaben + zu-Satz.' },
        { german: 'Wir planen, im Sommer umzuziehen.', english: 'Auch „planen“ steht mit „zu“.', breakdown: 'planen + zu-Satz.' },
        { german: 'Ich hoffe, bald eine Antwort zu bekommen.', english: '„hoffen“ funktioniert genauso.', breakdown: 'hoffen + zu-Satz.' },
        { german: 'Er hört auf zu rauchen.', english: 'Bei einem sehr kurzen zu-Satz kann das Komma fehlen.', breakdown: 'kurzer zu-Satz.' },
        { german: 'Sie fängt an, jeden Morgen früher aufzustehen.', english: 'aufstehen ist trennbar: auf-zu-stehen.', breakdown: 'anfangen + trennbares Verb.' },
        { german: 'Ich versuche, mich besser zu konzentrieren.', english: 'Das Reflexivpronomen steht vor dem zu-Infinitiv.', breakdown: 'sich konzentrieren → zu konzentrieren.' },
        { german: 'Der Zug scheint Verspätung zu haben.', english: 'Auch mit einem Objekt bleibt die Struktur gleich.', breakdown: 'scheint + Objekt + zu haben.' }
      ],
      comparisons: [
        { concept: 'Modalverb oder zu-Verb?', explanation: 'Nach einem Modalverb steht NIE „zu“. Nach versuchen/anfangen/aufhören/scheinen steht fast immer „zu“.' },
        { concept: 'Wo steht das „zu“?', explanation: 'Bei einem normalen Verb davor: zu sprechen. Bei einem trennbaren Verb in der Mitte: anzurufen, abzuschicken, aufzustehen.' },
        { concept: 'Mit oder ohne Komma?', explanation: 'versuchen, anfangen, aufhören, vergessen, planen → mit Komma. scheinen → ohne Komma, weil es keinen eigenen Nebensatz bildet.' },
        { concept: 'Was heißt „scheinen“?', explanation: 'Es sieht so aus, aber ich bin nicht sicher. Er scheint müde zu sein = Ich glaube, er ist müde.' }
      ],
      quickSummary: [
        'versuchen, anfangen, aufhören und scheinen stehen mit „zu“ + Infinitiv.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Nach Modalverben steht kein „zu“.',
        'Sehr nützlich, um Versuche und Abläufe zu beschreiben.',
        'Weitere Verben: vergessen, vorhaben, planen, hoffen, beginnen.',
        'Vor dem zu-Satz steht meistens ein Komma.',
        'Bei „scheinen“ steht kein Komma.',
        '„scheinen“ zeigt eine Vermutung.',
        'Der zu-Satz hat kein eigenes Subjekt.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Wort steht nach „versuchen“ vor dem Infinitiv?', answer: 'zu', explanation: 'Ich versuche, pünktlich zu kommen.' },
        { question: 'Warum brauchen diese Verben ein „zu“?', answer: 'Weil sie keine Modalverben sind.', explanation: 'Nach Modalverben steht nie ein „zu“.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: anzurufen.', explanation: 'an-zu-rufen, ab-zu-schicken, auf-zu-stehen.' },
        { question: 'Bei welchem Verb steht kein Komma?', answer: 'Bei „scheinen“.', explanation: 'Er scheint müde zu sein.' },
        { question: 'Was bedeutet „scheinen“?', answer: 'Es sieht so aus, ist aber nicht sicher.', explanation: 'Er scheint müde zu sein.' },
        { question: 'Nenne vier weitere Verben mit diesem Muster.', answer: 'vergessen, vorhaben, planen, hoffen', explanation: 'Auch „beginnen“ gehört dazu.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', answer: 'Nein.', explanation: 'Es ist immer das gleiche wie im Hauptsatz.' },
        { question: 'Wie heißt „anrufen“ mit „zu“?', answer: 'anzurufen', explanation: 'Das „zu“ steht zwischen Vorsilbe und Verb.' },
        { question: 'Wie heißt „abschicken“ mit „zu“?', answer: 'abzuschicken', explanation: 'ab-zu-schicken.' },
        { question: 'Wann darf das Komma fehlen?', answer: 'Wenn der zu-Satz sehr kurz ist.', explanation: 'Er hört auf zu rauchen.' },
        { question: 'Was ist der häufigste Fehler bei diesem Thema?', answer: '„zu“ nach einem Modalverb zu benutzen.', explanation: 'Ich will kommen — ohne „zu“.' },
        { question: 'Wo steht das Reflexivpronomen im zu-Satz?', answer: 'Vor dem zu-Infinitiv.', explanation: 'Ich versuche, mich zu konzentrieren.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich versuche, dich später ___. (anrufen)', answer: 'anzurufen', explanation: 'Bei trennbaren Verben steht „zu“ in der Mitte: an-zu-rufen.' },
        { sentence: 'Ich versuche, jeden Tag Deutsch ___ sprechen. (Wort vor dem Infinitiv)', answer: 'zu', explanation: 'Nach „versuchen“ steht „zu“ + Infinitiv.' },
        { sentence: 'Wir fangen ___, die Unterlagen zu sortieren. (anfangen)', answer: 'an', explanation: 'Die Vorsilbe bleibt beim Hauptverb.' },
        { sentence: 'Das Problem scheint gelöst ___ sein.', answer: 'zu', explanation: 'Bei „scheinen“ steht „zu“ direkt vor dem Infinitiv.' },
        { sentence: 'Er ___ müde zu sein. (scheinen)', answer: 'scheint', explanation: 'Eine Vermutung: Es sieht so aus.' },
        { sentence: 'Ich habe vergessen, den Antrag ___. (abschicken, mit zu)', answer: 'abzuschicken', explanation: 'ab-zu-schicken.' },
        { sentence: 'Ich habe ___, morgen beim Amt anzurufen. (vorhaben)', answer: 'vor', explanation: '„vorhaben“ ist trennbar: Ich habe vor, …' },
        { sentence: 'Wir planen, im Sommer ___. (umziehen, mit zu)', answer: 'umzuziehen', explanation: 'um-zu-ziehen.' },
        { sentence: 'Ich hoffe, bald eine Antwort ___ bekommen.', answer: 'zu', explanation: '„hoffen“ steht mit „zu“ + Infinitiv.' },
        { sentence: 'Sie fängt an, jeden Morgen früher ___. (aufstehen, mit zu)', answer: 'aufzustehen', explanation: 'auf-zu-stehen.' },
        { sentence: 'Ich versuche, mich besser ___ konzentrieren.', answer: 'zu', explanation: 'Das Reflexivpronomen steht vor dem zu-Infinitiv.' },
        { sentence: 'Ich will morgen früher ___. (kommen, nach Modalverb)', answer: 'kommen', explanation: 'Nach einem Modalverb steht kein „zu“.' },
        { sentence: 'Er hört ___, so spät zu arbeiten. (aufhören)', answer: 'auf', explanation: 'Die Vorsilbe bleibt beim Hauptverb.' },
        { sentence: 'Der Zug scheint Verspätung ___ haben.', answer: 'zu', explanation: 'Auch mit Objekt bleibt die Struktur gleich.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Satz.', options: ['Ich fange an, Deutsch zu lernen.', 'Ich fange zu Deutsch lernen an.', 'Ich fange an Deutsch lernen.'], correctIndex: 0, explanation: 'anfangen + zu-Satz.' },
        { question: 'Welcher Satz mit einem Modalverb ist richtig?', options: ['Ich will zu kommen.', 'Ich will kommen.', 'Ich will zu kommen an.'], correctIndex: 1, explanation: 'Nach einem Modalverb steht nie ein „zu“.' },
        { question: 'Welcher Satz mit einem trennbaren Verb ist richtig?', options: ['Ich versuche, dich zu anrufen.', 'Ich versuche, dich anzurufen.', 'Ich versuche, dich anrufen zu.'], correctIndex: 1, explanation: 'Das „zu“ steht in der Mitte.' },
        { question: 'Welcher Satz mit „scheinen“ ist richtig?', options: ['Er scheint, müde zu sein.', 'Er scheint müde zu sein.', 'Er scheint müde sein.'], correctIndex: 1, explanation: 'Bei „scheinen“ steht kein Komma.' },
        { question: 'Was bedeutet „Er scheint müde zu sein“?', options: ['Er ist sicher müde.', 'Es sieht so aus, als wäre er müde.', 'Er will müde sein.'], correctIndex: 1, explanation: '„scheinen“ zeigt eine Vermutung.' },
        { question: 'Welche Form ist richtig? (abschicken + zu)', options: ['zu abschicken', 'abzuschicken', 'abschicken zu'], correctIndex: 1, explanation: 'ab-zu-schicken.' },
        { question: 'Welche Form ist richtig? (aufstehen + zu)', options: ['aufzustehen', 'zu aufstehen', 'aufstehen zu'], correctIndex: 0, explanation: 'auf-zu-stehen.' },
        { question: 'Welches Verb gehört NICHT zu dieser Gruppe?', options: ['versuchen', 'müssen', 'vorhaben'], correctIndex: 1, explanation: '„müssen“ ist ein Modalverb — ohne „zu“.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', options: ['ja, immer', 'nein', 'nur bei „scheinen“'], correctIndex: 1, explanation: 'Es ist das gleiche wie im Hauptsatz.' },
        { question: 'Wann darf das Komma fehlen?', options: ['immer', 'wenn der zu-Satz sehr kurz ist', 'nie'], correctIndex: 1, explanation: 'Er hört auf zu rauchen.' },
        { question: 'Welcher Satz mit „vergessen“ ist richtig?', options: [
            'Ich habe vergessen, den Antrag zu abschicken.',
            'Ich habe vergessen, den Antrag abzuschicken.',
            'Ich habe vergessen den Antrag abschicken.'
          ], correctIndex: 1, explanation: 'abschicken ist trennbar.' },
        { question: 'Wo steht das Reflexivpronomen?', options: ['nach dem zu-Infinitiv', 'vor dem zu-Infinitiv', 'am Satzanfang'], correctIndex: 1, explanation: 'Ich versuche, mich zu konzentrieren.' },
        { question: 'Welcher Satz drückt einen Plan aus?', options: ['Ich habe vor, morgen anzurufen.', 'Ich rufe morgen an.', 'Ich muss morgen anrufen.'], correctIndex: 0, explanation: '„vorhaben“ nennt eine Absicht.' },
        { question: 'Warum brauchen diese Verben ein „zu“?', options: [
            'weil sie trennbar sind',
            'weil sie keine Modalverben sind',
            'weil sie im Perfekt stehen'
          ], correctIndex: 1, explanation: 'Modalverben stehen ohne „zu“.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Es sieht so aus, als wäre das Problem gelöst. (mit „scheinen“)', correctAnswer: 'Das Problem scheint gelöst zu sein.', explanation: 'scheinen + zu sein.' },
        { prompt: 'Sag: Du willst jeden Tag Deutsch sprechen. (mit „versuchen“)', correctAnswer: 'Ich versuche, jeden Tag Deutsch zu sprechen.', explanation: 'versuchen + zu-Satz.' },
        { prompt: 'Sag: Ihr beginnt mit dem Sortieren der Unterlagen. (mit „anfangen“)', correctAnswer: 'Wir fangen an, die Unterlagen zu sortieren.', explanation: 'Die Vorsilbe bleibt beim Hauptverb.' },
        { prompt: 'Sag: Du willst dich später melden. (mit „versuchen“ und „anrufen“)', correctAnswer: 'Ich versuche, dich später anzurufen.', explanation: 'Bei trennbaren Verben steht das „zu“ in der Mitte.' },
        { prompt: 'Sag: Du hast den Antrag nicht abgeschickt. (mit „vergessen“)', correctAnswer: 'Ich habe vergessen, den Antrag abzuschicken.', explanation: 'ab-zu-schicken.' },
        { prompt: 'Sag deinen Plan: morgen beim Amt anrufen. (mit „vorhaben“)', correctAnswer: 'Ich habe vor, morgen beim Amt anzurufen.', explanation: '„vorhaben“ ist selbst trennbar.' },
        { prompt: 'Sag: Es sieht so aus, als hätte der Zug Verspätung. (mit „scheinen“)', correctAnswer: 'Der Zug scheint Verspätung zu haben.', explanation: 'Ohne Komma, „zu“ vor dem Infinitiv.' },
        { prompt: 'Sag: Er raucht nicht mehr. (mit „aufhören“)', correctAnswer: 'Er hört auf zu rauchen.', explanation: 'Bei einem kurzen zu-Satz kann das Komma fehlen.' },
        { prompt: 'Sag ohne „zu“: Du willst morgen früher kommen. (mit einem Modalverb)', correctAnswer: 'Ich will morgen früher kommen.', explanation: 'Nach einem Modalverb steht kein „zu“.' }
      ]
    },
    reviewCards: [
      { front: 'versuchen + trennbares Verb', back: 'versuchen, anzurufen' },
      { front: '„Es sieht so aus“', back: 'scheint … zu sein' },
      { front: 'Warum „zu“?', back: 'Weil diese Verben keine Modalverben sind.' },
      { front: 'Modalverb', back: 'Nie „zu“: Ich will kommen.' },
      { front: 'Trennbare Verben', back: 'anzurufen · abzuschicken · aufzustehen · umzuziehen' },
      { front: 'Komma', back: 'Meistens ja — bei einem sehr kurzen zu-Satz darf es fehlen.' },
      { front: 'scheinen', back: 'Ohne Komma: Er scheint müde zu sein.' },
      { front: 'Bedeutung von scheinen', back: 'Es sieht so aus, ist aber nicht sicher.' },
      { front: 'Weitere Verben', back: 'vergessen, vorhaben, planen, hoffen, beginnen' },
      { front: 'Subjekt im zu-Satz', back: 'Kein eigenes — immer das gleiche wie im Hauptsatz.' },
      { front: 'Reflexivpronomen', back: 'Steht vor dem zu-Infinitiv: mich zu konzentrieren.' },
      { front: 'Der häufigste Fehler', back: '„zu“ nach einem Modalverb.' }
    ],
    relatedTopics: [
      'b1-zu-infinitive-expanded',
      'b1-infinitive-after-adjectives-nouns',
      'b1-ohne-statt-um-zu',
      'b1-lassen-brauchen-patterns'
    ]
  }),
  createB1Topic({
    id: 'b1-reflexive-verbs-with-prepositions',
    category: 'Verb Patterns',
    title: 'Reflexive Verben mit Präposition',
    shortDescription: 'sich freuen auf/über, sich interessieren für, sich kümmern um und sich beschweren über.',
    whyItMatters: 'Diese Muster brauchst du für Meinungen, für Beschwerden, für Pläne und für offizielle Briefe.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['a2-reflexive-verbs-core', 'b1-verbs-with-prepositions-depth'],
    tags: ['reflexive verbs', 'prepositions', 'verb patterns', 'reflexivpronomen'],
    lesson: {
      overview: 'Manche Verben brauchen ZWEI Teile: ein Reflexivpronomen und eine feste Präposition.',
      coreRule: 'Vergiss keinen der beiden Teile. Das Reflexivpronomen bleibt, und die Präposition bestimmt den Fall.',
      detailedExplanation: [
        'sich freuen auf + Akkusativ: für etwas in der ZUKUNFT.',
        'sich freuen über + Akkusativ: für etwas, das schon da ist oder schon passiert ist.',
        'sich interessieren für + Akkusativ: Du findest etwas interessant.',
        'sich kümmern um + Akkusativ: Du machst etwas für eine Sache oder Person.',
        'sich beschweren über + Akkusativ: Du sagst, dass etwas schlecht war.',
        'Diese Verben haben also drei feste Teile: das Verb, das Reflexivpronomen und die Präposition.',
        'Alle drei gehören zusammen. Fehlt einer, ist der Satz falsch.',
        'Die Reflexivpronomen im Akkusativ lauten: mich, dich, sich, uns, euch, sich.',
        'Bei diesen Verben steht fast immer der Akkusativ: Ich freue mich, du freust dich, er freut sich.',
        'Achtung: Bei „sich“ gibt es keine Unterscheidung. Es gilt für er, sie, es, sie und Sie.',
        'Wo steht das Reflexivpronomen? Im Hauptsatz direkt nach dem Verb: Ich freue mich auf den Urlaub.',
        'Steht etwas anderes auf Position 1, kommt es nach dem Subjekt: Heute freue ich mich sehr.',
        'Im Nebensatz steht es meistens direkt nach dem Subjekt: ..., weil ich mich auf den Urlaub freue.',
        'Im Perfekt bleibt das Reflexivpronomen vorn: Ich habe mich über die Antwort gefreut.',
        'Alle diese Verben bilden das Perfekt mit „haben“ — nie mit „sein“.',
        'Weitere wichtige Verben: sich ärgern über, sich erinnern an, sich gewöhnen an, sich bewerben um.',
        'Dazu kommen sich vorbereiten auf, sich entschuldigen für, sich bedanken für und sich treffen mit.',
        'Bei Sachen nimmst du danach eine da-Form: Ich freue mich darauf. Ich interessiere mich dafür.',
        'Bei Personen bleibt die Präposition mit dem Pronomen: Ich ärgere mich über ihn.',
        'Merke: Erst das Reflexivpronomen, dann die Präposition. Beide sind fest und ändern sich nicht.'
      ],
      structurePatterns: [
        'ich freue mich auf/über + Akkusativ',
        'ich interessiere mich für + Akkusativ',
        'ich kümmere mich um + Akkusativ',
        'ich beschwere mich über + Akkusativ',
        'Reflexivpronomen: mich, dich, sich, uns, euch, sich',
        'Hauptsatz: Subjekt + Verb + Reflexivpronomen + Präposition',
        'Position 1 besetzt: Heute freue ich mich sehr.',
        'Nebensatz: …, weil ich mich auf den Urlaub freue.',
        'Perfekt: immer mit haben (Ich habe mich gefreut.)'
      ],
      memoryTips: [
        'Lass das Reflexivpronomen nie weg — auch nicht, wenn eine Präposition da ist.',
        'freuen auf = Zukunft. freuen über = der Grund ist schon da.',
        'Drei feste Teile: Verb + Reflexivpronomen + Präposition.',
        'Die Reihenfolge ist immer: erst mich/dich/sich, dann die Präposition.',
        'Diese Verben nehmen im Perfekt immer „haben“.',
        'Bei Sachen folgt eine da-Form: darauf, dafür, darüber.'
      ],
      commonMistakes: [
        { mistake: '„Ich interessiere für Politik“ sagen.', whyWrong: 'Das Reflexivpronomen „mich“ fehlt.', correctForm: 'Ich interessiere mich für Politik.' },
        { mistake: '„Ich kümmere mich für das Problem“ sagen.', whyWrong: 'Die feste Präposition ist „um“.', correctForm: 'Ich kümmere mich um das Problem.' },
        { mistake: '„freuen auf“ und „freuen über“ verwechseln.', whyWrong: '„auf“ zeigt nach vorne, „über“ zeigt auf etwas, das schon da ist.', correctForm: 'Ich freue mich auf den Urlaub. Ich freue mich über die Nachricht.' },
        { mistake: '„Ich freue mir auf den Urlaub“ sagen.', whyWrong: 'Bei diesen Verben steht das Reflexivpronomen im Akkusativ: mich.', correctForm: 'Ich freue mich auf den Urlaub.' },
        { mistake: '„Ich bin mich über die Antwort gefreut“ sagen.', whyWrong: 'Diese Verben bilden das Perfekt immer mit „haben“.', correctForm: 'Ich habe mich über die Antwort gefreut.' },
        { mistake: '„…, weil ich auf den Urlaub mich freue“ sagen.', whyWrong: 'Im Nebensatz steht das Reflexivpronomen direkt nach dem Subjekt.', correctForm: '…, weil ich mich auf den Urlaub freue.' },
        { mistake: '„Wir kümmern sich um die Unterlagen“ sagen.', whyWrong: 'Bei „wir“ heißt das Reflexivpronomen „uns“.', correctForm: 'Wir kümmern uns um die Unterlagen.' }
      ],
      examples: [
        { german: 'Ich freue mich auf das Vorstellungsgespräch.', english: 'Das Gespräch kommt erst noch — deshalb „auf“.', breakdown: 'sich freuen auf + Akkusativ (Zukunft).' },
        { german: 'Ich freue mich über Ihre schnelle Antwort.', english: 'Die Antwort ist schon da — deshalb „über“.', breakdown: 'sich freuen über + Akkusativ.' },
        { german: 'Sie interessiert sich für eine Ausbildung im Pflegebereich.', english: 'Reflexivpronomen „sich“ und Präposition „für“.', breakdown: 'sich interessieren für + Akkusativ.' },
        { german: 'Wir kümmern uns um die fehlenden Unterlagen.', english: 'Bei „wir“ heißt das Reflexivpronomen „uns“.', breakdown: 'sich kümmern um + Akkusativ.' },
        { german: 'Der Kunde beschwert sich über die lange Wartezeit.', english: 'Bei „er/sie/es“ heißt es „sich“.', breakdown: 'sich beschweren über + Akkusativ.' },
        { german: 'Ich erinnere mich an das Gespräch mit der Sachbearbeiterin.', english: 'Auch „sich erinnern“ braucht beide Teile.', breakdown: 'sich erinnern an + Akkusativ.' },
        { german: 'Heute freue ich mich besonders.', english: 'Steht etwas auf Position 1, kommt „mich“ nach dem Subjekt.', breakdown: 'Position 1 + Verb + Subjekt + mich.' },
        { german: 'Ich habe mich über die Antwort gefreut.', english: 'Im Perfekt bleibt das Reflexivpronomen vorn.', breakdown: 'haben + mich + Partizip II.' },
        { german: 'Ich kann nicht kommen, weil ich mich auf die Prüfung vorbereite.', english: 'Im Nebensatz steht „mich“ direkt nach dem Subjekt.', breakdown: 'weil + ich + mich + Rest + Verb.' },
        { german: 'Ich ärgere mich über den langen Weg.', english: 'sich ärgern über + Akkusativ.', breakdown: 'über + Akkusativ.' },
        { german: 'Ich habe mich um die Stelle beworben.', english: 'sich bewerben um + Akkusativ, Perfekt mit haben.', breakdown: 'haben + mich + beworben.' },
        { german: 'Wir bereiten uns auf die Prüfung vor.', english: 'sich vorbereiten auf + Akkusativ; „vor“ steht am Ende.', breakdown: 'trennbar + reflexiv.' },
        { german: 'Ich möchte mich für die Verspätung entschuldigen.', english: 'Nach einem Modalverb steht „mich“ vorn, der Infinitiv am Ende.', breakdown: 'möchte + mich + Infinitiv.' },
        { german: 'Ich bedanke mich für Ihre Hilfe.', english: 'sich bedanken für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Ich muss mich noch an das Wetter gewöhnen.', english: 'sich gewöhnen an + Akkusativ.', breakdown: 'an + Akkusativ.' },
        { german: 'Ich freue mich schon darauf.', english: 'Bei einer Sache folgt eine da-Form.', breakdown: 'auf + Sache → darauf.' },
        { german: 'Ich ärgere mich über ihn.', english: 'Bei einer Person bleibt die Präposition mit dem Pronomen.', breakdown: 'über + ihn (Person).' },
        { german: 'Treffen wir uns morgen mit den Kollegen?', english: 'sich treffen mit + Dativ.', breakdown: 'mit + Dativ.' }
      ],
      comparisons: [
        { concept: 'Zwei Teile, ein Verb', explanation: 'Bei diesen Verben musst du dir beides merken: das Reflexivpronomen UND die Präposition.' },
        { concept: 'Wo steht das Reflexivpronomen?', explanation: 'Im Hauptsatz nach dem Verb: Ich freue mich. Steht etwas auf Position 1, kommt es nach dem Subjekt: Heute freue ich mich. Im Nebensatz nach dem Subjekt: …, weil ich mich freue.' },
        { concept: 'Sache oder Person?', explanation: 'Bei einer Sache nimmst du eine da-Form: Ich freue mich darauf. Bei einer Person bleibt die Präposition: Ich ärgere mich über ihn.' },
        { concept: 'Perfekt', explanation: 'Alle diese Verben nehmen „haben“ — nie „sein“. Das Reflexivpronomen steht vorn: Ich habe mich gefreut.' }
      ],
      quickSummary: [
        'Das Reflexivpronomen bleibt immer.',
        'Die Präposition bestimmt den Fall.',
        'freuen auf = Zukunft.',
        'freuen über = der Grund ist schon da.',
        'Drei feste Teile: Verb + Reflexivpronomen + Präposition.',
        'Die Formen: mich, dich, sich, uns, euch, sich.',
        'Im Perfekt immer „haben“.',
        'Im Nebensatz steht das Pronomen nach dem Subjekt.',
        'Bei Sachen folgt eine da-Form.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Ergänze: Ich interessiere ___ für den Kurs.', answer: 'mich', explanation: '„sich interessieren“ ist reflexiv.' },
        { question: 'Aus welchen drei Teilen bestehen diese Verben?', answer: 'Verb + Reflexivpronomen + Präposition.', explanation: 'Fehlt einer, ist der Satz falsch.' },
        { question: 'Wie lauten die Reflexivpronomen?', answer: 'mich, dich, sich, uns, euch, sich', explanation: 'Bei diesen Verben stehen sie im Akkusativ.' },
        { question: 'Wie heißt das Reflexivpronomen bei „wir“?', answer: 'uns', explanation: 'Wir kümmern uns um die Unterlagen.' },
        { question: 'Welches Hilfsverb steht im Perfekt?', answer: 'Immer „haben“.', explanation: 'Ich habe mich über die Antwort gefreut.' },
        { question: 'Wo steht das Reflexivpronomen im Nebensatz?', answer: 'Direkt nach dem Subjekt.', explanation: '…, weil ich mich auf den Urlaub freue.' },
        { question: 'Wo steht es, wenn etwas anderes auf Position 1 steht?', answer: 'Nach dem Subjekt.', explanation: 'Heute freue ich mich besonders.' },
        { question: 'Was ist der Unterschied zwischen „freuen auf“ und „freuen über“?', answer: 'auf = Zukunft, über = schon da.', explanation: 'Ich freue mich auf den Urlaub. Ich freue mich über die Nachricht.' },
        { question: 'Was nimmst du bei einer Sache nach der Präposition?', answer: 'Eine da-Form.', explanation: 'Ich freue mich darauf.' },
        { question: 'Was nimmst du bei einer Person?', answer: 'Die Präposition + Pronomen.', explanation: 'Ich ärgere mich über ihn.' },
        { question: 'Nenne vier weitere reflexive Verben mit Präposition.', answer: 'sich ärgern über, sich erinnern an, sich bewerben um, sich vorbereiten auf', explanation: 'Dazu sich bedanken für und sich gewöhnen an.' },
        { question: 'Welche Reihenfolge gilt immer?', answer: 'Erst das Reflexivpronomen, dann die Präposition.', explanation: 'Ich freue mich auf …' }
      ],
      fillInTheBlank: [
        { sentence: 'Wir kümmern uns ___ die Rechnung.', answer: 'um', explanation: 'Der feste Ausdruck ist „sich kümmern um“.' },
        { sentence: 'Ich freue ___ auf das Vorstellungsgespräch. (Reflexivpronomen)', answer: 'mich', explanation: 'Bei „ich“ heißt es „mich“.' },
        { sentence: 'Sie interessiert ___ für eine Ausbildung. (Reflexivpronomen)', answer: 'sich', explanation: 'Bei „sie“ heißt es „sich“.' },
        { sentence: 'Wir kümmern ___ um die Unterlagen. (Reflexivpronomen)', answer: 'uns', explanation: 'Bei „wir“ heißt es „uns“.' },
        { sentence: 'Der Kunde beschwert sich ___ die Wartezeit.', answer: 'über', explanation: 'sich beschweren über + Akkusativ.' },
        { sentence: 'Ich erinnere mich ___ das Gespräch.', answer: 'an', explanation: 'sich erinnern an + Akkusativ.' },
        { sentence: 'Ich ___ mich über die Antwort gefreut. (Hilfsverb, Perfekt)', answer: 'habe', explanation: 'Diese Verben nehmen immer „haben“.' },
        { sentence: 'Heute freue ich ___ besonders. (Reflexivpronomen)', answer: 'mich', explanation: 'Nach Position 1 steht es hinter dem Subjekt.' },
        { sentence: 'Ich kann nicht kommen, weil ich ___ auf die Prüfung vorbereite.', answer: 'mich', explanation: 'Im Nebensatz steht es nach dem Subjekt.' },
        { sentence: 'Ich habe mich ___ die Stelle beworben.', answer: 'um', explanation: 'sich bewerben um + Akkusativ.' },
        { sentence: 'Ich bedanke mich ___ Ihre Hilfe.', answer: 'für', explanation: 'sich bedanken für + Akkusativ.' },
        { sentence: 'Ich muss mich noch ___ das Wetter gewöhnen.', answer: 'an', explanation: 'sich gewöhnen an + Akkusativ.' },
        { sentence: 'Ich freue mich schon ___. (auf die Reise, kurze Form)', answer: 'darauf', explanation: 'Bei einer Sache folgt eine da-Form.' },
        { sentence: 'Treffen wir ___ morgen mit den Kollegen? (Reflexivpronomen)', answer: 'uns', explanation: 'sich treffen mit + Dativ.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz spricht über den Urlaub in der Zukunft?', options: ['Ich freue mich über den Urlaub.', 'Ich freue mich auf den Urlaub.', 'Ich freue mir auf den Urlaub.'], correctIndex: 1, explanation: 'Für die Zukunft: sich freuen auf.' },
        { question: 'Welches Reflexivpronomen ist richtig?', options: ['Ich freue mir auf den Urlaub.', 'Ich freue mich auf den Urlaub.', 'Ich freue sich auf den Urlaub.'], correctIndex: 1, explanation: 'Bei diesen Verben steht der Akkusativ: mich.' },
        { question: 'Welcher Satz ist richtig?', options: ['Ich interessiere für Politik.', 'Ich interessiere mich für Politik.', 'Ich interessiere mir für Politik.'], correctIndex: 1, explanation: 'Das Reflexivpronomen darf nicht fehlen.' },
        { question: 'Welches Hilfsverb steht im Perfekt?', options: ['sein', 'haben', 'werden'], correctIndex: 1, explanation: 'Ich habe mich gefreut.' },
        { question: 'Welcher Nebensatz ist richtig?', options: [
            '…, weil ich auf den Urlaub mich freue.',
            '…, weil ich mich auf den Urlaub freue.',
            '…, weil mich ich auf den Urlaub freue.'
          ], correctIndex: 1, explanation: 'Das Reflexivpronomen steht nach dem Subjekt.' },
        { question: 'Welcher Satz mit „wir“ ist richtig?', options: ['Wir kümmern sich um die Unterlagen.', 'Wir kümmern uns um die Unterlagen.', 'Wir kümmern mich um die Unterlagen.'], correctIndex: 1, explanation: 'Bei „wir“ heißt es „uns“.' },
        { question: 'Welche Präposition passt? Ich kümmere mich ___ das Problem.', options: ['für', 'um', 'über'], correctIndex: 1, explanation: 'sich kümmern um + Akkusativ.' },
        { question: 'Welche Präposition passt? Ich bewerbe mich ___ die Stelle.', options: ['für', 'um', 'auf'], correctIndex: 1, explanation: 'sich bewerben um + Akkusativ.' },
        { question: 'Welche Präposition passt? Ich bedanke mich ___ die Hilfe.', options: ['für', 'über', 'um'], correctIndex: 0, explanation: 'sich bedanken für + Akkusativ.' },
        { question: 'Wie sagst du es kurz? Ich freue mich auf die Reise.', options: ['Ich freue mich darauf.', 'Ich freue mich auf sie.', 'Ich freue mich dafür.'], correctIndex: 0, explanation: 'Bei einer Sache nimmt man die da-Form.' },
        { question: 'Wie sagst du es bei einer Person? Ich ärgere mich über meinen Chef.', options: ['Ich ärgere mich darüber.', 'Ich ärgere mich über ihn.', 'Ich ärgere mich davon.'], correctIndex: 1, explanation: 'Personen bekommen keine da-Form.' },
        { question: 'Welche Reihenfolge ist richtig?', options: ['erst die Präposition, dann das Pronomen', 'erst das Reflexivpronomen, dann die Präposition', 'beides ist möglich'], correctIndex: 1, explanation: 'Ich freue mich auf den Urlaub.' },
        { question: 'Welcher Satz nach Position 1 ist richtig?', options: ['Heute ich freue mich.', 'Heute freue ich mich.', 'Heute freue mich ich.'], correctIndex: 1, explanation: 'Verb auf Position 2, dann Subjekt, dann „mich“.' },
        { question: 'Welcher Satz mit Modalverb ist richtig?', options: [
            'Ich möchte für die Verspätung mich entschuldigen.',
            'Ich möchte mich für die Verspätung entschuldigen.',
            'Ich möchte mich für die Verspätung zu entschuldigen.'
          ], correctIndex: 1, explanation: '„mich“ steht vorn, der Infinitiv am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Kunde findet den Service schlecht. (mit „sich beschweren über“)', correctAnswer: 'Der Kunde beschwert sich über den Service.', explanation: 'sich beschweren über + Akkusativ.' },
        { prompt: 'Sag: Du freust dich auf das Vorstellungsgespräch.', correctAnswer: 'Ich freue mich auf das Vorstellungsgespräch.', explanation: 'Das Gespräch kommt noch → „auf“.' },
        { prompt: 'Sag: Du freust dich über die schnelle Antwort.', correctAnswer: 'Ich freue mich über die schnelle Antwort.', explanation: 'Die Antwort ist schon da → „über“.' },
        { prompt: 'Sag: Ihr kümmert euch um die fehlenden Unterlagen.', correctAnswer: 'Wir kümmern uns um die fehlenden Unterlagen.', explanation: 'Bei „wir“ heißt es „uns“.' },
        { prompt: 'Sag im Perfekt: Du hast dich über die Antwort gefreut.', correctAnswer: 'Ich habe mich über die Antwort gefreut.', explanation: 'Perfekt immer mit „haben“.' },
        { prompt: 'Bau den Nebensatz mit „weil“: du / sich auf die Prüfung vorbereiten.', correctAnswer: 'weil ich mich auf die Prüfung vorbereite', explanation: 'Im Nebensatz steht „mich“ nach dem Subjekt.' },
        { prompt: 'Sag: Du hast dich um die Stelle beworben.', correctAnswer: 'Ich habe mich um die Stelle beworben.', explanation: 'sich bewerben um + Akkusativ.' },
        { prompt: 'Sag mit „heute“ am Anfang: Du freust dich besonders.', correctAnswer: 'Heute freue ich mich besonders.', explanation: 'Nach Position 1 steht „mich“ hinter dem Subjekt.' },
        { prompt: 'Sag es kurz mit einer da-Form: Du freust dich auf die Reise.', correctAnswer: 'Ich freue mich darauf.', explanation: 'Bei einer Sache nimmt man die da-Form.' }
      ]
    },
    reviewCards: [
      { front: 'sich interessieren', back: 'sich interessieren für + Akkusativ' },
      { front: 'sich beschweren', back: 'sich beschweren über + Akkusativ' },
      { front: 'Die drei Teile', back: 'Verb + Reflexivpronomen + Präposition — alle drei sind Pflicht.' },
      { front: 'Die Formen', back: 'mich, dich, sich, uns, euch, sich (Akkusativ)' },
      { front: 'Perfekt', back: 'Immer mit „haben“: Ich habe mich gefreut.' },
      { front: 'Im Hauptsatz', back: 'Ich freue mich … · Heute freue ich mich …' },
      { front: 'Im Nebensatz', back: '…, weil ich mich auf den Urlaub freue.' },
      { front: 'freuen auf oder über?', back: 'auf = Zukunft · über = schon da' },
      { front: 'Bei einer Sache', back: 'da-Form: Ich freue mich darauf.' },
      { front: 'Bei einer Person', back: 'Präposition + Pronomen: Ich ärgere mich über ihn.' },
      { front: 'Weitere Verben', back: 'sich ärgern über, sich erinnern an, sich bewerben um, sich vorbereiten auf' },
      { front: 'Die Reihenfolge', back: 'Erst mich/dich/sich, dann die Präposition.' }
    ],
    relatedTopics: [
      'b1-verbs-with-prepositions-depth',
      'b1-da-wo-compounds',
      'b1-a2-adjectives-prepositions-bridge',
      'b1-pronoun-position-multiple-objects'
    ]
  }),
  createB1Topic({
    id: 'b1-zu-infinitive-expanded',
    category: 'Infinitive Clauses',
    title: 'zu + Infinitiv — erweitert',
    shortDescription: 'Infinitivsätze mit „zu“ nach Verben, nach Nomen und nach Adjektiven.',
    whyItMatters: 'Mit dem Infinitivsatz wird dein Deutsch flexibler: für Ziele, Pläne, Gefühle und formelle Erklärungen.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['a2-zu-infinitive-common', 'b1-scheinen-anfangen-aufhoeren-versuchen'],
    tags: ['infinitive clauses', 'zu infinitive', 'satzbau'],
    lesson: {
      overview: 'Auf B1 steht der Infinitiv mit „zu“ nicht mehr nur in ein paar festen Sätzen. Du brauchst ihn jetzt überall.',
      coreRule: '„zu“ + Infinitiv steht nach vielen Verben, Adjektiven und Nomen. Nach einem Modalverb steht NIE „zu“.',
      detailedExplanation: [
        'Häufige Verben: versuchen, vergessen, anfangen, aufhören, planen, hoffen.',
        'Häufige Adjektive: wichtig, möglich, schwer, einfach, schön.',
        'Häufige Nomen: Zeit, Lust, Möglichkeit, Plan, Angst.',
        'Bei trennbaren Verben steht „zu“ in der Mitte: auszufüllen, anzurufen.',
        'Vor einem längeren Infinitivsatz steht meistens ein Komma.',
        'Es gibt also drei Auslöser für einen zu-Satz: ein Verb, ein Adjektiv oder ein Nomen.',
        'Nach einem Verb: Ich versuche, pünktlich zu kommen.',
        'Nach einem Adjektiv mit „es ist“: Es ist wichtig, die Frist einzuhalten.',
        'Nach einem Nomen mit „haben“: Ich habe keine Zeit, den Antrag auszufüllen.',
        'Sehr häufige Nomen-Ausdrücke: Zeit haben, Lust haben, Angst haben, die Möglichkeit haben.',
        'Der zu-Satz steht fast immer hinten. Das macht den Satz übersichtlich.',
        'Der Infinitiv mit „zu“ steht dabei immer ganz am Ende des zu-Satzes.',
        'Wichtig: Der zu-Satz hat kein eigenes Subjekt. Es ist immer das gleiche wie im Hauptsatz.',
        'Ist das Subjekt anders, brauchst du einen dass-Satz: Ich hoffe, dass du kommst.',
        'Vergleiche: Ich hoffe, bald zu kommen (ich komme). Ich hoffe, dass du kommst (du kommst).',
        'Das ist der wichtigste Test: Sind beide Subjekte gleich? Dann zu-Satz. Sonst dass-Satz.',
        'Bei „es ist wichtig“ gilt das nicht — dort ist das Subjekt allgemein: Es ist wichtig, pünktlich zu sein.',
        'Achtung bei „zu“ und Modalverben: Ich muss gehen — nie „zu gehen“.',
        'Auch nach sehen, hören, lassen, bleiben und gehen steht kein „zu“: Ich gehe schwimmen.',
        'Bei einem Verb mit fester Präposition steht vorher eine da-Form: Ich freue mich darauf, dich zu sehen.'
      ],
      structurePatterns: [
        'Ich versuche, … zu + Infinitiv.',
        'Es ist wichtig, … zu + Infinitiv.',
        'Ich habe keine Zeit, … zu + Infinitiv.',
        'Trennbar: anzurufen, auszufüllen',
        'Drei Auslöser: Verb · Adjektiv · Nomen',
        'Gleiches Subjekt → zu-Satz. Anderes Subjekt → dass-Satz.',
        'Kein zu nach: Modalverben, sehen, hören, lassen, bleiben, gehen',
        'Mit da-Form: Ich freue mich darauf, dich zu sehen.',
        'Der Infinitiv steht ganz am Ende.'
      ],
      memoryTips: [
        'Nach einem Modalverb steht nie „zu“.',
        'Bei trennbaren Verben versteckt sich das „zu“ in der Mitte.',
        'Drei Auslöser: Verb, Adjektiv, Nomen.',
        'Der Test: gleiches Subjekt → zu-Satz, anderes Subjekt → dass-Satz.',
        'Der zu-Satz hat nie ein eigenes Subjekt.',
        'Auch nach sehen, hören, lassen und gehen steht kein „zu“.'
      ],
      commonMistakes: [
        { mistake: 'Nach einem Modalverb ein „zu“ setzen.', whyWrong: 'Modalverben stehen mit dem reinen Infinitiv.', correctForm: 'Ich muss gehen.' },
        { mistake: 'Nach „versuchen“ das „zu“ vergessen.', whyWrong: '„versuchen“ braucht „zu“ + Infinitiv.', correctForm: 'Ich versuche, pünktlich zu kommen.' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Das „zu“ steht zwischen Vorsilbe und Verb.', correctForm: 'das Formular auszufüllen' },
        { mistake: '„Ich hoffe, dass du zu kommen“ sagen.', whyWrong: 'Bei verschiedenen Subjekten nimmt man einen dass-Satz ohne „zu“.', correctForm: 'Ich hoffe, dass du kommst.' },
        { mistake: '„Ich hoffe, dass ich bald komme“ bei gleichem Subjekt.', whyWrong: 'Sind die Subjekte gleich, ist der zu-Satz kürzer und besser.', correctForm: 'Ich hoffe, bald zu kommen.' },
        { mistake: '„Ich gehe zu schwimmen“ sagen.', whyWrong: 'Nach gehen, sehen, hören und lassen steht kein „zu“.', correctForm: 'Ich gehe schwimmen.' },
        { mistake: '„Ich freue mich, dich zu sehen“ ohne da-Form bei „sich freuen auf“.', whyWrong: 'Das Verb braucht seine Präposition als da-Form.', correctForm: 'Ich freue mich darauf, dich zu sehen.' }
      ],
      examples: [
        { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', english: 'Nach dem Verb „versuchen“ folgt der Infinitivsatz.', breakdown: 'Verb + zu-Satz.' },
        { german: 'Es ist wichtig, die Frist einzuhalten.', english: 'Nach dem Adjektiv „wichtig“ folgt der Infinitivsatz.', breakdown: 'Adjektiv + zu-Satz; einhalten → einzuhalten.' },
        { german: 'Ich habe keine Zeit, den Antrag heute auszufüllen.', english: 'Nach dem Nomen „Zeit“ folgt der Infinitivsatz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Sie hat vergessen, die Rechnung zu bezahlen.', english: 'Auch nach „vergessen“ steht „zu“.', breakdown: 'vergessen + zu-Satz.' },
        { german: 'Wir planen, nächsten Monat umzuziehen.', english: 'umziehen ist trennbar → um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Es ist schwer, einen günstigen Termin zu finden.', english: 'Nach „Es ist schwer“ folgt der Infinitivsatz.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Ich hoffe, bald eine Antwort zu bekommen.', english: 'Beide Subjekte sind „ich“ — deshalb ein zu-Satz.', breakdown: 'gleiches Subjekt.' },
        { german: 'Ich hoffe, dass du bald kommst.', english: 'Die Subjekte sind verschieden — deshalb ein dass-Satz.', breakdown: 'anderes Subjekt.' },
        { german: 'Ich habe keine Lust, heute noch einzukaufen.', english: '„Lust haben“ ist ein häufiger Nomen-Ausdruck.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Hast du Zeit, mir kurz zu helfen?', english: 'Auch als Frage funktioniert der zu-Satz.', breakdown: 'Zeit haben + zu-Satz.' },
        { german: 'Ich habe Angst, den Termin zu vergessen.', english: '„Angst haben“ mit einem zu-Satz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Es ist nicht möglich, den Vertrag heute zu unterschreiben.', english: 'Nach „möglich“ folgt der Infinitivsatz.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Es ist einfach, das Formular online auszufüllen.', english: 'ausfüllen ist trennbar → aus-zu-füllen.', breakdown: 'Adjektiv + trennbares Verb.' },
        { german: 'Ich muss heute noch zum Amt gehen.', english: 'Nach einem Modalverb steht kein „zu“.', breakdown: 'Modalverb + Infinitiv.' },
        { german: 'Ich gehe nach der Arbeit schwimmen.', english: 'Auch nach „gehen“ steht kein „zu“.', breakdown: 'gehen + Infinitiv.' },
        { german: 'Ich freue mich darauf, dich bald zu sehen.', english: 'Das Verb braucht seine Präposition als da-Form.', breakdown: 'darauf + zu-Satz.' },
        { german: 'Wir haben die Möglichkeit, den Termin zu verschieben.', english: '„die Möglichkeit haben“ mit einem zu-Satz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Es ist schön, dich wiederzusehen.', english: 'wiedersehen ist trennbar → wieder-zu-sehen.', breakdown: 'Adjektiv + trennbares Verb.' }
      ],
      comparisons: [
        { concept: 'Mit „zu“ oder ohne?', explanation: 'Modalverben stehen mit dem reinen Infinitiv. Sehr viele andere Verben und Ausdrücke brauchen „zu“.' },
        { concept: 'zu-Satz oder dass-Satz?', explanation: 'Gleiches Subjekt → zu-Satz: Ich hoffe, bald zu kommen. Verschiedene Subjekte → dass-Satz: Ich hoffe, dass du kommst.' },
        { concept: 'Die drei Auslöser', explanation: 'Ein Verb (Ich versuche, …), ein Adjektiv (Es ist wichtig, …) oder ein Nomen (Ich habe Zeit, …).' },
        { concept: 'Wo steht kein „zu“?', explanation: 'Nach den Modalverben und nach sehen, hören, lassen, bleiben und gehen: Ich gehe schwimmen. Ich lasse es reparieren.' }
      ],
      quickSummary: [
        'Der Infinitiv mit „zu“ steht nach vielen Verben, Nomen und Adjektiven.',
        'Nach Modalverben steht kein „zu“.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Sehr nützlich beim Schreiben auf B1.',
        'Drei Auslöser: Verb, Adjektiv, Nomen.',
        'Gleiches Subjekt → zu-Satz. Anderes Subjekt → dass-Satz.',
        'Der zu-Satz hat kein eigenes Subjekt.',
        'Kein „zu“ nach sehen, hören, lassen, bleiben, gehen.',
        'Mit fester Präposition: Ich freue mich darauf, zu kommen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Braucht „Ich muss gehen“ ein „zu“?', answer: 'Nein', explanation: 'Modalverben stehen mit dem reinen Infinitiv.' },
        { question: 'Welche drei Auslöser gibt es für einen zu-Satz?', answer: 'Ein Verb, ein Adjektiv oder ein Nomen.', explanation: 'Ich versuche … / Es ist wichtig … / Ich habe Zeit …' },
        { question: 'Wann nimmst du einen zu-Satz und wann einen dass-Satz?', answer: 'Gleiches Subjekt → zu-Satz. Anderes Subjekt → dass-Satz.', explanation: 'Ich hoffe, bald zu kommen. / Ich hoffe, dass du kommst.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', answer: 'Nein.', explanation: 'Es ist immer das gleiche wie im Hauptsatz.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: auszufüllen.', explanation: 'aus-zu-füllen, an-zu-rufen, um-zu-ziehen.' },
        { question: 'Nach welchen Verben steht kein „zu“?', answer: 'Nach Modalverben und nach sehen, hören, lassen, bleiben, gehen.', explanation: 'Ich gehe schwimmen.' },
        { question: 'Nenne drei Nomen, nach denen ein zu-Satz folgt.', answer: 'Zeit, Lust, Angst', explanation: 'Dazu die Möglichkeit und der Plan.' },
        { question: 'Nenne drei Adjektive, nach denen ein zu-Satz folgt.', answer: 'wichtig, möglich, schwer', explanation: 'Dazu einfach und schön.' },
        { question: 'Wo steht der Infinitiv im zu-Satz?', answer: 'Ganz am Ende.', explanation: 'Es ist wichtig, die Frist einzuhalten.' },
        { question: 'Was brauchst du bei einem Verb mit fester Präposition?', answer: 'Eine da-Form vor dem zu-Satz.', explanation: 'Ich freue mich darauf, dich zu sehen.' },
        { question: 'Steht vor dem zu-Satz ein Komma?', answer: 'Bei einem längeren zu-Satz ja.', explanation: 'Bei sehr kurzen kann es fehlen.' },
        { question: 'Wie heißt „einhalten“ mit „zu“?', answer: 'einzuhalten', explanation: 'ein-zu-halten.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich versuche, pünktlich ___ kommen.', answer: 'zu', explanation: '„versuchen“ steht mit „zu“ + Infinitiv.' },
        { sentence: 'Es ist wichtig, die Frist ___. (einhalten, mit zu)', answer: 'einzuhalten', explanation: 'ein-zu-halten.' },
        { sentence: 'Ich habe keine Zeit, den Antrag heute ___. (ausfüllen, mit zu)', answer: 'auszufüllen', explanation: 'aus-zu-füllen.' },
        { sentence: 'Wir planen, nächsten Monat ___. (umziehen, mit zu)', answer: 'umzuziehen', explanation: 'um-zu-ziehen.' },
        { sentence: 'Ich hoffe, bald eine Antwort ___ bekommen. (gleiches Subjekt)', answer: 'zu', explanation: 'Gleiches Subjekt → zu-Satz.' },
        { sentence: 'Ich hoffe, ___ du bald kommst. (anderes Subjekt)', answer: 'dass', explanation: 'Verschiedene Subjekte → dass-Satz.' },
        { sentence: 'Ich habe keine Lust, heute noch ___. (einkaufen, mit zu)', answer: 'einzukaufen', explanation: 'ein-zu-kaufen.' },
        { sentence: 'Hast du Zeit, mir kurz ___ helfen?', answer: 'zu', explanation: '„Zeit haben“ + zu-Satz.' },
        { sentence: 'Es ist nicht möglich, den Vertrag heute ___ unterschreiben.', answer: 'zu', explanation: 'Nach „möglich“ folgt ein zu-Satz.' },
        { sentence: 'Ich muss heute noch zum Amt ___. (gehen, nach Modalverb)', answer: 'gehen', explanation: 'Nach einem Modalverb steht kein „zu“.' },
        { sentence: 'Ich gehe nach der Arbeit ___. (schwimmen)', answer: 'schwimmen', explanation: 'Auch nach „gehen“ steht kein „zu“.' },
        { sentence: 'Ich freue mich ___, dich bald zu sehen. (da-Form)', answer: 'darauf', explanation: 'Das Verb braucht seine Präposition.' },
        { sentence: 'Wir haben die ___, den Termin zu verschieben. (Nomen)', answer: 'Möglichkeit', explanation: '„die Möglichkeit haben“ + zu-Satz.' },
        { sentence: 'Es ist schön, dich ___. (wiedersehen, mit zu)', answer: 'wiederzusehen', explanation: 'wieder-zu-sehen.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Infinitiv mit „zu“.', options: ['auszufüllen', 'zu ausfüllen', 'ausfüllen zu'], correctIndex: 0, explanation: 'Das „zu“ steht zwischen Vorsilbe und Verb.' },
        { question: 'Welcher Satz ist richtig? (gleiches Subjekt)', options: ['Ich hoffe, dass ich bald komme.', 'Ich hoffe, bald zu kommen.', 'Ich hoffe, bald kommen.'], correctIndex: 1, explanation: 'Bei gleichem Subjekt ist der zu-Satz besser.' },
        { question: 'Welcher Satz ist richtig? (anderes Subjekt)', options: ['Ich hoffe, dich zu kommen.', 'Ich hoffe, dass du kommst.', 'Ich hoffe, du zu kommen.'], correctIndex: 1, explanation: 'Verschiedene Subjekte → dass-Satz.' },
        { question: 'Welcher Satz mit einem Modalverb ist richtig?', options: ['Ich muss zu gehen.', 'Ich muss gehen.', 'Ich muss zum gehen.'], correctIndex: 1, explanation: 'Nach einem Modalverb steht kein „zu“.' },
        { question: 'Welcher Satz mit „gehen“ ist richtig?', options: ['Ich gehe zu schwimmen.', 'Ich gehe schwimmen.', 'Ich gehe zum schwimmen.'], correctIndex: 1, explanation: 'Nach „gehen“ steht kein „zu“.' },
        { question: 'Welche Form ist richtig? (umziehen + zu)', options: ['zu umziehen', 'umzuziehen', 'umziehen zu'], correctIndex: 1, explanation: 'um-zu-ziehen.' },
        { question: 'Welche Form ist richtig? (wiedersehen + zu)', options: ['wiederzusehen', 'zu wiedersehen', 'wieder zu sehen'], correctIndex: 0, explanation: 'wieder-zu-sehen.' },
        { question: 'Welches Wort löst hier den zu-Satz aus? „Es ist wichtig, pünktlich zu sein.“', options: ['ein Verb', 'ein Adjektiv', 'ein Nomen'], correctIndex: 1, explanation: '„wichtig“ ist ein Adjektiv.' },
        { question: 'Welches Wort löst hier den zu-Satz aus? „Ich habe keine Zeit, zu kommen.“', options: ['ein Verb', 'ein Adjektiv', 'ein Nomen'], correctIndex: 2, explanation: '„Zeit“ ist ein Nomen.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', options: ['ja', 'nein', 'nur bei Adjektiven'], correctIndex: 1, explanation: 'Es ist immer das gleiche wie im Hauptsatz.' },
        { question: 'Welcher Satz mit fester Präposition ist richtig?', options: [
            'Ich freue mich, dich zu sehen.',
            'Ich freue mich darauf, dich zu sehen.',
            'Ich freue mich darüber, dich zu sehen.'
          ], correctIndex: 1, explanation: 'sich freuen auf → darauf.' },
        { question: 'Wo steht der Infinitiv im zu-Satz?', options: ['am Anfang', 'in der Mitte', 'ganz am Ende'], correctIndex: 2, explanation: 'Es ist wichtig, die Frist einzuhalten.' },
        { question: 'Nach welchem Verb steht KEIN „zu“?', options: ['versuchen', 'lassen', 'planen'], correctIndex: 1, explanation: 'Ich lasse das Auto reparieren.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Es ist schwer, einen Termin finden.',
            'Es ist schwer, einen Termin zu finden.',
            'Es ist schwer, zu einen Termin finden.'
          ], correctIndex: 1, explanation: 'Der Infinitiv mit „zu“ steht am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Man muss die Frist einhalten — das ist wichtig. (mit „Es ist wichtig“)', correctAnswer: 'Es ist wichtig, die Frist einzuhalten.', explanation: 'einhalten → einzuhalten.' },
        { prompt: 'Sag: Du willst jeden Tag Deutsch sprechen. (mit „versuchen“)', correctAnswer: 'Ich versuche, jeden Tag Deutsch zu sprechen.', explanation: 'Verb + zu-Satz.' },
        { prompt: 'Sag: Du hast heute keine Zeit für den Antrag. (mit „Zeit haben“ und „ausfüllen“)', correctAnswer: 'Ich habe keine Zeit, den Antrag auszufüllen.', explanation: 'Nomen + zu-Satz.' },
        { prompt: 'Sag euren Plan: nächsten Monat umziehen. (mit „planen“)', correctAnswer: 'Wir planen, nächsten Monat umzuziehen.', explanation: 'um-zu-ziehen.' },
        { prompt: 'Sag mit gleichem Subjekt: Du hoffst auf eine baldige Antwort. (mit zu-Satz)', correctAnswer: 'Ich hoffe, bald eine Antwort zu bekommen.', explanation: 'Gleiches Subjekt → zu-Satz.' },
        { prompt: 'Sag mit anderem Subjekt: Du hoffst, dass er kommt.', correctAnswer: 'Ich hoffe, dass er kommt.', explanation: 'Verschiedene Subjekte → dass-Satz.' },
        { prompt: 'Sag mit einer da-Form: Du freust dich auf das Wiedersehen. (mit zu-Satz)', correctAnswer: 'Ich freue mich darauf, dich zu sehen.', explanation: 'sich freuen auf → darauf.' },
        { prompt: 'Sag ohne „zu“: Du gehst nach der Arbeit schwimmen.', correctAnswer: 'Ich gehe nach der Arbeit schwimmen.', explanation: 'Nach „gehen“ steht kein „zu“.' },
        { prompt: 'Sag: Der Termin lässt sich verschieben. (mit „die Möglichkeit haben“)', correctAnswer: 'Wir haben die Möglichkeit, den Termin zu verschieben.', explanation: 'Nomen + zu-Satz.' }
      ]
    },
    reviewCards: [
      { front: 'Nach welchen Verben steht kein „zu“?', back: 'Nach den Modalverben' },
      { front: '„ausfüllen“ mit „zu“', back: 'auszufüllen' },
      { front: 'Die drei Auslöser', back: 'Verb (Ich versuche …) · Adjektiv (Es ist wichtig …) · Nomen (Ich habe Zeit …)' },
      { front: 'Der wichtigste Test', back: 'Gleiches Subjekt → zu-Satz. Anderes Subjekt → dass-Satz.' },
      { front: 'Beispiel für den Test', back: 'Ich hoffe, bald zu kommen. / Ich hoffe, dass du kommst.' },
      { front: 'Subjekt im zu-Satz', back: 'Kein eigenes — immer das gleiche wie im Hauptsatz.' },
      { front: 'Trennbare Verben', back: 'auszufüllen · anzurufen · umzuziehen · wiederzusehen' },
      { front: 'Kein „zu“ nach …', back: 'Modalverben, sehen, hören, lassen, bleiben, gehen' },
      { front: 'Häufige Nomen', back: 'Zeit, Lust, Angst, Möglichkeit, Plan' },
      { front: 'Häufige Adjektive', back: 'wichtig, möglich, schwer, einfach, schön' },
      { front: 'Mit fester Präposition', back: 'Ich freue mich darauf, dich zu sehen.' },
      { front: 'Wo steht der Infinitiv?', back: 'Ganz am Ende des zu-Satzes.' }
    ],
    relatedTopics: [
      'b1-ohne-statt-um-zu',
      'b1-infinitive-after-adjectives-nouns',
      'b1-scheinen-anfangen-aufhoeren-versuchen',
      'b1-damit-vs-umzu-advanced'
    ]
  }),
  createB1Topic({
    id: 'b1-ohne-statt-um-zu',
    category: 'Infinitive Clauses',
    title: 'um ... zu, ohne ... zu, statt ... zu',
    shortDescription: 'Ein Ziel nennen, etwas NICHT tun und etwas anderes tun.',
    whyItMatters: 'Mit diesen Strukturen schreibst du kurze, klare Erklärungen und stellst zwei Handlungen gegenüber.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['a2-um-zu', 'b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'um zu', 'ohne zu', 'statt zu', 'ziel'],
    lesson: {
      overview: 'Mit diesen Infinitivsätzen nennst du ein Ziel oder einen Gegensatz — ohne einen ganzen Nebensatz zu bauen.',
      coreRule: 'um … zu = das Ziel. ohne … zu = etwas passiert NICHT. statt … zu = etwas anderes passiert. Bedingung: Beide Teile haben dasselbe Subjekt.',
      detailedExplanation: [
        '„um … zu“ antwortet auf die Frage „Warum?“: Ich lerne Deutsch, um Arbeit zu finden.',
        '„ohne … zu“ sagt, was NICHT passiert ist: Er ging, ohne zu bezahlen.',
        '„statt … zu“ stellt die erwartete Handlung der echten gegenüber: Statt anzurufen, schrieb sie eine E-Mail.',
        'Alle drei brauchen in beiden Teilen dasselbe Subjekt.',
        'Bei zwei verschiedenen Subjekten brauchst du einen ganzen Nebensatz — zum Beispiel mit „damit“ oder „ohne dass“.',
        'Das ist die wichtigste Regel bei allen dreien. Prüfe immer zuerst das Subjekt.',
        'Beispiel: Ich lerne Deutsch, um Arbeit zu finden. Beide Teile: ich.',
        'Aber: Ich erkläre es langsam, damit du es verstehst. Hier sind es ich und du.',
        'Für jede der drei Formen gibt es auch eine Nebensatz-Variante mit eigenem Subjekt.',
        'um … zu → damit. ohne … zu → ohne dass. statt … zu → statt dass.',
        'Der Infinitivsatz steht meistens hinten, aber „statt“ steht oft vorn: Statt anzurufen, schrieb sie.',
        'Steht der Infinitivsatz vorn, kommt danach sofort das Verb des Hauptsatzes.',
        'Vor allen drei Infinitivsätzen steht ein Komma.',
        'Der Infinitiv mit „zu“ steht immer ganz am Ende des Infinitivsatzes.',
        'Bei trennbaren Verben rutscht das „zu“ in die Mitte: um anzurufen, ohne abzusagen, statt aufzustehen.',
        'Achtung: „um … zu“ hat auch eine zweite Bedeutung mit „zu + Adjektiv“.',
        'Beispiel: Es ist zu spät, um noch anzurufen. Das heißt: Es geht nicht mehr.',
        'Auch „genug“ funktioniert so: Ich habe genug Zeit, um alles zu erklären.',
        'Merke: um = Absicht, ohne = fehlende Handlung, statt = Ersatz. Drei klare Bedeutungen.'
      ],
      structurePatterns: [
        'um + Details + zu + Infinitiv',
        'ohne + zu + Infinitiv',
        'statt + zu + Infinitiv',
        'trennbar: anzurufen, auszufüllen',
        'Nebensatz-Varianten: damit · ohne dass · statt dass',
        'Infinitivsatz vorn: Statt anzurufen, schrieb sie eine E-Mail.',
        'zu + Adjektiv: Es ist zu spät, um noch anzurufen.',
        'genug: Ich habe genug Zeit, um alles zu erklären.',
        'Komma vor jedem Infinitivsatz'
      ],
      memoryTips: [
        'um = das Ziel. ohne = die fehlende Handlung. statt = die andere Handlung.',
        'Der Test ist immer: Ist das Subjekt in beiden Teilen gleich?',
        'Verschiedene Subjekte? Dann damit, ohne dass oder statt dass.',
        'Bei trennbaren Verben steht das „zu“ in der Mitte.',
        'Steht der Infinitivsatz vorn, kommt danach sofort das Verb.',
        'zu spät / zu teuer / genug → oft mit „um … zu“.'
      ],
      commonMistakes: [
        { mistake: '„um … zu“ bei zwei verschiedenen Subjekten benutzen.', whyWrong: 'Der Infinitivsatz braucht dasselbe Subjekt.', correctForm: 'Ich erkläre es, damit du es verstehst.' },
        { mistake: 'Nach „ohne“ oder „statt“ das „zu“ vergessen.', whyWrong: 'Die Struktur braucht „zu“ + Infinitiv.', correctForm: 'ohne zu bezahlen' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Bei trennbaren Verben steht „zu“ in der Mitte.', correctForm: 'statt anzurufen' },
        { mistake: '„Statt anzurufen, sie schrieb eine E-Mail“ sagen.', whyWrong: 'Steht der Infinitivsatz vorn, kommt danach sofort das Verb.', correctForm: 'Statt anzurufen, schrieb sie eine E-Mail.' },
        { mistake: '„ohne … zu“ bei zwei Subjekten benutzen.', whyWrong: 'Bei verschiedenen Subjekten brauchst du „ohne dass“.', correctForm: 'Er ging, ohne dass ich es merkte.' },
        { mistake: '„um“ und „ohne“ verwechseln.', whyWrong: 'um nennt ein Ziel, ohne eine fehlende Handlung.', correctForm: 'Ich rufe an, um zu fragen. — Er ging, ohne zu fragen.' },
        { mistake: 'Vor dem Infinitivsatz das Komma vergessen.', whyWrong: 'Vor um/ohne/statt … zu steht immer ein Komma.', correctForm: 'Ich lerne Deutsch, um Arbeit zu finden.' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um bessere Chancen zu haben.', english: 'Das ist mein Ziel.', breakdown: 'um … zu = Ziel.' },
        { german: 'Er ging aus dem Laden, ohne zu bezahlen.', english: 'Das Bezahlen ist NICHT passiert.', breakdown: 'ohne … zu = fehlende Handlung.' },
        { german: 'Statt anzurufen, schrieb sie eine E-Mail.', english: 'Man erwartet einen Anruf — sie schreibt aber.', breakdown: 'statt … zu = andere Handlung.' },
        { german: 'Wir sparen Geld, um später umzuziehen.', english: 'umziehen ist trennbar → um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Sie unterschrieb den Vertrag, ohne ihn genau zu lesen.', english: 'Auch ein Objekt kann im ohne-Satz stehen.', breakdown: 'ohne + Objekt + zu + Infinitiv.' },
        { german: 'Statt den Termin abzusagen, kam er einfach nicht.', english: 'absagen ist trennbar → ab-zu-sagen.', breakdown: 'absagen → abzusagen.' },
        { german: 'Ich erkläre es langsam, damit du es verstehst.', english: 'Zwei Subjekte — deshalb „damit“ statt „um … zu“.', breakdown: 'damit + eigenes Subjekt.' },
        { german: 'Er ging, ohne dass ich es gemerkt habe.', english: 'Zwei Subjekte — deshalb „ohne dass“.', breakdown: 'ohne dass + Nebensatz.' },
        { german: 'Ich rufe beim Amt an, um einen Termin zu bekommen.', english: 'Die Frage „Warum?“ wird beantwortet.', breakdown: 'um … zu = Absicht.' },
        { german: 'Sie ist gegangen, ohne sich zu verabschieden.', english: 'Ein Reflexivpronomen im ohne-Satz.', breakdown: 'ohne + sich + zu + Infinitiv.' },
        { german: 'Statt zu diskutieren, sollten wir eine Lösung suchen.', english: '„statt“ kann auch einen Vorschlag einleiten.', breakdown: 'statt … zu vorn.' },
        { german: 'Es ist zu spät, um noch anzurufen.', english: '„zu spät“ zeigt: Es geht nicht mehr.', breakdown: 'zu + Adjektiv + um … zu.' },
        { german: 'Der Weg ist zu weit, um zu Fuß zu gehen.', english: 'Auch hier: Es ist nicht möglich.', breakdown: 'zu weit + um … zu.' },
        { german: 'Ich habe genug Zeit, um alles zu erklären.', english: 'Nach „genug“ folgt oft „um … zu“.', breakdown: 'genug + um … zu.' },
        { german: 'Um pünktlich zu sein, bin ich früher losgefahren.', english: 'Auch der um-Satz kann vorn stehen.', breakdown: 'um-Satz auf Position 1.' },
        { german: 'Ohne den Ausweis zu zeigen, kommt man nicht rein.', english: 'Der ohne-Satz steht hier vorn.', breakdown: 'ohne-Satz auf Position 1.' },
        { german: 'Ich bin zum Amt gegangen, um den Antrag abzugeben.', english: 'abgeben ist trennbar → ab-zu-geben.', breakdown: 'abgeben → abzugeben.' },
        { german: 'Statt aufzustehen, blieb er einfach liegen.', english: 'aufstehen ist trennbar → auf-zu-stehen.', breakdown: 'aufstehen → aufzustehen.' }
      ],
      comparisons: [
        { concept: 'Infinitivsatz oder Nebensatz?', explanation: 'Gleiches Subjekt → um/ohne/statt … zu. Verschiedene Subjekte → ein ganzer Nebensatz.' },
        { concept: 'Die drei Nebensatz-Varianten', explanation: 'um … zu → damit. ohne … zu → ohne dass. statt … zu → statt dass. Sie brauchst du bei verschiedenen Subjekten.' },
        { concept: 'Die drei Bedeutungen', explanation: 'um = Absicht (Warum?). ohne = etwas fehlt. statt = etwas anderes passiert, als man erwartet.' },
        { concept: 'zu spät, zu teuer, genug', explanation: 'Nach diesen Wörtern folgt oft „um … zu“: Es ist zu spät, um anzurufen. Ich habe genug Zeit, um zu helfen.' }
      ],
      quickSummary: [
        'um … zu = das Ziel.',
        'ohne … zu = etwas passiert nicht.',
        'statt … zu = etwas anderes passiert.',
        'Immer dasselbe Subjekt in beiden Teilen.',
        'Verschiedene Subjekte: damit, ohne dass, statt dass.',
        'Vor dem Infinitivsatz steht ein Komma.',
        'Bei trennbaren Verben steht das „zu“ in der Mitte.',
        'Steht der Infinitivsatz vorn, folgt sofort das Verb.',
        'zu spät / genug + um … zu.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche Struktur sagt, dass etwas NICHT passiert ist?', answer: 'ohne … zu', explanation: 'Beispiel: ohne zu bezahlen.' },
        { question: 'Welche Bedingung gilt bei allen drei Formen?', answer: 'Beide Teile brauchen dasselbe Subjekt.', explanation: 'Sonst nimmst du einen Nebensatz.' },
        { question: 'Wie heißt die Nebensatz-Variante zu „um … zu“?', answer: 'damit', explanation: 'Ich erkläre es, damit du es verstehst.' },
        { question: 'Wie heißt die Nebensatz-Variante zu „ohne … zu“?', answer: 'ohne dass', explanation: 'Er ging, ohne dass ich es merkte.' },
        { question: 'Welche Frage beantwortet „um … zu“?', answer: 'Warum? / Wozu?', explanation: 'Ich lerne Deutsch, um Arbeit zu finden.' },
        { question: 'Was zeigt „statt … zu“?', answer: 'Etwas anderes passiert, als man erwartet.', explanation: 'Statt anzurufen, schrieb sie eine E-Mail.' },
        { question: 'Steht vor dem Infinitivsatz ein Komma?', answer: 'Ja, immer.', explanation: 'Ich lerne Deutsch, um Arbeit zu finden.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: anzurufen.', explanation: 'ab-zu-sagen, auf-zu-stehen, um-zu-ziehen.' },
        { question: 'Was kommt nach einem Infinitivsatz am Satzanfang?', answer: 'Das Verb des Hauptsatzes.', explanation: 'Statt anzurufen, schrieb sie eine E-Mail.' },
        { question: 'Welche Wörter stehen oft vor „um … zu“?', answer: 'zu spät, zu teuer, zu weit, genug.', explanation: 'Es ist zu spät, um noch anzurufen.' },
        { question: 'Wo steht der Infinitiv im Infinitivsatz?', answer: 'Ganz am Ende.', explanation: 'um bessere Chancen zu haben.' },
        { question: 'Was bedeutet „Es ist zu spät, um anzurufen“?', answer: 'Es geht nicht mehr.', explanation: '„zu“ + Adjektiv zeigt: Es ist nicht möglich.' }
      ],
      fillInTheBlank: [
        { sentence: 'Er ging, ohne ___ bezahlen.', answer: 'zu', explanation: 'Nach „ohne“ steht „zu“ + Infinitiv.' },
        { sentence: 'Ich lerne Deutsch, ___ bessere Chancen zu haben. (Ziel)', answer: 'um', explanation: '„um … zu“ nennt das Ziel.' },
        { sentence: '___ anzurufen, schrieb sie eine E-Mail. (andere Handlung)', answer: 'Statt', explanation: '„statt … zu“ nennt die andere Handlung.' },
        { sentence: 'Wir sparen Geld, um später ___. (umziehen, mit zu)', answer: 'umzuziehen', explanation: 'um-zu-ziehen.' },
        { sentence: 'Statt den Termin ___, kam er einfach nicht. (absagen, mit zu)', answer: 'abzusagen', explanation: 'ab-zu-sagen.' },
        { sentence: 'Ich erkläre es langsam, ___ du es verstehst. (zwei Subjekte)', answer: 'damit', explanation: 'Bei verschiedenen Subjekten nimmt man „damit“.' },
        { sentence: 'Er ging, ohne ___ ich es gemerkt habe. (zwei Subjekte)', answer: 'dass', explanation: '„ohne dass“ bei verschiedenen Subjekten.' },
        { sentence: 'Sie ist gegangen, ohne ___ zu verabschieden. (Reflexivpronomen)', answer: 'sich', explanation: 'Das Reflexivpronomen steht vor dem zu-Infinitiv.' },
        { sentence: 'Es ist ___ spät, um noch anzurufen. (Verstärkung)', answer: 'zu', explanation: '„zu spät“ zeigt: Es geht nicht mehr.' },
        { sentence: 'Ich habe ___ Zeit, um alles zu erklären. (ausreichend)', answer: 'genug', explanation: 'Nach „genug“ folgt oft „um … zu“.' },
        { sentence: 'Ich bin zum Amt gegangen, um den Antrag ___. (abgeben, mit zu)', answer: 'abzugeben', explanation: 'ab-zu-geben.' },
        { sentence: 'Statt ___, blieb er einfach liegen. (aufstehen, mit zu)', answer: 'aufzustehen', explanation: 'auf-zu-stehen.' },
        { sentence: 'Um pünktlich zu sein, ___ ich früher losgefahren. (Hilfsverb)', answer: 'bin', explanation: 'Nach dem Infinitivsatz kommt sofort das Verb.' },
        { sentence: 'Ich rufe beim Amt an, um einen Termin ___ bekommen.', answer: 'zu', explanation: 'Der Infinitiv mit „zu“ steht am Ende.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck sagt: Sie hat NICHT angerufen, sondern etwas anderes gemacht?', options: ['statt anzurufen', 'ohne anzurufen', 'um anzurufen'], correctIndex: 0, explanation: '„statt … zu“ nennt die andere Handlung.' },
        { question: 'Welche Struktur nennt ein Ziel?', options: ['ohne … zu', 'um … zu', 'statt … zu'], correctIndex: 1, explanation: 'Sie antwortet auf „Warum?“.' },
        { question: 'Welche Bedingung gilt bei allen drei Formen?', options: ['gleiches Subjekt', 'gleiches Verb', 'gleiche Zeitform'], correctIndex: 0, explanation: 'Sonst brauchst du einen Nebensatz.' },
        { question: 'Welcher Satz ist bei zwei Subjekten richtig?', options: [
            'Ich erkläre es, um du es verstehst.',
            'Ich erkläre es, damit du es verstehst.',
            'Ich erkläre es, um es zu verstehen du.'
          ], correctIndex: 1, explanation: 'Verschiedene Subjekte → „damit“.' },
        { question: 'Welche Nebensatz-Variante gehört zu „ohne … zu“?', options: ['ohne dass', 'damit', 'statt dass'], correctIndex: 0, explanation: 'Er ging, ohne dass ich es merkte.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Statt anzurufen, sie schrieb eine E-Mail.',
            'Statt anzurufen, schrieb sie eine E-Mail.',
            'Statt sie anzurufen, schrieb eine E-Mail.'
          ], correctIndex: 1, explanation: 'Nach dem Infinitivsatz kommt sofort das Verb.' },
        { question: 'Welche Form ist richtig? (absagen + zu)', options: ['zu absagen', 'abzusagen', 'absagen zu'], correctIndex: 1, explanation: 'ab-zu-sagen.' },
        { question: 'Was bedeutet „Es ist zu spät, um anzurufen“?', options: ['Es ist noch möglich.', 'Es geht nicht mehr.', 'Man muss anrufen.'], correctIndex: 1, explanation: '„zu“ + Adjektiv zeigt eine Grenze.' },
        { question: 'Welches Wort steht oft vor „um … zu“?', options: ['genug', 'schon', 'immer'], correctIndex: 0, explanation: 'Ich habe genug Zeit, um zu helfen.' },
        { question: 'Welcher Satz sagt, dass etwas fehlt?', options: [
            'Er ging, um zu bezahlen.',
            'Er ging, ohne zu bezahlen.',
            'Er ging, statt zu bezahlen.'
          ], correctIndex: 1, explanation: '„ohne … zu“ zeigt die fehlende Handlung.' },
        { question: 'Wo steht der Infinitiv im Infinitivsatz?', options: ['am Anfang', 'ganz am Ende', 'nach dem Komma'], correctIndex: 1, explanation: 'um bessere Chancen zu haben.' },
        { question: 'Braucht man vor dem Infinitivsatz ein Komma?', options: ['ja, immer', 'nein, nie', 'nur bei „um“'], correctIndex: 0, explanation: 'Ich lerne Deutsch, um Arbeit zu finden.' },
        { question: 'Welcher Satz mit einem Reflexivverb ist richtig?', options: [
            'Sie ging, ohne zu sich verabschieden.',
            'Sie ging, ohne sich zu verabschieden.',
            'Sie ging, ohne sich verabschieden zu.'
          ], correctIndex: 1, explanation: 'Das Reflexivpronomen steht vor dem zu-Infinitiv.' },
        { question: 'Welche drei Bedeutungen gehören zusammen?', options: [
            'um = Ersatz, ohne = Ziel, statt = fehlt',
            'um = Ziel, ohne = fehlt, statt = Ersatz',
            'um = fehlt, ohne = Ersatz, statt = Ziel'
          ], correctIndex: 1, explanation: 'Das ist die Kernregel dieses Themas.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Dein Ziel beim Deutschlernen ist es, Arbeit zu finden. (mit „um … zu“)', correctAnswer: 'Ich lerne Deutsch, um Arbeit zu finden.', explanation: '„um … zu“ nennt das Ziel.' },
        { prompt: 'Sag: Er ging aus dem Laden. Er bezahlte nicht. (mit „ohne … zu“)', correctAnswer: 'Er ging aus dem Laden, ohne zu bezahlen.', explanation: '„ohne … zu“ zeigt die fehlende Handlung.' },
        { prompt: 'Sag: Sie rief nicht an. Sie schrieb eine E-Mail. (mit „statt … zu“ vorn)', correctAnswer: 'Statt anzurufen, schrieb sie eine E-Mail.', explanation: 'Nach dem Infinitivsatz kommt sofort das Verb.' },
        { prompt: 'Sag: Ihr spart Geld. Ziel: später umziehen. (mit „um … zu“)', correctAnswer: 'Wir sparen Geld, um später umzuziehen.', explanation: 'um-zu-ziehen.' },
        { prompt: 'Sag mit zwei Subjekten: Du erklärst es langsam. Ziel: Er versteht es.', correctAnswer: 'Ich erkläre es langsam, damit er es versteht.', explanation: 'Verschiedene Subjekte → „damit“.' },
        { prompt: 'Sag: Sie ging weg. Sie verabschiedete sich nicht. (mit „ohne … zu“)', correctAnswer: 'Sie ist gegangen, ohne sich zu verabschieden.', explanation: 'Das Reflexivpronomen steht vor dem zu-Infinitiv.' },
        { prompt: 'Sag: Anrufen geht nicht mehr. Es ist spät. (mit „zu spät“ und „um … zu“)', correctAnswer: 'Es ist zu spät, um noch anzurufen.', explanation: '„zu“ + Adjektiv zeigt eine Grenze.' },
        { prompt: 'Sag: Du gingst zum Amt. Ziel: den Antrag abgeben. (mit „um … zu“)', correctAnswer: 'Ich bin zum Amt gegangen, um den Antrag abzugeben.', explanation: 'ab-zu-geben.' },
        { prompt: 'Sag mit dem um-Satz vorn: Du fuhrst früher los. Ziel: pünktlich sein.', correctAnswer: 'Um pünktlich zu sein, bin ich früher losgefahren.', explanation: 'Der um-Satz steht auf Position 1.' }
      ]
    },
    reviewCards: [
      { front: 'Ziel / nicht getan / stattdessen', back: 'um … zu / ohne … zu / statt … zu' },
      { front: 'Sie hat nicht angerufen, sondern geschrieben', back: 'statt anzurufen' },
      { front: 'Die Bedingung', back: 'Beide Teile brauchen dasselbe Subjekt.' },
      { front: 'Verschiedene Subjekte', back: 'damit · ohne dass · statt dass' },
      { front: 'um … zu', back: 'Antwortet auf „Warum?“: Ich lerne Deutsch, um Arbeit zu finden.' },
      { front: 'ohne … zu', back: 'Etwas fehlt: Er ging, ohne zu bezahlen.' },
      { front: 'statt … zu', back: 'Etwas anderes passiert: Statt anzurufen, schrieb sie.' },
      { front: 'Komma', back: 'Vor jedem Infinitivsatz steht ein Komma.' },
      { front: 'Trennbare Verben', back: 'anzurufen · abzusagen · aufzustehen · umzuziehen' },
      { front: 'Infinitivsatz vorn', back: 'Danach kommt sofort das Verb: Statt anzurufen, schrieb sie.' },
      { front: 'zu spät / genug', back: 'Es ist zu spät, um anzurufen. Ich habe genug Zeit, um zu helfen.' },
      { front: 'Wo steht der Infinitiv?', back: 'Ganz am Ende des Infinitivsatzes.' }
    ],
    relatedTopics: [
      'b1-damit-vs-umzu-advanced',
      'b1-zu-infinitive-expanded',
      'b1-obwohl-damit-sodass',
      'b1-infinitive-after-adjectives-nouns'
    ]
  }),
  createB1Topic({
    id: 'b1-haben-sein-zu-infinitive',
    category: 'Infinitive Clauses',
    title: 'haben/sein + zu + Infinitiv — der Anfang',
    shortDescription: 'Pflicht und Möglichkeit in formellen Strukturen erkennen.',
    whyItMatters: 'Diese Formen stehen in Anleitungen, in formellen Texten, in Verträgen und in der Amtssprache.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['b1-zu-infinitive-expanded', 'b1-passive-with-modals'],
    tags: ['zu infinitive', 'formal German', 'obligation', 'behördendeutsch'],
    lesson: {
      overview: '„haben + zu“ und „sein + zu“ sind formelle Strukturen. Sie ersetzen oft ein Modalverb.',
      coreRule: '„haben + zu“ heißt meistens „müssen“. „sein + zu“ heißt meistens „muss/kann gemacht werden“.',
      detailedExplanation: [
        '„Ich habe die Rechnung zu bezahlen“ heißt: Ich muss die Rechnung bezahlen.',
        '„Das Formular ist auszufüllen“ heißt: Das Formular muss ausgefüllt werden.',
        '„Die Regel ist leicht zu verstehen“ heißt: Man kann die Regel leicht verstehen.',
        'Diese Formen klingen formeller als „müssen“ und „können“.',
        'Auf B1 musst du sie vor allem erkennen — du musst sie nicht oft selbst benutzen.',
        'Der wichtigste Unterschied ist die Perspektive: aktiv oder passiv.',
        '„haben + zu“ ist aktiv. Eine Person hat eine Pflicht: Ich habe die Rechnung zu bezahlen.',
        '„sein + zu“ ist passiv. Eine Sache muss gemacht werden: Die Rechnung ist zu bezahlen.',
        'Merke also: Bei „haben“ steht eine Person als Subjekt, bei „sein“ eine Sache.',
        'Bei „sein + zu“ gibt es zwei Bedeutungen. Meistens heißt es „muss gemacht werden“.',
        'Steht aber ein Adjektiv wie leicht, schwer oder gut dabei, heißt es „kann gemacht werden“.',
        'Vergleiche: Das Formular ist auszufüllen (Pflicht). Die Regel ist leicht zu verstehen (Möglichkeit).',
        'Auch mit „nicht“ heißt es oft „können“: Der Fehler ist nicht zu finden. Also: Man kann ihn nicht finden.',
        'Bei trennbaren Verben steht das „zu“ wie immer in der Mitte: auszufüllen, hochzuladen, abzugeben.',
        'Diese Strukturen findest du in Verträgen, Formularen, Hausordnungen und Amtsbriefen.',
        'Typische Beispiele: Die Miete ist bis zum dritten Werktag zu überweisen. Die Hinweise sind zu beachten.',
        'Für die B1-Prüfung reicht das Erkennen. Beim Sprechen nimm einfach „müssen“ oder „können“.',
        'Es gibt noch eine dritte, ähnliche Form: „sich lassen“. Das Problem lässt sich lösen.',
        'Alle drei sagen fast das Gleiche: Das Problem kann gelöst werden. Nur der Ton ist anders.'
      ],
      structurePatterns: [
        'Subjekt + haben + Objekt + zu + Infinitiv',
        'Sache + sein + zu + Infinitiv',
        'leicht/schwer + zu + Infinitiv',
        'Formelle Anweisung: ist … zu beachten',
        'haben + zu = aktiv (Person hat die Pflicht)',
        'sein + zu = passiv (Sache muss gemacht werden)',
        'mit Adjektiv → Möglichkeit: ist leicht zu verstehen',
        'mit nicht → Möglichkeit: ist nicht zu finden',
        'Alternative: sich lassen (Das Problem lässt sich lösen.)'
      ],
      memoryTips: [
        '„haben + zu“ fühlt sich nach aktiver Pflicht an.',
        '„sein + zu“ fühlt sich nach Passiv oder nach Möglichkeit an.',
        'Person als Subjekt → haben. Sache als Subjekt → sein.',
        'Mit einem Adjektiv wie leicht oder schwer heißt „sein + zu“ meistens „können“.',
        'Im Gespräch einfach „müssen“ oder „können“ sagen.',
        'Diese Formen stehen in Verträgen, Formularen und Amtsbriefen.'
      ],
      commonMistakes: [
        { mistake: 'Diese Formen in jedem Gespräch benutzen.', whyWrong: 'Sie klingen formell und steif.', correctForm: 'Ich muss die Rechnung bezahlen.' },
        { mistake: 'Das „zu“ vergessen.', whyWrong: 'Die Struktur braucht immer „zu“ + Infinitiv.', correctForm: 'Das Formular ist auszufüllen.' },
        { mistake: '„sein + zu“ mit einem normalen Passiv verwechseln.', whyWrong: '„sein + zu“ zeigt eine Pflicht oder eine Möglichkeit.', correctForm: 'Die Regel ist leicht zu verstehen.' },
        { mistake: '„Das Formular hat auszufüllen“ sagen.', whyWrong: 'Bei einer Sache als Subjekt steht „sein“, nicht „haben“.', correctForm: 'Das Formular ist auszufüllen.' },
        { mistake: '„Ich bin die Rechnung zu bezahlen“ sagen.', whyWrong: 'Bei einer Person als Subjekt steht „haben“.', correctForm: 'Ich habe die Rechnung zu bezahlen.' },
        { mistake: '„Die Unterlagen sind online zu hochladen“ sagen.', whyWrong: 'Bei trennbaren Verben steht das „zu“ in der Mitte.', correctForm: 'Die Unterlagen sind online hochzuladen.' },
        { mistake: '„Die Regel ist leicht zu verstehen“ als Pflicht lesen.', whyWrong: 'Mit einem Adjektiv wie „leicht“ heißt es „können“.', correctForm: 'Man kann die Regel leicht verstehen.' }
      ],
      examples: [
        { german: 'Ich habe die Rechnung bis Freitag zu bezahlen.', english: 'Formell für: Ich muss die Rechnung bezahlen.', breakdown: 'haben + zu = müssen.' },
        { german: 'Das Formular ist vollständig auszufüllen.', english: 'Formell für: Das Formular muss ausgefüllt werden.', breakdown: 'sein + zu = Pflicht.' },
        { german: 'Die Hinweise sind zu beachten.', english: 'So steht es in einer offiziellen Anleitung.', breakdown: 'sein + zu + Infinitiv.' },
        { german: 'Die Regel ist leicht zu verstehen.', english: 'Hier heißt „sein + zu“: Man KANN es leicht verstehen.', breakdown: 'sein + zu = Möglichkeit.' },
        { german: 'Der Fehler ist schwer zu finden.', english: 'Auch hier: Man kann ihn nur schwer finden.', breakdown: 'schwer + zu + Infinitiv.' },
        { german: 'Alle Unterlagen sind online hochzuladen.', english: 'hochladen ist trennbar → hoch-zu-laden.', breakdown: 'hochladen → hochzuladen.' },
        { german: 'Man muss das Formular vollständig ausfüllen.', english: 'Die normale Variante für den Alltag.', breakdown: 'man + müssen.' },
        { german: 'Die Miete ist bis zum dritten Werktag zu überweisen.', english: 'Ein typischer Satz aus einem Mietvertrag.', breakdown: 'sein + zu = Pflicht.' },
        { german: 'Der Antrag ist persönlich abzugeben.', english: 'abgeben ist trennbar → ab-zu-geben.', breakdown: 'abgeben → abzugeben.' },
        { german: 'Wir haben noch einige Fragen zu klären.', english: '„haben + zu“ mit einer Person als Subjekt.', breakdown: 'haben + zu = müssen.' },
        { german: 'Sie hat den Bericht bis Montag abzugeben.', english: 'Auch hier: eine aktive Pflicht.', breakdown: 'haben + zu + trennbares Verb.' },
        { german: 'Der Fehler ist nicht zu finden.', english: 'Mit „nicht“ heißt es: Man kann ihn nicht finden.', breakdown: 'sein + nicht + zu = Möglichkeit.' },
        { german: 'Diese Schrift ist kaum zu lesen.', english: 'Auch „kaum“ zeigt eine Möglichkeit.', breakdown: 'kaum + zu + Infinitiv.' },
        { german: 'Das Problem ist leicht zu lösen.', english: 'Bedeutet: Man kann es leicht lösen.', breakdown: 'leicht + zu + Infinitiv.' },
        { german: 'Das Problem lässt sich leicht lösen.', english: 'Die gleiche Idee mit „sich lassen“.', breakdown: 'sich lassen als Alternative.' },
        { german: 'Die Öffnungszeiten sind der Website zu entnehmen.', english: 'Sehr formelle Amtssprache.', breakdown: 'sein + zu + Infinitiv.' },
        { german: 'Ich muss die Rechnung bis Freitag bezahlen.', english: 'Die normale Variante im Gespräch.', breakdown: 'müssen statt haben + zu.' },
        { german: 'Bitte beachten Sie die Hinweise.', english: 'Freundlicher als „Die Hinweise sind zu beachten“.', breakdown: 'Imperativ statt sein + zu.' }
      ],
      comparisons: [
        { concept: 'Formell oder Alltag?', explanation: '„Das Formular ist auszufüllen“ ist formell. „Man muss das Formular ausfüllen“ sagt man im Alltag.' },
        { concept: 'haben oder sein?', explanation: 'Person als Subjekt → haben + zu (aktiv): Ich habe die Rechnung zu bezahlen. Sache als Subjekt → sein + zu (passiv): Die Rechnung ist zu bezahlen.' },
        { concept: 'Pflicht oder Möglichkeit?', explanation: 'Ohne Adjektiv meistens Pflicht: Das Formular ist auszufüllen. Mit leicht, schwer, kaum oder nicht meistens Möglichkeit: Die Regel ist leicht zu verstehen.' },
        { concept: 'Drei Wege für dieselbe Idee', explanation: 'Das Problem ist leicht zu lösen. · Das Problem lässt sich leicht lösen. · Man kann das Problem leicht lösen. Der Ton wird von formell zu normal.' }
      ],
      quickSummary: [
        '„haben + zu“ heißt meistens „müssen“.',
        '„sein + zu“ heißt „muss gemacht werden“ oder „kann gemacht werden“.',
        'Sehr häufig in formellen Anweisungen.',
        'Erst erkennen, dann vorsichtig benutzen.',
        'Person als Subjekt → haben. Sache als Subjekt → sein.',
        'Mit leicht, schwer, kaum oder nicht → Möglichkeit.',
        'Bei trennbaren Verben steht das „zu“ in der Mitte.',
        'Im Gespräch: einfach „müssen“ oder „können“.',
        'Alternative: sich lassen (Das Problem lässt sich lösen.)'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Klingt „Das Formular ist auszufüllen“ formell oder locker?', answer: 'formell', explanation: '„sein + zu“ steht in offiziellen Anweisungen.' },
        { question: 'Wann nimmst du „haben + zu“?', answer: 'Wenn eine Person das Subjekt ist.', explanation: 'Ich habe die Rechnung zu bezahlen.' },
        { question: 'Wann nimmst du „sein + zu“?', answer: 'Wenn eine Sache das Subjekt ist.', explanation: 'Die Rechnung ist zu bezahlen.' },
        { question: 'Welche Perspektive hat „haben + zu“?', answer: 'Aktiv — eine Person hat eine Pflicht.', explanation: '„sein + zu“ ist dagegen passiv.' },
        { question: 'Welche zwei Bedeutungen hat „sein + zu“?', answer: 'Pflicht oder Möglichkeit.', explanation: 'Das Formular ist auszufüllen. / Die Regel ist leicht zu verstehen.' },
        { question: 'Woran erkennst du die Bedeutung „Möglichkeit“?', answer: 'An einem Adjektiv wie leicht, schwer oder kaum.', explanation: 'Auch „nicht“ zeigt oft eine Möglichkeit.' },
        { question: 'Was bedeutet „Der Fehler ist nicht zu finden“?', answer: 'Man kann ihn nicht finden.', explanation: 'Mit „nicht“ heißt es „können“.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: auszufüllen.', explanation: 'hoch-zu-laden, ab-zu-geben.' },
        { question: 'Wo findest du diese Strukturen?', answer: 'In Verträgen, Formularen, Hausordnungen und Amtsbriefen.', explanation: 'Im Gespräch hört man sie selten.' },
        { question: 'Was sagst du im Gespräch stattdessen?', answer: '„müssen“ oder „können“.', explanation: 'Ich muss die Rechnung bezahlen.' },
        { question: 'Welche dritte Form sagt fast das Gleiche?', answer: '„sich lassen“.', explanation: 'Das Problem lässt sich lösen.' },
        { question: 'Was musst du auf B1 vor allem können?', answer: 'Diese Formen erkennen.', explanation: 'Selbst benutzen musst du sie nicht oft.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Hinweise sind ___ beachten.', answer: 'zu', explanation: 'sein + zu + Infinitiv.' },
        { sentence: 'Ich ___ die Rechnung bis Freitag zu bezahlen. (Person als Subjekt)', answer: 'habe', explanation: 'Bei einer Person steht „haben + zu“.' },
        { sentence: 'Das Formular ___ vollständig auszufüllen. (Sache als Subjekt)', answer: 'ist', explanation: 'Bei einer Sache steht „sein + zu“.' },
        { sentence: 'Alle Unterlagen sind online ___. (hochladen, mit zu)', answer: 'hochzuladen', explanation: 'hoch-zu-laden.' },
        { sentence: 'Der Antrag ist persönlich ___. (abgeben, mit zu)', answer: 'abzugeben', explanation: 'ab-zu-geben.' },
        { sentence: 'Die Regel ist ___ zu verstehen. (einfach, Möglichkeit)', answer: 'leicht', explanation: 'Mit einem Adjektiv heißt es „können“.' },
        { sentence: 'Der Fehler ist ___ zu finden. (Verneinung)', answer: 'nicht', explanation: 'Mit „nicht“ heißt es: Man kann ihn nicht finden.' },
        { sentence: 'Die Miete ist bis zum dritten Werktag zu ___. (überweisen)', answer: 'überweisen', explanation: 'Untrennbares Verb, „zu“ steht davor.' },
        { sentence: 'Wir ___ noch einige Fragen zu klären. (Person als Subjekt)', answer: 'haben', explanation: 'Eine aktive Pflicht.' },
        { sentence: 'Sie hat den Bericht bis Montag ___. (abgeben, mit zu)', answer: 'abzugeben', explanation: 'haben + zu + trennbares Verb.' },
        { sentence: 'Das Problem ___ sich leicht lösen. (lassen)', answer: 'lässt', explanation: 'Die Alternative mit „sich lassen“.' },
        { sentence: 'Diese Schrift ist ___ zu lesen. (fast nicht)', answer: 'kaum', explanation: '„kaum“ zeigt eine Möglichkeit.' },
        { sentence: 'Man ___ das Formular vollständig ausfüllen. (Alltag)', answer: 'muss', explanation: 'Die normale Variante im Gespräch.' },
        { sentence: 'Die Öffnungszeiten sind der Website zu ___. (entnehmen)', answer: 'entnehmen', explanation: 'Sehr formelle Amtssprache.' }
      ],
      multipleChoice: [
        { question: 'Welcher Alltagssatz passt zu „Das Formular ist auszufüllen“?', options: ['Man muss das Formular ausfüllen.', 'Man hat das Formular ausgefüllt.', 'Das Formular füllt aus.'], correctIndex: 0, explanation: '„sein + zu“ drückt hier eine Pflicht aus.' },
        { question: 'Welcher Satz mit einer Person als Subjekt ist richtig?', options: ['Ich bin die Rechnung zu bezahlen.', 'Ich habe die Rechnung zu bezahlen.', 'Ich werde die Rechnung zu bezahlen.'], correctIndex: 1, explanation: 'Bei einer Person steht „haben + zu“.' },
        { question: 'Welcher Satz mit einer Sache als Subjekt ist richtig?', options: ['Das Formular hat auszufüllen.', 'Das Formular ist auszufüllen.', 'Das Formular wird auszufüllen.'], correctIndex: 1, explanation: 'Bei einer Sache steht „sein + zu“.' },
        { question: 'Welche Perspektive hat „haben + zu“?', options: ['passiv', 'aktiv', 'beides'], correctIndex: 1, explanation: 'Eine Person hat die Pflicht.' },
        { question: 'Was bedeutet „Die Regel ist leicht zu verstehen“?', options: [
            'Man muss die Regel verstehen.',
            'Man kann die Regel leicht verstehen.',
            'Die Regel wurde verstanden.'
          ], correctIndex: 1, explanation: 'Mit einem Adjektiv heißt es „können“.' },
        { question: 'Was bedeutet „Der Fehler ist nicht zu finden“?', options: [
            'Man darf ihn nicht finden.',
            'Man kann ihn nicht finden.',
            'Man muss ihn finden.'
          ], correctIndex: 1, explanation: 'Mit „nicht“ zeigt es eine Möglichkeit.' },
        { question: 'Welche Form ist richtig? (hochladen + zu)', options: ['zu hochladen', 'hochzuladen', 'hochladen zu'], correctIndex: 1, explanation: 'hoch-zu-laden.' },
        { question: 'Wo findest du diese Strukturen am häufigsten?', options: ['im Gespräch mit Freunden', 'in Verträgen und Amtsbriefen', 'in SMS'], correctIndex: 1, explanation: 'Sie klingen formell.' },
        { question: 'Welcher Satz sagt fast das Gleiche wie „Das Problem ist leicht zu lösen“?', options: [
            'Das Problem lässt sich leicht lösen.',
            'Das Problem hat sich gelöst.',
            'Das Problem wurde gelöst.'
          ], correctIndex: 0, explanation: '„sich lassen“ ist die Alternative.' },
        { question: 'Was sagst du im Gespräch statt „Ich habe die Rechnung zu bezahlen“?', options: [
            'Ich muss die Rechnung bezahlen.',
            'Ich bin die Rechnung bezahlt.',
            'Die Rechnung hat mich bezahlt.'
          ], correctIndex: 0, explanation: '„müssen“ ist die normale Variante.' },
        { question: 'Welches Wort zeigt eine Möglichkeit an?', options: ['vollständig', 'kaum', 'persönlich'], correctIndex: 1, explanation: 'Diese Schrift ist kaum zu lesen.' },
        { question: 'Welcher Satz ist eine formelle Pflicht?', options: [
            'Die Regel ist leicht zu verstehen.',
            'Die Miete ist bis Freitag zu überweisen.',
            'Der Fehler ist nicht zu finden.'
          ], correctIndex: 1, explanation: 'Ohne Adjektiv heißt „sein + zu“ meistens Pflicht.' },
        { question: 'Was musst du auf B1 vor allem können?', options: ['diese Formen selbst benutzen', 'diese Formen erkennen', 'beides gleich gut'], correctIndex: 1, explanation: 'Beim Sprechen reicht „müssen“ oder „können“.' },
        { question: 'Welcher Satz klingt freundlicher als „Die Hinweise sind zu beachten“?', options: [
            'Bitte beachten Sie die Hinweise.',
            'Die Hinweise haben zu beachten.',
            'Die Hinweise werden beachtet.'
          ], correctIndex: 0, explanation: 'Ein Imperativ klingt weniger streng.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag formell: Man muss die Hinweise beachten. (mit „sein + zu“)', correctAnswer: 'Die Hinweise sind zu beachten.', explanation: 'sein + zu + Infinitiv.' },
        { prompt: 'Sag formell: Du musst die Rechnung bis Freitag bezahlen. (mit „haben + zu“)', correctAnswer: 'Ich habe die Rechnung bis Freitag zu bezahlen.', explanation: 'Person als Subjekt → haben + zu.' },
        { prompt: 'Sag formell: Man muss das Formular vollständig ausfüllen. (mit „sein + zu“)', correctAnswer: 'Das Formular ist vollständig auszufüllen.', explanation: 'aus-zu-füllen.' },
        { prompt: 'Sag formell: Man muss alle Unterlagen online hochladen. (mit „sein + zu“)', correctAnswer: 'Alle Unterlagen sind online hochzuladen.', explanation: 'hoch-zu-laden.' },
        { prompt: 'Sag mit „sein + zu“: Man kann die Regel leicht verstehen.', correctAnswer: 'Die Regel ist leicht zu verstehen.', explanation: 'Mit einem Adjektiv heißt es „können“.' },
        { prompt: 'Sag im Alltag: Das Formular ist auszufüllen. (mit „man muss“)', correctAnswer: 'Man muss das Formular ausfüllen.', explanation: 'Die normale Variante im Gespräch.' },
        { prompt: 'Sag mit „sich lassen“: Das Problem ist leicht zu lösen.', correctAnswer: 'Das Problem lässt sich leicht lösen.', explanation: 'Die dritte Variante für dieselbe Idee.' },
        { prompt: 'Sag formell: Man muss den Antrag persönlich abgeben. (mit „sein + zu“)', correctAnswer: 'Der Antrag ist persönlich abzugeben.', explanation: 'ab-zu-geben.' },
        { prompt: 'Sag freundlicher: Die Hinweise sind zu beachten. (mit einem Imperativ)', correctAnswer: 'Bitte beachten Sie die Hinweise.', explanation: 'Ein Imperativ klingt weniger streng.' }
      ]
    },
    reviewCards: [
      { front: 'Was heißt „haben + zu“?', back: 'meistens: müssen' },
      { front: 'Was heißt „sein + zu“?', back: 'muss gemacht werden / kann gemacht werden' },
      { front: 'haben oder sein?', back: 'Person als Subjekt → haben. Sache als Subjekt → sein.' },
      { front: 'Die Perspektive', back: 'haben + zu = aktiv · sein + zu = passiv' },
      { front: 'Pflicht', back: 'Das Formular ist auszufüllen. — ohne Adjektiv' },
      { front: 'Möglichkeit', back: 'Die Regel ist leicht zu verstehen. — mit Adjektiv' },
      { front: 'Mit „nicht“', back: 'Der Fehler ist nicht zu finden. = Man kann ihn nicht finden.' },
      { front: 'Trennbare Verben', back: 'auszufüllen · hochzuladen · abzugeben' },
      { front: 'Wo findest du das?', back: 'Verträge, Formulare, Hausordnungen, Amtsbriefe' },
      { front: 'Im Gespräch', back: 'Einfach „müssen“ oder „können“ sagen.' },
      { front: 'Die dritte Variante', back: 'sich lassen: Das Problem lässt sich lösen.' },
      { front: 'Für die Prüfung', back: 'Erkennen reicht — selbst benutzen musst du es nicht.' }
    ],
    relatedTopics: [
      'b1-passive-with-modals',
      'b1-formal-emails-complaints',
      'b1-lassen-brauchen-patterns',
      'b1-man-vs-passive'
    ]
  }),
  createB1Topic({
    id: 'b1-damit-vs-umzu-advanced',
    category: 'Infinitive Clauses',
    title: 'damit oder um … zu? — genauer',
    shortDescription: 'Ganzer Nebensatz oder kurzer Infinitivsatz — welcher passt wann?',
    whyItMatters: 'So nennst du dein Ziel genau richtig und klingst dabei natürlich.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-ohne-statt-um-zu'],
    tags: ['purpose clauses', 'damit', 'um zu', 'ziel'],
    lesson: {
      overview: '„damit“ und „um … zu“ nennen beide ein Ziel. Die Subjekte entscheiden, welche Form du nimmst.',
      coreRule: 'Gleiches Subjekt → „um … zu“. Verschiedene Subjekte → „damit“.',
      detailedExplanation: [
        'Gleiches Subjekt: Ich lerne Deutsch, um eine Ausbildung zu machen. (Beide Male „ich“.)',
        'Verschiedene Subjekte: Ich spreche langsam, damit Sie mich verstehen. (ich / Sie.)',
        'Im damit-Satz steht das konjugierte Verb am Ende.',
        'Im um-zu-Satz gibt es kein konjugiertes Verb — nur „zu“ + Infinitiv.',
        'In formellen Texten sind beide Formen üblich.',
        'So machst du den Test in zwei Schritten. Erstens: Wer macht die erste Handlung?',
        'Zweitens: Wer macht die zweite Handlung? Ist es dieselbe Person, nimm „um … zu“.',
        'Achtung: Bei gleichem Subjekt sind BEIDE Formen grammatisch richtig.',
        'Aber „um … zu“ ist kürzer und klingt besser. Deshalb nimmt man es fast immer.',
        'Bei verschiedenen Subjekten geht dagegen nur „damit“. Das ist eine echte Regel.',
        'Der Grund ist einfach: Der um-zu-Satz hat kein eigenes Subjekt. Er kann keins ausdrücken.',
        'Wichtig: Auch ein Passiv im Zielsatz braucht „damit“, weil sich das Subjekt ändert.',
        'Beispiel: Ich schicke den Antrag, damit er schnell bearbeitet wird.',
        'Für ein negatives Ziel steht „nicht“ direkt vor „zu“: um den Zug nicht zu verpassen.',
        'Im damit-Satz steht „nicht“ normal im Satz: damit ich den Zug nicht verpasse.',
        'Ein Modalverb im damit-Satz steht ganz am Ende: damit Sie es prüfen können.',
        'Der Zielsatz kann auch vorn stehen. Dann folgt sofort das Verb des Hauptsatzes.',
        'Beispiel: Um pünktlich zu sein, bin ich früher losgefahren. Damit alle mitkommen, warten wir.',
        'Vor beiden Zielsätzen steht immer ein Komma.',
        'Beide antworten auf die Frage „Wozu?“ oder „Warum?“ — sie nennen eine Absicht.'
      ],
      structurePatterns: [
        'gleiches Subjekt: um … zu + Infinitiv',
        'verschiedene Subjekte: damit + Subjekt + Rest + Verb',
        'negatives Ziel: um … nicht zu + Infinitiv',
        'formell: damit + Modalverb am Ende',
        'Passiv im Zielsatz: damit er bearbeitet wird',
        'damit + nicht: damit ich den Zug nicht verpasse',
        'Zielsatz vorn: Um pünktlich zu sein, bin ich früher losgefahren.',
        'Frage: Wozu? / Warum?',
        'Komma vor beiden Zielsätzen'
      ],
      memoryTips: [
        'Gleiche Person → um … zu.',
        'Andere Person → damit.',
        'Bei gleichem Subjekt sind beide richtig — „um … zu“ klingt aber besser.',
        'Bei verschiedenen Subjekten geht nur „damit“.',
        'Passiv im Zielsatz? Dann brauchst du „damit“.',
        '„nicht“ steht im um-Satz direkt vor „zu“.'
      ],
      commonMistakes: [
        { mistake: '„um … zu“ bei verschiedenen Subjekten benutzen.', whyWrong: 'Der Infinitivsatz hat kein eigenes Subjekt.', correctForm: 'Ich helfe dir, damit du fertig wirst.' },
        { mistake: 'Im damit-Satz das Verb nicht ans Ende stellen.', whyWrong: '„damit“ leitet einen Nebensatz ein.', correctForm: 'damit Sie alles verstehen' },
        { mistake: '„nicht“ falsch stellen.', whyWrong: '„nicht“ steht vor „zu“ + Infinitiv.', correctForm: 'um den Termin nicht zu verpassen' },
        { mistake: '„Ich schicke den Antrag, um schnell bearbeitet zu werden“ sagen.', whyWrong: 'Im Zielsatz ändert sich das Subjekt. Deshalb brauchst du „damit“.', correctForm: 'Ich schicke den Antrag, damit er schnell bearbeitet wird.' },
        { mistake: '„Um pünktlich zu sein, ich bin früher losgefahren“ sagen.', whyWrong: 'Steht der Zielsatz vorn, kommt danach sofort das Verb.', correctForm: 'Um pünktlich zu sein, bin ich früher losgefahren.' },
        { mistake: '„damit Sie können es prüfen“ sagen.', whyWrong: 'Im damit-Satz steht das Modalverb ganz am Ende.', correctForm: 'damit Sie es prüfen können' },
        { mistake: 'Vor dem Zielsatz das Komma vergessen.', whyWrong: 'Vor „um … zu“ und „damit“ steht immer ein Komma.', correctForm: 'Ich lerne Deutsch, um Arbeit zu finden.' }
      ],
      examples: [
        { german: 'Ich lerne Deutsch, um eine bessere Arbeit zu finden.', english: 'Beide Male ist „ich“ das Subjekt.', breakdown: 'gleiches Subjekt → um … zu.' },
        { german: 'Ich spreche langsam, damit alle mich verstehen.', english: 'Zwei Subjekte: ich und alle.', breakdown: 'verschiedene Subjekte → damit.' },
        { german: 'Wir gehen früher los, um den Zug nicht zu verpassen.', english: 'Ein negatives Ziel: „nicht“ steht vor „zu“.', breakdown: 'um … nicht zu + Infinitiv.' },
        { german: 'Ich schicke Ihnen die Datei, damit Sie sie prüfen können.', english: 'Im damit-Satz steht das Modalverb am Ende.', breakdown: 'damit + Modalverb am Ende.' },
        { german: 'Sie spart Geld, um später umzuziehen.', english: 'Gleiches Subjekt, trennbares Verb: um-zu-ziehen.', breakdown: 'umziehen → umzuziehen.' },
        { german: 'Ich schreibe es auf, damit ich es nicht vergesse.', english: 'Auch bei gleichem Subjekt darfst du „damit“ nehmen.', breakdown: 'damit + Verb am Ende.' },
        { german: 'Ich schreibe es auf, um es nicht zu vergessen.', english: 'Der gleiche Satz kürzer — das klingt meistens besser.', breakdown: 'um … nicht zu.' },
        { german: 'Ich schicke den Antrag, damit er schnell bearbeitet wird.', english: 'Im Zielsatz steht ein Passiv — also „damit“.', breakdown: 'damit + Passiv.' },
        { german: 'Ich helfe dir, damit du schneller fertig wirst.', english: 'Zwei Subjekte: ich und du.', breakdown: 'verschiedene Subjekte → damit.' },
        { german: 'Um pünktlich zu sein, bin ich früher losgefahren.', english: 'Der Zielsatz steht vorn, danach kommt sofort das Verb.', breakdown: 'um-Satz auf Position 1.' },
        { german: 'Damit alle mitkommen können, warten wir noch zehn Minuten.', english: 'Auch der damit-Satz kann vorn stehen.', breakdown: 'damit-Satz auf Position 1.' },
        { german: 'Ich rufe vorher an, um einen Termin zu bekommen.', english: 'Antwort auf die Frage „Wozu?“.', breakdown: 'um … zu = Absicht.' },
        { german: 'Sie erklärt es noch einmal, damit es alle verstehen.', english: 'Das Subjekt im Zielsatz ist „alle“.', breakdown: 'damit + eigenes Subjekt.' },
        { german: 'Ich nehme den früheren Bus, um nicht zu spät zu kommen.', english: 'Auch hier ein negatives Ziel.', breakdown: 'um … nicht zu.' },
        { german: 'Ich schreibe die Nummer auf, damit ich sie nicht verliere.', english: 'Im damit-Satz steht „nicht“ normal im Satz.', breakdown: 'damit + nicht + Verb am Ende.' },
        { german: 'Wir sparen, um uns eine größere Wohnung leisten zu können.', english: 'Auch ein Modalverb kann im um-Satz stehen.', breakdown: 'um … zu + Modalverb am Ende.' },
        { german: 'Ich habe früher angerufen, damit der Termin nicht verfällt.', english: 'Zwei Subjekte: ich und der Termin.', breakdown: 'damit + Verb am Ende.' },
        { german: 'Er lernt jeden Tag, um die Prüfung zu bestehen.', english: 'Gleiches Subjekt — die kurze Form passt.', breakdown: 'um … zu.' }
      ],
      comparisons: [
        { concept: 'Der Subjekt-Test', explanation: 'Frag: Wer macht Handlung 1? Wer macht Handlung 2? Gleich → um … zu. Verschieden → damit.' },
        { concept: 'Beide möglich oder nur eine Form?', explanation: 'Bei gleichem Subjekt sind beide richtig, aber „um … zu“ klingt besser. Bei verschiedenen Subjekten geht nur „damit“ — das ist eine echte Regel.' },
        { concept: 'Passiv im Zielsatz', explanation: 'Ich schicke den Antrag, damit er bearbeitet wird. Das Subjekt wechselt zum Antrag, deshalb geht „um … zu“ hier nicht.' },
        { concept: 'Wo steht „nicht“?', explanation: 'Im um-Satz direkt vor „zu“: um den Zug nicht zu verpassen. Im damit-Satz normal im Satz: damit ich den Zug nicht verpasse.' }
      ],
      quickSummary: [
        '„um … zu“ ist kurz — und braucht dasselbe Subjekt.',
        '„damit“ ist ein ganzer Nebensatz.',
        'Nur „damit“ funktioniert bei verschiedenen Subjekten.',
        'Beide nennen ein Ziel.',
        'Bei gleichem Subjekt sind beide richtig — „um … zu“ klingt besser.',
        'Passiv im Zielsatz → immer „damit“.',
        '„nicht“ steht im um-Satz direkt vor „zu“.',
        'Im damit-Satz steht das Verb ganz am Ende.',
        'Steht der Zielsatz vorn, folgt sofort das Verb.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche Struktur funktioniert bei verschiedenen Subjekten?', answer: 'damit', explanation: 'Der damit-Satz hat ein eigenes Subjekt.' },
        { question: 'Wie machst du den Subjekt-Test?', answer: 'Frag: Wer macht Handlung 1? Wer macht Handlung 2?', explanation: 'Gleich → um … zu. Verschieden → damit.' },
        { question: 'Sind bei gleichem Subjekt beide Formen richtig?', answer: 'Ja, aber „um … zu“ klingt besser.', explanation: 'Es ist kürzer.' },
        { question: 'Warum geht „um … zu“ bei verschiedenen Subjekten nicht?', answer: 'Weil der um-Satz kein eigenes Subjekt hat.', explanation: 'Er kann keins ausdrücken.' },
        { question: 'Welche Form brauchst du bei einem Passiv im Zielsatz?', answer: '„damit“.', explanation: 'Ich schicke den Antrag, damit er bearbeitet wird.' },
        { question: 'Wo steht „nicht“ im um-Satz?', answer: 'Direkt vor „zu“.', explanation: 'um den Zug nicht zu verpassen.' },
        { question: 'Wo steht „nicht“ im damit-Satz?', answer: 'Normal im Satz.', explanation: 'damit ich den Zug nicht verpasse.' },
        { question: 'Wo steht das Modalverb im damit-Satz?', answer: 'Ganz am Ende.', explanation: 'damit Sie es prüfen können.' },
        { question: 'Was kommt nach einem Zielsatz am Satzanfang?', answer: 'Das Verb des Hauptsatzes.', explanation: 'Um pünktlich zu sein, bin ich früher losgefahren.' },
        { question: 'Auf welche Frage antworten beide?', answer: 'Wozu? / Warum?', explanation: 'Sie nennen eine Absicht.' },
        { question: 'Steht vor dem Zielsatz ein Komma?', answer: 'Ja, immer.', explanation: 'Bei „um … zu“ und bei „damit“.' },
        { question: 'Wo steht das Verb im damit-Satz?', answer: 'Ganz am Ende.', explanation: '„damit“ leitet einen Nebensatz ein.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich erkläre es, ___ du es verstehst.', answer: 'damit', explanation: 'Zwei Subjekte: ich und du.' },
        { sentence: 'Ich lerne Deutsch, ___ eine bessere Arbeit zu finden. (gleiches Subjekt)', answer: 'um', explanation: 'Gleiches Subjekt → um … zu.' },
        { sentence: 'Ich spreche langsam, ___ alle mich verstehen. (zwei Subjekte)', answer: 'damit', explanation: 'ich und alle sind verschieden.' },
        { sentence: 'Wir gehen früher los, um den Zug ___ zu verpassen. (Verneinung)', answer: 'nicht', explanation: '„nicht“ steht direkt vor „zu“.' },
        { sentence: 'Ich schicke Ihnen die Datei, damit Sie sie prüfen ___. (können)', answer: 'können', explanation: 'Das Modalverb steht ganz am Ende.' },
        { sentence: 'Sie spart Geld, um später ___. (umziehen, mit zu)', answer: 'umzuziehen', explanation: 'um-zu-ziehen.' },
        { sentence: 'Ich schicke den Antrag, ___ er schnell bearbeitet wird. (Passiv)', answer: 'damit', explanation: 'Das Subjekt wechselt → „damit“.' },
        { sentence: 'Ich helfe dir, ___ du schneller fertig wirst.', answer: 'damit', explanation: 'Zwei Subjekte: ich und du.' },
        { sentence: 'Um pünktlich zu sein, ___ ich früher losgefahren. (Hilfsverb)', answer: 'bin', explanation: 'Nach dem Zielsatz kommt sofort das Verb.' },
        { sentence: 'Ich rufe vorher an, um einen Termin ___ bekommen.', answer: 'zu', explanation: 'um + zu + Infinitiv.' },
        { sentence: 'Sie erklärt es noch einmal, ___ es alle verstehen.', answer: 'damit', explanation: 'Das Subjekt im Zielsatz ist „alle“.' },
        { sentence: 'Ich schreibe die Nummer auf, damit ich sie nicht ___. (verlieren)', answer: 'verliere', explanation: 'Im damit-Satz steht das Verb am Ende.' },
        { sentence: 'Wir sparen, um uns eine größere Wohnung leisten zu ___. (können)', answer: 'können', explanation: 'Das Modalverb steht am Ende des um-Satzes.' },
        { sentence: 'Er lernt jeden Tag, um die Prüfung zu ___. (bestehen)', answer: 'bestehen', explanation: 'Der Infinitiv steht ganz am Ende.' }
      ],
      multipleChoice: [
        { question: 'Wähle den Zielsatz mit gleichem Subjekt.', options: ['um Arbeit zu finden', 'damit Arbeit findet', 'um ich Arbeit finde'], correctIndex: 0, explanation: '„um … zu“ funktioniert bei gleichem Subjekt.' },
        { question: 'Welcher Satz ist bei zwei Subjekten richtig?', options: [
            'Ich spreche langsam, um alle mich verstehen.',
            'Ich spreche langsam, damit alle mich verstehen.',
            'Ich spreche langsam, um alle zu verstehen mich.'
          ], correctIndex: 1, explanation: 'Verschiedene Subjekte → „damit“.' },
        { question: 'Sind bei gleichem Subjekt beide Formen richtig?', options: ['ja, aber „um … zu“ klingt besser', 'nein, nur „damit“', 'nein, nur „um … zu“'], correctIndex: 0, explanation: 'Die kurze Form ist die normale Wahl.' },
        { question: 'Welche Form brauchst du bei einem Passiv im Zielsatz?', options: ['um … zu', 'damit', 'beides'], correctIndex: 1, explanation: 'Das Subjekt wechselt.' },
        { question: 'Welcher Satz mit Passiv ist richtig?', options: [
            'Ich schicke den Antrag, um schnell bearbeitet zu werden.',
            'Ich schicke den Antrag, damit er schnell bearbeitet wird.',
            'Ich schicke den Antrag, um er bearbeitet wird.'
          ], correctIndex: 1, explanation: 'Nur „damit“ kann ein neues Subjekt einführen.' },
        { question: 'Wo steht „nicht“ im um-Satz?', options: ['am Anfang', 'direkt vor „zu“', 'ganz am Ende'], correctIndex: 1, explanation: 'um den Zug nicht zu verpassen.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'damit Sie können es prüfen',
            'damit Sie es prüfen können',
            'damit können Sie es prüfen'
          ], correctIndex: 1, explanation: 'Das Modalverb steht am Ende.' },
        { question: 'Welcher Satz mit dem Zielsatz vorn ist richtig?', options: [
            'Um pünktlich zu sein, ich bin früher losgefahren.',
            'Um pünktlich zu sein, bin ich früher losgefahren.',
            'Um pünktlich sein, bin ich früher losgefahren.'
          ], correctIndex: 1, explanation: 'Nach dem Zielsatz kommt sofort das Verb.' },
        { question: 'Auf welche Frage antworten beide Formen?', options: ['Wann?', 'Wozu?', 'Wo?'], correctIndex: 1, explanation: 'Sie nennen eine Absicht.' },
        { question: 'Warum geht „um … zu“ bei zwei Subjekten nicht?', options: [
            'Weil es zu kurz ist.',
            'Weil der um-Satz kein eigenes Subjekt hat.',
            'Weil es zu formell ist.'
          ], correctIndex: 1, explanation: 'Er kann kein zweites Subjekt ausdrücken.' },
        { question: 'Welcher Satz drückt ein negatives Ziel aus?', options: [
            'Ich gehe früher los, um den Zug zu verpassen.',
            'Ich gehe früher los, um den Zug nicht zu verpassen.',
            'Ich gehe früher los, damit den Zug nicht.'
          ], correctIndex: 1, explanation: '„nicht“ steht direkt vor „zu“.' },
        { question: 'Wo steht das Verb im damit-Satz?', options: ['auf Position 2', 'ganz am Ende', 'direkt nach „damit“'], correctIndex: 1, explanation: '„damit“ leitet einen Nebensatz ein.' },
        { question: 'Welcher Satz ist mit gleichem Subjekt am besten?', options: [
            'Ich schreibe es auf, damit ich es nicht vergesse.',
            'Ich schreibe es auf, um es nicht zu vergessen.',
            'Beide sind gleich gut.'
          ], correctIndex: 1, explanation: 'Die kurze Form klingt natürlicher.' },
        { question: 'Braucht man vor dem Zielsatz ein Komma?', options: ['ja, immer', 'nein', 'nur bei „damit“'], correctIndex: 0, explanation: 'Bei beiden Formen steht ein Komma.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du gehst früher los. Dein Ziel: den Zug nicht verpassen.', correctAnswer: 'Ich gehe früher los, um den Zug nicht zu verpassen.', explanation: 'Negatives Ziel: um … nicht zu.' },
        { prompt: 'Sag: Du lernst Deutsch. Dein Ziel: eine bessere Arbeit finden.', correctAnswer: 'Ich lerne Deutsch, um eine bessere Arbeit zu finden.', explanation: 'Gleiches Subjekt → um … zu.' },
        { prompt: 'Sag: Du sprichst langsam. Ziel: Alle verstehen dich.', correctAnswer: 'Ich spreche langsam, damit alle mich verstehen.', explanation: 'Verschiedene Subjekte → damit.' },
        { prompt: 'Sag: Du schickst die Datei. Ziel: Sie kann sie prüfen.', correctAnswer: 'Ich schicke die Datei, damit sie sie prüfen kann.', explanation: 'Das Modalverb steht am Ende.' },
        { prompt: 'Sag mit Passiv im Zielsatz: Du schickst den Antrag. Ziel: Er wird schnell bearbeitet.', correctAnswer: 'Ich schicke den Antrag, damit er schnell bearbeitet wird.', explanation: 'Passiv im Zielsatz → damit.' },
        { prompt: 'Sag mit dem Zielsatz vorn: Du fuhrst früher los. Ziel: pünktlich sein.', correctAnswer: 'Um pünktlich zu sein, bin ich früher losgefahren.', explanation: 'Nach dem Zielsatz kommt sofort das Verb.' },
        { prompt: 'Sag kurz: Du schreibst es auf. Ziel: es nicht vergessen.', correctAnswer: 'Ich schreibe es auf, um es nicht zu vergessen.', explanation: 'Gleiches Subjekt → die kurze Form.' },
        { prompt: 'Sag: Ihr spart Geld. Ziel: später umziehen.', correctAnswer: 'Wir sparen Geld, um später umzuziehen.', explanation: 'um-zu-ziehen.' },
        { prompt: 'Sag: Du hilfst ihm. Ziel: Er wird schneller fertig.', correctAnswer: 'Ich helfe ihm, damit er schneller fertig wird.', explanation: 'Verschiedene Subjekte → damit.' }
      ]
    },
    reviewCards: [
      { front: 'Ziel, gleiches Subjekt', back: 'um … zu' },
      { front: 'Ziel, anderes Subjekt', back: 'damit + Verb am Ende' },
      { front: 'Der Subjekt-Test', back: 'Wer macht Handlung 1? Wer macht Handlung 2?' },
      { front: 'Bei gleichem Subjekt', back: 'Beide sind richtig — „um … zu“ klingt besser.' },
      { front: 'Bei verschiedenen Subjekten', back: 'Nur „damit“ — echte Regel.' },
      { front: 'Warum?', back: 'Der um-Satz hat kein eigenes Subjekt.' },
      { front: 'Passiv im Zielsatz', back: 'Immer „damit“: damit er bearbeitet wird.' },
      { front: '„nicht“ im um-Satz', back: 'Direkt vor „zu“: um nicht zu verpassen.' },
      { front: '„nicht“ im damit-Satz', back: 'Normal im Satz: damit ich es nicht vergesse.' },
      { front: 'Modalverb im damit-Satz', back: 'Ganz am Ende: damit Sie es prüfen können.' },
      { front: 'Zielsatz vorn', back: 'Danach sofort das Verb: Um pünktlich zu sein, bin ich …' },
      { front: 'Die Frage', back: 'Wozu? / Warum? — beide nennen eine Absicht.' }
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
    estimatedMinutes: 36,
    prerequisites: ['b1-zu-infinitive-expanded'],
    tags: ['infinitive clauses', 'adjectives', 'nouns', 'formelles schreiben'],
    lesson: {
      overview: 'Nach vielen Adjektiven und Nomen kann ein Infinitivsatz mit „zu“ folgen.',
      coreRule: '„zu“ + Infinitiv steht nach Adjektiven wie wichtig/schwer/möglich und nach Nomen wie Zeit, Lust, Möglichkeit, Plan.',
      detailedExplanation: [
        'Nach einem Adjektiv: Es ist wichtig, pünktlich zu sein.',
        'Nach einem Nomen: Ich habe keine Zeit, heute anzurufen.',
        'Möglichkeit: Ich habe die Möglichkeit, online zu bezahlen.',
        'Plan: Unser Plan ist, nächstes Jahr umzuziehen.',
        'Vor einem längeren Infinitivsatz steht ein Komma.',
        'Beim Adjektiv gibt es ein festes Muster: „Es ist“ + Adjektiv + Komma + zu-Satz.',
        'Das „es“ am Anfang ist ein Platzhalter. Es zeigt: Der richtige Inhalt kommt erst später.',
        'Häufige Adjektive: wichtig, richtig, falsch, gut, schön, schwer, leicht, möglich, unmöglich, nötig.',
        'Beim Nomen gibt es zwei Muster. Erstens mit „haben“: Ich habe Zeit, dir zu helfen.',
        'Zweitens mit „sein“: Mein Plan ist, im Herbst anzufangen.',
        'Häufige Nomen mit „haben“: Zeit, Lust, Angst, Grund, Chance, Möglichkeit, Recht.',
        'Häufige Nomen mit „sein“: Plan, Ziel, Idee, Absicht, Aufgabe.',
        'Wie bei allen zu-Sätzen gilt: Der Infinitivsatz hat kein eigenes Subjekt.',
        'Willst du ein anderes Subjekt nennen, brauchst du einen dass-Satz.',
        'Vergleiche: Es ist wichtig, pünktlich zu sein. Es ist wichtig, dass du pünktlich bist.',
        'Beim Adjektiv-Muster ist das Subjekt oft allgemein. Dann passt der zu-Satz sehr gut.',
        'Achtung: Manche Adjektive brauchen eine Präposition. Dann kommt eine da-Form dazu.',
        'Beispiel: Ich bin froh darüber, dich zu sehen. Ich bin stolz darauf, es geschafft zu haben.',
        'Bei trennbaren Verben steht das „zu“ wie immer in der Mitte: abzugeben, anzurufen, auszufüllen.',
        'Diese Muster sind sehr nützlich für formelle E-Mails und für die Prüfung.'
      ],
      structurePatterns: [
        'Es ist + Adjektiv, … zu + Infinitiv.',
        'Ich habe keine Zeit, … zu + Infinitiv.',
        'die Möglichkeit haben, … zu + Infinitiv',
        'Mein Plan ist, … zu + Infinitiv',
        'Nomen + haben: Zeit, Lust, Angst, Grund, Chance, Recht',
        'Nomen + sein: Plan, Ziel, Idee, Absicht, Aufgabe',
        'Anderes Subjekt → dass-Satz: Es ist wichtig, dass du kommst.',
        'Adjektiv mit Präposition: Ich bin froh darüber, … zu …',
        'Trennbar: abzugeben, anzurufen, auszufüllen'
      ],
      memoryTips: [
        'Das Adjektiv oder das Nomen gibt den Rahmen. Der Infinitivsatz nennt die Handlung.',
        'Das Komma macht lange Sätze lesbar.',
        'Das „es“ in „Es ist wichtig“ ist nur ein Platzhalter.',
        'Nomen mit haben: Zeit, Lust, Angst. Nomen mit sein: Plan, Ziel, Idee.',
        'Anderes Subjekt? Dann brauchst du einen dass-Satz.',
        'Adjektiv mit Präposition → da-Form: froh darüber, stolz darauf.'
      ],
      commonMistakes: [
        { mistake: 'Nach „wichtig“ das „zu“ vergessen.', whyWrong: 'Nach dem Adjektiv folgt ein Infinitivsatz mit „zu“.', correctForm: 'Es ist wichtig, pünktlich zu sein.' },
        { mistake: 'Nach „keine Zeit“ ein konjugiertes Verb benutzen.', whyWrong: 'Hier steht „zu“ + Infinitiv.', correctForm: 'Ich habe keine Zeit, anzurufen.' },
        { mistake: 'Das „zu“ vor die trennbare Vorsilbe setzen.', whyWrong: 'Bei trennbaren Verben steht „zu“ in der Mitte.', correctForm: 'den Antrag auszufüllen' },
        { mistake: '„Es ist wichtig, dass pünktlich zu sein“ sagen.', whyWrong: 'Entweder ein dass-Satz ODER ein zu-Satz — nie beides.', correctForm: 'Es ist wichtig, pünktlich zu sein.' },
        { mistake: '„Es ist wichtig, du pünktlich zu sein“ sagen.', whyWrong: 'Der zu-Satz hat kein eigenes Subjekt. Nimm einen dass-Satz.', correctForm: 'Es ist wichtig, dass du pünktlich bist.' },
        { mistake: '„Ich bin froh, dich zu sehen“ bei „froh über“.', whyWrong: 'Das Adjektiv braucht seine Präposition als da-Form.', correctForm: 'Ich bin froh darüber, dich zu sehen.' },
        { mistake: 'Vor dem Infinitivsatz das Komma vergessen.', whyWrong: 'Vor einem längeren zu-Satz steht ein Komma.', correctForm: 'Es ist schwer, eine Wohnung zu finden.' }
      ],
      examples: [
        { german: 'Es ist wichtig, den Antrag rechtzeitig abzugeben.', english: 'Nach dem Adjektiv „wichtig“ folgt der Infinitivsatz.', breakdown: 'abgeben → abzugeben.' },
        { german: 'Es ist schwer, eine günstige Wohnung zu finden.', english: 'Nach „Es ist schwer“ folgt „zu finden“.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Ich habe keine Zeit, heute beim Amt anzurufen.', english: 'Nach dem Nomen „Zeit“ folgt der Infinitivsatz.', breakdown: 'anrufen → anzurufen.' },
        { german: 'Wir haben die Möglichkeit, online zu bezahlen.', english: 'Nach „die Möglichkeit“ folgt „zu bezahlen“.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Mein Plan ist, im Herbst eine Ausbildung zu beginnen.', english: 'Nach „Mein Plan ist“ folgt der Infinitivsatz.', breakdown: 'Nomen + zu-Satz.' },
        { german: 'Es ist schön, von Ihnen zu hören.', english: 'Ein sehr häufiger Satz in E-Mails.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Es ist nicht nötig, extra vorbeizukommen.', english: 'vorbeikommen ist trennbar → vorbei-zu-kommen.', breakdown: 'Adjektiv + trennbares Verb.' },
        { german: 'Es ist unmöglich, den Termin heute zu bekommen.', english: '„unmöglich“ funktioniert wie „möglich“.', breakdown: 'Adjektiv + zu-Satz.' },
        { german: 'Es ist wichtig, dass du pünktlich bist.', english: 'Anderes Subjekt — deshalb ein dass-Satz.', breakdown: 'dass + eigenes Subjekt.' },
        { german: 'Ich habe keine Lust, heute noch einzukaufen.', english: '„Lust haben“ mit einem zu-Satz.', breakdown: 'Nomen + haben + zu-Satz.' },
        { german: 'Ich habe Angst, den Termin zu verpassen.', english: '„Angst haben“ mit einem zu-Satz.', breakdown: 'Nomen + haben + zu-Satz.' },
        { german: 'Du hast jedes Recht, dich zu beschweren.', english: '„das Recht haben“ mit einem zu-Satz.', breakdown: 'Nomen + haben + zu-Satz.' },
        { german: 'Sie haben jetzt die Chance, den Vertrag zu ändern.', english: '„die Chance haben“ mit einem zu-Satz.', breakdown: 'Nomen + haben + zu-Satz.' },
        { german: 'Mein Ziel ist, bis Juni die Prüfung zu schaffen.', english: '„Mein Ziel ist“ mit einem zu-Satz.', breakdown: 'Nomen + sein + zu-Satz.' },
        { german: 'Deine Aufgabe ist, die Unterlagen zu sortieren.', english: 'Auch „Aufgabe“ folgt dem sein-Muster.', breakdown: 'Nomen + sein + zu-Satz.' },
        { german: 'Ich bin froh darüber, dich wiederzusehen.', english: '„froh über“ braucht die da-Form „darüber“.', breakdown: 'Adjektiv + Präposition + zu-Satz.' },
        { german: 'Ich bin stolz darauf, die Prüfung geschafft zu haben.', english: '„stolz auf“ braucht die da-Form „darauf“.', breakdown: 'Adjektiv + Präposition + zu-Satz.' },
        { german: 'Es ist gut, sich früh anzumelden.', english: 'Ein Reflexivpronomen im zu-Satz.', breakdown: 'sich anmelden → anzumelden.' }
      ],
      comparisons: [
        { concept: 'dass-Satz oder Infinitivsatz?', explanation: 'Wenn das Subjekt allgemein oder gleich ist, ist der Infinitivsatz mit „zu“ kürzer als ein dass-Satz.' },
        { concept: 'Die zwei Nomen-Muster', explanation: 'Mit haben: Zeit, Lust, Angst, Grund, Chance, Recht, Möglichkeit. Mit sein: Plan, Ziel, Idee, Absicht, Aufgabe.' },
        { concept: 'Wozu dient das „es“?', explanation: 'In „Es ist wichtig, …“ ist „es“ nur ein Platzhalter. Der eigentliche Inhalt steht im zu-Satz danach.' },
        { concept: 'Adjektiv mit Präposition', explanation: 'froh über → froh darüber. stolz auf → stolz darauf. Die da-Form steht vor dem zu-Satz.' }
      ],
      quickSummary: [
        'Adjektive wie wichtig/schwer/möglich nehmen einen zu-Satz.',
        'Nomen wie Zeit/Möglichkeit/Plan nehmen auch einen zu-Satz.',
        'Bei trennbaren Verben steht „zu“ in der Mitte.',
        'Sehr nützlich beim formellen Schreiben.',
        'Muster 1: Es ist + Adjektiv, … zu …',
        'Muster 2: Nomen + haben, … zu …',
        'Muster 3: Nomen + sein, … zu …',
        'Anderes Subjekt → dass-Satz.',
        'Adjektiv mit Präposition → da-Form davor.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Ergänze: Es ist wichtig, pünktlich ___ sein.', answer: 'zu', explanation: 'Nach einem Adjektiv folgt „zu“ + Infinitiv.' },
        { question: 'Welche drei Muster gibt es?', answer: 'Es ist + Adjektiv · Nomen + haben · Nomen + sein.', explanation: 'Alle drei enden mit einem zu-Satz.' },
        { question: 'Wozu dient das „es“ in „Es ist wichtig“?', answer: 'Es ist nur ein Platzhalter.', explanation: 'Der Inhalt kommt im zu-Satz danach.' },
        { question: 'Nenne vier Nomen mit „haben“.', answer: 'Zeit, Lust, Angst, Chance', explanation: 'Dazu Grund, Recht und Möglichkeit.' },
        { question: 'Nenne drei Nomen mit „sein“.', answer: 'Plan, Ziel, Aufgabe', explanation: 'Dazu Idee und Absicht.' },
        { question: 'Was machst du bei einem anderen Subjekt?', answer: 'Du nimmst einen dass-Satz.', explanation: 'Es ist wichtig, dass du pünktlich bist.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', answer: 'Nein.', explanation: 'Deshalb brauchst du sonst einen dass-Satz.' },
        { question: 'Was brauchst du bei „froh über“?', answer: 'Die da-Form „darüber“.', explanation: 'Ich bin froh darüber, dich zu sehen.' },
        { question: 'Was brauchst du bei „stolz auf“?', answer: 'Die da-Form „darauf“.', explanation: 'Ich bin stolz darauf, es geschafft zu haben.' },
        { question: 'Wo steht das „zu“ bei einem trennbaren Verb?', answer: 'In der Mitte: abzugeben.', explanation: 'ab-zu-geben, an-zu-rufen, aus-zu-füllen.' },
        { question: 'Nenne vier häufige Adjektive.', answer: 'wichtig, schwer, möglich, schön', explanation: 'Dazu richtig, gut, leicht und nötig.' },
        { question: 'Steht vor dem Infinitivsatz ein Komma?', answer: 'Bei einem längeren zu-Satz ja.', explanation: 'Es ist schwer, eine Wohnung zu finden.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich habe keine Zeit, dich ___. (anrufen)', answer: 'anzurufen', explanation: 'anrufen → anzurufen.' },
        { sentence: 'Es ist wichtig, den Antrag rechtzeitig ___. (abgeben, mit zu)', answer: 'abzugeben', explanation: 'ab-zu-geben.' },
        { sentence: 'Es ist schwer, eine günstige Wohnung ___ finden.', answer: 'zu', explanation: 'Nach dem Adjektiv folgt „zu“ + Infinitiv.' },
        { sentence: 'Wir haben die ___, online zu bezahlen. (Nomen)', answer: 'Möglichkeit', explanation: '„die Möglichkeit haben“ + zu-Satz.' },
        { sentence: 'Mein ___ ist, im Herbst eine Ausbildung zu beginnen. (Nomen)', answer: 'Plan', explanation: '„Mein Plan ist“ + zu-Satz.' },
        { sentence: 'Es ist nicht nötig, extra ___. (vorbeikommen, mit zu)', answer: 'vorbeizukommen', explanation: 'vorbei-zu-kommen.' },
        { sentence: 'Es ist wichtig, ___ du pünktlich bist. (anderes Subjekt)', answer: 'dass', explanation: 'Bei einem anderen Subjekt nimmst du einen dass-Satz.' },
        { sentence: 'Ich habe keine ___, heute noch einzukaufen. (Nomen)', answer: 'Lust', explanation: '„Lust haben“ + zu-Satz.' },
        { sentence: 'Ich habe ___, den Termin zu verpassen. (Nomen, Gefühl)', answer: 'Angst', explanation: '„Angst haben“ + zu-Satz.' },
        { sentence: 'Ich bin froh ___, dich wiederzusehen. (da-Form)', answer: 'darüber', explanation: '„froh über“ → darüber.' },
        { sentence: 'Ich bin stolz ___, die Prüfung geschafft zu haben. (da-Form)', answer: 'darauf', explanation: '„stolz auf“ → darauf.' },
        { sentence: 'Deine ___ ist, die Unterlagen zu sortieren. (Nomen)', answer: 'Aufgabe', explanation: 'Nomen + sein + zu-Satz.' },
        { sentence: 'Es ist gut, sich früh ___. (anmelden, mit zu)', answer: 'anzumelden', explanation: 'an-zu-melden.' },
        { sentence: 'Sie haben jetzt die ___, den Vertrag zu ändern. (Nomen)', answer: 'Chance', explanation: '„die Chance haben“ + zu-Satz.' }
      ],
      multipleChoice: [
        { question: 'Wähle den richtigen Satz.', options: ['Es ist wichtig, pünktlich zu sein.', 'Es ist wichtig, pünktlich sein.', 'Es ist wichtig, bist pünktlich.'], correctIndex: 0, explanation: 'Es braucht „zu“ + Infinitiv.' },
        { question: 'Welcher Satz ist bei einem anderen Subjekt richtig?', options: [
            'Es ist wichtig, du pünktlich zu sein.',
            'Es ist wichtig, dass du pünktlich bist.',
            'Es ist wichtig, dass du pünktlich zu sein.'
          ], correctIndex: 1, explanation: 'Der zu-Satz hat kein eigenes Subjekt.' },
        { question: 'Welches Nomen steht mit „haben“?', options: ['Plan', 'Zeit', 'Ziel'], correctIndex: 1, explanation: 'Ich habe Zeit, dir zu helfen.' },
        { question: 'Welches Nomen steht mit „sein“?', options: ['Lust', 'Angst', 'Plan'], correctIndex: 2, explanation: 'Mein Plan ist, umzuziehen.' },
        { question: 'Wozu dient das „es“ in „Es ist wichtig“?', options: ['Es ist das Subjekt.', 'Es ist ein Platzhalter.', 'Es ist ein Objekt.'], correctIndex: 1, explanation: 'Der Inhalt kommt im zu-Satz.' },
        { question: 'Welche Form ist richtig? (abgeben + zu)', options: ['zu abgeben', 'abzugeben', 'abgeben zu'], correctIndex: 1, explanation: 'ab-zu-geben.' },
        { question: 'Welcher Satz mit „froh über“ ist richtig?', options: [
            'Ich bin froh, dich zu sehen.',
            'Ich bin froh darüber, dich zu sehen.',
            'Ich bin froh darauf, dich zu sehen.'
          ], correctIndex: 1, explanation: '„froh über“ → darüber.' },
        { question: 'Welche da-Form gehört zu „stolz auf“?', options: ['darüber', 'darauf', 'dafür'], correctIndex: 1, explanation: 'Ich bin stolz darauf, …' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Ich habe keine Zeit, dich zu anrufen.',
            'Ich habe keine Zeit, dich anzurufen.',
            'Ich habe keine Zeit, dich anrufen.'
          ], correctIndex: 1, explanation: 'an-zu-rufen.' },
        { question: 'Welches Adjektiv passt NICHT in dieses Muster?', options: ['wichtig', 'möglich', 'gestern'], correctIndex: 2, explanation: '„gestern“ ist kein Adjektiv.' },
        { question: 'Hat der zu-Satz ein eigenes Subjekt?', options: ['ja', 'nein', 'nur nach Nomen'], correctIndex: 1, explanation: 'Deshalb braucht man sonst einen dass-Satz.' },
        { question: 'Welcher Satz mit „Plan“ ist richtig?', options: [
            'Mein Plan ist, im Herbst anzufangen.',
            'Mein Plan hat, im Herbst anzufangen.',
            'Mein Plan ist, im Herbst anfangen.'
          ], correctIndex: 0, explanation: '„Plan“ steht mit „sein“ und braucht „zu“.' },
        { question: 'Welcher Satz mit einem Reflexivverb ist richtig?', options: [
            'Es ist gut, sich früh zu anmelden.',
            'Es ist gut, sich früh anzumelden.',
            'Es ist gut, früh sich anzumelden.'
          ], correctIndex: 1, explanation: 'an-zu-melden, Reflexivpronomen davor.' },
        { question: 'Welcher Satz passt in eine formelle E-Mail?', options: [
            'Es ist schön, von Ihnen zu hören.',
            'Es ist schön, Sie hören.',
            'Schön von Ihnen zu hören ist.'
          ], correctIndex: 0, explanation: 'Ein sehr häufiger Satz im Schriftverkehr.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Eine Wohnung zu finden ist schwer. (mit „Es ist schwer“)', correctAnswer: 'Es ist schwer, eine Wohnung zu finden.', explanation: '„Es ist schwer“ + Infinitivsatz mit „zu“.' },
        { prompt: 'Sag: Man muss den Antrag rechtzeitig abgeben. (mit „Es ist wichtig“)', correctAnswer: 'Es ist wichtig, den Antrag rechtzeitig abzugeben.', explanation: 'ab-zu-geben.' },
        { prompt: 'Sag: Du hast heute keine Zeit zum Anrufen. (mit „keine Zeit haben“)', correctAnswer: 'Ich habe keine Zeit, heute anzurufen.', explanation: 'Nomen + haben + zu-Satz.' },
        { prompt: 'Sag: Ihr könnt online bezahlen. (mit „die Möglichkeit haben“)', correctAnswer: 'Wir haben die Möglichkeit, online zu bezahlen.', explanation: 'Nomen + haben + zu-Satz.' },
        { prompt: 'Sag deinen Plan: im Herbst eine Ausbildung beginnen. (mit „Mein Plan ist“)', correctAnswer: 'Mein Plan ist, im Herbst eine Ausbildung zu beginnen.', explanation: 'Nomen + sein + zu-Satz.' },
        { prompt: 'Sag mit anderem Subjekt: Es ist wichtig. Du bist pünktlich. (mit dass-Satz)', correctAnswer: 'Es ist wichtig, dass du pünktlich bist.', explanation: 'Anderes Subjekt → dass-Satz.' },
        { prompt: 'Sag mit da-Form: Du bist froh über das Wiedersehen. (mit zu-Satz)', correctAnswer: 'Ich bin froh darüber, dich wiederzusehen.', explanation: '„froh über“ → darüber.' },
        { prompt: 'Sag: Du hast Angst vor dem Verpassen des Termins. (mit „Angst haben“)', correctAnswer: 'Ich habe Angst, den Termin zu verpassen.', explanation: 'Nomen + haben + zu-Satz.' },
        { prompt: 'Sag in einer E-Mail: Du freust dich über die Nachricht. (mit „Es ist schön“)', correctAnswer: 'Es ist schön, von Ihnen zu hören.', explanation: 'Ein häufiger Satz im Schriftverkehr.' }
      ]
    },
    reviewCards: [
      { front: '„Es ist wichtig …“', back: 'Es ist wichtig, … zu …' },
      { front: 'Keine Zeit zum Anrufen', back: 'keine Zeit, anzurufen' },
      { front: 'Die drei Muster', back: 'Es ist + Adjektiv · Nomen + haben · Nomen + sein' },
      { front: 'Das „es“', back: 'Nur ein Platzhalter — der Inhalt kommt im zu-Satz.' },
      { front: 'Nomen mit haben', back: 'Zeit, Lust, Angst, Grund, Chance, Recht, Möglichkeit' },
      { front: 'Nomen mit sein', back: 'Plan, Ziel, Idee, Absicht, Aufgabe' },
      { front: 'Häufige Adjektive', back: 'wichtig, richtig, gut, schön, schwer, leicht, möglich, nötig' },
      { front: 'Anderes Subjekt', back: 'dass-Satz: Es ist wichtig, dass du pünktlich bist.' },
      { front: 'Adjektiv mit Präposition', back: 'froh darüber · stolz darauf — da-Form vor dem zu-Satz' },
      { front: 'Trennbare Verben', back: 'abzugeben · anzurufen · auszufüllen · vorbeizukommen' },
      { front: 'Für E-Mails', back: 'Es ist schön, von Ihnen zu hören.' },
      { front: 'Komma', back: 'Vor einem längeren zu-Satz steht ein Komma.' }
    ],
    relatedTopics: [
      'b1-zu-infinitive-expanded',
      'b1-formal-emails-complaints',
      'b1-ohne-statt-um-zu',
      'b1-adjective-preposition-patterns'
    ]
  }),
  createB1Topic({
    id: 'b1-sentence-brackets-advanced',
    category: 'Word Order',
    title: 'Die Satzklammer — genauer',
    shortDescription: 'Lange Klammern mit Modalverb, Perfekt, Passiv, trennbaren Verben und zu-Infinitiv.',
    whyItMatters: 'Auf B1 kommt die wichtigste Information über das Verb oft erst ganz am Ende.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['a2-sentence-brackets', 'b1-passive-with-modals'],
    tags: ['word order', 'sentence brackets', 'verb-final', 'satzbau'],
    lesson: {
      overview: 'Auf B1 werden die Satzklammern länger, weil mehrere Verb-Systeme zusammenkommen.',
      coreRule: 'Das konjugierte Verb öffnet die Klammer. Am Ende schließt sie: ein Infinitiv, ein Partizip, eine Vorsilbe, das Passiv-„werden“ oder ein zu-Infinitiv.',
      detailedExplanation: [
        'Mit Modalverb: Ich muss die Unterlagen morgen hochladen.',
        'Im Perfekt: Ich habe die Unterlagen gestern hochgeladen.',
        'Passiv mit Modalverb: Die Unterlagen müssen morgen hochgeladen werden.',
        'Bei trennbaren Verben schließt die Vorsilbe die Klammer: Ich lade die Datei hoch.',
        'Ein Infinitivsatz mit „zu“ bildet eine eigene kleine Klammer: den Antrag auszufüllen.',
        'Die Idee ist immer gleich: Ein Verbteil steht vorn, ein Verbteil steht hinten.',
        'Alles andere — Objekte, Zeit, Ort, Grund — steht dazwischen. Das nennt man das Mittelfeld.',
        'Auf A2 war das Mittelfeld kurz. Auf B1 wird es länger, aber die Klammer bleibt gleich.',
        'Das ist beim Hören schwierig: Die wichtigste Information kommt erst am Schluss.',
        'Deshalb gilt beim Zuhören: Warte bis zum Ende, bevor du den Satz verstehst.',
        'Wenn zwei Teile die Klammer schließen, steht das konjugierte Element ganz hinten.',
        'Beispiel: … hochgeladen werden. Erst das Partizip, dann „werden“.',
        'Beim Perfekt Passiv sind es sogar drei Teile: ist … geprüft worden.',
        'Im Nebensatz gibt es keine Klammer mehr. Dort stehen alle Verbteile zusammen am Ende.',
        'Vergleiche: Ich muss den Antrag ausfüllen. — …, weil ich den Antrag ausfüllen muss.',
        'Im Nebensatz steht das konjugierte Verb ganz zum Schluss, nach dem Infinitiv oder Partizip.',
        'Eine Ausnahme kennst du schon: der doppelte Infinitiv. Dort rutscht „habe“ nach vorn.',
        'Manchmal steht etwas hinter der Klammer. Das nennt man Nachfeld.',
        'Typisch sind Vergleiche mit „als“ oder „wie“ und ganze Nebensätze: Ich habe mehr bezahlt als geplant.',
        'Auch ein zu-Satz oder ein dass-Satz steht meistens hinter der Klammer.'
      ],
      structurePatterns: [
        'Modalverb + … + Infinitiv',
        'haben/sein + … + Partizip II',
        'Modalverb + … + Partizip II + werden',
        'trennbares Verb + … + Vorsilbe',
        'zu-Infinitiv am Satzende',
        'Perfekt Passiv: ist + … + Partizip II + worden',
        'Mittelfeld = alles zwischen den zwei Verbteilen',
        'Nebensatz: alle Verbteile stehen zusammen am Ende',
        'Nachfeld: … als geplant · …, dass du kommst'
      ],
      memoryTips: [
        'Warte bis zum Ende — erst dort steht die ganze Handlung.',
        'In langen offiziellen Sätzen versteckt sich die Handlung ganz hinten.',
        'Vorn ein Verbteil, hinten ein Verbteil, dazwischen das Mittelfeld.',
        'Bei zwei Endteilen steht der konjugierte Teil ganz hinten.',
        'Im Nebensatz gibt es keine Klammer — alle Verbteile stehen zusammen.',
        'Vergleiche mit „als“ und Nebensätze dürfen hinter die Klammer.'
      ],
      commonMistakes: [
        { mistake: 'Den Satz beenden, bevor der letzte Verbteil kommt.', whyWrong: 'Dann ist die Klammer nicht geschlossen.', correctForm: 'Die Unterlagen müssen hochgeladen werden.' },
        { mistake: 'Das Passiv-„werden“ zu früh setzen.', whyWrong: '„werden“ schließt die Klammer und steht ganz am Ende.', correctForm: 'Das muss bezahlt werden.' },
        { mistake: 'In langen Sätzen die trennbare Vorsilbe vergessen.', whyWrong: 'Die Vorsilbe trägt die Bedeutung.', correctForm: 'Ich fülle den Antrag morgen aus.' },
        { mistake: '„…, weil ich muss den Antrag ausfüllen“ sagen.', whyWrong: 'Im Nebensatz stehen alle Verbteile zusammen am Ende.', correctForm: '…, weil ich den Antrag ausfüllen muss.' },
        { mistake: '„Die Unterlagen müssen werden hochgeladen“ sagen.', whyWrong: 'Erst das Partizip, dann „werden“.', correctForm: 'Die Unterlagen müssen hochgeladen werden.' },
        { mistake: '„Der Antrag ist worden geprüft“ sagen.', whyWrong: 'Auch hier: erst das Partizip, dann „worden“.', correctForm: 'Der Antrag ist geprüft worden.' },
        { mistake: 'Das Mittelfeld leer lassen und alles nach hinten schieben.', whyWrong: 'Objekte, Zeit und Ort gehören zwischen die beiden Verbteile.', correctForm: 'Ich habe die Unterlagen gestern hochgeladen.' }
      ],
      examples: [
        { german: 'Ich muss die Unterlagen bis Freitag hochladen.', english: '„muss“ öffnet, „hochladen“ schließt.', breakdown: 'Modalverb + Infinitiv.' },
        { german: 'Ich habe die Unterlagen gestern hochgeladen.', english: '„habe“ öffnet, das Partizip schließt.', breakdown: 'haben + Partizip II.' },
        { german: 'Die Unterlagen müssen bis Freitag hochgeladen werden.', english: 'Hier schließen ZWEI Teile die Klammer: Partizip + werden.', breakdown: 'Modalverb + Partizip II + werden.' },
        { german: 'Ich fülle den Antrag nach der Arbeit aus.', english: 'Die Vorsilbe „aus“ schließt die Klammer.', breakdown: 'trennbares Verb.' },
        { german: 'Es ist wichtig, den Antrag vollständig auszufüllen.', english: 'Der zu-Infinitiv steht am Ende des Nebensatzes.', breakdown: 'zu-Infinitiv am Ende.' },
        { german: 'Der Antrag ist gestern geprüft worden.', english: 'Im Perfekt Passiv schließt „worden“ die Klammer.', breakdown: 'ist + Partizip II + worden.' },
        { german: 'Ich kann den Termin leider nicht verschieben.', english: 'Zwischen „kann“ und „verschieben“ steht das Mittelfeld.', breakdown: 'Modalverb + Mittelfeld + Infinitiv.' },
        { german: 'Ich habe gestern nach der Arbeit noch eingekauft.', english: 'Ein langes Mittelfeld mit Zeit und Ort.', breakdown: 'haben + Mittelfeld + Partizip.' },
        { german: 'Ich muss den Antrag ausfüllen.', english: 'Im Hauptsatz steht „muss“ vorn.', breakdown: 'Hauptsatz mit Klammer.' },
        { german: 'Ich weiß, dass ich den Antrag ausfüllen muss.', english: 'Im Nebensatz stehen alle Verbteile zusammen am Ende.', breakdown: 'Nebensatz ohne Klammer.' },
        { german: 'Ich habe die Unterlagen hochgeladen.', english: 'Hauptsatz: „habe“ vorn, Partizip hinten.', breakdown: 'Klammer im Hauptsatz.' },
        { german: 'Ich glaube, dass ich die Unterlagen hochgeladen habe.', english: 'Im Nebensatz steht „habe“ ganz zum Schluss.', breakdown: 'Partizip + Hilfsverb am Ende.' },
        { german: 'Ich habe mehr bezahlt als geplant.', english: 'Der Vergleich mit „als“ steht hinter der Klammer.', breakdown: 'Nachfeld nach dem Partizip.' },
        { german: 'Ich habe ihm gesagt, dass der Termin verschoben wurde.', english: 'Auch ein dass-Satz steht hinter der Klammer.', breakdown: 'Nachfeld: ganzer Nebensatz.' },
        { german: 'Morgen wird der Vertrag endlich unterschrieben.', english: 'Auch mit einer Zeitangabe vorn bleibt die Klammer.', breakdown: 'Position 1 + wird + … + Partizip.' },
        { german: 'Der Techniker konnte das Problem gestern nicht lösen.', english: '„nicht“ steht im Mittelfeld, kurz vor dem Infinitiv.', breakdown: 'Modalverb + nicht + Infinitiv.' },
        { german: 'Wir haben lange darüber nachgedacht.', english: 'nachdenken ist trennbar: nachgedacht schließt die Klammer.', breakdown: 'haben + Partizip am Ende.' },
        { german: 'Sie hat mir die Datei gestern per E-Mail geschickt.', english: 'Dativ, Akkusativ, Zeit und Art stehen alle im Mittelfeld.', breakdown: 'langes Mittelfeld.' }
      ],
      comparisons: [
        { concept: 'Wie lang ist die Klammer?', explanation: 'Auf A2 ist die Klammer kurz. Auf B1 stehen mehr Objekte, Zeiten und Gründe dazwischen.' },
        { concept: 'Hauptsatz oder Nebensatz?', explanation: 'Hauptsatz: Verbteile vorn und hinten (Ich muss den Antrag ausfüllen). Nebensatz: alle Verbteile zusammen am Ende (…, weil ich den Antrag ausfüllen muss).' },
        { concept: 'Zwei oder drei Teile am Ende?', explanation: 'Passiv mit Modalverb: hochgeladen werden. Perfekt Passiv: geprüft worden. Der konjugierte oder letzte Teil steht ganz hinten.' },
        { concept: 'Was ist das Nachfeld?', explanation: 'Der Platz hinter der Klammer. Dort stehen Vergleiche mit als/wie und ganze Nebensätze: Ich habe mehr bezahlt als geplant.' }
      ],
      quickSummary: [
        'Das konjugierte Verb öffnet die Klammer.',
        'Der letzte Verbteil schließt sie.',
        'Modalverb, Perfekt, Passiv, trennbares Verb und zu-Infinitiv bilden alle eine Klammer.',
        'Lies immer bis zum Ende.',
        'Dazwischen liegt das Mittelfeld mit Objekten, Zeit und Ort.',
        'Bei zwei Endteilen steht der letzte Teil ganz hinten.',
        'Im Nebensatz gibt es keine Klammer.',
        'Dort stehen alle Verbteile zusammen am Ende.',
        'Vergleiche mit „als“ dürfen hinter die Klammer.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was schließt die Klammer in „Das muss bezahlt werden“?', answer: 'werden', explanation: 'Im Passiv mit Modalverb steht „werden“ ganz am Ende.' },
        { question: 'Was öffnet die Klammer?', answer: 'Das konjugierte Verb.', explanation: 'Es steht im Hauptsatz auf Position 2.' },
        { question: 'Wie heißt der Teil zwischen den beiden Verbteilen?', answer: 'Das Mittelfeld.', explanation: 'Dort stehen Objekte, Zeit, Ort und Grund.' },
        { question: 'Welche fünf Strukturen bilden eine Klammer?', answer: 'Modalverb, Perfekt, Passiv, trennbares Verb, zu-Infinitiv.', explanation: 'Alle funktionieren nach dem gleichen Muster.' },
        { question: 'Was steht bei „hochgeladen werden“ ganz hinten?', answer: 'werden', explanation: 'Erst das Partizip, dann „werden“.' },
        { question: 'Was steht bei „geprüft worden“ ganz hinten?', answer: 'worden', explanation: 'Perfekt Passiv: ist … geprüft worden.' },
        { question: 'Gibt es im Nebensatz eine Klammer?', answer: 'Nein.', explanation: 'Dort stehen alle Verbteile zusammen am Ende.' },
        { question: 'Wo steht „muss“ im Nebensatz?', answer: 'Ganz am Ende, nach dem Infinitiv.', explanation: '…, weil ich den Antrag ausfüllen muss.' },
        { question: 'Was ist das Nachfeld?', answer: 'Der Platz hinter der Klammer.', explanation: 'Ich habe mehr bezahlt als geplant.' },
        { question: 'Was darf ins Nachfeld?', answer: 'Vergleiche mit als/wie und ganze Nebensätze.', explanation: '…, dass der Termin verschoben wurde.' },
        { question: 'Warum ist die Klammer beim Hören schwierig?', answer: 'Die wichtigste Information kommt erst am Schluss.', explanation: 'Deshalb bis zum Ende zuhören.' },
        { question: 'Was schließt die Klammer bei einem trennbaren Verb?', answer: 'Die Vorsilbe.', explanation: 'Ich fülle den Antrag aus.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Unterlagen müssen hochgeladen ___.', answer: 'werden', explanation: 'Das Passiv mit Modalverb endet auf „werden“.' },
        { sentence: 'Ich ___ die Unterlagen bis Freitag hochladen. (müssen)', answer: 'muss', explanation: 'Das Modalverb öffnet die Klammer.' },
        { sentence: 'Ich habe die Unterlagen gestern ___. (hochladen, Partizip II)', answer: 'hochgeladen', explanation: 'Das Partizip schließt die Klammer.' },
        { sentence: 'Ich fülle den Antrag nach der Arbeit ___. (ausfüllen, Vorsilbe)', answer: 'aus', explanation: 'Die Vorsilbe schließt die Klammer.' },
        { sentence: 'Der Antrag ist gestern geprüft ___. (Perfekt Passiv)', answer: 'worden', explanation: '„worden“ steht ganz am Ende.' },
        { sentence: 'Ich weiß, dass ich den Antrag ausfüllen ___. (müssen, Nebensatz)', answer: 'muss', explanation: 'Im Nebensatz steht das Modalverb ganz hinten.' },
        { sentence: 'Ich glaube, dass ich die Unterlagen hochgeladen ___. (haben, Nebensatz)', answer: 'habe', explanation: 'Das Hilfsverb steht ganz zum Schluss.' },
        { sentence: 'Ich habe mehr bezahlt ___ geplant. (Vergleich)', answer: 'als', explanation: 'Der Vergleich steht im Nachfeld.' },
        { sentence: 'Morgen ___ der Vertrag endlich unterschrieben. (Passiv Präsens)', answer: 'wird', explanation: 'Auch mit Zeitangabe vorn bleibt die Klammer.' },
        { sentence: 'Der Techniker konnte das Problem gestern nicht ___. (lösen)', answer: 'lösen', explanation: 'Der Infinitiv schließt die Klammer.' },
        { sentence: 'Wir haben lange darüber ___. (nachdenken, Partizip II)', answer: 'nachgedacht', explanation: 'Das Partizip steht am Ende.' },
        { sentence: 'Es ist wichtig, den Antrag vollständig ___. (ausfüllen, mit zu)', answer: 'auszufüllen', explanation: 'Der zu-Infinitiv schließt den Nebensatz.' },
        { sentence: 'Ich kann den Termin leider nicht ___. (verschieben)', answer: 'verschieben', explanation: 'Zwischen „kann“ und dem Infinitiv liegt das Mittelfeld.' },
        { sentence: 'Sie hat mir die Datei gestern ___. (schicken, Partizip II)', answer: 'geschickt', explanation: 'Ein langes Mittelfeld, dann das Partizip.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz hat eine vollständige Klammer?', options: ['Das Formular muss ausgefüllt.', 'Das Formular muss ausgefüllt werden.', 'Das Formular werden muss ausgefüllt.'], correctIndex: 1, explanation: '„muss“ öffnet, „werden“ schließt.' },
        { question: 'Was öffnet die Klammer im Hauptsatz?', options: ['das Subjekt', 'das konjugierte Verb', 'die Vorsilbe'], correctIndex: 1, explanation: 'Es steht auf Position 2.' },
        { question: 'Wie heißt der Teil zwischen den Verbteilen?', options: ['Vorfeld', 'Mittelfeld', 'Nachfeld'], correctIndex: 1, explanation: 'Dort stehen Objekte, Zeit und Ort.' },
        { question: 'Welcher Nebensatz ist richtig?', options: [
            '…, weil ich muss den Antrag ausfüllen.',
            '…, weil ich den Antrag ausfüllen muss.',
            '…, weil ich den Antrag muss ausfüllen.'
          ], correctIndex: 1, explanation: 'Im Nebensatz stehen alle Verbteile zusammen am Ende.' },
        { question: 'Welche Reihenfolge ist im Passiv richtig?', options: ['werden hochgeladen', 'hochgeladen werden', 'hochladen geworden'], correctIndex: 1, explanation: 'Erst das Partizip, dann „werden“.' },
        { question: 'Welche Reihenfolge ist im Perfekt Passiv richtig?', options: ['worden geprüft', 'geprüft worden', 'geprüft werden'], correctIndex: 1, explanation: 'ist … geprüft worden.' },
        { question: 'Gibt es im Nebensatz eine Satzklammer?', options: ['ja, wie im Hauptsatz', 'nein, alle Verbteile stehen zusammen', 'nur im Perfekt'], correctIndex: 1, explanation: 'Deshalb steht dort alles am Ende.' },
        { question: 'Was schließt die Klammer bei „Ich fülle den Antrag aus“?', options: ['der Antrag', 'aus', 'fülle'], correctIndex: 1, explanation: 'Die Vorsilbe schließt die Klammer.' },
        { question: 'Was ist das Nachfeld?', options: [
            'der Platz vor dem Verb',
            'der Platz hinter der Klammer',
            'der Platz zwischen den Verbteilen'
          ], correctIndex: 1, explanation: 'Ich habe mehr bezahlt als geplant.' },
        { question: 'Was darf ins Nachfeld?', options: ['das Subjekt', 'ein Vergleich mit „als“', 'das Modalverb'], correctIndex: 1, explanation: 'Auch ganze Nebensätze stehen dort.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Ich habe gestern hochgeladen die Unterlagen.',
            'Ich habe die Unterlagen gestern hochgeladen.',
            'Ich habe hochgeladen die Unterlagen gestern.'
          ], correctIndex: 1, explanation: 'Objekte und Zeit stehen im Mittelfeld.' },
        { question: 'Warum ist die Klammer beim Hören schwierig?', options: [
            'Sie ist zu kurz.',
            'Die wichtigste Information kommt erst am Schluss.',
            'Es gibt kein Subjekt.'
          ], correctIndex: 1, explanation: 'Deshalb bis zum Ende zuhören.' },
        { question: 'Welcher Satz im Nebensatz mit Perfekt ist richtig?', options: [
            '…, dass ich die Unterlagen habe hochgeladen.',
            '…, dass ich die Unterlagen hochgeladen habe.',
            '…, dass ich habe die Unterlagen hochgeladen.'
          ], correctIndex: 1, explanation: 'Das Hilfsverb steht ganz zum Schluss.' },
        { question: 'Welche Struktur bildet KEINE Satzklammer?', options: ['Modalverb + Infinitiv', 'Perfekt', 'ein einfaches Präsens ohne Vorsilbe'], correctIndex: 2, explanation: 'Dort gibt es nur einen Verbteil.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag im Perfekt: Du füllst den Antrag aus. (gestern)', correctAnswer: 'Ich habe den Antrag gestern ausgefüllt.', explanation: '„habe“ öffnet die Klammer, „ausgefüllt“ schließt sie.' },
        { prompt: 'Sag mit Modalverb: Du lädst die Unterlagen bis Freitag hoch.', correctAnswer: 'Ich muss die Unterlagen bis Freitag hochladen.', explanation: 'Modalverb + Infinitiv am Ende.' },
        { prompt: 'Sag im Passiv mit Modalverb: Man muss die Unterlagen hochladen.', correctAnswer: 'Die Unterlagen müssen hochgeladen werden.', explanation: 'Partizip + werden schließen die Klammer.' },
        { prompt: 'Sag im Perfekt Passiv: Jemand hat den Antrag gestern geprüft.', correctAnswer: 'Der Antrag ist gestern geprüft worden.', explanation: '„worden“ steht ganz am Ende.' },
        { prompt: 'Bau den Nebensatz: Ich weiß das. Ich muss den Antrag ausfüllen.', correctAnswer: 'Ich weiß, dass ich den Antrag ausfüllen muss.', explanation: 'Im Nebensatz steht das Modalverb ganz hinten.' },
        { prompt: 'Bau den Nebensatz: Ich glaube das. Ich habe die Unterlagen hochgeladen.', correctAnswer: 'Ich glaube, dass ich die Unterlagen hochgeladen habe.', explanation: 'Das Hilfsverb steht ganz zum Schluss.' },
        { prompt: 'Sag mit trennbarem Verb: Du füllst den Antrag nach der Arbeit aus.', correctAnswer: 'Ich fülle den Antrag nach der Arbeit aus.', explanation: 'Die Vorsilbe schließt die Klammer.' },
        { prompt: 'Sag mit einem Vergleich im Nachfeld: Du hast mehr bezahlt als geplant.', correctAnswer: 'Ich habe mehr bezahlt als geplant.', explanation: 'Der Vergleich steht hinter der Klammer.' },
        { prompt: 'Sag mit „morgen“ am Anfang: Der Vertrag wird unterschrieben.', correctAnswer: 'Morgen wird der Vertrag unterschrieben.', explanation: 'Position 1 + Verb + Mittelfeld + Partizip.' }
      ]
    },
    reviewCards: [
      { front: 'Klammer im Passiv mit Modalverb', back: 'muss … bezahlt werden' },
      { front: 'Klammer im Perfekt', back: 'habe … bezahlt' },
      { front: 'Die Idee', back: 'Ein Verbteil vorn, ein Verbteil hinten, dazwischen das Mittelfeld.' },
      { front: 'Was öffnet die Klammer?', back: 'Das konjugierte Verb auf Position 2.' },
      { front: 'Was schließt sie?', back: 'Infinitiv · Partizip · Vorsilbe · werden · zu-Infinitiv' },
      { front: 'Zwei Endteile', back: 'hochgeladen werden · geprüft worden — der letzte Teil ganz hinten' },
      { front: 'Perfekt Passiv', back: 'ist … geprüft worden — drei Teile' },
      { front: 'Im Nebensatz', back: 'Keine Klammer — alle Verbteile stehen zusammen am Ende.' },
      { front: 'Nebensatz mit Modalverb', back: '…, weil ich den Antrag ausfüllen muss.' },
      { front: 'Das Mittelfeld', back: 'Objekte, Zeit, Ort, Grund — alles dazwischen.' },
      { front: 'Das Nachfeld', back: 'Vergleiche mit als/wie und ganze Nebensätze.' },
      { front: 'Beim Hören', back: 'Bis zum Ende warten — dort steht die Handlung.' }
    ],
    relatedTopics: [
      'b1-subordinate-modal-perfect-order',
      'b1-passive-with-modals',
      'b1-nicht-position-advanced',
      'b1-tekamolo-deeper'
    ]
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
        'Stell „nicht“ früher, wenn du einen Gegensatz zeigen willst: Ich fahre nicht morgen, sondern am Freitag.',
        'Es gibt also zwei Arten von Verneinung. Die eine verneint den ganzen Satz, die andere nur ein Wort.',
        'Verneinst du den ganzen Satz, steht „nicht“ möglichst weit hinten — aber vor dem letzten Verbteil.',
        'Verneinst du nur ein Wort, steht „nicht“ direkt davor. Meistens folgt dann „sondern“.',
        'Ein guter Test: Kannst du mit „sondern“ weitermachen? Dann verneinst du nur ein Wort.',
        'Bei der Satzverneinung gibt es eine feste Reihenfolge im Mittelfeld.',
        '„nicht“ steht nach dem Subjekt, nach den Objekten und nach den Zeitangaben.',
        'Es steht aber vor Ortsangaben, vor Art-und-Weise-Angaben und vor Adjektiven.',
        'Beispiel: Ich habe den Antrag gestern nicht abgegeben. Objekt und Zeit stehen vor „nicht“.',
        'Beispiel: Ich wohne nicht in Berlin. Die Ortsangabe steht nach „nicht“.',
        'Achtung: Für ein Nomen mit unbestimmtem Artikel nimmst du „kein“, nicht „nicht“.',
        'Also: Ich habe keine Zeit. Nicht: Ich habe nicht Zeit.',
        'Auch ohne Artikel steht „kein“: Ich trinke keinen Kaffee. Ich habe kein Geld.',
        'Bei einem bestimmten Artikel oder einem Possessivpronomen nimmst du dagegen „nicht“.',
        'Vergleiche: Ich kenne keinen Arzt. Aber: Ich kenne den Arzt nicht.',
        'Bei einem Verb mit fester Präposition steht „nicht“ meistens davor: Ich warte nicht auf den Bus.'
      ],
      structurePatterns: [
        'nicht + Adjektiv',
        'nicht + Präposition',
        'nicht + letzter Verbteil',
        'bestimmtes Objekt + nicht',
        'nicht X, sondern Y',
        'Satzverneinung: nach Subjekt, Objekt und Zeit',
        'aber vor Ort, Art und Weise, Adjektiv',
        'kein + Nomen ohne Artikel oder mit ein-',
        'nicht + Nomen mit der/die/das oder mein'
      ],
      memoryTips: [
        '„nicht“ ist wie ein Scheinwerfer: Es leuchtet auf das, was danach kommt.',
        'Bei der Satzklammer steht „nicht“ direkt vor dem letzten Verbteil.',
        'Der Test: Passt „sondern“ dahinter? Dann verneinst du nur ein Wort.',
        'Satzverneinung: „nicht“ so weit hinten wie möglich.',
        'ein-Wörter und Nomen ohne Artikel → kein. der/die/das und mein → nicht.',
        'Zeit steht vor „nicht“, Ort steht danach.'
      ],
      commonMistakes: [
        { mistake: '„nicht“ vor das konjugierte Verb stellen.', whyWrong: 'Das konjugierte Verb bleibt auf Position 2.', correctForm: 'Ich komme nicht.' },
        { mistake: 'Ein Nomen mit „nicht“ statt mit „kein“ verneinen.', whyWrong: 'Für Nomen nimmt man „kein“.', correctForm: 'Ich habe keine Zeit.' },
        { mistake: '„nicht“ so spät stellen, dass der Gegensatz verloren geht.', whyWrong: 'Die Position ändert die Bedeutung.', correctForm: 'Ich fahre nicht morgen, sondern am Freitag.' },
        { mistake: '„Ich habe nicht Zeit“ sagen.', whyWrong: 'Vor einem Nomen ohne Artikel steht „kein“.', correctForm: 'Ich habe keine Zeit.' },
        { mistake: '„Ich kenne nicht den Arzt“ sagen.', whyWrong: 'Bei Satzverneinung steht „nicht“ nach dem bestimmten Objekt.', correctForm: 'Ich kenne den Arzt nicht.' },
        { mistake: '„Ich wohne in Berlin nicht“ sagen.', whyWrong: 'Die Ortsangabe steht nach „nicht“.', correctForm: 'Ich wohne nicht in Berlin.' },
        { mistake: '„Ich habe nicht den Antrag gestern abgegeben“ bei Satzverneinung.', whyWrong: 'Objekt und Zeit stehen vor „nicht“.', correctForm: 'Ich habe den Antrag gestern nicht abgegeben.' }
      ],
      examples: [
        { german: 'Ich kann morgen leider nicht kommen.', english: '„nicht“ steht vor dem Infinitiv.', breakdown: 'nicht + Infinitiv.' },
        { german: 'Die Rechnung wurde noch nicht bezahlt.', english: '„nicht“ steht vor dem Partizip.', breakdown: 'nicht + Partizip II.' },
        { german: 'Ich fahre nicht mit dem Auto, sondern mit der Bahn.', english: 'Hier verneint „nicht“ nur das Verkehrsmittel.', breakdown: 'nicht + Präposition.' },
        { german: 'Das ist nicht möglich.', english: '„nicht“ steht vor dem Adjektiv.', breakdown: 'nicht + Adjektiv.' },
        { german: 'Ich kenne den neuen Mitarbeiter nicht.', english: 'Hier wird die ganze Handlung verneint — „nicht“ steht am Ende.', breakdown: 'bestimmtes Objekt + nicht.' },
        { german: 'Wir treffen uns nicht heute, sondern morgen.', english: '„nicht“ vor „heute“ zeigt den Gegensatz.', breakdown: 'nicht X, sondern Y.' },
        { german: 'Ich habe den Antrag gestern nicht abgegeben.', english: 'Objekt und Zeit stehen vor „nicht“.', breakdown: 'Satzverneinung.' },
        { german: 'Ich wohne nicht in Berlin.', english: 'Die Ortsangabe steht nach „nicht“.', breakdown: 'nicht + Ortsangabe.' },
        { german: 'Er fährt nicht schnell.', english: 'Auch eine Art-und-Weise-Angabe steht nach „nicht“.', breakdown: 'nicht + Adverb.' },
        { german: 'Ich habe keine Zeit für den Termin.', english: 'Vor einem Nomen ohne Artikel steht „kein“.', breakdown: 'kein statt nicht.' },
        { german: 'Ich trinke keinen Kaffee.', english: 'Auch hier: kein vor dem Nomen.', breakdown: 'kein + Akkusativ.' },
        { german: 'Ich kenne keinen Arzt in dieser Stadt.', english: 'Unbestimmt → kein.', breakdown: 'kein + unbestimmtes Nomen.' },
        { german: 'Ich kenne den Arzt nicht.', english: 'Bestimmt → nicht am Ende.', breakdown: 'nicht bei bestimmtem Artikel.' },
        { german: 'Ich warte nicht auf den Bus, sondern auf die Bahn.', english: 'Bei einem Verb mit fester Präposition steht „nicht“ davor.', breakdown: 'nicht + feste Präposition.' },
        { german: 'Das Formular ist noch nicht fertig.', english: '„nicht“ steht vor dem Adjektiv.', breakdown: 'nicht + Adjektiv.' },
        { german: 'Ich habe ihn gestern nicht gesehen.', english: 'Das Pronomen steht vor „nicht“.', breakdown: 'Pronomen + Zeit + nicht.' },
        { german: 'Nicht ich habe angerufen, sondern meine Kollegin.', english: 'Sogar das Subjekt kann verneint werden.', breakdown: 'nicht + Subjekt.' },
        { german: 'Ich komme nicht mit dem Auto zur Arbeit.', english: 'Hier verneint „nicht“ das Verkehrsmittel.', breakdown: 'nicht + Präposition.' }
      ],
      comparisons: [
        { concept: 'Ganzer Satz oder Gegensatz?', explanation: '„nicht“ am Ende verneint die ganze Handlung. „nicht“ vor einem Ausdruck zeigt einen bestimmten Gegensatz.' },
        { concept: 'Der sondern-Test', explanation: 'Kannst du mit „sondern“ weitermachen? Dann verneinst du nur ein Wort: Ich fahre nicht morgen, sondern am Freitag.' },
        { concept: 'Was steht vor, was nach „nicht“?', explanation: 'Vor „nicht“: Subjekt, Objekte, Zeitangaben. Nach „nicht“: Ort, Art und Weise, Adjektive, feste Präpositionen.' },
        { concept: 'nicht oder kein?', explanation: 'kein bei Nomen ohne Artikel oder mit ein-: Ich habe keine Zeit. nicht bei der/die/das oder mein: Ich kenne den Arzt nicht.' }
      ],
      quickSummary: [
        '„nicht“ steht vor dem Teil, den es verneint.',
        'Bei der Satzklammer: vor dem letzten Verbteil.',
        'Für Nomen nimmst du „kein“.',
        'Die Position ändert die Bedeutung.',
        'Satzverneinung: „nicht“ so weit hinten wie möglich.',
        'Der Test: Passt „sondern“ dahinter?',
        'Zeit und Objekte stehen vor „nicht“.',
        'Ort, Art und Adjektive stehen nach „nicht“.',
        'kein bei ein-Wörtern, nicht bei der/die/das.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wo steht „nicht“ in „Ich kann ___ kommen“?', answer: 'vor „kommen“', explanation: '„nicht“ steht vor dem Infinitiv am Ende.' },
        { question: 'Welche zwei Arten von Verneinung gibt es?', answer: 'Die Satzverneinung und die Verneinung eines Wortes.', explanation: 'Die Position zeigt, welche du meinst.' },
        { question: 'Wie funktioniert der sondern-Test?', answer: 'Passt „sondern“ dahinter? Dann verneinst du nur ein Wort.', explanation: 'Ich fahre nicht morgen, sondern am Freitag.' },
        { question: 'Wo steht „nicht“ bei der Satzverneinung?', answer: 'So weit hinten wie möglich, vor dem letzten Verbteil.', explanation: 'Ich habe den Antrag nicht abgegeben.' },
        { question: 'Was steht VOR „nicht“?', answer: 'Subjekt, Objekte und Zeitangaben.', explanation: 'Ich habe den Antrag gestern nicht abgegeben.' },
        { question: 'Was steht NACH „nicht“?', answer: 'Ort, Art und Weise, Adjektive.', explanation: 'Ich wohne nicht in Berlin.' },
        { question: 'Wann nimmst du „kein“?', answer: 'Bei Nomen ohne Artikel oder mit ein-.', explanation: 'Ich habe keine Zeit. Ich kenne keinen Arzt.' },
        { question: 'Wann nimmst du „nicht“ bei einem Nomen?', answer: 'Bei der/die/das oder mein.', explanation: 'Ich kenne den Arzt nicht.' },
        { question: 'Wo steht „nicht“ bei einem Verb mit fester Präposition?', answer: 'Vor der Präposition.', explanation: 'Ich warte nicht auf den Bus.' },
        { question: 'Wo steht „nicht“ vor einem Adjektiv?', answer: 'Direkt davor.', explanation: 'Das ist nicht möglich.' },
        { question: 'Kann man auch das Subjekt verneinen?', answer: 'Ja: Nicht ich habe angerufen, sondern meine Kollegin.', explanation: 'Dann steht „nicht“ ganz vorn.' },
        { question: 'Warum ist die Position von „nicht“ wichtig?', answer: 'Sie ändert die Bedeutung.', explanation: 'Ich fahre nicht morgen. / Ich fahre morgen nicht.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich kann heute leider ___ kommen.', answer: 'nicht', explanation: '„nicht“ steht vor dem Infinitiv.' },
        { sentence: 'Die Rechnung wurde noch ___ bezahlt.', answer: 'nicht', explanation: '„nicht“ steht vor dem Partizip.' },
        { sentence: 'Ich habe ___ Zeit für den Termin. (Nomen ohne Artikel)', answer: 'keine', explanation: 'Vor einem Nomen ohne Artikel steht „kein“.' },
        { sentence: 'Ich trinke ___ Kaffee. (Nomen ohne Artikel)', answer: 'keinen', explanation: 'kein + Akkusativ maskulin.' },
        { sentence: 'Ich kenne den Arzt ___. (bestimmter Artikel)', answer: 'nicht', explanation: 'Bei „den“ steht „nicht“ am Ende.' },
        { sentence: 'Ich kenne ___ Arzt in dieser Stadt. (unbestimmt)', answer: 'keinen', explanation: 'Unbestimmt → kein.' },
        { sentence: 'Ich wohne ___ in Berlin. (Ortsangabe)', answer: 'nicht', explanation: 'Die Ortsangabe steht nach „nicht“.' },
        { sentence: 'Ich habe den Antrag gestern ___ abgegeben. (Satzverneinung)', answer: 'nicht', explanation: 'Objekt und Zeit stehen vor „nicht“.' },
        { sentence: 'Ich fahre nicht mit dem Auto, ___ mit der Bahn.', answer: 'sondern', explanation: 'Nach der Wortverneinung folgt „sondern“.' },
        { sentence: 'Das Formular ist noch ___ fertig. (vor Adjektiv)', answer: 'nicht', explanation: '„nicht“ steht vor dem Adjektiv.' },
        { sentence: 'Ich warte ___ auf den Bus, sondern auf die Bahn.', answer: 'nicht', explanation: 'Vor einer festen Präposition steht „nicht“.' },
        { sentence: 'Ich habe ihn gestern ___ gesehen.', answer: 'nicht', explanation: 'Das Pronomen steht vor „nicht“.' },
        { sentence: '___ ich habe angerufen, sondern meine Kollegin. (Subjekt verneinen)', answer: 'Nicht', explanation: 'Auch das Subjekt kann verneint werden.' },
        { sentence: 'Er fährt ___ schnell. (Art und Weise)', answer: 'nicht', explanation: 'Die Art-und-Weise-Angabe steht nach „nicht“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz verneint nur das Verkehrsmittel?', options: ['Ich fahre nicht mit dem Auto.', 'Ich fahre mit dem Auto nicht.', 'Nicht ich fahre mit dem Auto.'], correctIndex: 0, explanation: '„nicht“ vor der Präposition verneint genau dieses Verkehrsmittel.' },
        { question: 'Welcher Satz mit „Zeit“ ist richtig?', options: ['Ich habe nicht Zeit.', 'Ich habe keine Zeit.', 'Ich habe Zeit nicht.'], correctIndex: 1, explanation: 'Vor einem Nomen ohne Artikel steht „kein“.' },
        { question: 'Welcher Satz mit „den Arzt“ ist richtig?', options: ['Ich kenne nicht den Arzt.', 'Ich kenne den Arzt nicht.', 'Ich kenne keinen den Arzt.'], correctIndex: 1, explanation: 'Bei bestimmtem Artikel steht „nicht“ am Ende.' },
        { question: 'Welcher Satz mit einer Ortsangabe ist richtig?', options: ['Ich wohne in Berlin nicht.', 'Ich wohne nicht in Berlin.', 'Ich wohne kein Berlin.'], correctIndex: 1, explanation: 'Die Ortsangabe steht nach „nicht“.' },
        { question: 'Wie funktioniert der sondern-Test?', options: [
            'Man prüft das Genus.',
            'Passt „sondern“ dahinter, verneint man nur ein Wort.',
            'Man zählt die Silben.'
          ], correctIndex: 1, explanation: 'Sonst ist es eine Satzverneinung.' },
        { question: 'Was steht VOR „nicht“?', options: ['Ort und Adjektive', 'Objekte und Zeitangaben', 'feste Präpositionen'], correctIndex: 1, explanation: 'Ich habe den Antrag gestern nicht abgegeben.' },
        { question: 'Was steht NACH „nicht“?', options: ['Objekte', 'Zeitangaben', 'Ort und Art und Weise'], correctIndex: 2, explanation: 'Ich wohne nicht in Berlin.' },
        { question: 'Wann nimmst du „kein“?', options: [
            'bei der/die/das',
            'bei Nomen ohne Artikel oder mit ein-',
            'bei Adjektiven'
          ], correctIndex: 1, explanation: 'Ich habe keine Zeit.' },
        { question: 'Welcher Satz verneint den ganzen Satz?', options: [
            'Ich fahre nicht morgen, sondern am Freitag.',
            'Ich fahre morgen nicht.',
            'Nicht ich fahre morgen.'
          ], correctIndex: 1, explanation: '„nicht“ steht ganz hinten.' },
        { question: 'Wo steht „nicht“ bei „warten auf“?', options: ['nach der Präposition', 'vor der Präposition', 'am Satzende'], correctIndex: 1, explanation: 'Ich warte nicht auf den Bus.' },
        { question: 'Welcher Satz mit einem Adjektiv ist richtig?', options: ['Das ist möglich nicht.', 'Das ist nicht möglich.', 'Das ist kein möglich.'], correctIndex: 1, explanation: '„nicht“ steht vor dem Adjektiv.' },
        { question: 'Kann man das Subjekt verneinen?', options: ['nein', 'ja, mit „nicht“ ganz vorn', 'nur mit „kein“'], correctIndex: 1, explanation: 'Nicht ich habe angerufen, sondern meine Kollegin.' },
        { question: 'Welcher Satz mit einem Pronomen ist richtig?', options: [
            'Ich habe nicht ihn gesehen.',
            'Ich habe ihn nicht gesehen.',
            'Ich habe ihn gesehen nicht.'
          ], correctIndex: 1, explanation: 'Das Pronomen steht vor „nicht“.' },
        { question: 'Warum ist die Position wichtig?', options: [
            'Sie ändert nichts.',
            'Sie ändert die Bedeutung.',
            'Sie ändert nur den Klang.'
          ], correctIndex: 1, explanation: 'Ich fahre nicht morgen. / Ich fahre morgen nicht.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ihr trefft euch morgen, nicht heute. (mit „nicht … sondern“, mit „wir“)', correctAnswer: 'Wir treffen uns nicht heute, sondern morgen.', explanation: '„nicht“ vor „heute“ baut den Gegensatz.' },
        { prompt: 'Sag: Du kannst heute leider nicht kommen.', correctAnswer: 'Ich kann heute leider nicht kommen.', explanation: '„nicht“ steht vor dem Infinitiv.' },
        { prompt: 'Sag mit Satzverneinung: Du hast den Antrag gestern nicht abgegeben.', correctAnswer: 'Ich habe den Antrag gestern nicht abgegeben.', explanation: 'Objekt und Zeit stehen vor „nicht“.' },
        { prompt: 'Sag mit „kein“: Du hast keine Zeit für den Termin.', correctAnswer: 'Ich habe keine Zeit für den Termin.', explanation: 'Vor einem Nomen ohne Artikel steht „kein“.' },
        { prompt: 'Sag mit „nicht“: Du kennst den Arzt nicht.', correctAnswer: 'Ich kenne den Arzt nicht.', explanation: 'Bei bestimmtem Artikel steht „nicht“ am Ende.' },
        { prompt: 'Sag mit Ortsangabe: Du wohnst nicht in Berlin.', correctAnswer: 'Ich wohne nicht in Berlin.', explanation: 'Die Ortsangabe steht nach „nicht“.' },
        { prompt: 'Sag mit Gegensatz: Du fährst mit der Bahn, nicht mit dem Auto.', correctAnswer: 'Ich fahre nicht mit dem Auto, sondern mit der Bahn.', explanation: '„nicht“ vor der Präposition.' },
        { prompt: 'Sag: Die Rechnung ist noch nicht bezahlt worden. (Passiv Präteritum)', correctAnswer: 'Die Rechnung wurde noch nicht bezahlt.', explanation: '„nicht“ steht vor dem Partizip.' },
        { prompt: 'Verneine das Subjekt: Deine Kollegin hat angerufen, nicht du.', correctAnswer: 'Nicht ich habe angerufen, sondern meine Kollegin.', explanation: '„nicht“ steht vor dem Subjekt.' }
      ]
    },
    reviewCards: [
      { front: '„nicht“ beim Modalverb', back: 'Ich kann nicht kommen.' },
      { front: 'Gegensatz mit „sondern“', back: 'nicht mit dem Auto, sondern mit der Bahn' },
      { front: 'Zwei Arten', back: 'Satzverneinung (nicht hinten) · Wortverneinung (nicht davor)' },
      { front: 'Der sondern-Test', back: 'Passt „sondern“ dahinter? Dann verneinst du nur ein Wort.' },
      { front: 'Vor „nicht“', back: 'Subjekt, Objekte, Zeitangaben' },
      { front: 'Nach „nicht“', back: 'Ort, Art und Weise, Adjektive, feste Präpositionen' },
      { front: 'nicht oder kein?', back: 'kein bei ein-/ohne Artikel · nicht bei der/die/das oder mein' },
      { front: 'Beispiel kein', back: 'Ich habe keine Zeit. Ich kenne keinen Arzt.' },
      { front: 'Beispiel nicht', back: 'Ich kenne den Arzt nicht.' },
      { front: 'Vor dem Adjektiv', back: 'Das ist nicht möglich.' },
      { front: 'Feste Präposition', back: 'Ich warte nicht auf den Bus.' },
      { front: 'Subjekt verneinen', back: 'Nicht ich habe angerufen, sondern meine Kollegin.' }
    ],
    relatedTopics: [
      'b1-pronoun-position-multiple-objects',
      'b1-connector-effects',
      'b1-sentence-brackets-advanced',
      'b1-tekamolo-deeper'
    ]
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
