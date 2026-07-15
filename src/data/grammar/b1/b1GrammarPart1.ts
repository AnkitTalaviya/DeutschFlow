import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

export const b1GrammarPart1: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-a2-cases-longer-sentences',
    category: 'A2 Review',
    title: 'Die Fälle in längeren B1-Sätzen',
    shortDescription: 'Nominativ, Akkusativ, Dativ und die Fälle nach Präpositionen — jetzt in längeren Sätzen.',
    whyItMatters: 'Ein B1-Satz hat oft ein Subjekt, zwei Objekte, eine Präposition und einen Nebensatz. Nur mit den richtigen Fällen bleibt der Satz klar.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-accusative-vs-dative', 'a2-fixed-case-prepositions'],
    tags: ['cases', 'a2 review', 'long sentences'],
    lesson: {
      overview: 'Auf B1 übst du die Fälle nicht mehr einzeln. Du brauchst sie, wenn du ein Problem erklärst, etwas erzählst oder eine E-Mail schreibst.',
      coreRule: 'Suche zuerst das Verb und die Präposition. Sie sagen dir fast immer, welches Nomen im Nominativ, Akkusativ oder Dativ steht.',
      detailedExplanation: [
        'Auch lange Sätze folgen der gleichen Logik wie auf A2: Das Subjekt steht im Nominativ, das direkte Objekt im Akkusativ, die Person, die etwas bekommt, im Dativ.',
        'Präpositionen sind starke Signale: mit, bei, seit, von und zu stehen mit dem Dativ. für, ohne, gegen, durch und um stehen mit dem Akkusativ.',
        'Viele Verben haben zwei Objekte: eine Person im Dativ und eine Sache im Akkusativ. Ich schicke der Sachbearbeiterin die Unterlagen.',
        'Mit Pronomen wird der Satz kürzer, aber der Fall bleibt wichtig: Ich schicke sie ihr morgen.',
        'Wenn du unsicher bist, mach den Satz kurz. Suche nur Subjekt, Verb und Objekt — dann sind die Fälle wieder klar.'
      ],
      structurePatterns: [
        'Subjekt + Verb + Person im Dativ + Sache im Akkusativ + Zeit/Ort',
        'Zeit zuerst + Verb + Subjekt + Objekt + Präposition',
        'Hauptsatz + Nebensatz — jeder Teil hat seine eigenen Fälle',
        'Pronomen steht vor dem Nomen: Ich schicke sie ihr.'
      ],
      memoryTips: [
        'Markiere in einem langen Satz zuerst das Verb, dann die Präpositionen.',
        'Eine Person steht nicht automatisch im Dativ. Die Rolle im Satz entscheidet.'
      ],
      commonMistakes: [
        {
          mistake: 'Den Fall ändern, nur weil der Satz lang ist.',
          whyWrong: 'Die Länge ändert nichts. Jedes Nomen behält seine Rolle.',
          correctForm: 'Ich habe dem Vermieter gestern den Schaden gemeldet.'
        },
        {
          mistake: 'Im Nebensatz den Fall nach der Präposition vergessen.',
          whyWrong: 'Eine Präposition behält ihren Fall überall — auch im Nebensatz.',
          correctForm: '..., weil ich mit dem Sachbearbeiter gesprochen habe.'
        },
        {
          mistake: 'Jede Person in den Dativ setzen.',
          whyWrong: 'Nach sehen, fragen, besuchen oder anrufen steht die Person im Akkusativ.',
          correctForm: 'Ich habe den Arzt angerufen.'
        }
      ],
      examples: [
        { german: 'Ich habe dem Vermieter gestern den Schaden gemeldet.', english: 'Der Vermieter bekommt die Meldung, deshalb steht er im Dativ.', breakdown: 'dem Vermieter = Dativ (wem?); den Schaden = Akkusativ (was?).' },
        { german: 'Die Bank hat mir eine neue Karte geschickt.', english: 'Ich bekomme die Karte, also steht „mir“ im Dativ.', breakdown: 'mir = Dativ; eine neue Karte = Akkusativ.' },
        { german: 'Nach dem Gespräch habe ich den Antrag noch einmal geprüft.', english: '„nach“ ist eine Dativ-Präposition, das Objekt bleibt im Akkusativ.', breakdown: 'nach + Dativ; den Antrag = Akkusativ.' },
        { german: 'Ich frage den Mitarbeiter, ob er mir helfen kann.', english: 'Man fragt jemanden — deshalb Akkusativ. Aber helfen steht mit dem Dativ.', breakdown: 'den Mitarbeiter = Akkusativ; mir = Dativ im Nebensatz.' },
        { german: 'Sie hat ihrer Freundin die Wohnung gezeigt.', english: 'Die Freundin sieht die Wohnung — sie bekommt etwas, also Dativ.', breakdown: 'ihrer Freundin = Dativ; die Wohnung = Akkusativ.' },
        { german: 'Wir sprechen mit der Versicherung über den Unfall.', english: 'Zwei Präpositionen, zwei Fälle: mit + Dativ, über + Akkusativ.', breakdown: 'mit + Dativ; über + Akkusativ (das Thema).' }
      ],
      comparisons: [
        {
          concept: 'Lange Sätze, gleiche Regeln',
          explanation: 'Ein langer Satz sieht schwer aus. Aber jedes Nomen hat weiter genau eine Rolle — ein Verb, eine Präposition oder ein Ausdruck bestimmt sie.'
        }
      ],
      quickSummary: [
        'Lange Sätze haben die gleichen Fall-Regeln wie kurze Sätze.',
        'Verb und Präposition sind die besten Hinweise.',
        'Person im Dativ + Sache im Akkusativ: typisch bei geben, schicken, zeigen.',
        'Auch Pronomen behalten ihren Fall.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In „Ich schicke dem Amt die Unterlagen“ — welcher Teil steht im Akkusativ?',
          answer: 'die Unterlagen',
          explanation: 'Die Unterlagen sind die Sache, die geschickt wird.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ Vermieter den Schaden gemeldet. (der Vermieter)',
          answer: 'dem',
          explanation: 'Der Vermieter bekommt die Meldung, also steht er im Dativ.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Ausdruck ist nach „mit“ richtig?',
          options: ['mit den Sachbearbeiter', 'mit dem Sachbearbeiter', 'mit der Sachbearbeiter'],
          correctIndex: 1,
          explanation: '„mit“ steht mit dem Dativ: aus „der Sachbearbeiter“ wird „dem Sachbearbeiter“.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du hast dem Amt gestern die Unterlagen geschickt.',
          correctAnswer: 'Ich habe dem Amt gestern die Unterlagen geschickt.',
          explanation: 'dem Amt = Dativ; die Unterlagen = Akkusativ.'
        }
      ]
    },
    reviewCards: [
      { front: 'Strategie bei langen Sätzen', back: 'Suche zuerst das Verb und die Präpositionen.' },
      { front: 'Person im Dativ + Sache im Akkusativ', back: 'Ich schicke dir die Datei.' }
    ],
    relatedTopics: ['b1-pronoun-position-multiple-objects', 'b1-verbs-with-prepositions-depth']
  }),
  createB1Topic({
    id: 'b1-a2-past-tense-bridge',
    category: 'A2 Review',
    title: 'Perfekt und Präteritum — die Brücke',
    shortDescription: 'Das gesprochene Perfekt und die wichtigsten Präteritum-Formen, bevor du auf B1 richtig erzählst.',
    whyItMatters: 'Auf B1 wechselst du ständig zwischen Gespräch, E-Mail und geschriebener Geschichte. Jede Situation hat ihre eigene Zeitform.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-perfekt-depth', 'a2-praeteritum-sein-haben-modals'],
    tags: ['past tense', 'a2 review', 'perfekt', 'präteritum'],
    lesson: {
      overview: 'Auf A2 lernst du: Perfekt zum Sprechen, Präteritum für sein, haben und die Modalverben. Auf B1 verbindest du beides zu echtem Erzählen.',
      coreRule: 'Nimm das Perfekt für die meisten Handlungen im Gespräch. Nimm das Präteritum für sein, haben, die Modalverben und für geschriebene Texte.',
      detailedExplanation: [
        'Im Gespräch klingt „Ich habe gestern gearbeitet“ für fast jede Handlung natürlich.',
        'Bei sein und haben nimmt man auch beim Sprechen sehr oft das Präteritum: Ich war krank. Ich hatte keine Zeit.',
        'Auch die Modalverben stehen oft im Präteritum: Ich musste gehen. Ich konnte nicht kommen.',
        'In Berichten und Geschichten steht das Präteritum viel öfter — auch bei regelmäßigen und unregelmäßigen Verben.',
        'Neu auf B1: das Plusquamperfekt für etwas, das noch früher passiert ist.'
      ],
      structurePatterns: [
        'Handlung im Gespräch: Ich habe den Termin abgesagt.',
        'Zustand im Gespräch: Ich war krank.',
        'Modalverb im Gespräch: Ich musste länger warten.',
        'Geschriebener Text: Der Zug kam zu spät.'
      ],
      memoryTips: [
        'Im Gespräch regiert das Perfekt — aber war, hatte und musste sind ganz normale Alltagssprache.',
        'In Geschichten und Berichten darfst du das Präteritum ruhig benutzen.'
      ],
      commonMistakes: [
        {
          mistake: '„war“ und „hatte“ vermeiden, weil man zuerst das Perfekt gelernt hat.',
          whyWrong: 'war und hatte sind im gesprochenen Deutsch völlig normal.',
          correctForm: 'Ich war gestern krank. Ich hatte keine Zeit.'
        },
        {
          mistake: 'Jede gesprochene Handlung ins Präteritum setzen.',
          whyWrong: 'Bei vielen Alltagsverben klingt das wie aus einem Buch.',
          correctForm: 'Ich habe gestern eingekauft.'
        },
        {
          mistake: 'Bei einer Entschuldigung das Modalverb im Präteritum vergessen.',
          whyWrong: 'Ich musste / konnte / wollte ist kurz und sehr üblich.',
          correctForm: 'Ich konnte leider nicht kommen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange gearbeitet.', english: 'Eine Handlung im Gespräch — dafür nimmt man das Perfekt.', breakdown: 'Perfekt: haben + Partizip II.' },
        { german: 'Ich war gestern sehr müde.', english: 'Bei „sein“ nimmt man auch beim Sprechen das Präteritum.', breakdown: 'sein → war.' },
        { german: 'Wir hatten keinen Termin.', english: 'Auch „haben“ steht im Gespräch oft im Präteritum.', breakdown: 'haben → hatten.' },
        { german: 'Ich musste die Unterlagen noch schicken.', english: 'Modalverb im Präteritum, der Infinitiv steht am Ende.', breakdown: 'müssen → musste + Infinitiv.' },
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'So schreibt man in einem Bericht oder in einer Geschichte.', breakdown: 'kommen → kam (Präteritum).' },
        { german: 'Nachdem ich bezahlt hatte, bekam ich eine Bestätigung.', english: 'Zuerst bezahlen, dann die Bestätigung — das frühere Ereignis steht im Plusquamperfekt.', breakdown: 'hatte bezahlt = Plusquamperfekt; bekam = Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Sprechen oder schreiben?',
          explanation: 'Im Gespräch dominiert bei Handlungen das Perfekt. In geschriebenen Texten und bei sein/haben/Modalverben wird das Präteritum stärker.'
        }
      ],
      quickSummary: [
        'Perfekt = die normale Vergangenheit im Gespräch.',
        'war, hatte und die Modalverben stehen auch beim Sprechen im Präteritum.',
        'In geschriebenen Texten ist das Präteritum üblich.',
        'Das Plusquamperfekt zeigt: Das war noch früher.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt im Gespräch natürlicher: „Ich war krank“ oder „Ich bin krank gewesen“?',
          answer: 'Ich war krank',
          explanation: '„war“ ist im gesprochenen Deutsch sehr üblich.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern keine Zeit. (haben, Vergangenheit)',
          answer: 'hatte',
          explanation: '„haben“ steht im Gespräch meistens im Präteritum: hatte.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist eine natürliche Entschuldigung?',
          options: ['Ich konnte leider nicht kommen.', 'Ich kannte leider nicht kommen.', 'Ich gekommen konnte leider nicht.'],
          correctIndex: 0,
          explanation: 'konnte + Infinitiv am Ende — so baut man das Modalverb in der Vergangenheit.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du musstest lange warten.',
          correctAnswer: 'Ich musste lange warten.',
          explanation: 'Modalverb im Präteritum, der Infinitiv „warten“ steht am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'sein und haben in der Vergangenheit', back: 'war, hatte' },
      { front: 'Entschuldigung mit Modalverb', back: 'Ich konnte leider nicht kommen.' }
    ],
    relatedTopics: ['b1-perfekt-vs-praeteritum', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-a2-subordinate-clause-review',
    category: 'A2 Review',
    title: 'Nebensätze — die Wiederholung für B1',
    shortDescription: 'weil, dass, wenn und ob: das Verb am Ende und der Nebensatz am Satzanfang.',
    whyItMatters: 'Auf B1 brauchst du Nebensätze für Gründe, Bedingungen, indirekte Fragen und für genauere Erklärungen.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-subordinate-clauses', 'a2-indirect-questions'],
    tags: ['subordinate clauses', 'a2 review', 'word order'],
    lesson: {
      overview: 'Auf B1 kommen neue Konnektoren dazu. Die Basis bleibt aber gleich: Nach weil, dass, wenn und ob steht das Verb am Ende.',
      coreRule: 'Ein Nebensatz-Konnektor schickt das konjugierte Verb ans Ende seines Satzes.',
      detailedExplanation: [
        '„weil“ nennt einen Grund: Ich komme später, weil der Zug Verspätung hat.',
        '„dass“ gibt einen Gedanken oder eine Information weiter: Ich glaube, dass der Brief wichtig ist.',
        '„wenn“ nennt eine Bedingung oder etwas, das sich wiederholt: Wenn ich Zeit habe, rufe ich an.',
        '„ob“ steht bei einer indirekten Ja/Nein-Frage: Ich weiß nicht, ob das Amt heute offen ist.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz danach sofort mit dem konjugierten Verb.'
      ],
      structurePatterns: [
        'Hauptsatz, weil + Subjekt + Rest + Verb.',
        'Ich glaube, dass + Subjekt + Rest + Verb.',
        'Wenn + Subjekt + Rest + Verb, Verb + Subjekt + Rest.',
        'Ich weiß nicht, ob + Subjekt + Rest + Verb.'
      ],
      memoryTips: [
        'Nebensatz-Konnektoren ziehen das Verb ans Ende — wie ein Magnet.',
        'Ein Nebensatz am Anfang zählt als Position 1. Danach kommt sofort das Verb.'
      ],
      commonMistakes: [
        {
          mistake: '„weil ich habe keine Zeit“ sagen.',
          whyWrong: 'Nach „weil“ steht das konjugierte Verb ganz am Ende.',
          correctForm: 'weil ich keine Zeit habe'
        },
        {
          mistake: '„Wenn ich Zeit habe, ich rufe an“ sagen.',
          whyWrong: 'Der Nebensatz steht auf Position 1, deshalb kommt danach zuerst das Verb.',
          correctForm: 'Wenn ich Zeit habe, rufe ich an.'
        },
        {
          mistake: '„ob“ für jede indirekte Frage benutzen.',
          whyWrong: '„ob“ steht nur bei Ja/Nein-Fragen. W-Fragen behalten ihr W-Wort.',
          correctForm: 'Ich weiß nicht, wann der Termin ist.'
        }
      ],
      examples: [
        { german: 'Ich komme später, weil mein Zug ausgefallen ist.', english: 'Nach „weil“ steht das Verb „ist“ ganz am Ende.', breakdown: 'weil-Satz mit Verb am Ende.' },
        { german: 'Ich hoffe, dass die Wohnung noch frei ist.', english: '„dass“ gibt eine Information weiter; das Verb steht am Ende.', breakdown: 'dass-Satz.' },
        { german: 'Wenn ich eine Antwort bekomme, schreibe ich dir.', english: 'Der Nebensatz steht vorne, deshalb beginnt der Hauptsatz mit „schreibe“.', breakdown: 'Nebensatz auf Position 1.' },
        { german: 'Ich weiß nicht, ob ich einen neuen Termin brauche.', english: 'Eine indirekte Ja/Nein-Frage — dafür nimmt man „ob“.', breakdown: 'ob-Satz.' },
        { german: 'Kannst du mir sagen, wann der Kurs beginnt?', english: 'Eine indirekte W-Frage — das W-Wort bleibt, das Verb geht ans Ende.', breakdown: 'indirekte W-Frage.' },
        { german: 'Sie sagt, dass sie die Unterlagen gestern geschickt hat.', english: 'Auch im Perfekt steht das konjugierte Verb („hat“) ganz am Ende.', breakdown: 'Perfekt im Nebensatz.' }
      ],
      comparisons: [
        {
          concept: 'Direkte und indirekte Frage',
          explanation: 'Direkt: Wann beginnt der Kurs? Indirekt: Ich weiß nicht, wann der Kurs beginnt.'
        }
      ],
      quickSummary: [
        'weil, dass, wenn und ob schicken das Verb ans Ende.',
        '„ob“ steht nur bei Ja/Nein-Fragen.',
        'In indirekten Fragen bleibt das W-Wort.',
        'Nebensatz vorne → danach kommt sofort das Verb.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Korrigiere: „weil ich habe keine Zeit“',
          answer: 'weil ich keine Zeit habe',
          explanation: 'Das konjugierte Verb steht am Ende.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ob das Büro heute offen ___.',
          answer: 'ist',
          explanation: 'Im ob-Satz steht das Verb ganz am Ende.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Wenn ich Zeit habe, rufe ich an.', 'Wenn ich Zeit habe, ich rufe an.', 'Wenn habe ich Zeit, rufe ich an.'],
          correctIndex: 0,
          explanation: 'Im Nebensatz steht das Verb am Ende; danach beginnt der Hauptsatz mit dem Verb.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du glaubst, der Brief ist wichtig. (mit „dass“)',
          correctAnswer: 'Ich glaube, dass der Brief wichtig ist.',
          explanation: '„dass“ schickt „ist“ ans Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb nach weil/dass/wenn/ob', back: 'Ganz am Ende des Nebensatzes.' },
      { front: 'Wort für die indirekte Ja/Nein-Frage', back: 'ob' }
    ],
    relatedTopics: ['b1-als-vs-wenn', 'b1-indirect-questions-review']
  }),
  createB1Topic({
    id: 'b1-a2-adjectives-prepositions-bridge',
    category: 'A2 Review',
    title: 'Adjektive, Wechselpräpositionen und Verben mit Präposition',
    shortDescription: 'Drei Systeme aus A2, die in B1-Texten viel wichtiger werden.',
    whyItMatters: 'In einem B1-Satz kommen oft alle drei zusammen. Das heißt: Adjektivendungen, Ort oder Richtung und ein Verb mit fester Präposition.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-adjective-endings-cases-intro', 'a2-two-way-prepositions-depth', 'a2-verbs-with-prepositions'],
    tags: ['a2 review', 'adjectives', 'prepositions', 'verb patterns'],
    lesson: {
      overview: 'Bevor die B1-Grammatik schwerer wird, verbinden wir drei Systeme aus A2. Das sind die Adjektivendungen, die Wechselpräpositionen und die Verben mit fester Präposition.',
      coreRule: 'Das Adjektiv passt sich dem Nomen an. Die Wechselpräposition wählt den Fall nach Ort oder Richtung. Verb + Präposition lernst du als festen Ausdruck.',
      detailedExplanation: [
        'In formellen E-Mails siehst du die Adjektivendungen überall: den neuen Vertrag, mit der zuständigen Mitarbeiterin.',
        'Die Wechselpräpositionen brauchst du weiter für Wohnungen, Büros und dafür, wo etwas liegt oder wohin du etwas legst.',
        'Feste Ausdrücke sind auf B1 sehr wichtig: warten auf, sprechen mit/über, sich kümmern um und sich freuen auf/über.',
        'Die Präposition bestimmt den Fall — auch dann, wenn das Verb in deiner Sprache anders funktioniert.',
        'Auf B1 kommen dazu die Formen mit da(r)- und wo(r)-. Sie bauen genau auf diesen festen Präpositionen auf.'
      ],
      structurePatterns: [
        'den neuen Antrag / mit dem neuen Antrag',
        'in die Mappe legen (Richtung) / in der Mappe liegen (Ort)',
        'warten auf + Akkusativ',
        'sich kümmern um + Akkusativ'
      ],
      memoryTips: [
        'Lerne ganze Ausdrücke, nicht einzelne Wörter: den neuen Vertrag, mit dem neuen Vertrag.',
        'Lerne bei Verb + Präposition sofort den Fall mit.'
      ],
      commonMistakes: [
        {
          mistake: '„mit den neuen Vertrag“ sagen.',
          whyWrong: '„mit“ steht mit dem Dativ. Dann müssen Artikel und Adjektiv auch im Dativ stehen.',
          correctForm: 'mit dem neuen Vertrag'
        },
        {
          mistake: '„Ich warte den Bescheid“ sagen.',
          whyWrong: '„warten“ braucht „auf“ + Akkusativ.',
          correctForm: 'Ich warte auf den Bescheid.'
        },
        {
          mistake: 'Bei einer Richtung den Dativ nehmen.',
          whyWrong: 'Richtung (wohin?) steht immer im Akkusativ.',
          correctForm: 'Ich lege den Brief in die Mappe.'
        }
      ],
      examples: [
        { german: 'Ich warte auf den neuen Bescheid.', english: 'warten auf + Akkusativ — deshalb „den neuen“.', breakdown: 'Akkusativ nach „auf“; Adjektiv auf -en.' },
        { german: 'Der Bescheid liegt in der blauen Mappe.', english: 'Wo? Das ist ein Ort — also Dativ.', breakdown: 'in + Dativ (Ort).' },
        { german: 'Ich lege den Brief in die blaue Mappe.', english: 'Wohin? Das ist eine Richtung — also Akkusativ.', breakdown: 'in + Akkusativ (Richtung).' },
        { german: 'Wir sprechen mit der zuständigen Mitarbeiterin.', english: '„mit“ verlangt den Dativ, deshalb „der zuständigen“.', breakdown: 'mit + Dativ; Adjektiv auf -en.' },
        { german: 'Sie kümmert sich um den kaputten Wasserhahn.', english: 'sich kümmern um + Akkusativ.', breakdown: 'um + Akkusativ.' },
        { german: 'Ich freue mich auf den ersten Arbeitstag.', english: 'sich freuen auf + Akkusativ — für etwas in der Zukunft.', breakdown: 'auf + Akkusativ.' }
      ],
      comparisons: [
        {
          concept: 'Drei Systeme in einem Satz',
          explanation: 'Ein B1-Satz kann Adjektivendung, Präpositionsfall und festes Verb mit Präposition gleichzeitig enthalten.'
        }
      ],
      quickSummary: [
        'Die Adjektivendung hängt von Artikel, Fall, Genus und Numerus ab.',
        'Wechselpräpositionen: Dativ beim Ort, Akkusativ bei der Richtung.',
        'Verb + Präposition lernst du immer mit dem Fall.',
        'Diese A2-Systeme tragen viele B1-Strukturen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welcher Fall steht nach „warten auf“?',
          answer: 'Akkusativ',
          explanation: 'Beispiel: Ich warte auf den Bus.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich spreche mit dem ___ Mitarbeiter. (zuständig)',
          answer: 'zuständigen',
          explanation: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Ausdruck zeigt eine Richtung?',
          options: ['in der Mappe', 'in die Mappe', 'mit der Mappe'],
          correctIndex: 1,
          explanation: '„in die Mappe“ = wohin? Das ist eine Richtung, also Akkusativ.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du wartest auf den neuen Vertrag.',
          correctAnswer: 'Ich warte auf den neuen Vertrag.',
          explanation: 'warten auf + Akkusativ: den neuen Vertrag.'
        }
      ]
    },
    reviewCards: [
      { front: 'Ort oder Richtung?', back: 'in der Mappe (Ort) / in die Mappe (Richtung)' },
      { front: 'warten + Präposition', back: 'warten auf + Akkusativ' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-adjective-endings-all-patterns']
  }),
  createB1Topic({
    id: 'b1-perfekt-vs-praeteritum',
    category: 'Past Tenses',
    title: 'Perfekt oder Präteritum?',
    shortDescription: 'Die richtige Vergangenheit für das Gespräch, für Texte und für die häufigsten Verben.',
    whyItMatters: 'Auf B1 sprichst du, schreibst E-Mails, machst Berichte und erzählst Geschichten. Jede Textsorte hat ihre eigene Gewohnheit.',
    difficulty: 'medium',
    estimatedMinutes: 25,
    prerequisites: ['b1-a2-past-tense-bridge'],
    tags: ['past tense', 'perfekt', 'präteritum', 'register'],
    lesson: {
      overview: 'Perfekt und Präteritum sprechen beide über die Vergangenheit. Aber man benutzt sie nicht in jeder Situation gleich.',
      coreRule: 'Nimm das Perfekt für die meisten Handlungen im Gespräch. Nimm das Präteritum in geschriebenen Texten und bei sehr häufigen Verben wie sein, haben und den Modalverben.',
      detailedExplanation: [
        'Im Alltag klingt „Ich habe angerufen“ für die meisten Menschen natürlicher als „Ich rief an“.',
        'sein, haben und die Modalverben stehen auch beim Sprechen oft im Präteritum: war, hatte, musste, konnte.',
        'In Berichten, Geschichten und offiziellen Texten steht öfter das Präteritum.',
        'In einer formellen E-Mail darfst du beides mischen: Ich war krank und habe den Termin deshalb verpasst.',
        'Die Bedeutung ist oft gleich. Was sich ändert, ist der Ton und die Textsorte.'
      ],
      structurePatterns: [
        'Gespräch: Ich habe den Termin abgesagt.',
        'Häufiges Verb im Gespräch: Ich war krank.',
        'Geschriebener Text: Der Zug kam um 9:40 Uhr an.',
        'Gemischt: Ich hatte keine Zeit und habe später angerufen.'
      ],
      memoryTips: [
        'Sprich mit dem Perfekt — aber halte war, hatte und musste immer bereit.',
        'Schreib Geschichten mit mehr Präteritum.'
      ],
      commonMistakes: [
        {
          mistake: 'In einem formellen Bericht nur das Perfekt benutzen.',
          whyWrong: 'Im geschriebenen Deutsch erwartet man oft mehr Präteritum.',
          correctForm: 'Der Kunde meldete den Schaden und wartete auf eine Antwort.'
        },
        {
          mistake: 'Im lockeren Gespräch jede Handlung ins Präteritum setzen.',
          whyWrong: 'Das klingt steif und altmodisch.',
          correctForm: 'Ich habe gestern die Bank angerufen.'
        },
        {
          mistake: 'Die Modalverben im Präteritum vermeiden.',
          whyWrong: 'musste, konnte, wollte und durfte sind ganz normale Alltagsformen.',
          correctForm: 'Ich musste den Termin verschieben.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern bei der Krankenkasse angerufen.', english: 'Eine Handlung im Gespräch — das Perfekt klingt hier natürlich.', breakdown: 'Perfekt: habe … angerufen.' },
        { german: 'Ich war letzte Woche krank.', english: '„war“ ist auch beim Sprechen ganz normal.', breakdown: 'sein → war.' },
        { german: 'Der Brief kam am Dienstag an.', english: 'So klingt ein Bericht oder eine Geschichte.', breakdown: 'ankommen → kam … an (Präteritum).' },
        { german: 'Wir hatten ein Problem mit dem Konto.', english: '„hatten“ passt beim Sprechen und beim Schreiben.', breakdown: 'haben → hatten.' },
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'Modalverb im Präteritum, der Infinitiv steht am Ende.', breakdown: 'können → konnte + Infinitiv.' },
        { german: 'Der Mitarbeiter prüfte den Antrag und schickte eine Antwort.', english: 'Zwei Handlungen nacheinander — typisch für einen geschriebenen Bericht.', breakdown: 'prüfte, schickte = Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Welcher Ton?',
          explanation: 'Das Perfekt klingt nach Gespräch. Das Präteritum klingt nach Text und Erzählung — außer bei den sehr häufigen Verben.'
        }
      ],
      quickSummary: [
        'Perfekt = die normale gesprochene Vergangenheit bei Handlungen.',
        'Präteritum = üblich im geschriebenen Text.',
        'war, hatte und die Modalverben sind auch im Gespräch häufig.',
        'Mischen ist erlaubt, wenn es zum Text passt.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welche Form benutzt man im Gespräch für „sein“ in der Vergangenheit?',
          answer: 'ich war',
          explanation: '„sein“ steht beim Sprechen meistens im Präteritum.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern bei der Bank angerufen.',
          answer: 'habe',
          explanation: '„anrufen“ steht im Gespräch normalerweise im Perfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Was klingt in einem lockeren Gespräch natürlich?',
          options: ['Ich rief gestern an.', 'Ich habe gestern angerufen.', 'Ich anrief gestern.'],
          correctIndex: 1,
          explanation: 'Bei den meisten Handlungsverben klingt das Perfekt natürlich.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du warst krank und hattest keine Zeit.',
          correctAnswer: 'Ich war krank und hatte keine Zeit.',
          explanation: 'war und hatte sind die üblichen Präteritum-Formen.'
        }
      ]
    },
    reviewCards: [
      { front: 'Vergangenheit im Gespräch', back: 'Perfekt' },
      { front: 'Verben, die auch beim Sprechen im Präteritum stehen', back: 'sein, haben, die Modalverben' }
    ],
    relatedTopics: ['b1-regular-praeteritum', 'b1-narrative-past-written']
  }),
  createB1Topic({
    id: 'b1-regular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum der regelmäßigen Verben',
    shortDescription: 'Formen wie machte, lernte, arbeitete und wartete — die Vergangenheit im geschriebenen Text.',
    whyItMatters: 'Das regelmäßige Präteritum brauchst du für Berichte, Geschichten, Beschwerden und für das Lesen von offiziellen Texten.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-perfekt-vs-praeteritum'],
    tags: ['präteritum', 'regular verbs', 'written German'],
    lesson: {
      overview: 'Die regelmäßigen Präteritum-Formen sind einfach zu bilden. Du brauchst sie vor allem im geschriebenen Deutsch.',
      coreRule: 'Bei regelmäßigen Verben: Stamm + -te. ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten.',
      detailedExplanation: [
        'Nimm zuerst den Stamm: machen → mach.',
        'Bei ich und er/sie/es kommt nur -te dazu: ich machte, er machte.',
        'Bei du und ihr kommt nach dem -te noch eine Endung: du machtest, ihr machtet.',
        'Endet der Stamm auf -t oder -d, kommt meistens -ete: arbeiten → arbeitete, warten → wartete.',
        'Beim Sprechen klingt das Perfekt oft natürlicher. Im geschriebenen Text ist das Präteritum aber ganz normal.'
      ],
      structurePatterns: [
        'ich/er machte',
        'du machtest',
        'wir/sie machten',
        'ihr machtet',
        'ich arbeitete'
      ],
      memoryTips: [
        'Das Signal ist immer das -te.',
        'Wenn der Stamm schwer auszusprechen ist, kommt -ete.'
      ],
      commonMistakes: [
        {
          mistake: 'Ein „ge-“ ans Präteritum hängen.',
          whyWrong: '„ge-“ gehört zum Partizip II, nicht zum Präteritum.',
          correctForm: 'Ich machte eine Pause.'
        },
        {
          mistake: 'Bei „arbeiten“ das -ete vergessen.',
          whyWrong: '„arbeitte“ ist falsch — richtig ist arbeitete.',
          correctForm: 'Ich arbeitete bis acht Uhr.'
        },
        {
          mistake: 'Regelmäßige Endungen bei unregelmäßigen Verben benutzen.',
          whyWrong: 'Unregelmäßige Verben ändern oft den Stamm.',
          correctForm: 'Ich ging — nicht „ich gehte“.'
        }
      ],
      examples: [
        { german: 'Der Mitarbeiter prüfte den Antrag.', english: 'Regelmäßig: Stamm + -te.', breakdown: 'prüfen → prüfte.' },
        { german: 'Ich arbeitete damals in einem Café.', english: 'Der Stamm endet auf -t, deshalb kommt -ete.', breakdown: 'arbeiten → arbeitete.' },
        { german: 'Wir warteten eine Stunde auf den Bus.', english: 'Auch hier -ete, dazu die Endung für „wir“.', breakdown: 'warten → warteten.' },
        { german: 'Sie machte eine Ausbildung in Köln.', english: 'ich und er/sie/es haben die gleiche Form.', breakdown: 'machen → machte.' },
        { german: 'Der Kurs kostete 250 Euro.', english: 'Der Stamm endet auf -t → kostete.', breakdown: 'kosten → kostete.' },
        { german: 'Ich lernte dort viele neue Wörter.', english: 'Ganz regelmäßig: lern + te.', breakdown: 'lernen → lernte.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt oder regelmäßiges Präteritum?',
          explanation: '„Ich habe gearbeitet“ klingt nach Gespräch. „Ich arbeitete“ klingt nach Text und Erzählung.'
        }
      ],
      quickSummary: [
        'Das regelmäßige Präteritum hat immer ein -te.',
        'Die Formen für ich und er/sie/es sind gleich.',
        'Stamm auf -t oder -d → -ete.',
        'Du brauchst es vor allem zum Schreiben und Lesen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „ich mache“?',
          answer: 'ich machte',
          explanation: 'Regelmäßige Verben: Stamm + -te.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Kurs ___ um neun Uhr. („starten“, regelmäßig)',
          answer: 'startete',
          explanation: '„starten“ ist regelmäßig; der Stamm endet auf -t, also -ete.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das regelmäßige Präteritum von „warten“ für „wir“.',
          options: ['wir warteten', 'wir gewartet', 'wir warteten haben'],
          correctIndex: 0,
          explanation: 'Regelmäßiges Präteritum: wir warteten.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib im Präteritum: Der Mitarbeiter prüft das Formular.',
          correctAnswer: 'Der Mitarbeiter prüfte das Formular.',
          explanation: 'prüfen → prüfte.'
        }
      ]
    },
    reviewCards: [
      { front: 'Signal des regelmäßigen Präteritums', back: '-te' },
      { front: '„machen“ im Präteritum', back: 'ich machte, wir machten' }
    ],
    relatedTopics: ['b1-irregular-praeteritum', 'b1-narrative-past-written']
  }),
  createB1Topic({
    id: 'b1-irregular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum der unregelmäßigen Verben',
    shortDescription: 'Häufige Formen wie ging, kam, fand, schrieb, bekam und blieb erkennen.',
    whyItMatters: 'Das unregelmäßige Präteritum steht überall: in Geschichten, in Nachrichten, in E-Mails und in Lesetexten.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-regular-praeteritum'],
    tags: ['präteritum', 'irregular verbs', 'reading'],
    lesson: {
      overview: 'Unregelmäßige Verben ändern im Präteritum meistens den Stamm. Sie bekommen kein -te.',
      coreRule: 'Lerne die häufigen Formen wie Vokabeln: gehen → ging, kommen → kam, finden → fand, schreiben → schrieb, bleiben → blieb.',
      detailedExplanation: [
        'Unregelmäßige Verben ändern oft den Vokal: gehen → ging, finden → fand.',
        'Bei ich und er/sie/es kommt keine Endung dazu: ich ging, er ging.',
        'Bei du und ihr kommt eine Endung dazu: du gingst, ihr gingt.',
        'Viele dieser Formen stehen in Berichten und Erzählungen.',
        'Auf B1 ist Erkennen genauso wichtig wie selbst benutzen.'
      ],
      structurePatterns: [
        'gehen → ging',
        'kommen → kam',
        'finden → fand',
        'schreiben → schrieb',
        'bleiben → blieb'
      ],
      memoryTips: [
        'Lerne das Präteritum immer zusammen mit dem Partizip II: gehen – ging – gegangen.',
        'Kurze Nachrichtentexte lesen ist das beste Training.'
      ],
      commonMistakes: [
        {
          mistake: '„ich gehte“ sagen.',
          whyWrong: '„gehen“ ist unregelmäßig.',
          correctForm: 'ich ging'
        },
        {
          mistake: 'Bei „finden“ ein -te anhängen.',
          whyWrong: '„finden“ wird zu „fand“.',
          correctForm: 'Ich fand die Adresse nicht.'
        },
        {
          mistake: 'Bei ich und er/sie/es eine Endung anhängen.',
          whyWrong: 'Diese zwei Formen stehen ohne Endung.',
          correctForm: 'Er kam spät.'
        }
      ],
      examples: [
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'Der Vokal ändert sich: o → a.', breakdown: 'kommen → kam.' },
        { german: 'Ich fand die Adresse nicht sofort.', english: 'Kein -te, sondern ein neuer Stamm.', breakdown: 'finden → fand.' },
        { german: 'Sie schrieb eine Beschwerde an den Kundenservice.', english: 'Auch hier ändert sich der Vokal: ei → ie.', breakdown: 'schreiben → schrieb.' },
        { german: 'Wir gingen nach dem Termin nach Hause.', english: 'Bei „wir“ kommt die Endung -en dazu.', breakdown: 'gehen → gingen.' },
        { german: 'Er blieb wegen des Streiks zu Hause.', english: 'Bei er/sie/es steht die Form ohne Endung.', breakdown: 'bleiben → blieb.' },
        { german: 'Ich bekam später eine Antwort vom Amt.', english: 'bekommen gehört zur gleichen Gruppe wie kommen.', breakdown: 'bekommen → bekam.' }
      ],
      comparisons: [
        {
          concept: 'Unregelmäßiges Präteritum oder Perfekt?',
          explanation: '„Der Zug kam“ steht oft in Texten. „Der Zug ist gekommen“ ist richtig, aber in einem Bericht länger und weniger üblich.'
        }
      ],
      quickSummary: [
        'Unregelmäßige Verben ändern im Präteritum den Stamm.',
        'ich und er/sie/es stehen ohne Endung.',
        'Häufig: ging, kam, fand, schrieb, blieb, bekam.',
        'Zum Lesen auf B1 musst du diese Formen erkennen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „gehen“?',
          answer: 'ging',
          explanation: '„gehen“ ist unregelmäßig.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Zug ___ zu spät. (kommen)',
          answer: 'kam',
          explanation: 'kommen → kam.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das richtige Präteritum von „finden“.',
          options: ['findete', 'fand', 'gefundet'],
          correctIndex: 1,
          explanation: 'finden → fand.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib im Präteritum: Sie schreibt eine E-Mail.',
          correctAnswer: 'Sie schrieb eine E-Mail.',
          explanation: 'schreiben → schrieb.'
        }
      ]
    },
    reviewCards: [
      { front: 'gehen, kommen, finden im Präteritum', back: 'ging, kam, fand' },
      { front: 'schreiben, bleiben, bekommen im Präteritum', back: 'schrieb, blieb, bekam' }
    ],
    relatedTopics: ['b1-narrative-past-written', 'b1-plusquamperfekt-intro']
  }),
  createB1Topic({
    id: 'b1-modal-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum der Modalverben',
    shortDescription: 'konnte, musste, wollte, durfte, sollte und mochte in echten Erklärungen benutzen.',
    whyItMatters: 'Mit den Modalverben in der Vergangenheit erklärst du, warum etwas passiert ist: Entschuldigungen, Pflichten, Erlaubnis und Ratschläge.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-praeteritum-sein-haben-modals'],
    tags: ['modal verbs', 'präteritum', 'past tense'],
    lesson: {
      overview: 'Die Modalverben stehen sehr oft im Präteritum — beim Sprechen und beim Schreiben.',
      coreRule: 'Das Modalverb im Präteritum steht auf Position 2. Das Hauptverb steht als Infinitiv am Ende.',
      detailedExplanation: [
        'können → konnte: Du hattest die Möglichkeit oder die Fähigkeit.',
        'müssen → musste: Es war notwendig.',
        'wollen → wollte: Das war dein Plan.',
        'dürfen → durfte: Du hattest die Erlaubnis.',
        'sollen → sollte: Ein Rat, eine Erwartung oder eine Anweisung.'
      ],
      structurePatterns: [
        'Ich konnte nicht kommen.',
        'Wir mussten lange warten.',
        'Sie wollte einen Termin machen.',
        'Er durfte früher gehen.',
        'Du solltest die Versicherung anrufen.'
      ],
      memoryTips: [
        'Modalverb im Präteritum + Infinitiv am Ende — das ist die einfachste Lösung auf B1.',
        'konnte und musste brauchst du jeden Tag.'
      ],
      commonMistakes: [
        {
          mistake: 'Für die Vergangenheit das Modalverb im Präsens benutzen.',
          whyWrong: 'Die Zeit ist vergangen, also braucht das Modalverb eine Vergangenheitsform.',
          correctForm: 'Ich konnte gestern nicht kommen.'
        },
        {
          mistake: 'Den Infinitiv am Ende vergessen.',
          whyWrong: 'Das Modalverb braucht die Handlung dazu.',
          correctForm: 'Ich musste den Antrag ausfüllen.'
        },
        {
          mistake: 'durfte und konnte verwechseln.',
          whyWrong: 'durfte = die Erlaubnis haben. konnte = die Möglichkeit haben.',
          correctForm: 'Ich durfte gehen. Ich konnte gehen.'
        }
      ],
      examples: [
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'Es war nicht möglich — der Infinitiv steht am Ende.', breakdown: 'konnte + Infinitiv.' },
        { german: 'Wir mussten beim Amt lange warten.', english: 'Es war notwendig.', breakdown: 'mussten + Infinitiv.' },
        { german: 'Sie wollte den Termin verschieben.', english: 'Das war ihr Plan.', breakdown: 'wollte + Infinitiv.' },
        { german: 'Er durfte wegen der Krankheit zu Hause bleiben.', english: 'Er hatte die Erlaubnis.', breakdown: 'durfte + Infinitiv.' },
        { german: 'Du solltest die Rechnung sofort bezahlen.', english: '„solltest“ gibt einen Rat oder eine Anweisung.', breakdown: 'solltest + Infinitiv.' },
        { german: 'Ich mochte den alten Kurs sehr.', english: 'mögen → mochte. Hier steht kein zweites Verb.', breakdown: 'mögen → mochte.' }
      ],
      comparisons: [
        {
          concept: 'Modalverb im Perfekt oder im Präteritum?',
          explanation: '„Ich habe arbeiten müssen“ ist richtig. Aber „Ich musste arbeiten“ ist kürzer und viel üblicher.'
        }
      ],
      quickSummary: [
        'Modalverben stehen in der Vergangenheit meistens im Präteritum.',
        'Modalverb auf Position 2, Infinitiv am Ende.',
        'konnte = es war möglich.',
        'durfte = es war erlaubt.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „müssen“ bei „ich“?',
          answer: 'musste',
          explanation: 'Ich musste.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern nicht kommen. (können)',
          answer: 'konnte',
          explanation: 'können → konnte.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz bedeutet: Du hattest die Erlaubnis, früher zu gehen?',
          options: ['Ich konnte früher gehen.', 'Ich durfte früher gehen.', 'Ich wollte früher gehen.'],
          correctIndex: 1,
          explanation: '„durfte“ zeigt die Erlaubnis.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Ihr musstet lange warten. (mit „wir“)',
          correctAnswer: 'Wir mussten lange warten.',
          explanation: '„mussten“ ist das Modalverb im Präteritum; „warten“ bleibt Infinitiv.'
        }
      ]
    },
    reviewCards: [
      { front: 'können/müssen/wollen/dürfen in der Vergangenheit', back: 'konnte, musste, wollte, durfte' },
      { front: 'Satzbau mit Modalverb im Präteritum', back: 'Ich musste lange warten.' }
    ],
    relatedTopics: ['b1-double-infinitive-basics', 'b1-advice-sollte']
  }),
  createB1Topic({
    id: 'b1-narrative-past-written',
    category: 'Past Tenses',
    title: 'Erzählen im geschriebenen Deutsch',
    shortDescription: 'Mit dem Präteritum kurze Berichte, Geschichten und formelle Beschreibungen schreiben.',
    whyItMatters: 'In der B1-Prüfung und im Alltag schreibst du kurze Berichte, beschreibst Probleme und erzählst, was passiert ist.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-regular-praeteritum', 'b1-irregular-praeteritum'],
    tags: ['writing', 'narration', 'präteritum'],
    lesson: {
      overview: 'Im geschriebenen Deutsch erzählt man die Ereignisse meistens im Präteritum — eines nach dem anderen.',
      coreRule: 'Nimm das Präteritum für eine Kette von Ereignissen in einem Text, besonders in Berichten und formellen Beschreibungen.',
      detailedExplanation: [
        'Das Präteritum klingt in einem Text kurz und geordnet.',
        'Zeit-Konnektoren bringen Ordnung: zuerst, dann, danach, später, schließlich.',
        'Man braucht es für Berichte über Verspätungen, Unfälle, Probleme mit dem Service und offizielle Abläufe.',
        'Wenn der Text persönlicher ist, darfst du auch Perfekt dazwischen benutzen.',
        'Das Ziel ist Klarheit, nicht schöner Stil.'
      ],
      structurePatterns: [
        'Zuerst + Präteritum.',
        'Dann + Präteritum.',
        'Später + Präteritum.',
        'Schließlich + Präteritum.'
      ],
      memoryTips: [
        'Denk beim Schreiben an eine Zeitleiste: Was war zuerst, was danach?',
        'Schreib kurze, klare Sätze — nicht einen langen Satz mit allem drin.'
      ],
      commonMistakes: [
        {
          mistake: 'In einem formellen Bericht jedes Ereignis mit „ich habe …“ schreiben.',
          whyWrong: 'Das wirkt einfach und wiederholt sich schnell.',
          correctForm: 'Zuerst prüfte ich die Rechnung. Dann rief ich den Kundenservice an.'
        },
        {
          mistake: 'Die Zeitformen ohne Grund mischen.',
          whyWrong: 'Ein Bericht soll gleichmäßig wirken.',
          correctForm: 'Nimm für die Hauptereignisse durchgehend das Präteritum.'
        },
        {
          mistake: 'Die Konnektoren weglassen.',
          whyWrong: 'Ohne Konnektoren versteht der Leser die Reihenfolge schlechter.',
          correctForm: 'Zuerst …, danach …, schließlich …'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: 'So beginnt eine Zeitleiste im Text.', breakdown: '„Zuerst“ auf Position 1, danach das Verb.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Nach „dann“ steht sofort das Verb.', breakdown: 'anrufen → rief … an.' },
        { german: 'Danach erklärte ich das Problem.', english: 'Regelmäßiges Präteritum: erklär + te.', breakdown: 'erklären → erklärte.' },
        { german: 'Später bekam ich eine Bestätigung per E-Mail.', english: 'Unregelmäßig: bekommen → bekam.', breakdown: 'bekommen → bekam.' },
        { german: 'Schließlich wurde der Fehler korrigiert.', english: 'Hier steht das Passiv — wer den Fehler korrigiert hat, ist nicht wichtig.', breakdown: 'wurde + Partizip II = Passiv im Präteritum.' },
        { german: 'Am Ende war alles geklärt.', english: '„war“ beschreibt am Schluss den Zustand.', breakdown: 'sein → war.' }
      ],
      comparisons: [
        {
          concept: 'Die Zeitleiste',
          explanation: 'Präteritum plus Konnektoren ergibt eine klare Zeitleiste — perfekt für E-Mails, Berichte und Prüfungsaufgaben.'
        }
      ],
      quickSummary: [
        'In geschriebenen Erzählungen steht meistens das Präteritum.',
        'Konnektoren geben dem Text Ordnung.',
        'Bleib bei einer Zeitform.',
        'Klar ist besser als kompliziert.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Nenne drei Konnektoren zum Erzählen.',
          answer: 'zuerst, dann, danach',
          explanation: 'Auch „später“ und „schließlich“ sind sehr nützlich.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Dann ___ ich den Kundenservice an. (anrufen, Präteritum)',
          answer: 'rief',
          explanation: 'anrufen → rief … an; die Vorsilbe steht am Ende.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor steht am Schluss einer Erzählung?',
          options: ['zuerst', 'schließlich', 'während'],
          correctIndex: 1,
          explanation: '„schließlich“ nennt das letzte Ereignis.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib: Als Erstes hast du die Rechnung geprüft. (mit „zuerst“, im Präteritum)',
          correctAnswer: 'Zuerst prüfte ich die Rechnung.',
          explanation: '„prüfen“ ist regelmäßig: prüfte. Nach „Zuerst“ kommt sofort das Verb.'
        }
      ]
    },
    reviewCards: [
      { front: 'Konnektoren für die Zeitleiste', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Zeitform beim Erzählen im Text', back: 'Präteritum' }
    ],
    relatedTopics: ['b1-narration-time-connectors', 'b1-passive-present-praeteritum']
  }),
  createB1Topic({
    id: 'b1-plusquamperfekt-intro',
    category: 'Past Tenses',
    title: 'Das Plusquamperfekt — der Anfang',
    shortDescription: 'hatte/war + Partizip II: die Vergangenheit vor der Vergangenheit.',
    whyItMatters: 'Mit dem Plusquamperfekt erklärst du, warum etwas passiert ist — du zeigst, was vorher schon passiert war.',
    difficulty: 'hard',
    estimatedMinutes: 24,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'a2-perfekt-haben-vs-sein'],
    tags: ['plusquamperfekt', 'past tense', 'narration'],
    lesson: {
      overview: 'Das Plusquamperfekt beschreibt ein Ereignis, das VOR einem anderen Ereignis in der Vergangenheit passiert ist.',
      coreRule: 'Nimm „hatte“ oder „war“ + Partizip II: Ich hatte bezahlt. Ich war gegangen.',
      detailedExplanation: [
        'Das Perfekt sagt: Ich habe bezahlt. Das Plusquamperfekt sagt: Ich hatte bezahlt — also noch früher.',
        'Verben mit „haben“ im Perfekt nehmen „hatte“: Ich hatte bezahlt.',
        'Verben mit „sein“ im Perfekt nehmen „war“: Ich war angekommen.',
        'Sehr oft steht das Plusquamperfekt mit „nachdem“: Nachdem ich bezahlt hatte, bekam ich eine Quittung.',
        'Du brauchst es in Geschichten, in formellen Erklärungen und in Beschwerde-E-Mails.'
      ],
      structurePatterns: [
        'hatte + Partizip II',
        'war + Partizip II',
        'Nachdem + Subjekt + Objekt + Partizip II + hatte/war, Hauptsatz im Präteritum',
        'Hauptsatz im Präteritum, weil + früheres Ereignis im Plusquamperfekt'
      ],
      memoryTips: [
        'Das Plusquamperfekt ist einen Schritt weiter zurück als die normale Vergangenheit.',
        'Das Hilfsverb wählst du wie im Perfekt — nur im Präteritum: hatte / war.'
      ],
      commonMistakes: [
        {
          mistake: '„habe“ oder „bin“ statt „hatte“ oder „war“ benutzen.',
          whyWrong: 'Das Plusquamperfekt braucht das Hilfsverb in der Vergangenheit.',
          correctForm: 'Ich hatte die Rechnung bezahlt.'
        },
        {
          mistake: 'Bei Verben der Bewegung „hatte“ benutzen.',
          whyWrong: 'Das Hilfsverb folgt der Perfekt-Logik: ankommen nimmt „sein“.',
          correctForm: 'Ich war schon angekommen.'
        },
        {
          mistake: 'Das Plusquamperfekt für jedes Ereignis in der Vergangenheit benutzen.',
          whyWrong: 'Es steht nur für das Ereignis, das VOR einem anderen passiert ist.',
          correctForm: 'Ich kam zu spät, weil der Zug ausgefallen war.'
        }
      ],
      examples: [
        { german: 'Ich hatte die Rechnung schon bezahlt.', english: 'bezahlen nimmt „haben“, deshalb hier „hatte“.', breakdown: 'hatte + bezahlt.' },
        { german: 'Als ich ankam, war der Kurs schon angefangen.', english: 'Der Kurs hat vor meiner Ankunft begonnen — also noch früher.', breakdown: 'war + angefangen.' },
        { german: 'Nachdem ich den Antrag abgeschickt hatte, bekam ich eine Bestätigung.', english: 'Zuerst abschicken, dann die Bestätigung.', breakdown: 'nachdem + Plusquamperfekt; Hauptsatz im Präteritum.' },
        { german: 'Der Zug kam zu spät, weil ein Signal ausgefallen war.', english: 'Der Grund liegt noch weiter zurück.', breakdown: 'war ausgefallen = früheres Ereignis.' },
        { german: 'Sie konnte nicht zahlen, weil sie ihre Karte vergessen hatte.', english: 'Sie hat die Karte vorher vergessen — deshalb Plusquamperfekt.', breakdown: 'hatte vergessen.' },
        { german: 'Wir waren schon gegangen, als die Nachricht kam.', english: 'gehen nimmt „sein“, deshalb hier „waren“.', breakdown: 'waren + gegangen.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt oder Plusquamperfekt?',
          explanation: 'Das Perfekt erzählt ein Ereignis in der Vergangenheit. Das Plusquamperfekt erzählt ein Ereignis, das davor schon fertig war.'
        }
      ],
      quickSummary: [
        'Plusquamperfekt = die Vergangenheit vor der Vergangenheit.',
        'hatte/war + Partizip II.',
        'Das Hilfsverb wählst du wie im Perfekt.',
        'Sehr oft mit „nachdem“ oder „weil“.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Hilfsverb braucht „bezahlen“ im Plusquamperfekt?',
          answer: 'hatte',
          explanation: 'bezahlen nimmt im Perfekt „haben“, also im Plusquamperfekt „hatte“.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ die Rechnung schon bezahlt.',
          answer: 'hatte',
          explanation: 'hatte + Partizip II = Plusquamperfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Ich hatte angekommen.', 'Ich war angekommen.', 'Ich bin angekommen hatte.'],
          correctIndex: 1,
          explanation: '„ankommen“ nimmt „sein“, deshalb „war angekommen“.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Zuerst hast du die E-Mail geschickt, danach hast du angerufen. (mit „nachdem“)',
          correctAnswer: 'Nachdem ich die E-Mail geschickt hatte, rief ich an.',
          explanation: 'Der nachdem-Satz steht im Plusquamperfekt, der Hauptsatz im Präteritum.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel für das Plusquamperfekt', back: 'hatte/war + Partizip II' },
      { front: 'Konnektor für das frühere Ereignis', back: 'nachdem' }
    ],
    relatedTopics: ['b1-nachdem-bevor-waehrend-seitdem', 'b1-narration-time-connectors']
  }),
  createB1Topic({
    id: 'b1-narration-time-connectors',
    category: 'Past Tenses',
    title: 'Zeit-Konnektoren zum Erzählen',
    shortDescription: 'zuerst, dann, danach, später, schließlich — und bevor und nachdem.',
    whyItMatters: 'Mit klaren Zeit-Konnektoren versteht der Leser deine Geschichte, deinen Bericht oder deine Beschwerde-E-Mail sofort.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-narrative-past-written', 'b1-plusquamperfekt-intro'],
    tags: ['connectors', 'narration', 'time'],
    lesson: {
      overview: 'Zum Erzählen brauchst du eine Zeitleiste. Manche Konnektoren stehen im Hauptsatz, andere leiten einen Nebensatz ein.',
      coreRule: 'Nach zuerst/dann/danach/später/schließlich steht das Verb auf Position 2. Nach bevor/nachdem steht das Verb am ENDE.',
      detailedExplanation: [
        'zuerst, dann, danach, später und schließlich stehen oft auf Position 1. Danach kommt sofort das Verb.',
        '„bevor“ schickt das Verb ans Ende seines Satzes.',
        '„nachdem“ steht sehr oft mit dem Plusquamperfekt, wenn das frühere Ereignis wichtig ist.',
        'Eine klare Zeitleiste hilft dir in der B1-Prüfung und in echten E-Mails.',
        'Pack nicht alles in einen Satz. Mach für jeden Schritt einen eigenen Satz.'
      ],
      structurePatterns: [
        'Zuerst + Verb + Subjekt …',
        'Danach + Verb + Subjekt …',
        'Bevor + Subjekt + Rest + Verb, Hauptsatz.',
        'Nachdem + Subjekt + Partizip II + hatte/war, Hauptsatz.'
      ],
      memoryTips: [
        'Ein Konnektor pro Schritt reicht.',
        'bevor und nachdem sind Nebensatz-Konnektoren — achte auf das Verb am Ende.'
      ],
      commonMistakes: [
        {
          mistake: '„Danach ich rief an“ sagen.',
          whyWrong: '„Danach“ steht auf Position 1, deshalb kommt das Verb auf Position 2.',
          correctForm: 'Danach rief ich an.'
        },
        {
          mistake: 'Nach „bevor“ die Wortstellung des Hauptsatzes benutzen.',
          whyWrong: '„bevor“ leitet einen Nebensatz ein.',
          correctForm: 'Bevor ich ging, bezahlte ich.'
        },
        {
          mistake: '„nachdem“ benutzen, ohne das frühere Ereignis klar zu zeigen.',
          whyWrong: 'Nach „nachdem“ passt das Plusquamperfekt am besten.',
          correctForm: 'Nachdem ich bezahlt hatte, ging ich.'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: '„Zuerst“ steht auf Position 1, das Verb folgt sofort.', breakdown: 'Konnektor im Hauptsatz.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Nach „dann“ kommt zuerst das Verb, dann das Subjekt.', breakdown: 'Verb auf Position 2.' },
        { german: 'Danach erklärte ich das Problem.', english: 'Der nächste Schritt in der Zeitleiste.', breakdown: 'Verb auf Position 2.' },
        { german: 'Später bekam ich eine Antwort.', english: '„Später“ zuerst, danach das Verb.', breakdown: 'Verb auf Position 2.' },
        { german: 'Bevor ich ging, unterschrieb ich das Formular.', english: 'Im bevor-Satz steht das Verb ganz am Ende.', breakdown: 'Nebensatz mit Verb am Ende.' },
        { german: 'Nachdem ich die Bestätigung bekommen hatte, war ich beruhigt.', english: 'Zuerst die Bestätigung, dann die Ruhe.', breakdown: 'nachdem + Plusquamperfekt.' }
      ],
      comparisons: [
        {
          concept: '„danach“ oder „nachdem“?',
          explanation: '„Danach“ beginnt einen Hauptsatz — das Verb steht auf Position 2. „Nachdem“ beginnt einen Nebensatz — das Verb steht am Ende.'
        }
      ],
      quickSummary: [
        'zuerst/dann/danach/später/schließlich → Verb auf Position 2.',
        'bevor/nachdem → Verb am Ende.',
        '„nachdem“ steht oft mit dem Plusquamperfekt.',
        'Konnektoren bauen eine klare Zeitleiste.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Steht nach „danach“ am Satzanfang zuerst das Verb?',
          answer: 'Ja',
          explanation: 'Danach rief ich an. — „Danach“ ist Position 1, das Verb kommt auf Position 2.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nachdem ich bezahlt ___, ging ich nach Hause.',
          answer: 'hatte',
          explanation: 'Nach „nachdem“ steht das frühere Ereignis im Plusquamperfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor schickt das Verb ans Ende?',
          options: ['danach', 'später', 'bevor'],
          correctIndex: 2,
          explanation: '„bevor“ ist ein Nebensatz-Konnektor.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Danach hast du beim Amt angerufen. (mit „ich“, im Präteritum)',
          correctAnswer: 'Danach rief ich beim Amt an.',
          explanation: '„Danach“ auf Position 1, Verb auf Position 2, die Vorsilbe „an“ am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Konnektoren im Hauptsatz', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Konnektoren im Nebensatz', back: 'bevor, nachdem' }
    ],
    relatedTopics: ['b1-plusquamperfekt-intro', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-als-vs-wenn',
    category: 'Subordinate Clauses',
    title: 'als oder wenn?',
    shortDescription: 'Zwei Wörter für „wann“ — und wann du welches nimmst.',
    whyItMatters: 'Deutsch trennt genau: ein einmaliges Ereignis in der Vergangenheit oder eine wiederholte Situation und eine Bedingung.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'als', 'wenn', 'time'],
    lesson: {
      overview: '„als“ und „wenn“ zeigen beide einen Zeitpunkt. Aber man benutzt sie in verschiedenen Situationen.',
      coreRule: '„als“ steht für EIN Ereignis in der Vergangenheit. „wenn“ steht für wiederholte Ereignisse, für die Gegenwart, für die Zukunft und für Bedingungen.',
      detailedExplanation: [
        '„als“ zeigt einen einzigen Moment in der Vergangenheit: Als ich in Berlin ankam, regnete es.',
        '„wenn“ zeigt eine wiederholte Situation in der Vergangenheit: Wenn ich früher krank war, blieb ich zu Hause.',
        '„wenn“ zeigt auch eine Bedingung in Gegenwart oder Zukunft: Wenn ich Zeit habe, komme ich mit.',
        'Beide sind Nebensatz-Konnektoren. Das konjugierte Verb steht am Ende.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem Verb.'
      ],
      structurePatterns: [
        'Als + einmaliges Ereignis in der Vergangenheit, Verb + Subjekt …',
        'Wenn + wiederholt oder Bedingung, Verb + Subjekt …',
        'Hauptsatz, als/wenn + Subjekt + Rest + Verb.',
        'Immer wenn … = jedes Mal'
      ],
      memoryTips: [
        'als = ein Moment in der Vergangenheit.',
        'wenn = jedes Mal, oder: falls.'
      ],
      commonMistakes: [
        {
          mistake: '„wenn“ für ein einmaliges Ereignis in der Vergangenheit benutzen.',
          whyWrong: 'Für ein einmaliges Ereignis in der Vergangenheit nimmt man „als“.',
          correctForm: 'Als ich in Deutschland ankam, war ich nervös.'
        },
        {
          mistake: '„als“ für eine Bedingung in der Zukunft benutzen.',
          whyWrong: 'Zukunft und Bedingung → „wenn“.',
          correctForm: 'Wenn ich Zeit habe, rufe ich dich an.'
        },
        {
          mistake: 'Nach „als“ das Verb nicht ans Ende stellen.',
          whyWrong: '„als“ leitet einen Nebensatz ein.',
          correctForm: 'Als ich den Brief bekam, war ich überrascht.'
        }
      ],
      examples: [
        { german: 'Als ich nach Deutschland kam, konnte ich nur wenig Deutsch.', english: 'Das ist einmal passiert — deshalb „als“.', breakdown: 'einmaliges Ereignis in der Vergangenheit.' },
        { german: 'Als der Brief ankam, war ich erleichtert.', english: 'Ein bestimmter Moment in der Vergangenheit.', breakdown: 'als + Präteritum.' },
        { german: 'Wenn ich früher Prüfungen hatte, war ich immer nervös.', english: 'Das ist oft passiert — deshalb „wenn“.', breakdown: 'wiederholt in der Vergangenheit.' },
        { german: 'Wenn ich morgen Zeit habe, komme ich mit.', english: 'Eine Bedingung in der Zukunft.', breakdown: 'wenn + Präsens.' },
        { german: 'Immer wenn es regnet, nehme ich die U-Bahn.', english: '„immer wenn“ heißt: jedes Mal.', breakdown: 'wiederholte Situation.' },
        { german: 'Ich rief den Vermieter an, als die Heizung ausfiel.', english: 'Der Nebensatz kann auch hinten stehen.', breakdown: 'als-Satz am Satzende.' }
      ],
      comparisons: [
        {
          concept: 'Ein Moment oder jedes Mal?',
          explanation: 'Frag dich: Ist es einmal in der Vergangenheit passiert? Dann „als“. Passiert es öfter, oder ist es eine Bedingung? Dann „wenn“.'
        }
      ],
      quickSummary: [
        'als = einmal in der Vergangenheit.',
        'wenn = wiederholt, Gegenwart, Zukunft oder Bedingung.',
        'Beide schicken das Verb ans Ende.',
        'Nebensatz vorne → danach kommt das Verb.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Wort passt zu einem einmaligen Ereignis in der Vergangenheit: als oder wenn?',
          answer: 'als',
          explanation: 'Für ein einmaliges Ereignis in der Vergangenheit nimmt man „als“.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich nach Berlin kam, war ich nervös.',
          answer: 'Als',
          explanation: 'Die Ankunft ist einmal passiert.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle die Bedingung in der Zukunft.',
          options: ['Als ich morgen Zeit habe, komme ich.', 'Wenn ich morgen Zeit habe, komme ich.', 'Wann ich morgen Zeit habe, komme ich.'],
          correctIndex: 1,
          explanation: 'Bedingungen in der Zukunft brauchen „wenn“.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Der Brief kam an, und du warst froh. (mit „als“)',
          correctAnswer: 'Als der Brief ankam, war ich froh.',
          explanation: 'Einmaliges Ereignis → „als“. Danach beginnt der Hauptsatz mit „war“.'
        }
      ]
    },
    reviewCards: [
      { front: 'Einmal in der Vergangenheit', back: 'als' },
      { front: 'Wiederholt, Zukunft oder Bedingung', back: 'wenn' }
    ],
    relatedTopics: ['b1-nachdem-bevor-waehrend-seitdem', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-nachdem-bevor-waehrend-seitdem',
    category: 'Subordinate Clauses',
    title: 'bevor, nachdem, während, seitdem',
    shortDescription: 'Ereignisse zeitlich verbinden: vorher, nachher, gleichzeitig und seit einem Zeitpunkt.',
    whyItMatters: 'Mit diesen Konnektoren erklärst du Abläufe in Geschichten, bei Terminen, bei der Arbeit und in Beschwerden.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-plusquamperfekt-intro', 'b1-narration-time-connectors'],
    tags: ['subordinate clauses', 'time connectors', 'narration'],
    lesson: {
      overview: 'bevor, nachdem, während und seitdem leiten Zeit-Nebensätze ein. Das konjugierte Verb steht immer am Ende.',
      coreRule: 'bevor = vorher. nachdem = danach. während = gleichzeitig. seitdem = ab einem Zeitpunkt bis heute. Alle vier bilden Nebensätze.',
      detailedExplanation: [
        'Nach „bevor“ steht das Ereignis, das SPÄTER kommt: Bevor ich ging, bezahlte ich. (Erst bezahlen, dann gehen.)',
        'Nach „nachdem“ steht das Ereignis, das FRÜHER war — sehr oft im Plusquamperfekt: Nachdem ich bezahlt hatte, ging ich.',
        '„während“ zeigt: Zwei Dinge passieren gleichzeitig. Während ich wartete, las ich die E-Mail.',
        '„seitdem“ zeigt einen Startpunkt in der Vergangenheit, der bis heute wirkt. Beispiel: Seitdem ich umgezogen bin, fahre ich länger zur Arbeit.',
        'In allen vier Nebensätzen steht das Verb ganz am Ende.'
      ],
      structurePatterns: [
        'Bevor + Subjekt + Rest + Verb, Hauptsatz.',
        'Nachdem + Subjekt + Partizip II + hatte/war, Hauptsatz.',
        'Während + Subjekt + Rest + Verb, Hauptsatz.',
        'Seitdem + Subjekt + Rest + Verb, Hauptsatz.'
      ],
      memoryTips: [
        '„nachdem“ schaut zurück — deshalb passt das Plusquamperfekt so gut.',
        '„während“ heißt: zur gleichen Zeit.'
      ],
      commonMistakes: [
        {
          mistake: 'Nach „nachdem“ die Wortstellung des Hauptsatzes benutzen.',
          whyWrong: '„nachdem“ leitet einen Nebensatz ein — das Verb steht am Ende.',
          correctForm: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          mistake: '„bevor“ und „nachdem“ verwechseln.',
          whyWrong: 'bevor = vorher; nachdem = danach.',
          correctForm: 'Bevor ich gehe, bezahle ich. Nachdem ich bezahlt habe, gehe ich.'
        },
        {
          mistake: '„seitdem“ für ein einzelnes, abgeschlossenes Ereignis benutzen.',
          whyWrong: '„seitdem“ verbindet einen Start in der Vergangenheit mit der Gegenwart.',
          correctForm: 'Seitdem ich hier wohne, nehme ich öfter die Bahn.'
        }
      ],
      examples: [
        { german: 'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.', english: 'Erst lesen, dann unterschreiben. Das Verb steht am Ende.', breakdown: 'bevor-Satz mit Verb am Ende.' },
        { german: 'Nachdem ich die Rechnung bezahlt hatte, bekam ich eine Bestätigung.', english: 'Zuerst bezahlen (Plusquamperfekt), dann die Bestätigung (Präteritum).', breakdown: 'nachdem + Plusquamperfekt.' },
        { german: 'Während ich im Wartezimmer saß, füllte ich das Formular aus.', english: 'Beides passiert zur gleichen Zeit.', breakdown: 'während = gleichzeitig.' },
        { german: 'Seitdem ich umgezogen bin, brauche ich länger zur Arbeit.', english: 'Der Umzug war früher, die Folge ist bis heute da.', breakdown: 'seitdem + Perfekt, Hauptsatz im Präsens.' },
        { german: 'Ich rufe dich an, bevor ich losfahre.', english: 'Der Nebensatz kann auch hinten stehen.', breakdown: 'bevor-Satz am Satzende.' },
        { german: 'Nachdem der Techniker gekommen war, funktionierte das Internet wieder.', english: 'Der Techniker kam zuerst — deshalb „war gekommen“.', breakdown: 'war gekommen = Plusquamperfekt mit „sein“.' }
      ],
      comparisons: [
        {
          concept: '„nachdem“ oder „danach“?',
          explanation: '„nachdem“ leitet einen Nebensatz ein — das Verb steht am Ende. „danach“ beginnt einen Hauptsatz — das Verb steht auf Position 2.'
        }
      ],
      quickSummary: [
        'bevor = vorher.',
        'nachdem = danach, oft mit dem Plusquamperfekt.',
        'während = gleichzeitig.',
        'seitdem = ab einem Zeitpunkt, mit Wirkung bis heute.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welcher Konnektor steht oft mit dem Plusquamperfekt?',
          answer: 'nachdem',
          explanation: 'Nach „nachdem“ steht das frühere, schon fertige Ereignis.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nachdem ich bezahlt ___, bekam ich eine Quittung.',
          answer: 'hatte',
          explanation: 'Plusquamperfekt: hatte + Partizip II.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor bedeutet „zur gleichen Zeit“?',
          options: ['bevor', 'während', 'seitdem'],
          correctIndex: 1,
          explanation: '„während“ zeigt: Beides passiert gleichzeitig.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du rufst an, und danach fährst du los. (mit „bevor“)',
          correctAnswer: 'Bevor ich losgehe, rufe ich dich an.',
          explanation: '„bevor“ schickt „losgehe“ ans Ende; der Hauptsatz beginnt mit „rufe“.'
        }
      ]
    },
    reviewCards: [
      { front: 'vorher / danach / gleichzeitig / seit', back: 'bevor / nachdem / während / seitdem' },
      { front: '„nachdem“ mit dem früheren Ereignis', back: 'Nachdem ich bezahlt hatte, ging ich.' }
    ],
    relatedTopics: ['b1-plusquamperfekt-intro', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-obwohl-damit-sodass',
    category: 'Subordinate Clauses',
    title: 'obwohl, damit, sodass',
    shortDescription: 'Gegensatz, Ziel und Folge ausdrücken — mit dem Verb am Ende.',
    whyItMatters: 'Mit diesen Konnektoren erklärst du echte Probleme und Absichten viel genauer als mit einem einfachen weil-Satz.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'obwohl', 'damit', 'sodass'],
    lesson: {
      overview: 'obwohl, damit und sodass leiten alle einen Nebensatz ein. Aber sie zeigen ganz verschiedene Beziehungen.',
      coreRule: 'obwohl = Gegensatz. damit = Ziel. sodass = Folge. Alle drei schicken das Verb ans Ende.',
      detailedExplanation: [
        '„obwohl“ zeigt einen Gegensatz: Man erwartet etwas anderes. Obwohl es regnete, ging ich zum Kurs.',
        '„damit“ nennt ein Ziel — oft mit zwei verschiedenen Subjekten: Ich erkläre es langsam, damit du es verstehst.',
        '„sodass“ nennt eine Folge: Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
        '„damit“ schaut nach vorne auf ein Ziel. „sodass“ schaut auf das Ergebnis.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem konjugierten Verb.'
      ],
      structurePatterns: [
        'Obwohl + Subjekt + Rest + Verb, Hauptsatz.',
        'Hauptsatz, damit + Subjekt + Rest + Verb.',
        'Hauptsatz, sodass + Subjekt + Rest + Verb.',
        'damit = Ziel; sodass = Folge'
      ],
      memoryTips: [
        '„damit“ schaut nach vorne: Was will ich erreichen?',
        '„sodass“ schaut zurück: Was ist dabei herausgekommen?'
      ],
      commonMistakes: [
        {
          mistake: 'Nach „obwohl“ die Wortstellung von „aber“ benutzen.',
          whyWrong: '„obwohl“ leitet einen Nebensatz ein und schickt das Verb ans Ende.',
          correctForm: 'Obwohl ich krank war, ging ich zur Arbeit.'
        },
        {
          mistake: '„damit“ für ein Ergebnis benutzen, das niemand geplant hat.',
          whyWrong: '„damit“ nennt ein Ziel. Für eine Folge nimmt man „sodass“.',
          correctForm: 'Der Zug war spät, sodass ich den Termin verpasste.'
        },
        {
          mistake: '„um … zu“ benutzen, wenn die Subjekte verschieden sind.',
          whyWrong: 'Bei zwei verschiedenen Subjekten brauchst du „damit“.',
          correctForm: 'Ich helfe dir, damit du schneller fertig wirst.'
        }
      ],
      examples: [
        { german: 'Obwohl ich müde war, ging ich zum Deutschkurs.', english: 'Man erwartet: Er bleibt zu Hause. Aber es kommt anders.', breakdown: 'Gegensatz; Verb am Ende des obwohl-Satzes.' },
        { german: 'Ich schreibe die Nummer auf, damit ich sie nicht vergesse.', english: 'Das ist mein Ziel.', breakdown: 'damit = Ziel.' },
        { german: 'Der Zug fiel aus, sodass viele Fahrgäste zu spät kamen.', english: 'Das ist die Folge — niemand hat es geplant.', breakdown: 'sodass = Folge.' },
        { german: 'Ich spreche langsam, damit Sie alles verstehen.', english: 'Zwei verschiedene Subjekte: ich und Sie. Deshalb „damit“.', breakdown: 'damit bei verschiedenen Subjekten.' },
        { german: 'Obwohl die Wohnung teuer ist, gefällt sie uns.', english: 'Der obwohl-Satz steht vorne, danach kommt das Verb.', breakdown: 'Nebensatz auf Position 1.' },
        { german: 'Die Leitung war besetzt, sodass ich später noch einmal anrufen musste.', english: 'Die Folge: Ich musste noch einmal anrufen.', breakdown: 'sodass = Folge; Verb am Ende.' }
      ],
      comparisons: [
        {
          concept: '„damit“ oder „sodass“?',
          explanation: '„damit“ nennt ein geplantes Ziel. „sodass“ nennt das Ergebnis, das dabei herausgekommen ist.'
        }
      ],
      quickSummary: [
        'obwohl = Gegensatz.',
        'damit = Ziel.',
        'sodass = Folge.',
        'Alle drei schicken das Verb ans Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welcher Konnektor nennt eine Folge: damit oder sodass?',
          answer: 'sodass',
          explanation: '„sodass“ nennt das Ergebnis.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich krank war, ging ich zur Arbeit. (Gegensatz)',
          answer: 'Obwohl',
          explanation: '„obwohl“ zeigt den Gegensatz.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz nennt ein Ziel?',
          options: ['Ich erkläre es langsam, damit du es verstehst.', 'Ich erkläre es langsam, sodass ich es verstand.', 'Ich erkläre es langsam, obwohl du es verstehst.'],
          correctIndex: 0,
          explanation: '„damit“ nennt das geplante Ziel.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Der Zug hatte Verspätung. Die Folge: Du hast den Termin verpasst. (mit „sodass“)',
          correctAnswer: 'Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
          explanation: '„sodass“ leitet die Folge ein; das Verb steht am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Gegensatz / Ziel / Folge', back: 'obwohl / damit / sodass' },
      { front: 'damit oder sodass?', back: 'damit = Ziel; sodass = Folge' }
    ],
    relatedTopics: ['b1-damit-vs-umzu-advanced', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-relative-clauses-core',
    category: 'Subordinate Clauses',
    title: 'Relativsätze: der, die, das, den',
    shortDescription: 'Nomen genauer beschreiben — Relativpronomen im Nominativ und im Akkusativ.',
    whyItMatters: 'Mit Relativsätzen verbindest du zwei Ideen und musst das Nomen nicht wiederholen.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-a2-subordinate-clause-review', 'a2-article-changes-map'],
    tags: ['relative clauses', 'subordinate clauses', 'pronouns'],
    lesson: {
      overview: 'Ein Relativsatz gibt eine Zusatz-Information über ein Nomen. Das Relativpronomen nimmt Genus und Numerus vom Nomen — den Fall bekommt es aus dem Relativsatz.',
      coreRule: 'Im Nominativ: der, die, das, die. Im Akkusativ: den, die, das, die. Das Verb steht am Ende.',
      detailedExplanation: [
        'Suche zuerst das Nomen, das beschrieben wird: der Mann, die Frau, das Formular, die Leute.',
        'Frag dann: Welche Rolle hat dieses Nomen IM Relativsatz — Subjekt oder Objekt?',
        'Ist es das Subjekt, nimm den Nominativ: der, die, das, die.',
        'Ist es das direkte Objekt, nimm den Akkusativ: den, die, das, die.',
        'Ein Relativsatz ist ein Nebensatz. Deshalb steht das konjugierte Verb am Ende.'
      ],
      structurePatterns: [
        'Das ist der Mann, der hier arbeitet.',
        'Das ist der Mann, den ich gestern angerufen habe.',
        'Ich suche eine Wohnung, die hell ist.',
        'Ich suche eine Wohnung, die wir bezahlen können.'
      ],
      memoryTips: [
        'Genus kommt von außen (vom Nomen), der Fall kommt von innen (aus dem Relativsatz).',
        'Das Verb im Relativsatz steht immer am Ende.'
      ],
      commonMistakes: [
        {
          mistake: 'Das Relativpronomen nur nach dem Genus wählen.',
          whyWrong: 'Auch der Fall im Relativsatz entscheidet.',
          correctForm: 'Der Mann, den ich gefragt habe, ist sehr nett.'
        },
        {
          mistake: 'Das Verb im Relativsatz auf Position 2 lassen.',
          whyWrong: 'Ein Relativsatz ist ein Nebensatz.',
          correctForm: 'Die Frau, die hier arbeitet, ist freundlich.'
        },
        {
          mistake: 'Das Nomen wiederholen statt ein Relativpronomen zu benutzen.',
          whyWrong: 'Genau dafür gibt es den Relativsatz.',
          correctForm: 'Das ist die Wohnung, die wir besichtigt haben.'
        }
      ],
      examples: [
        { german: 'Das ist der Kollege, der mir geholfen hat.', english: 'Er hilft — also Subjekt, also Nominativ.', breakdown: 'maskulin, Nominativ → der.' },
        { german: 'Das ist der Kollege, den ich gestern gefragt habe.', english: 'Ich habe ihn gefragt — also Objekt, also Akkusativ.', breakdown: 'maskulin, Akkusativ → den.' },
        { german: 'Ich suche eine Wohnung, die nicht zu teuer ist.', english: 'Die Wohnung ist teuer — Subjekt, also Nominativ.', breakdown: 'feminin, Nominativ → die.' },
        { german: 'Die Wohnung, die wir besichtigt haben, war sehr hell.', english: 'Wir haben sie besichtigt — Akkusativ. Feminin sieht gleich aus.', breakdown: 'feminin, Akkusativ → die.' },
        { german: 'Das Formular, das auf dem Tisch liegt, ist wichtig.', english: 'Das Formular liegt — Subjekt, also Nominativ.', breakdown: 'neutral, Nominativ → das.' },
        { german: 'Das Ticket, das ich gekauft habe, ist nicht gültig.', english: 'Ich habe es gekauft — Akkusativ. Neutral sieht gleich aus.', breakdown: 'neutral, Akkusativ → das.' }
      ],
      comparisons: [
        {
          concept: 'Genus von außen, Fall von innen',
          explanation: 'Das Nomen bestimmt das Genus. Der Relativsatz bestimmt den Fall.'
        }
      ],
      quickSummary: [
        'Ein Relativsatz beschreibt ein Nomen.',
        'Das Genus kommt vom Nomen.',
        'Der Fall kommt aus der Rolle im Relativsatz.',
        'Das Verb steht am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Warum heißt es „der Mann, den ich sehe“?',
          answer: 'Weil der Mann im Relativsatz das direkte Objekt ist.',
          explanation: 'Maskulin im Akkusativ → den.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Arzt, ___ mich behandelt hat.',
          answer: 'der',
          explanation: 'Der Arzt behandelt — er ist das Subjekt im Relativsatz.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das richtige Pronomen: Der Vertrag, ___ ich unterschrieben habe, ist wichtig.',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanation: '„Vertrag“ ist maskulin und im Relativsatz das direkte Objekt → den.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Die Wohnung war teuer. Ihr habt sie besichtigt. (als Relativsatz, mit „wir“)',
          correctAnswer: 'Die Wohnung, die wir besichtigt haben, war teuer.',
          explanation: '„Wohnung“ ist feminin; im Akkusativ heißt das Relativpronomen „die“.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb im Relativsatz', back: 'Ganz am Ende.' },
      { front: 'Relativpronomen maskulin, Akkusativ', back: 'den' }
    ],
    relatedTopics: ['b1-relative-dative-plural', 'b1-relative-pronouns-overview']
  }),
  createB1Topic({
    id: 'b1-relative-dative-plural',
    category: 'Subordinate Clauses',
    title: 'Relativsätze: dem, der, denen',
    shortDescription: 'Relativpronomen im Dativ — nach Dativ-Verben und nach Präpositionen.',
    whyItMatters: 'Diese Relativsätze brauchst du oft, wenn du Personen, Ämter, Firmen oder Dinge mit einer Präposition beschreibst.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-relative-clauses-core', 'a2-dative-verbs'],
    tags: ['relative clauses', 'dative', 'pronouns'],
    lesson: {
      overview: 'Du brauchst ein Relativpronomen im Dativ, wenn das beschriebene Nomen IM Relativsatz im Dativ steht.',
      coreRule: 'Maskulin und neutral: dem. Feminin: der. Plural: denen.',
      detailedExplanation: [
        'Der Dativ kann vom Verb kommen: helfen, danken, gefallen, gehören, fehlen, passen.',
        'Der Dativ kann auch von einer Präposition kommen: mit, bei, von, zu, seit, nach, aus.',
        'Im Plural heißt das Relativpronomen im Dativ „denen“ — nicht „die“.',
        'Genus und Numerus kommen weiter vom Nomen. Den Fall bestimmt die Rolle im Relativsatz.',
        'In formellen Texten sind sie sehr häufig: die Mitarbeiterin, mit der ich gesprochen habe.'
      ],
      structurePatterns: [
        'der Mann, dem ich geholfen habe',
        'die Frau, der ich gedankt habe',
        'das Kind, dem das Spielzeug gehört',
        'die Leute, mit denen ich gesprochen habe'
      ],
      memoryTips: [
        '„denen“ ist die Form im Dativ Plural — merk sie dir extra.',
        'Die Präposition steht vor dem Relativpronomen und behält ihren Fall.'
      ],
      commonMistakes: [
        {
          mistake: 'Im Dativ Plural „die“ benutzen.',
          whyWrong: 'Im Dativ Plural heißt das Relativpronomen „denen“.',
          correctForm: 'die Kollegen, mit denen ich arbeite'
        },
        {
          mistake: 'Die Präposition vor dem Relativpronomen vergessen.',
          whyWrong: '„mit“ verlangt den Dativ und muss mitgenannt werden.',
          correctForm: 'die Frau, mit der ich gesprochen habe'
        },
        {
          mistake: 'Im maskulinen Dativ „den“ statt „dem“ benutzen.',
          whyWrong: '„den“ ist Akkusativ, „dem“ ist Dativ.',
          correctForm: 'der Mann, dem ich geholfen habe'
        }
      ],
      examples: [
        { german: 'Das ist der Mann, dem ich geholfen habe.', english: '„helfen“ steht mit dem Dativ.', breakdown: 'maskulin, Dativ → dem.' },
        { german: 'Die Ärztin, der ich gedankt habe, war sehr freundlich.', english: '„danken“ steht mit dem Dativ; feminin → der.', breakdown: 'feminin, Dativ → der.' },
        { german: 'Das Kind, dem der Ball gehört, wohnt nebenan.', english: '„gehören“ steht mit dem Dativ.', breakdown: 'neutral, Dativ → dem.' },
        { german: 'Die Kollegen, mit denen ich arbeite, sind hilfsbereit.', english: '„mit“ + Dativ Plural → denen.', breakdown: 'Plural, Dativ → denen.' },
        { german: 'Der Mitarbeiter, von dem ich die Information bekam, war neu.', english: '„von“ verlangt den Dativ.', breakdown: 'von + Dativ maskulin → dem.' },
        { german: 'Die Frau, bei der ich gewohnt habe, war sehr nett.', english: '„bei“ verlangt den Dativ; feminin → der.', breakdown: 'bei + Dativ feminin → der.' }
      ],
      comparisons: [
        {
          concept: 'Woher kommt der Dativ?',
          explanation: 'Der Dativ kommt entweder vom Verb (helfen, danken) oder von einer Präposition (mit, bei, von). Das Relativpronomen muss ihn zeigen.'
        }
      ],
      quickSummary: [
        'Relativpronomen im Dativ: dem, der, dem, denen.',
        'Im Plural: denen.',
        'Präpositionen behalten ihren Fall.',
        'Das Verb steht weiter am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Relativpronomen im Dativ Plural?',
          answer: 'denen',
          explanation: 'Beispiel: die Leute, mit denen ich spreche.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Mann, ___ ich geholfen habe.',
          answer: 'dem',
          explanation: '„helfen“ steht mit dem Dativ; maskulin Dativ → dem.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle den richtigen Ausdruck: die Kollegen, mit ___ ich arbeite',
          options: ['die', 'denen', 'den'],
          correctIndex: 1,
          explanation: '„mit“ + Dativ Plural → denen.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Die Frau war freundlich. Du hast mit ihr gesprochen. (als Relativsatz)',
          correctAnswer: 'Die Frau, mit der ich gesprochen habe, war freundlich.',
          explanation: '„mit“ verlangt den Dativ; feminin Dativ → der.'
        }
      ]
    },
    reviewCards: [
      { front: 'Relativpronomen im Dativ', back: 'dem, der, dem, denen' },
      { front: 'Dativ Plural', back: 'denen' }
    ],
    relatedTopics: ['b1-relative-clauses-core', 'b1-relative-pronouns-overview']
  }),
  createB1Topic({
    id: 'b1-indirect-questions-review',
    category: 'Subordinate Clauses',
    title: 'Indirekte Fragen auf B1',
    shortDescription: 'Höflich fragen mit ob, mit W-Wörtern und mit Präpositionen.',
    whyItMatters: 'Indirekte Fragen brauchst du bei formellen Telefonaten, in E-Mails, beim Kundenservice und bei Terminen.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-indirect-questions', 'a2-preposition-question-words'],
    tags: ['indirect questions', 'politeness', 'word order'],
    lesson: {
      overview: 'Eine indirekte Frage klingt weicher und höflicher als eine direkte Frage.',
      coreRule: 'Nimm „ob“ bei Ja/Nein-Fragen und das W-Wort bei Informationsfragen. Das konjugierte Verb steht am Ende.',
      detailedExplanation: [
        'Direkt: Ist der Termin frei? Indirekt: Können Sie mir sagen, ob der Termin frei ist?',
        'Direkt: Wann beginnt der Kurs? Indirekt: Wissen Sie, wann der Kurs beginnt?',
        'Bei Sachen mit Präposition nimmst du eine wo(r)-Form: Ich weiß nicht, worauf ich achten muss.',
        'Bei Personen nimmst du Präposition + wen/wem: Ich weiß nicht, mit wem ich sprechen soll.',
        'Typische Anfänge: Können Sie mir sagen, … / Wissen Sie, … / Ich möchte fragen, … / Ich weiß nicht, …'
      ],
      structurePatterns: [
        'Können Sie mir sagen, ob + Subjekt + Rest + Verb?',
        'Wissen Sie, wann/wo/warum + Subjekt + Rest + Verb?',
        'Ich weiß nicht, worauf + Subjekt + Rest + Verb.',
        'Ich möchte fragen, mit wem + Subjekt + Rest + Verb.'
      ],
      memoryTips: [
        'Die indirekte Frage klingt höflich, weil die echte Frage in einem anderen Satz steckt.',
        '„ob“ steht nur bei Ja/Nein-Fragen.'
      ],
      commonMistakes: [
        {
          mistake: 'Die Wortstellung der direkten Frage behalten.',
          whyWrong: 'Die indirekte Frage ist ein Nebensatz — das Verb steht am Ende.',
          correctForm: 'Können Sie mir sagen, wo der Eingang ist?'
        },
        {
          mistake: '„ob“ bei einer W-Frage benutzen.',
          whyWrong: 'Wenn du eine bestimmte Information willst, brauchst du das W-Wort.',
          correctForm: 'Ich weiß nicht, wann der Termin ist.'
        },
        {
          mistake: '„worauf“ für eine Person benutzen.',
          whyWrong: 'wo(r)-Formen stehen nur für Sachen, nie für Personen.',
          correctForm: 'Auf wen warten Sie?'
        }
      ],
      examples: [
        { german: 'Können Sie mir sagen, ob der Termin noch frei ist?', english: 'Eine Ja/Nein-Frage → „ob“. Das Verb steht am Ende.', breakdown: 'ob-Satz.' },
        { german: 'Wissen Sie, wann der Zug abfährt?', english: 'Das W-Wort bleibt, das Verb geht ans Ende.', breakdown: 'indirekte W-Frage.' },
        { german: 'Ich möchte fragen, welche Unterlagen ich brauche.', english: 'Auch „welche“ ist ein Fragewort.', breakdown: 'welche + Verb am Ende.' },
        { german: 'Ich weiß nicht, worauf ich achten muss.', english: 'Sache + Präposition „auf“ → worauf.', breakdown: 'wo(r)-Form für eine Sache.' },
        { german: 'Können Sie mir sagen, mit wem ich sprechen soll?', english: 'Person + Präposition „mit“ → mit wem.', breakdown: 'Präposition + wem für eine Person.' },
        { german: 'Ich bin mir nicht sicher, ob die Versicherung das bezahlt.', english: 'Auch nach „Ich bin mir nicht sicher“ folgt ein ob-Satz.', breakdown: 'ob-Satz mit Verb am Ende.' }
      ],
      comparisons: [
        {
          concept: 'Der höfliche Rahmen',
          explanation: '„Wo ist der Eingang?“ ist direkt. „Können Sie mir sagen, wo der Eingang ist?“ klingt viel freundlicher.'
        }
      ],
      quickSummary: [
        '„ob“ bei Ja/Nein-Fragen.',
        'Das W-Wort bleibt bei Informationsfragen.',
        'wo(r)- für Sachen, Präposition + wen/wem für Personen.',
        'Das Verb steht am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Korrigiere: „Können Sie mir sagen, wo ist der Eingang?“',
          answer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'In der indirekten Frage steht das Verb am Ende.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ___ der Termin morgen ist. (Ja/Nein-Frage)',
          answer: 'ob',
          explanation: '„ob“ leitet die indirekte Ja/Nein-Frage ein.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welche Frage fragt nach einer Person?',
          options: ['Worauf warten Sie?', 'Auf wen warten Sie?', 'Womit warten Sie?'],
          correctIndex: 1,
          explanation: 'Präposition + wen fragt nach einer Person.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Frag höflich: Wo ist der Eingang? (mit „Können Sie mir sagen“)',
          correctAnswer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'In der indirekten Frage steht „ist“ ganz am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höflicher Anfang für eine indirekte Frage', back: 'Können Sie mir sagen, …?' },
      { front: 'Verb in der indirekten Frage', back: 'Ganz am Ende.' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-reported-questions']
  }),
  createB1Topic({
    id: 'b1-double-infinitive-basics',
    category: 'Subordinate Clauses',
    title: 'Der doppelte Infinitiv — die Basis',
    shortDescription: 'Formen wie „habe arbeiten müssen“ und „hat kommen können“ erkennen.',
    whyItMatters: 'Den doppelten Infinitiv hörst und liest du auf B1 überall — bei Modalverben und bei „lassen“.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['a2-modal-verbs-perfekt-intro', 'b1-modal-praeteritum'],
    tags: ['double infinitive', 'modal verbs', 'word order'],
    lesson: {
      overview: 'Wenn ein Modalverb oder „lassen“ im Perfekt mit einem zweiten Verb steht, kommen am Ende zwei Infinitive.',
      coreRule: 'haben + Hauptverb im Infinitiv + Modalverb im Infinitiv: Ich habe arbeiten müssen.',
      detailedExplanation: [
        'Wenn ein Modalverb und ein Hauptverb zusammenstehen, wird das Modalverb NICHT zum normalen Partizip.',
        'Die zwei Infinitive stehen zusammen am Ende: arbeiten müssen, gehen können, warten müssen.',
        '„lassen“ funktioniert genauso: Ich habe mein Fahrrad reparieren lassen.',
        'Im Nebensatz kann „haben“ vor den zwei Infinitiven stehen. Auf B1 musst du das vor allem erkennen.',
        'Zum Sprechen ist das Modalverb im Präteritum oft einfacher: Ich musste arbeiten.'
      ],
      structurePatterns: [
        'Ich habe arbeiten müssen.',
        'Wir haben warten müssen.',
        'Sie hat früher gehen können.',
        'Ich habe das Fahrrad reparieren lassen.'
      ],
      memoryTips: [
        'Zwei Infinitive am Ende sind beim Modalverb im Perfekt ganz normal.',
        'Wenn du unsicher bist, nimm beim Sprechen musste/konnte/wollte + Infinitiv.'
      ],
      commonMistakes: [
        {
          mistake: '„Ich habe arbeiten gemusst“ sagen.',
          whyWrong: 'Mit einem zweiten Verb steht der doppelte Infinitiv.',
          correctForm: 'Ich habe arbeiten müssen.'
        },
        {
          mistake: '„sein“ als Hilfsverb benutzen.',
          whyWrong: 'Diese Strukturen nehmen immer „haben“.',
          correctForm: 'Ich habe gehen müssen.'
        },
        {
          mistake: 'Diese Struktur in jedem Satz erzwingen.',
          whyWrong: 'Das Modalverb im Präteritum ist oft einfacher und klingt natürlicher.',
          correctForm: 'Ich musste gehen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange arbeiten müssen.', english: 'Zwei Infinitive am Ende: arbeiten müssen.', breakdown: 'haben + arbeiten + müssen.' },
        { german: 'Wir haben am Bahnhof warten müssen.', english: 'Auch hier: warten müssen.', breakdown: 'haben + warten + müssen.' },
        { german: 'Sie hat früher nach Hause gehen können.', english: 'Das Modalverb bleibt Infinitiv: können.', breakdown: 'haben + gehen + können.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: '„lassen“ bildet die gleiche Struktur.', breakdown: 'haben + reparieren + lassen.' },
        { german: 'Er hat den Termin absagen wollen.', english: 'absagen wollen — zwei Infinitive am Ende.', breakdown: 'haben + absagen + wollen.' },
        { german: 'Wir mussten am Bahnhof warten.', english: 'Die einfachere Variante: Modalverb im Präteritum.', breakdown: 'mussten + Infinitiv.' }
      ],
      comparisons: [
        {
          concept: 'Erkennen oder benutzen?',
          explanation: 'Erkenne den doppelten Infinitiv beim Lesen und Hören. Wenn du selbst sprichst, nimm ruhig das Modalverb im Präteritum.'
        }
      ],
      quickSummary: [
        'Doppelter Infinitiv = zwei Infinitive am Ende.',
        'Typisch beim Modalverb im Perfekt und bei „lassen“.',
        'Das Hilfsverb ist immer „haben“.',
        'Beim Sprechen ist das Präteritum oft einfacher.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Hilfsverb steht beim doppelten Infinitiv?',
          answer: 'haben',
          explanation: 'Beispiel: Ich habe arbeiten müssen.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe lange warten ___.',
          answer: 'müssen',
          explanation: 'Doppelter Infinitiv: warten müssen.'
        }
      ],
      multipleChoice: [
        {
          question: 'In welchem Satz steht ein doppelter Infinitiv?',
          options: ['Ich musste warten.', 'Ich habe warten müssen.', 'Ich habe gewartet.'],
          correctIndex: 1,
          explanation: '„warten müssen“ sind zwei Infinitive.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Jemand hat dein Handy repariert. (mit „lassen“, im Perfekt)',
          correctAnswer: 'Ich habe mein Handy reparieren lassen.',
          explanation: '„lassen“ bildet den doppelten Infinitiv: reparieren lassen.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modalverb im Perfekt', back: 'haben + Infinitiv + Modalverb im Infinitiv' },
      { front: 'Die einfachere Variante', back: 'Ich musste arbeiten.' }
    ],
    relatedTopics: ['b1-lassen-brauchen-patterns', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-konjunktiv-ii-polite',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II für höfliche Bitten',
    shortDescription: 'Mit könnte, würde, hätte und wäre klingst du höflich und respektvoll.',
    whyItMatters: 'Du brauchst das auf dem Amt, in der Bank, beim Arzt, beim Kundenservice und in formellen E-Mails.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['a2-polite-requests-invitations-excuses'],
    tags: ['konjunktiv ii', 'politeness', 'requests'],
    lesson: {
      overview: 'Der Konjunktiv II macht eine Bitte weicher und weniger direkt als das Präsens.',
      coreRule: 'Nimm könnten, würden, hätten und wären für höfliche Bitten und vorsichtige Fragen.',
      detailedExplanation: [
        '„Könnten Sie …?“ ist die sicherste höfliche Bitte in formellen Situationen.',
        '„Würden Sie …?“ ist ebenfalls höflich; danach steht ein Infinitiv am Ende.',
        '„Hätten Sie …?“ passt bei Terminen, Zeit und Möglichkeiten.',
        '„Wären Sie so freundlich, …?“ ist besonders formell und sehr höflich.',
        'Der Konjunktiv II schafft Abstand — genau das brauchst du bei fremden Menschen und bei Behörden.'
      ],
      structurePatterns: [
        'Könnten Sie mir bitte helfen?',
        'Würden Sie das bitte unterschreiben?',
        'Hätten Sie morgen einen Termin frei?',
        'Wären Sie so freundlich, mir zu antworten?'
      ],
      memoryTips: [
        '„Könnten Sie …?“ funktioniert fast immer.',
        'Für Termine und Zeit: „Hätten Sie …?“'
      ],
      commonMistakes: [
        {
          mistake: 'In formellen Situationen den Imperativ benutzen.',
          whyWrong: 'Das klingt unhöflich oder ungeduldig.',
          correctForm: 'Könnten Sie das bitte wiederholen?'
        },
        {
          mistake: 'Nach „würde“ das zweite Verb konjugieren.',
          whyWrong: 'Nach „würde“ steht ein Infinitiv am Ende.',
          correctForm: 'Würden Sie mir bitte helfen?'
        },
        {
          mistake: 'Auf dem Amt „Ich will …“ sagen.',
          whyWrong: 'Das klingt zu direkt.',
          correctForm: 'Ich hätte gern einen Termin.'
        }
      ],
      examples: [
        { german: 'Könnten Sie mir bitte helfen?', english: 'Die höflichste Standardbitte.', breakdown: 'Konjunktiv II von können: könnten.' },
        { german: 'Würden Sie das Formular bitte unterschreiben?', english: 'Nach „würden“ steht der Infinitiv am Ende.', breakdown: 'würden + Infinitiv.' },
        { german: 'Hätten Sie morgen einen freien Termin?', english: 'So fragst du höflich nach einer Möglichkeit.', breakdown: 'Konjunktiv II von haben: hätten.' },
        { german: 'Wären Sie so freundlich, mir die Datei zu schicken?', english: 'Sehr formell und sehr höflich.', breakdown: 'Konjunktiv II von sein: wären.' },
        { german: 'Ich hätte gern eine Kopie der Rechnung.', english: '„Ich hätte gern …“ ist die freundliche Bitte um eine Sache.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Könntest du mich später zurückrufen?', english: 'Die gleiche Form, aber mit „du“.', breakdown: 'könntest = du-Form.' }
      ],
      comparisons: [
        {
          concept: '„kann“ oder „könnte“?',
          explanation: '„kann“ ist direkt. „könnte“ ist weicher und höflicher.'
        }
      ],
      quickSummary: [
        'Der Konjunktiv II macht die Bitte weicher.',
        '„Könnten Sie …?“ passt fast immer.',
        'Nach „würde“ steht der Infinitiv am Ende.',
        '„Ich hätte gern …“ ist die höfliche Art zu sagen, was du willst.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was ist höflicher: „Können Sie“ oder „Könnten Sie“?',
          answer: 'Könnten Sie',
          explanation: 'Der Konjunktiv II klingt weicher.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Sie mir bitte helfen? (können, Konjunktiv II)',
          answer: 'Könnten',
          explanation: '„Könnten Sie“ ist die höfliche Form.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist am höflichsten?',
          options: ['Geben Sie mir den Termin.', 'Ich will einen Termin.', 'Hätten Sie einen Termin frei?'],
          correctIndex: 2,
          explanation: '„Hätten Sie …?“ ist eine höfliche Frage nach einer Möglichkeit.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bitte höflich: Die Person soll dir die Datei schicken. (mit „würden Sie“)',
          correctAnswer: 'Würden Sie mir bitte die Datei schicken?',
          explanation: 'Nach „Würden Sie“ steht der Infinitiv am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höfliche Bitte', back: 'Könnten Sie …?' },
      { front: 'Höflich sagen, was du willst', back: 'Ich hätte gern …' }
    ],
    relatedTopics: ['b1-wuerde-infinitive-fixed-forms', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-hypothetical-wenn',
    category: 'Konjunktiv II',
    title: 'Irreale Sätze mit wenn',
    shortDescription: 'Sagen, was passieren würde, wenn etwas anders wäre.',
    whyItMatters: 'Mit irrealen Sätzen sprichst du über Wünsche, über Pläne, die nicht möglich sind, über Ratschläge und über Vorstellungen.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-konjunktiv-ii-polite'],
    tags: ['konjunktiv ii', 'hypotheticals', 'wenn'],
    lesson: {
      overview: 'Mit dem Konjunktiv II beschreibst du eine Bedingung, die nicht real ist — und was dann passieren würde.',
      coreRule: 'wenn + Konjunktiv II (die Bedingung), dann würde + Infinitiv oder eine feste Form (das Ergebnis).',
      detailedExplanation: [
        'Der wenn-Satz ist ein Nebensatz. Das konjugierte Verb steht am Ende.',
        'Steht der wenn-Satz vorne, beginnt der Hauptsatz oft mit „würde“.',
        'Feste Formen, die du oft brauchst: hätte, wäre, könnte, müsste, sollte und würde.',
        'Du kannst mit dem Hauptsatz oder mit dem wenn-Satz beginnen.',
        'Diese Sätze sind irreal: Die Bedingung ist nicht wahr oder nicht sicher.'
      ],
      structurePatterns: [
        'Wenn ich Zeit hätte, würde ich kommen.',
        'Ich würde kommen, wenn ich Zeit hätte.',
        'Wenn ich mehr Geld hätte, könnte ich umziehen.',
        'Wenn ich du wäre, würde ich anrufen.'
      ],
      memoryTips: [
        'Im wenn-Satz steht das Verb am Ende. Steht der wenn-Satz vorne, beginnt der Hauptsatz mit dem Verb.',
        'Lerne „hätte“ und „wäre“ auswendig — du brauchst sie ständig.'
      ],
      commonMistakes: [
        {
          mistake: 'Bei einer irrealen Bedingung das Präsens benutzen.',
          whyWrong: 'Nur der Konjunktiv II zeigt: Das ist nicht real.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Nach dem wenn-Satz das Verb nicht an den Anfang stellen.',
          whyWrong: 'Der wenn-Satz steht auf Position 1, danach kommt sofort das Verb.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Zweimal „würde“ benutzen, obwohl eine feste Form besser passt.',
          whyWrong: 'hätte, wäre und könnte sind kürzer und klingen natürlicher.',
          correctForm: 'Wenn ich mehr Zeit hätte, könnte ich lernen.'
        }
      ],
      examples: [
        { german: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch üben.', english: 'Die Bedingung mit „hätte“, das Ergebnis mit „würde“.', breakdown: 'hätte + würde.' },
        { german: 'Ich würde den Job annehmen, wenn die Arbeitszeiten besser wären.', english: 'Hier steht der Hauptsatz vorne.', breakdown: 'würde + wenn-Satz am Ende.' },
        { german: 'Wenn ich du wäre, würde ich die Versicherung anrufen.', english: 'So gibst du höflich einen Rat.', breakdown: 'wäre + würde.' },
        { german: 'Wenn die Miete niedriger wäre, könnten wir die Wohnung nehmen.', english: 'Statt „würden“ steht hier die feste Form „könnten“.', breakdown: 'wäre + könnten.' },
        { german: 'Ich müsste früher losfahren, wenn der Zug ausfallen würde.', english: '„müsste“ ist die feste Form von müssen.', breakdown: 'müsste + würde.' },
        { german: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.', english: 'Das ist schon der Konjunktiv II der Vergangenheit.', breakdown: 'hätte + Partizip II (Vergangenheit).' }
      ],
      comparisons: [
        {
          concept: 'Reales oder irreales „wenn“?',
          explanation: '„Wenn ich Zeit habe, komme ich“ ist möglich und real. „Wenn ich Zeit hätte, würde ich kommen“ ist irreal — ich habe keine Zeit.'
        }
      ],
      quickSummary: [
        'Der Konjunktiv II zeigt: Die Situation ist nicht real.',
        'Im wenn-Satz steht das Verb am Ende.',
        'Im Ergebnis steht oft „würde“ + Infinitiv.',
        'hätte, wäre und könnte sind die wichtigsten festen Formen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Ergänze: Wenn ich Zeit ___, würde ich kommen.',
          answer: 'hätte',
          explanation: '„hätte“ ist der Konjunktiv II von haben.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wenn ich du ___, würde ich anrufen.',
          answer: 'wäre',
          explanation: '„wäre“ ist der Konjunktiv II von sein.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist irreal?',
          options: ['Wenn ich Zeit habe, komme ich.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Ich habe Zeit und komme.'],
          correctIndex: 1,
          explanation: 'hätte und würde zeigen: Die Bedingung ist nicht real.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du hast nicht mehr Geld. Sonst würdest du umziehen. (irrealer Satz mit „wenn“)',
          correctAnswer: 'Wenn ich mehr Geld hätte, würde ich umziehen.',
          explanation: '„hätte“ im wenn-Satz, „würde“ + Infinitiv im Hauptsatz.'
        }
      ]
    },
    reviewCards: [
      { front: 'Die irreale Bedingung', back: 'Wenn ich Zeit hätte …' },
      { front: 'Das Muster mit „würde“', back: 'würde + Infinitiv am Ende' }
    ],
    relatedTopics: ['b1-wishes-advice-unreal', 'b1-wuerde-infinitive-fixed-forms']
  }),
  createB1Topic({
    id: 'b1-wishes-advice-unreal',
    category: 'Konjunktiv II',
    title: 'Wünsche, Ratschläge und irreale Situationen',
    shortDescription: 'hätte gern, wäre gern, sollte — für Wünsche und für freundliche Ratschläge.',
    whyItMatters: 'Auf B1 musst du sagen, was du lieber möchtest, höflich einen Rat geben und über Situationen sprechen, die nicht real sind.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-hypothetical-wenn'],
    tags: ['konjunktiv ii', 'wishes', 'advice'],
    lesson: {
      overview: 'Der Konjunktiv II ist nicht nur für höfliche Bitten da. Du drückst damit auch Wünsche, Ratschläge und irreale Situationen aus.',
      coreRule: '„Ich hätte gern“ für eine Sache. „Ich wäre gern“ für einen Zustand. „Du solltest“ für einen Rat. hätte/wäre/würde für irreale Ideen.',
      detailedExplanation: [
        '„Ich hätte gern …“ ist der höfliche Wunsch nach einer Sache oder einer Dienstleistung.',
        '„Ich wäre gern …“ beschreibt einen Zustand, den du gern hättest: Ich wäre gern besser vorbereitet.',
        '„Du solltest …“ gibt einen Rat. Das klingt viel weicher als „du musst“.',
        'Für irreale Situationen nimmst du hätte, wäre oder würde.',
        'Mit dieser Grammatik klingst du nachdenklich statt zu direkt.'
      ],
      structurePatterns: [
        'Ich hätte gern + Nomen.',
        'Ich wäre gern + Adjektiv oder Nomen.',
        'Du solltest + Infinitiv.',
        'Ich würde gern + Infinitiv.'
      ],
      memoryTips: [
        '„solltest“ ist ein Rat, „musst“ ist Druck.',
        '„Ich hätte gern …“ ist dein Satz für jeden höflichen Wunsch.'
      ],
      commonMistakes: [
        {
          mistake: 'Für einen höflichen Wunsch „ich will“ sagen.',
          whyWrong: 'Das klingt zu direkt.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: '„sollte“ ohne Infinitiv benutzen.',
          whyWrong: 'Ein Rat braucht die Handlung dazu.',
          correctForm: 'Du solltest die Unterlagen kopieren.'
        },
        {
          mistake: '„wäre“ und „würde“ verwechseln.',
          whyWrong: '„wäre“ steht für einen Zustand. „würde“ braucht ein zweites Verb.',
          correctForm: 'Ich wäre gern früher da. Ich würde gern früher kommen.'
        }
      ],
      examples: [
        { german: 'Ich hätte gern einen Beratungstermin.', english: 'Ein höflicher Wunsch nach einer Sache.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Ich wäre gern besser vorbereitet.', english: 'Ein Zustand, den ich gern hätte.', breakdown: 'wäre gern + Adjektiv.' },
        { german: 'Du solltest die Rechnung sofort prüfen.', english: 'Ein freundlicher Rat.', breakdown: 'solltest + Infinitiv am Ende.' },
        { german: 'Ich würde gern früher anfangen.', english: 'Nach „würde gern“ steht der Infinitiv am Ende.', breakdown: 'würde gern + Infinitiv.' },
        { german: 'An deiner Stelle würde ich den Vermieter schriftlich informieren.', english: '„An deiner Stelle …“ ist eine sehr freundliche Art, einen Rat zu geben.', breakdown: 'würde + Infinitiv.' },
        { german: 'Es wäre besser, wenn wir vorher anrufen würden.', english: 'Eine vorsichtige Empfehlung.', breakdown: 'wäre + wenn-Satz mit würde.' }
      ],
      comparisons: [
        {
          concept: '„müssen“ oder „sollten“?',
          explanation: '„müssen“ klingt nach Pflicht. „sollten“ ist ein Rat und klingt viel weicher.'
        }
      ],
      quickSummary: [
        'Ich hätte gern … = ein Wunsch nach einer Sache.',
        'Ich wäre gern … = ein Wunsch nach einem Zustand.',
        'Du solltest … = ein Rat.',
        'Ich würde gern + Infinitiv = ich möchte etwas tun.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt weicher: „du musst“ oder „du solltest“?',
          answer: 'du solltest',
          explanation: '„solltest“ ist ein Rat, „musst“ ist eine Pflicht.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gern einen Termin.',
          answer: 'hätte',
          explanation: '„Ich hätte gern …“ ist der höfliche Wunsch.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz beschreibt einen gewünschten Zustand?',
          options: ['Ich würde gern besser vorbereitet.', 'Ich wäre gern besser vorbereitet.', 'Ich hätte gern besser vorbereitet.'],
          correctIndex: 1,
          explanation: 'Für einen Zustand nimmt man „wäre“.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Gib einen Rat: Die Person soll die Versicherung anrufen. (mit „du solltest“)',
          correctAnswer: 'Du solltest die Versicherung anrufen.',
          explanation: '„solltest“ + Infinitiv am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höflicher Wunsch nach einer Sache', back: 'Ich hätte gern …' },
      { front: 'Freundlicher Rat', back: 'Du solltest …' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-everyday-advice']
  }),
  createB1Topic({
    id: 'b1-wuerde-infinitive-fixed-forms',
    category: 'Konjunktiv II',
    title: 'würde + Infinitiv und die festen Formen',
    shortDescription: '„würde“ als flexible Lösung — und hätte, wäre, könnte, müsste, sollte auswendig lernen.',
    whyItMatters: 'Damit hast du auf B1 ein einfaches System für fast jeden irrealen Satz.',
    difficulty: 'medium',
    estimatedMinutes: 24,
    prerequisites: ['b1-hypothetical-wenn', 'b1-wishes-advice-unreal'],
    tags: ['konjunktiv ii', 'würde', 'fixed forms'],
    lesson: {
      overview: 'Deutsch hat viele Konjunktiv-II-Formen. Auf B1 reichen dir „würde“ + Infinitiv und ein paar feste Formen.',
      coreRule: 'Nimm „würde“ + Infinitiv bei den meisten Verben. Nimm die feste Form bei den häufigen Verben haben, sein, können, müssen und sollen.',
      detailedExplanation: [
        '„würde“ funktioniert wie ein Modalverb: Es wird konjugiert, das Hauptverb steht als Infinitiv am Ende.',
        '„hätte“ und „wäre“ sind besser als „würde haben“ oder „würde sein“.',
        'könnte, müsste und sollte sind sehr häufig — lerne sie auswendig.',
        '„würde“ + Infinitiv passt besonders gut zu regelmäßigen Verben: Ich würde anrufen, kaufen, schreiben.',
        'Benutze „würde“ nicht zu oft, wenn eine kurze feste Form natürlicher ist.'
      ],
      structurePatterns: [
        'Ich würde + Infinitiv.',
        'Ich hätte / ich wäre.',
        'Ich könnte / ich müsste / ich sollte.',
        'Wenn …, würde ich …'
      ],
      memoryTips: [
        '„würde“ ist die flexible Notlösung — sie passt fast immer.',
        'hätte, wäre, könnte, müsste und sollte sind die kurzen, eleganten Formen.'
      ],
      commonMistakes: [
        {
          mistake: 'Für einen einfachen Wunsch „ich würde haben“ sagen.',
          whyWrong: '„hätte“ ist kürzer und klingt natürlicher.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: 'Den Infinitiv nach „würde“ zu früh setzen.',
          whyWrong: '„würde“ schickt das Hauptverb ans Ende.',
          correctForm: 'Ich würde morgen anrufen.'
        },
        {
          mistake: '„würde“ mit einem Modalverb im Infinitiv kombinieren.',
          whyWrong: 'könnte, müsste und sollte sind die richtigen festen Formen.',
          correctForm: 'Ich könnte morgen kommen.'
        }
      ],
      examples: [
        { german: 'Ich würde den Kundenservice noch einmal anrufen.', english: 'Der Infinitiv „anrufen“ steht am Ende.', breakdown: 'würde + Infinitiv.' },
        { german: 'Ich hätte gern eine schriftliche Bestätigung.', english: 'Feste Form statt „würde haben“.', breakdown: 'hätte (feste Form).' },
        { german: 'Es wäre besser, vorher zu fragen.', english: 'Feste Form statt „würde sein“.', breakdown: 'wäre (feste Form).' },
        { german: 'Ich könnte morgen früher kommen.', english: 'Feste Form von können.', breakdown: 'könnte (feste Form).' },
        { german: 'Wir müssten die Unterlagen neu hochladen.', english: 'Feste Form von müssen.', breakdown: 'müssten (feste Form).' },
        { german: 'Du solltest den Vertrag nicht sofort unterschreiben.', english: '„solltest“ gibt einen Rat.', breakdown: 'solltest (feste Form).' }
      ],
      comparisons: [
        {
          concept: 'Flexibel oder fest?',
          explanation: '„würde“ + Infinitiv passt bei sehr vielen Verben. Bei den häufigen Verben klingt die feste Form natürlicher.'
        }
      ],
      quickSummary: [
        '„würde“ + Infinitiv ist die flexible Lösung.',
        'Nimm hätte, wäre, könnte, müsste und sollte oft.',
        'Nach „würde“ steht der Infinitiv am Ende.',
        'Vermeide „würde haben“ und „würde sein“.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt natürlicher: „ich würde sein“ oder „ich wäre“?',
          answer: 'ich wäre',
          explanation: '„wäre“ ist die übliche feste Form.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich würde morgen beim Amt ___. (anrufen)',
          answer: 'anrufen',
          explanation: 'Der Infinitiv steht am Ende.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle die natürliche feste Form.',
          options: ['Ich würde können kommen.', 'Ich könnte kommen.', 'Ich würde kommen können hätte.'],
          correctIndex: 1,
          explanation: '„könnte“ ist der Konjunktiv II von können.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du würdest eine E-Mail schreiben. (mit „ich“)',
          correctAnswer: 'Ich würde eine E-Mail schreiben.',
          explanation: '„würde“ + Infinitiv am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Satzbau mit „würde“', back: 'würde + Infinitiv am Ende' },
      { front: 'Die wichtigsten festen Formen', back: 'hätte, wäre, könnte, müsste, sollte' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-hypothetical-wenn']
  }),
  createB1Topic({
    id: 'b1-passive-present-praeteritum',
    category: 'Passive Voice',
    title: 'Vorgangspassiv: Präsens und Präteritum',
    shortDescription: 'werden + Partizip II — der Blick auf das, was mit einer Sache passiert.',
    whyItMatters: 'Das Passiv steht überall in offiziellen Briefen, Formularen, Anleitungen und Service-Nachrichten.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['a2-perfekt-depth', 'b1-regular-praeteritum'],
    tags: ['passive voice', 'werden', 'official German'],
    lesson: {
      overview: 'Das Vorgangspassiv beschreibt eine Handlung aus der Sicht der Sache — nicht aus der Sicht der Person.',
      coreRule: 'Präsens: werden + Partizip II. Präteritum: wurde/wurden + Partizip II.',
      detailedExplanation: [
        'Aktiv: Der Mitarbeiter prüft den Antrag. Passiv: Der Antrag wird geprüft.',
        'Das alte Objekt wird zum Subjekt des Passivsatzes.',
        'Wer die Handlung macht, ist oft nicht wichtig oder gar nicht bekannt.',
        'Im Präsens: wird / werden. Das Formular wird ausgefüllt.',
        'Im Präteritum: wurde / wurden. Der Antrag wurde geprüft.'
      ],
      structurePatterns: [
        'Subjekt + wird + Partizip II.',
        'Subjekt + wurde + Partizip II.',
        'Plural: Die Dokumente werden/wurden geprüft.',
        'Wer? (optional): von + Dativ'
      ],
      memoryTips: [
        'Frag im Passiv immer: Was passiert mit der Sache?',
        '„werden“ trägt die Zeit, das Partizip trägt die Handlung.'
      ],
      commonMistakes: [
        {
          mistake: 'Für das Vorgangspassiv „sein“ benutzen.',
          whyWrong: 'Das Vorgangspassiv nimmt immer „werden“.',
          correctForm: 'Das Formular wird geprüft.'
        },
        {
          mistake: 'Das Partizip vergessen.',
          whyWrong: 'Ohne Partizip fehlt die Handlung.',
          correctForm: 'Der Antrag wurde bearbeitet.'
        },
        {
          mistake: 'Das alte Objekt im Akkusativ lassen.',
          whyWrong: 'Im Passiv wird das alte Objekt zum Subjekt im Nominativ.',
          correctForm: 'Der Vertrag wird unterschrieben.'
        }
      ],
      examples: [
        { german: 'Das Formular wird ausgefüllt.', english: 'Wer es ausfüllt, ist nicht wichtig.', breakdown: 'Passiv Präsens: wird + Partizip II.' },
        { german: 'Der Antrag wird geprüft.', english: 'Das Objekt aus dem Aktivsatz ist jetzt das Subjekt.', breakdown: 'wird + geprüft.' },
        { german: 'Die Dokumente werden hochgeladen.', english: 'Im Plural heißt es „werden“.', breakdown: 'Plural: werden + Partizip II.' },
        { german: 'Der Vertrag wurde gestern unterschrieben.', english: 'Im Präteritum heißt es „wurde“.', breakdown: 'wurde + unterschrieben.' },
        { german: 'Die Rechnung wurde automatisch bezahlt.', english: 'Auch hier: niemand wird als Person genannt.', breakdown: 'wurde + bezahlt.' },
        { german: 'Der Schaden wurde von der Versicherung geprüft.', english: 'Wenn du sagen willst, WER es macht: von + Dativ.', breakdown: 'von + Dativ (optional).' }
      ],
      comparisons: [
        {
          concept: 'Aktiv oder Passiv?',
          explanation: 'Im Aktiv steht die Person im Mittelpunkt. Im Passiv steht das, was mit der Sache passiert.'
        }
      ],
      quickSummary: [
        'Passiv Präsens: wird/werden + Partizip II.',
        'Passiv Präteritum: wurde/wurden + Partizip II.',
        'Das alte Objekt wird zum Subjekt.',
        'Sehr häufig in offiziellen Texten.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt der Passivsatz zu „Der Mitarbeiter prüft den Antrag“?',
          answer: 'Der Antrag wird geprüft.',
          explanation: 'Das alte Objekt wird zum Subjekt.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das Formular ___ ausgefüllt.',
          answer: 'wird',
          explanation: 'Passiv Präsens: wird + Partizip II.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz steht im Passiv Präteritum?',
          options: ['Der Antrag wird geprüft.', 'Der Antrag wurde geprüft.', 'Der Antrag ist geprüft.'],
          correctIndex: 1,
          explanation: 'wurde + Partizip II = Passiv Präteritum.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag im Passiv: Jemand hat den Vertrag gestern unterschrieben. (Präteritum)',
          correctAnswer: 'Der Vertrag wurde gestern unterschrieben.',
          explanation: 'wurde + unterschrieben.'
        }
      ]
    },
    reviewCards: [
      { front: 'Passiv Präsens', back: 'werden + Partizip II' },
      { front: 'Passiv Präteritum', back: 'wurde/wurden + Partizip II' }
    ],
    relatedTopics: ['b1-passive-perfect', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-passive-perfect',
    category: 'Passive Voice',
    title: 'Das Perfekt Passiv — der Anfang',
    shortDescription: 'Formen wie „ist geprüft worden“ erkennen und verstehen.',
    whyItMatters: 'Das Perfekt Passiv hörst du in Statusmeldungen und liest es in Nachrichten über abgeschlossene Vorgänge.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['b1-passive-present-praeteritum'],
    tags: ['passive voice', 'perfekt', 'worden'],
    lesson: {
      overview: 'Das Perfekt Passiv sagt: Der Vorgang ist fertig.',
      coreRule: 'ist/sind + Partizip II + worden.',
      detailedExplanation: [
        'Passiv Präsens: Der Antrag wird geprüft.',
        'Passiv Perfekt: Der Antrag ist geprüft worden.',
        '„worden“ ist das spezielle Passiv-Partizip von „werden“. Hier steht NIE „geworden“.',
        'Im Plural: sind. Die Unterlagen sind geprüft worden.',
        'Auf B1 musst du diese Form vor allem erkennen — du musst sie nicht ständig selbst benutzen.'
      ],
      structurePatterns: [
        'Der Antrag ist geprüft worden.',
        'Die Unterlagen sind hochgeladen worden.',
        'Das Problem ist gelöst worden.',
        'Die Rechnung ist bezahlt worden.'
      ],
      memoryTips: [
        'Das Perfekt Passiv endet immer auf „worden“.',
        '„geworden“ passt hier nie.'
      ],
      commonMistakes: [
        {
          mistake: 'Im Perfekt Passiv „geworden“ benutzen.',
          whyWrong: 'Im Passiv heißt es immer „worden“.',
          correctForm: 'Der Antrag ist geprüft worden.'
        },
        {
          mistake: '„ist“ oder „sind“ vergessen.',
          whyWrong: 'Das Perfekt Passiv braucht das Hilfsverb.',
          correctForm: 'Die Rechnung ist bezahlt worden.'
        },
        {
          mistake: '„haben“ als Hilfsverb benutzen.',
          whyWrong: 'Das Perfekt Passiv nimmt immer „sein“.',
          correctForm: 'Das Formular ist ausgefüllt worden.'
        }
      ],
      examples: [
        { german: 'Der Antrag ist geprüft worden.', english: 'Die Prüfung ist fertig.', breakdown: 'ist + geprüft + worden.' },
        { german: 'Die Dokumente sind hochgeladen worden.', english: 'Im Plural steht „sind“.', breakdown: 'sind + hochgeladen + worden.' },
        { german: 'Die Rechnung ist bezahlt worden.', english: 'Der Vorgang ist abgeschlossen.', breakdown: 'ist + bezahlt + worden.' },
        { german: 'Das Problem ist gestern gelöst worden.', english: 'Auch mit Zeitangabe steht „worden“ am Ende.', breakdown: 'ist + gelöst + worden.' },
        { german: 'Der Termin ist automatisch storniert worden.', english: 'So klingt eine offizielle Statusmeldung.', breakdown: 'ist + storniert + worden.' },
        { german: 'Die Karte ist noch nicht aktiviert worden.', english: 'Auch verneint steht „worden“ am Ende.', breakdown: 'ist … nicht + aktiviert + worden.' }
      ],
      comparisons: [
        {
          concept: '„worden“ oder „geworden“?',
          explanation: '„geworden“ gehört zum Verb „werden“ (Er ist Arzt geworden). „worden“ gehört ins Passiv.'
        }
      ],
      quickSummary: [
        'Perfekt Passiv: ist/sind + Partizip II + worden.',
        'Immer „worden“, nie „geworden“.',
        'Sehr häufig in Statusmeldungen.',
        'Auf B1 zählt vor allem das Erkennen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Mit welchem Wort endet das Perfekt Passiv?',
          answer: 'worden',
          explanation: 'Beispiel: ist geprüft worden.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Antrag ist geprüft ___.',
          answer: 'worden',
          explanation: 'Das Perfekt Passiv endet auf „worden“.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das richtige Perfekt Passiv.',
          options: ['Der Antrag hat geprüft worden.', 'Der Antrag ist geprüft geworden.', 'Der Antrag ist geprüft worden.'],
          correctIndex: 2,
          explanation: 'ist + Partizip II + worden.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat die Rechnung bezahlt.',
          correctAnswer: 'Die Rechnung ist bezahlt worden.',
          explanation: 'ist + bezahlt + worden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel für das Perfekt Passiv', back: 'ist/sind + Partizip II + worden' },
      { front: 'Das letzte Wort im Perfekt Passiv', back: 'worden' }
    ],
    relatedTopics: ['b1-passive-present-praeteritum', 'b1-passive-with-modals']
  }),
  createB1Topic({
    id: 'b1-passive-with-modals',
    category: 'Passive Voice',
    title: 'Passiv mit Modalverben',
    shortDescription: 'Strukturen wie „Das muss bezahlt werden“.',
    whyItMatters: 'Offizielle Anweisungen sagen oft, was gemacht werden muss, kann oder soll — ohne eine Person zu nennen.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-modal-verbs-deeper'],
    tags: ['passive voice', 'modal verbs', 'official German'],
    lesson: {
      overview: 'Das Passiv mit Modalverb verbindet eine Pflicht, eine Möglichkeit oder eine Erlaubnis mit einer passiven Handlung.',
      coreRule: 'Das Modalverb steht auf Position 2. Am Ende stehen Partizip II + werden: Das Formular muss ausgefüllt werden.',
      detailedExplanation: [
        'Nur das Modalverb wird konjugiert: muss, kann, soll, darf.',
        'Das Partizip steht vor „werden“: bezahlt werden, geprüft werden.',
        'Diese Struktur steht in Regeln und Anleitungen.',
        'Wer die Handlung macht, ist normalerweise nicht wichtig.',
        'Die Verneinung „nicht“ steht vor dem Partizip: Hier darf nicht geraucht werden.'
      ],
      structurePatterns: [
        'Das muss bezahlt werden.',
        'Der Antrag kann online gestellt werden.',
        'Die Unterlagen sollen hochgeladen werden.',
        'Hier darf nicht geraucht werden.'
      ],
      memoryTips: [
        'Das Modalverb öffnet die Satzklammer, „werden“ schließt sie.',
        'Partizip + werden funktioniert wie ein Infinitiv im Passiv.'
      ],
      commonMistakes: [
        {
          mistake: '„werden“ am Ende vergessen.',
          whyWrong: 'Ohne „werden“ ist es kein Passiv.',
          correctForm: 'Das Formular muss ausgefüllt werden.'
        },
        {
          mistake: 'Das Modalverb UND „werden“ konjugieren.',
          whyWrong: 'Nur das Modalverb wird konjugiert. „werden“ bleibt Infinitiv.',
          correctForm: 'Die Rechnung muss bezahlt werden.'
        },
        {
          mistake: '„sein“ statt „werden“ benutzen.',
          whyWrong: 'Das Vorgangspassiv nimmt „werden“.',
          correctForm: 'Der Antrag kann geprüft werden.'
        }
      ],
      examples: [
        { german: 'Das Formular muss vollständig ausgefüllt werden.', english: 'Eine Pflicht — aber niemand wird genannt.', breakdown: 'muss + Partizip II + werden.' },
        { german: 'Die Rechnung muss bis Freitag bezahlt werden.', english: 'Auch hier: eine Pflicht ohne Person.', breakdown: 'muss + bezahlt + werden.' },
        { german: 'Der Antrag kann online gestellt werden.', english: '„kann“ nennt eine Möglichkeit.', breakdown: 'kann + gestellt + werden.' },
        { german: 'Die Dokumente sollen als PDF hochgeladen werden.', english: '„sollen“ ist eine Anweisung.', breakdown: 'sollen + hochgeladen + werden.' },
        { german: 'Hier darf nicht geraucht werden.', english: 'Ein Verbot — sehr typisch auf Schildern.', breakdown: 'darf nicht + geraucht + werden.' },
        { german: 'Das Problem konnte schnell gelöst werden.', english: 'Das Modalverb trägt die Vergangenheit: konnte.', breakdown: 'konnte + gelöst + werden.' }
      ],
      comparisons: [
        {
          concept: 'Aktiv oder Passiv mit Modalverb?',
          explanation: '„Sie müssen das Formular ausfüllen“ nennt die Person. „Das Formular muss ausgefüllt werden“ nennt nur die Sache.'
        }
      ],
      quickSummary: [
        'Passiv mit Modalverb = Modalverb + Partizip II + werden.',
        'Nur das Modalverb wird konjugiert.',
        '„werden“ steht am Ende.',
        'Sehr häufig in Regeln und Anleitungen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Ergänze: Das Formular muss ausgefüllt ___.',
          answer: 'werden',
          explanation: 'Das Passiv mit Modalverb endet auf „werden“.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Die Rechnung muss bezahlt ___.',
          answer: 'werden',
          explanation: 'muss + bezahlt + werden.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Der Antrag kann online gestellt werden.', 'Der Antrag kann online gestellt wird.', 'Der Antrag ist kann online gestellt.'],
          correctIndex: 0,
          explanation: 'Nur das Modalverb wird konjugiert; „werden“ bleibt Infinitiv.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag im Passiv: Man soll die Unterlagen hochladen.',
          correctAnswer: 'Die Unterlagen sollen hochgeladen werden.',
          explanation: 'sollen + hochgeladen + werden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel: Passiv mit Modalverb', back: 'Modalverb + Partizip II + werden' },
      { front: 'Beispiel', back: 'Die Rechnung muss bezahlt werden.' }
    ],
    relatedTopics: ['b1-passive-perfect', 'b1-man-vs-passive']
  }),
  createB1Topic({
    id: 'b1-man-vs-passive',
    category: 'Passive Voice',
    title: 'man oder Passiv?',
    shortDescription: 'Wann nimmst du einen man-Satz und wann das Passiv?',
    whyItMatters: 'Im Deutschen benutzt man beim Sprechen sehr oft „man“ — dort, wo ein Text lieber das Passiv nimmt.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-man-kann-man-muss'],
    tags: ['passive voice', 'man', 'style'],
    lesson: {
      overview: '„man“ und das Passiv nennen beide keine bestimmte Person. Aber sie klingen ganz verschieden.',
      coreRule: 'Nimm „man“ im Gespräch für allgemeine Handlungen. Nimm das Passiv in formellen und offiziellen Texten.',
      detailedExplanation: [
        '„man“ klingt direkt und gesprochen: Man muss das Formular online ausfüllen.',
        'Das Passiv klingt offizieller: Das Formular muss online ausgefüllt werden.',
        '„man“ steht immer mit dem Verb in der 3. Person Singular.',
        'Im Passiv wird die betroffene Sache zum Subjekt.',
        'Auf B1 solltest du beides verstehen und je nach Ton wählen.'
      ],
      structurePatterns: [
        'Man muss + Objekt + Infinitiv.',
        'Objekt + muss + Partizip II + werden.',
        'Man kann hier bezahlen.',
        'Hier kann bezahlt werden.'
      ],
      memoryTips: [
        '„man“ = praktische Anweisung im Gespräch.',
        'Passiv = offizielle Sprache im Text.'
      ],
      commonMistakes: [
        {
          mistake: 'Im Gespräch für jede Anweisung das Passiv benutzen.',
          whyWrong: 'Das klingt zu formell.',
          correctForm: 'Man kann hier mit Karte bezahlen.'
        },
        {
          mistake: '„man“ mit einer Pluralform benutzen.',
          whyWrong: '„man“ ist grammatisch immer Singular.',
          correctForm: 'Man muss warten.'
        },
        {
          mistake: 'Vergessen, dass sich im Passiv das Subjekt ändert.',
          whyWrong: 'Die betroffene Sache steht im Nominativ.',
          correctForm: 'Der Antrag wird geprüft.'
        }
      ],
      examples: [
        { german: 'Man muss den Antrag online ausfüllen.', english: 'So sagt man es im Gespräch.', breakdown: 'man + Modalverb + Infinitiv.' },
        { german: 'Der Antrag muss online ausgefüllt werden.', english: 'So steht es in einem offiziellen Text.', breakdown: 'Passiv mit Modalverb.' },
        { german: 'Man kann hier mit Karte bezahlen.', english: 'Ein ganz normaler Satz im Alltag.', breakdown: 'man + kann + Infinitiv.' },
        { german: 'Hier kann mit Karte bezahlt werden.', english: 'Das gleiche, aber offiziell — typisch für ein Schild.', breakdown: 'unpersönliches Passiv.' },
        { german: 'Man hat mir gesagt, dass ich warten soll.', english: '„man“ für unbekannte Personen.', breakdown: 'man + Perfekt.' },
        { german: 'Mir wurde gesagt, dass ich warten soll.', english: 'Das gleiche im Passiv.', breakdown: 'wurde + gesagt.' }
      ],
      comparisons: [
        {
          concept: 'Welcher Ton?',
          explanation: '„man“ ist einfacher und klingt nach Gespräch. Das Passiv ist formeller und steht öfter in offiziellen Texten.'
        }
      ],
      quickSummary: [
        '„man“ ist allgemein und gesprochen.',
        'Das Passiv ist formell und steht im Text.',
        '„man“ steht immer im Singular.',
        'Im Passiv wird das alte Objekt zum Subjekt.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt mehr nach Gespräch: „Man muss warten“ oder „Es muss gewartet werden“?',
          answer: 'Man muss warten',
          explanation: 'man-Sätze klingen im Gespräch natürlicher.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Man ___ hier mit Karte bezahlen.',
          answer: 'kann',
          explanation: '„man“ steht immer mit der Form der 3. Person Singular.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz klingt offizieller?',
          options: ['Man prüft den Antrag.', 'Der Antrag wird geprüft.', 'Wir prüfen den Antrag.'],
          correctIndex: 1,
          explanation: 'Das Passiv nennt keine Person und klingt offiziell.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib im Passiv: Man muss die Rechnung bezahlen.',
          correctAnswer: 'Die Rechnung muss bezahlt werden.',
          explanation: 'Passiv mit Modalverb: muss + bezahlt + werden.'
        }
      ]
    },
    reviewCards: [
      { front: 'Anweisung im Gespräch', back: 'Man muss das Formular ausfüllen.' },
      { front: 'Anweisung im offiziellen Text', back: 'Das Formular muss ausgefüllt werden.' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-formal-emails-complaints']
  })
];
