import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

/**
 * Satzbausteine — ready-made sentence frames grouped by what the learner is
 * trying to DO, rather than by a grammar label.
 *
 * The other 67 B1 topics teach a structure (Passiv, Konjunktiv II, TeKaMoLo).
 * These teach the sentence openers that carry those structures in a real task:
 * comparing then and now, describing a picture, agreeing on a plan, weighing
 * pros and cons, reading a chart, explaining what something is for. Those are
 * exactly the tasks a B1 speaking exam sets, and the point at which learners
 * who know the grammar still stall — because they have no opening move.
 *
 * `structurePatterns` carries the frames themselves, which is why every topic
 * here has many more of them than a normal grammar topic: in the lesson view
 * that array renders as the Muster step, one frame per line.
 */
export const b1GrammarPart4: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-frames-then-and-now',
    category: 'Satzbausteine',
    title: 'Veränderungen: früher und heute',
    shortDescription: 'Sätze, mit denen du vergleichst, was sich verändert hat.',
    whyItMatters: 'In der Prüfung und im Alltag vergleichst du oft früher und heute. Mit festen Satzanfängen fällt dir sofort ein Anfang ein.',
    difficulty: 'medium',
    estimatedMinutes: 28,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'b1-passive-present-praeteritum', 'b1-connectors-consequence-contrast'],
    tags: ['Redemittel', 'Satzbausteine', 'Vergleich', 'speaking'],
    lesson: {
      overview: 'Hier bekommst du fertige Satzanfänge für einen Vergleich zwischen früher und heute.',
      coreRule: 'Nenne zuerst die Vergangenheit, dann die Gegenwart — und sag am Ende, warum sich etwas geändert hat.',
      detailedExplanation: [
        'Diese Aufgabe kommt in fast jeder B1-Prüfung: Du siehst ein altes Gerät und sollst darüber sprechen.',
        'Typische Fragen dazu: Was ist das? Wozu hat man das gebraucht? Wodurch wurde es ersetzt?',
        'Antworte immer in drei Schritten: früher — heute — Grund.',
        'Für die Vergangenheit nimmst du das Präteritum: man hatte, man brauchte, man musste.',
        'Bei diesen Verben klingt das Präteritum natürlicher als das Perfekt.',
        'Für die Gegenwart nimmst du das Präsens: heute gibt es, heute kann man.',
        '„Früher“ und „heute“ stehen gern auf Position 1. Danach kommt sofort das Verb.',
        'Für den Gegensatz helfen feste Ausdrücke: im Gegensatz zu früher, anders als heute.',
        '„im Gegensatz zu“ steht mit dem Dativ: im Gegensatz zu früher.',
        'Mit „während“ stellst du zwei Zeiten direkt gegenüber: Während man früher …, macht man heute …',
        'Achtung: Nach „während“ steht das Verb am Ende, denn es ist ein Nebensatz.',
        'Für die Ersetzung brauchst du das Passiv: … wurde durch … ersetzt.',
        'Das Mittel der Ersetzung steht mit „durch“ plus Akkusativ.',
        '„inzwischen“ und „mittlerweile“ heißen dasselbe: in der Zeit bis jetzt.',
        'Beide besetzen Position 1, danach kommt das Verb: Inzwischen ist das überflüssig.',
        '„überflüssig werden“ heißt: Man braucht es nicht mehr.',
        'Den Grund hängst du mit „weil“ oder „da“ an. „da“ klingt etwas formeller.',
        'Steht der Grund vorn, nimm „da“: Da fast jeder ein Handy hat, braucht man keine Telefonzelle.',
        'Sag nicht nur, was anders ist. Sag auch, warum — das bringt in der Prüfung die Punkte.',
        'Lerne drei bis vier Anfänge auswendig. Mehr brauchst du nicht.'
      ],
      structurePatterns: [
        'Früher hatte man kein/keine …, daher …',
        'Anders als heute brauchte man früher …',
        'Damals war es normal, … zu …',
        'Heute gibt es … nicht mehr, weil …',
        'Im Gegensatz zu früher kann man heute …',
        'Inzwischen ist … überflüssig geworden.',
        'Da inzwischen fast jeder … hat, braucht man … nicht mehr.',
        'Mittlerweile wurde … durch … ersetzt.',
        'Während man früher …, macht man das heute …',
        'Noch vor … Jahren war … undenkbar.',
        'Heutzutage ist es selbstverständlich, dass …',
        'Früher musste man …, heute reicht ein …',
        'Der größte Unterschied ist, dass …',
        'Seit es … gibt, braucht man … kaum noch.',
        'Das hat sich in den letzten Jahren stark verändert.',
        'Wozu hat man das gebraucht? — Man hat es benutzt, um … zu …'
      ],
      memoryTips: [
        'Drei Schritte: früher — heute — Grund.',
        'Vergangenheit im Präteritum: man hatte, man brauchte, man musste.',
        'Nach „Früher“ und „Heute“ auf Position 1 kommt sofort das Verb.',
        'Ersetzung immer im Passiv: wurde durch … ersetzt.',
        '„inzwischen“ und „mittlerweile“ sind austauschbar.'
      ],
      commonMistakes: [
        { mistake: '„Früher man hatte kein Handy“ sagen.', whyWrong: '„Früher“ steht auf Position 1 — danach kommt das Verb.', correctForm: 'Früher hatte man kein Handy.' },
        { mistake: '„Es wurde ersetzt von einem Handy“ sagen.', whyWrong: 'Das Mittel der Ersetzung steht mit „durch“ plus Akkusativ.', correctForm: 'Es wurde durch ein Handy ersetzt.' },
        { mistake: '„Im Gegensatz zu früher man kann heute …“ sagen.', whyWrong: 'Auch dieser Ausdruck besetzt Position 1.', correctForm: 'Im Gegensatz zu früher kann man heute …' },
        { mistake: '„Während man früher Karten benutzte, heute man nimmt das Handy“ sagen.', whyWrong: 'Nach dem Nebensatz kommt sofort das Verb des Hauptsatzes.', correctForm: 'Während man früher Karten benutzte, nimmt man heute das Handy.' },
        { mistake: 'Nur den Unterschied nennen, ohne Grund.', whyWrong: 'In der Prüfung wird eine Begründung erwartet.', correctForm: 'Heute gibt es das nicht mehr, weil jeder ein Handy hat.' },
        { mistake: '„Ich habe früher ein Handy nicht gehabt“ sagen.', whyWrong: 'Bei „haben“ nimmst du das Präteritum.', correctForm: 'Früher hatte ich kein Handy.' }
      ],
      examples: [
        { german: 'Früher hatte man keine Navigation im Auto, daher brauchte man eine Straßenkarte.', english: 'Schritt eins: die Vergangenheit mit dem Präteritum.', breakdown: 'Früher + Verb auf Position 2.' },
        { german: 'Anders als heute brauchte man früher für jede Reise eine Karte aus Papier.', english: 'Ein fester Anfang für den Gegensatz.', breakdown: 'Anders als heute + Verb.' },
        { german: 'Heute gibt es kaum noch Straßenkarten, weil fast jeder ein Smartphone hat.', english: 'Schritt zwei und drei: Gegenwart plus Grund.', breakdown: 'Präsens + weil-Satz.' },
        { german: 'Im Gegensatz zu früher kann man heute jederzeit die Route ändern.', english: '„im Gegensatz zu“ steht mit dem Dativ.', breakdown: 'Position 1 + Modalverb.' },
        { german: 'Die Straßenkarte wurde durch das Navigationsgerät ersetzt.', english: 'Die Ersetzung steht im Passiv mit „durch“.', breakdown: 'wurde + durch + Akkusativ + Partizip.' },
        { german: 'Inzwischen ist die gedruckte Karte überflüssig geworden.', english: '„überflüssig werden“ heißt: man braucht es nicht mehr.', breakdown: 'Inzwischen + Verb auf Position 2.' },
        { german: 'Da inzwischen fast jeder ein Handy hat, braucht man keine Telefonzelle mehr.', english: 'Der Grund steht vorn, danach kommt das Verb.', breakdown: 'da-Satz auf Position 1.' },
        { german: 'Während man früher Briefe schrieb, schickt man heute eine Nachricht.', english: 'Zwei Zeiten direkt gegenübergestellt.', breakdown: 'während + Verb am Ende.' },
        { german: 'Noch vor zwanzig Jahren war das völlig undenkbar.', english: 'So betonst du, wie schnell die Änderung kam.', breakdown: 'Zeitangabe auf Position 1.' },
        { german: 'Heutzutage ist es selbstverständlich, dass man online bezahlt.', english: 'Ein dass-Satz nach einem festen Ausdruck.', breakdown: 'es ist selbstverständlich, dass …' },
        { german: 'Früher musste man zur Bank gehen, heute reicht eine App.', english: 'Zwei kurze Sätze statt eines langen.', breakdown: 'Präteritum + Präsens.' },
        { german: 'Der größte Unterschied ist, dass alles viel schneller geht.', english: 'Ein guter Schlusssatz für den Vergleich.', breakdown: 'Der Unterschied ist, dass …' },
        { german: 'Seit es Online-Karten gibt, braucht man Papier kaum noch.', english: '„seit“ leitet einen Nebensatz ein.', breakdown: 'seit + Verb am Ende.' },
        { german: 'Man hat es benutzt, um den Weg zu finden.', english: 'Die Antwort auf „Wozu hat man das gebraucht?“.', breakdown: 'um … zu + Infinitiv.' },
        { german: 'Das hat sich in den letzten Jahren stark verändert.', english: 'Ein einfacher Satz, der immer passt.', breakdown: 'sich verändern, reflexiv.' },
        { german: 'Mittlerweile wurde das Festnetz fast überall durch das Handy ersetzt.', english: '„mittlerweile“ ist wie „inzwischen“.', breakdown: 'Passiv Präteritum.' },
        { german: 'Damals war es normal, jeden Tag Zeitung zu lesen.', english: 'Ein Infinitivsatz mit „zu“ nach „es war normal“.', breakdown: 'es war normal, … zu …' },
        { german: 'Wodurch wurde die Schreibmaschine ersetzt? — Durch den Computer.', english: 'Frage und kurze Antwort mit „durch“.', breakdown: 'wodurch + Passiv.' }
      ],
      comparisons: [
        { concept: '„weil“ oder „da“?', explanation: 'Beide nennen den Grund. Steht der Grund vorn, klingt „da“ besser: Da jeder ein Handy hat, …' },
        { concept: '„inzwischen“ oder „früher“?', explanation: '„früher“ zeigt auf die Vergangenheit, „inzwischen“ auf die Zeit bis jetzt.' },
        { concept: 'Aktiv oder Passiv?', explanation: 'Bei der Ersetzung nimmst du das Passiv: Die Karte wurde durch das Handy ersetzt.' },
        { concept: '„während“ oder „aber“?', explanation: '„während“ stellt zwei Zeiten gegenüber und schickt das Verb ans Ende. „aber“ ändert nichts.' }
      ],
      quickSummary: [
        'Drei Schritte: früher — heute — Grund.',
        'Vergangenheit im Präteritum, Gegenwart im Präsens.',
        'Nach „Früher“ und „Heute“ kommt sofort das Verb.',
        '„im Gegensatz zu“ steht mit dem Dativ.',
        'Die Ersetzung steht im Passiv mit „durch“.',
        '„inzwischen“ und „mittlerweile“ sind austauschbar.',
        'Nach „während“ steht das Verb am Ende.',
        'Nenne immer auch den Grund.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche drei Schritte brauchst du für den Vergleich?', answer: 'früher — heute — Grund', explanation: 'So ist deine Antwort vollständig.' },
        { question: 'Welche Zeitform nimmst du für „früher“?', answer: 'Das Präteritum.', explanation: 'man hatte, man brauchte, man musste.' },
        { question: 'Was kommt nach „Früher“ auf Position 1?', answer: 'Das Verb.', explanation: 'Früher hatte man kein Handy.' },
        { question: 'Welchen Fall verlangt „im Gegensatz zu“?', answer: 'Den Dativ.', explanation: 'im Gegensatz zu früher.' },
        { question: 'Wie sagst du, dass A durch B ersetzt wurde?', answer: 'A wurde durch B ersetzt.', explanation: 'Passiv mit „durch“ plus Akkusativ.' },
        { question: 'Was bedeutet „überflüssig werden“?', answer: 'Man braucht es nicht mehr.', explanation: 'Inzwischen ist das überflüssig geworden.' },
        { question: 'Wo steht das Verb nach „während“?', answer: 'Am Ende.', explanation: '„während“ leitet einen Nebensatz ein.' },
        { question: 'Was bedeutet „inzwischen“?', answer: 'In der Zeit bis jetzt.', explanation: '„mittlerweile“ heißt dasselbe.' },
        { question: 'Wie beantwortest du „Wozu hat man das gebraucht?“', answer: 'Man hat es benutzt, um … zu …', explanation: 'Ein Infinitivsatz mit „um … zu“.' },
        { question: 'Was fehlt, wenn du nur den Unterschied nennst?', answer: 'Der Grund.', explanation: 'Hänge „weil“ oder „da“ an.' }
      ],
      fillInTheBlank: [
        { sentence: '___ hatte man keine Navigation im Auto. (Vergangenheit)', answer: 'Früher', explanation: 'Danach kommt sofort das Verb.' },
        { sentence: 'Früher ___ man eine Straßenkarte. (brauchen, Präteritum)', answer: 'brauchte', explanation: 'Für „früher“ nimmst du das Präteritum.' },
        { sentence: 'Im Gegensatz ___ früher kann man heute alles online machen.', answer: 'zu', explanation: '„im Gegensatz zu“ plus Dativ.' },
        { sentence: 'Die Karte wurde ___ das Handy ersetzt.', answer: 'durch', explanation: '„durch“ plus Akkusativ.' },
        { sentence: '___ ist die gedruckte Karte überflüssig geworden. (bis jetzt)', answer: 'Inzwischen', explanation: 'Position 1, dann das Verb.' },
        { sentence: '___ fast jeder ein Handy hat, braucht man keine Telefonzelle. (Grund vorn)', answer: 'Da', explanation: '„da“ klingt vorn besser als „weil“.' },
        { sentence: '___ man früher Briefe schrieb, schickt man heute Nachrichten.', answer: 'Während', explanation: 'Nach „während“ steht das Verb am Ende.' },
        { sentence: 'Noch vor zwanzig Jahren ___ das undenkbar. (sein, Präteritum)', answer: 'war', explanation: 'Zeitangabe auf Position 1.' },
        { sentence: 'Heutzutage ist es selbstverständlich, ___ man online bezahlt.', answer: 'dass', explanation: 'Ein dass-Satz nach dem festen Ausdruck.' },
        { sentence: 'Man hat es benutzt, ___ den Weg zu finden.', answer: 'um', explanation: '„um … zu“ nennt den Zweck.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „Früher“ ist richtig?', options: ['Früher man hatte kein Handy.', 'Früher hatte man kein Handy.', 'Früher kein Handy man hatte.'], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welche Zeitform passt zu „früher“?', options: ['Präsens', 'Präteritum', 'Futur'], correctIndex: 1, explanation: 'man hatte, man brauchte.' },
        { question: 'Welcher Satz mit „ersetzen“ ist richtig?', options: ['Es wurde ersetzt von einem Handy.', 'Es wurde durch ein Handy ersetzt.', 'Es wurde mit einem Handy ersetzt.'], correctIndex: 1, explanation: '„durch“ plus Akkusativ.' },
        { question: 'Welcher Satz mit „Im Gegensatz zu früher“ ist richtig?', options: [
            'Im Gegensatz zu früher man kann heute alles online machen.',
            'Im Gegensatz zu früher kann man heute alles online machen.',
            'Im Gegensatz zu früher alles online man machen kann.'
          ], correctIndex: 1, explanation: 'Der Ausdruck besetzt Position 1.' },
        { question: 'Welcher Satz mit „während“ ist richtig?', options: [
            'Während man früher Briefe schrieb, heute man schickt Nachrichten.',
            'Während man früher Briefe schrieb, schickt man heute Nachrichten.',
            'Während man früher schrieb Briefe, schickt man heute Nachrichten.'
          ], correctIndex: 1, explanation: 'Nach dem Nebensatz kommt das Verb.' },
        { question: 'Was bedeutet „überflüssig“?', options: ['sehr wichtig', 'nicht mehr nötig', 'sehr teuer'], correctIndex: 1, explanation: 'Man braucht es nicht mehr.' },
        { question: 'Welches Wort heißt dasselbe wie „inzwischen“?', options: ['mittlerweile', 'damals', 'demnächst'], correctIndex: 0, explanation: 'Beide meinen die Zeit bis jetzt.' },
        { question: 'Wie beantwortest du „Wozu hat man das gebraucht?“', options: [
            'Weil man den Weg gesucht hat.',
            'Man hat es benutzt, um den Weg zu finden.',
            'Man hat den Weg gefunden.'
          ], correctIndex: 1, explanation: '„Wozu“ fragt nach dem Zweck.' },
        { question: 'Welcher Satz nennt auch den Grund?', options: [
            'Heute gibt es kaum noch Karten.',
            'Heute gibt es kaum noch Karten, weil jeder ein Handy hat.',
            'Karten gab es früher.'
          ], correctIndex: 1, explanation: 'Der Grund bringt die Punkte.' },
        { question: 'Welches Wort passt vorn am besten als Grund?', options: ['da', 'denn', 'aber'], correctIndex: 0, explanation: 'Da jeder ein Handy hat, …' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Man hatte kein Handy. (mit „Früher“ am Anfang)', correctAnswer: 'Früher hatte man kein Handy.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Sag: Es gibt keine Telefonzellen. Der Grund: Jeder hat ein Handy.', correctAnswer: 'Es gibt keine Telefonzellen, weil jeder ein Handy hat.', explanation: 'Gegenwart plus Grund.' },
        { prompt: 'Sag im Passiv: Das Handy hat die Telefonzelle ersetzt.', correctAnswer: 'Die Telefonzelle wurde durch das Handy ersetzt.', explanation: '„durch“ plus Akkusativ.' },
        { prompt: 'Sag: Die gedruckte Karte braucht man nicht mehr. (mit „überflüssig“)', correctAnswer: 'Inzwischen ist die gedruckte Karte überflüssig geworden.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Stell gegenüber: Früher schrieb man Briefe. Heute schickt man Nachrichten. (mit „während“)', correctAnswer: 'Während man früher Briefe schrieb, schickt man heute Nachrichten.', explanation: 'Nach dem Nebensatz kommt das Verb.' },
        { prompt: 'Antworte auf „Wozu hat man das gebraucht?“ — den Weg finden.', correctAnswer: 'Man hat es benutzt, um den Weg zu finden.', explanation: '„um … zu“ nennt den Zweck.' },
        { prompt: 'Sag den Unterschied: Alles geht viel schneller.', correctAnswer: 'Der größte Unterschied ist, dass alles viel schneller geht.', explanation: 'Nach „dass“ steht das Verb am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Der Dreischritt', back: 'früher — heute — Grund' },
      { front: 'Zeitform für „früher“', back: 'Präteritum: man hatte, man brauchte' },
      { front: 'Gegensatz-Anfang', back: 'Im Gegensatz zu früher kann man heute …' },
      { front: 'Ersetzung', back: 'A wurde durch B ersetzt. (Passiv + durch)' },
      { front: 'überflüssig werden', back: 'Man braucht es nicht mehr.' },
      { front: 'inzwischen / mittlerweile', back: 'in der Zeit bis jetzt' },
      { front: 'Zwei Zeiten gegenüberstellen', back: 'Während man früher …, macht man heute …' },
      { front: 'Grund vorn', back: 'Da fast jeder … hat, braucht man … nicht mehr.' },
      { front: 'Wozu hat man das gebraucht?', back: 'Man hat es benutzt, um … zu …' },
      { front: 'Guter Schlusssatz', back: 'Der größte Unterschied ist, dass …' }
    ],
    relatedTopics: ['b1-perfekt-vs-praeteritum', 'b1-passive-present-praeteritum', 'b1-frames-describe-and-guess', 'b1-frames-pros-and-cons']
  }),

  createB1Topic({
    id: 'b1-frames-describe-and-guess',
    category: 'Satzbausteine',
    title: 'Bilder beschreiben und vermuten',
    shortDescription: 'Sätze, mit denen du ein Bild beschreibst und Vermutungen äußerst.',
    whyItMatters: 'Ein Bild beschreiben ist eine feste Aufgabe in der B1-Prüfung. Mit diesen Anfängen kommst du sofort ins Sprechen.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-konjunktiv-ii-polite', 'b1-reported-speech-dass'],
    tags: ['Redemittel', 'Satzbausteine', 'Bildbeschreibung', 'speaking'],
    lesson: {
      overview: 'Hier bekommst du Satzanfänge, um ein Bild zu beschreiben und zu sagen, was du vermutest.',
      coreRule: 'Beschreibe zuerst, was du wirklich siehst. Erst danach sagst du, was du vermutest.',
      detailedExplanation: [
        'Trenne immer zwei Dinge: Was siehst du sicher? Was vermutest du nur?',
        'Für das Sichere nimmst du das Präsens: Auf dem Bild sieht man …',
        'Für die Vermutung brauchst du besondere Wörter: vielleicht, vermutlich, wahrscheinlich.',
        'Oder du nimmst ein Modalverb: Das könnte … sein. Das dürfte … sein.',
        '„könnte“ ist Konjunktiv II und klingt vorsichtig — genau richtig für eine Vermutung.',
        'Für den Ort im Bild gibt es feste Ausdrücke: im Vordergrund, im Hintergrund, in der Mitte.',
        'Diese Ausdrücke stehen oft auf Position 1: Im Vordergrund sieht man einen Mann.',
        'Nach Position 1 kommt sofort das Verb — das ist hier der häufigste Fehler.',
        'Für links und rechts nimmst du: links / rechts / oben / unten.',
        '„sich befinden“ ist ein nützliches Verb: Links befindet sich ein Fenster.',
        'Für eine Person beschreibst du Alter, Kleidung und Stimmung.',
        'Bei der Stimmung hilft „aussehen“: Sie sieht müde aus.',
        'Noch vorsichtiger geht es mit „wirken“: Er wirkt nervös.',
        'Für eine starke Vermutung nimmst du: Es handelt sich wahrscheinlich um …',
        '„es handelt sich um“ steht immer mit dem Akkusativ.',
        'Für einen Vergleich hilft: Das erinnert mich an …  (auch Akkusativ)',
        'Sag am Ende, was das Bild bei dir auslöst: Das Bild gefällt mir, weil …',
        'Ein guter Aufbau: Überblick — Details — Vermutung — eigene Meinung.',
        'Rede lieber langsam und in kurzen Sätzen als schnell und falsch.',
        'Wenn dir ein Wort fehlt, umschreibe es: Das ist so ein Ding, mit dem man …'
      ],
      structurePatterns: [
        'Auf dem Bild sieht man …',
        'Im Vordergrund steht/sitzt …',
        'Im Hintergrund erkennt man …',
        'Links/rechts befindet sich …',
        'In der Mitte des Bildes ist …',
        'Es handelt sich wahrscheinlich um …',
        'Das könnte … sein.',
        'Vermutlich ist das …',
        'Ich vermute, dass …',
        'Es sieht so aus, als ob …',
        'Die Person wirkt …',
        'Sie sieht … aus.',
        'Das erinnert mich an …',
        'Vielleicht handelt es sich um …',
        'Ich bin mir nicht sicher, aber …',
        'Das Bild gefällt mir, weil …'
      ],
      memoryTips: [
        'Erst beschreiben, dann vermuten.',
        '„könnte“ ist die höflichste Vermutung.',
        'Im Vordergrund / Im Hintergrund → Position 1 → danach das Verb.',
        '„es handelt sich um“ steht mit dem Akkusativ.',
        '„wirken“ klingt vorsichtiger als „sein“.'
      ],
      commonMistakes: [
        { mistake: '„Im Vordergrund ein Mann steht“ sagen.', whyWrong: 'Nach Position 1 kommt sofort das Verb.', correctForm: 'Im Vordergrund steht ein Mann.' },
        { mistake: '„Es handelt sich um einem Mann“ sagen.', whyWrong: '„es handelt sich um“ steht mit dem Akkusativ.', correctForm: 'Es handelt sich um einen Mann.' },
        { mistake: '„Ich vermute, dass er ist müde“ sagen.', whyWrong: 'Nach „dass“ steht das Verb am Ende.', correctForm: 'Ich vermute, dass er müde ist.' },
        { mistake: 'Vermutung wie eine Tatsache sagen.', whyWrong: 'Du weißt es nicht sicher — sag das auch.', correctForm: 'Das könnte ein Lehrer sein.' },
        { mistake: '„Sie sieht müde“ sagen.', whyWrong: 'Zu „aussehen“ gehört das „aus“ am Ende.', correctForm: 'Sie sieht müde aus.' },
        { mistake: '„Das erinnert mich an meiner Schule“ sagen.', whyWrong: '„erinnern an“ steht mit dem Akkusativ.', correctForm: 'Das erinnert mich an meine Schule.' }
      ],
      examples: [
        { german: 'Auf dem Bild sieht man eine Familie beim Frühstück.', english: 'Der Überblick kommt immer zuerst.', breakdown: 'Standardanfang.' },
        { german: 'Im Vordergrund sitzt ein älterer Mann mit einer Zeitung.', english: 'Position 1, danach sofort das Verb.', breakdown: 'Im Vordergrund + Verb.' },
        { german: 'Im Hintergrund erkennt man eine große Küche.', english: '„erkennen“ passt, wenn etwas undeutlich ist.', breakdown: 'Im Hintergrund + Verb.' },
        { german: 'Links befindet sich ein Fenster.', english: '„sich befinden“ ist neutral und sehr nützlich.', breakdown: 'reflexives Verb.' },
        { german: 'Es handelt sich wahrscheinlich um eine Schule.', english: 'Eine starke, aber vorsichtige Vermutung.', breakdown: 'um + Akkusativ.' },
        { german: 'Das könnte eine Bibliothek sein.', english: '„könnte“ ist Konjunktiv II — sehr vorsichtig.', breakdown: 'Modalverb + Infinitiv am Ende.' },
        { german: 'Vermutlich sind die Personen Kollegen.', english: '„vermutlich“ besetzt Position 1.', breakdown: 'Position 1 + Verb.' },
        { german: 'Ich vermute, dass die Frau auf jemanden wartet.', english: 'Nach „dass“ steht das Verb am Ende.', breakdown: 'dass-Satz.' },
        { german: 'Es sieht so aus, als ob es gleich regnet.', english: 'Für einen Eindruck, den du nicht belegen kannst.', breakdown: 'als ob + Verb am Ende.' },
        { german: 'Der Mann wirkt ziemlich gestresst.', english: '„wirken“ klingt vorsichtiger als „ist“.', breakdown: 'wirken + Adjektiv.' },
        { german: 'Die Frau sieht sehr zufrieden aus.', english: '„aussehen“ ist trennbar — „aus“ steht am Ende.', breakdown: 'trennbares Verb.' },
        { german: 'Das erinnert mich an meine eigene Schulzeit.', english: '„erinnern an“ steht mit dem Akkusativ.', breakdown: 'an + Akkusativ.' },
        { german: 'In der Mitte des Bildes steht ein großer Tisch.', english: 'Nach „in der Mitte“ folgt ein Genitiv.', breakdown: 'Ortsangabe + Genitiv.' },
        { german: 'Ich bin mir nicht sicher, aber es könnte ein Bahnhof sein.', english: 'So sagst du ehrlich, dass du rätst.', breakdown: 'Unsicherheit + Vermutung.' },
        { german: 'Das Bild gefällt mir, weil es sehr freundlich wirkt.', english: 'Ein guter Schluss mit eigener Meinung.', breakdown: 'Meinung + weil-Satz.' },
        { german: 'Vielleicht handelt es sich um einen Markt.', english: '„vielleicht“ ist die einfachste Vermutung.', breakdown: 'vielleicht + Verb.' },
        { german: 'Rechts im Bild sieht man mehrere Fahrräder.', english: 'Auch eine Ortsangabe kann Position 1 sein.', breakdown: 'Ortsangabe + Verb.' },
        { german: 'Das ist so ein Ding, mit dem man Kaffee macht.', english: 'Wenn dir das Wort fehlt, umschreibe es.', breakdown: 'Relativsatz mit Präposition.' }
      ],
      comparisons: [
        { concept: 'Sicher oder Vermutung?', explanation: 'Auf dem Bild sieht man … ist sicher. Das könnte … sein ist eine Vermutung.' },
        { concept: '„sein“ oder „wirken“?', explanation: '„Er ist nervös“ ist eine Behauptung. „Er wirkt nervös“ ist ein Eindruck — sicherer für dich.' },
        { concept: '„könnte“ oder „muss“?', explanation: '„könnte“ ist vorsichtig, „muss“ wäre sehr sicher: Das muss ein Lehrer sein.' },
        { concept: '„sehen“ oder „erkennen“?', explanation: '„sehen“ für Deutliches, „erkennen“ für Kleines oder Undeutliches im Hintergrund.' }
      ],
      quickSummary: [
        'Erst beschreiben, dann vermuten.',
        'Sicheres im Präsens: Auf dem Bild sieht man …',
        'Vermutung mit vielleicht, vermutlich, könnte.',
        'Ortsangaben auf Position 1 → danach das Verb.',
        '„es handelt sich um“ steht mit dem Akkusativ.',
        '„aussehen“ ist trennbar: Sie sieht müde aus.',
        '„wirken“ klingt vorsichtiger als „sein“.',
        'Schließe mit deiner eigenen Meinung.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was machst du zuerst: beschreiben oder vermuten?', answer: 'Beschreiben.', explanation: 'Erst das Sichere, dann die Vermutung.' },
        { question: 'Wie lautet der Standardanfang?', answer: 'Auf dem Bild sieht man …', explanation: 'Damit kommst du immer ins Sprechen.' },
        { question: 'Welches Modalverb ist die vorsichtigste Vermutung?', answer: 'könnte', explanation: 'Das ist Konjunktiv II.' },
        { question: 'Was kommt nach „Im Vordergrund“?', answer: 'Das Verb.', explanation: 'Im Vordergrund steht ein Mann.' },
        { question: 'Welchen Fall verlangt „es handelt sich um“?', answer: 'Den Akkusativ.', explanation: 'Es handelt sich um einen Mann.' },
        { question: 'Ist „aussehen“ trennbar?', answer: 'Ja.', explanation: 'Sie sieht müde aus.' },
        { question: 'Was klingt vorsichtiger als „ist“?', answer: 'wirkt', explanation: 'Er wirkt nervös.' },
        { question: 'Welchen Fall verlangt „erinnern an“?', answer: 'Den Akkusativ.', explanation: 'Das erinnert mich an meine Schule.' },
        { question: 'Was machst du, wenn dir ein Wort fehlt?', answer: 'Umschreiben.', explanation: 'Das ist so ein Ding, mit dem man …' },
        { question: 'Wie schließt du die Beschreibung gut ab?', answer: 'Mit der eigenen Meinung und einem Grund.', explanation: 'Das Bild gefällt mir, weil …' }
      ],
      fillInTheBlank: [
        { sentence: 'Auf dem Bild ___ man eine Familie. (sehen)', answer: 'sieht', explanation: 'Der Standardanfang im Präsens.' },
        { sentence: 'Im Vordergrund ___ ein älterer Mann. (sitzen)', answer: 'sitzt', explanation: 'Position 1, dann das Verb.' },
        { sentence: 'Links ___ sich ein Fenster. (befinden)', answer: 'befindet', explanation: '„sich befinden“ ist reflexiv.' },
        { sentence: 'Es handelt sich wahrscheinlich ___ eine Schule.', answer: 'um', explanation: '„um“ plus Akkusativ.' },
        { sentence: 'Das ___ eine Bibliothek sein. (können, Konjunktiv II)', answer: 'könnte', explanation: 'Die vorsichtigste Vermutung.' },
        { sentence: 'Ich vermute, ___ die Frau wartet.', answer: 'dass', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { sentence: 'Die Frau sieht sehr zufrieden ___.', answer: 'aus', explanation: '„aussehen“ ist trennbar.' },
        { sentence: 'Der Mann ___ ziemlich gestresst. (wirken)', answer: 'wirkt', explanation: 'Vorsichtiger als „ist“.' },
        { sentence: 'Das erinnert mich ___ meine Schulzeit.', answer: 'an', explanation: '„erinnern an“ plus Akkusativ.' },
        { sentence: 'Es sieht so aus, ___ ob es gleich regnet.', answer: 'als', explanation: '„als ob“ plus Verb am Ende.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „Im Vordergrund“ ist richtig?', options: ['Im Vordergrund ein Mann steht.', 'Im Vordergrund steht ein Mann.', 'Im Vordergrund er steht.'], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welcher Ausdruck ist eine Vermutung?', options: ['Auf dem Bild sieht man …', 'Das könnte … sein.', 'Links befindet sich …'], correctIndex: 1, explanation: '„könnte“ zeigt Unsicherheit.' },
        { question: 'Welchen Fall verlangt „es handelt sich um“?', options: ['Dativ', 'Akkusativ', 'Genitiv'], correctIndex: 1, explanation: 'Es handelt sich um einen Mann.' },
        { question: 'Welcher Satz mit „aussehen“ ist richtig?', options: ['Sie sieht müde.', 'Sie sieht müde aus.', 'Sie aussieht müde.'], correctIndex: 1, explanation: '„aus“ steht am Ende.' },
        { question: 'Welches Verb klingt am vorsichtigsten?', options: ['ist', 'wirkt', 'muss sein'], correctIndex: 1, explanation: '„wirken“ beschreibt nur den Eindruck.' },
        { question: 'Welcher Satz mit „dass“ ist richtig?', options: [
            'Ich vermute, dass er ist müde.',
            'Ich vermute, dass er müde ist.',
            'Ich vermute, dass ist er müde.'
          ], correctIndex: 1, explanation: 'Das Verb steht am Ende.' },
        { question: 'Welches Verb passt für etwas Undeutliches im Hintergrund?', options: ['sehen', 'erkennen', 'schauen'], correctIndex: 1, explanation: 'Im Hintergrund erkennt man …' },
        { question: 'Welcher Satz mit „erinnern“ ist richtig?', options: [
            'Das erinnert mich an meiner Schule.',
            'Das erinnert mich an meine Schule.',
            'Das erinnert mir an meine Schule.'
          ], correctIndex: 1, explanation: '„erinnern an“ plus Akkusativ.' },
        { question: 'Was machst du, wenn dir ein Wort fehlt?', options: [
            'aufhören zu sprechen',
            'das Wort umschreiben',
            'Englisch benutzen'
          ], correctIndex: 1, explanation: 'Das ist so ein Ding, mit dem man …' },
        { question: 'Wie ist der gute Aufbau?', options: [
            'Vermutung — Überblick — Details',
            'Überblick — Details — Vermutung — Meinung',
            'Meinung — Vermutung — Überblick'
          ], correctIndex: 1, explanation: 'So kann der Zuhörer folgen.' }
      ],
      sentenceBuild: [
        { prompt: 'Beginne die Beschreibung: eine Familie beim Frühstück.', correctAnswer: 'Auf dem Bild sieht man eine Familie beim Frühstück.', explanation: 'Der Standardanfang.' },
        { prompt: 'Sag: Ein Mann sitzt vorn im Bild. (mit „Im Vordergrund“)', correctAnswer: 'Im Vordergrund sitzt ein Mann.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Äußere eine Vermutung: Das ist eine Schule. (mit „könnte“)', correctAnswer: 'Das könnte eine Schule sein.', explanation: 'Der Infinitiv steht am Ende.' },
        { prompt: 'Sag es vorsichtig: Der Mann ist gestresst. (mit „wirken“)', correctAnswer: 'Der Mann wirkt gestresst.', explanation: 'Nur ein Eindruck.' },
        { prompt: 'Sag: Die Frau macht einen zufriedenen Eindruck. (mit „aussehen“)', correctAnswer: 'Die Frau sieht zufrieden aus.', explanation: '„aus“ steht am Ende.' },
        { prompt: 'Sag deine Vermutung mit „ich vermute, dass“: Die Frau wartet.', correctAnswer: 'Ich vermute, dass die Frau wartet.', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Schließe ab: Das Bild gefällt dir, es wirkt freundlich.', correctAnswer: 'Das Bild gefällt mir, weil es freundlich wirkt.', explanation: 'Meinung plus Grund.' }
      ]
    },
    reviewCards: [
      { front: 'Standardanfang', back: 'Auf dem Bild sieht man …' },
      { front: 'Vorn / hinten', back: 'Im Vordergrund … / Im Hintergrund …' },
      { front: 'Ort neutral', back: 'Links befindet sich …' },
      { front: 'Starke Vermutung', back: 'Es handelt sich wahrscheinlich um … (Akkusativ)' },
      { front: 'Vorsichtige Vermutung', back: 'Das könnte … sein.' },
      { front: 'Eindruck statt Behauptung', back: 'Er wirkt nervös.' },
      { front: 'aussehen', back: 'trennbar: Sie sieht müde aus.' },
      { front: 'erinnern an', back: 'plus Akkusativ: Das erinnert mich an meine Schule.' },
      { front: 'Wort vergessen?', back: 'Das ist so ein Ding, mit dem man …' },
      { front: 'Der Aufbau', back: 'Überblick — Details — Vermutung — Meinung' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-frames-then-and-now', 'b1-relative-pronouns-overview', 'b1-frames-agree-and-plan']
  }),

  createB1Topic({
    id: 'b1-frames-agree-and-plan',
    category: 'Satzbausteine',
    title: 'Gemeinsam planen und sich einigen',
    shortDescription: 'Sätze für den Prüfungsteil, in dem ihr zu zweit etwas plant.',
    whyItMatters: 'Im ersten Teil der mündlichen B1-Prüfung plant ihr gemeinsam etwas. Ohne feste Sätze bleibt das Gespräch stehen.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-konjunktiv-ii-polite', 'b1-everyday-advice'],
    tags: ['Redemittel', 'Satzbausteine', 'Planen', 'speaking'],
    lesson: {
      overview: 'Hier bekommst du Sätze, um Vorschläge zu machen, zu reagieren und euch am Ende zu einigen.',
      coreRule: 'Mach einen Vorschlag, warte auf die Reaktion, und einigt euch am Schluss auf eine Lösung.',
      detailedExplanation: [
        'In diesem Prüfungsteil plant ihr zu zweit etwas: ein Fest, einen Ausflug, ein Geschenk.',
        'Bewertet wird nicht die Idee, sondern ob ihr miteinander sprecht.',
        'Ein Gespräch hat drei Teile: Vorschlag, Reaktion, Einigung.',
        'Für den Vorschlag helfen Fragen: Wie wäre es, wenn wir …? Sollen wir vielleicht …?',
        'Eine Frage ist besser als ein Befehl, weil die andere Person antworten muss.',
        'Nach „Wie wäre es, wenn“ steht das Verb am Ende — es ist ein Nebensatz.',
        'Mit „Was hältst du davon, … zu …?“ fragst du nach der Meinung.',
        'Diese Wendung braucht einen Infinitiv mit „zu“: Was hältst du davon, ins Kino zu gehen?',
        'Der Konjunktiv II macht jeden Vorschlag weicher: Wir könnten auch …',
        'Reagiere immer, bevor du deinen eigenen Vorschlag machst.',
        'Positiv reagieren: Das ist eine gute Idee. Einverstanden. Das finde ich gut.',
        'Vorsichtig widersprechen: Das ist eine gute Idee, aber …',
        'Erst loben, dann einwenden — so bleibt das Gespräch freundlich.',
        'Für einen anderen Wunsch: Mir wäre es lieber, wenn …',
        'Auch hier steht das Verb am Ende, denn „wenn“ leitet einen Nebensatz ein.',
        'Frag die andere Person aktiv: Was meinst du? Hast du eine bessere Idee?',
        'Am Ende musst du dich einigen: Dann machen wir das so. Abgemacht.',
        'Halte das Ergebnis fest: Wir treffen uns also am Samstag um drei.',
        'Sprich nicht die ganze Zeit allein — das kostet Punkte.',
        'Drei bis vier feste Sätze reichen für die ganze Prüfung.'
      ],
      structurePatterns: [
        'Wie wäre es, wenn wir …?',
        'Ich schlage vor, dass wir …',
        'Sollen wir vielleicht …?',
        'Was hältst du davon, … zu …?',
        'Wir könnten auch …',
        'Mir wäre es lieber, wenn …',
        'Das ist eine gute Idee, aber …',
        'Da bin ich ganz deiner Meinung.',
        'Einverstanden!',
        'Dann machen wir das so.',
        'Hast du eine bessere Idee?',
        'Was meinst du dazu?',
        'Wann passt es dir am besten?',
        'Ich hätte da noch einen Vorschlag.',
        'Abgemacht — wir treffen uns also …',
        'Sollen wir uns darauf einigen?'
      ],
      memoryTips: [
        'Drei Teile: Vorschlag — Reaktion — Einigung.',
        'Frag lieber, statt zu bestimmen.',
        'Nach „Wie wäre es, wenn“ steht das Verb am Ende.',
        '„Was hältst du davon“ braucht „zu“ plus Infinitiv.',
        'Erst reagieren, dann selbst vorschlagen.'
      ],
      commonMistakes: [
        { mistake: '„Wie wäre es, wenn wir gehen ins Kino?“ sagen.', whyWrong: 'Nach „wenn“ steht das Verb am Ende.', correctForm: 'Wie wäre es, wenn wir ins Kino gehen?' },
        { mistake: '„Was hältst du davon, ins Kino gehen?“ sagen.', whyWrong: 'Die Wendung braucht „zu“ vor dem Infinitiv.', correctForm: 'Was hältst du davon, ins Kino zu gehen?' },
        { mistake: '„Wir machen das so“ als Vorschlag sagen.', whyWrong: 'Das ist eine Ansage, kein Vorschlag.', correctForm: 'Sollen wir das vielleicht so machen?' },
        { mistake: 'Auf den Vorschlag des Partners gar nicht reagieren.', whyWrong: 'Bewertet wird das Gespräch, nicht der Monolog.', correctForm: 'Das ist eine gute Idee, aber …' },
        { mistake: '„Mir wäre lieber, wenn wir gehen früher“ sagen.', whyWrong: 'Auch hier steht das Verb am Ende.', correctForm: 'Mir wäre es lieber, wenn wir früher gehen.' },
        { mistake: 'Ohne Ergebnis aufhören.', whyWrong: 'Am Ende muss eine Einigung stehen.', correctForm: 'Abgemacht, dann treffen wir uns am Samstag.' }
      ],
      examples: [
        { german: 'Wie wäre es, wenn wir am Samstag grillen?', english: 'Ein Vorschlag als Frage — die andere Person muss antworten.', breakdown: 'wenn + Verb am Ende.' },
        { german: 'Ich schlage vor, dass wir zuerst die Getränke kaufen.', english: 'Nach „dass“ steht das Verb am Ende.', breakdown: 'vorschlagen + dass-Satz.' },
        { german: 'Sollen wir vielleicht Ana auch einladen?', english: '„vielleicht“ macht den Vorschlag weicher.', breakdown: 'Ja/Nein-Frage.' },
        { german: 'Was hältst du davon, das Fest im Garten zu machen?', english: 'Die Wendung braucht „zu“ plus Infinitiv.', breakdown: 'davon, … zu …' },
        { german: 'Wir könnten auch etwas später anfangen.', english: 'Der Konjunktiv II klingt nicht bestimmend.', breakdown: 'könnten + Infinitiv.' },
        { german: 'Mir wäre es lieber, wenn wir uns um vier treffen.', english: 'So sagst du höflich, was du lieber möchtest.', breakdown: 'wenn + Verb am Ende.' },
        { german: 'Das ist eine gute Idee, aber der Samstag passt mir schlecht.', english: 'Erst loben, dann einwenden.', breakdown: 'Lob + aber.' },
        { german: 'Da bin ich ganz deiner Meinung.', english: 'Eine kurze, klare Zustimmung.', breakdown: 'feste Wendung.' },
        { german: 'Einverstanden, dann kaufe ich den Kuchen.', english: 'Zustimmung plus eigener Beitrag.', breakdown: 'Einigung.' },
        { german: 'Dann machen wir das so.', english: 'Damit schließt du die Planung ab.', breakdown: 'Ergebnis.' },
        { german: 'Hast du eine bessere Idee?', english: 'So gibst du das Wort weiter.', breakdown: 'Frage an den Partner.' },
        { german: 'Was meinst du dazu?', english: 'Der kürzeste Weg, den Partner einzubeziehen.', breakdown: 'Frage an den Partner.' },
        { german: 'Wann passt es dir am besten?', english: 'Eine Frage nach dem Termin.', breakdown: 'passen + Dativ.' },
        { german: 'Ich hätte da noch einen Vorschlag.', english: 'So bringst du eine weitere Idee ein.', breakdown: 'Konjunktiv II von haben.' },
        { german: 'Abgemacht — wir treffen uns also am Samstag um drei.', english: 'Das Ergebnis noch einmal festhalten.', breakdown: 'Zusammenfassung.' },
        { german: 'Sollen wir uns darauf einigen?', english: '„sich einigen auf“ steht mit dem Akkusativ.', breakdown: 'reflexiv + Präposition.' },
        { german: 'Gut, dann übernehme ich die Musik.', english: 'Aufgaben verteilen gehört zur Planung.', breakdown: 'Position 1 + Verb.' },
        { german: 'Passt dir der Sonntag besser?', english: 'Eine Alternative als Frage anbieten.', breakdown: 'Ja/Nein-Frage.' }
      ],
      comparisons: [
        { concept: 'Frage oder Aussage?', explanation: '„Sollen wir …?“ lädt zum Antworten ein. „Wir machen das“ beendet das Gespräch.' },
        { concept: '„Ich schlage vor, dass“ oder „Wie wäre es, wenn“?', explanation: 'Beide sind gut. „Wie wäre es, wenn“ klingt lockerer, „Ich schlage vor“ etwas formeller.' },
        { concept: 'Zustimmen oder widersprechen?', explanation: 'Zustimmen: Einverstanden. Widersprechen: Das ist eine gute Idee, aber …' },
        { concept: 'Mit oder ohne Ergebnis?', explanation: 'Ohne „Abgemacht“ fehlt der Prüfung das Ende. Halte das Ergebnis immer fest.' }
      ],
      quickSummary: [
        'Drei Teile: Vorschlag — Reaktion — Einigung.',
        'Mach Vorschläge als Frage.',
        'Nach „wenn“ und „dass“ steht das Verb am Ende.',
        '„Was hältst du davon“ braucht „zu“ plus Infinitiv.',
        'Der Konjunktiv II macht Vorschläge weicher.',
        'Reagiere, bevor du selbst vorschlägst.',
        'Erst loben, dann einwenden.',
        'Halte am Ende das Ergebnis fest.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche drei Teile hat das Gespräch?', answer: 'Vorschlag, Reaktion, Einigung.', explanation: 'So ist die Aufgabe vollständig.' },
        { question: 'Warum ist eine Frage besser als eine Aussage?', answer: 'Die andere Person muss antworten.', explanation: 'Bewertet wird das Gespräch.' },
        { question: 'Wo steht das Verb nach „Wie wäre es, wenn“?', answer: 'Am Ende.', explanation: '„wenn“ leitet einen Nebensatz ein.' },
        { question: 'Was braucht „Was hältst du davon“?', answer: '„zu“ plus Infinitiv.', explanation: '… davon, ins Kino zu gehen?' },
        { question: 'Wie machst du einen Vorschlag weicher?', answer: 'Mit dem Konjunktiv II.', explanation: 'Wir könnten auch …' },
        { question: 'Wie widersprichst du freundlich?', answer: 'Das ist eine gute Idee, aber …', explanation: 'Erst loben, dann einwenden.' },
        { question: 'Wie gibst du das Wort weiter?', answer: 'Was meinst du dazu?', explanation: 'Auch: Hast du eine bessere Idee?' },
        { question: 'Wie schließt du die Planung ab?', answer: 'Dann machen wir das so.', explanation: 'Auch: Abgemacht.' },
        { question: 'Welchen Fall verlangt „sich einigen auf“?', answer: 'Den Akkusativ.', explanation: 'Sollen wir uns darauf einigen?' },
        { question: 'Was kostet in der Prüfung Punkte?', answer: 'Die ganze Zeit allein sprechen.', explanation: 'Beziehe deinen Partner ein.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wie wäre es, ___ wir am Samstag grillen?', answer: 'wenn', explanation: 'Danach steht das Verb am Ende.' },
        { sentence: 'Ich schlage vor, ___ wir die Getränke kaufen.', answer: 'dass', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { sentence: '___ wir vielleicht Ana auch einladen? (Vorschlag als Frage)', answer: 'Sollen', explanation: '„vielleicht“ macht es weicher.' },
        { sentence: 'Was hältst du davon, das Fest im Garten ___ machen?', answer: 'zu', explanation: 'Die Wendung braucht „zu“.' },
        { sentence: 'Wir ___ auch etwas später anfangen. (können, Konjunktiv II)', answer: 'könnten', explanation: 'Der Konjunktiv II klingt weicher.' },
        { sentence: 'Mir ___ es lieber, wenn wir uns um vier treffen. (sein, Konjunktiv II)', answer: 'wäre', explanation: 'Höflich den eigenen Wunsch nennen.' },
        { sentence: 'Da bin ich ganz ___ Meinung. (du)', answer: 'deiner', explanation: 'Die Wendung steht im Genitiv.' },
        { sentence: 'Wann ___ es dir am besten? (passen)', answer: 'passt', explanation: '„passen“ steht mit dem Dativ.' },
        { sentence: 'Sollen wir uns ___ einigen? (auf diese Sache)', answer: 'darauf', explanation: 'da + r + auf.' },
        { sentence: '___ — wir treffen uns also am Samstag. (Einigung)', answer: 'Abgemacht', explanation: 'Damit hältst du das Ergebnis fest.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist ein guter Vorschlag?', options: ['Wir machen das so.', 'Sollen wir das vielleicht so machen?', 'Das musst du machen.'], correctIndex: 1, explanation: 'Eine Frage lädt zum Antworten ein.' },
        { question: 'Welcher Satz mit „Wie wäre es, wenn“ ist richtig?', options: [
            'Wie wäre es, wenn wir gehen ins Kino?',
            'Wie wäre es, wenn wir ins Kino gehen?',
            'Wie wäre es, wenn gehen wir ins Kino?'
          ], correctIndex: 1, explanation: 'Das Verb steht am Ende.' },
        { question: 'Welcher Satz mit „Was hältst du davon“ ist richtig?', options: [
            'Was hältst du davon, ins Kino gehen?',
            'Was hältst du davon, ins Kino zu gehen?',
            'Was hältst du davon, zu ins Kino gehen?'
          ], correctIndex: 1, explanation: '„zu“ steht vor dem Infinitiv am Ende.' },
        { question: 'Wie machst du einen Vorschlag weicher?', options: ['mit dem Imperativ', 'mit dem Konjunktiv II', 'mit dem Perfekt'], correctIndex: 1, explanation: 'Wir könnten auch …' },
        { question: 'Wie widersprichst du am freundlichsten?', options: [
            'Nein, das ist schlecht.',
            'Das ist eine gute Idee, aber der Samstag passt mir schlecht.',
            'Das geht nicht.'
          ], correctIndex: 1, explanation: 'Erst loben, dann einwenden.' },
        { question: 'Was gehört ans Ende des Gesprächs?', options: ['ein neuer Vorschlag', 'eine Einigung', 'eine Frage'], correctIndex: 1, explanation: 'Dann machen wir das so.' },
        { question: 'Welchen Fall verlangt „sich einigen auf“?', options: ['Dativ', 'Akkusativ', 'Genitiv'], correctIndex: 1, explanation: 'Sollen wir uns darauf einigen?' },
        { question: 'Was kostet in der Prüfung Punkte?', options: [
            'den Partner fragen',
            'die ganze Zeit allein sprechen',
            'das Ergebnis festhalten'
          ], correctIndex: 1, explanation: 'Bewertet wird das Gespräch.' },
        { question: 'Welcher Satz mit „passen“ ist richtig?', options: ['Wann passt es dich?', 'Wann passt es dir?', 'Wann passt du es?'], correctIndex: 1, explanation: '„passen“ steht mit dem Dativ.' },
        { question: 'Was machst du, bevor du selbst vorschlägst?', options: ['reagieren', 'schweigen', 'wiederholen'], correctIndex: 0, explanation: 'Erst auf den Partner eingehen.' }
      ],
      sentenceBuild: [
        { prompt: 'Mach einen Vorschlag: am Samstag grillen. (mit „Wie wäre es, wenn“)', correctAnswer: 'Wie wäre es, wenn wir am Samstag grillen?', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Mach einen Vorschlag: die Getränke kaufen. (mit „Ich schlage vor, dass“)', correctAnswer: 'Ich schlage vor, dass wir die Getränke kaufen.', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { prompt: 'Frag nach der Meinung: das Fest im Garten machen.', correctAnswer: 'Was hältst du davon, das Fest im Garten zu machen?', explanation: '„zu“ plus Infinitiv.' },
        { prompt: 'Sag höflich deinen Wunsch: euch um vier treffen.', correctAnswer: 'Mir wäre es lieber, wenn wir uns um vier treffen.', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Widersprich freundlich: Der Samstag passt dir schlecht.', correctAnswer: 'Gute Idee, aber der Samstag passt mir schlecht.', explanation: 'Erst loben, dann einwenden.' },
        { prompt: 'Schließe ab: Ihr trefft euch am Samstag um drei.', correctAnswer: 'Abgemacht, wir treffen uns am Samstag um drei.', explanation: 'Das Ergebnis festhalten.' },
        { prompt: 'Gib das Wort weiter.', correctAnswer: 'Was meinst du dazu?', explanation: 'So beziehst du den Partner ein.' }
      ]
    },
    reviewCards: [
      { front: 'Die drei Teile', back: 'Vorschlag — Reaktion — Einigung' },
      { front: 'Vorschlag als Frage', back: 'Wie wäre es, wenn wir …? / Sollen wir …?' },
      { front: 'Nach der Meinung fragen', back: 'Was hältst du davon, … zu …?' },
      { front: 'Weicher Vorschlag', back: 'Wir könnten auch …' },
      { front: 'Eigener Wunsch', back: 'Mir wäre es lieber, wenn …' },
      { front: 'Freundlich widersprechen', back: 'Das ist eine gute Idee, aber …' },
      { front: 'Zustimmen', back: 'Einverstanden. / Da bin ich ganz deiner Meinung.' },
      { front: 'Wort weitergeben', back: 'Was meinst du dazu?' },
      { front: 'Abschluss', back: 'Dann machen wir das so. / Abgemacht.' },
      { front: 'Häufiger Fehler', back: 'Nach „wenn“ und „dass“ steht das Verb am Ende.' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-everyday-advice', 'b1-frames-pros-and-cons', 'b1-zu-infinitive-expanded']
  }),

  createB1Topic({
    id: 'b1-frames-pros-and-cons',
    category: 'Satzbausteine',
    title: 'Vor- und Nachteile abwägen',
    shortDescription: 'Sätze, mit denen du beide Seiten nennst und dich am Ende entscheidest.',
    whyItMatters: 'Fast jede B1-Aufgabe fragt nach Vor- und Nachteilen. Wer nur eine Seite nennt, verliert Punkte.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-einerseits-text-flow', 'b1-connectors-addition-limitation'],
    tags: ['Redemittel', 'Satzbausteine', 'Argumentation', 'writing'],
    lesson: {
      overview: 'Hier bekommst du Sätze, um Vorteile und Nachteile zu nennen und daraus einen Schluss zu ziehen.',
      coreRule: 'Nenne einen Vorteil, dann einen Nachteil, und entscheide dich am Ende — mit einem Grund.',
      detailedExplanation: [
        'Diese Aufgabe kommt beim Schreiben und beim Sprechen: Was spricht dafür, was dagegen?',
        'Der Aufbau ist immer gleich: Vorteil — Nachteil — eigene Entscheidung.',
        'Für den Vorteil: Ein Vorteil ist, dass … / Dafür spricht, dass …',
        'Nach „dass“ steht das Verb am Ende.',
        'Für den Nachteil: Ein Nachteil ist, dass … / Dagegen spricht, dass …',
        '„dafür sprechen“ und „dagegen sprechen“ sind feste Wendungen.',
        'Mit „einerseits … andererseits“ stellst du beide Seiten gleich stark dar.',
        'Beide Wörter besetzen Position 1 — danach kommt sofort das Verb.',
        'Mit „zwar … aber“ zeigst du, dass der zweite Punkt schwerer wiegt.',
        'Nach „aber“ bleibt die Wortstellung normal, denn es gehört zu ADUSO.',
        'Für ein zusätzliches Argument: Außerdem … / Hinzu kommt, dass …',
        'Auch diese Ausdrücke stehen auf Position 1.',
        'Für die Einschränkung: Allerdings … / Man muss aber bedenken, dass …',
        'Wenn du abwägst, hilft der Komparativ: Der Vorteil wiegt schwerer als der Nachteil.',
        'Für die Entscheidung: Insgesamt / Alles in allem / Letztlich.',
        'Deine Entscheidung braucht immer einen Grund mit „weil“ oder „denn“.',
        'Ein häufiger Fehler ist, nur Vorteile zu nennen — das wirkt einseitig.',
        'Zwei gute Argumente pro Seite reichen völlig.',
        'Schreib lieber kurze klare Sätze als einen langen verschachtelten.',
        'Am Ende muss klar sein, wofür du dich entscheidest.'
      ],
      structurePatterns: [
        'Ein Vorteil ist, dass …',
        'Ein Nachteil ist, dass …',
        'Dafür spricht, dass …',
        'Dagegen spricht, dass …',
        'Einerseits …, andererseits …',
        'Zwar …, aber …',
        'Außerdem …',
        'Hinzu kommt, dass …',
        'Allerdings muss man bedenken, dass …',
        'Auf der einen Seite …, auf der anderen Seite …',
        'Der größte Vorteil ist …',
        'Das größte Problem dabei ist …',
        'Insgesamt überwiegen die Vorteile.',
        'Alles in allem finde ich, dass …',
        'Letztlich hängt es davon ab, ob …',
        'Ich entscheide mich für …, weil …'
      ],
      memoryTips: [
        'Aufbau: Vorteil — Nachteil — Entscheidung.',
        '„dafür sprechen“ und „dagegen sprechen“ sind feste Paare.',
        'Nach „einerseits“ und „andererseits“ kommt sofort das Verb.',
        '„zwar … aber“ heißt: Der zweite Punkt wiegt schwerer.',
        'Jede Entscheidung braucht einen Grund.'
      ],
      commonMistakes: [
        { mistake: '„Ein Vorteil ist, dass man kann viel sparen“ sagen.', whyWrong: 'Nach „dass“ steht das Verb am Ende.', correctForm: 'Ein Vorteil ist, dass man viel sparen kann.' },
        { mistake: '„Einerseits die Miete ist hoch“ sagen.', whyWrong: '„einerseits“ besetzt Position 1.', correctForm: 'Einerseits ist die Miete hoch.' },
        { mistake: 'Nur Vorteile nennen.', whyWrong: 'Die Aufgabe verlangt beide Seiten.', correctForm: 'Ein Nachteil ist allerdings, dass …' },
        { mistake: '„Zwar es ist teuer, aber gut“ sagen.', whyWrong: 'Steht „zwar“ vorn, kommt danach das Verb.', correctForm: 'Zwar ist es teuer, aber es ist gut.' },
        { mistake: 'Ohne Entscheidung aufhören.', whyWrong: 'Am Ende muss dein Standpunkt klar sein.', correctForm: 'Insgesamt überwiegen für mich die Vorteile.' },
        { mistake: '„Dagegen spricht, dass es ist zu teuer“ sagen.', whyWrong: 'Auch hier steht das Verb am Ende.', correctForm: 'Dagegen spricht, dass es zu teuer ist.' }
      ],
      examples: [
        { german: 'Ein Vorteil ist, dass man viel Geld sparen kann.', english: 'Nach „dass“ steht das Modalverb am Ende.', breakdown: 'dass-Satz.' },
        { german: 'Ein Nachteil ist, dass man weniger Platz hat.', english: 'Dieselbe Struktur für die andere Seite.', breakdown: 'dass-Satz.' },
        { german: 'Dafür spricht, dass die Verbindung sehr gut ist.', english: '„dafür sprechen“ ist eine feste Wendung.', breakdown: 'dafür sprechen + dass.' },
        { german: 'Dagegen spricht, dass die Miete zu hoch ist.', english: 'Das Gegenstück dazu.', breakdown: 'dagegen sprechen + dass.' },
        { german: 'Einerseits spare ich Zeit, andererseits kostet es mehr.', english: 'Beide Seiten gleich stark.', breakdown: 'Position 1 + Verb, zweimal.' },
        { german: 'Zwar ist die Wohnung klein, aber sie liegt sehr zentral.', english: 'Der zweite Punkt wiegt schwerer.', breakdown: 'zwar … aber.' },
        { german: 'Außerdem ist die Miete niedriger als im Zentrum.', english: 'Ein zusätzliches Argument.', breakdown: 'Position 1 + Verb.' },
        { german: 'Hinzu kommt, dass man das Auto nicht mehr braucht.', english: 'Eine formellere Ergänzung.', breakdown: 'Hinzu kommt, dass …' },
        { german: 'Allerdings muss man bedenken, dass es dort sehr laut ist.', english: 'Eine wichtige Einschränkung.', breakdown: 'Allerdings + Modalverb.' },
        { german: 'Auf der einen Seite ist es praktisch, auf der anderen Seite teuer.', english: 'Die einfachere Variante von einerseits.', breakdown: 'feste Wendung.' },
        { german: 'Der größte Vorteil ist die kurze Fahrt zur Arbeit.', english: 'So hebst du dein stärkstes Argument hervor.', breakdown: 'Superlativ.' },
        { german: 'Das größte Problem dabei ist der Lärm.', english: 'Das Gegenstück für die andere Seite.', breakdown: 'Superlativ.' },
        { german: 'Insgesamt überwiegen für mich die Vorteile.', english: 'Die klare Entscheidung am Ende.', breakdown: 'Position 1 + Verb.' },
        { german: 'Alles in allem finde ich die Lösung gut.', english: 'Ein ruhiger Schluss.', breakdown: 'feste Wendung.' },
        { german: 'Letztlich hängt es davon ab, wie viel Geld man hat.', english: '„abhängen von“ mit einer indirekten Frage.', breakdown: 'davon abhängen, wie …' },
        { german: 'Ich entscheide mich für die kleinere Wohnung, weil sie zentral liegt.', english: 'Entscheidung plus Grund.', breakdown: 'sich entscheiden für + Akkusativ.' },
        { german: 'Der Vorteil wiegt für mich schwerer als der Nachteil.', english: 'Ein Komparativ hilft beim Abwägen.', breakdown: 'schwerer als.' },
        { german: 'Beides hat Vor- und Nachteile.', english: 'Ein guter Einstiegssatz.', breakdown: 'feste Wendung.' }
      ],
      comparisons: [
        { concept: '„einerseits“ oder „zwar“?', explanation: '„einerseits … andererseits“ wiegt beide Seiten gleich. Bei „zwar … aber“ gewinnt der zweite Punkt.' },
        { concept: '„dafür sprechen“ oder „ein Vorteil ist“?', explanation: 'Gleiche Bedeutung. „dafür spricht“ klingt etwas formeller und passt besser in einen Text.' },
        { concept: '„außerdem“ oder „allerdings“?', explanation: '„außerdem“ ergänzt ein Argument. „allerdings“ schränkt es ein.' },
        { concept: 'Mit oder ohne Entscheidung?', explanation: 'Ohne Schluss wirkt der Text unfertig. Entscheide dich immer, mit Grund.' }
      ],
      quickSummary: [
        'Aufbau: Vorteil — Nachteil — Entscheidung.',
        'Ein Vorteil ist, dass … / Ein Nachteil ist, dass …',
        'Nach „dass“ steht das Verb am Ende.',
        '„dafür sprechen“ und „dagegen sprechen“ sind feste Paare.',
        'Nach „einerseits“ und „andererseits“ kommt das Verb.',
        '„zwar … aber“: der zweite Punkt wiegt schwerer.',
        'Schließe mit insgesamt, alles in allem oder letztlich.',
        'Deine Entscheidung braucht einen Grund.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie lautet der Aufbau?', answer: 'Vorteil, Nachteil, Entscheidung.', explanation: 'Immer in dieser Reihenfolge.' },
        { question: 'Wo steht das Verb nach „Ein Vorteil ist, dass“?', answer: 'Am Ende.', explanation: '„dass“ leitet einen Nebensatz ein.' },
        { question: 'Wie lautet das Gegenstück zu „dafür spricht“?', answer: 'dagegen spricht', explanation: 'Ein festes Paar.' },
        { question: 'Was kommt nach „einerseits“?', answer: 'Das Verb.', explanation: 'Einerseits spare ich Zeit …' },
        { question: 'Was bedeutet „zwar … aber“?', answer: 'Der zweite Punkt wiegt schwerer.', explanation: 'Zwar klein, aber zentral.' },
        { question: 'Welches Wort ergänzt ein Argument?', answer: 'außerdem', explanation: '„allerdings“ schränkt dagegen ein.' },
        { question: 'Womit schließt du ab?', answer: 'Insgesamt / alles in allem / letztlich.', explanation: 'Dann folgt deine Entscheidung.' },
        { question: 'Was braucht deine Entscheidung?', answer: 'Einen Grund.', explanation: 'Mit „weil“ oder „denn“.' },
        { question: 'Was ist der häufigste Fehler?', answer: 'Nur eine Seite nennen.', explanation: 'Die Aufgabe verlangt beide.' },
        { question: 'Wie viele Argumente pro Seite reichen?', answer: 'Zwei.', explanation: 'Mehr macht den Text unklar.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ein Vorteil ist, ___ man viel Geld sparen kann.', answer: 'dass', explanation: 'Das Verb steht am Ende.' },
        { sentence: 'Dagegen ___, dass die Miete zu hoch ist. (sprechen)', answer: 'spricht', explanation: 'Eine feste Wendung.' },
        { sentence: '___ spare ich Zeit, andererseits kostet es mehr.', answer: 'Einerseits', explanation: 'Position 1, dann das Verb.' },
        { sentence: '___ ist die Wohnung klein, aber sie liegt zentral.', answer: 'Zwar', explanation: 'Der zweite Punkt wiegt schwerer.' },
        { sentence: '___ kommt, dass man kein Auto mehr braucht. (Ergänzung)', answer: 'Hinzu', explanation: 'Eine formellere Ergänzung.' },
        { sentence: 'Allerdings muss man ___, dass es laut ist. (bedenken)', answer: 'bedenken', explanation: 'Der Infinitiv steht am Ende.' },
        { sentence: '___ überwiegen für mich die Vorteile. (Schluss)', answer: 'Insgesamt', explanation: 'Position 1, dann das Verb.' },
        { sentence: 'Ich entscheide mich ___ die kleinere Wohnung.', answer: 'für', explanation: '„sich entscheiden für“ plus Akkusativ.' },
        { sentence: 'Letztlich hängt es ___ ab, wie viel Geld man hat.', answer: 'davon', explanation: '„abhängen von“ wird zu „davon“.' },
        { sentence: 'Der Vorteil wiegt schwerer ___ der Nachteil.', answer: 'als', explanation: 'Ein Unterschied braucht „als“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „dass“ ist richtig?', options: [
            'Ein Vorteil ist, dass man kann viel sparen.',
            'Ein Vorteil ist, dass man viel sparen kann.',
            'Ein Vorteil ist, dass kann man viel sparen.'
          ], correctIndex: 1, explanation: 'Das Modalverb steht am Ende.' },
        { question: 'Was ist das Gegenstück zu „dafür spricht“?', options: ['dagegen spricht', 'darüber spricht', 'davon spricht'], correctIndex: 0, explanation: 'Ein festes Paar.' },
        { question: 'Welcher Satz mit „einerseits“ ist richtig?', options: [
            'Einerseits die Miete ist hoch.',
            'Einerseits ist die Miete hoch.',
            'Einerseits hoch die Miete ist.'
          ], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Was bedeutet „zwar … aber“?', options: [
            'beide Seiten gleich stark',
            'der zweite Punkt wiegt schwerer',
            'nur eine Seite zählt'
          ], correctIndex: 1, explanation: 'Zwar klein, aber zentral.' },
        { question: 'Welches Wort schränkt ein?', options: ['außerdem', 'allerdings', 'hinzu kommt'], correctIndex: 1, explanation: 'Die anderen beiden ergänzen.' },
        { question: 'Welcher Satz schließt die Abwägung ab?', options: [
            'Ein Vorteil ist, dass es billig ist.',
            'Insgesamt überwiegen für mich die Vorteile.',
            'Dagegen spricht der Preis.'
          ], correctIndex: 1, explanation: 'Der Schluss braucht eine Entscheidung.' },
        { question: 'Was fehlt bei „Ich entscheide mich für A.“?', options: ['ein Grund', 'ein Nachteil', 'ein Superlativ'], correctIndex: 0, explanation: 'Hänge „weil“ oder „denn“ an.' },
        { question: 'Welchen Fall verlangt „sich entscheiden für“?', options: ['Dativ', 'Akkusativ', 'Genitiv'], correctIndex: 1, explanation: 'für die kleinere Wohnung.' },
        { question: 'Was ist der häufigste Fehler?', options: [
            'zu viele Gründe nennen',
            'nur eine Seite nennen',
            'zu kurze Sätze schreiben'
          ], correctIndex: 1, explanation: 'Die Aufgabe verlangt beide Seiten.' },
        { question: 'Welcher Satz mit „zwar“ ist richtig?', options: [
            'Zwar es ist teuer, aber gut.',
            'Zwar ist es teuer, aber es ist gut.',
            'Zwar teuer es ist, aber gut.'
          ], correctIndex: 1, explanation: '„zwar“ besetzt Position 1.' }
      ],
      sentenceBuild: [
        { prompt: 'Nenne den Vorteil: Man kann viel Geld sparen.', correctAnswer: 'Ein Vorteil ist, dass man viel Geld sparen kann.', explanation: 'Das Modalverb steht am Ende.' },
        { prompt: 'Nenne den Nachteil: Man hat weniger Platz.', correctAnswer: 'Ein Nachteil ist, dass man weniger Platz hat.', explanation: 'Dieselbe Struktur.' },
        { prompt: 'Nenne beide Seiten: Du sparst Zeit. Es kostet mehr. (mit „einerseits“)', correctAnswer: 'Einerseits spare ich Zeit, andererseits kostet es mehr.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Sag: Die Wohnung ist klein, aber zentral. (mit „zwar … aber“)', correctAnswer: 'Zwar ist die Wohnung klein, aber sie liegt zentral.', explanation: 'Der zweite Punkt wiegt schwerer.' },
        { prompt: 'Schränke ein: Es ist dort sehr laut. (mit „allerdings“)', correctAnswer: 'Allerdings muss man bedenken, dass es dort laut ist.', explanation: 'Position 1, dann das Modalverb.' },
        { prompt: 'Zieh den Schluss: Die Vorteile sind stärker.', correctAnswer: 'Insgesamt überwiegen die Vorteile.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Entscheide dich mit Grund: die Wohnung liegt zentral.', correctAnswer: 'Ich entscheide mich dafür, weil sie zentral liegt.', explanation: 'Entscheidung plus Grund.' }
      ]
    },
    reviewCards: [
      { front: 'Der Aufbau', back: 'Vorteil — Nachteil — Entscheidung' },
      { front: 'Vorteil nennen', back: 'Ein Vorteil ist, dass … / Dafür spricht, dass …' },
      { front: 'Nachteil nennen', back: 'Ein Nachteil ist, dass … / Dagegen spricht, dass …' },
      { front: 'Beide Seiten gleich', back: 'Einerseits …, andererseits …' },
      { front: 'Zweiter Punkt stärker', back: 'Zwar …, aber …' },
      { front: 'Ergänzen', back: 'Außerdem … / Hinzu kommt, dass …' },
      { front: 'Einschränken', back: 'Allerdings muss man bedenken, dass …' },
      { front: 'Abschluss', back: 'Insgesamt / Alles in allem / Letztlich' },
      { front: 'Entscheidung', back: 'Ich entscheide mich für …, weil … (Akkusativ)' },
      { front: 'Häufiger Fehler', back: 'Nur eine Seite nennen.' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-connectors-addition-limitation', 'b1-frames-agree-and-plan', 'b1-everyday-opinions-agreement']
  }),

  createB1Topic({
    id: 'b1-frames-charts-and-numbers',
    category: 'Satzbausteine',
    title: 'Über Grafiken und Zahlen sprechen',
    shortDescription: 'Sätze, mit denen du eine Statistik beschreibst und einordnest.',
    whyItMatters: 'Grafiken kommen in Prüfungstexten und im Beruf ständig vor. Ohne feste Sätze bleibt man bei „Das sind viele“ stehen.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-adjective-comparison-review', 'b1-genitive-intro-articles'],
    tags: ['Redemittel', 'Satzbausteine', 'Statistik', 'writing'],
    lesson: {
      overview: 'Hier bekommst du Sätze, um zu sagen, was eine Grafik zeigt und was sich verändert hat.',
      coreRule: 'Sag zuerst, worum es geht, dann die auffälligsten Zahlen, dann die Entwicklung.',
      detailedExplanation: [
        'Eine Grafik beschreibst du in drei Schritten: Thema, Zahlen, Entwicklung.',
        'Beginne mit dem Thema: Die Grafik zeigt, wie viele Menschen …',
        'Nach „zeigt, wie viele“ folgt eine indirekte Frage — das Verb steht am Ende.',
        'Nenne auch die Quelle und das Jahr, wenn sie dabeistehen.',
        'Für Anteile brauchst du Prozent: 45 Prozent der Befragten …',
        'Nach „Prozent der“ steht ein Genitiv: der Befragten, der Jugendlichen.',
        'Für einen Anstieg: steigen, zunehmen, sich erhöhen.',
        'Für einen Rückgang: sinken, abnehmen, zurückgehen.',
        'Diese Verben sind nicht trennbar-gleich: „zunehmen“ und „abnehmen“ sind trennbar.',
        'Um wie viel? Das sagst du mit „um“: Die Zahl ist um zehn Prozent gestiegen.',
        'Auf welchen Wert? Das sagst du mit „auf“: Sie ist auf 60 Prozent gestiegen.',
        '„um“ ist die Differenz, „auf“ ist das Ergebnis — das wird oft verwechselt.',
        'Für den höchsten und niedrigsten Wert nimmst du den Superlativ: am häufigsten, am wenigsten.',
        'Für einen Vergleich: mehr als, weniger als, doppelt so viele wie.',
        'Für eine auffällige Stelle: Besonders auffällig ist, dass …',
        'Für den Zeitraum: zwischen 2010 und 2020 / im Jahr 2020 / seit 2015.',
        'Sag am Ende, was die Zahlen bedeuten könnten — aber vorsichtig.',
        'Nimm dafür „Das könnte daran liegen, dass …“.',
        'Beschreibe nur, was du wirklich siehst. Erfinde keine Zahlen.',
        'Zwei bis drei Zahlen reichen. Du musst nicht die ganze Grafik vorlesen.'
      ],
      structurePatterns: [
        'Die Grafik zeigt, wie viele …',
        'Die Statistik stammt aus dem Jahr …',
        '… Prozent der Befragten geben an, dass …',
        'Am häufigsten wird … genannt.',
        'Am wenigsten … ist …',
        'Die Zahl ist um … Prozent gestiegen.',
        'Die Zahl ist auf … Prozent gesunken.',
        'Zwischen … und … hat sich … verdoppelt.',
        'Im Vergleich zu … ist … deutlich höher.',
        'Besonders auffällig ist, dass …',
        'Auffällig ist außerdem der Unterschied zwischen …',
        'Doppelt so viele … wie …',
        'Seit … nimmt … stetig zu.',
        'Insgesamt lässt sich sagen, dass …',
        'Das könnte daran liegen, dass …',
        'Die Zahlen zeigen deutlich, dass …'
      ],
      memoryTips: [
        'Drei Schritte: Thema — Zahlen — Entwicklung.',
        '„um“ ist die Differenz, „auf“ ist das Ergebnis.',
        'Nach „Prozent der“ steht ein Genitiv.',
        'Anstieg: steigen, zunehmen. Rückgang: sinken, abnehmen.',
        'Deute vorsichtig: Das könnte daran liegen, dass …'
      ],
      commonMistakes: [
        { mistake: '„Die Zahl ist auf zehn Prozent gestiegen“ für eine Differenz sagen.', whyWrong: '„auf“ nennt das Ergebnis, nicht die Differenz.', correctForm: 'Die Zahl ist um zehn Prozent gestiegen.' },
        { mistake: '„40 Prozent der Befragte“ sagen.', whyWrong: 'Nach „Prozent der“ steht der Genitiv Plural.', correctForm: '40 Prozent der Befragten' },
        { mistake: '„Die Grafik zeigt, wie viele Menschen rauchen sie“ sagen.', whyWrong: 'In der indirekten Frage steht das Verb am Ende.', correctForm: 'Die Grafik zeigt, wie viele Menschen rauchen.' },
        { mistake: 'Zahlen erfinden, die nicht in der Grafik stehen.', whyWrong: 'Beschreibe nur, was wirklich zu sehen ist.', correctForm: 'Die Grafik zeigt nur die Jahre 2010 bis 2020.' },
        { mistake: '„Das liegt daran, dass …“ als sichere Erklärung sagen.', whyWrong: 'Die Grafik zeigt Zahlen, nicht Gründe.', correctForm: 'Das könnte daran liegen, dass …' },
        { mistake: 'Alle Zahlen der Reihe nach vorlesen.', whyWrong: 'Gefragt ist eine Beschreibung, keine Liste.', correctForm: 'Besonders auffällig ist, dass …' }
      ],
      examples: [
        { german: 'Die Grafik zeigt, wie viele Menschen täglich Rad fahren.', english: 'Der Standardanfang mit indirekter Frage.', breakdown: 'wie viele + Verb am Ende.' },
        { german: 'Die Statistik stammt aus dem Jahr 2022.', english: 'Quelle und Jahr gehören dazu.', breakdown: 'stammen aus + Dativ.' },
        { german: 'Fünfundvierzig Prozent der Befragten geben an, dass sie oft Rad fahren.', english: 'Nach „Prozent der“ steht ein Genitiv.', breakdown: 'Prozent + Genitiv + dass-Satz.' },
        { german: 'Am häufigsten wird das Fahrrad genannt.', english: 'Superlativ plus Passiv.', breakdown: 'am häufigsten + Passiv.' },
        { german: 'Die Zahl ist um zehn Prozent gestiegen.', english: '„um“ nennt die Differenz.', breakdown: 'um + Akkusativ.' },
        { german: 'Die Zahl ist auf sechzig Prozent gestiegen.', english: '„auf“ nennt das Ergebnis.', breakdown: 'auf + Akkusativ.' },
        { german: 'Zwischen 2010 und 2020 hat sich die Zahl verdoppelt.', english: '„sich verdoppeln“ ist reflexiv.', breakdown: 'Zeitraum + reflexives Verb.' },
        { german: 'Im Vergleich zu 2010 ist der Anteil deutlich höher.', english: '„im Vergleich zu“ steht mit dem Dativ.', breakdown: 'Komparativ.' },
        { german: 'Besonders auffällig ist, dass junge Leute seltener Auto fahren.', english: 'So hebst du den wichtigsten Punkt hervor.', breakdown: 'auffällig ist, dass …' },
        { german: 'Doppelt so viele Frauen wie Männer nutzen den Bus.', english: '„doppelt so viele … wie“ ist ein fester Vergleich.', breakdown: 'so viele … wie.' },
        { german: 'Seit 2015 nimmt die Zahl stetig zu.', english: '„zunehmen“ ist trennbar.', breakdown: 'Seit + Präsens.' },
        { german: 'Die Zahl der Autos ist dagegen zurückgegangen.', english: '„zurückgehen“ heißt: weniger werden.', breakdown: 'trennbares Verb im Perfekt.' },
        { german: 'Am wenigsten genutzt wird das Taxi.', english: 'Der Superlativ für den kleinsten Wert.', breakdown: 'am wenigsten + Passiv.' },
        { german: 'Insgesamt lässt sich sagen, dass sich das Verhalten geändert hat.', english: 'Ein guter Schlusssatz.', breakdown: 'lassen + sich + Infinitiv.' },
        { german: 'Das könnte daran liegen, dass Benzin teurer geworden ist.', english: 'Eine vorsichtige Deutung.', breakdown: 'könnte + daran liegen, dass …' },
        { german: 'Die Zahlen zeigen deutlich, dass sich etwas verändert.', english: 'Ein klarer, sicherer Satz über die Daten.', breakdown: 'zeigen, dass …' },
        { german: 'Auffällig ist außerdem der Unterschied zwischen Stadt und Land.', english: '„zwischen“ steht hier mit dem Dativ.', breakdown: 'Unterschied zwischen + Dativ.' },
        { german: 'Im Jahr 2020 lag der Anteil bei knapp dreißig Prozent.', english: '„liegen bei“ ist die übliche Wendung für Werte.', breakdown: 'liegen bei + Dativ.' }
      ],
      comparisons: [
        { concept: '„um“ oder „auf“?', explanation: '„um zehn Prozent gestiegen“ ist die Differenz. „auf sechzig Prozent gestiegen“ ist der neue Wert.' },
        { concept: '„steigen“ oder „zunehmen“?', explanation: 'Gleiche Bedeutung. „zunehmen“ ist trennbar: Die Zahl nimmt zu.' },
        { concept: 'Beschreiben oder deuten?', explanation: 'Die Grafik zeigt Zahlen. Gründe sind deine Vermutung — sag „könnte“.' },
        { concept: '„liegen bei“ oder „sein“?', explanation: 'Bei Werten klingt „liegt bei dreißig Prozent“ natürlicher als „ist dreißig Prozent“.' }
      ],
      quickSummary: [
        'Drei Schritte: Thema — Zahlen — Entwicklung.',
        'Beginne mit „Die Grafik zeigt, wie viele …“.',
        'Nach „Prozent der“ steht ein Genitiv.',
        '„um“ ist die Differenz, „auf“ das Ergebnis.',
        'Anstieg: steigen, zunehmen. Rückgang: sinken, abnehmen.',
        'Hebe das Auffälligste hervor, statt alles vorzulesen.',
        'Deute vorsichtig mit „könnte“.',
        'Schließe mit „Insgesamt lässt sich sagen, dass …“.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie lauten die drei Schritte?', answer: 'Thema, Zahlen, Entwicklung.', explanation: 'So bleibt die Beschreibung klar.' },
        { question: 'Wie beginnst du?', answer: 'Die Grafik zeigt, wie viele …', explanation: 'Das Verb steht am Ende.' },
        { question: 'Welcher Fall folgt auf „Prozent der“?', answer: 'Der Genitiv.', explanation: '40 Prozent der Befragten.' },
        { question: 'Was bedeutet „um zehn Prozent gestiegen“?', answer: 'Die Differenz beträgt zehn Prozent.', explanation: '„um“ ist der Unterschied.' },
        { question: 'Was bedeutet „auf sechzig Prozent gestiegen“?', answer: 'Der neue Wert ist sechzig Prozent.', explanation: '„auf“ ist das Ergebnis.' },
        { question: 'Welche Verben zeigen einen Anstieg?', answer: 'steigen, zunehmen, sich erhöhen', explanation: 'Rückgang: sinken, abnehmen.' },
        { question: 'Ist „zunehmen“ trennbar?', answer: 'Ja.', explanation: 'Die Zahl nimmt zu.' },
        { question: 'Wie deutest du vorsichtig?', answer: 'Das könnte daran liegen, dass …', explanation: 'Die Grafik zeigt keine Gründe.' },
        { question: 'Was solltest du nicht tun?', answer: 'Alle Zahlen vorlesen.', explanation: 'Heb das Auffälligste hervor.' },
        { question: 'Wie sagst du einen Wert natürlich?', answer: 'Der Anteil liegt bei dreißig Prozent.', explanation: '„liegen bei“ plus Dativ.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Grafik zeigt, wie viele Menschen Rad ___. (fahren)', answer: 'fahren', explanation: 'In der indirekten Frage steht das Verb am Ende.' },
        { sentence: 'Die Statistik stammt ___ dem Jahr 2022.', answer: 'aus', explanation: '„stammen aus“ plus Dativ.' },
        { sentence: '45 Prozent der ___ fahren oft Rad. (die Befragten)', answer: 'Befragten', explanation: 'Nach „Prozent der“ steht der Genitiv.' },
        { sentence: 'Die Zahl ist ___ zehn Prozent gestiegen. (Differenz)', answer: 'um', explanation: '„um“ nennt den Unterschied.' },
        { sentence: 'Die Zahl ist ___ sechzig Prozent gestiegen. (neuer Wert)', answer: 'auf', explanation: '„auf“ nennt das Ergebnis.' },
        { sentence: 'Zwischen 2010 und 2020 hat ___ die Zahl verdoppelt.', answer: 'sich', explanation: '„sich verdoppeln“ ist reflexiv.' },
        { sentence: 'Im Vergleich ___ 2010 ist der Anteil höher.', answer: 'zu', explanation: '„im Vergleich zu“ plus Dativ.' },
        { sentence: 'Seit 2015 nimmt die Zahl stetig ___.', answer: 'zu', explanation: '„zunehmen“ ist trennbar.' },
        { sentence: 'Der Anteil ___ bei knapp dreißig Prozent. (liegen)', answer: 'liegt', explanation: '„liegen bei“ ist die übliche Wendung.' },
        { sentence: 'Das ___ daran liegen, dass Benzin teurer ist. (können, Konjunktiv II)', answer: 'könnte', explanation: 'Eine vorsichtige Deutung.' }
      ],
      multipleChoice: [
        { question: 'Was bedeutet „um zehn Prozent gestiegen“?', options: [
            'Der neue Wert ist zehn Prozent.',
            'Die Differenz beträgt zehn Prozent.',
            'Es ist auf zehn gefallen.'
          ], correctIndex: 1, explanation: '„um“ ist der Unterschied.' },
        { question: 'Was bedeutet „auf sechzig Prozent gestiegen“?', options: [
            'Der neue Wert ist sechzig Prozent.',
            'Die Differenz beträgt sechzig Prozent.',
            'Es ist um sechzig gefallen.'
          ], correctIndex: 0, explanation: '„auf“ ist das Ergebnis.' },
        { question: 'Welcher Ausdruck ist richtig?', options: ['40 Prozent der Befragte', '40 Prozent der Befragten', '40 Prozent den Befragten'], correctIndex: 1, explanation: 'Nach „Prozent der“ steht der Genitiv Plural.' },
        { question: 'Welcher Satz mit indirekter Frage ist richtig?', options: [
            'Die Grafik zeigt, wie viele Menschen fahren Rad.',
            'Die Grafik zeigt, wie viele Menschen Rad fahren.',
            'Die Grafik zeigt, wie viele fahren Menschen Rad.'
          ], correctIndex: 1, explanation: 'Das Verb steht am Ende.' },
        { question: 'Welches Verb zeigt einen Rückgang?', options: ['zunehmen', 'abnehmen', 'sich erhöhen'], correctIndex: 1, explanation: 'Auch „sinken“ und „zurückgehen“.' },
        { question: 'Wie deutest du vorsichtig?', options: [
            'Das liegt daran, dass …',
            'Das könnte daran liegen, dass …',
            'Das ist so, weil …'
          ], correctIndex: 1, explanation: 'Die Grafik zeigt keine Gründe.' },
        { question: 'Welcher Satz klingt bei einem Wert natürlicher?', options: [
            'Der Anteil ist dreißig Prozent.',
            'Der Anteil liegt bei dreißig Prozent.',
            'Der Anteil hat dreißig Prozent.'
          ], correctIndex: 1, explanation: '„liegen bei“ plus Dativ.' },
        { question: 'Was solltest du vermeiden?', options: [
            'das Auffälligste hervorheben',
            'alle Zahlen der Reihe nach vorlesen',
            'die Quelle nennen'
          ], correctIndex: 1, explanation: 'Gefragt ist eine Beschreibung.' },
        { question: 'Welcher Vergleich ist richtig?', options: [
            'Doppelt so viele Frauen als Männer.',
            'Doppelt so viele Frauen wie Männer.',
            'Doppelt mehr Frauen als Männer.'
          ], correctIndex: 1, explanation: 'Zu „so viele“ gehört „wie“.' },
        { question: 'Womit schließt du gut ab?', options: [
            'Insgesamt lässt sich sagen, dass …',
            'Die Grafik zeigt …',
            'Am häufigsten ist …'
          ], correctIndex: 0, explanation: 'Das ist der Schlusssatz.' }
      ],
      sentenceBuild: [
        { prompt: 'Beginne: Die Grafik zeigt die Zahl der Radfahrer.', correctAnswer: 'Die Grafik zeigt, wie viele Menschen Rad fahren.', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Nenne den Anteil: 45 Prozent, die Befragten, oft Rad fahren.', correctAnswer: '45 Prozent der Befragten fahren oft Rad.', explanation: 'Nach „Prozent der“ steht der Genitiv.' },
        { prompt: 'Sag die Differenz: Die Zahl stieg um zehn Prozent.', correctAnswer: 'Die Zahl ist um zehn Prozent gestiegen.', explanation: '„um“ nennt den Unterschied.' },
        { prompt: 'Sag das Ergebnis: Der neue Wert ist sechzig Prozent.', correctAnswer: 'Die Zahl ist auf sechzig Prozent gestiegen.', explanation: '„auf“ nennt das Ergebnis.' },
        { prompt: 'Heb das Auffälligste hervor: Junge Leute fahren seltener Auto.', correctAnswer: 'Besonders auffällig ist, dass junge Leute seltener Auto fahren.', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { prompt: 'Deute vorsichtig: Benzin ist teurer geworden.', correctAnswer: 'Das könnte daran liegen, dass Benzin teurer geworden ist.', explanation: 'Eine Vermutung, keine Tatsache.' },
        { prompt: 'Schließe ab: Das Verhalten hat sich geändert.', correctAnswer: 'Insgesamt lässt sich sagen, dass sich das Verhalten geändert hat.', explanation: 'Der Schlusssatz.' }
      ]
    },
    reviewCards: [
      { front: 'Die drei Schritte', back: 'Thema — Zahlen — Entwicklung' },
      { front: 'Standardanfang', back: 'Die Grafik zeigt, wie viele …' },
      { front: 'Nach „Prozent der“', back: 'Genitiv: der Befragten' },
      { front: '„um“', back: 'die Differenz: um zehn Prozent gestiegen' },
      { front: '„auf“', back: 'das Ergebnis: auf sechzig Prozent gestiegen' },
      { front: 'Anstieg', back: 'steigen, zunehmen, sich erhöhen' },
      { front: 'Rückgang', back: 'sinken, abnehmen, zurückgehen' },
      { front: 'Wert nennen', back: 'Der Anteil liegt bei dreißig Prozent.' },
      { front: 'Vorsichtig deuten', back: 'Das könnte daran liegen, dass …' },
      { front: 'Abschluss', back: 'Insgesamt lässt sich sagen, dass …' }
    ],
    relatedTopics: ['b1-adjective-comparison-review', 'b1-genitive-intro-articles', 'b1-frames-pros-and-cons', 'b1-reported-questions']
  }),

  createB1Topic({
    id: 'b1-frames-explain-and-define',
    category: 'Satzbausteine',
    title: 'Etwas erklären: Wozu braucht man das?',
    shortDescription: 'Sätze, mit denen du erklärst, was etwas ist und wozu es dient.',
    whyItMatters: 'Wenn dir ein Wort fehlt, musst du es umschreiben können. Das rettet jedes Gespräch und jede Prüfung.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-relative-pronouns-overview', 'b1-damit-vs-umzu-advanced'],
    tags: ['Redemittel', 'Satzbausteine', 'Umschreiben', 'speaking'],
    lesson: {
      overview: 'Hier bekommst du Sätze, um einen Gegenstand zu erklären, auch wenn dir das Wort fehlt.',
      coreRule: 'Sag zuerst, was für ein Ding es ist, dann wozu man es benutzt, dann wo oder wann.',
      detailedExplanation: [
        'Diese Sätze brauchst du doppelt: für die Prüfungsfrage „Wozu braucht man das?“ und wenn dir ein Wort fehlt.',
        'Der Aufbau ist immer gleich: Oberbegriff — Zweck — Ort oder Zeit.',
        'Beginne mit dem Oberbegriff: Das ist ein Gerät / ein Möbelstück / ein Werkzeug.',
        'Wenn du den Oberbegriff nicht weißt, sag einfach „so ein Ding“.',
        'Den Zweck nennst du mit „um … zu“: Man benutzt es, um Kaffee zu machen.',
        '„um … zu“ geht nur, wenn das Subjekt in beiden Teilen gleich ist.',
        'Ist das Subjekt verschieden, nimmst du „damit“: Man baut Zäune, damit die Tiere bleiben.',
        'Eine kürzere Möglichkeit ist „dienen zu“: Es dient dazu, Wasser zu filtern.',
        'Mit einem Relativsatz wird die Erklärung genauer: Das ist ein Ding, mit dem man …',
        'Im Relativsatz steht die Präposition vor dem Pronomen: mit dem, für den, in der.',
        'Beschreibe auch das Aussehen: Es ist rund, aus Metall und ungefähr so groß wie …',
        'Für das Material nimmst du „aus“: aus Holz, aus Plastik, aus Metall.',
        'Für die Größe hilft ein Vergleich: so groß wie ein Buch.',
        'Sag auch, wo man es findet: Man findet es meistens in der Küche.',
        'Für eine Definition gibt es eine feste Form: Unter … versteht man …',
        'Diese Form ist formeller und passt gut in einen Text.',
        'Wenn du das Wort wirklich nicht weißt, sag das ruhig und umschreibe weiter.',
        'Ein guter Satz dafür: Mir fällt das Wort gerade nicht ein, aber es ist …',
        'Frag am Ende nach: Verstehst du, was ich meine?',
        'Umschreiben ist keine Schwäche — es ist genau die Fähigkeit, die B1 verlangt.'
      ],
      structurePatterns: [
        'Das ist ein Gerät, mit dem man …',
        'Das ist so ein Ding, das man zum … braucht.',
        'Man benutzt es, um … zu …',
        'Es dient dazu, … zu …',
        'Man braucht es, wenn man … will.',
        'Es sieht aus wie …, ist aber …',
        'Es ist aus Holz/Metall/Plastik.',
        'Es ist ungefähr so groß wie …',
        'Man findet es meistens in …',
        'Früher hat man es benutzt, um … zu …',
        'Unter … versteht man …',
        'Damit kann man …',
        'Ohne … könnte man nicht …',
        'Mir fällt das Wort nicht ein, aber es ist …',
        'Es hat etwas mit … zu tun.',
        'Verstehst du, was ich meine?'
      ],
      memoryTips: [
        'Aufbau: Oberbegriff — Zweck — Ort.',
        'Kein Oberbegriff? Sag „so ein Ding“.',
        '„um … zu“ nur bei gleichem Subjekt, sonst „damit“.',
        'Im Relativsatz steht die Präposition vorn: mit dem, für den.',
        'Material immer mit „aus“: aus Metall.'
      ],
      commonMistakes: [
        { mistake: '„Man benutzt es, um Kaffee machen“ sagen.', whyWrong: 'Vor dem Infinitiv fehlt „zu“.', correctForm: 'Man benutzt es, um Kaffee zu machen.' },
        { mistake: '„Das ist ein Gerät, mit das man kocht“ sagen.', whyWrong: 'Nach „mit“ steht der Dativ: mit dem.', correctForm: 'Das ist ein Gerät, mit dem man kocht.' },
        { mistake: '„um … zu“ bei verschiedenen Subjekten benutzen.', whyWrong: 'Dann brauchst du „damit“.', correctForm: 'Ich erkläre es, damit du es verstehst.' },
        { mistake: '„Es ist von Metall“ sagen.', whyWrong: 'Das Material steht mit „aus“.', correctForm: 'Es ist aus Metall.' },
        { mistake: 'Aufhören, wenn das Wort fehlt.', whyWrong: 'Umschreiben ist genau die geforderte Fähigkeit.', correctForm: 'Mir fällt das Wort nicht ein, aber es ist …' },
        { mistake: '„Es dient zu Wasser filtern“ sagen.', whyWrong: 'Die Wendung heißt „dienen dazu, … zu …“.', correctForm: 'Es dient dazu, Wasser zu filtern.' }
      ],
      examples: [
        { german: 'Das ist ein Gerät, mit dem man Kaffee macht.', english: 'Oberbegriff plus Relativsatz.', breakdown: 'mit + Dativ im Relativsatz.' },
        { german: 'Das ist so ein Ding, das man zum Öffnen von Flaschen braucht.', english: 'Wenn der Oberbegriff fehlt, hilft „so ein Ding“.', breakdown: 'Relativsatz im Akkusativ.' },
        { german: 'Man benutzt es, um den Weg zu finden.', english: 'Der Zweck mit „um … zu“.', breakdown: 'um + zu + Infinitiv.' },
        { german: 'Es dient dazu, Wasser zu filtern.', english: 'Eine kürzere, formellere Variante.', breakdown: 'dienen dazu, … zu …' },
        { german: 'Man braucht es, wenn man ein Bild aufhängen will.', english: 'Der Zweck als wenn-Satz.', breakdown: 'wenn + Verb am Ende.' },
        { german: 'Es sieht aus wie ein Löffel, ist aber viel flacher.', english: 'Vergleich plus Unterschied.', breakdown: 'aussehen wie + aber.' },
        { german: 'Es ist aus Metall und ziemlich schwer.', english: 'Das Material steht mit „aus“.', breakdown: 'aus + Material.' },
        { german: 'Es ist ungefähr so groß wie ein Buch.', english: 'Ein Größenvergleich hilft immer.', breakdown: 'so groß wie.' },
        { german: 'Man findet es meistens in der Küche.', english: 'Der Ort macht die Erklärung konkret.', breakdown: 'in + Dativ.' },
        { german: 'Früher hat man es benutzt, um Briefe zu schreiben.', english: 'Auch für alte Gegenstände passt „um … zu“.', breakdown: 'Perfekt + um … zu.' },
        { german: 'Unter Nachhaltigkeit versteht man einen sparsamen Umgang mit Ressourcen.', english: 'Die formelle Definition.', breakdown: 'Unter … versteht man …' },
        { german: 'Damit kann man Löcher in die Wand bohren.', english: '„damit“ als Pronomen, nicht als Konnektor.', breakdown: 'da + mit.' },
        { german: 'Ohne dieses Gerät könnte man das nicht machen.', english: 'So zeigst du, wie wichtig es ist.', breakdown: 'ohne + Akkusativ.' },
        { german: 'Mir fällt das Wort gerade nicht ein, aber es ist rund und aus Glas.', english: 'Ehrlich sein und trotzdem weiterreden.', breakdown: 'einfallen + Dativ.' },
        { german: 'Es hat etwas mit Kochen zu tun.', english: 'Eine sehr nützliche vage Wendung.', breakdown: 'zu tun haben mit + Dativ.' },
        { german: 'Ich erkläre es noch einmal, damit du es verstehst.', english: 'Zwei verschiedene Subjekte, also „damit“.', breakdown: 'damit + Verb am Ende.' },
        { german: 'Verstehst du, was ich meine?', english: 'So prüfst du, ob die Erklärung ankam.', breakdown: 'indirekte Frage.' },
        { german: 'Das ist ein Möbelstück, auf dem man sitzt.', english: '„auf“ steht hier mit dem Dativ.', breakdown: 'auf + Dativ im Relativsatz.' }
      ],
      comparisons: [
        { concept: '„um … zu“ oder „damit“?', explanation: 'Gleiches Subjekt: um … zu. Verschiedene Subjekte: damit.' },
        { concept: '„Das ist ein Gerät“ oder „so ein Ding“?', explanation: 'Kennst du den Oberbegriff, nimm ihn. Sonst rettet „so ein Ding“ den Satz.' },
        { concept: '„aus“ oder „von“?', explanation: 'Material immer mit „aus“: aus Metall, aus Holz.' },
        { concept: 'Erklären oder aufgeben?', explanation: 'Umschreiben ist die Fähigkeit, die geprüft wird. Aufgeben kostet Punkte.' }
      ],
      quickSummary: [
        'Aufbau: Oberbegriff — Zweck — Ort.',
        'Kein Wort? Sag „so ein Ding“.',
        'Zweck mit „um … zu“ bei gleichem Subjekt.',
        'Bei verschiedenen Subjekten nimmst du „damit“.',
        '„dienen dazu, … zu …“ ist die formellere Variante.',
        'Im Relativsatz steht die Präposition vorn: mit dem.',
        'Material mit „aus“, Größe mit „so groß wie“.',
        'Umschreiben ist genau die geforderte Fähigkeit.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie lautet der Aufbau?', answer: 'Oberbegriff, Zweck, Ort.', explanation: 'So wird die Erklärung klar.' },
        { question: 'Was sagst du, wenn der Oberbegriff fehlt?', answer: 'So ein Ding.', explanation: 'Damit rettest du den Satz.' },
        { question: 'Wann nimmst du „um … zu“?', answer: 'Wenn das Subjekt gleich ist.', explanation: 'Sonst brauchst du „damit“.' },
        { question: 'Wann nimmst du „damit“?', answer: 'Wenn die Subjekte verschieden sind.', explanation: 'Ich erkläre es, damit du es verstehst.' },
        { question: 'Wie lautet die formellere Variante für den Zweck?', answer: 'Es dient dazu, … zu …', explanation: 'Gut für Texte.' },
        { question: 'Wo steht die Präposition im Relativsatz?', answer: 'Vor dem Pronomen.', explanation: 'ein Gerät, mit dem man …' },
        { question: 'Welche Präposition nennt das Material?', answer: 'aus', explanation: 'Es ist aus Metall.' },
        { question: 'Wie beschreibst du die Größe?', answer: 'so groß wie …', explanation: 'Ein Vergleich hilft immer.' },
        { question: 'Wie lautet die formelle Definition?', answer: 'Unter … versteht man …', explanation: 'Passt gut in einen Text.' },
        { question: 'Was tust du, wenn dir das Wort fehlt?', answer: 'Umschreiben und weiterreden.', explanation: 'Genau das wird geprüft.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das ist ein Gerät, ___ dem man Kaffee macht.', answer: 'mit', explanation: 'Die Präposition steht vor dem Pronomen.' },
        { sentence: 'Man benutzt es, ___ den Weg zu finden.', answer: 'um', explanation: '„um … zu“ nennt den Zweck.' },
        { sentence: 'Man benutzt es, um den Weg ___ finden.', answer: 'zu', explanation: 'Vor dem Infinitiv steht „zu“.' },
        { sentence: 'Es ___ dazu, Wasser zu filtern. (dienen)', answer: 'dient', explanation: 'Die formellere Variante.' },
        { sentence: 'Ich erkläre es noch einmal, ___ du es verstehst. (anderes Subjekt)', answer: 'damit', explanation: 'Verschiedene Subjekte.' },
        { sentence: 'Es ist ___ Metall und ziemlich schwer.', answer: 'aus', explanation: 'Das Material steht mit „aus“.' },
        { sentence: 'Es ist ungefähr so groß ___ ein Buch.', answer: 'wie', explanation: 'Zu „so groß“ gehört „wie“.' },
        { sentence: '___ Nachhaltigkeit versteht man sparsamen Umgang mit Ressourcen.', answer: 'Unter', explanation: 'Die formelle Definition.' },
        { sentence: 'Es hat etwas ___ Kochen zu tun.', answer: 'mit', explanation: '„zu tun haben mit“ plus Dativ.' },
        { sentence: 'Das ist ein Möbelstück, ___ dem man sitzt.', answer: 'auf', explanation: '„auf“ steht hier mit dem Dativ.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „um … zu“ ist richtig?', options: [
            'Man benutzt es, um Kaffee machen.',
            'Man benutzt es, um Kaffee zu machen.',
            'Man benutzt es, um zu Kaffee machen.'
          ], correctIndex: 1, explanation: '„zu“ steht vor dem Infinitiv am Ende.' },
        { question: 'Wann nimmst du „damit“ statt „um … zu“?', options: [
            'immer',
            'wenn die Subjekte verschieden sind',
            'nie'
          ], correctIndex: 1, explanation: 'Ich erkläre es, damit du es verstehst.' },
        { question: 'Welcher Relativsatz ist richtig?', options: [
            'ein Gerät, mit das man kocht',
            'ein Gerät, mit dem man kocht',
            'ein Gerät, mit der man kocht'
          ], correctIndex: 1, explanation: 'Nach „mit“ steht der Dativ.' },
        { question: 'Welche Präposition nennt das Material?', options: ['von', 'aus', 'mit'], correctIndex: 1, explanation: 'Es ist aus Metall.' },
        { question: 'Welcher Satz mit „dienen“ ist richtig?', options: [
            'Es dient zu Wasser filtern.',
            'Es dient dazu, Wasser zu filtern.',
            'Es dient für Wasser filtern.'
          ], correctIndex: 1, explanation: 'Die Wendung heißt „dienen dazu, … zu …“.' },
        { question: 'Was sagst du, wenn der Oberbegriff fehlt?', options: ['Ich weiß nicht.', 'Das ist so ein Ding, …', 'Nichts.'], correctIndex: 1, explanation: 'So rettest du den Satz.' },
        { question: 'Wie beschreibst du die Größe?', options: [
            'Es ist groß.',
            'Es ist ungefähr so groß wie ein Buch.',
            'Es ist sehr sehr groß.'
          ], correctIndex: 1, explanation: 'Ein Vergleich ist konkret.' },
        { question: 'Wie lautet die formelle Definition?', options: [
            'Unter … versteht man …',
            'Das ist so ein Ding …',
            'Damit kann man …'
          ], correctIndex: 0, explanation: 'Gut für geschriebene Texte.' },
        { question: 'Was tust du, wenn dir das Wort fehlt?', options: [
            'aufhören zu sprechen',
            'umschreiben und weiterreden',
            'die eigene Sprache benutzen'
          ], correctIndex: 1, explanation: 'Genau das wird auf B1 geprüft.' },
        { question: 'Welcher Satz ist eine gute vage Wendung?', options: [
            'Es hat etwas mit Kochen zu tun.',
            'Es ist ein Ding.',
            'Ich weiß es nicht.'
          ], correctIndex: 0, explanation: 'Damit kommst du dem Wort näher.' }
      ],
      sentenceBuild: [
        { prompt: 'Erkläre: ein Gerät, man macht damit Kaffee.', correctAnswer: 'Das ist ein Gerät, mit dem man Kaffee macht.', explanation: 'Die Präposition steht vor dem Pronomen.' },
        { prompt: 'Nenne den Zweck: den Weg finden.', correctAnswer: 'Man benutzt es, um den Weg zu finden.', explanation: '„um … zu“ bei gleichem Subjekt.' },
        { prompt: 'Sag es formeller: Es filtert Wasser. (mit „dienen dazu“)', correctAnswer: 'Es dient dazu, Wasser zu filtern.', explanation: 'Die formellere Variante.' },
        { prompt: 'Zwei Subjekte: Du erklärst es. Der andere versteht es.', correctAnswer: 'Ich erkläre es, damit du es verstehst.', explanation: 'Verschiedene Subjekte → „damit“.' },
        { prompt: 'Beschreibe Material und Größe: Metall, wie ein Buch.', correctAnswer: 'Es ist aus Metall und so groß wie ein Buch.', explanation: '„aus“ plus Vergleich.' },
        { prompt: 'Definiere formell: Nachhaltigkeit, sparsamer Umgang mit Ressourcen.', correctAnswer: 'Unter Nachhaltigkeit versteht man einen sparsamen Umgang mit Ressourcen.', explanation: 'Die feste Definitionsform.' },
        { prompt: 'Sag, dass dir das Wort fehlt: es ist rund.', correctAnswer: 'Mir fällt das Wort nicht ein, aber es ist rund.', explanation: 'Ehrlich sein und weiterreden.' }
      ]
    },
    reviewCards: [
      { front: 'Der Aufbau', back: 'Oberbegriff — Zweck — Ort' },
      { front: 'Kein Wort da?', back: 'Das ist so ein Ding, das man zum … braucht.' },
      { front: 'Zweck, gleiches Subjekt', back: 'Man benutzt es, um … zu …' },
      { front: 'Zweck, anderes Subjekt', back: 'Ich erkläre es, damit du es verstehst.' },
      { front: 'Formelle Variante', back: 'Es dient dazu, … zu …' },
      { front: 'Relativsatz', back: 'ein Gerät, mit dem man … (Präposition vorn)' },
      { front: 'Material', back: 'aus Metall, aus Holz, aus Plastik' },
      { front: 'Größe', back: 'ungefähr so groß wie ein Buch' },
      { front: 'Definition', back: 'Unter … versteht man …' },
      { front: 'Vage Wendung', back: 'Es hat etwas mit … zu tun.' }
    ],
    relatedTopics: ['b1-relative-pronouns-overview', 'b1-damit-vs-umzu-advanced', 'b1-frames-describe-and-guess', 'b1-zu-infinitive-expanded']
  })
];
