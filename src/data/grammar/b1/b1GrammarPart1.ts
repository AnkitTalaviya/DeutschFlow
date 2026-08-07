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
    estimatedMinutes: 40,
    prerequisites: ['a2-accusative-vs-dative', 'a2-fixed-case-prepositions'],
    tags: ['cases', 'a2 review', 'long sentences', 'präpositionen', 'wechselpräpositionen', 'pronomen'],
    lesson: {
      overview: 'Auf B1 übst du die Fälle nicht mehr einzeln. Du brauchst sie, wenn du ein Problem erklärst, etwas erzählst oder eine E-Mail schreibst.',
      coreRule: 'Suche zuerst das Verb und die Präposition. Sie sagen dir fast immer, welches Nomen im Nominativ, Akkusativ oder Dativ steht.',
      detailedExplanation: [
        'Auch lange Sätze folgen der gleichen Logik wie auf A2. Das Subjekt steht im Nominativ. Das direkte Objekt steht im Akkusativ. Die Person, die etwas bekommt, steht im Dativ.',
        'Drei Fragen helfen dir immer. Wer oder was? → Nominativ. Wen oder was? → Akkusativ. Wem? → Dativ. Stelle die Frage zum Verb.',
        'So ändern sich die Artikel: der wird zu den (Akkusativ) und zu dem (Dativ). die bleibt die und wird zu der (Dativ). das bleibt das und wird zu dem (Dativ).',
        'Im Plural heißt der Artikel die (Nominativ und Akkusativ) und den (Dativ). Im Dativ Plural bekommt das Nomen fast immer ein -n: mit den Kindern, mit den Freunden.',
        'Auch ein, kein, mein und ihr folgen diesem Muster: einen Termin (Akk.), einem Kollegen (Dat.), meiner Chefin (Dat.), ihrem Bruder (Dat.).',
        'Viele Verben haben zwei Objekte. Die Person steht im Dativ, die Sache im Akkusativ. Typisch sind geben, schicken, zeigen, bringen, erklären, empfehlen und leihen.',
        'Einige Verben haben nur ein Objekt, und zwar im Dativ: helfen, danken, antworten, gehören, gefallen, passen und folgen. Man sagt: Ich helfe dem Kollegen.',
        'Andere Verben haben nur ein Objekt im Akkusativ: fragen, anrufen, besuchen, treffen, brauchen, verstehen und sehen. Man sagt: Ich frage den Kollegen.',
        'Diese Präpositionen stehen immer mit dem Dativ: mit, nach, bei, seit, von, zu, aus und gegenüber. Lerne sie als eine Reihe.',
        'Diese Präpositionen stehen immer mit dem Akkusativ: für, ohne, gegen, durch, um und bis.',
        'Neun Präpositionen können beides: in, an, auf, über, unter, vor, hinter, neben und zwischen. Bei der Frage Wohin? kommt der Akkusativ. Bei der Frage Wo? kommt der Dativ.',
        'Kurze Formen sind sehr häufig: in dem = im, an dem = am, bei dem = beim, von dem = vom, zu dem = zum, zu der = zur, in das = ins, an das = ans.',
        'Auch Pronomen haben Fälle: ich – mich – mir, du – dich – dir, er – ihn – ihm, sie – sie – ihr, wir – uns – uns, ihr – euch – euch, sie – sie – ihnen.',
        'Bei zwei Objekten gibt es eine feste Reihenfolge. Zwei Nomen: erst Dativ, dann Akkusativ. Ein Pronomen: das Pronomen steht vorn. Zwei Pronomen: erst Akkusativ, dann Dativ.',
        'Ein Nebensatz ändert die Fälle nicht. Nur das Verb geht ans Ende. Die Präposition behält ihren Fall: ..., weil ich mit dem Vermieter gesprochen habe.',
        'Viele Verben haben eine feste Präposition. Sie bestimmt den Fall: warten auf + Akkusativ, sich freuen über + Akkusativ, sprechen mit + Dativ, gehören zu + Dativ.',
        'Wenn du unsicher bist, mach den Satz kurz. Suche nur Subjekt, Verb und Objekt — dann sind die Fälle wieder klar.'
      ],
      structurePatterns: [
        'Subjekt + Verb + Person im Dativ + Sache im Akkusativ + Zeit/Ort',
        'Zeit zuerst + Verb + Subjekt + Objekt + Präposition',
        'Verb + feste Präposition + Nomen im festen Fall: sprechen mit dem Kollegen, warten auf den Bus',
        'Wechselpräposition + Akkusativ bei Wohin?: Ich lege den Antrag auf den Tisch.',
        'Wechselpräposition + Dativ bei Wo?: Der Antrag liegt auf dem Tisch.',
        'Zwei Nomen: Dativ vor Akkusativ — Ich schicke dem Amt die Unterlagen.',
        'Zwei Pronomen: Akkusativ vor Dativ — Ich schicke sie ihm.',
        'Hauptsatz + Nebensatz — jeder Teil hat seine eigenen Fälle',
        'Pronomen steht vor dem Nomen: Ich schicke sie ihr.'
      ],
      memoryTips: [
        'Markiere in einem langen Satz zuerst das Verb, dann die Präpositionen.',
        'Eine Person steht nicht automatisch im Dativ. Die Rolle im Satz entscheidet.',
        'Merke die Dativ-Gruppe als eine Reihe: mit, nach, bei, seit, von, zu, aus.',
        'Wohin? → Akkusativ. Wo? → Dativ. Diese zwei Fragen lösen fast alle Wechselpräpositionen.',
        'Im Dativ Plural endet das Nomen fast immer auf -n: mit den Freunden, mit den Kindern.',
        'Lerne jedes neue Verb mit seinem Fall: jemandem helfen, jemanden fragen.'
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
        },
        {
          mistake: 'Ich helfe meinen Bruder beim Umzug.',
          whyWrong: 'helfen hat nur ein Objekt, und es steht immer im Dativ.',
          correctForm: 'Ich helfe meinem Bruder beim Umzug.'
        },
        {
          mistake: 'Wir sprechen mit der Vermieter über den Vertrag.',
          whyWrong: 'mit steht mit dem Dativ. Aus der wird dem.',
          correctForm: 'Wir sprechen mit dem Vermieter über den Vertrag.'
        },
        {
          mistake: 'Ich lege die Unterlagen auf dem Tisch.',
          whyWrong: 'Hier gibt es eine Bewegung. Die Frage ist Wohin? Also steht auf mit dem Akkusativ.',
          correctForm: 'Ich lege die Unterlagen auf den Tisch.'
        },
        {
          mistake: 'Ich fahre mit die Kinder in den Zoo.',
          whyWrong: 'Im Dativ Plural heißt der Artikel den. Das Nomen bekommt außerdem ein -n.',
          correctForm: 'Ich fahre mit den Kindern in den Zoo.'
        },
        {
          mistake: 'Ich schicke ihr sie morgen.',
          whyWrong: 'Bei zwei Pronomen kommt zuerst der Akkusativ, dann der Dativ.',
          correctForm: 'Ich schicke sie ihr morgen.'
        },
        {
          mistake: 'Danke, dass du mich so schnell geantwortet hast.',
          whyWrong: 'antworten steht mit dem Dativ, auch wenn es im Satz wie ein direktes Objekt aussieht.',
          correctForm: 'Danke, dass du mir so schnell geantwortet hast.'
        },
        {
          mistake: 'Wir warten schon zwanzig Minuten auf dem Bus.',
          whyWrong: 'warten auf ist eine feste Verbindung. Sie steht immer mit dem Akkusativ.',
          correctForm: 'Wir warten schon zwanzig Minuten auf den Bus.'
        }
      ],
      examples: [
        { german: 'Ich habe dem Vermieter gestern den Schaden gemeldet.', english: 'Der Vermieter bekommt die Meldung, deshalb steht er im Dativ.', breakdown: 'dem Vermieter = Dativ (wem?); den Schaden = Akkusativ (was?).' },
        { german: 'Die Bank hat mir eine neue Karte geschickt.', english: 'Ich bekomme die Karte, also steht „mir“ im Dativ.', breakdown: 'mir = Dativ; eine neue Karte = Akkusativ.' },
        { german: 'Nach dem Gespräch habe ich den Antrag noch einmal geprüft.', english: '„nach“ ist eine Dativ-Präposition, das Objekt bleibt im Akkusativ.', breakdown: 'nach + Dativ; den Antrag = Akkusativ.' },
        { german: 'Ich frage den Mitarbeiter, ob er mir helfen kann.', english: 'Man fragt jemanden — deshalb Akkusativ. Aber helfen steht mit dem Dativ.', breakdown: 'den Mitarbeiter = Akkusativ; mir = Dativ im Nebensatz.' },
        { german: 'Sie hat ihrer Freundin die Wohnung gezeigt.', english: 'Die Freundin sieht die Wohnung — sie bekommt etwas, also Dativ.', breakdown: 'ihrer Freundin = Dativ; die Wohnung = Akkusativ.' },
        { german: 'Wir sprechen mit der Versicherung über den Unfall.', english: 'Zwei Präpositionen, zwei Fälle: mit + Dativ, über + Akkusativ.', breakdown: 'mit + Dativ; über + Akkusativ (das Thema).' },
        { german: 'Der Kollege hat mir den Termin gestern bestätigt.', english: 'Ich bekomme die Information, also steht „mir“ im Dativ.', breakdown: 'Der Kollege = Nominativ; mir = Dativ; den Termin = Akkusativ.' },
        { german: 'Ohne meinen Ausweis darf ich nicht ins Büro.', english: '„ohne“ steht immer mit dem Akkusativ.', breakdown: 'ohne + Akkusativ: meinen Ausweis; ins = in das (Wohin?).' },
        { german: 'Seit dem Umzug wohne ich bei meiner Schwester.', english: '„seit“ und „bei“ stehen beide mit dem Dativ.', breakdown: 'seit dem Umzug = Dativ; bei meiner Schwester = Dativ.' },
        { german: 'Ich lege den Antrag auf den Schreibtisch.', english: 'Frage: Wohin? Deshalb steht „auf“ hier mit dem Akkusativ.', breakdown: 'auf + Akkusativ (Bewegung): den Schreibtisch.' },
        { german: 'Der Antrag liegt schon auf dem Schreibtisch.', english: 'Frage: Wo? Deshalb steht „auf“ hier mit dem Dativ.', breakdown: 'auf + Dativ (Position): dem Schreibtisch.' },
        { german: 'Ich fahre mit den Kindern zum Arzt.', english: 'Im Dativ Plural endet das Nomen auf -n.', breakdown: 'mit den Kindern = Dativ Plural; zum = zu dem (Dativ).' },
        { german: 'Kannst du mir das Formular kurz erklären?', english: 'Die Person steht im Dativ, die Sache im Akkusativ.', breakdown: 'mir = Dativ; das Formular = Akkusativ.' },
        { german: 'Ich habe sie ihm gestern geschickt.', english: 'Zwei Pronomen: zuerst der Akkusativ, dann der Dativ.', breakdown: 'sie = Akkusativ; ihm = Dativ.' },
        { german: 'Wir warten seit einer Stunde auf den Bus.', english: '„warten auf“ ist fest und steht mit dem Akkusativ.', breakdown: 'seit einer Stunde = Dativ; auf den Bus = Akkusativ.' },
        { german: 'Weil ich dem Amt die Unterlagen geschickt habe, ist der Antrag komplett.', english: 'Im Nebensatz bleiben die Fälle gleich. Nur das Verb geht ans Ende.', breakdown: 'dem Amt = Dativ; die Unterlagen = Akkusativ.' },
        { german: 'Das Paket gehört meiner Nachbarin.', english: '„gehören“ steht immer mit dem Dativ.', breakdown: 'meiner Nachbarin = Dativ.' },
        { german: 'Ich habe den Arzt angerufen und ihm alles erklärt.', english: 'Ein Satz, zwei Verben, zwei Fälle.', breakdown: 'anrufen + Akkusativ: den Arzt; erklären + Dativ: ihm.' }
      ],
      comparisons: [
        {
          concept: 'Lange Sätze, gleiche Regeln',
          explanation: 'Ein langer Satz sieht schwer aus. Aber jedes Nomen hat weiter genau eine Rolle — ein Verb, eine Präposition oder ein Ausdruck bestimmt sie.'
        },
        {
          concept: 'Wohin? oder Wo?',
          explanation: 'Bei in, an, auf, über, unter, vor, hinter, neben und zwischen entscheidet die Frage. Wohin? (Bewegung) → Akkusativ. Wo? (Position) → Dativ.'
        },
        {
          concept: 'Person im Dativ oder im Akkusativ?',
          explanation: 'Das Verb entscheidet, nicht die Person. helfen, danken und antworten nehmen den Dativ. fragen, anrufen und besuchen nehmen den Akkusativ.'
        },
        {
          concept: 'Zwei Nomen oder zwei Pronomen?',
          explanation: 'Zwei Nomen: erst Dativ, dann Akkusativ (dem Kind das Buch). Zwei Pronomen: erst Akkusativ, dann Dativ (es ihm).'
        }
      ],
      quickSummary: [
        'Lange Sätze haben die gleichen Fall-Regeln wie kurze Sätze.',
        'Verb und Präposition sind die besten Hinweise.',
        'Person im Dativ + Sache im Akkusativ: typisch bei geben, schicken, zeigen.',
        'Auch Pronomen behalten ihren Fall.',
        'mit, nach, bei, seit, von, zu, aus → immer Dativ.',
        'für, ohne, gegen, durch, um, bis → immer Akkusativ.',
        'Wohin? → Akkusativ. Wo? → Dativ.',
        'Im Dativ Plural: den + Nomen mit -n.',
        'Zwei Pronomen: erst Akkusativ, dann Dativ.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'In „Ich schicke dem Amt die Unterlagen“ — welcher Teil steht im Akkusativ?',
          answer: 'die Unterlagen',
          explanation: 'Die Unterlagen sind die Sache, die geschickt wird.'
        },
        {
          question: 'Mit welcher Frage findest du den Dativ?',
          answer: 'Mit der Frage „Wem?“',
          explanation: 'Wer/Was? → Nominativ. Wen/Was? → Akkusativ. Wem? → Dativ.'
        },
        {
          question: 'Welchen Fall haben mit, nach, bei, seit, von, zu und aus?',
          answer: 'Immer den Dativ.',
          explanation: 'Diese Gruppe ändert sich nie. Lerne sie als eine Reihe.'
        },
        {
          question: 'Welchen Fall haben für, ohne, gegen, durch, um und bis?',
          answer: 'Immer den Akkusativ.',
          explanation: 'Auch diese Gruppe ist fest: für den Kurs, ohne den Ausweis.'
        },
        {
          question: 'Wohin? Welcher Fall steht nach einer Wechselpräposition?',
          answer: 'Der Akkusativ.',
          explanation: 'Wohin? bedeutet Bewegung: Ich stelle die Tasche auf den Tisch.'
        },
        {
          question: 'Wo? Welcher Fall steht nach einer Wechselpräposition?',
          answer: 'Der Dativ.',
          explanation: 'Wo? bedeutet Position: Die Tasche steht auf dem Tisch.'
        },
        {
          question: 'Wie heißt der Artikel „der“ im Akkusativ und im Dativ?',
          answer: 'Akkusativ: den. Dativ: dem.',
          explanation: 'Nur der männliche Artikel ändert sich im Akkusativ.'
        },
        {
          question: 'Wie heißt der Artikel „die“ (Singular) im Dativ?',
          answer: 'der',
          explanation: 'die Chefin → mit der Chefin.'
        },
        {
          question: 'Was passiert im Dativ Plural mit dem Nomen?',
          answer: 'Es bekommt fast immer ein -n: mit den Kindern.',
          explanation: 'Nomen im Plural auf -s oder -n bleiben gleich: mit den Autos.'
        },
        {
          question: 'Zwei Pronomen im Satz — welche Reihenfolge?',
          answer: 'Erst Akkusativ, dann Dativ: Ich schicke sie ihm.',
          explanation: 'Bei zwei Nomen ist es umgekehrt: erst Dativ, dann Akkusativ.'
        },
        {
          question: 'Steht die Person nach „fragen“ im Dativ oder im Akkusativ?',
          answer: 'Im Akkusativ: Ich frage den Kollegen.',
          explanation: 'Auch anrufen, besuchen, treffen und verstehen nehmen den Akkusativ.'
        },
        {
          question: 'Ändert ein Nebensatz die Fälle?',
          answer: 'Nein. Nur das Verb geht ans Ende.',
          explanation: '..., weil ich mit dem Vermieter gesprochen habe.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe ___ Vermieter den Schaden gemeldet. (der Vermieter)',
          answer: 'dem',
          explanation: 'Der Vermieter bekommt die Meldung, also steht er im Dativ.'
        },
        {
          sentence: 'Wir sprechen morgen mit ___ Sachbearbeiterin. (die Sachbearbeiterin)',
          answer: 'der',
          explanation: '„mit“ steht mit dem Dativ. Aus „die“ wird im Dativ „der“.'
        },
        {
          sentence: 'Ohne ___ Termin darf ich nicht ins Amt. (ein Termin)',
          answer: 'einen',
          explanation: '„ohne“ steht immer mit dem Akkusativ: einen Termin.'
        },
        {
          sentence: 'Kannst du ___ bitte das Formular erklären? (ich)',
          answer: 'mir',
          explanation: 'Ich bekomme die Erklärung. Die Person steht im Dativ: mir.'
        },
        {
          sentence: 'Ich habe ___ Arzt gestern angerufen. (der Arzt)',
          answer: 'den',
          explanation: '„anrufen“ steht mit dem Akkusativ: den Arzt.'
        },
        {
          sentence: 'Das Paket gehört ___ Nachbarin. (meine Nachbarin)',
          answer: 'meiner',
          explanation: '„gehören“ steht mit dem Dativ. Aus „meine“ wird „meiner“.'
        },
        {
          sentence: 'Stell die Tasche bitte auf ___ Tisch. (der Tisch — Wohin?)',
          answer: 'den',
          explanation: 'Frage: Wohin? Es gibt eine Bewegung, also Akkusativ.'
        },
        {
          sentence: 'Die Tasche steht schon auf ___ Tisch. (der Tisch — Wo?)',
          answer: 'dem',
          explanation: 'Frage: Wo? Hier gibt es keine Bewegung, also Dativ.'
        },
        {
          sentence: 'Ich fahre am Samstag mit ___ Kindern in den Zoo. (die Kinder)',
          answer: 'den',
          explanation: 'Dativ Plural: der Artikel ist „den“, das Nomen endet auf -n.'
        },
        {
          sentence: 'Nach ___ Gespräch war für mich alles klar. (das Gespräch)',
          answer: 'dem',
          explanation: '„nach“ steht mit dem Dativ. Aus „das“ wird „dem“.'
        },
        {
          sentence: 'Ich danke ___ für die schnelle Hilfe. (du)',
          answer: 'dir',
          explanation: '„danken“ steht mit dem Dativ: dir.'
        },
        {
          sentence: 'Wir warten schon zehn Minuten auf ___ Bus. (der Bus)',
          answer: 'den',
          explanation: '„warten auf“ ist fest und steht mit dem Akkusativ.'
        },
        {
          sentence: 'Ich gehe heute Nachmittag ___ Arzt. (zu dem — kurze Form)',
          answer: 'zum',
          explanation: 'zu + dem wird zu „zum“. Genauso: zu der = zur.'
        },
        {
          sentence: 'Sie hat ___ Kollegen den Bericht geschickt. (ihr Kollege)',
          answer: 'ihrem',
          explanation: 'Der Kollege bekommt den Bericht: Dativ. Aus „ihr“ wird „ihrem“.'
        },
        {
          sentence: 'Ich interessiere mich sehr für ___ Kurs. (der Kurs)',
          answer: 'den',
          explanation: '„sich interessieren für“ steht mit dem Akkusativ.'
        },
        {
          sentence: 'Weil ich ___ Amt die Unterlagen geschickt habe, ist der Antrag komplett. (das Amt)',
          answer: 'dem',
          explanation: 'Auch im Nebensatz bleibt der Fall gleich: das Amt bekommt etwas, also Dativ.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Ausdruck ist nach „mit“ richtig?',
          options: ['mit den Sachbearbeiter', 'mit dem Sachbearbeiter', 'mit der Sachbearbeiter'],
          correctIndex: 1,
          explanation: '„mit“ steht mit dem Dativ: aus „der Sachbearbeiter“ wird „dem Sachbearbeiter“.'
        },
        {
          question: 'In welchem Fall steht „dem Nachbarn“? — Ich habe dem Nachbarn den Schlüssel gegeben.',
          options: ['Nominativ', 'Akkusativ', 'Dativ'],
          correctIndex: 2,
          explanation: 'Frage: Wem habe ich den Schlüssel gegeben? Das ist der Dativ.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Ich helfe meinen Bruder bei den Hausaufgaben.',
            'Ich helfe meinem Bruder bei den Hausaufgaben.',
            'Ich helfe mein Bruder bei den Hausaufgaben.'
          ],
          correctIndex: 1,
          explanation: '„helfen“ steht immer mit dem Dativ: meinem Bruder.'
        },
        {
          question: 'Wohin? Wähle richtig: Ich hänge das Bild ___ Wand.',
          options: ['an die', 'an der', 'auf der'],
          correctIndex: 0,
          explanation: 'Es gibt eine Bewegung. Die Frage ist Wohin? Also an + Akkusativ: an die Wand.'
        },
        {
          question: 'Wo? Wähle richtig: Das Bild hängt schon ___ Wand.',
          options: ['an die', 'an der', 'an den'],
          correctIndex: 1,
          explanation: 'Hier gibt es keine Bewegung. Die Frage ist Wo? Also an + Dativ: an der Wand.'
        },
        {
          question: 'Welches Verb steht mit dem Dativ?',
          options: ['besuchen', 'anrufen', 'danken', 'brauchen'],
          correctIndex: 2,
          explanation: 'Man dankt jemandem. Die anderen drei Verben stehen mit dem Akkusativ.'
        },
        {
          question: 'Welcher Satz mit „anrufen“ ist richtig?',
          options: ['Ich rufe dem Arzt an.', 'Ich rufe den Arzt an.', 'Ich rufe der Arzt an.'],
          correctIndex: 1,
          explanation: '„anrufen“ steht mit dem Akkusativ, auch wenn es um eine Person geht.'
        },
        {
          question: 'Die Datei = sie, der Kollege = ihm. Welcher Satz ist richtig?',
          options: ['Ich schicke sie ihm.', 'Ich schicke ihm sie.', 'Ich schicke ihn ihr.'],
          correctIndex: 0,
          explanation: 'Bei zwei Pronomen kommt zuerst der Akkusativ (sie), dann der Dativ (ihm).'
        },
        {
          question: 'Welche Form ist im Dativ Plural richtig?',
          options: ['mit den Kinder', 'mit den Kindern', 'mit die Kindern'],
          correctIndex: 1,
          explanation: 'Im Dativ Plural heißt der Artikel „den“ und das Nomen bekommt ein -n.'
        },
        {
          question: 'Was ist die kurze Form von „zu der Haltestelle“?',
          options: ['zum Haltestelle', 'zur Haltestelle', 'zun Haltestelle'],
          correctIndex: 1,
          explanation: 'zu + der = zur. Bei „zu dem“ heißt es zum.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil ich mit den Vermieter gesprochen habe.',
            '..., weil ich mit dem Vermieter gesprochen habe.',
            '..., weil ich mit der Vermieter gesprochen habe.'
          ],
          correctIndex: 1,
          explanation: 'Auch im Nebensatz behält „mit“ den Dativ. Nur das Verb geht ans Ende.'
        },
        {
          question: 'Ich habe der Chefin den Bericht geschickt. Mit welchem Fragewort fragst du nach „der Chefin“?',
          options: ['Wer?', 'Wen?', 'Wem?'],
          correctIndex: 2,
          explanation: '„der Chefin“ steht im Dativ. Die Frage dazu ist Wem?',
        },
        {
          question: 'Welche Präposition steht immer mit dem Akkusativ?',
          options: ['seit', 'bei', 'ohne', 'von'],
          correctIndex: 2,
          explanation: 'ohne, für, gegen, durch, um und bis stehen immer mit dem Akkusativ.'
        },
        {
          question: 'Wir warten schon lange ___ Bus.',
          options: ['auf den', 'auf dem', 'an dem'],
          correctIndex: 0,
          explanation: '„warten auf“ ist eine feste Verbindung mit dem Akkusativ.'
        },
        {
          question: 'Wähle die richtige Reihenfolge: Ich gebe ___ Kind ___ Buch.',
          options: ['dem / das', 'das / dem', 'den / das'],
          correctIndex: 0,
          explanation: 'Zwei Nomen: erst die Person im Dativ (dem Kind), dann die Sache im Akkusativ (das Buch).'
        },
        {
          question: 'Welcher Satz mit „fragen“ ist richtig?',
          options: [
            'Ich habe meiner Kollegin nach dem Termin gefragt.',
            'Ich habe meine Kollegin nach dem Termin gefragt.',
            'Ich habe meine Kollegin nach den Termin gefragt.'
          ],
          correctIndex: 1,
          explanation: '„fragen“ nimmt die Person im Akkusativ: meine Kollegin. „nach“ steht mit dem Dativ: nach dem Termin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du hast dem Amt gestern die Unterlagen geschickt.',
          correctAnswer: 'Ich habe dem Amt gestern die Unterlagen geschickt.',
          explanation: 'dem Amt = Dativ; die Unterlagen = Akkusativ.'
        },
        {
          prompt: 'Sag: Du hilfst deinem Bruder beim Umzug.',
          correctAnswer: 'Ich helfe meinem Bruder beim Umzug.',
          explanation: '„helfen“ steht mit dem Dativ: meinem Bruder. beim = bei dem.'
        },
        {
          prompt: 'Sag: Du zeigst deiner Freundin die neue Wohnung.',
          correctAnswer: 'Ich zeige meiner Freundin die neue Wohnung.',
          explanation: 'meiner Freundin = Dativ (wem?); die neue Wohnung = Akkusativ (was?).'
        },
        {
          prompt: 'Sag es kurz mit zwei Pronomen: Ich schicke dem Kollegen die Datei.',
          correctAnswer: 'Ich schicke sie ihm.',
          explanation: 'Zwei Pronomen: erst Akkusativ (sie), dann Dativ (ihm).'
        },
        {
          prompt: 'Wohin? Bau den Satz mit „auf“: ich / legen / der Antrag / der Tisch.',
          correctAnswer: 'Ich lege den Antrag auf den Tisch.',
          explanation: 'Bewegung → Frage Wohin? → auf + Akkusativ: auf den Tisch.'
        },
        {
          prompt: 'Wo? Bau den Satz mit „auf“: der Antrag / liegen / der Tisch.',
          correctAnswer: 'Der Antrag liegt auf dem Tisch.',
          explanation: 'Position → Frage Wo? → auf + Dativ: auf dem Tisch.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / mit dem Vermieter / sprechen (Perfekt).',
          correctAnswer: 'weil ich mit dem Vermieter gesprochen habe',
          explanation: 'Im Nebensatz bleibt „mit dem Vermieter“ im Dativ. Das Verb steht am Ende.'
        },
        {
          prompt: 'Sag: Du fährst mit den Kindern zum Arzt.',
          correctAnswer: 'Ich fahre mit den Kindern zum Arzt.',
          explanation: 'mit + Dativ Plural: den Kindern. zum = zu dem (Dativ).'
        },
        {
          prompt: 'Sag: Du wartest seit zwanzig Minuten auf den Bus.',
          correctAnswer: 'Ich warte seit zwanzig Minuten auf den Bus.',
          explanation: 'seit + Dativ (einer Stunde, zwanzig Minuten); warten auf + Akkusativ.'
        }
      ]
    },
    reviewCards: [
      { front: 'Strategie bei langen Sätzen', back: 'Suche zuerst das Verb und die Präpositionen.' },
      { front: 'Person im Dativ + Sache im Akkusativ', back: 'Ich schicke dir die Datei.' },
      { front: 'Die drei Fragen', back: 'Wer/Was? = Nominativ. Wen/Was? = Akkusativ. Wem? = Dativ.' },
      { front: 'Artikel im Dativ', back: 'der → dem, die → der, das → dem, Plural die → den (+ -n am Nomen).' },
      { front: 'Immer Dativ', back: 'mit, nach, bei, seit, von, zu, aus, gegenüber' },
      { front: 'Immer Akkusativ', back: 'für, ohne, gegen, durch, um, bis' },
      { front: 'Wechselpräpositionen', back: 'in, an, auf, über, unter, vor, hinter, neben, zwischen — Wohin? = Akkusativ, Wo? = Dativ.' },
      { front: 'Kurze Formen', back: 'im, am, beim, vom, zum, zur, ins, ans' },
      { front: 'Nur Dativ-Verben', back: 'helfen, danken, antworten, gehören, gefallen, passen, folgen' },
      { front: 'Nur Akkusativ-Verben', back: 'fragen, anrufen, besuchen, treffen, brauchen, verstehen, sehen' },
      { front: 'Zwei Objekte — Reihenfolge', back: 'Zwei Nomen: Dativ vor Akkusativ. Zwei Pronomen: Akkusativ vor Dativ.' },
      { front: 'Pronomen im Akkusativ / Dativ', back: 'mich–mir, dich–dir, ihn–ihm, sie–ihr, uns–uns, euch–euch, sie–ihnen' }
    ],
    relatedTopics: [
      'b1-pronoun-position-multiple-objects',
      'b1-verbs-with-prepositions-depth',
      'b1-dative-plural-n-rule',
      'b1-genitive-intro-articles'
    ]
  }),
  createB1Topic({
    id: 'b1-a2-past-tense-bridge',
    category: 'A2 Review',
    title: 'Perfekt und Präteritum — die Brücke',
    shortDescription: 'Das gesprochene Perfekt und die wichtigsten Präteritum-Formen, bevor du auf B1 richtig erzählst.',
    whyItMatters: 'Auf B1 wechselst du ständig zwischen Gespräch, E-Mail und geschriebener Geschichte. Jede Situation hat ihre eigene Zeitform.',
    difficulty: 'medium',
    estimatedMinutes: 40,
    prerequisites: ['a2-perfekt-depth', 'a2-praeteritum-sein-haben-modals'],
    tags: ['past tense', 'a2 review', 'perfekt', 'präteritum', 'partizip ii', 'plusquamperfekt'],
    lesson: {
      overview: 'Auf A2 lernst du: Perfekt zum Sprechen, Präteritum für sein, haben und die Modalverben. Auf B1 verbindest du beides zu echtem Erzählen.',
      coreRule: 'Nimm das Perfekt für die meisten Handlungen im Gespräch. Nimm das Präteritum für sein, haben, die Modalverben und für geschriebene Texte.',
      detailedExplanation: [
        'Im Gespräch klingt „Ich habe gestern gearbeitet“ für fast jede Handlung natürlich.',
        'Das Perfekt hat zwei Teile. Das Hilfsverb haben oder sein steht auf Position 2. Das Partizip II steht ganz am Ende.',
        'Die meisten Verben nehmen haben: Ich habe gearbeitet. Ich habe eingekauft. Ich habe das Buch gelesen.',
        'Verben der Bewegung und der Veränderung nehmen sein: gehen, fahren, kommen, fliegen, aufstehen. Dazu kommen bleiben, sein und passieren.',
        'Regelmäßiges Partizip II: ge- + Stamm + -t. machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet.',
        'Unregelmäßiges Partizip II: ge- + Stamm + -en. Oft ändert sich der Vokal: schreiben → geschrieben, finden → gefunden, gehen → gegangen.',
        'Verben auf -ieren haben kein ge-: telefonieren → telefoniert, studieren → studiert, reparieren → repariert.',
        'Verben mit den Vorsilben be-, er-, ver-, ent- und zer- haben auch kein ge-: verstehen → verstanden, erklären → erklärt, bekommen → bekommen.',
        'Bei trennbaren Verben steht das ge- in der Mitte: anrufen → angerufen, einkaufen → eingekauft, aufstehen → aufgestanden.',
        'Bei sein und haben nimmt man auch beim Sprechen fast immer das Präteritum: Ich war krank. Ich hatte keine Zeit.',
        'Auch die Modalverben stehen meistens im Präteritum: musste, konnte, wollte, durfte, sollte.',
        'Achtung: Im Präteritum verlieren die Modalverben den Umlaut. müssen → musste, können → konnte, dürfen → durfte.',
        'Regelmäßiges Präteritum: Stamm + -te + Endung. ich machte, du machtest, er machte, wir machten.',
        'Unregelmäßiges Präteritum: neuer Vokal, und in der 1. und 3. Person Singular ohne Endung. gehen → ich ging, er ging. kommen → ich kam, er kam.',
        'In Berichten, Zeitungstexten und Geschichten steht das Präteritum viel öfter — auch bei ganz normalen Verben.',
        'Das Plusquamperfekt zeigt: Das war noch früher. Man bildet es mit hatte oder war + Partizip II.',
        'Typisch ist das Plusquamperfekt nach „nachdem“: Nachdem ich bezahlt hatte, bekam ich die Bestätigung.',
        'Kurz gesagt: Du sprichst? Nimm das Perfekt, aber sag war, hatte und musste. Du schreibst eine Geschichte? Nimm das Präteritum.'
      ],
      structurePatterns: [
        'Handlung im Gespräch: Ich habe den Termin abgesagt.',
        'Zustand im Gespräch: Ich war krank.',
        'Modalverb im Gespräch: Ich musste länger warten.',
        'Geschriebener Text: Der Zug kam zu spät.',
        'Perfekt: Subjekt + haben/sein (Position 2) + Rest + Partizip II (Ende)',
        'Modalverb: Subjekt + musste/konnte/wollte + Rest + Infinitiv (Ende)',
        'Plusquamperfekt: Subjekt + hatte/war + Rest + Partizip II (Ende)',
        'Nachdem + Plusquamperfekt, danach der Hauptsatz im Präteritum',
        'Nebensatz: ..., weil ich gestern lange gearbeitet habe.'
      ],
      memoryTips: [
        'Im Gespräch regiert das Perfekt — aber war, hatte und musste sind ganz normale Alltagssprache.',
        'In Geschichten und Berichten darfst du das Präteritum ruhig benutzen.',
        'Bewegung oder Veränderung? Dann bildet das Verb das Perfekt mit sein.',
        'Kein ge- bei Verben auf -ieren und bei be-, er-, ver-, ent-, zer-.',
        'Modalverben im Präteritum haben nie einen Umlaut: musste, konnte, durfte.',
        'Lerne unregelmäßige Verben immer in drei Formen: gehen – ging – ist gegangen.'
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
        },
        {
          mistake: 'Ich habe gestern nach Berlin gefahren.',
          whyWrong: 'fahren ist ein Verb der Bewegung. Es bildet das Perfekt mit sein.',
          correctForm: 'Ich bin gestern nach Berlin gefahren.'
        },
        {
          mistake: 'Ich habe meine Freundin gestern angeruft.',
          whyWrong: 'anrufen ist unregelmäßig. Das Partizip II endet auf -en, nicht auf -t.',
          correctForm: 'Ich habe meine Freundin gestern angerufen.'
        },
        {
          mistake: 'Wir haben zwei Stunden getelefoniert.',
          whyWrong: 'Verben auf -ieren bekommen kein ge- im Partizip II.',
          correctForm: 'Wir haben zwei Stunden telefoniert.'
        },
        {
          mistake: 'Ich habe den Brief nicht geverstanden.',
          whyWrong: 'Verben mit den Vorsilben be-, er-, ver-, ent- und zer- bekommen kein ge-.',
          correctForm: 'Ich habe den Brief nicht verstanden.'
        },
        {
          mistake: 'Ich habe gestern länger arbeiten gemusst.',
          whyWrong: 'Modalverben stehen in der Vergangenheit fast immer im Präteritum.',
          correctForm: 'Ich musste gestern länger arbeiten.'
        },
        {
          mistake: 'Nachdem ich bezahlt habe, bekam ich die Bestätigung.',
          whyWrong: 'Nach „nachdem“ steht die frühere Handlung im Plusquamperfekt.',
          correctForm: 'Nachdem ich bezahlt hatte, bekam ich die Bestätigung.'
        },
        {
          mistake: 'Ich habe am Sonntag zu Hause geblieben.',
          whyWrong: 'bleiben bildet das Perfekt mit sein, obwohl es keine Bewegung ist.',
          correctForm: 'Ich bin am Sonntag zu Hause geblieben.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange gearbeitet.', english: 'Eine Handlung im Gespräch — dafür nimmt man das Perfekt.', breakdown: 'Perfekt: haben + Partizip II.' },
        { german: 'Ich war gestern sehr müde.', english: 'Bei „sein“ nimmt man auch beim Sprechen das Präteritum.', breakdown: 'sein → war.' },
        { german: 'Wir hatten keinen Termin.', english: 'Auch „haben“ steht im Gespräch oft im Präteritum.', breakdown: 'haben → hatten.' },
        { german: 'Ich musste die Unterlagen noch schicken.', english: 'Modalverb im Präteritum, der Infinitiv steht am Ende.', breakdown: 'müssen → musste + Infinitiv.' },
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'So schreibt man in einem Bericht oder in einer Geschichte.', breakdown: 'kommen → kam (Präteritum).' },
        { german: 'Nachdem ich bezahlt hatte, bekam ich eine Bestätigung.', english: 'Zuerst bezahlen, dann die Bestätigung — das frühere Ereignis steht im Plusquamperfekt.', breakdown: 'hatte bezahlt = Plusquamperfekt; bekam = Präteritum.' },
        { german: 'Ich bin am Samstag nach Hamburg gefahren.', english: 'fahren ist eine Bewegung, deshalb Perfekt mit sein.', breakdown: 'sein + gefahren.' },
        { german: 'Wir haben gestern lange telefoniert.', english: 'Verben auf -ieren haben kein ge-.', breakdown: 'telefonieren → telefoniert.' },
        { german: 'Ich habe den Brief leider nicht verstanden.', english: 'ver- ist eine untrennbare Vorsilbe, also kein ge-.', breakdown: 'verstehen → verstanden.' },
        { german: 'Ich habe meine Chefin gestern angerufen.', english: 'Bei trennbaren Verben steht das ge- in der Mitte.', breakdown: 'anrufen → an + ge + rufen.' },
        { german: 'Am Sonntag bin ich zu Hause geblieben.', english: 'bleiben nimmt sein, obwohl nichts sich bewegt.', breakdown: 'sein + geblieben.' },
        { german: 'Ich konnte gestern leider nicht kommen.', english: 'Modalverben stehen fast immer im Präteritum.', breakdown: 'können → konnte; Infinitiv „kommen“ am Ende.' },
        { german: 'Wir wohnten früher in einer kleinen Wohnung.', english: 'Regelmäßiges Präteritum: Stamm + -te.', breakdown: 'wohnen → wohnten.' },
        { german: 'Ich ging jeden Morgen zu Fuß zur Arbeit.', english: 'Unregelmäßiges Präteritum mit neuem Vokal.', breakdown: 'gehen → ging.' },
        { german: 'Ich habe gestern im Supermarkt eingekauft.', english: 'einkaufen ist trennbar: ein + ge + kauft.', breakdown: 'einkaufen → eingekauft.' },
        { german: 'Sie hat mir alles noch einmal genau erklärt.', english: 'er- ist untrennbar, deshalb kein ge-.', breakdown: 'erklären → erklärt.' },
        { german: 'Ich sagte den Termin ab, weil ich krank war.', english: 'In einem Bericht steht auch das trennbare Verb im Präteritum.', breakdown: 'absagen → sagte ab; sein → war.' },
        { german: 'Ich hatte den Antrag schon geschickt, als die E-Mail kam.', english: 'Das Frühere steht im Plusquamperfekt.', breakdown: 'hatte geschickt = Plusquamperfekt; kam = Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Sprechen oder schreiben?',
          explanation: 'Im Gespräch dominiert bei Handlungen das Perfekt. In geschriebenen Texten und bei sein/haben/Modalverben wird das Präteritum stärker.'
        },
        {
          concept: 'haben oder sein im Perfekt?',
          explanation: 'Die meisten Verben nehmen haben. sein nehmen nur Verben der Bewegung und der Veränderung — plus bleiben, sein und passieren.'
        },
        {
          concept: 'Wann fällt das ge- weg?',
          explanation: 'Bei Verben auf -ieren (telefoniert) und bei den Vorsilben be-, er-, ver-, ent-, zer- (verstanden). Bei trennbaren Verben fällt es nicht weg, es rutscht nur in die Mitte (angerufen).'
        },
        {
          concept: 'Perfekt oder Plusquamperfekt?',
          explanation: 'Das Perfekt zeigt: Das war vorher. Das Plusquamperfekt zeigt: Das war noch früher als eine andere Handlung in der Vergangenheit.'
        }
      ],
      quickSummary: [
        'Perfekt = die normale Vergangenheit im Gespräch.',
        'war, hatte und die Modalverben stehen auch beim Sprechen im Präteritum.',
        'In geschriebenen Texten ist das Präteritum üblich.',
        'Das Plusquamperfekt zeigt: Das war noch früher.',
        'Perfekt = haben oder sein auf Position 2 + Partizip II am Ende.',
        'sein nehmen Bewegung und Veränderung, dazu bleiben, sein, passieren.',
        'Kein ge- bei -ieren und bei be-, er-, ver-, ent-, zer-.',
        'Trennbare Verben: das ge- steht in der Mitte (angerufen).',
        'Modalverben im Präteritum: musste, konnte, wollte, durfte, sollte.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt im Gespräch natürlicher: „Ich war krank“ oder „Ich bin krank gewesen“?',
          answer: 'Ich war krank',
          explanation: '„war“ ist im gesprochenen Deutsch sehr üblich.'
        },
        {
          question: 'Welche Verben bilden das Perfekt mit „sein“?',
          answer: 'Verben der Bewegung und der Veränderung, dazu bleiben, sein und passieren.',
          explanation: 'Ich bin gefahren, ich bin aufgestanden, ich bin geblieben.'
        },
        {
          question: 'Wo steht das Partizip II im Hauptsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Das Hilfsverb steht auf Position 2, das Partizip II am Satzende.'
        },
        {
          question: 'Wie bildet man das regelmäßige Partizip II?',
          answer: 'ge- + Stamm + -t: gemacht, gekauft, gearbeitet.',
          explanation: 'Unregelmäßig ist es ge- + Stamm + -en: geschrieben, gefunden.'
        },
        {
          question: 'Warum heißt es „telefoniert“ und nicht „getelefoniert“?',
          answer: 'Verben auf -ieren haben kein ge-.',
          explanation: 'Genauso: studiert, repariert, funktioniert.'
        },
        {
          question: 'Warum heißt es „verstanden“ und nicht „geverstanden“?',
          answer: 'Verben mit be-, er-, ver-, ent- und zer- haben kein ge-.',
          explanation: 'Genauso: bekommen, erklärt, entschieden.'
        },
        {
          question: 'Wo steht das ge- bei trennbaren Verben?',
          answer: 'In der Mitte: angerufen, eingekauft, aufgestanden.',
          explanation: 'Die Vorsilbe bleibt vorn, das ge- kommt danach.'
        },
        {
          question: 'Wie heißt „können“ im Präteritum (ich)?',
          answer: 'konnte',
          explanation: 'Im Präteritum verlieren die Modalverben den Umlaut.'
        },
        {
          question: 'Welche Zeitform nimmt man für sein und haben im Gespräch?',
          answer: 'Das Präteritum: war, hatte.',
          explanation: '„Ich bin krank gewesen“ ist nicht falsch, aber viel seltener.'
        },
        {
          question: 'Wofür braucht man das Plusquamperfekt?',
          answer: 'Für eine Handlung, die noch früher passiert ist.',
          explanation: 'Es zeigt die Reihenfolge von zwei Handlungen in der Vergangenheit.'
        },
        {
          question: 'Wie bildet man das Plusquamperfekt?',
          answer: 'hatte oder war + Partizip II.',
          explanation: 'Das Hilfsverb ist das gleiche wie im Perfekt, nur im Präteritum.'
        },
        {
          question: 'Welche Zeitform ist typisch für Geschichten und Berichte?',
          answer: 'Das Präteritum.',
          explanation: 'Der Zug kam zu spät. Ich sagte den Termin ab.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern keine Zeit. (haben, Vergangenheit)',
          answer: 'hatte',
          explanation: '„haben“ steht im Gespräch meistens im Präteritum: hatte.'
        },
        {
          sentence: 'Ich ___ gestern nach München gefahren. (Perfekt)',
          answer: 'bin',
          explanation: 'fahren ist eine Bewegung und bildet das Perfekt mit sein.'
        },
        {
          sentence: 'Wir ___ am Wochenende viel gearbeitet. (Perfekt)',
          answer: 'haben',
          explanation: 'arbeiten ist keine Bewegung, also Perfekt mit haben.'
        },
        {
          sentence: 'Gestern ___ ich leider krank. (sein, Vergangenheit)',
          answer: 'war',
          explanation: 'Bei „sein“ nimmt man auch im Gespräch das Präteritum.'
        },
        {
          sentence: 'Ich habe meine Chefin gestern ___. (anrufen, Partizip II)',
          answer: 'angerufen',
          explanation: 'Trennbares Verb: an + ge + rufen. Das Partizip endet auf -en.'
        },
        {
          sentence: 'Wir haben zwei Stunden ___. (telefonieren, Partizip II)',
          answer: 'telefoniert',
          explanation: 'Verben auf -ieren bekommen kein ge-.'
        },
        {
          sentence: 'Ich habe den Brief leider nicht ___. (verstehen, Partizip II)',
          answer: 'verstanden',
          explanation: 'ver- ist untrennbar, deshalb kein ge-.'
        },
        {
          sentence: 'Ich ___ gestern früh aufstehen. (müssen, Präteritum)',
          answer: 'musste',
          explanation: 'Modalverb im Präteritum, ohne Umlaut. Der Infinitiv steht am Ende.'
        },
        {
          sentence: 'Er ___ leider nicht kommen. (können, Präteritum)',
          answer: 'konnte',
          explanation: 'können → konnte. In der 1. und 3. Person Singular gleich.'
        },
        {
          sentence: 'Der Zug ___ zwanzig Minuten zu spät. (kommen, Präteritum)',
          answer: 'kam',
          explanation: 'Unregelmäßiges Präteritum mit neuem Vokal: kommen → kam.'
        },
        {
          sentence: 'Nachdem ich bezahlt ___, bekam ich die Bestätigung. (Plusquamperfekt)',
          answer: 'hatte',
          explanation: 'Nach „nachdem“ steht die frühere Handlung im Plusquamperfekt.'
        },
        {
          sentence: 'Am Samstag ___ ich den ganzen Tag zu Hause geblieben. (Perfekt)',
          answer: 'bin',
          explanation: 'bleiben bildet das Perfekt mit sein.'
        },
        {
          sentence: 'Ich habe gestern im Supermarkt ___. (einkaufen, Partizip II)',
          answer: 'eingekauft',
          explanation: 'Trennbares Verb: ein + ge + kauft.'
        },
        {
          sentence: 'Sie hat mir alles genau ___. (erklären, Partizip II)',
          answer: 'erklärt',
          explanation: 'er- ist untrennbar, deshalb kein ge-.'
        },
        {
          sentence: 'Wir ___ letztes Jahr noch in Hamburg. (wohnen, Präteritum)',
          answer: 'wohnten',
          explanation: 'Regelmäßiges Präteritum: Stamm + -te + Endung.'
        },
        {
          sentence: 'Ich habe die E-Mail schon gestern ___. (schreiben, Partizip II)',
          answer: 'geschrieben',
          explanation: 'Unregelmäßig: ge- + neuer Vokal + -en.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist eine natürliche Entschuldigung?',
          options: ['Ich konnte leider nicht kommen.', 'Ich kannte leider nicht kommen.', 'Ich gekommen konnte leider nicht.'],
          correctIndex: 0,
          explanation: 'konnte + Infinitiv am Ende — so baut man das Modalverb in der Vergangenheit.'
        },
        {
          question: 'haben oder sein? Ich ___ gestern nach Köln gefahren.',
          options: ['habe', 'bin', 'war'],
          correctIndex: 1,
          explanation: 'fahren ist ein Verb der Bewegung: Perfekt mit sein.'
        },
        {
          question: 'Welches Partizip II von „anrufen“ ist richtig?',
          options: ['angeruft', 'angerufen', 'geanrufen'],
          correctIndex: 1,
          explanation: 'Trennbar und unregelmäßig: an + ge + rufen.'
        },
        {
          question: 'Welches Partizip II von „telefonieren“ ist richtig?',
          options: ['getelefoniert', 'telefoniert', 'telefonieren'],
          correctIndex: 1,
          explanation: 'Verben auf -ieren bekommen nie ein ge-.'
        },
        {
          question: 'Welches Partizip II von „verstehen“ ist richtig?',
          options: ['verstanden', 'geverstanden', 'versteht'],
          correctIndex: 0,
          explanation: 'ver- ist untrennbar, deshalb kein ge-.'
        },
        {
          question: 'Welcher Satz klingt im Gespräch am natürlichsten?',
          options: ['Ich bin gestern krank gewesen.', 'Ich war gestern krank.', 'Ich habe gestern krank.'],
          correctIndex: 1,
          explanation: 'Bei „sein“ nimmt man im Gespräch fast immer das Präteritum.'
        },
        {
          question: 'Welches Verb bildet das Perfekt mit „sein“?',
          options: ['kaufen', 'arbeiten', 'bleiben', 'lesen'],
          correctIndex: 2,
          explanation: 'bleiben nimmt sein, obwohl es keine Bewegung ist. Genauso: sein, passieren.'
        },
        {
          question: 'Wie heißt „müssen“ im Präteritum (ich)?',
          options: ['müsste', 'musste', 'gemusst'],
          correctIndex: 1,
          explanation: 'Im Präteritum fällt der Umlaut weg: musste. „müsste“ ist Konjunktiv II.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Ich habe gestern länger arbeiten gemusst.',
            'Ich musste gestern länger arbeiten.',
            'Ich habe gestern länger gemusst arbeiten.'
          ],
          correctIndex: 1,
          explanation: 'Modalverben nimmt man in der Vergangenheit fast immer im Präteritum.'
        },
        {
          question: 'Nachdem ich bezahlt ___, bekam ich die Bestätigung.',
          options: ['habe', 'hatte', 'bin'],
          correctIndex: 1,
          explanation: 'Die frühere Handlung steht im Plusquamperfekt: hatte bezahlt.'
        },
        {
          question: 'Welche Form ist typisch für einen geschriebenen Bericht?',
          options: ['Der Zug ist zu spät gekommen.', 'Der Zug kam zu spät.', 'Der Zug hat zu spät gekommen.'],
          correctIndex: 1,
          explanation: 'In Berichten und Geschichten nimmt man das Präteritum. Die erste Form ist nicht falsch, aber gesprochen.'
        },
        {
          question: 'Wo steht das Partizip II im Hauptsatz?',
          options: ['direkt nach dem Subjekt', 'auf Position 2', 'ganz am Ende'],
          correctIndex: 2,
          explanation: 'Das Hilfsverb steht auf Position 2, das Partizip II schließt den Satz.'
        },
        {
          question: 'Welcher Satz mit „einkaufen“ ist richtig?',
          options: ['Ich habe gestern eingekauft.', 'Ich habe gestern gekauft ein.', 'Ich habe gestern einkauft.'],
          correctIndex: 0,
          explanation: 'Bei trennbaren Verben rutscht das ge- in die Mitte: ein + ge + kauft.'
        },
        {
          question: 'Welches Verb bildet das Perfekt mit „haben“?',
          options: ['gehen', 'fliegen', 'lesen', 'aufstehen'],
          correctIndex: 2,
          explanation: 'lesen ist keine Bewegung: Ich habe gelesen. Die anderen drei nehmen sein.'
        },
        {
          question: 'Was ist das Plusquamperfekt von „ich bezahle“?',
          options: ['ich habe bezahlt', 'ich hatte bezahlt', 'ich bezahlte'],
          correctIndex: 1,
          explanation: 'Plusquamperfekt = hatte/war + Partizip II.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil ich gestern lange gearbeitet habe.',
            '..., weil ich habe gestern lange gearbeitet.',
            '..., weil ich gestern lange habe gearbeitet.'
          ],
          correctIndex: 0,
          explanation: 'Im Nebensatz steht das konjugierte Verb „habe“ ganz am Ende, nach dem Partizip.'
        },
        {
          question: 'Wie heißt „gehen“ im Präteritum (ich)?',
          options: ['ging', 'gegangen', 'gehte'],
          correctIndex: 0,
          explanation: 'gehen – ging – ist gegangen. „gegangen“ ist das Partizip II.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du musstest lange warten.',
          correctAnswer: 'Ich musste lange warten.',
          explanation: 'Modalverb im Präteritum, der Infinitiv „warten“ steht am Ende.'
        },
        {
          prompt: 'Sag im Perfekt: Du rufst deine Chefin an.',
          correctAnswer: 'Ich habe meine Chefin angerufen.',
          explanation: 'haben auf Position 2, das Partizip „angerufen“ am Ende.'
        },
        {
          prompt: 'Sag im Perfekt: Du fährst am Samstag nach Berlin.',
          correctAnswer: 'Ich bin am Samstag nach Berlin gefahren.',
          explanation: 'fahren ist eine Bewegung, deshalb „bin“ und nicht „habe“.'
        },
        {
          prompt: 'Sag: Du warst gestern sehr müde.',
          correctAnswer: 'Ich war gestern sehr müde.',
          explanation: 'Bei „sein“ nimmt man im Gespräch das Präteritum: war.'
        },
        {
          prompt: 'Sag im Perfekt: Du kaufst im Supermarkt ein.',
          correctAnswer: 'Ich habe im Supermarkt eingekauft.',
          explanation: 'Trennbares Verb: ein + ge + kauft, ganz am Ende.'
        },
        {
          prompt: 'Bau den Satz mit „nachdem“: zuerst bezahlen, dann die Bestätigung bekommen.',
          correctAnswer: 'Nachdem ich bezahlt hatte, bekam ich die Bestätigung.',
          explanation: 'Das Frühere steht im Plusquamperfekt, der Hauptsatz im Präteritum.'
        },
        {
          prompt: 'Sag als Nebensatz mit „weil“: Du hast gestern lange gearbeitet.',
          correctAnswer: 'weil ich gestern lange gearbeitet habe',
          explanation: 'Im Nebensatz steht „habe“ ganz am Ende, nach dem Partizip.'
        },
        {
          prompt: 'Sag: Du konntest leider nicht kommen.',
          correctAnswer: 'Ich konnte leider nicht kommen.',
          explanation: 'konnte + Infinitiv am Ende — die normale Entschuldigung.'
        },
        {
          prompt: 'Sag im Perfekt: Du bleibst am Wochenende zu Hause.',
          correctAnswer: 'Ich bin am Wochenende zu Hause geblieben.',
          explanation: 'bleiben bildet das Perfekt mit sein.'
        }
      ]
    },
    reviewCards: [
      { front: 'sein und haben in der Vergangenheit', back: 'war, hatte' },
      { front: 'Entschuldigung mit Modalverb', back: 'Ich konnte leider nicht kommen.' },
      { front: 'Perfekt — Bau', back: 'haben/sein auf Position 2 + Partizip II am Ende.' },
      { front: 'Perfekt mit sein', back: 'Bewegung und Veränderung: gehen, fahren, kommen, aufstehen — plus bleiben, sein, passieren.' },
      { front: 'Regelmäßiges Partizip II', back: 'ge- + Stamm + -t: gemacht, gekauft, gearbeitet.' },
      { front: 'Unregelmäßiges Partizip II', back: 'ge- + Stamm + -en: geschrieben, gefunden, gegangen.' },
      { front: 'Kein ge-', back: 'Verben auf -ieren (telefoniert) und mit be-, er-, ver-, ent-, zer- (verstanden).' },
      { front: 'Trennbare Verben im Perfekt', back: 'Das ge- steht in der Mitte: angerufen, eingekauft, aufgestanden.' },
      { front: 'Modalverben im Präteritum', back: 'musste, konnte, wollte, durfte, sollte — ohne Umlaut.' },
      { front: 'Regelmäßiges Präteritum', back: 'Stamm + -te: ich machte, wir machten, sie wohnten.' },
      { front: 'Plusquamperfekt', back: 'hatte oder war + Partizip II — das noch Frühere.' },
      { front: 'nachdem', back: 'Nachdem ich bezahlt hatte, bekam ich die Bestätigung.' }
    ],
    relatedTopics: [
      'b1-perfekt-vs-praeteritum',
      'b1-plusquamperfekt-intro',
      'b1-regular-praeteritum',
      'b1-irregular-praeteritum',
      'b1-modal-praeteritum',
      'b1-narrative-past-written'
    ]
  }),
  createB1Topic({
    id: 'b1-a2-subordinate-clause-review',
    category: 'A2 Review',
    title: 'Nebensätze — die Wiederholung für B1',
    shortDescription: 'weil, dass, wenn und ob: das Verb am Ende und der Nebensatz am Satzanfang.',
    whyItMatters: 'Auf B1 brauchst du Nebensätze für Gründe, Bedingungen, indirekte Fragen und für genauere Erklärungen.',
    difficulty: 'medium',
    estimatedMinutes: 40,
    prerequisites: ['a2-subordinate-clauses', 'a2-indirect-questions'],
    tags: ['subordinate clauses', 'a2 review', 'word order', 'weil', 'dass', 'konnektoren'],
    lesson: {
      overview: 'Auf B1 kommen neue Konnektoren dazu. Die Basis bleibt aber gleich: Nach weil, dass, wenn und ob steht das Verb am Ende.',
      coreRule: 'Ein Nebensatz-Konnektor schickt das konjugierte Verb ans Ende seines Satzes.',
      detailedExplanation: [
        '„weil“ nennt einen Grund: Ich komme später, weil der Zug Verspätung hat.',
        '„dass“ gibt einen Gedanken oder eine Information weiter: Ich glaube, dass der Brief wichtig ist.',
        '„wenn“ nennt eine Bedingung oder etwas, das sich wiederholt: Wenn ich Zeit habe, rufe ich an.',
        '„ob“ steht bei einer indirekten Ja/Nein-Frage: Ich weiß nicht, ob das Amt heute offen ist.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz danach sofort mit dem konjugierten Verb.',
        'Zwischen Hauptsatz und Nebensatz steht immer ein Komma. Das gilt in beide Richtungen.',
        'Im Perfekt steht das Hilfsverb ganz am Ende, nach dem Partizip: ..., weil ich lange gearbeitet habe.',
        'Mit einem Modalverb steht das Modalverb ganz am Ende, nach dem Infinitiv: ..., weil ich arbeiten muss.',
        'Bei trennbaren Verben bleibt das Verb im Nebensatz zusammen: ..., weil ich morgen früh aufstehe.',
        'Achtung: „denn“ ist kein Nebensatz-Konnektor. Nach „denn“ bleibt die normale Wortstellung: Ich komme später, denn der Zug hat Verspätung.',
        'Auch „deshalb“ und „trotzdem“ sind keine Nebensatz-Konnektoren. Sie stehen auf Position 1, danach kommt das Verb: Der Zug hatte Verspätung, deshalb kam ich später.',
        'Bei einer indirekten W-Frage bleibt das W-Wort. Nur das Verb geht ans Ende: Ich weiß nicht, wann der Kurs beginnt.',
        'Bei einer indirekten Ja/Nein-Frage gibt es kein W-Wort. Dann nimmt man „ob“.',
        'Nach Verben wie glauben, denken, hoffen, sagen und wissen steht sehr oft ein dass-Satz.',
        'Man kann „dass“ nach glauben und denken auch weglassen. Dann bleibt die normale Wortstellung: Ich glaube, der Brief ist wichtig.',
        'Neu auf B1: obwohl (Gegensatz), damit (Ziel), als (einmal in der Vergangenheit), nachdem, bevor und während.',
        'Alle diese Konnektoren funktionieren gleich: Das konjugierte Verb geht ans Ende.',
        'Ein langer Satz kann zwei Nebensätze haben. Jeder Nebensatz hat sein eigenes Verb am Ende.'
      ],
      structurePatterns: [
        'Hauptsatz, weil + Subjekt + Rest + Verb.',
        'Ich glaube, dass + Subjekt + Rest + Verb.',
        'Wenn + Subjekt + Rest + Verb, Verb + Subjekt + Rest.',
        'Ich weiß nicht, ob + Subjekt + Rest + Verb.',
        'Perfekt im Nebensatz: ..., weil ich lange gearbeitet habe.',
        'Modalverb im Nebensatz: ..., weil ich noch arbeiten muss.',
        'Indirekte W-Frage: Ich weiß nicht, wann + Subjekt + Rest + Verb.',
        'denn (Hauptsatz!): Ich komme später, denn der Zug hat Verspätung.',
        'deshalb (Position 1): ..., deshalb + Verb + Subjekt + Rest.'
      ],
      memoryTips: [
        'Nebensatz-Konnektoren ziehen das Verb ans Ende — wie ein Magnet.',
        'Ein Nebensatz am Anfang zählt als Position 1. Danach kommt sofort das Verb.',
        'weil = Nebensatz. denn = Hauptsatz. Beide bedeuten das Gleiche, aber die Wortstellung ist anders.',
        'Im Perfekt steht das Hilfsverb im Nebensatz ganz hinten: gearbeitet habe.',
        'Kein W-Wort in der Frage? Dann brauchst du „ob“.',
        'Zähle die Verben: Jeder Nebensatz hat genau ein Verb am Ende.'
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
        },
        {
          mistake: 'Ich komme später, denn der Zug Verspätung hat.',
          whyWrong: '„denn“ verbindet zwei Hauptsätze. Das Verb bleibt auf Position 2.',
          correctForm: 'Ich komme später, denn der Zug hat Verspätung.'
        },
        {
          mistake: 'Der Zug hatte Verspätung, deshalb ich kam später.',
          whyWrong: '„deshalb“ steht auf Position 1. Danach kommt sofort das Verb.',
          correctForm: 'Der Zug hatte Verspätung, deshalb kam ich später.'
        },
        {
          mistake: '..., weil ich lange habe gearbeitet.',
          whyWrong: 'Im Perfekt steht das Hilfsverb ganz am Ende, nach dem Partizip.',
          correctForm: '..., weil ich lange gearbeitet habe.'
        },
        {
          mistake: '..., weil ich morgen muss arbeiten.',
          whyWrong: 'Mit einem Modalverb steht das Modalverb ganz am Ende, nach dem Infinitiv.',
          correctForm: '..., weil ich morgen arbeiten muss.'
        },
        {
          mistake: '..., weil ich morgen früh auf stehe.',
          whyWrong: 'Im Nebensatz bleibt ein trennbares Verb zusammen.',
          correctForm: '..., weil ich morgen früh aufstehe.'
        },
        {
          mistake: 'Ich weiß nicht ob das Büro heute offen ist.',
          whyWrong: 'Vor dem Nebensatz fehlt das Komma.',
          correctForm: 'Ich weiß nicht, ob das Büro heute offen ist.'
        }
      ],
      examples: [
        { german: 'Ich komme später, weil mein Zug ausgefallen ist.', english: 'Nach „weil“ steht das Verb „ist“ ganz am Ende.', breakdown: 'weil-Satz mit Verb am Ende.' },
        { german: 'Ich hoffe, dass die Wohnung noch frei ist.', english: '„dass“ gibt eine Information weiter; das Verb steht am Ende.', breakdown: 'dass-Satz.' },
        { german: 'Wenn ich eine Antwort bekomme, schreibe ich dir.', english: 'Der Nebensatz steht vorne, deshalb beginnt der Hauptsatz mit „schreibe“.', breakdown: 'Nebensatz auf Position 1.' },
        { german: 'Ich weiß nicht, ob ich einen neuen Termin brauche.', english: 'Eine indirekte Ja/Nein-Frage — dafür nimmt man „ob“.', breakdown: 'ob-Satz.' },
        { german: 'Kannst du mir sagen, wann der Kurs beginnt?', english: 'Eine indirekte W-Frage — das W-Wort bleibt, das Verb geht ans Ende.', breakdown: 'indirekte W-Frage.' },
        { german: 'Sie sagt, dass sie die Unterlagen gestern geschickt hat.', english: 'Auch im Perfekt steht das konjugierte Verb („hat“) ganz am Ende.', breakdown: 'Perfekt im Nebensatz.' },
        { german: 'Ich komme später, denn mein Zug hat Verspätung.', english: 'Nach „denn“ bleibt die normale Wortstellung: Verb auf Position 2.', breakdown: 'denn = Hauptsatz, kein Nebensatz.' },
        { german: 'Mein Zug hatte Verspätung, deshalb kam ich später.', english: '„deshalb“ steht auf Position 1, danach kommt sofort das Verb.', breakdown: 'deshalb + Verb + Subjekt.' },
        { german: 'Ich kann heute nicht kommen, weil ich noch arbeiten muss.', english: 'Mit einem Modalverb steht „muss“ ganz am Ende.', breakdown: 'Infinitiv + Modalverb am Satzende.' },
        { german: 'Ich rufe dich an, wenn ich zu Hause bin.', english: '„wenn“ nennt hier eine Bedingung für die Zukunft.', breakdown: 'wenn-Satz mit Verb am Ende.' },
        { german: 'Weil ich morgen früh aufstehe, gehe ich heute früh ins Bett.', english: 'Im Nebensatz bleibt das trennbare Verb zusammen.', breakdown: 'aufstehe = ein Wort im Nebensatz.' },
        { german: 'Ich glaube, der Brief ist wichtig.', english: 'Nach glauben und denken kann „dass“ auch wegfallen.', breakdown: 'Ohne „dass“ bleibt die normale Wortstellung.' },
        { german: 'Obwohl ich müde war, habe ich den Antrag fertig geschrieben.', english: '„obwohl“ nennt einen Gegensatz und schickt das Verb ans Ende.', breakdown: 'obwohl-Satz auf Position 1.' },
        { german: 'Ich habe ihm geschrieben, damit er den Termin nicht vergisst.', english: '„damit“ nennt ein Ziel.', breakdown: 'damit-Satz mit Verb am Ende.' },
        { german: 'Als ich in Deutschland ankam, sprach ich fast kein Deutsch.', english: '„als“ steht für ein einmaliges Ereignis in der Vergangenheit.', breakdown: 'als-Satz auf Position 1.' },
        { german: 'Ich weiß nicht, warum das Amt heute geschlossen ist.', english: 'Auch „warum“ ist ein W-Wort und bleibt im Nebensatz stehen.', breakdown: 'indirekte W-Frage mit warum.' },
        { german: 'Sie hat mir gesagt, dass sie den Termin verschieben möchte.', english: 'Im dass-Satz steht das Modalverb ganz am Ende.', breakdown: 'Infinitiv + möchte am Ende.' },
        { german: 'Ich frage im Büro nach, ob wir noch Zeit haben, weil der Termin morgen ist.', english: 'Zwei Nebensätze — jeder hat sein eigenes Verb am Ende.', breakdown: 'ob-Satz: haben; weil-Satz: ist.' }
      ],
      comparisons: [
        {
          concept: 'Direkte und indirekte Frage',
          explanation: 'Direkt: Wann beginnt der Kurs? Indirekt: Ich weiß nicht, wann der Kurs beginnt.'
        },
        {
          concept: 'weil oder denn?',
          explanation: 'Die Bedeutung ist gleich, die Wortstellung nicht. weil schickt das Verb ans Ende. Nach denn bleibt das Verb auf Position 2.'
        },
        {
          concept: 'weil oder deshalb?',
          explanation: 'weil nennt den Grund: Ich komme später, weil der Zug Verspätung hat. deshalb nennt die Folge: Der Zug hatte Verspätung, deshalb kam ich später.'
        },
        {
          concept: 'ob oder ein W-Wort?',
          explanation: 'Kann man die Frage mit ja oder nein beantworten? Dann ob. Gibt es ein W-Wort (wann, wo, warum, wie)? Dann bleibt das W-Wort.'
        }
      ],
      quickSummary: [
        'weil, dass, wenn und ob schicken das Verb ans Ende.',
        '„ob“ steht nur bei Ja/Nein-Fragen.',
        'In indirekten Fragen bleibt das W-Wort.',
        'Nebensatz vorne → danach kommt sofort das Verb.',
        'Zwischen Hauptsatz und Nebensatz steht immer ein Komma.',
        'Perfekt im Nebensatz: das Hilfsverb steht ganz hinten.',
        'Modalverb im Nebensatz: das Modalverb steht ganz hinten.',
        'denn und deshalb sind keine Nebensatz-Konnektoren.',
        'Neu auf B1: obwohl, damit, als, nachdem, bevor, während.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Korrigiere: „weil ich habe keine Zeit“',
          answer: 'weil ich keine Zeit habe',
          explanation: 'Das konjugierte Verb steht am Ende.'
        },
        {
          question: 'Wo steht das Verb nach weil, dass, wenn und ob?',
          answer: 'Ganz am Ende des Nebensatzes.',
          explanation: 'Der Konnektor zieht das konjugierte Verb nach hinten.'
        },
        {
          question: 'Was kommt direkt nach einem Nebensatz am Satzanfang?',
          answer: 'Das konjugierte Verb des Hauptsatzes.',
          explanation: 'Wenn ich Zeit habe, rufe ich an.'
        },
        {
          question: 'Ist „denn“ ein Nebensatz-Konnektor?',
          answer: 'Nein. Nach „denn“ bleibt das Verb auf Position 2.',
          explanation: 'Ich komme später, denn der Zug hat Verspätung.'
        },
        {
          question: 'Wo steht das Verb nach „deshalb“?',
          answer: 'Direkt danach, weil „deshalb“ auf Position 1 steht.',
          explanation: 'Der Zug hatte Verspätung, deshalb kam ich später.'
        },
        {
          question: 'Wo steht „habe“ im Nebensatz: ..., weil ich lange gearbeitet ___?',
          answer: 'Ganz am Ende, nach dem Partizip.',
          explanation: '..., weil ich lange gearbeitet habe.'
        },
        {
          question: 'Wo steht das Modalverb im Nebensatz?',
          answer: 'Ganz am Ende, nach dem Infinitiv.',
          explanation: '..., weil ich morgen arbeiten muss.'
        },
        {
          question: 'Wann nimmt man „ob“?',
          answer: 'Bei einer indirekten Ja/Nein-Frage.',
          explanation: 'Ich weiß nicht, ob das Amt heute offen ist.'
        },
        {
          question: 'Was passiert mit dem W-Wort in einer indirekten Frage?',
          answer: 'Es bleibt. Nur das Verb geht ans Ende.',
          explanation: 'Ich weiß nicht, wann der Kurs beginnt.'
        },
        {
          question: 'Was passiert mit einem trennbaren Verb im Nebensatz?',
          answer: 'Es bleibt zusammen: ..., weil ich früh aufstehe.',
          explanation: 'Im Hauptsatz wäre es getrennt: Ich stehe früh auf.'
        },
        {
          question: 'Braucht man ein Komma vor dem Nebensatz?',
          answer: 'Ja, immer.',
          explanation: 'Das gilt auch, wenn der Nebensatz vorne steht.'
        },
        {
          question: 'Welche neuen Konnektoren kommen auf B1 dazu?',
          answer: 'obwohl, damit, als, nachdem, bevor und während.',
          explanation: 'Sie funktionieren alle gleich: Verb ans Ende.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ob das Büro heute offen ___.',
          answer: 'ist',
          explanation: 'Im ob-Satz steht das Verb ganz am Ende.'
        },
        {
          sentence: 'Ich komme später, weil mein Zug Verspätung ___.',
          answer: 'hat',
          explanation: 'Nach „weil“ steht das konjugierte Verb am Ende.'
        },
        {
          sentence: 'Wenn ich zu Hause bin, ___ ich dich an. (anrufen)',
          answer: 'rufe',
          explanation: 'Der Nebensatz steht auf Position 1, also kommt danach sofort das Verb.'
        },
        {
          sentence: 'Ich hoffe, ___ die Wohnung noch frei ist. (Konnektor)',
          answer: 'dass',
          explanation: '„dass“ gibt eine Information oder einen Gedanken weiter.'
        },
        {
          sentence: 'Ich frage im Amt nach, ___ ich einen neuen Termin brauche. (Ja/Nein-Frage)',
          answer: 'ob',
          explanation: 'Ohne W-Wort steht in der indirekten Frage „ob“.'
        },
        {
          sentence: 'Kannst du mir sagen, ___ der Kurs beginnt? (Frage nach der Zeit)',
          answer: 'wann',
          explanation: 'Bei einer indirekten W-Frage bleibt das W-Wort stehen.'
        },
        {
          sentence: 'Sie sagt, dass sie die Unterlagen gestern geschickt ___.',
          answer: 'hat',
          explanation: 'Im Perfekt steht das Hilfsverb ganz am Ende.'
        },
        {
          sentence: 'Ich kann heute nicht kommen, weil ich noch arbeiten ___. (müssen)',
          answer: 'muss',
          explanation: 'Das Modalverb steht ganz am Ende, nach dem Infinitiv.'
        },
        {
          sentence: 'Ich gehe früh ins Bett, weil ich morgen früh ___. (aufstehen)',
          answer: 'aufstehe',
          explanation: 'Im Nebensatz bleibt das trennbare Verb ein Wort.'
        },
        {
          sentence: 'Ich komme später, ___ mein Zug hat Verspätung. (Hauptsatz-Konnektor)',
          answer: 'denn',
          explanation: 'Nach „denn“ bleibt die normale Wortstellung mit dem Verb auf Position 2.'
        },
        {
          sentence: 'Mein Zug hatte Verspätung, ___ kam ich später. (Folge)',
          answer: 'deshalb',
          explanation: '„deshalb“ steht auf Position 1, danach kommt sofort das Verb.'
        },
        {
          sentence: '___ ich müde war, habe ich den Antrag fertig geschrieben. (Gegensatz)',
          answer: 'Obwohl',
          explanation: '„obwohl“ nennt einen Gegensatz und schickt das Verb ans Ende.'
        },
        {
          sentence: 'Ich habe ihm geschrieben, ___ er den Termin nicht vergisst. (Ziel)',
          answer: 'damit',
          explanation: '„damit“ nennt ein Ziel und ist ein Nebensatz-Konnektor.'
        },
        {
          sentence: '___ ich in Deutschland ankam, sprach ich fast kein Deutsch. (einmal, Vergangenheit)',
          answer: 'Als',
          explanation: '„als“ steht für ein einmaliges Ereignis in der Vergangenheit.'
        },
        {
          sentence: 'Ich weiß nicht, ___ das Amt heute geschlossen ist. (Frage nach dem Grund)',
          answer: 'warum',
          explanation: 'Auch „warum“ ist ein W-Wort und bleibt im Nebensatz.'
        },
        {
          sentence: 'Sie hat gesagt, dass sie den Termin verschieben ___. (möchten)',
          answer: 'möchte',
          explanation: 'Im dass-Satz steht das Modalverb am Ende, nach dem Infinitiv.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Wenn ich Zeit habe, rufe ich an.', 'Wenn ich Zeit habe, ich rufe an.', 'Wenn habe ich Zeit, rufe ich an.'],
          correctIndex: 0,
          explanation: 'Im Nebensatz steht das Verb am Ende; danach beginnt der Hauptsatz mit dem Verb.'
        },
        {
          question: 'Welcher weil-Satz ist richtig?',
          options: ['..., weil ich habe keine Zeit.', '..., weil ich keine Zeit habe.', '..., weil habe ich keine Zeit.'],
          correctIndex: 1,
          explanation: '„weil“ schickt das konjugierte Verb ganz ans Ende.'
        },
        {
          question: 'Welcher Satz mit „denn“ ist richtig?',
          options: [
            'Ich komme später, denn mein Zug Verspätung hat.',
            'Ich komme später, denn mein Zug hat Verspätung.',
            'Ich komme später, denn hat mein Zug Verspätung.'
          ],
          correctIndex: 1,
          explanation: '„denn“ verbindet zwei Hauptsätze. Das Verb bleibt auf Position 2.'
        },
        {
          question: 'Welcher Satz mit „deshalb“ ist richtig?',
          options: [
            'Der Zug hatte Verspätung, deshalb ich kam später.',
            'Der Zug hatte Verspätung, deshalb kam ich später.',
            'Der Zug hatte Verspätung, deshalb ich später kam.'
          ],
          correctIndex: 1,
          explanation: '„deshalb“ steht auf Position 1, also kommt danach sofort das Verb.'
        },
        {
          question: 'Welcher Nebensatz im Perfekt ist richtig?',
          options: [
            '..., weil ich lange gearbeitet habe.',
            '..., weil ich habe lange gearbeitet.',
            '..., weil ich lange habe gearbeitet.'
          ],
          correctIndex: 0,
          explanation: 'Das Hilfsverb „habe“ steht ganz am Ende, nach dem Partizip.'
        },
        {
          question: 'Welcher Nebensatz mit Modalverb ist richtig?',
          options: [
            '..., weil ich morgen muss arbeiten.',
            '..., weil ich morgen arbeiten muss.',
            '..., weil muss ich morgen arbeiten.'
          ],
          correctIndex: 1,
          explanation: 'Das Modalverb steht ganz am Ende, nach dem Infinitiv.'
        },
        {
          question: 'Welcher Nebensatz mit einem trennbaren Verb ist richtig?',
          options: [
            '..., weil ich morgen früh auf stehe.',
            '..., weil ich morgen früh aufstehe.',
            '..., weil ich stehe morgen früh auf.'
          ],
          correctIndex: 1,
          explanation: 'Im Nebensatz bleibt das trennbare Verb zusammen.'
        },
        {
          question: 'Welches Wort passt? Ich weiß nicht, ___ das Amt heute offen ist.',
          options: ['ob', 'dass', 'wann'],
          correctIndex: 0,
          explanation: 'Man kann mit ja oder nein antworten, also „ob“.'
        },
        {
          question: 'Welches Wort passt? Kannst du mir sagen, ___ der Kurs beginnt?',
          options: ['ob', 'wann', 'dass'],
          correctIndex: 1,
          explanation: 'Die Frage ist „Wann beginnt der Kurs?“ — das W-Wort bleibt.'
        },
        {
          question: 'Welche indirekte Frage ist richtig?',
          options: [
            'Ich weiß nicht, wann beginnt der Kurs.',
            'Ich weiß nicht, wann der Kurs beginnt.',
            'Ich weiß nicht, wann der Kurs beginnen.'
          ],
          correctIndex: 1,
          explanation: 'In der indirekten Frage geht das Verb ans Ende.'
        },
        {
          question: 'Welcher Konnektor nennt einen Gegensatz?',
          options: ['damit', 'obwohl', 'weil', 'wenn'],
          correctIndex: 1,
          explanation: 'Obwohl ich müde war, habe ich weitergearbeitet.'
        },
        {
          question: 'Welcher Konnektor nennt ein Ziel?',
          options: ['damit', 'obwohl', 'ob'],
          correctIndex: 0,
          explanation: 'Ich schreibe ihm, damit er den Termin nicht vergisst.'
        },
        {
          question: 'Wo steht das Komma richtig?',
          options: [
            'Ich weiß nicht ob das Büro offen ist.',
            'Ich weiß nicht, ob das Büro offen ist.',
            'Ich weiß, nicht ob das Büro offen ist.'
          ],
          correctIndex: 1,
          explanation: 'Vor dem Nebensatz steht immer ein Komma.'
        },
        {
          question: 'Welcher Satz mit „dass“ ist richtig?',
          options: [
            'Ich glaube, dass der Brief ist wichtig.',
            'Ich glaube, dass der Brief wichtig ist.',
            'Ich glaube, dass ist der Brief wichtig.'
          ],
          correctIndex: 1,
          explanation: '„dass“ schickt „ist“ ans Ende des Nebensatzes.'
        },
        {
          question: 'Welcher Satz mit „als“ ist richtig?',
          options: [
            'Als ich in Deutschland ankam, sprach ich fast kein Deutsch.',
            'Als ich kam in Deutschland an, sprach ich fast kein Deutsch.',
            'Als ich in Deutschland ankam, ich sprach fast kein Deutsch.'
          ],
          correctIndex: 0,
          explanation: 'Im als-Satz steht das Verb am Ende; danach beginnt der Hauptsatz mit dem Verb.'
        },
        {
          question: 'Wie viele Verben am Satzende hat dieser Satz? Ich frage nach, ob wir Zeit haben, weil der Termin morgen ist.',
          options: ['eins', 'zwei', 'drei'],
          correctIndex: 1,
          explanation: 'Zwei Nebensätze, zwei Verben am Ende: haben und ist.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du glaubst, der Brief ist wichtig. (mit „dass“)',
          correctAnswer: 'Ich glaube, dass der Brief wichtig ist.',
          explanation: '„dass“ schickt „ist“ ans Ende.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / keine Zeit / haben.',
          correctAnswer: 'weil ich keine Zeit habe',
          explanation: 'Das konjugierte Verb „habe“ steht ganz am Ende.'
        },
        {
          prompt: 'Sag mit dem Nebensatz vorne: Ich rufe an, wenn ich zu Hause bin.',
          correctAnswer: 'Wenn ich zu Hause bin, rufe ich an.',
          explanation: 'Der Nebensatz ist Position 1, deshalb folgt sofort das Verb „rufe“.'
        },
        {
          prompt: 'Bau die indirekte Frage: Ist das Büro heute offen? (Ich weiß nicht, ...)',
          correctAnswer: 'Ich weiß nicht, ob das Büro heute offen ist.',
          explanation: 'Ja/Nein-Frage → „ob“, und das Verb geht ans Ende.'
        },
        {
          prompt: 'Bau die indirekte Frage: Wann beginnt der Kurs? (Kannst du mir sagen, ...)',
          correctAnswer: 'Kannst du mir sagen, wann der Kurs beginnt?',
          explanation: 'Das W-Wort bleibt, das Verb geht ans Ende.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“ im Perfekt: ich / gestern lange / arbeiten.',
          correctAnswer: 'weil ich gestern lange gearbeitet habe',
          explanation: 'Im Perfekt steht das Hilfsverb ganz hinten.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“ und Modalverb: ich / morgen / arbeiten / müssen.',
          correctAnswer: 'weil ich morgen arbeiten muss',
          explanation: 'Das Modalverb steht ganz am Ende, nach dem Infinitiv.'
        },
        {
          prompt: 'Sag den gleichen Inhalt mit „denn“: Ich komme später, weil mein Zug Verspätung hat.',
          correctAnswer: 'Ich komme später, denn mein Zug hat Verspätung.',
          explanation: 'Nach „denn“ bleibt das Verb auf Position 2.'
        },
        {
          prompt: 'Bau den Satz mit „obwohl“ vorne: ich war müde / ich habe den Antrag fertig geschrieben.',
          correctAnswer: 'Obwohl ich müde war, habe ich den Antrag fertig geschrieben.',
          explanation: 'obwohl-Satz auf Position 1, danach kommt das Verb „habe“.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb nach weil/dass/wenn/ob', back: 'Ganz am Ende des Nebensatzes.' },
      { front: 'Wort für die indirekte Ja/Nein-Frage', back: 'ob' },
      { front: 'Nebensatz am Satzanfang', back: 'Er ist Position 1 — danach kommt sofort das Verb des Hauptsatzes.' },
      { front: 'weil oder denn?', back: 'weil = Verb ans Ende. denn = Verb bleibt auf Position 2.' },
      { front: 'deshalb', back: 'Steht auf Position 1: ..., deshalb kam ich später.' },
      { front: 'Perfekt im Nebensatz', back: '..., weil ich lange gearbeitet habe. — Hilfsverb ganz hinten.' },
      { front: 'Modalverb im Nebensatz', back: '..., weil ich arbeiten muss. — Modalverb ganz hinten.' },
      { front: 'Trennbares Verb im Nebensatz', back: 'Es bleibt zusammen: ..., weil ich früh aufstehe.' },
      { front: 'Indirekte W-Frage', back: 'Das W-Wort bleibt: Ich weiß nicht, wann der Kurs beginnt.' },
      { front: 'Komma', back: 'Zwischen Hauptsatz und Nebensatz steht immer ein Komma.' },
      { front: 'Neu auf B1', back: 'obwohl (Gegensatz), damit (Ziel), als, nachdem, bevor, während' },
      { front: 'dass weglassen', back: 'Nach glauben und denken möglich: Ich glaube, der Brief ist wichtig.' }
    ],
    relatedTopics: [
      'b1-als-vs-wenn',
      'b1-indirect-questions-review',
      'b1-obwohl-damit-sodass',
      'b1-connector-effects',
      'b1-subordinate-modal-perfect-order'
    ]
  }),
  createB1Topic({
    id: 'b1-a2-adjectives-prepositions-bridge',
    category: 'A2 Review',
    title: 'Adjektive, Wechselpräpositionen und Verben mit Präposition',
    shortDescription: 'Drei Systeme aus A2, die in B1-Texten viel wichtiger werden.',
    whyItMatters: 'In einem B1-Satz kommen oft alle drei zusammen. Das heißt: Adjektivendungen, Ort oder Richtung und ein Verb mit fester Präposition.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['a2-adjective-endings-cases-intro', 'a2-two-way-prepositions-depth', 'a2-verbs-with-prepositions'],
    tags: ['a2 review', 'adjectives', 'prepositions', 'verb patterns', 'wechselpräpositionen', 'da-wo'],
    lesson: {
      overview: 'Bevor die B1-Grammatik schwerer wird, verbinden wir drei Systeme aus A2. Das sind die Adjektivendungen, die Wechselpräpositionen und die Verben mit fester Präposition.',
      coreRule: 'Das Adjektiv passt sich dem Nomen an. Die Wechselpräposition wählt den Fall nach Ort oder Richtung. Verb + Präposition lernst du als festen Ausdruck.',
      detailedExplanation: [
        'In formellen E-Mails siehst du die Adjektivendungen überall: den neuen Vertrag, mit der zuständigen Mitarbeiterin.',
        'Ein Adjektiv vor einem Nomen bekommt immer eine Endung. Nach dem Verb bleibt es ohne Endung: Der Vertrag ist neu.',
        'Nach der, die und das gibt es nur zwei Endungen: -e oder -en.',
        'Im Nominativ Singular steht -e: der neue Vertrag, die neue Karte, das neue Formular.',
        'Im Akkusativ bleiben die und das gleich: die neue Karte, das neue Formular. Nur der wird zu den: den neuen Vertrag.',
        'Im Dativ und im Plural endet das Adjektiv nach der, die, das immer auf -en: dem neuen Vertrag, mit den neuen Verträgen.',
        'Nach ein, eine, kein und mein trägt das Adjektiv das Signal: ein neuer Vertrag, eine neue Karte, ein neues Formular.',
        'Im Akkusativ heißt es dann einen neuen Vertrag, eine neue Karte, ein neues Formular.',
        'Kurz gesagt: Im Dativ endet das Adjektiv fast immer auf -en. Das ist die schnellste Regel im ganzen System.',
        'Die Wechselpräpositionen brauchst du weiter für Wohnungen, Büros und dafür, wo etwas liegt oder wohin du etwas legst.',
        'Neun Präpositionen sind Wechselpräpositionen: in, an, auf, über, unter, vor, hinter, neben und zwischen.',
        'Wohin? ist eine Richtung und steht im Akkusativ. Wo? ist ein Ort und steht im Dativ.',
        'Das Verb hilft dir: legen, stellen, setzen und hängen zeigen eine Richtung. Sie stehen mit dem Akkusativ.',
        'Die Partner-Verben zeigen den Ort: liegen, stehen, sitzen und hängen. Sie stehen mit dem Dativ.',
        'Feste Ausdrücke sind auf B1 sehr wichtig: warten auf, sprechen mit/über, sich kümmern um und sich freuen auf/über.',
        'Die Präposition bestimmt den Fall — auch dann, wenn das Verb in deiner Sprache anders funktioniert.',
        'Lerne solche Ausdrücke immer als ganze Einheit: warten auf + Akkusativ, teilnehmen an + Dativ, Angst haben vor + Dativ.',
        'Auf B1 kommen dazu die Formen mit da(r)- und wo(r)-. Sie bauen genau auf diesen festen Präpositionen auf.',
        'da(r)- ersetzt eine Sache: Ich warte darauf. Bei einer Person nimmt man die Präposition + Pronomen: Ich warte auf ihn.',
        'wo(r)- fragt nach einer Sache: Worauf wartest du? Bei einer Person fragt man: Auf wen wartest du?'
      ],
      structurePatterns: [
        'den neuen Antrag / mit dem neuen Antrag',
        'in die Mappe legen (Richtung) / in der Mappe liegen (Ort)',
        'warten auf + Akkusativ',
        'sich kümmern um + Akkusativ',
        'der/die/das + Adjektiv + -e (Nominativ Singular)',
        'ein neuer Vertrag / eine neue Karte / ein neues Formular',
        'Dativ: dem/der/den + Adjektiv + -en',
        'teilnehmen an + Dativ / sich interessieren für + Akkusativ',
        'Ich warte darauf. — Worauf wartest du?'
      ],
      memoryTips: [
        'Lerne ganze Ausdrücke, nicht einzelne Wörter: den neuen Vertrag, mit dem neuen Vertrag.',
        'Lerne bei Verb + Präposition sofort den Fall mit.',
        'Im Dativ endet das Adjektiv fast immer auf -en. Damit liegst du sehr oft richtig.',
        'legen, stellen, setzen, hängen → Akkusativ. liegen, stehen, sitzen, hängen → Dativ.',
        'da(r)- steht für eine Sache, die Präposition + Pronomen steht für eine Person.',
        'Nach dem Verb hat das Adjektiv nie eine Endung: Der Vertrag ist neu.'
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
        },
        {
          mistake: 'Das ist ein neu Vertrag.',
          whyWrong: 'Nach „ein“ trägt das Adjektiv das Signal für Genus und Fall.',
          correctForm: 'Das ist ein neuer Vertrag.'
        },
        {
          mistake: 'Ich interessiere mich über den neuen Kurs.',
          whyWrong: 'sich interessieren steht immer mit „für“.',
          correctForm: 'Ich interessiere mich für den neuen Kurs.'
        },
        {
          mistake: 'Ich nehme an den Kurs teil.',
          whyWrong: 'teilnehmen an steht mit dem Dativ.',
          correctForm: 'Ich nehme an dem Kurs teil.'
        },
        {
          mistake: 'Ich stelle die Tasche auf dem Boden.',
          whyWrong: 'stellen zeigt eine Richtung. Die Frage ist Wohin? Also Akkusativ.',
          correctForm: 'Ich stelle die Tasche auf den Boden.'
        },
        {
          mistake: 'Die Tasche steht auf den Boden.',
          whyWrong: 'stehen zeigt einen Ort. Die Frage ist Wo? Also Dativ.',
          correctForm: 'Die Tasche steht auf dem Boden.'
        },
        {
          mistake: 'Ich freue mich auf es.',
          whyWrong: 'Für eine Sache nimmt man da(r)-, nicht die Präposition mit „es“.',
          correctForm: 'Ich freue mich darauf.'
        },
        {
          mistake: 'Ich habe Angst vor den Prüfung.',
          whyWrong: 'Angst haben vor steht mit dem Dativ.',
          correctForm: 'Ich habe Angst vor der Prüfung.'
        }
      ],
      examples: [
        { german: 'Ich warte auf den neuen Bescheid.', english: 'warten auf + Akkusativ — deshalb „den neuen“.', breakdown: 'Akkusativ nach „auf“; Adjektiv auf -en.' },
        { german: 'Der Bescheid liegt in der blauen Mappe.', english: 'Wo? Das ist ein Ort — also Dativ.', breakdown: 'in + Dativ (Ort).' },
        { german: 'Ich lege den Brief in die blaue Mappe.', english: 'Wohin? Das ist eine Richtung — also Akkusativ.', breakdown: 'in + Akkusativ (Richtung).' },
        { german: 'Wir sprechen mit der zuständigen Mitarbeiterin.', english: '„mit“ verlangt den Dativ, deshalb „der zuständigen“.', breakdown: 'mit + Dativ; Adjektiv auf -en.' },
        { german: 'Sie kümmert sich um den kaputten Wasserhahn.', english: 'sich kümmern um + Akkusativ.', breakdown: 'um + Akkusativ.' },
        { german: 'Ich freue mich auf den ersten Arbeitstag.', english: 'sich freuen auf + Akkusativ — für etwas in der Zukunft.', breakdown: 'auf + Akkusativ.' },
        { german: 'Das ist ein neuer Vertrag.', english: 'Nach „ein“ trägt das Adjektiv das Signal: -er für maskulin.', breakdown: 'ein neuer = Nominativ maskulin.' },
        { german: 'Ich habe gestern eine neue Karte bekommen.', english: 'Nach „eine“ endet das Adjektiv auf -e.', breakdown: 'eine neue = Akkusativ feminin.' },
        { german: 'Wir brauchen dafür ein neues Formular.', english: 'Im Neutrum endet das Adjektiv nach „ein“ auf -es.', breakdown: 'ein neues = Akkusativ neutrum.' },
        { german: 'Der neue Vertrag liegt schon im Büro.', english: 'Nach „der“ im Nominativ endet das Adjektiv auf -e.', breakdown: 'der neue = Nominativ; im = in dem (Ort).' },
        { german: 'Ich habe den neuen Vertrag heute unterschrieben.', english: 'Im Akkusativ maskulin heißt es „den neuen“.', breakdown: 'den neuen = Akkusativ.' },
        { german: 'Ich fahre morgen mit meinen neuen Kollegen zum Kunden.', english: 'Im Dativ Plural endet das Adjektiv auf -en.', breakdown: 'meinen neuen Kollegen = Dativ Plural.' },
        { german: 'Ich stelle die Tasche auf den Boden.', english: 'stellen zeigt eine Richtung: Wohin? Also Akkusativ.', breakdown: 'auf + Akkusativ.' },
        { german: 'Die Tasche steht schon auf dem Boden.', english: 'stehen zeigt einen Ort: Wo? Also Dativ.', breakdown: 'auf + Dativ.' },
        { german: 'Ich interessiere mich für den neuen Kurs.', english: 'sich interessieren steht immer mit für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Ich nehme jeden Montag an dem Kurs teil.', english: 'teilnehmen an steht mit dem Dativ.', breakdown: 'an + Dativ; kurz auch: am Kurs.' },
        { german: 'Ich habe ein bisschen Angst vor der Prüfung.', english: 'Angst haben vor steht mit dem Dativ.', breakdown: 'vor + Dativ.' },
        { german: 'Ich warte schon lange darauf.', english: 'da(r)- ersetzt die Sache nach der Präposition.', breakdown: 'darauf = auf + die Sache.' },
        { german: 'Worauf wartest du eigentlich?', english: 'wo(r)- fragt nach einer Sache.', breakdown: 'Worauf = auf + was.' },
        { german: 'Auf wen wartest du?', english: 'Bei einer Person nimmt man die Präposition + Fragewort.', breakdown: 'auf wen = Akkusativ, Person.' }
      ],
      comparisons: [
        {
          concept: 'Drei Systeme in einem Satz',
          explanation: 'Ein B1-Satz kann Adjektivendung, Präpositionsfall und festes Verb mit Präposition gleichzeitig enthalten.'
        },
        {
          concept: 'der neue oder ein neuer?',
          explanation: 'Nach der, die, das ist der Artikel schon klar, deshalb reicht -e oder -en. Nach ein, eine trägt das Adjektiv das Signal: ein neuer, eine neue, ein neues.'
        },
        {
          concept: 'legen oder liegen?',
          explanation: 'legen, stellen, setzen und hängen zeigen eine Bewegung → Akkusativ. liegen, stehen, sitzen und hängen zeigen eine Position → Dativ.'
        },
        {
          concept: 'darauf oder auf ihn?',
          explanation: 'Für eine Sache nimmt man da(r)-: Ich warte darauf. Für eine Person nimmt man die Präposition + Pronomen: Ich warte auf ihn.'
        }
      ],
      quickSummary: [
        'Die Adjektivendung hängt von Artikel, Fall, Genus und Numerus ab.',
        'Wechselpräpositionen: Dativ beim Ort, Akkusativ bei der Richtung.',
        'Verb + Präposition lernst du immer mit dem Fall.',
        'Diese A2-Systeme tragen viele B1-Strukturen.',
        'Nach der, die, das gibt es nur -e oder -en.',
        'Nach ein, eine, kein, mein: -er, -e oder -es im Nominativ.',
        'Im Dativ endet das Adjektiv fast immer auf -en.',
        'legen/stellen/setzen → Akkusativ. liegen/stehen/sitzen → Dativ.',
        'da(r)- für Sachen, Präposition + Pronomen für Personen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welcher Fall steht nach „warten auf“?',
          answer: 'Akkusativ',
          explanation: 'Beispiel: Ich warte auf den Bus.'
        },
        {
          question: 'Wann hat ein Adjektiv keine Endung?',
          answer: 'Wenn es nach dem Verb steht: Der Vertrag ist neu.',
          explanation: 'Vor einem Nomen bekommt es immer eine Endung.'
        },
        {
          question: 'Welche zwei Endungen gibt es nach der, die und das?',
          answer: 'Nur -e oder -en.',
          explanation: 'der neue Vertrag (Nominativ) — den neuen Vertrag (Akkusativ).'
        },
        {
          question: 'Wie heißt es im Nominativ: ein ___ Vertrag? (neu)',
          answer: 'ein neuer Vertrag',
          explanation: 'Nach „ein“ trägt das Adjektiv das Signal für maskulin: -er.'
        },
        {
          question: 'Wie heißt es im Nominativ: ein ___ Formular? (neu)',
          answer: 'ein neues Formular',
          explanation: 'Im Neutrum endet das Adjektiv nach „ein“ auf -es.'
        },
        {
          question: 'Welche Adjektivendung steht fast immer im Dativ?',
          answer: '-en',
          explanation: 'mit dem neuen Vertrag, mit der neuen Karte, mit den neuen Kollegen.'
        },
        {
          question: 'Wie viele Wechselpräpositionen gibt es?',
          answer: 'Neun: in, an, auf, über, unter, vor, hinter, neben, zwischen.',
          explanation: 'Sie können mit dem Akkusativ oder mit dem Dativ stehen.'
        },
        {
          question: 'Welche vier Verben zeigen eine Richtung?',
          answer: 'legen, stellen, setzen und hängen — alle mit Akkusativ.',
          explanation: 'Ich lege den Brief in die Mappe.'
        },
        {
          question: 'Welche vier Verben zeigen einen Ort?',
          answer: 'liegen, stehen, sitzen und hängen — alle mit Dativ.',
          explanation: 'Der Brief liegt in der Mappe.'
        },
        {
          question: 'Welcher Fall steht nach „teilnehmen an“?',
          answer: 'Dativ',
          explanation: 'Ich nehme an dem Kurs teil. Kurz: am Kurs.'
        },
        {
          question: 'Wie sagst du kurz: Ich warte auf die Antwort?',
          answer: 'Ich warte darauf.',
          explanation: 'da(r)- ersetzt die Sache nach der Präposition.'
        },
        {
          question: 'Wie fragst du nach einer Person: Ich warte auf meinen Kollegen?',
          answer: 'Auf wen wartest du?',
          explanation: 'Bei Sachen fragt man dagegen mit wo(r)-: Worauf wartest du?'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich spreche mit dem ___ Mitarbeiter. (zuständig)',
          answer: 'zuständigen',
          explanation: 'Nach „dem“ im Dativ endet das Adjektiv auf -en.'
        },
        {
          sentence: 'Das ist ein ___ Vertrag. (neu — Nominativ maskulin)',
          answer: 'neuer',
          explanation: 'Nach „ein“ trägt das Adjektiv das Signal: -er.'
        },
        {
          sentence: 'Ich habe gestern eine ___ Karte bekommen. (neu)',
          answer: 'neue',
          explanation: 'Nach „eine“ endet das Adjektiv auf -e.'
        },
        {
          sentence: 'Wir brauchen dafür ein ___ Formular. (neu)',
          answer: 'neues',
          explanation: 'Im Neutrum endet das Adjektiv nach „ein“ auf -es.'
        },
        {
          sentence: 'Ich habe den ___ Vertrag schon unterschrieben. (neu)',
          answer: 'neuen',
          explanation: 'Im Akkusativ maskulin heißt es „den neuen“.'
        },
        {
          sentence: 'Der ___ Vertrag liegt im Büro. (neu — Nominativ)',
          answer: 'neue',
          explanation: 'Nach „der“ im Nominativ endet das Adjektiv auf -e.'
        },
        {
          sentence: 'Ich fahre morgen mit meinen ___ Kollegen zum Kunden. (neu)',
          answer: 'neuen',
          explanation: 'Im Dativ Plural endet das Adjektiv auf -en.'
        },
        {
          sentence: 'Ich stelle die Tasche auf ___ Boden. (der Boden — Wohin?)',
          answer: 'den',
          explanation: 'stellen zeigt eine Richtung, also Akkusativ.'
        },
        {
          sentence: 'Die Tasche steht schon auf ___ Boden. (der Boden — Wo?)',
          answer: 'dem',
          explanation: 'stehen zeigt einen Ort, also Dativ.'
        },
        {
          sentence: 'Ich warte seit einer Woche auf ___ Bescheid. (der Bescheid)',
          answer: 'den',
          explanation: 'warten auf steht mit dem Akkusativ.'
        },
        {
          sentence: 'Ich interessiere mich sehr ___ diesen Kurs. (Präposition)',
          answer: 'für',
          explanation: 'sich interessieren für + Akkusativ.'
        },
        {
          sentence: 'Ich nehme jeden Montag ___ dem Kurs teil. (Präposition)',
          answer: 'an',
          explanation: 'teilnehmen an + Dativ. Kurz sagt man auch: am Kurs.'
        },
        {
          sentence: 'Ich habe ein bisschen Angst ___ der Prüfung. (Präposition)',
          answer: 'vor',
          explanation: 'Angst haben vor + Dativ.'
        },
        {
          sentence: 'Ich kümmere mich ___ den kaputten Wasserhahn. (Präposition)',
          answer: 'um',
          explanation: 'sich kümmern um + Akkusativ.'
        },
        {
          sentence: 'Ich freue mich schon ___ das Wochenende. (Präposition, Zukunft)',
          answer: 'auf',
          explanation: 'sich freuen auf + Akkusativ für die Zukunft; über + Akkusativ für jetzt.'
        },
        {
          sentence: 'Ich warte schon lange ___. (auf die Antwort — kurze Form mit da(r)-)',
          answer: 'darauf',
          explanation: 'da(r)- ersetzt eine Sache nach der Präposition.'
        },
        {
          sentence: '___ wartest du? (auf die Antwort — Frage nach einer Sache)',
          answer: 'Worauf',
          explanation: 'wo(r)- fragt nach einer Sache, nicht nach einer Person.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Ausdruck zeigt eine Richtung?',
          options: ['in der Mappe', 'in die Mappe', 'mit der Mappe'],
          correctIndex: 1,
          explanation: '„in die Mappe“ = wohin? Das ist eine Richtung, also Akkusativ.'
        },
        {
          question: 'Welche Endung ist richtig? Das ist ein ___ Vertrag.',
          options: ['neu', 'neuer', 'neue'],
          correctIndex: 1,
          explanation: 'Nach „ein“ trägt das Adjektiv das Signal für maskulin: -er.'
        },
        {
          question: 'Welche Endung ist richtig? Ich habe den ___ Vertrag unterschrieben.',
          options: ['neue', 'neuen', 'neuer'],
          correctIndex: 1,
          explanation: 'Im Akkusativ maskulin heißt es „den neuen“.'
        },
        {
          question: 'Welche Endung ist richtig? Wir brauchen ein ___ Formular.',
          options: ['neues', 'neue', 'neuen'],
          correctIndex: 0,
          explanation: 'Im Neutrum endet das Adjektiv nach „ein“ auf -es.'
        },
        {
          question: 'Welche Form ist im Dativ richtig?',
          options: ['mit dem neuen Vertrag', 'mit dem neue Vertrag', 'mit den neuen Vertrag'],
          correctIndex: 0,
          explanation: 'Nach „mit“ steht der Dativ, und das Adjektiv endet auf -en.'
        },
        {
          question: 'Wann hat das Adjektiv keine Endung?',
          options: ['vor dem Nomen', 'nach dem Verb', 'immer im Dativ'],
          correctIndex: 1,
          explanation: 'Der Vertrag ist neu. Aber: der neue Vertrag.'
        },
        {
          question: 'Welches Verb steht mit dem Akkusativ (Richtung)?',
          options: ['liegen', 'stehen', 'legen', 'sitzen'],
          correctIndex: 2,
          explanation: 'legen zeigt eine Bewegung: Ich lege den Brief in die Mappe.'
        },
        {
          question: 'Welches Verb steht mit dem Dativ (Ort)?',
          options: ['stellen', 'setzen', 'stehen', 'legen'],
          correctIndex: 2,
          explanation: 'stehen zeigt eine Position: Die Tasche steht auf dem Boden.'
        },
        {
          question: 'Welcher Satz mit „stellen“ ist richtig?',
          options: [
            'Ich stelle die Tasche auf dem Boden.',
            'Ich stelle die Tasche auf den Boden.',
            'Ich stelle die Tasche auf der Boden.'
          ],
          correctIndex: 1,
          explanation: 'stellen zeigt eine Richtung: Wohin? Also Akkusativ.'
        },
        {
          question: 'Welche Präposition passt? Ich interessiere mich ___ den Kurs.',
          options: ['für', 'auf', 'über'],
          correctIndex: 0,
          explanation: 'sich interessieren für + Akkusativ.'
        },
        {
          question: 'Welche Präposition passt? Ich nehme ___ dem Kurs teil.',
          options: ['an', 'auf', 'in'],
          correctIndex: 0,
          explanation: 'teilnehmen an + Dativ.'
        },
        {
          question: 'Welche Präposition passt? Ich habe Angst ___ der Prüfung.',
          options: ['vor', 'für', 'über'],
          correctIndex: 0,
          explanation: 'Angst haben vor + Dativ.'
        },
        {
          question: 'Welcher Fall steht nach „teilnehmen an“?',
          options: ['Nominativ', 'Akkusativ', 'Dativ'],
          correctIndex: 2,
          explanation: 'Ich nehme an dem Kurs teil.'
        },
        {
          question: 'Wie sagt man es kurz? Ich warte auf die Antwort.',
          options: ['Ich warte darauf.', 'Ich warte auf es.', 'Ich warte es.'],
          correctIndex: 0,
          explanation: 'Für eine Sache nimmt man da(r)-: auf + Sache = darauf.'
        },
        {
          question: 'Du wartest auf eine Antwort. Wie fragst du danach?',
          options: ['Worauf wartest du?', 'Auf wen wartest du?', 'Was wartest du?'],
          correctIndex: 0,
          explanation: 'wo(r)- fragt nach einer Sache.'
        },
        {
          question: 'Du wartest auf deinen Kollegen. Wie fragst du nach der Person?',
          options: ['Worauf wartest du?', 'Auf wen wartest du?', 'Auf wem wartest du?'],
          correctIndex: 1,
          explanation: 'Bei Personen nimmt man die Präposition + Fragewort. warten auf + Akkusativ → auf wen.'
        },
        {
          question: 'Welche Endung passt? Ich fahre mit meinen ___ Kollegen. (neu)',
          options: ['neue', 'neuen', 'neuer'],
          correctIndex: 1,
          explanation: 'Im Dativ Plural endet das Adjektiv auf -en.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du wartest auf den neuen Vertrag.',
          correctAnswer: 'Ich warte auf den neuen Vertrag.',
          explanation: 'warten auf + Akkusativ: den neuen Vertrag.'
        },
        {
          prompt: 'Sag: Du sprichst mit der zuständigen Mitarbeiterin.',
          correctAnswer: 'Ich spreche mit der zuständigen Mitarbeiterin.',
          explanation: 'mit + Dativ; das Adjektiv endet auf -en.'
        },
        {
          prompt: 'Wohin? Bau den Satz: ich / stellen / die Tasche / auf / der Boden.',
          correctAnswer: 'Ich stelle die Tasche auf den Boden.',
          explanation: 'stellen zeigt eine Richtung, also Akkusativ: auf den Boden.'
        },
        {
          prompt: 'Wo? Bau den Satz: die Tasche / stehen / auf / der Boden.',
          correctAnswer: 'Die Tasche steht auf dem Boden.',
          explanation: 'stehen zeigt einen Ort, also Dativ: auf dem Boden.'
        },
        {
          prompt: 'Sag: Du interessierst dich für den neuen Kurs.',
          correctAnswer: 'Ich interessiere mich für den neuen Kurs.',
          explanation: 'sich interessieren für + Akkusativ.'
        },
        {
          prompt: 'Sag: Du nimmst jeden Montag an dem Kurs teil.',
          correctAnswer: 'Ich nehme jeden Montag an dem Kurs teil.',
          explanation: 'teilnehmen ist trennbar: „teil“ steht am Ende. an + Dativ.'
        },
        {
          prompt: 'Sag es kurz mit „darauf“: Ich warte auf die Antwort.',
          correctAnswer: 'Ich warte darauf.',
          explanation: 'da(r)- ersetzt die Sache nach der Präposition.'
        },
        {
          prompt: 'Sag: Du kümmerst dich um den kaputten Wasserhahn.',
          correctAnswer: 'Ich kümmere mich um den kaputten Wasserhahn.',
          explanation: 'sich kümmern um + Akkusativ; das Adjektiv endet auf -en.'
        },
        {
          prompt: 'Sag: Du legst den Brief in die blaue Mappe.',
          correctAnswer: 'Ich lege den Brief in die blaue Mappe.',
          explanation: 'legen zeigt eine Richtung: in + Akkusativ.'
        }
      ]
    },
    reviewCards: [
      { front: 'Ort oder Richtung?', back: 'in der Mappe (Ort) / in die Mappe (Richtung)' },
      { front: 'warten + Präposition', back: 'warten auf + Akkusativ' },
      { front: 'Adjektiv ohne Endung', back: 'Nach dem Verb: Der Vertrag ist neu.' },
      { front: 'Nach der/die/das', back: 'Nur -e oder -en: der neue Vertrag, den neuen Vertrag.' },
      { front: 'Nach ein/eine (Nominativ)', back: 'ein neuer Vertrag, eine neue Karte, ein neues Formular' },
      { front: 'Adjektiv im Dativ', back: 'Fast immer -en: mit dem neuen Vertrag, mit den neuen Kollegen.' },
      { front: 'Die neun Wechselpräpositionen', back: 'in, an, auf, über, unter, vor, hinter, neben, zwischen' },
      { front: 'Richtungs-Verben', back: 'legen, stellen, setzen, hängen → Akkusativ' },
      { front: 'Orts-Verben', back: 'liegen, stehen, sitzen, hängen → Dativ' },
      { front: 'Feste Verben mit Dativ', back: 'teilnehmen an, Angst haben vor, gehören zu, sprechen mit' },
      { front: 'Feste Verben mit Akkusativ', back: 'warten auf, sich freuen auf/über, sich kümmern um, sich interessieren für' },
      { front: 'da(r)- und wo(r)-', back: 'Sache: Ich warte darauf. / Worauf wartest du? Person: auf ihn / Auf wen?' }
    ],
    relatedTopics: [
      'b1-da-wo-compounds',
      'b1-adjective-endings-all-patterns',
      'b1-verbs-with-prepositions-depth',
      'b1-adjective-preposition-patterns',
      'b1-reflexive-verbs-with-prepositions'
    ]
  }),
  createB1Topic({
    id: 'b1-perfekt-vs-praeteritum',
    category: 'Past Tenses',
    title: 'Perfekt oder Präteritum?',
    shortDescription: 'Die richtige Vergangenheit für das Gespräch, für Texte und für die häufigsten Verben.',
    whyItMatters: 'Auf B1 sprichst du, schreibst E-Mails, machst Berichte und erzählst Geschichten. Jede Textsorte hat ihre eigene Gewohnheit.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b1-a2-past-tense-bridge'],
    tags: ['past tense', 'perfekt', 'präteritum', 'register', 'textsorte'],
    lesson: {
      overview: 'Perfekt und Präteritum sprechen beide über die Vergangenheit. Aber man benutzt sie nicht in jeder Situation gleich.',
      coreRule: 'Nimm das Perfekt für die meisten Handlungen im Gespräch. Nimm das Präteritum in geschriebenen Texten und bei sehr häufigen Verben wie sein, haben und den Modalverben.',
      detailedExplanation: [
        'Im Alltag klingt „Ich habe angerufen“ für die meisten Menschen natürlicher als „Ich rief an“.',
        'sein, haben und die Modalverben stehen auch beim Sprechen oft im Präteritum: war, hatte, musste, konnte.',
        'In Berichten, Geschichten und offiziellen Texten steht öfter das Präteritum.',
        'In einer formellen E-Mail darfst du beides mischen: Ich war krank und habe den Termin deshalb verpasst.',
        'Die Bedeutung ist oft gleich. Was sich ändert, ist der Ton und die Textsorte.',
        'Denk also nicht an richtig oder falsch. Denk an die Frage: Spreche ich, oder schreibe ich einen Text?',
        'Diese Verben stehen fast immer im Präteritum: sein (war), haben (hatte), werden (wurde) und die Modalverben.',
        'Auch wissen und geben in „es gab“ hört man sehr oft im Präteritum: Ich wusste das nicht. Es gab ein Problem.',
        'Alle anderen Verben nimmst du im Gespräch im Perfekt: Ich habe gearbeitet, ich bin gefahren, ich habe angerufen.',
        'Beim Erzählen im Gespräch beginnt man oft mit dem Perfekt und geht dann ins Präteritum: Ich bin zum Amt gefahren. Dort war eine lange Schlange, und ich musste warten.',
        'In einer Beschwerde oder einem Bericht ist das Präteritum sehr üblich: Der Kunde meldete den Schaden am Montag.',
        'In einer normalen E-Mail an eine Firma nimmt man meistens das Perfekt und mischt war, hatte und musste dazu.',
        'In einer Zeitung, in einem Roman oder in einem Märchen steht fast durchgehend das Präteritum.',
        'Achtung: Im Süden von Deutschland und in Österreich hört man das Präteritum im Gespräch noch seltener. Auch dort sagt man aber war, hatte und musste.',
        'Das Präteritum ist kürzer. Deshalb passt es gut in einen Text mit vielen Sätzen hintereinander.',
        'Das Perfekt braucht zwei Teile. Deshalb wirkt es im Gespräch lebendiger und weniger wie ein Buch.',
        'Für die B1-Prüfung gilt: Sprich mit dem Perfekt. Schreib eine Geschichte mit dem Präteritum. Beides ist erlaubt, wenn es zur Aufgabe passt.'
      ],
      structurePatterns: [
        'Gespräch: Ich habe den Termin abgesagt.',
        'Häufiges Verb im Gespräch: Ich war krank.',
        'Geschriebener Text: Der Zug kam um 9:40 Uhr an.',
        'Gemischt: Ich hatte keine Zeit und habe später angerufen.',
        'Erzählen im Gespräch: Perfekt für die Handlung + Präteritum für war, hatte, musste',
        'Bericht: Subjekt + Präteritum + Rest, mehrere Sätze hintereinander',
        'Formelle E-Mail: Ich war krank und habe den Termin abgesagt.',
        'Immer Präteritum: war, hatte, wurde, musste, konnte, wollte, wusste, es gab'
      ],
      memoryTips: [
        'Sprich mit dem Perfekt — aber halte war, hatte und musste immer bereit.',
        'Schreib Geschichten mit mehr Präteritum.',
        'Frag dich zuerst: Spreche ich, oder schreibe ich einen Text?',
        'Die kurze Liste fürs Gespräch: war, hatte, wurde, musste, konnte, wollte, wusste, es gab.',
        'Ein Märchen oder ein Zeitungstext steht fast immer im Präteritum.',
        'Mischen ist kein Fehler. Es ist sogar sehr normal.'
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
        },
        {
          mistake: 'Ich bin gestern krank gewesen und habe keine Zeit gehabt.',
          whyWrong: 'Bei sein und haben klingt das Perfekt im Gespräch schwer und ungewohnt.',
          correctForm: 'Ich war gestern krank und hatte keine Zeit.'
        },
        {
          mistake: 'Es hat gestern ein Problem gegeben.',
          whyWrong: '„es gab“ ist die übliche Form — auch im Gespräch.',
          correctForm: 'Es gab gestern ein Problem.'
        },
        {
          mistake: 'Ich habe das leider nicht gewusst.',
          whyWrong: 'Das ist nicht falsch, aber „wusste“ ist viel häufiger.',
          correctForm: 'Ich wusste das leider nicht.'
        },
        {
          mistake: 'In einem Märchen jede Handlung ins Perfekt setzen.',
          whyWrong: 'Erzählende Texte laufen fast durchgehend im Präteritum.',
          correctForm: 'Der Junge ging in den Wald und fand ein kleines Haus.'
        },
        {
          mistake: 'Perfekt und Präteritum nie mischen.',
          whyWrong: 'Eine natürliche Erzählung mischt beide Formen ständig.',
          correctForm: 'Ich bin zum Amt gefahren, aber dort war schon geschlossen.'
        },
        {
          mistake: 'Der Antrag ist am Montag eingegangen und ist geprüft worden.',
          whyWrong: 'In einem offiziellen Bericht wirkt das Präteritum klarer und kürzer.',
          correctForm: 'Der Antrag ging am Montag ein und wurde geprüft.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern bei der Krankenkasse angerufen.', english: 'Eine Handlung im Gespräch — das Perfekt klingt hier natürlich.', breakdown: 'Perfekt: habe … angerufen.' },
        { german: 'Ich war letzte Woche krank.', english: '„war“ ist auch beim Sprechen ganz normal.', breakdown: 'sein → war.' },
        { german: 'Der Brief kam am Dienstag an.', english: 'So klingt ein Bericht oder eine Geschichte.', breakdown: 'ankommen → kam … an (Präteritum).' },
        { german: 'Wir hatten ein Problem mit dem Konto.', english: '„hatten“ passt beim Sprechen und beim Schreiben.', breakdown: 'haben → hatten.' },
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'Modalverb im Präteritum, der Infinitiv steht am Ende.', breakdown: 'können → konnte + Infinitiv.' },
        { german: 'Der Mitarbeiter prüfte den Antrag und schickte eine Antwort.', english: 'Zwei Handlungen nacheinander — typisch für einen geschriebenen Bericht.', breakdown: 'prüfte, schickte = Präteritum.' },
        { german: 'Ich bin zum Amt gefahren, aber dort war schon geschlossen.', english: 'Sehr typisch: Perfekt für die Handlung, Präteritum für den Zustand.', breakdown: 'bin gefahren = Perfekt; war = Präteritum.' },
        { german: 'Es gab gestern ein Problem mit dem Server.', english: '„es gab“ hört man auch im Gespräch fast immer im Präteritum.', breakdown: 'geben → es gab.' },
        { german: 'Ich wusste nicht, dass das Büro geschlossen ist.', english: '„wusste“ ist viel häufiger als „habe gewusst“.', breakdown: 'wissen → wusste.' },
        { german: 'Sie wurde letztes Jahr Abteilungsleiterin.', english: 'Auch „werden“ steht meistens im Präteritum.', breakdown: 'werden → wurde.' },
        { german: 'Sehr geehrte Damen und Herren, ich war letzte Woche krank und habe den Termin deshalb verpasst.', english: 'In einer formellen E-Mail mischt man beide Formen.', breakdown: 'war = Präteritum; habe verpasst = Perfekt.' },
        { german: 'Der Antrag ging am Montag ein und wurde sofort geprüft.', english: 'Ein offizieller Bericht klingt im Präteritum klarer.', breakdown: 'ging ein, wurde geprüft = Präteritum.' },
        { german: 'Der Junge ging in den Wald und fand dort ein kleines Haus.', english: 'Eine Geschichte läuft fast durchgehend im Präteritum.', breakdown: 'ging, fand = Präteritum.' },
        { german: 'Gestern habe ich lange gearbeitet und war danach sehr müde.', english: 'Ein Satz, zwei Formen — im Gespräch völlig normal.', breakdown: 'habe gearbeitet = Perfekt; war = Präteritum.' },
        { german: 'Ich wollte dich gestern anrufen, aber ich hatte keine Zeit.', english: 'Modalverb und „haben“ stehen beide im Präteritum.', breakdown: 'wollte, hatte = Präteritum.' },
        { german: 'Wir haben uns lange nicht gesehen.', english: 'Eine normale Handlung im Gespräch — also Perfekt.', breakdown: 'Perfekt: haben … gesehen.' },
        { german: 'Am 3. Mai meldete der Kunde den Schaden telefonisch.', english: 'Mit Datum und Uhrzeit klingt der Bericht nach Präteritum.', breakdown: 'melden → meldete.' },
        { german: 'Ich bin heute früh aufgestanden, weil ich einen Termin hatte.', english: 'Hauptsatz im Perfekt, Nebensatz mit „hatte“ im Präteritum.', breakdown: 'bin aufgestanden = Perfekt; hatte = Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Welcher Ton?',
          explanation: 'Das Perfekt klingt nach Gespräch. Das Präteritum klingt nach Text und Erzählung — außer bei den sehr häufigen Verben.'
        },
        {
          concept: 'Welche Verben bleiben immer im Präteritum?',
          explanation: 'sein (war), haben (hatte), werden (wurde), die Modalverben (musste, konnte, wollte, durfte, sollte), wissen (wusste) und es gibt (es gab).'
        },
        {
          concept: 'E-Mail oder Bericht?',
          explanation: 'Eine normale E-Mail nimmt meistens das Perfekt und mischt war/hatte dazu. Ein offizieller Bericht mit Daten und Uhrzeiten nimmt das Präteritum.'
        },
        {
          concept: 'Ist eine Form falsch?',
          explanation: 'Meistens nicht. „Ich bin krank gewesen“ ist grammatisch richtig, klingt im Gespräch aber ungewohnt. Es geht um die Gewohnheit, nicht um die Regel.'
        }
      ],
      quickSummary: [
        'Perfekt = die normale gesprochene Vergangenheit bei Handlungen.',
        'Präteritum = üblich im geschriebenen Text.',
        'war, hatte und die Modalverben sind auch im Gespräch häufig.',
        'Mischen ist erlaubt, wenn es zum Text passt.',
        'Immer Präteritum: war, hatte, wurde, wusste, es gab.',
        'Geschichte, Roman, Zeitung → Präteritum.',
        'Gespräch, normale E-Mail → Perfekt plus war/hatte/musste.',
        'Die Bedeutung bleibt gleich; nur der Ton ändert sich.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welche Form benutzt man im Gespräch für „sein“ in der Vergangenheit?',
          answer: 'ich war',
          explanation: '„sein“ steht beim Sprechen meistens im Präteritum.'
        },
        {
          question: 'Welche Frage stellst du dir zuerst?',
          answer: 'Spreche ich, oder schreibe ich einen Text?',
          explanation: 'Die Textsorte entscheidet, nicht die Bedeutung.'
        },
        {
          question: 'Nenne fünf Verben, die fast immer im Präteritum stehen.',
          answer: 'war, hatte, wurde, musste, wusste',
          explanation: 'Dazu kommt „es gab“ und die anderen Modalverben.'
        },
        {
          question: 'Welche Zeitform passt in ein Märchen oder einen Roman?',
          answer: 'Das Präteritum.',
          explanation: 'Der Junge ging in den Wald und fand ein Haus.'
        },
        {
          question: 'Welche Zeitform passt in ein lockeres Gespräch?',
          answer: 'Das Perfekt — plus war, hatte und musste.',
          explanation: 'Ich habe angerufen, aber das Büro war schon zu.'
        },
        {
          question: 'Wie sagt man normalerweise: „Es hat ein Problem gegeben“?',
          answer: 'Es gab ein Problem.',
          explanation: '„es gab“ ist auch im Gespräch die übliche Form.'
        },
        {
          question: 'Ist „Ich bin krank gewesen“ falsch?',
          answer: 'Nein, aber es klingt im Gespräch ungewohnt.',
          explanation: 'Normal sagt man: Ich war krank.'
        },
        {
          question: 'Darf man Perfekt und Präteritum in einem Text mischen?',
          answer: 'Ja, das ist sogar sehr normal.',
          explanation: 'Ich bin zum Amt gefahren, aber dort war schon geschlossen.'
        },
        {
          question: 'Welche Zeitform passt in einen offiziellen Bericht mit Datum?',
          answer: 'Das Präteritum.',
          explanation: 'Am 3. Mai meldete der Kunde den Schaden.'
        },
        {
          question: 'Welche Zeitform nimmt man für „werden“ in der Vergangenheit?',
          answer: 'wurde (Präteritum)',
          explanation: 'Sie wurde letztes Jahr Abteilungsleiterin.'
        },
        {
          question: 'Was ändert sich zwischen Perfekt und Präteritum: die Bedeutung oder der Ton?',
          answer: 'Meistens nur der Ton und die Textsorte.',
          explanation: 'Die Zeit bleibt in beiden Fällen die Vergangenheit.'
        },
        {
          question: 'Wie erzählst du im Gespräch am natürlichsten?',
          answer: 'Handlungen im Perfekt, Zustände mit war, hatte und musste.',
          explanation: 'So klingt die Erzählung lebendig und nicht wie ein Buch.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern bei der Bank angerufen.',
          answer: 'habe',
          explanation: '„anrufen“ steht im Gespräch normalerweise im Perfekt.'
        },
        {
          sentence: 'Ich ___ letzte Woche krank. (sein — im Gespräch)',
          answer: 'war',
          explanation: 'Bei „sein“ nimmt man auch beim Sprechen das Präteritum.'
        },
        {
          sentence: 'Wir ___ ein Problem mit dem Konto. (haben — im Gespräch)',
          answer: 'hatten',
          explanation: '„hatten“ passt beim Sprechen und beim Schreiben.'
        },
        {
          sentence: 'Es ___ gestern ein Problem mit dem Server. (geben)',
          answer: 'gab',
          explanation: '„es gab“ ist die übliche Form, auch im Gespräch.'
        },
        {
          sentence: 'Ich ___ nicht, dass das Büro geschlossen ist. (wissen — im Gespräch)',
          answer: 'wusste',
          explanation: '„wusste“ ist viel häufiger als „habe gewusst“.'
        },
        {
          sentence: 'Sie ___ letztes Jahr Abteilungsleiterin. (werden)',
          answer: 'wurde',
          explanation: 'Auch „werden“ steht meistens im Präteritum.'
        },
        {
          sentence: 'Ich ___ den Termin leider verschieben. (müssen — im Gespräch)',
          answer: 'musste',
          explanation: 'Modalverben nimmt man in der Vergangenheit im Präteritum.'
        },
        {
          sentence: 'Ich bin zum Amt gefahren, aber dort ___ schon geschlossen. (sein)',
          answer: 'war',
          explanation: 'Handlung im Perfekt, Zustand im Präteritum — sehr typisch.'
        },
        {
          sentence: 'Bericht: Am 3. Mai ___ der Kunde den Schaden. (melden, Präteritum)',
          answer: 'meldete',
          explanation: 'In einem Bericht mit Datum steht das Präteritum.'
        },
        {
          sentence: 'Geschichte: Der Junge ___ in den Wald. (gehen, Präteritum)',
          answer: 'ging',
          explanation: 'Eine Erzählung läuft durchgehend im Präteritum.'
        },
        {
          sentence: 'Gespräch: Ich ___ gestern lange gearbeitet. (Hilfsverb)',
          answer: 'habe',
          explanation: 'arbeiten ist eine normale Handlung, also Perfekt mit haben.'
        },
        {
          sentence: 'Ich ___ dich gestern anrufen, aber ich hatte keine Zeit. (wollen)',
          answer: 'wollte',
          explanation: 'Modalverb im Präteritum, der Infinitiv steht am Ende.'
        },
        {
          sentence: 'Bericht: Der Antrag ___ am Montag ein. (eingehen, Präteritum)',
          answer: 'ging',
          explanation: 'Trennbares Verb im Präteritum: ging … ein.'
        },
        {
          sentence: 'Gespräch: Wir ___ uns lange nicht gesehen. (Hilfsverb)',
          answer: 'haben',
          explanation: 'Eine normale Handlung im Gespräch steht im Perfekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Was klingt in einem lockeren Gespräch natürlich?',
          options: ['Ich rief gestern an.', 'Ich habe gestern angerufen.', 'Ich anrief gestern.'],
          correctIndex: 1,
          explanation: 'Bei den meisten Handlungsverben klingt das Perfekt natürlich.'
        },
        {
          question: 'Was sagt man im Gespräch normalerweise?',
          options: ['Ich bin gestern krank gewesen.', 'Ich war gestern krank.', 'Ich habe gestern krank gehabt.'],
          correctIndex: 1,
          explanation: 'Bei „sein“ nimmt man fast immer das Präteritum.'
        },
        {
          question: 'Welches Verb steht auch im Gespräch fast immer im Präteritum?',
          options: ['arbeiten', 'anrufen', 'wissen', 'einkaufen'],
          correctIndex: 2,
          explanation: 'Ich wusste das nicht. Die anderen drei stehen im Perfekt.'
        },
        {
          question: 'Was sagt man normalerweise?',
          options: ['Es hat ein Problem gegeben.', 'Es gab ein Problem.', 'Es ist ein Problem gewesen.'],
          correctIndex: 1,
          explanation: '„es gab“ ist die übliche Form — auch beim Sprechen.'
        },
        {
          question: 'Welche Zeitform passt in ein Märchen?',
          options: ['Perfekt', 'Präteritum', 'Plusquamperfekt'],
          correctIndex: 1,
          explanation: 'Erzählende Texte laufen fast durchgehend im Präteritum.'
        },
        {
          question: 'Welcher Satz passt in einen offiziellen Bericht?',
          options: [
            'Der Kunde hat den Schaden am Montag gemeldet.',
            'Der Kunde meldete den Schaden am Montag.',
            'Der Kunde ist den Schaden am Montag gemeldet.'
          ],
          correctIndex: 1,
          explanation: 'Mit Datum und Uhrzeit klingt das Präteritum klarer und kürzer.'
        },
        {
          question: 'Welcher Satz klingt im Gespräch am natürlichsten?',
          options: [
            'Ich fuhr zum Amt, aber dort war schon geschlossen.',
            'Ich bin zum Amt gefahren, aber dort war schon geschlossen.',
            'Ich bin zum Amt gefahren, aber dort ist schon geschlossen gewesen.'
          ],
          correctIndex: 1,
          explanation: 'Handlung im Perfekt, Zustand im Präteritum — die normale Mischung.'
        },
        {
          question: 'Darf man Perfekt und Präteritum in einem Text mischen?',
          options: ['Nein, nie', 'Ja, das ist sehr normal', 'Nur in der Zeitung'],
          correctIndex: 1,
          explanation: 'Eine natürliche Erzählung mischt beide Formen ständig.'
        },
        {
          question: 'Welche Form von „werden“ passt? Sie ___ letztes Jahr Chefin.',
          options: ['ist geworden', 'wurde', 'war geworden'],
          correctIndex: 1,
          explanation: 'Auch „werden“ steht meistens im Präteritum: wurde.'
        },
        {
          question: 'Was ändert sich, wenn du vom Perfekt ins Präteritum wechselst?',
          options: ['die Zeit', 'die Bedeutung', 'der Ton und die Textsorte'],
          correctIndex: 2,
          explanation: 'Beide Formen sprechen über die Vergangenheit.'
        },
        {
          question: 'Welcher Satz passt in eine normale E-Mail an eine Firma?',
          options: [
            'Ich war letzte Woche krank und habe den Termin verpasst.',
            'Ich bin letzte Woche krank gewesen und verpasste den Termin.',
            'Ich war letzte Woche krank und verpasste den Termin.'
          ],
          correctIndex: 0,
          explanation: 'Perfekt für die Handlung, „war“ für den Zustand — die übliche Mischung.'
        },
        {
          question: 'Welches Modalverb im Präteritum ist richtig? Ich ___ den Termin verschieben.',
          options: ['müsste', 'musste', 'gemusst'],
          correctIndex: 1,
          explanation: '„müsste“ ist Konjunktiv II, „musste“ ist die Vergangenheit.'
        },
        {
          question: 'Welche Zeitform ist im Süden von Deutschland im Gespräch noch seltener?',
          options: ['das Perfekt', 'das Präteritum', 'das Plusquamperfekt'],
          correctIndex: 1,
          explanation: 'Auch dort sagt man aber war, hatte und musste.'
        },
        {
          question: 'Welcher Satz gehört in eine gesprochene Erzählung?',
          options: [
            'Ich stand früh auf und fuhr zum Amt.',
            'Ich bin früh aufgestanden und zum Amt gefahren.',
            'Ich bin früh aufgestanden und fuhr zum Amt.'
          ],
          correctIndex: 1,
          explanation: 'Im Gespräch bleiben Handlungen im Perfekt.'
        },
        {
          question: 'Für die B1-Prüfung: Wie schreibst du eine Geschichte?',
          options: ['nur im Perfekt', 'überwiegend im Präteritum', 'nur im Plusquamperfekt'],
          correctIndex: 1,
          explanation: 'Beim Sprechen dagegen nimmst du das Perfekt.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du warst krank und hattest keine Zeit.',
          correctAnswer: 'Ich war krank und hatte keine Zeit.',
          explanation: 'war und hatte sind die üblichen Präteritum-Formen.'
        },
        {
          prompt: 'Sag im Gespräch: Du hast gestern bei der Bank angerufen.',
          correctAnswer: 'Ich habe gestern bei der Bank angerufen.',
          explanation: 'Eine normale Handlung im Gespräch steht im Perfekt.'
        },
        {
          prompt: 'Erzähl im Gespräch: Handlung im Perfekt, Zustand mit „war“.',
          correctAnswer: 'Ich bin zum Amt gefahren, aber dort war schon geschlossen.',
          explanation: 'bin gefahren = Perfekt; war = Präteritum.'
        },
        {
          prompt: 'Sag es kürzer im Präteritum: Es hat ein Problem gegeben.',
          correctAnswer: 'Es gab ein Problem.',
          explanation: '„es gab“ ist die übliche Form, auch beim Sprechen.'
        },
        {
          prompt: 'Schreib den Bericht-Satz im Präteritum: Der Kunde meldet den Schaden am Montag.',
          correctAnswer: 'Der Kunde meldete den Schaden am Montag.',
          explanation: 'In einem Bericht mit Datum steht das Präteritum.'
        },
        {
          prompt: 'Sag: Du wusstest das leider nicht.',
          correctAnswer: 'Ich wusste das leider nicht.',
          explanation: '„wusste“ ist im Gespräch viel häufiger als „habe gewusst“.'
        },
        {
          prompt: 'Schreib den E-Mail-Satz: Du warst krank und hast den Termin verpasst.',
          correctAnswer: 'Ich war krank und habe den Termin verpasst.',
          explanation: 'Die übliche Mischung: „war“ plus Perfekt für die Handlung.'
        },
        {
          prompt: 'Sag: Du wolltest anrufen, aber du hattest keine Zeit.',
          correctAnswer: 'Ich wollte anrufen, aber ich hatte keine Zeit.',
          explanation: 'Modalverb und „haben“ stehen beide im Präteritum.'
        },
        {
          prompt: 'Schreib den Geschichten-Satz im Präteritum: Der Junge geht in den Wald.',
          correctAnswer: 'Der Junge ging in den Wald.',
          explanation: 'gehen → ging. Eine Erzählung läuft im Präteritum.'
        }
      ]
    },
    reviewCards: [
      { front: 'Vergangenheit im Gespräch', back: 'Perfekt' },
      { front: 'Verben, die auch beim Sprechen im Präteritum stehen', back: 'sein, haben, die Modalverben' },
      { front: 'Die erste Frage', back: 'Spreche ich, oder schreibe ich einen Text?' },
      { front: 'Die kurze Präteritum-Liste', back: 'war, hatte, wurde, wusste, es gab, musste, konnte, wollte' },
      { front: 'Geschichte, Roman, Zeitung', back: 'Präteritum — fast durchgehend.' },
      { front: 'Gespräch und normale E-Mail', back: 'Perfekt für Handlungen + war/hatte/musste.' },
      { front: 'Offizieller Bericht', back: 'Der Kunde meldete den Schaden am Montag.' },
      { front: 'Mischen', back: 'Ich bin zum Amt gefahren, aber dort war schon geschlossen.' },
      { front: 'es gibt in der Vergangenheit', back: 'es gab' },
      { front: 'werden in der Vergangenheit', back: 'wurde' },
      { front: 'Ist „Ich bin krank gewesen“ falsch?', back: 'Nein, aber es klingt ungewohnt. Normal: Ich war krank.' },
      { front: 'Was ändert sich?', back: 'Nicht die Bedeutung — nur der Ton und die Textsorte.' }
    ],
    relatedTopics: [
      'b1-regular-praeteritum',
      'b1-narrative-past-written',
      'b1-irregular-praeteritum',
      'b1-modal-praeteritum',
      'b1-a2-past-tense-bridge'
    ]
  }),
  createB1Topic({
    id: 'b1-regular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum der regelmäßigen Verben',
    shortDescription: 'Formen wie machte, lernte, arbeitete und wartete — die Vergangenheit im geschriebenen Text.',
    whyItMatters: 'Das regelmäßige Präteritum brauchst du für Berichte, Geschichten, Beschwerden und für das Lesen von offiziellen Texten.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-perfekt-vs-praeteritum'],
    tags: ['präteritum', 'regular verbs', 'written German', 'endungen'],
    lesson: {
      overview: 'Die regelmäßigen Präteritum-Formen sind einfach zu bilden. Du brauchst sie vor allem im geschriebenen Deutsch.',
      coreRule: 'Bei regelmäßigen Verben: Stamm + -te. ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten.',
      detailedExplanation: [
        'Nimm zuerst den Stamm: machen → mach.',
        'Bei ich und er/sie/es kommt nur -te dazu: ich machte, er machte.',
        'Bei du und ihr kommt nach dem -te noch eine Endung: du machtest, ihr machtet.',
        'Bei wir und sie/Sie kommt -ten: wir machten, sie machten.',
        'Die ganze Reihe lautet also: machte, machtest, machte, machten, machtet, machten.',
        'Achtung: Die Form für ich und die Form für er/sie/es sind immer gleich. Das ist anders als im Präsens.',
        'Endet der Stamm auf -t oder -d, kommt meistens -ete: arbeiten → arbeitete, warten → wartete, reden → redete.',
        'Das gilt auch nach -chn, -ffn, -gn und -tm: öffnen → öffnete, rechnen → rechnete, atmen → atmete.',
        'Der Grund ist einfach: Ohne das extra -e kann man das Wort kaum sprechen.',
        'Sehr viele Alltagsverben sind regelmäßig: machen, lernen, arbeiten, warten, fragen, kaufen, wohnen, sagen, spielen, kosten.',
        'Auch Verben auf -ieren sind immer regelmäßig: telefonieren → telefonierte, reparieren → reparierte, studieren → studierte.',
        'Trennbare Verben trennen sich auch im Präteritum: absagen → ich sagte den Termin ab.',
        'Untrennbare Verben bleiben zusammen: bezahlen → ich bezahlte, erklären → ich erklärte.',
        'Achtung: Ein „ge-“ gibt es im Präteritum nie. Das „ge-“ gehört nur zum Partizip II.',
        'Ein paar Verben sehen regelmäßig aus, ändern aber trotzdem den Vokal: bringen → brachte, denken → dachte, kennen → kannte, wissen → wusste. Man nennt sie Mischverben.',
        'Beim Sprechen klingt das Perfekt oft natürlicher. Im geschriebenen Text ist das Präteritum aber ganz normal.',
        'Kurz gesagt: Stamm + -te + Endung. Nur bei -t oder -d am Stamm kommt ein extra -e dazu.'
      ],
      structurePatterns: [
        'ich/er machte',
        'du machtest',
        'wir/sie machten',
        'ihr machtet',
        'ich arbeitete',
        'Stamm auf -t/-d: warten → wartete, reden → redete',
        'Verb auf -ieren: telefonieren → telefonierte',
        'Trennbar: absagen → ich sagte den Termin ab',
        'Mischverb: bringen → brachte, denken → dachte'
      ],
      memoryTips: [
        'Das Signal ist immer das -te.',
        'Wenn der Stamm schwer auszusprechen ist, kommt -ete.',
        'ich und er/sie/es haben immer die gleiche Form.',
        'Kein „ge-“ im Präteritum. Nie.',
        'Alle Verben auf -ieren sind regelmäßig — das sind sehr viele.',
        'Vorsicht bei bringen, denken, kennen und wissen: -te, aber neuer Vokal.'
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
        },
        {
          mistake: 'Ich machte, du machte, er machtest.',
          whyWrong: 'Die Endungen sind vertauscht. ich und er/sie/es haben die gleiche Form.',
          correctForm: 'ich machte, du machtest, er machte'
        },
        {
          mistake: 'Wir redten lange über das Problem.',
          whyWrong: 'Der Stamm endet auf -d, deshalb kommt ein extra -e.',
          correctForm: 'Wir redeten lange über das Problem.'
        },
        {
          mistake: 'Ich öffnte die Tür.',
          whyWrong: 'Nach -ffn kommt ebenfalls ein extra -e.',
          correctForm: 'Ich öffnete die Tür.'
        },
        {
          mistake: 'Wir getelefonierten zwei Stunden.',
          whyWrong: 'Im Präteritum gibt es kein „ge-“, und -ieren ist regelmäßig.',
          correctForm: 'Wir telefonierten zwei Stunden.'
        },
        {
          mistake: 'Ich absagte den Termin.',
          whyWrong: 'Trennbare Verben trennen sich auch im Präteritum.',
          correctForm: 'Ich sagte den Termin ab.'
        },
        {
          mistake: 'Ich bringte die Unterlagen ins Büro.',
          whyWrong: 'bringen ist ein Mischverb: -te, aber neuer Vokal.',
          correctForm: 'Ich brachte die Unterlagen ins Büro.'
        },
        {
          mistake: 'Ich denkte lange darüber nach.',
          whyWrong: 'Auch denken ist ein Mischverb.',
          correctForm: 'Ich dachte lange darüber nach.'
        }
      ],
      examples: [
        { german: 'Der Mitarbeiter prüfte den Antrag.', english: 'Regelmäßig: Stamm + -te.', breakdown: 'prüfen → prüfte.' },
        { german: 'Ich arbeitete damals in einem Café.', english: 'Der Stamm endet auf -t, deshalb kommt -ete.', breakdown: 'arbeiten → arbeitete.' },
        { german: 'Wir warteten eine Stunde auf den Bus.', english: 'Auch hier -ete, dazu die Endung für „wir“.', breakdown: 'warten → warteten.' },
        { german: 'Sie machte eine Ausbildung in Köln.', english: 'ich und er/sie/es haben die gleiche Form.', breakdown: 'machen → machte.' },
        { german: 'Der Kurs kostete 250 Euro.', english: 'Der Stamm endet auf -t → kostete.', breakdown: 'kosten → kostete.' },
        { german: 'Ich lernte dort viele neue Wörter.', english: 'Ganz regelmäßig: lern + te.', breakdown: 'lernen → lernte.' },
        { german: 'Du machtest damals eine Pause.', english: 'Bei „du“ kommt nach dem -te noch ein -st.', breakdown: 'machen → machtest.' },
        { german: 'Ihr wartetet ziemlich lange.', english: 'Bei „ihr“ kommt -etet, weil der Stamm auf -t endet.', breakdown: 'warten → wartetet.' },
        { german: 'Wir redeten lange über das Problem.', english: 'Der Stamm endet auf -d, also kommt ein extra -e.', breakdown: 'reden → redeten.' },
        { german: 'Ich öffnete die Tür und ging hinein.', english: 'Nach -ffn kommt ebenfalls ein extra -e.', breakdown: 'öffnen → öffnete.' },
        { german: 'Wir telefonierten fast zwei Stunden.', english: 'Alle Verben auf -ieren sind regelmäßig.', breakdown: 'telefonieren → telefonierten.' },
        { german: 'Die Firma reparierte den Drucker sofort.', english: 'Auch hier: -ieren bleibt regelmäßig.', breakdown: 'reparieren → reparierte.' },
        { german: 'Ich sagte den Termin am Montag ab.', english: 'Trennbare Verben trennen sich auch im Präteritum.', breakdown: 'absagen → sagte … ab.' },
        { german: 'Sie bezahlte die Rechnung sofort.', english: 'Untrennbare Verben bleiben zusammen.', breakdown: 'bezahlen → bezahlte.' },
        { german: 'Ich brachte die Unterlagen ins Büro.', english: 'bringen ist ein Mischverb: -te, aber neuer Vokal.', breakdown: 'bringen → brachte.' },
        { german: 'Ich dachte lange über das Angebot nach.', english: 'Auch denken ändert den Vokal.', breakdown: 'nachdenken → dachte … nach.' },
        { german: 'Ich kannte damals fast niemanden in der Stadt.', english: 'kennen gehört auch zu den Mischverben.', breakdown: 'kennen → kannte.' },
        { german: 'Er wohnte drei Jahre in Leipzig und studierte dort.', english: 'Zwei regelmäßige Verben in einem Satz.', breakdown: 'wohnen → wohnte; studieren → studierte.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt oder regelmäßiges Präteritum?',
          explanation: '„Ich habe gearbeitet“ klingt nach Gespräch. „Ich arbeitete“ klingt nach Text und Erzählung.'
        },
        {
          concept: '-te oder -ete?',
          explanation: 'Normal ist -te. Endet der Stamm auf -t, -d, -chn, -ffn, -gn oder -tm, kommt ein extra -e: arbeitete, redete, öffnete.'
        },
        {
          concept: 'Regelmäßig oder Mischverb?',
          explanation: 'Beide bekommen -te. Aber bringen, denken, kennen, nennen und wissen ändern zusätzlich den Vokal: brachte, dachte, kannte, nannte, wusste.'
        },
        {
          concept: 'Präteritum oder Partizip II?',
          explanation: 'Das Präteritum hat nie ein „ge-“: ich machte. Das Partizip II hat es fast immer: gemacht.'
        }
      ],
      quickSummary: [
        'Das regelmäßige Präteritum hat immer ein -te.',
        'Die Formen für ich und er/sie/es sind gleich.',
        'Stamm auf -t oder -d → -ete.',
        'Du brauchst es vor allem zum Schreiben und Lesen.',
        'Die Reihe: -te, -test, -te, -ten, -tet, -ten.',
        'Kein „ge-“ im Präteritum.',
        'Alle Verben auf -ieren sind regelmäßig.',
        'Trennbare Verben trennen sich auch hier: sagte … ab.',
        'Mischverben: brachte, dachte, kannte, nannte, wusste.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „ich mache“?',
          answer: 'ich machte',
          explanation: 'Regelmäßige Verben: Stamm + -te.'
        },
        {
          question: 'Wie lautet die ganze Reihe von „machen“ im Präteritum?',
          answer: 'machte, machtest, machte, machten, machtet, machten',
          explanation: 'Das -te bleibt immer, nur die Endung dahinter ändert sich.'
        },
        {
          question: 'Welche zwei Formen sind im Präteritum immer gleich?',
          answer: 'ich und er/sie/es.',
          explanation: 'ich machte — er machte. Im Präsens ist das anders.'
        },
        {
          question: 'Wann kommt -ete statt -te?',
          answer: 'Wenn der Stamm auf -t oder -d endet.',
          explanation: 'arbeiten → arbeitete, warten → wartete, reden → redete.'
        },
        {
          question: 'Warum heißt es „öffnete“ und nicht „öffnte“?',
          answer: 'Nach -ffn braucht man ein extra -e zum Sprechen.',
          explanation: 'Genauso: rechnete, atmete, zeichnete.'
        },
        {
          question: 'Sind Verben auf -ieren regelmäßig?',
          answer: 'Ja, immer.',
          explanation: 'telefonieren → telefonierte, studieren → studierte.'
        },
        {
          question: 'Hat das Präteritum ein „ge-“?',
          answer: 'Nein, nie.',
          explanation: 'Das „ge-“ gehört nur zum Partizip II: gemacht.'
        },
        {
          question: 'Was passiert mit trennbaren Verben im Präteritum?',
          answer: 'Sie trennen sich: Ich sagte den Termin ab.',
          explanation: 'Die Vorsilbe steht am Satzende.'
        },
        {
          question: 'Was ist ein Mischverb?',
          answer: 'Ein Verb mit -te, das aber den Vokal ändert.',
          explanation: 'bringen → brachte, denken → dachte, kennen → kannte.'
        },
        {
          question: 'Wie heißt „arbeiten“ im Präteritum für „ihr“?',
          answer: 'ihr arbeitetet',
          explanation: '-ete plus die Endung -t für „ihr“.'
        },
        {
          question: 'Wie heißt „wissen“ im Präteritum?',
          answer: 'wusste',
          explanation: 'Auch wissen ist ein Mischverb.'
        },
        {
          question: 'Wofür brauchst du das regelmäßige Präteritum vor allem?',
          answer: 'Zum Schreiben und Lesen von Berichten und Geschichten.',
          explanation: 'Im Gespräch nimmst du meistens das Perfekt.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Kurs ___ um neun Uhr. („starten“, regelmäßig)',
          answer: 'startete',
          explanation: '„starten“ ist regelmäßig; der Stamm endet auf -t, also -ete.'
        },
        {
          sentence: 'Der Mitarbeiter ___ den Antrag sofort. (prüfen, Präteritum)',
          answer: 'prüfte',
          explanation: 'Regelmäßig: Stamm + -te.'
        },
        {
          sentence: 'Ich ___ damals in einem kleinen Café. (arbeiten, Präteritum)',
          answer: 'arbeitete',
          explanation: 'Der Stamm endet auf -t, deshalb -ete.'
        },
        {
          sentence: 'Wir ___ fast eine Stunde auf den Bus. (warten, Präteritum)',
          answer: 'warteten',
          explanation: '-ete plus die Endung -n für „wir“.'
        },
        {
          sentence: 'Du ___ damals noch in Berlin. (wohnen, Präteritum)',
          answer: 'wohntest',
          explanation: 'Bei „du“ kommt nach dem -te noch ein -st.'
        },
        {
          sentence: 'Ihr ___ ziemlich lange. (warten, Präteritum)',
          answer: 'wartetet',
          explanation: 'Bei „ihr“ heißt es -etet, weil der Stamm auf -t endet.'
        },
        {
          sentence: 'Wir ___ lange über das Problem. (reden, Präteritum)',
          answer: 'redeten',
          explanation: 'Der Stamm endet auf -d, also kommt ein extra -e.'
        },
        {
          sentence: 'Ich ___ die Tür und ging hinein. (öffnen, Präteritum)',
          answer: 'öffnete',
          explanation: 'Nach -ffn kommt ein extra -e.'
        },
        {
          sentence: 'Wir ___ fast zwei Stunden. (telefonieren, Präteritum)',
          answer: 'telefonierten',
          explanation: 'Verben auf -ieren sind regelmäßig — und ohne „ge-“.'
        },
        {
          sentence: 'Die Firma ___ den Drucker sofort. (reparieren, Präteritum)',
          answer: 'reparierte',
          explanation: 'Auch -ieren bleibt regelmäßig.'
        },
        {
          sentence: 'Ich ___ den Termin am Montag ab. (absagen, Präteritum)',
          answer: 'sagte',
          explanation: 'Trennbares Verb: sagte … ab. Die Vorsilbe steht am Ende.'
        },
        {
          sentence: 'Sie ___ die Rechnung sofort. (bezahlen, Präteritum)',
          answer: 'bezahlte',
          explanation: 'Untrennbare Verben bleiben zusammen und haben kein „ge-“.'
        },
        {
          sentence: 'Ich ___ die Unterlagen ins Büro. (bringen, Präteritum)',
          answer: 'brachte',
          explanation: 'Mischverb: -te, aber neuer Vokal.'
        },
        {
          sentence: 'Ich ___ lange über das Angebot nach. (nachdenken, Präteritum)',
          answer: 'dachte',
          explanation: 'denken → dachte; die Vorsilbe „nach“ steht am Ende.'
        },
        {
          sentence: 'Ich ___ damals fast niemanden in der Stadt. (kennen, Präteritum)',
          answer: 'kannte',
          explanation: 'Auch kennen ist ein Mischverb.'
        },
        {
          sentence: 'Der Kurs ___ 250 Euro. (kosten, Präteritum)',
          answer: 'kostete',
          explanation: 'Der Stamm endet auf -t, also -ete.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das regelmäßige Präteritum von „warten“ für „wir“.',
          options: ['wir warteten', 'wir gewartet', 'wir warteten haben'],
          correctIndex: 0,
          explanation: 'Regelmäßiges Präteritum: wir warteten.'
        },
        {
          question: 'Welche Reihe ist richtig?',
          options: [
            'ich machte, du machte, er machtest',
            'ich machte, du machtest, er machte',
            'ich machtest, du machte, er machten'
          ],
          correctIndex: 1,
          explanation: 'ich und er/sie/es haben im Präteritum die gleiche Form.'
        },
        {
          question: 'Welche Form von „arbeiten“ ist richtig?',
          options: ['ich arbeitte', 'ich arbeitete', 'ich gearbeitete'],
          correctIndex: 1,
          explanation: 'Der Stamm endet auf -t, deshalb kommt ein extra -e.'
        },
        {
          question: 'Welche Form von „reden“ ist richtig?',
          options: ['wir redten', 'wir redeten', 'wir geredeten'],
          correctIndex: 1,
          explanation: 'Der Stamm endet auf -d, also -ete.'
        },
        {
          question: 'Welche Form von „öffnen“ ist richtig?',
          options: ['ich öffnte', 'ich öffnete', 'ich geöffnete'],
          correctIndex: 1,
          explanation: 'Nach -ffn braucht man ein extra -e.'
        },
        {
          question: 'Welche Form von „telefonieren“ ist richtig?',
          options: ['wir getelefonierten', 'wir telefonierten', 'wir telefonierteten'],
          correctIndex: 1,
          explanation: 'Verben auf -ieren sind regelmäßig und haben nie ein „ge-“.'
        },
        {
          question: 'Welcher Satz mit „absagen“ ist richtig?',
          options: ['Ich absagte den Termin.', 'Ich sagte den Termin ab.', 'Ich sagte ab den Termin.'],
          correctIndex: 1,
          explanation: 'Trennbare Verben trennen sich auch im Präteritum.'
        },
        {
          question: 'Welche Form von „bringen“ ist richtig?',
          options: ['ich bringte', 'ich brachte', 'ich brang'],
          correctIndex: 1,
          explanation: 'bringen ist ein Mischverb: -te, aber neuer Vokal.'
        },
        {
          question: 'Welche Form von „denken“ ist richtig?',
          options: ['ich denkte', 'ich dachte', 'ich dachtete'],
          correctIndex: 1,
          explanation: 'Auch denken ändert den Vokal: dachte.'
        },
        {
          question: 'Welches Verb ist ein Mischverb?',
          options: ['machen', 'kennen', 'warten', 'wohnen'],
          correctIndex: 1,
          explanation: 'kennen → kannte: -te plus neuer Vokal.'
        },
        {
          question: 'Was gehört NICHT ins Präteritum?',
          options: ['die Endung -te', 'die Vorsilbe ge-', 'die Endung -ten'],
          correctIndex: 1,
          explanation: 'Das „ge-“ gehört nur zum Partizip II.'
        },
        {
          question: 'Welche Form passt für „ihr“? (warten)',
          options: ['ihr wartetet', 'ihr wartete', 'ihr wartetest'],
          correctIndex: 0,
          explanation: '-ete plus die Endung -t für „ihr“.'
        },
        {
          question: 'Welche Form passt für „du“? (wohnen)',
          options: ['du wohnte', 'du wohntest', 'du wohnten'],
          correctIndex: 1,
          explanation: 'Bei „du“ kommt nach dem -te ein -st.'
        },
        {
          question: 'Welcher Satz steht im Präteritum?',
          options: [
            'Ich habe die Rechnung bezahlt.',
            'Ich bezahlte die Rechnung.',
            'Ich hatte die Rechnung bezahlt.'
          ],
          correctIndex: 1,
          explanation: 'Nur eine Verbform, kein Hilfsverb — das ist das Präteritum.'
        },
        {
          question: 'Welche Form von „wissen“ ist richtig?',
          options: ['ich wisste', 'ich wusste', 'ich weißte'],
          correctIndex: 1,
          explanation: 'wissen ist ein Mischverb: wusste.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib im Präteritum: Der Mitarbeiter prüft das Formular.',
          correctAnswer: 'Der Mitarbeiter prüfte das Formular.',
          explanation: 'prüfen → prüfte.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich arbeite in einem kleinen Café.',
          correctAnswer: 'Ich arbeitete in einem kleinen Café.',
          explanation: 'Der Stamm endet auf -t, deshalb arbeitete.'
        },
        {
          prompt: 'Schreib im Präteritum: Wir warten auf den Bus.',
          correctAnswer: 'Wir warteten auf den Bus.',
          explanation: 'warten → warteten (-ete plus -n).'
        },
        {
          prompt: 'Schreib im Präteritum: Ich sage den Termin ab.',
          correctAnswer: 'Ich sagte den Termin ab.',
          explanation: 'Trennbares Verb: die Vorsilbe „ab“ steht am Ende.'
        },
        {
          prompt: 'Schreib im Präteritum: Wir telefonieren fast zwei Stunden.',
          correctAnswer: 'Wir telefonierten fast zwei Stunden.',
          explanation: 'Verben auf -ieren sind regelmäßig.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich bringe die Unterlagen ins Büro.',
          correctAnswer: 'Ich brachte die Unterlagen ins Büro.',
          explanation: 'Mischverb: bringen → brachte.'
        },
        {
          prompt: 'Schreib im Präteritum: Sie bezahlt die Rechnung sofort.',
          correctAnswer: 'Sie bezahlte die Rechnung sofort.',
          explanation: 'Untrennbar, regelmäßig, ohne „ge-“.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich öffne die Tür.',
          correctAnswer: 'Ich öffnete die Tür.',
          explanation: 'Nach -ffn kommt ein extra -e.'
        },
        {
          prompt: 'Schreib im Präteritum: Er wohnt drei Jahre in Leipzig.',
          correctAnswer: 'Er wohnte drei Jahre in Leipzig.',
          explanation: 'wohnen → wohnte; ich und er haben die gleiche Form.'
        }
      ]
    },
    reviewCards: [
      { front: 'Signal des regelmäßigen Präteritums', back: '-te' },
      { front: '„machen“ im Präteritum', back: 'ich machte, wir machten' },
      { front: 'Die ganze Reihe', back: '-te, -test, -te, -ten, -tet, -ten' },
      { front: 'Gleiche Formen', back: 'ich und er/sie/es sind im Präteritum immer gleich.' },
      { front: 'Wann -ete?', back: 'Stamm auf -t, -d, -chn, -ffn, -gn, -tm: arbeitete, redete, öffnete.' },
      { front: 'Verben auf -ieren', back: 'Immer regelmäßig: telefonierte, studierte, reparierte.' },
      { front: 'Kein ge-', back: 'Das Präteritum hat nie ein „ge-“. Nur das Partizip II hat es.' },
      { front: 'Trennbare Verben', back: 'Ich sagte den Termin ab. — Vorsilbe am Ende.' },
      { front: 'Untrennbare Verben', back: 'bezahlte, erklärte, verkaufte — zusammen und ohne ge-.' },
      { front: 'Mischverben', back: 'bringen → brachte, denken → dachte, kennen → kannte, wissen → wusste' },
      { front: '„arbeiten“ für ihr', back: 'ihr arbeitetet' },
      { front: 'Wofür brauchst du es?', back: 'Berichte, Geschichten, Beschwerden — also Schreiben und Lesen.' }
    ],
    relatedTopics: [
      'b1-irregular-praeteritum',
      'b1-narrative-past-written',
      'b1-perfekt-vs-praeteritum',
      'b1-modal-praeteritum'
    ]
  }),
  createB1Topic({
    id: 'b1-irregular-praeteritum',
    category: 'Past Tenses',
    title: 'Präteritum der unregelmäßigen Verben',
    shortDescription: 'Häufige Formen wie ging, kam, fand, schrieb, bekam und blieb erkennen.',
    whyItMatters: 'Das unregelmäßige Präteritum steht überall: in Geschichten, in Nachrichten, in E-Mails und in Lesetexten.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-regular-praeteritum'],
    tags: ['präteritum', 'irregular verbs', 'reading', 'vokalwechsel'],
    lesson: {
      overview: 'Unregelmäßige Verben ändern im Präteritum meistens den Stamm. Sie bekommen kein -te.',
      coreRule: 'Lerne die häufigen Formen wie Vokabeln: gehen → ging, kommen → kam, finden → fand, schreiben → schrieb, bleiben → blieb.',
      detailedExplanation: [
        'Unregelmäßige Verben ändern oft den Vokal: gehen → ging, finden → fand.',
        'Bei ich und er/sie/es kommt keine Endung dazu: ich ging, er ging.',
        'Bei du und ihr kommt eine Endung dazu: du gingst, ihr gingt.',
        'Bei wir und sie/Sie kommt -en: wir gingen, sie gingen.',
        'Die ganze Reihe lautet also: ging, gingst, ging, gingen, gingt, gingen.',
        'Wichtig: Es gibt hier nie ein -te. Das -te gehört nur zu den regelmäßigen Verben.',
        'Viele Formen lassen sich in Gruppen lernen. Das macht das Merken viel leichter.',
        'Gruppe ei → ie: schreiben → schrieb, bleiben → blieb, steigen → stieg, scheinen → schien.',
        'Gruppe ie/ü → o: fliegen → flog, verlieren → verlor, ziehen → zog, lügen → log.',
        'Gruppe i → a: finden → fand, trinken → trank, singen → sang, beginnen → begann.',
        'Gruppe e → a: geben → gab, nehmen → nahm, sprechen → sprach, essen → aß, lesen → las.',
        'Gruppe a → u: fahren → fuhr, tragen → trug, schlagen → schlug, laden → lud.',
        'Ganz eigene Formen musst du einzeln lernen: gehen → ging, stehen → stand, sein → war, tun → tat.',
        'Die Vorsilbe ändert die Form nicht: kommen → kam, also auch bekommen → bekam und ankommen → kam … an.',
        'Bei trennbaren Verben steht die Vorsilbe am Satzende: Der Zug kam um neun Uhr an.',
        'Auf B1 ist Erkennen genauso wichtig wie selbst benutzen. In Texten begegnen dir diese Formen ständig.',
        'Lerne jedes Verb in drei Formen: Infinitiv – Präteritum – Partizip II. Also: gehen – ging – gegangen.',
        'Der Vokal im Präteritum und im Partizip II ist oft gleich: schrieb – geschrieben, flog – geflogen. Das hilft beim Lernen.'
      ],
      structurePatterns: [
        'gehen → ging',
        'kommen → kam',
        'finden → fand',
        'schreiben → schrieb',
        'bleiben → blieb',
        'ei → ie: bleiben → blieb, steigen → stieg',
        'i → a: trinken → trank, singen → sang',
        'e → a: geben → gab, nehmen → nahm, sprechen → sprach',
        'a → u: fahren → fuhr, tragen → trug',
        'Trennbar: ankommen → Der Zug kam um neun Uhr an.'
      ],
      memoryTips: [
        'Lerne das Präteritum immer zusammen mit dem Partizip II: gehen – ging – gegangen.',
        'Kurze Nachrichtentexte lesen ist das beste Training.',
        'Lerne in Gruppen: alle ei → ie zusammen, alle i → a zusammen.',
        'Kein -te. Wenn du ein -te siehst, ist das Verb regelmäßig.',
        'ich und er/sie/es stehen immer ohne Endung: ich kam, er kam.',
        'Eine Vorsilbe ändert nichts: kommen → kam, bekommen → bekam.'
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
        },
        {
          mistake: 'Ich gingte gestern früh nach Hause.',
          whyWrong: 'Hier sind zwei Formen gemischt. Unregelmäßige Verben bekommen nie ein -te.',
          correctForm: 'Ich ging gestern früh nach Hause.'
        },
        {
          mistake: 'Ich schriebte eine Beschwerde.',
          whyWrong: 'Der Stamm ändert sich schon (ei → ie). Ein -te kommt nicht dazu.',
          correctForm: 'Ich schrieb eine Beschwerde.'
        },
        {
          mistake: 'Wir ging nach dem Termin nach Hause.',
          whyWrong: 'Bei „wir“ fehlt die Endung -en.',
          correctForm: 'Wir gingen nach dem Termin nach Hause.'
        },
        {
          mistake: 'Der Zug ankam um neun Uhr.',
          whyWrong: 'Bei trennbaren Verben steht die Vorsilbe am Satzende.',
          correctForm: 'Der Zug kam um neun Uhr an.'
        },
        {
          mistake: 'Ich bekommte später eine Antwort.',
          whyWrong: 'Eine Vorsilbe ändert die Form nicht: kommen → kam, also bekommen → bekam.',
          correctForm: 'Ich bekam später eine Antwort.'
        },
        {
          mistake: 'Ich nehmte den früheren Zug.',
          whyWrong: 'nehmen gehört zur Gruppe e → a.',
          correctForm: 'Ich nahm den früheren Zug.'
        },
        {
          mistake: 'Sie fahrte mit dem Auto nach Hamburg.',
          whyWrong: 'fahren gehört zur Gruppe a → u.',
          correctForm: 'Sie fuhr mit dem Auto nach Hamburg.'
        }
      ],
      examples: [
        { german: 'Der Zug kam zwanzig Minuten zu spät.', english: 'Der Vokal ändert sich: o → a.', breakdown: 'kommen → kam.' },
        { german: 'Ich fand die Adresse nicht sofort.', english: 'Kein -te, sondern ein neuer Stamm.', breakdown: 'finden → fand.' },
        { german: 'Sie schrieb eine Beschwerde an den Kundenservice.', english: 'Auch hier ändert sich der Vokal: ei → ie.', breakdown: 'schreiben → schrieb.' },
        { german: 'Wir gingen nach dem Termin nach Hause.', english: 'Bei „wir“ kommt die Endung -en dazu.', breakdown: 'gehen → gingen.' },
        { german: 'Er blieb wegen des Streiks zu Hause.', english: 'Bei er/sie/es steht die Form ohne Endung.', breakdown: 'bleiben → blieb.' },
        { german: 'Ich bekam später eine Antwort vom Amt.', english: 'bekommen gehört zur gleichen Gruppe wie kommen.', breakdown: 'bekommen → bekam.' },
        { german: 'Du gingst damals jeden Tag zu Fuß.', english: 'Bei „du“ kommt die Endung -st dazu.', breakdown: 'gehen → gingst.' },
        { german: 'Der Preis stieg im letzten Jahr stark.', english: 'Gruppe ei → ie, wie bei bleiben und schreiben.', breakdown: 'steigen → stieg.' },
        { german: 'Wir flogen im Sommer nach Spanien.', english: 'Gruppe ie → o.', breakdown: 'fliegen → flogen.' },
        { german: 'Ich verlor meinen Ausweis in der U-Bahn.', english: 'Auch verlieren gehört zur Gruppe mit o.', breakdown: 'verlieren → verlor.' },
        { german: 'Wir tranken einen Kaffee und sprachen über die Arbeit.', english: 'Zwei Gruppen in einem Satz: i → a und e → a.', breakdown: 'trinken → tranken; sprechen → sprachen.' },
        { german: 'Sie gab mir die Unterlagen zurück.', english: 'Gruppe e → a.', breakdown: 'geben → gab.' },
        { german: 'Ich nahm den früheren Zug.', english: 'nehmen ändert den Vokal und den Stamm.', breakdown: 'nehmen → nahm.' },
        { german: 'Sie fuhr mit dem Auto nach Hamburg.', english: 'Gruppe a → u.', breakdown: 'fahren → fuhr.' },
        { german: 'Er trug die schweren Kisten in den zweiten Stock.', english: 'Auch tragen gehört zur Gruppe a → u.', breakdown: 'tragen → trug.' },
        { german: 'Vor dem Büro stand eine lange Schlange.', english: 'stehen hat eine ganz eigene Form.', breakdown: 'stehen → stand.' },
        { german: 'Der Zug kam um neun Uhr an.', english: 'Bei trennbaren Verben steht die Vorsilbe am Ende.', breakdown: 'ankommen → kam … an.' },
        { german: 'Ich las den Brief zweimal und verstand ihn trotzdem nicht.', english: 'lesen und verstehen — beide unregelmäßig.', breakdown: 'lesen → las; verstehen → verstand.' }
      ],
      comparisons: [
        {
          concept: 'Unregelmäßiges Präteritum oder Perfekt?',
          explanation: '„Der Zug kam“ steht oft in Texten. „Der Zug ist gekommen“ ist richtig, aber in einem Bericht länger und weniger üblich.'
        },
        {
          concept: 'Regelmäßig oder unregelmäßig?',
          explanation: 'Regelmäßig heißt: Stamm + -te (machte). Unregelmäßig heißt: neuer Vokal, kein -te (kam). Es gibt nie beides zusammen.'
        },
        {
          concept: 'Die häufigsten Vokalgruppen',
          explanation: 'ei → ie (blieb, schrieb) · i → a (fand, trank) · e → a (gab, nahm, sprach) · a → u (fuhr, trug) · ie/ü → o (flog, verlor).'
        },
        {
          concept: 'Präteritum und Partizip II',
          explanation: 'Oft hat das Partizip II den gleichen Vokal: schrieb – geschrieben, flog – geflogen, fand – gefunden. Lerne beide Formen zusammen.'
        }
      ],
      quickSummary: [
        'Unregelmäßige Verben ändern im Präteritum den Stamm.',
        'ich und er/sie/es stehen ohne Endung.',
        'Häufig: ging, kam, fand, schrieb, blieb, bekam.',
        'Zum Lesen auf B1 musst du diese Formen erkennen.',
        'Die Reihe: —, -st, —, -en, -t, -en.',
        'Nie ein -te. Das gehört zu den regelmäßigen Verben.',
        'Gruppen helfen: ei → ie, i → a, e → a, a → u.',
        'Eine Vorsilbe ändert nichts: kam, bekam, kam … an.',
        'Lerne drei Formen: gehen – ging – gegangen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „gehen“?',
          answer: 'ging',
          explanation: '„gehen“ ist unregelmäßig.'
        },
        {
          question: 'Wie lautet die ganze Reihe von „gehen“ im Präteritum?',
          answer: 'ging, gingst, ging, gingen, gingt, gingen',
          explanation: 'ich und er/sie/es stehen ohne Endung.',
        },
        {
          question: 'Bekommen unregelmäßige Verben ein -te?',
          answer: 'Nein, nie.',
          explanation: 'Das -te gehört nur zu den regelmäßigen Verben.'
        },
        {
          question: 'Welche Verben gehören zur Gruppe ei → ie?',
          answer: 'bleiben → blieb, schreiben → schrieb, steigen → stieg, scheinen → schien.',
          explanation: 'Gruppen zu lernen ist leichter als einzelne Wörter.'
        },
        {
          question: 'Welche Verben gehören zur Gruppe i → a?',
          answer: 'finden → fand, trinken → trank, singen → sang, beginnen → begann.',
          explanation: 'Der Vokal i wird im Präteritum zu a.'
        },
        {
          question: 'Welche Verben gehören zur Gruppe e → a?',
          answer: 'geben → gab, nehmen → nahm, sprechen → sprach, lesen → las.',
          explanation: 'Eine sehr große und sehr häufige Gruppe.'
        },
        {
          question: 'Welche Verben gehören zur Gruppe a → u?',
          answer: 'fahren → fuhr, tragen → trug, schlagen → schlug.',
          explanation: 'Der Vokal a wird im Präteritum zu u.'
        },
        {
          question: 'Wie heißt „bekommen“ im Präteritum?',
          answer: 'bekam',
          explanation: 'Eine Vorsilbe ändert die Form nicht: kommen → kam.'
        },
        {
          question: 'Wo steht die Vorsilbe bei „ankommen“ im Präteritum?',
          answer: 'Am Satzende: Der Zug kam um neun Uhr an.',
          explanation: 'Trennbare Verben trennen sich auch im Präteritum.'
        },
        {
          question: 'Welche drei Formen solltest du immer zusammen lernen?',
          answer: 'Infinitiv, Präteritum, Partizip II: gehen – ging – gegangen.',
          explanation: 'Oft hilft der Vokal: schrieb – geschrieben.'
        },
        {
          question: 'Wie heißt „stehen“ im Präteritum?',
          answer: 'stand',
          explanation: 'stehen hat eine ganz eigene Form, wie gehen und tun.'
        },
        {
          question: 'Was ist auf B1 beim Lesen besonders wichtig?',
          answer: 'Diese Formen zu erkennen.',
          explanation: 'In Berichten und Geschichten stehen sie überall.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Zug ___ zu spät. (kommen)',
          answer: 'kam',
          explanation: 'kommen → kam.'
        },
        {
          sentence: 'Ich ___ die Adresse nicht sofort. (finden, Präteritum)',
          answer: 'fand',
          explanation: 'Gruppe i → a: finden → fand.'
        },
        {
          sentence: 'Sie ___ eine Beschwerde an den Kundenservice. (schreiben, Präteritum)',
          answer: 'schrieb',
          explanation: 'Gruppe ei → ie: schreiben → schrieb.'
        },
        {
          sentence: 'Wir ___ nach dem Termin nach Hause. (gehen, Präteritum)',
          answer: 'gingen',
          explanation: 'Bei „wir“ kommt die Endung -en dazu.'
        },
        {
          sentence: 'Er ___ wegen des Streiks zu Hause. (bleiben, Präteritum)',
          answer: 'blieb',
          explanation: 'Gruppe ei → ie, ohne Endung bei er/sie/es.'
        },
        {
          sentence: 'Du ___ damals jeden Tag zu Fuß. (gehen, Präteritum)',
          answer: 'gingst',
          explanation: 'Bei „du“ kommt die Endung -st dazu.'
        },
        {
          sentence: 'Wir ___ im Sommer nach Spanien. (fliegen, Präteritum)',
          answer: 'flogen',
          explanation: 'Gruppe ie → o: fliegen → flog.'
        },
        {
          sentence: 'Ich ___ meinen Ausweis in der U-Bahn. (verlieren, Präteritum)',
          answer: 'verlor',
          explanation: 'verlieren → verlor, ohne Endung bei „ich“.'
        },
        {
          sentence: 'Wir ___ einen Kaffee im Café. (trinken, Präteritum)',
          answer: 'tranken',
          explanation: 'Gruppe i → a: trinken → trank, bei „wir“ mit -en.'
        },
        {
          sentence: 'Sie ___ mir die Unterlagen zurück. (geben, Präteritum)',
          answer: 'gab',
          explanation: 'Gruppe e → a: geben → gab.'
        },
        {
          sentence: 'Ich ___ den früheren Zug. (nehmen, Präteritum)',
          answer: 'nahm',
          explanation: 'nehmen → nahm, ohne Endung bei „ich“.'
        },
        {
          sentence: 'Sie ___ mit dem Auto nach Hamburg. (fahren, Präteritum)',
          answer: 'fuhr',
          explanation: 'Gruppe a → u: fahren → fuhr.'
        },
        {
          sentence: 'Er ___ die schweren Kisten nach oben. (tragen, Präteritum)',
          answer: 'trug',
          explanation: 'Gruppe a → u: tragen → trug.'
        },
        {
          sentence: 'Vor dem Büro ___ eine lange Schlange. (stehen, Präteritum)',
          answer: 'stand',
          explanation: 'stehen hat eine eigene Form: stand.'
        },
        {
          sentence: 'Ich ___ später eine Antwort vom Amt. (bekommen, Präteritum)',
          answer: 'bekam',
          explanation: 'Eine Vorsilbe ändert nichts: kommen → kam.'
        },
        {
          sentence: 'Der Zug ___ pünktlich um neun Uhr an. (ankommen, Präteritum)',
          answer: 'kam',
          explanation: 'Trennbar: kam … an. Die Vorsilbe steht am Ende.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das richtige Präteritum von „finden“.',
          options: ['findete', 'fand', 'gefundet'],
          correctIndex: 1,
          explanation: 'finden → fand.'
        },
        {
          question: 'Welche Reihe von „gehen“ ist richtig?',
          options: [
            'ich ging, du gingst, er ging',
            'ich ginge, du gingst, er gingt',
            'ich gingte, du gingtest, er gingte'
          ],
          correctIndex: 0,
          explanation: 'ich und er/sie/es stehen ohne Endung; „du“ bekommt -st.'
        },
        {
          question: 'Welche Form von „schreiben“ ist richtig?',
          options: ['schriebte', 'schrieb', 'schreibte'],
          correctIndex: 1,
          explanation: 'Unregelmäßige Verben bekommen nie ein -te.'
        },
        {
          question: 'Zu welcher Gruppe gehört „bleiben → blieb“?',
          options: ['ei → ie', 'i → a', 'a → u'],
          correctIndex: 0,
          explanation: 'Wie schreiben → schrieb und steigen → stieg.'
        },
        {
          question: 'Zu welcher Gruppe gehört „trinken → trank“?',
          options: ['ei → ie', 'i → a', 'e → a'],
          correctIndex: 1,
          explanation: 'Wie finden → fand und singen → sang.'
        },
        {
          question: 'Welche Form von „nehmen“ ist richtig?',
          options: ['nehmte', 'nahm', 'nehmete'],
          correctIndex: 1,
          explanation: 'Gruppe e → a: nehmen → nahm.'
        },
        {
          question: 'Welche Form von „fahren“ ist richtig?',
          options: ['fahrte', 'fuhr', 'fahrete'],
          correctIndex: 1,
          explanation: 'Gruppe a → u: fahren → fuhr.'
        },
        {
          question: 'Welche Form von „bekommen“ ist richtig?',
          options: ['bekommte', 'bekam', 'bekamte'],
          correctIndex: 1,
          explanation: 'Eine Vorsilbe ändert die Form nicht: kommen → kam.'
        },
        {
          question: 'Welcher Satz mit „ankommen“ ist richtig?',
          options: [
            'Der Zug ankam um neun Uhr.',
            'Der Zug kam um neun Uhr an.',
            'Der Zug kam an um neun Uhr.'
          ],
          correctIndex: 1,
          explanation: 'Bei trennbaren Verben steht die Vorsilbe am Satzende.'
        },
        {
          question: 'Welche Form passt für „wir“? (gehen)',
          options: ['wir ging', 'wir gingen', 'wir gingt'],
          correctIndex: 1,
          explanation: 'Bei „wir“ kommt die Endung -en dazu.'
        },
        {
          question: 'Welches Verb ist unregelmäßig?',
          options: ['warten', 'arbeiten', 'sprechen', 'telefonieren'],
          correctIndex: 2,
          explanation: 'sprechen → sprach. Die anderen drei bekommen -te.'
        },
        {
          question: 'Welche Form von „stehen“ ist richtig?',
          options: ['stehte', 'stand', 'stund'],
          correctIndex: 1,
          explanation: 'stehen hat eine ganz eigene Form: stand.'
        },
        {
          question: 'Welche Form von „lesen“ ist richtig?',
          options: ['las', 'leste', 'lies'],
          correctIndex: 0,
          explanation: 'Gruppe e → a: lesen → las.'
        },
        {
          question: 'Welche drei Formen gehören zusammen?',
          options: [
            'gehen – gehte – gegangen',
            'gehen – ging – gegangen',
            'gehen – ging – geght'
          ],
          correctIndex: 1,
          explanation: 'Infinitiv – Präteritum – Partizip II.'
        },
        {
          question: 'Welche Form von „verlieren“ ist richtig?',
          options: ['verlierte', 'verlor', 'verloren'],
          correctIndex: 1,
          explanation: '„verloren“ ist das Partizip II, „verlor“ das Präteritum.'
        },
        {
          question: 'Woran erkennst du ein regelmäßiges Verb im Präteritum?',
          options: ['am neuen Vokal', 'am -te', 'am ge-'],
          correctIndex: 1,
          explanation: 'machte, wartete, telefonierte. Unregelmäßige haben nie ein -te.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib im Präteritum: Sie schreibt eine E-Mail.',
          correctAnswer: 'Sie schrieb eine E-Mail.',
          explanation: 'schreiben → schrieb.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich finde die Adresse nicht.',
          correctAnswer: 'Ich fand die Adresse nicht.',
          explanation: 'Gruppe i → a: finden → fand.'
        },
        {
          prompt: 'Schreib im Präteritum: Wir gehen nach Hause.',
          correctAnswer: 'Wir gingen nach Hause.',
          explanation: 'Bei „wir“ kommt die Endung -en dazu.'
        },
        {
          prompt: 'Schreib im Präteritum: Der Zug kommt um neun Uhr an.',
          correctAnswer: 'Der Zug kam um neun Uhr an.',
          explanation: 'Trennbar: kam … an.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich nehme den früheren Zug.',
          correctAnswer: 'Ich nahm den früheren Zug.',
          explanation: 'Gruppe e → a: nehmen → nahm.'
        },
        {
          prompt: 'Schreib im Präteritum: Sie fährt mit dem Auto nach Hamburg.',
          correctAnswer: 'Sie fuhr mit dem Auto nach Hamburg.',
          explanation: 'Gruppe a → u: fahren → fuhr.'
        },
        {
          prompt: 'Schreib im Präteritum: Wir trinken einen Kaffee.',
          correctAnswer: 'Wir tranken einen Kaffee.',
          explanation: 'Gruppe i → a, bei „wir“ mit -en.'
        },
        {
          prompt: 'Schreib im Präteritum: Ich bekomme eine Antwort vom Amt.',
          correctAnswer: 'Ich bekam eine Antwort vom Amt.',
          explanation: 'bekommen → bekam, ohne Endung bei „ich“.'
        },
        {
          prompt: 'Schreib im Präteritum: Er bleibt wegen des Streiks zu Hause.',
          correctAnswer: 'Er blieb wegen des Streiks zu Hause.',
          explanation: 'Gruppe ei → ie, ohne Endung bei er/sie/es.'
        }
      ]
    },
    reviewCards: [
      { front: 'gehen, kommen, finden im Präteritum', back: 'ging, kam, fand' },
      { front: 'schreiben, bleiben, bekommen im Präteritum', back: 'schrieb, blieb, bekam' },
      { front: 'Die Reihe', back: 'ging, gingst, ging, gingen, gingt, gingen — ich und er ohne Endung.' },
      { front: 'Kein -te', back: 'Unregelmäßige Verben bekommen nie ein -te.' },
      { front: 'Gruppe ei → ie', back: 'bleiben → blieb, schreiben → schrieb, steigen → stieg, scheinen → schien' },
      { front: 'Gruppe i → a', back: 'finden → fand, trinken → trank, singen → sang, beginnen → begann' },
      { front: 'Gruppe e → a', back: 'geben → gab, nehmen → nahm, sprechen → sprach, lesen → las, essen → aß' },
      { front: 'Gruppe a → u', back: 'fahren → fuhr, tragen → trug, schlagen → schlug' },
      { front: 'Gruppe ie/ü → o', back: 'fliegen → flog, verlieren → verlor, ziehen → zog, lügen → log' },
      { front: 'Eigene Formen', back: 'gehen → ging, stehen → stand, sein → war, tun → tat' },
      { front: 'Vorsilben', back: 'kommen → kam, bekommen → bekam, ankommen → kam … an' },
      { front: 'Immer drei Formen lernen', back: 'gehen – ging – gegangen · schreiben – schrieb – geschrieben' }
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
    estimatedMinutes: 38,
    prerequisites: ['a2-praeteritum-sein-haben-modals'],
    tags: ['modal verbs', 'präteritum', 'past tense', 'entschuldigung'],
    lesson: {
      overview: 'Die Modalverben stehen sehr oft im Präteritum — beim Sprechen und beim Schreiben.',
      coreRule: 'Das Modalverb im Präteritum steht auf Position 2. Das Hauptverb steht als Infinitiv am Ende.',
      detailedExplanation: [
        'können → konnte: Du hattest die Möglichkeit oder die Fähigkeit.',
        'müssen → musste: Es war notwendig.',
        'wollen → wollte: Das war dein Plan.',
        'dürfen → durfte: Du hattest die Erlaubnis.',
        'sollen → sollte: Ein Rat, eine Erwartung oder eine Anweisung.',
        'mögen → mochte: Du fandest etwas gut. Hier steht oft kein zweites Verb.',
        'Achtung: Im Präteritum verlieren alle Modalverben den Umlaut. müssen → musste, können → konnte, dürfen → durfte, mögen → mochte.',
        'Nur wollen und sollen haben nie einen Umlaut. Ihre Formen sind deshalb leicht: wollte, sollte.',
        'Die Endungen sind bei allen gleich: konnte, konntest, konnte, konnten, konntet, konnten.',
        'Wie bei jedem Präteritum sind die Formen für ich und er/sie/es gleich.',
        'Im Hauptsatz steht das Modalverb auf Position 2 und der Infinitiv ganz am Ende: Ich musste gestern länger arbeiten.',
        'Im Nebensatz rutscht das Modalverb ans Ende, hinter den Infinitiv: ..., weil ich gestern länger arbeiten musste.',
        'Bei einem trennbaren Verb bleibt der Infinitiv am Ende zusammen: Ich musste den Termin absagen.',
        'Man kann Modalverben auch im Perfekt bilden: Ich habe arbeiten müssen. Das ist richtig, aber lang und selten.',
        'Nimm auf B1 fast immer das Präteritum. Es ist kürzer und klingt völlig normal.',
        'Vorsicht: konnte und könnte sehen ähnlich aus. konnte ist Vergangenheit, könnte ist höflich oder unsicher.',
        'Das Gleiche gilt für musste und müsste, wollte und wollte (gleich), durfte und dürfte.',
        'Sehr häufig sind Entschuldigungen: Ich konnte leider nicht kommen. Ich musste zum Arzt.',
        'Mit sollte erzählst du oft von einer Erwartung: Ich sollte den Antrag bis Freitag schicken.'
      ],
      structurePatterns: [
        'Ich konnte nicht kommen.',
        'Wir mussten lange warten.',
        'Sie wollte einen Termin machen.',
        'Er durfte früher gehen.',
        'Du solltest die Versicherung anrufen.',
        'Hauptsatz: Subjekt + Modalverb (Position 2) + Rest + Infinitiv (Ende)',
        'Nebensatz: ..., weil ich länger arbeiten musste.',
        'Trennbares Verb: Ich musste den Termin absagen.',
        'Entschuldigung: Ich konnte leider nicht kommen, weil ich zum Arzt musste.'
      ],
      memoryTips: [
        'Modalverb im Präteritum + Infinitiv am Ende — das ist die einfachste Lösung auf B1.',
        'konnte und musste brauchst du jeden Tag.',
        'Im Präteritum gibt es nie einen Umlaut: musste, konnte, durfte, mochte.',
        'Ein Umlaut bedeutet Konjunktiv II: könnte, müsste, dürfte — also höflich, nicht Vergangenheit.',
        'Im Nebensatz steht das Modalverb ganz hinten, hinter dem Infinitiv.',
        'Nimm das Präteritum, nicht das Perfekt. „Ich musste“ statt „Ich habe müssen“.'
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
        },
        {
          mistake: 'Ich müsste gestern länger arbeiten.',
          whyWrong: 'Mit Umlaut ist es Konjunktiv II. Die Vergangenheit hat keinen Umlaut.',
          correctForm: 'Ich musste gestern länger arbeiten.'
        },
        {
          mistake: 'Ich könnte leider nicht kommen.',
          whyWrong: '„könnte“ ist höflich oder unsicher. Für die Vergangenheit brauchst du „konnte“.',
          correctForm: 'Ich konnte leider nicht kommen.'
        },
        {
          mistake: '..., weil ich gestern musste länger arbeiten.',
          whyWrong: 'Im Nebensatz steht das Modalverb ganz am Ende, hinter dem Infinitiv.',
          correctForm: '..., weil ich gestern länger arbeiten musste.'
        },
        {
          mistake: 'Ich musste den Termin ab sagen.',
          whyWrong: 'Der Infinitiv am Satzende bleibt ein Wort.',
          correctForm: 'Ich musste den Termin absagen.'
        },
        {
          mistake: 'Ich habe gestern länger arbeiten gemusst.',
          whyWrong: 'Im Perfekt steht der Infinitiv „müssen“, nicht das Partizip. Besser ist aber sowieso das Präteritum.',
          correctForm: 'Ich musste gestern länger arbeiten.'
        },
        {
          mistake: 'Ich mögte den alten Kurs sehr.',
          whyWrong: 'mögen wird im Präteritum zu „mochte“.',
          correctForm: 'Ich mochte den alten Kurs sehr.'
        }
      ],
      examples: [
        { german: 'Ich konnte die Datei nicht öffnen.', english: 'Es war nicht möglich — der Infinitiv steht am Ende.', breakdown: 'konnte + Infinitiv.' },
        { german: 'Wir mussten beim Amt lange warten.', english: 'Es war notwendig.', breakdown: 'mussten + Infinitiv.' },
        { german: 'Sie wollte den Termin verschieben.', english: 'Das war ihr Plan.', breakdown: 'wollte + Infinitiv.' },
        { german: 'Er durfte wegen der Krankheit zu Hause bleiben.', english: 'Er hatte die Erlaubnis.', breakdown: 'durfte + Infinitiv.' },
        { german: 'Du solltest die Rechnung sofort bezahlen.', english: '„solltest“ gibt einen Rat oder eine Anweisung.', breakdown: 'solltest + Infinitiv.' },
        { german: 'Ich mochte den alten Kurs sehr.', english: 'mögen → mochte. Hier steht kein zweites Verb.', breakdown: 'mögen → mochte.' },
        { german: 'Du konntest damals schon ziemlich gut Deutsch.', english: 'Bei „du“ kommt die Endung -st dazu.', breakdown: 'können → konntest.' },
        { german: 'Ihr durftet im alten Büro nicht telefonieren.', english: 'Bei „ihr“ kommt die Endung -t dazu.', breakdown: 'dürfen → durftet.' },
        { german: 'Ich musste den Termin leider absagen.', english: 'Das trennbare Verb bleibt am Ende ein Wort.', breakdown: 'musste + absagen (Infinitiv).' },
        { german: 'Ich konnte nicht kommen, weil ich zum Arzt musste.', english: 'Im Nebensatz steht das Modalverb ganz hinten.', breakdown: 'Hauptsatz: konnte; Nebensatz: musste am Ende.' },
        { german: 'Es tut mir leid, dass ich gestern nicht helfen konnte.', english: 'Auch im dass-Satz rutscht „konnte“ ans Ende.', breakdown: 'helfen konnte = Infinitiv + Modalverb.' },
        { german: 'Ich sollte den Antrag bis Freitag schicken.', english: '„sollte“ zeigt eine Erwartung oder eine Anweisung von außen.', breakdown: 'sollte + Infinitiv.' },
        { german: 'Wir wollten eigentlich früher fahren.', english: '„wollten“ zeigt einen Plan, der nicht geklappt hat.', breakdown: 'wollen → wollten.' },
        { german: 'Als Kind durfte ich abends nicht lange fernsehen.', english: 'Erlaubnis in der Vergangenheit, hier mit einem als-Satz.', breakdown: 'durfte + fernsehen (trennbar, am Ende).' },
        { german: 'Ich konnte den Brief nicht lesen, weil er auf Französisch war.', english: 'konnte = es war nicht möglich.', breakdown: 'konnte + Infinitiv; war = Präteritum von sein.' },
        { german: 'Sie musste das Formular noch einmal ausfüllen.', english: 'Notwendigkeit plus trennbares Verb am Ende.', breakdown: 'musste + ausfüllen.' },
        { german: 'Wir konnten die Wohnung leider nicht besichtigen.', english: 'Bei „wir“ kommt die Endung -en dazu.', breakdown: 'können → konnten.' },
        { german: 'Ich wollte dich anrufen, aber ich hatte keine Zeit.', english: 'Modalverb und „haben“ stehen beide im Präteritum.', breakdown: 'wollte + anrufen; hatte = Präteritum.' }
      ],
      comparisons: [
        {
          concept: 'Modalverb im Perfekt oder im Präteritum?',
          explanation: '„Ich habe arbeiten müssen“ ist richtig. Aber „Ich musste arbeiten“ ist kürzer und viel üblicher.'
        },
        {
          concept: 'konnte oder könnte?',
          explanation: 'konnte = Vergangenheit: Ich konnte gestern nicht kommen. könnte = höflich oder unsicher: Könnten Sie mir helfen? Der Umlaut ist das Signal.'
        },
        {
          concept: 'konnte oder durfte?',
          explanation: 'konnte = es war möglich. durfte = es war erlaubt. Ich konnte nicht schwimmen (ich hatte es nicht gelernt). Ich durfte nicht schwimmen (es war verboten).'
        },
        {
          concept: 'Hauptsatz oder Nebensatz?',
          explanation: 'Hauptsatz: Modalverb auf Position 2, Infinitiv am Ende. Nebensatz: erst der Infinitiv, dann das Modalverb ganz am Ende.'
        }
      ],
      quickSummary: [
        'Modalverben stehen in der Vergangenheit meistens im Präteritum.',
        'Modalverb auf Position 2, Infinitiv am Ende.',
        'konnte = es war möglich.',
        'durfte = es war erlaubt.',
        'Im Präteritum gibt es nie einen Umlaut.',
        'Ein Umlaut heißt Konjunktiv II: könnte, müsste, dürfte.',
        'Die Endungen: -e, -est, -e, -en, -et, -en.',
        'Im Nebensatz steht das Modalverb ganz hinten.',
        'mögen → mochte, sollen → sollte, wollen → wollte.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Präteritum von „müssen“ bei „ich“?',
          answer: 'musste',
          explanation: 'Ich musste.'
        },
        {
          question: 'Wie lautet die ganze Reihe von „können“ im Präteritum?',
          answer: 'konnte, konntest, konnte, konnten, konntet, konnten',
          explanation: 'ich und er/sie/es sind gleich.'
        },
        {
          question: 'Haben die Modalverben im Präteritum einen Umlaut?',
          answer: 'Nein, nie.',
          explanation: 'musste, konnte, durfte, mochte — alle ohne Umlaut.'
        },
        {
          question: 'Was bedeutet ein Umlaut bei einem Modalverb?',
          answer: 'Konjunktiv II — höflich oder unsicher.',
          explanation: 'könnte, müsste, dürfte. Das ist keine Vergangenheit.'
        },
        {
          question: 'Wo steht der Infinitiv im Hauptsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Ich musste gestern länger arbeiten.'
        },
        {
          question: 'Wo steht das Modalverb im Nebensatz?',
          answer: 'Ganz am Ende, hinter dem Infinitiv.',
          explanation: '..., weil ich länger arbeiten musste.'
        },
        {
          question: 'Was ist der Unterschied zwischen konnte und durfte?',
          answer: 'konnte = es war möglich. durfte = es war erlaubt.',
          explanation: 'Ich konnte nicht schwimmen. Ich durfte nicht schwimmen.'
        },
        {
          question: 'Wie heißt „mögen“ im Präteritum?',
          answer: 'mochte',
          explanation: 'Ich mochte den alten Kurs sehr.'
        },
        {
          question: 'Wofür benutzt man „sollte“?',
          answer: 'Für einen Rat oder eine Erwartung von außen.',
          explanation: 'Ich sollte den Antrag bis Freitag schicken.'
        },
        {
          question: 'Was passiert mit einem trennbaren Verb nach einem Modalverb?',
          answer: 'Es bleibt am Ende ein Wort: absagen.',
          explanation: 'Ich musste den Termin absagen.'
        },
        {
          question: 'Perfekt oder Präteritum bei Modalverben?',
          answer: 'Fast immer das Präteritum.',
          explanation: '„Ich musste arbeiten“ statt „Ich habe arbeiten müssen“.'
        },
        {
          question: 'Welche zwei Modalverben haben nie einen Umlaut?',
          answer: 'wollen und sollen.',
          explanation: 'wollte und sollte sind deshalb besonders einfach.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gestern nicht kommen. (können)',
          answer: 'konnte',
          explanation: 'können → konnte.'
        },
        {
          sentence: 'Wir ___ beim Amt lange warten. (müssen, Präteritum)',
          answer: 'mussten',
          explanation: 'müssen → musste, bei „wir“ mit der Endung -n.'
        },
        {
          sentence: 'Sie ___ den Termin verschieben. (wollen, Präteritum)',
          answer: 'wollte',
          explanation: 'wollen → wollte. Das war ihr Plan.'
        },
        {
          sentence: 'Er ___ wegen der Krankheit zu Hause bleiben. (dürfen, Präteritum)',
          answer: 'durfte',
          explanation: 'dürfen → durfte, ohne Umlaut.'
        },
        {
          sentence: 'Du ___ die Rechnung sofort bezahlen. (sollen, Präteritum)',
          answer: 'solltest',
          explanation: 'Bei „du“ kommt die Endung -st dazu.'
        },
        {
          sentence: 'Ich ___ den alten Kurs sehr. (mögen, Präteritum)',
          answer: 'mochte',
          explanation: 'mögen → mochte, ohne Umlaut.'
        },
        {
          sentence: 'Du ___ damals schon gut Deutsch. (können, Präteritum)',
          answer: 'konntest',
          explanation: 'können → konnte, bei „du“ mit -st.'
        },
        {
          sentence: 'Ihr ___ im alten Büro nicht telefonieren. (dürfen, Präteritum)',
          answer: 'durftet',
          explanation: 'Bei „ihr“ kommt die Endung -t dazu.'
        },
        {
          sentence: 'Ich konnte nicht kommen, weil ich zum Arzt ___. (müssen)',
          answer: 'musste',
          explanation: 'Im Nebensatz steht das Modalverb ganz am Ende.'
        },
        {
          sentence: 'Es tut mir leid, dass ich gestern nicht helfen ___. (können)',
          answer: 'konnte',
          explanation: 'Auch im dass-Satz steht das Modalverb hinter dem Infinitiv.'
        },
        {
          sentence: 'Wir ___ eigentlich früher fahren. (wollen, Präteritum)',
          answer: 'wollten',
          explanation: 'Ein Plan, der nicht geklappt hat.'
        },
        {
          sentence: 'Als Kind ___ ich abends nicht lange fernsehen. (dürfen)',
          answer: 'durfte',
          explanation: 'Erlaubnis in der Vergangenheit: durfte.'
        },
        {
          sentence: 'Sie ___ das Formular noch einmal ausfüllen. (müssen, Präteritum)',
          answer: 'musste',
          explanation: 'Notwendigkeit; das trennbare Verb bleibt am Ende zusammen.'
        },
        {
          sentence: 'Wir ___ die Wohnung leider nicht besichtigen. (können, Präteritum)',
          answer: 'konnten',
          explanation: 'Bei „wir“ kommt die Endung -en dazu.'
        },
        {
          sentence: 'Ich ___ dich anrufen, aber ich hatte keine Zeit. (wollen, Präteritum)',
          answer: 'wollte',
          explanation: 'wollen → wollte, ohne Umlaut.'
        },
        {
          sentence: 'Ich ___ den Antrag bis Freitag schicken. (sollen, Präteritum)',
          answer: 'sollte',
          explanation: '„sollte“ zeigt eine Erwartung von außen.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz bedeutet: Du hattest die Erlaubnis, früher zu gehen?',
          options: ['Ich konnte früher gehen.', 'Ich durfte früher gehen.', 'Ich wollte früher gehen.'],
          correctIndex: 1,
          explanation: '„durfte“ zeigt die Erlaubnis.'
        },
        {
          question: 'Welche Form ist die Vergangenheit von „müssen“?',
          options: ['müsste', 'musste', 'gemusst'],
          correctIndex: 1,
          explanation: '„müsste“ ist Konjunktiv II. Die Vergangenheit hat keinen Umlaut.'
        },
        {
          question: 'Welcher Satz ist eine Entschuldigung in der Vergangenheit?',
          options: ['Ich könnte leider nicht kommen.', 'Ich konnte leider nicht kommen.', 'Ich kann leider nicht kommen.'],
          correctIndex: 1,
          explanation: 'Ohne Umlaut: konnte. Mit Umlaut wäre es höflich oder unsicher.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil ich gestern musste länger arbeiten.',
            '..., weil ich gestern länger arbeiten musste.',
            '..., weil ich gestern länger musste arbeiten.'
          ],
          correctIndex: 1,
          explanation: 'Im Nebensatz steht das Modalverb ganz am Ende, hinter dem Infinitiv.'
        },
        {
          question: 'Welcher Satz mit einem trennbaren Verb ist richtig?',
          options: ['Ich musste den Termin ab sagen.', 'Ich musste den Termin absagen.', 'Ich musste ab den Termin sagen.'],
          correctIndex: 1,
          explanation: 'Der Infinitiv am Satzende bleibt ein Wort.'
        },
        {
          question: 'Welche Reihe von „können“ ist richtig?',
          options: [
            'ich konnte, du konnte, er konntest',
            'ich konnte, du konntest, er konnte',
            'ich konnte, du konntet, er konnten'
          ],
          correctIndex: 1,
          explanation: 'ich und er/sie/es haben im Präteritum die gleiche Form.'
        },
        {
          question: 'Ich ___ nicht schwimmen — es war verboten. Welches Modalverb passt?',
          options: ['konnte', 'durfte', 'wollte'],
          correctIndex: 1,
          explanation: 'Verboten heißt: keine Erlaubnis. Also „durfte nicht“.'
        },
        {
          question: 'Ich ___ nicht schwimmen — ich hatte es nie gelernt. Welches Modalverb passt?',
          options: ['konnte', 'durfte', 'sollte'],
          correctIndex: 0,
          explanation: 'Keine Fähigkeit heißt: es war nicht möglich. Also „konnte nicht“.'
        },
        {
          question: 'Welche Form von „mögen“ ist richtig?',
          options: ['mögte', 'mochte', 'möchte'],
          correctIndex: 1,
          explanation: '„möchte“ ist höflich für die Gegenwart. Die Vergangenheit ist „mochte“.'
        },
        {
          question: 'Welcher Satz zeigt einen Plan, der nicht geklappt hat?',
          options: ['Wir mussten früher fahren.', 'Wir wollten eigentlich früher fahren.', 'Wir durften früher fahren.'],
          correctIndex: 1,
          explanation: '„wollten“ zeigt die Absicht, „eigentlich“ zeigt: es kam anders.'
        },
        {
          question: 'Welche Form passt für „ihr“? (dürfen)',
          options: ['ihr durftet', 'ihr durfte', 'ihr durftest'],
          correctIndex: 0,
          explanation: 'Bei „ihr“ kommt die Endung -t dazu.'
        },
        {
          question: 'Was ist auf B1 die bessere Wahl?',
          options: [
            'Ich habe gestern arbeiten müssen.',
            'Ich musste gestern arbeiten.',
            'Ich bin gestern arbeiten gemusst.'
          ],
          correctIndex: 1,
          explanation: 'Das Präteritum ist kürzer und viel üblicher.'
        },
        {
          question: 'Welches Modalverb passt? Ich ___ den Antrag bis Freitag schicken — so stand es in der E-Mail.',
          options: ['wollte', 'sollte', 'mochte'],
          correctIndex: 1,
          explanation: '„sollte“ zeigt eine Anweisung oder Erwartung von außen.'
        },
        {
          question: 'Welche zwei Modalverben haben nie einen Umlaut?',
          options: ['können und müssen', 'wollen und sollen', 'dürfen und mögen'],
          correctIndex: 1,
          explanation: 'wollte und sollte sehen im Präsens und Präteritum sehr ähnlich aus.'
        },
        {
          question: 'Wo steht der Infinitiv im Hauptsatz?',
          options: ['auf Position 2', 'direkt nach dem Modalverb', 'ganz am Ende'],
          correctIndex: 2,
          explanation: 'Das Modalverb steht auf Position 2, der Infinitiv schließt den Satz.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Ihr musstet lange warten. (mit „wir“)',
          correctAnswer: 'Wir mussten lange warten.',
          explanation: '„mussten“ ist das Modalverb im Präteritum; „warten“ bleibt Infinitiv.'
        },
        {
          prompt: 'Sag als Entschuldigung: Du konntest gestern nicht kommen.',
          correctAnswer: 'Ich konnte gestern nicht kommen.',
          explanation: 'konnte + Infinitiv am Ende.'
        },
        {
          prompt: 'Sag: Du musstest den Termin absagen.',
          correctAnswer: 'Ich musste den Termin absagen.',
          explanation: 'Das trennbare Verb bleibt am Ende ein Wort.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / zum Arzt / müssen.',
          correctAnswer: 'weil ich zum Arzt musste',
          explanation: 'Im Nebensatz steht das Modalverb ganz am Ende.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / länger arbeiten / müssen.',
          correctAnswer: 'weil ich länger arbeiten musste',
          explanation: 'Erst der Infinitiv, dann das Modalverb.'
        },
        {
          prompt: 'Sag: Du wolltest eigentlich früher fahren.',
          correctAnswer: 'Ich wollte eigentlich früher fahren.',
          explanation: 'wollte zeigt einen Plan, der nicht geklappt hat.'
        },
        {
          prompt: 'Sag: Du durftest als Kind abends nicht lange fernsehen.',
          correctAnswer: 'Ich durfte als Kind abends nicht lange fernsehen.',
          explanation: 'durfte = Erlaubnis; fernsehen bleibt am Ende zusammen.'
        },
        {
          prompt: 'Sag: Du solltest den Antrag bis Freitag schicken.',
          correctAnswer: 'Ich sollte den Antrag bis Freitag schicken.',
          explanation: 'sollte zeigt eine Erwartung von außen.'
        },
        {
          prompt: 'Sag: Ihr konntet die Wohnung leider nicht besichtigen. (mit „wir“)',
          correctAnswer: 'Wir konnten die Wohnung leider nicht besichtigen.',
          explanation: 'Bei „wir“ kommt die Endung -en dazu.'
        }
      ]
    },
    reviewCards: [
      { front: 'können/müssen/wollen/dürfen in der Vergangenheit', back: 'konnte, musste, wollte, durfte' },
      { front: 'Satzbau mit Modalverb im Präteritum', back: 'Ich musste lange warten.' },
      { front: 'Die sechs Formen', back: 'konnte, musste, wollte, durfte, sollte, mochte' },
      { front: 'Kein Umlaut', back: 'Im Präteritum nie: musste, konnte, durfte, mochte.' },
      { front: 'Umlaut = Konjunktiv II', back: 'könnte, müsste, dürfte — höflich oder unsicher, nicht Vergangenheit.' },
      { front: 'Die Endungen', back: '-e, -est, -e, -en, -et, -en — ich und er sind gleich.' },
      { front: 'Hauptsatz', back: 'Modalverb Position 2, Infinitiv am Ende: Ich musste lange warten.' },
      { front: 'Nebensatz', back: '..., weil ich länger arbeiten musste. — Modalverb ganz hinten.' },
      { front: 'konnte oder durfte?', back: 'konnte = es war möglich. durfte = es war erlaubt.' },
      { front: 'sollte', back: 'Rat oder Erwartung von außen: Ich sollte den Antrag schicken.' },
      { front: 'Trennbares Verb', back: 'Ich musste den Termin absagen. — am Ende ein Wort.' },
      { front: 'Perfekt oder Präteritum?', back: 'Nimm das Präteritum: Ich musste arbeiten.' }
    ],
    relatedTopics: [
      'b1-double-infinitive-basics',
      'b1-wishes-advice-unreal',
      'b1-konjunktiv-ii-polite',
      'b1-perfekt-vs-praeteritum'
    ]
  }),
  createB1Topic({
    id: 'b1-narrative-past-written',
    category: 'Past Tenses',
    title: 'Erzählen im geschriebenen Deutsch',
    shortDescription: 'Mit dem Präteritum kurze Berichte, Geschichten und formelle Beschreibungen schreiben.',
    whyItMatters: 'In der B1-Prüfung und im Alltag schreibst du kurze Berichte, beschreibst Probleme und erzählst, was passiert ist.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b1-regular-praeteritum', 'b1-irregular-praeteritum'],
    tags: ['writing', 'narration', 'präteritum', 'bericht', 'prüfung'],
    lesson: {
      overview: 'Im geschriebenen Deutsch erzählt man die Ereignisse meistens im Präteritum — eines nach dem anderen.',
      coreRule: 'Nimm das Präteritum für eine Kette von Ereignissen in einem Text, besonders in Berichten und formellen Beschreibungen.',
      detailedExplanation: [
        'Das Präteritum klingt in einem Text kurz und geordnet.',
        'Zeit-Konnektoren bringen Ordnung: zuerst, dann, danach, später, schließlich.',
        'Man braucht es für Berichte über Verspätungen, Unfälle, Probleme mit dem Service und offizielle Abläufe.',
        'Wenn der Text persönlicher ist, darfst du auch Perfekt dazwischen benutzen.',
        'Das Ziel ist Klarheit, nicht schöner Stil.',
        'Ein guter Bericht hat drei Teile: die Situation am Anfang, die Ereignisse in der Mitte, das Ergebnis am Schluss.',
        'Am Anfang beschreibst du den Rahmen. Dafür passen war, hatte und es gab: Am Montag war ich im Büro.',
        'In der Mitte kommen die Ereignisse. Jedes Ereignis bekommt einen kurzen Satz im Präteritum.',
        'Am Schluss steht das Ergebnis oder deine Bitte: Schließlich bekam ich eine Bestätigung.',
        'Achtung bei den Konnektoren: zuerst, dann, danach und schließlich stehen auf Position 1. Danach kommt sofort das Verb.',
        'Also heißt es: Dann rief ich an. Nicht: Dann ich rief an.',
        'Nicht jeder Satz braucht einen Konnektor. Zu viele „dann“ hintereinander wirken monoton.',
        'Für einen Grund nimmst du weil oder da: Ich rief an, weil die Rechnung falsch war.',
        'Für einen Gegensatz nimmst du aber oder obwohl: Ich wartete lange, aber niemand antwortete.',
        'In offiziellen Berichten steht oft das Passiv im Präteritum: Der Fehler wurde korrigiert.',
        'Das Passiv ist praktisch, wenn die handelnde Person nicht wichtig ist.',
        'Mit dem Plusquamperfekt zeigst du, dass etwas noch früher passiert war: Ich hatte schon bezahlt, als die Mahnung kam.',
        'Schreib kurze Sätze. Zwei kurze Sätze sind fast immer besser als ein langer Satz mit vielen Kommas.',
        'Für die B1-Prüfung gilt: klare Reihenfolge, passende Konnektoren, eine Zeitform durchhalten.'
      ],
      structurePatterns: [
        'Zuerst + Präteritum.',
        'Dann + Präteritum.',
        'Später + Präteritum.',
        'Schließlich + Präteritum.',
        'Rahmen am Anfang: Am Montag war ich im Büro.',
        'Konnektor auf Position 1 + Verb + Subjekt: Danach schrieb ich eine E-Mail.',
        'Grund: ..., weil die Rechnung falsch war.',
        'Passiv im Bericht: Der Fehler wurde sofort korrigiert.',
        'Noch früher: Ich hatte schon bezahlt, als die Mahnung kam.'
      ],
      memoryTips: [
        'Denk beim Schreiben an eine Zeitleiste: Was war zuerst, was danach?',
        'Schreib kurze, klare Sätze — nicht einen langen Satz mit allem drin.',
        'Struktur: Rahmen — Ereignisse — Ergebnis.',
        'Nach einem Konnektor auf Position 1 kommt sofort das Verb.',
        'Benutze nicht in jedem Satz einen Konnektor. Das wirkt sonst monoton.',
        'Halte eine Zeitform durch. Wechsle nur mit Grund.'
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
        },
        {
          mistake: 'Dann ich rief den Kundenservice an.',
          whyWrong: '„Dann“ steht auf Position 1. Danach kommt sofort das Verb.',
          correctForm: 'Dann rief ich den Kundenservice an.'
        },
        {
          mistake: 'Zuerst … Dann … Dann … Dann …',
          whyWrong: 'Immer der gleiche Konnektor wirkt monoton.',
          correctForm: 'Zuerst … Danach … Später … Schließlich …'
        },
        {
          mistake: 'Ich rief an, weil die Rechnung falsch gewesen ist.',
          whyWrong: 'Im Bericht passt „war“ besser als das Perfekt von sein.',
          correctForm: 'Ich rief an, weil die Rechnung falsch war.'
        },
        {
          mistake: 'Schließlich man korrigierte den Fehler.',
          whyWrong: 'Auch nach „schließlich“ steht das Verb direkt auf Position 2.',
          correctForm: 'Schließlich wurde der Fehler korrigiert.'
        },
        {
          mistake: 'Einen Bericht in einem einzigen langen Satz schreiben.',
          whyWrong: 'Der Leser verliert die Reihenfolge, und Fehler fallen mehr auf.',
          correctForm: 'Zuerst prüfte ich die Rechnung. Dann rief ich an.'
        },
        {
          mistake: 'Am Anfang eines Berichts sofort mit dem ersten Ereignis starten.',
          whyWrong: 'Ohne Rahmen weiß der Leser nicht, wann und wo alles passierte.',
          correctForm: 'Am Montag war ich im Büro. Zuerst prüfte ich die Rechnung.'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: 'So beginnt eine Zeitleiste im Text.', breakdown: '„Zuerst“ auf Position 1, danach das Verb.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Nach „dann“ steht sofort das Verb.', breakdown: 'anrufen → rief … an.' },
        { german: 'Danach erklärte ich das Problem.', english: 'Regelmäßiges Präteritum: erklär + te.', breakdown: 'erklären → erklärte.' },
        { german: 'Später bekam ich eine Bestätigung per E-Mail.', english: 'Unregelmäßig: bekommen → bekam.', breakdown: 'bekommen → bekam.' },
        { german: 'Schließlich wurde der Fehler korrigiert.', english: 'Hier steht das Passiv — wer den Fehler korrigiert hat, ist nicht wichtig.', breakdown: 'wurde + Partizip II = Passiv im Präteritum.' },
        { german: 'Am Ende war alles geklärt.', english: '„war“ beschreibt am Schluss den Zustand.', breakdown: 'sein → war.' },
        { german: 'Am Montag war ich im Büro und hatte viel zu tun.', english: 'So setzt man am Anfang den Rahmen: wann und wie die Lage war.', breakdown: 'war, hatte = Präteritum für den Rahmen.' },
        { german: 'An diesem Tag gab es ein Problem mit dem Drucker.', english: '„es gab“ passt sehr gut in die Einleitung.', breakdown: 'geben → es gab.' },
        { german: 'Ich rief an, weil die Rechnung falsch war.', english: 'Mit „weil“ nennst du den Grund im Bericht.', breakdown: 'weil-Satz mit „war“ am Ende.' },
        { german: 'Ich wartete lange, aber niemand antwortete.', english: '„aber“ zeigt den Gegensatz und verbindet zwei Hauptsätze.', breakdown: 'warten → wartete; antworten → antwortete.' },
        { german: 'Obwohl ich dreimal schrieb, bekam ich keine Antwort.', english: '„obwohl“ ist der stärkere Gegensatz und schickt das Verb ans Ende.', breakdown: 'obwohl-Satz auf Position 1.' },
        { german: 'Der Mitarbeiter versprach mir eine schnelle Lösung.', english: 'Ein Ereignis in der Mitte des Berichts.', breakdown: 'versprechen → versprach.' },
        { german: 'Ich hatte schon bezahlt, als die Mahnung kam.', english: 'Das Plusquamperfekt zeigt: Das war noch früher.', breakdown: 'hatte bezahlt = Plusquamperfekt; kam = Präteritum.' },
        { german: 'Der Antrag wurde am selben Tag bearbeitet.', english: 'Passiv im Präteritum — typisch für offizielle Berichte.', breakdown: 'wurde + bearbeitet.' },
        { german: 'Nach einer Woche schrieb ich noch einmal.', english: 'Auch eine Zeitangabe kann auf Position 1 stehen.', breakdown: 'Zeitangabe + Verb + Subjekt.' },
        { german: 'Leider änderte sich nichts an der Situation.', english: 'Ein Reflexivverb im Präteritum.', breakdown: 'sich ändern → änderte sich.' },
        { german: 'Ich bitte Sie deshalb um eine schriftliche Bestätigung.', english: 'Am Schluss steht oft eine Bitte — hier im Präsens.', breakdown: 'Der Schlusssatz wechselt bewusst in die Gegenwart.' },
        { german: 'Zuerst prüfte ich die Rechnung. Dann rief ich an. Schließlich bekam ich mein Geld zurück.', english: 'Drei kurze Sätze sind klarer als ein langer Satz.', breakdown: 'Rahmen — Ereignisse — Ergebnis.' }
      ],
      comparisons: [
        {
          concept: 'Die Zeitleiste',
          explanation: 'Präteritum plus Konnektoren ergibt eine klare Zeitleiste — perfekt für E-Mails, Berichte und Prüfungsaufgaben.'
        },
        {
          concept: 'Der Aufbau eines Berichts',
          explanation: 'Rahmen (war, hatte, es gab) — Ereignisse (Präteritum plus Konnektoren) — Ergebnis oder Bitte am Schluss.'
        },
        {
          concept: 'aber oder obwohl?',
          explanation: 'aber verbindet zwei Hauptsätze: Ich wartete, aber niemand kam. obwohl macht einen Nebensatz: Obwohl ich wartete, kam niemand.'
        },
        {
          concept: 'Aktiv oder Passiv im Bericht?',
          explanation: 'Aktiv, wenn du selbst handelst: Ich schrieb eine E-Mail. Passiv, wenn die Person egal ist: Der Fehler wurde korrigiert.'
        }
      ],
      quickSummary: [
        'In geschriebenen Erzählungen steht meistens das Präteritum.',
        'Konnektoren geben dem Text Ordnung.',
        'Bleib bei einer Zeitform.',
        'Klar ist besser als kompliziert.',
        'Aufbau: Rahmen — Ereignisse — Ergebnis.',
        'Konnektor auf Position 1 → das Verb kommt sofort danach.',
        'Nicht jeder Satz braucht einen Konnektor.',
        'Passiv im Präteritum passt gut in offizielle Berichte.',
        'Plusquamperfekt zeigt: Das war noch früher.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Nenne drei Konnektoren zum Erzählen.',
          answer: 'zuerst, dann, danach',
          explanation: 'Auch „später“ und „schließlich“ sind sehr nützlich.'
        },
        {
          question: 'Aus welchen drei Teilen besteht ein guter Bericht?',
          answer: 'Rahmen, Ereignisse, Ergebnis.',
          explanation: 'Am Montag war ich im Büro. — Zuerst … Dann … — Schließlich bekam ich eine Antwort.'
        },
        {
          question: 'Welche Verben passen gut in den Rahmen am Anfang?',
          answer: 'war, hatte und es gab.',
          explanation: 'Sie beschreiben die Situation, nicht die Ereignisse.'
        },
        {
          question: 'Was kommt direkt nach „Dann“ am Satzanfang?',
          answer: 'Das Verb.',
          explanation: 'Dann rief ich an. Nicht: Dann ich rief an.'
        },
        {
          question: 'Braucht jeder Satz einen Konnektor?',
          answer: 'Nein. Zu viele wirken monoton.',
          explanation: 'Wechsle ab: zuerst, danach, später, schließlich.'
        },
        {
          question: 'Mit welchem Wort nennst du im Bericht einen Grund?',
          answer: 'Mit „weil“ oder „da“.',
          explanation: 'Ich rief an, weil die Rechnung falsch war.'
        },
        {
          question: 'Was ist der Unterschied zwischen „aber“ und „obwohl“?',
          answer: '„aber“ verbindet Hauptsätze, „obwohl“ macht einen Nebensatz.',
          explanation: 'Ich wartete, aber niemand kam. — Obwohl ich wartete, kam niemand.'
        },
        {
          question: 'Wann nimmst du im Bericht das Passiv?',
          answer: 'Wenn die handelnde Person nicht wichtig ist.',
          explanation: 'Der Fehler wurde korrigiert.'
        },
        {
          question: 'Wie bildet man das Passiv im Präteritum?',
          answer: 'wurde + Partizip II.',
          explanation: 'Der Antrag wurde am selben Tag bearbeitet.'
        },
        {
          question: 'Wofür brauchst du im Bericht das Plusquamperfekt?',
          answer: 'Für etwas, das noch früher passiert war.',
          explanation: 'Ich hatte schon bezahlt, als die Mahnung kam.'
        },
        {
          question: 'Lange Sätze oder kurze Sätze im Bericht?',
          answer: 'Kurze Sätze.',
          explanation: 'Sie sind klarer, und du machst weniger Fehler.'
        },
        {
          question: 'Worauf achtet man in der B1-Prüfung beim Schreiben?',
          answer: 'Klare Reihenfolge, passende Konnektoren, eine Zeitform durchhalten.',
          explanation: 'Klarheit zählt mehr als komplizierte Sätze.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Dann ___ ich den Kundenservice an. (anrufen, Präteritum)',
          answer: 'rief',
          explanation: 'anrufen → rief … an; die Vorsilbe steht am Ende.'
        },
        {
          sentence: 'Zuerst ___ ich die Kundennummer. (suchen, Präteritum)',
          answer: 'suchte',
          explanation: 'Nach „Zuerst“ kommt sofort das Verb.'
        },
        {
          sentence: 'Danach ___ ich das Problem genau. (erklären, Präteritum)',
          answer: 'erklärte',
          explanation: 'Regelmäßig und untrennbar: erklärte, ohne „ge-“.'
        },
        {
          sentence: 'Später ___ ich eine Bestätigung per E-Mail. (bekommen, Präteritum)',
          answer: 'bekam',
          explanation: 'Unregelmäßig: bekommen → bekam.'
        },
        {
          sentence: 'Am Montag ___ ich im Büro. (sein, Präteritum)',
          answer: 'war',
          explanation: 'Mit „war“ setzt du am Anfang den Rahmen.'
        },
        {
          sentence: 'An diesem Tag ___ es ein Problem mit dem Drucker. (geben, Präteritum)',
          answer: 'gab',
          explanation: '„es gab“ passt sehr gut in die Einleitung.'
        },
        {
          sentence: 'Ich rief an, ___ die Rechnung falsch war. (Grund)',
          answer: 'weil',
          explanation: '„weil“ nennt den Grund und schickt das Verb ans Ende.'
        },
        {
          sentence: 'Ich wartete lange, ___ niemand antwortete. (Gegensatz, Hauptsatz)',
          answer: 'aber',
          explanation: '„aber“ verbindet zwei Hauptsätze.'
        },
        {
          sentence: '___ ich dreimal schrieb, bekam ich keine Antwort. (starker Gegensatz)',
          answer: 'Obwohl',
          explanation: '„obwohl“ macht einen Nebensatz mit dem Verb am Ende.'
        },
        {
          sentence: 'Schließlich ___ der Fehler korrigiert. (Passiv Präteritum)',
          answer: 'wurde',
          explanation: 'Passiv im Präteritum: wurde + Partizip II.'
        },
        {
          sentence: 'Der Antrag ___ am selben Tag bearbeitet. (Passiv Präteritum)',
          answer: 'wurde',
          explanation: 'Die handelnde Person ist hier nicht wichtig.'
        },
        {
          sentence: 'Ich ___ schon bezahlt, als die Mahnung kam. (Plusquamperfekt)',
          answer: 'hatte',
          explanation: 'Das Plusquamperfekt zeigt: Das war noch früher.'
        },
        {
          sentence: 'Der Mitarbeiter ___ mir eine schnelle Lösung. (versprechen, Präteritum)',
          answer: 'versprach',
          explanation: 'Gruppe e → a: versprechen → versprach.'
        },
        {
          sentence: 'Nach einer Woche ___ ich noch einmal. (schreiben, Präteritum)',
          answer: 'schrieb',
          explanation: 'Auch nach einer Zeitangabe steht das Verb sofort.'
        },
        {
          sentence: 'Am Ende ___ alles geklärt. (sein, Präteritum)',
          answer: 'war',
          explanation: '„war“ beschreibt am Schluss den Zustand.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor steht am Schluss einer Erzählung?',
          options: ['zuerst', 'schließlich', 'während'],
          correctIndex: 1,
          explanation: '„schließlich“ nennt das letzte Ereignis.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Dann ich rief den Kundenservice an.', 'Dann rief ich den Kundenservice an.', 'Dann ich den Kundenservice anrief.'],
          correctIndex: 1,
          explanation: '„Dann“ steht auf Position 1, danach kommt sofort das Verb.'
        },
        {
          question: 'Womit beginnt ein guter Bericht?',
          options: ['mit dem Ergebnis', 'mit dem Rahmen', 'mit einer Bitte'],
          correctIndex: 1,
          explanation: 'Erst wann und wo, dann die Ereignisse, dann das Ergebnis.'
        },
        {
          question: 'Welcher Satz passt in den Rahmen am Anfang?',
          options: ['Am Montag war ich im Büro.', 'Dann rief ich an.', 'Schließlich bekam ich mein Geld.'],
          correctIndex: 0,
          explanation: 'Der Rahmen beschreibt die Situation, nicht ein Ereignis.'
        },
        {
          question: 'Welche Konnektoren-Kette ist am besten?',
          options: [
            'Zuerst … Dann … Dann … Dann …',
            'Zuerst … Danach … Später … Schließlich …',
            'Dann … Zuerst … Schließlich … Danach …'
          ],
          correctIndex: 1,
          explanation: 'Abwechslung wirkt besser, und die Reihenfolge muss stimmen.'
        },
        {
          question: 'Welches Wort nennt einen Grund?',
          options: ['aber', 'weil', 'danach'],
          correctIndex: 1,
          explanation: 'Ich rief an, weil die Rechnung falsch war.'
        },
        {
          question: 'Welcher Satz mit „obwohl“ ist richtig?',
          options: [
            'Obwohl ich dreimal schrieb, bekam ich keine Antwort.',
            'Obwohl ich schrieb dreimal, bekam ich keine Antwort.',
            'Obwohl ich dreimal schrieb, ich bekam keine Antwort.'
          ],
          correctIndex: 0,
          explanation: 'Verb am Ende im Nebensatz, danach sofort das Verb im Hauptsatz.'
        },
        {
          question: 'Wie heißt das Passiv im Präteritum?',
          options: ['ist + Partizip II', 'wurde + Partizip II', 'hatte + Partizip II'],
          correctIndex: 1,
          explanation: 'Der Fehler wurde korrigiert.'
        },
        {
          question: 'Wann nimmst du im Bericht das Passiv?',
          options: [
            'wenn du selbst handelst',
            'wenn die handelnde Person nicht wichtig ist',
            'wenn du höflich sein willst'
          ],
          correctIndex: 1,
          explanation: 'Der Antrag wurde bearbeitet — wer, ist egal.'
        },
        {
          question: 'Welcher Satz zeigt, dass etwas noch früher passiert war?',
          options: [
            'Ich bezahlte, als die Mahnung kam.',
            'Ich hatte schon bezahlt, als die Mahnung kam.',
            'Ich habe bezahlt, als die Mahnung kam.'
          ],
          correctIndex: 1,
          explanation: 'Das Plusquamperfekt: hatte + Partizip II.'
        },
        {
          question: 'Was ist im Bericht besser?',
          options: [
            'ein langer Satz mit vielen Kommas',
            'zwei bis drei kurze, klare Sätze',
            'nur Stichwörter'
          ],
          correctIndex: 1,
          explanation: 'Kurze Sätze sind klarer, und du machst weniger Fehler.'
        },
        {
          question: 'Welcher Satz mit „schließlich“ ist richtig?',
          options: ['Schließlich man korrigierte den Fehler.', 'Schließlich wurde der Fehler korrigiert.', 'Schließlich der Fehler wurde korrigiert.'],
          correctIndex: 1,
          explanation: 'Nach „Schließlich“ steht das Verb direkt auf Position 2.'
        },
        {
          question: 'Welche Zeitform nimmst du für die Ereignisse im Bericht?',
          options: ['Präsens', 'Präteritum', 'Plusquamperfekt'],
          correctIndex: 1,
          explanation: 'Das Plusquamperfekt brauchst du nur für das noch Frühere.'
        },
        {
          question: 'Was gehört an den Schluss einer Beschwerde?',
          options: [
            'der Rahmen',
            'das Ergebnis oder eine Bitte',
            'das erste Ereignis'
          ],
          correctIndex: 1,
          explanation: 'Ich bitte Sie deshalb um eine schriftliche Bestätigung.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Schreib: Als Erstes hast du die Rechnung geprüft. (mit „zuerst“, im Präteritum)',
          correctAnswer: 'Zuerst prüfte ich die Rechnung.',
          explanation: '„prüfen“ ist regelmäßig: prüfte. Nach „Zuerst“ kommt sofort das Verb.'
        },
        {
          prompt: 'Schreib im Präteritum mit „dann“: Du rufst den Kundenservice an.',
          correctAnswer: 'Dann rief ich den Kundenservice an.',
          explanation: 'Konnektor auf Position 1, Verb auf Position 2, Vorsilbe am Ende.'
        },
        {
          prompt: 'Schreib den Rahmen: Du warst am Montag im Büro.',
          correctAnswer: 'Am Montag war ich im Büro.',
          explanation: 'Zeitangabe auf Position 1, danach sofort das Verb.'
        },
        {
          prompt: 'Schreib mit „weil“: Du riefst an. Die Rechnung war falsch.',
          correctAnswer: 'Ich rief an, weil die Rechnung falsch war.',
          explanation: 'Im weil-Satz steht „war“ ganz am Ende.'
        },
        {
          prompt: 'Schreib mit „aber“: Du wartetest lange. Niemand antwortete.',
          correctAnswer: 'Ich wartete lange, aber niemand antwortete.',
          explanation: '„aber“ verbindet zwei Hauptsätze; das Verb bleibt auf Position 2.'
        },
        {
          prompt: 'Schreib im Passiv Präteritum mit „schließlich“: Jemand korrigierte den Fehler.',
          correctAnswer: 'Schließlich wurde der Fehler korrigiert.',
          explanation: 'wurde + Partizip II; die handelnde Person fällt weg.'
        },
        {
          prompt: 'Schreib im Plusquamperfekt: Du hattest schon bezahlt. Dann kam die Mahnung.',
          correctAnswer: 'Ich hatte schon bezahlt, als die Mahnung kam.',
          explanation: 'Das Frühere im Plusquamperfekt, das Spätere im Präteritum.'
        },
        {
          prompt: 'Schreib im Präteritum mit „später“: Du bekommst eine Bestätigung.',
          correctAnswer: 'Später bekam ich eine Bestätigung.',
          explanation: 'bekommen → bekam; nach „Später“ kommt sofort das Verb.'
        },
        {
          prompt: 'Schreib den Schlusssatz: Du bittest deshalb um eine schriftliche Bestätigung.',
          correctAnswer: 'Ich bitte Sie deshalb um eine schriftliche Bestätigung.',
          explanation: 'Der Schlusssatz einer Beschwerde steht oft im Präsens.'
        }
      ]
    },
    reviewCards: [
      { front: 'Konnektoren für die Zeitleiste', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Zeitform beim Erzählen im Text', back: 'Präteritum' },
      { front: 'Aufbau eines Berichts', back: 'Rahmen — Ereignisse — Ergebnis' },
      { front: 'Verben für den Rahmen', back: 'war, hatte, es gab' },
      { front: 'Konnektor auf Position 1', back: 'Dann rief ich an. — Verb direkt danach.' },
      { front: 'Grund nennen', back: 'weil oder da: Ich rief an, weil die Rechnung falsch war.' },
      { front: 'aber oder obwohl?', back: 'aber = zwei Hauptsätze. obwohl = Nebensatz mit Verb am Ende.' },
      { front: 'Passiv im Präteritum', back: 'wurde + Partizip II: Der Fehler wurde korrigiert.' },
      { front: 'Wann Passiv?', back: 'Wenn die handelnde Person nicht wichtig ist.' },
      { front: 'Noch früher', back: 'Plusquamperfekt: Ich hatte schon bezahlt, als die Mahnung kam.' },
      { front: 'Satzlänge', back: 'Kurze Sätze. Zwei kurze schlagen einen langen.' },
      { front: 'Schluss einer Beschwerde', back: 'Ergebnis oder Bitte: Ich bitte Sie um eine Bestätigung.' }
    ],
    relatedTopics: [
      'b1-narration-time-connectors',
      'b1-passive-present-praeteritum',
      'b1-plusquamperfekt-intro',
      'b1-formal-emails-complaints'
    ]
  }),
  createB1Topic({
    id: 'b1-plusquamperfekt-intro',
    category: 'Past Tenses',
    title: 'Das Plusquamperfekt — der Anfang',
    shortDescription: 'hatte/war + Partizip II: die Vergangenheit vor der Vergangenheit.',
    whyItMatters: 'Mit dem Plusquamperfekt erklärst du, warum etwas passiert ist — du zeigst, was vorher schon passiert war.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'a2-perfekt-haben-vs-sein'],
    tags: ['plusquamperfekt', 'past tense', 'narration', 'nachdem'],
    lesson: {
      overview: 'Das Plusquamperfekt beschreibt ein Ereignis, das VOR einem anderen Ereignis in der Vergangenheit passiert ist.',
      coreRule: 'Nimm „hatte“ oder „war“ + Partizip II: Ich hatte bezahlt. Ich war gegangen.',
      detailedExplanation: [
        'Das Perfekt sagt: Ich habe bezahlt. Das Plusquamperfekt sagt: Ich hatte bezahlt — also noch früher.',
        'Verben mit „haben“ im Perfekt nehmen „hatte“: Ich hatte bezahlt.',
        'Verben mit „sein“ im Perfekt nehmen „war“: Ich war angekommen.',
        'Die Regel ist also einfach: Du kennst das Perfekt schon. Setze nur das Hilfsverb ins Präteritum.',
        'habe → hatte, bin → war. Das Partizip II bleibt genau gleich.',
        'Die Formen lauten: hatte, hattest, hatte, hatten, hattet, hatten — und war, warst, war, waren, wart, waren.',
        'Im Hauptsatz steht das Hilfsverb auf Position 2 und das Partizip II ganz am Ende.',
        'Im Nebensatz steht das Hilfsverb ganz am Ende, hinter dem Partizip: ..., weil ich schon bezahlt hatte.',
        'Sehr oft steht das Plusquamperfekt mit „nachdem“: Nachdem ich bezahlt hatte, bekam ich eine Quittung.',
        'Bei „nachdem“ gilt eine feste Kombination: Nebensatz im Plusquamperfekt, Hauptsatz im Präteritum oder Perfekt.',
        'Achtung: „nachdem“ heißt nicht „danach“. nachdem ist ein Nebensatz-Konnektor, danach steht auf Position 1 im Hauptsatz.',
        'Auch mit „als“ ist das Plusquamperfekt häufig: Als ich ankam, war der Kurs schon angefangen.',
        'Und mit „weil“ erklärst du einen Grund, der noch weiter zurückliegt: Ich kam zu spät, weil der Zug ausgefallen war.',
        'Wörter wie schon, bereits und vorher passen sehr gut dazu. Sie machen die Reihenfolge noch deutlicher.',
        'Wichtig: Das Plusquamperfekt braucht immer einen zweiten Zeitpunkt. Allein steht es fast nie.',
        'Wenn zwei Ereignisse einfach nacheinander passieren, reicht das Präteritum: Ich stand auf und ging zur Arbeit.',
        'Du brauchst es in Geschichten, in formellen Erklärungen und in Beschwerde-E-Mails.'
      ],
      structurePatterns: [
        'hatte + Partizip II',
        'war + Partizip II',
        'Nachdem + Subjekt + Objekt + Partizip II + hatte/war, Hauptsatz im Präteritum',
        'Hauptsatz im Präteritum, weil + früheres Ereignis im Plusquamperfekt',
        'Hauptsatz: Subjekt + hatte/war (Position 2) + Rest + Partizip II (Ende)',
        'Nebensatz: ..., weil ich die Karte vergessen hatte.',
        'Als + Präteritum, Hauptsatz im Plusquamperfekt: Als ich ankam, war der Kurs schon angefangen.',
        'Mit Signalwort: Ich hatte schon bezahlt, als die Mahnung kam.'
      ],
      memoryTips: [
        'Das Plusquamperfekt ist einen Schritt weiter zurück als die normale Vergangenheit.',
        'Das Hilfsverb wählst du wie im Perfekt — nur im Präteritum: hatte / war.',
        'Kurz: habe → hatte, bin → war. Das Partizip bleibt gleich.',
        'Es braucht immer einen zweiten Zeitpunkt. Ohne Vergleich benutzt man es nicht.',
        'nachdem = Nebensatz. danach = Position 1 im Hauptsatz. Nicht verwechseln.',
        'schon, bereits und vorher sind gute Signalwörter.'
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
        },
        {
          mistake: 'Nachdem ich bezahlt habe, bekam ich eine Quittung.',
          whyWrong: 'Nach „nachdem“ steht die frühere Handlung im Plusquamperfekt.',
          correctForm: 'Nachdem ich bezahlt hatte, bekam ich eine Quittung.'
        },
        {
          mistake: 'Nachdem rief ich den Kundenservice an.',
          whyWrong: '„nachdem“ ist ein Nebensatz-Konnektor. Hier braucht man „danach“.',
          correctForm: 'Danach rief ich den Kundenservice an.'
        },
        {
          mistake: '..., weil ich hatte die Karte vergessen.',
          whyWrong: 'Im Nebensatz steht das Hilfsverb ganz am Ende, hinter dem Partizip.',
          correctForm: '..., weil ich die Karte vergessen hatte.'
        },
        {
          mistake: 'Ich hatte gestern lange gearbeitet.',
          whyWrong: 'Ohne ein zweites Ereignis fehlt der Vergleich. Dann reicht das Perfekt.',
          correctForm: 'Ich habe gestern lange gearbeitet.'
        },
        {
          mistake: 'Ich war die Rechnung bezahlt.',
          whyWrong: 'bezahlen nimmt im Perfekt „haben“, also im Plusquamperfekt „hatte“.',
          correctForm: 'Ich hatte die Rechnung bezahlt.'
        },
        {
          mistake: 'Ich stand auf und war zur Arbeit gegangen.',
          whyWrong: 'Zwei Ereignisse nacheinander brauchen kein Plusquamperfekt.',
          correctForm: 'Ich stand auf und ging zur Arbeit.'
        }
      ],
      examples: [
        { german: 'Ich hatte die Rechnung schon bezahlt.', english: 'bezahlen nimmt „haben“, deshalb hier „hatte“.', breakdown: 'hatte + bezahlt.' },
        { german: 'Als ich ankam, war der Kurs schon angefangen.', english: 'Der Kurs hat vor meiner Ankunft begonnen — also noch früher.', breakdown: 'war + angefangen.' },
        { german: 'Nachdem ich den Antrag abgeschickt hatte, bekam ich eine Bestätigung.', english: 'Zuerst abschicken, dann die Bestätigung.', breakdown: 'nachdem + Plusquamperfekt; Hauptsatz im Präteritum.' },
        { german: 'Der Zug kam zu spät, weil ein Signal ausgefallen war.', english: 'Der Grund liegt noch weiter zurück.', breakdown: 'war ausgefallen = früheres Ereignis.' },
        { german: 'Sie konnte nicht zahlen, weil sie ihre Karte vergessen hatte.', english: 'Sie hat die Karte vorher vergessen — deshalb Plusquamperfekt.', breakdown: 'hatte vergessen.' },
        { german: 'Wir waren schon gegangen, als die Nachricht kam.', english: 'gehen nimmt „sein“, deshalb hier „waren“.', breakdown: 'waren + gegangen.' },
        { german: 'Du hattest den Termin schon abgesagt, als ich anrief.', english: 'Bei „du“ heißt das Hilfsverb „hattest“.', breakdown: 'hattest + abgesagt.' },
        { german: 'Wir hatten den Vertrag bereits unterschrieben.', english: '„bereits“ macht die Reihenfolge noch deutlicher.', breakdown: 'hatten + unterschrieben.' },
        { german: 'Nachdem wir gegessen hatten, gingen wir spazieren.', english: 'nachdem-Satz im Plusquamperfekt, Hauptsatz im Präteritum.', breakdown: 'hatten gegessen; gingen.' },
        { german: 'Nachdem der Bus abgefahren war, kam mein Kollege an.', english: 'abfahren nimmt „sein“, deshalb „war abgefahren“.', breakdown: 'war + abgefahren.' },
        { german: 'Ich fand den Brief erst, nachdem ich das ganze Büro durchsucht hatte.', english: 'Der nachdem-Satz kann auch hinten stehen.', breakdown: 'hatte durchsucht am Satzende.' },
        { german: 'Sie war schon nach Hause gegangen, als der Chef zurückkam.', english: 'Das Frühere im Plusquamperfekt, das Spätere im Präteritum.', breakdown: 'war gegangen; kam zurück.' },
        { german: 'Ich konnte nicht bezahlen, weil ich mein Portemonnaie vergessen hatte.', english: 'Im Nebensatz steht „hatte“ ganz am Ende.', breakdown: 'vergessen hatte.' },
        { german: 'Er war noch nie in Deutschland gewesen.', english: 'sein selbst nimmt „sein“: war gewesen.', breakdown: 'war + gewesen.' },
        { german: 'Nachdem ich mich beschwert hatte, wurde das Problem sofort gelöst.', english: 'Hier folgt im Hauptsatz ein Passiv im Präteritum.', breakdown: 'hatte beschwert; wurde gelöst.' },
        { german: 'Als ich das Formular abgeben wollte, hatte das Amt schon geschlossen.', english: 'Das Amt schloss vorher — deshalb Plusquamperfekt.', breakdown: 'hatte geschlossen.' },
        { german: 'Wir hatten uns vorher nie gesehen.', english: '„vorher“ ist ein typisches Signalwort.', breakdown: 'hatten + gesehen (reflexiv).' },
        { german: 'Ich stand auf und ging zur Arbeit.', english: 'Zwei Ereignisse nacheinander — hier reicht das Präteritum.', breakdown: 'Kein Plusquamperfekt nötig.' }
      ],
      comparisons: [
        {
          concept: 'Perfekt oder Plusquamperfekt?',
          explanation: 'Das Perfekt erzählt ein Ereignis in der Vergangenheit. Das Plusquamperfekt erzählt ein Ereignis, das davor schon fertig war.'
        },
        {
          concept: 'hatte oder war?',
          explanation: 'Genau wie im Perfekt. Nimmt das Verb „haben“, dann „hatte“ (hatte bezahlt). Nimmt es „sein“, dann „war“ (war angekommen).'
        },
        {
          concept: 'nachdem oder danach?',
          explanation: 'nachdem macht einen Nebensatz mit dem Verb am Ende: Nachdem ich bezahlt hatte, … danach steht auf Position 1 im Hauptsatz: Danach bezahlte ich.'
        },
        {
          concept: 'Wann brauchst du es NICHT?',
          explanation: 'Wenn zwei Ereignisse einfach nacheinander passieren. Ich stand auf und ging zur Arbeit — hier reicht das Präteritum.'
        }
      ],
      quickSummary: [
        'Plusquamperfekt = die Vergangenheit vor der Vergangenheit.',
        'hatte/war + Partizip II.',
        'Das Hilfsverb wählst du wie im Perfekt.',
        'Sehr oft mit „nachdem“ oder „weil“.',
        'Kurz: habe → hatte, bin → war.',
        'Im Nebensatz steht das Hilfsverb ganz am Ende.',
        'nachdem + Plusquamperfekt, Hauptsatz im Präteritum.',
        'Signalwörter: schon, bereits, vorher.',
        'Ohne zweiten Zeitpunkt brauchst du es nicht.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Hilfsverb braucht „bezahlen“ im Plusquamperfekt?',
          answer: 'hatte',
          explanation: 'bezahlen nimmt im Perfekt „haben“, also im Plusquamperfekt „hatte“.'
        },
        {
          question: 'Wie kommst du vom Perfekt zum Plusquamperfekt?',
          answer: 'Setze nur das Hilfsverb ins Präteritum: habe → hatte, bin → war.',
          explanation: 'Das Partizip II bleibt genau gleich.'
        },
        {
          question: 'Welches Hilfsverb braucht „ankommen“?',
          answer: 'war',
          explanation: 'ankommen ist eine Bewegung und nimmt „sein“.'
        },
        {
          question: 'Wo steht das Partizip II im Hauptsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Ich hatte die Rechnung schon bezahlt.'
        },
        {
          question: 'Wo steht „hatte“ im Nebensatz?',
          answer: 'Ganz am Ende, hinter dem Partizip.',
          explanation: '..., weil ich die Karte vergessen hatte.'
        },
        {
          question: 'Welche Zeitform folgt nach einem „nachdem“-Satz im Hauptsatz?',
          answer: 'Das Präteritum oder das Perfekt.',
          explanation: 'Nachdem ich bezahlt hatte, bekam ich eine Quittung.'
        },
        {
          question: 'Was ist der Unterschied zwischen „nachdem“ und „danach“?',
          answer: 'nachdem macht einen Nebensatz, danach steht auf Position 1 im Hauptsatz.',
          explanation: 'Nachdem ich bezahlt hatte, … / Danach bezahlte ich.'
        },
        {
          question: 'Nenne drei Signalwörter für das Plusquamperfekt.',
          answer: 'schon, bereits, vorher',
          explanation: 'Sie machen die Reihenfolge noch deutlicher.'
        },
        {
          question: 'Braucht das Plusquamperfekt immer ein zweites Ereignis?',
          answer: 'Ja, fast immer.',
          explanation: 'Ohne Vergleich reicht das Perfekt oder das Präteritum.'
        },
        {
          question: 'Wie heißt „sein“ selbst im Plusquamperfekt?',
          answer: 'war gewesen',
          explanation: 'Er war noch nie in Deutschland gewesen.'
        },
        {
          question: 'Wie lautet das Hilfsverb bei „du“?',
          answer: 'hattest oder warst',
          explanation: 'Du hattest den Termin schon abgesagt.'
        },
        {
          question: 'Ich stand auf und ging zur Arbeit. Brauchst du hier das Plusquamperfekt?',
          answer: 'Nein.',
          explanation: 'Zwei Ereignisse nacheinander brauchen nur das Präteritum.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ die Rechnung schon bezahlt.',
          answer: 'hatte',
          explanation: 'hatte + Partizip II = Plusquamperfekt.'
        },
        {
          sentence: 'Als ich ankam, ___ der Kurs schon angefangen. (Plusquamperfekt)',
          answer: 'war',
          explanation: 'anfangen steht hier mit „sein“: war angefangen.'
        },
        {
          sentence: 'Nachdem ich den Antrag abgeschickt ___, bekam ich eine Bestätigung.',
          answer: 'hatte',
          explanation: 'Im nachdem-Satz steht das Hilfsverb ganz am Ende.'
        },
        {
          sentence: 'Der Zug kam zu spät, weil ein Signal ausgefallen ___. (Plusquamperfekt)',
          answer: 'war',
          explanation: 'ausfallen nimmt „sein“, und im Nebensatz steht es am Ende.'
        },
        {
          sentence: 'Sie konnte nicht zahlen, weil sie ihre Karte vergessen ___.',
          answer: 'hatte',
          explanation: 'vergessen nimmt „haben“ → hatte.'
        },
        {
          sentence: 'Wir ___ schon gegangen, als die Nachricht kam. (Plusquamperfekt)',
          answer: 'waren',
          explanation: 'gehen nimmt „sein“, bei „wir“ heißt es „waren“.'
        },
        {
          sentence: 'Du ___ den Termin schon abgesagt, als ich anrief. (Plusquamperfekt)',
          answer: 'hattest',
          explanation: 'Bei „du“ heißt das Hilfsverb „hattest“.'
        },
        {
          sentence: 'Wir ___ den Vertrag bereits unterschrieben. (Plusquamperfekt)',
          answer: 'hatten',
          explanation: '„bereits“ ist ein typisches Signalwort.'
        },
        {
          sentence: 'Nachdem der Bus abgefahren ___, kam mein Kollege an.',
          answer: 'war',
          explanation: 'abfahren ist eine Bewegung und nimmt „sein“.'
        },
        {
          sentence: 'Sie ___ schon nach Hause gegangen, als der Chef zurückkam.',
          answer: 'war',
          explanation: 'gehen nimmt „sein“ → war gegangen.'
        },
        {
          sentence: 'Er ___ noch nie in Deutschland gewesen. (Plusquamperfekt)',
          answer: 'war',
          explanation: 'sein selbst nimmt „sein“: war gewesen.'
        },
        {
          sentence: 'Wir ___ uns vorher nie gesehen. (Plusquamperfekt)',
          answer: 'hatten',
          explanation: 'sehen nimmt „haben“ → hatten gesehen.'
        },
        {
          sentence: 'Als ich das Formular abgeben wollte, ___ das Amt schon geschlossen.',
          answer: 'hatte',
          explanation: 'Das Amt schloss vorher — also Plusquamperfekt.'
        },
        {
          sentence: '___ rief ich den Kundenservice an. (Position 1 im Hauptsatz)',
          answer: 'Danach',
          explanation: '„nachdem“ wäre hier falsch — das ist ein Nebensatz-Konnektor.'
        },
        {
          sentence: 'Ich fand den Brief erst, ___ ich das ganze Büro durchsucht hatte. (Konnektor)',
          answer: 'nachdem',
          explanation: 'Der nachdem-Satz kann auch hinten stehen.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Ich hatte angekommen.', 'Ich war angekommen.', 'Ich bin angekommen hatte.'],
          correctIndex: 1,
          explanation: '„ankommen“ nimmt „sein“, deshalb „war angekommen“.'
        },
        {
          question: 'Wie kommst du vom Perfekt zum Plusquamperfekt?',
          options: [
            'Das Partizip ändern',
            'Das Hilfsverb ins Präteritum setzen',
            'Ein zweites Hilfsverb dazunehmen'
          ],
          correctIndex: 1,
          explanation: 'habe → hatte, bin → war. Das Partizip bleibt gleich.'
        },
        {
          question: 'Welcher Satz mit „nachdem“ ist richtig?',
          options: [
            'Nachdem ich bezahlt habe, bekam ich eine Quittung.',
            'Nachdem ich bezahlt hatte, bekam ich eine Quittung.',
            'Nachdem ich hatte bezahlt, bekam ich eine Quittung.'
          ],
          correctIndex: 1,
          explanation: 'nachdem + Plusquamperfekt, Hilfsverb am Ende des Nebensatzes.'
        },
        {
          question: 'Welches Wort passt? ___ rief ich den Kundenservice an.',
          options: ['Nachdem', 'Danach', 'Bevor'],
          correctIndex: 1,
          explanation: '„danach“ steht auf Position 1 im Hauptsatz; „nachdem“ braucht einen Nebensatz.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil ich hatte die Karte vergessen.',
            '..., weil ich die Karte vergessen hatte.',
            '..., weil ich die Karte hatte vergessen.'
          ],
          correctIndex: 1,
          explanation: 'Im Nebensatz steht das Hilfsverb ganz am Ende.'
        },
        {
          question: 'Welches Hilfsverb passt? Der Bus ___ schon abgefahren.',
          options: ['hatte', 'war', 'ist'],
          correctIndex: 1,
          explanation: 'abfahren ist eine Bewegung und nimmt „sein“.'
        },
        {
          question: 'Welches Hilfsverb passt? Ich ___ den Vertrag bereits unterschrieben.',
          options: ['hatte', 'war', 'bin'],
          correctIndex: 0,
          explanation: 'unterschreiben nimmt „haben“ → hatte.'
        },
        {
          question: 'In welchem Satz ist das Plusquamperfekt NICHT nötig?',
          options: [
            'Ich hatte schon bezahlt, als die Mahnung kam.',
            'Ich hatte gestern lange gearbeitet.',
            'Sie war schon gegangen, als ich ankam.'
          ],
          correctIndex: 1,
          explanation: 'Ohne zweites Ereignis fehlt der Vergleich. Dann reicht das Perfekt.'
        },
        {
          question: 'Welche Zeitform steht im Hauptsatz nach einem nachdem-Satz?',
          options: ['Präsens', 'Präteritum', 'noch einmal Plusquamperfekt'],
          correctIndex: 1,
          explanation: 'Nachdem ich gegessen hatte, ging ich spazieren.'
        },
        {
          question: 'Welches Wort ist KEIN Signalwort für das Plusquamperfekt?',
          options: ['schon', 'bereits', 'gerade'],
          correctIndex: 2,
          explanation: 'schon, bereits und vorher zeigen: Das war noch früher.'
        },
        {
          question: 'Wie heißt „sein“ selbst im Plusquamperfekt?',
          options: ['hatte gewesen', 'war gewesen', 'war gesein'],
          correctIndex: 1,
          explanation: 'Er war noch nie in Deutschland gewesen.'
        },
        {
          question: 'Welcher Satz erzählt zwei Ereignisse einfach nacheinander?',
          options: [
            'Ich stand auf und ging zur Arbeit.',
            'Ich war aufgestanden und ging zur Arbeit.',
            'Ich hatte aufgestanden und ging zur Arbeit.'
          ],
          correctIndex: 0,
          explanation: 'Hier reicht das Präteritum — kein Plusquamperfekt nötig.'
        },
        {
          question: 'Welche Form passt für „du“? (Plusquamperfekt mit haben)',
          options: ['du hatte', 'du hattest', 'du hattet'],
          correctIndex: 1,
          explanation: 'Du hattest den Termin schon abgesagt.'
        },
        {
          question: 'Was zeigt das Plusquamperfekt?',
          options: [
            'ein Ereignis in der Zukunft',
            'ein Ereignis vor einem anderen Ereignis in der Vergangenheit',
            'ein Ereignis, das gerade passiert'
          ],
          correctIndex: 1,
          explanation: 'Es ist einen Schritt weiter zurück als Perfekt und Präteritum.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Zuerst hast du die E-Mail geschickt, danach hast du angerufen. (mit „nachdem“)',
          correctAnswer: 'Nachdem ich die E-Mail geschickt hatte, rief ich an.',
          explanation: 'Der nachdem-Satz steht im Plusquamperfekt, der Hauptsatz im Präteritum.'
        },
        {
          prompt: 'Sag im Plusquamperfekt: Du hast die Rechnung schon bezahlt.',
          correctAnswer: 'Ich hatte die Rechnung schon bezahlt.',
          explanation: 'habe → hatte; das Partizip bleibt gleich.'
        },
        {
          prompt: 'Sag im Plusquamperfekt: Du bist schon nach Hause gegangen.',
          correctAnswer: 'Ich war schon nach Hause gegangen.',
          explanation: 'gehen nimmt „sein“, also bin → war.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / die Karte / vergessen (Plusquamperfekt).',
          correctAnswer: 'weil ich die Karte vergessen hatte',
          explanation: 'Im Nebensatz steht „hatte“ ganz am Ende.'
        },
        {
          prompt: 'Bau den Satz mit „nachdem“: zuerst essen, danach spazieren gehen.',
          correctAnswer: 'Nachdem wir gegessen hatten, gingen wir spazieren.',
          explanation: 'nachdem + Plusquamperfekt, Hauptsatz im Präteritum.'
        },
        {
          prompt: 'Sag mit „als“: Du kamst an. Der Kurs hatte schon angefangen.',
          correctAnswer: 'Als ich ankam, war der Kurs schon angefangen.',
          explanation: 'Das Frühere steht im Plusquamperfekt.'
        },
        {
          prompt: 'Sag im Plusquamperfekt: Ihr habt den Vertrag bereits unterschrieben. (mit „wir“)',
          correctAnswer: 'Wir hatten den Vertrag bereits unterschrieben.',
          explanation: 'unterschreiben nimmt „haben“ → hatten.'
        },
        {
          prompt: 'Sag im Plusquamperfekt: Ihr habt euch vorher nie gesehen. (mit „wir“)',
          correctAnswer: 'Wir hatten uns vorher nie gesehen.',
          explanation: '„vorher“ ist ein typisches Signalwort.'
        },
        {
          prompt: 'Sag mit „danach“ im Präteritum: Du riefst den Kundenservice an.',
          correctAnswer: 'Danach rief ich den Kundenservice an.',
          explanation: '„danach“ steht auf Position 1, das Verb kommt sofort danach.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel für das Plusquamperfekt', back: 'hatte/war + Partizip II' },
      { front: 'Konnektor für das frühere Ereignis', back: 'nachdem' },
      { front: 'Vom Perfekt zum Plusquamperfekt', back: 'habe → hatte, bin → war. Partizip bleibt gleich.' },
      { front: 'hatte oder war?', back: 'Genau wie im Perfekt: hatte bezahlt, war angekommen.' },
      { front: 'Hauptsatz', back: 'hatte/war Position 2, Partizip II am Ende.' },
      { front: 'Nebensatz', back: '..., weil ich die Karte vergessen hatte. — Hilfsverb ganz hinten.' },
      { front: 'nachdem-Kombination', back: 'nachdem + Plusquamperfekt, Hauptsatz im Präteritum.' },
      { front: 'nachdem oder danach?', back: 'nachdem = Nebensatz. danach = Position 1 im Hauptsatz.' },
      { front: 'Signalwörter', back: 'schon, bereits, vorher' },
      { front: 'sein im Plusquamperfekt', back: 'war gewesen' },
      { front: 'Wann NICHT?', back: 'Wenn zwei Ereignisse einfach nacheinander passieren.' },
      { front: 'Die Idee in einem Satz', back: 'Ein Schritt weiter zurück als die normale Vergangenheit.' }
    ],
    relatedTopics: [
      'b1-nachdem-bevor-waehrend-seitdem',
      'b1-narration-time-connectors',
      'b1-a2-past-tense-bridge',
      'b1-narrative-past-written'
    ]
  }),
  createB1Topic({
    id: 'b1-narration-time-connectors',
    category: 'Past Tenses',
    title: 'Zeit-Konnektoren zum Erzählen',
    shortDescription: 'zuerst, dann, danach, später, schließlich — und bevor und nachdem.',
    whyItMatters: 'Mit klaren Zeit-Konnektoren versteht der Leser deine Geschichte, deinen Bericht oder deine Beschwerde-E-Mail sofort.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b1-narrative-past-written', 'b1-plusquamperfekt-intro'],
    tags: ['connectors', 'narration', 'time', 'wortstellung'],
    lesson: {
      overview: 'Zum Erzählen brauchst du eine Zeitleiste. Manche Konnektoren stehen im Hauptsatz, andere leiten einen Nebensatz ein.',
      coreRule: 'Nach zuerst/dann/danach/später/schließlich steht das Verb auf Position 2. Nach bevor/nachdem steht das Verb am ENDE.',
      detailedExplanation: [
        'zuerst, dann, danach, später und schließlich stehen oft auf Position 1. Danach kommt sofort das Verb.',
        'Das ist die wichtigste Regel: Position 1 ist besetzt, also muss das Verb auf Position 2 stehen. Das Subjekt rutscht dahinter.',
        'Also: Danach rief ich an. Nicht: Danach ich rief an.',
        'Diese Konnektoren können auch in der Satzmitte stehen: Ich rief danach beim Amt an.',
        '„bevor“ schickt das Verb ans Ende seines Satzes.',
        '„nachdem“ steht sehr oft mit dem Plusquamperfekt, wenn das frühere Ereignis wichtig ist.',
        'Es gibt also zwei Gruppen. Gruppe 1 sind Adverbien im Hauptsatz: zuerst, dann, danach, später, schließlich, zuletzt.',
        'Gruppe 2 sind Nebensatz-Konnektoren: bevor, nachdem, während, seitdem, sobald und als.',
        'Bei Gruppe 2 steht immer ein Komma, und das Verb geht ans Ende des Nebensatzes.',
        '„bevor“ zeigt: Das kommt später. Bevor ich ging, bezahlte ich. Ich bezahlte zuerst.',
        '„nachdem“ zeigt: Das war früher. Nachdem ich bezahlt hatte, ging ich.',
        'Achtung: bevor und nachdem sehen ähnlich aus, aber die Reihenfolge ist genau umgekehrt.',
        '„während“ zeigt: Zwei Dinge passieren gleichzeitig. Während ich wartete, las ich eine Zeitung.',
        '„sobald“ zeigt: sofort danach. Sobald ich die Antwort bekam, rief ich dich an.',
        '„seitdem“ zeigt einen Startpunkt: Seitdem ich hier wohne, fahre ich mit dem Rad.',
        'Der Nebensatz kann vorne oder hinten stehen. Vorne: Bevor ich ging, bezahlte ich. Hinten: Ich bezahlte, bevor ich ging.',
        'Steht der Nebensatz vorne, ist er Position 1. Dann kommt im Hauptsatz sofort das Verb.',
        'Pack nicht alles in einen Satz. Mach für jeden Schritt einen eigenen Satz.',
        'Eine klare Zeitleiste hilft dir in der B1-Prüfung und in echten E-Mails.'
      ],
      structurePatterns: [
        'Zuerst + Verb + Subjekt …',
        'Danach + Verb + Subjekt …',
        'Bevor + Subjekt + Rest + Verb, Hauptsatz.',
        'Nachdem + Subjekt + Partizip II + hatte/war, Hauptsatz.',
        'Während + Subjekt + Rest + Verb, Hauptsatz.',
        'Sobald + Subjekt + Rest + Verb, Hauptsatz.',
        'Hauptsatz, bevor + Subjekt + Rest + Verb.',
        'Konnektor in der Satzmitte: Ich rief danach beim Amt an.'
      ],
      memoryTips: [
        'Ein Konnektor pro Schritt reicht.',
        'bevor und nachdem sind Nebensatz-Konnektoren — achte auf das Verb am Ende.',
        'Position 1 besetzt? Dann steht das Verb auf Position 2 und das Subjekt dahinter.',
        'bevor = das kommt später. nachdem = das war früher. Genau umgekehrt.',
        'während = gleichzeitig. sobald = sofort danach. seitdem = seit diesem Punkt.',
        'Nebensatz-Konnektoren haben immer ein Komma.'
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
        },
        {
          mistake: 'bevor und nachdem verwechseln.',
          whyWrong: 'Die Reihenfolge ist genau umgekehrt: bevor = das kommt später, nachdem = das war früher.',
          correctForm: 'Bevor ich ging, bezahlte ich. — Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          mistake: 'Während ich wartete, ich las eine Zeitung.',
          whyWrong: 'Der Nebensatz ist Position 1. Danach kommt sofort das Verb des Hauptsatzes.',
          correctForm: 'Während ich wartete, las ich eine Zeitung.'
        },
        {
          mistake: 'Bevor ich ging bezahlte ich.',
          whyWrong: 'Zwischen Nebensatz und Hauptsatz fehlt das Komma.',
          correctForm: 'Bevor ich ging, bezahlte ich.'
        },
        {
          mistake: 'Sobald ich bekam die Antwort, rief ich dich an.',
          whyWrong: '„sobald“ ist ein Nebensatz-Konnektor. Das Verb geht ans Ende.',
          correctForm: 'Sobald ich die Antwort bekam, rief ich dich an.'
        },
        {
          mistake: 'Zuerst … Dann … Dann … Dann …',
          whyWrong: 'Der gleiche Konnektor in jedem Satz macht den Text monoton.',
          correctForm: 'Zuerst … Danach … Später … Schließlich …'
        }
      ],
      examples: [
        { german: 'Zuerst suchte ich die Kundennummer.', english: '„Zuerst“ steht auf Position 1, das Verb folgt sofort.', breakdown: 'Konnektor im Hauptsatz.' },
        { german: 'Dann rief ich den Kundenservice an.', english: 'Nach „dann“ kommt zuerst das Verb, dann das Subjekt.', breakdown: 'Verb auf Position 2.' },
        { german: 'Danach erklärte ich das Problem.', english: 'Der nächste Schritt in der Zeitleiste.', breakdown: 'Verb auf Position 2.' },
        { german: 'Später bekam ich eine Antwort.', english: '„Später“ zuerst, danach das Verb.', breakdown: 'Verb auf Position 2.' },
        { german: 'Bevor ich ging, unterschrieb ich das Formular.', english: 'Im bevor-Satz steht das Verb ganz am Ende.', breakdown: 'Nebensatz mit Verb am Ende.' },
        { german: 'Nachdem ich die Bestätigung bekommen hatte, war ich beruhigt.', english: 'Zuerst die Bestätigung, dann die Ruhe.', breakdown: 'nachdem + Plusquamperfekt.' },
        { german: 'Ich rief danach beim Amt an.', english: 'Der Konnektor kann auch in der Satzmitte stehen.', breakdown: 'Subjekt auf Position 1, Verb auf Position 2.' },
        { german: 'Schließlich bekam ich mein Geld zurück.', english: '„Schließlich“ nennt das letzte Ereignis.', breakdown: 'Verb auf Position 2.' },
        { german: 'Während ich wartete, las ich eine Zeitung.', english: '„während“ zeigt: zwei Dinge gleichzeitig.', breakdown: 'Nebensatz auf Position 1, dann das Verb.' },
        { german: 'Sobald ich die Antwort bekam, rief ich dich an.', english: '„sobald“ heißt: sofort danach.', breakdown: 'sobald-Satz mit Verb am Ende.' },
        { german: 'Seitdem ich hier wohne, fahre ich mit dem Rad.', english: '„seitdem“ nennt den Startpunkt bis heute.', breakdown: 'seitdem-Satz auf Position 1.' },
        { german: 'Ich bezahlte, bevor ich ging.', english: 'Der Nebensatz kann auch hinten stehen.', breakdown: 'Hauptsatz zuerst, dann der bevor-Satz.' },
        { german: 'Bevor ich das Formular abschickte, prüfte ich alles noch einmal.', english: 'Zuerst prüfen, dann abschicken — trotz des Wortes „bevor“.', breakdown: 'bevor-Satz mit trennbarem Verb am Ende.' },
        { german: 'Nachdem der Techniker gegangen war, funktionierte alles wieder.', english: 'gehen nimmt „sein“, deshalb „war gegangen“.', breakdown: 'nachdem + Plusquamperfekt mit war.' },
        { german: 'Während des Termins klingelte mein Handy.', english: '„während“ kann auch eine Präposition sein — dann folgt ein Nomen.', breakdown: 'während + Genitiv, kein Nebensatz.' },
        { german: 'Zuletzt schrieb ich eine kurze Zusammenfassung.', english: '„zuletzt“ funktioniert wie „schließlich“.', breakdown: 'Verb auf Position 2.' },
        { german: 'Zuerst prüfte ich die Rechnung. Danach rief ich an. Schließlich bekam ich eine Gutschrift.', english: 'Drei Schritte, drei Sätze, drei verschiedene Konnektoren.', breakdown: 'Eine saubere Zeitleiste.' },
        { german: 'Als ich das erste Mal beim Amt war, verstand ich fast nichts.', english: '„als“ steht für ein einmaliges Ereignis in der Vergangenheit.', breakdown: 'als-Satz mit Verb am Ende.' }
      ],
      comparisons: [
        {
          concept: '„danach“ oder „nachdem“?',
          explanation: '„Danach“ beginnt einen Hauptsatz — das Verb steht auf Position 2. „Nachdem“ beginnt einen Nebensatz — das Verb steht am Ende.'
        },
        {
          concept: 'bevor oder nachdem?',
          explanation: 'Die Reihenfolge ist umgekehrt. Bevor ich ging, bezahlte ich — bezahlen war zuerst. Nachdem ich bezahlt hatte, ging ich — auch hier war bezahlen zuerst, aber das Wort steht am anderen Ereignis.'
        },
        {
          concept: 'während, sobald oder seitdem?',
          explanation: 'während = gleichzeitig. sobald = sofort danach. seitdem = von diesem Punkt an bis heute.'
        },
        {
          concept: 'Nebensatz vorne oder hinten?',
          explanation: 'Beides geht. Vorne ist er Position 1, also kommt danach sofort das Verb: Bevor ich ging, bezahlte ich. Hinten bleibt der Hauptsatz normal: Ich bezahlte, bevor ich ging.'
        }
      ],
      quickSummary: [
        'zuerst/dann/danach/später/schließlich → Verb auf Position 2.',
        'bevor/nachdem → Verb am Ende.',
        '„nachdem“ steht oft mit dem Plusquamperfekt.',
        'Konnektoren bauen eine klare Zeitleiste.',
        'Position 1 besetzt → Verb auf Position 2, Subjekt dahinter.',
        'Nebensatz-Konnektoren: bevor, nachdem, während, sobald, seitdem, als.',
        'Vor einem Nebensatz steht immer ein Komma.',
        'während = gleichzeitig, sobald = sofort danach, seitdem = ab diesem Punkt.',
        'Der Nebensatz darf vorne oder hinten stehen.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Steht nach „danach“ am Satzanfang zuerst das Verb?',
          answer: 'Ja',
          explanation: 'Danach rief ich an. — „Danach“ ist Position 1, das Verb kommt auf Position 2.'
        },
        {
          question: 'Nenne fünf Konnektoren, die im Hauptsatz stehen.',
          answer: 'zuerst, dann, danach, später, schließlich',
          explanation: 'Auch „zuletzt“ gehört dazu.'
        },
        {
          question: 'Nenne vier Konnektoren, die einen Nebensatz einleiten.',
          answer: 'bevor, nachdem, während, sobald',
          explanation: 'Dazu kommen seitdem und als.'
        },
        {
          question: 'Warum rutscht das Subjekt nach „Danach“ hinter das Verb?',
          answer: 'Weil Position 1 schon besetzt ist.',
          explanation: 'Das Verb muss im Hauptsatz immer auf Position 2 stehen.'
        },
        {
          question: 'Was ist der Unterschied zwischen „bevor“ und „nachdem“?',
          answer: 'bevor = das kommt später. nachdem = das war früher.',
          explanation: 'Die Reihenfolge ist genau umgekehrt.'
        },
        {
          question: 'Was zeigt „während“?',
          answer: 'Zwei Dinge passieren gleichzeitig.',
          explanation: 'Während ich wartete, las ich eine Zeitung.'
        },
        {
          question: 'Was zeigt „sobald“?',
          answer: 'Etwas passiert sofort danach.',
          explanation: 'Sobald ich die Antwort bekam, rief ich dich an.'
        },
        {
          question: 'Was zeigt „seitdem“?',
          answer: 'Einen Startpunkt bis heute.',
          explanation: 'Seitdem ich hier wohne, fahre ich mit dem Rad.'
        },
        {
          question: 'Welche Zeitform passt am besten nach „nachdem“?',
          answer: 'Das Plusquamperfekt.',
          explanation: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          question: 'Darf der Nebensatz auch hinten stehen?',
          answer: 'Ja: Ich bezahlte, bevor ich ging.',
          explanation: 'Dann bleibt der Hauptsatz ganz normal.'
        },
        {
          question: 'Braucht man vor einem Nebensatz ein Komma?',
          answer: 'Ja, immer.',
          explanation: 'Bevor ich ging, bezahlte ich.'
        },
        {
          question: 'Kann „danach“ auch in der Satzmitte stehen?',
          answer: 'Ja: Ich rief danach beim Amt an.',
          explanation: 'Dann steht das Subjekt normal auf Position 1.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Nachdem ich bezahlt ___, ging ich nach Hause.',
          answer: 'hatte',
          explanation: 'Nach „nachdem“ steht das frühere Ereignis im Plusquamperfekt.'
        },
        {
          sentence: 'Danach ___ ich den Kundenservice an. (anrufen, Präteritum)',
          answer: 'rief',
          explanation: '„Danach“ ist Position 1, also kommt das Verb auf Position 2.'
        },
        {
          sentence: 'Zuerst ___ ich die Kundennummer. (suchen, Präteritum)',
          answer: 'suchte',
          explanation: 'Auch nach „Zuerst“ steht das Verb sofort.'
        },
        {
          sentence: 'Schließlich ___ ich mein Geld zurück. (bekommen, Präteritum)',
          answer: 'bekam',
          explanation: '„Schließlich“ nennt das letzte Ereignis.'
        },
        {
          sentence: '___ ich ging, unterschrieb ich das Formular. (Konnektor: zuerst unterschreiben)',
          answer: 'Bevor',
          explanation: '„bevor“ zeigt: Das andere Ereignis kommt später.'
        },
        {
          sentence: '___ ich die Bestätigung bekommen hatte, war ich beruhigt. (Konnektor)',
          answer: 'Nachdem',
          explanation: '„nachdem“ passt zum Plusquamperfekt.'
        },
        {
          sentence: '___ ich wartete, las ich eine Zeitung. (gleichzeitig)',
          answer: 'Während',
          explanation: '„während“ zeigt zwei Dinge zur gleichen Zeit.'
        },
        {
          sentence: '___ ich die Antwort bekam, rief ich dich an. (sofort danach)',
          answer: 'Sobald',
          explanation: '„sobald“ heißt: unmittelbar danach.'
        },
        {
          sentence: '___ ich hier wohne, fahre ich mit dem Rad. (Startpunkt bis heute)',
          answer: 'Seitdem',
          explanation: '„seitdem“ nennt den Beginn eines Zustands.'
        },
        {
          sentence: 'Während ich wartete, ___ ich eine Zeitung. (lesen, Präteritum)',
          answer: 'las',
          explanation: 'Der Nebensatz ist Position 1, danach kommt sofort das Verb.'
        },
        {
          sentence: 'Ich bezahlte, bevor ich ___. (gehen, Präteritum)',
          answer: 'ging',
          explanation: 'Im bevor-Satz steht das Verb ganz am Ende.'
        },
        {
          sentence: 'Nachdem der Techniker gegangen ___, funktionierte alles wieder.',
          answer: 'war',
          explanation: 'gehen nimmt „sein“, also „war gegangen“.'
        },
        {
          sentence: 'Zuletzt ___ ich eine kurze Zusammenfassung. (schreiben, Präteritum)',
          answer: 'schrieb',
          explanation: '„zuletzt“ funktioniert wie „schließlich“.'
        },
        {
          sentence: 'Ich rief ___ beim Amt an. (Konnektor in der Satzmitte)',
          answer: 'danach',
          explanation: 'In der Satzmitte bleibt das Subjekt auf Position 1.'
        },
        {
          sentence: '___ ich das erste Mal beim Amt war, verstand ich fast nichts. (einmal, Vergangenheit)',
          answer: 'Als',
          explanation: '„als“ steht für ein einmaliges Ereignis in der Vergangenheit.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor schickt das Verb ans Ende?',
          options: ['danach', 'später', 'bevor'],
          correctIndex: 2,
          explanation: '„bevor“ ist ein Nebensatz-Konnektor.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Danach ich rief an.', 'Danach rief ich an.', 'Danach ich anrief.'],
          correctIndex: 1,
          explanation: 'Position 1 ist besetzt, also steht das Verb auf Position 2.'
        },
        {
          question: 'Welcher Satz mit „während“ ist richtig?',
          options: [
            'Während ich wartete, ich las eine Zeitung.',
            'Während ich wartete, las ich eine Zeitung.',
            'Während ich las eine Zeitung, wartete ich.'
          ],
          correctIndex: 1,
          explanation: 'Der Nebensatz ist Position 1, danach kommt sofort das Verb.'
        },
        {
          question: 'Welcher Satz mit „sobald“ ist richtig?',
          options: [
            'Sobald ich bekam die Antwort, rief ich dich an.',
            'Sobald ich die Antwort bekam, rief ich dich an.',
            'Sobald bekam ich die Antwort, rief ich dich an.'
          ],
          correctIndex: 1,
          explanation: '„sobald“ ist ein Nebensatz-Konnektor: Verb ans Ende.'
        },
        {
          question: 'Welcher Konnektor zeigt: zwei Dinge gleichzeitig?',
          options: ['nachdem', 'während', 'sobald', 'bevor'],
          correctIndex: 1,
          explanation: 'Während ich wartete, las ich eine Zeitung.'
        },
        {
          question: 'Welcher Konnektor zeigt einen Startpunkt bis heute?',
          options: ['seitdem', 'bevor', 'danach'],
          correctIndex: 0,
          explanation: 'Seitdem ich hier wohne, fahre ich mit dem Rad.'
        },
        {
          question: 'In welchem Satz war das Bezahlen zuerst?',
          options: [
            'Bevor ich bezahlte, ging ich.',
            'Bevor ich ging, bezahlte ich.',
            'Ich ging, bevor ich bezahlte.'
          ],
          correctIndex: 1,
          explanation: '„bevor“ zeigt: Das Ereignis im Nebensatz kommt später.'
        },
        {
          question: 'Welche Zeitform passt nach „nachdem“?',
          options: ['Präsens', 'Plusquamperfekt', 'Futur'],
          correctIndex: 1,
          explanation: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          question: 'Wo fehlt hier etwas? „Bevor ich ging bezahlte ich.“',
          options: ['ein Komma', 'ein Hilfsverb', 'ein Subjekt'],
          correctIndex: 0,
          explanation: 'Zwischen Nebensatz und Hauptsatz steht immer ein Komma.'
        },
        {
          question: 'Welche Konnektoren-Kette klingt am besten?',
          options: [
            'Zuerst … Dann … Dann … Dann …',
            'Zuerst … Danach … Später … Schließlich …',
            'Schließlich … Zuerst … Danach … Dann …'
          ],
          correctIndex: 1,
          explanation: 'Abwechslung wirkt besser, und die Reihenfolge muss stimmen.'
        },
        {
          question: 'Welcher Satz mit dem Nebensatz hinten ist richtig?',
          options: ['Ich bezahlte bevor ich ging.', 'Ich bezahlte, bevor ich ging.', 'Ich bezahlte, bevor ging ich.'],
          correctIndex: 1,
          explanation: 'Komma vor dem Nebensatz, Verb am Ende.'
        },
        {
          question: 'Welches Wort gehört NICHT zu den Nebensatz-Konnektoren?',
          options: ['bevor', 'nachdem', 'danach', 'sobald'],
          correctIndex: 2,
          explanation: '„danach“ steht im Hauptsatz auf Position 1.'
        },
        {
          question: 'Welcher Satz mit „nachdem“ ist richtig?',
          options: [
            'Nachdem der Techniker gegangen war, funktionierte alles wieder.',
            'Nachdem der Techniker war gegangen, funktionierte alles wieder.',
            'Nachdem der Techniker gegangen war, alles funktionierte wieder.'
          ],
          correctIndex: 0,
          explanation: 'Hilfsverb am Ende des Nebensatzes, danach sofort das Verb im Hauptsatz.'
        },
        {
          question: 'Wo steht das Subjekt in „Ich rief danach beim Amt an“?',
          options: ['auf Position 1', 'auf Position 2', 'am Ende'],
          correctIndex: 0,
          explanation: 'Der Konnektor steht in der Satzmitte, also bleibt das Subjekt vorn.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Danach hast du beim Amt angerufen. (mit „ich“, im Präteritum)',
          correctAnswer: 'Danach rief ich beim Amt an.',
          explanation: '„Danach“ auf Position 1, Verb auf Position 2, die Vorsilbe „an“ am Ende.'
        },
        {
          prompt: 'Sag mit „zuerst“ im Präteritum: Du suchst die Kundennummer.',
          correctAnswer: 'Zuerst suchte ich die Kundennummer.',
          explanation: 'Konnektor auf Position 1, Verb auf Position 2.'
        },
        {
          prompt: 'Bau den Satz mit „bevor“ vorne: Du gingst. Vorher unterschriebst du das Formular.',
          correctAnswer: 'Bevor ich ging, unterschrieb ich das Formular.',
          explanation: 'Im bevor-Satz steht das Verb am Ende; danach folgt sofort das Verb des Hauptsatzes.'
        },
        {
          prompt: 'Bau den Satz mit „während“: Du wartetest. Gleichzeitig last du eine Zeitung.',
          correctAnswer: 'Während ich wartete, las ich eine Zeitung.',
          explanation: '„während“ zeigt: zwei Dinge zur gleichen Zeit.'
        },
        {
          prompt: 'Bau den Satz mit „sobald“: Du bekamst die Antwort. Sofort danach riefst du an.',
          correctAnswer: 'Sobald ich die Antwort bekam, rief ich dich an.',
          explanation: '„sobald“ schickt das Verb ans Ende des Nebensatzes.'
        },
        {
          prompt: 'Bau den Satz mit „nachdem“: Du bezahltest. Danach gingst du nach Hause.',
          correctAnswer: 'Nachdem ich bezahlt hatte, ging ich nach Hause.',
          explanation: 'nachdem + Plusquamperfekt, Hauptsatz im Präteritum.'
        },
        {
          prompt: 'Stell den Nebensatz nach hinten: Bevor ich ging, bezahlte ich.',
          correctAnswer: 'Ich bezahlte, bevor ich ging.',
          explanation: 'Steht der Nebensatz hinten, bleibt der Hauptsatz ganz normal.'
        },
        {
          prompt: 'Sag mit „schließlich“ im Präteritum: Du bekommst dein Geld zurück.',
          correctAnswer: 'Schließlich bekam ich mein Geld zurück.',
          explanation: '„Schließlich“ nennt das letzte Ereignis.'
        },
        {
          prompt: 'Bau den Satz mit „seitdem“: Du wohnst hier. Seit diesem Punkt fährst du mit dem Rad.',
          correctAnswer: 'Seitdem ich hier wohne, fahre ich mit dem Rad.',
          explanation: '„seitdem“ nennt den Startpunkt bis heute.'
        }
      ]
    },
    reviewCards: [
      { front: 'Konnektoren im Hauptsatz', back: 'zuerst, dann, danach, später, schließlich, zuletzt' },
      { front: 'Konnektoren im Nebensatz', back: 'bevor, nachdem, während, sobald, seitdem, als' },
      { front: 'Warum rutscht das Subjekt?', back: 'Position 1 ist besetzt → Verb auf Position 2, Subjekt dahinter.' },
      { front: 'bevor', back: 'Das andere Ereignis kommt später: Bevor ich ging, bezahlte ich.' },
      { front: 'nachdem', back: 'Das war früher: Nachdem ich bezahlt hatte, ging ich.' },
      { front: 'während', back: 'Gleichzeitig: Während ich wartete, las ich eine Zeitung.' },
      { front: 'sobald', back: 'Sofort danach: Sobald ich die Antwort bekam, rief ich an.' },
      { front: 'seitdem', back: 'Startpunkt bis heute: Seitdem ich hier wohne, fahre ich mit dem Rad.' },
      { front: 'Komma', back: 'Vor jedem Nebensatz steht ein Komma.' },
      { front: 'Nebensatz hinten', back: 'Ich bezahlte, bevor ich ging. — auch das geht.' },
      { front: 'Konnektor in der Satzmitte', back: 'Ich rief danach beim Amt an.' },
      { front: 'Abwechslung', back: 'Nicht dreimal „dann“ — nimm danach, später, schließlich.' }
    ],
    relatedTopics: [
      'b1-plusquamperfekt-intro',
      'b1-connector-effects',
      'b1-nachdem-bevor-waehrend-seitdem',
      'b1-als-vs-wenn',
      'b1-narrative-past-written'
    ]
  }),
  createB1Topic({
    id: 'b1-als-vs-wenn',
    category: 'Subordinate Clauses',
    title: 'als oder wenn?',
    shortDescription: 'Zwei Wörter für „wann“ — und wann du welches nimmst.',
    whyItMatters: 'Deutsch trennt genau: ein einmaliges Ereignis in der Vergangenheit oder eine wiederholte Situation und eine Bedingung.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'als', 'wenn', 'time', 'wann'],
    lesson: {
      overview: '„als“ und „wenn“ zeigen beide einen Zeitpunkt. Aber man benutzt sie in verschiedenen Situationen.',
      coreRule: '„als“ steht für EIN Ereignis in der Vergangenheit. „wenn“ steht für wiederholte Ereignisse, für die Gegenwart, für die Zukunft und für Bedingungen.',
      detailedExplanation: [
        '„als“ zeigt einen einzigen Moment in der Vergangenheit: Als ich in Berlin ankam, regnete es.',
        '„wenn“ zeigt eine wiederholte Situation in der Vergangenheit: Wenn ich früher krank war, blieb ich zu Hause.',
        '„wenn“ zeigt auch eine Bedingung in Gegenwart oder Zukunft: Wenn ich Zeit habe, komme ich mit.',
        'Stell dir also zwei Fragen. Erste Frage: Ist es Vergangenheit? Zweite Frage: Ist es einmal oder öfter passiert?',
        'Vergangenheit und einmal → als. Alles andere → wenn.',
        '„als“ steht auch bei einem längeren Abschnitt in der Vergangenheit: Als ich noch in Indien lebte, arbeitete ich in einem Büro.',
        'Das ist wichtig: „als“ heißt nicht nur „ein kurzer Moment“. Es heißt „eine Zeit, die nur einmal war“.',
        'Deshalb sagt man: Als ich ein Kind war … und nicht: Wenn ich ein Kind war …',
        'Mit „immer wenn“ machst du die Wiederholung ganz deutlich: Immer wenn es regnet, nehme ich die U-Bahn.',
        'Auch „jedes Mal, wenn“ funktioniert so: Jedes Mal, wenn ich anrufe, ist besetzt.',
        'Achtung: Es gibt noch ein drittes Wort. „wann“ ist ein Fragewort und steht nur in Fragen.',
        'Direkt: Wann kommst du? Indirekt: Ich weiß nicht, wann du kommst.',
        '„wann“ steht nie für eine Bedingung. Sag also nicht: Wann ich Zeit habe, komme ich.',
        'Beide sind Nebensatz-Konnektoren. Das konjugierte Verb steht am Ende.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem Verb.',
        'Der Nebensatz darf auch hinten stehen: Ich rief an, als die Heizung ausfiel.',
        'In einem als-Satz steht meistens das Präteritum oder das Perfekt, weil es um die Vergangenheit geht.',
        'In einem wenn-Satz für die Zukunft steht das Präsens: Wenn ich morgen Zeit habe, komme ich mit.'
      ],
      structurePatterns: [
        'Als + einmaliges Ereignis in der Vergangenheit, Verb + Subjekt …',
        'Wenn + wiederholt oder Bedingung, Verb + Subjekt …',
        'Hauptsatz, als/wenn + Subjekt + Rest + Verb.',
        'Immer wenn … = jedes Mal',
        'Jedes Mal, wenn + Subjekt + Rest + Verb',
        'Als ich ein Kind war, … (ein längerer Abschnitt, aber nur einmal)',
        'Indirekte Frage: Ich weiß nicht, wann + Subjekt + Rest + Verb.'
      ],
      memoryTips: [
        'als = ein Moment in der Vergangenheit.',
        'wenn = jedes Mal, oder: falls.',
        'Zwei Fragen: Vergangenheit? Und: nur einmal? Zweimal ja → als.',
        'Passt „immer“ davor? Dann brauchst du „wenn“.',
        '„wann“ gehört nur in Fragen — direkt oder indirekt.',
        'Als ich ein Kind war: eine lange Zeit, aber nur einmal im Leben.'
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
        },
        {
          mistake: 'Wenn ich ein Kind war, wohnte ich in Indien.',
          whyWrong: 'Die Kindheit war lang, aber sie war nur einmal. Deshalb „als“.',
          correctForm: 'Als ich ein Kind war, wohnte ich in Indien.'
        },
        {
          mistake: 'Wann ich Zeit habe, rufe ich dich an.',
          whyWrong: '„wann“ ist ein Fragewort und steht nicht in einer Bedingung.',
          correctForm: 'Wenn ich Zeit habe, rufe ich dich an.'
        },
        {
          mistake: 'Ich weiß nicht, wenn der Kurs beginnt.',
          whyWrong: 'In einer indirekten Frage nach der Zeit steht „wann“.',
          correctForm: 'Ich weiß nicht, wann der Kurs beginnt.'
        },
        {
          mistake: 'Immer als es regnet, nehme ich die U-Bahn.',
          whyWrong: 'Nach „immer“ steht „wenn“, weil es sich wiederholt.',
          correctForm: 'Immer wenn es regnet, nehme ich die U-Bahn.'
        },
        {
          mistake: 'Als ich morgen Zeit habe, komme ich vorbei.',
          whyWrong: '„als“ gibt es nur in der Vergangenheit. Für die Zukunft nimmt man „wenn“.',
          correctForm: 'Wenn ich morgen Zeit habe, komme ich vorbei.'
        }
      ],
      examples: [
        { german: 'Als ich nach Deutschland kam, konnte ich nur wenig Deutsch.', english: 'Das ist einmal passiert — deshalb „als“.', breakdown: 'einmaliges Ereignis in der Vergangenheit.' },
        { german: 'Als der Brief ankam, war ich erleichtert.', english: 'Ein bestimmter Moment in der Vergangenheit.', breakdown: 'als + Präteritum.' },
        { german: 'Wenn ich früher Prüfungen hatte, war ich immer nervös.', english: 'Das ist oft passiert — deshalb „wenn“.', breakdown: 'wiederholt in der Vergangenheit.' },
        { german: 'Wenn ich morgen Zeit habe, komme ich mit.', english: 'Eine Bedingung in der Zukunft.', breakdown: 'wenn + Präsens.' },
        { german: 'Immer wenn es regnet, nehme ich die U-Bahn.', english: '„immer wenn“ heißt: jedes Mal.', breakdown: 'wiederholte Situation.' },
        { german: 'Ich rief den Vermieter an, als die Heizung ausfiel.', english: 'Der Nebensatz kann auch hinten stehen.', breakdown: 'als-Satz am Satzende.' },
        { german: 'Als ich ein Kind war, wohnte ich in einer kleinen Stadt.', english: 'Die Kindheit dauerte lange, war aber nur einmal.', breakdown: 'als für einen langen Abschnitt.' },
        { german: 'Als ich noch studierte, arbeitete ich abends in einem Café.', english: 'Auch das Studium ist ein einmaliger Abschnitt.', breakdown: 'als + Präteritum.' },
        { german: 'Wenn ich damals Urlaub hatte, fuhr ich immer ans Meer.', english: '„immer“ zeigt die Wiederholung — also „wenn“.', breakdown: 'wiederholt in der Vergangenheit.' },
        { german: 'Jedes Mal, wenn ich anrufe, ist besetzt.', english: '„jedes Mal, wenn“ ist die deutlichste Form der Wiederholung.', breakdown: 'Wiederholung in der Gegenwart.' },
        { german: 'Wenn du Fragen hast, schreib mir einfach.', english: 'Eine Bedingung in der Gegenwart.', breakdown: 'wenn + Präsens.' },
        { german: 'Ich weiß nicht, wann der Kurs beginnt.', english: 'Eine indirekte Frage nach der Zeit — deshalb „wann“.', breakdown: 'wann als Fragewort.' },
        { german: 'Kannst du mir sagen, wann das Amt öffnet?', english: 'Auch hier fragt man nach der Zeit.', breakdown: 'indirekte Frage mit wann.' },
        { german: 'Als ich das Formular abgab, war der Schalter schon fast zu.', english: 'Ein einzelner Moment in der Vergangenheit.', breakdown: 'als + Präteritum; abgeben → gab ab.' },
        { german: 'Wenn der Zug Verspätung hat, nehme ich den Bus.', english: 'Das passiert öfter — also „wenn“.', breakdown: 'Wiederholung plus Bedingung.' },
        { german: 'Als wir uns das erste Mal trafen, sprachen wir nur Englisch.', english: '„das erste Mal“ zeigt: einmalig.', breakdown: 'als + Präteritum.' },
        { german: 'Wenn ich nach Hause komme, koche ich zuerst.', english: 'Ein normaler Ablauf, der sich wiederholt.', breakdown: 'wenn + Präsens.' },
        { german: 'Ich war überrascht, als ich die Rechnung sah.', english: 'Der als-Satz steht hier hinten.', breakdown: 'Hauptsatz zuerst, dann der Nebensatz.' }
      ],
      comparisons: [
        {
          concept: 'Ein Moment oder jedes Mal?',
          explanation: 'Frag dich: Ist es einmal in der Vergangenheit passiert? Dann „als“. Passiert es öfter, oder ist es eine Bedingung? Dann „wenn“.'
        },
        {
          concept: 'als, wenn oder wann?',
          explanation: 'als = einmal in der Vergangenheit. wenn = wiederholt oder Bedingung. wann = nur in Fragen, direkt oder indirekt.'
        },
        {
          concept: 'Kurz oder lang — egal',
          explanation: '„als“ hängt nicht von der Länge ab. Als der Brief ankam (kurz) und Als ich ein Kind war (lang) sind beide einmalig.'
        },
        {
          concept: 'Der Test mit „immer“',
          explanation: 'Kannst du „immer“ davorsetzen? Immer wenn es regnet … Dann ist „wenn“ richtig. Bei „als“ geht das nicht.'
        }
      ],
      quickSummary: [
        'als = einmal in der Vergangenheit.',
        'wenn = wiederholt, Gegenwart, Zukunft oder Bedingung.',
        'Beide schicken das Verb ans Ende.',
        'Nebensatz vorne → danach kommt das Verb.',
        'als gilt auch für lange Abschnitte: Als ich ein Kind war …',
        'immer wenn / jedes Mal, wenn = deutliche Wiederholung.',
        'wann steht nur in Fragen: Ich weiß nicht, wann er kommt.',
        'als + Präteritum; wenn für die Zukunft + Präsens.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Wort passt zu einem einmaligen Ereignis in der Vergangenheit: als oder wenn?',
          answer: 'als',
          explanation: 'Für ein einmaliges Ereignis in der Vergangenheit nimmt man „als“.'
        },
        {
          question: 'Welche zwei Fragen helfen dir bei der Wahl?',
          answer: 'Ist es Vergangenheit? Und: War es nur einmal?',
          explanation: 'Zweimal ja → als. Sonst → wenn.'
        },
        {
          question: 'Heißt „Als ich ein Kind war“ oder „Wenn ich ein Kind war“?',
          answer: 'Als ich ein Kind war.',
          explanation: 'Die Kindheit war lang, aber sie war nur einmal.'
        },
        {
          question: 'Wofür brauchst du „wann“?',
          answer: 'Nur für Fragen — direkt oder indirekt.',
          explanation: 'Wann kommst du? Ich weiß nicht, wann du kommst.'
        },
        {
          question: 'Was bedeutet „immer wenn“?',
          answer: 'Jedes Mal.',
          explanation: 'Immer wenn es regnet, nehme ich die U-Bahn.'
        },
        {
          question: 'Welches Wort passt für eine Bedingung in der Zukunft?',
          answer: 'wenn',
          explanation: 'Wenn ich morgen Zeit habe, komme ich mit.'
        },
        {
          question: 'Kann man „als“ für die Zukunft benutzen?',
          answer: 'Nein, nur für die Vergangenheit.',
          explanation: 'Für die Zukunft nimmst du immer „wenn“.'
        },
        {
          question: 'Wo steht das Verb in einem als-Satz?',
          answer: 'Ganz am Ende.',
          explanation: 'Als ich den Brief bekam, war ich überrascht.'
        },
        {
          question: 'Was kommt direkt nach einem als-Satz am Satzanfang?',
          answer: 'Das Verb des Hauptsatzes.',
          explanation: 'Als der Brief ankam, war ich froh.'
        },
        {
          question: 'Darf der als-Satz auch hinten stehen?',
          answer: 'Ja: Ich rief an, als die Heizung ausfiel.',
          explanation: 'Dann bleibt der Hauptsatz ganz normal.'
        },
        {
          question: 'Welche Zeitform steht meistens im als-Satz?',
          answer: 'Das Präteritum.',
          explanation: 'Es geht ja immer um die Vergangenheit.'
        },
        {
          question: 'Mit welchem Test erkennst du „wenn“?',
          answer: 'Man kann „immer“ davorsetzen.',
          explanation: 'Bei „als“ funktioniert dieser Test nicht.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich nach Berlin kam, war ich nervös.',
          answer: 'Als',
          explanation: 'Die Ankunft ist einmal passiert.'
        },
        {
          sentence: '___ ich ein Kind war, wohnte ich in einer kleinen Stadt.',
          answer: 'Als',
          explanation: 'Die Kindheit war lang, aber nur einmal.'
        },
        {
          sentence: '___ ich morgen Zeit habe, komme ich mit.',
          answer: 'Wenn',
          explanation: 'Eine Bedingung in der Zukunft braucht „wenn“.'
        },
        {
          sentence: 'Immer ___ es regnet, nehme ich die U-Bahn.',
          answer: 'wenn',
          explanation: 'Nach „immer“ steht „wenn“.'
        },
        {
          sentence: 'Ich weiß nicht, ___ der Kurs beginnt. (Frage nach der Zeit)',
          answer: 'wann',
          explanation: 'In einer indirekten Frage steht „wann“.'
        },
        {
          sentence: '___ ich früher Prüfungen hatte, war ich immer nervös.',
          answer: 'Wenn',
          explanation: 'Das ist oft passiert — also „wenn“.'
        },
        {
          sentence: '___ ich noch studierte, arbeitete ich abends in einem Café.',
          answer: 'Als',
          explanation: 'Das Studium ist ein einmaliger Abschnitt.'
        },
        {
          sentence: 'Jedes Mal, ___ ich anrufe, ist besetzt.',
          answer: 'wenn',
          explanation: '„jedes Mal, wenn“ zeigt die Wiederholung.'
        },
        {
          sentence: 'Ich war überrascht, ___ ich die Rechnung sah.',
          answer: 'als',
          explanation: 'Ein einzelner Moment in der Vergangenheit.'
        },
        {
          sentence: '___ der Zug Verspätung hat, nehme ich den Bus.',
          answer: 'Wenn',
          explanation: 'Das passiert öfter — also „wenn“.'
        },
        {
          sentence: 'Als der Brief ankam, ___ ich erleichtert. (sein, Präteritum)',
          answer: 'war',
          explanation: 'Nach dem Nebensatz kommt sofort das Verb.'
        },
        {
          sentence: 'Als ich das Formular ___, war der Schalter fast zu. (abgeben, Präteritum)',
          answer: 'abgab',
          explanation: 'Im Nebensatz bleibt das trennbare Verb zusammen.'
        },
        {
          sentence: 'Kannst du mir sagen, ___ das Amt öffnet?',
          answer: 'wann',
          explanation: 'Eine indirekte Frage nach der Zeit.'
        },
        {
          sentence: '___ wir uns das erste Mal trafen, sprachen wir nur Englisch.',
          answer: 'Als',
          explanation: '„das erste Mal“ zeigt: einmalig.'
        },
        {
          sentence: '___ du Fragen hast, schreib mir einfach.',
          answer: 'Wenn',
          explanation: 'Eine Bedingung in der Gegenwart.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle die Bedingung in der Zukunft.',
          options: ['Als ich morgen Zeit habe, komme ich.', 'Wenn ich morgen Zeit habe, komme ich.', 'Wann ich morgen Zeit habe, komme ich.'],
          correctIndex: 1,
          explanation: 'Bedingungen in der Zukunft brauchen „wenn“.'
        },
        {
          question: 'Welcher Satz über die Kindheit ist richtig?',
          options: [
            'Wenn ich ein Kind war, wohnte ich in Indien.',
            'Als ich ein Kind war, wohnte ich in Indien.',
            'Wann ich ein Kind war, wohnte ich in Indien.'
          ],
          correctIndex: 1,
          explanation: 'Die Kindheit war lang, aber nur einmal — also „als“.'
        },
        {
          question: 'Welches Wort passt? Ich weiß nicht, ___ der Kurs beginnt.',
          options: ['als', 'wenn', 'wann'],
          correctIndex: 2,
          explanation: 'In einer indirekten Frage nach der Zeit steht „wann“.'
        },
        {
          question: 'Welches Wort passt? Immer ___ es regnet, nehme ich die U-Bahn.',
          options: ['als', 'wenn', 'wann'],
          correctIndex: 1,
          explanation: 'Nach „immer“ steht „wenn“, weil es sich wiederholt.'
        },
        {
          question: 'Welcher Satz beschreibt ein einmaliges Ereignis?',
          options: [
            'Wenn ich Urlaub hatte, fuhr ich ans Meer.',
            'Als ich nach Deutschland kam, konnte ich wenig Deutsch.',
            'Wenn ich anrufe, ist besetzt.'
          ],
          correctIndex: 1,
          explanation: 'Die Ankunft in Deutschland war einmal.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Als ich den Brief bekam war ich überrascht.',
            'Als ich den Brief bekam, war ich überrascht.',
            'Als ich bekam den Brief, war ich überrascht.'
          ],
          correctIndex: 1,
          explanation: 'Komma vor dem Hauptsatz, Verb am Ende des Nebensatzes.'
        },
        {
          question: 'Welches Wort passt? ___ du Fragen hast, schreib mir einfach.',
          options: ['Als', 'Wenn', 'Wann'],
          correctIndex: 1,
          explanation: 'Eine Bedingung in der Gegenwart braucht „wenn“.'
        },
        {
          question: 'Mit welchem Test erkennst du „wenn“?',
          options: [
            'Man kann „immer“ davorsetzen.',
            'Das Verb steht auf Position 2.',
            'Es steht immer am Satzende.'
          ],
          correctIndex: 0,
          explanation: 'Immer wenn es regnet … Bei „als“ geht das nicht.'
        },
        {
          question: 'Kann „als“ für die Zukunft stehen?',
          options: ['ja, immer', 'nein, nur für die Vergangenheit', 'nur mit Modalverb'],
          correctIndex: 1,
          explanation: 'Für die Zukunft nimmst du „wenn“.'
        },
        {
          question: 'Welcher Satz zeigt eine Wiederholung in der Vergangenheit?',
          options: [
            'Als ich Urlaub hatte, fuhr ich ans Meer.',
            'Wenn ich damals Urlaub hatte, fuhr ich immer ans Meer.',
            'Wann ich Urlaub hatte, fuhr ich ans Meer.'
          ],
          correctIndex: 1,
          explanation: '„immer“ plus „wenn“ zeigt: Das passierte öfter.'
        },
        {
          question: 'Welches Wort passt? Kannst du mir sagen, ___ das Amt öffnet?',
          options: ['wenn', 'wann', 'als'],
          correctIndex: 1,
          explanation: 'Auch das ist eine indirekte Frage nach der Zeit.'
        },
        {
          question: 'Wo steht der Nebensatz in „Ich rief an, als die Heizung ausfiel“?',
          options: ['vorne', 'hinten', 'in der Mitte'],
          correctIndex: 1,
          explanation: 'Der Nebensatz darf vorne oder hinten stehen.'
        },
        {
          question: 'Welche Zeitform steht meistens im als-Satz?',
          options: ['Präsens', 'Präteritum', 'Futur'],
          correctIndex: 1,
          explanation: 'Es geht immer um die Vergangenheit.'
        },
        {
          question: 'Welcher Satz ist falsch?',
          options: [
            'Wenn ich Zeit habe, rufe ich an.',
            'Wann ich Zeit habe, rufe ich an.',
            'Als ich Zeit hatte, rief ich an.'
          ],
          correctIndex: 1,
          explanation: '„wann“ steht nicht in einer Bedingung.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Der Brief kam an, und du warst froh. (mit „als“)',
          correctAnswer: 'Als der Brief ankam, war ich froh.',
          explanation: 'Einmaliges Ereignis → „als“. Danach beginnt der Hauptsatz mit „war“.'
        },
        {
          prompt: 'Sag mit „als“: Du warst ein Kind. Du wohntest in Indien.',
          correctAnswer: 'Als ich ein Kind war, wohnte ich in Indien.',
          explanation: 'Ein langer, aber einmaliger Abschnitt → „als“.'
        },
        {
          prompt: 'Sag mit „wenn“: Du hast morgen Zeit. Dann kommst du mit.',
          correctAnswer: 'Wenn ich morgen Zeit habe, komme ich mit.',
          explanation: 'Bedingung in der Zukunft → „wenn“ + Präsens.'
        },
        {
          prompt: 'Sag mit „immer wenn“: Es regnet. Du nimmst die U-Bahn.',
          correctAnswer: 'Immer wenn es regnet, nehme ich die U-Bahn.',
          explanation: '„immer wenn“ zeigt: jedes Mal.'
        },
        {
          prompt: 'Bau die indirekte Frage: Wann beginnt der Kurs? (Ich weiß nicht, …)',
          correctAnswer: 'Ich weiß nicht, wann der Kurs beginnt.',
          explanation: 'In der indirekten Frage bleibt „wann“, das Verb geht ans Ende.'
        },
        {
          prompt: 'Sag mit „als“ hinten: Du warst überrascht. Du sahst die Rechnung.',
          correctAnswer: 'Ich war überrascht, als ich die Rechnung sah.',
          explanation: 'Der als-Satz darf auch hinten stehen.'
        },
        {
          prompt: 'Sag mit „wenn“: Der Zug hat Verspätung. Du nimmst den Bus.',
          correctAnswer: 'Wenn der Zug Verspätung hat, nehme ich den Bus.',
          explanation: 'Das passiert öfter → „wenn“.'
        },
        {
          prompt: 'Sag mit „als“: Du studiertest noch. Du arbeitetest abends in einem Café.',
          correctAnswer: 'Als ich noch studierte, arbeitete ich abends in einem Café.',
          explanation: 'Das Studium ist ein einmaliger Abschnitt.'
        },
        {
          prompt: 'Sag mit „wenn“: Du kommst nach Hause. Du kochst zuerst.',
          correctAnswer: 'Wenn ich nach Hause komme, koche ich zuerst.',
          explanation: 'Ein Ablauf, der sich wiederholt → „wenn“ + Präsens.'
        }
      ]
    },
    reviewCards: [
      { front: 'Einmal in der Vergangenheit', back: 'als' },
      { front: 'Wiederholt, Zukunft oder Bedingung', back: 'wenn' },
      { front: 'Die zwei Fragen', back: 'Vergangenheit? Nur einmal? Zweimal ja → als.' },
      { front: 'Lange Abschnitte', back: 'Als ich ein Kind war … — lang, aber nur einmal.' },
      { front: 'wann', back: 'Nur in Fragen: Wann kommst du? / Ich weiß nicht, wann du kommst.' },
      { front: 'Der immer-Test', back: 'Passt „immer“ davor? Dann ist „wenn“ richtig.' },
      { front: 'immer wenn / jedes Mal, wenn', back: 'Deutliche Wiederholung.' },
      { front: 'Zeitform im als-Satz', back: 'Meistens Präteritum.' },
      { front: 'Zeitform im wenn-Satz (Zukunft)', back: 'Präsens: Wenn ich morgen Zeit habe, …' },
      { front: 'Verbposition', back: 'Beide schicken das konjugierte Verb ans Ende.' },
      { front: 'Nebensatz vorne', back: 'Danach kommt sofort das Verb des Hauptsatzes.' },
      { front: 'Nebensatz hinten', back: 'Ich rief an, als die Heizung ausfiel.' }
    ],
    relatedTopics: [
      'b1-nachdem-bevor-waehrend-seitdem',
      'b1-subordinate-modal-perfect-order',
      'b1-indirect-questions-review',
      'b1-hypothetical-wenn'
    ]
  }),
  createB1Topic({
    id: 'b1-nachdem-bevor-waehrend-seitdem',
    category: 'Subordinate Clauses',
    title: 'bevor, nachdem, während, seitdem',
    shortDescription: 'Ereignisse zeitlich verbinden: vorher, nachher, gleichzeitig und seit einem Zeitpunkt.',
    whyItMatters: 'Mit diesen Konnektoren erklärst du Abläufe in Geschichten, bei Terminen, bei der Arbeit und in Beschwerden.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-plusquamperfekt-intro', 'b1-narration-time-connectors'],
    tags: ['subordinate clauses', 'time connectors', 'narration', 'zeitenfolge'],
    lesson: {
      overview: 'bevor, nachdem, während und seitdem leiten Zeit-Nebensätze ein. Das konjugierte Verb steht immer am Ende.',
      coreRule: 'bevor = vorher. nachdem = danach. während = gleichzeitig. seitdem = ab einem Zeitpunkt bis heute. Alle vier bilden Nebensätze.',
      detailedExplanation: [
        'Nach „bevor“ steht das Ereignis, das SPÄTER kommt: Bevor ich ging, bezahlte ich. (Erst bezahlen, dann gehen.)',
        'Nach „nachdem“ steht das Ereignis, das FRÜHER war — sehr oft im Plusquamperfekt: Nachdem ich bezahlt hatte, ging ich.',
        '„während“ zeigt: Zwei Dinge passieren gleichzeitig. Während ich wartete, las ich die E-Mail.',
        '„seitdem“ zeigt einen Startpunkt in der Vergangenheit, der bis heute wirkt. Beispiel: Seitdem ich umgezogen bin, fahre ich länger zur Arbeit.',
        'In allen vier Nebensätzen steht das Verb ganz am Ende.',
        'Jeder Konnektor hat seine eigene Zeitenfolge. Das ist der schwierigste Teil auf B1.',
        'Bei „nachdem“ gilt der Zeitsprung: Der Nebensatz steht eine Stufe früher als der Hauptsatz.',
        'Also: nachdem + Plusquamperfekt → Hauptsatz im Präteritum. Oder: nachdem + Perfekt → Hauptsatz im Präsens.',
        'Beispiel für die Gegenwart: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.',
        'Bei „bevor“ gibt es keinen Zeitsprung. Beide Sätze stehen in der gleichen Zeitform.',
        'Also: Bevor ich gehe, bezahle ich. Oder in der Vergangenheit: Bevor ich ging, bezahlte ich.',
        'Auch bei „während“ stehen beide Teile in der gleichen Zeitform, weil alles gleichzeitig passiert.',
        'Bei „seitdem“ steht der Nebensatz oft im Perfekt und der Hauptsatz im Präsens: Seitdem ich umgezogen bin, brauche ich länger.',
        'Achtung: „während“ hat noch eine zweite Bedeutung. Es kann auch einen Gegensatz zeigen.',
        'Beispiel: Ich arbeite gern im Team, während mein Kollege lieber allein arbeitet.',
        'Achtung: „während“ ist auch eine Präposition. Dann folgt ein Nomen im Genitiv: während des Termins.',
        '„seit“ und „seitdem“ sind ähnlich. seit + Nomen: seit einem Jahr. seitdem + Nebensatz: seitdem ich hier wohne.',
        'Der Nebensatz darf immer vorne oder hinten stehen. Vorne ist er Position 1, also folgt sofort das Verb.',
        'Merke die Reihenfolge im Kopf: Was war zuerst? Dann wähle den Konnektor, nicht umgekehrt.'
      ],
      structurePatterns: [
        'Bevor + Subjekt + Rest + Verb, Hauptsatz.',
        'Nachdem + Subjekt + Partizip II + hatte/war, Hauptsatz.',
        'Während + Subjekt + Rest + Verb, Hauptsatz.',
        'Seitdem + Subjekt + Rest + Verb, Hauptsatz.',
        'Zeitsprung: nachdem + Plusquamperfekt → Präteritum',
        'Zeitsprung in der Gegenwart: nachdem + Perfekt → Präsens',
        'Kein Zeitsprung: Bevor ich gehe, bezahle ich.',
        'seit + Nomen (seit einem Jahr) / seitdem + Nebensatz',
        'während + Genitiv als Präposition: während des Termins'
      ],
      memoryTips: [
        '„nachdem“ schaut zurück — deshalb passt das Plusquamperfekt so gut.',
        '„während“ heißt: zur gleichen Zeit.',
        'Nur „nachdem“ macht einen Zeitsprung. bevor und während bleiben in einer Zeit.',
        'Frag zuerst: Was war zuerst? Danach wählst du den Konnektor.',
        'seit + Nomen, seitdem + ganzer Satz.',
        '„während“ kann auch Gegensatz heißen — achte auf den Sinn.'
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
        },
        {
          mistake: 'Nachdem ich frühstücke, gehe ich zur Arbeit.',
          whyWrong: 'Bei „nachdem“ steht der Nebensatz immer eine Stufe früher.',
          correctForm: 'Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.'
        },
        {
          mistake: 'Bevor ich gegangen war, bezahlte ich.',
          whyWrong: 'Bei „bevor“ gibt es keinen Zeitsprung. Beide Teile stehen in der gleichen Zeit.',
          correctForm: 'Bevor ich ging, bezahlte ich.'
        },
        {
          mistake: 'Während ich gewartet hatte, las ich die E-Mail.',
          whyWrong: 'Gleichzeitig heißt: gleiche Zeitform in beiden Teilen.',
          correctForm: 'Während ich wartete, las ich die E-Mail.'
        },
        {
          mistake: 'Seitdem einem Jahr wohne ich hier.',
          whyWrong: 'Vor einem Nomen steht „seit“, nicht „seitdem“.',
          correctForm: 'Seit einem Jahr wohne ich hier.'
        },
        {
          mistake: 'Während der Termin klingelte mein Handy.',
          whyWrong: 'Als Präposition steht „während“ mit dem Genitiv.',
          correctForm: 'Während des Termins klingelte mein Handy.'
        }
      ],
      examples: [
        { german: 'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.', english: 'Erst lesen, dann unterschreiben. Das Verb steht am Ende.', breakdown: 'bevor-Satz mit Verb am Ende.' },
        { german: 'Nachdem ich die Rechnung bezahlt hatte, bekam ich eine Bestätigung.', english: 'Zuerst bezahlen (Plusquamperfekt), dann die Bestätigung (Präteritum).', breakdown: 'nachdem + Plusquamperfekt.' },
        { german: 'Während ich im Wartezimmer saß, füllte ich das Formular aus.', english: 'Beides passiert zur gleichen Zeit.', breakdown: 'während = gleichzeitig.' },
        { german: 'Seitdem ich umgezogen bin, brauche ich länger zur Arbeit.', english: 'Der Umzug war früher, die Folge ist bis heute da.', breakdown: 'seitdem + Perfekt, Hauptsatz im Präsens.' },
        { german: 'Ich rufe dich an, bevor ich losfahre.', english: 'Der Nebensatz kann auch hinten stehen.', breakdown: 'bevor-Satz am Satzende.' },
        { german: 'Nachdem der Techniker gekommen war, funktionierte das Internet wieder.', english: 'Der Techniker kam zuerst — deshalb „war gekommen“.', breakdown: 'war gekommen = Plusquamperfekt mit „sein“.' },
        { german: 'Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.', english: 'Der Zeitsprung in der Gegenwart: Perfekt im Nebensatz, Präsens im Hauptsatz.', breakdown: 'nachdem + Perfekt → Präsens.' },
        { german: 'Bevor ich gehe, bezahle ich.', english: 'Bei „bevor“ stehen beide Teile in der gleichen Zeitform.', breakdown: 'Kein Zeitsprung.' },
        { german: 'Bevor ich ging, bezahlte ich.', english: 'Der gleiche Satz in der Vergangenheit — wieder ohne Zeitsprung.', breakdown: 'Beide Teile im Präteritum.' },
        { german: 'Während ich telefonierte, schrieb mein Kollege das Protokoll.', english: 'Zwei Handlungen zur gleichen Zeit, beide im Präteritum.', breakdown: 'während = gleichzeitig.' },
        { german: 'Ich arbeite gern im Team, während mein Kollege lieber allein arbeitet.', english: 'Hier zeigt „während“ einen Gegensatz, keine Zeit.', breakdown: 'während = Gegensatz.' },
        { german: 'Während des Termins klingelte mein Handy.', english: 'Als Präposition steht „während“ mit dem Genitiv.', breakdown: 'während + Genitiv: des Termins.' },
        { german: 'Seit einem Jahr wohne ich in dieser Stadt.', english: 'Vor einem Nomen steht „seit“, nicht „seitdem“.', breakdown: 'seit + Dativ: einem Jahr.' },
        { german: 'Seitdem ich den Kurs besuche, verstehe ich mehr.', english: 'Vor einem ganzen Satz steht „seitdem“.', breakdown: 'seitdem + Nebensatz, Hauptsatz im Präsens.' },
        { german: 'Nachdem wir den Vertrag unterschrieben hatten, bekamen wir die Schlüssel.', english: 'Erst unterschreiben, dann die Schlüssel.', breakdown: 'hatten unterschrieben; bekamen.' },
        { german: 'Bevor du das Formular abschickst, prüfe bitte alles noch einmal.', english: 'Auch mit dem Imperativ funktioniert der bevor-Satz.', breakdown: 'bevor-Satz mit trennbarem Verb am Ende.' },
        { german: 'Während ich auf den Bus wartete, rief mich mein Chef an.', english: 'Beide Handlungen laufen gleichzeitig im Präteritum.', breakdown: 'während + Präteritum.' }
      ],
      comparisons: [
        {
          concept: '„nachdem“ oder „danach“?',
          explanation: '„nachdem“ leitet einen Nebensatz ein — das Verb steht am Ende. „danach“ beginnt einen Hauptsatz — das Verb steht auf Position 2.'
        },
        {
          concept: 'Der Zeitsprung bei „nachdem“',
          explanation: 'Nur nachdem springt eine Stufe zurück: Plusquamperfekt → Präteritum, oder Perfekt → Präsens. Bei bevor und während bleibt die Zeitform gleich.'
        },
        {
          concept: 'seit oder seitdem?',
          explanation: 'seit steht vor einem Nomen: seit einem Jahr. seitdem leitet einen ganzen Nebensatz ein: seitdem ich hier wohne.'
        },
        {
          concept: 'während — Zeit oder Gegensatz?',
          explanation: 'Zeit: Während ich wartete, las ich. Gegensatz: Ich arbeite gern im Team, während mein Kollege lieber allein arbeitet. Der Sinn zeigt dir, was gemeint ist.'
        }
      ],
      quickSummary: [
        'bevor = vorher.',
        'nachdem = danach, oft mit dem Plusquamperfekt.',
        'während = gleichzeitig.',
        'seitdem = ab einem Zeitpunkt, mit Wirkung bis heute.',
        'Nur nachdem macht einen Zeitsprung.',
        'nachdem + Plusquamperfekt → Präteritum; nachdem + Perfekt → Präsens.',
        'bevor und während: gleiche Zeitform in beiden Teilen.',
        'seit + Nomen, seitdem + Nebensatz.',
        'während kann auch Gegensatz heißen oder Präposition mit Genitiv sein.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welche drei temporalen Präpositionen stehen mit dem Genitiv?',
          answer: 'innerhalb, außerhalb und während.',
          explanation: 'Alle drei: während meines Urlaubs, innerhalb einer Woche.'
        },
        {
          question: 'Was ist der Unterschied zwischen „seit zwei Jahren" und „vor zwei Jahren"?',
          answer: '„seit" dauert bis jetzt, „vor" ist ein Punkt in der Vergangenheit.',
          explanation: 'Seit zwei Jahren wohne ich hier. Vor zwei Jahren bin ich eingezogen.'
        },
        {
          question: 'Wie heißt die Klammer für „ungefähr zu dieser Zeit"?',
          answer: 'um … herum: um Ostern herum.',
          explanation: 'Beide Teile gehören zusammen.'
        },
        {
          question: 'Welchen Kasus verlangt „innerhalb"?',
          answer: 'Den Genitiv: innerhalb einer Woche.',
          explanation: 'Nicht den Dativ, auch wenn das oft gehört wird.'
        },
        {
          question: 'Welcher Konnektor steht oft mit dem Plusquamperfekt?',
          answer: 'nachdem',
          explanation: 'Nach „nachdem“ steht das frühere, schon fertige Ereignis.'
        },
        {
          question: 'Welcher der vier Konnektoren macht einen Zeitsprung?',
          answer: 'Nur „nachdem“.',
          explanation: 'bevor, während und seitdem bleiben in einer Zeitform.'
        },
        {
          question: 'Welche Zeitenfolge gehört zu „nachdem“ in der Vergangenheit?',
          answer: 'Plusquamperfekt im Nebensatz, Präteritum im Hauptsatz.',
          explanation: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          question: 'Welche Zeitenfolge gehört zu „nachdem“ in der Gegenwart?',
          answer: 'Perfekt im Nebensatz, Präsens im Hauptsatz.',
          explanation: 'Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.'
        },
        {
          question: 'Welches Ereignis kommt bei „bevor“ zuerst?',
          answer: 'Das im Hauptsatz.',
          explanation: 'Bevor ich ging, bezahlte ich. — Bezahlen war zuerst.'
        },
        {
          question: 'Welche Zeitform steht bei „bevor“ im Nebensatz?',
          answer: 'Die gleiche wie im Hauptsatz.',
          explanation: 'Bevor ich gehe, bezahle ich. / Bevor ich ging, bezahlte ich.'
        },
        {
          question: 'Was bedeutet „während“ als Zeitkonnektor?',
          answer: 'Zur gleichen Zeit.',
          explanation: 'Während ich wartete, las ich die E-Mail.'
        },
        {
          question: 'Welche zweite Bedeutung hat „während“?',
          answer: 'Einen Gegensatz.',
          explanation: 'Ich arbeite gern im Team, während mein Kollege lieber allein arbeitet.'
        },
        {
          question: 'Welchen Fall braucht „während“ als Präposition?',
          answer: 'Den Genitiv.',
          explanation: 'Während des Termins klingelte mein Handy.'
        },
        {
          question: 'Was ist der Unterschied zwischen „seit“ und „seitdem“?',
          answer: 'seit + Nomen, seitdem + ganzer Nebensatz.',
          explanation: 'Seit einem Jahr … / Seitdem ich hier wohne, …'
        },
        {
          question: 'Welche Zeitform steht im Hauptsatz nach „seitdem“?',
          answer: 'Meistens das Präsens.',
          explanation: 'Die Wirkung reicht bis heute.'
        },
        {
          question: 'Wo steht das Verb in allen vier Nebensätzen?',
          answer: 'Ganz am Ende.',
          explanation: 'Das gilt für bevor, nachdem, während und seitdem.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ der Aktion habe ich viel mehr Platz in der Wohnung. (Zeitraum bis jetzt)',
          answer: 'Seit',
          explanation: 'seit + Dativ für einen Zeitraum, der andauert.'
        },
        {
          sentence: '___ einer Woche muss die Reklamation bearbeitet sein. (Frist)',
          answer: 'Innerhalb',
          explanation: 'innerhalb + Genitiv nennt eine Frist.'
        },
        {
          sentence: '___ Einkaufen achte ich auf die Herkunft der Produkte.',
          answer: 'Beim',
          explanation: 'bei + dem = beim, für etwas, das gleichzeitig passiert.'
        },
        {
          sentence: '___ vier Wochen wird alles aussortiert, was niemand mitgenommen hat.',
          answer: 'Nach',
          explanation: 'nach + Dativ für den Zeitpunkt danach.'
        },
        {
          sentence: '___ Anfang an wollte ich weniger besitzen.',
          answer: 'Von',
          explanation: 'Die feste Wendung heißt „von Anfang an".'
        },
        {
          sentence: 'Der Laden ist ___ 12 und 13 Uhr geschlossen.',
          answer: 'zwischen',
          explanation: 'zwischen + Dativ für einen Zeitraum mit zwei Grenzen.'
        },
        {
          sentence: 'Nachdem ich bezahlt ___, bekam ich eine Quittung.',
          answer: 'hatte',
          explanation: 'Plusquamperfekt: hatte + Partizip II.'
        },
        {
          sentence: 'Nachdem ich gefrühstückt ___, gehe ich zur Arbeit. (Gegenwart)',
          answer: 'habe',
          explanation: 'Zeitsprung in der Gegenwart: Perfekt → Präsens.'
        },
        {
          sentence: '___ ich den Vertrag unterschreibe, lese ich ihn genau. (vorher lesen)',
          answer: 'Bevor',
          explanation: 'Erst lesen, dann unterschreiben.'
        },
        {
          sentence: 'Bevor ich ___, bezahlte ich. (gehen, Präteritum)',
          answer: 'ging',
          explanation: 'Bei „bevor“ gibt es keinen Zeitsprung.'
        },
        {
          sentence: '___ ich im Wartezimmer saß, füllte ich das Formular aus. (gleichzeitig)',
          answer: 'Während',
          explanation: 'Beides passiert zur gleichen Zeit.'
        },
        {
          sentence: '___ ich umgezogen bin, brauche ich länger zur Arbeit. (Start bis heute)',
          answer: 'Seitdem',
          explanation: 'Der Umzug war früher, die Folge ist bis heute da.'
        },
        {
          sentence: '___ einem Jahr wohne ich in dieser Stadt. (vor einem Nomen)',
          answer: 'Seit',
          explanation: 'Vor einem Nomen steht „seit“.'
        },
        {
          sentence: 'Während ___ Termins klingelte mein Handy. (der Termin, Genitiv)',
          answer: 'des',
          explanation: 'Als Präposition steht „während“ mit dem Genitiv.'
        },
        {
          sentence: 'Nachdem der Techniker gekommen ___, funktionierte das Internet wieder.',
          answer: 'war',
          explanation: 'kommen nimmt „sein“ → war gekommen.'
        },
        {
          sentence: 'Nachdem wir den Vertrag unterschrieben ___, bekamen wir die Schlüssel.',
          answer: 'hatten',
          explanation: 'unterschreiben nimmt „haben“ → hatten unterschrieben.'
        },
        {
          sentence: 'Während ich telefonierte, ___ mein Kollege das Protokoll. (schreiben, Präteritum)',
          answer: 'schrieb',
          explanation: 'Der Nebensatz ist Position 1, danach kommt sofort das Verb.'
        },
        {
          sentence: 'Ich rufe dich an, ___ ich losfahre. (vorher anrufen)',
          answer: 'bevor',
          explanation: 'Der Nebensatz kann auch hinten stehen.'
        },
        {
          sentence: '___ ich den Kurs besuche, verstehe ich mehr. (Start bis heute)',
          answer: 'Seitdem',
          explanation: 'Vor einem ganzen Satz steht „seitdem“.'
        },
        {
          sentence: 'Ich arbeite gern im Team, ___ mein Kollege lieber allein arbeitet. (Gegensatz)',
          answer: 'während',
          explanation: 'Hier zeigt „während“ keinen Zeitpunkt, sondern einen Gegensatz.'
        }
      ],
      multipleChoice: [
        {
          question: '„___ zwei Jahren steht bei uns im Hof ein Umsonstschrank."',
          options: ['Seit', 'Vor', 'Ab'],
          correctIndex: 0,
          explanation: '„seit" beschreibt einen Zeitraum, der bis jetzt dauert. „vor zwei Jahren" wäre ein Punkt.'
        },
        {
          question: '„___ meines Urlaubs habe ich die Wohnung renoviert."',
          options: ['Während', 'Innerhalb', 'Bei'],
          correctIndex: 0,
          explanation: '„während" + Genitiv: beides passiert gleichzeitig.'
        },
        {
          question: 'Welche Präposition verlangt den Genitiv?',
          options: ['innerhalb', 'seit', 'gegen'],
          correctIndex: 0,
          explanation: 'innerhalb, außerhalb und während stehen mit dem Genitiv.'
        },
        {
          question: '„Sie können die Ware ___ von 14 Tagen zurückgeben."',
          options: ['innerhalb', 'außerhalb', 'während'],
          correctIndex: 0,
          explanation: '„innerhalb" nennt eine Frist: in diesem Zeitraum, nicht später.'
        },
        {
          question: '„Ich lebe schon ___ zwei Jahre in dieser Wohnung."',
          options: ['über', 'seit', 'ab'],
          correctIndex: 0,
          explanation: '„über" + Akkusativ heißt hier „mehr als". Mit „seit" hieße es „seit zwei Jahren".'
        },
        {
          question: '„___ Ostern herum habe ich immer frei."',
          options: ['Um', 'An', 'In'],
          correctIndex: 0,
          explanation: 'Die feste Klammer „um … herum" bedeutet „ungefähr zu dieser Zeit".'
        },
        {
          question: 'Welcher Konnektor bedeutet „zur gleichen Zeit“?',
          options: ['bevor', 'während', 'seitdem'],
          correctIndex: 1,
          explanation: '„während“ zeigt: Beides passiert gleichzeitig.'
        },
        {
          question: 'Welcher Satz mit „nachdem“ ist richtig?',
          options: [
            'Nachdem ich frühstücke, gehe ich zur Arbeit.',
            'Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.',
            'Nachdem ich gefrühstückt hatte, gehe ich zur Arbeit.'
          ],
          correctIndex: 1,
          explanation: 'Zeitsprung in der Gegenwart: Perfekt im Nebensatz, Präsens im Hauptsatz.'
        },
        {
          question: 'Welcher Satz mit „bevor“ ist richtig?',
          options: [
            'Bevor ich gegangen war, bezahlte ich.',
            'Bevor ich ging, bezahlte ich.',
            'Bevor ich gehe, bezahlte ich.'
          ],
          correctIndex: 1,
          explanation: 'Bei „bevor“ gibt es keinen Zeitsprung.'
        },
        {
          question: 'Welcher Konnektor macht als Einziger einen Zeitsprung?',
          options: ['bevor', 'nachdem', 'während', 'seitdem'],
          correctIndex: 1,
          explanation: 'Der nachdem-Satz steht immer eine Stufe früher.'
        },
        {
          question: 'In welchem Satz war das Bezahlen zuerst?',
          options: [
            'Bevor ich bezahlte, ging ich.',
            'Bevor ich ging, bezahlte ich.',
            'Während ich ging, bezahlte ich.'
          ],
          correctIndex: 1,
          explanation: 'Nach „bevor“ steht das spätere Ereignis.'
        },
        {
          question: 'Welches Wort passt? ___ einem Jahr wohne ich hier.',
          options: ['Seit', 'Seitdem', 'Während'],
          correctIndex: 0,
          explanation: 'Vor einem Nomen steht „seit“.'
        },
        {
          question: 'Welches Wort passt? ___ ich hier wohne, nehme ich öfter die Bahn.',
          options: ['Seit', 'Seitdem', 'Bevor'],
          correctIndex: 1,
          explanation: 'Vor einem ganzen Satz steht „seitdem“.'
        },
        {
          question: 'Welcher Satz mit „während“ als Präposition ist richtig?',
          options: [
            'Während der Termin klingelte mein Handy.',
            'Während des Termins klingelte mein Handy.',
            'Während dem Termin klingelte mein Handy.'
          ],
          correctIndex: 1,
          explanation: 'Als Präposition steht „während“ mit dem Genitiv.'
        },
        {
          question: 'In welchem Satz zeigt „während“ einen Gegensatz?',
          options: [
            'Während ich wartete, las ich die E-Mail.',
            'Ich arbeite gern im Team, während mein Kollege lieber allein arbeitet.',
            'Während des Termins klingelte mein Handy.'
          ],
          correctIndex: 1,
          explanation: 'Hier geht es nicht um die Zeit, sondern um den Unterschied.'
        },
        {
          question: 'Welche Zeitenfolge gehört zu „nachdem“ in der Vergangenheit?',
          options: [
            'Präteritum → Präteritum',
            'Plusquamperfekt → Präteritum',
            'Präsens → Präteritum'
          ],
          correctIndex: 1,
          explanation: 'Nachdem ich bezahlt hatte, ging ich.'
        },
        {
          question: 'Welcher Satz mit „während“ ist richtig?',
          options: [
            'Während ich gewartet hatte, las ich die E-Mail.',
            'Während ich wartete, las ich die E-Mail.',
            'Während ich warte, las ich die E-Mail.'
          ],
          correctIndex: 1,
          explanation: 'Gleichzeitig heißt: gleiche Zeitform in beiden Teilen.'
        },
        {
          question: 'Wo steht das Verb in einem seitdem-Satz?',
          options: ['auf Position 2', 'ganz am Ende', 'direkt nach dem Subjekt'],
          correctIndex: 1,
          explanation: 'Alle vier Konnektoren schicken das Verb ans Ende.'
        },
        {
          question: 'Welches Hilfsverb passt? Nachdem der Techniker gekommen ___, funktionierte alles.',
          options: ['hatte', 'war', 'ist'],
          correctIndex: 1,
          explanation: 'kommen nimmt „sein“ → war gekommen.'
        },
        {
          question: 'Welche Zeitform steht im Hauptsatz nach „seitdem“?',
          options: ['Präsens', 'Plusquamperfekt', 'Futur'],
          correctIndex: 0,
          explanation: 'Die Wirkung reicht bis heute.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bilden Sie den Satz mit einer temporalen Präposition.',
          correctAnswer: 'Während meines Urlaubs habe ich die Wohnung renoviert',
          explanation: 'während + Genitiv am Satzanfang, dann Verb an zweiter Stelle.'
        },
        {
          prompt: 'Sag: Du rufst an, und danach fährst du los. (mit „bevor“)',
          correctAnswer: 'Bevor ich losgehe, rufe ich dich an.',
          explanation: '„bevor“ schickt „losgehe“ ans Ende; der Hauptsatz beginnt mit „rufe“.'
        },
        {
          prompt: 'Bau mit „nachdem“: Du hast bezahlt. Danach bekamst du eine Quittung.',
          correctAnswer: 'Nachdem ich bezahlt hatte, bekam ich eine Quittung.',
          explanation: 'Zeitsprung: Plusquamperfekt → Präteritum.'
        },
        {
          prompt: 'Bau mit „nachdem“ in der Gegenwart: Du frühstückst. Danach gehst du zur Arbeit.',
          correctAnswer: 'Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.',
          explanation: 'Zeitsprung in der Gegenwart: Perfekt → Präsens.'
        },
        {
          prompt: 'Bau mit „bevor“: Du unterschreibst den Vertrag. Vorher liest du ihn genau.',
          correctAnswer: 'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.',
          explanation: 'Kein Zeitsprung: beide Teile im Präsens.'
        },
        {
          prompt: 'Bau mit „während“: Du saßt im Wartezimmer. Gleichzeitig fülltest du das Formular aus.',
          correctAnswer: 'Während ich im Wartezimmer saß, füllte ich das Formular aus.',
          explanation: 'Gleiche Zeitform in beiden Teilen.'
        },
        {
          prompt: 'Bau mit „seitdem“: Du bist umgezogen. Seitdem brauchst du länger zur Arbeit.',
          correctAnswer: 'Seitdem ich umgezogen bin, brauche ich länger zur Arbeit.',
          explanation: 'seitdem + Perfekt, Hauptsatz im Präsens.'
        },
        {
          prompt: 'Sag mit „seit“ und einem Nomen: Du wohnst ein Jahr in dieser Stadt.',
          correctAnswer: 'Seit einem Jahr wohne ich in dieser Stadt.',
          explanation: 'Vor einem Nomen steht „seit“ mit dem Dativ.'
        },
        {
          prompt: 'Stell den Nebensatz nach hinten: Bevor ich losfahre, rufe ich dich an.',
          correctAnswer: 'Ich rufe dich an, bevor ich losfahre.',
          explanation: 'Steht der Nebensatz hinten, bleibt der Hauptsatz normal.'
        },
        {
          prompt: 'Bau mit „nachdem“: Ihr habt den Vertrag unterschrieben. Danach bekamt ihr die Schlüssel.',
          correctAnswer: 'Nachdem wir den Vertrag unterschrieben hatten, bekamen wir die Schlüssel.',
          explanation: 'Plusquamperfekt im Nebensatz, Präteritum im Hauptsatz.'
        }
      ]
    },
    reviewCards: [
      { front: 'vorher / danach / gleichzeitig / seit', back: 'bevor / nachdem / während / seitdem' },
      { front: '„nachdem“ mit dem früheren Ereignis', back: 'Nachdem ich bezahlt hatte, ging ich.' },
      { front: 'Der Zeitsprung', back: 'Nur nachdem springt zurück. bevor und während bleiben in einer Zeit.' },
      { front: 'nachdem in der Vergangenheit', back: 'Plusquamperfekt → Präteritum' },
      { front: 'nachdem in der Gegenwart', back: 'Perfekt → Präsens: Nachdem ich gefrühstückt habe, gehe ich.' },
      { front: 'bevor — welche Zeit?', back: 'Die gleiche in beiden Teilen: Bevor ich ging, bezahlte ich.' },
      { front: 'Bei „bevor“ zuerst?', back: 'Das Ereignis im Hauptsatz.' },
      { front: 'seit oder seitdem?', back: 'seit + Nomen (seit einem Jahr) · seitdem + Nebensatz' },
      { front: 'seitdem — Zeitform im Hauptsatz', back: 'Präsens, weil die Wirkung bis heute reicht.' },
      { front: 'während als Präposition', back: 'Mit Genitiv: während des Termins' },
      { front: 'während als Gegensatz', back: 'Ich arbeite im Team, während mein Kollege allein arbeitet.' },
      { front: 'Verbposition', back: 'Bei allen vier steht das Verb am Ende des Nebensatzes.' }
    ],
    relatedTopics: [
      'b1-plusquamperfekt-intro',
      'b1-subordinate-modal-perfect-order',
      'b1-narration-time-connectors',
      'b1-als-vs-wenn'
    ]
  }),
  createB1Topic({
    id: 'b1-obwohl-damit-sodass',
    category: 'Subordinate Clauses',
    title: 'obwohl, damit, sodass',
    shortDescription: 'Gegensatz, Ziel und Folge ausdrücken — mit dem Verb am Ende.',
    whyItMatters: 'Mit diesen Konnektoren erklärst du echte Probleme und Absichten viel genauer als mit einem einfachen weil-Satz.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['a2-damit-vs-um-zu', 'b1-a2-subordinate-clause-review'],
    tags: ['subordinate clauses', 'obwohl', 'damit', 'sodass', 'um zu', 'trotzdem'],
    lesson: {
      overview: 'obwohl, damit und sodass leiten alle einen Nebensatz ein. Aber sie zeigen ganz verschiedene Beziehungen.',
      coreRule: 'obwohl = Gegensatz. damit = Ziel. sodass = Folge. Alle drei schicken das Verb ans Ende.',
      detailedExplanation: [
        '„obwohl“ zeigt einen Gegensatz: Man erwartet etwas anderes. Obwohl es regnete, ging ich zum Kurs.',
        '„damit“ nennt ein Ziel — oft mit zwei verschiedenen Subjekten: Ich erkläre es langsam, damit du es verstehst.',
        '„sodass“ nennt eine Folge: Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
        '„damit“ schaut nach vorne auf ein Ziel. „sodass“ schaut auf das Ergebnis.',
        'Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem konjugierten Verb.',
        'Bei „damit“ gibt es eine wichtige Regel: Sind beide Subjekte gleich, nimmt man meistens „um … zu“.',
        'Also: Ich lerne viel, um die Prüfung zu bestehen. Hier ist das Subjekt zweimal „ich“.',
        'Sind die Subjekte verschieden, geht nur „damit“: Ich erkläre es langsam, damit du es verstehst.',
        '„um … zu“ hat kein eigenes Subjekt. Deshalb funktioniert es nur bei gleichen Subjekten.',
        'Achtung: Nach „um“ steht der Infinitiv mit „zu“ ganz am Ende: um die Prüfung zu bestehen.',
        'Bei trennbaren Verben steht das „zu“ in der Mitte: um den Termin abzusagen.',
        'Der Gegensatz hat auch eine Hauptsatz-Variante: „trotzdem“. Es steht auf Position 1, danach kommt das Verb.',
        'Vergleich: Obwohl es regnete, ging ich zum Kurs. — Es regnete, trotzdem ging ich zum Kurs.',
        'Es gibt auch „obwohl“ als Präposition-Ersatz: „trotz“ + Genitiv. Trotz des Regens ging ich zum Kurs.',
        'Bei der Folge gibt es zwei Formen. „sodass“ steht als ein Wort am Anfang des Nebensatzes.',
        'Oder man teilt es: „so … dass“. Der Zug war so voll, dass ich stehen musste.',
        'Bei „so … dass“ steht ein Adjektiv zwischen „so“ und „dass“. Das betont, wie stark etwas war.',
        'Achtung: „dass“ ohne „so“ ist etwas anderes. Es gibt nur eine Information weiter: Ich hoffe, dass es klappt.',
        'Alle diese Nebensätze brauchen ein Komma. Und das konjugierte Verb steht immer am Ende.'
      ],
      structurePatterns: [
        'Obwohl + Subjekt + Rest + Verb, Hauptsatz.',
        'Hauptsatz, damit + Subjekt + Rest + Verb.',
        'Hauptsatz, sodass + Subjekt + Rest + Verb.',
        'damit = Ziel; sodass = Folge',
        'Gleiches Subjekt: Hauptsatz, um + Rest + zu + Infinitiv.',
        'Trennbar: um den Termin abzusagen',
        'Hauptsatz-Gegensatz: …, trotzdem + Verb + Subjekt.',
        'Trotz + Genitiv: Trotz des Regens ging ich zum Kurs.',
        'so + Adjektiv + dass: Der Zug war so voll, dass ich stehen musste.'
      ],
      memoryTips: [
        '„damit“ schaut nach vorne: Was will ich erreichen?',
        '„sodass“ schaut zurück: Was ist dabei herausgekommen?',
        'Gleiches Subjekt → um … zu. Verschiedene Subjekte → damit.',
        'obwohl = Nebensatz. trotzdem = Position 1 im Hauptsatz.',
        'Bei trennbaren Verben rutscht das „zu“ in die Mitte: abzusagen.',
        'so + Adjektiv + dass betont, wie stark etwas war.'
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
        },
        {
          mistake: 'Ich lerne viel, damit ich die Prüfung bestehe.',
          whyWrong: 'Das ist nicht falsch, aber bei gleichem Subjekt klingt „um … zu“ besser.',
          correctForm: 'Ich lerne viel, um die Prüfung zu bestehen.'
        },
        {
          mistake: 'Ich rufe an, um den Termin absagen.',
          whyWrong: 'Nach „um“ braucht der Infinitiv immer ein „zu“.',
          correctForm: 'Ich rufe an, um den Termin abzusagen.'
        },
        {
          mistake: 'Ich rufe an, um den Termin zu absagen.',
          whyWrong: 'Bei trennbaren Verben steht das „zu“ in der Mitte.',
          correctForm: 'Ich rufe an, um den Termin abzusagen.'
        },
        {
          mistake: 'Es regnete, trotzdem ich ging zum Kurs.',
          whyWrong: '„trotzdem“ steht auf Position 1, danach kommt sofort das Verb.',
          correctForm: 'Es regnete, trotzdem ging ich zum Kurs.'
        },
        {
          mistake: 'Obwohl es regnete, ich ging zum Kurs.',
          whyWrong: 'Der obwohl-Satz ist Position 1. Danach kommt das Verb des Hauptsatzes.',
          correctForm: 'Obwohl es regnete, ging ich zum Kurs.'
        },
        {
          mistake: 'Der Zug war voll, so dass ich stehen musste.',
          whyWrong: 'Bei „so … dass“ gehört ein Adjektiv zwischen die beiden Wörter.',
          correctForm: 'Der Zug war so voll, dass ich stehen musste.'
        }
      ],
      examples: [
        { german: 'Obwohl ich müde war, ging ich zum Deutschkurs.', english: 'Man erwartet: Er bleibt zu Hause. Aber es kommt anders.', breakdown: 'Gegensatz; Verb am Ende des obwohl-Satzes.' },
        { german: 'Ich schreibe die Nummer auf, damit ich sie nicht vergesse.', english: 'Das ist mein Ziel.', breakdown: 'damit = Ziel.' },
        { german: 'Der Zug fiel aus, sodass viele Fahrgäste zu spät kamen.', english: 'Das ist die Folge — niemand hat es geplant.', breakdown: 'sodass = Folge.' },
        { german: 'Ich spreche langsam, damit Sie alles verstehen.', english: 'Zwei verschiedene Subjekte: ich und Sie. Deshalb „damit“.', breakdown: 'damit bei verschiedenen Subjekten.' },
        { german: 'Obwohl die Wohnung teuer ist, gefällt sie uns.', english: 'Der obwohl-Satz steht vorne, danach kommt das Verb.', breakdown: 'Nebensatz auf Position 1.' },
        { german: 'Die Leitung war besetzt, sodass ich später noch einmal anrufen musste.', english: 'Die Folge: Ich musste noch einmal anrufen.', breakdown: 'sodass = Folge; Verb am Ende.' },
        { german: 'Ich lerne jeden Tag, um die Prüfung zu bestehen.', english: 'Beide Subjekte sind „ich“ — deshalb „um … zu“.', breakdown: 'um + zu + Infinitiv am Ende.' },
        { german: 'Ich rufe an, um den Termin abzusagen.', english: 'Bei trennbaren Verben steht das „zu“ in der Mitte.', breakdown: 'absagen → abzusagen.' },
        { german: 'Ich helfe dir, damit du schneller fertig wirst.', english: 'Zwei Subjekte: ich und du. Also „damit“.', breakdown: 'damit + eigenes Subjekt.' },
        { german: 'Es regnete, trotzdem ging ich zum Kurs.', english: '„trotzdem“ steht auf Position 1 im Hauptsatz.', breakdown: 'trotzdem + Verb + Subjekt.' },
        { german: 'Trotz des Regens ging ich zum Kurs.', english: '„trotz“ ist eine Präposition mit dem Genitiv.', breakdown: 'trotz + Genitiv: des Regens.' },
        { german: 'Der Zug war so voll, dass ich stehen musste.', english: 'Zwischen „so“ und „dass“ steht ein Adjektiv.', breakdown: 'so + voll + dass.' },
        { german: 'Das Formular war so kompliziert, dass ich Hilfe brauchte.', english: 'Auch hier betont „so … dass“, wie stark etwas war.', breakdown: 'so + kompliziert + dass.' },
        { german: 'Ich hoffe, dass alles klappt.', english: '„dass“ ohne „so“ gibt nur eine Information weiter.', breakdown: 'dass-Satz, keine Folge.' },
        { german: 'Obwohl ich dreimal angerufen habe, hat niemand geantwortet.', english: 'Im obwohl-Satz steht das Hilfsverb ganz am Ende.', breakdown: 'Perfekt im Nebensatz.' },
        { german: 'Ich nehme den früheren Zug, damit ich pünktlich bin.', english: 'Gleiche Subjekte — hier geht auch „um … zu“.', breakdown: 'damit oder: um pünktlich zu sein.' },
        { german: 'Die Heizung war kaputt, sodass wir frieren mussten.', english: 'Ein Modalverb im sodass-Satz steht ganz am Ende.', breakdown: 'frieren mussten.' },
        { german: 'Obwohl das Zimmer klein ist, ist die Miete hoch.', english: 'Zwei Gegensätze in einem kurzen Satz.', breakdown: 'obwohl-Satz auf Position 1.' }
      ],
      comparisons: [
        {
          concept: '„damit“ oder „sodass“?',
          explanation: '„damit“ nennt ein geplantes Ziel. „sodass“ nennt das Ergebnis, das dabei herausgekommen ist.'
        },
        {
          concept: 'damit oder um … zu?',
          explanation: 'Gleiches Subjekt in beiden Teilen → um … zu (Ich lerne, um zu bestehen). Verschiedene Subjekte → damit (Ich erkläre es, damit du es verstehst).'
        },
        {
          concept: 'obwohl, trotzdem oder trotz?',
          explanation: 'obwohl leitet einen Nebensatz ein. trotzdem steht auf Position 1 im Hauptsatz. trotz ist eine Präposition mit Genitiv.'
        },
        {
          concept: 'sodass oder so … dass?',
          explanation: 'sodass steht als ein Wort am Anfang des Nebensatzes. so … dass wird geteilt, und dazwischen steht ein Adjektiv: so voll, dass …'
        }
      ],
      quickSummary: [
        'obwohl = Gegensatz.',
        'damit = Ziel.',
        'sodass = Folge.',
        'Alle drei schicken das Verb ans Ende.',
        'Gleiches Subjekt → um … zu. Verschiedene Subjekte → damit.',
        'Trennbar: um den Termin abzusagen.',
        'trotzdem steht auf Position 1, trotz + Genitiv.',
        'so + Adjektiv + dass betont die Stärke.',
        'Vor jedem Nebensatz steht ein Komma.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welcher Konnektor nennt eine Folge: damit oder sodass?',
          answer: 'sodass',
          explanation: '„sodass“ nennt das Ergebnis.'
        },
        {
          question: 'Wann nimmst du „um … zu“ statt „damit“?',
          answer: 'Wenn beide Subjekte gleich sind.',
          explanation: 'Ich lerne viel, um die Prüfung zu bestehen.'
        },
        {
          question: 'Warum geht „um … zu“ bei verschiedenen Subjekten nicht?',
          answer: 'Weil „um … zu“ kein eigenes Subjekt hat.',
          explanation: 'Dann brauchst du „damit“: Ich erkläre es, damit du es verstehst.'
        },
        {
          question: 'Wo steht das „zu“ bei trennbaren Verben?',
          answer: 'In der Mitte: abzusagen.',
          explanation: 'Ich rufe an, um den Termin abzusagen.'
        },
        {
          question: 'Wo steht das Verb nach „trotzdem“?',
          answer: 'Direkt danach, weil „trotzdem“ Position 1 ist.',
          explanation: 'Es regnete, trotzdem ging ich zum Kurs.'
        },
        {
          question: 'Welchen Fall braucht „trotz“?',
          answer: 'Den Genitiv.',
          explanation: 'Trotz des Regens ging ich zum Kurs.'
        },
        {
          question: 'Was steht zwischen „so“ und „dass“?',
          answer: 'Ein Adjektiv.',
          explanation: 'Der Zug war so voll, dass ich stehen musste.'
        },
        {
          question: 'Was ist der Unterschied zwischen „dass“ und „sodass“?',
          answer: '„dass“ gibt eine Information weiter, „sodass“ nennt eine Folge.',
          explanation: 'Ich hoffe, dass es klappt. / Es regnete, sodass wir blieben.'
        },
        {
          question: 'Was zeigt „obwohl“?',
          answer: 'Einen Gegensatz — man erwartet etwas anderes.',
          explanation: 'Obwohl ich müde war, ging ich zum Kurs.'
        },
        {
          question: 'Was kommt direkt nach einem obwohl-Satz am Satzanfang?',
          answer: 'Das Verb des Hauptsatzes.',
          explanation: 'Obwohl es regnete, ging ich zum Kurs.'
        },
        {
          question: 'Wo steht das Verb in einem damit-Satz?',
          answer: 'Ganz am Ende.',
          explanation: 'Ich spreche langsam, damit Sie alles verstehen.'
        },
        {
          question: 'Nenne die drei Bedeutungen: obwohl, damit, sodass.',
          answer: 'Gegensatz, Ziel, Folge.',
          explanation: 'Alle drei sind Nebensatz-Konnektoren.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ ich krank war, ging ich zur Arbeit. (Gegensatz)',
          answer: 'Obwohl',
          explanation: '„obwohl“ zeigt den Gegensatz.'
        },
        {
          sentence: 'Ich spreche langsam, ___ Sie alles verstehen. (Ziel, zwei Subjekte)',
          answer: 'damit',
          explanation: 'Verschiedene Subjekte → „damit“.'
        },
        {
          sentence: 'Der Zug fiel aus, ___ viele Fahrgäste zu spät kamen. (Folge)',
          answer: 'sodass',
          explanation: '„sodass“ nennt das Ergebnis.'
        },
        {
          sentence: 'Ich lerne jeden Tag, ___ die Prüfung zu bestehen. (gleiches Subjekt)',
          answer: 'um',
          explanation: 'Bei gleichem Subjekt nimmt man „um … zu“.'
        },
        {
          sentence: 'Ich rufe an, um den Termin ___. (absagen, mit zu)',
          answer: 'abzusagen',
          explanation: 'Bei trennbaren Verben steht das „zu“ in der Mitte.'
        },
        {
          sentence: 'Es regnete, ___ ging ich zum Kurs. (Gegensatz im Hauptsatz)',
          answer: 'trotzdem',
          explanation: '„trotzdem“ steht auf Position 1, danach kommt das Verb.'
        },
        {
          sentence: '___ des Regens ging ich zum Kurs. (Präposition + Genitiv)',
          answer: 'Trotz',
          explanation: '„trotz“ steht mit dem Genitiv.'
        },
        {
          sentence: 'Der Zug war ___ voll, dass ich stehen musste. (Verstärkung)',
          answer: 'so',
          explanation: 'so + Adjektiv + dass betont die Stärke.'
        },
        {
          sentence: 'Ich hoffe, ___ alles klappt. (nur Information)',
          answer: 'dass',
          explanation: '„dass“ ohne „so“ nennt keine Folge.'
        },
        {
          sentence: 'Obwohl ich dreimal angerufen ___, hat niemand geantwortet.',
          answer: 'habe',
          explanation: 'Im Nebensatz steht das Hilfsverb ganz am Ende.'
        },
        {
          sentence: 'Ich helfe dir, ___ du schneller fertig wirst. (zwei Subjekte)',
          answer: 'damit',
          explanation: '„um … zu“ geht hier nicht, weil die Subjekte verschieden sind.'
        },
        {
          sentence: 'Die Heizung war kaputt, sodass wir frieren ___. (müssen, Präteritum)',
          answer: 'mussten',
          explanation: 'Das Modalverb steht ganz am Ende des Nebensatzes.'
        },
        {
          sentence: 'Obwohl die Wohnung teuer ___, gefällt sie uns. (sein, Präsens)',
          answer: 'ist',
          explanation: 'Im obwohl-Satz steht das Verb am Ende.'
        },
        {
          sentence: 'Das Formular war so kompliziert, ___ ich Hilfe brauchte.',
          answer: 'dass',
          explanation: 'Nach „so + Adjektiv“ folgt „dass“.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz nennt ein Ziel?',
          options: ['Ich erkläre es langsam, damit du es verstehst.', 'Ich erkläre es langsam, sodass ich es verstand.', 'Ich erkläre es langsam, obwohl du es verstehst.'],
          correctIndex: 0,
          explanation: '„damit“ nennt das geplante Ziel.'
        },
        {
          question: 'Beide Subjekte sind „ich“. Welcher Satz klingt am besten?',
          options: [
            'Ich lerne viel, damit ich die Prüfung bestehe.',
            'Ich lerne viel, um die Prüfung zu bestehen.',
            'Ich lerne viel, sodass ich die Prüfung bestehe.'
          ],
          correctIndex: 1,
          explanation: 'Bei gleichem Subjekt ist „um … zu“ die normale Wahl.'
        },
        {
          question: 'Die Subjekte sind verschieden. Welcher Satz ist richtig?',
          options: [
            'Ich helfe dir, um schneller fertig zu werden.',
            'Ich helfe dir, damit du schneller fertig wirst.',
            'Ich helfe dir, sodass du schneller fertig wirst zu.'
          ],
          correctIndex: 1,
          explanation: '„um … zu“ hat kein eigenes Subjekt — hier geht nur „damit“.'
        },
        {
          question: 'Welcher Satz mit einem trennbaren Verb ist richtig?',
          options: [
            'Ich rufe an, um den Termin zu absagen.',
            'Ich rufe an, um den Termin abzusagen.',
            'Ich rufe an, um den Termin absagen.'
          ],
          correctIndex: 1,
          explanation: 'Das „zu“ steht zwischen Vorsilbe und Verb.'
        },
        {
          question: 'Welcher Satz mit „trotzdem“ ist richtig?',
          options: [
            'Es regnete, trotzdem ich ging zum Kurs.',
            'Es regnete, trotzdem ging ich zum Kurs.',
            'Es regnete, trotzdem ich zum Kurs ging.'
          ],
          correctIndex: 1,
          explanation: '„trotzdem“ ist Position 1, also kommt das Verb sofort danach.'
        },
        {
          question: 'Welcher Satz mit „obwohl“ ist richtig?',
          options: [
            'Obwohl es regnete, ich ging zum Kurs.',
            'Obwohl es regnete, ging ich zum Kurs.',
            'Obwohl regnete es, ging ich zum Kurs.'
          ],
          correctIndex: 1,
          explanation: 'Verb am Ende im Nebensatz, danach sofort das Verb im Hauptsatz.'
        },
        {
          question: 'Welchen Fall braucht „trotz“?',
          options: ['Akkusativ', 'Dativ', 'Genitiv'],
          correctIndex: 2,
          explanation: 'Trotz des Regens ging ich zum Kurs.'
        },
        {
          question: 'Welcher Satz mit „so … dass“ ist richtig?',
          options: [
            'Der Zug war voll, so dass ich stehen musste.',
            'Der Zug war so voll, dass ich stehen musste.',
            'Der Zug war so, dass voll ich stehen musste.'
          ],
          correctIndex: 1,
          explanation: 'Zwischen „so“ und „dass“ steht das Adjektiv.'
        },
        {
          question: 'Welcher Satz nennt eine Folge, die niemand geplant hat?',
          options: [
            'Ich spreche langsam, damit Sie mich verstehen.',
            'Die Leitung war besetzt, sodass ich später anrufen musste.',
            'Ich lerne viel, um zu bestehen.'
          ],
          correctIndex: 1,
          explanation: '„sodass“ nennt das Ergebnis, nicht die Absicht.'
        },
        {
          question: 'Was zeigt „obwohl“?',
          options: ['ein Ziel', 'einen Gegensatz', 'eine Folge'],
          correctIndex: 1,
          explanation: 'Man erwartet etwas anderes, aber es kommt anders.'
        },
        {
          question: 'Welches Wort passt? Ich hoffe, ___ alles klappt.',
          options: ['sodass', 'dass', 'damit'],
          correctIndex: 1,
          explanation: 'Hier wird nur eine Information weitergegeben.'
        },
        {
          question: 'Wo steht das Modalverb im sodass-Satz?',
          options: ['auf Position 2', 'ganz am Ende', 'direkt nach „sodass“'],
          correctIndex: 1,
          explanation: '…, sodass wir frieren mussten.'
        },
        {
          question: 'Welche drei Bedeutungen gehören zusammen?',
          options: [
            'obwohl = Ziel, damit = Folge, sodass = Gegensatz',
            'obwohl = Gegensatz, damit = Ziel, sodass = Folge',
            'obwohl = Folge, damit = Gegensatz, sodass = Ziel'
          ],
          correctIndex: 1,
          explanation: 'Das ist die Kernregel dieses Themas.'
        },
        {
          question: 'Welcher Satz drückt den Gegensatz mit einer Präposition aus?',
          options: [
            'Obwohl es regnete, ging ich zum Kurs.',
            'Es regnete, trotzdem ging ich zum Kurs.',
            'Trotz des Regens ging ich zum Kurs.'
          ],
          correctIndex: 2,
          explanation: '„trotz“ ist eine Präposition und steht mit dem Genitiv.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Der Zug hatte Verspätung. Die Folge: Du hast den Termin verpasst. (mit „sodass“)',
          correctAnswer: 'Der Zug hatte Verspätung, sodass ich den Termin verpasste.',
          explanation: '„sodass“ leitet die Folge ein; das Verb steht am Ende.'
        },
        {
          prompt: 'Bau mit „obwohl“ vorne: Du warst müde. Du gingst zum Deutschkurs.',
          correctAnswer: 'Obwohl ich müde war, ging ich zum Deutschkurs.',
          explanation: 'Verb am Ende im Nebensatz, danach sofort das Verb im Hauptsatz.'
        },
        {
          prompt: 'Bau mit „damit“: Du sprichst langsam. Ziel: Alle verstehen dich.',
          correctAnswer: 'Ich spreche langsam, damit alle mich verstehen.',
          explanation: 'Verschiedene Subjekte → „damit“; Verb am Ende.'
        },
        {
          prompt: 'Bau mit „um … zu“: Du lernst jeden Tag. Ziel: die Prüfung bestehen.',
          correctAnswer: 'Ich lerne jeden Tag, um die Prüfung zu bestehen.',
          explanation: 'Gleiches Subjekt → „um … zu“ mit Infinitiv am Ende.'
        },
        {
          prompt: 'Bau mit „um … zu“: Du rufst an. Ziel: den Termin absagen.',
          correctAnswer: 'Ich rufe an, um den Termin abzusagen.',
          explanation: 'Bei trennbaren Verben steht das „zu“ in der Mitte.'
        },
        {
          prompt: 'Sag den gleichen Inhalt mit „trotzdem“: Obwohl es regnete, ging ich zum Kurs.',
          correctAnswer: 'Es regnete, trotzdem ging ich zum Kurs.',
          explanation: '„trotzdem“ steht auf Position 1 im Hauptsatz.'
        },
        {
          prompt: 'Bau mit „so … dass“: Der Zug war voll. Die Folge: Du musstest stehen.',
          correctAnswer: 'Der Zug war so voll, dass ich stehen musste.',
          explanation: 'Zwischen „so“ und „dass“ steht das Adjektiv.'
        },
        {
          prompt: 'Bau mit „damit“: Du hilfst mir. Ziel: Ich werde schneller fertig.',
          correctAnswer: 'Ich helfe dir, damit du schneller fertig wirst.',
          explanation: 'Zwei verschiedene Subjekte → „damit“.'
        },
        {
          prompt: 'Bau mit „obwohl“ hinten: Die Miete ist hoch. Das Zimmer ist klein.',
          correctAnswer: 'Die Miete ist hoch, obwohl das Zimmer klein ist.',
          explanation: 'Der obwohl-Satz darf auch hinten stehen.'
        }
      ]
    },
    reviewCards: [
      { front: 'Gegensatz / Ziel / Folge', back: 'obwohl / damit / sodass' },
      { front: 'damit oder sodass?', back: 'damit = Ziel; sodass = Folge' },
      { front: 'damit oder um … zu?', back: 'Gleiches Subjekt → um … zu. Verschiedene Subjekte → damit.' },
      { front: 'um … zu — Bau', back: 'um + Rest + zu + Infinitiv am Ende' },
      { front: 'zu bei trennbaren Verben', back: 'In der Mitte: abzusagen, anzurufen, einzukaufen' },
      { front: 'Gegensatz — drei Wege', back: 'obwohl (Nebensatz) · trotzdem (Position 1) · trotz + Genitiv' },
      { front: 'trotzdem', back: 'Es regnete, trotzdem ging ich zum Kurs.' },
      { front: 'trotz', back: 'Trotz des Regens ging ich zum Kurs. — Genitiv.' },
      { front: 'so … dass', back: 'Der Zug war so voll, dass ich stehen musste.' },
      { front: 'dass oder sodass?', back: 'dass = Information. sodass = Folge.' },
      { front: 'Verbposition', back: 'obwohl, damit, sodass: Verb immer am Ende.' },
      { front: 'Komma', back: 'Vor jedem dieser Nebensätze steht ein Komma.' }
    ],
    relatedTopics: [
      'b1-damit-vs-umzu-advanced',
      'b1-connector-effects',
      'b1-ohne-statt-um-zu',
      'b1-connectors-consequence-contrast'
    ]
  }),
  createB1Topic({
    id: 'b1-relative-clauses-core',
    category: 'Subordinate Clauses',
    title: 'Relativsätze: der, die, das, den',
    shortDescription: 'Nomen genauer beschreiben — Relativpronomen im Nominativ und im Akkusativ.',
    whyItMatters: 'Mit Relativsätzen verbindest du zwei Ideen und musst das Nomen nicht wiederholen.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-a2-subordinate-clause-review', 'a2-article-changes-map'],
    tags: ['relative clauses', 'subordinate clauses', 'pronouns', 'relativpronomen'],
    lesson: {
      overview: 'Ein Relativsatz gibt eine Zusatz-Information über ein Nomen. Das Relativpronomen nimmt Genus und Numerus vom Nomen — den Fall bekommt es aus dem Relativsatz.',
      coreRule: 'Im Nominativ: der, die, das, die. Im Akkusativ: den, die, das, die. Das Verb steht am Ende.',
      detailedExplanation: [
        'Suche zuerst das Nomen, das beschrieben wird: der Mann, die Frau, das Formular, die Leute.',
        'Frag dann: Welche Rolle hat dieses Nomen IM Relativsatz — Subjekt oder Objekt?',
        'Ist es das Subjekt, nimm den Nominativ: der, die, das, die.',
        'Ist es das direkte Objekt, nimm den Akkusativ: den, die, das, die.',
        'Das ist die wichtigste Idee: Genus kommt von außen, der Fall kommt von innen.',
        'Ein Beispiel zeigt das gut. der Kollege, der mir hilft (er hilft → Nominativ). der Kollege, den ich frage (ich frage ihn → Akkusativ).',
        'Das Genus bleibt in beiden Sätzen gleich, weil „Kollege“ maskulin ist. Nur der Fall ändert sich.',
        'Ein guter Test: Ersetze das Relativpronomen durch er/ihn, sie, es oder sie. Passt „er“? Dann Nominativ. Passt „ihn“? Dann Akkusativ.',
        'Die Relativpronomen sehen fast wie die Artikel aus. Nur eine Form ist im Nominativ und Akkusativ anders: maskulin der → den.',
        'Bei feminin, neutral und Plural sind Nominativ und Akkusativ gleich: die, das, die.',
        'Deshalb ist die maskuline Form der wichtigste Punkt zum Üben.',
        'Ein Relativsatz ist ein Nebensatz. Deshalb steht das konjugierte Verb am Ende.',
        'Im Perfekt steht das Hilfsverb ganz am Ende: der Kollege, den ich gefragt habe.',
        'Mit einem Modalverb steht das Modalverb ganz am Ende: die Wohnung, die wir bezahlen können.',
        'Der Relativsatz steht direkt nach dem Nomen. Er wird auf beiden Seiten mit einem Komma abgetrennt.',
        'Steht der Relativsatz mitten im Satz, geht der Hauptsatz danach normal weiter: Die Frau, die hier arbeitet, ist sehr freundlich.',
        'Achtung: Der Relativsatz braucht kein neues Subjekt-Pronomen. Sag nicht: der Mann, der er hier arbeitet.',
        'Auch nach „ein“, „mein“ oder „kein“ bleibt das Relativpronomen gleich: eine Wohnung, die hell ist.'
      ],
      structurePatterns: [
        'Das ist der Mann, der hier arbeitet.',
        'Das ist der Mann, den ich gestern angerufen habe.',
        'Ich suche eine Wohnung, die hell ist.',
        'Ich suche eine Wohnung, die wir bezahlen können.',
        'Nominativ: der · die · das · die',
        'Akkusativ: den · die · das · die',
        'Perfekt: …, den ich gefragt habe.',
        'Modalverb: …, die wir bezahlen können.',
        'Mitten im Satz: Die Frau, die hier arbeitet, ist freundlich.'
      ],
      memoryTips: [
        'Genus kommt von außen (vom Nomen), der Fall kommt von innen (aus dem Relativsatz).',
        'Das Verb im Relativsatz steht immer am Ende.',
        'Der Test: Passt „er“? → Nominativ. Passt „ihn“? → Akkusativ.',
        'Nur maskulin ändert sich: der → den. Alles andere bleibt gleich.',
        'Komma auf beiden Seiten des Relativsatzes.',
        'Kein zweites Subjekt: nicht „der Mann, der er arbeitet“.'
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
        },
        {
          mistake: 'Das ist der Mann, der er hier arbeitet.',
          whyWrong: 'Das Relativpronomen ist schon das Subjekt. Ein zweites Pronomen ist zu viel.',
          correctForm: 'Das ist der Mann, der hier arbeitet.'
        },
        {
          mistake: 'Der Kollege, der ich gefragt habe, ist neu.',
          whyWrong: 'Ich habe ihn gefragt — also Akkusativ, also „den“.',
          correctForm: 'Der Kollege, den ich gefragt habe, ist neu.'
        },
        {
          mistake: 'Die Frau die hier arbeitet ist freundlich.',
          whyWrong: 'Der Relativsatz braucht auf beiden Seiten ein Komma.',
          correctForm: 'Die Frau, die hier arbeitet, ist freundlich.'
        },
        {
          mistake: 'Der Kollege, den ich habe gefragt, ist neu.',
          whyWrong: 'Im Relativsatz steht das Hilfsverb ganz am Ende.',
          correctForm: 'Der Kollege, den ich gefragt habe, ist neu.'
        },
        {
          mistake: 'Die Wohnung, die wir können bezahlen, ist klein.',
          whyWrong: 'Auch das Modalverb steht ganz am Ende.',
          correctForm: 'Die Wohnung, die wir bezahlen können, ist klein.'
        },
        {
          mistake: 'Das Formular, den auf dem Tisch liegt, ist wichtig.',
          whyWrong: '„Formular“ ist neutral. Dann heißt es „das“, nicht „den“.',
          correctForm: 'Das Formular, das auf dem Tisch liegt, ist wichtig.'
        }
      ],
      examples: [
        { german: 'Das ist der Kollege, der mir geholfen hat.', english: 'Er hilft — also Subjekt, also Nominativ.', breakdown: 'maskulin, Nominativ → der.' },
        { german: 'Das ist der Kollege, den ich gestern gefragt habe.', english: 'Ich habe ihn gefragt — also Objekt, also Akkusativ.', breakdown: 'maskulin, Akkusativ → den.' },
        { german: 'Ich suche eine Wohnung, die nicht zu teuer ist.', english: 'Die Wohnung ist teuer — Subjekt, also Nominativ.', breakdown: 'feminin, Nominativ → die.' },
        { german: 'Die Wohnung, die wir besichtigt haben, war sehr hell.', english: 'Wir haben sie besichtigt — Akkusativ. Feminin sieht gleich aus.', breakdown: 'feminin, Akkusativ → die.' },
        { german: 'Das Formular, das auf dem Tisch liegt, ist wichtig.', english: 'Das Formular liegt — Subjekt, also Nominativ.', breakdown: 'neutral, Nominativ → das.' },
        { german: 'Das Ticket, das ich gekauft habe, ist nicht gültig.', english: 'Ich habe es gekauft — Akkusativ. Neutral sieht gleich aus.', breakdown: 'neutral, Akkusativ → das.' },
        { german: 'Die Leute, die neben mir wohnen, sind sehr nett.', english: 'Sie wohnen — Subjekt, also Nominativ Plural.', breakdown: 'Plural, Nominativ → die.' },
        { german: 'Die Unterlagen, die ich geschickt habe, waren komplett.', english: 'Ich habe sie geschickt — Akkusativ Plural. Sieht gleich aus.', breakdown: 'Plural, Akkusativ → die.' },
        { german: 'Mein Kollege, der neben mir sitzt, ist heute krank.', english: 'Auch nach „mein“ bleibt das Relativpronomen gleich.', breakdown: 'maskulin, Nominativ → der.' },
        { german: 'Das ist ein Kurs, den ich sehr empfehlen kann.', english: 'Mit einem Modalverb steht „kann“ ganz am Ende.', breakdown: 'maskulin, Akkusativ → den.' },
        { german: 'Der Termin, den ich verschoben habe, war am Montag.', english: 'Im Perfekt steht das Hilfsverb am Ende.', breakdown: 'maskulin, Akkusativ → den; habe am Ende.' },
        { german: 'Die Kollegin, die den Antrag bearbeitet, ist im Urlaub.', english: 'Sie bearbeitet — Subjekt, also Nominativ.', breakdown: 'feminin, Nominativ → die.' },
        { german: 'Das Paket, das gestern gekommen ist, war für dich.', english: 'Das Paket kam — Subjekt, also Nominativ.', breakdown: 'neutral, Nominativ → das.' },
        { german: 'Der Brief, den das Amt geschickt hat, war auf Deutsch.', english: 'Das Amt hat ihn geschickt — also Akkusativ.', breakdown: 'maskulin, Akkusativ → den.' },
        { german: 'Ich habe einen Kollegen, der sehr gut Englisch spricht.', english: 'Der Relativsatz steht am Satzende — dann nur ein Komma.', breakdown: 'maskulin, Nominativ → der.' },
        { german: 'Die App, die ich benutze, ist kostenlos.', english: 'Ich benutze sie — Akkusativ, feminin.', breakdown: 'feminin, Akkusativ → die.' },
        { german: 'Das Zimmer, das wir gemietet haben, ist sehr klein.', english: 'Wir haben es gemietet — Akkusativ, neutral.', breakdown: 'neutral, Akkusativ → das.' }
      ],
      comparisons: [
        {
          concept: 'Genus von außen, Fall von innen',
          explanation: 'Das Nomen bestimmt das Genus. Der Relativsatz bestimmt den Fall.'
        },
        {
          concept: 'der oder den?',
          explanation: 'Nur maskulin ändert sich. Subjekt im Relativsatz → der. Direktes Objekt → den. Bei feminin, neutral und Plural bleibt die Form gleich.'
        },
        {
          concept: 'Der er/ihn-Test',
          explanation: 'Setz probeweise ein Pronomen ein. Der Kollege — er hilft mir → der. Der Kollege — ich frage ihn → den.'
        },
        {
          concept: 'Wo steht das Verb?',
          explanation: 'Immer am Ende. Im Perfekt das Hilfsverb (…, den ich gefragt habe), mit Modalverb das Modalverb (…, die wir bezahlen können).'
        }
      ],
      quickSummary: [
        'Ein Relativsatz beschreibt ein Nomen.',
        'Das Genus kommt vom Nomen.',
        'Der Fall kommt aus der Rolle im Relativsatz.',
        'Das Verb steht am Ende.',
        'Nominativ: der, die, das, die.',
        'Akkusativ: den, die, das, die.',
        'Nur maskulin ändert sich: der → den.',
        'Test: „er“ → Nominativ, „ihn“ → Akkusativ.',
        'Komma auf beiden Seiten des Relativsatzes.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Warum heißt es „der Mann, den ich sehe“?',
          answer: 'Weil der Mann im Relativsatz das direkte Objekt ist.',
          explanation: 'Maskulin im Akkusativ → den.'
        },
        {
          question: 'Woher kommt das Genus des Relativpronomens?',
          answer: 'Vom Nomen davor.',
          explanation: 'der Kollege → maskulin, die Wohnung → feminin.'
        },
        {
          question: 'Woher kommt der Fall des Relativpronomens?',
          answer: 'Aus der Rolle im Relativsatz.',
          explanation: 'Subjekt → Nominativ, direktes Objekt → Akkusativ.'
        },
        {
          question: 'Wie heißen die Relativpronomen im Nominativ?',
          answer: 'der, die, das, die',
          explanation: 'Sie sehen aus wie die bestimmten Artikel.'
        },
        {
          question: 'Wie heißen die Relativpronomen im Akkusativ?',
          answer: 'den, die, das, die',
          explanation: 'Nur die maskuline Form ändert sich.'
        },
        {
          question: 'Welche Form ist im Nominativ und Akkusativ verschieden?',
          answer: 'Nur maskulin: der → den.',
          explanation: 'Feminin, neutral und Plural bleiben gleich.'
        },
        {
          question: 'Wie funktioniert der er/ihn-Test?',
          answer: 'Passt „er“, dann der. Passt „ihn“, dann den.',
          explanation: 'Er hilft mir → der. Ich frage ihn → den.'
        },
        {
          question: 'Wo steht das Verb im Relativsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Die Frau, die hier arbeitet, ist freundlich.'
        },
        {
          question: 'Wo steht das Hilfsverb im Perfekt?',
          answer: 'Ganz am Ende, nach dem Partizip.',
          explanation: 'der Kollege, den ich gefragt habe'
        },
        {
          question: 'Wie viele Kommas braucht ein Relativsatz in der Satzmitte?',
          answer: 'Zwei — eins davor, eins danach.',
          explanation: 'Die Frau, die hier arbeitet, ist freundlich.'
        },
        {
          question: 'Braucht der Relativsatz ein extra Subjekt-Pronomen?',
          answer: 'Nein.',
          explanation: 'Nicht: der Mann, der er hier arbeitet.'
        },
        {
          question: 'Ändert sich das Relativpronomen nach „ein“ oder „mein“?',
          answer: 'Nein, es bleibt gleich.',
          explanation: 'eine Wohnung, die hell ist.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Arzt, ___ mich behandelt hat.',
          answer: 'der',
          explanation: 'Der Arzt behandelt — er ist das Subjekt im Relativsatz.'
        },
        {
          sentence: 'Das ist der Kollege, ___ ich gestern gefragt habe.',
          answer: 'den',
          explanation: 'Ich habe ihn gefragt — maskulin im Akkusativ.'
        },
        {
          sentence: 'Die Frau, ___ hier arbeitet, ist sehr freundlich.',
          answer: 'die',
          explanation: 'Sie arbeitet — feminin im Nominativ.'
        },
        {
          sentence: 'Die Wohnung, ___ wir besichtigt haben, war sehr hell.',
          answer: 'die',
          explanation: 'Wir haben sie besichtigt — feminin im Akkusativ, gleiche Form.'
        },
        {
          sentence: 'Das Formular, ___ auf dem Tisch liegt, ist wichtig.',
          answer: 'das',
          explanation: 'Das Formular liegt — neutral im Nominativ.'
        },
        {
          sentence: 'Das Ticket, ___ ich gekauft habe, ist nicht gültig.',
          answer: 'das',
          explanation: 'Ich habe es gekauft — neutral im Akkusativ, gleiche Form.'
        },
        {
          sentence: 'Die Leute, ___ neben mir wohnen, sind sehr nett.',
          answer: 'die',
          explanation: 'Sie wohnen — Plural im Nominativ.'
        },
        {
          sentence: 'Die Unterlagen, ___ ich geschickt habe, waren komplett.',
          answer: 'die',
          explanation: 'Ich habe sie geschickt — Plural im Akkusativ.'
        },
        {
          sentence: 'Ich suche eine Wohnung, ___ nicht zu teuer ist.',
          answer: 'die',
          explanation: 'Auch nach „eine“ bleibt das Relativpronomen gleich.'
        },
        {
          sentence: 'Das ist ein Kurs, ___ ich sehr empfehlen kann.',
          answer: 'den',
          explanation: 'Ich kann ihn empfehlen — maskulin im Akkusativ.'
        },
        {
          sentence: 'Der Termin, ___ ich verschoben habe, war am Montag.',
          answer: 'den',
          explanation: 'Ich habe ihn verschoben — Akkusativ.'
        },
        {
          sentence: 'Das Paket, ___ gestern gekommen ist, war für dich.',
          answer: 'das',
          explanation: 'Das Paket kam — neutral im Nominativ.'
        },
        {
          sentence: 'Der Kollege, den ich gefragt ___, ist neu. (Perfekt)',
          answer: 'habe',
          explanation: 'Im Relativsatz steht das Hilfsverb ganz am Ende.'
        },
        {
          sentence: 'Die Wohnung, die wir bezahlen ___, ist klein. (können)',
          answer: 'können',
          explanation: 'Auch das Modalverb steht ganz am Ende.'
        },
        {
          sentence: 'Die Kollegin, ___ den Antrag bearbeitet, ist im Urlaub.',
          answer: 'die',
          explanation: 'Sie bearbeitet — feminin im Nominativ.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle das richtige Pronomen: Der Vertrag, ___ ich unterschrieben habe, ist wichtig.',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanation: '„Vertrag“ ist maskulin und im Relativsatz das direkte Objekt → den.'
        },
        {
          question: 'Wähle das richtige Pronomen: Das ist der Kollege, ___ mir geholfen hat.',
          options: ['der', 'den', 'dem'],
          correctIndex: 0,
          explanation: 'Er hat geholfen — Subjekt, also Nominativ.'
        },
        {
          question: 'Wähle das richtige Pronomen: Das Formular, ___ auf dem Tisch liegt, ist wichtig.',
          options: ['der', 'die', 'das'],
          correctIndex: 2,
          explanation: '„Formular“ ist neutral und hier das Subjekt.'
        },
        {
          question: 'Wähle das richtige Pronomen: Die Leute, ___ neben mir wohnen, sind nett.',
          options: ['der', 'die', 'den'],
          correctIndex: 1,
          explanation: 'Plural im Nominativ → die.'
        },
        {
          question: 'Welche Form ändert sich zwischen Nominativ und Akkusativ?',
          options: ['feminin', 'maskulin', 'neutral', 'Plural'],
          correctIndex: 1,
          explanation: 'Nur maskulin: der → den.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Das ist der Mann, der er hier arbeitet.',
            'Das ist der Mann, der hier arbeitet.',
            'Das ist der Mann, den hier arbeitet.'
          ],
          correctIndex: 1,
          explanation: 'Das Relativpronomen ist schon das Subjekt — kein zweites Pronomen.'
        },
        {
          question: 'Welcher Relativsatz im Perfekt ist richtig?',
          options: [
            'Der Kollege, den ich habe gefragt, ist neu.',
            'Der Kollege, den ich gefragt habe, ist neu.',
            'Der Kollege, den habe ich gefragt, ist neu.'
          ],
          correctIndex: 1,
          explanation: 'Im Relativsatz steht das Hilfsverb ganz am Ende.'
        },
        {
          question: 'Welcher Satz mit Modalverb ist richtig?',
          options: [
            'Die Wohnung, die wir können bezahlen, ist klein.',
            'Die Wohnung, die wir bezahlen können, ist klein.',
            'Die Wohnung, die können wir bezahlen, ist klein.'
          ],
          correctIndex: 1,
          explanation: 'Das Modalverb schließt den Relativsatz ab.'
        },
        {
          question: 'Wo fehlt etwas? „Die Frau die hier arbeitet ist freundlich.“',
          options: ['zwei Kommas', 'ein Hilfsverb', 'ein Relativpronomen'],
          correctIndex: 0,
          explanation: 'Der Relativsatz braucht auf beiden Seiten ein Komma.'
        },
        {
          question: 'Der Kollege — ich frage ihn. Welches Pronomen passt?',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanation: 'Der er/ihn-Test: „ihn“ passt, also Akkusativ.'
        },
        {
          question: 'Der Kollege — er hilft mir. Welches Pronomen passt?',
          options: ['der', 'den', 'dem'],
          correctIndex: 0,
          explanation: 'Der er/ihn-Test: „er“ passt, also Nominativ.'
        },
        {
          question: 'Ändert sich das Relativpronomen nach „eine“?',
          options: ['ja, es wird „eine“', 'nein, es bleibt „die“', 'ja, es fällt weg'],
          correctIndex: 1,
          explanation: 'Ich suche eine Wohnung, die hell ist.'
        },
        {
          question: 'Woher kommt das Genus des Relativpronomens?',
          options: ['aus dem Relativsatz', 'vom Nomen davor', 'vom Verb'],
          correctIndex: 1,
          explanation: 'Genus von außen, Fall von innen.'
        },
        {
          question: 'Wähle das richtige Pronomen: Das Zimmer, ___ wir gemietet haben, ist klein.',
          options: ['der', 'den', 'das'],
          correctIndex: 2,
          explanation: '„Zimmer“ ist neutral; im Akkusativ bleibt die Form „das“.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Die Wohnung war teuer. Ihr habt sie besichtigt. (als Relativsatz, mit „wir“)',
          correctAnswer: 'Die Wohnung, die wir besichtigt haben, war teuer.',
          explanation: '„Wohnung“ ist feminin; im Akkusativ heißt das Relativpronomen „die“.'
        },
        {
          prompt: 'Bau den Relativsatz: Das ist der Kollege. Er hat mir geholfen.',
          correctAnswer: 'Das ist der Kollege, der mir geholfen hat.',
          explanation: 'Er ist das Subjekt → Nominativ „der“.'
        },
        {
          prompt: 'Bau den Relativsatz: Das ist der Kollege. Ich habe ihn gestern gefragt.',
          correctAnswer: 'Das ist der Kollege, den ich gestern gefragt habe.',
          explanation: 'Ich habe ihn gefragt → Akkusativ „den“.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Frau ist freundlich. Sie arbeitet hier.',
          correctAnswer: 'Die Frau, die hier arbeitet, ist freundlich.',
          explanation: 'Der Relativsatz steht mitten im Satz, mit zwei Kommas.'
        },
        {
          prompt: 'Bau den Relativsatz: Das Formular ist wichtig. Es liegt auf dem Tisch.',
          correctAnswer: 'Das Formular, das auf dem Tisch liegt, ist wichtig.',
          explanation: 'Neutral im Nominativ → „das“.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Leute sind nett. Sie wohnen neben mir.',
          correctAnswer: 'Die Leute, die neben mir wohnen, sind nett.',
          explanation: 'Plural im Nominativ → „die“.'
        },
        {
          prompt: 'Bau den Relativsatz: Ich suche eine Wohnung. Sie ist nicht zu teuer.',
          correctAnswer: 'Ich suche eine Wohnung, die nicht zu teuer ist.',
          explanation: 'Auch nach „eine“ bleibt das Relativpronomen „die“.'
        },
        {
          prompt: 'Bau den Relativsatz: Das ist ein Kurs. Ich kann ihn sehr empfehlen.',
          correctAnswer: 'Das ist ein Kurs, den ich sehr empfehlen kann.',
          explanation: 'Akkusativ „den“; das Modalverb steht am Ende.'
        },
        {
          prompt: 'Bau den Relativsatz: Das Ticket ist nicht gültig. Ich habe es gekauft.',
          correctAnswer: 'Das Ticket, das ich gekauft habe, ist nicht gültig.',
          explanation: 'Neutral im Akkusativ → „das“; Hilfsverb am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Verb im Relativsatz', back: 'Ganz am Ende.' },
      { front: 'Relativpronomen maskulin, Akkusativ', back: 'den' },
      { front: 'Die Kernregel', back: 'Genus von außen (Nomen), Fall von innen (Relativsatz).' },
      { front: 'Nominativ', back: 'der · die · das · die' },
      { front: 'Akkusativ', back: 'den · die · das · die' },
      { front: 'Was ändert sich?', back: 'Nur maskulin: der → den. Der Rest bleibt gleich.' },
      { front: 'Der er/ihn-Test', back: '„er hilft“ → der · „ich frage ihn“ → den' },
      { front: 'Perfekt im Relativsatz', back: '…, den ich gefragt habe. — Hilfsverb ganz hinten.' },
      { front: 'Modalverb im Relativsatz', back: '…, die wir bezahlen können.' },
      { front: 'Komma', back: 'In der Satzmitte zwei Kommas, am Satzende eins.' },
      { front: 'Kein zweites Subjekt', back: 'Nicht: der Mann, der er arbeitet.' },
      { front: 'Nach ein/mein/kein', back: 'Das Relativpronomen bleibt gleich: eine Wohnung, die hell ist.' }
    ],
    relatedTopics: [
      'b1-relative-dative-plural',
      'b1-relative-pronouns-overview',
      'b1-a2-cases-longer-sentences',
      'b1-a2-subordinate-clause-review'
    ]
  }),
  createB1Topic({
    id: 'b1-relative-dative-plural',
    category: 'Subordinate Clauses',
    title: 'Relativsätze: dem, der, denen',
    shortDescription: 'Relativpronomen im Dativ — nach Dativ-Verben und nach Präpositionen.',
    whyItMatters: 'Diese Relativsätze brauchst du oft, wenn du Personen, Ämter, Firmen oder Dinge mit einer Präposition beschreibst.',
    difficulty: 'hard',
    estimatedMinutes: 38,
    prerequisites: ['b1-relative-clauses-core', 'a2-dative-verbs'],
    tags: ['relative clauses', 'dative', 'pronouns', 'präpositionen'],
    lesson: {
      overview: 'Du brauchst ein Relativpronomen im Dativ, wenn das beschriebene Nomen IM Relativsatz im Dativ steht.',
      coreRule: 'Maskulin und neutral: dem. Feminin: der. Plural: denen.',
      detailedExplanation: [
        'Der Dativ kann vom Verb kommen: helfen, danken, gefallen, gehören, fehlen, passen.',
        'Der Dativ kann auch von einer Präposition kommen: mit, bei, von, zu, seit, nach, aus.',
        'Im Plural heißt das Relativpronomen im Dativ „denen“ — nicht „die“.',
        'Genus und Numerus kommen weiter vom Nomen. Den Fall bestimmt die Rolle im Relativsatz.',
        'Stell dir also zwei Fragen. Erstens: Welches Genus hat das Nomen? Zweitens: Warum steht es im Dativ?',
        'Die vier Formen sind: dem (maskulin), der (feminin), dem (neutral), denen (Plural).',
        'Vergleiche mit den Artikeln: dem, der, dem, den. Nur im Plural ist das Relativpronomen anders — denen statt den.',
        '„denen“ ist die einzige Form, die man wirklich neu lernen muss.',
        'Achtung bei feminin: „der“ ist hier Dativ, nicht Nominativ maskulin. Das verwirrt am Anfang.',
        'Beispiel: die Kollegin, der ich gedankt habe. „der“ steht für „ihr“.',
        'Ein guter Test: Ersetze das Relativpronomen durch ihm, ihr oder ihnen. Passt es? Dann brauchst du den Dativ.',
        'Kommt der Dativ von einer Präposition, steht die Präposition VOR dem Relativpronomen.',
        'Also: die Frau, mit der ich gesprochen habe. Nicht: die Frau, der ich mit gesprochen habe.',
        'Die Präposition und das Relativpronomen bilden zusammen den Anfang des Nebensatzes.',
        'Das gilt auch für Akkusativ-Präpositionen: der Kurs, für den ich mich angemeldet habe.',
        'Bei Wechselpräpositionen entscheidet wie immer die Frage: Wohin? → Akkusativ. Wo? → Dativ.',
        'In formellen Texten sind sie sehr häufig: die Mitarbeiterin, mit der ich gesprochen habe.',
        'Das Verb steht auch hier ganz am Ende des Relativsatzes.'
      ],
      structurePatterns: [
        'der Mann, dem ich geholfen habe',
        'die Frau, der ich gedankt habe',
        'das Kind, dem das Spielzeug gehört',
        'die Leute, mit denen ich gesprochen habe',
        'Dativ: dem · der · dem · denen',
        'Präposition + Relativpronomen: mit der, von dem, bei denen',
        'Akkusativ-Präposition: der Kurs, für den ich mich angemeldet habe',
        'Dativ-Verb: die Ärztin, der ich gedankt habe'
      ],
      memoryTips: [
        '„denen“ ist die Form im Dativ Plural — merk sie dir extra.',
        'Die Präposition steht vor dem Relativpronomen und behält ihren Fall.',
        'Test: Passt ihm, ihr oder ihnen? Dann brauchst du den Dativ.',
        'Nur „denen“ ist wirklich neu. dem, der, dem kennst du schon von den Artikeln.',
        'Bei feminin heißt der Dativ „der“ — nicht mit dem maskulinen Nominativ verwechseln.',
        'Frag immer: Warum Dativ? Vom Verb oder von der Präposition?'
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
        },
        {
          mistake: 'die Frau, der ich mit gesprochen habe',
          whyWrong: 'Die Präposition steht vor dem Relativpronomen, nicht dahinter.',
          correctForm: 'die Frau, mit der ich gesprochen habe'
        },
        {
          mistake: 'die Kollegin, dem ich gedankt habe',
          whyWrong: '„Kollegin“ ist feminin. Der Dativ heißt hier „der“.',
          correctForm: 'die Kollegin, der ich gedankt habe'
        },
        {
          mistake: 'der Kurs, für dem ich mich angemeldet habe',
          whyWrong: '„für“ verlangt den Akkusativ, nicht den Dativ.',
          correctForm: 'der Kurs, für den ich mich angemeldet habe'
        },
        {
          mistake: 'die Leute, mit denen ich gesprochen habe, waren nett — aber: die Leute, mit die ich arbeite',
          whyWrong: 'Nach einer Dativ-Präposition heißt es im Plural immer „denen“.',
          correctForm: 'die Leute, mit denen ich arbeite'
        },
        {
          mistake: 'das Kind, der der Ball gehört',
          whyWrong: '„Kind“ ist neutral. Im Dativ heißt es „dem“.',
          correctForm: 'das Kind, dem der Ball gehört'
        }
      ],
      examples: [
        { german: 'Das ist der Mann, dem ich geholfen habe.', english: '„helfen“ steht mit dem Dativ.', breakdown: 'maskulin, Dativ → dem.' },
        { german: 'Die Ärztin, der ich gedankt habe, war sehr freundlich.', english: '„danken“ steht mit dem Dativ; feminin → der.', breakdown: 'feminin, Dativ → der.' },
        { german: 'Das Kind, dem der Ball gehört, wohnt nebenan.', english: '„gehören“ steht mit dem Dativ.', breakdown: 'neutral, Dativ → dem.' },
        { german: 'Die Kollegen, mit denen ich arbeite, sind hilfsbereit.', english: '„mit“ + Dativ Plural → denen.', breakdown: 'Plural, Dativ → denen.' },
        { german: 'Der Mitarbeiter, von dem ich die Information bekam, war neu.', english: '„von“ verlangt den Dativ.', breakdown: 'von + Dativ maskulin → dem.' },
        { german: 'Die Frau, bei der ich gewohnt habe, war sehr nett.', english: '„bei“ verlangt den Dativ; feminin → der.', breakdown: 'bei + Dativ feminin → der.' },
        { german: 'Die Nachbarn, denen das Auto gehört, sind im Urlaub.', english: '„gehören“ steht mit dem Dativ; Plural → denen.', breakdown: 'Plural, Dativ → denen.' },
        { german: 'Der Kurs, für den ich mich angemeldet habe, beginnt im Mai.', english: '„für“ verlangt den Akkusativ — nicht jede Präposition bringt den Dativ.', breakdown: 'für + Akkusativ maskulin → den.' },
        { german: 'Das Amt, von dem ich den Brief bekommen habe, ist in der Stadtmitte.', english: '„von“ verlangt den Dativ; neutral → dem.', breakdown: 'von + Dativ neutral → dem.' },
        { german: 'Die Firma, bei der ich arbeite, ist ziemlich klein.', english: '„bei“ + Dativ feminin → der.', breakdown: 'bei + der.' },
        { german: 'Der Kollege, mit dem ich das Büro teile, ist heute krank.', english: '„mit“ + Dativ maskulin → dem.', breakdown: 'mit + dem.' },
        { german: 'Die Wohnung, in der wir jetzt wohnen, ist größer.', english: 'Frage: Wo? Deshalb steht „in“ hier mit dem Dativ.', breakdown: 'in + Dativ (Wo?) feminin → der.' },
        { german: 'Das Formular, auf dem die Nummer steht, liegt im Ordner.', english: 'Auch hier ist die Frage Wo? — also Dativ.', breakdown: 'auf + Dativ neutral → dem.' },
        { german: 'Die Kinder, denen ich Deutsch beibringe, sind sehr motiviert.', english: '„beibringen“ nimmt die Person im Dativ.', breakdown: 'Plural, Dativ → denen.' },
        { german: 'Der Termin, zu dem ich gehen muss, ist am Freitag.', english: '„zu“ verlangt den Dativ.', breakdown: 'zu + Dativ maskulin → dem.' },
        { german: 'Die Sachbearbeiterin, der ich alles erklärt habe, war geduldig.', english: '„erklären“ nimmt die Person im Dativ; feminin → der.', breakdown: 'feminin, Dativ → der.' },
        { german: 'Die Nachbarn, mit denen wir uns gut verstehen, ziehen bald um.', english: '„mit“ + Dativ Plural → denen.', breakdown: 'mit + denen.' }
      ],
      comparisons: [
        {
          concept: 'Woher kommt der Dativ?',
          explanation: 'Der Dativ kommt entweder vom Verb (helfen, danken) oder von einer Präposition (mit, bei, von). Das Relativpronomen muss ihn zeigen.'
        },
        {
          concept: 'Artikel oder Relativpronomen?',
          explanation: 'Im Dativ sind sie fast gleich: dem, der, dem. Nur im Plural gibt es einen Unterschied — der Artikel heißt „den“, das Relativpronomen „denen“.'
        },
        {
          concept: 'Der ihm/ihr/ihnen-Test',
          explanation: 'Setz probeweise ein Pronomen ein. Ich habe ihm geholfen → dem. Ich habe ihr gedankt → der. Ich arbeite mit ihnen → denen.'
        },
        {
          concept: 'Nicht jede Präposition bringt den Dativ',
          explanation: 'mit, bei, von, zu, nach, aus → Dativ. für, ohne, gegen, um → Akkusativ: der Kurs, für den ich mich angemeldet habe.'
        }
      ],
      quickSummary: [
        'Relativpronomen im Dativ: dem, der, dem, denen.',
        'Im Plural: denen.',
        'Präpositionen behalten ihren Fall.',
        'Das Verb steht weiter am Ende.',
        'Die Präposition steht vor dem Relativpronomen.',
        'Nur „denen“ ist wirklich neu — der Rest sieht aus wie die Artikel.',
        'Feminin im Dativ heißt „der“.',
        'Test: ihm, ihr oder ihnen? Dann Dativ.',
        'Akkusativ-Präpositionen bleiben Akkusativ: für den, ohne den.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt das Relativpronomen im Dativ Plural?',
          answer: 'denen',
          explanation: 'Beispiel: die Leute, mit denen ich spreche.'
        },
        {
          question: 'Wie heißen die vier Formen im Dativ?',
          answer: 'dem, der, dem, denen',
          explanation: 'maskulin, feminin, neutral, Plural.'
        },
        {
          question: 'Welche Form ist anders als der Artikel?',
          answer: 'Nur der Plural: Artikel „den“, Relativpronomen „denen“.',
          explanation: 'dem, der, dem sehen genauso aus wie die Artikel.'
        },
        {
          question: 'Wie heißt der Dativ bei einem femininen Nomen?',
          answer: 'der',
          explanation: 'die Kollegin, der ich gedankt habe.'
        },
        {
          question: 'Woher kann der Dativ kommen?',
          answer: 'Vom Verb oder von einer Präposition.',
          explanation: 'helfen, danken, gehören — oder mit, bei, von, zu.'
        },
        {
          question: 'Nenne fünf Verben mit Dativ.',
          answer: 'helfen, danken, gefallen, gehören, passen',
          explanation: 'Dazu kommen fehlen, antworten und beibringen.'
        },
        {
          question: 'Wo steht die Präposition im Relativsatz?',
          answer: 'Vor dem Relativpronomen.',
          explanation: 'die Frau, mit der ich gesprochen habe.'
        },
        {
          question: 'Wie funktioniert der ihm/ihr/ihnen-Test?',
          answer: 'Passt ihm, ihr oder ihnen? Dann brauchst du den Dativ.',
          explanation: 'Ich habe ihm geholfen → dem.'
        },
        {
          question: 'Bringt jede Präposition den Dativ?',
          answer: 'Nein. für, ohne, gegen und um bringen den Akkusativ.',
          explanation: 'der Kurs, für den ich mich angemeldet habe.'
        },
        {
          question: 'Was entscheidet bei einer Wechselpräposition?',
          answer: 'Die Frage Wohin? oder Wo?',
          explanation: 'die Wohnung, in der wir wohnen (Wo? → Dativ).'
        },
        {
          question: 'Wo steht das Verb im Relativsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Das gilt auch bei einem Dativ-Relativsatz.'
        },
        {
          question: 'Woher kommt das Genus des Relativpronomens?',
          answer: 'Vom Nomen davor.',
          explanation: 'Den Fall bestimmt die Rolle im Relativsatz.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist der Mann, ___ ich geholfen habe.',
          answer: 'dem',
          explanation: '„helfen“ steht mit dem Dativ; maskulin Dativ → dem.'
        },
        {
          sentence: 'Die Ärztin, ___ ich gedankt habe, war sehr freundlich.',
          answer: 'der',
          explanation: '„danken“ steht mit dem Dativ; feminin → der.'
        },
        {
          sentence: 'Das Kind, ___ der Ball gehört, wohnt nebenan.',
          answer: 'dem',
          explanation: '„gehören“ steht mit dem Dativ; neutral → dem.'
        },
        {
          sentence: 'Die Kollegen, mit ___ ich arbeite, sind hilfsbereit.',
          answer: 'denen',
          explanation: '„mit“ + Dativ Plural → denen.'
        },
        {
          sentence: 'Der Mitarbeiter, von ___ ich die Information bekam, war neu.',
          answer: 'dem',
          explanation: '„von“ verlangt den Dativ; maskulin → dem.'
        },
        {
          sentence: 'Die Frau, bei ___ ich gewohnt habe, war sehr nett.',
          answer: 'der',
          explanation: '„bei“ verlangt den Dativ; feminin → der.'
        },
        {
          sentence: 'Die Nachbarn, ___ das Auto gehört, sind im Urlaub.',
          answer: 'denen',
          explanation: '„gehören“ + Dativ Plural → denen.'
        },
        {
          sentence: 'Der Kurs, für ___ ich mich angemeldet habe, beginnt im Mai.',
          answer: 'den',
          explanation: '„für“ verlangt den Akkusativ, nicht den Dativ.'
        },
        {
          sentence: 'Die Firma, bei ___ ich arbeite, ist ziemlich klein.',
          answer: 'der',
          explanation: '„bei“ + Dativ feminin → der.'
        },
        {
          sentence: 'Der Kollege, mit ___ ich das Büro teile, ist heute krank.',
          answer: 'dem',
          explanation: '„mit“ + Dativ maskulin → dem.'
        },
        {
          sentence: 'Die Wohnung, in ___ wir jetzt wohnen, ist größer. (Wo?)',
          answer: 'der',
          explanation: 'Frage Wo? → Dativ; feminin → der.'
        },
        {
          sentence: 'Das Formular, auf ___ die Nummer steht, liegt im Ordner. (Wo?)',
          answer: 'dem',
          explanation: 'Frage Wo? → Dativ; neutral → dem.'
        },
        {
          sentence: 'Der Termin, zu ___ ich gehen muss, ist am Freitag.',
          answer: 'dem',
          explanation: '„zu“ verlangt den Dativ.'
        },
        {
          sentence: 'Die Kinder, ___ ich Deutsch beibringe, sind sehr motiviert.',
          answer: 'denen',
          explanation: '„beibringen“ nimmt die Person im Dativ; Plural → denen.'
        },
        {
          sentence: 'Die Sachbearbeiterin, ___ ich alles erklärt habe, war geduldig.',
          answer: 'der',
          explanation: '„erklären“ nimmt die Person im Dativ; feminin → der.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle den richtigen Ausdruck: die Kollegen, mit ___ ich arbeite',
          options: ['die', 'denen', 'den'],
          correctIndex: 1,
          explanation: '„mit“ + Dativ Plural → denen.'
        },
        {
          question: 'Wähle das richtige Pronomen: der Mann, ___ ich geholfen habe',
          options: ['der', 'den', 'dem'],
          correctIndex: 2,
          explanation: '„helfen“ steht mit dem Dativ; maskulin → dem.'
        },
        {
          question: 'Wähle das richtige Pronomen: die Kollegin, ___ ich gedankt habe',
          options: ['die', 'der', 'dem'],
          correctIndex: 1,
          explanation: '„danken“ + Dativ, feminin → der.'
        },
        {
          question: 'Welche Reihenfolge ist richtig?',
          options: [
            'die Frau, der ich mit gesprochen habe',
            'die Frau, mit der ich gesprochen habe',
            'die Frau, mit ich der gesprochen habe'
          ],
          correctIndex: 1,
          explanation: 'Die Präposition steht vor dem Relativpronomen.'
        },
        {
          question: 'Welche Form ist im Plural anders als der Artikel?',
          options: ['die → denen', 'den → denen', 'dem → denen'],
          correctIndex: 1,
          explanation: 'Der Artikel heißt „den“, das Relativpronomen „denen“.'
        },
        {
          question: 'Wähle das richtige Pronomen: der Kurs, für ___ ich mich angemeldet habe',
          options: ['den', 'dem', 'denen'],
          correctIndex: 0,
          explanation: '„für“ verlangt den Akkusativ.'
        },
        {
          question: 'Wähle das richtige Pronomen: die Wohnung, in ___ wir wohnen',
          options: ['die', 'der', 'denen'],
          correctIndex: 1,
          explanation: 'Frage Wo? → Dativ; feminin → der.'
        },
        {
          question: 'Welches Verb bringt im Relativsatz den Dativ?',
          options: ['besuchen', 'gehören', 'fragen', 'brauchen'],
          correctIndex: 1,
          explanation: 'Das Auto gehört ihm → dem/denen.'
        },
        {
          question: 'Wähle das richtige Pronomen: das Kind, ___ der Ball gehört',
          options: ['das', 'dem', 'den'],
          correctIndex: 1,
          explanation: '„Kind“ ist neutral; im Dativ heißt es „dem“.'
        },
        {
          question: 'Wie testest du, ob der Dativ nötig ist?',
          options: [
            'Passt „er“ oder „ihn“?',
            'Passt „ihm“, „ihr“ oder „ihnen“?',
            'Steht ein Komma davor?'
          ],
          correctIndex: 1,
          explanation: 'Ich habe ihm geholfen → dem.'
        },
        {
          question: 'Wähle das richtige Pronomen: die Nachbarn, mit ___ wir uns gut verstehen',
          options: ['die', 'den', 'denen'],
          correctIndex: 2,
          explanation: '„mit“ + Dativ Plural → denen.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Die Leute, mit die ich arbeite, sind nett.',
            'Die Leute, mit denen ich arbeite, sind nett.',
            'Die Leute, mit den ich arbeite, sind nett.'
          ],
          correctIndex: 1,
          explanation: 'Nach einer Dativ-Präposition heißt es im Plural immer „denen“.'
        },
        {
          question: 'Wo steht das Verb im Dativ-Relativsatz?',
          options: ['auf Position 2', 'ganz am Ende', 'direkt nach dem Pronomen'],
          correctIndex: 1,
          explanation: 'Ein Relativsatz ist ein Nebensatz.'
        },
        {
          question: 'Wähle das richtige Pronomen: das Amt, von ___ ich den Brief bekommen habe',
          options: ['dem', 'den', 'der'],
          correctIndex: 0,
          explanation: '„von“ + Dativ neutral → dem.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Die Frau war freundlich. Du hast mit ihr gesprochen. (als Relativsatz)',
          correctAnswer: 'Die Frau, mit der ich gesprochen habe, war freundlich.',
          explanation: '„mit“ verlangt den Dativ; feminin Dativ → der.'
        },
        {
          prompt: 'Bau den Relativsatz: Das ist der Mann. Du hast ihm geholfen.',
          correctAnswer: 'Das ist der Mann, dem ich geholfen habe.',
          explanation: '„helfen“ + Dativ, maskulin → dem.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Ärztin war freundlich. Du hast ihr gedankt.',
          correctAnswer: 'Die Ärztin, der ich gedankt habe, war freundlich.',
          explanation: '„danken“ + Dativ, feminin → der.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Kollegen sind hilfsbereit. Du arbeitest mit ihnen.',
          correctAnswer: 'Die Kollegen, mit denen ich arbeite, sind hilfsbereit.',
          explanation: '„mit“ + Dativ Plural → denen.'
        },
        {
          prompt: 'Bau den Relativsatz: Das Kind wohnt nebenan. Der Ball gehört ihm.',
          correctAnswer: 'Das Kind, dem der Ball gehört, wohnt nebenan.',
          explanation: '„gehören“ + Dativ, neutral → dem.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Firma ist klein. Du arbeitest bei ihr.',
          correctAnswer: 'Die Firma, bei der ich arbeite, ist klein.',
          explanation: '„bei“ + Dativ feminin → der.'
        },
        {
          prompt: 'Bau den Relativsatz: Das ist der Kurs. Du hast dich für ihn angemeldet.',
          correctAnswer: 'Das ist der Kurs, für den ich mich angemeldet habe.',
          explanation: '„für“ verlangt den Akkusativ → den.'
        },
        {
          prompt: 'Bau den Relativsatz: Der Kollege ist krank. Du teilst mit ihm das Büro.',
          correctAnswer: 'Der Kollege, mit dem ich das Büro teile, ist krank.',
          explanation: '„mit“ + Dativ maskulin → dem.'
        },
        {
          prompt: 'Bau den Relativsatz: Die Wohnung ist größer. Ihr wohnt jetzt in ihr.',
          correctAnswer: 'Die Wohnung, in der wir jetzt wohnen, ist größer.',
          explanation: 'Frage Wo? → Dativ, feminin → der.'
        }
      ]
    },
    reviewCards: [
      { front: 'Relativpronomen im Dativ', back: 'dem, der, dem, denen' },
      { front: 'Dativ Plural', back: 'denen' },
      { front: 'Was ist wirklich neu?', back: 'Nur „denen“. dem, der, dem sehen aus wie die Artikel.' },
      { front: 'Feminin im Dativ', back: 'der — die Kollegin, der ich gedankt habe' },
      { front: 'Woher kommt der Dativ?', back: 'Vom Verb (helfen, danken, gehören) oder von einer Präposition (mit, bei, von, zu).' },
      { front: 'Der ihm/ihr/ihnen-Test', back: 'Passt eins davon? Dann Dativ.' },
      { front: 'Position der Präposition', back: 'Vor dem Relativpronomen: mit der, von dem, bei denen.' },
      { front: 'Dativ-Verben', back: 'helfen, danken, gefallen, gehören, passen, fehlen, beibringen' },
      { front: 'Akkusativ-Präpositionen', back: 'für den, ohne den, gegen den, um den' },
      { front: 'Wechselpräposition', back: 'Wohin? → Akkusativ. Wo? → Dativ: in der Wohnung, in der wir wohnen.' },
      { front: 'Verbposition', back: 'Auch hier steht das Verb ganz am Ende.' },
      { front: 'Die Kernregel', back: 'Genus vom Nomen, Fall aus der Rolle im Relativsatz.' }
    ],
    relatedTopics: [
      'b1-relative-clauses-core',
      'b1-relative-pronouns-overview',
      'b1-a2-cases-longer-sentences',
      'b1-verbs-with-prepositions-depth'
    ]
  }),
  createB1Topic({
    id: 'b1-indirect-questions-review',
    category: 'Subordinate Clauses',
    title: 'Indirekte Fragen auf B1',
    shortDescription: 'Höflich fragen mit ob, mit W-Wörtern und mit Präpositionen.',
    whyItMatters: 'Indirekte Fragen brauchst du bei formellen Telefonaten, in E-Mails, beim Kundenservice und bei Terminen.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['a2-indirect-questions', 'a2-preposition-question-words'],
    tags: ['indirect questions', 'politeness', 'word order', 'ob', 'w-fragen'],
    lesson: {
      overview: 'Eine indirekte Frage klingt weicher und höflicher als eine direkte Frage.',
      coreRule: 'Nimm „ob“ bei Ja/Nein-Fragen und das W-Wort bei Informationsfragen. Das konjugierte Verb steht am Ende.',
      detailedExplanation: [
        'Direkt: Ist der Termin frei? Indirekt: Können Sie mir sagen, ob der Termin frei ist?',
        'Direkt: Wann beginnt der Kurs? Indirekt: Wissen Sie, wann der Kurs beginnt?',
        'Eine indirekte Frage hat also zwei Teile: einen höflichen Rahmen und die eigentliche Frage als Nebensatz.',
        'Der Rahmen ist eine Frage oder eine Aussage. Die eigentliche Frage steht immer im Nebensatz.',
        'Deshalb ändert sich die Wortstellung: Aus „Wo ist der Eingang?“ wird „…, wo der Eingang ist“.',
        'Das ist der häufigste Fehler: Viele behalten die Wortstellung der direkten Frage.',
        'Merke: In der direkten Frage steht das Verb vorne. In der indirekten Frage steht es hinten.',
        'Das Fragezeichen richtet sich nach dem Rahmen. Ist der Rahmen eine Frage, steht am Ende ein Fragezeichen.',
        'Beispiel mit Fragezeichen: Wissen Sie, wann der Zug abfährt?',
        'Beispiel mit Punkt: Ich weiß nicht, wann der Zug abfährt.',
        'Bei Sachen mit Präposition nimmst du eine wo(r)-Form: Ich weiß nicht, worauf ich achten muss.',
        'Das r kommt nur, wenn die Präposition mit einem Vokal beginnt: worauf, worüber, woran — aber womit, wofür, wovon.',
        'Bei Personen nimmst du Präposition + wen/wem: Ich weiß nicht, mit wem ich sprechen soll.',
        'Die Präposition bestimmt den Fall: mit wem (Dativ), für wen (Akkusativ), auf wen (Akkusativ).',
        'Typische Anfänge: Können Sie mir sagen, … / Wissen Sie, … / Ich möchte fragen, … / Ich weiß nicht, …',
        'Weitere höfliche Rahmen: Könnten Sie mir bitte sagen, … / Ich hätte eine Frage: …',
        'Mit „Könnten“ statt „Können“ klingt es noch etwas höflicher.',
        'Vor dem Nebensatz steht immer ein Komma — auch bei einer Frage.'
      ],
      structurePatterns: [
        'Können Sie mir sagen, ob + Subjekt + Rest + Verb?',
        'Wissen Sie, wann/wo/warum + Subjekt + Rest + Verb?',
        'Ich weiß nicht, worauf + Subjekt + Rest + Verb.',
        'Ich möchte fragen, mit wem + Subjekt + Rest + Verb.',
        'Rahmen als Frage → Fragezeichen: Wissen Sie, wo das ist?',
        'Rahmen als Aussage → Punkt: Ich weiß nicht, wo das ist.',
        'Sache: wo(r)- + Präposition — worauf, womit, wofür',
        'Person: Präposition + wen/wem — auf wen, mit wem, für wen'
      ],
      memoryTips: [
        'Die indirekte Frage klingt höflich, weil die echte Frage in einem anderen Satz steckt.',
        '„ob“ steht nur bei Ja/Nein-Fragen.',
        'Direkte Frage: Verb vorne. Indirekte Frage: Verb hinten.',
        'Das Fragezeichen richtet sich nach dem Rahmen, nicht nach dem Nebensatz.',
        'wo(r)- nur für Sachen. Für Personen immer Präposition + wen/wem.',
        'Ein r kommt nur vor einem Vokal: worauf, aber womit.'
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
        },
        {
          mistake: 'Wissen Sie, wann fährt der Zug ab?',
          whyWrong: 'Auch nach einem W-Wort steht das Verb am Ende des Nebensatzes.',
          correctForm: 'Wissen Sie, wann der Zug abfährt?'
        },
        {
          mistake: 'Ich weiß nicht, wo ist der Eingang.',
          whyWrong: 'Hier steht die Wortstellung der direkten Frage.',
          correctForm: 'Ich weiß nicht, wo der Eingang ist.'
        },
        {
          mistake: 'Ich weiß nicht wann der Kurs beginnt.',
          whyWrong: 'Vor dem Nebensatz fehlt das Komma.',
          correctForm: 'Ich weiß nicht, wann der Kurs beginnt.'
        },
        {
          mistake: 'Ich weiß nicht, wo der Eingang ist?',
          whyWrong: 'Der Rahmen ist eine Aussage, also steht am Ende ein Punkt.',
          correctForm: 'Ich weiß nicht, wo der Eingang ist.'
        },
        {
          mistake: 'Ich weiß nicht, womit ich achten muss.',
          whyWrong: '„achten“ steht mit „auf“, also heißt die Form „worauf“.',
          correctForm: 'Ich weiß nicht, worauf ich achten muss.'
        },
        {
          mistake: 'Können Sie mir sagen, mit wer ich sprechen soll?',
          whyWrong: '„mit“ verlangt den Dativ, also „wem“.',
          correctForm: 'Können Sie mir sagen, mit wem ich sprechen soll?'
        }
      ],
      examples: [
        { german: 'Können Sie mir sagen, ob der Termin noch frei ist?', english: 'Eine Ja/Nein-Frage → „ob“. Das Verb steht am Ende.', breakdown: 'ob-Satz.' },
        { german: 'Wissen Sie, wann der Zug abfährt?', english: 'Das W-Wort bleibt, das Verb geht ans Ende.', breakdown: 'indirekte W-Frage.' },
        { german: 'Ich möchte fragen, welche Unterlagen ich brauche.', english: 'Auch „welche“ ist ein Fragewort.', breakdown: 'welche + Verb am Ende.' },
        { german: 'Ich weiß nicht, worauf ich achten muss.', english: 'Sache + Präposition „auf“ → worauf.', breakdown: 'wo(r)-Form für eine Sache.' },
        { german: 'Können Sie mir sagen, mit wem ich sprechen soll?', english: 'Person + Präposition „mit“ → mit wem.', breakdown: 'Präposition + wem für eine Person.' },
        { german: 'Ich bin mir nicht sicher, ob die Versicherung das bezahlt.', english: 'Auch nach „Ich bin mir nicht sicher“ folgt ein ob-Satz.', breakdown: 'ob-Satz mit Verb am Ende.' },
        { german: 'Könnten Sie mir bitte sagen, wo der Eingang ist?', english: 'Mit „Könnten“ klingt die Frage noch höflicher.', breakdown: 'Konjunktiv II im Rahmen.' },
        { german: 'Ich weiß nicht, wo der Eingang ist.', english: 'Der Rahmen ist eine Aussage — deshalb ein Punkt am Ende.', breakdown: 'Aussage + Nebensatz.' },
        { german: 'Wissen Sie, warum das Amt heute geschlossen ist?', english: 'Auch „warum“ bleibt als W-Wort stehen.', breakdown: 'warum + Verb am Ende.' },
        { german: 'Ich möchte fragen, wie lange die Bearbeitung dauert.', english: '„wie lange“ ist ein zusammengesetztes Fragewort.', breakdown: 'wie lange + Verb am Ende.' },
        { german: 'Können Sie mir sagen, ob ich einen Termin brauche?', english: 'Ja/Nein-Frage im höflichen Rahmen.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich weiß nicht, womit ich anfangen soll.', english: '„anfangen mit“ → womit, ohne r.', breakdown: 'wo + mit = womit.' },
        { german: 'Ich habe gefragt, wofür das Formular ist.', english: '„für“ beginnt mit einem Konsonanten — also kein r.', breakdown: 'wo + für = wofür.' },
        { german: 'Ich weiß nicht, worüber wir gesprochen haben.', english: '„über“ beginnt mit einem Vokal — deshalb worüber.', breakdown: 'wo + r + über.' },
        { german: 'Können Sie mir sagen, für wen dieses Formular ist?', english: 'Bei Personen: Präposition + wen im Akkusativ.', breakdown: 'für + wen.' },
        { german: 'Ich weiß nicht, ob ich das Formular unterschreiben muss.', english: 'Mit Modalverb steht „muss“ ganz am Ende.', breakdown: 'unterschreiben muss.' },
        { german: 'Wissen Sie, wie viel die Bearbeitung kostet?', english: '„wie viel“ fragt nach dem Preis.', breakdown: 'wie viel + Verb am Ende.' },
        { german: 'Ich möchte wissen, ob der Antrag schon angekommen ist.', english: 'Im Perfekt steht das Hilfsverb ganz am Ende.', breakdown: 'angekommen ist.' }
      ],
      comparisons: [
        {
          concept: 'Der höfliche Rahmen',
          explanation: '„Wo ist der Eingang?“ ist direkt. „Können Sie mir sagen, wo der Eingang ist?“ klingt viel freundlicher.'
        },
        {
          concept: 'Direkt oder indirekt — wo steht das Verb?',
          explanation: 'Direkt steht das Verb vorne: Wann fährt der Zug ab? Indirekt steht es hinten: …, wann der Zug abfährt.'
        },
        {
          concept: 'Fragezeichen oder Punkt?',
          explanation: 'Der Rahmen entscheidet. Wissen Sie, wo das ist? → Fragezeichen. Ich weiß nicht, wo das ist. → Punkt.'
        },
        {
          concept: 'Sache oder Person?',
          explanation: 'Sache: wo(r)- + Präposition (worauf, womit, wofür). Person: Präposition + wen/wem (auf wen, mit wem, für wen).'
        }
      ],
      quickSummary: [
        '„ob“ bei Ja/Nein-Fragen.',
        'Das W-Wort bleibt bei Informationsfragen.',
        'wo(r)- für Sachen, Präposition + wen/wem für Personen.',
        'Das Verb steht am Ende.',
        'Direkte Frage: Verb vorne. Indirekte Frage: Verb hinten.',
        'Das Fragezeichen richtet sich nach dem Rahmen.',
        'Ein r nur vor einem Vokal: worauf, worüber — aber womit, wofür.',
        'Die Präposition bestimmt den Fall: mit wem, für wen.',
        'Vor dem Nebensatz steht immer ein Komma.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Korrigiere: „Können Sie mir sagen, wo ist der Eingang?“',
          answer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'In der indirekten Frage steht das Verb am Ende.'
        },
        {
          question: 'Aus welchen zwei Teilen besteht eine indirekte Frage?',
          answer: 'Aus einem höflichen Rahmen und der Frage als Nebensatz.',
          explanation: 'Können Sie mir sagen, + wo der Eingang ist?'
        },
        {
          question: 'Wo steht das Verb in einer direkten Frage?',
          answer: 'Vorne.',
          explanation: 'Wann fährt der Zug ab?'
        },
        {
          question: 'Wo steht das Verb in einer indirekten Frage?',
          answer: 'Ganz am Ende.',
          explanation: '…, wann der Zug abfährt.'
        },
        {
          question: 'Wann nimmst du „ob“?',
          answer: 'Bei einer Ja/Nein-Frage.',
          explanation: 'Ich weiß nicht, ob der Termin frei ist.'
        },
        {
          question: 'Was passiert mit dem W-Wort?',
          answer: 'Es bleibt stehen.',
          explanation: 'Wissen Sie, wann der Kurs beginnt?'
        },
        {
          question: 'Wovon hängt das Fragezeichen ab?',
          answer: 'Vom Rahmen.',
          explanation: 'Wissen Sie, …? → Fragezeichen. Ich weiß nicht, … → Punkt.'
        },
        {
          question: 'Welche Form nimmst du bei einer Sache mit Präposition?',
          answer: 'Eine wo(r)-Form: worauf, womit, wofür.',
          explanation: 'Ich weiß nicht, worauf ich achten muss.'
        },
        {
          question: 'Wann kommt bei wo(r)- ein r dazu?',
          answer: 'Nur vor einem Vokal: worauf, worüber, woran.',
          explanation: 'Bei einem Konsonanten nicht: womit, wofür, wovon.'
        },
        {
          question: 'Welche Form nimmst du bei einer Person mit Präposition?',
          answer: 'Präposition + wen oder wem.',
          explanation: 'mit wem, für wen, auf wen.'
        },
        {
          question: 'Was bestimmt bei Personen den Fall?',
          answer: 'Die Präposition.',
          explanation: 'mit wem (Dativ), für wen (Akkusativ).'
        },
        {
          question: 'Nenne drei höfliche Rahmen.',
          answer: 'Können Sie mir sagen, … / Wissen Sie, … / Ich möchte fragen, …',
          explanation: 'Mit „Könnten“ klingt es noch höflicher.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich weiß nicht, ___ der Termin morgen ist. (Ja/Nein-Frage)',
          answer: 'ob',
          explanation: '„ob“ leitet die indirekte Ja/Nein-Frage ein.'
        },
        {
          sentence: 'Wissen Sie, wann der Zug ___? (abfahren)',
          answer: 'abfährt',
          explanation: 'Im Nebensatz bleibt das trennbare Verb zusammen und steht am Ende.'
        },
        {
          sentence: 'Können Sie mir sagen, wo der Eingang ___? (sein)',
          answer: 'ist',
          explanation: 'In der indirekten Frage steht das Verb am Ende.'
        },
        {
          sentence: 'Ich möchte fragen, ___ Unterlagen ich brauche. (Frage nach der Auswahl)',
          answer: 'welche',
          explanation: 'Auch „welche“ ist ein Fragewort und bleibt stehen.'
        },
        {
          sentence: 'Ich weiß nicht, ___ ich achten muss. (achten auf, Sache)',
          answer: 'worauf',
          explanation: '„auf“ beginnt mit einem Vokal, also kommt ein r dazu.'
        },
        {
          sentence: 'Ich weiß nicht, ___ ich anfangen soll. (anfangen mit, Sache)',
          answer: 'womit',
          explanation: '„mit“ beginnt mit einem Konsonanten — kein r.'
        },
        {
          sentence: 'Ich habe gefragt, ___ das Formular ist. (für, Sache)',
          answer: 'wofür',
          explanation: 'wo + für = wofür, ohne r.'
        },
        {
          sentence: 'Ich weiß nicht, ___ wir gesprochen haben. (über, Sache)',
          answer: 'worüber',
          explanation: '„über“ beginnt mit einem Vokal — also worüber.'
        },
        {
          sentence: 'Können Sie mir sagen, mit ___ ich sprechen soll? (Person)',
          answer: 'wem',
          explanation: '„mit“ verlangt den Dativ.'
        },
        {
          sentence: 'Können Sie mir sagen, für ___ dieses Formular ist? (Person)',
          answer: 'wen',
          explanation: '„für“ verlangt den Akkusativ.'
        },
        {
          sentence: 'Wissen Sie, ___ das Amt heute geschlossen ist? (Frage nach dem Grund)',
          answer: 'warum',
          explanation: 'Auch „warum“ bleibt als W-Wort stehen.'
        },
        {
          sentence: 'Ich weiß nicht, ob ich das Formular unterschreiben ___. (müssen)',
          answer: 'muss',
          explanation: 'Das Modalverb steht ganz am Ende.'
        },
        {
          sentence: 'Ich möchte wissen, ob der Antrag schon angekommen ___. (sein, Perfekt)',
          answer: 'ist',
          explanation: 'Im Perfekt steht das Hilfsverb ganz am Ende.'
        },
        {
          sentence: '___ Sie mir bitte sagen, wo der Eingang ist? (sehr höflich)',
          answer: 'Könnten',
          explanation: 'Mit „Könnten“ klingt die Frage höflicher als mit „Können“.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welche Frage fragt nach einer Person?',
          options: ['Worauf warten Sie?', 'Auf wen warten Sie?', 'Womit warten Sie?'],
          correctIndex: 1,
          explanation: 'Präposition + wen fragt nach einer Person.'
        },
        {
          question: 'Welche indirekte Frage ist richtig?',
          options: [
            'Wissen Sie, wann fährt der Zug ab?',
            'Wissen Sie, wann der Zug abfährt?',
            'Wissen Sie, wann der Zug ab fährt?'
          ],
          correctIndex: 1,
          explanation: 'Das Verb steht am Ende und bleibt zusammen.'
        },
        {
          question: 'Welches Wort passt? Ich weiß nicht, ___ der Termin frei ist.',
          options: ['ob', 'wann', 'was'],
          correctIndex: 0,
          explanation: 'Man kann mit ja oder nein antworten — also „ob“.'
        },
        {
          question: 'Welcher Satz endet richtig?',
          options: [
            'Ich weiß nicht, wo der Eingang ist?',
            'Ich weiß nicht, wo der Eingang ist.',
            'Ich weiß nicht, wo ist der Eingang.'
          ],
          correctIndex: 1,
          explanation: 'Der Rahmen ist eine Aussage, also steht am Ende ein Punkt.'
        },
        {
          question: 'Welche Form passt? Ich weiß nicht, ___ ich achten muss.',
          options: ['womit', 'worauf', 'wofür'],
          correctIndex: 1,
          explanation: '„achten“ steht mit „auf“ → worauf.'
        },
        {
          question: 'Welche Form von wo + auf ist richtig?',
          options: ['woauf', 'worauf', 'wo auf'],
          correctIndex: 1,
          explanation: 'Vor einem Vokal kommt ein r dazu.'
        },
        {
          question: 'Welche Form von wo + mit ist richtig?',
          options: ['wormit', 'womit', 'wo mit'],
          correctIndex: 1,
          explanation: '„mit“ beginnt mit einem Konsonanten — kein r.'
        },
        {
          question: 'Welcher Satz mit einer Person ist richtig?',
          options: [
            'Können Sie mir sagen, mit wer ich sprechen soll?',
            'Können Sie mir sagen, mit wem ich sprechen soll?',
            'Können Sie mir sagen, mit wen ich sprechen soll?'
          ],
          correctIndex: 1,
          explanation: '„mit“ verlangt den Dativ: wem.'
        },
        {
          question: 'Welche Frage klingt am höflichsten?',
          options: [
            'Wo ist der Eingang?',
            'Können Sie mir sagen, wo der Eingang ist?',
            'Könnten Sie mir bitte sagen, wo der Eingang ist?'
          ],
          correctIndex: 2,
          explanation: '„Könnten“ und „bitte“ machen die Frage besonders höflich.'
        },
        {
          question: 'Wo steht das Verb in einer direkten Frage?',
          options: ['vorne', 'am Ende', 'in der Mitte'],
          correctIndex: 0,
          explanation: 'Wann fährt der Zug ab? — indirekt steht es hinten.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Ich weiß nicht wann der Kurs beginnt.',
            'Ich weiß nicht, wann der Kurs beginnt.',
            'Ich weiß, nicht wann der Kurs beginnt.'
          ],
          correctIndex: 1,
          explanation: 'Vor dem Nebensatz steht immer ein Komma.'
        },
        {
          question: 'Wovon hängt das Fragezeichen ab?',
          options: ['vom Nebensatz', 'vom Rahmen', 'vom W-Wort'],
          correctIndex: 1,
          explanation: 'Wissen Sie, …? → Fragezeichen. Ich weiß nicht, … → Punkt.'
        },
        {
          question: 'Welche Form passt bei einer Sache? Ich weiß nicht, ___ er gesprochen hat.',
          options: ['über wen', 'worüber', 'wovon'],
          correctIndex: 1,
          explanation: 'Bei einer Sache nimmt man die wo(r)-Form.'
        },
        {
          question: 'Wo steht das Modalverb in der indirekten Frage?',
          options: ['auf Position 2', 'ganz am Ende', 'direkt nach „ob“'],
          correctIndex: 1,
          explanation: 'Ich weiß nicht, ob ich unterschreiben muss.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Frag höflich: Wo ist der Eingang? (mit „Können Sie mir sagen“)',
          correctAnswer: 'Können Sie mir sagen, wo der Eingang ist?',
          explanation: 'In der indirekten Frage steht „ist“ ganz am Ende.'
        },
        {
          prompt: 'Frag höflich: Wann fährt der Zug ab? (mit „Wissen Sie“)',
          correctAnswer: 'Wissen Sie, wann der Zug abfährt?',
          explanation: 'Das trennbare Verb bleibt zusammen und steht am Ende.'
        },
        {
          prompt: 'Frag höflich: Ist der Termin noch frei? (mit „Können Sie mir sagen“)',
          correctAnswer: 'Können Sie mir sagen, ob der Termin noch frei ist?',
          explanation: 'Ja/Nein-Frage → „ob“.'
        },
        {
          prompt: 'Sag als Aussage: Wann beginnt der Kurs? (mit „Ich weiß nicht“)',
          correctAnswer: 'Ich weiß nicht, wann der Kurs beginnt.',
          explanation: 'Der Rahmen ist eine Aussage — am Ende steht ein Punkt.'
        },
        {
          prompt: 'Frag höflich: Warum ist das Amt geschlossen? (mit „Wissen Sie“)',
          correctAnswer: 'Wissen Sie, warum das Amt geschlossen ist?',
          explanation: 'Das W-Wort bleibt, das Verb geht ans Ende.'
        },
        {
          prompt: 'Sag mit „Ich weiß nicht“: Worauf muss ich achten?',
          correctAnswer: 'Ich weiß nicht, worauf ich achten muss.',
          explanation: 'Sache + auf → worauf; das Modalverb steht am Ende.'
        },
        {
          prompt: 'Frag höflich: Mit wem soll ich sprechen? (mit „Können Sie mir sagen“)',
          correctAnswer: 'Können Sie mir sagen, mit wem ich sprechen soll?',
          explanation: 'Person + mit → mit wem (Dativ).'
        },
        {
          prompt: 'Sag mit „Ich möchte fragen“: Welche Unterlagen brauche ich?',
          correctAnswer: 'Ich möchte fragen, welche Unterlagen ich brauche.',
          explanation: '„welche“ bleibt stehen, das Verb geht ans Ende.'
        },
        {
          prompt: 'Frag sehr höflich: Wo ist der Eingang? (mit „Könnten Sie mir bitte sagen“)',
          correctAnswer: 'Könnten Sie mir bitte sagen, wo der Eingang ist?',
          explanation: '„Könnten“ plus „bitte“ ist die höflichste Form.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höflicher Anfang für eine indirekte Frage', back: 'Können Sie mir sagen, …?' },
      { front: 'Verb in der indirekten Frage', back: 'Ganz am Ende.' },
      { front: 'Zwei Teile', back: 'Höflicher Rahmen + Frage als Nebensatz.' },
      { front: 'Direkt oder indirekt?', back: 'Direkt: Verb vorne. Indirekt: Verb hinten.' },
      { front: 'ob', back: 'Nur bei Ja/Nein-Fragen.' },
      { front: 'W-Wort', back: 'Bleibt stehen: wann, wo, warum, wie, welche.' },
      { front: 'Fragezeichen oder Punkt?', back: 'Der Rahmen entscheidet, nicht der Nebensatz.' },
      { front: 'Sache mit Präposition', back: 'wo(r)-Form: worauf, worüber, womit, wofür' },
      { front: 'Wann ein r?', back: 'Nur vor einem Vokal: worauf, worüber — aber womit, wofür.' },
      { front: 'Person mit Präposition', back: 'Präposition + wen/wem: mit wem, für wen, auf wen' },
      { front: 'Noch höflicher', back: 'Könnten Sie mir bitte sagen, …?' },
      { front: 'Komma', back: 'Vor dem Nebensatz steht immer ein Komma.' }
    ],
    relatedTopics: [
      'b1-da-wo-compounds',
      'b1-reported-questions',
      'b1-a2-subordinate-clause-review',
      'b1-konjunktiv-ii-polite'
    ]
  }),
  createB1Topic({
    id: 'b1-double-infinitive-basics',
    category: 'Subordinate Clauses',
    title: 'Der doppelte Infinitiv — die Basis',
    shortDescription: 'Formen wie „habe arbeiten müssen“ und „hat kommen können“ erkennen.',
    whyItMatters: 'Den doppelten Infinitiv hörst und liest du auf B1 überall — bei Modalverben und bei „lassen“.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['a2-modal-verbs-perfekt-intro', 'b1-modal-praeteritum'],
    tags: ['double infinitive', 'modal verbs', 'word order', 'lassen', 'perfekt'],
    lesson: {
      overview: 'Wenn ein Modalverb oder „lassen“ im Perfekt mit einem zweiten Verb steht, kommen am Ende zwei Infinitive.',
      coreRule: 'haben + Hauptverb im Infinitiv + Modalverb im Infinitiv: Ich habe arbeiten müssen.',
      detailedExplanation: [
        'Wenn ein Modalverb und ein Hauptverb zusammenstehen, wird das Modalverb NICHT zum normalen Partizip.',
        'Die zwei Infinitive stehen zusammen am Ende: arbeiten müssen, gehen können, warten müssen.',
        'Die Reihenfolge ist immer gleich: zuerst das Hauptverb, dann das Modalverb.',
        'Also: arbeiten müssen. Nicht: müssen arbeiten.',
        'Achtung: Steht das Modalverb allein, bekommt es doch ein normales Partizip.',
        'Vergleiche: Ich habe arbeiten müssen. — Aber: Das habe ich nicht gewollt.',
        'Ohne zweites Verb heißt es also gewollt, gekonnt, gemusst, gedurft.',
        'Das Hilfsverb ist immer „haben“ — auch bei Verben, die sonst „sein“ nehmen.',
        'Also: Ich habe gehen müssen. Nicht: Ich bin gehen müssen.',
        '„lassen“ funktioniert genauso: Ich habe mein Fahrrad reparieren lassen.',
        'Auch „sehen“ und „hören“ bilden diese Form: Ich habe ihn kommen sehen. Ich habe sie singen hören.',
        'Im Nebensatz passiert etwas Besonderes. Das Hilfsverb steht NICHT am Ende, sondern VOR den zwei Infinitiven.',
        'Also: ..., weil ich lange habe arbeiten müssen. Das ist die einzige große Ausnahme von der Regel „Verb ans Ende“.',
        'Auch im Plusquamperfekt gilt die gleiche Struktur: Ich hatte arbeiten müssen.',
        'Mit „werden“ sieht es ähnlich aus, ist aber kein Perfekt: Ich werde arbeiten müssen.',
        'Zum Sprechen ist das Modalverb im Präteritum oft einfacher: Ich musste arbeiten.',
        'Für die B1-Prüfung reicht meistens das Erkennen. Beim Sprechen darfst du ruhig „musste“ sagen.'
      ],
      structurePatterns: [
        'Ich habe arbeiten müssen.',
        'Wir haben warten müssen.',
        'Sie hat früher gehen können.',
        'Ich habe das Fahrrad reparieren lassen.',
        'Hauptsatz: haben + Hauptverb-Infinitiv + Modalverb-Infinitiv',
        'Modalverb allein: Das habe ich nicht gewollt.',
        'Nebensatz: ..., weil ich habe arbeiten müssen.',
        'Plusquamperfekt: Ich hatte arbeiten müssen.',
        'sehen/hören: Ich habe ihn kommen sehen.'
      ],
      memoryTips: [
        'Zwei Infinitive am Ende sind beim Modalverb im Perfekt ganz normal.',
        'Wenn du unsicher bist, nimm beim Sprechen musste/konnte/wollte + Infinitiv.',
        'Reihenfolge: erst das Hauptverb, dann das Modalverb.',
        'Zweites Verb da? → Infinitiv. Modalverb allein? → Partizip (gewollt, gekonnt).',
        'Das Hilfsverb ist immer „haben“ — nie „sein“.',
        'Im Nebensatz rutscht „habe“ nach vorn, vor die zwei Infinitive.'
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
        },
        {
          mistake: 'Ich habe müssen arbeiten.',
          whyWrong: 'Die Reihenfolge stimmt nicht: erst das Hauptverb, dann das Modalverb.',
          correctForm: 'Ich habe arbeiten müssen.'
        },
        {
          mistake: 'Das habe ich nicht wollen.',
          whyWrong: 'Ohne zweites Verb bekommt das Modalverb ein normales Partizip.',
          correctForm: 'Das habe ich nicht gewollt.'
        },
        {
          mistake: 'Ich habe mein Fahrrad reparieren gelassen.',
          whyWrong: 'Auch „lassen“ bleibt hier Infinitiv.',
          correctForm: 'Ich habe mein Fahrrad reparieren lassen.'
        },
        {
          mistake: '..., weil ich lange arbeiten müssen habe.',
          whyWrong: 'Beim doppelten Infinitiv steht das Hilfsverb VOR den zwei Infinitiven.',
          correctForm: '..., weil ich lange habe arbeiten müssen.'
        },
        {
          mistake: 'Ich habe ihn kommen gesehen.',
          whyWrong: 'Nach „sehen“ und „hören“ steht ebenfalls der doppelte Infinitiv.',
          correctForm: 'Ich habe ihn kommen sehen.'
        }
      ],
      examples: [
        { german: 'Ich habe gestern lange arbeiten müssen.', english: 'Zwei Infinitive am Ende: arbeiten müssen.', breakdown: 'haben + arbeiten + müssen.' },
        { german: 'Wir haben am Bahnhof warten müssen.', english: 'Auch hier: warten müssen.', breakdown: 'haben + warten + müssen.' },
        { german: 'Sie hat früher nach Hause gehen können.', english: 'Das Modalverb bleibt Infinitiv: können.', breakdown: 'haben + gehen + können.' },
        { german: 'Ich habe mein Fahrrad reparieren lassen.', english: '„lassen“ bildet die gleiche Struktur.', breakdown: 'haben + reparieren + lassen.' },
        { german: 'Er hat den Termin absagen wollen.', english: 'absagen wollen — zwei Infinitive am Ende.', breakdown: 'haben + absagen + wollen.' },
        { german: 'Wir mussten am Bahnhof warten.', english: 'Die einfachere Variante: Modalverb im Präteritum.', breakdown: 'mussten + Infinitiv.' },
        { german: 'Das habe ich nicht gewollt.', english: 'Ohne zweites Verb steht das normale Partizip.', breakdown: 'wollen → gewollt.' },
        { german: 'Früher habe ich das nicht gekonnt.', english: 'Auch „können“ allein bekommt ein Partizip.', breakdown: 'können → gekonnt.' },
        { german: 'Ich habe gestern zum Arzt gehen müssen.', english: 'gehen nimmt sonst „sein“ — hier aber immer „haben“.', breakdown: 'haben + gehen + müssen.' },
        { german: 'Wir haben die Wohnung streichen lassen.', english: 'Jemand anders hat gestrichen; wir haben es machen lassen.', breakdown: 'haben + streichen + lassen.' },
        { german: 'Ich habe ihn schon kommen sehen.', english: 'Nach „sehen“ steht der doppelte Infinitiv.', breakdown: 'haben + kommen + sehen.' },
        { german: 'Wir haben sie im Garten singen hören.', english: 'Auch „hören“ bildet diese Form.', breakdown: 'haben + singen + hören.' },
        { german: 'Ich konnte nicht kommen, weil ich habe arbeiten müssen.', english: 'Im Nebensatz steht „habe“ vor den zwei Infinitiven.', breakdown: 'weil + habe + arbeiten + müssen.' },
        { german: 'Er sagte, dass er den Termin habe absagen müssen.', english: 'Auch im dass-Satz steht das Hilfsverb vorn.', breakdown: 'dass + habe + absagen + müssen.' },
        { german: 'Ich hatte den ganzen Tag warten müssen.', english: 'Im Plusquamperfekt bleibt die Struktur gleich.', breakdown: 'hatte + warten + müssen.' },
        { german: 'Nächste Woche werde ich länger arbeiten müssen.', english: 'Mit „werden“ ist es Zukunft, kein Perfekt.', breakdown: 'werde + arbeiten + müssen.' },
        { german: 'Sie hat den Antrag noch einmal ausfüllen müssen.', english: 'Ein trennbares Verb bleibt am Ende zusammen.', breakdown: 'haben + ausfüllen + müssen.' },
        { german: 'Ich musste gestern lange arbeiten.', english: 'Beim Sprechen ist diese Form die normale Wahl.', breakdown: 'Präteritum statt doppeltem Infinitiv.' }
      ],
      comparisons: [
        {
          concept: 'Erkennen oder benutzen?',
          explanation: 'Erkenne den doppelten Infinitiv beim Lesen und Hören. Wenn du selbst sprichst, nimm ruhig das Modalverb im Präteritum.'
        },
        {
          concept: 'Infinitiv oder Partizip?',
          explanation: 'Steht ein zweites Verb dabei, bleibt das Modalverb Infinitiv: Ich habe arbeiten müssen. Steht es allein, kommt das Partizip: Das habe ich nicht gewollt.'
        },
        {
          concept: 'haben oder sein?',
          explanation: 'Immer haben. Auch bei gehen, fahren oder kommen: Ich habe gehen müssen — nie „Ich bin gehen müssen“.'
        },
        {
          concept: 'Hauptsatz oder Nebensatz?',
          explanation: 'Im Hauptsatz steht haben auf Position 2 und die Infinitive am Ende. Im Nebensatz rutscht haben vor die zwei Infinitive: …, weil ich habe arbeiten müssen.'
        }
      ],
      quickSummary: [
        'Doppelter Infinitiv = zwei Infinitive am Ende.',
        'Typisch beim Modalverb im Perfekt und bei „lassen“.',
        'Das Hilfsverb ist immer „haben“.',
        'Beim Sprechen ist das Präteritum oft einfacher.',
        'Reihenfolge: erst das Hauptverb, dann das Modalverb.',
        'Modalverb allein → normales Partizip: gewollt, gekonnt, gemusst.',
        'Auch sehen, hören und lassen bilden diese Form.',
        'Im Nebensatz steht das Hilfsverb vor den zwei Infinitiven.',
        'Im Plusquamperfekt gilt die gleiche Struktur.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Hilfsverb steht beim doppelten Infinitiv?',
          answer: 'haben',
          explanation: 'Beispiel: Ich habe arbeiten müssen.'
        },
        {
          question: 'Welche Reihenfolge haben die zwei Infinitive?',
          answer: 'Erst das Hauptverb, dann das Modalverb.',
          explanation: 'arbeiten müssen — nicht müssen arbeiten.'
        },
        {
          question: 'Wann bekommt ein Modalverb doch ein Partizip?',
          answer: 'Wenn es allein steht, ohne zweites Verb.',
          explanation: 'Das habe ich nicht gewollt.'
        },
        {
          question: 'Wie heißen die Partizipien von wollen, können und müssen?',
          answer: 'gewollt, gekonnt, gemusst',
          explanation: 'Diese Formen brauchst du nur ohne zweites Verb.'
        },
        {
          question: 'Heißt es „Ich bin gehen müssen“ oder „Ich habe gehen müssen“?',
          answer: 'Ich habe gehen müssen.',
          explanation: 'Das Hilfsverb ist immer „haben“, auch bei Bewegungsverben.'
        },
        {
          question: 'Welche Verben bilden außer den Modalverben diese Form?',
          answer: 'lassen, sehen und hören.',
          explanation: 'Ich habe ihn kommen sehen.'
        },
        {
          question: 'Wo steht das Hilfsverb im Nebensatz?',
          answer: 'Vor den zwei Infinitiven.',
          explanation: '..., weil ich habe arbeiten müssen.'
        },
        {
          question: 'Warum ist der Nebensatz hier eine Ausnahme?',
          answer: 'Sonst steht das Verb im Nebensatz immer am Ende.',
          explanation: 'Beim doppelten Infinitiv rutscht es nach vorn.'
        },
        {
          question: 'Wie sieht die Struktur im Plusquamperfekt aus?',
          answer: 'Genauso, nur mit „hatte“.',
          explanation: 'Ich hatte den ganzen Tag warten müssen.'
        },
        {
          question: 'Was ist die einfachere Variante beim Sprechen?',
          answer: 'Das Modalverb im Präteritum.',
          explanation: 'Ich musste arbeiten.'
        },
        {
          question: 'Was passiert mit einem trennbaren Verb?',
          answer: 'Es bleibt am Ende ein Wort.',
          explanation: 'Sie hat den Antrag ausfüllen müssen.'
        },
        {
          question: 'Ist „Ich werde arbeiten müssen“ ein Perfekt?',
          answer: 'Nein, das ist Zukunft mit „werden“.',
          explanation: 'Die Form sieht nur ähnlich aus.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich habe lange warten ___.',
          answer: 'müssen',
          explanation: 'Doppelter Infinitiv: warten müssen.'
        },
        {
          sentence: 'Ich ___ gestern lange arbeiten müssen. (Hilfsverb)',
          answer: 'habe',
          explanation: 'Beim doppelten Infinitiv steht immer „haben“.'
        },
        {
          sentence: 'Ich ___ gestern zum Arzt gehen müssen. (Hilfsverb)',
          answer: 'habe',
          explanation: 'Auch bei „gehen“ steht hier „haben“, nicht „sein“.'
        },
        {
          sentence: 'Sie hat früher nach Hause gehen ___. (können)',
          answer: 'können',
          explanation: 'Das Modalverb bleibt Infinitiv.'
        },
        {
          sentence: 'Ich habe mein Fahrrad reparieren ___. (lassen)',
          answer: 'lassen',
          explanation: '„lassen“ bleibt hier ebenfalls Infinitiv.'
        },
        {
          sentence: 'Das habe ich nicht ___. (wollen, ohne zweites Verb)',
          answer: 'gewollt',
          explanation: 'Ohne zweites Verb steht das normale Partizip.'
        },
        {
          sentence: 'Früher habe ich das nicht ___. (können, ohne zweites Verb)',
          answer: 'gekonnt',
          explanation: 'Auch „können“ allein bekommt ein Partizip.'
        },
        {
          sentence: 'Ich habe ihn schon kommen ___. (sehen)',
          answer: 'sehen',
          explanation: 'Nach „sehen“ steht der doppelte Infinitiv.'
        },
        {
          sentence: 'Wir haben sie im Garten singen ___. (hören)',
          answer: 'hören',
          explanation: 'Auch „hören“ bildet diese Form.'
        },
        {
          sentence: 'Ich konnte nicht kommen, weil ich ___ arbeiten müssen. (Hilfsverb im Nebensatz)',
          answer: 'habe',
          explanation: 'Im Nebensatz steht das Hilfsverb vor den zwei Infinitiven.'
        },
        {
          sentence: 'Ich ___ den ganzen Tag warten müssen. (Plusquamperfekt)',
          answer: 'hatte',
          explanation: 'Im Plusquamperfekt bleibt die Struktur gleich.'
        },
        {
          sentence: 'Er hat den Termin absagen ___. (wollen)',
          answer: 'wollen',
          explanation: 'Mit zweitem Verb bleibt das Modalverb Infinitiv.'
        },
        {
          sentence: 'Sie hat den Antrag noch einmal ausfüllen ___. (müssen)',
          answer: 'müssen',
          explanation: 'Das trennbare Verb bleibt am Ende zusammen.'
        },
        {
          sentence: 'Wir haben die Wohnung streichen ___. (lassen)',
          answer: 'lassen',
          explanation: 'Jemand anders hat gestrichen — wir haben es machen lassen.'
        }
      ],
      multipleChoice: [
        {
          question: 'In welchem Satz steht ein doppelter Infinitiv?',
          options: ['Ich musste warten.', 'Ich habe warten müssen.', 'Ich habe gewartet.'],
          correctIndex: 1,
          explanation: '„warten müssen“ sind zwei Infinitive.'
        },
        {
          question: 'Welche Reihenfolge ist richtig?',
          options: ['Ich habe müssen arbeiten.', 'Ich habe arbeiten müssen.', 'Ich habe gearbeitet müssen.'],
          correctIndex: 1,
          explanation: 'Erst das Hauptverb, dann das Modalverb.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Ich habe arbeiten gemusst.', 'Ich habe arbeiten müssen.', 'Ich bin arbeiten müssen.'],
          correctIndex: 1,
          explanation: 'Mit zweitem Verb bleibt das Modalverb Infinitiv, und das Hilfsverb ist „haben“.'
        },
        {
          question: 'Welches Hilfsverb passt? Ich ___ gestern zum Arzt gehen müssen.',
          options: ['bin', 'habe', 'war'],
          correctIndex: 1,
          explanation: 'Beim doppelten Infinitiv steht immer „haben“.'
        },
        {
          question: 'Das Modalverb steht allein. Welcher Satz ist richtig?',
          options: ['Das habe ich nicht wollen.', 'Das habe ich nicht gewollt.', 'Das bin ich nicht gewollt.'],
          correctIndex: 1,
          explanation: 'Ohne zweites Verb bekommt das Modalverb ein Partizip.'
        },
        {
          question: 'Welcher Satz mit „lassen“ ist richtig?',
          options: [
            'Ich habe mein Fahrrad reparieren gelassen.',
            'Ich habe mein Fahrrad reparieren lassen.',
            'Ich bin mein Fahrrad reparieren lassen.'
          ],
          correctIndex: 1,
          explanation: 'Auch „lassen“ bleibt Infinitiv.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil ich lange arbeiten müssen habe.',
            '..., weil ich lange habe arbeiten müssen.',
            '..., weil ich lange arbeiten habe müssen.'
          ],
          correctIndex: 1,
          explanation: 'Das Hilfsverb steht vor den zwei Infinitiven.'
        },
        {
          question: 'Welcher Satz mit „sehen“ ist richtig?',
          options: ['Ich habe ihn kommen gesehen.', 'Ich habe ihn kommen sehen.', 'Ich bin ihn kommen sehen.'],
          correctIndex: 1,
          explanation: 'Nach „sehen“ steht ebenfalls der doppelte Infinitiv.'
        },
        {
          question: 'Welche Verben bilden außer den Modalverben diese Form?',
          options: ['gehen und fahren', 'lassen, sehen und hören', 'haben und sein'],
          correctIndex: 1,
          explanation: 'Ich habe sie singen hören.'
        },
        {
          question: 'Welcher Satz steht im Plusquamperfekt?',
          options: [
            'Ich habe warten müssen.',
            'Ich hatte warten müssen.',
            'Ich werde warten müssen.'
          ],
          correctIndex: 1,
          explanation: 'hatte + zwei Infinitive.'
        },
        {
          question: 'Was ist beim Sprechen die einfachere Variante?',
          options: ['Ich habe arbeiten müssen.', 'Ich musste arbeiten.', 'Ich bin arbeiten gemusst.'],
          correctIndex: 1,
          explanation: 'Das Präteritum ist kürzer und sehr üblich.'
        },
        {
          question: 'Wo steht das Hilfsverb im Hauptsatz?',
          options: ['am Ende', 'auf Position 2', 'zwischen den Infinitiven'],
          correctIndex: 1,
          explanation: 'Die zwei Infinitive stehen am Satzende.'
        },
        {
          question: 'Welcher Satz ist Zukunft, kein Perfekt?',
          options: [
            'Ich habe arbeiten müssen.',
            'Ich werde arbeiten müssen.',
            'Ich hatte arbeiten müssen.'
          ],
          correctIndex: 1,
          explanation: 'Mit „werden“ spricht man über die Zukunft.'
        },
        {
          question: 'Welcher Satz mit einem trennbaren Verb ist richtig?',
          options: [
            'Sie hat den Antrag aus füllen müssen.',
            'Sie hat den Antrag ausfüllen müssen.',
            'Sie hat den Antrag ausgefüllt müssen.'
          ],
          correctIndex: 1,
          explanation: 'Der Infinitiv bleibt am Ende ein Wort.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Jemand hat dein Handy repariert. (mit „lassen“, im Perfekt)',
          correctAnswer: 'Ich habe mein Handy reparieren lassen.',
          explanation: '„lassen“ bildet den doppelten Infinitiv: reparieren lassen.'
        },
        {
          prompt: 'Sag im Perfekt mit doppeltem Infinitiv: Du musstest gestern lange arbeiten.',
          correctAnswer: 'Ich habe gestern lange arbeiten müssen.',
          explanation: 'haben + arbeiten + müssen.'
        },
        {
          prompt: 'Sag im Perfekt mit doppeltem Infinitiv: Ihr musstet am Bahnhof warten.',
          correctAnswer: 'Wir haben am Bahnhof warten müssen.',
          explanation: 'Die zwei Infinitive stehen am Ende.'
        },
        {
          prompt: 'Sag im Perfekt: Du musstest zum Arzt gehen.',
          correctAnswer: 'Ich habe zum Arzt gehen müssen.',
          explanation: 'Auch bei „gehen“ steht hier „haben“.'
        },
        {
          prompt: 'Sag im Perfekt ohne zweites Verb: Du wolltest das nicht.',
          correctAnswer: 'Das habe ich nicht gewollt.',
          explanation: 'Ohne zweites Verb steht das Partizip „gewollt“.'
        },
        {
          prompt: 'Sag mit „sehen“ im Perfekt: Du hast ihn kommen sehen.',
          correctAnswer: 'Ich habe ihn kommen sehen.',
          explanation: 'Nach „sehen“ steht der doppelte Infinitiv.'
        },
        {
          prompt: 'Bau den Nebensatz mit „weil“: ich / arbeiten müssen (Perfekt).',
          correctAnswer: 'weil ich habe arbeiten müssen',
          explanation: 'Im Nebensatz steht das Hilfsverb vor den zwei Infinitiven.'
        },
        {
          prompt: 'Sag im Plusquamperfekt: Du musstest den ganzen Tag warten.',
          correctAnswer: 'Ich hatte den ganzen Tag warten müssen.',
          explanation: 'hatte + warten + müssen.'
        },
        {
          prompt: 'Sag einfacher im Präteritum: Ich habe gestern arbeiten müssen.',
          correctAnswer: 'Ich musste gestern arbeiten.',
          explanation: 'Beim Sprechen ist das Präteritum die normale Wahl.'
        }
      ]
    },
    reviewCards: [
      { front: 'Modalverb im Perfekt', back: 'haben + Infinitiv + Modalverb im Infinitiv' },
      { front: 'Die einfachere Variante', back: 'Ich musste arbeiten.' },
      { front: 'Reihenfolge', back: 'Erst das Hauptverb, dann das Modalverb: arbeiten müssen.' },
      { front: 'Infinitiv oder Partizip?', back: 'Zweites Verb da → Infinitiv. Modalverb allein → gewollt, gekonnt, gemusst.' },
      { front: 'Hilfsverb', back: 'Immer haben — auch bei gehen, fahren, kommen.' },
      { front: 'Auch mit lassen', back: 'Ich habe mein Fahrrad reparieren lassen.' },
      { front: 'Auch mit sehen und hören', back: 'Ich habe ihn kommen sehen. Ich habe sie singen hören.' },
      { front: 'Nebensatz — die Ausnahme', back: '..., weil ich habe arbeiten müssen. — Hilfsverb VOR den Infinitiven.' },
      { front: 'Plusquamperfekt', back: 'Ich hatte warten müssen.' },
      { front: 'Trennbares Verb', back: 'Sie hat den Antrag ausfüllen müssen. — am Ende ein Wort.' },
      { front: 'Nicht verwechseln', back: 'Ich werde arbeiten müssen = Zukunft, kein Perfekt.' },
      { front: 'Für die Prüfung', back: 'Erkennen reicht. Beim Sprechen sag „musste“.' }
    ],
    relatedTopics: [
      'b1-lassen-brauchen-patterns',
      'b1-subordinate-modal-perfect-order',
      'b1-modal-praeteritum',
      'b1-a2-past-tense-bridge'
    ]
  }),
  createB1Topic({
    id: 'b1-konjunktiv-ii-polite',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II für höfliche Bitten',
    shortDescription: 'Mit könnte, würde, hätte und wäre klingst du höflich und respektvoll.',
    whyItMatters: 'Du brauchst das auf dem Amt, in der Bank, beim Arzt, beim Kundenservice und in formellen E-Mails.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['a2-polite-requests-invitations-excuses'],
    tags: ['konjunktiv ii', 'politeness', 'requests', 'formell', 'würde'],
    lesson: {
      overview: 'Der Konjunktiv II macht eine Bitte weicher und weniger direkt als das Präsens.',
      coreRule: 'Nimm könnten, würden, hätten und wären für höfliche Bitten und vorsichtige Fragen.',
      detailedExplanation: [
        '„Könnten Sie …?“ ist die sicherste höfliche Bitte in formellen Situationen.',
        '„Würden Sie …?“ ist ebenfalls höflich; danach steht ein Infinitiv am Ende.',
        '„Hätten Sie …?“ passt bei Terminen, Zeit und Möglichkeiten.',
        '„Wären Sie so freundlich, …?“ ist besonders formell und sehr höflich.',
        'Der Konjunktiv II schafft Abstand — genau das brauchst du bei fremden Menschen und bei Behörden.',
        'Für den Alltag brauchst du nur vier Formen: könnte, würde, hätte und wäre.',
        'Diese vier decken fast jede höfliche Situation ab. Mehr musst du auf B1 nicht können.',
        'Die Formen kommen vom Präteritum plus Umlaut: konnte → könnte, hatte → hätte, war → wäre.',
        'Bei „werden“ heißt es wurde → würde. Diese Form brauchst du besonders oft.',
        'Die Endungen sind bei allen gleich: -e, -est, -e, -en, -et, -en.',
        'Also: ich könnte, du könntest, er könnte, wir könnten, ihr könntet, sie könnten.',
        'Achtung: Ohne Umlaut ist es Vergangenheit. Ich konnte = Vergangenheit. Ich könnte = höflich.',
        'Das ist der häufigste Fehler in diesem Thema. Der Umlaut ist das ganze Signal.',
        'Nach „würde“ steht immer ein Infinitiv am Ende: Würden Sie mir bitte helfen?',
        'Bei haben, sein und den Modalverben nimmt man NICHT „würde“. Man sagt hätte, wäre, könnte.',
        'Also nicht: Ich würde gern einen Termin haben. Besser: Ich hätte gern einen Termin.',
        'Mit „bitte“ wird jede Bitte noch freundlicher. Es steht meistens nach dem Subjekt oder nach dem Objekt.',
        '„Ich hätte gern …“ ist die normale Bestellung im Café, im Geschäft und am Schalter.',
        'Für die Du-Form gilt das Gleiche, nur mit anderen Endungen: Könntest du mich zurückrufen?'
      ],
      structurePatterns: [
        'Könnten Sie mir bitte helfen?',
        'Würden Sie das bitte unterschreiben?',
        'Hätten Sie morgen einen Termin frei?',
        'Wären Sie so freundlich, mir zu antworten?',
        'Ich hätte gern + Nomen im Akkusativ',
        'würde + Infinitiv am Ende',
        'Endungen: -e, -est, -e, -en, -et, -en',
        'Präteritum + Umlaut: konnte → könnte, hatte → hätte, war → wäre, wurde → würde'
      ],
      memoryTips: [
        '„Könnten Sie …?“ funktioniert fast immer.',
        'Für Termine und Zeit: „Hätten Sie …?“',
        'Vier Formen reichen: könnte, würde, hätte, wäre.',
        'Der Umlaut ist das Signal: konnte = Vergangenheit, könnte = höflich.',
        'Bei haben, sein und Modalverben kein „würde“ benutzen.',
        'Nach „würde“ steht der Infinitiv ganz am Ende.'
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
        },
        {
          mistake: 'Konnten Sie mir bitte helfen?',
          whyWrong: 'Ohne Umlaut ist es Vergangenheit. Die höfliche Form braucht den Umlaut.',
          correctForm: 'Könnten Sie mir bitte helfen?'
        },
        {
          mistake: 'Ich würde gern einen Termin haben.',
          whyWrong: 'Bei „haben“ nimmt man nicht „würde“, sondern direkt „hätte“.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: 'Ich würde froh sein, wenn Sie antworten.',
          whyWrong: 'Auch bei „sein“ nimmt man die eigene Form „wäre“.',
          correctForm: 'Ich wäre froh, wenn Sie antworten.'
        },
        {
          mistake: 'Würden Sie mir bitte helfen können?',
          whyWrong: 'Ein Modalverb braucht kein „würde“. „Könnten Sie“ reicht.',
          correctForm: 'Könnten Sie mir bitte helfen?'
        },
        {
          mistake: 'Ich hätte gern einen Termin bitte haben.',
          whyWrong: 'Nach „hätte gern“ folgt nur ein Nomen, kein zweites Verb.',
          correctForm: 'Ich hätte gern einen Termin.'
        },
        {
          mistake: 'Könnten du mir helfen?',
          whyWrong: 'Bei „du“ heißt die Form „könntest“.',
          correctForm: 'Könntest du mir helfen?'
        }
      ],
      examples: [
        { german: 'Könnten Sie mir bitte helfen?', english: 'Die höflichste Standardbitte.', breakdown: 'Konjunktiv II von können: könnten.' },
        { german: 'Würden Sie das Formular bitte unterschreiben?', english: 'Nach „würden“ steht der Infinitiv am Ende.', breakdown: 'würden + Infinitiv.' },
        { german: 'Hätten Sie morgen einen freien Termin?', english: 'So fragst du höflich nach einer Möglichkeit.', breakdown: 'Konjunktiv II von haben: hätten.' },
        { german: 'Wären Sie so freundlich, mir die Datei zu schicken?', english: 'Sehr formell und sehr höflich.', breakdown: 'Konjunktiv II von sein: wären.' },
        { german: 'Ich hätte gern eine Kopie der Rechnung.', english: '„Ich hätte gern …“ ist die freundliche Bitte um eine Sache.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Könntest du mich später zurückrufen?', english: 'Die gleiche Form, aber mit „du“.', breakdown: 'könntest = du-Form.' },
        { german: 'Ich konnte gestern leider nicht kommen.', english: 'Ohne Umlaut: das ist die Vergangenheit, keine Bitte.', breakdown: 'konnte = Präteritum.' },
        { german: 'Könnten wir den Termin vielleicht verschieben?', english: '„vielleicht“ macht die Bitte noch vorsichtiger.', breakdown: 'könnten + Infinitiv am Ende.' },
        { german: 'Würden Sie mir bitte die Nummer geben?', english: 'würden + Infinitiv „geben“ am Satzende.', breakdown: 'würden … geben.' },
        { german: 'Hätten Sie kurz Zeit für eine Frage?', english: 'So fragst du höflich nach Zeit.', breakdown: 'hätten + Nomen.' },
        { german: 'Ich wäre Ihnen sehr dankbar für eine schnelle Antwort.', english: 'Ein typischer Schlusssatz in einer formellen E-Mail.', breakdown: 'wäre + Adjektiv.' },
        { german: 'Ich hätte gern einen Kaffee, bitte.', english: 'Die normale Bestellung im Café.', breakdown: 'hätte gern + Akkusativ.' },
        { german: 'Dürfte ich Sie kurz etwas fragen?', english: 'Auch „dürfte“ ist eine sehr höfliche Form.', breakdown: 'dürfen → dürfte.' },
        { german: 'Könnten Sie das bitte noch einmal wiederholen?', english: 'Sehr nützlich, wenn du etwas nicht verstanden hast.', breakdown: 'könnten + Infinitiv am Ende.' },
        { german: 'Würdest du mir kurz helfen?', english: 'Die Du-Form von „würden“.', breakdown: 'würdest = du-Form.' },
        { german: 'Wir hätten noch eine Frage zum Vertrag.', english: 'Höflicher als „Wir haben noch eine Frage“.', breakdown: 'hätten = wir-Form.' },
        { german: 'Es wäre schön, wenn Sie bis Freitag antworten könnten.', english: 'Zwei Konjunktiv-II-Formen in einem Satz.', breakdown: 'wäre + könnten am Ende.' },
        { german: 'Ich möchte gern einen Termin vereinbaren.', english: '„möchte“ ist ebenfalls höflich und sehr häufig.', breakdown: 'möchte + Infinitiv am Ende.' }
      ],
      comparisons: [
        {
          concept: '„kann“ oder „könnte“?',
          explanation: '„kann“ ist direkt. „könnte“ ist weicher und höflicher.'
        },
        {
          concept: 'konnte oder könnte?',
          explanation: 'Der Umlaut entscheidet. Ich konnte nicht kommen = Vergangenheit. Könnten Sie mir helfen? = höfliche Bitte.'
        },
        {
          concept: 'würde oder eigene Form?',
          explanation: 'Bei den meisten Verben nimmt man würde + Infinitiv. Aber haben, sein und die Modalverben haben eigene Formen: hätte, wäre, könnte, dürfte.'
        },
        {
          concept: 'Wie höflich?',
          explanation: 'Direkt: Helfen Sie mir. Höflich: Können Sie mir helfen? Sehr höflich: Könnten Sie mir bitte helfen? Am höflichsten: Wären Sie so freundlich, mir zu helfen?'
        }
      ],
      quickSummary: [
        'Der Konjunktiv II macht die Bitte weicher.',
        '„Könnten Sie …?“ passt fast immer.',
        'Nach „würde“ steht der Infinitiv am Ende.',
        '„Ich hätte gern …“ ist die höfliche Art zu sagen, was du willst.',
        'Vier Formen reichen: könnte, würde, hätte, wäre.',
        'Präteritum + Umlaut: konnte → könnte, hatte → hätte, war → wäre.',
        'Ohne Umlaut ist es Vergangenheit.',
        'Bei haben, sein und Modalverben kein „würde“.',
        'Endungen: -e, -est, -e, -en, -et, -en.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was ist höflicher: „Können Sie“ oder „Könnten Sie“?',
          answer: 'Könnten Sie',
          explanation: 'Der Konjunktiv II klingt weicher.'
        },
        {
          question: 'Welche vier Formen brauchst du auf B1 vor allem?',
          answer: 'könnte, würde, hätte und wäre.',
          explanation: 'Damit deckst du fast jede höfliche Situation ab.'
        },
        {
          question: 'Wie bildet man diese Formen?',
          answer: 'Präteritum plus Umlaut.',
          explanation: 'konnte → könnte, hatte → hätte, war → wäre, wurde → würde.'
        },
        {
          question: 'Was ist der Unterschied zwischen „konnte“ und „könnte“?',
          answer: 'konnte ist Vergangenheit, könnte ist höflich.',
          explanation: 'Der Umlaut ist das ganze Signal.'
        },
        {
          question: 'Wie lauten die Endungen im Konjunktiv II?',
          answer: '-e, -est, -e, -en, -et, -en',
          explanation: 'ich könnte, du könntest, er könnte, wir könnten.'
        },
        {
          question: 'Was steht nach „würde“?',
          answer: 'Ein Infinitiv am Satzende.',
          explanation: 'Würden Sie mir bitte helfen?'
        },
        {
          question: 'Bei welchen Verben nimmt man kein „würde“?',
          answer: 'Bei haben, sein und den Modalverben.',
          explanation: 'Dort sagt man hätte, wäre, könnte, dürfte.'
        },
        {
          question: 'Wie bestellst du höflich im Café?',
          answer: 'Ich hätte gern einen Kaffee.',
          explanation: 'Nach „hätte gern“ folgt ein Nomen im Akkusativ.'
        },
        {
          question: 'Wie heißt „können“ im Konjunktiv II bei „du“?',
          answer: 'könntest',
          explanation: 'Könntest du mich später zurückrufen?'
        },
        {
          question: 'Welche Form von „dürfen“ ist besonders höflich?',
          answer: 'dürfte',
          explanation: 'Dürfte ich Sie kurz etwas fragen?'
        },
        {
          question: 'Wie fragst du höflich nach Zeit?',
          answer: 'Hätten Sie kurz Zeit?',
          explanation: '„Hätten Sie …?“ passt für Zeit, Termine und Möglichkeiten.'
        },
        {
          question: 'Welcher Satz passt gut ans Ende einer formellen E-Mail?',
          answer: 'Ich wäre Ihnen für eine schnelle Antwort dankbar.',
          explanation: '„wäre“ klingt freundlich und formell.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: '___ Sie mir bitte helfen? (können, Konjunktiv II)',
          answer: 'Könnten',
          explanation: '„Könnten Sie“ ist die höfliche Form.'
        },
        {
          sentence: '___ Sie das Formular bitte unterschreiben? (werden, Konjunktiv II)',
          answer: 'Würden',
          explanation: 'Nach „Würden Sie“ steht der Infinitiv am Ende.'
        },
        {
          sentence: '___ Sie morgen einen freien Termin? (haben, Konjunktiv II)',
          answer: 'Hätten',
          explanation: 'So fragst du höflich nach einer Möglichkeit.'
        },
        {
          sentence: '___ Sie so freundlich, mir die Datei zu schicken? (sein, Konjunktiv II)',
          answer: 'Wären',
          explanation: 'Sehr formell und sehr höflich.'
        },
        {
          sentence: 'Ich ___ gern eine Kopie der Rechnung. (haben, Konjunktiv II)',
          answer: 'hätte',
          explanation: '„Ich hätte gern …“ ist die freundliche Bitte um eine Sache.'
        },
        {
          sentence: '___ du mich später zurückrufen? (können, Konjunktiv II, du)',
          answer: 'Könntest',
          explanation: 'Bei „du“ endet die Form auf -est.'
        },
        {
          sentence: 'Ich ___ Ihnen für eine schnelle Antwort dankbar. (sein, Konjunktiv II)',
          answer: 'wäre',
          explanation: 'Ein typischer Schlusssatz in einer formellen E-Mail.'
        },
        {
          sentence: '___ ich Sie kurz etwas fragen? (dürfen, Konjunktiv II)',
          answer: 'Dürfte',
          explanation: '„Dürfte ich …?“ ist besonders höflich.'
        },
        {
          sentence: '___ du mir kurz helfen? (werden, Konjunktiv II, du)',
          answer: 'Würdest',
          explanation: 'Die Du-Form von „würden“.'
        },
        {
          sentence: 'Wir ___ noch eine Frage zum Vertrag. (haben, Konjunktiv II)',
          answer: 'hätten',
          explanation: 'Höflicher als „Wir haben noch eine Frage“.'
        },
        {
          sentence: 'Es ___ schön, wenn Sie bis Freitag antworten könnten. (sein, Konjunktiv II)',
          answer: 'wäre',
          explanation: '„Es wäre schön, wenn …“ ist eine sehr weiche Bitte.'
        },
        {
          sentence: 'Ich ___ gestern leider nicht kommen. (können, Vergangenheit)',
          answer: 'konnte',
          explanation: 'Ohne Umlaut: hier geht es um die Vergangenheit.'
        },
        {
          sentence: '___ wir den Termin vielleicht verschieben? (können, Konjunktiv II)',
          answer: 'Könnten',
          explanation: '„vielleicht“ macht die Bitte noch vorsichtiger.'
        },
        {
          sentence: 'Ich ___ gern einen Termin vereinbaren. (mögen, höflich)',
          answer: 'möchte',
          explanation: '„möchte“ ist ebenfalls höflich und sehr häufig.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist am höflichsten?',
          options: ['Geben Sie mir den Termin.', 'Ich will einen Termin.', 'Hätten Sie einen Termin frei?'],
          correctIndex: 2,
          explanation: '„Hätten Sie …?“ ist eine höfliche Frage nach einer Möglichkeit.'
        },
        {
          question: 'Welche Form ist die höfliche Bitte?',
          options: ['Konnten Sie mir helfen?', 'Könnten Sie mir helfen?', 'Konntest Sie mir helfen?'],
          correctIndex: 1,
          explanation: 'Der Umlaut macht aus der Vergangenheit die höfliche Form.'
        },
        {
          question: 'Wie bildet man den Konjunktiv II von „haben“?',
          options: ['habte', 'hätte', 'hatte'],
          correctIndex: 1,
          explanation: 'Präteritum „hatte“ plus Umlaut → hätte.'
        },
        {
          question: 'Welcher Satz ist besser?',
          options: [
            'Ich würde gern einen Termin haben.',
            'Ich hätte gern einen Termin.',
            'Ich will gern einen Termin haben.'
          ],
          correctIndex: 1,
          explanation: 'Bei „haben“ nimmt man die eigene Form „hätte“, kein „würde“.'
        },
        {
          question: 'Was steht nach „würden“?',
          options: ['ein Partizip', 'ein Infinitiv am Ende', 'ein konjugiertes Verb'],
          correctIndex: 1,
          explanation: 'Würden Sie das bitte unterschreiben?'
        },
        {
          question: 'Bei welchen Verben nimmt man kein „würde“?',
          options: [
            'bei allen Verben',
            'bei haben, sein und den Modalverben',
            'nur bei trennbaren Verben'
          ],
          correctIndex: 1,
          explanation: 'Dort gibt es eigene Formen: hätte, wäre, könnte.'
        },
        {
          question: 'Welche Form passt für „du“?',
          options: ['Könnten du mir helfen?', 'Könntest du mir helfen?', 'Könnte du mir helfen?'],
          correctIndex: 1,
          explanation: 'Bei „du“ endet die Form auf -est.'
        },
        {
          question: 'Was bedeutet „Ich konnte nicht kommen“?',
          options: ['eine höfliche Bitte', 'die Vergangenheit', 'eine Frage'],
          correctIndex: 1,
          explanation: 'Ohne Umlaut ist es Präteritum.'
        },
        {
          question: 'Wie bestellst du höflich im Café?',
          options: ['Ich will einen Kaffee.', 'Ich hätte gern einen Kaffee.', 'Geben Sie mir Kaffee.'],
          correctIndex: 1,
          explanation: '„Ich hätte gern …“ ist die normale höfliche Bestellung.'
        },
        {
          question: 'Welche Form von „dürfen“ ist der Konjunktiv II?',
          options: ['durfte', 'dürfte', 'gedurft'],
          correctIndex: 1,
          explanation: 'Dürfte ich Sie kurz etwas fragen?'
        },
        {
          question: 'Welche Bitte um Hilfe ist am höflichsten?',
          options: [
            'Helfen Sie mir.',
            'Können Sie mir helfen?',
            'Wären Sie so freundlich, mir zu helfen?'
          ],
          correctIndex: 2,
          explanation: '„Wären Sie so freundlich …?“ ist die formellste Variante.'
        },
        {
          question: 'Wie lauten die Endungen im Konjunktiv II?',
          options: ['-e, -st, -t, -en, -t, -en', '-e, -est, -e, -en, -et, -en', '-te, -test, -te, -ten'],
          correctIndex: 1,
          explanation: 'ich könnte, du könntest, er könnte, wir könnten.'
        },
        {
          question: 'Welcher Satz passt ans Ende einer formellen E-Mail?',
          options: [
            'Antworten Sie schnell.',
            'Ich wäre Ihnen für eine schnelle Antwort dankbar.',
            'Ich will eine schnelle Antwort.'
          ],
          correctIndex: 1,
          explanation: '„wäre“ klingt freundlich und formell.'
        },
        {
          question: 'Welche Form von „werden“ ist der Konjunktiv II?',
          options: ['wurde', 'würde', 'geworden'],
          correctIndex: 1,
          explanation: 'wurde + Umlaut → würde.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bitte höflich: Die Person soll dir die Datei schicken. (mit „würden Sie“)',
          correctAnswer: 'Würden Sie mir bitte die Datei schicken?',
          explanation: 'Nach „Würden Sie“ steht der Infinitiv am Ende.'
        },
        {
          prompt: 'Bitte höflich um Hilfe. (mit „könnten Sie“)',
          correctAnswer: 'Könnten Sie mir bitte helfen?',
          explanation: 'Die sicherste höfliche Standardbitte.'
        },
        {
          prompt: 'Frag höflich nach einem Termin. (mit „hätten Sie“)',
          correctAnswer: 'Hätten Sie morgen einen freien Termin?',
          explanation: '„Hätten Sie …?“ fragt nach einer Möglichkeit.'
        },
        {
          prompt: 'Bestell höflich einen Kaffee. (mit „ich hätte gern“)',
          correctAnswer: 'Ich hätte gern einen Kaffee.',
          explanation: 'Nach „hätte gern“ folgt ein Nomen im Akkusativ.'
        },
        {
          prompt: 'Bitte deinen Freund höflich um einen Rückruf. (mit „könntest du“)',
          correctAnswer: 'Könntest du mich später zurückrufen?',
          explanation: 'Bei „du“ heißt die Form „könntest“.'
        },
        {
          prompt: 'Frag sehr höflich um Erlaubnis. (mit „dürfte ich“)',
          correctAnswer: 'Dürfte ich Sie kurz etwas fragen?',
          explanation: '„Dürfte ich …?“ ist besonders vorsichtig.'
        },
        {
          prompt: 'Schreib den Schlusssatz einer E-Mail. (mit „ich wäre dankbar“)',
          correctAnswer: 'Ich wäre Ihnen für eine schnelle Antwort dankbar.',
          explanation: '„wäre“ klingt freundlich und formell.'
        },
        {
          prompt: 'Bitte höflich um eine Wiederholung. (mit „könnten Sie“)',
          correctAnswer: 'Könnten Sie das bitte noch einmal wiederholen?',
          explanation: 'Sehr nützlich, wenn du etwas nicht verstanden hast.'
        },
        {
          prompt: 'Frag vorsichtig nach einer Verschiebung. (mit „könnten wir“)',
          correctAnswer: 'Könnten wir den Termin vielleicht verschieben?',
          explanation: '„vielleicht“ macht die Bitte noch weicher.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höfliche Bitte', back: 'Könnten Sie …?' },
      { front: 'Höflich sagen, was du willst', back: 'Ich hätte gern …' },
      { front: 'Die vier Formen für B1', back: 'könnte · würde · hätte · wäre' },
      { front: 'Wie gebildet?', back: 'Präteritum + Umlaut: konnte → könnte, hatte → hätte, war → wäre, wurde → würde' },
      { front: 'Der Umlaut entscheidet', back: 'konnte = Vergangenheit · könnte = höflich' },
      { front: 'Endungen', back: '-e, -est, -e, -en, -et, -en' },
      { front: 'Nach würde', back: 'Infinitiv am Satzende: Würden Sie mir helfen?' },
      { front: 'Kein würde bei …', back: 'haben, sein und den Modalverben — dort hätte, wäre, könnte, dürfte' },
      { front: 'Nach Zeit fragen', back: 'Hätten Sie kurz Zeit?' },
      { front: 'Sehr formell', back: 'Wären Sie so freundlich, mir zu helfen?' },
      { front: 'Um Erlaubnis fragen', back: 'Dürfte ich Sie kurz etwas fragen?' },
      { front: 'E-Mail-Schluss', back: 'Ich wäre Ihnen für eine schnelle Antwort dankbar.' }
    ],
    relatedTopics: [
      'b1-wuerde-infinitive-fixed-forms',
      'b1-formal-emails-complaints',
      'b1-hypothetical-wenn',
      'b1-wishes-advice-unreal'
    ]
  }),
  createB1Topic({
    id: 'b1-hypothetical-wenn',
    category: 'Konjunktiv II',
    title: 'Irreale Sätze mit wenn',
    shortDescription: 'Sagen, was passieren würde, wenn etwas anders wäre.',
    whyItMatters: 'Mit irrealen Sätzen sprichst du über Wünsche, über Pläne, die nicht möglich sind, über Ratschläge und über Vorstellungen.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-konjunktiv-ii-polite'],
    tags: ['konjunktiv ii', 'hypotheticals', 'wenn', 'irreal', 'bedingung'],
    lesson: {
      overview: 'Mit dem Konjunktiv II beschreibst du eine Bedingung, die nicht real ist — und was dann passieren würde.',
      coreRule: 'wenn + Konjunktiv II (die Bedingung), dann würde + Infinitiv oder eine feste Form (das Ergebnis).',
      detailedExplanation: [
        'Der wenn-Satz ist ein Nebensatz. Das konjugierte Verb steht am Ende.',
        'Steht der wenn-Satz vorne, beginnt der Hauptsatz oft mit „würde“.',
        'Feste Formen, die du oft brauchst: hätte, wäre, könnte, müsste, sollte und würde.',
        'Du kannst mit dem Hauptsatz oder mit dem wenn-Satz beginnen.',
        'Diese Sätze sind irreal: Die Bedingung ist nicht wahr oder nicht sicher.',
        'Der Unterschied zum realen wenn-Satz ist wichtig. Real: Wenn ich Zeit habe, komme ich. Irreal: Wenn ich Zeit hätte, würde ich kommen.',
        'Beim realen Satz ist es möglich. Beim irrealen Satz ist es nicht so — ich habe keine Zeit.',
        'Beide Teile stehen im Konjunktiv II. Das ist wichtig: nicht nur der wenn-Satz.',
        'Im wenn-Satz stehen meistens hätte, wäre oder eine Modalverb-Form.',
        'Im Hauptsatz steht sehr oft „würde“ + Infinitiv, weil die meisten Verben keine eigene schöne Form haben.',
        'Bei haben, sein und den Modalverben nimmt man aber die eigene Form: hätte, wäre, könnte, müsste, sollte, dürfte.',
        'Also nicht: Wenn ich Zeit haben würde. Besser: Wenn ich Zeit hätte.',
        'Zweimal „würde“ in einem Satz klingt schwer. Nimm dann lieber eine feste Form.',
        'Steht der wenn-Satz vorne, ist er Position 1. Danach kommt sofort das Verb des Hauptsatzes.',
        'Man kann „wenn“ auch weglassen. Dann steht das Verb ganz vorne: Hätte ich Zeit, würde ich kommen.',
        'Statt „dann“ kann man den Hauptsatz auch mit „so“ oder ganz ohne Wort beginnen. „dann“ ist aber sehr üblich.',
        'Für die Vergangenheit nimmst du hätte oder wäre + Partizip II: Wenn ich das gewusst hätte, hätte ich anders reagiert.',
        'Diese Form brauchst du, wenn du über etwas sprichst, das schon vorbei ist und nicht mehr zu ändern ist.'
      ],
      structurePatterns: [
        'Wenn ich Zeit hätte, würde ich kommen.',
        'Ich würde kommen, wenn ich Zeit hätte.',
        'Wenn ich mehr Geld hätte, könnte ich umziehen.',
        'Wenn ich du wäre, würde ich anrufen.',
        'Wenn + Subjekt + Rest + Konjunktiv II, (dann) + Verb + Subjekt …',
        'Ohne wenn: Hätte ich Zeit, würde ich kommen.',
        'Vergangenheit: Wenn ich das gewusst hätte, hätte ich anders reagiert.',
        'Feste Formen statt würde: hätte, wäre, könnte, müsste, sollte'
      ],
      memoryTips: [
        'Im wenn-Satz steht das Verb am Ende. Steht der wenn-Satz vorne, beginnt der Hauptsatz mit dem Verb.',
        'Lerne „hätte“ und „wäre“ auswendig — du brauchst sie ständig.',
        'Beide Teile stehen im Konjunktiv II, nicht nur der wenn-Satz.',
        'Zweimal „würde“ vermeiden: nimm hätte, wäre oder könnte.',
        'Real = Präsens (habe/komme). Irreal = Konjunktiv II (hätte/würde).',
        'Vergangenheit: hätte oder wäre + Partizip II.'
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
        },
        {
          mistake: 'Wenn ich Zeit haben würde, würde ich kommen.',
          whyWrong: 'Bei „haben“ nimmt man die eigene Form „hätte“, nicht „würde haben“.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Wenn ich du sein würde, würde ich anrufen.',
          whyWrong: 'Auch bei „sein“ gibt es die eigene Form „wäre“.',
          correctForm: 'Wenn ich du wäre, würde ich anrufen.'
        },
        {
          mistake: 'Wenn ich Zeit hätte, ich würde kommen.',
          whyWrong: 'Der wenn-Satz ist Position 1. Danach kommt sofort das Verb.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Wenn ich Zeit hätte, komme ich.',
          whyWrong: 'Auch der Hauptsatz braucht den Konjunktiv II.',
          correctForm: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          mistake: 'Wenn ich das wusste, hätte ich anders reagiert.',
          whyWrong: 'Für die Vergangenheit braucht man hätte + Partizip II.',
          correctForm: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.'
        }
      ],
      examples: [
        { german: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch üben.', english: 'Die Bedingung mit „hätte“, das Ergebnis mit „würde“.', breakdown: 'hätte + würde.' },
        { german: 'Ich würde den Job annehmen, wenn die Arbeitszeiten besser wären.', english: 'Hier steht der Hauptsatz vorne.', breakdown: 'würde + wenn-Satz am Ende.' },
        { german: 'Wenn ich du wäre, würde ich die Versicherung anrufen.', english: 'So gibst du höflich einen Rat.', breakdown: 'wäre + würde.' },
        { german: 'Wenn die Miete niedriger wäre, könnten wir die Wohnung nehmen.', english: 'Statt „würden“ steht hier die feste Form „könnten“.', breakdown: 'wäre + könnten.' },
        { german: 'Ich müsste früher losfahren, wenn der Zug ausfallen würde.', english: '„müsste“ ist die feste Form von müssen.', breakdown: 'müsste + würde.' },
        { german: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.', english: 'Das ist schon der Konjunktiv II der Vergangenheit.', breakdown: 'hätte + Partizip II (Vergangenheit).' },
        { german: 'Wenn ich Zeit habe, komme ich vorbei.', english: 'Das ist real und möglich — deshalb Präsens.', breakdown: 'realer wenn-Satz.' },
        { german: 'Wenn ich Zeit hätte, würde ich vorbeikommen.', english: 'Der gleiche Inhalt, aber irreal — ich habe keine Zeit.', breakdown: 'irrealer wenn-Satz.' },
        { german: 'Wenn ich besser Deutsch könnte, würde ich mich sofort bewerben.', english: '„könnte“ ist die feste Form von können.', breakdown: 'könnte + würde.' },
        { german: 'Wenn du früher aufstehen würdest, wärst du pünktlich.', english: 'Im Hauptsatz steht „wärst“ statt noch einem „würde“.', breakdown: 'würdest + wärst.' },
        { german: 'Hätte ich mehr Geld, würde ich eine größere Wohnung suchen.', english: 'Ohne „wenn“ steht das Verb ganz vorne.', breakdown: 'Hätte + würde.' },
        { german: 'Wäre ich an deiner Stelle, würde ich sofort anrufen.', english: 'Auch hier fehlt „wenn“ — die Bedeutung bleibt gleich.', breakdown: 'Wäre + würde.' },
        { german: 'Wenn das Wetter besser wäre, dann würden wir spazieren gehen.', english: '„dann“ macht das Ergebnis noch deutlicher.', breakdown: 'wäre + dann + würden.' },
        { german: 'Wenn ich nicht krank gewesen wäre, hätte ich den Termin gehabt.', english: 'Vergangenheit mit „wäre“ + Partizip II.', breakdown: 'wäre gewesen + hätte gehabt.' },
        { german: 'Wenn wir früher gebucht hätten, wäre der Flug billiger gewesen.', english: 'Beide Teile stehen in der Vergangenheit.', breakdown: 'hätten gebucht + wäre gewesen.' },
        { german: 'Ich würde gern helfen, wenn ich mehr Zeit hätte.', english: 'Der Hauptsatz steht vorne, der wenn-Satz hinten.', breakdown: 'würde + hätte.' },
        { german: 'Wenn der Bus pünktlich käme, müsste ich nicht so früh los.', english: '„käme“ ist die feste Form von kommen.', breakdown: 'käme + müsste.' },
        { german: 'Wenn ich du wäre, würde ich das nicht machen.', english: 'Der Standardsatz für einen Rat.', breakdown: 'wäre + würde.' }
      ],
      comparisons: [
        {
          concept: 'Reales oder irreales „wenn“?',
          explanation: '„Wenn ich Zeit habe, komme ich“ ist möglich und real. „Wenn ich Zeit hätte, würde ich kommen“ ist irreal — ich habe keine Zeit.'
        },
        {
          concept: 'würde oder feste Form?',
          explanation: 'Die meisten Verben nehmen würde + Infinitiv. Aber haben, sein und die Modalverben haben eigene Formen: hätte, wäre, könnte, müsste, sollte.'
        },
        {
          concept: 'Mit oder ohne „wenn“?',
          explanation: 'Wenn ich Zeit hätte, würde ich kommen. — Hätte ich Zeit, würde ich kommen. Ohne „wenn“ steht das Verb ganz vorne. Die Bedeutung bleibt gleich.'
        },
        {
          concept: 'Gegenwart oder Vergangenheit?',
          explanation: 'Gegenwart: Wenn ich Zeit hätte, würde ich kommen. Vergangenheit: Wenn ich Zeit gehabt hätte, wäre ich gekommen — jetzt ist nichts mehr zu ändern.'
        }
      ],
      quickSummary: [
        'Der Konjunktiv II zeigt: Die Situation ist nicht real.',
        'Im wenn-Satz steht das Verb am Ende.',
        'Im Ergebnis steht oft „würde“ + Infinitiv.',
        'hätte, wäre und könnte sind die wichtigsten festen Formen.',
        'Beide Teile stehen im Konjunktiv II.',
        'Real = Präsens, irreal = Konjunktiv II.',
        'Bei haben, sein und Modalverben kein „würde“.',
        'Ohne „wenn“ steht das Verb ganz vorne: Hätte ich Zeit, …',
        'Vergangenheit: hätte oder wäre + Partizip II.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Ergänze: Wenn ich Zeit ___, würde ich kommen.',
          answer: 'hätte',
          explanation: '„hätte“ ist der Konjunktiv II von haben.'
        },
        {
          question: 'Was ist der Unterschied zwischen real und irreal?',
          answer: 'Real steht im Präsens, irreal im Konjunktiv II.',
          explanation: 'Wenn ich Zeit habe, komme ich. / Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          question: 'In welchem Teil steht der Konjunktiv II?',
          answer: 'In beiden Teilen.',
          explanation: 'Nicht nur im wenn-Satz, auch im Hauptsatz.'
        },
        {
          question: 'Wo steht das Verb im wenn-Satz?',
          answer: 'Ganz am Ende.',
          explanation: 'Wenn ich mehr Zeit hätte, …'
        },
        {
          question: 'Was kommt nach einem wenn-Satz am Satzanfang?',
          answer: 'Das Verb des Hauptsatzes.',
          explanation: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          question: 'Bei welchen Verben nimmt man kein „würde“?',
          answer: 'Bei haben, sein und den Modalverben.',
          explanation: 'Dort sagt man hätte, wäre, könnte, müsste, sollte.'
        },
        {
          question: 'Wie kann man „wenn“ weglassen?',
          answer: 'Das Verb steht dann ganz vorne: Hätte ich Zeit, …',
          explanation: 'Die Bedeutung bleibt genau gleich.'
        },
        {
          question: 'Wie bildet man den Konjunktiv II der Vergangenheit?',
          answer: 'hätte oder wäre + Partizip II.',
          explanation: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.'
        },
        {
          question: 'Wann brauchst du die Vergangenheitsform?',
          answer: 'Wenn die Situation schon vorbei und nicht mehr zu ändern ist.',
          explanation: 'Wenn wir früher gebucht hätten, wäre es billiger gewesen.'
        },
        {
          question: 'Wie gibst du mit einem wenn-Satz einen Rat?',
          answer: 'Wenn ich du wäre, würde ich …',
          explanation: 'Das ist der Standardsatz für einen freundlichen Rat.'
        },
        {
          question: 'Warum sagt man nicht „Wenn ich Zeit haben würde“?',
          answer: 'Weil „haben“ die eigene Form „hätte“ hat.',
          explanation: 'Zweimal „würde“ klingt schwer.'
        },
        {
          question: 'Welches Wort macht das Ergebnis noch deutlicher?',
          answer: 'dann',
          explanation: 'Wenn das Wetter besser wäre, dann würden wir spazieren gehen.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wenn ich du ___, würde ich anrufen.',
          answer: 'wäre',
          explanation: '„wäre“ ist der Konjunktiv II von sein.'
        },
        {
          sentence: 'Wenn ich mehr Zeit ___, würde ich jeden Tag Deutsch üben.',
          answer: 'hätte',
          explanation: '„hätte“ ist der Konjunktiv II von haben.'
        },
        {
          sentence: 'Ich ___ den Job annehmen, wenn die Arbeitszeiten besser wären.',
          answer: 'würde',
          explanation: 'Im Hauptsatz steht „würde“ + Infinitiv.'
        },
        {
          sentence: 'Wenn die Miete niedriger wäre, ___ wir die Wohnung nehmen. (können)',
          answer: 'könnten',
          explanation: 'Statt „würden“ passt hier die feste Form „könnten“.'
        },
        {
          sentence: 'Ich ___ früher losfahren, wenn der Zug ausfallen würde. (müssen)',
          answer: 'müsste',
          explanation: '„müsste“ ist die feste Form von müssen.'
        },
        {
          sentence: 'Wenn ich das gewusst ___, hätte ich anders reagiert.',
          answer: 'hätte',
          explanation: 'Vergangenheit: hätte + Partizip II.'
        },
        {
          sentence: 'Wenn ich besser Deutsch ___, würde ich mich bewerben. (können)',
          answer: 'könnte',
          explanation: '„könnte“ ist die feste Form von können.'
        },
        {
          sentence: 'Wenn du früher aufstehen würdest, ___ du pünktlich. (sein)',
          answer: 'wärst',
          explanation: 'Im Hauptsatz steht „wärst“ statt noch einem „würde“.'
        },
        {
          sentence: '___ ich mehr Geld, würde ich eine größere Wohnung suchen. (ohne „wenn“)',
          answer: 'Hätte',
          explanation: 'Ohne „wenn“ steht das Verb ganz vorne.'
        },
        {
          sentence: 'Wenn das Wetter besser wäre, ___ würden wir spazieren gehen. (Signalwort)',
          answer: 'dann',
          explanation: '„dann“ macht das Ergebnis noch deutlicher.'
        },
        {
          sentence: 'Wenn wir früher gebucht hätten, ___ der Flug billiger gewesen. (sein)',
          answer: 'wäre',
          explanation: 'Vergangenheit: wäre + Partizip II.'
        },
        {
          sentence: 'Wenn der Bus pünktlich ___, müsste ich nicht so früh los. (kommen)',
          answer: 'käme',
          explanation: '„käme“ ist die feste Form von kommen.'
        },
        {
          sentence: 'Wenn ich Zeit ___, komme ich vorbei. (real, Präsens)',
          answer: 'habe',
          explanation: 'Real und möglich — deshalb Präsens.'
        },
        {
          sentence: 'Wenn ich nicht krank gewesen ___, hätte ich den Termin gehabt. (sein)',
          answer: 'wäre',
          explanation: 'Vergangenheit mit „wäre“ + Partizip II.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist irreal?',
          options: ['Wenn ich Zeit habe, komme ich.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Ich habe Zeit und komme.'],
          correctIndex: 1,
          explanation: 'hätte und würde zeigen: Die Bedingung ist nicht real.'
        },
        {
          question: 'Welcher Satz ist besser?',
          options: [
            'Wenn ich Zeit haben würde, würde ich kommen.',
            'Wenn ich Zeit hätte, würde ich kommen.',
            'Wenn ich Zeit habe, würde ich kommen.'
          ],
          correctIndex: 1,
          explanation: 'Bei „haben“ nimmt man die eigene Form „hätte“.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Wenn ich Zeit hätte, ich würde kommen.',
            'Wenn ich Zeit hätte, würde ich kommen.',
            'Wenn ich hätte Zeit, würde ich kommen.'
          ],
          correctIndex: 1,
          explanation: 'Der wenn-Satz ist Position 1, danach kommt sofort das Verb.'
        },
        {
          question: 'In welchem Teil steht der Konjunktiv II?',
          options: ['nur im wenn-Satz', 'nur im Hauptsatz', 'in beiden Teilen'],
          correctIndex: 2,
          explanation: 'Wenn ich Zeit hätte, würde ich kommen.'
        },
        {
          question: 'Wie sagt man das ohne „wenn“?',
          options: [
            'Ich hätte Zeit, würde ich kommen.',
            'Hätte ich Zeit, würde ich kommen.',
            'Würde ich Zeit haben, käme ich.'
          ],
          correctIndex: 1,
          explanation: 'Ohne „wenn“ steht das Verb ganz vorne.'
        },
        {
          question: 'Welche Form von „sein“ ist der Konjunktiv II?',
          options: ['war', 'wäre', 'gewesen'],
          correctIndex: 1,
          explanation: 'Wenn ich du wäre, würde ich anrufen.'
        },
        {
          question: 'Wie gibst du höflich einen Rat?',
          options: [
            'Du musst die Versicherung anrufen.',
            'Wenn ich du wäre, würde ich die Versicherung anrufen.',
            'Ruf die Versicherung an.'
          ],
          correctIndex: 1,
          explanation: '„Wenn ich du wäre …“ klingt viel freundlicher.'
        },
        {
          question: 'Welcher Satz spricht über die Vergangenheit?',
          options: [
            'Wenn ich Zeit hätte, würde ich kommen.',
            'Wenn ich Zeit gehabt hätte, wäre ich gekommen.',
            'Wenn ich Zeit habe, komme ich.'
          ],
          correctIndex: 1,
          explanation: 'hätte + Partizip II zeigt: Das ist schon vorbei.'
        },
        {
          question: 'Welcher Satz ist real und möglich?',
          options: [
            'Wenn ich Zeit hätte, würde ich vorbeikommen.',
            'Wenn ich Zeit habe, komme ich vorbei.',
            'Hätte ich Zeit, käme ich vorbei.'
          ],
          correctIndex: 1,
          explanation: 'Der reale wenn-Satz steht im Präsens.'
        },
        {
          question: 'Welche Form passt? Wenn die Miete niedriger wäre, ___ wir die Wohnung nehmen.',
          options: ['könnten', 'können', 'konnten'],
          correctIndex: 0,
          explanation: 'Auch im Hauptsatz steht der Konjunktiv II.'
        },
        {
          question: 'Welche Form von „müssen“ ist der Konjunktiv II?',
          options: ['musste', 'müsste', 'gemusst'],
          correctIndex: 1,
          explanation: 'Ich müsste früher losfahren.'
        },
        {
          question: 'Welches Wort macht das Ergebnis deutlicher?',
          options: ['dann', 'weil', 'obwohl'],
          correctIndex: 0,
          explanation: 'Wenn das Wetter besser wäre, dann würden wir spazieren gehen.'
        },
        {
          question: 'Warum klingt „Wenn ich Zeit haben würde“ schlecht?',
          options: [
            'Es ist grammatisch falsch.',
            'Zweimal „würde“ klingt schwer; „hätte“ ist kürzer.',
            'Man darf „wenn“ nicht benutzen.'
          ],
          correctIndex: 1,
          explanation: 'Bei haben, sein und Modalverben nimmt man die feste Form.'
        },
        {
          question: 'Welche Form von „kommen“ ist der Konjunktiv II?',
          options: ['kam', 'käme', 'gekommen'],
          correctIndex: 1,
          explanation: 'Wenn der Bus pünktlich käme, …'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du hast nicht mehr Geld. Sonst würdest du umziehen. (irrealer Satz mit „wenn“)',
          correctAnswer: 'Wenn ich mehr Geld hätte, würde ich umziehen.',
          explanation: '„hätte“ im wenn-Satz, „würde“ + Infinitiv im Hauptsatz.'
        },
        {
          prompt: 'Gib einen Rat: Die Person soll die Versicherung anrufen. (mit „Wenn ich du wäre“)',
          correctAnswer: 'Wenn ich du wäre, würde ich die Versicherung anrufen.',
          explanation: 'Der Standardsatz für einen freundlichen Rat.'
        },
        {
          prompt: 'Sag irreal: Du hast keine Zeit. Sonst würdest du kommen.',
          correctAnswer: 'Wenn ich Zeit hätte, würde ich kommen.',
          explanation: 'Beide Teile stehen im Konjunktiv II.'
        },
        {
          prompt: 'Sag den gleichen Satz ohne „wenn“: Wenn ich Zeit hätte, würde ich kommen.',
          correctAnswer: 'Hätte ich Zeit, würde ich kommen.',
          explanation: 'Ohne „wenn“ steht das Verb ganz vorne.'
        },
        {
          prompt: 'Stell den Hauptsatz nach vorn: Wenn ich Zeit hätte, würde ich helfen.',
          correctAnswer: 'Ich würde helfen, wenn ich Zeit hätte.',
          explanation: 'Der wenn-Satz darf auch hinten stehen.'
        },
        {
          prompt: 'Sag irreal mit „könnten“: Die Miete ist zu hoch. Sonst nähmt ihr die Wohnung.',
          correctAnswer: 'Wenn die Miete niedriger wäre, könnten wir die Wohnung nehmen.',
          explanation: 'Statt „würden“ passt hier die feste Form „könnten“.'
        },
        {
          prompt: 'Sag in der Vergangenheit: Du wusstest es nicht. Sonst hättest du anders reagiert.',
          correctAnswer: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.',
          explanation: 'Vergangenheit: hätte + Partizip II in beiden Teilen.'
        },
        {
          prompt: 'Sag in der Vergangenheit: Ihr habt spät gebucht. Sonst wäre der Flug billiger gewesen.',
          correctAnswer: 'Wenn wir früher gebucht hätten, wäre der Flug billiger gewesen.',
          explanation: 'hätten + Partizip II, dann wäre + Partizip II.'
        },
        {
          prompt: 'Sag real im Präsens: Du hast Zeit. Dann kommst du vorbei.',
          correctAnswer: 'Wenn ich Zeit habe, komme ich vorbei.',
          explanation: 'Der reale wenn-Satz steht im Präsens.'
        }
      ]
    },
    reviewCards: [
      { front: 'Die irreale Bedingung', back: 'Wenn ich Zeit hätte …' },
      { front: 'Das Muster mit „würde“', back: 'würde + Infinitiv am Ende' },
      { front: 'Real oder irreal?', back: 'Real: Wenn ich Zeit habe, komme ich. Irreal: Wenn ich Zeit hätte, würde ich kommen.' },
      { front: 'Wo steht der Konjunktiv II?', back: 'In beiden Teilen, nicht nur im wenn-Satz.' },
      { front: 'Feste Formen', back: 'hätte, wäre, könnte, müsste, sollte, käme' },
      { front: 'Kein würde bei …', back: 'haben, sein und den Modalverben' },
      { front: 'Ohne wenn', back: 'Hätte ich Zeit, würde ich kommen.' },
      { front: 'Verbposition', back: 'wenn-Satz: Verb am Ende. Danach sofort das Verb des Hauptsatzes.' },
      { front: 'Vergangenheit', back: 'hätte / wäre + Partizip II: Wenn ich das gewusst hätte, …' },
      { front: 'Rat geben', back: 'Wenn ich du wäre, würde ich …' },
      { front: 'dann', back: 'Macht das Ergebnis deutlicher: …, dann würden wir kommen.' },
      { front: 'Der wenn-Satz darf …', back: '… vorne oder hinten stehen.' }
    ],
    relatedTopics: [
      'b1-wishes-advice-unreal',
      'b1-wuerde-infinitive-fixed-forms',
      'b1-konjunktiv-ii-polite',
      'b1-als-vs-wenn'
    ]
  }),
  createB1Topic({
    id: 'b1-wishes-advice-unreal',
    category: 'Konjunktiv II',
    title: 'Wünsche, Ratschläge und irreale Situationen',
    shortDescription: 'hätte gern, wäre gern, sollte — für Wünsche und für freundliche Ratschläge.',
    whyItMatters: 'Auf B1 musst du sagen, was du lieber möchtest, höflich einen Rat geben und über Situationen sprechen, die nicht real sind.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b1-hypothetical-wenn'],
    tags: ['konjunktiv ii', 'wishes', 'advice', 'ratschlag', 'wunsch'],
    lesson: {
      overview: 'Der Konjunktiv II ist nicht nur für höfliche Bitten da. Du drückst damit auch Wünsche, Ratschläge und irreale Situationen aus.',
      coreRule: '„Ich hätte gern“ für eine Sache. „Ich wäre gern“ für einen Zustand. „Du solltest“ für einen Rat. hätte/wäre/würde für irreale Ideen.',
      detailedExplanation: [
        '„Ich hätte gern …“ ist der höfliche Wunsch nach einer Sache oder einer Dienstleistung.',
        '„Ich wäre gern …“ beschreibt einen Zustand, den du gern hättest: Ich wäre gern besser vorbereitet.',
        '„Du solltest …“ gibt einen Rat. Das klingt viel weicher als „du musst“.',
        'Für irreale Situationen nimmst du hätte, wäre oder würde.',
        'Mit dieser Grammatik klingst du nachdenklich statt zu direkt.',
        'Merke den Unterschied: hätte gern + Nomen, wäre gern + Adjektiv, würde gern + Infinitiv.',
        'Also: Ich hätte gern einen Kaffee. Ich wäre gern fitter. Ich würde gern früher anfangen.',
        'Für einen Rat gibt es mehrere Möglichkeiten. „Du solltest …“ ist die einfachste und häufigste.',
        '„An deiner Stelle würde ich …“ ist noch freundlicher, weil du von dir selbst sprichst.',
        '„Es wäre besser, wenn …“ klingt sehr vorsichtig und höflich.',
        'Auch „Wenn ich du wäre, würde ich …“ gehört zu dieser Gruppe.',
        'Für einen starken Wunsch nimmst du „Ich wünschte“ oder „Wenn ich nur …“.',
        'Beispiel: Ich wünschte, ich hätte mehr Zeit. Oder: Wenn ich nur mehr Zeit hätte!',
        'Diese Sätze zeigen: Der Wunsch ist nicht real. Deshalb steht überall der Konjunktiv II.',
        'Mit „bloß“ oder „nur“ wird der Wunsch noch stärker: Wenn ich das bloß früher gewusst hätte!',
        'Für einen Wunsch in der Vergangenheit nimmst du hätte oder wäre + Partizip II.',
        'Beispiel: Ich wünschte, ich hätte früher angefangen. Das kann man jetzt nicht mehr ändern.',
        'Achtung: „Ich möchte“ ist auch Konjunktiv II, aber es klingt schon fast normal. Es ist die freundliche Form von „ich will“.'
      ],
      structurePatterns: [
        'Ich hätte gern + Nomen.',
        'Ich wäre gern + Adjektiv oder Nomen.',
        'Du solltest + Infinitiv.',
        'Ich würde gern + Infinitiv.',
        'An deiner Stelle würde ich + Infinitiv.',
        'Es wäre besser, wenn + Nebensatz.',
        'Ich wünschte, ich hätte / wäre …',
        'Wenn ich nur + Konjunktiv II!',
        'Vergangenheit: Ich wünschte, ich hätte … + Partizip II.'
      ],
      memoryTips: [
        '„solltest“ ist ein Rat, „musst“ ist Druck.',
        '„Ich hätte gern …“ ist dein Satz für jeden höflichen Wunsch.',
        'hätte gern + Nomen · wäre gern + Adjektiv · würde gern + Infinitiv.',
        'Rat von dir selbst: An deiner Stelle würde ich …',
        'Starker Wunsch: Ich wünschte, … / Wenn ich nur …!',
        'Vergangener Wunsch: hätte oder wäre + Partizip II.'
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
        },
        {
          mistake: 'Ich hätte gern besser vorbereitet.',
          whyWrong: 'Vor einem Adjektiv steht „wäre gern“, nicht „hätte gern“.',
          correctForm: 'Ich wäre gern besser vorbereitet.'
        },
        {
          mistake: 'Ich hätte gern früher anfangen.',
          whyWrong: 'Vor einem Infinitiv steht „würde gern“.',
          correctForm: 'Ich würde gern früher anfangen.'
        },
        {
          mistake: 'Ich wünschte, ich habe mehr Zeit.',
          whyWrong: 'Nach „Ich wünschte“ steht immer der Konjunktiv II.',
          correctForm: 'Ich wünschte, ich hätte mehr Zeit.'
        },
        {
          mistake: 'An deiner Stelle ich würde den Vermieter anrufen.',
          whyWrong: '„An deiner Stelle“ ist Position 1, danach kommt sofort das Verb.',
          correctForm: 'An deiner Stelle würde ich den Vermieter anrufen.'
        },
        {
          mistake: 'Ich wünschte, ich habe früher angefangen.',
          whyWrong: 'Für einen Wunsch in der Vergangenheit braucht man hätte + Partizip II.',
          correctForm: 'Ich wünschte, ich hätte früher angefangen.'
        }
      ],
      examples: [
        { german: 'Ich hätte gern einen Beratungstermin.', english: 'Ein höflicher Wunsch nach einer Sache.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Ich wäre gern besser vorbereitet.', english: 'Ein Zustand, den ich gern hätte.', breakdown: 'wäre gern + Adjektiv.' },
        { german: 'Du solltest die Rechnung sofort prüfen.', english: 'Ein freundlicher Rat.', breakdown: 'solltest + Infinitiv am Ende.' },
        { german: 'Ich würde gern früher anfangen.', english: 'Nach „würde gern“ steht der Infinitiv am Ende.', breakdown: 'würde gern + Infinitiv.' },
        { german: 'An deiner Stelle würde ich den Vermieter schriftlich informieren.', english: '„An deiner Stelle …“ ist eine sehr freundliche Art, einen Rat zu geben.', breakdown: 'würde + Infinitiv.' },
        { german: 'Es wäre besser, wenn wir vorher anrufen würden.', english: 'Eine vorsichtige Empfehlung.', breakdown: 'wäre + wenn-Satz mit würde.' },
        { german: 'Ich wünschte, ich hätte mehr Zeit für die Familie.', english: 'Ein starker Wunsch — die Situation ist nicht real.', breakdown: 'wünschte + hätte.' },
        { german: 'Wenn ich nur früher angefangen hätte!', english: 'Ein Wunsch über die Vergangenheit, den man nicht mehr ändern kann.', breakdown: 'nur + hätte + Partizip II.' },
        { german: 'Ich wünschte, ich wäre schon fertig.', english: '„wäre“ steht für einen Zustand.', breakdown: 'wünschte + wäre.' },
        { german: 'Du solltest dich früher um den Termin kümmern.', english: 'Ein Rat mit einem Reflexivverb.', breakdown: 'solltest + Infinitiv am Ende.' },
        { german: 'Sie sollten die Unterlagen lieber per Post schicken.', english: 'Der gleiche Rat in der Sie-Form.', breakdown: 'sollten + Infinitiv.' },
        { german: 'An Ihrer Stelle würde ich noch einmal nachfragen.', english: 'Die formelle Variante des freundlichen Rats.', breakdown: 'An Ihrer Stelle + würde.' },
        { german: 'Es wäre gut, wenn Sie den Antrag heute abschicken.', english: 'Eine höfliche Empfehlung ohne Druck.', breakdown: 'wäre gut + wenn-Satz.' },
        { german: 'Wenn ich das bloß früher gewusst hätte!', english: '„bloß“ macht den Wunsch noch stärker.', breakdown: 'bloß + hätte + gewusst.' },
        { german: 'Ich möchte gern einen Termin vereinbaren.', english: '„möchte“ ist die freundliche Form von „will“.', breakdown: 'möchte + Infinitiv am Ende.' },
        { german: 'Wir hätten gern einen Tisch für zwei Personen.', english: 'Die normale Bitte im Restaurant.', breakdown: 'hätten gern + Nomen.' },
        { german: 'Ich wäre gern schon zu Hause.', english: 'Ein Zustand, den ich mir wünsche.', breakdown: 'wäre gern + Ortsangabe.' },
        { german: 'Du solltest nicht so viel arbeiten.', english: 'Auch ein Rat kann eine Warnung sein.', breakdown: 'solltest + nicht + Infinitiv.' }
      ],
      comparisons: [
        {
          concept: '„müssen“ oder „sollten“?',
          explanation: '„müssen“ klingt nach Pflicht. „sollten“ ist ein Rat und klingt viel weicher.'
        },
        {
          concept: 'hätte gern, wäre gern oder würde gern?',
          explanation: 'hätte gern + Nomen (einen Kaffee). wäre gern + Adjektiv (fitter). würde gern + Infinitiv (früher anfangen).'
        },
        {
          concept: 'Drei Wege für einen Rat',
          explanation: 'Du solltest … (direkt und einfach). An deiner Stelle würde ich … (freundlicher). Es wäre besser, wenn … (sehr vorsichtig).'
        },
        {
          concept: 'Wunsch jetzt oder Wunsch über früher?',
          explanation: 'Jetzt: Ich wünschte, ich hätte mehr Zeit. Über früher: Ich wünschte, ich hätte früher angefangen — das ist nicht mehr zu ändern.'
        }
      ],
      quickSummary: [
        'Ich hätte gern … = ein Wunsch nach einer Sache.',
        'Ich wäre gern … = ein Wunsch nach einem Zustand.',
        'Du solltest … = ein Rat.',
        'Ich würde gern + Infinitiv = ich möchte etwas tun.',
        'An deiner Stelle würde ich … = ein freundlicher Rat.',
        'Es wäre besser, wenn … = eine vorsichtige Empfehlung.',
        'Ich wünschte, … = ein starker Wunsch.',
        'Wenn ich nur / bloß …! = ein sehr starker Wunsch.',
        'Vergangener Wunsch: hätte oder wäre + Partizip II.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt weicher: „du musst“ oder „du solltest“?',
          answer: 'du solltest',
          explanation: '„solltest“ ist ein Rat, „musst“ ist eine Pflicht.'
        },
        {
          question: 'Was steht nach „hätte gern“?',
          answer: 'Ein Nomen im Akkusativ.',
          explanation: 'Ich hätte gern einen Kaffee.'
        },
        {
          question: 'Was steht nach „wäre gern“?',
          answer: 'Ein Adjektiv oder eine Ortsangabe.',
          explanation: 'Ich wäre gern fitter. Ich wäre gern zu Hause.'
        },
        {
          question: 'Was steht nach „würde gern“?',
          answer: 'Ein Infinitiv am Satzende.',
          explanation: 'Ich würde gern früher anfangen.'
        },
        {
          question: 'Nenne drei Wege, einen Rat zu geben.',
          answer: 'Du solltest … / An deiner Stelle würde ich … / Es wäre besser, wenn …',
          explanation: 'Alle drei klingen weicher als „du musst“.'
        },
        {
          question: 'Was kommt nach „An deiner Stelle“?',
          answer: 'Sofort das Verb.',
          explanation: 'An deiner Stelle würde ich anrufen.'
        },
        {
          question: 'Welche Zeitform steht nach „Ich wünschte“?',
          answer: 'Immer der Konjunktiv II.',
          explanation: 'Ich wünschte, ich hätte mehr Zeit.'
        },
        {
          question: 'Wie machst du einen Wunsch noch stärker?',
          answer: 'Mit „nur“ oder „bloß“.',
          explanation: 'Wenn ich das bloß früher gewusst hätte!'
        },
        {
          question: 'Wie drückst du einen Wunsch über die Vergangenheit aus?',
          answer: 'Mit hätte oder wäre + Partizip II.',
          explanation: 'Ich wünschte, ich hätte früher angefangen.'
        },
        {
          question: 'Was ist „möchte“?',
          answer: 'Die freundliche Form von „will“.',
          explanation: 'Es ist auch ein Konjunktiv II, klingt aber ganz normal.'
        },
        {
          question: 'Wie lautet der Rat in der Sie-Form?',
          answer: 'Sie sollten …',
          explanation: 'Sie sollten die Unterlagen per Post schicken.'
        },
        {
          question: 'Warum steht bei Wünschen der Konjunktiv II?',
          answer: 'Weil der Wunsch nicht real ist.',
          explanation: 'Die Realität ist anders — genau das zeigt die Form.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich ___ gern einen Termin.',
          answer: 'hätte',
          explanation: '„Ich hätte gern …“ ist der höfliche Wunsch.'
        },
        {
          sentence: 'Ich ___ gern besser vorbereitet. (Zustand)',
          answer: 'wäre',
          explanation: 'Vor einem Adjektiv steht „wäre gern“.'
        },
        {
          sentence: 'Ich ___ gern früher anfangen. (mit Infinitiv)',
          answer: 'würde',
          explanation: 'Vor einem Infinitiv steht „würde gern“.'
        },
        {
          sentence: 'Du ___ die Rechnung sofort prüfen. (Rat)',
          answer: 'solltest',
          explanation: '„solltest“ + Infinitiv am Ende.'
        },
        {
          sentence: 'An deiner Stelle ___ ich den Vermieter anrufen.',
          answer: 'würde',
          explanation: 'Nach „An deiner Stelle“ kommt sofort das Verb.'
        },
        {
          sentence: 'Es ___ besser, wenn wir vorher anrufen würden. (sein)',
          answer: 'wäre',
          explanation: 'Eine vorsichtige Empfehlung.'
        },
        {
          sentence: 'Ich ___, ich hätte mehr Zeit. (starker Wunsch)',
          answer: 'wünschte',
          explanation: 'Nach „Ich wünschte“ steht der Konjunktiv II.'
        },
        {
          sentence: 'Ich wünschte, ich ___ mehr Zeit. (haben)',
          answer: 'hätte',
          explanation: 'Der Wunsch ist nicht real, also Konjunktiv II.'
        },
        {
          sentence: 'Wenn ich ___ früher angefangen hätte! (Verstärkung)',
          answer: 'nur',
          explanation: '„nur“ oder „bloß“ macht den Wunsch stärker.'
        },
        {
          sentence: 'Ich wünschte, ich ___ schon fertig. (sein)',
          answer: 'wäre',
          explanation: '„wäre“ steht für einen Zustand.'
        },
        {
          sentence: 'Sie ___ die Unterlagen lieber per Post schicken. (Rat, Sie-Form)',
          answer: 'sollten',
          explanation: 'Der gleiche Rat in der formellen Form.'
        },
        {
          sentence: 'Wir ___ gern einen Tisch für zwei Personen. (haben)',
          answer: 'hätten',
          explanation: 'Die normale Bitte im Restaurant.'
        },
        {
          sentence: 'Ich ___ gern einen Termin vereinbaren. (mögen, höflich)',
          answer: 'möchte',
          explanation: '„möchte“ ist die freundliche Form von „will“.'
        },
        {
          sentence: 'Ich wünschte, ich hätte früher ___. (anfangen, Partizip II)',
          answer: 'angefangen',
          explanation: 'Vergangener Wunsch: hätte + Partizip II.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz beschreibt einen gewünschten Zustand?',
          options: ['Ich würde gern besser vorbereitet.', 'Ich wäre gern besser vorbereitet.', 'Ich hätte gern besser vorbereitet.'],
          correctIndex: 1,
          explanation: 'Für einen Zustand nimmt man „wäre“.'
        },
        {
          question: 'Welcher Satz mit einem Nomen ist richtig?',
          options: ['Ich hätte gern einen Kaffee.', 'Ich wäre gern einen Kaffee.', 'Ich würde gern einen Kaffee.'],
          correctIndex: 0,
          explanation: 'Vor einem Nomen steht „hätte gern“.'
        },
        {
          question: 'Welcher Satz mit einem Infinitiv ist richtig?',
          options: ['Ich hätte gern früher anfangen.', 'Ich würde gern früher anfangen.', 'Ich wäre gern früher anfangen.'],
          correctIndex: 1,
          explanation: 'Vor einem Infinitiv steht „würde gern“.'
        },
        {
          question: 'Welcher Satz ist ein freundlicher Rat?',
          options: ['Du musst die Versicherung anrufen.', 'Du solltest die Versicherung anrufen.', 'Ruf die Versicherung an.'],
          correctIndex: 1,
          explanation: '„solltest“ ist ein Rat, kein Druck.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'An deiner Stelle ich würde anrufen.',
            'An deiner Stelle würde ich anrufen.',
            'An deiner Stelle würde anrufen ich.'
          ],
          correctIndex: 1,
          explanation: '„An deiner Stelle“ ist Position 1, danach kommt das Verb.'
        },
        {
          question: 'Was folgt nach „Ich wünschte“?',
          options: ['das Präsens', 'der Konjunktiv II', 'das Perfekt'],
          correctIndex: 1,
          explanation: 'Ich wünschte, ich hätte mehr Zeit.'
        },
        {
          question: 'Welcher Satz nach „Ich wünschte“ ist richtig?',
          options: [
            'Ich wünschte, ich habe mehr Zeit.',
            'Ich wünschte, ich hätte mehr Zeit.',
            'Ich wünschte, ich werde mehr Zeit haben.'
          ],
          correctIndex: 1,
          explanation: 'Der Wunsch ist nicht real — also Konjunktiv II.'
        },
        {
          question: 'Welches Wort macht einen Wunsch stärker?',
          options: ['bloß', 'aber', 'schon'],
          correctIndex: 0,
          explanation: 'Wenn ich das bloß früher gewusst hätte!'
        },
        {
          question: 'Welcher Satz ist ein Wunsch über die Vergangenheit?',
          options: [
            'Ich wünschte, ich hätte mehr Zeit.',
            'Ich wünschte, ich hätte früher angefangen.',
            'Ich hätte gern mehr Zeit.'
          ],
          correctIndex: 1,
          explanation: 'hätte + Partizip II zeigt: Das ist vorbei.'
        },
        {
          question: 'Welche Empfehlung klingt am vorsichtigsten?',
          options: [
            'Du musst den Antrag heute abschicken.',
            'Du solltest den Antrag heute abschicken.',
            'Es wäre gut, wenn du den Antrag heute abschickst.'
          ],
          correctIndex: 2,
          explanation: '„Es wäre gut, wenn …“ ist die weichste Form.'
        },
        {
          question: 'Was ist „möchte“?',
          options: ['ein Imperativ', 'die freundliche Form von „will“', 'eine Vergangenheitsform'],
          correctIndex: 1,
          explanation: 'Es ist auch ein Konjunktiv II, klingt aber ganz normal.'
        },
        {
          question: 'Wie lautet der Rat in der Sie-Form?',
          options: ['Sie solltest …', 'Sie sollten …', 'Sie sollen …'],
          correctIndex: 1,
          explanation: 'Sie sollten die Unterlagen per Post schicken.'
        },
        {
          question: 'Welcher Satz passt im Restaurant?',
          options: ['Wir wollen einen Tisch.', 'Wir hätten gern einen Tisch für zwei.', 'Wir wären gern einen Tisch.'],
          correctIndex: 1,
          explanation: 'Vor einem Nomen steht „hätten gern“.'
        },
        {
          question: 'Warum steht bei Wünschen der Konjunktiv II?',
          options: [
            'weil der Wunsch in der Zukunft liegt',
            'weil der Wunsch nicht real ist',
            'weil er höflich sein muss'
          ],
          correctIndex: 1,
          explanation: 'Die Realität ist anders — das zeigt die Form.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Gib einen Rat: Die Person soll die Versicherung anrufen. (mit „du solltest“)',
          correctAnswer: 'Du solltest die Versicherung anrufen.',
          explanation: '„solltest“ + Infinitiv am Ende.'
        },
        {
          prompt: 'Bitte höflich um einen Termin. (mit „ich hätte gern“)',
          correctAnswer: 'Ich hätte gern einen Beratungstermin.',
          explanation: 'Vor einem Nomen steht „hätte gern“.'
        },
        {
          prompt: 'Sag einen Wunsch nach einem Zustand. (mit „ich wäre gern“, besser vorbereitet)',
          correctAnswer: 'Ich wäre gern besser vorbereitet.',
          explanation: 'Vor einem Adjektiv steht „wäre gern“.'
        },
        {
          prompt: 'Sag einen Wunsch mit Infinitiv. (mit „ich würde gern“, früher anfangen)',
          correctAnswer: 'Ich würde gern früher anfangen.',
          explanation: 'Vor einem Infinitiv steht „würde gern“.'
        },
        {
          prompt: 'Gib einen Rat mit „An deiner Stelle“: den Vermieter anrufen.',
          correctAnswer: 'An deiner Stelle würde ich den Vermieter anrufen.',
          explanation: 'Nach „An deiner Stelle“ kommt sofort das Verb.'
        },
        {
          prompt: 'Sag einen starken Wunsch: Du willst mehr Zeit. (mit „Ich wünschte“)',
          correctAnswer: 'Ich wünschte, ich hätte mehr Zeit.',
          explanation: 'Nach „Ich wünschte“ steht der Konjunktiv II.'
        },
        {
          prompt: 'Sag einen Wunsch über die Vergangenheit. (mit „Ich wünschte“, früher anfangen)',
          correctAnswer: 'Ich wünschte, ich hätte früher angefangen.',
          explanation: 'hätte + Partizip II für die Vergangenheit.'
        },
        {
          prompt: 'Gib eine vorsichtige Empfehlung. (mit „Es wäre besser, wenn“, vorher anrufen)',
          correctAnswer: 'Es wäre besser, wenn wir vorher anrufen würden.',
          explanation: '„Es wäre besser, wenn …“ klingt sehr höflich.'
        },
        {
          prompt: 'Bestell im Restaurant für zwei Personen. (mit „wir hätten gern“)',
          correctAnswer: 'Wir hätten gern einen Tisch für zwei Personen.',
          explanation: 'Die normale höfliche Bitte im Restaurant.'
        }
      ]
    },
    reviewCards: [
      { front: 'Höflicher Wunsch nach einer Sache', back: 'Ich hätte gern …' },
      { front: 'Freundlicher Rat', back: 'Du solltest …' },
      { front: 'Die drei „gern“-Muster', back: 'hätte gern + Nomen · wäre gern + Adjektiv · würde gern + Infinitiv' },
      { front: 'Rat von dir selbst', back: 'An deiner Stelle würde ich … — danach sofort das Verb.' },
      { front: 'Sehr vorsichtige Empfehlung', back: 'Es wäre besser, wenn …' },
      { front: 'Starker Wunsch', back: 'Ich wünschte, ich hätte / wäre …' },
      { front: 'Noch stärker', back: 'Wenn ich das nur / bloß früher gewusst hätte!' },
      { front: 'Wunsch über früher', back: 'hätte oder wäre + Partizip II' },
      { front: 'sollten in der Sie-Form', back: 'Sie sollten die Unterlagen per Post schicken.' },
      { front: 'möchte', back: 'Die freundliche Form von „will“ — auch ein Konjunktiv II.' },
      { front: 'müssen oder sollten?', back: 'müssen = Pflicht. sollten = Rat.' },
      { front: 'Warum Konjunktiv II?', back: 'Weil der Wunsch nicht real ist.' }
    ],
    relatedTopics: [
      'b1-konjunktiv-ii-polite',
      'b1-everyday-advice',
      'b1-hypothetical-wenn',
      'b1-wuerde-infinitive-fixed-forms'
    ]
  }),
  createB1Topic({
    id: 'b1-wuerde-infinitive-fixed-forms',
    category: 'Konjunktiv II',
    title: 'würde + Infinitiv und die festen Formen',
    shortDescription: '„würde“ als flexible Lösung — und hätte, wäre, könnte, müsste, sollte auswendig lernen.',
    whyItMatters: 'Damit hast du auf B1 ein einfaches System für fast jeden irrealen Satz.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-hypothetical-wenn', 'b1-wishes-advice-unreal'],
    tags: ['konjunktiv ii', 'würde', 'fixed forms', 'system'],
    lesson: {
      overview: 'Deutsch hat viele Konjunktiv-II-Formen. Auf B1 reichen dir „würde“ + Infinitiv und ein paar feste Formen.',
      coreRule: 'Nimm „würde“ + Infinitiv bei den meisten Verben. Nimm die feste Form bei den häufigen Verben haben, sein, können, müssen und sollen.',
      detailedExplanation: [
        '„würde“ funktioniert wie ein Modalverb: Es wird konjugiert, das Hauptverb steht als Infinitiv am Ende.',
        '„hätte“ und „wäre“ sind besser als „würde haben“ oder „würde sein“.',
        'könnte, müsste und sollte sind sehr häufig — lerne sie auswendig.',
        '„würde“ + Infinitiv passt besonders gut zu regelmäßigen Verben: Ich würde anrufen, kaufen, schreiben.',
        'Benutze „würde“ nicht zu oft, wenn eine kurze feste Form natürlicher ist.',
        'Es gibt also eine einfache Entscheidung: feste Form oder „würde“?',
        'Die Liste der festen Formen ist kurz: hätte, wäre, würde, könnte, müsste, sollte, dürfte und wüsste.',
        'Diese acht Formen decken fast alles ab, was du auf B1 brauchst.',
        'Alle anderen Verben nimmst du einfach mit „würde“ + Infinitiv.',
        'Das ist der große Vorteil: Du musst nicht für jedes Verb eine eigene Form lernen.',
        '„würde“ selbst wird konjugiert: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden.',
        'Es gibt auch alte Formen wie käme, ginge, gäbe oder täte. Sie klingen heute oft literarisch.',
        'Auf B1 musst du sie erkennen, aber nicht selbst benutzen. Nimm ruhig „würde kommen“ statt „käme“.',
        'Eine Ausnahme ist „wüsste“. Diese Form ist im Alltag ganz normal: Ich wüsste gern, wann der Kurs beginnt.',
        'Auch „bräuchte“ hört man sehr oft: Ich bräuchte noch eine Unterschrift.',
        'Im Nebensatz steht „würde“ ganz am Ende: ..., wenn ich mehr Zeit hätte und früher anfangen würde.',
        'Achtung: Bei einem Modalverb brauchst du nie „würde“. Sag „ich könnte“, nicht „ich würde können“.',
        'Kurz gesagt: Feste Form, wenn es eine gibt. Sonst „würde“ + Infinitiv.'
      ],
      structurePatterns: [
        'Ich würde + Infinitiv.',
        'Ich hätte / ich wäre.',
        'Ich könnte / ich müsste / ich sollte.',
        'Wenn …, würde ich …',
        'Die acht festen Formen: hätte, wäre, würde, könnte, müsste, sollte, dürfte, wüsste',
        'würde konjugiert: würde, würdest, würde, würden, würdet, würden',
        'Nebensatz: …, wenn ich früher anfangen würde.',
        'Nie: würde + Modalverb. Immer: könnte, müsste, sollte.'
      ],
      memoryTips: [
        '„würde“ ist die flexible Notlösung — sie passt fast immer.',
        'hätte, wäre, könnte, müsste und sollte sind die kurzen, eleganten Formen.',
        'Acht feste Formen lernen, alles andere mit „würde“ lösen.',
        'Alte Formen wie käme oder ginge nur erkennen, nicht benutzen.',
        'wüsste und bräuchte sind im Alltag ganz normal.',
        'Bei einem Modalverb nie „würde“ dazunehmen.'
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
        },
        {
          mistake: 'Ich würde wissen gern, wann der Kurs beginnt.',
          whyWrong: 'Bei „wissen“ nimmt man die feste Form „wüsste“.',
          correctForm: 'Ich wüsste gern, wann der Kurs beginnt.'
        },
        {
          mistake: 'Ich würde noch eine Unterschrift brauchen.',
          whyWrong: 'Nicht falsch, aber „bräuchte“ ist im Alltag viel üblicher.',
          correctForm: 'Ich bräuchte noch eine Unterschrift.'
        },
        {
          mistake: 'Ich würde sein froh über eine Antwort.',
          whyWrong: 'Bei „sein“ gibt es die feste Form „wäre“.',
          correctForm: 'Ich wäre froh über eine Antwort.'
        },
        {
          mistake: '..., wenn ich würde früher anfangen.',
          whyWrong: 'Im Nebensatz steht „würde“ ganz am Ende.',
          correctForm: '..., wenn ich früher anfangen würde.'
        }
      ],
      examples: [
        { german: 'Ich würde den Kundenservice noch einmal anrufen.', english: 'Der Infinitiv „anrufen“ steht am Ende.', breakdown: 'würde + Infinitiv.' },
        { german: 'Ich hätte gern eine schriftliche Bestätigung.', english: 'Feste Form statt „würde haben“.', breakdown: 'hätte (feste Form).' },
        { german: 'Es wäre besser, vorher zu fragen.', english: 'Feste Form statt „würde sein“.', breakdown: 'wäre (feste Form).' },
        { german: 'Ich könnte morgen früher kommen.', english: 'Feste Form von können.', breakdown: 'könnte (feste Form).' },
        { german: 'Wir müssten die Unterlagen neu hochladen.', english: 'Feste Form von müssen.', breakdown: 'müssten (feste Form).' },
        { german: 'Du solltest den Vertrag nicht sofort unterschreiben.', english: '„solltest“ gibt einen Rat.', breakdown: 'solltest (feste Form).' },
        { german: 'Ich wüsste gern, wann der Kurs beginnt.', english: '„wüsste“ ist im Alltag ganz normal.', breakdown: 'wissen → wüsste.' },
        { german: 'Ich bräuchte noch eine Unterschrift von Ihnen.', english: 'Auch „bräuchte“ hört man sehr oft.', breakdown: 'brauchen → bräuchte.' },
        { german: 'Dürfte ich Sie kurz stören?', english: 'Feste Form von dürfen — sehr höflich.', breakdown: 'dürfen → dürfte.' },
        { german: 'Du würdest mir wirklich helfen.', english: '„würde“ wird ganz normal konjugiert.', breakdown: 'du würdest.' },
        { german: 'Wir würden die Wohnung gern noch einmal besichtigen.', english: 'Der Infinitiv steht ganz am Ende.', breakdown: 'würden + besichtigen.' },
        { german: 'Es wäre schön, wenn Sie früher antworten würden.', english: 'Im Nebensatz steht „würden“ ganz am Ende.', breakdown: 'wäre + würden am Satzende.' },
        { german: 'Ich würde gern früher anfangen, aber es geht nicht.', english: 'würde + gern + Infinitiv ist sehr häufig.', breakdown: 'würde gern + Infinitiv.' },
        { german: 'An deiner Stelle würde ich sofort anrufen.', english: 'Auch beim Rat steht der Infinitiv am Ende.', breakdown: 'würde + anrufen.' },
        { german: 'Wenn ich mehr Zeit hätte, würde ich einen Kurs machen.', english: 'Feste Form im wenn-Satz, „würde“ im Hauptsatz.', breakdown: 'hätte + würde.' },
        { german: 'Ihr würdet das sicher auch so machen.', english: 'Die ihr-Form von „würde“.', breakdown: 'ihr würdet.' },
        { german: 'Er käme gern früher.', english: 'Eine alte Form — du musst sie nur erkennen.', breakdown: 'kommen → käme (literarisch).' },
        { german: 'Er würde gern früher kommen.', english: 'Der gleiche Satz in der normalen B1-Form.', breakdown: 'würde + kommen.' }
      ],
      comparisons: [
        {
          concept: 'Flexibel oder fest?',
          explanation: '„würde“ + Infinitiv passt bei sehr vielen Verben. Bei den häufigen Verben klingt die feste Form natürlicher.'
        },
        {
          concept: 'Die acht festen Formen',
          explanation: 'hätte, wäre, würde, könnte, müsste, sollte, dürfte und wüsste. Mehr brauchst du auf B1 nicht — alles andere läuft über „würde“.'
        },
        {
          concept: 'käme oder würde kommen?',
          explanation: 'Beide sind richtig. „käme“ klingt literarisch, „würde kommen“ ist die normale gesprochene Form. Erkenne die alte Form, benutze die neue.'
        },
        {
          concept: 'Wo steht würde?',
          explanation: 'Im Hauptsatz auf Position 2, der Infinitiv am Ende. Im Nebensatz steht „würde“ selbst ganz am Ende: …, wenn ich anfangen würde.'
        }
      ],
      quickSummary: [
        '„würde“ + Infinitiv ist die flexible Lösung.',
        'Nimm hätte, wäre, könnte, müsste und sollte oft.',
        'Nach „würde“ steht der Infinitiv am Ende.',
        'Vermeide „würde haben“ und „würde sein“.',
        'Acht feste Formen: hätte, wäre, würde, könnte, müsste, sollte, dürfte, wüsste.',
        'wüsste und bräuchte sind im Alltag ganz normal.',
        'Alte Formen wie käme oder ginge nur erkennen.',
        'Bei einem Modalverb nie „würde“ dazunehmen.',
        'Im Nebensatz steht „würde“ ganz am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Was klingt natürlicher: „ich würde sein“ oder „ich wäre“?',
          answer: 'ich wäre',
          explanation: '„wäre“ ist die übliche feste Form.'
        },
        {
          question: 'Nenne die acht festen Formen für B1.',
          answer: 'hätte, wäre, würde, könnte, müsste, sollte, dürfte, wüsste',
          explanation: 'Alles andere läuft über „würde“ + Infinitiv.'
        },
        {
          question: 'Wie entscheidest du zwischen fester Form und „würde“?',
          answer: 'Gibt es eine feste Form? Dann nimm sie. Sonst „würde“.',
          explanation: 'Das ist das ganze System auf B1.'
        },
        {
          question: 'Wie wird „würde“ konjugiert?',
          answer: 'würde, würdest, würde, würden, würdet, würden',
          explanation: 'Es funktioniert wie ein Modalverb.'
        },
        {
          question: 'Wo steht der Infinitiv nach „würde“?',
          answer: 'Ganz am Ende des Satzes.',
          explanation: 'Ich würde morgen beim Amt anrufen.'
        },
        {
          question: 'Wo steht „würde“ im Nebensatz?',
          answer: 'Ganz am Ende.',
          explanation: '..., wenn ich früher anfangen würde.'
        },
        {
          question: 'Braucht ein Modalverb ein „würde“?',
          answer: 'Nein, nie.',
          explanation: 'Sag „ich könnte“, nicht „ich würde können“.'
        },
        {
          question: 'Wie heißt „wissen“ im Konjunktiv II?',
          answer: 'wüsste',
          explanation: 'Ich wüsste gern, wann der Kurs beginnt.'
        },
        {
          question: 'Wie heißt „brauchen“ im Konjunktiv II?',
          answer: 'bräuchte',
          explanation: 'Ich bräuchte noch eine Unterschrift.'
        },
        {
          question: 'Was machst du mit alten Formen wie „käme“ oder „ginge“?',
          answer: 'Erkennen, aber nicht selbst benutzen.',
          explanation: 'Sag lieber „würde kommen“ und „würde gehen“.'
        },
        {
          question: 'Warum ist „würde“ so praktisch?',
          answer: 'Du musst nicht für jedes Verb eine eigene Form lernen.',
          explanation: 'Eine Form deckt fast alle Verben ab.'
        },
        {
          question: 'Welche zwei Formen solltest du nie mit „würde“ bilden?',
          answer: '„würde haben“ und „würde sein“.',
          explanation: 'Dafür gibt es hätte und wäre.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich würde morgen beim Amt ___. (anrufen)',
          answer: 'anrufen',
          explanation: 'Der Infinitiv steht am Ende.'
        },
        {
          sentence: 'Ich ___ gern eine schriftliche Bestätigung. (haben, feste Form)',
          answer: 'hätte',
          explanation: 'Feste Form statt „würde haben“.'
        },
        {
          sentence: 'Es ___ besser, vorher zu fragen. (sein, feste Form)',
          answer: 'wäre',
          explanation: 'Feste Form statt „würde sein“.'
        },
        {
          sentence: 'Ich ___ morgen früher kommen. (können, feste Form)',
          answer: 'könnte',
          explanation: 'Bei einem Modalverb nie „würde“ dazunehmen.'
        },
        {
          sentence: 'Wir ___ die Unterlagen neu hochladen. (müssen, feste Form)',
          answer: 'müssten',
          explanation: 'Feste Form von müssen.'
        },
        {
          sentence: 'Ich ___ gern, wann der Kurs beginnt. (wissen, feste Form)',
          answer: 'wüsste',
          explanation: '„wüsste“ ist im Alltag ganz normal.'
        },
        {
          sentence: 'Ich ___ noch eine Unterschrift von Ihnen. (brauchen, feste Form)',
          answer: 'bräuchte',
          explanation: 'Auch „bräuchte“ hört man sehr oft.'
        },
        {
          sentence: '___ ich Sie kurz stören? (dürfen, feste Form)',
          answer: 'Dürfte',
          explanation: 'Feste Form von dürfen — sehr höflich.'
        },
        {
          sentence: 'Du ___ mir wirklich helfen. (werden, Konjunktiv II)',
          answer: 'würdest',
          explanation: 'Die du-Form von „würde“.'
        },
        {
          sentence: 'Ihr ___ das sicher auch so machen. (werden, Konjunktiv II)',
          answer: 'würdet',
          explanation: 'Die ihr-Form von „würde“.'
        },
        {
          sentence: 'Es wäre schön, wenn Sie früher antworten ___. (werden, Nebensatz)',
          answer: 'würden',
          explanation: 'Im Nebensatz steht „würden“ ganz am Ende.'
        },
        {
          sentence: 'Wenn ich mehr Zeit hätte, ___ ich einen Kurs machen. (werden)',
          answer: 'würde',
          explanation: 'Feste Form im wenn-Satz, „würde“ im Hauptsatz.'
        },
        {
          sentence: 'Wir ___ die Wohnung gern noch einmal besichtigen. (werden)',
          answer: 'würden',
          explanation: 'Der Infinitiv steht ganz am Ende.'
        },
        {
          sentence: 'Du ___ den Vertrag nicht sofort unterschreiben. (sollen, Rat)',
          answer: 'solltest',
          explanation: '„solltest“ gibt einen Rat.'
        }
      ],
      multipleChoice: [
        {
          question: 'Wähle die natürliche feste Form.',
          options: ['Ich würde können kommen.', 'Ich könnte kommen.', 'Ich würde kommen können hätte.'],
          correctIndex: 1,
          explanation: '„könnte“ ist der Konjunktiv II von können.'
        },
        {
          question: 'Welcher Satz klingt natürlicher?',
          options: ['Ich würde gern einen Termin haben.', 'Ich hätte gern einen Termin.', 'Ich würde haben gern einen Termin.'],
          correctIndex: 1,
          explanation: 'Bei „haben“ nimmt man die feste Form „hätte“.'
        },
        {
          question: 'Welcher Satz mit „sein“ klingt natürlicher?',
          options: ['Ich würde froh sein.', 'Ich wäre froh.', 'Ich würde sein froh.'],
          correctIndex: 1,
          explanation: 'Bei „sein“ gibt es die feste Form „wäre“.'
        },
        {
          question: 'Wie viele feste Formen brauchst du auf B1?',
          options: ['drei', 'acht', 'über zwanzig'],
          correctIndex: 1,
          explanation: 'hätte, wäre, würde, könnte, müsste, sollte, dürfte, wüsste.'
        },
        {
          question: 'Welche Form von „wissen“ ist richtig?',
          options: ['würde wissen', 'wüsste', 'wisste'],
          correctIndex: 1,
          explanation: 'Ich wüsste gern, wann der Kurs beginnt.'
        },
        {
          question: 'Welche Form von „brauchen“ hört man im Alltag oft?',
          options: ['bräuchte', 'brauchte', 'würde brauchen'],
          correctIndex: 0,
          explanation: 'Ich bräuchte noch eine Unterschrift.'
        },
        {
          question: 'Wo steht der Infinitiv nach „würde“?',
          options: ['direkt nach „würde“', 'ganz am Ende', 'auf Position 1'],
          correctIndex: 1,
          explanation: 'Ich würde morgen beim Amt anrufen.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., wenn ich würde früher anfangen.',
            '..., wenn ich früher anfangen würde.',
            '..., wenn würde ich früher anfangen.'
          ],
          correctIndex: 1,
          explanation: 'Im Nebensatz steht „würde“ ganz am Ende.'
        },
        {
          question: 'Was machst du mit der Form „käme“?',
          options: [
            'immer statt „würde kommen“ benutzen',
            'erkennen, aber „würde kommen“ sagen',
            'sie ist falsch'
          ],
          correctIndex: 1,
          explanation: '„käme“ klingt literarisch; „würde kommen“ ist die normale Form.'
        },
        {
          question: 'Welche Form passt für „du“?',
          options: ['du würde', 'du würdest', 'du würdet'],
          correctIndex: 1,
          explanation: 'würde, würdest, würde, würden, würdet, würden.'
        },
        {
          question: 'Welche Form passt für „ihr“?',
          options: ['ihr würden', 'ihr würdet', 'ihr würdest'],
          correctIndex: 1,
          explanation: 'Die ihr-Form endet auf -et.'
        },
        {
          question: 'Warum ist „würde“ so praktisch?',
          options: [
            'Es ist höflicher als alle anderen Formen.',
            'Man muss nicht für jedes Verb eine eigene Form lernen.',
            'Es steht immer am Satzanfang.'
          ],
          correctIndex: 1,
          explanation: 'Eine Form deckt fast alle Verben ab.'
        },
        {
          question: 'Welche Kombination ist immer falsch?',
          options: ['würde + Infinitiv', 'würde + Modalverb', 'hätte + gern'],
          correctIndex: 1,
          explanation: 'Modalverben haben eigene Formen: könnte, müsste, sollte.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Es wäre schön, wenn Sie würden früher antworten.',
            'Es wäre schön, wenn Sie früher antworten würden.',
            'Es würde schön sein, wenn Sie früher antworten würden.'
          ],
          correctIndex: 1,
          explanation: 'Feste Form „wäre“ im Hauptsatz, „würden“ am Ende des Nebensatzes.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Sag: Du würdest eine E-Mail schreiben. (mit „ich“)',
          correctAnswer: 'Ich würde eine E-Mail schreiben.',
          explanation: '„würde“ + Infinitiv am Ende.'
        },
        {
          prompt: 'Sag mit „würde“: Du rufst den Kundenservice noch einmal an.',
          correctAnswer: 'Ich würde den Kundenservice noch einmal anrufen.',
          explanation: 'Der Infinitiv steht ganz am Ende.'
        },
        {
          prompt: 'Sag mit der festen Form: Du möchtest eine schriftliche Bestätigung.',
          correctAnswer: 'Ich hätte gern eine schriftliche Bestätigung.',
          explanation: 'Bei „haben“ nimmt man „hätte“, nicht „würde haben“.'
        },
        {
          prompt: 'Sag mit der festen Form: Du könntest morgen früher kommen.',
          correctAnswer: 'Ich könnte morgen früher kommen.',
          explanation: 'Bei einem Modalverb nie „würde“ dazunehmen.'
        },
        {
          prompt: 'Sag mit „wüsste“: Du willst wissen, wann der Kurs beginnt.',
          correctAnswer: 'Ich wüsste gern, wann der Kurs beginnt.',
          explanation: '„wüsste“ ist im Alltag ganz normal.'
        },
        {
          prompt: 'Sag mit „bräuchte“: Du brauchst noch eine Unterschrift.',
          correctAnswer: 'Ich bräuchte noch eine Unterschrift.',
          explanation: 'Die feste Form von brauchen.'
        },
        {
          prompt: 'Bau den Nebensatz: Es wäre schön. Bedingung: Sie antworten früher.',
          correctAnswer: 'Es wäre schön, wenn Sie früher antworten würden.',
          explanation: 'Im Nebensatz steht „würden“ ganz am Ende.'
        },
        {
          prompt: 'Sag mit „würden“: Ihr besichtigt die Wohnung gern noch einmal.',
          correctAnswer: 'Wir würden die Wohnung gern noch einmal besichtigen.',
          explanation: 'würden + Infinitiv am Ende.'
        },
        {
          prompt: 'Sag den literarischen Satz normal: Er käme gern früher.',
          correctAnswer: 'Er würde gern früher kommen.',
          explanation: '„würde kommen“ ist die normale B1-Form.'
        }
      ]
    },
    reviewCards: [
      { front: 'Satzbau mit „würde“', back: 'würde + Infinitiv am Ende' },
      { front: 'Die wichtigsten festen Formen', back: 'hätte, wäre, könnte, müsste, sollte' },
      { front: 'Die acht Formen für B1', back: 'hätte · wäre · würde · könnte · müsste · sollte · dürfte · wüsste' },
      { front: 'Das ganze System', back: 'Feste Form, wenn es eine gibt. Sonst würde + Infinitiv.' },
      { front: 'würde konjugiert', back: 'würde, würdest, würde, würden, würdet, würden' },
      { front: 'Nie kombinieren', back: 'würde + Modalverb. Sag „ich könnte“, nicht „ich würde können“.' },
      { front: 'Nie sagen', back: '„würde haben“ und „würde sein“ — dafür gibt es hätte und wäre.' },
      { front: 'wüsste', back: 'Ich wüsste gern, wann der Kurs beginnt.' },
      { front: 'bräuchte', back: 'Ich bräuchte noch eine Unterschrift.' },
      { front: 'Alte Formen', back: 'käme, ginge, gäbe, täte — nur erkennen, nicht benutzen.' },
      { front: 'würde im Nebensatz', back: 'Ganz am Ende: …, wenn ich anfangen würde.' },
      { front: 'Der Vorteil', back: 'Eine Form für fast alle Verben — kein Auswendiglernen.' }
    ],
    relatedTopics: [
      'b1-konjunktiv-ii-polite',
      'b1-hypothetical-wenn',
      'b1-wishes-advice-unreal',
      'b1-modal-praeteritum'
    ]
  }),
  createB1Topic({
    id: 'b1-passive-present-praeteritum',
    category: 'Passive Voice',
    title: 'Vorgangspassiv: Präsens und Präteritum',
    shortDescription: 'werden + Partizip II — der Blick auf das, was mit einer Sache passiert.',
    whyItMatters: 'Das Passiv steht überall in offiziellen Briefen, Formularen, Anleitungen und Service-Nachrichten.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['a2-perfekt-depth', 'b1-regular-praeteritum'],
    tags: ['passive voice', 'werden', 'official German', 'vorgangspassiv'],
    lesson: {
      overview: 'Das Vorgangspassiv beschreibt eine Handlung aus der Sicht der Sache — nicht aus der Sicht der Person.',
      coreRule: 'Präsens: werden + Partizip II. Präteritum: wurde/wurden + Partizip II.',
      detailedExplanation: [
        'Aktiv: Der Mitarbeiter prüft den Antrag. Passiv: Der Antrag wird geprüft.',
        'Das alte Objekt wird zum Subjekt des Passivsatzes.',
        'Wer die Handlung macht, ist oft nicht wichtig oder gar nicht bekannt.',
        'Im Präsens: wird / werden. Das Formular wird ausgefüllt.',
        'Im Präteritum: wurde / wurden. Der Antrag wurde geprüft.',
        'So baust du einen Passivsatz in drei Schritten. Erstens: Nimm das Akkusativ-Objekt aus dem Aktivsatz.',
        'Zweitens: Mach es zum Subjekt im Nominativ. Aus „den Antrag“ wird „der Antrag“.',
        'Drittens: Nimm werden in der richtigen Form plus das Partizip II am Ende.',
        'Die Formen von werden im Präsens: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.',
        'Im Präteritum: ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden.',
        'Achtung: „werden“ hat hier nichts mit der Zukunft zu tun. Es ist nur das Hilfsverb für das Passiv.',
        'Das Partizip II steht immer ganz am Ende des Satzes.',
        'Willst du doch sagen, wer handelt, nimm „von“ + Dativ: Der Schaden wurde von der Versicherung geprüft.',
        'Für ein Mittel oder eine Ursache nimmt man „durch“ + Akkusativ: Der Brief wurde durch einen Fehler verzögert.',
        'Aber Achtung: In den meisten offiziellen Sätzen fehlt die Person ganz. Das ist der Sinn des Passivs.',
        'Nur Verben mit einem Akkusativ-Objekt können ein normales Passiv bilden.',
        'Verben wie helfen, danken oder gefallen haben kein Akkusativ-Objekt. Sie bilden das Passiv anders.',
        'Man sagt dann zum Beispiel: Mir wurde geholfen. Hier gibt es kein Subjekt im Nominativ.',
        'Im Nebensatz steht das konjugierte „wird“ oder „wurde“ ganz am Ende: ..., weil der Antrag geprüft wird.'
      ],
      structurePatterns: [
        'Subjekt + wird + Partizip II.',
        'Subjekt + wurde + Partizip II.',
        'Plural: Die Dokumente werden/wurden geprüft.',
        'Wer? (optional): von + Dativ',
        'Mittel oder Ursache: durch + Akkusativ',
        'werden Präsens: werde, wirst, wird, werden, werdet, werden',
        'werden Präteritum: wurde, wurdest, wurde, wurden, wurdet, wurden',
        'Nebensatz: …, weil der Antrag geprüft wird.',
        'Dativ-Verb: Mir wurde geholfen.'
      ],
      memoryTips: [
        'Frag im Passiv immer: Was passiert mit der Sache?',
        '„werden“ trägt die Zeit, das Partizip trägt die Handlung.',
        'Drei Schritte: Akkusativ-Objekt → Subjekt → werden + Partizip II.',
        '„werden“ heißt hier nicht Zukunft. Es ist nur das Passiv-Hilfsverb.',
        'Person: von + Dativ. Ursache: durch + Akkusativ.',
        'Nur Verben mit Akkusativ-Objekt bilden das normale Passiv.'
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
        },
        {
          mistake: 'Der Antrag wird von der Mitarbeiterin prüfen.',
          whyWrong: 'Nach „werden“ steht das Partizip II, nicht der Infinitiv.',
          correctForm: 'Der Antrag wird von der Mitarbeiterin geprüft.'
        },
        {
          mistake: 'Der Antrag wurde von die Mitarbeiterin geprüft.',
          whyWrong: '„von“ verlangt immer den Dativ.',
          correctForm: 'Der Antrag wurde von der Mitarbeiterin geprüft.'
        },
        {
          mistake: 'Die Dokumente wird hochgeladen.',
          whyWrong: 'Im Plural heißt das Hilfsverb „werden“.',
          correctForm: 'Die Dokumente werden hochgeladen.'
        },
        {
          mistake: 'Der Antrag wird morgen geprüft werden.',
          whyWrong: 'Hier steht „werden“ doppelt. Für das Passiv reicht eine Form.',
          correctForm: 'Der Antrag wird morgen geprüft.'
        },
        {
          mistake: '..., weil der Antrag wird geprüft.',
          whyWrong: 'Im Nebensatz steht das konjugierte Verb ganz am Ende.',
          correctForm: '..., weil der Antrag geprüft wird.'
        }
      ],
      examples: [
        { german: 'Das Formular wird ausgefüllt.', english: 'Wer es ausfüllt, ist nicht wichtig.', breakdown: 'Passiv Präsens: wird + Partizip II.' },
        { german: 'Der Antrag wird geprüft.', english: 'Das Objekt aus dem Aktivsatz ist jetzt das Subjekt.', breakdown: 'wird + geprüft.' },
        { german: 'Die Dokumente werden hochgeladen.', english: 'Im Plural heißt es „werden“.', breakdown: 'Plural: werden + Partizip II.' },
        { german: 'Der Vertrag wurde gestern unterschrieben.', english: 'Im Präteritum heißt es „wurde“.', breakdown: 'wurde + unterschrieben.' },
        { german: 'Die Rechnung wurde automatisch bezahlt.', english: 'Auch hier: niemand wird als Person genannt.', breakdown: 'wurde + bezahlt.' },
        { german: 'Der Schaden wurde von der Versicherung geprüft.', english: 'Wenn du sagen willst, WER es macht: von + Dativ.', breakdown: 'von + Dativ (optional).' },
        { german: 'Der Mitarbeiter prüft den Antrag.', english: 'Der Aktivsatz: Die Person steht im Mittelpunkt.', breakdown: 'Aktiv: Subjekt + Verb + Akkusativ-Objekt.' },
        { german: 'Der Antrag wird vom Mitarbeiter geprüft.', english: 'Der gleiche Inhalt im Passiv. vom = von dem.', breakdown: 'von + Dativ maskulin → vom.' },
        { german: 'Die Wohnung wird jeden Freitag geputzt.', english: 'Eine regelmäßige Handlung im Passiv Präsens.', breakdown: 'wird + geputzt.' },
        { german: 'Die Heizung wurde letzte Woche repariert.', english: 'Verben auf -ieren haben kein „ge-“ im Partizip.', breakdown: 'wurde + repariert.' },
        { german: 'Die Briefe wurden gestern verschickt.', english: 'Plural im Präteritum: wurden.', breakdown: 'wurden + verschickt.' },
        { german: 'Der Brief wurde durch einen Fehler verzögert.', english: 'Für eine Ursache nimmt man „durch“ + Akkusativ.', breakdown: 'durch + Akkusativ.' },
        { german: 'Mir wurde im Amt schnell geholfen.', english: '„helfen“ hat kein Akkusativ-Objekt — deshalb bleibt „mir“ im Dativ.', breakdown: 'Dativ-Verb im Passiv.' },
        { german: 'Das Paket wird morgen geliefert.', english: 'Ein typischer Satz aus einer Service-Nachricht.', breakdown: 'wird + geliefert.' },
        { german: 'Die Formulare werden im Büro abgegeben.', english: 'Trennbare Verben bleiben im Partizip zusammen.', breakdown: 'abgeben → abgegeben.' },
        { german: 'Ich weiß, dass der Antrag heute bearbeitet wird.', english: 'Im Nebensatz steht „wird“ ganz am Ende.', breakdown: 'bearbeitet wird.' },
        { german: 'Die Tür wurde von einem Nachbarn geöffnet.', english: 'Hier ist die Person doch wichtig — also von + Dativ.', breakdown: 'von einem Nachbarn.' },
        { german: 'Hier wird nicht geraucht.', english: 'Ein Passivsatz ganz ohne Subjekt — typisch für Regeln.', breakdown: 'wird + geraucht.' }
      ],
      comparisons: [
        {
          concept: 'Aktiv oder Passiv?',
          explanation: 'Im Aktiv steht die Person im Mittelpunkt. Im Passiv steht das, was mit der Sache passiert.'
        },
        {
          concept: 'Die drei Schritte',
          explanation: 'Aktiv: Der Mitarbeiter prüft den Antrag. 1. Nimm „den Antrag“. 2. Mach daraus „der Antrag“. 3. wird + geprüft. Fertig: Der Antrag wird geprüft.'
        },
        {
          concept: 'von oder durch?',
          explanation: 'von + Dativ für eine Person: von der Versicherung geprüft. durch + Akkusativ für eine Ursache oder ein Mittel: durch einen Fehler verzögert.'
        },
        {
          concept: 'werden — Passiv oder Zukunft?',
          explanation: 'Mit Partizip II ist es Passiv: Der Antrag wird geprüft. Mit Infinitiv ist es Zukunft: Ich werde den Antrag prüfen.'
        }
      ],
      quickSummary: [
        'Passiv Präsens: wird/werden + Partizip II.',
        'Passiv Präteritum: wurde/wurden + Partizip II.',
        'Das alte Objekt wird zum Subjekt.',
        'Sehr häufig in offiziellen Texten.',
        'Das Partizip II steht immer am Satzende.',
        'Person: von + Dativ. Ursache: durch + Akkusativ.',
        'Nur Verben mit Akkusativ-Objekt bilden das normale Passiv.',
        'Dativ-Verben: Mir wurde geholfen.',
        'Im Nebensatz steht wird/wurde ganz am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie heißt der Passivsatz zu „Die Nachbarn organisieren den Hofflohmarkt"?',
          answer: 'Der Hofflohmarkt wird von den Nachbarn organisiert.',
          explanation: 'Akkusativ-Objekt wird Subjekt, Handelnde mit von + Dativ.'
        },
        {
          question: 'Präsens oder Präteritum: „Das Netzwerk ___ 2015 gegründet"?',
          answer: 'wurde — Präteritum, weil eine Jahreszahl dabeisteht.',
          explanation: 'Eine Zeitangabe in der Vergangenheit zieht das Präteritum nach sich.'
        },
        {
          question: 'Warum sagt man „Bezahlt wird nichts" und nicht „Man bezahlt nichts"?',
          answer: 'Weil der Vorgang wichtig ist und nicht, wer handelt.',
          explanation: 'Beides ist richtig; das Passiv betont die Handlung selbst.'
        },
        {
          question: 'Wie nennt man die Person, die im Passivsatz handelt, wenn man sie doch nennt?',
          answer: 'Mit von + Dativ: von allen Nachbarn.',
          explanation: 'von + Dativ ist die übliche Form dafür.'
        },
        {
          question: 'Wie heißt der Passivsatz zu „Der Mitarbeiter prüft den Antrag“?',
          answer: 'Der Antrag wird geprüft.',
          explanation: 'Das alte Objekt wird zum Subjekt.'
        },
        {
          question: 'Welche drei Schritte brauchst du für ein Passiv?',
          answer: 'Akkusativ-Objekt nehmen, zum Subjekt machen, werden + Partizip II.',
          explanation: 'den Antrag → der Antrag → wird geprüft.'
        },
        {
          question: 'Wie heißt das Hilfsverb im Vorgangspassiv?',
          answer: 'werden',
          explanation: 'Nicht „sein“ — das wäre etwas anderes.'
        },
        {
          question: 'Wo steht das Partizip II im Passivsatz?',
          answer: 'Ganz am Ende.',
          explanation: 'Der Vertrag wurde gestern unterschrieben.'
        },
        {
          question: 'Wie lauten die Präsensformen von „werden“?',
          answer: 'werde, wirst, wird, werden, werdet, werden',
          explanation: 'Im Plural heißt es „werden“.'
        },
        {
          question: 'Wie lauten die Präteritumformen von „werden“?',
          answer: 'wurde, wurdest, wurde, wurden, wurdet, wurden',
          explanation: 'Der Antrag wurde geprüft.'
        },
        {
          question: 'Wie sagst du, WER die Handlung macht?',
          answer: 'Mit „von“ + Dativ.',
          explanation: 'Der Schaden wurde von der Versicherung geprüft.'
        },
        {
          question: 'Welche Präposition nimmst du für eine Ursache?',
          answer: '„durch“ + Akkusativ.',
          explanation: 'Der Brief wurde durch einen Fehler verzögert.'
        },
        {
          question: 'Welche Verben können ein normales Passiv bilden?',
          answer: 'Nur Verben mit einem Akkusativ-Objekt.',
          explanation: 'helfen und danken bilden es anders.'
        },
        {
          question: 'Wie heißt das Passiv von „Jemand hat mir geholfen“?',
          answer: 'Mir wurde geholfen.',
          explanation: '„helfen“ hat kein Akkusativ-Objekt, also bleibt „mir“ im Dativ.'
        },
        {
          question: 'Wo steht „wird“ im Nebensatz?',
          answer: 'Ganz am Ende.',
          explanation: '..., weil der Antrag geprüft wird.'
        },
        {
          question: 'Woran erkennst du Passiv und nicht Zukunft?',
          answer: 'Am Partizip II. Bei Zukunft steht ein Infinitiv.',
          explanation: 'wird geprüft = Passiv. wird prüfen = Zukunft.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Umsonstschrank ___ von allen Bewohnerinnen und Bewohnern genutzt.',
          answer: 'wird',
          explanation: 'Singular „der Schrank" + Präsens: wird genutzt.'
        },
        {
          sentence: 'Die Idee ___ damals bei einem Hoffest entwickelt.',
          answer: 'wurde',
          explanation: '„damals" verlangt das Präteritum: wurde entwickelt.'
        },
        {
          sentence: 'Im Supermarkt ___ jeden Tag viele Lebensmittel weggeworfen.',
          answer: 'werden',
          explanation: 'Plural „Lebensmittel" + Präsens: werden weggeworfen.'
        },
        {
          sentence: 'Ein Waschplatz für Fahrräder ___ letztes Jahr eingerichtet.',
          answer: 'wurde',
          explanation: 'Singular + Vergangenheit: wurde eingerichtet.'
        },
        {
          sentence: 'Gebrauchte Kleider ___ auf dem Hofflohmarkt getauscht.',
          answer: 'werden',
          explanation: 'Plural + Präsens: werden getauscht.'
        },
        {
          sentence: 'Das Fahrrad ___ am Wochenende von einem Nachbarn repariert.',
          answer: 'wird',
          explanation: 'Singular + Präsens: wird repariert.'
        },
        {
          sentence: 'Das Formular ___ ausgefüllt.',
          answer: 'wird',
          explanation: 'Passiv Präsens: wird + Partizip II.'
        },
        {
          sentence: 'Die Dokumente ___ hochgeladen. (Passiv Präsens, Plural)',
          answer: 'werden',
          explanation: 'Im Plural heißt das Hilfsverb „werden“.'
        },
        {
          sentence: 'Der Vertrag ___ gestern unterschrieben. (Passiv Präteritum)',
          answer: 'wurde',
          explanation: 'wurde + Partizip II.'
        },
        {
          sentence: 'Die Briefe ___ gestern verschickt. (Passiv Präteritum, Plural)',
          answer: 'wurden',
          explanation: 'Plural im Präteritum: wurden.'
        },
        {
          sentence: 'Der Antrag wird von der Mitarbeiterin ___. (prüfen, Partizip II)',
          answer: 'geprüft',
          explanation: 'Nach „werden“ steht das Partizip II.'
        },
        {
          sentence: 'Die Heizung wurde letzte Woche ___. (reparieren, Partizip II)',
          answer: 'repariert',
          explanation: 'Verben auf -ieren haben kein „ge-“.'
        },
        {
          sentence: 'Der Schaden wurde ___ der Versicherung geprüft. (Person)',
          answer: 'von',
          explanation: '„von“ + Dativ nennt die handelnde Person.'
        },
        {
          sentence: 'Der Brief wurde ___ einen Fehler verzögert. (Ursache)',
          answer: 'durch',
          explanation: '„durch“ + Akkusativ nennt die Ursache.'
        },
        {
          sentence: 'Der Antrag wurde von ___ Mitarbeiterin geprüft. (die Mitarbeiterin)',
          answer: 'der',
          explanation: '„von“ verlangt den Dativ.'
        },
        {
          sentence: '___ wurde im Amt schnell geholfen. (ich, Dativ)',
          answer: 'Mir',
          explanation: '„helfen“ hat kein Akkusativ-Objekt.'
        },
        {
          sentence: 'Die Formulare werden im Büro ___. (abgeben, Partizip II)',
          answer: 'abgegeben',
          explanation: 'Trennbare Verben bleiben im Partizip zusammen.'
        },
        {
          sentence: 'Ich weiß, dass der Antrag heute bearbeitet ___. (Passiv Präsens)',
          answer: 'wird',
          explanation: 'Im Nebensatz steht „wird“ ganz am Ende.'
        },
        {
          sentence: 'Das Paket ___ morgen geliefert. (Passiv Präsens)',
          answer: 'wird',
          explanation: 'Ein typischer Satz aus einer Service-Nachricht.'
        },
        {
          sentence: 'Hier ___ nicht geraucht. (Passiv Präsens, Regel)',
          answer: 'wird',
          explanation: 'Ein Passivsatz ganz ohne Subjekt.'
        }
      ],
      multipleChoice: [
        {
          question: 'Im Hof: „Der Hofflohmarkt ___ jedes Jahr im Mai organisiert."',
          options: ['wird', 'ist', 'hat'],
          correctIndex: 0,
          explanation: 'Gegenwart und Vorgangspassiv: werden im Präsens + Partizip II.'
        },
        {
          question: '„Das Netzwerk ___ 2015 gegründet." — Welche Form passt?',
          options: ['wird', 'wurde', 'worden'],
          correctIndex: 1,
          explanation: 'Die Jahreszahl zeigt Vergangenheit, also werden im Präteritum: wurde gegründet.'
        },
        {
          question: '„Die Blumen ___ während meiner Abwesenheit gegossen."',
          options: ['wird', 'werden', 'wurden'],
          correctIndex: 1,
          explanation: '„Die Blumen" ist Plural und es geht um eine Absprache für jetzt: werden gegossen.'
        },
        {
          question: 'Welcher Satz ist der Passivsatz zu „Alle Nachbarn nutzen das Lastenfahrrad"?',
          options: ['Das Lastenfahrrad wird von allen Nachbarn genutzt.', 'Das Lastenfahrrad nutzt alle Nachbarn.', 'Alle Nachbarn werden das Lastenfahrrad genutzt.'],
          correctIndex: 0,
          explanation: 'Das Akkusativ-Objekt „das Lastenfahrrad" wird zum Subjekt; die Handelnden kommen mit von + Dativ.'
        },
        {
          question: '„Im Repair-Café ___ defekte Geräte repariert."',
          options: ['wird', 'werden', 'wurde'],
          correctIndex: 1,
          explanation: '„defekte Geräte" ist Plural, also werden.'
        },
        {
          question: 'Warum steht hier das Passiv: „Bezahlt wird nichts."?',
          options: ['Weil unwichtig ist, wer nicht bezahlt.', 'Weil der Satz höflicher klingt.', 'Weil „nichts" immer ein Passiv verlangt.'],
          correctIndex: 0,
          explanation: 'Das Passiv rückt den Vorgang in den Vordergrund und lässt die handelnde Person weg.'
        },
        {
          question: 'Welcher Satz steht im Passiv Präteritum?',
          options: ['Der Antrag wird geprüft.', 'Der Antrag wurde geprüft.', 'Der Antrag ist geprüft.'],
          correctIndex: 1,
          explanation: 'wurde + Partizip II = Passiv Präteritum.'
        },
        {
          question: 'Welches Hilfsverb braucht das Vorgangspassiv?',
          options: ['sein', 'werden', 'haben'],
          correctIndex: 1,
          explanation: 'Das Formular wird geprüft.'
        },
        {
          question: 'Was passiert mit dem Akkusativ-Objekt im Passiv?',
          options: [
            'Es bleibt im Akkusativ.',
            'Es wird zum Subjekt im Nominativ.',
            'Es fällt weg.'
          ],
          correctIndex: 1,
          explanation: 'den Antrag → der Antrag.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Der Antrag wird von der Mitarbeiterin prüfen.',
            'Der Antrag wird von der Mitarbeiterin geprüft.',
            'Der Antrag wird von der Mitarbeiterin zu prüfen.'
          ],
          correctIndex: 1,
          explanation: 'Nach „werden“ steht das Partizip II.'
        },
        {
          question: 'Welche Präposition nennt die handelnde Person?',
          options: ['durch + Akkusativ', 'von + Dativ', 'mit + Dativ'],
          correctIndex: 1,
          explanation: 'von der Versicherung geprüft.'
        },
        {
          question: 'Welche Präposition nennt eine Ursache?',
          options: ['von + Dativ', 'durch + Akkusativ', 'für + Akkusativ'],
          correctIndex: 1,
          explanation: 'durch einen Fehler verzögert.'
        },
        {
          question: 'Welcher Satz ist Passiv, welcher Zukunft?',
          options: [
            'Ich werde den Antrag prüfen. = Passiv',
            'Der Antrag wird geprüft. = Passiv',
            'Beide sind Passiv.'
          ],
          correctIndex: 1,
          explanation: 'Partizip II = Passiv. Infinitiv = Zukunft.'
        },
        {
          question: 'Welcher Satz im Plural ist richtig?',
          options: ['Die Dokumente wird hochgeladen.', 'Die Dokumente werden hochgeladen.', 'Die Dokumente wurde hochgeladen.'],
          correctIndex: 1,
          explanation: 'Im Plural heißt es „werden“.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil der Antrag wird geprüft.',
            '..., weil der Antrag geprüft wird.',
            '..., weil wird der Antrag geprüft.'
          ],
          correctIndex: 1,
          explanation: 'Im Nebensatz steht das konjugierte Verb am Ende.'
        },
        {
          question: 'Welches Verb kann KEIN normales Passiv bilden?',
          options: ['prüfen', 'helfen', 'unterschreiben', 'liefern'],
          correctIndex: 1,
          explanation: '„helfen“ hat kein Akkusativ-Objekt: Mir wurde geholfen.'
        },
        {
          question: 'Wie heißt das Passiv von „Jemand hat mir geholfen“?',
          options: ['Ich wurde geholfen.', 'Mir wurde geholfen.', 'Mich wurde geholfen.'],
          correctIndex: 1,
          explanation: 'Bei Dativ-Verben bleibt die Person im Dativ.'
        },
        {
          question: 'Wo steht das Partizip II?',
          options: ['auf Position 2', 'direkt nach dem Subjekt', 'ganz am Ende'],
          correctIndex: 2,
          explanation: 'Der Vertrag wurde gestern unterschrieben.'
        },
        {
          question: 'Welcher Satz ist eine typische Regel im Passiv?',
          options: ['Hier raucht man nicht.', 'Hier wird nicht geraucht.', 'Hier ist nicht geraucht.'],
          correctIndex: 1,
          explanation: 'Ein Passivsatz ganz ohne Subjekt.'
        },
        {
          question: 'Welcher Satz mit „von“ ist richtig?',
          options: [
            'Der Antrag wurde von die Mitarbeiterin geprüft.',
            'Der Antrag wurde von der Mitarbeiterin geprüft.',
            'Der Antrag wurde von dem Mitarbeiterin geprüft.'
          ],
          correctIndex: 1,
          explanation: '„von“ verlangt den Dativ: von der Mitarbeiterin.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bilden Sie den Passivsatz im Präsens.',
          correctAnswer: 'Das Lastenfahrrad wird von allen Familien genutzt',
          explanation: 'Subjekt, dann werden, dann von + Dativ, Partizip II am Ende.'
        },
        {
          prompt: 'Sag im Passiv: Jemand hat den Vertrag gestern unterschrieben. (Präteritum)',
          correctAnswer: 'Der Vertrag wurde gestern unterschrieben.',
          explanation: 'wurde + unterschrieben.'
        },
        {
          prompt: 'Sag im Passiv Präsens: Der Mitarbeiter prüft den Antrag.',
          correctAnswer: 'Der Antrag wird geprüft.',
          explanation: 'Das Akkusativ-Objekt wird zum Subjekt.'
        },
        {
          prompt: 'Sag im Passiv Präsens: Jemand füllt das Formular aus.',
          correctAnswer: 'Das Formular wird ausgefüllt.',
          explanation: 'Trennbares Verb: ausgefüllt am Ende.'
        },
        {
          prompt: 'Sag im Passiv Präsens: Jemand lädt die Dokumente hoch.',
          correctAnswer: 'Die Dokumente werden hochgeladen.',
          explanation: 'Plural: werden + Partizip II.'
        },
        {
          prompt: 'Sag im Passiv Präteritum: Jemand hat die Heizung repariert.',
          correctAnswer: 'Die Heizung wurde repariert.',
          explanation: 'wurde + repariert, ohne „ge-“.'
        },
        {
          prompt: 'Sag im Passiv mit „von“: Die Versicherung prüfte den Schaden.',
          correctAnswer: 'Der Schaden wurde von der Versicherung geprüft.',
          explanation: 'von + Dativ nennt die handelnde Person.'
        },
        {
          prompt: 'Sag im Passiv Präteritum: Jemand hat die Briefe gestern verschickt.',
          correctAnswer: 'Die Briefe wurden gestern verschickt.',
          explanation: 'Plural im Präteritum: wurden.'
        },
        {
          prompt: 'Sag im Passiv: Jemand hat mir im Amt schnell geholfen.',
          correctAnswer: 'Mir wurde im Amt schnell geholfen.',
          explanation: '„helfen“ hat kein Akkusativ-Objekt.'
        },
        {
          prompt: 'Bau den Nebensatz: Ich weiß das. Der Antrag wird heute bearbeitet.',
          correctAnswer: 'Ich weiß, dass der Antrag heute bearbeitet wird.',
          explanation: 'Im Nebensatz steht „wird“ ganz am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Passiv Präsens', back: 'werden + Partizip II' },
      { front: 'Passiv Präteritum', back: 'wurde/wurden + Partizip II' },
      { front: 'Die drei Schritte', back: 'Akkusativ-Objekt → Subjekt im Nominativ → werden + Partizip II' },
      { front: 'werden Präsens', back: 'werde, wirst, wird, werden, werdet, werden' },
      { front: 'werden Präteritum', back: 'wurde, wurdest, wurde, wurden, wurdet, wurden' },
      { front: 'Wo steht das Partizip?', back: 'Immer ganz am Satzende.' },
      { front: 'Wer handelt?', back: 'von + Dativ: von der Versicherung geprüft' },
      { front: 'Ursache oder Mittel', back: 'durch + Akkusativ: durch einen Fehler verzögert' },
      { front: 'Welche Verben?', back: 'Nur Verben mit Akkusativ-Objekt bilden das normale Passiv.' },
      { front: 'Dativ-Verben', back: 'Mir wurde geholfen. — kein Subjekt im Nominativ' },
      { front: 'Im Nebensatz', back: '…, weil der Antrag geprüft wird.' },
      { front: 'Passiv oder Zukunft?', back: 'wird geprüft = Passiv · wird prüfen = Zukunft' }
    ],
    relatedTopics: [
      'b1-passive-perfect',
      'b1-passive-with-modals',
      'b1-man-vs-passive',
      'b1-narrative-past-written'
    ]
  }),
  createB1Topic({
    id: 'b1-passive-perfect',
    category: 'Passive Voice',
    title: 'Das Perfekt Passiv — der Anfang',
    shortDescription: 'Formen wie „ist geprüft worden“ erkennen und verstehen.',
    whyItMatters: 'Das Perfekt Passiv hörst du in Statusmeldungen und liest es in Nachrichten über abgeschlossene Vorgänge.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['b1-passive-present-praeteritum'],
    tags: ['passive voice', 'perfekt', 'worden', 'zustandspassiv'],
    lesson: {
      overview: 'Das Perfekt Passiv sagt: Der Vorgang ist fertig.',
      coreRule: 'ist/sind + Partizip II + worden.',
      detailedExplanation: [
        'Passiv Präsens: Der Antrag wird geprüft.',
        'Passiv Perfekt: Der Antrag ist geprüft worden.',
        '„worden“ ist das spezielle Passiv-Partizip von „werden“. Hier steht NIE „geworden“.',
        'Im Plural: sind. Die Unterlagen sind geprüft worden.',
        'Auf B1 musst du diese Form vor allem erkennen — du musst sie nicht ständig selbst benutzen.',
        'Merke dir die Reihenfolge am Satzende: erst das Partizip der Handlung, dann „worden“.',
        'Also: ist geprüft worden. Nicht: ist worden geprüft.',
        'Das Hilfsverb ist immer „sein“, nie „haben“. Auch bei Verben, die sonst „haben“ nehmen.',
        'Aktiv: Ich habe den Antrag geprüft. Passiv Perfekt: Der Antrag ist geprüft worden.',
        'Es gibt auch das Plusquamperfekt Passiv: war + Partizip II + worden.',
        'Beispiel: Der Antrag war schon geprüft worden, als ich anrief.',
        'Sehr wichtig ist der Unterschied zwischen Vorgang und Zustand.',
        'Vorgangspassiv mit „werden“: Die Tür wird geöffnet. Da passiert gerade etwas.',
        'Zustandspassiv mit „sein“: Die Tür ist geöffnet. Das ist das Ergebnis.',
        'Deshalb heißt es: Der Antrag ist geprüft worden (Vorgang fertig) — aber: Der Antrag ist geprüft (Zustand jetzt).',
        'Ein guter Test: Steht „worden“ dabei? Dann geht es um den Vorgang.',
        'Im Nebensatz rutscht das Hilfsverb „ist“ nach vorn, vor die beiden Partizipien.',
        'Also: ..., weil der Antrag schon geprüft worden ist. Diese Form ist auch möglich und sehr häufig.',
        'Im Alltag hört man oft lieber das Präteritum Passiv: Der Antrag wurde geprüft. Das ist kürzer.'
      ],
      structurePatterns: [
        'Der Antrag ist geprüft worden.',
        'Die Unterlagen sind hochgeladen worden.',
        'Das Problem ist gelöst worden.',
        'Die Rechnung ist bezahlt worden.',
        'Reihenfolge am Ende: Partizip II + worden',
        'Plusquamperfekt Passiv: war + Partizip II + worden',
        'Zustandspassiv: Die Tür ist geöffnet. (kein „worden“)',
        'Nebensatz: …, weil der Antrag geprüft worden ist.'
      ],
      memoryTips: [
        'Das Perfekt Passiv endet immer auf „worden“.',
        '„geworden“ passt hier nie.',
        'Reihenfolge: erst die Handlung, dann „worden“.',
        'Das Hilfsverb ist immer „sein“, nie „haben“.',
        'Steht „worden“ dabei? Dann ist es ein Vorgang, kein Zustand.',
        'Im Alltag ist „wurde geprüft“ oft die einfachere Wahl.'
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
        },
        {
          mistake: 'Der Antrag ist worden geprüft.',
          whyWrong: 'Die Reihenfolge stimmt nicht: erst die Handlung, dann „worden“.',
          correctForm: 'Der Antrag ist geprüft worden.'
        },
        {
          mistake: 'Die Dokumente ist hochgeladen worden.',
          whyWrong: 'Im Plural heißt das Hilfsverb „sind“.',
          correctForm: 'Die Dokumente sind hochgeladen worden.'
        },
        {
          mistake: '..., weil der Antrag geprüft worden hat.',
          whyWrong: 'Auch im Nebensatz ist das Hilfsverb „sein“, nicht „haben“.',
          correctForm: '..., weil der Antrag geprüft worden ist.'
        },
        {
          mistake: '„Die Tür ist geöffnet worden“ und „Die Tür ist geöffnet“ für das Gleiche halten.',
          whyWrong: 'Mit „worden“ geht es um den Vorgang, ohne „worden“ um den Zustand.',
          correctForm: 'Die Tür ist geöffnet worden. — Die Tür ist geöffnet.'
        }
      ],
      examples: [
        { german: 'Der Antrag ist geprüft worden.', english: 'Die Prüfung ist fertig.', breakdown: 'ist + geprüft + worden.' },
        { german: 'Die Dokumente sind hochgeladen worden.', english: 'Im Plural steht „sind“.', breakdown: 'sind + hochgeladen + worden.' },
        { german: 'Die Rechnung ist bezahlt worden.', english: 'Der Vorgang ist abgeschlossen.', breakdown: 'ist + bezahlt + worden.' },
        { german: 'Das Problem ist gestern gelöst worden.', english: 'Auch mit Zeitangabe steht „worden“ am Ende.', breakdown: 'ist + gelöst + worden.' },
        { german: 'Der Termin ist automatisch storniert worden.', english: 'So klingt eine offizielle Statusmeldung.', breakdown: 'ist + storniert + worden.' },
        { german: 'Die Karte ist noch nicht aktiviert worden.', english: 'Auch verneint steht „worden“ am Ende.', breakdown: 'ist … nicht + aktiviert + worden.' },
        { german: 'Er ist letztes Jahr Arzt geworden.', english: 'Hier ist „werden“ das Hauptverb — deshalb „geworden“.', breakdown: 'werden → geworden (kein Passiv).' },
        { german: 'Die Tür wird gerade geöffnet.', english: 'Vorgangspassiv: Es passiert jetzt.', breakdown: 'wird + geöffnet.' },
        { german: 'Die Tür ist geöffnet worden.', english: 'Der Vorgang ist fertig — jemand hat sie geöffnet.', breakdown: 'ist + geöffnet + worden.' },
        { german: 'Die Tür ist geöffnet.', english: 'Zustandspassiv: Das ist das Ergebnis, kein Vorgang.', breakdown: 'sein + Partizip II, ohne „worden“.' },
        { german: 'Der Antrag war schon geprüft worden, als ich anrief.', english: 'Plusquamperfekt Passiv mit „war“.', breakdown: 'war + geprüft + worden.' },
        { german: 'Ich weiß, dass der Vertrag schon unterschrieben worden ist.', english: 'Im Nebensatz steht „ist“ ganz am Ende.', breakdown: 'unterschrieben worden ist.' },
        { german: 'Die Wohnung ist letzte Woche renoviert worden.', english: 'Ein typischer Satz über einen fertigen Vorgang.', breakdown: 'ist + renoviert + worden.' },
        { german: 'Mir ist noch nicht geantwortet worden.', english: 'Auch bei Dativ-Verben funktioniert das Perfekt Passiv.', breakdown: 'Dativ + ist + geantwortet + worden.' },
        { german: 'Die Formulare sind gestern abgegeben worden.', english: 'Trennbares Verb im Partizip: abgegeben.', breakdown: 'sind + abgegeben + worden.' },
        { german: 'Der Antrag wurde geprüft.', english: 'Im Alltag oft die einfachere Variante.', breakdown: 'Präteritum Passiv statt Perfekt.' },
        { german: 'Das Paket ist heute Morgen geliefert worden.', english: 'Eine typische Statusmeldung.', breakdown: 'ist + geliefert + worden.' },
        { german: 'Ist die Rechnung schon bezahlt worden?', english: 'Auch als Frage steht „worden“ am Ende.', breakdown: 'Ist … bezahlt worden?' }
      ],
      comparisons: [
        {
          concept: '„worden“ oder „geworden“?',
          explanation: '„geworden“ gehört zum Verb „werden“ (Er ist Arzt geworden). „worden“ gehört ins Passiv.'
        },
        {
          concept: 'Vorgang oder Zustand?',
          explanation: 'Mit „worden“ geht es um den Vorgang: Die Tür ist geöffnet worden. Ohne „worden“ um den Zustand: Die Tür ist geöffnet.'
        },
        {
          concept: 'Die drei Passiv-Zeiten',
          explanation: 'Präsens: wird geprüft. Präteritum: wurde geprüft. Perfekt: ist geprüft worden. Plusquamperfekt: war geprüft worden.'
        },
        {
          concept: 'Perfekt oder Präteritum Passiv?',
          explanation: 'Beide sind richtig. „wurde geprüft“ ist kürzer und im Alltag häufiger. „ist geprüft worden“ betont, dass der Vorgang jetzt fertig ist.'
        }
      ],
      quickSummary: [
        'Perfekt Passiv: ist/sind + Partizip II + worden.',
        'Immer „worden“, nie „geworden“.',
        'Sehr häufig in Statusmeldungen.',
        'Auf B1 zählt vor allem das Erkennen.',
        'Reihenfolge: erst die Handlung, dann „worden“.',
        'Das Hilfsverb ist immer „sein“.',
        'Plusquamperfekt Passiv: war + Partizip II + worden.',
        'Ohne „worden“ ist es ein Zustand: Die Tür ist geöffnet.',
        'Im Nebensatz steht „ist“ ganz am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie lautet das Partizip von „werden" im Passiv Perfekt?',
          answer: 'worden — nicht „geworden".',
          explanation: 'Das ge- fällt weg, sobald werden Hilfsverb im Passiv ist.'
        },
        {
          question: 'Mit welchem Hilfsverb bildet man das Passiv Perfekt?',
          answer: 'Mit sein: Der Schrank ist aufgestellt worden.',
          explanation: 'Nicht mit haben, auch wenn der Aktivsatz haben nimmt.'
        },
        {
          question: 'Was ist der Unterschied: „Die Tür ist geschlossen" und „Die Tür ist geschlossen worden"?',
          answer: 'Das erste ist ein Zustand, das zweite ein Vorgang.',
          explanation: 'Zustandspassiv ohne worden, Vorgangspassiv mit worden.'
        },
        {
          question: 'Wo steht „worden" im Satz?',
          answer: 'Ganz am Ende, nach dem Partizip II.',
          explanation: 'Der Schrank ist gestern aufgestellt worden.'
        },
        {
          question: 'Mit welchem Wort endet das Perfekt Passiv?',
          answer: 'worden',
          explanation: 'Beispiel: ist geprüft worden.'
        },
        {
          question: 'Wie lautet die Formel?',
          answer: 'ist/sind + Partizip II + worden.',
          explanation: 'Der Antrag ist geprüft worden.'
        },
        {
          question: 'Welches Hilfsverb braucht das Perfekt Passiv?',
          answer: 'Immer „sein“.',
          explanation: 'Auch bei Verben, die sonst „haben“ nehmen.'
        },
        {
          question: 'Was ist der Unterschied zwischen „worden“ und „geworden“?',
          answer: '„worden“ gehört ins Passiv, „geworden“ zum Verb werden.',
          explanation: 'Er ist Arzt geworden. — Der Antrag ist geprüft worden.'
        },
        {
          question: 'In welcher Reihenfolge stehen die Wörter am Satzende?',
          answer: 'Erst das Partizip der Handlung, dann „worden“.',
          explanation: 'ist geprüft worden.'
        },
        {
          question: 'Wie heißt das Perfekt Passiv im Plural?',
          answer: 'sind + Partizip II + worden.',
          explanation: 'Die Dokumente sind hochgeladen worden.'
        },
        {
          question: 'Wie bildet man das Plusquamperfekt Passiv?',
          answer: 'war + Partizip II + worden.',
          explanation: 'Der Antrag war schon geprüft worden.'
        },
        {
          question: 'Was ist der Unterschied: „Die Tür ist geöffnet worden“ und „Die Tür ist geöffnet“?',
          answer: 'Mit „worden“ ist es ein Vorgang, ohne „worden“ ein Zustand.',
          explanation: 'Der Zustand beschreibt das Ergebnis.'
        },
        {
          question: 'Wie erkennst du das Vorgangspassiv?',
          answer: 'An „werden“ oder „worden“.',
          explanation: 'Ohne diese Wörter geht es um einen Zustand.'
        },
        {
          question: 'Wo steht „ist“ im Nebensatz?',
          answer: 'Ganz am Ende.',
          explanation: '..., weil der Antrag geprüft worden ist.'
        },
        {
          question: 'Nenne die vier Passiv-Zeiten.',
          answer: 'wird geprüft, wurde geprüft, ist geprüft worden, war geprüft worden.',
          explanation: 'Präsens, Präteritum, Perfekt, Plusquamperfekt.'
        },
        {
          question: 'Welche Form ist im Alltag oft einfacher?',
          answer: 'Das Präteritum Passiv: wurde geprüft.',
          explanation: 'Es ist kürzer als „ist geprüft worden“.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Nachbarschaftsverein ist letztes Jahr gegründet ___.',
          answer: 'worden',
          explanation: 'Passiv Perfekt endet auf „worden", nie auf „geworden".'
        },
        {
          sentence: 'Das Werkzeug ___ schon längst zurückgegeben worden.',
          answer: 'ist',
          explanation: 'sein im Präsens + Partizip II + worden.'
        },
        {
          sentence: 'Im Hof ___ ein Waschplatz eingerichtet worden.',
          answer: 'ist',
          explanation: 'Singular: ist eingerichtet worden.'
        },
        {
          sentence: 'Die alten Möbel sind auf dem Hofflohmarkt verkauft ___.',
          answer: 'worden',
          explanation: 'Auch hier: worden, nicht geworden.'
        },
        {
          sentence: 'Blumen ___ im Frühjahr gepflanzt worden.',
          answer: 'sind',
          explanation: 'Plural: sind gepflanzt worden.'
        },
        {
          sentence: 'Das Fahrrad im Hof ___ endlich repariert worden.',
          answer: 'ist',
          explanation: 'Singular: ist repariert worden.'
        },
        {
          sentence: 'Der Antrag ist geprüft ___.',
          answer: 'worden',
          explanation: 'Das Perfekt Passiv endet auf „worden“.'
        },
        {
          sentence: 'Die Dokumente ___ hochgeladen worden. (Plural)',
          answer: 'sind',
          explanation: 'Im Plural heißt das Hilfsverb „sind“.'
        },
        {
          sentence: 'Die Rechnung ___ bezahlt worden. (Singular)',
          answer: 'ist',
          explanation: 'Das Perfekt Passiv nimmt immer „sein“.'
        },
        {
          sentence: 'Das Problem ist gestern gelöst ___.',
          answer: 'worden',
          explanation: 'Auch mit Zeitangabe steht „worden“ am Ende.'
        },
        {
          sentence: 'Er ist letztes Jahr Arzt ___. (werden als Hauptverb)',
          answer: 'geworden',
          explanation: 'Hier ist „werden“ kein Passiv-Hilfsverb.'
        },
        {
          sentence: 'Der Antrag ___ schon geprüft worden, als ich anrief. (Plusquamperfekt)',
          answer: 'war',
          explanation: 'Plusquamperfekt Passiv: war + Partizip II + worden.'
        },
        {
          sentence: 'Ich weiß, dass der Vertrag schon unterschrieben worden ___.',
          answer: 'ist',
          explanation: 'Im Nebensatz steht „ist“ ganz am Ende.'
        },
        {
          sentence: 'Die Wohnung ist letzte Woche renoviert ___.',
          answer: 'worden',
          explanation: 'Ein fertiger Vorgang.'
        },
        {
          sentence: 'Die Formulare sind gestern ___ worden. (abgeben, Partizip II)',
          answer: 'abgegeben',
          explanation: 'Trennbares Verb im Partizip.'
        },
        {
          sentence: 'Mir ist noch nicht ___ worden. (antworten, Partizip II)',
          answer: 'geantwortet',
          explanation: 'Auch Dativ-Verben bilden das Perfekt Passiv.'
        },
        {
          sentence: 'Die Tür ist geöffnet ___. (Vorgang ist fertig)',
          answer: 'worden',
          explanation: 'Mit „worden“ geht es um den Vorgang.'
        },
        {
          sentence: 'Das Paket ist heute Morgen geliefert ___.',
          answer: 'worden',
          explanation: 'Eine typische Statusmeldung.'
        },
        {
          sentence: '___ die Rechnung schon bezahlt worden? (Frage)',
          answer: 'Ist',
          explanation: 'Auch als Frage steht „worden“ am Ende.'
        },
        {
          sentence: 'Der Termin ist automatisch storniert ___.',
          answer: 'worden',
          explanation: 'So klingt eine offizielle Statusmeldung.'
        }
      ],
      multipleChoice: [
        {
          question: '„Die Idee ist in den USA entwickelt ___."',
          options: ['geworden', 'worden', 'werden'],
          correctIndex: 1,
          explanation: 'Im Passiv Perfekt heißt das Partizip von werden nicht „geworden", sondern „worden".'
        },
        {
          question: '„Die Gegenstände sind doch schon längst entfernt ___!"',
          options: ['worden', 'geworden', 'gewesen'],
          correctIndex: 0,
          explanation: 'sein im Präsens + Partizip II + worden.'
        },
        {
          question: 'Welcher Satz im Passiv Perfekt ist richtig?',
          options: ['Der Schrank ist letztes Jahr aufgestellt worden.', 'Der Schrank hat letztes Jahr aufgestellt worden.', 'Der Schrank ist letztes Jahr aufgestellt geworden.'],
          correctIndex: 0,
          explanation: 'Das Passiv Perfekt bildet man mit sein, nicht mit haben — und mit „worden".'
        },
        {
          question: '„Das Treppenhaus ___ gestern geputzt worden."',
          options: ['hat', 'ist', 'wird'],
          correctIndex: 1,
          explanation: 'sein im Präsens + Partizip II + worden.'
        },
        {
          question: 'Was ist der Unterschied zwischen „ist geputzt worden" und „ist geputzt"?',
          options: ['„worden" beschreibt den Vorgang, ohne „worden" den Zustand.', 'Es gibt keinen Unterschied.', '„worden" ist nur umgangssprachlich.'],
          correctIndex: 0,
          explanation: 'Vorgangspassiv mit worden, Zustandspassiv ohne. Das Treppenhaus ist geputzt = es ist jetzt sauber.'
        },
        {
          question: '„Die Einkäufe für Frau Yilmaz ___ schon besorgt worden."',
          options: ['ist', 'sind', 'haben'],
          correctIndex: 1,
          explanation: '„die Einkäufe" ist Plural: sind besorgt worden.'
        },
        {
          question: 'Wähle das richtige Perfekt Passiv.',
          options: ['Der Antrag hat geprüft worden.', 'Der Antrag ist geprüft geworden.', 'Der Antrag ist geprüft worden.'],
          correctIndex: 2,
          explanation: 'ist + Partizip II + worden.'
        },
        {
          question: 'Welches Hilfsverb braucht das Perfekt Passiv?',
          options: ['haben', 'sein', 'werden'],
          correctIndex: 1,
          explanation: 'Die Rechnung ist bezahlt worden.'
        },
        {
          question: 'Welche Reihenfolge ist richtig?',
          options: ['ist worden geprüft', 'ist geprüft worden', 'geprüft ist worden'],
          correctIndex: 1,
          explanation: 'Erst die Handlung, dann „worden“.'
        },
        {
          question: 'In welchem Satz ist „werden“ das Hauptverb?',
          options: [
            'Der Antrag ist geprüft worden.',
            'Er ist letztes Jahr Arzt geworden.',
            'Die Tür ist geöffnet worden.'
          ],
          correctIndex: 1,
          explanation: 'Deshalb heißt es dort „geworden“.'
        },
        {
          question: 'Welcher Satz beschreibt einen Zustand?',
          options: ['Die Tür wird geöffnet.', 'Die Tür ist geöffnet worden.', 'Die Tür ist geöffnet.'],
          correctIndex: 2,
          explanation: 'Ohne „worden“ geht es um das Ergebnis.'
        },
        {
          question: 'Welcher Satz beschreibt einen fertigen Vorgang?',
          options: ['Die Tür ist geöffnet.', 'Die Tür ist geöffnet worden.', 'Die Tür war offen.'],
          correctIndex: 1,
          explanation: 'Mit „worden“ geht es um den Vorgang.'
        },
        {
          question: 'Welcher Satz im Plural ist richtig?',
          options: [
            'Die Dokumente ist hochgeladen worden.',
            'Die Dokumente sind hochgeladen worden.',
            'Die Dokumente haben hochgeladen worden.'
          ],
          correctIndex: 1,
          explanation: 'Im Plural heißt das Hilfsverb „sind“.'
        },
        {
          question: 'Wie bildet man das Plusquamperfekt Passiv?',
          options: ['ist + Partizip II + worden', 'war + Partizip II + worden', 'hatte + Partizip II + worden'],
          correctIndex: 1,
          explanation: 'Der Antrag war schon geprüft worden.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil der Antrag geprüft worden hat.',
            '..., weil der Antrag geprüft worden ist.',
            '..., weil der Antrag ist geprüft worden.'
          ],
          correctIndex: 1,
          explanation: 'Das Hilfsverb „ist“ steht ganz am Ende.'
        },
        {
          question: 'Welche Form ist im Alltag oft einfacher?',
          options: ['ist geprüft worden', 'wurde geprüft', 'war geprüft worden'],
          correctIndex: 1,
          explanation: 'Das Präteritum Passiv ist kürzer.'
        },
        {
          question: 'Welcher Satz ist das Perfekt Passiv von „Jemand hat die Wohnung renoviert“?',
          options: [
            'Die Wohnung hat renoviert worden.',
            'Die Wohnung ist renoviert worden.',
            'Die Wohnung ist renoviert geworden.'
          ],
          correctIndex: 1,
          explanation: 'ist + renoviert + worden.'
        },
        {
          question: 'Woran erkennst du das Vorgangspassiv?',
          options: ['an „sein“', 'an „werden“ oder „worden“', 'an „haben“'],
          correctIndex: 1,
          explanation: 'Ohne diese Wörter geht es um einen Zustand.'
        },
        {
          question: 'Welcher Satz mit einem Dativ-Verb ist richtig?',
          options: [
            'Ich bin noch nicht geantwortet worden.',
            'Mir ist noch nicht geantwortet worden.',
            'Mich ist noch nicht geantwortet worden.'
          ],
          correctIndex: 1,
          explanation: 'Bei Dativ-Verben bleibt die Person im Dativ.'
        },
        {
          question: 'Welche vier Passiv-Zeiten gibt es auf B1?',
          options: [
            'wird, wurde, ist worden, war worden',
            'wird, hat, ist, war',
            'wird, würde, wäre, worden'
          ],
          correctIndex: 0,
          explanation: 'Präsens, Präteritum, Perfekt, Plusquamperfekt.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bilden Sie den Satz im Passiv Perfekt.',
          correctAnswer: 'Ein Nachbarschaftsverein ist letztes Jahr gegründet worden',
          explanation: 'sein, dann die Zeitangabe, dann Partizip II + worden am Ende.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat die Rechnung bezahlt.',
          correctAnswer: 'Die Rechnung ist bezahlt worden.',
          explanation: 'ist + bezahlt + worden.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat den Antrag geprüft.',
          correctAnswer: 'Der Antrag ist geprüft worden.',
          explanation: 'Das Hilfsverb ist „sein“.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat die Dokumente hochgeladen.',
          correctAnswer: 'Die Dokumente sind hochgeladen worden.',
          explanation: 'Im Plural heißt es „sind“.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat die Wohnung renoviert.',
          correctAnswer: 'Die Wohnung ist renoviert worden.',
          explanation: 'Verben auf -ieren haben kein „ge-“.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat das Paket geliefert.',
          correctAnswer: 'Das Paket ist geliefert worden.',
          explanation: 'Eine typische Statusmeldung.'
        },
        {
          prompt: 'Sag im Plusquamperfekt Passiv: Der Antrag war schon geprüft.',
          correctAnswer: 'Der Antrag war schon geprüft worden.',
          explanation: 'war + Partizip II + worden.'
        },
        {
          prompt: 'Frag im Perfekt Passiv: Ist die Rechnung schon bezahlt?',
          correctAnswer: 'Ist die Rechnung schon bezahlt worden?',
          explanation: 'Auch als Frage steht „worden“ am Ende.'
        },
        {
          prompt: 'Bau den Nebensatz: Ich weiß das. Der Vertrag ist schon unterschrieben worden.',
          correctAnswer: 'Ich weiß, dass der Vertrag schon unterschrieben worden ist.',
          explanation: '„ist“ rutscht im Nebensatz ans Ende.'
        },
        {
          prompt: 'Sag im Perfekt Passiv: Jemand hat mir noch nicht geantwortet.',
          correctAnswer: 'Mir ist noch nicht geantwortet worden.',
          explanation: 'Bei Dativ-Verben bleibt die Person im Dativ.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel für das Perfekt Passiv', back: 'ist/sind + Partizip II + worden' },
      { front: 'Das letzte Wort im Perfekt Passiv', back: 'worden' },
      { front: 'Hilfsverb', back: 'Immer „sein“ — nie „haben“.' },
      { front: 'worden oder geworden?', back: 'worden = Passiv · geworden = werden als Hauptverb (Er ist Arzt geworden).' },
      { front: 'Reihenfolge am Ende', back: 'Erst die Handlung, dann „worden“: ist geprüft worden.' },
      { front: 'Plusquamperfekt Passiv', back: 'war + Partizip II + worden' },
      { front: 'Die vier Passiv-Zeiten', back: 'wird geprüft · wurde geprüft · ist geprüft worden · war geprüft worden' },
      { front: 'Vorgang oder Zustand?', back: 'Mit worden = Vorgang. Ohne worden = Zustand.' },
      { front: 'Zustandspassiv', back: 'Die Tür ist geöffnet. — das Ergebnis, kein Vorgang' },
      { front: 'Im Nebensatz', back: '…, weil der Antrag geprüft worden ist.' },
      { front: 'Dativ-Verben', back: 'Mir ist noch nicht geantwortet worden.' },
      { front: 'Im Alltag', back: '„wurde geprüft“ ist kürzer und sehr häufig.' }
    ],
    relatedTopics: [
      'b1-passive-present-praeteritum',
      'b1-passive-with-modals',
      'b1-man-vs-passive',
      'b1-plusquamperfekt-intro'
    ]
  }),
  createB1Topic({
    id: 'b1-passive-with-modals',
    category: 'Passive Voice',
    title: 'Passiv mit Modalverben',
    shortDescription: 'Strukturen wie „Das muss bezahlt werden“.',
    whyItMatters: 'Offizielle Anweisungen sagen oft, was gemacht werden muss, kann oder soll — ohne eine Person zu nennen.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-modal-verbs-deeper'],
    tags: ['passive voice', 'modal verbs', 'official German', 'regeln'],
    lesson: {
      overview: 'Das Passiv mit Modalverb verbindet eine Pflicht, eine Möglichkeit oder eine Erlaubnis mit einer passiven Handlung.',
      coreRule: 'Das Modalverb steht auf Position 2. Am Ende stehen Partizip II + werden: Das Formular muss ausgefüllt werden.',
      detailedExplanation: [
        'Nur das Modalverb wird konjugiert: muss, kann, soll, darf.',
        'Das Partizip steht vor „werden“: bezahlt werden, geprüft werden.',
        'Diese Struktur steht in Regeln und Anleitungen.',
        'Wer die Handlung macht, ist normalerweise nicht wichtig.',
        'Die Verneinung „nicht“ steht vor dem Partizip: Hier darf nicht geraucht werden.',
        'Merke dir die Satzklammer: Das Modalverb öffnet sie auf Position 2, „werden“ schließt sie am Ende.',
        'Dazwischen steht alles andere, und direkt vor „werden“ steht das Partizip II.',
        'Also: Das Formular muss bis Freitag vollständig ausgefüllt werden.',
        'Das Modalverb trägt die Zeit. Präsens: muss. Präteritum: musste.',
        'Beispiel im Präteritum: Das Problem konnte schnell gelöst werden.',
        'Ein Perfekt gibt es hier auf B1 praktisch nicht. Nimm für die Vergangenheit einfach das Präteritum.',
        'Die verschiedenen Modalverben geben dem Satz eine andere Bedeutung.',
        'müssen = Pflicht. können = Möglichkeit. sollen = Anweisung. dürfen = Erlaubnis.',
        'Verneint ist der Unterschied besonders wichtig: „muss nicht“ heißt, es ist nicht nötig.',
        '„darf nicht“ heißt dagegen: Es ist verboten. Hier darf nicht geraucht werden.',
        'Im Nebensatz rutscht das Modalverb ganz ans Ende, hinter „werden“.',
        'Also: ..., weil das Formular ausgefüllt werden muss.',
        'Sehr oft steht dieser Satztyp ohne echtes Subjekt: Hier darf nicht geparkt werden.',
        'Du kannst den gleichen Inhalt auch aktiv mit „man“ sagen: Man muss das Formular ausfüllen.'
      ],
      structurePatterns: [
        'Das muss bezahlt werden.',
        'Der Antrag kann online gestellt werden.',
        'Die Unterlagen sollen hochgeladen werden.',
        'Hier darf nicht geraucht werden.',
        'Satzklammer: Modalverb (Position 2) … Partizip II + werden (Ende)',
        'Präteritum: Das Problem konnte gelöst werden.',
        'Nebensatz: …, weil das Formular ausgefüllt werden muss.',
        'Ohne Subjekt: Hier darf nicht geparkt werden.',
        'Aktiv mit man: Man muss das Formular ausfüllen.'
      ],
      memoryTips: [
        'Das Modalverb öffnet die Satzklammer, „werden“ schließt sie.',
        'Partizip + werden funktioniert wie ein Infinitiv im Passiv.',
        'Nur das Modalverb wird konjugiert — „werden“ bleibt immer Infinitiv.',
        'Das Modalverb trägt die Zeit: muss / musste.',
        '„muss nicht“ = nicht nötig. „darf nicht“ = verboten.',
        'Im Nebensatz steht das Modalverb ganz hinten.'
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
        },
        {
          mistake: 'Das Formular muss werden ausgefüllt.',
          whyWrong: 'Die Reihenfolge stimmt nicht: erst das Partizip, dann „werden“.',
          correctForm: 'Das Formular muss ausgefüllt werden.'
        },
        {
          mistake: '..., weil das Formular ausgefüllt werden muss — aber: weil das Formular muss ausgefüllt werden.',
          whyWrong: 'Im Nebensatz steht das Modalverb ganz am Ende.',
          correctForm: '..., weil das Formular ausgefüllt werden muss.'
        },
        {
          mistake: '„Das muss nicht bezahlt werden“ und „Das darf nicht bezahlt werden“ für das Gleiche halten.',
          whyWrong: '„muss nicht“ heißt: nicht nötig. „darf nicht“ heißt: verboten.',
          correctForm: 'Das muss nicht bezahlt werden. — Das darf nicht bezahlt werden.'
        },
        {
          mistake: 'Für die Vergangenheit „hat gelöst werden können“ sagen.',
          whyWrong: 'Auf B1 nimmt man das Modalverb einfach im Präteritum.',
          correctForm: 'Das Problem konnte schnell gelöst werden.'
        }
      ],
      examples: [
        { german: 'Das Formular muss vollständig ausgefüllt werden.', english: 'Eine Pflicht — aber niemand wird genannt.', breakdown: 'muss + Partizip II + werden.' },
        { german: 'Die Rechnung muss bis Freitag bezahlt werden.', english: 'Auch hier: eine Pflicht ohne Person.', breakdown: 'muss + bezahlt + werden.' },
        { german: 'Der Antrag kann online gestellt werden.', english: '„kann“ nennt eine Möglichkeit.', breakdown: 'kann + gestellt + werden.' },
        { german: 'Die Dokumente sollen als PDF hochgeladen werden.', english: '„sollen“ ist eine Anweisung.', breakdown: 'sollen + hochgeladen + werden.' },
        { german: 'Hier darf nicht geraucht werden.', english: 'Ein Verbot — sehr typisch auf Schildern.', breakdown: 'darf nicht + geraucht + werden.' },
        { german: 'Das Problem konnte schnell gelöst werden.', english: 'Das Modalverb trägt die Vergangenheit: konnte.', breakdown: 'konnte + gelöst + werden.' },
        { german: 'Die Miete muss bis zum dritten Werktag überwiesen werden.', english: 'Ein typischer Satz aus einem Mietvertrag.', breakdown: 'muss + überwiesen + werden.' },
        { german: 'Der Termin kann telefonisch vereinbart werden.', english: '„kann“ zeigt eine Möglichkeit an.', breakdown: 'kann + vereinbart + werden.' },
        { german: 'Die Formulare müssen persönlich abgegeben werden.', english: 'Im Plural heißt das Modalverb „müssen“.', breakdown: 'müssen + abgegeben + werden.' },
        { german: 'Das Paket musste noch einmal verschickt werden.', english: 'Präteritum: musste.', breakdown: 'musste + verschickt + werden.' },
        { german: 'Hier darf nicht geparkt werden.', english: 'Ein Verbotsschild ganz ohne Subjekt.', breakdown: 'darf nicht + geparkt + werden.' },
        { german: 'Die Gebühr muss nicht sofort bezahlt werden.', english: '„muss nicht“ heißt: Es ist nicht nötig.', breakdown: 'muss nicht = keine Pflicht.' },
        { german: 'Diese Tür darf nicht geöffnet werden.', english: '„darf nicht“ heißt: Es ist verboten.', breakdown: 'darf nicht = Verbot.' },
        { german: 'Ich weiß, dass der Antrag noch geprüft werden muss.', english: 'Im Nebensatz steht „muss“ ganz am Ende.', breakdown: 'geprüft werden muss.' },
        { german: 'Man muss das Formular vollständig ausfüllen.', english: 'Der gleiche Inhalt aktiv mit „man“.', breakdown: 'Aktiv statt Passiv.' },
        { german: 'Die Unterlagen sollten besser per Post geschickt werden.', english: '„sollten“ macht daraus eine Empfehlung.', breakdown: 'sollten + geschickt + werden.' },
        { german: 'Kann der Termin verschoben werden?', english: 'Auch als Frage steht „werden“ am Ende.', breakdown: 'Kann … verschoben werden?' },
        { german: 'Das Passwort sollte regelmäßig geändert werden.', english: 'Eine freundliche Empfehlung im Passiv.', breakdown: 'sollte + geändert + werden.' }
      ],
      comparisons: [
        {
          concept: 'Aktiv oder Passiv mit Modalverb?',
          explanation: '„Sie müssen das Formular ausfüllen“ nennt die Person. „Das Formular muss ausgefüllt werden“ nennt nur die Sache.'
        },
        {
          concept: 'muss nicht oder darf nicht?',
          explanation: '„Das muss nicht bezahlt werden“ heißt: Es ist nicht nötig. „Das darf nicht bezahlt werden“ heißt: Es ist verboten.'
        },
        {
          concept: 'Die vier Modalverben im Passiv',
          explanation: 'müssen = Pflicht · können = Möglichkeit · sollen = Anweisung · dürfen = Erlaubnis. Verneint wird daraus ein Verbot.'
        },
        {
          concept: 'Hauptsatz oder Nebensatz?',
          explanation: 'Hauptsatz: Das Formular muss ausgefüllt werden. Nebensatz: …, weil das Formular ausgefüllt werden muss — das Modalverb rutscht ganz nach hinten.'
        }
      ],
      quickSummary: [
        'Passiv mit Modalverb = Modalverb + Partizip II + werden.',
        'Nur das Modalverb wird konjugiert.',
        '„werden“ steht am Ende.',
        'Sehr häufig in Regeln und Anleitungen.',
        'Das Modalverb trägt die Zeit: muss / musste.',
        'Reihenfolge am Ende: Partizip II + werden.',
        '„muss nicht“ = nicht nötig. „darf nicht“ = verboten.',
        'Im Nebensatz steht das Modalverb ganz hinten.',
        'Der gleiche Inhalt geht auch aktiv mit „man“.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wie lautet die Regel für das Passiv mit Modalverb?',
          answer: 'Modalverb + Partizip II + werden im Infinitiv.',
          explanation: 'Das Auto musste verkauft werden.'
        },
        {
          question: 'Wo stehen Partizip II und werden im Satz?',
          answer: 'Beide am Ende — erst das Partizip, dann werden.',
          explanation: '… genutzt werden. Nie umgekehrt.'
        },
        {
          question: 'Was ist der Unterschied zwischen „müssen nicht" und „dürfen nicht"?',
          answer: '„müssen nicht" = keine Pflicht; „dürfen nicht" = Verbot.',
          explanation: 'Ein häufiger Fehler, weil Englisch hier anders funktioniert.'
        },
        {
          question: 'Wie fragt man nach einer Erlaubnis im Passiv?',
          answer: 'Mit dürfen: Dürfen hier Autos abgestellt werden?',
          explanation: 'Modalverb an Position 1 in der Frage.'
        },
        {
          question: 'Ergänze: Das Formular muss ausgefüllt ___.',
          answer: 'werden',
          explanation: 'Das Passiv mit Modalverb endet auf „werden“.'
        },
        {
          question: 'Wie lautet die Formel?',
          answer: 'Modalverb + Partizip II + werden.',
          explanation: 'Die Rechnung muss bezahlt werden.'
        },
        {
          question: 'Welches Verb wird konjugiert?',
          answer: 'Nur das Modalverb.',
          explanation: '„werden“ bleibt immer Infinitiv.'
        },
        {
          question: 'Was steht direkt vor „werden“?',
          answer: 'Das Partizip II.',
          explanation: 'ausgefüllt werden, bezahlt werden.'
        },
        {
          question: 'Welches Wort trägt die Zeit?',
          answer: 'Das Modalverb.',
          explanation: 'muss = Präsens, musste = Präteritum.'
        },
        {
          question: 'Wie sagst du das im Präteritum?',
          answer: 'Mit dem Modalverb im Präteritum.',
          explanation: 'Das Problem konnte schnell gelöst werden.'
        },
        {
          question: 'Was bedeutet „muss nicht“?',
          answer: 'Es ist nicht nötig.',
          explanation: 'Die Gebühr muss nicht sofort bezahlt werden.'
        },
        {
          question: 'Was bedeutet „darf nicht“?',
          answer: 'Es ist verboten.',
          explanation: 'Hier darf nicht geraucht werden.'
        },
        {
          question: 'Wo steht das Modalverb im Nebensatz?',
          answer: 'Ganz am Ende, hinter „werden“.',
          explanation: '..., weil das Formular ausgefüllt werden muss.'
        },
        {
          question: 'Welche Bedeutung hat „kann“ in diesen Sätzen?',
          answer: 'Eine Möglichkeit.',
          explanation: 'Der Antrag kann online gestellt werden.'
        },
        {
          question: 'Wie kannst du den gleichen Inhalt aktiv sagen?',
          answer: 'Mit „man“.',
          explanation: 'Man muss das Formular ausfüllen.'
        },
        {
          question: 'Wo steht „nicht“ in diesen Sätzen?',
          answer: 'Vor dem Partizip.',
          explanation: 'Hier darf nicht geparkt werden.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Im Umsonstschrank können Dinge ___ werden.',
          answer: 'abgelegt',
          explanation: 'Partizip II vor „werden": abgelegt werden.'
        },
        {
          sentence: 'Der Garten darf von allen Bewohnern genutzt ___.',
          answer: 'werden',
          explanation: 'werden steht im Infinitiv ganz am Ende.'
        },
        {
          sentence: 'Alte Kleidung ___ öfter getauscht werden. (Vorschlag)',
          answer: 'sollte',
          explanation: 'Konjunktiv II für einen Rat: sollte.'
        },
        {
          sentence: '___ hier Fahrräder abgestellt werden? (Erlaubnis)',
          answer: 'Dürfen',
          explanation: 'Nach Erlaubnis fragt man mit dürfen.'
        },
        {
          sentence: 'Das Fahrrad im Hof muss dringend repariert ___.',
          answer: 'werden',
          explanation: 'Modalverb + Partizip II + werden im Infinitiv.'
        },
        {
          sentence: 'Lebensmittel, die man noch essen kann, ___ verschenkt werden.',
          answer: 'könnten',
          explanation: 'Höflicher Vorschlag im Konjunktiv II: könnten.'
        },
        {
          sentence: 'Die Rechnung muss bezahlt ___.',
          answer: 'werden',
          explanation: 'muss + bezahlt + werden.'
        },
        {
          sentence: 'Der Antrag ___ online gestellt werden. (können, Präsens)',
          answer: 'kann',
          explanation: '„kann“ nennt eine Möglichkeit.'
        },
        {
          sentence: 'Die Dokumente ___ als PDF hochgeladen werden. (sollen, Plural)',
          answer: 'sollen',
          explanation: '„sollen“ ist eine Anweisung.'
        },
        {
          sentence: 'Hier ___ nicht geraucht werden. (dürfen, Verbot)',
          answer: 'darf',
          explanation: '„darf nicht“ heißt: Es ist verboten.'
        },
        {
          sentence: 'Das Problem ___ schnell gelöst werden. (können, Präteritum)',
          answer: 'konnte',
          explanation: 'Das Modalverb trägt die Vergangenheit.'
        },
        {
          sentence: 'Das Formular muss vollständig ___ werden. (ausfüllen, Partizip II)',
          answer: 'ausgefüllt',
          explanation: 'Trennbares Verb im Partizip II.'
        },
        {
          sentence: 'Die Formulare ___ persönlich abgegeben werden. (müssen, Plural)',
          answer: 'müssen',
          explanation: 'Im Plural heißt das Modalverb „müssen“.'
        },
        {
          sentence: 'Das Paket ___ noch einmal verschickt werden. (müssen, Präteritum)',
          answer: 'musste',
          explanation: 'Präteritum: musste.'
        },
        {
          sentence: 'Die Miete muss bis zum dritten Werktag ___ werden. (überweisen, Partizip II)',
          answer: 'überwiesen',
          explanation: 'Untrennbares Verb, kein „ge-“.'
        },
        {
          sentence: 'Ich weiß, dass der Antrag noch geprüft werden ___. (müssen)',
          answer: 'muss',
          explanation: 'Im Nebensatz steht das Modalverb ganz am Ende.'
        },
        {
          sentence: 'Das Passwort ___ regelmäßig geändert werden. (sollen, Empfehlung)',
          answer: 'sollte',
          explanation: '„sollte“ macht daraus eine freundliche Empfehlung.'
        },
        {
          sentence: '___ der Termin verschoben werden? (können, Frage)',
          answer: 'Kann',
          explanation: 'Auch als Frage steht „werden“ am Ende.'
        },
        {
          sentence: 'Hier ___ nicht geparkt werden. (dürfen)',
          answer: 'darf',
          explanation: 'Ein Verbotsschild ohne Subjekt.'
        },
        {
          sentence: '___ muss das Formular vollständig ausfüllen. (aktiv, unbestimmt)',
          answer: 'Man',
          explanation: 'Der gleiche Inhalt aktiv mit „man“.'
        }
      ],
      multipleChoice: [
        {
          question: '„Dürfen hier eigentlich Autos ___?"',
          options: ['abgestellt werden', 'abstellen werden', 'abgestellt sein'],
          correctIndex: 0,
          explanation: 'Modalverb + Partizip II + werden im Infinitiv.'
        },
        {
          question: '„Kaputte Elektrogeräte ___ nicht sofort weggeworfen werden."',
          options: ['müssen', 'müssten', 'mussten'],
          correctIndex: 0,
          explanation: 'Gegenwart: müssen nicht = es ist nicht nötig.'
        },
        {
          question: '„Kleidung ___ viel öfter getauscht werden."',
          options: ['soll', 'sollte', 'sollen'],
          correctIndex: 1,
          explanation: 'Ein Vorschlag oder Rat: sollte. Singular „Kleidung", also sollte.'
        },
        {
          question: 'Welche Wortstellung ist richtig?',
          options: ['Der Garten darf von allen Bewohnern genutzt werden.', 'Der Garten darf von allen Bewohnern werden genutzt.', 'Der Garten wird von allen Bewohnern nutzen dürfen.'],
          correctIndex: 0,
          explanation: 'Erst Partizip II, dann werden im Infinitiv — beide ganz am Ende.'
        },
        {
          question: '„Könnten diese Lebensmittel nicht ___?"',
          options: ['verschenkt werden', 'verschenken werden', 'geschenkt sein'],
          correctIndex: 0,
          explanation: 'Partizip II + werden im Infinitiv.'
        },
        {
          question: 'Was bedeutet „Kaputte Geräte müssen nicht weggeworfen werden"?',
          options: ['Es ist nicht nötig, sie wegzuwerfen.', 'Es ist verboten, sie wegzuwerfen.', 'Sie werden bestimmt nicht weggeworfen.'],
          correctIndex: 0,
          explanation: '„müssen nicht" heißt: keine Pflicht. Ein Verbot wäre „dürfen nicht".'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: ['Der Antrag kann online gestellt werden.', 'Der Antrag kann online gestellt wird.', 'Der Antrag ist kann online gestellt.'],
          correctIndex: 0,
          explanation: 'Nur das Modalverb wird konjugiert; „werden“ bleibt Infinitiv.'
        },
        {
          question: 'Welche Reihenfolge ist am Satzende richtig?',
          options: ['werden + Partizip II', 'Partizip II + werden', 'Partizip II + worden'],
          correctIndex: 1,
          explanation: 'Das Formular muss ausgefüllt werden.'
        },
        {
          question: 'Welches Verb trägt die Zeit?',
          options: ['das Partizip', 'das Modalverb', '„werden“'],
          correctIndex: 1,
          explanation: 'muss = Präsens, musste = Präteritum.'
        },
        {
          question: 'Was bedeutet „Die Gebühr muss nicht bezahlt werden“?',
          options: ['Es ist verboten.', 'Es ist nicht nötig.', 'Es ist unmöglich.'],
          correctIndex: 1,
          explanation: '„muss nicht“ heißt: keine Pflicht.'
        },
        {
          question: 'Was bedeutet „Diese Tür darf nicht geöffnet werden“?',
          options: ['Es ist nicht nötig.', 'Es ist verboten.', 'Es ist schwierig.'],
          correctIndex: 1,
          explanation: '„darf nicht“ heißt: Verbot.'
        },
        {
          question: 'Welcher Nebensatz ist richtig?',
          options: [
            '..., weil das Formular muss ausgefüllt werden.',
            '..., weil das Formular ausgefüllt werden muss.',
            '..., weil das Formular ausgefüllt muss werden.'
          ],
          correctIndex: 1,
          explanation: 'Das Modalverb steht ganz am Ende.'
        },
        {
          question: 'Welcher Satz steht im Präteritum?',
          options: [
            'Das Problem kann gelöst werden.',
            'Das Problem konnte gelöst werden.',
            'Das Problem ist gelöst worden.'
          ],
          correctIndex: 1,
          explanation: 'Das Modalverb steht im Präteritum: konnte.'
        },
        {
          question: 'Welches Modalverb nennt eine Möglichkeit?',
          options: ['müssen', 'können', 'dürfen'],
          correctIndex: 1,
          explanation: 'Der Antrag kann online gestellt werden.'
        },
        {
          question: 'Welches Modalverb nennt eine Pflicht?',
          options: ['können', 'dürfen', 'müssen'],
          correctIndex: 2,
          explanation: 'Die Rechnung muss bezahlt werden.'
        },
        {
          question: 'Wie sagst du „Das Formular muss ausgefüllt werden“ aktiv?',
          options: [
            'Man muss das Formular ausfüllen.',
            'Das Formular muss man ausgefüllt.',
            'Man ist das Formular ausgefüllt.'
          ],
          correctIndex: 0,
          explanation: 'Aktiv mit „man“ statt Passiv.'
        },
        {
          question: 'Wo steht „nicht“?',
          options: ['nach „werden“', 'vor dem Partizip', 'am Satzanfang'],
          correctIndex: 1,
          explanation: 'Hier darf nicht geraucht werden.'
        },
        {
          question: 'Welcher Satz im Plural ist richtig?',
          options: [
            'Die Formulare muss abgegeben werden.',
            'Die Formulare müssen abgegeben werden.',
            'Die Formulare müssen abgegeben wird.'
          ],
          correctIndex: 1,
          explanation: 'Das Modalverb passt sich dem Subjekt an.'
        },
        {
          question: 'Welcher Satz ist eine freundliche Empfehlung?',
          options: [
            'Das Passwort muss geändert werden.',
            'Das Passwort sollte regelmäßig geändert werden.',
            'Das Passwort darf nicht geändert werden.'
          ],
          correctIndex: 1,
          explanation: '„sollte“ ist weicher als „muss“.'
        },
        {
          question: 'Welche Frage ist richtig gebaut?',
          options: [
            'Kann der Termin verschoben werden?',
            'Kann der Termin verschieben werden?',
            'Kann werden der Termin verschoben?'
          ],
          correctIndex: 0,
          explanation: 'Partizip II + werden am Ende.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bilden Sie den Satz im Passiv mit Modalverb.',
          correctAnswer: 'Der Garten darf von allen Bewohnern genutzt werden',
          explanation: 'Modalverb an zweiter Stelle, Partizip II und werden am Ende.'
        },
        {
          prompt: 'Sag im Passiv: Man soll die Unterlagen hochladen.',
          correctAnswer: 'Die Unterlagen sollen hochgeladen werden.',
          explanation: 'sollen + hochgeladen + werden.'
        },
        {
          prompt: 'Sag im Passiv: Man muss das Formular ausfüllen.',
          correctAnswer: 'Das Formular muss ausgefüllt werden.',
          explanation: 'muss + ausgefüllt + werden.'
        },
        {
          prompt: 'Sag im Passiv: Man kann den Antrag online stellen.',
          correctAnswer: 'Der Antrag kann online gestellt werden.',
          explanation: '„kann“ nennt eine Möglichkeit.'
        },
        {
          prompt: 'Sag im Passiv: Man muss die Rechnung bis Freitag bezahlen.',
          correctAnswer: 'Die Rechnung muss bis Freitag bezahlt werden.',
          explanation: 'Die Zeitangabe steht in der Satzklammer.'
        },
        {
          prompt: 'Sag im Passiv Präteritum: Man konnte das Problem schnell lösen.',
          correctAnswer: 'Das Problem konnte schnell gelöst werden.',
          explanation: 'Das Modalverb trägt die Vergangenheit.'
        },
        {
          prompt: 'Schreib das Verbot: Rauchen ist hier verboten. (mit „dürfen“)',
          correctAnswer: 'Hier darf nicht geraucht werden.',
          explanation: 'Ein Verbotssatz ohne Subjekt.'
        },
        {
          prompt: 'Sag im Passiv: Man muss die Formulare persönlich abgeben.',
          correctAnswer: 'Die Formulare müssen persönlich abgegeben werden.',
          explanation: 'Im Plural heißt das Modalverb „müssen“.'
        },
        {
          prompt: 'Bau den Nebensatz: Ich weiß das. Der Antrag muss noch geprüft werden.',
          correctAnswer: 'Ich weiß, dass der Antrag noch geprüft werden muss.',
          explanation: 'Das Modalverb rutscht ans Ende.'
        },
        {
          prompt: 'Frag im Passiv: Kann man den Termin verschieben?',
          correctAnswer: 'Kann der Termin verschoben werden?',
          explanation: 'Partizip II + werden am Satzende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Formel: Passiv mit Modalverb', back: 'Modalverb + Partizip II + werden' },
      { front: 'Beispiel', back: 'Die Rechnung muss bezahlt werden.' },
      { front: 'Die Satzklammer', back: 'Modalverb auf Position 2, „werden“ am Ende.' },
      { front: 'Was wird konjugiert?', back: 'Nur das Modalverb. „werden“ bleibt Infinitiv.' },
      { front: 'Reihenfolge am Ende', back: 'Partizip II + werden — nie umgekehrt.' },
      { front: 'Die Zeit', back: 'Das Modalverb trägt sie: muss / musste.' },
      { front: 'muss nicht', back: 'Es ist nicht nötig.' },
      { front: 'darf nicht', back: 'Es ist verboten.' },
      { front: 'Die vier Bedeutungen', back: 'müssen = Pflicht · können = Möglichkeit · sollen = Anweisung · dürfen = Erlaubnis' },
      { front: 'Im Nebensatz', back: '…, weil das Formular ausgefüllt werden muss.' },
      { front: 'Ohne Subjekt', back: 'Hier darf nicht geparkt werden.' },
      { front: 'Aktiv-Variante', back: 'Man muss das Formular ausfüllen.' }
    ],
    relatedTopics: [
      'b1-passive-perfect',
      'b1-man-vs-passive',
      'b1-passive-present-praeteritum',
      'b1-modal-praeteritum'
    ]
  }),
  createB1Topic({
    id: 'b1-man-vs-passive',
    category: 'Passive Voice',
    title: 'man oder Passiv?',
    shortDescription: 'Wann nimmst du einen man-Satz und wann das Passiv?',
    whyItMatters: 'Im Deutschen benutzt man beim Sprechen sehr oft „man“ — dort, wo ein Text lieber das Passiv nimmt.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-passive-present-praeteritum', 'a2-man-kann-man-muss'],
    tags: ['passive voice', 'man', 'style', 'register'],
    lesson: {
      overview: '„man“ und das Passiv nennen beide keine bestimmte Person. Aber sie klingen ganz verschieden.',
      coreRule: 'Nimm „man“ im Gespräch für allgemeine Handlungen. Nimm das Passiv in formellen und offiziellen Texten.',
      detailedExplanation: [
        '„man“ klingt direkt und gesprochen: Man muss das Formular online ausfüllen.',
        'Das Passiv klingt offizieller: Das Formular muss online ausgefüllt werden.',
        '„man“ steht immer mit dem Verb in der 3. Person Singular.',
        'Im Passiv wird die betroffene Sache zum Subjekt.',
        'Auf B1 solltest du beides verstehen und je nach Ton wählen.',
        'So machst du aus einem man-Satz ein Passiv: Nimm das Akkusativ-Objekt und mach es zum Subjekt.',
        'Aus „Man prüft den Antrag“ wird „Der Antrag wird geprüft“.',
        'Umgekehrt geht es genauso: Aus „Der Antrag wird geprüft“ wird „Man prüft den Antrag“.',
        'Achtung: „man“ ist nicht „der Mann“. Es hat nichts mit einer männlichen Person zu tun.',
        '„man“ hat auch andere Formen: im Akkusativ „einen“, im Dativ „einem“.',
        'Beispiel: Wenn man wartet, hilft einem irgendwann jemand.',
        'Diese Formen brauchst du selten. Wichtig ist vor allem der Nominativ „man“.',
        'Es gibt Sätze ohne Akkusativ-Objekt. Dort ist das Passiv schwieriger.',
        'Beispiel: Man arbeitet hier viel. Im Passiv heißt es dann: Hier wird viel gearbeitet.',
        'Das nennt man unpersönliches Passiv. Es hat gar kein echtes Subjekt.',
        'Solche Sätze stehen oft auf Schildern und in Regeln: Hier wird nicht geraucht.',
        'Es gibt noch eine dritte Möglichkeit: „sich lassen“. Das Fenster lässt sich nicht öffnen.',
        'Das bedeutet ungefähr: Das Fenster kann nicht geöffnet werden. Es klingt aber leichter.',
        'Kurz gesagt: Sprichst du? Nimm „man“. Schreibst du offiziell? Nimm das Passiv.'
      ],
      structurePatterns: [
        'Man muss + Objekt + Infinitiv.',
        'Objekt + muss + Partizip II + werden.',
        'Man kann hier bezahlen.',
        'Hier kann bezahlt werden.',
        'man · einen (Akkusativ) · einem (Dativ)',
        'Unpersönliches Passiv: Hier wird viel gearbeitet.',
        'sich lassen: Das Fenster lässt sich nicht öffnen.',
        'Umwandlung: Man prüft den Antrag. ↔ Der Antrag wird geprüft.'
      ],
      memoryTips: [
        '„man“ = praktische Anweisung im Gespräch.',
        'Passiv = offizielle Sprache im Text.',
        '„man“ hat nichts mit „der Mann“ zu tun.',
        'Kein Akkusativ-Objekt? Dann wird es ein unpersönliches Passiv.',
        'Die Formen: man, einen, einem.',
        '„sich lassen“ ist eine leichte Alternative zum Passiv.'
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
        },
        {
          mistake: 'Man können hier mit Karte bezahlen.',
          whyWrong: '„man“ nimmt immer die Form der 3. Person Singular.',
          correctForm: 'Man kann hier mit Karte bezahlen.'
        },
        {
          mistake: 'Wenn man wartet, hilft man irgendwann jemand.',
          whyWrong: 'Im Dativ heißt „man“ nicht „man“, sondern „einem“.',
          correctForm: 'Wenn man wartet, hilft einem irgendwann jemand.'
        },
        {
          mistake: 'Man arbeitet hier viel → Viel wird hier gearbeitet von man.',
          whyWrong: '„man“ verschwindet im Passiv immer. Es wird nie mit „von“ genannt.',
          correctForm: 'Hier wird viel gearbeitet.'
        },
        {
          mistake: '„man“ und „der Mann“ verwechseln.',
          whyWrong: '„man“ ist ein Pronomen für alle Menschen, keine männliche Person.',
          correctForm: 'Man muss hier warten.'
        }
      ],
      examples: [
        { german: 'Man muss den Antrag online ausfüllen.', english: 'So sagt man es im Gespräch.', breakdown: 'man + Modalverb + Infinitiv.' },
        { german: 'Der Antrag muss online ausgefüllt werden.', english: 'So steht es in einem offiziellen Text.', breakdown: 'Passiv mit Modalverb.' },
        { german: 'Man kann hier mit Karte bezahlen.', english: 'Ein ganz normaler Satz im Alltag.', breakdown: 'man + kann + Infinitiv.' },
        { german: 'Hier kann mit Karte bezahlt werden.', english: 'Das gleiche, aber offiziell — typisch für ein Schild.', breakdown: 'unpersönliches Passiv.' },
        { german: 'Man hat mir gesagt, dass ich warten soll.', english: '„man“ für unbekannte Personen.', breakdown: 'man + Perfekt.' },
        { german: 'Mir wurde gesagt, dass ich warten soll.', english: 'Das gleiche im Passiv.', breakdown: 'wurde + gesagt.' },
        { german: 'Man prüft den Antrag sehr genau.', english: 'Der Aktivsatz mit „man“.', breakdown: 'man + Verb + Akkusativ-Objekt.' },
        { german: 'Der Antrag wird sehr genau geprüft.', english: 'Der gleiche Inhalt im Passiv.', breakdown: 'Das Objekt wird zum Subjekt.' },
        { german: 'Man arbeitet in dieser Firma viel.', english: 'Hier gibt es kein Akkusativ-Objekt.', breakdown: 'man + Verb, ohne Objekt.' },
        { german: 'In dieser Firma wird viel gearbeitet.', english: 'Unpersönliches Passiv — ganz ohne Subjekt.', breakdown: 'wird + gearbeitet.' },
        { german: 'Hier wird nicht geraucht.', english: 'Ein typischer Regelsatz auf einem Schild.', breakdown: 'unpersönliches Passiv.' },
        { german: 'Wenn man lange wartet, wird man langsam nervös.', english: '„man“ kann im gleichen Satz mehrmals stehen.', breakdown: 'man im Nominativ.' },
        { german: 'Wenn man wartet, hilft einem irgendwann jemand.', english: 'Im Dativ heißt „man“ dann „einem“.', breakdown: 'man → einem (Dativ).' },
        { german: 'So etwas ärgert einen wirklich.', english: 'Im Akkusativ heißt „man“ dann „einen“.', breakdown: 'man → einen (Akkusativ).' },
        { german: 'Das Fenster lässt sich nicht öffnen.', english: 'Eine leichte Alternative zum Passiv.', breakdown: 'sich lassen statt „kann geöffnet werden“.' },
        { german: 'Das Problem lässt sich schnell lösen.', english: 'Bedeutet: Das Problem kann schnell gelöst werden.', breakdown: 'lässt sich + Infinitiv.' },
        { german: 'Man sagt, dass der Kurs sehr gut ist.', english: '„man sagt“ für eine allgemeine Meinung.', breakdown: 'man + sagen + dass-Satz.' },
        { german: 'In Deutschland isst man viel Brot.', english: 'Eine allgemeine Aussage über ein Land.', breakdown: 'man + Verb im Singular.' }
      ],
      comparisons: [
        {
          concept: 'Welcher Ton?',
          explanation: '„man“ ist einfacher und klingt nach Gespräch. Das Passiv ist formeller und steht öfter in offiziellen Texten.'
        },
        {
          concept: 'So wandelst du um',
          explanation: 'Man prüft den Antrag. → Nimm „den Antrag“, mach daraus „der Antrag“, und nimm wird + geprüft. Fertig: Der Antrag wird geprüft.'
        },
        {
          concept: 'Mit oder ohne Objekt?',
          explanation: 'Mit Akkusativ-Objekt wird daraus ein normales Passiv. Ohne Objekt entsteht ein unpersönliches Passiv: Hier wird viel gearbeitet.'
        },
        {
          concept: 'Die dritte Möglichkeit: sich lassen',
          explanation: 'Das Fenster lässt sich nicht öffnen = Das Fenster kann nicht geöffnet werden. Kürzer und leichter als das Passiv mit Modalverb.'
        }
      ],
      quickSummary: [
        '„man“ ist allgemein und gesprochen.',
        'Das Passiv ist formell und steht im Text.',
        '„man“ steht immer im Singular.',
        'Im Passiv wird das alte Objekt zum Subjekt.',
        '„man“ verschwindet im Passiv ganz — nie mit „von“ nennen.',
        'Die Formen: man, einen (Akk.), einem (Dat.).',
        'Ohne Objekt entsteht ein unpersönliches Passiv.',
        '„man“ hat nichts mit „der Mann“ zu tun.',
        'sich lassen ist eine leichte Alternative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Wann nimmt man lieber das Passiv als „man"?',
          answer: 'In offiziellen Texten, Aushängen und Meldungen.',
          explanation: '„man" ist die gesprochene, allgemeine Variante.'
        },
        {
          question: 'Wann ist Aktiv besser als Passiv?',
          answer: 'Wenn die handelnde Person gerade das Interessante ist.',
          explanation: 'Meine Freundin hat die App entwickelt — darum geht es ja.'
        },
        {
          question: 'Kann man „man" im Passivsatz benutzen?',
          answer: 'Nein. Entweder man + Aktiv oder Passiv ohne man.',
          explanation: '„Man wird gebaut" ist kein möglicher Satz.'
        },
        {
          question: 'Warum steht auf Schildern fast immer das Passiv?',
          answer: 'Weil niemanden interessiert, wer genau handelt.',
          explanation: 'Hier werden Wohnungen gebaut.'
        },
        {
          question: 'Was klingt mehr nach Gespräch: „Man muss warten“ oder „Es muss gewartet werden“?',
          answer: 'Man muss warten',
          explanation: 'man-Sätze klingen im Gespräch natürlicher.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Aushang: Am Samstag ___ der Hof gemeinsam aufgeräumt.',
          answer: 'wird',
          explanation: 'Bekanntmachung, also Passiv Präsens.'
        },
        {
          sentence: 'Gesprochen: In Deutschland trennt ___ den Müll ziemlich genau.',
          answer: 'man',
          explanation: 'Allgemeine Aussage im Gespräch: man.'
        },
        {
          sentence: 'Schild: Hier ___ Wohnungen gebaut.',
          answer: 'werden',
          explanation: 'Plural „Wohnungen": werden gebaut.'
        },
        {
          sentence: 'Stolz: Meine Freundin ___ diese App selbst entwickelt.',
          answer: 'hat',
          explanation: 'Die Person ist die Pointe, also Aktiv im Perfekt.'
        },
        {
          sentence: 'Frage in der App: Wann ___ die Papiertonnen geleert?',
          answer: 'werden',
          explanation: 'Plural + Passiv Präsens.'
        },
        {
          sentence: 'Allgemein: Kleidung sollte ___ öfter tauschen. (mit „man")',
          answer: 'man',
          explanation: 'Mit man bleibt der Satz Aktiv: … sollte man öfter tauschen.'
        },
        {
          sentence: 'Man ___ hier mit Karte bezahlen.',
          answer: 'kann',
          explanation: '„man“ steht immer mit der Form der 3. Person Singular.'
        },
        {
          sentence: 'Man ___ den Antrag online ausfüllen. (müssen)',
          answer: 'muss',
          explanation: '„man“ nimmt die Form der 3. Person Singular.'
        },
        {
          sentence: 'In dieser Firma ___ viel gearbeitet. (unpersönliches Passiv)',
          answer: 'wird',
          explanation: 'Ohne Objekt entsteht ein unpersönliches Passiv.'
        },
        {
          sentence: 'Hier ___ nicht geraucht. (unpersönliches Passiv)',
          answer: 'wird',
          explanation: 'Ein typischer Regelsatz auf einem Schild.'
        },
        {
          sentence: 'Wenn man wartet, hilft ___ irgendwann jemand. (man im Dativ)',
          answer: 'einem',
          explanation: 'Im Dativ heißt „man“ dann „einem“.'
        },
        {
          sentence: 'So etwas ärgert ___ wirklich. (man im Akkusativ)',
          answer: 'einen',
          explanation: 'Im Akkusativ heißt „man“ dann „einen“.'
        },
        {
          sentence: 'Das Fenster ___ sich nicht öffnen. (lassen)',
          answer: 'lässt',
          explanation: '„sich lassen“ ist eine leichte Alternative zum Passiv.'
        },
        {
          sentence: 'Das Problem lässt ___ schnell lösen. (Reflexivpronomen)',
          answer: 'sich',
          explanation: 'Bedeutet: Das Problem kann schnell gelöst werden.'
        },
        {
          sentence: 'Der Antrag ___ sehr genau geprüft. (Passiv Präsens)',
          answer: 'wird',
          explanation: 'Das Objekt aus dem man-Satz wird zum Subjekt.'
        },
        {
          sentence: '___ sagt, dass der Kurs sehr gut ist. (allgemeine Meinung)',
          answer: 'Man',
          explanation: '„man sagt“ für eine allgemeine Meinung.'
        },
        {
          sentence: 'In Deutschland ___ man viel Brot. (essen)',
          answer: 'isst',
          explanation: '„man“ steht mit der 3. Person Singular.'
        },
        {
          sentence: 'Mir ___ gesagt, dass ich warten soll. (Passiv Präteritum)',
          answer: 'wurde',
          explanation: 'Das Passiv zu „Man hat mir gesagt“.'
        },
        {
          sentence: 'Hier ___ mit Karte bezahlt werden. (Passiv mit Modalverb)',
          answer: 'kann',
          explanation: 'Das offizielle Gegenstück zu „Man kann hier bezahlen“.'
        },
        {
          sentence: 'Wenn man lange wartet, wird ___ langsam nervös. (man)',
          answer: 'man',
          explanation: 'Im Nominativ bleibt es „man“.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welche Formulierung passt besser auf ein Schild an einer Baustelle?',
          options: ['Hier werden Wohnungen gebaut.', 'Hier baut jemand Wohnungen.', 'Hier baut man Wohnungen und zwar schnell.'],
          correctIndex: 0,
          explanation: 'Auf Schildern und in Meldungen steht das Passiv, weil der Handelnde unwichtig ist.'
        },
        {
          question: 'Sie erzählen stolz von der App Ihrer Freundin. Was sagen Sie?',
          options: ['Meine Freundin hat diese App entwickelt.', 'Diese App wurde entwickelt.', 'Man hat diese App entwickelt.'],
          correctIndex: 0,
          explanation: 'Hier ist die handelnde Person gerade das Interessante — also Aktiv.'
        },
        {
          question: 'Sie fragen in der Nachbarschafts-App nach den Papiertonnen. Was ist natürlicher?',
          options: ['Kann mir bitte jemand sagen, wann die Papiertonnen geleert werden?', 'Wisst ihr, wann jemand kommt und die Papiertonnen leert?', 'Wann leert man eigentlich die Papiertonnen?'],
          correctIndex: 0,
          explanation: 'Sie wollen den Zeitpunkt wissen, nicht wer kommt: Passiv.'
        },
        {
          question: 'Wann ist „man" die bessere Wahl als das Passiv?',
          options: ['Wenn es um Menschen allgemein geht, im gesprochenen Deutsch.', 'Immer, wenn man den Handelnden nicht kennt.', 'In offiziellen Texten und Formularen.'],
          correctIndex: 0,
          explanation: '„man" klingt gesprochen und allgemein; das Passiv ist die schriftliche, offizielle Variante.'
        },
        {
          question: '„Vor dem Supermarkt sind neue Parkplätze gebaut worden." Warum kein Aktiv?',
          options: ['Weil unwichtig ist, welche Firma sie gebaut hat.', 'Weil Aktiv hier grammatisch falsch wäre.', 'Weil das Perfekt immer Passiv verlangt.'],
          correctIndex: 0,
          explanation: 'Die Firma interessiert niemanden — nur das Ergebnis zählt.'
        },
        {
          question: 'Welcher Satz gehört eher in einen Aushang im Treppenhaus?',
          options: ['Am Samstag wird der Hof gemeinsam aufgeräumt.', 'Am Samstag räumen wir alle zusammen den Hof auf.', 'Am Samstag räumt man den Hof auf.'],
          correctIndex: 0,
          explanation: 'Aushänge und Bekanntmachungen benutzen typischerweise das Passiv.'
        },
        {
          question: 'Welcher Satz klingt offizieller?',
          options: ['Man prüft den Antrag.', 'Der Antrag wird geprüft.', 'Wir prüfen den Antrag.'],
          correctIndex: 1,
          explanation: 'Das Passiv nennt keine Person und klingt offiziell.'
        },
        {
          question: 'Welcher Satz klingt mehr nach Gespräch?',
          options: ['Hier kann mit Karte bezahlt werden.', 'Man kann hier mit Karte bezahlen.', 'Es wird hier bezahlt.'],
          correctIndex: 1,
          explanation: 'man-Sätze sind im Alltag natürlicher.'
        },
        {
          question: 'Welche Verbform passt zu „man“?',
          options: ['Man können hier bezahlen.', 'Man kann hier bezahlen.', 'Man könnt hier bezahlen.'],
          correctIndex: 1,
          explanation: '„man“ nimmt immer die 3. Person Singular.'
        },
        {
          question: 'Wie heißt „man“ im Dativ?',
          options: ['man', 'einem', 'einen'],
          correctIndex: 1,
          explanation: 'Wenn man wartet, hilft einem jemand.'
        },
        {
          question: 'Wie heißt „man“ im Akkusativ?',
          options: ['einen', 'einem', 'man'],
          correctIndex: 0,
          explanation: 'So etwas ärgert einen wirklich.'
        },
        {
          question: 'Wie lautet das Passiv zu „Man prüft den Antrag“?',
          options: ['Der Antrag wird geprüft.', 'Den Antrag wird geprüft.', 'Man wird den Antrag geprüft.'],
          correctIndex: 0,
          explanation: 'Das Akkusativ-Objekt wird zum Subjekt im Nominativ.'
        },
        {
          question: 'Wie lautet das Passiv zu „Man arbeitet hier viel“?',
          options: ['Hier wird viel gearbeitet.', 'Hier wird man viel gearbeitet.', 'Viel wird hier von man gearbeitet.'],
          correctIndex: 0,
          explanation: 'Ohne Objekt entsteht ein unpersönliches Passiv.'
        },
        {
          question: 'Kann man „man“ im Passiv mit „von“ nennen?',
          options: ['ja, immer', 'nein, nie', 'nur im Präteritum'],
          correctIndex: 1,
          explanation: '„man“ verschwindet im Passiv vollständig.'
        },
        {
          question: 'Was bedeutet „Das Fenster lässt sich nicht öffnen“?',
          options: [
            'Das Fenster will sich nicht öffnen.',
            'Das Fenster kann nicht geöffnet werden.',
            'Das Fenster muss geöffnet werden.'
          ],
          correctIndex: 1,
          explanation: '„sich lassen“ ist eine leichte Alternative zum Passiv.'
        },
        {
          question: 'Was ist „man“?',
          options: [
            'eine männliche Person',
            'ein Pronomen für alle Menschen',
            'ein Nomen'
          ],
          correctIndex: 1,
          explanation: '„man“ hat nichts mit „der Mann“ zu tun.'
        },
        {
          question: 'Welcher Satz passt auf ein Schild?',
          options: ['Man raucht hier nicht.', 'Hier wird nicht geraucht.', 'Ich rauche hier nicht.'],
          correctIndex: 1,
          explanation: 'Unpersönliches Passiv ist typisch für Regeln.'
        },
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Wenn man wartet, hilft man irgendwann jemand.',
            'Wenn man wartet, hilft einem irgendwann jemand.',
            'Wenn man wartet, hilft einen irgendwann jemand.'
          ],
          correctIndex: 1,
          explanation: '„helfen“ steht mit dem Dativ: einem.'
        },
        {
          question: 'Wann brauchst du ein unpersönliches Passiv?',
          options: [
            'wenn es kein Akkusativ-Objekt gibt',
            'wenn die Person wichtig ist',
            'nur im Präteritum'
          ],
          correctIndex: 0,
          explanation: 'Man arbeitet viel. → Hier wird viel gearbeitet.'
        },
        {
          question: 'Welcher Satz drückt eine allgemeine Meinung aus?',
          options: ['Ich sage, der Kurs ist gut.', 'Man sagt, dass der Kurs gut ist.', 'Der Kurs wird gesagt.'],
          correctIndex: 1,
          explanation: '„man sagt“ nennt keine bestimmte Person.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Bilden Sie den Passivsatz für einen Aushang.',
          correctAnswer: 'Am Samstag wird der Hof gemeinsam aufgeräumt',
          explanation: 'Zeitangabe, dann wird, Subjekt, Partizip II am Ende.'
        },
        {
          prompt: 'Schreib im Passiv: Man muss die Rechnung bezahlen.',
          correctAnswer: 'Die Rechnung muss bezahlt werden.',
          explanation: 'Passiv mit Modalverb: muss + bezahlt + werden.'
        },
        {
          prompt: 'Schreib im Passiv: Man prüft den Antrag sehr genau.',
          correctAnswer: 'Der Antrag wird sehr genau geprüft.',
          explanation: 'Das Objekt wird zum Subjekt.'
        },
        {
          prompt: 'Schreib mit „man“: Der Antrag muss online ausgefüllt werden.',
          correctAnswer: 'Man muss den Antrag online ausfüllen.',
          explanation: 'Aus dem Passiv wird ein man-Satz im Aktiv.'
        },
        {
          prompt: 'Schreib im unpersönlichen Passiv: Man arbeitet in dieser Firma viel.',
          correctAnswer: 'In dieser Firma wird viel gearbeitet.',
          explanation: 'Ohne Objekt entsteht ein unpersönliches Passiv.'
        },
        {
          prompt: 'Schreib das Verbotsschild: Man raucht hier nicht.',
          correctAnswer: 'Hier wird nicht geraucht.',
          explanation: 'Unpersönliches Passiv für eine Regel.'
        },
        {
          prompt: 'Schreib mit „man“: Hier kann mit Karte bezahlt werden.',
          correctAnswer: 'Man kann hier mit Karte bezahlen.',
          explanation: 'Die gesprochene Variante mit „man“.'
        },
        {
          prompt: 'Schreib im Passiv: Man hat mir gesagt, dass ich warten soll.',
          correctAnswer: 'Mir wurde gesagt, dass ich warten soll.',
          explanation: 'Bei Dativ-Verben bleibt die Person im Dativ.'
        },
        {
          prompt: 'Sag es mit „sich lassen“: Das Problem kann schnell gelöst werden.',
          correctAnswer: 'Das Problem lässt sich schnell lösen.',
          explanation: '„sich lassen“ ist kürzer als das Passiv mit Modalverb.'
        },
        {
          prompt: 'Sag es mit „sich lassen“: Das Fenster kann nicht geöffnet werden.',
          correctAnswer: 'Das Fenster lässt sich nicht öffnen.',
          explanation: 'lässt sich + Infinitiv am Ende.'
        }
      ]
    },
    reviewCards: [
      { front: 'Anweisung im Gespräch', back: 'Man muss das Formular ausfüllen.' },
      { front: 'Anweisung im offiziellen Text', back: 'Das Formular muss ausgefüllt werden.' },
      { front: 'Die Umwandlung', back: 'Man prüft den Antrag. ↔ Der Antrag wird geprüft.' },
      { front: 'Verbform bei man', back: 'Immer 3. Person Singular: man kann, man muss, man isst.' },
      { front: 'Die drei Formen', back: 'man (Nom.) · einen (Akk.) · einem (Dat.)' },
      { front: 'man im Passiv', back: 'Es verschwindet ganz — nie mit „von“ nennen.' },
      { front: 'Kein Akkusativ-Objekt?', back: 'Dann unpersönliches Passiv: Hier wird viel gearbeitet.' },
      { front: 'Typisch auf Schildern', back: 'Hier wird nicht geraucht.' },
      { front: 'sich lassen', back: 'Das Fenster lässt sich nicht öffnen. = kann nicht geöffnet werden' },
      { front: 'man ist nicht der Mann', back: 'Es ist ein Pronomen für alle Menschen.' },
      { front: 'Allgemeine Meinung', back: 'Man sagt, dass der Kurs gut ist.' },
      { front: 'Die Faustregel', back: 'Sprechen → man. Offiziell schreiben → Passiv.' }
    ],
    relatedTopics: [
      'b1-passive-with-modals',
      'b1-formal-emails-complaints',
      'b1-passive-present-praeteritum',
      'b1-indefinite-quantifier-pronouns'
    ]
  })
];
