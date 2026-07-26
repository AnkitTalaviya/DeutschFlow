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
