import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart3: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-connectors-consequence-contrast',
    category: 'Connectors',
    title: 'Konnektoren für Folge und Gegensatz',
    shortDescription: 'deshalb, deswegen, daher, trotzdem, dennoch, allerdings und jedoch.',
    whyItMatters: 'Auf B1 erklärst du Probleme und Gründe. Ohne Konnektoren klingt jeder Satz einzeln und abgehackt.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'writing', 'word order'],
    lesson: {
      overview: 'Mit diesen Konnektoren fließt dein Text. Aus einem Grund folgt eine Folge — oder es kommt anders, als man denkt.',
      coreRule: 'deshalb, deswegen, daher, trotzdem, dennoch, allerdings und jedoch stehen auf Position 1. Danach kommt sofort das Verb.',
      detailedExplanation: [
        'deshalb, deswegen und daher nennen die FOLGE. Sie zeigen zurück auf einen Grund, den du schon genannt hast.',
        'trotzdem und dennoch zeigen einen GEGENSATZ. Etwas passiert, obwohl man etwas anderes erwartet.',
        'allerdings und jedoch nennen eine Einschränkung. Sie stehen oft in E-Mails, Beschwerden und Berichten.',
        'Steht der Konnektor am Anfang, kommt das konjugierte Verb sofort danach.',
        'Oft kannst du einen langen weil-Satz durch einen kurzen Satz mit „deshalb“ ersetzen. Das liest sich besser.'
      ],
      structurePatterns: [
        'Grund. Deshalb + Verb + Subjekt …',
        'Problem. Trotzdem + Verb + Subjekt …',
        'Aussage. Allerdings/Jedoch + Verb + Subjekt …',
        'Hauptsatz, deshalb/deswegen/daher + Verb + Subjekt …'
      ],
      memoryTips: [
        'deshalb = die Folge. trotzdem = die Überraschung.',
        'Konnektor auf Position 1 → Verb auf Position 2.',
        '„daher“ klingt etwas formeller als „deshalb“.'
      ],
      commonMistakes: [
        { mistake: '„Deshalb ich komme später“ sagen.', whyWrong: '„Deshalb“ ist Position 1, deshalb muss das Verb auf Position 2 stehen.', correctForm: 'Deshalb komme ich später.' },
        { mistake: '„Trotzdem ich gehe zur Arbeit“ sagen.', whyWrong: '„trotzdem“ ist nicht „obwohl“. Danach kommt sofort das Verb.', correctForm: 'Trotzdem gehe ich zur Arbeit.' },
        { mistake: '„deshalb“ für einen Gegensatz benutzen.', whyWrong: '„deshalb“ nennt die Folge, nicht die Überraschung.', correctForm: 'Ich bin krank. Trotzdem gehe ich.' }
      ],
      examples: [
        { german: 'Der Zug ist ausgefallen. Deshalb komme ich später.', english: 'Der Grund steht im ersten Satz, die Folge im zweiten.', breakdown: 'Deshalb + Verb auf Position 2.' },
        { german: 'Ich habe die E-Mail nicht bekommen, deswegen konnte ich nicht antworten.', english: '„deswegen“ ist Position 1 im zweiten Satz.', breakdown: 'deswegen + Verb.' },
        { german: 'Der Antrag war unvollständig. Daher wurde er zurückgeschickt.', english: '„daher“ klingt formell — gut für geschriebene Texte.', breakdown: 'daher + Verb.' },
        { german: 'Ich bin erkältet. Trotzdem gehe ich kurz einkaufen.', english: 'Man erwartet: Er bleibt zu Hause. Aber es kommt anders.', breakdown: 'trotzdem + Verb.' },
        { german: 'Die Wohnung ist klein. Dennoch gefällt sie mir sehr.', english: '„dennoch“ ist wie „trotzdem“, aber formeller.', breakdown: 'dennoch + Verb.' },
        { german: 'Der Preis ist gut. Allerdings liegt die Wohnung weit außerhalb.', english: '„allerdings“ nennt eine wichtige Einschränkung.', breakdown: 'allerdings + Verb.' }
      ],
      comparisons: [
        { concept: '„weil“ oder „deshalb“?', explanation: '„weil“ leitet den Grund ein (Nebensatz). „deshalb“ leitet die Folge ein (Hauptsatz).' },
        { concept: '„obwohl“ oder „trotzdem“?', explanation: 'Nach „obwohl“ steht das Verb am Ende. Nach „trotzdem“ steht es sofort.' }
      ],
      quickSummary: [
        'deshalb/deswegen/daher = die Folge.',
        'trotzdem/dennoch = der Gegensatz.',
        'allerdings/jedoch = die Einschränkung.',
        'Nach allen kommt sofort das Verb.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Deshalb ich rufe später an.“', answer: 'Deshalb rufe ich später an.', explanation: '„Deshalb“ ist Position 1, danach kommt das Verb.' },
        { question: 'Welcher Konnektor zeigt einen Gegensatz: deshalb oder trotzdem?', answer: 'trotzdem', explanation: '„trotzdem“ zeigt: Es kommt anders als erwartet.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Termin wurde abgesagt. ___ brauche ich einen neuen Termin. (Folge)', answer: 'Deshalb', explanation: '„Deshalb“ nennt die Folge.' },
        { sentence: 'Ich war müde. ___ habe ich den Brief noch geschrieben. (Gegensatz)', answer: 'Trotzdem', explanation: '„Trotzdem“ zeigt den Gegensatz.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Trotzdem ich gehe zum Arzt.', 'Trotzdem gehe ich zum Arzt.', 'Trotzdem zum Arzt gehe ich.'], correctIndex: 1, explanation: 'Nach „Trotzdem“ kommt sofort das Verb.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug hatte Verspätung. Die Folge: Du hast den Termin verpasst. (mit „deshalb“)', correctAnswer: 'Der Zug hatte Verspätung, deshalb habe ich den Termin verpasst.', explanation: 'Nach „deshalb“ kommt sofort das Verb.' }
      ]
    },
    reviewCards: [
      { front: 'deshalb/deswegen/daher', back: 'Die Folge: Deshalb komme ich später.' },
      { front: 'trotzdem/dennoch', back: 'Der Gegensatz: Trotzdem komme ich.' }
    ],
    relatedTopics: ['b1-connector-effects', 'b1-obwohl-damit-sodass']
  }),
  createB1Topic({
    id: 'b1-connectors-addition-limitation',
    category: 'Connectors',
    title: 'Konnektoren für Ergänzung und Einschränkung',
    shortDescription: 'außerdem, zusätzlich, allerdings, jedoch und „zwar … aber“.',
    whyItMatters: 'In E-Mails, Beschwerden und Meinungen klingst du erwachsener, wenn du etwas ergänzt und dann klar einschränkst.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'text flow', 'formal writing'],
    lesson: {
      overview: 'Auf B1 musst du oft zwei Seiten einer Sache zeigen. Manche Konnektoren ergänzen, andere schränken ein.',
      coreRule: 'außerdem und zusätzlich ergänzen. allerdings und jedoch schränken ein. Am Satzanfang kommt danach sofort das Verb.',
      detailedExplanation: [
        '„außerdem“ ergänzt einen zweiten Punkt. Man benutzt es beim Sprechen und beim Schreiben.',
        '„zusätzlich“ heißt: Es kommt noch etwas dazu. Es steht oft in formellen Texten — bei Kosten, Dokumenten oder Bedingungen.',
        '„allerdings“ und „jedoch“ nennen eine Einschränkung oder eine Ausnahme.',
        '„zwar … aber“ zeigt beide Seiten: Der erste Teil stimmt, aber der zweite ist wichtiger.',
        'Mit diesen Konnektoren musst du nicht immer nur „und“ und „aber“ benutzen.'
      ],
      structurePatterns: [
        'Außerdem + Verb + Subjekt …',
        'Zusätzlich + Verb + Subjekt …',
        'Allerdings/Jedoch + Verb + Subjekt …',
        'Zwar + Verb + Subjekt …, aber + Subjekt + Verb …'
      ],
      memoryTips: [
        '„außerdem“ ergänzt, „allerdings“ schränkt ein.',
        '„zwar“ bereitet den Gegensatz vor, „aber“ bringt ihn.',
        'Nimm „zusätzlich“, wenn eine Bedingung, eine Gebühr oder ein Schritt DAZUkommt.'
      ],
      commonMistakes: [
        { mistake: '„Außerdem ich brauche eine Kopie“ sagen.', whyWrong: 'Nach „Außerdem“ kommt sofort das Verb.', correctForm: 'Außerdem brauche ich eine Kopie.' },
        { mistake: '„Zwar die Wohnung ist teuer“ sagen.', whyWrong: 'Steht „zwar“ vorne, muss das Verb auf Position 2 stehen.', correctForm: 'Zwar ist die Wohnung teuer, aber sie ist zentral.' },
        { mistake: 'Nach „jedoch“ am Satzanfang das Subjekt zuerst stellen.', whyWrong: '„jedoch“ funktioniert wie „trotzdem“ — danach kommt das Verb.', correctForm: 'Jedoch ist der Termin ungünstig.' }
      ],
      examples: [
        { german: 'Ich brauche einen Termin. Außerdem brauche ich eine neue Bescheinigung.', english: '„Außerdem“ ergänzt einen zweiten Punkt.', breakdown: 'Außerdem + Verb.' },
        { german: 'Zusätzlich müssen Sie den Mietvertrag mitbringen.', english: 'So klingt eine offizielle Anweisung.', breakdown: 'Zusätzlich + Verb.' },
        { german: 'Der Kurs gefällt mir. Allerdings ist er ziemlich teuer.', english: '„Allerdings“ schränkt das Positive ein.', breakdown: 'Allerdings + Verb.' },
        { german: 'Die Antwort war freundlich. Jedoch war sie nicht hilfreich.', english: '„Jedoch“ klingt formell und geschrieben.', breakdown: 'Jedoch + Verb.' },
        { german: 'Zwar habe ich schon angerufen, aber ich habe niemanden erreicht.', english: 'Beide Seiten: Ich habe angerufen — aber ohne Erfolg.', breakdown: 'zwar … aber.' },
        { german: 'Der Job ist interessant, aber die Arbeitszeiten sind schwierig.', english: 'Nach „aber“ bleibt die normale Wortstellung.', breakdown: 'aber + Subjekt + Verb.' }
      ],
      comparisons: [
        { concept: '„außerdem“ oder „zusätzlich“?', explanation: '„außerdem“ ergänzt allgemein. „zusätzlich“ heißt: Es kommt noch etwas dazu.' },
        { concept: '„aber“ oder „jedoch“?', explanation: '„aber“ ist normal und häufig. „jedoch“ klingt formeller und geschrieben.' }
      ],
      quickSummary: [
        'außerdem und zusätzlich ergänzen.',
        'allerdings und jedoch schränken ein.',
        '„zwar … aber“ zeigt beide Seiten.',
        'Am Satzanfang kommt danach sofort das Verb.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Außerdem ich habe eine Frage.“', answer: 'Außerdem habe ich eine Frage.', explanation: 'Nach „Außerdem“ kommt das Verb.' }
      ],
      fillInTheBlank: [
        { sentence: '___ ist die Wohnung klein, aber sie ist sehr hell.', answer: 'Zwar', explanation: '„Zwar“ bereitet den Gegensatz mit „aber“ vor.' }
      ],
      multipleChoice: [
        { question: 'Welcher Konnektor sagt: Es kommt noch etwas dazu?', options: ['jedoch', 'zusätzlich', 'trotzdem'], correctIndex: 1, explanation: '„zusätzlich“ ergänzt etwas Neues.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Antwort war schnell. Die Einschränkung: Sie war nicht klar. (mit „jedoch“)', correctAnswer: 'Die Antwort war schnell, jedoch war sie nicht klar.', explanation: 'Nach „jedoch“ kommt sofort das Verb.' }
      ]
    },
    reviewCards: [
      { front: 'Wortstellung nach „außerdem“', back: 'Außerdem brauche ich …' },
      { front: '„zwar … aber“', back: 'Zwar ist es teuer, aber es ist wichtig.' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-paired-connectors',
    category: 'Connectors',
    title: 'Doppel-Konnektoren',
    shortDescription: 'entweder … oder, weder … noch, sowohl … als auch und nicht nur … sondern auch.',
    whyItMatters: 'Mit diesen Paaren vergleichst du Möglichkeiten, lehnst beide ab oder zeigst eine ausgewogene Meinung.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'comparison', 'text flow'],
    lesson: {
      overview: 'Doppel-Konnektoren verbinden zwei gleichwertige Ideen. Du brauchst sie für Auswahl, für Listen und für stärkere Argumente.',
      coreRule: 'Beide Teile müssen grammatisch gleich sein: Nomen mit Nomen, Verb mit Verb, Satz mit Satz.',
      detailedExplanation: [
        '„entweder … oder“ zeigt eine Auswahl zwischen zwei Möglichkeiten.',
        '„weder … noch“ verneint BEIDE Möglichkeiten. Deshalb darf kein zusätzliches „nicht“ dazu.',
        '„sowohl … als auch“ nennt zwei positive Dinge. Es steht oft in formellen Beschreibungen.',
        '„nicht nur … sondern auch“ nennt zwei Dinge — und der zweite Teil ist stärker oder wichtiger.',
        'Diese Paare klingen erwachsener, als immer nur „und“, „oder“ und „nicht“ zu benutzen.'
      ],
      structurePatterns: [
        'Entweder + A + oder + B',
        'Weder + A + noch + B',
        'Sowohl + A + als auch + B',
        'Nicht nur + A + sondern auch + B'
      ],
      memoryTips: [
        '„weder“ heißt schon „nicht“ — setz kein zweites „nicht“ dazu.',
        '„sowohl“ ist positiv, „weder“ ist negativ.',
        'Beide Seiten müssen grammatisch gleich aussehen.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe weder Zeit noch nicht Geld“ sagen.', whyWrong: '„weder … noch“ verneint schon beide Teile.', correctForm: 'Ich habe weder Zeit noch Geld.' },
        { mistake: '„Sowohl der Chef und die Kollegin“ sagen.', whyWrong: '„sowohl“ gehört zu „als auch“, nicht zu „und“.', correctForm: 'Sowohl der Chef als auch die Kollegin kommen.' },
        { mistake: '„Nicht nur ich brauche Hilfe, sondern auch Dokumente“ sagen.', whyWrong: 'Die zwei Teile passen grammatisch nicht zusammen.', correctForm: 'Ich brauche nicht nur Hilfe, sondern auch Dokumente.' }
      ],
      examples: [
        { german: 'Entweder rufe ich heute an oder ich schreibe morgen eine E-Mail.', english: 'Zwei Möglichkeiten zur Auswahl.', breakdown: 'entweder … oder.' },
        { german: 'Wir können entweder den früheren Zug nehmen oder später fahren.', english: 'Auch hier: eine Auswahl.', breakdown: 'entweder … oder.' },
        { german: 'Ich habe weder eine Antwort noch eine Bestätigung bekommen.', english: 'Beides fehlt — und kein zusätzliches „nicht“.', breakdown: 'weder … noch verneint beides.' },
        { german: 'Der Kurs ist sowohl praktisch als auch gut organisiert.', english: 'Zwei positive Eigenschaften.', breakdown: 'sowohl … als auch.' },
        { german: 'Sie spricht sowohl mit dem Vermieter als auch mit der Hausverwaltung.', english: 'Beide Teile sind grammatisch gleich gebaut.', breakdown: 'sowohl … als auch (mit Präposition).' },
        { german: 'Ich muss nicht nur das Formular ausfüllen, sondern auch einen Nachweis hochladen.', english: 'Der zweite Teil bringt eine zusätzliche Pflicht.', breakdown: 'nicht nur … sondern auch.' }
      ],
      comparisons: [
        { concept: '„sowohl … als auch“ oder „nicht nur … sondern auch“?', explanation: 'Beide nennen zwei Dinge. Bei „nicht nur … sondern auch“ ist der zweite Teil wichtiger.' }
      ],
      quickSummary: [
        'entweder … oder = eine Auswahl.',
        'weder … noch = beides nicht.',
        'sowohl … als auch = beides ja.',
        'Beide Seiten müssen grammatisch gleich sein.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „weder Zeit noch nicht Geld“', answer: 'weder Zeit noch Geld', explanation: 'Nach „weder“ kommt kein zusätzliches „nicht“.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sowohl meine Kollegin ___ auch mein Chef kommen zur Besprechung.', answer: 'als', explanation: 'Das Paar heißt „sowohl … als auch“.' }
      ],
      multipleChoice: [
        { question: 'Welches Paar verneint BEIDE Möglichkeiten?', options: ['entweder … oder', 'weder … noch', 'nicht nur … sondern auch'], correctIndex: 1, explanation: '„weder … noch“ verneint beide Teile.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du brauchst einen Termin — und zusätzlich eine Bestätigung. (mit „nicht nur … sondern auch“)', correctAnswer: 'Ich brauche nicht nur einen Termin, sondern auch eine Bestätigung.', explanation: 'Beide Teile sind Nomen im Akkusativ.' }
      ]
    },
    reviewCards: [
      { front: 'weder … noch', back: 'Beides nicht — und kein zusätzliches „nicht“.' },
      { front: 'sowohl … als auch', back: 'Beides ja.' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-everyday-opinions-agreement']
  }),
  createB1Topic({
    id: 'b1-einerseits-text-flow',
    category: 'Connectors',
    title: 'Einerseits … andererseits',
    shortDescription: 'Beide Seiten zeigen — und deine Meinung gut begründen.',
    whyItMatters: 'In der B1-Prüfung und in echten E-Mails musst du oft Vorteile UND Nachteile nennen.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-connectors-addition-limitation'],
    tags: ['opinion', 'writing', 'connectors'],
    lesson: {
      overview: '„einerseits … andererseits“ zeigt die zwei Seiten einer Situation.',
      coreRule: '„einerseits“ nennt die erste Seite, „andererseits“ die zweite. Nach beiden kommt sofort das Verb.',
      detailedExplanation: [
        '„einerseits“ nennt ein Argument, einen Vorteil oder eine Tatsache.',
        '„andererseits“ nennt den Gegenpunkt.',
        'In geschriebenen Texten wirkt dein Argument dadurch geordnet und fair.',
        'Du kannst es mit Meinungsausdrücken kombinieren: meiner Meinung nach, ich finde, ich halte das für …',
        'Benutze es nicht in jeder kurzen Antwort — nur, wenn es wirklich zwei Seiten gibt.'
      ],
      structurePatterns: [
        'Einerseits + Verb + Subjekt …, andererseits + Verb + Subjekt …',
        'Einerseits ist …, andererseits ist …',
        'Auf der einen Seite …, auf der anderen Seite …',
        'Meiner Meinung nach + Verb + Subjekt …'
      ],
      memoryTips: [
        '„einerseits“ = die eine Hand, „andererseits“ = die andere Hand.',
        'Nimm es für echte Gegensätze, nicht für eine Liste.',
        'Konnektor auf Position 1 → Verb auf Position 2.'
      ],
      commonMistakes: [
        { mistake: '„Einerseits die Wohnung ist zentral“ sagen.', whyWrong: 'Nach „einerseits“ kommt sofort das Verb.', correctForm: 'Einerseits ist die Wohnung zentral.' },
        { mistake: '„andererseits“ ohne echten Gegensatz benutzen.', whyWrong: '„andererseits“ muss den ersten Punkt wirklich ausgleichen.', correctForm: 'Einerseits ist sie teuer, andererseits liegt sie zentral.' },
        { mistake: 'Nach „andererseits“ noch ein „aber“ setzen.', whyWrong: '„andererseits“ zeigt den Gegensatz schon selbst.', correctForm: 'Andererseits sind die Nebenkosten niedrig.' }
      ],
      examples: [
        { german: 'Einerseits ist die Wohnung teuer, andererseits liegt sie sehr zentral.', english: 'Ein Nachteil und ein Vorteil — schön ausgeglichen.', breakdown: 'Nach beiden Konnektoren kommt das Verb.' },
        { german: 'Einerseits möchte ich den Job, andererseits sind die Arbeitszeiten schwierig.', english: 'Zwei Seiten einer Entscheidung.', breakdown: 'einerseits … andererseits.' },
        { german: 'Auf der einen Seite ist Online-Lernen flexibel, auf der anderen Seite fehlt mir der direkte Kontakt.', english: 'Der gleiche Gedanke mit anderen Worten.', breakdown: 'Alternative Formulierung.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Radwege bauen.', english: 'Nach „Meiner Meinung nach“ kommt sofort das Verb.', breakdown: 'Meinungsausdruck + Verb.' },
        { german: 'Ich halte den Vorschlag für sinnvoll, weil er Kosten spart.', english: 'Eine Meinung mit einem Grund — genau das erwartet die Prüfung.', breakdown: 'Meinung + weil-Satz.' },
        { german: 'Trotz der Nachteile finde ich die Lösung praktisch.', english: 'Ein kurzer, ausgewogener Schluss.', breakdown: 'trotz + Genitiv, dann das Verb.' }
      ],
      comparisons: [
        { concept: '„einerseits“ oder „zwar“?', explanation: '„einerseits … andererseits“ zeigt beide Seiten gleich stark. Bei „zwar … aber“ ist der zweite Punkt wichtiger.' }
      ],
      quickSummary: [
        '„einerseits … andererseits“ zeigt zwei Seiten.',
        'Nach beiden kommt sofort das Verb.',
        'Eine gute B1-Meinung hat einen Grund.',
        'Nimm es nur bei einem echten Gegensatz.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Einerseits die Miete ist hoch.“', answer: 'Einerseits ist die Miete hoch.', explanation: 'Nach „einerseits“ kommt das Verb.' }
      ],
      fillInTheBlank: [
        { sentence: 'Einerseits ist der Kurs teuer, ___ ist er sehr gut.', answer: 'andererseits', explanation: '„andererseits“ nennt die zweite Seite.' }
      ],
      multipleChoice: [
        { question: 'Welches Paar zeigt zwei Seiten einer Sache?', options: ['einerseits … andererseits', 'weder … noch', 'seitdem … nachdem'], correctIndex: 0, explanation: '„einerseits … andererseits“ stellt beide Seiten dar.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Job ist interessant. Aber er ist weit weg. (mit „einerseits … andererseits“)', correctAnswer: 'Einerseits ist der Job interessant, andererseits ist er weit weg.', explanation: 'Nach beiden Konnektoren kommt sofort das Verb.' }
      ]
    },
    reviewCards: [
      { front: '„einerseits … andererseits“', back: 'Zeigt beide Seiten einer Sache.' },
      { front: 'Meinung ausdrücken', back: 'Meiner Meinung nach sollte …' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-everyday-opinions-agreement']
  }),
  createB1Topic({
    id: 'b1-adjective-comparison-review',
    category: 'Adjectives',
    title: 'Der Vergleich — Wiederholung für B1',
    shortDescription: 'Komparativ und Superlativ sicher benutzen — in Meinungen und Beschreibungen.',
    whyItMatters: 'Auf B1 vergleichst du ständig: Wohnungen, Kurse, Jobs, Produkte und Städte.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-comparative-superlative-irregular'],
    tags: ['adjectives', 'comparison', 'opinions'],
    lesson: {
      overview: 'Auf B1 sagst du nicht nur „größer“ oder „kleiner“. Du vergleichst Möglichkeiten und begründest deine Entscheidung.',
      coreRule: 'Ungleich: Komparativ + „als“. Gleich: „so … wie“. Superlativ ohne Nomen: „am … -sten“.',
      detailedExplanation: [
        'Die meisten Adjektive bekommen im Komparativ ein -er: schneller, billiger, wichtiger.',
        'Viele kurze Adjektive bekommen zusätzlich einen Umlaut: alt → älter, groß → größer, jung → jünger.',
        'Für einen Unterschied nimmst du „als“: größer als, besser als, teurer als.',
        'Für Gleichheit nimmst du „so … wie“: so teuer wie, so gut wie.',
        'Steht kein Nomen dahinter, nimmst du den Superlativ mit „am“: am besten, am liebsten, am wichtigsten.'
      ],
      structurePatterns: [
        'Adjektiv + -er + als',
        'so + Adjektiv + wie',
        'am + Adjektiv + -sten',
        'der/die/das + Adjektiv mit Endung + Nomen'
      ],
      memoryTips: [
        'Unterschied → „als“. Gleichheit → „wie“.',
        'Ohne Nomen ist „am besten“ einfacher als „der beste“.',
        '„gern“ wird zu „lieber“ und „am liebsten“.'
      ],
      commonMistakes: [
        { mistake: '„größer wie“ sagen.', whyWrong: 'Bei einem Unterschied steht „als“.', correctForm: 'größer als' },
        { mistake: '„mehr gut“ sagen.', whyWrong: '„gut“ hat einen unregelmäßigen Komparativ.', correctForm: 'besser' },
        { mistake: '„am gutesten“ sagen.', whyWrong: '„gut“ hat auch einen unregelmäßigen Superlativ.', correctForm: 'am besten' }
      ],
      examples: [
        { german: 'Diese Wohnung ist größer als meine alte Wohnung.', english: 'Ein Unterschied → „als“.', breakdown: 'Komparativ + als.' },
        { german: 'Der neue Kurs ist genauso teuer wie der alte.', english: 'Gleichheit → „genauso … wie“.', breakdown: 'so/genauso … wie.' },
        { german: 'Ich finde den zweiten Termin besser.', english: 'gut → besser (unregelmäßig).', breakdown: 'unregelmäßiger Komparativ.' },
        { german: 'Am wichtigsten ist die Krankenversicherung.', english: 'Hier steht kein Nomen dahinter → „am wichtigsten“.', breakdown: 'Superlativ mit „am“.' },
        { german: 'Ich arbeite lieber vormittags als abends.', english: 'gern → lieber.', breakdown: 'gern → lieber → am liebsten.' },
        { german: 'Der schnellste Weg ist die U-Bahn.', english: 'Hier steht ein Nomen dahinter → das Adjektiv braucht eine Endung.', breakdown: 'Superlativ vor dem Nomen.' }
      ],
      quickSummary: [
        'Unterschied → „als“.',
        'Gleichheit → „so/genauso … wie“.',
        'gut/besser/am besten und gern/lieber/am liebsten musst du können.',
        'Vor einem Nomen braucht der Superlativ eine Endung.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „besser wie“', answer: 'besser als', explanation: 'Bei einem Unterschied steht „als“.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der neue Job ist interessanter ___ der alte.', answer: 'als', explanation: 'Ein Unterschied → „als“.' }
      ],
      multipleChoice: [
        { question: 'Wie heißt der Superlativ von „gut“?', options: ['am gutesten', 'am besten', 'mehr gut'], correctIndex: 1, explanation: '„gut“ ist unregelmäßig.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug ist schnell. Der Bus ist langsamer. (mit Komparativ)', correctAnswer: 'Der Zug ist schneller als der Bus.', explanation: 'Komparativ + als.' }
      ]
    },
    reviewCards: [
      { front: 'Wort für den Unterschied', back: 'als' },
      { front: 'Wort für die Gleichheit', back: 'so/genauso … wie' }
    ],
    relatedTopics: ['b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-adjective-endings-all-patterns',
    category: 'Adjectives',
    title: 'Adjektivendungen in allen drei Mustern',
    shortDescription: 'Die Endungen nach der/die/das, nach ein/eine und ganz ohne Artikel.',
    whyItMatters: 'Mit den richtigen Endungen wird dein geschriebenes Deutsch viel klarer — besonders in formellen E-Mails.',
    difficulty: 'hard',
    estimatedMinutes: 34,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'cases', 'declension'],
    lesson: {
      overview: 'Auf B1 stehen die Adjektive in längeren Ausdrücken: der neue Mietvertrag, einen wichtigen Nachweis, mit gutem Grund.',
      coreRule: 'Zeigt der Artikel Genus und Fall klar, endet das Adjektiv meistens auf -e oder -en. Zeigt der Artikel nichts, trägt das Adjektiv das Signal.',
      detailedExplanation: [
        'Nach der/die/das trägt der Artikel das Signal. Das Adjektiv ist dann schwach: der neue Vertrag, mit dem neuen Vertrag.',
        'Nach „ein“ fehlt manchmal das Signal. Dann muss das Adjektiv helfen: ein neuer Vertrag, ein neues Formular.',
        'Ohne Artikel trägt das Adjektiv das Signal ganz allein: mit gutem Grund, frische Luft, kaltes Wasser.',
        'Der Dativ Plural ist einfach: mit den neuen Kollegen, mit neuen Kollegen.',
        'Lerne auf B1 die häufigen Muster — nicht die ganze Tabelle auf einmal.'
      ],
      structurePatterns: [
        'der/die/das + Adjektiv auf -e/-en + Nomen',
        'ein/eine/ein + Adjektiv mit Signal + Nomen',
        'ohne Artikel + starke Adjektivendung + Nomen',
        'Im Dativ endet das Adjektiv nach einem Artikel fast immer auf -en'
      ],
      memoryTips: [
        'Frag dich: Wer trägt das Signal — der Artikel oder das Adjektiv?',
        'Der Dativ liebt die Endung -en.',
        'Übe echte Ausdrücke: wichtiger Termin, neue Adresse, mit gutem Grund.'
      ],
      commonMistakes: [
        { mistake: '„ein neue Vertrag“ sagen.', whyWrong: '„ein“ zeigt hier nichts. Das Adjektiv braucht das -er.', correctForm: 'ein neuer Vertrag' },
        { mistake: '„mit gut Grund“ sagen.', whyWrong: 'Ohne Artikel braucht der Dativ maskulin die Endung -em.', correctForm: 'mit gutem Grund' },
        { mistake: '„die alten Wohnung“ sagen.', whyWrong: 'Nach „die“ im Nominativ feminin endet das Adjektiv auf -e.', correctForm: 'die alte Wohnung' }
      ],
      examples: [
        { german: 'Der neue Mietvertrag liegt auf dem Tisch.', english: 'Der Artikel zeigt alles → das Adjektiv endet auf -e.', breakdown: 'der + neue.' },
        { german: 'Ich habe einen wichtigen Nachweis vergessen.', english: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.', breakdown: 'einen + wichtigen.' },
        { german: 'Wir suchen eine helle Wohnung mit niedrigen Nebenkosten.', english: 'Zwei Muster in einem Satz: eine helle + Dativ Plural mit -en.', breakdown: 'eine helle; mit niedrigen.' },
        { german: 'Mit gutem Grund habe ich den Termin verschoben.', english: 'Ohne Artikel trägt das Adjektiv das Signal: -em für den Dativ.', breakdown: 'ohne Artikel, Dativ maskulin → gutem.' },
        { german: 'Frische Luft hilft mir bei Kopfschmerzen.', english: 'Ohne Artikel, feminin Nominativ → frische.', breakdown: 'ohne Artikel, feminin.' },
        { german: 'Das ausgefüllte Formular muss unterschrieben werden.', english: 'Auch ein Partizip bekommt vor dem Nomen eine Endung.', breakdown: 'das + ausgefüllte.' }
      ],
      quickSummary: [
        'Nach der/die/das ist das Adjektiv schwach.',
        'Nach „ein“ muss das Adjektiv manchmal das Signal tragen.',
        'Ohne Artikel trägt das Adjektiv das Signal allein.',
        'Der Dativ endet fast immer auf -en oder -em.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „ein wichtig Termin“', answer: 'ein wichtiger Termin', explanation: '„ein“ zeigt nichts → das Adjektiv braucht -er.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich brauche einen neu___ Ausweis.', answer: 'en', explanation: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['mit gutem Grund', 'mit guter Grund', 'mit guten Grund'], correctIndex: 0, explanation: 'Ohne Artikel, Dativ maskulin → gutem Grund.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du brauchst eine neue Bescheinigung.', correctAnswer: 'Ich brauche eine neue Bescheinigung.', explanation: 'Feminin im Akkusativ: eine neue.' }
      ]
    },
    reviewCards: [
      { front: '„ein“ + Adjektiv, maskulin Nominativ', back: 'ein neuer Vertrag' },
      { front: 'Dativ maskulin ohne Artikel', back: 'mit gutem Grund' }
    ],
    relatedTopics: ['b1-adjective-nominalization', 'b1-genitive-intro-articles']
  }),
  createB1Topic({
    id: 'b1-participles-as-adjectives',
    category: 'Adjectives',
    title: 'Partizipien als Adjektive',
    shortDescription: 'Partizip II und Partizip I vor dem Nomen: das geöffnete Fenster, ein passender Termin.',
    whyItMatters: 'In offiziellen Texten stehen sie überall: unterschriebene Formulare, geschlossene Schalter, fehlende Unterlagen.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-adjective-endings-all-patterns', 'b1-perfekt-vs-praeteritum'],
    tags: ['adjectives', 'participles', 'formal German'],
    lesson: {
      overview: 'Ein Partizip kann vor einem Nomen wie ein Adjektiv stehen. Es beschreibt ein Ergebnis oder eine Eigenschaft.',
      coreRule: 'Das Partizip II zeigt ein fertiges Ergebnis. Das Partizip I zeigt etwas Aktives. Beide bekommen vor dem Nomen eine Adjektivendung.',
      detailedExplanation: [
        'Partizip II: geöffnet, gekauft, unterschrieben, ausgefüllt. Die Handlung ist fertig.',
        'Partizip I bildest du mit Verb + -d: passend, fehlend, dringend. Es beschreibt etwas Aktives.',
        'Vor einem Nomen bekommen beide die normale Adjektivendung: das geöffnete Fenster, die fehlenden Unterlagen.',
        'Diese Struktur steht oft in offiziellen Briefen, weil sie viel Information kurz zusammenfasst.',
        'Du musst sie nicht ständig selbst benutzen — aber du musst sie erkennen.'
      ],
      structurePatterns: [
        'der/die/das + Partizip II + Endung + Nomen',
        'ein/eine/ein + Partizip II + Endung + Nomen',
        'Partizip I: Verbstamm + -end + Endung',
        'Plural: die fehlenden Unterlagen'
      ],
      memoryTips: [
        'Das Partizip II fühlt sich fertig an.',
        'Das Partizip I fühlt sich aktiv an.',
        'Auch nach dem Partizip gelten die normalen Adjektivendungen.'
      ],
      commonMistakes: [
        { mistake: '„das geöffnet Fenster“ sagen.', whyWrong: 'Vor dem Nomen braucht das Partizip eine Endung.', correctForm: 'das geöffnete Fenster' },
        { mistake: '„die fehlende Unterlagen“ sagen.', whyWrong: 'Nach „die“ im Plural endet es auf -en.', correctForm: 'die fehlenden Unterlagen' },
        { mistake: '„ein passen Termin“ sagen.', whyWrong: 'Das Partizip I braucht ein -d und dann die Endung.', correctForm: 'ein passender Termin' }
      ],
      examples: [
        { german: 'Das ausgefüllte Formular liegt im Umschlag.', english: 'Das Formular ist schon fertig ausgefüllt.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Bitte bringen Sie den unterschriebenen Vertrag mit.', english: 'Nach „den“ im Akkusativ endet es auf -en.', breakdown: 'den + unterschriebenen.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'Partizip I: Die Unterlagen fehlen gerade.', breakdown: 'fehlend + Endung -en (Plural).' },
        { german: 'Ich suche einen passenden Termin.', english: '„passend“ kommt vom Verb „passen“.', breakdown: 'passend + Endung -en.' },
        { german: 'Der geschlossene Schalter öffnet erst morgen.', english: 'Der Schalter ist zu — ein fertiger Zustand.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Das gekaufte Ticket kann nicht erstattet werden.', english: 'So klingt ein offizieller Text.', breakdown: 'Partizip II + Endung -e.' }
      ],
      quickSummary: [
        'Partizip II als Adjektiv = ein fertiges Ergebnis.',
        'Partizip I als Adjektiv = etwas Aktives.',
        'Beide brauchen vor dem Nomen eine Endung.',
        'Sehr häufig im formellen Deutsch.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „die fehlende Unterlagen“', answer: 'die fehlenden Unterlagen', explanation: 'Nach „die“ im Plural endet es auf -en.' }
      ],
      fillInTheBlank: [
        { sentence: 'Bitte bringen Sie den unterschrieben___ Vertrag mit.', answer: 'en', explanation: 'Nach „den“ im Akkusativ endet es auf -en.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['das ausgefüllte Formular', 'das ausfüllen Formular', 'das Formular ausgefüllt'], correctIndex: 0, explanation: 'Das Partizip II braucht vor dem Nomen eine Endung.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du suchst einen Termin, der passt. (mit „passend“)', correctAnswer: 'Ich suche einen passenden Termin.', explanation: 'Nach „einen“ im Akkusativ endet „passend“ auf -en.' }
      ]
    },
    reviewCards: [
      { front: 'Der Vertrag ist unterschrieben', back: 'der unterschriebene Vertrag / den unterschriebenen Vertrag' },
      { front: 'Die Unterlagen fehlen', back: 'die fehlenden Unterlagen' }
    ],
    relatedTopics: ['b1-passive-present-praeteritum', 'b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-adjective-preposition-patterns',
    category: 'Adjectives',
    title: 'Adjektive mit Präposition',
    shortDescription: 'Feste Ausdrücke wie stolz auf, interessiert an, zufrieden mit und verantwortlich für.',
    whyItMatters: 'Damit sprichst du über Gefühle, Meinungen, Verantwortung und Zufriedenheit.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-verbs-with-prepositions-depth'],
    tags: ['adjectives', 'prepositions', 'cases'],
    lesson: {
      overview: 'Manche Adjektive haben eine feste Präposition — genau wie viele Verben. Die Präposition bestimmt den Fall.',
      coreRule: 'Lerne Adjektiv + Präposition + Fall zusammen: stolz auf + Akkusativ, interessiert an + Dativ, zufrieden mit + Dativ, verantwortlich für + Akkusativ.',
      detailedExplanation: [
        'stolz auf + Akkusativ: Du freust dich über etwas, das du geschafft hast.',
        'interessiert an + Dativ: Ein Thema, eine Stelle oder eine Wohnung findest du interessant.',
        'zufrieden mit + Dativ: Ein Service, ein Ergebnis oder eine Situation ist gut für dich.',
        'verantwortlich für + Akkusativ: Eine Person kümmert sich um eine Aufgabe oder einen Bereich.',
        'Diese Ausdrücke brauchst du im Vorstellungsgespräch, beim Kundenservice und in Beschwerden.'
      ],
      structurePatterns: [
        'stolz auf + Akkusativ',
        'interessiert an + Dativ',
        'zufrieden mit + Dativ',
        'verantwortlich für + Akkusativ'
      ],
      memoryTips: [
        'Übersetze die Präposition nicht aus deiner Sprache.',
        'Lerne den Fall immer gleich mit.',
        '„für“ steht mit dem Akkusativ. „mit“ und „an“ stehen hier mit dem Dativ.'
      ],
      commonMistakes: [
        { mistake: '„interessiert für Deutsch“ sagen.', whyWrong: 'Das Adjektiv „interessiert“ steht mit „an“ + Dativ.', correctForm: 'interessiert an Deutsch / an der Stelle' },
        { mistake: '„zufrieden über den Service“ sagen.', whyWrong: '„zufrieden“ steht mit „mit“ + Dativ.', correctForm: 'zufrieden mit dem Service' },
        { mistake: '„verantwortlich für dem Bereich“ sagen.', whyWrong: '„für“ steht mit dem Akkusativ.', correctForm: 'verantwortlich für den Bereich' }
      ],
      examples: [
        { german: 'Ich bin stolz auf meine Fortschritte.', english: 'stolz auf + Akkusativ.', breakdown: 'auf + Akkusativ.' },
        { german: 'Sie ist an der Stelle interessiert.', english: 'interessiert an + Dativ.', breakdown: 'an + Dativ.' },
        { german: 'Wir sind mit dem Service zufrieden.', english: 'zufrieden mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Wer ist für die Anmeldung verantwortlich?', english: 'verantwortlich für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Ich bin dankbar für Ihre Hilfe.', english: 'dankbar für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Der Vermieter ist mit der Reparatur einverstanden.', english: 'einverstanden mit + Dativ.', breakdown: 'mit + Dativ.' }
      ],
      quickSummary: [
        'Viele Adjektive haben eine feste Präposition.',
        'Die Präposition bestimmt den Fall.',
        'Lerne den ganzen Ausdruck auswendig.',
        'Sehr häufig in formellen Situationen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche Präposition: zufrieden ___ dem Service?', answer: 'mit', explanation: 'zufrieden mit + Dativ.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich bin interessiert ___ der Wohnung.', answer: 'an', explanation: 'interessiert an + Dativ.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['stolz mit meine Arbeit', 'stolz auf meine Arbeit', 'stolz an meiner Arbeit'], correctIndex: 1, explanation: 'stolz auf + Akkusativ.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Ergebnis ist gut für dich. (mit „zufrieden mit“)', correctAnswer: 'Ich bin mit dem Ergebnis zufrieden.', explanation: 'zufrieden mit + Dativ.' }
      ]
    },
    reviewCards: [
      { front: 'interessiert', back: 'interessiert an + Dativ' },
      { front: 'verantwortlich', back: 'verantwortlich für + Akkusativ' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-verbs-with-prepositions-depth']
  }),
  createB1Topic({
    id: 'b1-relative-pronouns-overview',
    category: 'Pronouns',
    title: 'Die Relativpronomen im Überblick',
    shortDescription: 'der, die, das, den, dem, der, denen — alle Formen auf einen Blick.',
    whyItMatters: 'Mit Relativsätzen verbindest du zwei Ideen: der Arzt, der mir geholfen hat; das Formular, das ich ausgefüllt habe.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-relative-clauses-core'],
    tags: ['relative clauses', 'pronouns', 'subordinate clauses'],
    lesson: {
      overview: 'Die Relativpronomen sehen fast aus wie die Artikel. Aber ihren Fall bekommen sie aus ihrer Rolle IM Relativsatz.',
      coreRule: 'Genus und Numerus kommen vom Nomen. Der Fall kommt aus der Rolle im Relativsatz.',
      detailedExplanation: [
        'Genus und Numerus kommen vom Nomen vor dem Komma: der Mann, die Frau, das Formular, die Dokumente.',
        'Der Fall kommt aus der Rolle im Relativsatz. Ist das Pronomen das direkte Objekt, steht es im Akkusativ.',
        'Im Dativ heißen die Formen: dem (maskulin/neutral), der (feminin), denen (Plural).',
        'Das konjugierte Verb steht am Ende des Relativsatzes.',
        'Auf B1 sind Relativsätze der beste Weg, damit dein Deutsch verbunden und klar klingt.'
      ],
      structurePatterns: [
        'Nomen, der/die/das + … + Verb',
        'Nomen, den/die/das + Subjekt + … + Verb',
        'Nomen, dem/der/denen + Subjekt + … + Verb',
        'Präposition + Relativpronomen + … + Verb'
      ],
      memoryTips: [
        'Erst das Nomen suchen, dann die Rolle im Relativsatz.',
        'Im Dativ Plural heißt es „denen“.',
        'Im Relativsatz steht das Verb immer am Ende.'
      ],
      commonMistakes: [
        { mistake: '„Der Mann, der ich gesehen habe“ sagen.', whyWrong: 'Im Relativsatz ist der Mann das direkte Objekt.', correctForm: 'Der Mann, den ich gesehen habe' },
        { mistake: '„Die Frau, die ich geholfen habe“ sagen.', whyWrong: '„helfen“ steht mit dem Dativ.', correctForm: 'Die Frau, der ich geholfen habe' },
        { mistake: '„Die Kollegen, denen ich kenne“ sagen.', whyWrong: '„kennen“ steht mit dem Akkusativ — im Plural also „die“.', correctForm: 'Die Kollegen, die ich kenne' }
      ],
      examples: [
        { german: 'Das ist der Arzt, der mir geholfen hat.', english: 'Der Arzt hilft — er ist das Subjekt im Relativsatz.', breakdown: 'Nominativ maskulin → der.' },
        { german: 'Das ist der Arzt, den ich gestern gesehen habe.', english: 'Ich habe ihn gesehen — er ist das Objekt.', breakdown: 'Akkusativ maskulin → den.' },
        { german: 'Die Sachbearbeiterin, der ich geschrieben habe, ist heute nicht da.', english: 'Man schreibt jemandem — also Dativ.', breakdown: 'Dativ feminin → der.' },
        { german: 'Das Formular, das ich ausgefüllt habe, war falsch.', english: 'Ich habe es ausgefüllt — Akkusativ neutral.', breakdown: 'Akkusativ neutral → das.' },
        { german: 'Die Kollegen, denen ich geholfen habe, bedanken sich.', english: '„helfen“ + Dativ Plural → denen.', breakdown: 'Dativ Plural → denen.' },
        { german: 'Die Wohnung, in der wir wohnen, ist ruhig.', english: 'Die Präposition steht vor dem Relativpronomen.', breakdown: 'in + Dativ feminin → in der.' }
      ],
      quickSummary: [
        'Das Relativpronomen zeigt zurück auf ein Nomen.',
        'Genus und Numerus kommen vom Nomen.',
        'Der Fall kommt aus der Rolle im Relativsatz.',
        'Das Verb steht am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Der Mann, der ich gesehen habe“', answer: 'Der Mann, den ich gesehen habe', explanation: 'Akkusativ maskulin → den.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Kollegin, ___ ich geholfen habe, ist freundlich.', answer: 'der', explanation: '„helfen“ + Dativ; feminin Dativ → der.' }
      ],
      multipleChoice: [
        { question: 'Wie heißt das Relativpronomen im Dativ Plural?', options: ['die', 'denen', 'dessen'], correctIndex: 1, explanation: 'Im Dativ Plural heißt es „denen“.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Formular war lang. Du hast es ausgefüllt. (als Relativsatz)', correctAnswer: 'Das Formular, das ich ausgefüllt habe, war lang.', explanation: 'Akkusativ neutral → das.' }
      ]
    },
    reviewCards: [
      { front: 'Relativpronomen im Dativ Plural', back: 'denen' },
      { front: 'Relativpronomen maskulin, Akkusativ', back: 'den' }
    ],
    relatedTopics: ['b1-relative-clauses-core', 'b1-relative-dative-plural']
  }),
  createB1Topic({
    id: 'b1-indefinite-quantifier-pronouns',
    category: 'Pronouns',
    title: 'Indefinitpronomen und Mengenwörter',
    shortDescription: 'manche, einige, mehrere, viele, wenige, jemand, niemand, etwas und nichts.',
    whyItMatters: 'Mit diesen Wörtern sprichst du allgemein — du musst nicht jede Person und jede Sache nennen.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-indefinite-pronouns'],
    tags: ['pronouns', 'quantity', 'general statements'],
    lesson: {
      overview: 'Auf B1 brauchst du genauere Wörter für unbestimmte Mengen: einige Leute, mehrere Dokumente, wenige Möglichkeiten.',
      coreRule: 'Diese Wörter stehen für unbekannte oder allgemeine Personen und Sachen. Viele können auch vor einem Nomen stehen.',
      detailedExplanation: [
        '„manche“ = bestimmte Leute oder Dinge. „einige“ = ein paar.',
        '„mehrere“ = mehr als zwei. „viele“ = eine große Menge. „wenige“ = eine kleine Menge.',
        '„jemand“ und „niemand“ stehen für PERSONEN. „etwas“ und „nichts“ stehen für SACHEN.',
        'Sie können ein Nomen ersetzen oder davor stehen: Viele kommen später. / Viele Kollegen kommen später.',
        'Bei „niemand“ und „nichts“ darfst du KEIN zusätzliches „nicht“ benutzen.'
      ],
      structurePatterns: [
        'Manche/Einige/Mehrere/Viele/Wenige + Nomen im Plural',
        'Jemand/Niemand + Verb im Singular',
        'Etwas/Nichts + Adjektiv mit -es',
        'Viele/Wenige als Subjekt + Verb im Plural'
      ],
      memoryTips: [
        '„jemand“ und „niemand“ sind Personen-Wörter.',
        '„etwas“ und „nichts“ sind Sachen-Wörter.',
        '„mehrere“ ist mehr als „einige“, aber weniger genau als „viele“.'
      ],
      commonMistakes: [
        { mistake: '„Niemand hat nicht angerufen“ sagen.', whyWrong: '„niemand“ ist schon verneint.', correctForm: 'Niemand hat angerufen.' },
        { mistake: '„Viele kommt später“ sagen.', whyWrong: '„viele“ ist Plural — das Verb auch.', correctForm: 'Viele kommen später.' },
        { mistake: '„Jemand haben gefragt“ sagen.', whyWrong: '„jemand“ steht mit dem Verb im Singular.', correctForm: 'Jemand hat gefragt.' }
      ],
      examples: [
        { german: 'Einige Kollegen arbeiten heute im Homeoffice.', english: '„einige“ = ein paar.', breakdown: 'einige + Nomen im Plural.' },
        { german: 'Mehrere Dokumente fehlen noch.', english: '„mehrere“ = mehr als zwei.', breakdown: 'mehrere + Nomen im Plural.' },
        { german: 'Viele finden die neue Regel praktisch.', english: 'Hier steht „viele“ allein — ohne Nomen.', breakdown: 'viele als Pronomen, Verb im Plural.' },
        { german: 'Wenige Bewerber haben Erfahrung in diesem Bereich.', english: '„wenige“ = nur ein paar.', breakdown: 'wenige + Nomen im Plural.' },
        { german: 'Hat jemand beim Bürgeramt angerufen?', english: '„jemand“ steht mit dem Verb im Singular.', breakdown: 'jemand + hat.' },
        { german: 'Niemand konnte mir genau erklären, was passiert ist.', english: '„niemand“ verneint den Satz schon allein.', breakdown: 'kein zusätzliches „nicht“.' }
      ],
      quickSummary: [
        'manche/einige/mehrere/viele/wenige nennen eine Menge.',
        'jemand und niemand stehen für Personen.',
        'etwas und nichts stehen für Sachen.',
        'Bei niemand und nichts kommt kein zweites „nicht“ dazu.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Niemand hat nicht geholfen.“', answer: 'Niemand hat geholfen.', explanation: '„niemand“ ist schon verneint.' }
      ],
      fillInTheBlank: [
        { sentence: '___ Dokumente fehlen noch. (mehr als zwei)', answer: 'Mehrere', explanation: '„mehrere“ heißt: mehr als zwei.' }
      ],
      multipleChoice: [
        { question: 'Welches Wort steht für eine Person?', options: ['etwas', 'jemand', 'nichts'], correctIndex: 1, explanation: '„jemand“ steht für eine Person.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ein paar Kollegen kommen später. (mit „einige“)', correctAnswer: 'Einige Kollegen kommen später.', explanation: '„einige“ + Nomen im Plural.' }
      ]
    },
    reviewCards: [
      { front: 'mehr als zwei Dokumente', back: 'mehrere Dokumente' },
      { front: 'Keine Person hat angerufen.', back: 'Niemand hat angerufen.' }
    ],
    relatedTopics: ['b1-pronoun-reference-clarity']
  }),
  createB1Topic({
    id: 'b1-irgend-derselbe-einander',
    category: 'Pronouns',
    title: 'irgend-, derselbe und einander',
    shortDescription: 'irgendjemand, irgendetwas, irgendwo, derselbe/dieselbe/dasselbe und einander.',
    whyItMatters: 'Damit sprichst du über unbekannte Personen, über genau dieselbe Sache und über gegenseitige Handlungen.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['b1-indefinite-quantifier-pronouns'],
    tags: ['pronouns', 'precision', 'spoken German'],
    lesson: {
      overview: 'Diese Wörter sind klein, aber sehr nützlich. Sie helfen dir, wenn du etwas nicht genau weißt.',
      coreRule: '„irgend-“ heißt: Ich weiß es nicht genau. „derselbe“ heißt: genau der gleiche. „einander“ heißt: gegenseitig.',
      detailedExplanation: [
        '„irgendjemand“ = eine Person, aber du weißt nicht, wer.',
        '„irgendetwas“ = eine Sache, aber du weißt nicht, was.',
        '„irgendwo“ = ein Ort, aber du weißt nicht, wo.',
        '„derselbe/dieselbe/dasselbe“ = genau die gleiche Person oder Sache — nicht nur eine ähnliche.',
        '„einander“ heißt „gegenseitig“: Wir helfen einander.'
      ],
      structurePatterns: [
        'irgendjemand/irgendetwas/irgendwo + Verb',
        'derselbe/dieselbe/dasselbe + Nomen',
        'Subjekt im Plural + Verb + einander',
        'Auch üblich: miteinander, füreinander, aneinander'
      ],
      memoryTips: [
        '„irgend-“ heißt: Das Detail ist offen.',
        '„derselbe“ heißt: identisch — nicht nur ähnlich.',
        '„einander“ braucht mindestens zwei Personen.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe die selbe Formular“ sagen.', whyWrong: '„Formular“ ist neutral, und das Wort wird zusammengeschrieben.', correctForm: 'Ich habe dasselbe Formular.' },
        { mistake: '„Wir treffen einander uns“ sagen.', whyWrong: 'Du brauchst nicht beides — „einander“ oder ein Reflexivpronomen.', correctForm: 'Wir treffen einander.' },
        { mistake: '„Irgendjemand haben angerufen“ sagen.', whyWrong: '„irgendjemand“ steht mit dem Verb im Singular.', correctForm: 'Irgendjemand hat angerufen.' }
      ],
      examples: [
        { german: 'Hat irgendjemand meine Tasche gesehen?', english: 'Ich weiß nicht, wer.', breakdown: 'unbekannte Person; Verb im Singular.' },
        { german: 'Ich muss irgendetwas falsch verstanden haben.', english: 'Ich weiß nicht, was.', breakdown: 'unbekannte Sache.' },
        { german: 'Der Schlüssel muss irgendwo im Büro sein.', english: 'Ich weiß nicht, wo genau.', breakdown: 'unbekannter Ort.' },
        { german: 'Wir haben denselben Kurs besucht.', english: 'Genau derselbe Kurs — nicht nur ein ähnlicher.', breakdown: 'maskulin Akkusativ → denselben.' },
        { german: 'Sie hat dieselbe Frage gestellt.', english: 'Genau die gleiche Frage.', breakdown: 'feminin Akkusativ → dieselbe.' },
        { german: 'Die Nachbarn helfen einander oft.', english: 'Sie helfen sich gegenseitig.', breakdown: 'einander = gegenseitig.' }
      ],
      quickSummary: [
        '„irgend-“ zeigt: Ich weiß es nicht genau.',
        '„derselbe/dieselbe/dasselbe“ = genau der/die/das gleiche.',
        '„einander“ = gegenseitig.',
        'Alle folgen weiter den Regeln für Genus und Fall.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „irgendjemand“?', answer: 'eine Person, aber man weiß nicht, wer', explanation: 'Es steht für eine unbekannte Person.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wir haben ___ Kurs besucht. (genau den gleichen)', answer: 'denselben', explanation: '„Kurs“ ist maskulin im Akkusativ.' }
      ],
      multipleChoice: [
        { question: 'Welches Wort heißt „gegenseitig“?', options: ['irgendwo', 'einander', 'dasselbe'], correctIndex: 1, explanation: '„einander“ heißt gegenseitig.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag: Hat eine Person angerufen? Du weißt nicht, wer. (mit „irgendjemand“)', correctAnswer: 'Hat irgendjemand angerufen?', explanation: '„irgendjemand“ steht mit dem Verb im Singular.' }
      ]
    },
    reviewCards: [
      { front: 'An einem Ort — aber wo?', back: 'irgendwo' },
      { front: 'gegenseitig', back: 'einander' }
    ],
    relatedTopics: ['b1-indefinite-quantifier-pronouns']
  }),
  createB1Topic({
    id: 'b1-pronoun-reference-clarity',
    category: 'Pronouns',
    title: 'Klare Pronomen in langen Sätzen',
    shortDescription: 'Der Leser muss immer wissen, wofür er, sie, es und das stehen.',
    whyItMatters: 'Auf B1 werden Geschichten, E-Mails und Erklärungen unklar, wenn die Pronomen nicht eindeutig sind.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-pronoun-position-multiple-objects'],
    tags: ['pronouns', 'clarity', 'writing'],
    lesson: {
      overview: 'Pronomen sind praktisch. Aber wenn ein Satz viele Nomen hat, muss klar sein, wofür er, sie, es und das stehen.',
      coreRule: 'Nimm ein Pronomen nur, wenn der Bezug klar ist. Wiederhole sonst lieber das Nomen.',
      detailedExplanation: [
        'Das Pronomen richtet sich nach dem GRAMMATISCHEN Genus: der Antrag → er; die Rechnung → sie; das Formular → es.',
        'Haben zwei Nomen dasselbe Genus, wird das Pronomen unklar.',
        'In formellen Texten ist es oft besser, das Nomen zu wiederholen.',
        '„das“ kann sich auf die ganze Situation beziehen: Das war ein Problem.',
        'Klare Pronomen helfen besonders in Beschwerden und offiziellen E-Mails.'
      ],
      structurePatterns: [
        'Nomen → Pronomen nach dem Genus',
        'Unklares Pronomen → das Nomen wiederholen',
        'Das + Verb = die ganze Situation',
        'dieser/diese/dieses macht den Bezug genauer'
      ],
      memoryTips: [
        'Das Pronomen folgt dem deutschen Genus — nicht der Logik deiner Sprache.',
        'Passen zwei Nomen? Dann wiederhole das Nomen.',
        '„das“ kann eine ganze Idee zusammenfassen.'
      ],
      commonMistakes: [
        { mistake: '„Der Antrag war falsch. Sie wurde zurückgeschickt.“', whyWrong: '„Antrag“ ist maskulin — also „er“.', correctForm: 'Der Antrag war falsch. Er wurde zurückgeschickt.' },
        { mistake: '„Die Rechnung und die Mahnung kamen gestern. Sie war falsch.“', whyWrong: '„sie“ kann beides sein — das ist unklar.', correctForm: 'Die Rechnung war falsch.' },
        { mistake: 'Das Genus aus der eigenen Sprache übernehmen.', whyWrong: 'Im Deutschen entscheidet das grammatische Genus.', correctForm: 'Das Ticket ist teuer. Es ist nur heute gültig.' }
      ],
      examples: [
        { german: 'Der Antrag ist unvollständig. Er muss noch einmal geprüft werden.', english: '„Antrag“ ist maskulin → er.', breakdown: 'der Antrag → er.' },
        { german: 'Die Rechnung ist falsch. Sie enthält eine alte Adresse.', english: '„Rechnung“ ist feminin → sie.', breakdown: 'die Rechnung → sie.' },
        { german: 'Das Formular liegt im Büro. Es muss unterschrieben werden.', english: '„Formular“ ist neutral → es.', breakdown: 'das Formular → es.' },
        { german: 'Die Rechnung und die Mahnung kamen gleichzeitig. Die Rechnung war falsch.', english: 'Beide sind feminin — deshalb wiederholen wir das Nomen.', breakdown: 'Nomen wiederholen statt „sie“.' },
        { german: 'Der Termin wurde verschoben. Das war für mich schwierig.', english: '„das“ steht hier für die ganze Situation.', breakdown: 'das = die ganze Situation.' },
        { german: 'Ich habe diesen Vertrag gelesen, aber den anderen noch nicht.', english: '„diesen“ und „den anderen“ machen den Bezug klar.', breakdown: 'dieser + der andere.' }
      ],
      quickSummary: [
        'Das Pronomen folgt dem deutschen Genus.',
        'Bei Unklarheit: das Nomen wiederholen.',
        '„das“ kann für die ganze Situation stehen.',
        'Klare Pronomen machen formelle Texte stark.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Pronomen passt zu „der Vertrag“?', answer: 'er', explanation: '„Vertrag“ ist maskulin.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular ist fertig. ___ liegt auf dem Tisch.', answer: 'Es', explanation: '„Formular“ ist neutral.' }
      ],
      multipleChoice: [
        { question: 'Was ist am klarsten nach „Die Rechnung und die Mahnung kamen gestern“?', options: ['Sie war falsch.', 'Die Rechnung war falsch.', 'Es war falsch.'], correctIndex: 1, explanation: 'Das Nomen zu wiederholen ist hier eindeutig.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Antrag ist vollständig. Man kann ihn abschicken. (im Passiv, mit Pronomen)', correctAnswer: 'Der Antrag ist vollständig. Er kann abgeschickt werden.', explanation: '„Antrag“ ist maskulin → er.' }
      ]
    },
    reviewCards: [
      { front: 'Pronomen für „der Antrag“', back: 'er' },
      { front: 'Pronomen für „das Formular“', back: 'es' }
    ],
    relatedTopics: ['b1-relative-pronouns-overview', 'b1-da-wo-compounds']
  }),
  createB1Topic({
    id: 'b1-reported-speech-dass',
    category: 'Everyday Structures',
    title: 'Etwas weitergeben mit „dass“',
    shortDescription: 'Sagen, was jemand anders gesagt hat — mit einem dass-Satz.',
    whyItMatters: 'Du brauchst das für Telefonate, Nachrichten, Beschwerden und immer, wenn du weitergibst, was das Amt oder der Arzt gesagt hat.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['reported speech', 'dass', 'communication'],
    lesson: {
      overview: 'Auf B1 gibst du eine Aussage einfach mit sagen, erklären, antworten oder schreiben + „dass“ weiter.',
      coreRule: 'Verb des Sagens + „dass“ — und das konjugierte Verb steht am Ende des dass-Satzes.',
      detailedExplanation: [
        'Du kannst Gesprochenes und Geschriebenes weitergeben: Er sagt, dass … / Sie schreibt, dass …',
        '„dass“ ist ein Nebensatz-Konnektor. Deshalb steht das Verb am Ende.',
        'Pronomen und Zeitwörter musst du oft anpassen: ich → er/sie, morgen → am nächsten Tag.',
        'Für sehr formelle Texte gibt es den Konjunktiv I. Im Alltag reicht auf B1 aber ein dass-Satz.',
        'Du brauchst das ständig: Was hat das Amt gesagt? Was hat der Vermieter erklärt?'
      ],
      structurePatterns: [
        'Person + sagt/erklärt/schreibt, dass + … + Verb',
        'Ich habe gehört, dass + … + Verb',
        'Mir wurde gesagt, dass + … + Verb',
        'Mit Modalverb: dass ich … machen muss'
      ],
      memoryTips: [
        '„dass“ (mit zwei s) leitet einen Satz ein. „das“ (mit einem s) ist Artikel oder Pronomen.',
        'Nach „dass“ steht das Verb ganz am Ende.',
        'Prüfe immer die Pronomen aus deiner Perspektive.'
      ],
      commonMistakes: [
        { mistake: '„Er sagt, dass er ist krank“ sagen.', whyWrong: 'Nach „dass“ steht das Verb am Ende.', correctForm: 'Er sagt, dass er krank ist.' },
        { mistake: '„Sie schreibt, das sie später kommt“ schreiben.', whyWrong: 'Der Konnektor heißt „dass“ — mit zwei s.', correctForm: 'Sie schreibt, dass sie später kommt.' },
        { mistake: 'Die Pronomen nicht anpassen.', whyWrong: 'Wenn du weitergibst, ändert sich die Perspektive.', correctForm: 'Maria sagt: „Ich komme.“ → Maria sagt, dass sie kommt.' }
      ],
      examples: [
        { german: 'Der Arzt sagt, dass ich mich ausruhen soll.', english: 'Das Modalverb „soll“ steht ganz am Ende.', breakdown: 'dass + … + Modalverb.' },
        { german: 'Die Sachbearbeiterin schreibt, dass ein Dokument fehlt.', english: 'Auch eine geschriebene Information gibst du mit „dass“ weiter.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Mein Vermieter erklärt, dass die Reparatur morgen beginnt.', english: '„beginnt“ steht am Ende des dass-Satzes.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Ich habe gehört, dass der Zug heute nicht fährt.', english: 'Auch nach „Ich habe gehört“ folgt ein dass-Satz.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Mir wurde gesagt, dass ich den Antrag online stellen muss.', english: 'Ein Passiv-Ausdruck plus dass-Satz.', breakdown: 'Passiv + dass-Satz.' },
        { german: 'Sie hat geantwortet, dass sie keinen freien Termin hat.', english: 'Auch eine Antwort gibst du so weiter.', breakdown: 'dass + Verb am Ende.' }
      ],
      comparisons: [
        { concept: '„dass“ oder „das“?', explanation: '„dass“ leitet einen Nebensatz ein. „das“ ist ein Artikel oder ein Pronomen.' },
        { concept: 'dass-Satz oder Konjunktiv I?', explanation: 'Auf B1 reicht der dass-Satz. Der Konjunktiv I kommt erst später.' }
      ],
      quickSummary: [
        'Aussagen gibst du mit „dass“ weiter.',
        'Im dass-Satz steht das Verb am Ende.',
        'Pass die Pronomen an die neue Perspektive an.',
        'Den Konjunktiv I brauchst du auf B1 noch nicht.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Er sagt, dass er kommt morgen.“', answer: 'Er sagt, dass er morgen kommt.', explanation: 'Nach „dass“ steht das Verb am Ende.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sie schreibt, ___ der Termin ausfällt.', answer: 'dass', explanation: 'Mit „dass“ gibst du die Information weiter.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Sie sagt, dass sie müde ist.', 'Sie sagt, dass ist sie müde.', 'Sie sagt, das sie müde ist.'], correctIndex: 0, explanation: '„dass“ mit zwei s — und das Verb am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib weiter: Der Arzt sagt: „Sie sollen Wasser trinken.“ (mit „dass“)', correctAnswer: 'Der Arzt sagt, dass ich Wasser trinken soll.', explanation: 'Das Modalverb „soll“ schließt den dass-Satz.' }
      ]
    },
    reviewCards: [
      { front: 'Konnektor zum Weitergeben', back: 'dass' },
      { front: 'Er ist krank. (weitergeben)', back: 'Er sagt, dass er krank ist.' }
    ],
    relatedTopics: ['b1-reported-questions', 'b1-a2-subordinate-clause-review']
  }),
  createB1Topic({
    id: 'b1-reported-questions',
    category: 'Everyday Structures',
    title: 'Fragen weitergeben',
    shortDescription: 'Ja/Nein-Fragen mit „ob“ und W-Fragen mit dem W-Wort weitergeben.',
    whyItMatters: 'Du brauchst das beim Telefonieren, beim Kundenservice und immer, wenn du eine Frage weitergibst.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-indirect-questions-review', 'b1-reported-speech-dass'],
    tags: ['reported speech', 'questions', 'subordinate clauses'],
    lesson: {
      overview: 'Eine weitergegebene Frage ist eine indirekte Frage — nach fragen, wissen wollen und ähnlichen Ausdrücken.',
      coreRule: '„ob“ bei Ja/Nein-Fragen. Das W-Wort bleibt bei W-Fragen. Das Verb steht am Ende.',
      detailedExplanation: [
        'Direkte Ja/Nein-Frage: Kommt er? → Sie fragt, ob er kommt.',
        'Direkte W-Frage: Wann beginnt der Kurs? → Er fragt, wann der Kurs beginnt.',
        'Die weitergegebene Frage ist ein Nebensatz. Deshalb steht das Verb am Ende.',
        'In formellen E-Mails klingt das höflich: Ich möchte wissen, ob …',
        'Wenn du die Frage einer anderen Person weitergibst, musst du die Pronomen anpassen.'
      ],
      structurePatterns: [
        'Person + fragt, ob + … + Verb',
        'Person + fragt, wann/wo/warum/wie + … + Verb',
        'Ich möchte wissen, ob + … + Verb',
        'Können Sie mir sagen, wann + … + Verb?'
      ],
      memoryTips: [
        '„ob“ steht nur bei Ja/Nein-Fragen.',
        'Bei W-Fragen bleibt das W-Wort.',
        'In jeder weitergegebenen Frage steht das Verb am Ende.'
      ],
      commonMistakes: [
        { mistake: '„Sie fragt, kommt er morgen“ sagen.', whyWrong: 'Eine weitergegebene Ja/Nein-Frage braucht „ob“.', correctForm: 'Sie fragt, ob er morgen kommt.' },
        { mistake: '„Ich weiß nicht, wann beginnt der Kurs“ sagen.', whyWrong: 'In der indirekten Frage steht das Verb am Ende.', correctForm: 'Ich weiß nicht, wann der Kurs beginnt.' },
        { mistake: '„ob“ bei einer W-Frage benutzen.', whyWrong: 'Bei einer W-Frage bleibt das W-Wort.', correctForm: 'Er fragt, warum der Zug ausfällt.' }
      ],
      examples: [
        { german: 'Sie fragt, ob der Termin noch frei ist.', english: 'Eine Ja/Nein-Frage → „ob“.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich möchte wissen, ob ich eine Kopie brauche.', english: 'So klingt es höflich in einer E-Mail.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Er fragt, wann die Sprechstunde beginnt.', english: 'Eine W-Frage → das W-Wort bleibt.', breakdown: 'wann + Verb am Ende.' },
        { german: 'Können Sie mir sagen, wo ich unterschreiben muss?', english: 'Das Modalverb steht ganz am Ende.', breakdown: 'wo + … + Modalverb.' },
        { german: 'Die Kundin fragt, warum die Rechnung höher ist.', english: 'Auch nach „warum“ steht das Verb am Ende.', breakdown: 'warum + Verb am Ende.' },
        { german: 'Ich weiß nicht, mit wem ich sprechen soll.', english: 'Bei einer Person: Präposition + wem.', breakdown: 'mit wem + Modalverb am Ende.' }
      ],
      quickSummary: [
        '„ob“ bei Ja/Nein-Fragen.',
        'Das W-Wort bleibt bei W-Fragen.',
        'Das Verb steht am Ende.',
        'Weitergegebene Fragen klingen höflich.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Gib weiter: „Kommt er?“ (Sie fragt …)', answer: 'Sie fragt, ob er kommt.', explanation: 'Aus einer Ja/Nein-Frage wird ein ob-Satz.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich weiß nicht, ___ der Kurs beginnt. (Frage nach der Zeit)', answer: 'wann', explanation: 'Das W-Wort bleibt.' }
      ],
      multipleChoice: [
        { question: 'Welche weitergegebene Frage ist richtig?', options: ['Ich frage, ob der Termin frei ist.', 'Ich frage, ist der Termin frei.', 'Ich frage, wann ist der Termin frei.'], correctIndex: 0, explanation: '„ob“ und das Verb am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag höflich: Ist das Büro geöffnet? (mit „Können Sie mir sagen“)', correctAnswer: 'Können Sie mir sagen, ob das Büro geöffnet ist?', explanation: 'Eine Ja/Nein-Frage → „ob“, das Verb am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Ja/Nein-Frage weitergeben', back: 'ob + Verb am Ende' },
      { front: 'Wann beginnt es? (weitergeben)', back: 'Ich weiß nicht, wann es beginnt.' }
    ],
    relatedTopics: ['b1-indirect-questions-review', 'b1-reported-speech-dass']
  }),
  createB1Topic({
    id: 'b1-everyday-opinions-agreement',
    category: 'Everyday Structures',
    title: 'Die eigene Meinung sagen — und zustimmen',
    shortDescription: 'Meinung, Zustimmung, höflicher Widerspruch — und immer mit einem Grund.',
    whyItMatters: 'Auf B1 musst du sagen, was du denkst, höflich reagieren und deine Meinung begründen.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['b1-einerseits-text-flow', 'b1-konjunktiv-ii-polite'],
    tags: ['opinions', 'speaking', 'politeness'],
    lesson: {
      overview: 'Beim Sprechen zählt nicht nur die Grammatik. Du brauchst feste Ausdrücke, um höflich zuzustimmen oder zu widersprechen.',
      coreRule: 'Meinung + Grund: Ich finde, dass … / Meiner Meinung nach … / Ich stimme zu, weil … / Ich sehe das anders, denn …',
      detailedExplanation: [
        '„Ich finde/glaube/denke, dass …“ — danach steht ein dass-Satz mit dem Verb am Ende.',
        '„Meiner Meinung nach“ steht auf Position 1 — danach kommt sofort das Verb.',
        '„Ich stimme dir/Ihnen zu“ heißt: Ich habe die gleiche Meinung.',
        '„Ich sehe das anders“ ist die höfliche Art zu widersprechen.',
        'Nenne auf B1 IMMER einen Grund: mit weil, denn, deshalb oder aus diesem Grund.'
      ],
      structurePatterns: [
        'Ich finde/glaube/denke, dass + … + Verb',
        'Meiner Meinung nach + Verb + Subjekt …',
        'Ich stimme dir/Ihnen zu, weil + … + Verb',
        'Ich sehe das anders, denn + Subjekt + Verb …'
      ],
      memoryTips: [
        'Meinung ohne Grund ist auf B1 zu wenig.',
        'Nach „Meiner Meinung nach“ kommt sofort das Verb.',
        'Widersprich der Idee — nicht der Person.'
      ],
      commonMistakes: [
        { mistake: '„Ich bin einverstanden“ mit falschem Verb mischen.', whyWrong: 'Das Verb heißt „zustimmen“ und ist trennbar.', correctForm: 'Ich stimme zu.' },
        { mistake: '„Meiner Meinung nach die Miete ist zu hoch“ sagen.', whyWrong: 'Der Ausdruck steht auf Position 1 — danach kommt das Verb.', correctForm: 'Meiner Meinung nach ist die Miete zu hoch.' },
        { mistake: '„Ich finde, dass ist gut“ sagen.', whyWrong: 'Der dass-Satz braucht ein Subjekt, und das Verb steht am Ende.', correctForm: 'Ich finde, dass das gut ist.' }
      ],
      examples: [
        { german: 'Ich finde, dass der Kurs sehr praktisch ist.', english: 'Nach „dass“ steht „ist“ am Ende.', breakdown: 'Meinung + dass-Satz.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Wohnungen bauen.', english: 'Nach dem Ausdruck kommt sofort das Verb.', breakdown: 'Position 1 + Verb.' },
        { german: 'Ich stimme Ihnen zu, weil die Lösung fair ist.', english: '„zustimmen“ ist trennbar — und der Grund folgt mit „weil“.', breakdown: 'zustimmen + weil-Satz.' },
        { german: 'Ich sehe das anders, denn die Kosten sind zu hoch.', english: 'Höflicher Widerspruch mit einem Grund.', breakdown: 'Widerspruch + denn.' },
        { german: 'Das ist ein guter Punkt. Trotzdem habe ich eine andere Meinung.', english: 'Erst loben, dann widersprechen — das klingt sehr höflich.', breakdown: 'trotzdem + Verb.' },
        { german: 'Ich bin davon überzeugt, dass Deutsch im Alltag wichtig ist.', english: 'Das ist eine starke Meinung.', breakdown: 'überzeugt sein + dass-Satz.' }
      ],
      quickSummary: [
        'Benutze feste Ausdrücke für deine Meinung.',
        'Im dass-Satz steht das Verb am Ende.',
        'Nach „Meiner Meinung nach“ kommt das Verb.',
        'Nenne immer einen Grund.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Meiner Meinung nach die Idee ist gut.“', answer: 'Meiner Meinung nach ist die Idee gut.', explanation: 'Nach dem Ausdruck auf Position 1 kommt das Verb.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich stimme Ihnen ___, weil Sie recht haben.', answer: 'zu', explanation: 'Das Verb heißt „zustimmen“ — die Vorsilbe steht am Ende.' }
      ],
      multipleChoice: [
        { question: 'Wie widersprichst du höflich?', options: ['Du bist falsch.', 'Ich sehe das anders.', 'Das ist schlecht.'], correctIndex: 1, explanation: '„Ich sehe das anders“ ist freundlich und respektvoll.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag deine Meinung: Die Lösung ist fair. (mit „Ich finde, dass …“)', correctAnswer: 'Ich finde, dass die Lösung fair ist.', explanation: '„dass“ schickt „ist“ ans Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Höflich zustimmen (formell)', back: 'Ich stimme Ihnen zu.' },
      { front: 'Meine Meinung ist …', back: 'Meiner Meinung nach …' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-reported-speech-dass']
  }),
  createB1Topic({
    id: 'b1-formal-emails-complaints',
    category: 'Everyday Structures',
    title: 'Formelle E-Mails und Beschwerden',
    shortDescription: 'Höflich schreiben — an den Vermieter, ans Amt, an die Bank und an den Kundenservice.',
    whyItMatters: 'In Deutschland brauchst du geschriebenes Deutsch für Vermieter, Ämter, Banken, Versicherungen und den Kundenservice.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-konjunktiv-ii-polite', 'b1-passive-present-praeteritum', 'b1-connectors-addition-limitation'],
    tags: ['formal writing', 'complaints', 'email'],
    lesson: {
      overview: 'Eine formelle E-Mail hat immer den gleichen Bauplan: höfliche Anrede, klares Problem, höfliche Bitte, formeller Schluss.',
      coreRule: 'Nenne den Grund, beschreibe das Problem ruhig, bitte höflich um etwas — und schließe mit einer festen Grußformel.',
      detailedExplanation: [
        'Beginne mit „Sehr geehrte Damen und Herren“. Kennst du den Namen, schreibe „Sehr geehrte Frau …“ / „Sehr geehrter Herr …“.',
        'Ordne deine Information mit hiermit, bezüglich, leider und daher.',
        'Bitte höflich mit könnten, würden, „ich bitte Sie“ oder „ich wäre Ihnen dankbar“.',
        'Beschreibe eine Beschwerde ruhig und sachlich: Die Heizung funktioniert seit Montag nicht.',
        'Schließe mit „Mit freundlichen Grüßen“.'
      ],
      structurePatterns: [
        'Sehr geehrte Damen und Herren,',
        'Hiermit möchte ich …',
        'Leider + Verb + Subjekt …',
        'Ich wäre Ihnen dankbar, wenn + … + Verb',
        'Mit freundlichen Grüßen'
      ],
      memoryTips: [
        'Der Bauplan: Grund — Fakten — Bitte — Gruß.',
        '„Leider“ reicht völlig. Du musst nicht wütend klingen.',
        'Der Konjunktiv II macht jede Bitte höflich.'
      ],
      commonMistakes: [
        { mistake: '„Hallo Amt“ schreiben.', whyWrong: 'An eine Behörde schreibst du mit einer formellen Anrede.', correctForm: 'Sehr geehrte Damen und Herren,' },
        { mistake: '„Ich will, dass Sie sofort antworten“ schreiben.', whyWrong: 'Das ist für eine formelle Bitte viel zu direkt.', correctForm: 'Ich wäre Ihnen dankbar, wenn Sie mir bald antworten könnten.' },
        { mistake: '„Mit freundliche Grüße“ schreiben.', whyWrong: 'Die feste Formel steht im Dativ Plural.', correctForm: 'Mit freundlichen Grüßen' }
      ],
      examples: [
        { german: 'Sehr geehrte Damen und Herren, hiermit möchte ich einen Termin vereinbaren.', english: 'Die formelle Anrede und gleich der Grund.', breakdown: 'Anrede + Zweck.' },
        { german: 'Leider funktioniert die Heizung seit Montag nicht.', english: 'Ruhig und sachlich — mit „seit“ für den Zeitraum.', breakdown: 'Leider + Verb auf Position 2.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir eine Bestätigung schicken könnten.', english: 'Der Konjunktiv II macht die Bitte sehr höflich.', breakdown: 'wäre + wenn-Satz mit könnten.' },
        { german: 'Bezüglich meiner Rechnung habe ich eine Frage.', english: '„Bezüglich“ nennt das Thema — sehr formell.', breakdown: 'bezüglich + Genitiv.' },
        { german: 'Daher bitte ich Sie um eine schnelle Rückmeldung.', english: '„Daher“ verbindet den Grund mit der Bitte.', breakdown: 'daher + Verb auf Position 2.' },
        { german: 'Mit freundlichen Grüßen', english: 'Die normale formelle Grußformel am Schluss.', breakdown: 'feste Formel im Dativ Plural.' }
      ],
      quickSummary: [
        'Formelle E-Mails brauchen eine formelle Anrede und einen formellen Gruß.',
        'Beschreibe die Fakten ruhig und klar.',
        'Bitte höflich mit dem Konjunktiv II.',
        'Verbinde Grund und Bitte mit „daher“ oder „deshalb“.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie lautet die normale formelle Grußformel am Schluss?', answer: 'Mit freundlichen Grüßen', explanation: 'Das ist die Standardformel.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich wäre Ihnen dankbar, wenn Sie mir antworten ___.', answer: 'könnten', explanation: '„könnten“ macht die Bitte höflich.' }
      ],
      multipleChoice: [
        { question: 'Welche Anrede ist formell?', options: ['Hey Leute,', 'Sehr geehrte Damen und Herren,', 'Hallo Amt,'], correctIndex: 1, explanation: 'So schreibst du, wenn du den Namen nicht kennst.' }
      ],
      sentenceBuild: [
        { prompt: 'Schreib: Die Heizung funktioniert seit Montag nicht. (mit „leider“ am Anfang)', correctAnswer: 'Leider funktioniert die Heizung seit Montag nicht.', explanation: 'Nach „Leider“ kommt sofort das Verb.' }
      ]
    },
    reviewCards: [
      { front: 'Formelle Anrede ohne Namen', back: 'Sehr geehrte Damen und Herren,' },
      { front: 'Höfliche Bitte', back: 'Ich wäre Ihnen dankbar, wenn Sie … könnten.' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-connectors-consequence-contrast']
  }),
  createB1Topic({
    id: 'b1-experiences-plans-problems',
    category: 'Everyday Structures',
    title: 'Erlebnisse, Pläne und Probleme beschreiben',
    shortDescription: 'Zeitformen, Konnektoren und Gründe verbinden — was war und was du planst.',
    whyItMatters: 'Im Gespräch auf B1 erzählst du ständig von Erlebnissen, Problemen, nächsten Schritten und Plänen.',
    difficulty: 'medium',
    estimatedMinutes: 28,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'b1-narration-time-connectors', 'b1-connectors-consequence-contrast'],
    tags: ['speaking', 'past tense', 'plans'],
    lesson: {
      overview: 'Zum Sprechen auf B1 brauchst du eine Kette: Was ist passiert? Warum? Was war die Folge? Was planst du jetzt?',
      coreRule: 'Perfekt und Präteritum für Erlebnisse. Konnektoren für die Reihenfolge und den Grund. Präsens oder „werden“ für Pläne.',
      detailedExplanation: [
        'Für Erlebnisse im Gespräch nimmst du das Perfekt: Ich habe ein Praktikum gemacht.',
        'Für war, hatte, musste, konnte und wollte nimmst du das Präteritum.',
        'Verbinde die Ereignisse mit zuerst, dann, danach, später und schließlich.',
        'Erkläre Probleme mit weil, deshalb und trotzdem.',
        'Für Pläne reicht das Präsens mit einer Zeitangabe. Willst du die Zukunft betonen, nimm „werden“ + Infinitiv.'
      ],
      structurePatterns: [
        'Zuerst …, dann …, danach …, schließlich …',
        'Ich habe …, aber dann musste ich …',
        'Weil + … + Verb, musste/konnte/wollte + Subjekt …',
        'Morgen/Nächste Woche + Verb + Subjekt …'
      ],
      memoryTips: [
        'Eine B1-Geschichte hat: wann, was passiert ist, welches Problem, welches Ergebnis.',
        'Mit Zeit-Konnektoren kann der Zuhörer dir leicht folgen.',
        'Für Pläne reicht meistens das Präsens mit einer Zeitangabe.'
      ],
      commonMistakes: [
        { mistake: '„Dann ich habe angerufen“ sagen.', whyWrong: '„Dann“ steht auf Position 1 — das Verb kommt auf Position 2.', correctForm: 'Dann habe ich angerufen.' },
        { mistake: '„Ich war gemacht ein Praktikum“ sagen.', whyWrong: '„machen“ bildet das Perfekt mit „haben“.', correctForm: 'Ich habe ein Praktikum gemacht.' },
        { mistake: '„Morgen werde ich gehen zum Amt“ sagen.', whyWrong: 'Nach „werden“ steht der Infinitiv am ENDE.', correctForm: 'Morgen werde ich zum Amt gehen.' }
      ],
      examples: [
        { german: 'Letztes Jahr habe ich ein Praktikum in einer Praxis gemacht.', english: 'Ein Erlebnis im Gespräch → Perfekt.', breakdown: 'Perfekt: habe … gemacht.' },
        { german: 'Zuerst war alles neu, aber später konnte ich selbstständig arbeiten.', english: 'war und konnte stehen im Präteritum.', breakdown: 'sein → war; können → konnte.' },
        { german: 'Weil mein Zug Verspätung hatte, habe ich den Termin verpasst.', english: 'Erst der Grund, dann die Folge.', breakdown: 'weil-Satz auf Position 1.' },
        { german: 'Trotzdem habe ich sofort angerufen und einen neuen Termin bekommen.', english: 'Nach „Trotzdem“ kommt sofort das Verb.', breakdown: 'trotzdem + Verb.' },
        { german: 'Nächste Woche bewerbe ich mich für eine neue Stelle.', english: 'Für einen Plan reicht das Präsens mit einer Zeitangabe.', breakdown: 'Präsens mit Zukunftsbedeutung.' },
        { german: 'Wenn ich die Zusage bekomme, werde ich im Sommer umziehen.', english: 'Nach „werden“ steht der Infinitiv am Ende.', breakdown: 'wenn-Satz + werden + Infinitiv.' }
      ],
      quickSummary: [
        'Erlebnisse im Gespräch → Perfekt.',
        'war, hatte und die Modalverben → Präteritum.',
        'Zeit-Konnektoren ordnen die Ereignisse.',
        'Pläne → Präsens mit Zeitangabe.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Dann ich habe angerufen.“', answer: 'Dann habe ich angerufen.', explanation: 'Nach „Dann“ kommt sofort das Verb.' }
      ],
      fillInTheBlank: [
        { sentence: 'Letzte Woche ___ ich ein Gespräch gehabt.', answer: 'habe', explanation: 'Perfekt mit „haben“: habe … gehabt.' }
      ],
      multipleChoice: [
        { question: 'Welcher Konnektor zeigt die Reihenfolge?', options: ['trotzdem', 'danach', 'obwohl'], correctIndex: 1, explanation: '„danach“ nennt den nächsten Schritt.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug hatte Verspätung. Deshalb hast du angerufen. (mit „weil“ am Anfang)', correctAnswer: 'Weil der Zug Verspätung hatte, habe ich angerufen.', explanation: 'Der weil-Satz steht auf Position 1; danach kommt das Verb.' }
      ]
    },
    reviewCards: [
      { front: 'Danach hast du angerufen.', back: 'Danach habe ich angerufen.' },
      { front: 'Ein Plan für nächste Woche', back: 'Nächste Woche bewerbe ich mich.' }
    ],
    relatedTopics: ['b1-narration-time-connectors', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-everyday-advice',
    category: 'Everyday Structures',
    title: 'Ratschläge und Vorschläge geben',
    shortDescription: 'solltest, ich würde, an deiner Stelle — freundlich raten statt befehlen.',
    whyItMatters: 'Du gibst Ratschläge unter Freunden, bei der Arbeit, beim Arzt und im Service.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite'],
    tags: ['advice', 'Konjunktiv II', 'speaking'],
    lesson: {
      overview: 'Ein Rat soll helfen, nicht befehlen. Mit dem Konjunktiv II klingt dein Ton freundlich.',
      coreRule: 'Nimm „du solltest / Sie sollten“, „ich würde“ oder „an deiner/Ihrer Stelle“.',
      detailedExplanation: [
        '„Du solltest …“ ist direkt, aber trotzdem ein normaler Rat.',
        '„Ich würde …“ klingt weicher, weil du nur von DIR sprichst.',
        '„An deiner Stelle“ heißt: Wenn ich du wäre. Formell: „An Ihrer Stelle“.',
        '„Vielleicht solltest du …“ macht den Rat noch vorsichtiger.',
        'Beim Arzt und auf dem Amt nimmst du immer die Sie-Form.'
      ],
      structurePatterns: [
        'Du solltest + Infinitiv',
        'Sie sollten + Infinitiv',
        'Ich würde + … + Infinitiv',
        'An deiner/Ihrer Stelle würde ich + … + Infinitiv'
      ],
      memoryTips: [
        '„solltest“ ist ein Rat, „musst“ ist Druck.',
        '„Ich würde …“ klingt weicher als „Du musst …“.',
        '„An Ihrer Stelle“ ist perfekt für formelle Situationen.'
      ],
      commonMistakes: [
        { mistake: '„Du musst sofort kündigen“ als Rat sagen.', whyWrong: 'Das klingt viel zu stark für einen Rat.', correctForm: 'An deiner Stelle würde ich zuerst mit dem Chef sprechen.' },
        { mistake: '„Ich würde gehe zum Arzt“ sagen.', whyWrong: 'Nach „würde“ steht der Infinitiv am Ende.', correctForm: 'Ich würde zum Arzt gehen.' },
        { mistake: '„An Sie Stelle“ sagen.', whyWrong: 'Die formelle Form heißt „an Ihrer Stelle“.', correctForm: 'An Ihrer Stelle' }
      ],
      examples: [
        { german: 'Du solltest früher einen Termin buchen.', english: 'Ein direkter, aber freundlicher Rat.', breakdown: 'solltest + Infinitiv am Ende.' },
        { german: 'Sie sollten die Unterlagen noch einmal prüfen.', english: 'Der gleiche Rat in der Sie-Form.', breakdown: 'sollten + Infinitiv.' },
        { german: 'Ich würde zuerst beim Vermieter anrufen.', english: 'Weicher: Du sagst nur, was DU machen würdest.', breakdown: 'würde + Infinitiv am Ende.' },
        { german: 'An deiner Stelle würde ich eine schriftliche Bestätigung verlangen.', english: '„An deiner Stelle“ ist der freundlichste Rat.', breakdown: 'An deiner Stelle + würde + Infinitiv.' },
        { german: 'Vielleicht solltest du heute zu Hause bleiben.', english: '„Vielleicht“ macht den Rat noch vorsichtiger.', breakdown: 'vielleicht + solltest.' },
        { german: 'An Ihrer Stelle würde ich die Versicherung kontaktieren.', english: 'Die formelle Variante.', breakdown: 'An Ihrer Stelle + würde.' }
      ],
      quickSummary: [
        '„du solltest / Sie sollten“ = ein direkter Rat.',
        '„ich würde“ = ein weicher Rat.',
        '„an deiner/Ihrer Stelle“ = wenn ich du wäre.',
        'Nach „würde“ steht der Infinitiv am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Ich würde zum Arzt gehe.“', answer: 'Ich würde zum Arzt gehen.', explanation: 'Nach „würde“ steht der Infinitiv am Ende.' }
      ],
      fillInTheBlank: [
        { sentence: 'An ___ Stelle würde ich noch einmal anrufen. (formell)', answer: 'Ihrer', explanation: 'Die formelle Form: an Ihrer Stelle.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist ein Rat und kein Befehl?', options: ['Du musst das machen.', 'Du solltest das prüfen.', 'Mach das sofort!'], correctIndex: 1, explanation: '„solltest“ gibt einen Rat.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib einen Rat: Die Person soll eine E-Mail schreiben. (mit „an deiner Stelle“)', correctAnswer: 'An deiner Stelle würde ich eine E-Mail schreiben.', explanation: 'Nach „würde“ steht der Infinitiv am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Ein direkter Rat', back: 'Du solltest … / Sie sollten …' },
      { front: 'Ein Rat (formell)', back: 'An Ihrer Stelle würde ich …' }
    ],
    relatedTopics: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite']
  }),
  createB1Topic({
    id: 'b1-appointments-symptoms-bureaucracy',
    category: 'Everyday Structures',
    title: 'Termine, Symptome und Behörden',
    shortDescription: 'Einen Termin machen, Beschwerden beschreiben und Probleme mit dem Amt erklären.',
    whyItMatters: 'Genau das brauchst du im Alltag in Deutschland. Zum Beispiel beim Arzt, auf dem Amt, bei der Versicherung und beim Vermieter.',
    difficulty: 'medium',
    estimatedMinutes: 30,
    prerequisites: ['b1-reported-questions', 'b1-formal-emails-complaints', 'b1-everyday-advice'],
    tags: ['daily life', 'doctor', 'bureaucracy'],
    lesson: {
      overview: 'Hier kommen viele B1-Strukturen zusammen: höfliche Bitten, „seit“ für die Zeit, das Passiv und die indirekte Frage.',
      coreRule: 'Termine: höflich fragen. Symptome: „seit“ + Dativ. Behörden: Passiv oder „man“.',
      detailedExplanation: [
        'Für einen Termin: ich möchte, ich hätte gern, könnten Sie, wäre es möglich.',
        'Für Symptome: „seit“ + Zeitangabe. seit drei Tagen, seit letzter Woche.',
        'Für Dokumente: brauchen, fehlen, einreichen, ausfüllen, unterschreiben, prüfen.',
        'Das Passiv passt gut zu offiziellen Abläufen: Der Antrag wird geprüft. Das Formular muss unterschrieben werden.',
        'Die indirekte Frage macht dich höflich: Können Sie mir sagen, ob …?'
      ],
      structurePatterns: [
        'Ich hätte gern einen Termin bei …',
        'Ich habe seit + Dativ + Symptom',
        'Könnten Sie mir sagen, ob/wann/wo + … + Verb?',
        'Das Formular muss + Partizip II + werden',
        'Mir wurde gesagt, dass + … + Verb'
      ],
      memoryTips: [
        'Für einen Termin brauchst du eine höfliche Form.',
        'Symptome beschreibst du fast immer mit „seit“.',
        'Auf dem Amt regiert das Passiv.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe Kopfschmerzen seit drei Tage“ sagen.', whyWrong: '„seit“ steht mit dem Dativ — im Plural also mit -n.', correctForm: 'Ich habe seit drei Tagen Kopfschmerzen.' },
        { mistake: '„Kann ich Termin?“ sagen.', whyWrong: 'Der Satz braucht ein volles Verb und einen Artikel.', correctForm: 'Könnte ich bitte einen Termin bekommen?' },
        { mistake: '„Das Formular muss unterschreiben“ sagen.', whyWrong: 'Das Passiv mit Modalverb braucht Partizip II + werden.', correctForm: 'Das Formular muss unterschrieben werden.' }
      ],
      examples: [
        { german: 'Ich hätte gern einen Termin beim Hausarzt.', english: 'Die höfliche Bitte um einen Termin.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Könnten Sie mir sagen, ob diese Woche noch ein Termin frei ist?', english: 'Eine höfliche indirekte Frage mit „ob“.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich habe seit drei Tagen starke Halsschmerzen.', english: '„seit“ + Dativ Plural (drei Tagen).', breakdown: 'seit + Dativ.' },
        { german: 'Mir wurde gesagt, dass ein Nachweis fehlt.', english: 'So gibst du weiter, was das Amt gesagt hat.', breakdown: 'Passiv + dass-Satz.' },
        { german: 'Der Antrag wird gerade geprüft.', english: 'Wer prüft, ist nicht wichtig → Passiv.', breakdown: 'wird + Partizip II.' },
        { german: 'Das Formular muss bis Freitag unterschrieben werden.', english: 'Passiv mit Modalverb — typisch für eine Frist.', breakdown: 'muss + Partizip II + werden.' }
      ],
      quickSummary: [
        'Termine: höflich mit dem Konjunktiv II.',
        'Symptome: „seit“ + Dativ.',
        'Auf dem Amt: indirekte Fragen.',
        'Offizielle Abläufe: Passiv.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „seit drei Tage“', answer: 'seit drei Tagen', explanation: '„seit“ steht mit dem Dativ Plural.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular muss unterschrieben ___.', answer: 'werden', explanation: 'Passiv mit Modalverb: Partizip II + werden.' }
      ],
      multipleChoice: [
        { question: 'Wie fragst du am höflichsten nach einem Termin?', options: ['Termin jetzt.', 'Ich hätte gern einen Termin.', 'Gib mir Termin.'], correctIndex: 1, explanation: '„Ich hätte gern …“ ist höflich und vollständig.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag höflich: Ist der Antrag vollständig? (mit „Könnten Sie mir sagen“)', correctAnswer: 'Könnten Sie mir sagen, ob der Antrag vollständig ist?', explanation: 'Eine Ja/Nein-Frage → „ob“, das Verb am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Seit drei Tagen Schmerzen', back: 'Ich habe seit drei Tagen Schmerzen.' },
      { front: 'Das Formular unterschreiben (Passiv)', back: 'Das Formular muss unterschrieben werden.' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-reported-questions']
  })
];
