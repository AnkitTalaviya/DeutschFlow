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
    estimatedMinutes: 34,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'writing', 'word order', 'Folge und Gegensatz'],
    lesson: {
      overview: 'Mit diesen Konnektoren fließt dein Text. Aus einem Grund folgt eine Folge — oder es kommt anders, als man denkt.',
      coreRule: 'deshalb, deswegen, daher, trotzdem, dennoch, allerdings und jedoch stehen auf Position 1. Danach kommt sofort das Verb.',
      detailedExplanation: [
        'Diese Konnektoren gehören alle zu Gruppe 3. Sie sind selbst ein Satzglied.',
        'Das heißt: Sie besetzen Position 1. Danach kommt sofort das konjugierte Verb.',
        'deshalb, deswegen und daher nennen die FOLGE. Sie zeigen zurück auf einen Grund, den du schon genannt hast.',
        'Der Grund kommt zuerst, die Folge danach: Der Zug ist ausgefallen. Deshalb komme ich später.',
        'deshalb und deswegen sind fast gleich. „deswegen“ hört man etwas öfter beim Sprechen.',
        '„daher“ und „somit“ klingen formeller. Sie passen gut in E-Mails und Berichte.',
        'trotzdem und dennoch zeigen einen GEGENSATZ. Etwas passiert, obwohl man etwas anderes erwartet.',
        'Der Unterschied: „dennoch“ ist die formellere Variante von „trotzdem“.',
        'allerdings und jedoch nennen eine Einschränkung. Sie stehen oft in E-Mails, Beschwerden und Berichten.',
        '„allerdings“ sagt: Fast alles ist gut, aber ein Punkt stört. Der Preis ist gut. Allerdings ist die Lage schlecht.',
        'Steht der Konnektor am Anfang, kommt das konjugierte Verb sofort danach.',
        'Alle diese Wörter können auch im Mittelfeld stehen: Ich komme deshalb später. Das klingt neutraler.',
        'Vor dem Konnektor steht entweder ein Punkt oder ein Komma. Beides ist richtig.',
        'Oft kannst du einen langen weil-Satz durch einen kurzen Satz mit „deshalb“ ersetzen. Das liest sich besser.',
        'Denk an die Richtung: „weil“ zeigt auf den Grund, „deshalb“ zeigt auf die Folge.',
        'Ich komme später, weil der Zug ausgefallen ist. = Der Zug ist ausgefallen. Deshalb komme ich später.',
        'Genauso bei Gegensatz: Obwohl ich krank bin, gehe ich. = Ich bin krank. Trotzdem gehe ich.',
        'Ein häufiger Fehler ist die Verwechslung von „trotzdem“ und „obwohl“. Achte auf die Wortstellung.',
        'In der B1-Prüfung bringen dir diese Konnektoren viele Punkte für Textaufbau.',
        'Benutze aber nicht in jedem Satz einen. Zwei oder drei pro Text reichen völlig.'
      ],
      structurePatterns: [
        'Grund. Deshalb + Verb + Subjekt …',
        'Problem. Trotzdem + Verb + Subjekt …',
        'Aussage. Allerdings/Jedoch + Verb + Subjekt …',
        'Hauptsatz, deshalb/deswegen/daher + Verb + Subjekt …',
        'Subjekt + Verb + deshalb + Rest (im Mittelfeld)',
        'Aussage. Dennoch + Verb + Subjekt … (formell)',
        'Grund. Daher + Verb + Subjekt … (formell)',
        'weil + Nebensatz = Grund / deshalb + Hauptsatz = Folge'
      ],
      memoryTips: [
        'deshalb = die Folge. trotzdem = die Überraschung.',
        'Konnektor auf Position 1 → Verb auf Position 2.',
        '„daher“ klingt etwas formeller als „deshalb“.',
        '„dennoch“ ist das formelle „trotzdem“.',
        '„allerdings“ heißt: fast gut — ein Punkt stört.',
        'weil zeigt zurück zum Grund, deshalb zeigt vorwärts zur Folge.'
      ],
      commonMistakes: [
        { mistake: '„Deshalb ich komme später“ sagen.', whyWrong: '„Deshalb“ ist Position 1, deshalb muss das Verb auf Position 2 stehen.', correctForm: 'Deshalb komme ich später.' },
        { mistake: '„Trotzdem ich gehe zur Arbeit“ sagen.', whyWrong: '„trotzdem“ ist nicht „obwohl“. Danach kommt sofort das Verb.', correctForm: 'Trotzdem gehe ich zur Arbeit.' },
        { mistake: '„deshalb“ für einen Gegensatz benutzen.', whyWrong: '„deshalb“ nennt die Folge, nicht die Überraschung.', correctForm: 'Ich bin krank. Trotzdem gehe ich.' },
        { mistake: '„Allerdings ich finde den Preis hoch“ sagen.', whyWrong: 'Auch „allerdings“ besetzt Position 1.', correctForm: 'Allerdings finde ich den Preis hoch.' },
        { mistake: '„weil“ und „deshalb“ im selben Satz benutzen.', whyWrong: 'Der Grund wird sonst zweimal genannt.', correctForm: 'Der Zug fiel aus. Deshalb kam ich später.' },
        { mistake: '„Jedoch der Termin ist ungünstig“ sagen.', whyWrong: 'Nach „jedoch“ am Satzanfang kommt das Verb.', correctForm: 'Jedoch ist der Termin ungünstig.' },
        { mistake: '„deswegen“ ohne vorherigen Grund benutzen.', whyWrong: 'Diese Konnektoren zeigen immer zurück auf etwas.', correctForm: 'Ich war krank. Deswegen habe ich abgesagt.' }
      ],
      examples: [
        { german: 'Der Zug ist ausgefallen. Deshalb komme ich später.', english: 'Der Grund steht im ersten Satz, die Folge im zweiten.', breakdown: 'Deshalb + Verb auf Position 2.' },
        { german: 'Ich habe die E-Mail nicht bekommen, deswegen konnte ich nicht antworten.', english: '„deswegen“ ist Position 1 im zweiten Satz.', breakdown: 'deswegen + Verb.' },
        { german: 'Der Antrag war unvollständig. Daher wurde er zurückgeschickt.', english: '„daher“ klingt formell — gut für geschriebene Texte.', breakdown: 'daher + Verb.' },
        { german: 'Ich bin erkältet. Trotzdem gehe ich kurz einkaufen.', english: 'Man erwartet: Er bleibt zu Hause. Aber es kommt anders.', breakdown: 'trotzdem + Verb.' },
        { german: 'Die Wohnung ist klein. Dennoch gefällt sie mir sehr.', english: '„dennoch“ ist wie „trotzdem“, aber formeller.', breakdown: 'dennoch + Verb.' },
        { german: 'Der Preis ist gut. Allerdings liegt die Wohnung weit außerhalb.', english: '„allerdings“ nennt eine wichtige Einschränkung.', breakdown: 'allerdings + Verb.' },
        { german: 'Ich komme deshalb später.', english: 'Der Konnektor kann auch im Mittelfeld stehen.', breakdown: 'Neutrale Stellung.' },
        { german: 'Ich komme später, weil der Zug ausgefallen ist.', english: 'Derselbe Inhalt mit „weil“ — der Grund steht hinten.', breakdown: 'Nebensatz mit Verb am Ende.' },
        { german: 'Das Formular fehlte. Somit konnten wir den Antrag nicht bearbeiten.', english: '„somit“ ist sehr formell und klingt nach Behörde.', breakdown: 'somit + Verb.' },
        { german: 'Die Miete ist hoch. Jedoch sind die Nebenkosten niedrig.', english: '„jedoch“ ist die geschriebene Variante von „aber“.', breakdown: 'jedoch + Verb.' },
        { german: 'Ich hatte wenig Zeit. Trotzdem habe ich den Brief geschrieben.', english: 'Im Perfekt steht das Hilfsverb direkt nach „trotzdem“.', breakdown: 'trotzdem + habe + Partizip am Ende.' },
        { german: 'Der Kurs war voll. Deshalb musste ich einen anderen nehmen.', english: 'Mit Modalverb: „musste“ steht auf Position 2.', breakdown: 'deshalb + Modalverb.' },
        { german: 'Sie hat sich beworben. Dennoch hat sie keine Antwort bekommen.', english: 'Ein Gegensatz im Perfekt.', breakdown: 'dennoch + Hilfsverb.' },
        { german: 'Ich wohne weit weg. Daher fahre ich immer mit dem Zug.', english: 'Folge mit einer Ortsangabe.', breakdown: 'daher + Verb.' },
        { german: 'Das Angebot klingt gut. Allerdings habe ich noch Fragen.', english: 'Typischer Satz aus einer E-Mail.', breakdown: 'allerdings + Hilfsverb.' },
        { german: 'Obwohl ich erkältet bin, gehe ich einkaufen.', english: 'Derselbe Gegensatz als Nebensatz mit „obwohl“.', breakdown: 'obwohl + Verb am Ende.' },
        { german: 'Ich habe alles erklärt. Trotzdem versteht sie mich nicht.', english: 'Die Überraschung steht im zweiten Satz.', breakdown: 'trotzdem + Verb.' },
        { german: 'Es hat stark geregnet. Deswegen war die Straße gesperrt.', english: 'Grund und Folge im Präteritum.', breakdown: 'deswegen + Verb.' }
      ],
      comparisons: [
        { concept: '„weil“ oder „deshalb“?', explanation: '„weil“ leitet den Grund ein (Nebensatz). „deshalb“ leitet die Folge ein (Hauptsatz).' },
        { concept: '„obwohl“ oder „trotzdem“?', explanation: 'Nach „obwohl“ steht das Verb am Ende. Nach „trotzdem“ steht es sofort.' },
        { concept: '„deshalb“ oder „daher“?', explanation: 'Gleiche Bedeutung. „daher“ und „somit“ klingen formeller und passen in Briefe.' },
        { concept: '„trotzdem“ oder „dennoch“?', explanation: 'Gleiche Bedeutung. „dennoch“ ist die schriftliche, formellere Form.' },
        { concept: '„allerdings“ oder „trotzdem“?', explanation: '„allerdings“ schränkt nur ein. „trotzdem“ zeigt, dass etwas anders kommt als erwartet.' }
      ],
      quickSummary: [
        'deshalb/deswegen/daher = die Folge.',
        'trotzdem/dennoch = der Gegensatz.',
        'allerdings/jedoch = die Einschränkung.',
        'Nach allen kommt sofort das Verb.',
        'Alle können auch im Mittelfeld stehen.',
        'daher, dennoch, jedoch und somit klingen formeller.',
        'Der Grund steht immer VOR der Folge.',
        'Benutze „weil“ und „deshalb“ nie zusammen.',
        'Zwei oder drei Konnektoren pro Text reichen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Deshalb ich rufe später an.“', answer: 'Deshalb rufe ich später an.', explanation: '„Deshalb“ ist Position 1, danach kommt das Verb.' },
        { question: 'Welcher Konnektor zeigt einen Gegensatz: deshalb oder trotzdem?', answer: 'trotzdem', explanation: '„trotzdem“ zeigt: Es kommt anders als erwartet.' },
        { question: 'Was nennen deshalb, deswegen und daher?', answer: 'Die Folge.', explanation: 'Der Grund steht vorher.' },
        { question: 'Welches Wort ist das formelle „trotzdem“?', answer: 'dennoch', explanation: 'Gleiche Bedeutung, formellerer Ton.' },
        { question: 'Welches Wort ist das formelle „deshalb“?', answer: 'daher', explanation: 'Auch „somit“ passt in formelle Texte.' },
        { question: 'Was macht „allerdings“?', answer: 'Es schränkt ein.', explanation: 'Fast alles ist gut, aber ein Punkt stört.' },
        { question: 'Korrigiere: „Allerdings ich finde den Preis hoch.“', answer: 'Allerdings finde ich den Preis hoch.', explanation: 'Position 1, dann das Verb.' },
        { question: 'Kann „deshalb“ auch im Mittelfeld stehen?', answer: 'Ja.', explanation: 'Ich komme deshalb später.' },
        { question: 'Darfst du „weil“ und „deshalb“ zusammen benutzen?', answer: 'Nein.', explanation: 'Der Grund wird sonst zweimal genannt.' },
        { question: 'Was steht immer zuerst: Grund oder Folge?', answer: 'Der Grund.', explanation: 'Der Zug fiel aus. Deshalb kam ich später.' },
        { question: 'Welches Wort ist die geschriebene Form von „aber“?', answer: 'jedoch', explanation: 'Jedoch sind die Nebenkosten niedrig.' },
        { question: 'Was kommt nach „trotzdem“ im Perfekt?', answer: 'Das Hilfsverb.', explanation: 'Trotzdem habe ich den Brief geschrieben.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Termin wurde abgesagt. ___ brauche ich einen neuen Termin. (Folge)', answer: 'Deshalb', explanation: '„Deshalb“ nennt die Folge.' },
        { sentence: 'Ich war müde. ___ habe ich den Brief noch geschrieben. (Gegensatz)', answer: 'Trotzdem', explanation: '„Trotzdem“ zeigt den Gegensatz.' },
        { sentence: 'Der Antrag war unvollständig. ___ wurde er zurückgeschickt. (formelle Folge)', answer: 'Daher', explanation: '„Daher“ klingt formeller als „deshalb“.' },
        { sentence: 'Die Wohnung ist klein. ___ gefällt sie mir sehr. (formeller Gegensatz)', answer: 'Dennoch', explanation: '„Dennoch“ ist das formelle „trotzdem“.' },
        { sentence: 'Der Preis ist gut. ___ liegt die Wohnung weit außerhalb. (Einschränkung)', answer: 'Allerdings', explanation: 'Ein Punkt stört.' },
        { sentence: 'Der Zug ist ausgefallen. Deshalb ___ ich später. (kommen)', answer: 'komme', explanation: 'Nach Position 1 kommt sofort das Verb.' },
        { sentence: 'Ich war krank. Trotzdem ___ ich zur Arbeit gegangen. (sein)', answer: 'bin', explanation: 'Im Perfekt steht das Hilfsverb auf Position 2.' },
        { sentence: 'Der Kurs war voll. Deshalb ___ ich einen anderen nehmen. (müssen, Präteritum)', answer: 'musste', explanation: 'Das Modalverb steht auf Position 2.' },
        { sentence: 'Die Miete ist hoch. ___ sind die Nebenkosten niedrig. (formelles „aber“)', answer: 'Jedoch', explanation: '„Jedoch“ passt in geschriebene Texte.' },
        { sentence: 'Ich komme später, ___ der Zug ausgefallen ist. (Grund)', answer: 'weil', explanation: '„weil“ leitet den Grund ein.' },
        { sentence: 'Das Formular fehlte. ___ konnten wir nichts machen. (sehr formell)', answer: 'Somit', explanation: '„Somit“ klingt nach Behörde.' },
        { sentence: 'Es hat stark geregnet. Deswegen ___ die Straße gesperrt. (sein, Präteritum)', answer: 'war', explanation: 'Position 1, dann das Verb.' },
        { sentence: '___ ich erkältet bin, gehe ich einkaufen. (Gegensatz als Nebensatz)', answer: 'Obwohl', explanation: 'Nach „obwohl“ steht das Verb am Ende.' },
        { sentence: 'Das Angebot klingt gut. Allerdings ___ ich noch Fragen. (haben)', answer: 'habe', explanation: 'Nach „Allerdings“ kommt das Verb.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „trotzdem“ ist richtig?', options: ['Trotzdem ich gehe zum Arzt.', 'Trotzdem gehe ich zum Arzt.', 'Trotzdem zum Arzt gehe ich.'], correctIndex: 1, explanation: 'Nach „Trotzdem“ kommt sofort das Verb.' },
        { question: 'Was nennen deshalb, deswegen und daher?', options: ['den Grund', 'die Folge', 'die Bedingung'], correctIndex: 1, explanation: 'Der Grund steht vorher.' },
        { question: 'Welcher Satz mit „deshalb“ ist richtig?', options: ['Deshalb ich komme später.', 'Deshalb komme ich später.', 'Deshalb später komme ich.'], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welches Wort ist das formelle „trotzdem“?', options: ['dennoch', 'deswegen', 'außerdem'], correctIndex: 0, explanation: 'Gleiche Bedeutung, formellerer Ton.' },
        { question: 'Welches Wort ist das formelle „deshalb“?', options: ['jedoch', 'daher', 'trotzdem'], correctIndex: 1, explanation: 'Auch „somit“ ist sehr formell.' },
        { question: 'Was macht „allerdings“?', options: ['es schränkt ein', 'es nennt die Folge', 'es nennt den Grund'], correctIndex: 0, explanation: 'Fast alles ist gut, aber ein Punkt stört.' },
        { question: 'Welcher Satz mit „allerdings“ ist richtig?', options: ['Allerdings ich finde den Preis hoch.', 'Allerdings finde ich den Preis hoch.', 'Allerdings den Preis ich finde hoch.'], correctIndex: 1, explanation: 'Auch „allerdings“ besetzt Position 1.' },
        { question: 'Welcher Satz sagt dasselbe wie „Ich komme später, weil der Zug ausfiel“?', options: [
            'Der Zug fiel aus. Deshalb komme ich später.',
            'Der Zug fiel aus. Trotzdem komme ich später.',
            'Der Zug fiel aus. Allerdings komme ich später.'
          ], correctIndex: 0, explanation: '„deshalb“ nennt die Folge.' },
        { question: 'Welcher Satz ist doppelt gemoppelt?', options: [
            'Ich komme später, weil der Zug ausgefallen ist.',
            'Weil der Zug ausgefallen ist, deshalb komme ich später.',
            'Der Zug ist ausgefallen. Deshalb komme ich später.'
          ], correctIndex: 1, explanation: 'Der Grund wird zweimal genannt.' },
        { question: 'Welcher Satz im Perfekt ist richtig?', options: ['Trotzdem ich habe den Brief geschrieben.', 'Trotzdem habe ich den Brief geschrieben.', 'Trotzdem den Brief ich geschrieben habe.'], correctIndex: 1, explanation: 'Das Hilfsverb steht auf Position 2.' },
        { question: 'Wo kann „deshalb“ noch stehen?', options: ['im Mittelfeld', 'am Satzende', 'nach dem Partizip'], correctIndex: 0, explanation: 'Ich komme deshalb später.' },
        { question: 'Welches Wort ist die geschriebene Form von „aber“?', options: ['jedoch', 'daher', 'deswegen'], correctIndex: 0, explanation: 'Jedoch sind die Nebenkosten niedrig.' },
        { question: 'Welcher Satz mit Modalverb ist richtig?', options: ['Deshalb ich musste einen anderen Kurs nehmen.', 'Deshalb musste ich einen anderen Kurs nehmen.', 'Deshalb einen anderen Kurs ich musste nehmen.'], correctIndex: 1, explanation: 'Das Modalverb steht auf Position 2.' },
        { question: 'Welcher Satz mit „obwohl“ ist richtig?', options: ['Obwohl ich bin erkältet, gehe ich einkaufen.', 'Obwohl ich erkältet bin, gehe ich einkaufen.', 'Obwohl erkältet ich bin, gehe ich einkaufen.'], correctIndex: 1, explanation: 'Nach „obwohl“ steht das Verb am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug hatte Verspätung. Die Folge: Du hast den Termin verpasst. (mit „deshalb“)', correctAnswer: 'Der Zug hatte Verspätung, deshalb habe ich den Termin verpasst.', explanation: 'Nach „deshalb“ kommt sofort das Verb.' },
        { prompt: 'Sag: Du warst krank. Die Folge: Du hast abgesagt. (mit „deswegen“)', correctAnswer: 'Ich war krank, deswegen habe ich abgesagt.', explanation: 'Position 1, dann das Hilfsverb.' },
        { prompt: 'Sag: Du bist erkältet. Der Gegensatz: Du gehst einkaufen. (mit „trotzdem“)', correctAnswer: 'Ich bin erkältet, trotzdem gehe ich einkaufen.', explanation: 'Nach „trotzdem“ kommt das Verb.' },
        { prompt: 'Sag es formell: Der Antrag war unvollständig. Die Folge: Er wurde zurückgeschickt. (mit „daher“)', correctAnswer: 'Der Antrag war unvollständig, daher wurde er zurückgeschickt.', explanation: '„daher“ klingt formeller.' },
        { prompt: 'Sag: Der Preis ist gut. Die Einschränkung: Die Lage ist schlecht. (mit „allerdings“)', correctAnswer: 'Der Preis ist gut, allerdings ist die Lage schlecht.', explanation: '„allerdings“ schränkt ein.' },
        { prompt: 'Sag es formell: Die Wohnung ist klein. Der Gegensatz: Sie gefällt dir. (mit „dennoch“)', correctAnswer: 'Die Wohnung ist klein, dennoch gefällt sie mir.', explanation: '„dennoch“ ist das formelle „trotzdem“.' },
        { prompt: 'Sag es mit „weil“: Du kommst später. Der Zug ist ausgefallen.', correctAnswer: 'Ich komme später, weil der Zug ausgefallen ist.', explanation: 'Nach „weil“ steht das Verb am Ende.' },
        { prompt: 'Sag es mit „obwohl“: Du bist erkältet. Du gehst einkaufen.', correctAnswer: 'Obwohl ich erkältet bin, gehe ich einkaufen.', explanation: 'Der Gegensatz steht im Nebensatz.' },
        { prompt: 'Sag: Der Kurs war voll. Die Folge: Du musstest einen anderen nehmen. (mit „deshalb“)', correctAnswer: 'Der Kurs war voll, deshalb musste ich einen anderen nehmen.', explanation: 'Das Modalverb steht auf Position 2.' }
      ]
    },
    reviewCards: [
      { front: 'deshalb/deswegen/daher', back: 'Die Folge: Deshalb komme ich später.' },
      { front: 'trotzdem/dennoch', back: 'Der Gegensatz: Trotzdem komme ich.' },
      { front: 'allerdings/jedoch', back: 'Die Einschränkung: Allerdings ist die Lage schlecht.' },
      { front: 'Die Wortstellung', back: 'Konnektor auf Position 1 → Verb auf Position 2.' },
      { front: 'Formell oder normal?', back: 'daher, dennoch, jedoch, somit = formell.' },
      { front: 'Reihenfolge', back: 'Der Grund steht immer VOR der Folge.' },
      { front: '„weil“ oder „deshalb“?', back: 'weil = Grund im Nebensatz. deshalb = Folge im Hauptsatz.' },
      { front: '„obwohl“ oder „trotzdem“?', back: 'obwohl = Verb am Ende. trotzdem = Verb sofort.' },
      { front: 'Im Mittelfeld', back: 'Ich komme deshalb später. — neutraler.' },
      { front: 'Im Perfekt', back: 'Trotzdem habe ich den Brief geschrieben.' },
      { front: 'Häufiger Fehler', back: 'Nie „weil“ und „deshalb“ im selben Satz.' },
      { front: 'Für die Prüfung', back: 'Zwei oder drei Konnektoren pro Text reichen.' }
    ],
    relatedTopics: ['b1-connector-effects', 'b1-obwohl-damit-sodass', 'b1-connectors-addition-limitation', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-connectors-addition-limitation',
    category: 'Connectors',
    title: 'Konnektoren für Ergänzung und Einschränkung',
    shortDescription: 'außerdem, zusätzlich, allerdings, jedoch und „zwar … aber“.',
    whyItMatters: 'In E-Mails, Beschwerden und Meinungen klingst du erwachsener, wenn du etwas ergänzt und dann klar einschränkst.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'text flow', 'formal writing', 'zwar aber'],
    lesson: {
      overview: 'Auf B1 musst du oft zwei Seiten einer Sache zeigen. Manche Konnektoren ergänzen, andere schränken ein.',
      coreRule: 'außerdem und zusätzlich ergänzen. allerdings und jedoch schränken ein. Am Satzanfang kommt danach sofort das Verb.',
      detailedExplanation: [
        'In einer E-Mail hast du oft mehrere Punkte. Dann brauchst du Wörter, die ergänzen oder einschränken.',
        '„außerdem“ ergänzt einen zweiten Punkt. Man benutzt es beim Sprechen und beim Schreiben.',
        '„zusätzlich“ heißt: Es kommt noch etwas dazu. Es steht oft in formellen Texten — bei Kosten, Dokumenten oder Bedingungen.',
        '„darüber hinaus“ und „ferner“ sind noch formeller. Sie passen in Briefe an Ämter.',
        'Alle diese Wörter besetzen Position 1. Danach kommt sofort das Verb.',
        'Falsch ist also „Außerdem ich brauche …“. Richtig ist „Außerdem brauche ich …“.',
        'Sie können auch im Mittelfeld stehen: Ich brauche außerdem eine Kopie. Das klingt neutraler.',
        '„allerdings“ und „jedoch“ nennen eine Einschränkung oder eine Ausnahme.',
        'Der Unterschied ist der Ton: „allerdings“ hört man oft beim Sprechen, „jedoch“ liest man in Texten.',
        '„zwar … aber“ zeigt beide Seiten: Der erste Teil stimmt, aber der zweite ist wichtiger.',
        'Wichtig bei „zwar … aber“: „zwar“ steht im ersten Satz, „aber“ im zweiten.',
        'Steht „zwar“ auf Position 1, kommt danach das Verb: Zwar ist die Wohnung klein, …',
        '„zwar“ kann auch im Mittelfeld stehen: Die Wohnung ist zwar klein, aber sie ist hell.',
        '„aber“ gehört zu ADUSO. Danach bleibt die normale Wortstellung: aber sie ist hell.',
        'Ein typischer Aufbau in der Prüfung: erst ein Punkt, dann „außerdem“, dann „allerdings“.',
        'Beispiel: Der Kurs ist gut. Außerdem ist er praktisch. Allerdings ist er teuer.',
        'So zeigst du, dass du fair denkst — und genau das erwartet die B1-Prüfung.',
        'Achte auf das Komma: Vor „aber“ steht immer eins.',
        'Benutze nicht zu viele dieser Wörter. Sonst klingt der Text überladen.'
      ],
      structurePatterns: [
        'Außerdem + Verb + Subjekt …',
        'Zusätzlich + Verb + Subjekt …',
        'Allerdings/Jedoch + Verb + Subjekt …',
        'Zwar + Verb + Subjekt …, aber + Subjekt + Verb …',
        'Subjekt + Verb + zwar + …, aber + Subjekt + Verb …',
        'Subjekt + Verb + außerdem + Rest (im Mittelfeld)',
        'Darüber hinaus + Verb + Subjekt … (sehr formell)',
        'Aussage. Außerdem … Allerdings … (typischer Prüfungsaufbau)'
      ],
      memoryTips: [
        '„außerdem“ ergänzt, „allerdings“ schränkt ein.',
        '„zwar“ bereitet den Gegensatz vor, „aber“ bringt ihn.',
        'Nimm „zusätzlich“, wenn eine Bedingung, eine Gebühr oder ein Schritt DAZUkommt.',
        '„zwar“ kommt nie allein — „aber“ gehört dazu.',
        'Nach „aber“ bleibt alles normal, nach „jedoch“ dreht sich der Satz.',
        'Erst ergänzen, dann einschränken — das klingt fair.'
      ],
      commonMistakes: [
        { mistake: '„Außerdem ich brauche eine Kopie“ sagen.', whyWrong: 'Nach „Außerdem“ kommt sofort das Verb.', correctForm: 'Außerdem brauche ich eine Kopie.' },
        { mistake: '„Zwar die Wohnung ist teuer“ sagen.', whyWrong: 'Steht „zwar“ vorne, muss das Verb auf Position 2 stehen.', correctForm: 'Zwar ist die Wohnung teuer, aber sie ist zentral.' },
        { mistake: 'Nach „jedoch“ am Satzanfang das Subjekt zuerst stellen.', whyWrong: '„jedoch“ funktioniert wie „trotzdem“ — danach kommt das Verb.', correctForm: 'Jedoch ist der Termin ungünstig.' },
        { mistake: '„zwar“ ohne „aber“ benutzen.', whyWrong: '„zwar“ kündigt einen Gegensatz an — der muss auch kommen.', correctForm: 'Zwar ist es teuer, aber es lohnt sich.' },
        { mistake: 'Nach „aber“ das Verb ans Ende stellen.', whyWrong: '„aber“ gehört zu ADUSO und ändert nichts.', correctForm: '…, aber sie ist sehr hell.' },
        { mistake: '„Allerdings“ und „aber“ im selben Satz benutzen.', whyWrong: 'Beide schränken ein — einer reicht.', correctForm: 'Der Kurs ist gut. Allerdings ist er teuer.' },
        { mistake: 'Vor „aber“ das Komma vergessen.', whyWrong: 'Vor „aber“ steht immer ein Komma.', correctForm: 'Es ist klein, aber sehr hell.' }
      ],
      examples: [
        { german: 'Ich brauche einen Termin. Außerdem brauche ich eine neue Bescheinigung.', english: '„Außerdem“ ergänzt einen zweiten Punkt.', breakdown: 'Außerdem + Verb.' },
        { german: 'Zusätzlich müssen Sie den Mietvertrag mitbringen.', english: 'So klingt eine offizielle Anweisung.', breakdown: 'Zusätzlich + Verb.' },
        { german: 'Der Kurs gefällt mir. Allerdings ist er ziemlich teuer.', english: '„Allerdings“ schränkt das Positive ein.', breakdown: 'Allerdings + Verb.' },
        { german: 'Die Antwort war freundlich. Jedoch war sie nicht hilfreich.', english: '„Jedoch“ klingt formell und geschrieben.', breakdown: 'Jedoch + Verb.' },
        { german: 'Zwar habe ich schon angerufen, aber ich habe niemanden erreicht.', english: 'Beide Seiten: Ich habe angerufen — aber ohne Erfolg.', breakdown: 'zwar … aber.' },
        { german: 'Der Job ist interessant, aber die Arbeitszeiten sind schwierig.', english: 'Nach „aber“ bleibt die normale Wortstellung.', breakdown: 'aber + Subjekt + Verb.' },
        { german: 'Ich brauche außerdem eine Kopie vom Ausweis.', english: '„außerdem“ kann auch im Mittelfeld stehen.', breakdown: 'Neutrale Stellung.' },
        { german: 'Die Wohnung ist zwar klein, aber sie ist sehr hell.', english: 'Hier steht „zwar“ im Mittelfeld.', breakdown: 'zwar im Mittelfeld, aber danach.' },
        { german: 'Darüber hinaus benötigen wir eine Kopie Ihres Vertrags.', english: '„Darüber hinaus“ ist sehr formell.', breakdown: 'Darüber hinaus + Verb.' },
        { german: 'Der Kurs ist gut. Außerdem ist er praktisch. Allerdings ist er teuer.', english: 'Erst ergänzen, dann einschränken — ein fairer Text.', breakdown: 'Typischer Prüfungsaufbau.' },
        { german: 'Zusätzlich fallen jeden Monat zwölf Euro Gebühren an.', english: 'Typisch für Kosten und Verträge.', breakdown: 'Zusätzlich + Verb.' },
        { german: 'Ich habe das Formular ausgefüllt. Außerdem habe ich den Nachweis hochgeladen.', english: 'Im Perfekt steht das Hilfsverb direkt danach.', breakdown: 'Außerdem + Hilfsverb.' },
        { german: 'Das Angebot ist günstig. Allerdings müssen Sie zwei Jahre bleiben.', english: 'Die Einschränkung kommt mit einem Modalverb.', breakdown: 'Allerdings + Modalverb.' },
        { german: 'Zwar ist der Weg weit, aber die Miete ist niedrig.', english: 'Nachteil zuerst, Vorteil danach.', breakdown: 'Zwar auf Position 1.' },
        { german: 'Die Lieferung war schnell. Jedoch fehlte ein Teil.', english: 'Ein Satz aus einer Beschwerde.', breakdown: 'Jedoch + Verb.' },
        { german: 'Ferner bitte ich Sie um eine schriftliche Bestätigung.', english: '„Ferner“ ist sehr formell und selten.', breakdown: 'Ferner + Verb.' },
        { german: 'Ich kann leider nicht kommen. Außerdem bin ich nächste Woche im Urlaub.', english: 'Zwei Gründe in einer kurzen Absage.', breakdown: 'Außerdem + Verb.' },
        { german: 'Zwar kenne ich die Regel, aber ich vergesse sie oft.', english: 'Wissen und Praxis sind zwei Seiten.', breakdown: 'zwar … aber.' }
      ],
      comparisons: [
        { concept: '„außerdem“ oder „zusätzlich“?', explanation: '„außerdem“ ergänzt allgemein. „zusätzlich“ heißt: Es kommt noch etwas dazu.' },
        { concept: '„aber“ oder „jedoch“?', explanation: '„aber“ ist normal und häufig. „jedoch“ klingt formeller und geschrieben.' },
        { concept: '„aber“ oder „allerdings“?', explanation: 'Nach „aber“ bleibt die Wortstellung normal. Nach „allerdings“ kommt sofort das Verb.' },
        { concept: '„zwar … aber“ oder nur „aber“?', explanation: '„zwar“ kündigt den Gegensatz schon an. Nur „aber“ kommt überraschender.' },
        { concept: 'Position 1 oder Mittelfeld?', explanation: 'Außerdem brauche ich eine Kopie betont stark. Ich brauche außerdem eine Kopie klingt neutraler.' }
      ],
      quickSummary: [
        'außerdem und zusätzlich ergänzen.',
        'allerdings und jedoch schränken ein.',
        '„zwar … aber“ zeigt beide Seiten.',
        'Am Satzanfang kommt danach sofort das Verb.',
        '„zwar“ kommt nie ohne „aber“.',
        'Nach „aber“ bleibt die Wortstellung normal.',
        'darüber hinaus und ferner sind sehr formell.',
        'Alle können auch im Mittelfeld stehen.',
        'Erst ergänzen, dann einschränken.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Außerdem ich habe eine Frage.“', answer: 'Außerdem habe ich eine Frage.', explanation: 'Nach „Außerdem“ kommt das Verb.' },
        { question: 'Welches Wort ergänzt: außerdem oder allerdings?', answer: 'außerdem', explanation: '„allerdings“ schränkt ein.' },
        { question: 'Was gehört immer zu „zwar“?', answer: 'aber', explanation: 'Zwar ist es teuer, aber es lohnt sich.' },
        { question: 'Was passiert nach „aber“ mit dem Verb?', answer: 'Nichts — die Wortstellung bleibt normal.', explanation: '„aber“ gehört zu ADUSO.' },
        { question: 'Was passiert nach „jedoch“ am Satzanfang?', answer: 'Das Verb kommt sofort.', explanation: 'Jedoch ist der Termin ungünstig.' },
        { question: 'Welches Wort passt zu Kosten und Gebühren?', answer: 'zusätzlich', explanation: 'Zusätzlich fallen Gebühren an.' },
        { question: 'Welche zwei Wörter sind sehr formell?', answer: 'darüber hinaus und ferner', explanation: 'Sie passen in Briefe an Ämter.' },
        { question: 'Kann „außerdem“ im Mittelfeld stehen?', answer: 'Ja.', explanation: 'Ich brauche außerdem eine Kopie.' },
        { question: 'Korrigiere: „Zwar die Wohnung ist teuer.“', answer: 'Zwar ist die Wohnung teuer.', explanation: '„Zwar“ besetzt Position 1.' },
        { question: 'Was steht immer vor „aber“?', answer: 'Ein Komma.', explanation: 'Es ist klein, aber hell.' },
        { question: 'Darfst du „allerdings“ und „aber“ zusammen benutzen?', answer: 'Nein.', explanation: 'Beide schränken ein.' },
        { question: 'Welcher Aufbau klingt in der Prüfung fair?', answer: 'Erst ergänzen, dann einschränken.', explanation: 'Außerdem ist er praktisch. Allerdings ist er teuer.' }
      ],
      fillInTheBlank: [
        { sentence: '___ ist die Wohnung klein, aber sie ist sehr hell.', answer: 'Zwar', explanation: '„Zwar“ bereitet den Gegensatz mit „aber“ vor.' },
        { sentence: 'Ich brauche einen Termin. ___ brauche ich eine Bescheinigung. (Ergänzung)', answer: 'Außerdem', explanation: '„Außerdem“ ergänzt einen zweiten Punkt.' },
        { sentence: '___ müssen Sie den Mietvertrag mitbringen. (formelle Ergänzung)', answer: 'Zusätzlich', explanation: 'Typisch für offizielle Anweisungen.' },
        { sentence: 'Der Kurs gefällt mir. ___ ist er ziemlich teuer. (Einschränkung)', answer: 'Allerdings', explanation: 'Ein Punkt stört.' },
        { sentence: 'Die Antwort war freundlich. ___ war sie nicht hilfreich. (formell)', answer: 'Jedoch', explanation: '„Jedoch“ klingt geschrieben.' },
        { sentence: 'Außerdem ___ ich noch eine Frage. (haben)', answer: 'habe', explanation: 'Nach Position 1 kommt das Verb.' },
        { sentence: 'Zwar ___ ich schon angerufen, aber niemand war da. (haben)', answer: 'habe', explanation: '„Zwar“ besetzt Position 1.' },
        { sentence: 'Die Wohnung ist ___ klein, aber sie ist hell. (im Mittelfeld)', answer: 'zwar', explanation: '„zwar“ kann auch im Mittelfeld stehen.' },
        { sentence: '___ hinaus benötigen wir eine Kopie Ihres Vertrags. (sehr formell)', answer: 'Darüber', explanation: '„Darüber hinaus“ ist Behördensprache.' },
        { sentence: 'Der Job ist interessant, ___ die Arbeitszeiten sind schwierig.', answer: 'aber', explanation: 'Nach „aber“ bleibt die Wortstellung normal.' },
        { sentence: 'Das Angebot ist günstig. Allerdings ___ Sie zwei Jahre bleiben. (müssen)', answer: 'müssen', explanation: 'Das Modalverb steht auf Position 2.' },
        { sentence: 'Ich habe das Formular ausgefüllt. Außerdem ___ ich den Nachweis hochgeladen. (haben)', answer: 'habe', explanation: 'Im Perfekt steht das Hilfsverb auf Position 2.' },
        { sentence: 'Die Lieferung war schnell. Jedoch ___ ein Teil. (fehlen, Präteritum)', answer: 'fehlte', explanation: 'Ein Satz aus einer Beschwerde.' },
        { sentence: '___ bitte ich Sie um eine schriftliche Bestätigung. (sehr formell)', answer: 'Ferner', explanation: '„Ferner“ ist selten und sehr formell.' }
      ],
      multipleChoice: [
        { question: 'Welcher Konnektor sagt: Es kommt noch etwas dazu?', options: ['jedoch', 'zusätzlich', 'trotzdem'], correctIndex: 1, explanation: '„zusätzlich“ ergänzt etwas Neues.' },
        { question: 'Welcher Satz mit „außerdem“ ist richtig?', options: ['Außerdem ich brauche eine Kopie.', 'Außerdem brauche ich eine Kopie.', 'Außerdem eine Kopie ich brauche.'], correctIndex: 1, explanation: 'Nach Position 1 kommt das Verb.' },
        { question: 'Welcher Satz mit „zwar“ ist richtig?', options: ['Zwar die Wohnung ist teuer, aber sie ist zentral.', 'Zwar ist die Wohnung teuer, aber sie ist zentral.', 'Zwar teuer die Wohnung ist, aber sie ist zentral.'], correctIndex: 1, explanation: '„Zwar“ besetzt Position 1.' },
        { question: 'Was gehört immer zu „zwar“?', options: ['aber', 'und', 'denn'], correctIndex: 0, explanation: '„zwar“ kündigt einen Gegensatz an.' },
        { question: 'Was passiert nach „aber“ mit dem Verb?', options: ['es geht ans Ende', 'nichts, die Stellung bleibt normal', 'es kommt sofort'], correctIndex: 1, explanation: '„aber“ gehört zu ADUSO.' },
        { question: 'Welcher Satz mit „jedoch“ ist richtig?', options: ['Jedoch der Termin ist ungünstig.', 'Jedoch ist der Termin ungünstig.', 'Jedoch ungünstig der Termin ist.'], correctIndex: 1, explanation: 'Nach „jedoch“ kommt das Verb.' },
        { question: 'Welches Wortpaar ist sehr formell?', options: ['außerdem und auch', 'darüber hinaus und ferner', 'und und oder'], correctIndex: 1, explanation: 'Sie passen in Briefe an Ämter.' },
        { question: 'Welcher Satz ist doppelt gemoppelt?', options: [
            'Der Kurs ist gut. Allerdings ist er teuer.',
            'Der Kurs ist gut, allerdings aber ist er teuer.',
            'Der Kurs ist gut, aber er ist teuer.'
          ], correctIndex: 1, explanation: '„allerdings“ und „aber“ schränken beide ein.' },
        { question: 'Welcher Satz mit „zwar“ im Mittelfeld ist richtig?', options: [
            'Die Wohnung zwar ist klein, aber hell.',
            'Die Wohnung ist zwar klein, aber hell.',
            'Die Wohnung ist klein zwar, aber hell.'
          ], correctIndex: 1, explanation: '„zwar“ steht nach dem Verb.' },
        { question: 'Welcher Konnektor schränkt ein?', options: ['außerdem', 'allerdings', 'zusätzlich'], correctIndex: 1, explanation: 'Die anderen beiden ergänzen.' },
        { question: 'Welcher Aufbau klingt in der Prüfung fair?', options: [
            'erst einschränken, dann ergänzen',
            'erst ergänzen, dann einschränken',
            'nur einschränken'
          ], correctIndex: 1, explanation: 'Außerdem ist er praktisch. Allerdings ist er teuer.' },
        { question: 'Welcher Satz im Perfekt ist richtig?', options: [
            'Außerdem ich habe den Nachweis hochgeladen.',
            'Außerdem habe ich den Nachweis hochgeladen.',
            'Außerdem den Nachweis ich hochgeladen habe.'
          ], correctIndex: 1, explanation: 'Das Hilfsverb steht auf Position 2.' },
        { question: 'Was steht immer vor „aber“?', options: ['ein Punkt', 'ein Komma', 'nichts'], correctIndex: 1, explanation: 'Es ist klein, aber hell.' },
        { question: 'Welcher Satz mit Modalverb ist richtig?', options: [
            'Allerdings Sie müssen zwei Jahre bleiben.',
            'Allerdings müssen Sie zwei Jahre bleiben.',
            'Allerdings zwei Jahre Sie bleiben müssen.'
          ], correctIndex: 1, explanation: 'Das Modalverb steht auf Position 2.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Antwort war schnell. Die Einschränkung: Sie war nicht klar. (mit „jedoch“)', correctAnswer: 'Die Antwort war schnell, jedoch war sie nicht klar.', explanation: 'Nach „jedoch“ kommt sofort das Verb.' },
        { prompt: 'Sag: Du brauchst einen Termin. Die Ergänzung: Du brauchst eine Bescheinigung. (mit „außerdem“)', correctAnswer: 'Ich brauche einen Termin, außerdem brauche ich eine Bescheinigung.', explanation: 'Nach „außerdem“ kommt das Verb.' },
        { prompt: 'Sag: Der Kurs gefällt dir. Die Einschränkung: Er ist teuer. (mit „allerdings“)', correctAnswer: 'Der Kurs gefällt mir, allerdings ist er teuer.', explanation: '„allerdings“ besetzt Position 1.' },
        { prompt: 'Sag: Die Wohnung ist klein. Der Vorteil: Sie ist hell. (mit „zwar … aber“)', correctAnswer: 'Zwar ist die Wohnung klein, aber sie ist hell.', explanation: '„zwar“ kündigt den Gegensatz an.' },
        { prompt: 'Sag es formell: Sie müssen den Mietvertrag mitbringen. (mit „zusätzlich“)', correctAnswer: 'Zusätzlich müssen Sie den Mietvertrag mitbringen.', explanation: 'Das Modalverb steht auf Position 2.' },
        { prompt: 'Sag: Du hast angerufen. Das Problem: Niemand war da. (mit „zwar … aber“)', correctAnswer: 'Zwar habe ich angerufen, aber niemand war da.', explanation: 'Im Perfekt steht das Hilfsverb nach „zwar“.' },
        { prompt: 'Sag: Der Job ist interessant. Das Problem: Die Zeiten sind schwierig. (mit „aber“)', correctAnswer: 'Der Job ist interessant, aber die Zeiten sind schwierig.', explanation: 'Nach „aber“ bleibt alles normal.' },
        { prompt: 'Sag: Du hast das Formular ausgefüllt. Die Ergänzung: Du hast unterschrieben.', correctAnswer: 'Außerdem habe ich unterschrieben.', explanation: 'Position 1, dann das Hilfsverb.' },
        { prompt: 'Sag es formell: Sie brauchen eine Kopie des Vertrags. (mit „darüber hinaus“)', correctAnswer: 'Darüber hinaus brauchen Sie eine Kopie des Vertrags.', explanation: 'Sehr formelle Ergänzung.' }
      ]
    },
    reviewCards: [
      { front: 'Wortstellung nach „außerdem“', back: 'Außerdem brauche ich …' },
      { front: '„zwar … aber“', back: 'Zwar ist es teuer, aber es ist wichtig.' },
      { front: 'Ergänzen', back: 'außerdem, zusätzlich, darüber hinaus, ferner' },
      { front: 'Einschränken', back: 'allerdings, jedoch' },
      { front: 'Nach „aber“', back: 'Die Wortstellung bleibt normal — aber sie ist hell.' },
      { front: 'Nach „jedoch“', back: 'Das Verb kommt sofort — jedoch ist er teuer.' },
      { front: '„zusätzlich“', back: 'Für Kosten, Gebühren und Bedingungen.' },
      { front: 'Im Mittelfeld', back: 'Ich brauche außerdem eine Kopie. — neutraler.' },
      { front: '„zwar“ im Mittelfeld', back: 'Die Wohnung ist zwar klein, aber hell.' },
      { front: 'Komma', back: 'Vor „aber“ steht immer ein Komma.' },
      { front: 'Häufiger Fehler', back: 'Nie „allerdings“ und „aber“ zusammen.' },
      { front: 'Prüfungsaufbau', back: 'Erst ergänzen, dann einschränken — das klingt fair.' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-formal-emails-complaints', 'b1-connectors-consequence-contrast', 'b1-einerseits-text-flow']
  }),
  createB1Topic({
    id: 'b1-paired-connectors',
    category: 'Connectors',
    title: 'Doppel-Konnektoren',
    shortDescription: 'entweder … oder, weder … noch, sowohl … als auch und nicht nur … sondern auch.',
    whyItMatters: 'Mit diesen Paaren vergleichst du Möglichkeiten, lehnst beide ab oder zeigst eine ausgewogene Meinung.',
    difficulty: 'hard',
    estimatedMinutes: 36,
    prerequisites: ['b1-connector-effects'],
    tags: ['connectors', 'comparison', 'text flow', 'Doppelkonnektoren'],
    lesson: {
      overview: 'Doppel-Konnektoren verbinden zwei gleichwertige Ideen. Du brauchst sie für Auswahl, für Listen und für stärkere Argumente.',
      coreRule: 'Beide Teile müssen grammatisch gleich sein: Nomen mit Nomen, Verb mit Verb, Satz mit Satz.',
      detailedExplanation: [
        'Ein Doppel-Konnektor besteht aus zwei Teilen. Der erste Teil kündigt den zweiten schon an.',
        'Die wichtigste Regel heißt Parallelität: Was links steht, muss auch rechts stehen.',
        'Also Nomen mit Nomen, Verb mit Verb, ganzer Satz mit ganzem Satz.',
        '„entweder … oder“ zeigt eine Auswahl zwischen zwei Möglichkeiten.',
        'Steht „entweder“ auf Position 1, kommt danach das Verb: Entweder rufe ich an …',
        '„entweder“ kann auch im Mittelfeld stehen: Ich rufe entweder heute an oder morgen.',
        '„weder … noch“ verneint BEIDE Möglichkeiten. Deshalb darf kein zusätzliches „nicht“ dazu.',
        '„weder … noch“ ist die negative Form von „sowohl … als auch“.',
        'Nach „noch“ dreht sich der Satz oft um: …, noch hat er geschrieben.',
        '„sowohl … als auch“ nennt zwei positive Dinge. Es steht oft in formellen Beschreibungen.',
        'Wichtig beim Verb: „sowohl A als auch B“ als Subjekt bekommt meistens die Pluralform.',
        'Sowohl der Chef als auch die Kollegin kommen. — nicht „kommt“.',
        '„nicht nur … sondern auch“ nennt zwei Dinge — und der zweite Teil ist stärker oder wichtiger.',
        'Vor „sondern“ steht immer ein Komma. Das vergessen viele.',
        '„sondern“ braucht immer eine Verneinung davor — hier ist das „nicht nur“.',
        'Ein weiteres Paar ist „je … desto“: Je mehr ich lerne, desto sicherer werde ich.',
        'Bei „je … desto“ steht im ersten Teil ein Nebensatz, im zweiten kommt sofort das Verb.',
        'Diese Paare klingen erwachsener, als immer nur „und“, „oder“ und „nicht“ zu benutzen.',
        'In der B1-Prüfung zeigen sie, dass du Sätze bewusst bauen kannst.',
        'Nimm pro Text aber nur ein oder zwei. Sonst wirkt der Text künstlich.'
      ],
      structurePatterns: [
        'Entweder + A + oder + B',
        'Weder + A + noch + B',
        'Sowohl + A + als auch + B',
        'Nicht nur + A + sondern auch + B',
        'Subjekt + Verb + entweder + A + oder + B (im Mittelfeld)',
        'Sowohl A als auch B + Verb im Plural',
        'Je + Nebensatz, desto + Verb + Subjekt',
        'Subjekt + Verb + nicht nur + A, sondern auch + B'
      ],
      memoryTips: [
        '„weder“ heißt schon „nicht“ — setz kein zweites „nicht“ dazu.',
        '„sowohl“ ist positiv, „weder“ ist negativ.',
        'Beide Seiten müssen grammatisch gleich aussehen.',
        '„sowohl … als auch“ als Subjekt → Verb im Plural.',
        'Vor „sondern“ steht immer ein Komma.',
        'Deck die eine Seite ab: Passt die andere Seite noch allein? Dann stimmt es.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe weder Zeit noch nicht Geld“ sagen.', whyWrong: '„weder … noch“ verneint schon beide Teile.', correctForm: 'Ich habe weder Zeit noch Geld.' },
        { mistake: '„Sowohl der Chef und die Kollegin“ sagen.', whyWrong: '„sowohl“ gehört zu „als auch“, nicht zu „und“.', correctForm: 'Sowohl der Chef als auch die Kollegin kommen.' },
        { mistake: '„Nicht nur ich brauche Hilfe, sondern auch Dokumente“ sagen.', whyWrong: 'Die zwei Teile passen grammatisch nicht zusammen.', correctForm: 'Ich brauche nicht nur Hilfe, sondern auch Dokumente.' },
        { mistake: '„Entweder ich rufe an oder schreibe“ sagen.', whyWrong: 'Steht „entweder“ vorn, kommt danach das Verb.', correctForm: 'Entweder rufe ich an oder ich schreibe.' },
        { mistake: '„Sowohl der Chef als auch die Kollegin kommt“ sagen.', whyWrong: 'Zwei Personen brauchen die Pluralform.', correctForm: 'Sowohl der Chef als auch die Kollegin kommen.' },
        { mistake: 'Vor „sondern“ das Komma vergessen.', whyWrong: 'Vor „sondern“ steht immer ein Komma.', correctForm: 'nicht nur schnell, sondern auch günstig' },
        { mistake: '„nicht nur … aber auch“ sagen.', whyWrong: 'Das Paar heißt „nicht nur … sondern auch“.', correctForm: 'nicht nur praktisch, sondern auch günstig' }
      ],
      examples: [
        { german: 'Entweder rufe ich heute an oder ich schreibe morgen eine E-Mail.', english: 'Zwei Möglichkeiten zur Auswahl.', breakdown: 'entweder … oder.' },
        { german: 'Wir können entweder den früheren Zug nehmen oder später fahren.', english: 'Auch hier: eine Auswahl.', breakdown: 'entweder … oder.' },
        { german: 'Ich habe weder eine Antwort noch eine Bestätigung bekommen.', english: 'Beides fehlt — und kein zusätzliches „nicht“.', breakdown: 'weder … noch verneint beides.' },
        { german: 'Der Kurs ist sowohl praktisch als auch gut organisiert.', english: 'Zwei positive Eigenschaften.', breakdown: 'sowohl … als auch.' },
        { german: 'Sie spricht sowohl mit dem Vermieter als auch mit der Hausverwaltung.', english: 'Beide Teile sind grammatisch gleich gebaut.', breakdown: 'sowohl … als auch (mit Präposition).' },
        { german: 'Ich muss nicht nur das Formular ausfüllen, sondern auch einen Nachweis hochladen.', english: 'Der zweite Teil bringt eine zusätzliche Pflicht.', breakdown: 'nicht nur … sondern auch.' },
        { german: 'Sowohl der Chef als auch die Kollegin kommen zur Besprechung.', english: 'Zwei Personen — deshalb steht „kommen“ im Plural.', breakdown: 'Plural nach sowohl … als auch.' },
        { german: 'Er hat weder angerufen noch geschrieben.', english: 'Zwei Verben, beide verneint.', breakdown: 'weder … noch mit Partizipien.' },
        { german: 'Ich rufe entweder heute an oder morgen früh.', english: '„entweder“ kann auch im Mittelfeld stehen.', breakdown: 'Neutrale Stellung.' },
        { german: 'Die Wohnung ist nicht nur günstig, sondern auch sehr hell.', english: 'Zwei Adjektive — der zweite Punkt ist stärker.', breakdown: 'nicht nur … sondern auch.' },
        { german: 'Weder der Termin noch der Ort passt mir.', english: 'Nach „weder … noch“ mit „der“ steht das Verb im Singular.', breakdown: 'weder … noch als Subjekt.' },
        { german: 'Je mehr ich lerne, desto sicherer werde ich.', english: 'Erst der Nebensatz, dann sofort das Verb.', breakdown: 'je … desto.' },
        { german: 'Je früher Sie anrufen, desto schneller bekommen Sie einen Termin.', english: 'Typischer Satz aus einer Beratung.', breakdown: 'je … desto mit Sie-Form.' },
        { german: 'Wir suchen entweder eine Wohnung oder ein kleines Haus.', english: 'Zwei Nomen im Akkusativ — schön parallel.', breakdown: 'entweder … oder mit Nomen.' },
        { german: 'Sie hat sowohl Deutsch als auch Spanisch gelernt.', english: 'Zwei Sprachen, ein Verb am Ende.', breakdown: 'sowohl … als auch im Perfekt.' },
        { german: 'Ich habe weder Zeit noch Lust.', english: 'Kurz und klar — beides fehlt.', breakdown: 'weder … noch mit Nomen.' },
        { german: 'Der Vertrag ist nicht nur teuer, sondern auch unklar.', english: 'Eine typische Beschwerde.', breakdown: 'nicht nur … sondern auch.' },
        { german: 'Entweder du kommst mit oder du bleibst hier.', english: 'Zwei ganze Sätze — auch das ist parallel.', breakdown: 'entweder … oder mit Sätzen.' }
      ],
      comparisons: [
        { concept: '„sowohl … als auch“ oder „nicht nur … sondern auch“?', explanation: 'Beide nennen zwei Dinge. Bei „nicht nur … sondern auch“ ist der zweite Teil wichtiger.' },
        { concept: '„sowohl … als auch“ oder „weder … noch“?', explanation: '„sowohl … als auch“ ist positiv: beides ja. „weder … noch“ ist negativ: beides nein.' },
        { concept: '„entweder … oder“ oder „oder“ allein?', explanation: '„entweder“ macht die Auswahl klarer: Es gibt genau zwei Möglichkeiten.' },
        { concept: '„sondern“ oder „aber“?', explanation: '„sondern“ braucht eine Verneinung davor. „aber“ nicht: nicht teuer, sondern günstig / teuer, aber gut.' },
        { concept: 'Position 1 oder Mittelfeld?', explanation: 'Entweder rufe ich an … betont die Auswahl. Ich rufe entweder heute an … klingt neutraler.' }
      ],
      quickSummary: [
        'entweder … oder = eine Auswahl.',
        'weder … noch = beides nicht.',
        'sowohl … als auch = beides ja.',
        'nicht nur … sondern auch = beides, der zweite Teil ist stärker.',
        'je … desto = zwei Dinge steigen zusammen.',
        'Beide Seiten müssen grammatisch gleich sein.',
        'Nach „weder“ kommt kein zweites „nicht“.',
        '„sowohl A als auch B“ als Subjekt → Verb im Plural.',
        'Vor „sondern“ steht immer ein Komma.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „weder Zeit noch nicht Geld“', answer: 'weder Zeit noch Geld', explanation: 'Nach „weder“ kommt kein zusätzliches „nicht“.' },
        { question: 'Was gehört zu „sowohl“?', answer: 'als auch', explanation: 'Nicht „und“.' },
        { question: 'Was gehört zu „nicht nur“?', answer: 'sondern auch', explanation: 'Nicht „aber auch“.' },
        { question: 'Was gehört zu „entweder“?', answer: 'oder', explanation: 'Es gibt genau zwei Möglichkeiten.' },
        { question: 'Was ist die wichtigste Regel bei Doppel-Konnektoren?', answer: 'Beide Seiten müssen grammatisch gleich sein.', explanation: 'Nomen mit Nomen, Verb mit Verb.' },
        { question: 'Welche Verbform passt: „Sowohl der Chef als auch die Kollegin ___“?', answer: 'kommen', explanation: 'Zwei Personen brauchen den Plural.' },
        { question: 'Was steht immer vor „sondern“?', answer: 'Ein Komma.', explanation: 'nicht nur günstig, sondern auch hell.' },
        { question: 'Was braucht „sondern“ immer davor?', answer: 'Eine Verneinung.', explanation: 'Hier ist das „nicht nur“.' },
        { question: 'Was kommt nach „Entweder“ auf Position 1?', answer: 'Das Verb.', explanation: 'Entweder rufe ich an …' },
        { question: 'Was bedeutet „je … desto“?', answer: 'Zwei Dinge steigen zusammen.', explanation: 'Je mehr ich lerne, desto sicherer werde ich.' },
        { question: 'Was kommt nach „desto“?', answer: 'Ein Komparativ und dann das Verb.', explanation: '…, desto schneller bekommen Sie einen Termin.' },
        { question: 'Wie prüfst du die Parallelität?', answer: 'Deck eine Seite ab — passt die andere allein?', explanation: 'Wenn ja, ist der Satz richtig gebaut.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sowohl meine Kollegin ___ auch mein Chef kommen zur Besprechung.', answer: 'als', explanation: 'Das Paar heißt „sowohl … als auch“.' },
        { sentence: 'Ich habe weder Zeit ___ Geld.', answer: 'noch', explanation: '„weder … noch“ verneint beides.' },
        { sentence: '___ rufe ich heute an oder ich schreibe morgen.', answer: 'Entweder', explanation: 'Danach kommt sofort das Verb.' },
        { sentence: 'Die Wohnung ist nicht nur günstig, ___ auch sehr hell.', answer: 'sondern', explanation: 'Nach einer Verneinung steht „sondern“.' },
        { sentence: 'Sowohl der Chef als auch die Kollegin ___ zur Besprechung. (kommen)', answer: 'kommen', explanation: 'Zwei Personen brauchen den Plural.' },
        { sentence: 'Er hat weder angerufen ___ geschrieben.', answer: 'noch', explanation: 'Zwei Verben, beide verneint.' },
        { sentence: '___ mehr ich lerne, desto sicherer werde ich.', answer: 'Je', explanation: '„je“ leitet den Nebensatz ein.' },
        { sentence: 'Je früher Sie anrufen, ___ schneller bekommen Sie einen Termin.', answer: 'desto', explanation: 'Nach „desto“ kommt der Komparativ.' },
        { sentence: 'Sie hat sowohl Deutsch als auch Spanisch ___. (lernen, Perfekt)', answer: 'gelernt', explanation: 'Das Partizip steht am Ende.' },
        { sentence: 'Ich rufe ___ heute an oder morgen früh.', answer: 'entweder', explanation: '„entweder“ kann im Mittelfeld stehen.' },
        { sentence: 'Wir suchen entweder eine Wohnung ___ ein kleines Haus.', answer: 'oder', explanation: 'Zwei Nomen im Akkusativ.' },
        { sentence: 'Der Vertrag ist nicht ___ teuer, sondern auch unklar.', answer: 'nur', explanation: 'Das Paar heißt „nicht nur … sondern auch“.' },
        { sentence: 'Weder der Termin ___ der Ort passt mir.', answer: 'noch', explanation: 'Beides passt nicht.' },
        { sentence: 'Ich muss nicht nur das Formular ausfüllen, sondern ___ einen Nachweis hochladen.', answer: 'auch', explanation: 'Der zweite Teil bringt eine zusätzliche Pflicht.' }
      ],
      multipleChoice: [
        { question: 'Welches Paar verneint BEIDE Möglichkeiten?', options: ['entweder … oder', 'weder … noch', 'nicht nur … sondern auch'], correctIndex: 1, explanation: '„weder … noch“ verneint beide Teile.' },
        { question: 'Was gehört zu „sowohl“?', options: ['und', 'als auch', 'oder'], correctIndex: 1, explanation: 'Das Paar heißt „sowohl … als auch“.' },
        { question: 'Was gehört zu „nicht nur“?', options: ['aber auch', 'sondern auch', 'und auch'], correctIndex: 1, explanation: '„sondern“ folgt auf eine Verneinung.' },
        { question: 'Welcher Satz mit „weder … noch“ ist richtig?', options: ['Ich habe weder Zeit noch nicht Geld.', 'Ich habe weder Zeit noch Geld.', 'Ich habe nicht weder Zeit noch Geld.'], correctIndex: 1, explanation: '„weder“ verneint schon.' },
        { question: 'Welcher Satz mit „entweder“ ist richtig?', options: ['Entweder ich rufe an oder ich schreibe.', 'Entweder rufe ich an oder ich schreibe.', 'Entweder anrufen ich oder schreiben.'], correctIndex: 1, explanation: 'Nach Position 1 kommt das Verb.' },
        { question: 'Welche Verbform ist richtig?', options: ['Sowohl der Chef als auch die Kollegin kommt.', 'Sowohl der Chef als auch die Kollegin kommen.', 'Sowohl der Chef als auch die Kollegin kam.'], correctIndex: 1, explanation: 'Zwei Personen brauchen den Plural.' },
        { question: 'Welcher Satz ist parallel gebaut?', options: [
            'Ich brauche nicht nur Hilfe, sondern auch Dokumente.',
            'Nicht nur ich brauche Hilfe, sondern auch Dokumente.',
            'Ich nicht nur brauche Hilfe, sondern auch Dokumente.'
          ], correctIndex: 0, explanation: 'Beide Teile sind Nomen im Akkusativ.' },
        { question: 'Was steht immer vor „sondern“?', options: ['ein Punkt', 'ein Komma', 'nichts'], correctIndex: 1, explanation: 'nicht nur günstig, sondern auch hell.' },
        { question: 'Was bedeutet „je … desto“?', options: [
            'Zwei Dinge steigen zusammen.',
            'Zwei Dinge schließen sich aus.',
            'Beides ist verneint.'
          ], correctIndex: 0, explanation: 'Je mehr ich lerne, desto sicherer werde ich.' },
        { question: 'Welcher Satz mit „je … desto“ ist richtig?', options: [
            'Je mehr ich lerne, desto ich werde sicherer.',
            'Je mehr ich lerne, desto sicherer werde ich.',
            'Je ich mehr lerne, desto sicherer werde ich.'
          ], correctIndex: 1, explanation: 'Nach „desto“ kommt der Komparativ, dann das Verb.' },
        { question: 'Welches Paar ist positiv?', options: ['weder … noch', 'sowohl … als auch', 'entweder … oder'], correctIndex: 1, explanation: 'Beides ja.' },
        { question: 'Wann brauchst du „sondern“ statt „aber“?', options: [
            'nach einer Verneinung',
            'nach einer Frage',
            'nach einem Komma'
          ], correctIndex: 0, explanation: 'nicht teuer, sondern günstig.' },
        { question: 'Welcher Satz mit zwei Verben ist richtig?', options: ['Er hat weder angerufen noch geschrieben.', 'Er hat weder angerufen noch nicht geschrieben.', 'Er hat nicht weder angerufen noch geschrieben.'], correctIndex: 0, explanation: 'Beide Partizipien stehen parallel.' },
        { question: 'Welcher Satz mit „sowohl“ im Perfekt ist richtig?', options: [
            'Sie hat sowohl Deutsch als auch Spanisch gelernt.',
            'Sie hat sowohl Deutsch und Spanisch gelernt.',
            'Sie hat sowohl gelernt Deutsch als auch Spanisch.'
          ], correctIndex: 0, explanation: 'Das Partizip steht am Ende.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du brauchst einen Termin — und zusätzlich eine Bestätigung. (mit „nicht nur … sondern auch“)', correctAnswer: 'Ich brauche nicht nur einen Termin, sondern auch eine Bestätigung.', explanation: 'Beide Teile sind Nomen im Akkusativ.' },
        { prompt: 'Sag: Du hast keine Zeit und kein Geld. (mit „weder … noch“)', correctAnswer: 'Ich habe weder Zeit noch Geld.', explanation: 'Kein zusätzliches „nicht“.' },
        { prompt: 'Sag: Du rufst heute an oder du schreibst morgen. (mit „entweder“ auf Position 1)', correctAnswer: 'Entweder rufe ich heute an oder ich schreibe morgen.', explanation: 'Nach Position 1 kommt das Verb.' },
        { prompt: 'Sag: Der Kurs ist praktisch und gut organisiert. (mit „sowohl … als auch“)', correctAnswer: 'Der Kurs ist sowohl praktisch als auch gut organisiert.', explanation: 'Zwei Adjektive, schön parallel.' },
        { prompt: 'Sag: Der Chef kommt und die Kollegin kommt. (mit „sowohl … als auch“)', correctAnswer: 'Sowohl der Chef als auch die Kollegin kommen.', explanation: 'Zwei Personen brauchen den Plural.' },
        { prompt: 'Sag: Er hat nicht angerufen und nicht geschrieben. (mit „weder … noch“)', correctAnswer: 'Er hat weder angerufen noch geschrieben.', explanation: 'Beide Partizipien stehen parallel.' },
        { prompt: 'Sag: Die Wohnung ist günstig und hell. (mit „nicht nur … sondern auch“)', correctAnswer: 'Die Wohnung ist nicht nur günstig, sondern auch hell.', explanation: 'Der zweite Punkt ist stärker.' },
        { prompt: 'Sag mit „je … desto“: Du lernst mehr. Du wirst sicherer.', correctAnswer: 'Je mehr ich lerne, desto sicherer werde ich.', explanation: 'Erst der Nebensatz, dann das Verb.' },
        { prompt: 'Sag: Ihr sucht eine Wohnung oder ein kleines Haus. (mit „entweder … oder“)', correctAnswer: 'Wir suchen entweder eine Wohnung oder ein kleines Haus.', explanation: 'Zwei Nomen im Akkusativ.' }
      ]
    },
    reviewCards: [
      { front: 'weder … noch', back: 'Beides nicht — und kein zusätzliches „nicht“.' },
      { front: 'sowohl … als auch', back: 'Beides ja.' },
      { front: 'entweder … oder', back: 'Genau zwei Möglichkeiten zur Auswahl.' },
      { front: 'nicht nur … sondern auch', back: 'Beides — der zweite Teil ist stärker.' },
      { front: 'je … desto', back: 'Je mehr ich lerne, desto sicherer werde ich.' },
      { front: 'Die Grundregel', back: 'Beide Seiten müssen grammatisch gleich sein.' },
      { front: 'Verb nach „sowohl … als auch“', back: 'Meistens Plural: … kommen.' },
      { front: 'Komma', back: 'Vor „sondern“ steht immer ein Komma.' },
      { front: '„sondern“ oder „aber“?', back: '„sondern“ braucht eine Verneinung davor.' },
      { front: '„entweder“ auf Position 1', back: 'Entweder rufe ich an … — danach das Verb.' },
      { front: 'Der Test', back: 'Deck eine Seite ab — passt die andere allein?' },
      { front: 'Für die Prüfung', back: 'Ein oder zwei Paare pro Text reichen.' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-everyday-opinions-agreement', 'b1-connectors-addition-limitation', 'b1-connector-effects']
  }),
  createB1Topic({
    id: 'b1-einerseits-text-flow',
    category: 'Connectors',
    title: 'Einerseits … andererseits',
    shortDescription: 'Beide Seiten zeigen — und deine Meinung gut begründen.',
    whyItMatters: 'In der B1-Prüfung und in echten E-Mails musst du oft Vorteile UND Nachteile nennen.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['b1-connectors-addition-limitation'],
    tags: ['opinion', 'writing', 'connectors', 'Argumentation'],
    lesson: {
      overview: '„einerseits … andererseits“ zeigt die zwei Seiten einer Situation.',
      coreRule: '„einerseits“ nennt die erste Seite, „andererseits“ die zweite. Nach beiden kommt sofort das Verb.',
      detailedExplanation: [
        'In der B1-Prüfung sollst du oft eine Meinung schreiben oder sagen.',
        'Eine gute Meinung nennt beide Seiten. Erst dann kommt dein Schluss.',
        '„einerseits“ nennt ein Argument, einen Vorteil oder eine Tatsache.',
        '„andererseits“ nennt den Gegenpunkt.',
        'Beide Wörter besetzen Position 1. Danach kommt sofort das Verb.',
        'Falsch ist also „Einerseits die Miete ist hoch“. Richtig ist „Einerseits ist die Miete hoch“.',
        'Sie können auch im Mittelfeld stehen: Die Miete ist einerseits hoch, andererseits ist die Lage gut.',
        'Es gibt eine einfachere Variante mit derselben Bedeutung: auf der einen Seite … auf der anderen Seite.',
        'In geschriebenen Texten wirkt dein Argument dadurch geordnet und fair.',
        'Du kannst es mit Meinungsausdrücken kombinieren: meiner Meinung nach, ich finde, ich halte das für …',
        'Auch „meiner Meinung nach“ besetzt Position 1: Meiner Meinung nach sollte die Stadt …',
        'Nach „ich finde, dass …“ steht das Verb am Ende — das ist ein Nebensatz.',
        'Ein guter Aufbau: einerseits — andererseits — mein Schluss.',
        'Beispiel: Einerseits ist der Kurs teuer. Andererseits lerne ich viel. Insgesamt finde ich ihn sinnvoll.',
        'Für den Schluss helfen Wörter wie „insgesamt“, „alles in allem“ und „letztlich“.',
        'Auch sie besetzen Position 1: Insgesamt finde ich die Lösung praktisch.',
        'Wichtig: Deine Meinung braucht einen Grund. Nimm dafür „weil“ oder „denn“.',
        'Benutze es nicht in jeder kurzen Antwort — nur, wenn es wirklich zwei Seiten gibt.',
        'Bei einer einfachen Liste passt „außerdem“ besser als „andererseits“.',
        'Setz nach „andererseits“ kein zusätzliches „aber“. Der Gegensatz ist schon da.'
      ],
      structurePatterns: [
        'Einerseits + Verb + Subjekt …, andererseits + Verb + Subjekt …',
        'Einerseits ist …, andererseits ist …',
        'Auf der einen Seite …, auf der anderen Seite …',
        'Meiner Meinung nach + Verb + Subjekt …',
        'Ich finde, dass + Subjekt + … + Verb',
        'Ich halte + Akkusativ + für + Adjektiv',
        'Insgesamt/Alles in allem + Verb + Subjekt …',
        'Meinung + weil/denn + Grund'
      ],
      memoryTips: [
        '„einerseits“ = die eine Hand, „andererseits“ = die andere Hand.',
        'Nimm es für echte Gegensätze, nicht für eine Liste.',
        'Konnektor auf Position 1 → Verb auf Position 2.',
        'Der Dreischritt: einerseits — andererseits — insgesamt.',
        'Nach „ich finde, dass“ steht das Verb am Ende.',
        'Jede Meinung braucht einen Grund.'
      ],
      commonMistakes: [
        { mistake: '„Einerseits die Wohnung ist zentral“ sagen.', whyWrong: 'Nach „einerseits“ kommt sofort das Verb.', correctForm: 'Einerseits ist die Wohnung zentral.' },
        { mistake: '„andererseits“ ohne echten Gegensatz benutzen.', whyWrong: '„andererseits“ muss den ersten Punkt wirklich ausgleichen.', correctForm: 'Einerseits ist sie teuer, andererseits liegt sie zentral.' },
        { mistake: 'Nach „andererseits“ noch ein „aber“ setzen.', whyWrong: '„andererseits“ zeigt den Gegensatz schon selbst.', correctForm: 'Andererseits sind die Nebenkosten niedrig.' },
        { mistake: '„Meiner Meinung nach die Stadt sollte …“ sagen.', whyWrong: 'Auch dieser Ausdruck besetzt Position 1.', correctForm: 'Meiner Meinung nach sollte die Stadt …' },
        { mistake: '„Ich finde, dass der Kurs ist gut“ sagen.', whyWrong: 'Nach „dass“ steht das Verb am Ende.', correctForm: 'Ich finde, dass der Kurs gut ist.' },
        { mistake: '„einerseits“ ohne „andererseits“ benutzen.', whyWrong: 'Das Paar kündigt eine zweite Seite an.', correctForm: 'Einerseits ist es teuer, andererseits lerne ich viel.' },
        { mistake: 'Eine Meinung ohne Grund schreiben.', whyWrong: 'Auf B1 wird immer eine Begründung erwartet.', correctForm: 'Ich finde das gut, weil es Zeit spart.' }
      ],
      examples: [
        { german: 'Einerseits ist die Wohnung teuer, andererseits liegt sie sehr zentral.', english: 'Ein Nachteil und ein Vorteil — schön ausgeglichen.', breakdown: 'Nach beiden Konnektoren kommt das Verb.' },
        { german: 'Einerseits möchte ich den Job, andererseits sind die Arbeitszeiten schwierig.', english: 'Zwei Seiten einer Entscheidung.', breakdown: 'einerseits … andererseits.' },
        { german: 'Auf der einen Seite ist Online-Lernen flexibel, auf der anderen Seite fehlt mir der direkte Kontakt.', english: 'Der gleiche Gedanke mit anderen Worten.', breakdown: 'Alternative Formulierung.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Radwege bauen.', english: 'Nach „Meiner Meinung nach“ kommt sofort das Verb.', breakdown: 'Meinungsausdruck + Verb.' },
        { german: 'Ich halte den Vorschlag für sinnvoll, weil er Kosten spart.', english: 'Eine Meinung mit einem Grund — genau das erwartet die Prüfung.', breakdown: 'Meinung + weil-Satz.' },
        { german: 'Trotz der Nachteile finde ich die Lösung praktisch.', english: 'Ein kurzer, ausgewogener Schluss.', breakdown: 'trotz + Genitiv, dann das Verb.' },
        { german: 'Der Kurs ist einerseits teuer, andererseits lerne ich sehr viel.', english: '„einerseits“ kann auch im Mittelfeld stehen.', breakdown: 'Neutrale Stellung.' },
        { german: 'Insgesamt finde ich den Kurs sinnvoll.', english: 'Ein klarer Schluss nach beiden Seiten.', breakdown: 'Insgesamt + Verb.' },
        { german: 'Alles in allem war die Reise sehr schön.', english: 'Auch dieser Ausdruck besetzt Position 1.', breakdown: 'Alles in allem + Verb.' },
        { german: 'Ich finde, dass der Kurs zu früh anfängt.', english: 'Nach „dass“ steht das Verb am Ende.', breakdown: 'Meinung im Nebensatz.' },
        { german: 'Ich bin der Meinung, dass wir mehr Zeit brauchen.', english: 'Eine formellere Variante von „ich finde“.', breakdown: 'Meinung + dass-Satz.' },
        { german: 'Einerseits spare ich Zeit, andererseits kostet es mehr Geld.', english: 'Vorteil und Nachteil im Alltag.', breakdown: 'einerseits … andererseits.' },
        { german: 'Auf der einen Seite ist das Auto praktisch, auf der anderen Seite ist es teuer.', english: 'Zwei Seiten in einfacher Sprache.', breakdown: 'Alternative Formulierung.' },
        { german: 'Ich stimme dem zu, weil die Idee vielen Menschen hilft.', english: 'Zustimmung mit Grund.', breakdown: 'Meinung + weil-Satz.' },
        { german: 'Das sehe ich anders, denn die Kosten sind zu hoch.', english: 'Höflicher Widerspruch mit Grund.', breakdown: 'Meinung + denn-Satz.' },
        { german: 'Letztlich hängt die Entscheidung vom Preis ab.', english: 'Ein ruhiger Schluss.', breakdown: 'Letztlich + Verb.' },
        { german: 'Einerseits verstehe ich das Problem, andererseits kann ich nichts ändern.', english: 'Verständnis und Grenze in einem Satz.', breakdown: 'einerseits … andererseits mit Modalverb.' },
        { german: 'Meiner Meinung nach ist der Vorschlag ein guter Kompromiss.', english: 'Eine klare Meinung am Textende.', breakdown: 'Meinungsausdruck + Verb.' }
      ],
      comparisons: [
        { concept: '„einerseits“ oder „zwar“?', explanation: '„einerseits … andererseits“ zeigt beide Seiten gleich stark. Bei „zwar … aber“ ist der zweite Punkt wichtiger.' },
        { concept: '„andererseits“ oder „außerdem“?', explanation: '„andererseits“ braucht einen echten Gegensatz. „außerdem“ ergänzt nur einen weiteren Punkt.' },
        { concept: '„ich finde“ oder „meiner Meinung nach“?', explanation: 'Beides ist richtig. „meiner Meinung nach“ klingt etwas formeller und passt gut in Texte.' },
        { concept: 'Position 1 oder Mittelfeld?', explanation: 'Einerseits ist der Kurs teuer betont stark. Der Kurs ist einerseits teuer klingt neutraler.' },
        { concept: '„insgesamt“ oder „andererseits“?', explanation: '„andererseits“ nennt die zweite Seite. „insgesamt“ zieht am Ende den Schluss.' }
      ],
      quickSummary: [
        '„einerseits … andererseits“ zeigt zwei Seiten.',
        'Nach beiden kommt sofort das Verb.',
        'Beide können auch im Mittelfeld stehen.',
        'Eine einfachere Variante: auf der einen Seite … auf der anderen Seite.',
        'Der Dreischritt: einerseits — andererseits — insgesamt.',
        'Nach „ich finde, dass“ steht das Verb am Ende.',
        'Eine gute B1-Meinung hat einen Grund.',
        'Nach „andererseits“ kommt kein zusätzliches „aber“.',
        'Nimm es nur bei einem echten Gegensatz.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Einerseits die Miete ist hoch.“', answer: 'Einerseits ist die Miete hoch.', explanation: 'Nach „einerseits“ kommt das Verb.' },
        { question: 'Was gehört zu „einerseits“?', answer: 'andererseits', explanation: 'Das Paar zeigt zwei Seiten.' },
        { question: 'Was kommt nach „einerseits“ auf Position 1?', answer: 'Das Verb.', explanation: 'Einerseits ist die Wohnung teuer.' },
        { question: 'Welche einfachere Variante gibt es?', answer: 'auf der einen Seite … auf der anderen Seite', explanation: 'Gleiche Bedeutung, einfachere Wörter.' },
        { question: 'Wie lautet der Dreischritt für eine Meinung?', answer: 'einerseits — andererseits — insgesamt', explanation: 'Zwei Seiten, dann dein Schluss.' },
        { question: 'Korrigiere: „Meiner Meinung nach die Stadt sollte handeln.“', answer: 'Meiner Meinung nach sollte die Stadt handeln.', explanation: 'Der Ausdruck besetzt Position 1.' },
        { question: 'Wo steht das Verb nach „ich finde, dass“?', answer: 'Am Ende.', explanation: 'Ich finde, dass der Kurs gut ist.' },
        { question: 'Was braucht jede Meinung auf B1?', answer: 'Einen Grund.', explanation: 'Nimm „weil“ oder „denn“.' },
        { question: 'Darfst du nach „andererseits“ noch „aber“ setzen?', answer: 'Nein.', explanation: 'Der Gegensatz ist schon da.' },
        { question: 'Welches Wort passt zum Schluss?', answer: 'insgesamt', explanation: 'Auch „alles in allem“ passt.' },
        { question: 'Wann passt „außerdem“ besser als „andererseits“?', answer: 'Bei einer einfachen Liste.', explanation: '„andererseits“ braucht einen echten Gegensatz.' },
        { question: 'Kann „einerseits“ im Mittelfeld stehen?', answer: 'Ja.', explanation: 'Der Kurs ist einerseits teuer.' }
      ],
      fillInTheBlank: [
        { sentence: 'Einerseits ist der Kurs teuer, ___ ist er sehr gut.', answer: 'andererseits', explanation: '„andererseits“ nennt die zweite Seite.' },
        { sentence: '___ ist die Wohnung teuer, andererseits liegt sie zentral.', answer: 'Einerseits', explanation: 'Danach kommt sofort das Verb.' },
        { sentence: 'Einerseits ___ die Miete hoch, andererseits ist die Lage gut. (sein)', answer: 'ist', explanation: 'Position 1, dann das Verb.' },
        { sentence: 'Meiner Meinung nach ___ die Stadt mehr Radwege bauen. (sollen)', answer: 'sollte', explanation: 'Das Modalverb steht auf Position 2.' },
        { sentence: 'Ich finde, ___ der Kurs zu früh anfängt.', answer: 'dass', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { sentence: 'Ich halte den Vorschlag ___ sinnvoll.', answer: 'für', explanation: 'Die Wendung heißt „halten für“.' },
        { sentence: '___ finde ich den Kurs sinnvoll. (Schluss)', answer: 'Insgesamt', explanation: 'Ein klarer Schluss nach beiden Seiten.' },
        { sentence: 'Auf der einen Seite ist das Auto praktisch, auf der ___ Seite ist es teuer.', answer: 'anderen', explanation: 'Die einfachere Variante.' },
        { sentence: 'Alles in allem ___ die Reise sehr schön. (sein, Präteritum)', answer: 'war', explanation: 'Auch dieser Ausdruck besetzt Position 1.' },
        { sentence: 'Ich stimme dem zu, ___ die Idee vielen Menschen hilft. (Grund)', answer: 'weil', explanation: 'Jede Meinung braucht einen Grund.' },
        { sentence: 'Das sehe ich anders, ___ die Kosten sind zu hoch. (Grund, Hauptsatz)', answer: 'denn', explanation: 'Nach „denn“ bleibt das Verb auf Position 2.' },
        { sentence: 'Ich bin der ___, dass wir mehr Zeit brauchen.', answer: 'Meinung', explanation: 'Eine formellere Variante von „ich finde“.' },
        { sentence: 'Der Kurs ist ___ teuer, andererseits lerne ich viel. (im Mittelfeld)', answer: 'einerseits', explanation: '„einerseits“ kann auch im Mittelfeld stehen.' },
        { sentence: '___ hängt die Entscheidung vom Preis ab. (ruhiger Schluss)', answer: 'Letztlich', explanation: 'Position 1, dann das Verb.' }
      ],
      multipleChoice: [
        { question: 'Welches Paar zeigt zwei Seiten einer Sache?', options: ['einerseits … andererseits', 'weder … noch', 'seitdem … nachdem'], correctIndex: 0, explanation: '„einerseits … andererseits“ stellt beide Seiten dar.' },
        { question: 'Welcher Satz mit „einerseits“ ist richtig?', options: ['Einerseits die Miete ist hoch.', 'Einerseits ist die Miete hoch.', 'Einerseits hoch die Miete ist.'], correctIndex: 1, explanation: 'Nach Position 1 kommt das Verb.' },
        { question: 'Welcher Satz mit „meiner Meinung nach“ ist richtig?', options: [
            'Meiner Meinung nach die Stadt sollte handeln.',
            'Meiner Meinung nach sollte die Stadt handeln.',
            'Meiner Meinung nach handeln die Stadt sollte.'
          ], correctIndex: 1, explanation: 'Der Ausdruck besetzt Position 1.' },
        { question: 'Welcher Satz mit „ich finde“ ist richtig?', options: ['Ich finde, dass der Kurs ist gut.', 'Ich finde, dass der Kurs gut ist.', 'Ich finde, dass ist der Kurs gut.'], correctIndex: 1, explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { question: 'Welche Variante bedeutet dasselbe wie „einerseits … andererseits“?', options: [
            'auf der einen Seite … auf der anderen Seite',
            'weder … noch',
            'entweder … oder'
          ], correctIndex: 0, explanation: 'Gleiche Bedeutung, einfachere Wörter.' },
        { question: 'Welches Wort passt zum Schluss eines Textes?', options: ['andererseits', 'insgesamt', 'einerseits'], correctIndex: 1, explanation: 'Auch „alles in allem“ passt.' },
        { question: 'Wann passt „außerdem“ besser als „andererseits“?', options: [
            'bei einem echten Gegensatz',
            'bei einer einfachen Liste',
            'bei einem Grund'
          ], correctIndex: 1, explanation: '„andererseits“ braucht einen echten Gegensatz.' },
        { question: 'Welcher Satz ist doppelt gemoppelt?', options: [
            'Andererseits sind die Nebenkosten niedrig.',
            'Andererseits aber sind die Nebenkosten niedrig.',
            'Die Nebenkosten sind aber niedrig.'
          ], correctIndex: 1, explanation: '„andererseits“ zeigt den Gegensatz schon selbst.' },
        { question: 'Was braucht jede Meinung auf B1?', options: ['einen Grund', 'ein Beispiel', 'eine Frage'], correctIndex: 0, explanation: 'Nimm „weil“ oder „denn“.' },
        { question: 'Welcher Satz drückt höflichen Widerspruch aus?', options: [
            'Das ist falsch.',
            'Das sehe ich anders, denn die Kosten sind zu hoch.',
            'Das verstehe ich nicht.'
          ], correctIndex: 1, explanation: 'Widerspruch plus Grund klingt erwachsen.' },
        { question: 'Wo kann „einerseits“ noch stehen?', options: ['im Mittelfeld', 'am Satzende', 'nach dem Partizip'], correctIndex: 0, explanation: 'Der Kurs ist einerseits teuer.' },
        { question: 'Welche Wendung ist richtig?', options: ['Ich halte den Vorschlag für sinnvoll.', 'Ich halte den Vorschlag als sinnvoll.', 'Ich halte den Vorschlag zu sinnvoll.'], correctIndex: 0, explanation: 'Die Wendung heißt „halten für“.' },
        { question: 'Wie lautet der gute Aufbau für eine Meinung?', options: [
            'Schluss — einerseits — andererseits',
            'einerseits — andererseits — Schluss',
            'andererseits — Schluss — einerseits'
          ], correctIndex: 1, explanation: 'Erst beide Seiten, dann dein Fazit.' },
        { question: 'Welcher Satz mit „alles in allem“ ist richtig?', options: [
            'Alles in allem die Reise war schön.',
            'Alles in allem war die Reise schön.',
            'Alles in allem schön die Reise war.'
          ], correctIndex: 1, explanation: 'Position 1, dann das Verb.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Job ist interessant. Aber er ist weit weg. (mit „einerseits … andererseits“)', correctAnswer: 'Einerseits ist der Job interessant, andererseits ist er weit weg.', explanation: 'Nach beiden Konnektoren kommt sofort das Verb.' },
        { prompt: 'Sag: Die Wohnung ist teuer. Aber sie liegt zentral. (mit „einerseits … andererseits“)', correctAnswer: 'Einerseits ist die Wohnung teuer, andererseits liegt sie zentral.', explanation: 'Ein Nachteil und ein Vorteil.' },
        { prompt: 'Sag es einfacher: Online-Lernen ist flexibel. (mit „auf der einen Seite“)', correctAnswer: 'Auf der einen Seite ist Online-Lernen flexibel.', explanation: 'Die einfachere Variante.' },
        { prompt: 'Sag deine Meinung: Die Stadt soll mehr Radwege bauen. (mit „meiner Meinung nach“)', correctAnswer: 'Meiner Meinung nach sollte die Stadt mehr Radwege bauen.', explanation: 'Der Ausdruck besetzt Position 1.' },
        { prompt: 'Sag es mit „ich finde, dass“: Der Kurs fängt zu früh an.', correctAnswer: 'Ich finde, dass der Kurs zu früh anfängt.', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { prompt: 'Sag deine Meinung mit Grund: Der Vorschlag ist sinnvoll. Er spart Kosten.', correctAnswer: 'Ich halte den Vorschlag für sinnvoll, weil er Kosten spart.', explanation: 'Meinung plus Grund.' },
        { prompt: 'Zieh den Schluss: Du findest den Kurs sinnvoll. (mit „insgesamt“)', correctAnswer: 'Insgesamt finde ich den Kurs sinnvoll.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Widersprich höflich: Die Kosten sind zu hoch. (mit „denn“)', correctAnswer: 'Das sehe ich anders, denn die Kosten sind zu hoch.', explanation: 'Nach „denn“ bleibt das Verb auf Position 2.' },
        { prompt: 'Sag: Du sparst Zeit. Aber es kostet mehr Geld. (mit „einerseits … andererseits“)', correctAnswer: 'Einerseits spare ich Zeit, andererseits kostet es mehr Geld.', explanation: 'Vorteil und Nachteil im Alltag.' }
      ]
    },
    reviewCards: [
      { front: '„einerseits … andererseits“', back: 'Zeigt beide Seiten einer Sache.' },
      { front: 'Meinung ausdrücken', back: 'Meiner Meinung nach sollte …' },
      { front: 'Die Wortstellung', back: 'Beide auf Position 1 → danach das Verb.' },
      { front: 'Einfachere Variante', back: 'auf der einen Seite … auf der anderen Seite' },
      { front: 'Der Dreischritt', back: 'einerseits — andererseits — insgesamt' },
      { front: 'Schlusswörter', back: 'insgesamt, alles in allem, letztlich' },
      { front: '„ich finde, dass …“', back: 'Nebensatz — das Verb steht am Ende.' },
      { front: 'Formeller', back: 'Ich bin der Meinung, dass …' },
      { front: 'halten für', back: 'Ich halte den Vorschlag für sinnvoll.' },
      { front: 'Im Mittelfeld', back: 'Der Kurs ist einerseits teuer, andererseits gut.' },
      { front: 'Häufiger Fehler', back: 'Nach „andererseits“ kein zusätzliches „aber“.' },
      { front: 'Für die Prüfung', back: 'Jede Meinung braucht einen Grund mit „weil“ oder „denn“.' }
    ],
    relatedTopics: ['b1-paired-connectors', 'b1-everyday-opinions-agreement', 'b1-connectors-addition-limitation', 'b1-formal-emails-complaints']
  }),
  createB1Topic({
    id: 'b1-adjective-comparison-review',
    category: 'Adjectives',
    title: 'Der Vergleich — Wiederholung für B1',
    shortDescription: 'Komparativ und Superlativ sicher benutzen — in Meinungen und Beschreibungen.',
    whyItMatters: 'Auf B1 vergleichst du ständig: Wohnungen, Kurse, Jobs, Produkte und Städte.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['a2-comparative-superlative-irregular'],
    tags: ['adjectives', 'comparison', 'opinions', 'Komparativ'],
    lesson: {
      overview: 'Auf B1 sagst du nicht nur „größer“ oder „kleiner“. Du vergleichst Möglichkeiten und begründest deine Entscheidung.',
      coreRule: 'Ungleich: Komparativ + „als“. Gleich: „so … wie“. Superlativ ohne Nomen: „am … -sten“.',
      detailedExplanation: [
        'Es gibt drei Stufen: Positiv (schnell), Komparativ (schneller), Superlativ (am schnellsten).',
        'Die meisten Adjektive bekommen im Komparativ ein -er: schneller, billiger, wichtiger.',
        'Viele kurze Adjektive bekommen zusätzlich einen Umlaut: alt → älter, groß → größer, jung → jünger.',
        'Auch lang → länger, warm → wärmer, stark → stärker und kurz → kürzer gehören dazu.',
        'Adjektive auf -er oder -el verlieren im Komparativ oft das e: teuer → teurer, dunkel → dunkler.',
        'Der Superlativ endet auf -sten. Nach t, d, s, ß, sch oder z schiebst du ein e ein: am ältesten, am kürzesten.',
        'Für einen Unterschied nimmst du „als“: größer als, besser als, teurer als.',
        'Für Gleichheit nimmst du „so … wie“: so teuer wie, so gut wie.',
        'Du kannst „so … wie“ verstärken: genauso teuer wie, fast so teuer wie, nicht so teuer wie.',
        'Merke dir die Regel einfach: „als“ zeigt einen Unterschied, „wie“ zeigt Gleichheit.',
        'Steht kein Nomen dahinter, nimmst du den Superlativ mit „am“: am besten, am liebsten, am wichtigsten.',
        'Steht ein Nomen dahinter, brauchst du einen Artikel und eine Endung: der schnellste Weg.',
        'Diese vier unregelmäßigen Formen musst du auswendig können.',
        'gut → besser → am besten. viel → mehr → am meisten.',
        'gern → lieber → am liebsten. hoch → höher → am höchsten.',
        'Auch „nah“ ist unregelmäßig: nah → näher → am nächsten.',
        'Vor dem Komparativ kannst du verstärken: viel besser, etwas teurer, deutlich schneller.',
        'Falsch ist „mehr schnell“ oder „mehr gut“. Das Deutsche hängt die Endung an.',
        'Mit „je … desto“ verbindest du zwei Komparative: Je später, desto teurer.',
        'In der Prüfung hilft dir der Vergleich beim Begründen: Ich nehme den Zug, weil er schneller ist.'
      ],
      structurePatterns: [
        'Adjektiv + -er + als',
        'so + Adjektiv + wie',
        'am + Adjektiv + -sten',
        'der/die/das + Adjektiv mit Endung + Nomen',
        'genauso/fast so/nicht so + Adjektiv + wie',
        'viel/etwas/deutlich + Komparativ',
        'Je + Komparativ, desto + Komparativ',
        'Superlativ vor dem Nomen: der beste Kurs, die beste Lösung'
      ],
      memoryTips: [
        'Unterschied → „als“. Gleichheit → „wie“.',
        'Ohne Nomen ist „am besten“ einfacher als „der beste“.',
        '„gern“ wird zu „lieber“ und „am liebsten“.',
        'Kurze Adjektive bekommen oft einen Umlaut: alt, groß, jung, lang, warm.',
        'teuer verliert das e: teurer — nicht „teuerer“.',
        'Im Deutschen gibt es kein „mehr schnell“ — die Endung reicht.'
      ],
      commonMistakes: [
        { mistake: '„größer wie“ sagen.', whyWrong: 'Bei einem Unterschied steht „als“.', correctForm: 'größer als' },
        { mistake: '„mehr gut“ sagen.', whyWrong: '„gut“ hat einen unregelmäßigen Komparativ.', correctForm: 'besser' },
        { mistake: '„am gutesten“ sagen.', whyWrong: '„gut“ hat auch einen unregelmäßigen Superlativ.', correctForm: 'am besten' },
        { mistake: '„teuerer“ sagen.', whyWrong: 'Adjektive auf -er verlieren im Komparativ das e.', correctForm: 'teurer' },
        { mistake: '„mehr schnell“ sagen.', whyWrong: 'Das Deutsche hängt die Endung -er an.', correctForm: 'schneller' },
        { mistake: '„am hochsten“ sagen.', whyWrong: '„hoch“ ist unregelmäßig.', correctForm: 'am höchsten' },
        { mistake: '„so teuer als“ sagen.', whyWrong: 'Zu „so“ gehört immer „wie“.', correctForm: 'so teuer wie' }
      ],
      examples: [
        { german: 'Diese Wohnung ist größer als meine alte Wohnung.', english: 'Ein Unterschied → „als“.', breakdown: 'Komparativ + als.' },
        { german: 'Der neue Kurs ist genauso teuer wie der alte.', english: 'Gleichheit → „genauso … wie“.', breakdown: 'so/genauso … wie.' },
        { german: 'Ich finde den zweiten Termin besser.', english: 'gut → besser (unregelmäßig).', breakdown: 'unregelmäßiger Komparativ.' },
        { german: 'Am wichtigsten ist die Krankenversicherung.', english: 'Hier steht kein Nomen dahinter → „am wichtigsten“.', breakdown: 'Superlativ mit „am“.' },
        { german: 'Ich arbeite lieber vormittags als abends.', english: 'gern → lieber.', breakdown: 'gern → lieber → am liebsten.' },
        { german: 'Der schnellste Weg ist die U-Bahn.', english: 'Hier steht ein Nomen dahinter → das Adjektiv braucht eine Endung.', breakdown: 'Superlativ vor dem Nomen.' },
        { german: 'Die Miete ist hier deutlich höher als in meiner alten Stadt.', english: 'hoch → höher, verstärkt mit „deutlich“.', breakdown: 'Verstärkung + Komparativ.' },
        { german: 'Der zweite Anbieter ist etwas teurer.', english: 'teuer verliert im Komparativ das e.', breakdown: 'teuer → teurer.' },
        { german: 'Mein neues Zimmer ist nicht so groß wie das alte.', english: '„nicht so … wie“ zeigt einen Unterschied nach unten.', breakdown: 'nicht so … wie.' },
        { german: 'Von allen Angeboten gefällt mir dieses am besten.', english: 'Ohne Nomen steht der Superlativ mit „am“.', breakdown: 'am besten.' },
        { german: 'Das ist die günstigste Lösung für uns.', english: 'Vor dem Nomen braucht der Superlativ eine Endung.', breakdown: 'die günstigste + Nomen.' },
        { german: 'Je später du buchst, desto teurer wird die Fahrt.', english: 'Zwei Komparative steigen zusammen.', breakdown: 'je … desto.' },
        { german: 'Der Weg zur Arbeit ist jetzt viel kürzer.', english: 'kurz → kürzer, verstärkt mit „viel“.', breakdown: 'Umlaut im Komparativ.' },
        { german: 'Ich wohne am nächsten am Bahnhof.', english: 'nah → näher → am nächsten.', breakdown: 'unregelmäßiger Superlativ.' },
        { german: 'Dieses Modell kostet mehr als das andere.', english: 'viel → mehr (unregelmäßig).', breakdown: 'mehr als.' },
        { german: 'Am meisten stört mich der Lärm.', english: 'viel → mehr → am meisten.', breakdown: 'Superlativ von „viel“.' },
        { german: 'Der Sommer war dieses Jahr wärmer als letztes Jahr.', english: 'warm → wärmer mit Umlaut.', breakdown: 'Umlaut im Komparativ.' },
        { german: 'Ich nehme den Zug, weil er schneller ist.', english: 'Ein Vergleich als Begründung — typisch für die Prüfung.', breakdown: 'Komparativ im weil-Satz.' }
      ],
      comparisons: [
        { concept: '„als“ oder „wie“?', explanation: '„als“ zeigt einen Unterschied: größer als. „wie“ zeigt Gleichheit: so groß wie.' },
        { concept: '„am besten“ oder „der beste“?', explanation: 'Ohne Nomen: Das gefällt mir am besten. Mit Nomen: Das ist der beste Kurs.' },
        { concept: 'Komparativ mit oder ohne Umlaut?', explanation: 'Kurze Adjektive wie alt, groß, jung, lang bekommen einen Umlaut. Lange wie interessant nicht.' },
        { concept: '„nicht so … wie“ oder „weniger“?', explanation: '„nicht so groß wie“ klingt natürlich. „weniger groß“ hört man selten.' },
        { concept: 'Deutsch oder Englisch?', explanation: 'Im Deutschen gibt es kein „mehr schnell“. Die Endung -er reicht immer.' }
      ],
      quickSummary: [
        'Unterschied → „als“.',
        'Gleichheit → „so/genauso … wie“.',
        'gut/besser/am besten und gern/lieber/am liebsten musst du können.',
        'Auch viel/mehr/am meisten und hoch/höher/am höchsten.',
        'Kurze Adjektive bekommen oft einen Umlaut.',
        'teuer wird zu teurer — ohne zweites e.',
        'Ohne Nomen: am schnellsten. Mit Nomen: der schnellste Weg.',
        'Vor einem Nomen braucht der Superlativ eine Endung.',
        'Es gibt kein „mehr schnell“ im Deutschen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „besser wie“', answer: 'besser als', explanation: 'Bei einem Unterschied steht „als“.' },
        { question: 'Welches Wort zeigt Gleichheit?', answer: 'wie', explanation: 'so teuer wie, genauso gut wie.' },
        { question: 'Wie heißt der Komparativ von „gut“?', answer: 'besser', explanation: 'gut → besser → am besten.' },
        { question: 'Wie heißt der Komparativ von „gern“?', answer: 'lieber', explanation: 'gern → lieber → am liebsten.' },
        { question: 'Wie heißt der Komparativ von „viel“?', answer: 'mehr', explanation: 'viel → mehr → am meisten.' },
        { question: 'Wie heißt der Komparativ von „hoch“?', answer: 'höher', explanation: 'hoch → höher → am höchsten.' },
        { question: 'Korrigiere: „teuerer“', answer: 'teurer', explanation: 'Adjektive auf -er verlieren das e.' },
        { question: 'Korrigiere: „mehr schnell“', answer: 'schneller', explanation: 'Das Deutsche hängt die Endung an.' },
        { question: 'Welche Adjektive bekommen oft einen Umlaut?', answer: 'Kurze wie alt, groß, jung, lang.', explanation: 'älter, größer, jünger, länger.' },
        { question: 'Wann nimmst du „am besten“ und wann „der beste“?', answer: 'Ohne Nomen „am besten“, mit Nomen „der beste“.', explanation: 'Das gefällt mir am besten. Der beste Kurs.' },
        { question: 'Wie heißt der Superlativ von „nah“?', answer: 'am nächsten', explanation: 'nah → näher → am nächsten.' },
        { question: 'Wie verstärkst du einen Komparativ?', answer: 'Mit viel, etwas oder deutlich.', explanation: 'viel besser, etwas teurer.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der neue Job ist interessanter ___ der alte.', answer: 'als', explanation: 'Ein Unterschied → „als“.' },
        { sentence: 'Der neue Kurs ist genauso teuer ___ der alte.', answer: 'wie', explanation: 'Gleichheit → „wie“.' },
        { sentence: 'Diese Wohnung ist ___ als meine alte. (groß, Komparativ)', answer: 'größer', explanation: 'Kurze Adjektive bekommen einen Umlaut.' },
        { sentence: 'Von allen Angeboten gefällt mir dieses am ___. (gut)', answer: 'besten', explanation: '„gut“ ist unregelmäßig.' },
        { sentence: 'Ich arbeite ___ vormittags als abends. (gern, Komparativ)', answer: 'lieber', explanation: 'gern → lieber.' },
        { sentence: 'Die Miete ist hier deutlich ___ als früher. (hoch, Komparativ)', answer: 'höher', explanation: 'hoch → höher.' },
        { sentence: 'Der zweite Anbieter ist etwas ___. (teuer, Komparativ)', answer: 'teurer', explanation: 'teuer verliert das e.' },
        { sentence: 'Mein Zimmer ist nicht ___ groß wie das alte.', answer: 'so', explanation: '„nicht so … wie“ zeigt einen Unterschied.' },
        { sentence: 'Das ist die ___ Lösung für uns. (günstig, Superlativ)', answer: 'günstigste', explanation: 'Vor dem Nomen braucht der Superlativ eine Endung.' },
        { sentence: 'Je später du buchst, ___ teurer wird die Fahrt.', answer: 'desto', explanation: 'Zwei Komparative steigen zusammen.' },
        { sentence: 'Der Weg ist jetzt viel ___. (kurz, Komparativ)', answer: 'kürzer', explanation: 'Umlaut im Komparativ.' },
        { sentence: 'Dieses Modell kostet ___ als das andere. (viel, Komparativ)', answer: 'mehr', explanation: 'viel → mehr.' },
        { sentence: 'Am ___ stört mich der Lärm. (viel, Superlativ)', answer: 'meisten', explanation: 'viel → mehr → am meisten.' },
        { sentence: 'Der Sommer war dieses Jahr ___ als letztes Jahr. (warm, Komparativ)', answer: 'wärmer', explanation: 'warm → wärmer mit Umlaut.' }
      ],
      multipleChoice: [
        { question: 'Wie heißt der Superlativ von „gut“?', options: ['am gutesten', 'am besten', 'mehr gut'], correctIndex: 1, explanation: '„gut“ ist unregelmäßig.' },
        { question: 'Welches Wort zeigt einen Unterschied?', options: ['wie', 'als', 'so'], correctIndex: 1, explanation: 'größer als, besser als.' },
        { question: 'Wie heißt der Komparativ von „teuer“?', options: ['teuerer', 'teurer', 'mehr teuer'], correctIndex: 1, explanation: 'Das e fällt weg.' },
        { question: 'Wie heißt der Komparativ von „gern“?', options: ['gerner', 'lieber', 'mehr gern'], correctIndex: 1, explanation: 'gern → lieber → am liebsten.' },
        { question: 'Wie heißt der Superlativ von „hoch“?', options: ['am hochsten', 'am höchsten', 'am hohesten'], correctIndex: 1, explanation: 'hoch → höher → am höchsten.' },
        { question: 'Welcher Satz ist richtig?', options: ['Der Zug ist schneller wie der Bus.', 'Der Zug ist schneller als der Bus.', 'Der Zug ist mehr schnell als der Bus.'], correctIndex: 1, explanation: 'Ein Unterschied braucht „als“.' },
        { question: 'Welcher Satz zeigt Gleichheit?', options: ['Der Kurs ist teurer als der alte.', 'Der Kurs ist genauso teuer wie der alte.', 'Der Kurs ist am teuersten.'], correctIndex: 1, explanation: '„genauso … wie“ zeigt Gleichheit.' },
        { question: 'Welche Form steht ohne Nomen?', options: ['der beste', 'am besten', 'die beste'], correctIndex: 1, explanation: 'Das gefällt mir am besten.' },
        { question: 'Welcher Satz mit Superlativ und Nomen ist richtig?', options: ['Das ist am günstigste Lösung.', 'Das ist die günstigste Lösung.', 'Das ist die günstigst Lösung.'], correctIndex: 1, explanation: 'Vor dem Nomen braucht er eine Endung.' },
        { question: 'Welches Adjektiv bekommt einen Umlaut?', options: ['interessant', 'lang', 'wichtig'], correctIndex: 1, explanation: 'lang → länger.' },
        { question: 'Wie heißt der Komparativ von „viel“?', options: ['vieler', 'mehr', 'am meisten'], correctIndex: 1, explanation: 'viel → mehr → am meisten.' },
        { question: 'Welcher Satz mit „je … desto“ ist richtig?', options: [
            'Je später du buchst, desto die Fahrt wird teurer.',
            'Je später du buchst, desto teurer wird die Fahrt.',
            'Je später buchst du, desto teurer wird die Fahrt.'
          ], correctIndex: 1, explanation: 'Nach „desto“ kommt der Komparativ, dann das Verb.' },
        { question: 'Welcher Satz mit „nicht so … wie“ ist richtig?', options: [
            'Mein Zimmer ist nicht so groß als das alte.',
            'Mein Zimmer ist nicht so groß wie das alte.',
            'Mein Zimmer ist nicht größer wie das alte.'
          ], correctIndex: 1, explanation: 'Zu „so“ gehört immer „wie“.' },
        { question: 'Wie verstärkst du einen Komparativ richtig?', options: ['sehr besser', 'viel besser', 'ganz besser'], correctIndex: 1, explanation: 'viel, etwas und deutlich passen.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug ist schnell. Der Bus ist langsamer. (mit Komparativ)', correctAnswer: 'Der Zug ist schneller als der Bus.', explanation: 'Komparativ + als.' },
        { prompt: 'Sag: Diese Wohnung ist groß. Deine alte war kleiner. (mit Komparativ)', correctAnswer: 'Diese Wohnung ist größer als meine alte.', explanation: 'groß → größer mit Umlaut.' },
        { prompt: 'Sag: Der neue Kurs kostet gleich viel wie der alte.', correctAnswer: 'Der neue Kurs ist genauso teuer wie der alte.', explanation: 'Gleichheit mit „genauso … wie“.' },
        { prompt: 'Sag: Von allen Angeboten gefällt dir dieses am meisten. (mit „am besten“)', correctAnswer: 'Dieses Angebot gefällt mir am besten.', explanation: 'Ohne Nomen steht „am besten“.' },
        { prompt: 'Sag: Die U-Bahn ist der schnellste Weg. (mit Superlativ vor dem Nomen)', correctAnswer: 'Der schnellste Weg ist die U-Bahn.', explanation: 'Vor dem Nomen braucht er eine Endung.' },
        { prompt: 'Sag: Du arbeitest gern vormittags, nicht abends. (mit „lieber“)', correctAnswer: 'Ich arbeite lieber vormittags als abends.', explanation: 'gern → lieber.' },
        { prompt: 'Sag mit „je … desto“: Du buchst später. Die Fahrt wird teurer.', correctAnswer: 'Je später ich buche, desto teurer wird die Fahrt.', explanation: 'Zwei Komparative steigen zusammen.' },
        { prompt: 'Sag: Dein Zimmer ist kleiner als das alte. (mit „nicht so … wie“)', correctAnswer: 'Mein Zimmer ist nicht so groß wie das alte.', explanation: 'Zu „so“ gehört „wie“.' },
        { prompt: 'Begründe: Du nimmst den Zug. Er ist schneller. (mit „weil“)', correctAnswer: 'Ich nehme den Zug, weil er schneller ist.', explanation: 'Der Vergleich steht im Nebensatz.' }
      ]
    },
    reviewCards: [
      { front: 'Wort für den Unterschied', back: 'als' },
      { front: 'Wort für die Gleichheit', back: 'so/genauso … wie' },
      { front: 'gut', back: 'gut → besser → am besten' },
      { front: 'gern', back: 'gern → lieber → am liebsten' },
      { front: 'viel', back: 'viel → mehr → am meisten' },
      { front: 'hoch', back: 'hoch → höher → am höchsten' },
      { front: 'nah', back: 'nah → näher → am nächsten' },
      { front: 'teuer', back: 'teurer — das e fällt weg.' },
      { front: 'Umlaut im Komparativ', back: 'alt, groß, jung, lang, warm, kurz, stark' },
      { front: 'Ohne Nomen', back: 'am schnellsten, am besten, am liebsten' },
      { front: 'Mit Nomen', back: 'der schnellste Weg, die beste Lösung' },
      { front: 'Häufiger Fehler', back: 'Es gibt kein „mehr schnell“ im Deutschen.' }
    ],
    relatedTopics: ['b1-adjective-endings-all-patterns', 'b1-paired-connectors', 'b1-everyday-opinions-agreement']
  }),
  createB1Topic({
    id: 'b1-adjective-endings-all-patterns',
    category: 'Adjectives',
    title: 'Adjektivendungen in allen drei Mustern',
    shortDescription: 'Die Endungen nach der/die/das, nach ein/eine und ganz ohne Artikel.',
    whyItMatters: 'Mit den richtigen Endungen wird dein geschriebenes Deutsch viel klarer — besonders in formellen E-Mails.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-adjective-endings-deeper-review'],
    tags: ['adjectives', 'cases', 'declension', 'Adjektivendungen'],
    lesson: {
      overview: 'Auf B1 stehen die Adjektive in längeren Ausdrücken: der neue Mietvertrag, einen wichtigen Nachweis, mit gutem Grund.',
      coreRule: 'Zeigt der Artikel Genus und Fall klar, endet das Adjektiv meistens auf -e oder -en. Zeigt der Artikel nichts, trägt das Adjektiv das Signal.',
      detailedExplanation: [
        'Es gibt drei Muster. Welches du brauchst, hängt vom Artikel ab.',
        'Die Grundidee: Genus und Fall müssen einmal sichtbar sein — beim Artikel oder beim Adjektiv.',
        'Muster 1 — nach der/die/das trägt der Artikel das Signal. Das Adjektiv ist dann schwach: der neue Vertrag, mit dem neuen Vertrag.',
        'Schwach heißt: Die Endung ist nur -e oder -en. Mehr gibt es nicht.',
        'Im Nominativ steht -e: der neue Vertrag, die neue Adresse, das neue Formular.',
        'Im Akkusativ maskulin und in allen Dativformen steht -en: den neuen Vertrag, mit dem neuen Vertrag.',
        'Im Plural steht nach „die“ immer -en: die neuen Kollegen, mit den neuen Kollegen.',
        'Das gilt auch nach dieser, jeder, welcher und alle — sie zeigen dasselbe wie der/die/das.',
        'Muster 2 — nach „ein“ fehlt manchmal das Signal. Dann muss das Adjektiv helfen: ein neuer Vertrag, ein neues Formular.',
        'Genau an drei Stellen fehlt bei „ein“ das Signal: maskulin Nominativ und neutrum Nominativ und Akkusativ.',
        'Dort trägt das Adjektiv das Signal: ein neuer Vertrag, ein neues Formular.',
        'An allen anderen Stellen ist es wie Muster 1: einen neuen Vertrag, mit einer neuen Adresse.',
        'Das gilt auch nach mein, dein, kein und den anderen Possessivartikeln.',
        'Muster 3 — ohne Artikel trägt das Adjektiv das Signal ganz allein: mit gutem Grund, frische Luft, kaltes Wasser.',
        'Hier sieht die Endung fast aus wie der Artikel selbst: guter Kaffee, gutem Grund, guten Tag.',
        'Der Dativ Plural ist einfach: mit den neuen Kollegen, mit neuen Kollegen. Beides endet auf -en.',
        'Ein schneller Trick: Der Dativ endet fast immer auf -en oder -em.',
        'Wenn zwei Adjektive nebeneinander stehen, bekommen beide dieselbe Endung: ein kleines, helles Zimmer.',
        'Lerne auf B1 die häufigen Muster — nicht die ganze Tabelle auf einmal.',
        'Am besten lernst du ganze Ausdrücke: einen wichtigen Termin, mit freundlichen Grüßen.'
      ],
      structurePatterns: [
        'der/die/das + Adjektiv auf -e/-en + Nomen',
        'ein/eine/ein + Adjektiv mit Signal + Nomen',
        'ohne Artikel + starke Adjektivendung + Nomen',
        'Im Dativ endet das Adjektiv nach einem Artikel fast immer auf -en',
        'Nominativ nach der/die/das: -e (der neue Vertrag)',
        'Akkusativ maskulin nach den/einen: -en (einen neuen Vertrag)',
        'ein + maskulin Nominativ: -er (ein neuer Vertrag)',
        'ein + neutrum: -es (ein neues Formular)'
      ],
      memoryTips: [
        'Frag dich: Wer trägt das Signal — der Artikel oder das Adjektiv?',
        'Der Dativ liebt die Endung -en.',
        'Übe echte Ausdrücke: wichtiger Termin, neue Adresse, mit gutem Grund.',
        'Nach der/die/das gibt es nur -e oder -en.',
        'Bei „ein“ sind nur drei Stellen anders: der neue Vertrag, das neue Formular.',
        'Ohne Artikel sieht die Endung fast aus wie der Artikel: gutem Grund.'
      ],
      commonMistakes: [
        { mistake: '„ein neue Vertrag“ sagen.', whyWrong: '„ein“ zeigt hier nichts. Das Adjektiv braucht das -er.', correctForm: 'ein neuer Vertrag' },
        { mistake: '„mit gut Grund“ sagen.', whyWrong: 'Ohne Artikel braucht der Dativ maskulin die Endung -em.', correctForm: 'mit gutem Grund' },
        { mistake: '„die alten Wohnung“ sagen.', whyWrong: 'Nach „die“ im Nominativ feminin endet das Adjektiv auf -e.', correctForm: 'die alte Wohnung' },
        { mistake: '„ein neue Formular“ sagen.', whyWrong: 'Bei neutrum trägt das Adjektiv das Signal -es.', correctForm: 'ein neues Formular' },
        { mistake: '„mit dem neue Vertrag“ sagen.', whyWrong: 'Im Dativ endet das Adjektiv nach dem Artikel auf -en.', correctForm: 'mit dem neuen Vertrag' },
        { mistake: '„die neue Kollegen“ sagen.', whyWrong: 'Im Plural nach „die“ steht immer -en.', correctForm: 'die neuen Kollegen' },
        { mistake: 'Bei zwei Adjektiven die zweite Endung vergessen.', whyWrong: 'Beide Adjektive bekommen dieselbe Endung.', correctForm: 'ein kleines, helles Zimmer' }
      ],
      examples: [
        { german: 'Der neue Mietvertrag liegt auf dem Tisch.', english: 'Der Artikel zeigt alles → das Adjektiv endet auf -e.', breakdown: 'der + neue.' },
        { german: 'Ich habe einen wichtigen Nachweis vergessen.', english: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.', breakdown: 'einen + wichtigen.' },
        { german: 'Wir suchen eine helle Wohnung mit niedrigen Nebenkosten.', english: 'Zwei Muster in einem Satz: eine helle + Dativ Plural mit -en.', breakdown: 'eine helle; mit niedrigen.' },
        { german: 'Mit gutem Grund habe ich den Termin verschoben.', english: 'Ohne Artikel trägt das Adjektiv das Signal: -em für den Dativ.', breakdown: 'ohne Artikel, Dativ maskulin → gutem.' },
        { german: 'Frische Luft hilft mir bei Kopfschmerzen.', english: 'Ohne Artikel, feminin Nominativ → frische.', breakdown: 'ohne Artikel, feminin.' },
        { german: 'Das ausgefüllte Formular muss unterschrieben werden.', english: 'Auch ein Partizip bekommt vor dem Nomen eine Endung.', breakdown: 'das + ausgefüllte.' },
        { german: 'Ein neuer Vertrag kommt nächste Woche.', english: '„ein“ zeigt nichts → das Adjektiv trägt das -er.', breakdown: 'ein + neuer.' },
        { german: 'Ich brauche ein neues Formular.', english: 'Bei neutrum trägt das Adjektiv das Signal -es.', breakdown: 'ein + neues.' },
        { german: 'Mit dem neuen Vertrag bin ich zufrieden.', english: 'Im Dativ endet das Adjektiv nach dem Artikel auf -en.', breakdown: 'dem + neuen.' },
        { german: 'Die neuen Kollegen sind sehr freundlich.', english: 'Im Plural nach „die“ steht immer -en.', breakdown: 'die + neuen.' },
        { german: 'Ich arbeite gern mit netten Kollegen.', english: 'Ohne Artikel im Dativ Plural steht auch -en.', breakdown: 'ohne Artikel, Dativ Plural.' },
        { german: 'Kaltes Wasser trinke ich lieber als warmes.', english: 'Ohne Artikel, neutrum → kaltes.', breakdown: 'ohne Artikel, neutrum.' },
        { german: 'Wir haben ein kleines, helles Zimmer gefunden.', english: 'Zwei Adjektive bekommen dieselbe Endung.', breakdown: 'ein + kleines + helles.' },
        { german: 'Guter Kaffee macht den Morgen besser.', english: 'Ohne Artikel, maskulin Nominativ → guter.', breakdown: 'ohne Artikel, maskulin.' },
        { german: 'Mit freundlichen Grüßen bleibe ich Ihr Mieter.', english: 'Ein fester Ausdruck aus Briefen.', breakdown: 'ohne Artikel, Dativ Plural.' },
        { german: 'Dieser wichtige Termin darf nicht ausfallen.', english: 'Nach „dieser“ gilt Muster 1.', breakdown: 'dieser + wichtige.' },
        { german: 'Ich habe meinen alten Ausweis verloren.', english: 'Nach „meinen“ gilt dasselbe wie nach „einen“.', breakdown: 'meinen + alten.' },
        { german: 'Sie sucht eine ruhige Wohnung im Zentrum.', english: 'Feminin im Akkusativ endet auf -e.', breakdown: 'eine + ruhige.' }
      ],
      comparisons: [
        { concept: 'Muster 1 oder Muster 2?', explanation: 'Nach der/die/das ist das Adjektiv schwach. Nach ein/mein trägt es an drei Stellen das Signal.' },
        { concept: 'der neue oder ein neuer?', explanation: '„der“ zeigt schon maskulin → der neue Vertrag. „ein“ zeigt nichts → ein neuer Vertrag.' },
        { concept: 'das neue oder ein neues?', explanation: '„das“ zeigt neutrum → das neue Formular. „ein“ zeigt nichts → ein neues Formular.' },
        { concept: 'Mit Artikel oder ohne?', explanation: 'mit dem guten Grund (schwach) — mit gutem Grund (stark).' },
        { concept: 'Dativ Singular oder Plural?', explanation: 'mit dem neuen Kollegen — mit den neuen Kollegen. Beide enden auf -en.' }
      ],
      quickSummary: [
        'Nach der/die/das ist das Adjektiv schwach.',
        'Schwach heißt: nur -e oder -en.',
        'Nach „ein“ muss das Adjektiv manchmal das Signal tragen.',
        'Das passiert bei maskulin Nominativ und bei neutrum.',
        'Ohne Artikel trägt das Adjektiv das Signal allein.',
        'Der Dativ endet fast immer auf -en oder -em.',
        'Im Plural nach „die“ steht immer -en.',
        'Zwei Adjektive bekommen dieselbe Endung.',
        'Lerne ganze Ausdrücke statt der ganzen Tabelle.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „ein wichtig Termin“', answer: 'ein wichtiger Termin', explanation: '„ein“ zeigt nichts → das Adjektiv braucht -er.' },
        { question: 'Wie viele Muster gibt es?', answer: 'Drei.', explanation: 'Nach der/die/das, nach ein/mein und ohne Artikel.' },
        { question: 'Welche Endungen gibt es nach der/die/das?', answer: 'Nur -e oder -en.', explanation: 'Das nennt man schwach.' },
        { question: 'An welchen Stellen trägt das Adjektiv nach „ein“ das Signal?', answer: 'Maskulin Nominativ und neutrum.', explanation: 'ein neuer Vertrag, ein neues Formular.' },
        { question: 'Korrigiere: „ein neue Formular“', answer: 'ein neues Formular', explanation: 'Bei neutrum steht -es.' },
        { question: 'Wie endet das Adjektiv im Dativ nach einem Artikel?', answer: 'Auf -en.', explanation: 'mit dem neuen Vertrag.' },
        { question: 'Wie endet das Adjektiv im Plural nach „die“?', answer: 'Auf -en.', explanation: 'die neuen Kollegen.' },
        { question: 'Korrigiere: „mit gut Grund“', answer: 'mit gutem Grund', explanation: 'Ohne Artikel, Dativ maskulin → -em.' },
        { question: 'Was passiert bei zwei Adjektiven?', answer: 'Beide bekommen dieselbe Endung.', explanation: 'ein kleines, helles Zimmer.' },
        { question: 'Gilt Muster 1 auch nach „dieser“?', answer: 'Ja.', explanation: 'dieser wichtige Termin.' },
        { question: 'Gilt Muster 2 auch nach „mein“?', answer: 'Ja.', explanation: 'meinen alten Ausweis.' },
        { question: 'Was ist der schnellste Trick?', answer: 'Der Dativ endet fast immer auf -en oder -em.', explanation: 'mit dem neuen / mit gutem.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich brauche einen neu___ Ausweis.', answer: 'en', explanation: 'Nach „einen“ im Akkusativ endet das Adjektiv auf -en.' },
        { sentence: 'Der neu___ Mietvertrag liegt auf dem Tisch.', answer: 'e', explanation: 'Nach „der“ im Nominativ steht -e.' },
        { sentence: 'Ein neu___ Vertrag kommt nächste Woche.', answer: 'er', explanation: '„ein“ zeigt nichts → das Adjektiv trägt das -er.' },
        { sentence: 'Ich brauche ein neu___ Formular.', answer: 'es', explanation: 'Bei neutrum steht -es.' },
        { sentence: 'Mit dem neu___ Vertrag bin ich zufrieden.', answer: 'en', explanation: 'Im Dativ steht nach dem Artikel -en.' },
        { sentence: 'Die neu___ Kollegen sind sehr freundlich.', answer: 'en', explanation: 'Im Plural nach „die“ steht -en.' },
        { sentence: 'Mit gut___ Grund habe ich den Termin verschoben.', answer: 'em', explanation: 'Ohne Artikel, Dativ maskulin → -em.' },
        { sentence: 'Frisch___ Luft hilft mir bei Kopfschmerzen.', answer: 'e', explanation: 'Ohne Artikel, feminin Nominativ → -e.' },
        { sentence: 'Kalt___ Wasser trinke ich lieber als warmes.', answer: 'es', explanation: 'Ohne Artikel, neutrum → -es.' },
        { sentence: 'Ich arbeite gern mit nett___ Kollegen.', answer: 'en', explanation: 'Ohne Artikel im Dativ Plural steht -en.' },
        { sentence: 'Sie sucht eine ruhig___ Wohnung im Zentrum.', answer: 'e', explanation: 'Feminin im Akkusativ endet auf -e.' },
        { sentence: 'Dieser wichtig___ Termin darf nicht ausfallen.', answer: 'e', explanation: 'Nach „dieser“ gilt Muster 1.' },
        { sentence: 'Ich habe meinen alt___ Ausweis verloren.', answer: 'en', explanation: 'Nach „meinen“ steht -en.' },
        { sentence: 'Gut___ Kaffee macht den Morgen besser.', answer: 'er', explanation: 'Ohne Artikel, maskulin Nominativ → -er.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['mit gutem Grund', 'mit guter Grund', 'mit guten Grund'], correctIndex: 0, explanation: 'Ohne Artikel, Dativ maskulin → gutem Grund.' },
        { question: 'Welcher Ausdruck mit „ein“ und maskulin ist richtig?', options: ['ein neue Vertrag', 'ein neuer Vertrag', 'ein neuen Vertrag'], correctIndex: 1, explanation: '„ein“ zeigt nichts → das Adjektiv trägt das Signal.' },
        { question: 'Welcher Ausdruck mit neutrum ist richtig?', options: ['ein neue Formular', 'ein neues Formular', 'ein neuen Formular'], correctIndex: 1, explanation: 'Bei neutrum steht -es.' },
        { question: 'Welcher Ausdruck im Dativ ist richtig?', options: ['mit dem neue Vertrag', 'mit dem neuen Vertrag', 'mit dem neuem Vertrag'], correctIndex: 1, explanation: 'Nach dem Artikel steht im Dativ -en.' },
        { question: 'Welcher Ausdruck im Plural ist richtig?', options: ['die neue Kollegen', 'die neuen Kollegen', 'die neuem Kollegen'], correctIndex: 1, explanation: 'Im Plural nach „die“ steht -en.' },
        { question: 'Welche Endungen gibt es nach der/die/das?', options: ['nur -e oder -en', 'nur -er oder -es', 'alle Endungen'], correctIndex: 0, explanation: 'Das Adjektiv ist dort schwach.' },
        { question: 'Welcher Ausdruck ohne Artikel ist richtig?', options: ['frische Luft', 'frisch Luft', 'frischer Luft'], correctIndex: 0, explanation: 'Feminin Nominativ ohne Artikel → -e.' },
        { question: 'Welcher Ausdruck mit zwei Adjektiven ist richtig?', options: ['ein kleines, hell Zimmer', 'ein kleines, helles Zimmer', 'ein kleines, hellen Zimmer'], correctIndex: 1, explanation: 'Beide bekommen dieselbe Endung.' },
        { question: 'Welcher Ausdruck nach „meinen“ ist richtig?', options: ['meinen alte Ausweis', 'meinen alten Ausweis', 'meinen alter Ausweis'], correctIndex: 1, explanation: 'Nach „meinen“ gilt dasselbe wie nach „einen“.' },
        { question: 'Welcher Ausdruck ohne Artikel im Dativ Plural ist richtig?', options: ['mit nette Kollegen', 'mit netten Kollegen', 'mit nettem Kollegen'], correctIndex: 1, explanation: 'Der Dativ Plural endet auf -en.' },
        { question: 'Wo trägt das Adjektiv nach „ein“ das Signal?', options: [
            'im Dativ',
            'bei maskulin Nominativ und bei neutrum',
            'im Akkusativ maskulin'
          ], correctIndex: 1, explanation: 'ein neuer Vertrag, ein neues Formular.' },
        { question: 'Welcher Ausdruck nach „dieser“ ist richtig?', options: ['dieser wichtiger Termin', 'dieser wichtige Termin', 'dieser wichtigen Termin'], correctIndex: 1, explanation: '„dieser“ zeigt dasselbe wie „der“.' },
        { question: 'Welcher Ausdruck ohne Artikel und maskulin ist richtig?', options: ['gut Kaffee', 'guter Kaffee', 'gutem Kaffee'], correctIndex: 1, explanation: 'Maskulin Nominativ ohne Artikel → -er.' },
        { question: 'Was ist der schnellste Trick für den Dativ?', options: [
            'Er endet fast immer auf -e.',
            'Er endet fast immer auf -en oder -em.',
            'Er endet fast immer auf -es.'
          ], correctIndex: 1, explanation: 'mit dem neuen / mit gutem.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du brauchst eine neue Bescheinigung.', correctAnswer: 'Ich brauche eine neue Bescheinigung.', explanation: 'Feminin im Akkusativ: eine neue.' },
        { prompt: 'Sag: Du brauchst einen neuen Ausweis.', correctAnswer: 'Ich brauche einen neuen Ausweis.', explanation: 'Akkusativ maskulin: einen neuen.' },
        { prompt: 'Sag: Du brauchst ein neues Formular.', correctAnswer: 'Ich brauche ein neues Formular.', explanation: 'Bei neutrum steht -es.' },
        { prompt: 'Sag: Du bist mit dem neuen Vertrag zufrieden.', correctAnswer: 'Ich bin mit dem neuen Vertrag zufrieden.', explanation: 'Im Dativ steht -en.' },
        { prompt: 'Sag: Du arbeitest gern mit netten Kollegen.', correctAnswer: 'Ich arbeite gern mit netten Kollegen.', explanation: 'Ohne Artikel im Dativ Plural: -en.' },
        { prompt: 'Sag: Du hast den Termin mit gutem Grund verschoben.', correctAnswer: 'Ich habe den Termin mit gutem Grund verschoben.', explanation: 'Ohne Artikel, Dativ maskulin: -em.' },
        { prompt: 'Sag: Ihr habt ein kleines, helles Zimmer gefunden.', correctAnswer: 'Wir haben ein kleines, helles Zimmer gefunden.', explanation: 'Beide Adjektive bekommen dieselbe Endung.' },
        { prompt: 'Sag: Du hast deinen alten Ausweis verloren.', correctAnswer: 'Ich habe meinen alten Ausweis verloren.', explanation: 'Nach „meinen“ steht -en.' },
        { prompt: 'Sag: Du suchst eine ruhige Wohnung im Zentrum.', correctAnswer: 'Ich suche eine ruhige Wohnung im Zentrum.', explanation: 'Feminin im Akkusativ: eine ruhige.' }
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
        'Ein Partizip ist eine Verbform. Vor einem Nomen wird daraus ein Adjektiv.',
        'Partizip II: geöffnet, gekauft, unterschrieben, ausgefüllt. Die Handlung ist fertig.',
        'Das kennst du schon aus dem Perfekt: Ich habe das Formular ausgefüllt.',
        'Jetzt stellst du es vor das Nomen: das ausgefüllte Formular.',
        'Die Bedeutung ist passiv: Das Formular wurde ausgefüllt.',
        'Partizip I bildest du mit Verb + -d: passend, fehlend, dringend. Es beschreibt etwas Aktives.',
        'Die Regel ist einfach: Infinitiv plus -d. passen → passend, fehlen → fehlend.',
        'Die Bedeutung ist aktiv und läuft gerade: die fehlenden Unterlagen = die Unterlagen fehlen jetzt.',
        'Vor einem Nomen bekommen beide die normale Adjektivendung: das geöffnete Fenster, die fehlenden Unterlagen.',
        'Es gelten also genau dieselben drei Muster wie bei jedem anderen Adjektiv.',
        'Der schnellste Test: Kannst du einen Relativsatz daraus machen?',
        'die fehlenden Unterlagen = die Unterlagen, die fehlen.',
        'das ausgefüllte Formular = das Formular, das ausgefüllt wurde.',
        'Diese Struktur steht oft in offiziellen Briefen, weil sie viel Information kurz zusammenfasst.',
        'Viele Partizipien sind schon normale Adjektive geworden: spannend, interessant, bekannt, verliebt.',
        'Nach „sein“ steht das Partizip II ohne Endung: Das Formular ist ausgefüllt.',
        'Nur vor einem Nomen braucht es eine Endung: das ausgefüllte Formular.',
        'Das Partizip I steht fast nie nach „sein“. „Die Unterlagen sind fehlend“ sagt man nicht.',
        'Du musst sie nicht ständig selbst benutzen — aber du musst sie erkennen.',
        'Für die Prüfung reicht: Partizip II heißt fertig, Partizip I heißt läuft gerade.'
      ],
      structurePatterns: [
        'der/die/das + Partizip II + Endung + Nomen',
        'ein/eine/ein + Partizip II + Endung + Nomen',
        'Partizip I: Verbstamm + -end + Endung',
        'Plural: die fehlenden Unterlagen',
        'Infinitiv + d = Partizip I (passen → passend)',
        'Partizip II ohne Endung nach „sein“: Das Formular ist ausgefüllt.',
        'Relativsatz-Test: die fehlenden Unterlagen = die Unterlagen, die fehlen',
        'ohne Artikel: fehlende Unterlagen, ausgefüllte Formulare'
      ],
      memoryTips: [
        'Das Partizip II fühlt sich fertig an.',
        'Das Partizip I fühlt sich aktiv an.',
        'Auch nach dem Partizip gelten die normalen Adjektivendungen.',
        'Partizip I = Infinitiv plus d. Mehr ist es nicht.',
        'Mach im Kopf einen Relativsatz — dann verstehst du den Ausdruck.',
        'Nach „sein“ ohne Endung, vor dem Nomen mit Endung.'
      ],
      commonMistakes: [
        { mistake: '„das geöffnet Fenster“ sagen.', whyWrong: 'Vor dem Nomen braucht das Partizip eine Endung.', correctForm: 'das geöffnete Fenster' },
        { mistake: '„die fehlende Unterlagen“ sagen.', whyWrong: 'Nach „die“ im Plural endet es auf -en.', correctForm: 'die fehlenden Unterlagen' },
        { mistake: '„ein passen Termin“ sagen.', whyWrong: 'Das Partizip I braucht ein -d und dann die Endung.', correctForm: 'ein passender Termin' },
        { mistake: '„Das Formular ist ausgefüllte“ sagen.', whyWrong: 'Nach „sein“ steht das Partizip ohne Endung.', correctForm: 'Das Formular ist ausgefüllt.' },
        { mistake: '„ein unterschrieben Vertrag“ sagen.', whyWrong: 'Nach „ein“ trägt das Adjektiv das Signal.', correctForm: 'ein unterschriebener Vertrag' },
        { mistake: 'Partizip I und II verwechseln.', whyWrong: 'fehlend heißt „fehlt gerade“, gefehlt heißt „hat gefehlt“.', correctForm: 'die fehlenden Unterlagen' },
        { mistake: '„Die Unterlagen sind fehlend“ sagen.', whyWrong: 'Das Partizip I steht fast nie nach „sein“.', correctForm: 'Die Unterlagen fehlen.' }
      ],
      examples: [
        { german: 'Das ausgefüllte Formular liegt im Umschlag.', english: 'Das Formular ist schon fertig ausgefüllt.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Bitte bringen Sie den unterschriebenen Vertrag mit.', english: 'Nach „den“ im Akkusativ endet es auf -en.', breakdown: 'den + unterschriebenen.' },
        { german: 'Die fehlenden Unterlagen müssen nachgereicht werden.', english: 'Partizip I: Die Unterlagen fehlen gerade.', breakdown: 'fehlend + Endung -en (Plural).' },
        { german: 'Ich suche einen passenden Termin.', english: '„passend“ kommt vom Verb „passen“.', breakdown: 'passend + Endung -en.' },
        { german: 'Der geschlossene Schalter öffnet erst morgen.', english: 'Der Schalter ist zu — ein fertiger Zustand.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Das gekaufte Ticket kann nicht erstattet werden.', english: 'So klingt ein offizieller Text.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Das Formular ist ausgefüllt.', english: 'Nach „sein“ steht das Partizip ohne Endung.', breakdown: 'Zustand ohne Nomen.' },
        { german: 'Ein unterschriebener Vertrag gilt sofort.', english: 'Nach „ein“ trägt das Partizip das Signal -er.', breakdown: 'ein + unterschriebener.' },
        { german: 'Die Unterlagen, die fehlen, muss ich nachreichen.', english: 'Derselbe Inhalt als Relativsatz.', breakdown: 'Relativsatz statt Partizip.' },
        { german: 'Wir suchen eine dringende Lösung für das Problem.', english: '„dringend“ kommt von „dringen“ und ist heute ein Adjektiv.', breakdown: 'Partizip I als normales Adjektiv.' },
        { german: 'Der Film war wirklich spannend.', english: 'Auch „spannend“ ist ein Partizip I.', breakdown: 'Partizip I ohne Nomen.' },
        { german: 'Bitte schicken Sie mir die korrigierte Rechnung.', english: 'Die Rechnung wurde schon korrigiert.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Wartende Kunden bekommen einen Kaffee.', english: 'Ohne Artikel im Plural endet es auf -e.', breakdown: 'Partizip I ohne Artikel.' },
        { german: 'Ich habe den verlorenen Ausweis wiedergefunden.', english: 'Akkusativ maskulin → -en.', breakdown: 'den + verlorenen.' },
        { german: 'Mit dem geänderten Termin bin ich einverstanden.', english: 'Im Dativ endet das Partizip auf -en.', breakdown: 'dem + geänderten.' },
        { german: 'Die steigenden Preise sind ein großes Problem.', english: 'Die Preise steigen gerade — Partizip I.', breakdown: 'steigend + Endung -en.' },
        { german: 'Das verschobene Treffen findet nächste Woche statt.', english: 'Das Treffen wurde verschoben.', breakdown: 'Partizip II + Endung -e.' },
        { german: 'Sie hat eine überzeugende Antwort gegeben.', english: 'Die Antwort überzeugt — Partizip I.', breakdown: 'überzeugend + Endung -e.' }
      ],
      comparisons: [
        { concept: 'Partizip I oder Partizip II?', explanation: 'Partizip I läuft gerade und ist aktiv: die fehlenden Unterlagen. Partizip II ist fertig und passiv: das ausgefüllte Formular.' },
        { concept: 'Vor dem Nomen oder nach „sein“?', explanation: 'das ausgefüllte Formular (mit Endung) — Das Formular ist ausgefüllt (ohne Endung).' },
        { concept: 'Partizip oder Relativsatz?', explanation: 'die fehlenden Unterlagen ist kurz. die Unterlagen, die fehlen ist einfacher zu bilden.' },
        { concept: 'Partizip oder normales Adjektiv?', explanation: 'spannend, dringend und bekannt waren einmal Partizipien. Heute sind es normale Adjektive.' },
        { concept: 'fehlend oder gefehlt?', explanation: 'fehlend heißt „fehlt jetzt“. gefehlt gehört ins Perfekt: Die Unterlagen haben gefehlt.' }
      ],
      quickSummary: [
        'Partizip II als Adjektiv = ein fertiges Ergebnis.',
        'Partizip I als Adjektiv = etwas Aktives.',
        'Partizip I bildest du mit Infinitiv plus -d.',
        'Beide brauchen vor dem Nomen eine Endung.',
        'Es gelten die normalen Adjektivendungen.',
        'Nach „sein“ steht das Partizip II ohne Endung.',
        'Der Relativsatz-Test hilft beim Verstehen.',
        'Viele Partizipien sind heute normale Adjektive.',
        'Sehr häufig im formellen Deutsch.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „die fehlende Unterlagen“', answer: 'die fehlenden Unterlagen', explanation: 'Nach „die“ im Plural endet es auf -en.' },
        { question: 'Wie bildest du das Partizip I?', answer: 'Infinitiv plus -d.', explanation: 'passen → passend, fehlen → fehlend.' },
        { question: 'Was bedeutet ein Partizip II vor dem Nomen?', answer: 'Die Handlung ist fertig.', explanation: 'das ausgefüllte Formular.' },
        { question: 'Was bedeutet ein Partizip I vor dem Nomen?', answer: 'Etwas läuft gerade.', explanation: 'die fehlenden Unterlagen.' },
        { question: 'Brauchen Partizipien vor dem Nomen eine Endung?', answer: 'Ja.', explanation: 'Die normalen Adjektivendungen gelten.' },
        { question: 'Korrigiere: „Das Formular ist ausgefüllte.“', answer: 'Das Formular ist ausgefüllt.', explanation: 'Nach „sein“ steht es ohne Endung.' },
        { question: 'Wie lautet der Relativsatz zu „die fehlenden Unterlagen“?', answer: 'die Unterlagen, die fehlen', explanation: 'Der Test hilft beim Verstehen.' },
        { question: 'Wie lautet der Relativsatz zu „das ausgefüllte Formular“?', answer: 'das Formular, das ausgefüllt wurde', explanation: 'Das Partizip II ist passiv.' },
        { question: 'Korrigiere: „ein passen Termin“', answer: 'ein passender Termin', explanation: 'Erst -d, dann die Endung.' },
        { question: 'Ist „spannend“ ein Partizip?', answer: 'Ja, ein Partizip I.', explanation: 'Heute ist es ein normales Adjektiv.' },
        { question: 'Sagt man „Die Unterlagen sind fehlend“?', answer: 'Nein.', explanation: 'Sag einfach: Die Unterlagen fehlen.' },
        { question: 'Welche Endungen gelten bei Partizipien?', answer: 'Die normalen Adjektivendungen.', explanation: 'Es gibt keine Extraregel.' }
      ],
      fillInTheBlank: [
        { sentence: 'Bitte bringen Sie den unterschrieben___ Vertrag mit.', answer: 'en', explanation: 'Nach „den“ im Akkusativ endet es auf -en.' },
        { sentence: 'Das ausgefüllt___ Formular liegt im Umschlag.', answer: 'e', explanation: 'Nach „das“ im Nominativ steht -e.' },
        { sentence: 'Die fehlend___ Unterlagen muss ich nachreichen.', answer: 'en', explanation: 'Im Plural nach „die“ steht -en.' },
        { sentence: 'Ich suche einen passend___ Termin.', answer: 'en', explanation: 'Akkusativ maskulin nach „einen“.' },
        { sentence: 'Ein unterschrieben___ Vertrag gilt sofort.', answer: 'er', explanation: 'Nach „ein“ trägt das Partizip das Signal.' },
        { sentence: 'Mit dem geändert___ Termin bin ich einverstanden.', answer: 'en', explanation: 'Im Dativ steht -en.' },
        { sentence: 'Ich habe den verloren___ Ausweis wiedergefunden.', answer: 'en', explanation: 'Akkusativ maskulin → -en.' },
        { sentence: 'Die steigend___ Preise sind ein Problem.', answer: 'en', explanation: 'Im Plural nach „die“ steht -en.' },
        { sentence: 'Sie hat eine überzeugend___ Antwort gegeben.', answer: 'e', explanation: 'Feminin im Akkusativ nach „eine“.' },
        { sentence: 'Das verschoben___ Treffen findet nächste Woche statt.', answer: 'e', explanation: 'Nach „das“ im Nominativ steht -e.' },
        { sentence: 'Bitte schicken Sie mir die korrigiert___ Rechnung.', answer: 'e', explanation: 'Feminin im Akkusativ nach „die“.' },
        { sentence: 'Wartend___ Kunden bekommen einen Kaffee. (ohne Artikel, Plural)', answer: 'e', explanation: 'Ohne Artikel im Nominativ Plural steht -e.' },
        { sentence: 'Der geschlossen___ Schalter öffnet erst morgen.', answer: 'e', explanation: 'Nach „der“ im Nominativ steht -e.' },
        { sentence: 'Das Partizip I bildest du mit dem Infinitiv plus ___.', answer: 'd', explanation: 'passen → passend.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck mit Partizip II ist richtig?', options: ['das ausgefüllte Formular', 'das ausfüllen Formular', 'das Formular ausgefüllt'], correctIndex: 0, explanation: 'Das Partizip II braucht vor dem Nomen eine Endung.' },
        { question: 'Wie bildest du das Partizip I?', options: ['Infinitiv plus -d', 'ge- plus Stamm plus -t', 'Stamm plus -er'], correctIndex: 0, explanation: 'passen → passend.' },
        { question: 'Was bedeutet „die fehlenden Unterlagen“?', options: [
            'Die Unterlagen fehlen gerade.',
            'Die Unterlagen wurden gefunden.',
            'Die Unterlagen sind fertig.'
          ], correctIndex: 0, explanation: 'Partizip I ist aktiv und läuft gerade.' },
        { question: 'Was bedeutet „das ausgefüllte Formular“?', options: [
            'Das Formular füllt sich gerade.',
            'Das Formular wurde ausgefüllt.',
            'Das Formular ist leer.'
          ], correctIndex: 1, explanation: 'Partizip II ist fertig und passiv.' },
        { question: 'Welcher Satz nach „sein“ ist richtig?', options: ['Das Formular ist ausgefüllte.', 'Das Formular ist ausgefüllt.', 'Das Formular ist ausgefüllten.'], correctIndex: 1, explanation: 'Nach „sein“ steht es ohne Endung.' },
        { question: 'Welcher Ausdruck nach „ein“ ist richtig?', options: ['ein unterschrieben Vertrag', 'ein unterschriebener Vertrag', 'ein unterschriebene Vertrag'], correctIndex: 1, explanation: 'Nach „ein“ trägt das Partizip das Signal.' },
        { question: 'Welcher Relativsatz passt zu „die fehlenden Unterlagen“?', options: [
            'die Unterlagen, die fehlen',
            'die Unterlagen, die gefehlt haben',
            'die Unterlagen, die fehlten'
          ], correctIndex: 0, explanation: 'Partizip I zeigt die Gegenwart.' },
        { question: 'Welcher Ausdruck im Dativ ist richtig?', options: ['mit dem geänderte Termin', 'mit dem geänderten Termin', 'mit dem geändertem Termin'], correctIndex: 1, explanation: 'Im Dativ steht nach dem Artikel -en.' },
        { question: 'Welches Wort ist ein Partizip I?', options: ['gekauft', 'spannend', 'geöffnet'], correctIndex: 1, explanation: 'spannen → spannend.' },
        { question: 'Welcher Satz ist richtig?', options: ['Die Unterlagen sind fehlend.', 'Die Unterlagen fehlen.', 'Die Unterlagen sind fehlende.'], correctIndex: 1, explanation: 'Das Partizip I steht fast nie nach „sein“.' },
        { question: 'Welcher Ausdruck im Plural ist richtig?', options: ['die steigende Preise', 'die steigenden Preise', 'die steigendem Preise'], correctIndex: 1, explanation: 'Im Plural nach „die“ steht -en.' },
        { question: 'Welche Endungen gelten bei Partizipien vor dem Nomen?', options: [
            'eigene Partizipendungen',
            'die normalen Adjektivendungen',
            'gar keine'
          ], correctIndex: 1, explanation: 'Es gibt keine Extraregel.' },
        { question: 'Welcher Ausdruck ohne Artikel ist richtig?', options: ['Wartend Kunden', 'Wartende Kunden', 'Wartenden Kunden'], correctIndex: 1, explanation: 'Ohne Artikel im Nominativ Plural steht -e.' },
        { question: 'Was ist der Unterschied zwischen „fehlend“ und „gefehlt“?', options: [
            'fehlend läuft jetzt, gefehlt gehört ins Perfekt',
            'gefehlt läuft jetzt, fehlend ist Vergangenheit',
            'kein Unterschied'
          ], correctIndex: 0, explanation: 'Die Unterlagen haben gefehlt.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Du suchst einen Termin, der passt. (mit „passend“)', correctAnswer: 'Ich suche einen passenden Termin.', explanation: 'Nach „einen“ im Akkusativ endet „passend“ auf -en.' },
        { prompt: 'Sag kürzer: Die Unterlagen, die fehlen, muss ich nachreichen.', correctAnswer: 'Die fehlenden Unterlagen muss ich nachreichen.', explanation: 'Der Relativsatz wird zum Partizip I.' },
        { prompt: 'Sag kürzer: Das Formular, das ausgefüllt wurde, liegt im Umschlag.', correctAnswer: 'Das ausgefüllte Formular liegt im Umschlag.', explanation: 'Der Relativsatz wird zum Partizip II.' },
        { prompt: 'Sag: Bitte bringen Sie den Vertrag mit, der unterschrieben ist.', correctAnswer: 'Bitte bringen Sie den unterschriebenen Vertrag mit.', explanation: 'Akkusativ maskulin → -en.' },
        { prompt: 'Sag ohne Nomen: Das Formular wurde ausgefüllt. (mit „sein“)', correctAnswer: 'Das Formular ist ausgefüllt.', explanation: 'Nach „sein“ steht es ohne Endung.' },
        { prompt: 'Sag: Du bist mit dem Termin einverstanden, der geändert wurde.', correctAnswer: 'Ich bin mit dem geänderten Termin einverstanden.', explanation: 'Im Dativ steht -en.' },
        { prompt: 'Sag kürzer: Die Preise, die steigen, sind ein Problem.', correctAnswer: 'Die steigenden Preise sind ein Problem.', explanation: 'Partizip I im Plural.' },
        { prompt: 'Sag: Du hast den Ausweis wiedergefunden, den du verloren hattest.', correctAnswer: 'Ich habe den verlorenen Ausweis wiedergefunden.', explanation: 'Partizip II im Akkusativ.' },
        { prompt: 'Sag: Bitte schicken Sie die Rechnung, die korrigiert wurde.', correctAnswer: 'Bitte schicken Sie die korrigierte Rechnung.', explanation: 'Feminin im Akkusativ → -e.' }
      ]
    },
    reviewCards: [
      { front: 'Der Vertrag ist unterschrieben', back: 'der unterschriebene Vertrag / den unterschriebenen Vertrag' },
      { front: 'Die Unterlagen fehlen', back: 'die fehlenden Unterlagen' },
      { front: 'Partizip II als Adjektiv', back: 'fertig und passiv: das ausgefüllte Formular' },
      { front: 'Partizip I als Adjektiv', back: 'aktiv und läuft gerade: die fehlenden Unterlagen' },
      { front: 'Partizip I bilden', back: 'Infinitiv plus -d: passen → passend' },
      { front: 'Endungen', back: 'Die normalen Adjektivendungen gelten.' },
      { front: 'Nach „sein“', back: 'Ohne Endung: Das Formular ist ausgefüllt.' },
      { front: 'Der Relativsatz-Test', back: 'die fehlenden Unterlagen = die Unterlagen, die fehlen' },
      { front: 'Nach „ein“', back: 'ein unterschriebener Vertrag — das Partizip trägt das Signal.' },
      { front: 'Im Dativ', back: 'mit dem geänderten Termin' },
      { front: 'Schon normale Adjektive', back: 'spannend, dringend, bekannt, interessant' },
      { front: 'Häufiger Fehler', back: '„Die Unterlagen sind fehlend“ — sag: Die Unterlagen fehlen.' }
    ],
    relatedTopics: ['b1-passive-present-praeteritum', 'b1-adjective-endings-all-patterns', 'b1-relative-pronouns-overview', 'b1-adjective-preposition-patterns']
  }),
  createB1Topic({
    id: 'b1-adjective-preposition-patterns',
    category: 'Adjectives',
    title: 'Adjektive mit Präposition',
    shortDescription: 'Feste Ausdrücke wie stolz auf, interessiert an, zufrieden mit und verantwortlich für.',
    whyItMatters: 'Damit sprichst du über Gefühle, Meinungen, Verantwortung und Zufriedenheit.',
    difficulty: 'medium',
    estimatedMinutes: 34,
    prerequisites: ['b1-verbs-with-prepositions-depth'],
    tags: ['adjectives', 'prepositions', 'cases', 'feste Ausdrücke'],
    lesson: {
      overview: 'Manche Adjektive haben eine feste Präposition — genau wie viele Verben. Die Präposition bestimmt den Fall.',
      coreRule: 'Lerne Adjektiv + Präposition + Fall zusammen: stolz auf + Akkusativ, interessiert an + Dativ, zufrieden mit + Dativ, verantwortlich für + Akkusativ.',
      detailedExplanation: [
        'Du kennst schon Verben mit Präposition: warten auf, sich freuen über, denken an.',
        'Viele Adjektive funktionieren genauso. Die Präposition gehört fest dazu.',
        'Diese Kombination kannst du nicht raten. Du musst sie lernen wie Vokabeln.',
        'Lerne immer drei Dinge zusammen: Adjektiv, Präposition und Fall.',
        'stolz auf + Akkusativ: Du freust dich über etwas, das du geschafft hast.',
        'interessiert an + Dativ: Ein Thema, eine Stelle oder eine Wohnung findest du interessant.',
        'zufrieden mit + Dativ: Ein Service, ein Ergebnis oder eine Situation ist gut für dich.',
        'verantwortlich für + Akkusativ: Eine Person kümmert sich um eine Aufgabe oder einen Bereich.',
        'Weitere häufige Ausdrücke mit Akkusativ: dankbar für, bereit für, böse auf, neugierig auf.',
        'Weitere häufige Ausdrücke mit Dativ: einverstanden mit, verheiratet mit, fertig mit, beschäftigt mit.',
        'Zwei stehen mit dem Dativ und der Präposition „von“: abhängig von und überzeugt von.',
        'Auch „begeistert von“ gehört dazu: Ich bin von der Idee begeistert.',
        'Merke dir die Gruppen: für und auf gehen mit dem Akkusativ, mit, von und bei mit dem Dativ.',
        '„an“ ist eine Wechselpräposition. Bei „interessiert an“ steht aber immer der Dativ.',
        'Das Adjektiv steht oft am Satzende: Ich bin mit dem Service zufrieden.',
        'Du kannst die Präposition auch nach vorn holen: Ich bin zufrieden mit dem Service.',
        'Beides ist richtig. Die erste Variante klingt etwas natürlicher.',
        'Bei einer Sache statt einem Nomen nimmst du „da“: Ich bin damit zufrieden. Ich bin darauf stolz.',
        'In der Frage nimmst du „wo“: Womit bist du zufrieden? Worauf bist du stolz?',
        'Diese Ausdrücke brauchst du im Vorstellungsgespräch, beim Kundenservice und in Beschwerden.'
      ],
      structurePatterns: [
        'stolz auf + Akkusativ',
        'interessiert an + Dativ',
        'zufrieden mit + Dativ',
        'verantwortlich für + Akkusativ',
        'dankbar/bereit/neugierig + für/auf + Akkusativ',
        'einverstanden/fertig/beschäftigt + mit + Dativ',
        'abhängig/überzeugt/begeistert + von + Dativ',
        'da(r) + Präposition für eine Sache: damit, darauf, daran'
      ],
      memoryTips: [
        'Übersetze die Präposition nicht aus deiner Sprache.',
        'Lerne den Fall immer gleich mit.',
        '„für“ steht mit dem Akkusativ. „mit“ und „an“ stehen hier mit dem Dativ.',
        'Gruppen helfen: für und auf → Akkusativ. mit, von und bei → Dativ.',
        'Lerne ganze Sätze, nicht einzelne Wörter.',
        'Für eine Sache nimmst du da(r): damit, darauf, davon.'
      ],
      commonMistakes: [
        { mistake: '„interessiert für Deutsch“ sagen.', whyWrong: 'Das Adjektiv „interessiert“ steht mit „an“ + Dativ.', correctForm: 'interessiert an Deutsch / an der Stelle' },
        { mistake: '„zufrieden über den Service“ sagen.', whyWrong: '„zufrieden“ steht mit „mit“ + Dativ.', correctForm: 'zufrieden mit dem Service' },
        { mistake: '„verantwortlich für dem Bereich“ sagen.', whyWrong: '„für“ steht mit dem Akkusativ.', correctForm: 'verantwortlich für den Bereich' },
        { mistake: '„stolz für meine Arbeit“ sagen.', whyWrong: '„stolz“ steht mit „auf“ + Akkusativ.', correctForm: 'stolz auf meine Arbeit' },
        { mistake: '„stolz auf meiner Arbeit“ sagen.', whyWrong: 'Hier steht „auf“ mit dem Akkusativ, nicht mit dem Dativ.', correctForm: 'stolz auf meine Arbeit' },
        { mistake: '„einverstanden über den Termin“ sagen.', whyWrong: '„einverstanden“ steht mit „mit“ + Dativ.', correctForm: 'einverstanden mit dem Termin' },
        { mistake: '„Ich bin zufrieden mit es“ sagen.', whyWrong: 'Für eine Sache nimmst du „damit“.', correctForm: 'Ich bin damit zufrieden.' }
      ],
      examples: [
        { german: 'Ich bin stolz auf meine Fortschritte.', english: 'stolz auf + Akkusativ.', breakdown: 'auf + Akkusativ.' },
        { german: 'Sie ist an der Stelle interessiert.', english: 'interessiert an + Dativ.', breakdown: 'an + Dativ.' },
        { german: 'Wir sind mit dem Service zufrieden.', english: 'zufrieden mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Wer ist für die Anmeldung verantwortlich?', english: 'verantwortlich für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Ich bin dankbar für Ihre Hilfe.', english: 'dankbar für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Der Vermieter ist mit der Reparatur einverstanden.', english: 'einverstanden mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Ich bin bereit für die Prüfung.', english: 'bereit für + Akkusativ.', breakdown: 'für + Akkusativ.' },
        { german: 'Sie ist neugierig auf die neue Wohnung.', english: 'neugierig auf + Akkusativ.', breakdown: 'auf + Akkusativ.' },
        { german: 'Er ist von der Idee begeistert.', english: 'begeistert von + Dativ.', breakdown: 'von + Dativ.' },
        { german: 'Das Ergebnis ist von vielen Faktoren abhängig.', english: 'abhängig von + Dativ.', breakdown: 'von + Dativ.' },
        { german: 'Ich bin davon überzeugt, dass es klappt.', english: 'überzeugt von + Dativ, hier mit „davon“.', breakdown: 'da(r) + Präposition.' },
        { german: 'Sind Sie schon fertig mit dem Antrag?', english: 'fertig mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Ich bin gerade mit den Unterlagen beschäftigt.', english: 'beschäftigt mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Ich bin damit sehr zufrieden.', english: 'Für eine Sache nimmst du „damit“.', breakdown: 'da + mit.' },
        { german: 'Worauf bist du besonders stolz?', english: 'In der Frage nimmst du „wo“ plus Präposition.', breakdown: 'wo + r + auf.' },
        { german: 'Womit sind Sie nicht zufrieden?', english: 'Eine typische Frage im Kundenservice.', breakdown: 'wo + mit.' },
        { german: 'Sie ist seit zehn Jahren mit ihm verheiratet.', english: 'verheiratet mit + Dativ.', breakdown: 'mit + Dativ.' },
        { german: 'Ich bin zufrieden mit dem Ergebnis.', english: 'Auch die Präposition am Ende ist richtig.', breakdown: 'Zweite mögliche Stellung.' }
      ],
      comparisons: [
        { concept: 'Akkusativ oder Dativ?', explanation: 'für und auf → Akkusativ: stolz auf meine Arbeit. mit, von und an → Dativ: zufrieden mit dem Service.' },
        { concept: '„interessiert an“ oder „interessiert für“?', explanation: 'Nur „an“ ist richtig, und immer mit dem Dativ: interessiert an der Stelle.' },
        { concept: 'Nomen oder Sache?', explanation: 'Ich bin mit dem Service zufrieden. — Ich bin damit zufrieden.' },
        { concept: 'Aussage oder Frage?', explanation: 'Ich bin darauf stolz. — Worauf bist du stolz?' },
        { concept: 'Adjektiv vorn oder hinten?', explanation: 'Ich bin mit dem Service zufrieden klingt natürlicher. Ich bin zufrieden mit dem Service ist aber auch richtig.' }
      ],
      quickSummary: [
        'Viele Adjektive haben eine feste Präposition.',
        'Die Präposition bestimmt den Fall.',
        'für und auf stehen mit dem Akkusativ.',
        'mit, von und an stehen hier mit dem Dativ.',
        'Für eine Sache nimmst du da(r): damit, darauf, davon.',
        'In der Frage nimmst du wo(r): womit, worauf, wovon.',
        'Das Adjektiv steht oft am Satzende.',
        'Lerne den ganzen Ausdruck auswendig.',
        'Sehr häufig in formellen Situationen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welche Präposition steht nach „allergisch"?', answer: 'gegen + Akkusativ: allergisch gegen Nüsse.', explanation: 'Nicht „auf", auch wenn Englisch das nahelegt.' },
        { question: 'Welchen Kasus verlangt „zufrieden mit"?', answer: 'Den Dativ: zufrieden mit dem Ergebnis.', explanation: 'mit ist immer Dativ.' },
        { question: 'Wie sagt man „proud of" auf Deutsch?', answer: 'stolz auf + Akkusativ.', explanation: 'Ich bin stolz auf meine Mannschaft.' },
        { question: 'Warum muss man Adjektiv und Präposition zusammen lernen?', answer: 'Weil sie nicht der englischen Logik folgen.', explanation: 'gut für, aber zufrieden mit, aber allergisch gegen.' },
        { question: 'Welche Präposition: zufrieden ___ dem Service?', answer: 'mit', explanation: 'zufrieden mit + Dativ.' },
        { question: 'Welche Präposition gehört zu „stolz“?', answer: 'auf', explanation: 'stolz auf + Akkusativ.' },
        { question: 'Welche Präposition gehört zu „interessiert“?', answer: 'an', explanation: 'interessiert an + Dativ.' },
        { question: 'Welche Präposition gehört zu „verantwortlich“?', answer: 'für', explanation: 'verantwortlich für + Akkusativ.' },
        { question: 'Welchen Fall verlangt „für“?', answer: 'Den Akkusativ.', explanation: 'dankbar für Ihre Hilfe.' },
        { question: 'Welchen Fall verlangt „mit“?', answer: 'Den Dativ.', explanation: 'zufrieden mit dem Service.' },
        { question: 'Welche Präposition gehört zu „abhängig“?', answer: 'von', explanation: 'abhängig von + Dativ.' },
        { question: 'Welche Präposition gehört zu „einverstanden“?', answer: 'mit', explanation: 'einverstanden mit + Dativ.' },
        { question: 'Wie sagst du „zufrieden“ über eine Sache?', answer: 'damit zufrieden', explanation: 'Ich bin damit zufrieden.' },
        { question: 'Wie fragst du nach „stolz auf“?', answer: 'Worauf?', explanation: 'Worauf bist du stolz?' },
        { question: 'Korrigiere: „stolz für meine Arbeit“', answer: 'stolz auf meine Arbeit', explanation: '„stolz“ steht mit „auf“.' },
        { question: 'Wo steht das Adjektiv meistens?', answer: 'Am Satzende.', explanation: 'Ich bin mit dem Service zufrieden.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sie ist sehr interessiert ___ gesunder Ernährung.', answer: 'an', explanation: 'interessiert an + Dativ.' },
        { sentence: 'Das Mittel ist gut verträglich und frei ___ Nebenwirkungen.', answer: 'von', explanation: 'frei von + Dativ.' },
        { sentence: 'Ich bin stolz ___ meine Mannschaft.', answer: 'auf', explanation: 'stolz auf + Akkusativ.' },
        { sentence: 'Bewegung ist wichtig ___ das Herz-Kreislauf-System.', answer: 'für', explanation: 'wichtig für + Akkusativ.' },
        { sentence: 'Er ist begeistert ___ dem neuen Sportprogramm.', answer: 'von', explanation: 'begeistert von + Dativ.' },
        { sentence: 'Sie ist zufrieden ___ ihrer Leistung.', answer: 'mit', explanation: 'zufrieden mit + Dativ.' },
        { sentence: 'Ich bin interessiert ___ der Wohnung.', answer: 'an', explanation: 'interessiert an + Dativ.' },
        { sentence: 'Ich bin stolz ___ meine Fortschritte.', answer: 'auf', explanation: 'stolz auf + Akkusativ.' },
        { sentence: 'Wir sind ___ dem Service zufrieden.', answer: 'mit', explanation: 'zufrieden mit + Dativ.' },
        { sentence: 'Wer ist ___ die Anmeldung verantwortlich?', answer: 'für', explanation: 'verantwortlich für + Akkusativ.' },
        { sentence: 'Ich bin dankbar ___ Ihre Hilfe.', answer: 'für', explanation: 'dankbar für + Akkusativ.' },
        { sentence: 'Er ist ___ der Idee begeistert.', answer: 'von', explanation: 'begeistert von + Dativ.' },
        { sentence: 'Ich bin bereit ___ die Prüfung.', answer: 'für', explanation: 'bereit für + Akkusativ.' },
        { sentence: 'Sie ist neugierig ___ die neue Wohnung.', answer: 'auf', explanation: 'neugierig auf + Akkusativ.' },
        { sentence: 'Sind Sie schon fertig ___ dem Antrag?', answer: 'mit', explanation: 'fertig mit + Dativ.' },
        { sentence: 'Das Ergebnis ist ___ vielen Faktoren abhängig.', answer: 'von', explanation: 'abhängig von + Dativ.' },
        { sentence: 'Ich bin ___ sehr zufrieden. (mit dieser Sache)', answer: 'damit', explanation: 'Für eine Sache nimmst du „damit“.' },
        { sentence: '___ bist du besonders stolz? (Frage)', answer: 'Worauf', explanation: 'wo + r + auf.' },
        { sentence: '___ sind Sie nicht zufrieden? (Frage)', answer: 'Womit', explanation: 'wo + mit.' },
        { sentence: 'Sie ist seit zehn Jahren ___ ihm verheiratet.', answer: 'mit', explanation: 'verheiratet mit + Dativ.' }
      ],
      multipleChoice: [
        { question: '„Ich bin allergisch ___ Nüsse."', options: ['gegen', 'auf', 'für'], correctIndex: 0, explanation: 'allergisch gegen + Akkusativ.' },
        { question: '„Sport ist gut ___ die Gesundheit."', options: ['für', 'zu', 'an'], correctIndex: 0, explanation: 'gut für + Akkusativ.' },
        { question: '„Millionen Menschen sind dauerhaft dem Lärm ___."', options: ['ausgesetzt', 'ausgesetzt für', 'ausgesetzt gegen'], correctIndex: 0, explanation: 'ausgesetzt sein + Dativ, ohne weitere Präposition.' },
        { question: '„Sie ist stolz ___ ihre Medaille."', options: ['auf', 'über', 'für'], correctIndex: 0, explanation: 'stolz auf + Akkusativ.' },
        { question: '„Zu viel Alkohol ist schädlich ___ die Leber."', options: ['für', 'zu', 'an'], correctIndex: 0, explanation: 'schädlich für + Akkusativ.' },
        { question: '„Er ist zufrieden ___ dem Ergebnis."', options: ['mit', 'über', 'an'], correctIndex: 0, explanation: 'zufrieden mit + Dativ.' },
        { question: 'Welcher Ausdruck mit „stolz“ ist richtig?', options: ['stolz mit meine Arbeit', 'stolz auf meine Arbeit', 'stolz an meiner Arbeit'], correctIndex: 1, explanation: 'stolz auf + Akkusativ.' },
        { question: 'Welcher Ausdruck mit „interessiert“ ist richtig?', options: ['interessiert für die Stelle', 'interessiert an der Stelle', 'interessiert auf die Stelle'], correctIndex: 1, explanation: 'interessiert an + Dativ.' },
        { question: 'Welcher Ausdruck mit „zufrieden“ ist richtig?', options: ['zufrieden über den Service', 'zufrieden mit dem Service', 'zufrieden für den Service'], correctIndex: 1, explanation: 'zufrieden mit + Dativ.' },
        { question: 'Welcher Ausdruck mit „verantwortlich“ ist richtig?', options: ['verantwortlich für dem Bereich', 'verantwortlich für den Bereich', 'verantwortlich mit dem Bereich'], correctIndex: 1, explanation: '„für“ steht mit dem Akkusativ.' },
        { question: 'Welchen Fall verlangt „für“?', options: ['Akkusativ', 'Dativ', 'Genitiv'], correctIndex: 0, explanation: 'dankbar für Ihre Hilfe.' },
        { question: 'Welche Präposition gehört zu „abhängig“?', options: ['auf', 'von', 'für'], correctIndex: 1, explanation: 'abhängig von + Dativ.' },
        { question: 'Welche Präposition gehört zu „einverstanden“?', options: ['über', 'mit', 'für'], correctIndex: 1, explanation: 'einverstanden mit + Dativ.' },
        { question: 'Welcher Satz über eine Sache ist richtig?', options: ['Ich bin zufrieden mit es.', 'Ich bin damit zufrieden.', 'Ich bin mit das zufrieden.'], correctIndex: 1, explanation: 'Für eine Sache nimmst du „damit“.' },
        { question: 'Wie fragst du nach „stolz auf“?', options: ['Womit?', 'Worauf?', 'Wovon?'], correctIndex: 1, explanation: 'Worauf bist du stolz?' },
        { question: 'Welche Präpositionen stehen hier mit dem Dativ?', options: ['für und auf', 'mit, von und an', 'für und mit'], correctIndex: 1, explanation: 'zufrieden mit, abhängig von, interessiert an.' },
        { question: 'Welcher Ausdruck mit „neugierig“ ist richtig?', options: ['neugierig für die Wohnung', 'neugierig auf die Wohnung', 'neugierig an der Wohnung'], correctIndex: 1, explanation: 'neugierig auf + Akkusativ.' },
        { question: 'Welcher Ausdruck mit „fertig“ ist richtig?', options: ['fertig mit dem Antrag', 'fertig für den Antrag', 'fertig an dem Antrag'], correctIndex: 0, explanation: 'fertig mit + Dativ.' },
        { question: 'Welcher Satz mit „verheiratet“ ist richtig?', options: [
            'Sie ist seit zehn Jahren an ihm verheiratet.',
            'Sie ist seit zehn Jahren mit ihm verheiratet.',
            'Sie ist seit zehn Jahren für ihn verheiratet.'
          ], correctIndex: 1, explanation: 'verheiratet mit + Dativ.' },
        { question: 'Welcher Ausdruck mit „begeistert“ ist richtig?', options: ['begeistert für die Idee', 'begeistert von der Idee', 'begeistert an der Idee'], correctIndex: 1, explanation: 'begeistert von + Dativ.' }
      ],
      sentenceBuild: [
        { prompt: 'Bilden Sie den Satz mit einem Adjektiv und seiner Präposition.', correctAnswer: 'Regelmäßige Bewegung ist gut für die Gesundheit', explanation: 'Subjekt, Verb, Adjektiv, dann für + Akkusativ.' },
        { prompt: 'Sag: Das Ergebnis ist gut für dich. (mit „zufrieden mit“)', correctAnswer: 'Ich bin mit dem Ergebnis zufrieden.', explanation: 'zufrieden mit + Dativ.' },
        { prompt: 'Sag: Du freust dich über deine Fortschritte. (mit „stolz auf“)', correctAnswer: 'Ich bin stolz auf meine Fortschritte.', explanation: 'stolz auf + Akkusativ.' },
        { prompt: 'Sag: Die Stelle findest du interessant. (mit „interessiert an“)', correctAnswer: 'Ich bin an der Stelle interessiert.', explanation: 'interessiert an + Dativ.' },
        { prompt: 'Frag: Wer kümmert sich um die Anmeldung? (mit „verantwortlich für“)', correctAnswer: 'Wer ist für die Anmeldung verantwortlich?', explanation: 'für + Akkusativ.' },
        { prompt: 'Sag: Du bedankst dich für die Hilfe. (mit „dankbar für“)', correctAnswer: 'Ich bin dankbar für Ihre Hilfe.', explanation: 'dankbar für + Akkusativ.' },
        { prompt: 'Sag: Der Vermieter sagt Ja zur Reparatur. (mit „einverstanden mit“)', correctAnswer: 'Der Vermieter ist mit der Reparatur einverstanden.', explanation: 'einverstanden mit + Dativ.' },
        { prompt: 'Sag: Die Idee gefällt dir sehr. (mit „begeistert von“)', correctAnswer: 'Ich bin von der Idee begeistert.', explanation: 'begeistert von + Dativ.' },
        { prompt: 'Sag es kurz: Du bist mit dieser Sache zufrieden.', correctAnswer: 'Ich bin damit zufrieden.', explanation: 'Für eine Sache nimmst du „damit“.' },
        { prompt: 'Frag höflich: Was gefällt dem Kunden nicht? (mit „womit“)', correctAnswer: 'Womit sind Sie nicht zufrieden?', explanation: 'wo + mit.' }
      ]
    },
    reviewCards: [
      { front: 'interessiert', back: 'interessiert an + Dativ' },
      { front: 'verantwortlich', back: 'verantwortlich für + Akkusativ' },
      { front: 'stolz', back: 'stolz auf + Akkusativ' },
      { front: 'zufrieden', back: 'zufrieden mit + Dativ' },
      { front: 'dankbar / bereit', back: 'dankbar für, bereit für + Akkusativ' },
      { front: 'einverstanden / fertig', back: 'einverstanden mit, fertig mit + Dativ' },
      { front: 'abhängig / überzeugt', back: 'abhängig von, überzeugt von + Dativ' },
      { front: 'Die Fallregel', back: 'für und auf → Akkusativ. mit, von und an → Dativ.' },
      { front: 'Für eine Sache', back: 'damit, darauf, davon — Ich bin damit zufrieden.' },
      { front: 'In der Frage', back: 'womit, worauf, wovon — Worauf bist du stolz?' },
      { front: 'Wortstellung', back: 'Das Adjektiv steht meistens am Satzende.' },
      { front: 'Häufiger Fehler', back: '„interessiert für“ — richtig ist „interessiert an“.' }
    ],
    relatedTopics: ['b1-da-wo-compounds', 'b1-verbs-with-prepositions-depth', 'b1-reflexive-verbs-with-prepositions', 'b1-adjective-endings-all-patterns']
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
        'Ein Relativsatz erklärt ein Nomen genauer. Er beginnt mit einem Relativpronomen.',
        'Die gute Nachricht: Die Formen sehen fast aus wie der bestimmte Artikel.',
        'Nur zwei Formen sind anders: „denen“ im Dativ Plural und die Genitivformen.',
        'Du brauchst immer zwei Informationen: Genus und Numerus, und dann den Fall.',
        'Genus und Numerus kommen vom Nomen vor dem Komma: der Mann, die Frau, das Formular, die Dokumente.',
        'Der Fall kommt aus der Rolle im Relativsatz. Ist das Pronomen das direkte Objekt, steht es im Akkusativ.',
        'Das ist der wichtigste Punkt: Der Fall kommt NICHT vom Hauptsatz.',
        'Im Nominativ heißen die Formen: der, die, das, die (Plural).',
        'Im Akkusativ: den, die, das, die. Nur maskulin ist anders.',
        'Im Dativ heißen die Formen: dem (maskulin/neutral), der (feminin), denen (Plural).',
        'Merke dir besonders „denen“ — das ist die einzige richtig neue Form.',
        'Ein einfacher Test: Ersetze das Nomen durch ein Personalpronomen.',
        'Der Mann — ich habe IHN gesehen (Akkusativ) → der Mann, den ich gesehen habe.',
        'Die Frau — ich habe IHR geholfen (Dativ) → die Frau, der ich geholfen habe.',
        'Vorsicht bei Dativverben: helfen, danken, gefallen, gehören und antworten.',
        'Das konjugierte Verb steht am Ende des Relativsatzes.',
        'Vor dem Relativsatz steht immer ein Komma. Steht er in der Mitte, brauchst du zwei Kommas.',
        'Eine Präposition steht VOR dem Relativpronomen: die Wohnung, in der wir wohnen.',
        'Die Präposition bestimmt dann den Fall: mit dem, für den, in der.',
        'Für einen Ort kannst du auch „wo“ nehmen: die Stadt, wo ich wohne.',
        'Auf B1 sind Relativsätze der beste Weg, damit dein Deutsch verbunden und klar klingt.'
      ],
      structurePatterns: [
        'Nomen, der/die/das + … + Verb',
        'Nomen, den/die/das + Subjekt + … + Verb',
        'Nomen, dem/der/denen + Subjekt + … + Verb',
        'Präposition + Relativpronomen + … + Verb',
        'Nominativ: der, die, das, die',
        'Akkusativ: den, die, das, die',
        'Dativ: dem, der, dem, denen',
        'Ort: das Café, wo wir uns treffen'
      ],
      memoryTips: [
        'Erst das Nomen suchen, dann die Rolle im Relativsatz.',
        'Im Dativ Plural heißt es „denen“.',
        'Im Relativsatz steht das Verb immer am Ende.',
        'Die Formen sehen fast aus wie der Artikel — nur „denen“ ist neu.',
        'Der Test: Setz ein Personalpronomen ein — ihn, ihm, sie, ihr.',
        'Der Fall kommt aus dem Relativsatz, nicht aus dem Hauptsatz.'
      ],
      commonMistakes: [
        { mistake: '„Der Mann, der ich gesehen habe“ sagen.', whyWrong: 'Im Relativsatz ist der Mann das direkte Objekt.', correctForm: 'Der Mann, den ich gesehen habe' },
        { mistake: '„Die Frau, die ich geholfen habe“ sagen.', whyWrong: '„helfen“ steht mit dem Dativ.', correctForm: 'Die Frau, der ich geholfen habe' },
        { mistake: '„Die Kollegen, denen ich kenne“ sagen.', whyWrong: '„kennen“ steht mit dem Akkusativ — im Plural also „die“.', correctForm: 'Die Kollegen, die ich kenne' },
        { mistake: 'Den Fall aus dem Hauptsatz nehmen.', whyWrong: 'Der Fall kommt aus der Rolle im Relativsatz.', correctForm: 'Ich kenne den Mann, der dort wohnt.' },
        { mistake: '„Die Wohnung, die wir wohnen“ sagen.', whyWrong: 'Hier fehlt die Präposition „in“.', correctForm: 'Die Wohnung, in der wir wohnen' },
        { mistake: 'Das Verb im Relativsatz nach vorn stellen.', whyWrong: 'Ein Relativsatz ist ein Nebensatz.', correctForm: 'das Formular, das ich ausgefüllt habe' },
        { mistake: 'Das Komma vor dem Relativsatz vergessen.', whyWrong: 'Vor jedem Relativsatz steht ein Komma.', correctForm: 'Das ist der Arzt, der mir geholfen hat.' }
      ],
      examples: [
        { german: 'Das ist der Arzt, der mir geholfen hat.', english: 'Der Arzt hilft — er ist das Subjekt im Relativsatz.', breakdown: 'Nominativ maskulin → der.' },
        { german: 'Das ist der Arzt, den ich gestern gesehen habe.', english: 'Ich habe ihn gesehen — er ist das Objekt.', breakdown: 'Akkusativ maskulin → den.' },
        { german: 'Die Sachbearbeiterin, der ich geschrieben habe, ist heute nicht da.', english: 'Man schreibt jemandem — also Dativ.', breakdown: 'Dativ feminin → der.' },
        { german: 'Das Formular, das ich ausgefüllt habe, war falsch.', english: 'Ich habe es ausgefüllt — Akkusativ neutral.', breakdown: 'Akkusativ neutral → das.' },
        { german: 'Die Kollegen, denen ich geholfen habe, bedanken sich.', english: '„helfen“ + Dativ Plural → denen.', breakdown: 'Dativ Plural → denen.' },
        { german: 'Die Wohnung, in der wir wohnen, ist ruhig.', english: 'Die Präposition steht vor dem Relativpronomen.', breakdown: 'in + Dativ feminin → in der.' },
        { german: 'Die Frau, die neben mir sitzt, ist meine Lehrerin.', english: 'Die Frau sitzt — sie ist das Subjekt.', breakdown: 'Nominativ feminin → die.' },
        { german: 'Das Buch, das auf dem Tisch liegt, gehört mir.', english: 'Das Buch liegt — Nominativ neutral.', breakdown: 'Nominativ neutral → das.' },
        { german: 'Die Dokumente, die ich brauche, sind noch im Amt.', english: 'Ich brauche sie — Akkusativ Plural.', breakdown: 'Akkusativ Plural → die.' },
        { german: 'Der Kollege, dem ich das Formular gegeben habe, ist im Urlaub.', english: 'Ich habe es IHM gegeben — Dativ maskulin.', breakdown: 'Dativ maskulin → dem.' },
        { german: 'Das ist der Vertrag, mit dem ich nicht einverstanden bin.', english: 'Die Präposition „mit“ verlangt den Dativ.', breakdown: 'mit + Dativ maskulin → mit dem.' },
        { german: 'Das ist die Kollegin, für die ich arbeite.', english: '„für“ verlangt den Akkusativ.', breakdown: 'für + Akkusativ feminin → für die.' },
        { german: 'Ich kenne den Mann, der dort wohnt.', english: 'Im Hauptsatz Akkusativ, im Relativsatz Nominativ.', breakdown: 'Der Fall kommt aus dem Relativsatz.' },
        { german: 'Das ist das Café, wo wir uns immer treffen.', english: 'Für einen Ort kannst du „wo“ nehmen.', breakdown: 'Ortsangabe mit wo.' },
        { german: 'Die Nachbarin, der die Wohnung gehört, ist sehr nett.', english: '„gehören“ steht mit dem Dativ.', breakdown: 'Dativ feminin → der.' },
        { german: 'Der Film, der mir am besten gefallen hat, war kurz.', english: '„gefallen“ steht mit dem Dativ — aber der Film ist das Subjekt.', breakdown: 'Nominativ maskulin → der.' },
        { german: 'Die Leute, mit denen ich arbeite, sind freundlich.', english: '„mit“ plus Dativ Plural → mit denen.', breakdown: 'Präposition + denen.' },
        { german: 'Das Zimmer, das ich gemietet habe, ist sehr klein.', english: 'Ich habe es gemietet — Akkusativ neutral.', breakdown: 'Akkusativ neutral → das.' }
      ],
      comparisons: [
        { concept: 'Nominativ oder Akkusativ?', explanation: 'der Arzt, der mir geholfen hat (er hilft) — der Arzt, den ich gesehen habe (ich sehe ihn).' },
        { concept: 'Akkusativ oder Dativ?', explanation: 'die Frau, die ich kenne (ich kenne sie) — die Frau, der ich helfe (ich helfe ihr).' },
        { concept: 'Hauptsatz oder Relativsatz?', explanation: 'Der Fall kommt immer aus dem Relativsatz: Ich kenne den Mann, der dort wohnt.' },
        { concept: '„die“ oder „denen“?', explanation: 'Akkusativ Plural ist „die“, Dativ Plural ist „denen“: die Kollegen, denen ich geholfen habe.' },
        { concept: '„in der“ oder „wo“?', explanation: 'Bei einem Ort geht beides: die Stadt, in der ich wohne / die Stadt, wo ich wohne.' }
      ],
      quickSummary: [
        'Das Relativpronomen zeigt zurück auf ein Nomen.',
        'Genus und Numerus kommen vom Nomen.',
        'Der Fall kommt aus der Rolle im Relativsatz.',
        'Die Formen sehen fast aus wie der Artikel.',
        'Nur „denen“ im Dativ Plural ist wirklich neu.',
        'Der Test: Setz ein Personalpronomen ein.',
        'Eine Präposition steht vor dem Relativpronomen.',
        'Für einen Ort kannst du auch „wo“ nehmen.',
        'Das Verb steht am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Der Mann, der ich gesehen habe“', answer: 'Der Mann, den ich gesehen habe', explanation: 'Akkusativ maskulin → den.' },
        { question: 'Woher kommen Genus und Numerus?', answer: 'Vom Nomen vor dem Komma.', explanation: 'der Mann → maskulin Singular.' },
        { question: 'Woher kommt der Fall?', answer: 'Aus der Rolle im Relativsatz.', explanation: 'Nicht aus dem Hauptsatz.' },
        { question: 'Wie heißt das Relativpronomen im Dativ Plural?', answer: 'denen', explanation: 'Die einzige wirklich neue Form.' },
        { question: 'Wie lautet der schnelle Test?', answer: 'Setz ein Personalpronomen ein.', explanation: 'ihn → den, ihm → dem, ihr → der.' },
        { question: 'Welchen Fall verlangt „helfen“?', answer: 'Den Dativ.', explanation: 'die Frau, der ich geholfen habe.' },
        { question: 'Wo steht das Verb im Relativsatz?', answer: 'Am Ende.', explanation: 'Ein Relativsatz ist ein Nebensatz.' },
        { question: 'Wo steht die Präposition?', answer: 'Vor dem Relativpronomen.', explanation: 'die Wohnung, in der wir wohnen.' },
        { question: 'Was kannst du bei einem Ort auch nehmen?', answer: 'wo', explanation: 'die Stadt, wo ich wohne.' },
        { question: 'Wie viele Kommas braucht ein Relativsatz in der Satzmitte?', answer: 'Zwei.', explanation: 'Das Formular, das ich ausgefüllt habe, war falsch.' },
        { question: 'Welches Pronomen passt: „die Kollegen, ___ ich kenne“?', answer: 'die', explanation: '„kennen“ verlangt den Akkusativ.' },
        { question: 'Welches Pronomen passt: „der Kollege, ___ ich das Formular gab“?', answer: 'dem', explanation: 'Ich gab es IHM — Dativ maskulin.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Kollegin, ___ ich geholfen habe, ist freundlich.', answer: 'der', explanation: '„helfen“ + Dativ; feminin Dativ → der.' },
        { sentence: 'Das ist der Arzt, ___ mir geholfen hat.', answer: 'der', explanation: 'Der Arzt hilft — Nominativ maskulin.' },
        { sentence: 'Das ist der Arzt, ___ ich gestern gesehen habe.', answer: 'den', explanation: 'Ich habe ihn gesehen — Akkusativ maskulin.' },
        { sentence: 'Das Formular, ___ ich ausgefüllt habe, war falsch.', answer: 'das', explanation: 'Akkusativ neutral → das.' },
        { sentence: 'Die Kollegen, ___ ich geholfen habe, bedanken sich.', answer: 'denen', explanation: '„helfen“ plus Dativ Plural.' },
        { sentence: 'Die Wohnung, in ___ wir wohnen, ist ruhig.', answer: 'der', explanation: '„in“ plus Dativ feminin.' },
        { sentence: 'Die Frau, ___ neben mir sitzt, ist meine Lehrerin.', answer: 'die', explanation: 'Die Frau sitzt — Nominativ feminin.' },
        { sentence: 'Die Dokumente, ___ ich brauche, sind im Amt.', answer: 'die', explanation: 'Akkusativ Plural → die.' },
        { sentence: 'Der Kollege, ___ ich das Formular gegeben habe, ist im Urlaub.', answer: 'dem', explanation: 'Dativ maskulin → dem.' },
        { sentence: 'Das ist der Vertrag, mit ___ ich nicht einverstanden bin.', answer: 'dem', explanation: '„mit“ verlangt den Dativ.' },
        { sentence: 'Das ist die Kollegin, für ___ ich arbeite.', answer: 'die', explanation: '„für“ verlangt den Akkusativ.' },
        { sentence: 'Die Leute, mit ___ ich arbeite, sind freundlich.', answer: 'denen', explanation: '„mit“ plus Dativ Plural.' },
        { sentence: 'Die Nachbarin, ___ die Wohnung gehört, ist sehr nett.', answer: 'der', explanation: '„gehören“ steht mit dem Dativ.' },
        { sentence: 'Das Zimmer, ___ ich gemietet habe, ist klein.', answer: 'das', explanation: 'Akkusativ neutral → das.' }
      ],
      multipleChoice: [
        { question: 'Wie heißt das Relativpronomen im Dativ Plural?', options: ['die', 'denen', 'dessen'], correctIndex: 1, explanation: 'Im Dativ Plural heißt es „denen“.' },
        { question: 'Woher kommt der Fall des Relativpronomens?', options: [
            'aus dem Hauptsatz',
            'aus der Rolle im Relativsatz',
            'vom Genus des Nomens'
          ], correctIndex: 1, explanation: 'Das ist der wichtigste Punkt.' },
        { question: 'Welcher Satz mit „sehen“ ist richtig?', options: [
            'Der Mann, der ich gesehen habe, ist mein Nachbar.',
            'Der Mann, den ich gesehen habe, ist mein Nachbar.',
            'Der Mann, dem ich gesehen habe, ist mein Nachbar.'
          ], correctIndex: 1, explanation: 'Ich habe IHN gesehen — Akkusativ.' },
        { question: 'Welcher Satz mit „helfen“ ist richtig?', options: [
            'Die Frau, die ich geholfen habe, ist nett.',
            'Die Frau, der ich geholfen habe, ist nett.',
            'Die Frau, den ich geholfen habe, ist nett.'
          ], correctIndex: 1, explanation: '„helfen“ steht mit dem Dativ.' },
        { question: 'Welcher Satz mit „kennen“ im Plural ist richtig?', options: [
            'Die Kollegen, denen ich kenne, sind nett.',
            'Die Kollegen, die ich kenne, sind nett.',
            'Die Kollegen, dem ich kenne, sind nett.'
          ], correctIndex: 1, explanation: '„kennen“ verlangt den Akkusativ.' },
        { question: 'Wo steht die Präposition im Relativsatz?', options: [
            'vor dem Relativpronomen',
            'nach dem Relativpronomen',
            'am Satzende'
          ], correctIndex: 0, explanation: 'die Wohnung, in der wir wohnen.' },
        { question: 'Welcher Satz mit „in“ ist richtig?', options: [
            'Die Wohnung, die wir wohnen, ist ruhig.',
            'Die Wohnung, in der wir wohnen, ist ruhig.',
            'Die Wohnung, in die wir wohnen, ist ruhig.'
          ], correctIndex: 1, explanation: '„in“ mit Ortsangabe verlangt den Dativ.' },
        { question: 'Welcher Satz mit „mit“ im Plural ist richtig?', options: [
            'Die Leute, mit die ich arbeite, sind nett.',
            'Die Leute, mit denen ich arbeite, sind nett.',
            'Die Leute, mit dem ich arbeite, sind nett.'
          ], correctIndex: 1, explanation: '„mit“ plus Dativ Plural → denen.' },
        { question: 'Wo steht das Verb im Relativsatz?', options: ['auf Position 2', 'am Ende', 'direkt nach dem Komma'], correctIndex: 1, explanation: 'Ein Relativsatz ist ein Nebensatz.' },
        { question: 'Welche Form ist im Nominativ maskulin?', options: ['den', 'der', 'dem'], correctIndex: 1, explanation: 'der Arzt, der mir geholfen hat.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Ich kenne den Mann, den dort wohnt.',
            'Ich kenne den Mann, der dort wohnt.',
            'Ich kenne den Mann, dem dort wohnt.'
          ], correctIndex: 1, explanation: 'Im Relativsatz ist der Mann das Subjekt.' },
        { question: 'Was kannst du bei einem Ort auch benutzen?', options: ['wo', 'wann', 'wie'], correctIndex: 0, explanation: 'die Stadt, wo ich wohne.' },
        { question: 'Welcher Satz mit „gehören“ ist richtig?', options: [
            'Die Nachbarin, die die Wohnung gehört, ist nett.',
            'Die Nachbarin, der die Wohnung gehört, ist nett.',
            'Die Nachbarin, den die Wohnung gehört, ist nett.'
          ], correctIndex: 1, explanation: '„gehören“ steht mit dem Dativ.' },
        { question: 'Welche Form ist im Akkusativ Plural?', options: ['denen', 'die', 'dem'], correctIndex: 1, explanation: 'die Dokumente, die ich brauche.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Das Formular war lang. Du hast es ausgefüllt. (als Relativsatz)', correctAnswer: 'Das Formular, das ich ausgefüllt habe, war lang.', explanation: 'Akkusativ neutral → das.' },
        { prompt: 'Bau den Relativsatz: Das ist der Arzt. Er hat mir geholfen.', correctAnswer: 'Das ist der Arzt, der mir geholfen hat.', explanation: 'Nominativ maskulin → der.' },
        { prompt: 'Bau den Relativsatz: Das ist der Arzt. Ich habe ihn gesehen.', correctAnswer: 'Das ist der Arzt, den ich gesehen habe.', explanation: 'Akkusativ maskulin → den.' },
        { prompt: 'Bau den Relativsatz: Das ist die Kollegin. Ich habe ihr geholfen.', correctAnswer: 'Das ist die Kollegin, der ich geholfen habe.', explanation: '„helfen“ plus Dativ feminin.' },
        { prompt: 'Bau den Relativsatz: Das sind die Kollegen. Ich habe ihnen geholfen.', correctAnswer: 'Das sind die Kollegen, denen ich geholfen habe.', explanation: 'Dativ Plural → denen.' },
        { prompt: 'Bau den Relativsatz: Die Wohnung ist ruhig. Wir wohnen darin.', correctAnswer: 'Die Wohnung, in der wir wohnen, ist ruhig.', explanation: 'Die Präposition steht vorn.' },
        { prompt: 'Bau den Relativsatz: Das ist der Vertrag. Ich bin damit nicht einverstanden.', correctAnswer: 'Das ist der Vertrag, mit dem ich nicht einverstanden bin.', explanation: '„mit“ verlangt den Dativ.' },
        { prompt: 'Bau den Relativsatz: Die Dokumente sind im Amt. Ich brauche sie.', correctAnswer: 'Die Dokumente, die ich brauche, sind im Amt.', explanation: 'Akkusativ Plural → die.' },
        { prompt: 'Bau den Relativsatz: Das Zimmer ist klein. Ich habe es gemietet.', correctAnswer: 'Das Zimmer, das ich gemietet habe, ist klein.', explanation: 'Akkusativ neutral → das.' }
      ]
    },
    reviewCards: [
      { front: 'Relativpronomen im Dativ Plural', back: 'denen' },
      { front: 'Relativpronomen maskulin, Akkusativ', back: 'den' },
      { front: 'Genus und Numerus', back: 'Kommen vom Nomen vor dem Komma.' },
      { front: 'Der Fall', back: 'Kommt aus der Rolle im Relativsatz.' },
      { front: 'Nominativ', back: 'der, die, das, die' },
      { front: 'Akkusativ', back: 'den, die, das, die' },
      { front: 'Dativ', back: 'dem, der, dem, denen' },
      { front: 'Der Test', back: 'Setz ein Personalpronomen ein: ihn → den, ihm → dem.' },
      { front: 'Dativverben', back: 'helfen, danken, gefallen, gehören, antworten' },
      { front: 'Mit Präposition', back: 'die Wohnung, in der wir wohnen' },
      { front: 'Bei einem Ort', back: 'die Stadt, wo ich wohne' },
      { front: 'Das Verb', back: 'Steht im Relativsatz immer am Ende.' }
    ],
    relatedTopics: ['b1-relative-clauses-core', 'b1-relative-dative-plural', 'b1-pronoun-reference-clarity', 'b1-participles-as-adjectives']
  }),
  createB1Topic({
    id: 'b1-indefinite-quantifier-pronouns',
    category: 'Pronouns',
    title: 'Indefinitpronomen und Mengenwörter',
    shortDescription: 'manche, einige, mehrere, viele, wenige, jemand, niemand, etwas und nichts.',
    whyItMatters: 'Mit diesen Wörtern sprichst du allgemein — du musst nicht jede Person und jede Sache nennen.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['a2-indefinite-pronouns'],
    tags: ['pronouns', 'quantity', 'general statements', 'Mengenwörter'],
    lesson: {
      overview: 'Auf B1 brauchst du genauere Wörter für unbestimmte Mengen: einige Leute, mehrere Dokumente, wenige Möglichkeiten.',
      coreRule: 'Diese Wörter stehen für unbekannte oder allgemeine Personen und Sachen. Viele können auch vor einem Nomen stehen.',
      detailedExplanation: [
        'Manchmal willst du nicht sagen, wer oder wie viele genau. Dafür gibt es diese Wörter.',
        'Sortiere sie nach der Menge — von wenig nach viel.',
        '„wenige“ = eine kleine Menge. „einige“ = ein paar. „mehrere“ = mehr als zwei.',
        '„manche“ = bestimmte Leute oder Dinge, aber nicht alle. „viele“ = eine große Menge.',
        'Am Ende steht „alle“: Alle Kollegen kommen. Am Anfang steht „keine“.',
        '„manche“ ist besonders nützlich für Meinungen: Manche Leute finden das gut.',
        '„jemand“ und „niemand“ stehen für PERSONEN. „etwas“ und „nichts“ stehen für SACHEN.',
        'Diese vier stehen immer mit dem Verb im Singular: Jemand hat angerufen.',
        'Sie können ein Nomen ersetzen oder davor stehen: Viele kommen später. / Viele Kollegen kommen später.',
        'Steht ein Mengenwort allein als Subjekt, ist das Verb im Plural: Viele kommen später.',
        'Bei „niemand“ und „nichts“ darfst du KEIN zusätzliches „nicht“ benutzen.',
        'Ein Deutschkurs-Klassiker: „Niemand hat nicht angerufen“ ist falsch.',
        'Nach „etwas“ und „nichts“ bekommt ein Adjektiv die Endung -es und wird großgeschrieben.',
        'Beispiele: etwas Neues, nichts Wichtiges, etwas Schönes.',
        '„jemand“ und „niemand“ können auch einen Fall zeigen: jemanden (Akkusativ), jemandem (Dativ).',
        'Im gesprochenen Deutsch lässt man diese Endungen aber oft weg.',
        '„man“ ist auch nützlich: Man muss das Formular ausfüllen. Es meint „die Leute allgemein“.',
        'Achtung: „man“ mit einem n ist das Pronomen. „Mann“ mit zwei n ist eine Person.',
        'Nach „viele“, „einige“ und „mehrere“ bekommt ein Adjektiv die Endung -en oder -e.',
        'Für die Prüfung reicht: Nutze diese Wörter, wenn du allgemein sprichst.'
      ],
      structurePatterns: [
        'Manche/Einige/Mehrere/Viele/Wenige + Nomen im Plural',
        'Jemand/Niemand + Verb im Singular',
        'Etwas/Nichts + Adjektiv mit -es',
        'Viele/Wenige als Subjekt + Verb im Plural',
        'man + Verb im Singular (allgemein)',
        'jemanden (Akkusativ) / jemandem (Dativ)',
        'Mengenreihe: keine — wenige — einige — mehrere — viele — alle',
        'etwas Neues, nichts Wichtiges (großgeschrieben)'
      ],
      memoryTips: [
        '„jemand“ und „niemand“ sind Personen-Wörter.',
        '„etwas“ und „nichts“ sind Sachen-Wörter.',
        '„mehrere“ ist mehr als „einige“, aber weniger genau als „viele“.',
        'Denk an eine Skala: wenige — einige — mehrere — viele.',
        'Personen-Wörter stehen immer im Singular: Jemand hat angerufen.',
        'Nach etwas und nichts: großes E — etwas Neues.'
      ],
      commonMistakes: [
        { mistake: '„Niemand hat nicht angerufen“ sagen.', whyWrong: '„niemand“ ist schon verneint.', correctForm: 'Niemand hat angerufen.' },
        { mistake: '„Viele kommt später“ sagen.', whyWrong: '„viele“ ist Plural — das Verb auch.', correctForm: 'Viele kommen später.' },
        { mistake: '„Jemand haben gefragt“ sagen.', whyWrong: '„jemand“ steht mit dem Verb im Singular.', correctForm: 'Jemand hat gefragt.' },
        { mistake: '„Ich habe nichts wichtiges gehört“ schreiben.', whyWrong: 'Nach „nichts“ wird das Adjektiv großgeschrieben.', correctForm: 'Ich habe nichts Wichtiges gehört.' },
        { mistake: '„etwas neu“ sagen.', whyWrong: 'Nach „etwas“ braucht das Adjektiv die Endung -es.', correctForm: 'etwas Neues' },
        { mistake: '„Man Mann muss warten“ schreiben.', whyWrong: '„man“ ist ein Pronomen und wird mit einem n geschrieben.', correctForm: 'Man muss warten.' },
        { mistake: '„Ich habe jemand gesehen“ im formellen Text schreiben.', whyWrong: 'Im Akkusativ heißt es „jemanden“.', correctForm: 'Ich habe jemanden gesehen.' }
      ],
      examples: [
        { german: 'Einige Kollegen arbeiten heute im Homeoffice.', english: '„einige“ = ein paar.', breakdown: 'einige + Nomen im Plural.' },
        { german: 'Mehrere Dokumente fehlen noch.', english: '„mehrere“ = mehr als zwei.', breakdown: 'mehrere + Nomen im Plural.' },
        { german: 'Viele finden die neue Regel praktisch.', english: 'Hier steht „viele“ allein — ohne Nomen.', breakdown: 'viele als Pronomen, Verb im Plural.' },
        { german: 'Wenige Bewerber haben Erfahrung in diesem Bereich.', english: '„wenige“ = nur ein paar.', breakdown: 'wenige + Nomen im Plural.' },
        { german: 'Hat jemand beim Bürgeramt angerufen?', english: '„jemand“ steht mit dem Verb im Singular.', breakdown: 'jemand + hat.' },
        { german: 'Niemand konnte mir genau erklären, was passiert ist.', english: '„niemand“ verneint den Satz schon allein.', breakdown: 'kein zusätzliches „nicht“.' },
        { german: 'Manche Leute finden die neuen Regeln zu streng.', english: '„manche“ heißt: einige, aber nicht alle.', breakdown: 'manche + Nomen im Plural.' },
        { german: 'Ich habe heute etwas Neues gelernt.', english: 'Nach „etwas“ steht das Adjektiv groß und mit -es.', breakdown: 'etwas + Adjektiv auf -es.' },
        { german: 'Im Brief stand nichts Wichtiges.', english: 'Auch nach „nichts“ wird großgeschrieben.', breakdown: 'nichts + Adjektiv auf -es.' },
        { german: 'Man muss das Formular online ausfüllen.', english: '„man“ meint die Leute allgemein.', breakdown: 'man + Verb im Singular.' },
        { german: 'Ich habe jemanden im Wartezimmer gesehen.', english: 'Im Akkusativ heißt es „jemanden“.', breakdown: 'jemand im Akkusativ.' },
        { german: 'Ich habe niemandem davon erzählt.', english: 'Im Dativ heißt es „niemandem“.', breakdown: 'niemand im Dativ.' },
        { german: 'Alle Kollegen haben die E-Mail bekommen.', english: '„alle“ steht am Ende der Mengenskala.', breakdown: 'alle + Nomen im Plural.' },
        { german: 'Nur wenige haben bis heute geantwortet.', english: '„wenige“ steht hier allein als Subjekt.', breakdown: 'wenige als Pronomen.' },
        { german: 'Es gibt mehrere Möglichkeiten für die Anmeldung.', english: 'Typischer Satz aus einer Beratung.', breakdown: 'mehrere + Nomen im Plural.' },
        { german: 'Hast du etwas von der Hausverwaltung gehört?', english: '„etwas“ steht hier ohne Adjektiv.', breakdown: 'etwas als Pronomen.' },
        { german: 'Ich habe leider nichts verstanden.', english: '„nichts“ verneint den Satz allein.', breakdown: 'kein zusätzliches „nicht“.' },
        { german: 'Viele Bewerber warten noch auf eine Antwort.', english: '„viele“ vor einem Nomen im Plural.', breakdown: 'viele + Nomen.' }
      ],
      comparisons: [
        { concept: '„jemand“ oder „etwas“?', explanation: '„jemand“ steht für eine Person, „etwas“ für eine Sache.' },
        { concept: '„einige“ oder „mehrere“?', explanation: '„einige“ ist ein paar. „mehrere“ betont: mehr als zwei.' },
        { concept: '„manche“ oder „viele“?', explanation: '„manche“ heißt: einige, aber nicht alle. „viele“ ist eine große Menge.' },
        { concept: '„niemand“ oder „nicht“?', explanation: '„niemand“ verneint schon. Ein zusätzliches „nicht“ ist falsch.' },
        { concept: '„man“ oder „Mann“?', explanation: '„man“ ist ein Pronomen für die Leute allgemein. „Mann“ ist eine Person.' }
      ],
      quickSummary: [
        'manche/einige/mehrere/viele/wenige nennen eine Menge.',
        'Die Skala: keine — wenige — einige — mehrere — viele — alle.',
        'jemand und niemand stehen für Personen.',
        'etwas und nichts stehen für Sachen.',
        'Diese vier stehen mit dem Verb im Singular.',
        'Bei niemand und nichts kommt kein zweites „nicht“ dazu.',
        'Nach etwas und nichts: Adjektiv groß und mit -es.',
        '„man“ meint die Leute allgemein.',
        'jemanden ist Akkusativ, jemandem ist Dativ.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Niemand hat nicht geholfen.“', answer: 'Niemand hat geholfen.', explanation: '„niemand“ ist schon verneint.' },
        { question: 'Welches Wort steht für eine Person?', answer: 'jemand', explanation: '„etwas“ steht für eine Sache.' },
        { question: 'Was bedeutet „mehrere“?', answer: 'Mehr als zwei.', explanation: 'Mehrere Dokumente fehlen.' },
        { question: 'Wie lautet die Mengenskala?', answer: 'wenige, einige, mehrere, viele, alle', explanation: 'Von wenig nach viel.' },
        { question: 'Welche Verbform passt zu „jemand“?', answer: 'Der Singular.', explanation: 'Jemand hat angerufen.' },
        { question: 'Welche Verbform passt zu „viele“ als Subjekt?', answer: 'Der Plural.', explanation: 'Viele kommen später.' },
        { question: 'Wie schreibst du das Adjektiv nach „etwas“?', answer: 'Groß und mit -es.', explanation: 'etwas Neues.' },
        { question: 'Korrigiere: „nichts wichtiges“', answer: 'nichts Wichtiges', explanation: 'Nach „nichts“ wird großgeschrieben.' },
        { question: 'Was bedeutet „man“?', answer: 'Die Leute allgemein.', explanation: 'Man muss das Formular ausfüllen.' },
        { question: 'Wie heißt „jemand“ im Akkusativ?', answer: 'jemanden', explanation: 'Ich habe jemanden gesehen.' },
        { question: 'Wie heißt „niemand“ im Dativ?', answer: 'niemandem', explanation: 'Ich habe niemandem erzählt.' },
        { question: 'Was bedeutet „manche“?', answer: 'Einige, aber nicht alle.', explanation: 'Manche Leute finden das gut.' }
      ],
      fillInTheBlank: [
        { sentence: '___ Dokumente fehlen noch. (mehr als zwei)', answer: 'Mehrere', explanation: '„mehrere“ heißt: mehr als zwei.' },
        { sentence: 'Hat ___ beim Bürgeramt angerufen? (eine Person)', answer: 'jemand', explanation: '„jemand“ steht für eine Person.' },
        { sentence: '___ konnte mir das erklären. (keine Person)', answer: 'Niemand', explanation: 'Kein zusätzliches „nicht“.' },
        { sentence: 'Ich habe heute etwas ___ gelernt. (neu)', answer: 'Neues', explanation: 'Groß und mit -es.' },
        { sentence: 'Im Brief stand nichts ___. (wichtig)', answer: 'Wichtiges', explanation: 'Auch nach „nichts“ großgeschrieben.' },
        { sentence: '___ muss das Formular online ausfüllen. (die Leute allgemein)', answer: 'Man', explanation: '„man“ mit einem n.' },
        { sentence: 'Ich habe ___ im Wartezimmer gesehen. (jemand, Akkusativ)', answer: 'jemanden', explanation: 'Im Akkusativ mit -en.' },
        { sentence: 'Ich habe ___ davon erzählt. (niemand, Dativ)', answer: 'niemandem', explanation: 'Im Dativ mit -em.' },
        { sentence: '___ Leute finden die neuen Regeln zu streng. (einige, nicht alle)', answer: 'Manche', explanation: '„manche“ heißt: nicht alle.' },
        { sentence: 'Nur ___ haben bis heute geantwortet. (kleine Menge)', answer: 'wenige', explanation: '„wenige“ steht hier allein.' },
        { sentence: '___ Kollegen haben die E-Mail bekommen. (100 Prozent)', answer: 'Alle', explanation: '„alle“ steht am Ende der Skala.' },
        { sentence: 'Viele ___ die neue Regel praktisch. (finden)', answer: 'finden', explanation: '„viele“ ist Plural.' },
        { sentence: 'Jemand ___ gestern angerufen. (haben)', answer: 'hat', explanation: '„jemand“ steht im Singular.' },
        { sentence: 'Es gibt ___ Möglichkeiten für die Anmeldung. (mehr als zwei)', answer: 'mehrere', explanation: 'mehrere plus Nomen im Plural.' }
      ],
      multipleChoice: [
        { question: 'Welches Wort steht für eine Person?', options: ['etwas', 'jemand', 'nichts'], correctIndex: 1, explanation: '„jemand“ steht für eine Person.' },
        { question: 'Was bedeutet „mehrere“?', options: ['genau zwei', 'mehr als zwei', 'sehr viele'], correctIndex: 1, explanation: 'Mehr als zwei, aber nicht viele.' },
        { question: 'Welcher Satz mit „niemand“ ist richtig?', options: ['Niemand hat nicht angerufen.', 'Niemand hat angerufen.', 'Nicht niemand hat angerufen.'], correctIndex: 1, explanation: '„niemand“ ist schon verneint.' },
        { question: 'Welche Verbform passt zu „jemand“?', options: ['haben', 'hat', 'habt'], correctIndex: 1, explanation: 'Jemand hat angerufen.' },
        { question: 'Welcher Satz mit „viele“ ist richtig?', options: ['Viele kommt später.', 'Viele kommen später.', 'Viele kommst später.'], correctIndex: 1, explanation: '„viele“ ist Plural.' },
        { question: 'Wie schreibst du das Adjektiv nach „etwas“?', options: ['etwas neu', 'etwas Neues', 'etwas neue'], correctIndex: 1, explanation: 'Groß und mit -es.' },
        { question: 'Welche Schreibweise ist richtig?', options: ['nichts wichtiges', 'nichts Wichtiges', 'nichts wichtige'], correctIndex: 1, explanation: 'Nach „nichts“ wird großgeschrieben.' },
        { question: 'Was bedeutet „man“?', options: [
            'ein bestimmter Mann',
            'die Leute allgemein',
            'meine Person'
          ], correctIndex: 1, explanation: 'Man muss das Formular ausfüllen.' },
        { question: 'Wie heißt „jemand“ im Akkusativ?', options: ['jemand', 'jemanden', 'jemandem'], correctIndex: 1, explanation: 'Ich habe jemanden gesehen.' },
        { question: 'Wie heißt „niemand“ im Dativ?', options: ['niemanden', 'niemandem', 'niemand'], correctIndex: 1, explanation: 'Ich habe niemandem erzählt.' },
        { question: 'Was bedeutet „manche“?', options: ['alle', 'einige, aber nicht alle', 'keine'], correctIndex: 1, explanation: 'Manche Leute finden das gut.' },
        { question: 'Welche Reihenfolge ist von wenig nach viel richtig?', options: [
            'viele — mehrere — einige — wenige',
            'wenige — einige — mehrere — viele',
            'einige — wenige — viele — mehrere'
          ], correctIndex: 1, explanation: 'Das ist die Mengenskala.' },
        { question: 'Welches Wort steht für eine Sache?', options: ['jemand', 'etwas', 'niemand'], correctIndex: 1, explanation: '„etwas“ steht für eine Sache.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Ich habe leider nichts nicht verstanden.',
            'Ich habe leider nichts verstanden.',
            'Ich habe leider nicht nichts verstanden.'
          ], correctIndex: 1, explanation: '„nichts“ verneint allein.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ein paar Kollegen kommen später. (mit „einige“)', correctAnswer: 'Einige Kollegen kommen später.', explanation: '„einige“ + Nomen im Plural.' },
        { prompt: 'Sag: Mehr als zwei Dokumente fehlen. (mit „mehrere“)', correctAnswer: 'Mehrere Dokumente fehlen noch.', explanation: '„mehrere“ heißt: mehr als zwei.' },
        { prompt: 'Sag: Keine Person hat angerufen. (mit „niemand“)', correctAnswer: 'Niemand hat angerufen.', explanation: 'Kein zusätzliches „nicht“.' },
        { prompt: 'Frag: Hat eine Person beim Amt angerufen? (mit „jemand“)', correctAnswer: 'Hat jemand beim Amt angerufen?', explanation: '„jemand“ steht im Singular.' },
        { prompt: 'Sag: Du hast heute eine neue Sache gelernt. (mit „etwas“)', correctAnswer: 'Ich habe heute etwas Neues gelernt.', explanation: 'Groß und mit -es.' },
        { prompt: 'Sag: Im Brief stand keine wichtige Information. (mit „nichts“)', correctAnswer: 'Im Brief stand nichts Wichtiges.', explanation: 'Nach „nichts“ großgeschrieben.' },
        { prompt: 'Sag allgemein: Das Formular muss online ausgefüllt werden. (mit „man“)', correctAnswer: 'Man muss das Formular online ausfüllen.', explanation: '„man“ meint die Leute allgemein.' },
        { prompt: 'Sag: Einige Leute, aber nicht alle, finden die Regeln streng. (mit „manche“)', correctAnswer: 'Manche Leute finden die Regeln streng.', explanation: '„manche“ heißt: nicht alle.' },
        { prompt: 'Sag: Nur eine kleine Menge hat geantwortet. (mit „wenige“)', correctAnswer: 'Nur wenige haben geantwortet.', explanation: '„wenige“ steht hier allein.' }
      ]
    },
    reviewCards: [
      { front: 'mehr als zwei Dokumente', back: 'mehrere Dokumente' },
      { front: 'Keine Person hat angerufen.', back: 'Niemand hat angerufen.' },
      { front: 'Die Mengenskala', back: 'keine — wenige — einige — mehrere — viele — alle' },
      { front: 'Personen-Wörter', back: 'jemand, niemand — immer Verb im Singular' },
      { front: 'Sachen-Wörter', back: 'etwas, nichts' },
      { front: 'Nach etwas und nichts', back: 'Adjektiv groß und mit -es: etwas Neues' },
      { front: '„man“', back: 'Die Leute allgemein: Man muss warten.' },
      { front: 'jemand im Akkusativ', back: 'jemanden — Ich habe jemanden gesehen.' },
      { front: 'niemand im Dativ', back: 'niemandem — Ich habe niemandem erzählt.' },
      { front: '„manche“', back: 'Einige, aber nicht alle.' },
      { front: 'Verb nach „viele“', back: 'Plural: Viele kommen später.' },
      { front: 'Häufiger Fehler', back: 'Kein zweites „nicht“ nach niemand und nichts.' }
    ],
    relatedTopics: ['b1-pronoun-reference-clarity', 'b1-irgend-derselbe-einander', 'b1-relative-pronouns-overview']
  }),
  createB1Topic({
    id: 'b1-irgend-derselbe-einander',
    category: 'Pronouns',
    title: 'irgend-, derselbe und einander',
    shortDescription: 'irgendjemand, irgendetwas, irgendwo, derselbe/dieselbe/dasselbe und einander.',
    whyItMatters: 'Damit sprichst du über unbekannte Personen, über genau dieselbe Sache und über gegenseitige Handlungen.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-indefinite-quantifier-pronouns'],
    tags: ['pronouns', 'precision', 'spoken German', 'irgend-'],
    lesson: {
      overview: 'Diese Wörter sind klein, aber sehr nützlich. Sie helfen dir, wenn du etwas nicht genau weißt.',
      coreRule: '„irgend-“ heißt: Ich weiß es nicht genau. „derselbe“ heißt: genau der gleiche. „einander“ heißt: gegenseitig.',
      detailedExplanation: [
        'Hier lernst du drei kleine Gruppen. Alle drei hörst du im Alltag sehr oft.',
        'Gruppe 1: die Wörter mit „irgend-“. Sie zeigen: Das Detail ist offen.',
        '„irgendjemand“ = eine Person, aber du weißt nicht, wer.',
        '„irgendetwas“ = eine Sache, aber du weißt nicht, was.',
        '„irgendwo“ = ein Ort, aber du weißt nicht, wo.',
        'Es gibt noch mehr: irgendwann (Zeit), irgendwie (Art) und irgendwelche (vor einem Nomen).',
        'Du bildest sie einfach: „irgend“ plus Fragewort oder plus jemand/etwas.',
        'Im Gespräch kürzt man oft ab: „irgendwer“ statt „irgendjemand“.',
        'Diese Wörter stehen mit dem Verb im Singular: Irgendjemand hat angerufen.',
        'Gruppe 2: „derselbe/dieselbe/dasselbe“ = genau die gleiche Person oder Sache — nicht nur eine ähnliche.',
        'Achte auf die Schreibweise: Es ist EIN Wort, nicht zwei.',
        'Der erste Teil ist der Artikel und ändert sich: denselben, demselben, derselben.',
        'Der zweite Teil bekommt die schwache Adjektivendung: -e oder -en.',
        'Der Unterschied zu „der gleiche“: derselbe ist identisch, der gleiche ist nur genauso.',
        'Wir haben dasselbe Auto = ein Auto für uns beide. Wir haben das gleiche Auto = zwei gleiche Autos.',
        'Im Alltag nehmen viele Leute beides. In der Prüfung ist der Unterschied aber gut zu wissen.',
        'Gruppe 3: „einander“ heißt „gegenseitig“: Wir helfen einander.',
        'Du brauchst dafür mindestens zwei Personen. Ein „uns“ oder „sich“ kommt nicht dazu.',
        'Mit einer Präposition wird es ein Wort: miteinander, füreinander, voneinander, aneinander.',
        'Beispiel: Wir sprechen miteinander. Sie lernen voneinander.',
        'Im Alltag sagt man oft „uns“ statt „einander“. Beides ist richtig: Wir helfen uns.'
      ],
      structurePatterns: [
        'irgendjemand/irgendetwas/irgendwo + Verb',
        'derselbe/dieselbe/dasselbe + Nomen',
        'Subjekt im Plural + Verb + einander',
        'Auch üblich: miteinander, füreinander, aneinander',
        'irgend + Fragewort: irgendwann, irgendwie, irgendwo',
        'Akkusativ: denselben, dieselbe, dasselbe',
        'Dativ: demselben, derselben, denselben',
        'Präposition + einander wird ein Wort: voneinander'
      ],
      memoryTips: [
        '„irgend-“ heißt: Das Detail ist offen.',
        '„derselbe“ heißt: identisch — nicht nur ähnlich.',
        '„einander“ braucht mindestens zwei Personen.',
        'derselbe ist ein Wort: Artikel plus selb plus Endung.',
        'irgend plus Fragewort — so baust du fast alle diese Wörter.',
        'einander plus Präposition wird auch ein Wort: miteinander.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe die selbe Formular“ sagen.', whyWrong: '„Formular“ ist neutral, und das Wort wird zusammengeschrieben.', correctForm: 'Ich habe dasselbe Formular.' },
        { mistake: '„Wir treffen einander uns“ sagen.', whyWrong: 'Du brauchst nicht beides — „einander“ oder ein Reflexivpronomen.', correctForm: 'Wir treffen einander.' },
        { mistake: '„Irgendjemand haben angerufen“ sagen.', whyWrong: '„irgendjemand“ steht mit dem Verb im Singular.', correctForm: 'Irgendjemand hat angerufen.' },
        { mistake: '„Wir haben denselbe Kurs besucht“ sagen.', whyWrong: 'Im Akkusativ maskulin heißt es „denselben“.', correctForm: 'Wir haben denselben Kurs besucht.' },
        { mistake: '„mit einander“ getrennt schreiben.', whyWrong: 'Mit einer Präposition wird es ein Wort.', correctForm: 'miteinander' },
        { mistake: '„irgend jemand“ getrennt schreiben.', whyWrong: 'Auch das ist ein Wort.', correctForm: 'irgendjemand' },
        { mistake: '„Ich wohne in derselben Straße wie er, aber in der gleichen Wohnung“ verwechseln.', whyWrong: 'derselbe ist identisch, der gleiche ist nur genauso.', correctForm: 'dieselbe Straße, aber eine gleiche Wohnung' }
      ],
      examples: [
        { german: 'Hat irgendjemand meine Tasche gesehen?', english: 'Ich weiß nicht, wer.', breakdown: 'unbekannte Person; Verb im Singular.' },
        { german: 'Ich muss irgendetwas falsch verstanden haben.', english: 'Ich weiß nicht, was.', breakdown: 'unbekannte Sache.' },
        { german: 'Der Schlüssel muss irgendwo im Büro sein.', english: 'Ich weiß nicht, wo genau.', breakdown: 'unbekannter Ort.' },
        { german: 'Wir haben denselben Kurs besucht.', english: 'Genau derselbe Kurs — nicht nur ein ähnlicher.', breakdown: 'maskulin Akkusativ → denselben.' },
        { german: 'Sie hat dieselbe Frage gestellt.', english: 'Genau die gleiche Frage.', breakdown: 'feminin Akkusativ → dieselbe.' },
        { german: 'Die Nachbarn helfen einander oft.', english: 'Sie helfen sich gegenseitig.', breakdown: 'einander = gegenseitig.' },
        { german: 'Wir sollten uns irgendwann mal treffen.', english: '„irgendwann“ lässt die Zeit offen.', breakdown: 'irgend + wann.' },
        { german: 'Das schaffen wir schon irgendwie.', english: '„irgendwie“ lässt die Art offen.', breakdown: 'irgend + wie.' },
        { german: 'Haben Sie irgendwelche Fragen?', english: 'Vor einem Nomen im Plural steht „irgendwelche“.', breakdown: 'irgendwelche + Nomen.' },
        { german: 'Ich wohne in derselben Straße wie meine Schwester.', english: 'Dativ feminin → derselben.', breakdown: 'in + Dativ.' },
        { german: 'Ich habe dasselbe Problem wie du.', english: 'Neutrum im Akkusativ → dasselbe.', breakdown: 'dasselbe + Nomen.' },
        { german: 'Wir haben das gleiche Handy, aber jeder hat eins.', english: '„das gleiche“ heißt: genauso, aber nicht identisch.', breakdown: 'der gleiche statt derselbe.' },
        { german: 'Die Kollegen sprechen selten miteinander.', english: 'Präposition plus einander wird ein Wort.', breakdown: 'mit + einander.' },
        { german: 'Wir können viel voneinander lernen.', english: 'Auch „voneinander“ ist ein Wort.', breakdown: 'von + einander.' },
        { german: 'Sie sind seit Jahren füreinander da.', english: 'Ein schöner Ausdruck für Freundschaft.', breakdown: 'für + einander.' },
        { german: 'Irgendwer muss das Formular unterschreiben.', english: 'Im Gespräch sagt man oft „irgendwer“.', breakdown: 'kurze Form von irgendjemand.' },
        { german: 'Ich habe den Termin mit demselben Arzt.', english: 'Dativ maskulin → demselben.', breakdown: 'mit + Dativ.' },
        { german: 'Wir helfen uns gegenseitig bei den Hausaufgaben.', english: '„uns“ ist die einfachere Variante von „einander“.', breakdown: 'Reflexivpronomen statt einander.' }
      ],
      comparisons: [
        { concept: '„derselbe“ oder „der gleiche“?', explanation: 'derselbe ist identisch — ein Ding für beide. der gleiche ist genauso, aber ein zweites Ding.' },
        { concept: '„einander“ oder „uns“?', explanation: 'Beides ist richtig: Wir helfen einander. / Wir helfen uns. „einander“ klingt etwas formeller.' },
        { concept: '„irgendjemand“ oder „jemand“?', explanation: '„jemand“ ist neutral. „irgendjemand“ betont: Ich weiß wirklich nicht, wer.' },
        { concept: '„irgendetwas“ oder „etwas“?', explanation: 'Auch hier betont „irgend-“, dass das Detail völlig offen ist.' },
        { concept: 'Zusammen oder getrennt?', explanation: 'irgendjemand und miteinander sind ein Wort. Zwei Wörter sind falsch.' }
      ],
      quickSummary: [
        '„irgend-“ zeigt: Ich weiß es nicht genau.',
        'Du baust es mit „irgend“ plus Fragewort.',
        'Diese Wörter stehen mit dem Verb im Singular.',
        '„derselbe/dieselbe/dasselbe“ = genau der/die/das gleiche.',
        'Es ist ein Wort, und beide Teile ändern sich.',
        'derselbe ist identisch, der gleiche ist nur genauso.',
        '„einander“ = gegenseitig.',
        'Mit Präposition wird es ein Wort: miteinander, voneinander.',
        'Alle folgen weiter den Regeln für Genus und Fall.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „irgendjemand“?', answer: 'eine Person, aber man weiß nicht, wer', explanation: 'Es steht für eine unbekannte Person.' },
        { question: 'Wie baust du Wörter mit „irgend-“?', answer: 'irgend plus Fragewort.', explanation: 'irgendwann, irgendwie, irgendwo.' },
        { question: 'Welche Verbform passt zu „irgendjemand“?', answer: 'Der Singular.', explanation: 'Irgendjemand hat angerufen.' },
        { question: 'Was bedeutet „derselbe“?', answer: 'Genau der gleiche — identisch.', explanation: 'Nicht nur ähnlich.' },
        { question: 'Schreibt man „derselbe“ zusammen?', answer: 'Ja, ein Wort.', explanation: '„der selbe“ ist falsch.' },
        { question: 'Wie heißt „derselbe“ im Akkusativ?', answer: 'denselben', explanation: 'Wir haben denselben Kurs besucht.' },
        { question: 'Wie heißt „derselbe“ im Dativ?', answer: 'demselben', explanation: 'mit demselben Arzt.' },
        { question: 'Was bedeutet „einander“?', answer: 'gegenseitig', explanation: 'Wir helfen einander.' },
        { question: 'Wie viele Personen braucht „einander“?', answer: 'Mindestens zwei.', explanation: 'Es ist gegenseitig.' },
        { question: 'Wie schreibst du „mit“ plus „einander“?', answer: 'miteinander', explanation: 'Ein Wort, nicht zwei.' },
        { question: 'Was ist der Unterschied zu „der gleiche“?', answer: 'derselbe ist identisch, der gleiche nur genauso.', explanation: 'dasselbe Auto / das gleiche Auto.' },
        { question: 'Was steht vor einem Nomen im Plural?', answer: 'irgendwelche', explanation: 'Haben Sie irgendwelche Fragen?' }
      ],
      fillInTheBlank: [
        { sentence: 'Wir haben ___ Kurs besucht. (genau den gleichen)', answer: 'denselben', explanation: '„Kurs“ ist maskulin im Akkusativ.' },
        { sentence: 'Hat ___ meine Tasche gesehen? (unbekannte Person)', answer: 'irgendjemand', explanation: 'Ich weiß nicht, wer.' },
        { sentence: 'Der Schlüssel muss ___ im Büro sein. (unbekannter Ort)', answer: 'irgendwo', explanation: 'Ich weiß nicht, wo genau.' },
        { sentence: 'Wir sollten uns ___ mal treffen. (unbekannte Zeit)', answer: 'irgendwann', explanation: 'irgend plus wann.' },
        { sentence: 'Das schaffen wir schon ___. (unbekannte Art)', answer: 'irgendwie', explanation: 'irgend plus wie.' },
        { sentence: 'Haben Sie ___ Fragen? (vor einem Nomen im Plural)', answer: 'irgendwelche', explanation: 'Vor einem Nomen steht „irgendwelche“.' },
        { sentence: 'Sie hat ___ Frage gestellt. (genau die gleiche)', answer: 'dieselbe', explanation: 'Feminin im Akkusativ.' },
        { sentence: 'Ich habe ___ Problem wie du. (genau das gleiche)', answer: 'dasselbe', explanation: 'Neutrum im Akkusativ.' },
        { sentence: 'Ich wohne in ___ Straße wie meine Schwester. (Dativ feminin)', answer: 'derselben', explanation: '„in“ plus Dativ.' },
        { sentence: 'Ich habe den Termin mit ___ Arzt. (Dativ maskulin)', answer: 'demselben', explanation: '„mit“ plus Dativ.' },
        { sentence: 'Die Nachbarn helfen ___ oft. (gegenseitig)', answer: 'einander', explanation: 'Sie helfen sich gegenseitig.' },
        { sentence: 'Die Kollegen sprechen selten ___. (mit + einander)', answer: 'miteinander', explanation: 'Ein Wort, nicht zwei.' },
        { sentence: 'Wir können viel ___ lernen. (von + einander)', answer: 'voneinander', explanation: 'Auch das ist ein Wort.' },
        { sentence: 'Irgendjemand ___ das Formular unterschreiben. (müssen)', answer: 'muss', explanation: 'Das Verb steht im Singular.' }
      ],
      multipleChoice: [
        { question: 'Welches Wort heißt „gegenseitig“?', options: ['irgendwo', 'einander', 'dasselbe'], correctIndex: 1, explanation: '„einander“ heißt gegenseitig.' },
        { question: 'Was bedeutet „irgend-“?', options: [
            'Das Detail ist offen.',
            'Es gibt nur eine Möglichkeit.',
            'Etwas ist verneint.'
          ], correctIndex: 0, explanation: 'irgendwo, irgendwann, irgendwie.' },
        { question: 'Welche Verbform passt zu „irgendjemand“?', options: ['haben', 'hat', 'habt'], correctIndex: 1, explanation: 'Irgendjemand hat angerufen.' },
        { question: 'Welche Schreibweise von „dieselbe“ ist richtig?', options: ['die selbe Frage', 'dieselbe Frage', 'die Selbe Frage'], correctIndex: 1, explanation: 'Es ist ein Wort.' },
        { question: 'Welcher Satz im Akkusativ ist richtig?', options: [
            'Wir haben denselbe Kurs besucht.',
            'Wir haben denselben Kurs besucht.',
            'Wir haben demselben Kurs besucht.'
          ], correctIndex: 1, explanation: 'Akkusativ maskulin → denselben.' },
        { question: 'Welcher Satz im Dativ ist richtig?', options: [
            'Ich habe den Termin mit denselben Arzt.',
            'Ich habe den Termin mit demselben Arzt.',
            'Ich habe den Termin mit derselben Arzt.'
          ], correctIndex: 1, explanation: '„mit“ plus Dativ maskulin.' },
        { question: 'Was ist der Unterschied zwischen „dasselbe“ und „das gleiche“?', options: [
            'dasselbe ist identisch, das gleiche ist nur genauso',
            'das gleiche ist identisch, dasselbe ist nur genauso',
            'kein Unterschied'
          ], correctIndex: 0, explanation: 'dasselbe Auto = ein Auto für beide.' },
        { question: 'Welcher Satz mit „einander“ ist richtig?', options: [
            'Wir treffen einander uns.',
            'Wir treffen einander.',
            'Wir uns treffen einander.'
          ], correctIndex: 1, explanation: 'Du brauchst nicht beides.' },
        { question: 'Welche Schreibweise von „miteinander“ ist richtig?', options: ['mit einander', 'miteinander', 'Mit-einander'], correctIndex: 1, explanation: 'Präposition plus einander wird ein Wort.' },
        { question: 'Welches Wort steht vor einem Nomen im Plural?', options: ['irgendjemand', 'irgendwelche', 'irgendwo'], correctIndex: 1, explanation: 'Haben Sie irgendwelche Fragen?' },
        { question: 'Welches Wort lässt die Zeit offen?', options: ['irgendwo', 'irgendwann', 'irgendwie'], correctIndex: 1, explanation: 'irgend plus wann.' },
        { question: 'Welches Wort lässt die Art offen?', options: ['irgendwie', 'irgendwer', 'irgendwas'], correctIndex: 0, explanation: 'Das schaffen wir schon irgendwie.' },
        { question: 'Welche Schreibweise von „irgendjemand“ ist richtig?', options: ['irgend jemand', 'irgendjemand', 'Irgend-jemand'], correctIndex: 1, explanation: 'Auch das ist ein Wort.' },
        { question: 'Welcher Satz sagt: Wir haben zwei gleiche Handys?', options: [
            'Wir haben dasselbe Handy.',
            'Wir haben das gleiche Handy.',
            'Wir haben irgendein Handy.'
          ], correctIndex: 1, explanation: '„das gleiche“ heißt: genauso, aber zwei Stück.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag: Hat eine Person angerufen? Du weißt nicht, wer. (mit „irgendjemand“)', correctAnswer: 'Hat irgendjemand angerufen?', explanation: '„irgendjemand“ steht mit dem Verb im Singular.' },
        { prompt: 'Sag: Der Schlüssel ist im Büro. Du weißt nicht, wo. (mit „irgendwo“)', correctAnswer: 'Der Schlüssel muss irgendwo im Büro sein.', explanation: 'Der Ort bleibt offen.' },
        { prompt: 'Sag: Ihr habt genau den gleichen Kurs besucht. (mit „derselbe“)', correctAnswer: 'Wir haben denselben Kurs besucht.', explanation: 'Akkusativ maskulin → denselben.' },
        { prompt: 'Sag: Du hast genau das gleiche Problem wie ich. (mit „dasselbe“)', correctAnswer: 'Ich habe dasselbe Problem wie du.', explanation: 'Neutrum im Akkusativ.' },
        { prompt: 'Sag: Die Nachbarn helfen sich gegenseitig. (mit „einander“)', correctAnswer: 'Die Nachbarn helfen einander.', explanation: 'einander heißt gegenseitig.' },
        { prompt: 'Sag: Die Kollegen sprechen selten miteinander.', correctAnswer: 'Die Kollegen sprechen selten miteinander.', explanation: 'Ein Wort, nicht zwei.' },
        { prompt: 'Sag: Ihr könnt viel voneinander lernen.', correctAnswer: 'Wir können viel voneinander lernen.', explanation: 'von plus einander.' },
        { prompt: 'Sag: Ihr solltet euch mal treffen. Die Zeit ist offen. (mit „irgendwann“)', correctAnswer: 'Wir sollten uns irgendwann mal treffen.', explanation: 'irgend plus wann.' },
        { prompt: 'Frag höflich: Gibt es Fragen? (mit „irgendwelche“)', correctAnswer: 'Haben Sie irgendwelche Fragen?', explanation: 'Vor einem Nomen im Plural.' }
      ]
    },
    reviewCards: [
      { front: 'An einem Ort — aber wo?', back: 'irgendwo' },
      { front: 'gegenseitig', back: 'einander' },
      { front: 'Wörter mit „irgend-“ bilden', back: 'irgend plus Fragewort: irgendwann, irgendwie' },
      { front: 'Verb nach „irgendjemand“', back: 'Singular: Irgendjemand hat angerufen.' },
      { front: 'derselbe', back: 'Genau der gleiche — identisch. Ein Wort.' },
      { front: 'derselbe im Akkusativ', back: 'denselben Kurs' },
      { front: 'derselbe im Dativ', back: 'mit demselben Arzt' },
      { front: 'derselbe oder der gleiche?', back: 'derselbe = ein Ding. der gleiche = zwei gleiche Dinge.' },
      { front: 'einander mit Präposition', back: 'miteinander, voneinander, füreinander' },
      { front: 'Vor einem Nomen im Plural', back: 'irgendwelche Fragen' },
      { front: 'Einfacher als „einander“', back: 'Wir helfen uns. — auch richtig.' },
      { front: 'Häufiger Fehler', back: '„die selbe“ und „mit einander“ getrennt schreiben.' }
    ],
    relatedTopics: ['b1-indefinite-quantifier-pronouns', 'b1-pronoun-reference-clarity', 'b1-reflexive-verbs-with-prepositions']
  }),
  createB1Topic({
    id: 'b1-pronoun-reference-clarity',
    category: 'Pronouns',
    title: 'Klare Pronomen in langen Sätzen',
    shortDescription: 'Der Leser muss immer wissen, wofür er, sie, es und das stehen.',
    whyItMatters: 'Auf B1 werden Geschichten, E-Mails und Erklärungen unklar, wenn die Pronomen nicht eindeutig sind.',
    difficulty: 'medium',
    estimatedMinutes: 30,
    prerequisites: ['b1-pronoun-position-multiple-objects'],
    tags: ['pronouns', 'clarity', 'writing', 'Textzusammenhang'],
    lesson: {
      overview: 'Pronomen sind praktisch. Aber wenn ein Satz viele Nomen hat, muss klar sein, wofür er, sie, es und das stehen.',
      coreRule: 'Nimm ein Pronomen nur, wenn der Bezug klar ist. Wiederhole sonst lieber das Nomen.',
      detailedExplanation: [
        'Ein Pronomen ersetzt ein Nomen. Es macht den Text kürzer und flüssiger.',
        'Aber der Leser muss immer wissen, welches Nomen gemeint ist.',
        'Das Pronomen richtet sich nach dem GRAMMATISCHEN Genus: der Antrag → er; die Rechnung → sie; das Formular → es.',
        'Das ist wichtig: Es zählt das deutsche Genus, nicht die Logik deiner Sprache.',
        'Ein Beispiel: „das Mädchen“ ist grammatisch neutral. Also heißt es „es“, obwohl eine Person gemeint ist.',
        'Im Plural gilt immer „sie“ — egal welches Genus: die Dokumente → sie.',
        'Haben zwei Nomen dasselbe Genus, wird das Pronomen unklar.',
        'Beispiel: Die Rechnung und die Mahnung kamen gestern. Sie war falsch. — Welche denn?',
        'In formellen Texten ist es oft besser, das Nomen zu wiederholen.',
        'Wiederholen ist kein Fehler. In E-Mails an Ämter ist es sogar besser.',
        'Eine zweite Lösung sind Demonstrativpronomen: dieser, diese, dieses.',
        '„dieser“ zeigt normalerweise auf das ZULETZT genannte Nomen.',
        'Auch „der letzte“ und „der andere“ machen den Bezug klar.',
        '„das“ kann sich auf die ganze Situation beziehen: Das war ein Problem.',
        'Genauso funktionieren „dies“ und „es“: Das ärgert mich. Es tut mir leid.',
        'Vorsicht: Zu viele „das“ in einem Text werden auch wieder unklar.',
        'Ein Pronomen zeigt fast immer zurück, nicht nach vorn.',
        'Deshalb sollte das Nomen vorher schon einmal stehen.',
        'Ein guter Test: Lies deinen Text laut. Bleibst du bei einem Pronomen hängen? Dann ändere es.',
        'Klare Pronomen helfen besonders in Beschwerden und offiziellen E-Mails.',
        'In der B1-Prüfung bekommst du für einen klaren Text mehr Punkte als für viele lange Sätze.'
      ],
      structurePatterns: [
        'Nomen → Pronomen nach dem Genus',
        'Unklares Pronomen → das Nomen wiederholen',
        'Das + Verb = die ganze Situation',
        'dieser/diese/dieses macht den Bezug genauer',
        'Plural → immer „sie“',
        'der letzte / der andere für den Kontrast',
        'Nomen zuerst, Pronomen danach',
        'Test: laut lesen und auf unklare Stellen achten'
      ],
      memoryTips: [
        'Das Pronomen folgt dem deutschen Genus — nicht der Logik deiner Sprache.',
        'Passen zwei Nomen? Dann wiederhole das Nomen.',
        '„das“ kann eine ganze Idee zusammenfassen.',
        'Im Plural heißt es immer „sie“.',
        '„dieser“ zeigt auf das zuletzt genannte Nomen.',
        'Wiederholen ist besser als unklar sein.'
      ],
      commonMistakes: [
        { mistake: '„Der Antrag war falsch. Sie wurde zurückgeschickt.“', whyWrong: '„Antrag“ ist maskulin — also „er“.', correctForm: 'Der Antrag war falsch. Er wurde zurückgeschickt.' },
        { mistake: '„Die Rechnung und die Mahnung kamen gestern. Sie war falsch.“', whyWrong: '„sie“ kann beides sein — das ist unklar.', correctForm: 'Die Rechnung war falsch.' },
        { mistake: 'Das Genus aus der eigenen Sprache übernehmen.', whyWrong: 'Im Deutschen entscheidet das grammatische Genus.', correctForm: 'Das Ticket ist teuer. Es ist nur heute gültig.' },
        { mistake: '„Die Dokumente sind fertig. Er liegt im Büro.“', whyWrong: 'Im Plural heißt es immer „sie“.', correctForm: 'Die Dokumente sind fertig. Sie liegen im Büro.' },
        { mistake: 'Ein Pronomen benutzen, bevor das Nomen genannt wurde.', whyWrong: 'Ein Pronomen zeigt zurück, nicht nach vorn.', correctForm: 'Der Vertrag kam gestern. Er war unvollständig.' },
        { mistake: 'In einem Absatz fünfmal „das“ schreiben.', whyWrong: 'Dann weiß der Leser nicht mehr, worauf sich „das“ bezieht.', correctForm: 'Diese Verspätung war für mich ein Problem.' },
        { mistake: '„Das Mädchen kam. Sie war müde.“ in einem Test schreiben.', whyWrong: 'Grammatisch ist „Mädchen“ neutral.', correctForm: 'Das Mädchen kam. Es war müde.' }
      ],
      examples: [
        { german: 'Der Antrag ist unvollständig. Er muss noch einmal geprüft werden.', english: '„Antrag“ ist maskulin → er.', breakdown: 'der Antrag → er.' },
        { german: 'Die Rechnung ist falsch. Sie enthält eine alte Adresse.', english: '„Rechnung“ ist feminin → sie.', breakdown: 'die Rechnung → sie.' },
        { german: 'Das Formular liegt im Büro. Es muss unterschrieben werden.', english: '„Formular“ ist neutral → es.', breakdown: 'das Formular → es.' },
        { german: 'Die Rechnung und die Mahnung kamen gleichzeitig. Die Rechnung war falsch.', english: 'Beide sind feminin — deshalb wiederholen wir das Nomen.', breakdown: 'Nomen wiederholen statt „sie“.' },
        { german: 'Der Termin wurde verschoben. Das war für mich schwierig.', english: '„das“ steht hier für die ganze Situation.', breakdown: 'das = die ganze Situation.' },
        { german: 'Ich habe diesen Vertrag gelesen, aber den anderen noch nicht.', english: '„diesen“ und „den anderen“ machen den Bezug klar.', breakdown: 'dieser + der andere.' },
        { german: 'Die Dokumente sind fertig. Sie liegen auf dem Schreibtisch.', english: 'Im Plural heißt es immer „sie“.', breakdown: 'Plural → sie.' },
        { german: 'Das Mädchen wartet draußen. Es hat einen Termin.', english: '„Mädchen“ ist grammatisch neutral.', breakdown: 'Genus vor Logik.' },
        { german: 'Ich habe den Vermieter und den Nachbarn gefragt. Der Nachbar wusste Bescheid.', english: 'Zwei maskuline Nomen — deshalb das Nomen wiederholen.', breakdown: 'Klarheit vor Kürze.' },
        { german: 'Ich habe zwei E-Mails bekommen. Diese war besonders wichtig.', english: '„diese“ zeigt auf die zuletzt genannte E-Mail.', breakdown: 'Demonstrativpronomen.' },
        { german: 'Der Zug hatte Verspätung. Deshalb kam ich zu spät. Das war sehr ärgerlich.', english: '„Das“ fasst die ganze Situation zusammen.', breakdown: 'das = die Situation.' },
        { german: 'Die Wohnung ist klein. Trotzdem gefällt sie mir sehr.', english: '„Wohnung“ ist feminin → sie.', breakdown: 'die Wohnung → sie.' },
        { german: 'Ich habe den Brief geöffnet. Er kam vom Bürgeramt.', english: '„Brief“ ist maskulin → er.', breakdown: 'der Brief → er.' },
        { german: 'Das Auto ist neu. Ich habe es letzte Woche gekauft.', english: 'Im Akkusativ heißt es „es“.', breakdown: 'das Auto → es.' },
        { german: 'Die Nachbarin hat mir geholfen. Ich habe ihr gedankt.', english: 'Im Dativ heißt es „ihr“.', breakdown: 'die Nachbarin → ihr.' },
        { german: 'Ich habe den Termin verschoben. Diese Entscheidung war richtig.', english: 'Ein Nomen macht den Bezug ganz klar.', breakdown: 'Nomen statt „das“.' },
        { german: 'Die Kollegen kamen später. Ich habe ihnen alles erklärt.', english: 'Im Dativ Plural heißt es „ihnen“.', breakdown: 'Plural im Dativ.' },
        { german: 'Der Vertrag kam gestern. Er war leider unvollständig.', english: 'Erst das Nomen, dann das Pronomen.', breakdown: 'Pronomen zeigt zurück.' }
      ],
      comparisons: [
        { concept: 'Pronomen oder Nomen wiederholen?', explanation: 'Ist der Bezug klar, nimm das Pronomen. Sind zwei Nomen möglich, wiederhole das Nomen.' },
        { concept: '„er“ oder „sie“?', explanation: 'Es zählt das deutsche Genus: der Antrag → er, die Rechnung → sie.' },
        { concept: '„es“ oder „sie“ bei „das Mädchen“?', explanation: 'Grammatisch ist „Mädchen“ neutral. In der Prüfung schreib „es“.' },
        { concept: '„das“ oder ein Nomen?', explanation: '„Das war schwierig“ ist kurz. „Diese Verspätung war schwierig“ ist klarer.' },
        { concept: '„dieser“ oder „der“?', explanation: '„dieser“ zeigt auf das zuletzt genannte Nomen und ist deshalb genauer.' }
      ],
      quickSummary: [
        'Das Pronomen folgt dem deutschen Genus.',
        'Im Plural heißt es immer „sie“.',
        'Bei Unklarheit: das Nomen wiederholen.',
        'Wiederholen ist kein Fehler.',
        '„dieser“ zeigt auf das zuletzt genannte Nomen.',
        '„das“ kann für die ganze Situation stehen.',
        'Zu viele „das“ machen den Text wieder unklar.',
        'Ein Pronomen zeigt zurück, nicht nach vorn.',
        'Klare Pronomen machen formelle Texte stark.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Pronomen passt zu „der Vertrag“?', answer: 'er', explanation: '„Vertrag“ ist maskulin.' },
        { question: 'Welches Pronomen passt zu „die Rechnung“?', answer: 'sie', explanation: '„Rechnung“ ist feminin.' },
        { question: 'Welches Pronomen passt zu „das Formular“?', answer: 'es', explanation: '„Formular“ ist neutral.' },
        { question: 'Welches Pronomen gilt im Plural?', answer: 'sie', explanation: 'Egal welches Genus.' },
        { question: 'Was zählt beim Pronomen — Genus oder Logik?', answer: 'Das deutsche Genus.', explanation: 'Das Mädchen → es.' },
        { question: 'Was machst du, wenn zwei Nomen dasselbe Genus haben?', answer: 'Das Nomen wiederholen.', explanation: 'Klarheit vor Kürze.' },
        { question: 'Ist Wiederholen ein Fehler?', answer: 'Nein.', explanation: 'In formellen Texten ist es sogar besser.' },
        { question: 'Worauf zeigt „dieser“?', answer: 'Auf das zuletzt genannte Nomen.', explanation: 'Deshalb ist es genauer.' },
        { question: 'Wofür kann „das“ stehen?', answer: 'Für die ganze Situation.', explanation: 'Das war für mich schwierig.' },
        { question: 'Zeigt ein Pronomen zurück oder nach vorn?', answer: 'Zurück.', explanation: 'Das Nomen muss vorher stehen.' },
        { question: 'Welches Pronomen passt zu „die Nachbarin“ im Dativ?', answer: 'ihr', explanation: 'Ich habe ihr gedankt.' },
        { question: 'Welches Pronomen passt zu „die Kollegen“ im Dativ?', answer: 'ihnen', explanation: 'Ich habe ihnen alles erklärt.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular ist fertig. ___ liegt auf dem Tisch.', answer: 'Es', explanation: '„Formular“ ist neutral.' },
        { sentence: 'Der Antrag ist unvollständig. ___ muss geprüft werden.', answer: 'Er', explanation: '„Antrag“ ist maskulin.' },
        { sentence: 'Die Rechnung ist falsch. ___ enthält eine alte Adresse.', answer: 'Sie', explanation: '„Rechnung“ ist feminin.' },
        { sentence: 'Die Dokumente sind fertig. ___ liegen im Büro.', answer: 'Sie', explanation: 'Im Plural heißt es „sie“.' },
        { sentence: 'Das Mädchen wartet draußen. ___ hat einen Termin.', answer: 'Es', explanation: '„Mädchen“ ist grammatisch neutral.' },
        { sentence: 'Ich habe den Brief geöffnet. ___ kam vom Bürgeramt.', answer: 'Er', explanation: '„Brief“ ist maskulin.' },
        { sentence: 'Das Auto ist neu. Ich habe ___ letzte Woche gekauft.', answer: 'es', explanation: 'Neutrum im Akkusativ.' },
        { sentence: 'Die Nachbarin hat mir geholfen. Ich habe ___ gedankt.', answer: 'ihr', explanation: '„danken“ steht mit dem Dativ.' },
        { sentence: 'Die Kollegen kamen später. Ich habe ___ alles erklärt.', answer: 'ihnen', explanation: 'Dativ Plural.' },
        { sentence: 'Die Wohnung ist klein. Trotzdem gefällt ___ mir sehr.', answer: 'sie', explanation: '„Wohnung“ ist feminin.' },
        { sentence: 'Der Termin wurde verschoben. ___ war für mich schwierig. (die ganze Situation)', answer: 'Das', explanation: '„Das“ fasst die Situation zusammen.' },
        { sentence: 'Ich habe zwei E-Mails bekommen. ___ war besonders wichtig. (die letzte)', answer: 'Diese', explanation: '„Diese“ zeigt auf das zuletzt genannte Nomen.' },
        { sentence: 'Ich habe ___ Vertrag gelesen, aber den anderen noch nicht.', answer: 'diesen', explanation: 'Akkusativ maskulin.' },
        { sentence: 'Der Vertrag kam gestern. ___ war leider unvollständig.', answer: 'Er', explanation: 'Erst das Nomen, dann das Pronomen.' }
      ],
      multipleChoice: [
        { question: 'Was ist am klarsten nach „Die Rechnung und die Mahnung kamen gestern“?', options: ['Sie war falsch.', 'Die Rechnung war falsch.', 'Es war falsch.'], correctIndex: 1, explanation: 'Das Nomen zu wiederholen ist hier eindeutig.' },
        { question: 'Welches Pronomen passt zu „der Antrag“?', options: ['sie', 'er', 'es'], correctIndex: 1, explanation: '„Antrag“ ist maskulin.' },
        { question: 'Welches Pronomen gilt im Plural?', options: ['er', 'sie', 'es'], correctIndex: 1, explanation: 'Egal welches Genus.' },
        { question: 'Welches Pronomen passt zu „das Mädchen“?', options: ['sie', 'es', 'er'], correctIndex: 1, explanation: 'Grammatisch ist „Mädchen“ neutral.' },
        { question: 'Was zählt beim Pronomen?', options: [
            'die Logik meiner Sprache',
            'das deutsche Genus',
            'die Position im Satz'
          ], correctIndex: 1, explanation: 'Im Deutschen entscheidet das Genus.' },
        { question: 'Was machst du bei zwei Nomen mit gleichem Genus?', options: [
            'trotzdem ein Pronomen nehmen',
            'das Nomen wiederholen',
            'den Satz weglassen'
          ], correctIndex: 1, explanation: 'Klarheit ist wichtiger als Kürze.' },
        { question: 'Worauf zeigt „dieser“ normalerweise?', options: [
            'auf das zuletzt genannte Nomen',
            'auf das erste Nomen',
            'auf das nächste Nomen'
          ], correctIndex: 0, explanation: 'Deshalb ist es genauer.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Die Dokumente sind fertig. Er liegt im Büro.',
            'Die Dokumente sind fertig. Sie liegen im Büro.',
            'Die Dokumente sind fertig. Es liegt im Büro.'
          ], correctIndex: 1, explanation: 'Im Plural heißt es „sie“.' },
        { question: 'Wofür kann „das“ stehen?', options: [
            'nur für ein neutrales Nomen',
            'für die ganze Situation',
            'nur für Personen'
          ], correctIndex: 1, explanation: 'Das war für mich schwierig.' },
        { question: 'Welcher Satz ist am klarsten?', options: [
            'Das war ein Problem.',
            'Diese Verspätung war ein Problem.',
            'Es war ein Problem.'
          ], correctIndex: 1, explanation: 'Ein Nomen macht den Bezug eindeutig.' },
        { question: 'Zeigt ein Pronomen zurück oder nach vorn?', options: ['zurück', 'nach vorn', 'beides gleich oft'], correctIndex: 0, explanation: 'Das Nomen muss vorher stehen.' },
        { question: 'Welcher Satz mit „danken“ ist richtig?', options: [
            'Die Nachbarin half mir. Ich habe sie gedankt.',
            'Die Nachbarin half mir. Ich habe ihr gedankt.',
            'Die Nachbarin half mir. Ich habe ihn gedankt.'
          ], correctIndex: 1, explanation: '„danken“ steht mit dem Dativ.' },
        { question: 'Welches Pronomen passt im Dativ Plural?', options: ['sie', 'ihnen', 'ihr'], correctIndex: 1, explanation: 'Ich habe ihnen alles erklärt.' },
        { question: 'Ist es ein Fehler, ein Nomen zu wiederholen?', options: [
            'Ja, immer.',
            'Nein — in formellen Texten ist es oft besser.',
            'Nur im Plural.'
          ], correctIndex: 1, explanation: 'Klarheit zählt mehr.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Antrag ist vollständig. Man kann ihn abschicken. (im Passiv, mit Pronomen)', correctAnswer: 'Der Antrag ist vollständig. Er kann abgeschickt werden.', explanation: '„Antrag“ ist maskulin → er.' },
        { prompt: 'Sag: Die Rechnung ist falsch. Die Rechnung hat eine alte Adresse. (mit Pronomen)', correctAnswer: 'Die Rechnung ist falsch. Sie enthält eine alte Adresse.', explanation: '„Rechnung“ ist feminin → sie.' },
        { prompt: 'Sag: Das Formular liegt im Büro. Man muss das Formular unterschreiben. (im Passiv)', correctAnswer: 'Das Formular liegt im Büro. Es muss unterschrieben werden.', explanation: '„Formular“ ist neutral → es.' },
        { prompt: 'Sag: Die Dokumente sind fertig. Die Dokumente liegen im Büro. (mit Pronomen)', correctAnswer: 'Die Dokumente sind fertig. Sie liegen im Büro.', explanation: 'Im Plural heißt es „sie“.' },
        { prompt: 'Sag klar: Die Rechnung und die Mahnung kamen. Die Rechnung war falsch.', correctAnswer: 'Die Rechnung und die Mahnung kamen. Die Rechnung war falsch.', explanation: 'Bei zwei femininen Nomen wiederholst du das Nomen.' },
        { prompt: 'Sag: Der Termin wurde verschoben. Die Situation war schwierig. (mit „das“)', correctAnswer: 'Der Termin wurde verschoben. Das war schwierig.', explanation: '„Das“ fasst die Situation zusammen.' },
        { prompt: 'Sag: Die Nachbarin hat dir geholfen. Du hast dich bedankt. (mit „ihr“)', correctAnswer: 'Die Nachbarin hat mir geholfen. Ich habe ihr gedankt.', explanation: '„danken“ steht mit dem Dativ.' },
        { prompt: 'Sag: Die Kollegen kamen später. Du hast allen alles erklärt. (mit „ihnen“)', correctAnswer: 'Die Kollegen kamen später. Ich habe ihnen alles erklärt.', explanation: 'Dativ Plural → ihnen.' },
        { prompt: 'Sag klarer: Das war ein Problem. (mit einem Nomen)', correctAnswer: 'Diese Verspätung war ein Problem.', explanation: 'Ein Nomen macht den Bezug eindeutig.' }
      ]
    },
    reviewCards: [
      { front: 'Pronomen für „der Antrag“', back: 'er' },
      { front: 'Pronomen für „das Formular“', back: 'es' },
      { front: 'Pronomen für „die Rechnung“', back: 'sie' },
      { front: 'Im Plural', back: 'Immer „sie“ — egal welches Genus.' },
      { front: 'Was zählt?', back: 'Das deutsche Genus, nicht die Logik.' },
      { front: 'das Mädchen', back: 'Grammatisch neutral → es' },
      { front: 'Zwei Nomen, ein Genus', back: 'Das Nomen wiederholen.' },
      { front: '„dieser“', back: 'Zeigt auf das zuletzt genannte Nomen.' },
      { front: '„das“', back: 'Kann für die ganze Situation stehen.' },
      { front: 'Richtung', back: 'Ein Pronomen zeigt zurück, nicht nach vorn.' },
      { front: 'Dativ Plural', back: 'ihnen — Ich habe ihnen alles erklärt.' },
      { front: 'Der Test', back: 'Lies laut. Bleibst du hängen? Dann ändere es.' }
    ],
    relatedTopics: ['b1-relative-pronouns-overview', 'b1-da-wo-compounds', 'b1-indefinite-quantifier-pronouns', 'b1-pronoun-position-multiple-objects']
  }),
  createB1Topic({
    id: 'b1-reported-speech-dass',
    category: 'Everyday Structures',
    title: 'Etwas weitergeben mit „dass“',
    shortDescription: 'Sagen, was jemand anders gesagt hat — mit einem dass-Satz.',
    whyItMatters: 'Du brauchst das für Telefonate, Nachrichten, Beschwerden und immer, wenn du weitergibst, was das Amt oder der Arzt gesagt hat.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['b1-a2-subordinate-clause-review'],
    tags: ['reported speech', 'dass', 'communication', 'indirekte Rede'],
    lesson: {
      overview: 'Auf B1 gibst du eine Aussage einfach mit sagen, erklären, antworten oder schreiben + „dass“ weiter.',
      coreRule: 'Verb des Sagens + „dass“ — und das konjugierte Verb steht am Ende des dass-Satzes.',
      detailedExplanation: [
        'Sehr oft musst du sagen, was jemand anders gesagt hat. Das nennt man indirekte Rede.',
        'Auf B1 machst du das ganz einfach mit einem dass-Satz.',
        'Du kannst Gesprochenes und Geschriebenes weitergeben: Er sagt, dass … / Sie schreibt, dass …',
        'Typische Verben davor: sagen, erklären, antworten, schreiben, meinen, erzählen und berichten.',
        'Auch ganze Ausdrücke gehen: Ich habe gehört, dass … / Mir wurde gesagt, dass …',
        '„dass“ ist ein Nebensatz-Konnektor. Deshalb steht das Verb am Ende.',
        'Vor „dass“ steht immer ein Komma.',
        'Schreibe „dass“ mit zwei s. „das“ mit einem s ist Artikel oder Pronomen.',
        'Ein Test: Kannst du „welches“ einsetzen? Dann ist es „das“. Sonst ist es „dass“.',
        'Pronomen und Zeitwörter musst du oft anpassen: ich → er/sie, morgen → am nächsten Tag.',
        'Maria sagt: „Ich komme morgen.“ → Maria sagt, dass sie morgen kommt.',
        'Achte auch auf Possessivartikel: „mein Termin“ wird zu „ihr Termin“.',
        'Der Zeit-Wechsel ist auf B1 nicht so wichtig. Wichtig sind die Pronomen.',
        'Du kannst „dass“ auch weglassen. Dann bleibt die Wortstellung wie im Hauptsatz.',
        'Er sagt, er ist krank. = Er sagt, dass er krank ist. Beides ist richtig.',
        'Mit „dass“ klingt es etwas formeller und ist in der Prüfung sicherer.',
        'Für sehr formelle Texte gibt es den Konjunktiv I. Im Alltag reicht auf B1 aber ein dass-Satz.',
        'Den Konjunktiv I liest du in Zeitungen: Er sagte, er sei krank. Du musst ihn nur erkennen.',
        'Du brauchst das ständig: Was hat das Amt gesagt? Was hat der Vermieter erklärt?',
        'Für eine Bitte nimmst du oft ein Modalverb: Der Arzt sagt, dass ich mich ausruhen soll.'
      ],
      structurePatterns: [
        'Person + sagt/erklärt/schreibt, dass + … + Verb',
        'Ich habe gehört, dass + … + Verb',
        'Mir wurde gesagt, dass + … + Verb',
        'Mit Modalverb: dass ich … machen muss',
        'Ohne „dass“: Er sagt, er ist krank.',
        'Im Perfekt: Sie sagt, dass sie angerufen hat.',
        'Verneint: Er sagt, dass er nicht kommen kann.',
        'Konjunktiv I (nur erkennen): Er sagte, er sei krank.'
      ],
      memoryTips: [
        '„dass“ (mit zwei s) leitet einen Satz ein. „das“ (mit einem s) ist Artikel oder Pronomen.',
        'Nach „dass“ steht das Verb ganz am Ende.',
        'Prüfe immer die Pronomen aus deiner Perspektive.',
        'Der Test: Passt „welches“? Dann schreib „das“.',
        'Vor „dass“ steht immer ein Komma.',
        'Ohne „dass“ bleibt die Wortstellung normal.'
      ],
      commonMistakes: [
        { mistake: '„Er sagt, dass er ist krank“ sagen.', whyWrong: 'Nach „dass“ steht das Verb am Ende.', correctForm: 'Er sagt, dass er krank ist.' },
        { mistake: '„Sie schreibt, das sie später kommt“ schreiben.', whyWrong: 'Der Konnektor heißt „dass“ — mit zwei s.', correctForm: 'Sie schreibt, dass sie später kommt.' },
        { mistake: 'Die Pronomen nicht anpassen.', whyWrong: 'Wenn du weitergibst, ändert sich die Perspektive.', correctForm: 'Maria sagt: „Ich komme.“ → Maria sagt, dass sie kommt.' },
        { mistake: 'Das Komma vor „dass“ vergessen.', whyWrong: 'Vor jedem Nebensatz steht ein Komma.', correctForm: 'Er sagt, dass er krank ist.' },
        { mistake: '„Er sagt, dass er hat angerufen“ sagen.', whyWrong: 'Im Perfekt steht das Hilfsverb ganz am Ende.', correctForm: 'Er sagt, dass er angerufen hat.' },
        { mistake: 'Den Possessivartikel nicht anpassen.', whyWrong: 'Aus „mein“ wird „ihr“ oder „sein“.', correctForm: 'Sie sagt, dass ihr Termin ausfällt.' },
        { mistake: '„dass“ und ein zweites Verb am Anfang benutzen.', whyWrong: 'Es gibt nur einen Platz für das konjugierte Verb.', correctForm: 'Sie sagt, dass sie müde ist.' }
      ],
      examples: [
        { german: 'Der Arzt sagt, dass ich mich ausruhen soll.', english: 'Das Modalverb „soll“ steht ganz am Ende.', breakdown: 'dass + … + Modalverb.' },
        { german: 'Die Sachbearbeiterin schreibt, dass ein Dokument fehlt.', english: 'Auch eine geschriebene Information gibst du mit „dass“ weiter.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Mein Vermieter erklärt, dass die Reparatur morgen beginnt.', english: '„beginnt“ steht am Ende des dass-Satzes.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Ich habe gehört, dass der Zug heute nicht fährt.', english: 'Auch nach „Ich habe gehört“ folgt ein dass-Satz.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Mir wurde gesagt, dass ich den Antrag online stellen muss.', english: 'Ein Passiv-Ausdruck plus dass-Satz.', breakdown: 'Passiv + dass-Satz.' },
        { german: 'Sie hat geantwortet, dass sie keinen freien Termin hat.', english: 'Auch eine Antwort gibst du so weiter.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Maria sagt, dass sie morgen kommt.', english: 'Aus „ich komme“ wird „sie kommt“.', breakdown: 'Pronomen angepasst.' },
        { german: 'Sie sagt, dass ihr Termin leider ausfällt.', english: 'Aus „mein Termin“ wird „ihr Termin“.', breakdown: 'Possessivartikel angepasst.' },
        { german: 'Er sagt, dass er gestern angerufen hat.', english: 'Im Perfekt steht das Hilfsverb am Ende.', breakdown: 'Partizip + Hilfsverb.' },
        { german: 'Er sagt, er ist heute krank.', english: 'Ohne „dass“ bleibt die Wortstellung normal.', breakdown: 'Variante ohne dass.' },
        { german: 'Sie erklärt, dass sie den Brief nicht bekommen hat.', english: 'Die Verneinung steht vor der Verbgruppe.', breakdown: 'nicht + Partizip + Hilfsverb.' },
        { german: 'Der Nachbar erzählt, dass die Heizung wieder kaputt ist.', english: 'Ein typischer Satz aus dem Alltag.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Ich habe gelesen, dass der Kurs im Herbst beginnt.', english: 'Auch „lesen“ passt vor einen dass-Satz.', breakdown: 'dass + Verb am Ende.' },
        { german: 'Sie meint, dass wir noch warten sollten.', english: 'Mit Konjunktiv II klingt es höflicher.', breakdown: 'dass + Modalverb.' },
        { german: 'Das ist das Formular, das ich brauche.', english: 'Hier ist „das“ ein Pronomen — mit einem s.', breakdown: 'das statt dass.' },
        { german: 'Ich finde, dass der Preis zu hoch ist.', english: 'Auch eine Meinung baust du mit „dass“.', breakdown: 'Meinung + dass-Satz.' },
        { german: 'Er sagte, er sei krank.', english: 'Das ist Konjunktiv I — du musst ihn nur erkennen.', breakdown: 'Formelle Zeitungssprache.' },
        { german: 'Die Ärztin hat gesagt, dass ich viel trinken muss.', english: 'Ein Rat aus der Praxis.', breakdown: 'dass + Modalverb.' }
      ],
      comparisons: [
        { concept: '„dass“ oder „das“?', explanation: '„dass“ leitet einen Nebensatz ein. „das“ ist ein Artikel oder ein Pronomen.' },
        { concept: 'dass-Satz oder Konjunktiv I?', explanation: 'Auf B1 reicht der dass-Satz. Der Konjunktiv I kommt erst später.' },
        { concept: 'Mit oder ohne „dass“?', explanation: 'Mit „dass“ steht das Verb am Ende. Ohne „dass“ bleibt die Wortstellung normal.' },
        { concept: 'Direkte oder indirekte Rede?', explanation: 'Direkt: Er sagt: „Ich komme.“ Indirekt: Er sagt, dass er kommt.' },
        { concept: 'Was ändert sich wirklich?', explanation: 'Vor allem die Pronomen und die Possessivartikel — nicht so sehr die Zeit.' }
      ],
      quickSummary: [
        'Aussagen gibst du mit „dass“ weiter.',
        'Im dass-Satz steht das Verb am Ende.',
        'Vor „dass“ steht immer ein Komma.',
        '„dass“ hat zwei s, „das“ nur eins.',
        'Pass die Pronomen an die neue Perspektive an.',
        'Auch die Possessivartikel ändern sich.',
        'Ohne „dass“ bleibt die Wortstellung normal.',
        'Im Perfekt schließt das Hilfsverb den Satz.',
        'Den Konjunktiv I brauchst du auf B1 noch nicht.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Er sagt, dass er kommt morgen.“', answer: 'Er sagt, dass er morgen kommt.', explanation: 'Nach „dass“ steht das Verb am Ende.' },
        { question: 'Wie viele s hat der Konnektor?', answer: 'Zwei.', explanation: '„dass“ leitet einen Nebensatz ein.' },
        { question: 'Wie lautet der Test für „das“ oder „dass“?', answer: 'Passt „welches“? Dann schreib „das“.', explanation: 'Sonst ist es „dass“.' },
        { question: 'Was steht vor „dass“?', answer: 'Ein Komma.', explanation: 'Vor jedem Nebensatz.' },
        { question: 'Was ändert sich beim Weitergeben vor allem?', answer: 'Die Pronomen.', explanation: 'ich → er oder sie.' },
        { question: 'Was passiert mit „mein Termin“?', answer: 'Es wird „ihr Termin“ oder „sein Termin“.', explanation: 'Auch Possessivartikel ändern sich.' },
        { question: 'Wo steht das Hilfsverb im dass-Satz?', answer: 'Ganz am Ende.', explanation: 'Er sagt, dass er angerufen hat.' },
        { question: 'Kannst du „dass“ weglassen?', answer: 'Ja.', explanation: 'Dann bleibt die Wortstellung normal.' },
        { question: 'Wie sagst du „Er sagt, dass er krank ist“ ohne „dass“?', answer: 'Er sagt, er ist krank.', explanation: 'Beides ist richtig.' },
        { question: 'Brauchst du auf B1 den Konjunktiv I?', answer: 'Nein, nur erkennen.', explanation: 'Er sagte, er sei krank.' },
        { question: 'Welche Verben passen vor einen dass-Satz?', answer: 'sagen, erklären, schreiben, meinen', explanation: 'Auch antworten und erzählen.' },
        { question: 'Wo steht „nicht“ im dass-Satz?', answer: 'Vor der Verbgruppe.', explanation: 'dass er nicht kommen kann.' }
      ],
      fillInTheBlank: [
        { sentence: 'Sie schreibt, ___ der Termin ausfällt.', answer: 'dass', explanation: 'Mit „dass“ gibst du die Information weiter.' },
        { sentence: 'Der Arzt sagt, dass ich mich ausruhen ___. (sollen)', answer: 'soll', explanation: 'Das Modalverb steht am Ende.' },
        { sentence: 'Ich habe gehört, dass der Zug heute nicht ___. (fahren)', answer: 'fährt', explanation: 'Das Verb steht am Ende.' },
        { sentence: 'Er sagt, dass er gestern angerufen ___. (haben)', answer: 'hat', explanation: 'Im Perfekt schließt das Hilfsverb.' },
        { sentence: 'Maria sagt: „Ich komme.“ → Maria sagt, dass ___ kommt.', answer: 'sie', explanation: 'Das Pronomen wird angepasst.' },
        { sentence: 'Sie sagt, dass ___ Termin leider ausfällt. (aus „mein Termin“)', answer: 'ihr', explanation: 'Auch der Possessivartikel ändert sich.' },
        { sentence: 'Das ist ___ Formular, das ich brauche. (Artikel)', answer: 'das', explanation: 'Hier steht „das“ mit einem s.' },
        { sentence: 'Mir wurde gesagt, dass ich den Antrag online stellen ___. (müssen)', answer: 'muss', explanation: 'Das Modalverb steht am Ende.' },
        { sentence: 'Sie erklärt, dass sie den Brief nicht bekommen ___. (haben)', answer: 'hat', explanation: 'Die Verneinung steht davor.' },
        { sentence: 'Ich finde, dass der Preis zu hoch ___. (sein)', answer: 'ist', explanation: 'Auch eine Meinung baust du mit „dass“.' },
        { sentence: 'Der Nachbar erzählt, dass die Heizung kaputt ___. (sein)', answer: 'ist', explanation: 'Ein Satz aus dem Alltag.' },
        { sentence: 'Ich habe gelesen, dass der Kurs im Herbst ___. (beginnen)', answer: 'beginnt', explanation: 'Das Verb steht am Ende.' },
        { sentence: 'Sie hat geantwortet, dass sie keinen Termin ___. (haben)', answer: 'hat', explanation: 'Auch eine Antwort gibst du so weiter.' },
        { sentence: 'Die Ärztin hat gesagt, dass ich viel trinken ___. (müssen)', answer: 'muss', explanation: 'Ein Rat mit Modalverb.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz mit „dass“ ist richtig?', options: ['Sie sagt, dass sie müde ist.', 'Sie sagt, dass ist sie müde.', 'Sie sagt, das sie müde ist.'], correctIndex: 0, explanation: '„dass“ mit zwei s — und das Verb am Ende.' },
        { question: 'Wo steht das Verb im dass-Satz?', options: ['auf Position 2', 'am Ende', 'direkt nach „dass“'], correctIndex: 1, explanation: '„dass“ leitet einen Nebensatz ein.' },
        { question: 'Welche Schreibweise ist als Konnektor richtig?', options: ['das', 'dass', 'daß'], correctIndex: 1, explanation: 'Der Konnektor hat zwei s.' },
        { question: 'Welcher Satz im Perfekt ist richtig?', options: [
            'Er sagt, dass er hat angerufen.',
            'Er sagt, dass er angerufen hat.',
            'Er sagt, dass angerufen er hat.'
          ], correctIndex: 1, explanation: 'Das Hilfsverb steht ganz am Ende.' },
        { question: 'Wie gibst du „Ich komme morgen“ von Maria weiter?', options: [
            'Maria sagt, dass ich morgen komme.',
            'Maria sagt, dass sie morgen kommt.',
            'Maria sagt, dass sie kommt morgen.'
          ], correctIndex: 1, explanation: 'Das Pronomen wird angepasst.' },
        { question: 'Was passiert mit „mein Termin“ beim Weitergeben?', options: [
            'Es bleibt „mein Termin“.',
            'Es wird „ihr Termin“.',
            'Es wird „dein Termin“.'
          ], correctIndex: 1, explanation: 'Auch Possessivartikel ändern sich.' },
        { question: 'Was steht vor „dass“?', options: ['ein Punkt', 'ein Komma', 'nichts'], correctIndex: 1, explanation: 'Vor jedem Nebensatz steht ein Komma.' },
        { question: 'Welcher Satz ohne „dass“ ist richtig?', options: [
            'Er sagt, er krank ist.',
            'Er sagt, er ist krank.',
            'Er sagt, ist er krank.'
          ], correctIndex: 1, explanation: 'Ohne „dass“ bleibt die Wortstellung normal.' },
        { question: 'Wie lautet der Test für „das“ oder „dass“?', options: [
            'Passt „welches“? Dann „das“.',
            'Passt „weil“? Dann „das“.',
            'Es gibt keinen Test.'
          ], correctIndex: 0, explanation: 'Sonst schreibst du „dass“.' },
        { question: 'Welcher Satz mit Modalverb ist richtig?', options: [
            'Der Arzt sagt, dass ich soll mich ausruhen.',
            'Der Arzt sagt, dass ich mich ausruhen soll.',
            'Der Arzt sagt, dass mich ich ausruhen soll.'
          ], correctIndex: 1, explanation: 'Das Modalverb schließt den Satz.' },
        { question: 'Brauchst du auf B1 den Konjunktiv I?', options: [
            'Ja, immer.',
            'Nein, du musst ihn nur erkennen.',
            'Nur beim Schreiben.'
          ], correctIndex: 1, explanation: 'Der dass-Satz reicht.' },
        { question: 'Wo steht „nicht“ im dass-Satz?', options: ['direkt nach „dass“', 'vor der Verbgruppe', 'ganz am Ende'], correctIndex: 1, explanation: 'dass er nicht kommen kann.' },
        { question: 'Welches Verb passt NICHT vor einen dass-Satz?', options: ['erklären', 'schreiben', 'gehen'], correctIndex: 2, explanation: '„gehen“ gibt keine Aussage weiter.' },
        { question: 'Welcher Satz mit „das“ als Pronomen ist richtig?', options: [
            'Das ist dass Formular, das ich brauche.',
            'Das ist das Formular, das ich brauche.',
            'Dass ist das Formular, dass ich brauche.'
          ], correctIndex: 1, explanation: 'Hier ist „das“ Artikel und Pronomen.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib weiter: Der Arzt sagt: „Sie sollen Wasser trinken.“ (mit „dass“)', correctAnswer: 'Der Arzt sagt, dass ich Wasser trinken soll.', explanation: 'Das Modalverb „soll“ schließt den dass-Satz.' },
        { prompt: 'Gib weiter: Maria sagt: „Ich komme morgen.“ (mit „dass“)', correctAnswer: 'Maria sagt, dass sie morgen kommt.', explanation: 'Das Pronomen wird angepasst.' },
        { prompt: 'Gib weiter: Er sagt: „Ich bin krank.“ (mit „dass“)', correctAnswer: 'Er sagt, dass er krank ist.', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Gib weiter: Sie sagt: „Mein Termin fällt aus.“ (mit „dass“)', correctAnswer: 'Sie sagt, dass ihr Termin ausfällt.', explanation: 'Auch der Possessivartikel ändert sich.' },
        { prompt: 'Gib weiter: Er sagt: „Ich habe gestern angerufen.“ (mit „dass“)', correctAnswer: 'Er sagt, dass er gestern angerufen hat.', explanation: 'Im Perfekt schließt das Hilfsverb.' },
        { prompt: 'Sag es ohne „dass“: Er sagt, dass er krank ist.', correctAnswer: 'Er sagt, er ist krank.', explanation: 'Ohne „dass“ bleibt die Wortstellung normal.' },
        { prompt: 'Gib weiter: Du hast gehört: Der Zug fährt heute nicht.', correctAnswer: 'Ich habe gehört, dass der Zug heute nicht fährt.', explanation: 'Das Verb steht am Ende.' },
        { prompt: 'Sag deine Meinung: Der Preis ist zu hoch. (mit „ich finde, dass“)', correctAnswer: 'Ich finde, dass der Preis zu hoch ist.', explanation: 'Auch eine Meinung baust du mit „dass“.' },
        { prompt: 'Gib weiter: Die Ärztin sagt: „Sie müssen viel trinken.“', correctAnswer: 'Die Ärztin sagt, dass ich viel trinken muss.', explanation: 'Das Modalverb steht am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Konnektor zum Weitergeben', back: 'dass' },
      { front: 'Er ist krank. (weitergeben)', back: 'Er sagt, dass er krank ist.' },
      { front: 'Wortstellung', back: 'Im dass-Satz steht das Verb am Ende.' },
      { front: 'Komma', back: 'Vor „dass“ steht immer ein Komma.' },
      { front: '„das“ oder „dass“?', back: 'Passt „welches“? Dann „das“. Sonst „dass“.' },
      { front: 'Pronomen', back: 'ich → er/sie: Maria sagt, dass sie kommt.' },
      { front: 'Possessivartikel', back: 'mein → ihr: Sie sagt, dass ihr Termin ausfällt.' },
      { front: 'Im Perfekt', back: 'Er sagt, dass er angerufen hat.' },
      { front: 'Ohne „dass“', back: 'Er sagt, er ist krank. — Wortstellung bleibt normal.' },
      { front: 'Verben davor', back: 'sagen, erklären, schreiben, meinen, antworten' },
      { front: 'Konjunktiv I', back: 'Er sagte, er sei krank. — nur erkennen.' },
      { front: 'Häufiger Fehler', back: '„dass er ist krank“ — das Verb gehört ans Ende.' }
    ],
    relatedTopics: ['b1-reported-questions', 'b1-a2-subordinate-clause-review', 'b1-everyday-opinions-agreement', 'b1-subordinate-modal-perfect-order']
  }),
  createB1Topic({
    id: 'b1-reported-questions',
    category: 'Everyday Structures',
    title: 'Fragen weitergeben',
    shortDescription: 'Ja/Nein-Fragen mit „ob“ und W-Fragen mit dem W-Wort weitergeben.',
    whyItMatters: 'Du brauchst das beim Telefonieren, beim Kundenservice und immer, wenn du eine Frage weitergibst.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['b1-indirect-questions-review', 'b1-reported-speech-dass'],
    tags: ['reported speech', 'questions', 'subordinate clauses', 'ob'],
    lesson: {
      overview: 'Eine weitergegebene Frage ist eine indirekte Frage — nach fragen, wissen wollen und ähnlichen Ausdrücken.',
      coreRule: '„ob“ bei Ja/Nein-Fragen. Das W-Wort bleibt bei W-Fragen. Das Verb steht am Ende.',
      detailedExplanation: [
        'Es gibt zwei Arten von Fragen. Deshalb gibt es auch zwei Wege, sie weiterzugeben.',
        'Direkte Ja/Nein-Frage: Kommt er? → Sie fragt, ob er kommt.',
        'Direkte W-Frage: Wann beginnt der Kurs? → Er fragt, wann der Kurs beginnt.',
        'Bei einer Ja/Nein-Frage brauchst du also ein neues Wort: „ob“.',
        'Bei einer W-Frage brauchst du kein neues Wort. Das W-Wort ist schon da.',
        'Die weitergegebene Frage ist ein Nebensatz. Deshalb steht das Verb am Ende.',
        'Vor der indirekten Frage steht immer ein Komma.',
        'Ein Fragezeichen kommt nur, wenn der ganze Satz eine Frage ist.',
        'Können Sie mir sagen, wann der Kurs beginnt? — hier ist ein Fragezeichen richtig.',
        'Ich weiß nicht, wann der Kurs beginnt. — hier steht ein Punkt.',
        'Typische Ausdrücke davor: Ich möchte wissen, Ich frage mich, Können Sie mir sagen.',
        'Auch „Ich weiß nicht“ und „Ich habe gefragt“ passen davor.',
        'In formellen E-Mails klingt das höflich: Ich möchte wissen, ob …',
        'Eine direkte Frage klingt manchmal hart. Die indirekte Form ist freundlicher.',
        'Vergleich: Wann kommt die Antwort? → Können Sie mir sagen, wann die Antwort kommt?',
        'Wenn du die Frage einer anderen Person weitergibst, musst du die Pronomen anpassen.',
        'Er fragt: „Hast du Zeit?“ → Er fragt, ob ich Zeit habe.',
        'Bei einer Präposition bleibt sie beim W-Wort: mit wem, für wen, worüber.',
        '„ob“ und „wenn“ sind nicht dasselbe. „ob“ ist eine Frage, „wenn“ ist eine Bedingung.',
        'Falsch: Ich weiß nicht, wenn er kommt. Richtig: Ich weiß nicht, ob er kommt.',
        'Merke: Wenn du im Deutschen zweifelst, nimm „ob“.'
      ],
      structurePatterns: [
        'Person + fragt, ob + … + Verb',
        'Person + fragt, wann/wo/warum/wie + … + Verb',
        'Ich möchte wissen, ob + … + Verb',
        'Können Sie mir sagen, wann + … + Verb?',
        'Ich weiß nicht, ob + … + Verb.',
        'Präposition + W-Wort: mit wem, für wen, worüber',
        'Mit Modalverb: wo ich unterschreiben muss',
        'Im Perfekt: ob sie schon angerufen hat'
      ],
      memoryTips: [
        '„ob“ steht nur bei Ja/Nein-Fragen.',
        'Bei W-Fragen bleibt das W-Wort.',
        'In jeder weitergegebenen Frage steht das Verb am Ende.',
        'Kein W-Wort da? Dann brauchst du „ob“.',
        '„ob“ ist eine Frage, „wenn“ ist eine Bedingung.',
        'Fragezeichen nur, wenn der ganze Satz eine Frage ist.'
      ],
      commonMistakes: [
        { mistake: '„Sie fragt, kommt er morgen“ sagen.', whyWrong: 'Eine weitergegebene Ja/Nein-Frage braucht „ob“.', correctForm: 'Sie fragt, ob er morgen kommt.' },
        { mistake: '„Ich weiß nicht, wann beginnt der Kurs“ sagen.', whyWrong: 'In der indirekten Frage steht das Verb am Ende.', correctForm: 'Ich weiß nicht, wann der Kurs beginnt.' },
        { mistake: '„ob“ bei einer W-Frage benutzen.', whyWrong: 'Bei einer W-Frage bleibt das W-Wort.', correctForm: 'Er fragt, warum der Zug ausfällt.' },
        { mistake: '„Ich weiß nicht, wenn er kommt“ sagen.', whyWrong: '„wenn“ ist eine Bedingung, keine Frage.', correctForm: 'Ich weiß nicht, ob er kommt.' },
        { mistake: 'Nach „Ich weiß nicht“ ein Fragezeichen setzen.', whyWrong: 'Der ganze Satz ist keine Frage.', correctForm: 'Ich weiß nicht, ob er kommt.' },
        { mistake: 'Die Pronomen nicht anpassen.', whyWrong: 'Beim Weitergeben ändert sich die Perspektive.', correctForm: 'Er fragt, ob ich Zeit habe.' },
        { mistake: 'Das Komma vor der indirekten Frage vergessen.', whyWrong: 'Vor jedem Nebensatz steht ein Komma.', correctForm: 'Ich möchte wissen, ob das stimmt.' }
      ],
      examples: [
        { german: 'Sie fragt, ob der Termin noch frei ist.', english: 'Eine Ja/Nein-Frage → „ob“.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich möchte wissen, ob ich eine Kopie brauche.', english: 'So klingt es höflich in einer E-Mail.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Er fragt, wann die Sprechstunde beginnt.', english: 'Eine W-Frage → das W-Wort bleibt.', breakdown: 'wann + Verb am Ende.' },
        { german: 'Können Sie mir sagen, wo ich unterschreiben muss?', english: 'Das Modalverb steht ganz am Ende.', breakdown: 'wo + … + Modalverb.' },
        { german: 'Die Kundin fragt, warum die Rechnung höher ist.', english: 'Auch nach „warum“ steht das Verb am Ende.', breakdown: 'warum + Verb am Ende.' },
        { german: 'Ich weiß nicht, mit wem ich sprechen soll.', english: 'Bei einer Person: Präposition + wem.', breakdown: 'mit wem + Modalverb am Ende.' },
        { german: 'Er fragt, ob ich morgen Zeit habe.', english: 'Aus „hast du“ wird „ich habe“.', breakdown: 'Pronomen angepasst.' },
        { german: 'Ich frage mich, wie das funktionieren soll.', english: '„Ich frage mich“ zeigt einen Zweifel.', breakdown: 'wie + Modalverb.' },
        { german: 'Wissen Sie, ob das Büro heute geöffnet ist?', english: 'Der ganze Satz ist eine Frage — mit Fragezeichen.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich weiß nicht, ob er heute kommt.', english: 'Hier steht ein Punkt, kein Fragezeichen.', breakdown: 'ob statt wenn.' },
        { german: 'Sie hat gefragt, wo ich wohne.', english: 'Auch im Perfekt bleibt die Regel gleich.', breakdown: 'wo + Verb am Ende.' },
        { german: 'Ich möchte wissen, ob sie schon angerufen hat.', english: 'Im Perfekt schließt das Hilfsverb.', breakdown: 'Partizip + Hilfsverb.' },
        { german: 'Können Sie mir sagen, wie lange das dauert?', english: 'Auch „wie lange“ bleibt vorn.', breakdown: 'wie lange + Verb am Ende.' },
        { german: 'Er will wissen, für wen das Formular ist.', english: '„für“ bleibt beim W-Wort.', breakdown: 'für wen + Verb am Ende.' },
        { german: 'Ich habe gefragt, worüber sie gesprochen haben.', english: 'Bei einer Sache nimmst du „worüber“.', breakdown: 'wo + r + über.' },
        { german: 'Sie fragt, ob wir den Termin verschieben können.', english: 'Das Modalverb steht am Ende.', breakdown: 'ob + Modalverb.' },
        { german: 'Ich weiß nicht, warum die Antwort so lange dauert.', english: 'Ein typischer Satz aus einer Beschwerde.', breakdown: 'warum + Verb am Ende.' },
        { german: 'Könnten Sie mir bitte sagen, wann der Bus kommt?', english: 'Mit Konjunktiv II klingt es noch höflicher.', breakdown: 'wann + Verb am Ende.' }
      ],
      comparisons: [
        { concept: '„ob“ oder W-Wort?', explanation: 'Ohne W-Wort brauchst du „ob“: ob er kommt. Mit W-Wort bleibt es: wann er kommt.' },
        { concept: '„ob“ oder „wenn“?', explanation: '„ob“ ist eine Frage: Ich weiß nicht, ob er kommt. „wenn“ ist eine Bedingung: Wenn er kommt, sage ich Bescheid.' },
        { concept: 'Direkt oder indirekt?', explanation: 'Direkt: Wann kommt die Antwort? Indirekt: Können Sie mir sagen, wann die Antwort kommt?' },
        { concept: 'Punkt oder Fragezeichen?', explanation: 'Ich weiß nicht, ob er kommt. — Punkt. Wissen Sie, ob er kommt? — Fragezeichen.' },
        { concept: 'dass-Satz oder indirekte Frage?', explanation: '„dass“ gibt eine Aussage weiter. „ob“ und die W-Wörter geben eine Frage weiter.' }
      ],
      quickSummary: [
        '„ob“ bei Ja/Nein-Fragen.',
        'Das W-Wort bleibt bei W-Fragen.',
        'Das Verb steht am Ende.',
        'Vor der indirekten Frage steht ein Komma.',
        'Fragezeichen nur, wenn der ganze Satz eine Frage ist.',
        'Pass die Pronomen an die neue Perspektive an.',
        'Die Präposition bleibt beim W-Wort: mit wem, für wen.',
        '„ob“ ist eine Frage, „wenn“ ist eine Bedingung.',
        'Weitergegebene Fragen klingen höflich.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Gib weiter: „Kommt er?“ (Sie fragt …)', answer: 'Sie fragt, ob er kommt.', explanation: 'Aus einer Ja/Nein-Frage wird ein ob-Satz.' },
        { question: 'Welches Wort brauchst du bei einer Ja/Nein-Frage?', answer: 'ob', explanation: 'Es gibt kein W-Wort.' },
        { question: 'Was passiert mit dem W-Wort?', answer: 'Es bleibt.', explanation: 'Er fragt, wann der Kurs beginnt.' },
        { question: 'Wo steht das Verb in der indirekten Frage?', answer: 'Am Ende.', explanation: 'Sie ist ein Nebensatz.' },
        { question: 'Was steht vor der indirekten Frage?', answer: 'Ein Komma.', explanation: 'Vor jedem Nebensatz.' },
        { question: 'Wann setzt du ein Fragezeichen?', answer: 'Wenn der ganze Satz eine Frage ist.', explanation: 'Wissen Sie, ob er kommt?' },
        { question: 'Was ist der Unterschied zwischen „ob“ und „wenn“?', answer: '„ob“ ist eine Frage, „wenn“ eine Bedingung.', explanation: 'Ich weiß nicht, ob er kommt.' },
        { question: 'Korrigiere: „Ich weiß nicht, wenn er kommt.“', answer: 'Ich weiß nicht, ob er kommt.', explanation: 'Hier geht es um eine Frage.' },
        { question: 'Wo steht die Präposition?', answer: 'Beim W-Wort.', explanation: 'mit wem, für wen, worüber.' },
        { question: 'Gib weiter: Er fragt: „Hast du Zeit?“', answer: 'Er fragt, ob ich Zeit habe.', explanation: 'Die Pronomen ändern sich.' },
        { question: 'Welcher Ausdruck klingt höflich?', answer: 'Können Sie mir sagen, …', explanation: 'Die indirekte Frage ist freundlicher.' },
        { question: 'Was gibt „dass“ weiter?', answer: 'Eine Aussage.', explanation: '„ob“ gibt eine Frage weiter.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich weiß nicht, ___ der Kurs beginnt. (Frage nach der Zeit)', answer: 'wann', explanation: 'Das W-Wort bleibt.' },
        { sentence: 'Sie fragt, ___ der Termin noch frei ist. (Ja/Nein-Frage)', answer: 'ob', explanation: 'Es gibt kein W-Wort.' },
        { sentence: 'Er fragt, wann die Sprechstunde ___. (beginnen)', answer: 'beginnt', explanation: 'Das Verb steht am Ende.' },
        { sentence: 'Können Sie mir sagen, wo ich unterschreiben ___? (müssen)', answer: 'muss', explanation: 'Das Modalverb steht am Ende.' },
        { sentence: 'Die Kundin fragt, ___ die Rechnung höher ist. (Grund)', answer: 'warum', explanation: 'Das W-Wort bleibt vorn.' },
        { sentence: 'Ich weiß nicht, mit ___ ich sprechen soll. (Person)', answer: 'wem', explanation: '„mit“ verlangt den Dativ.' },
        { sentence: 'Er fragt, ob ich morgen Zeit ___. (haben)', answer: 'habe', explanation: 'Die Pronomen sind angepasst.' },
        { sentence: 'Ich möchte wissen, ob sie schon angerufen ___. (haben)', answer: 'hat', explanation: 'Im Perfekt schließt das Hilfsverb.' },
        { sentence: 'Können Sie mir sagen, ___ lange das dauert?', answer: 'wie', explanation: '„wie lange“ bleibt vorn.' },
        { sentence: 'Er will wissen, für ___ das Formular ist. (Person)', answer: 'wen', explanation: '„für“ verlangt den Akkusativ.' },
        { sentence: 'Ich habe gefragt, ___ sie gesprochen haben. (über eine Sache)', answer: 'worüber', explanation: 'wo + r + über.' },
        { sentence: 'Sie fragt, ob wir den Termin verschieben ___. (können)', answer: 'können', explanation: 'Das Modalverb steht am Ende.' },
        { sentence: 'Sie hat gefragt, wo ich ___. (wohnen)', answer: 'wohne', explanation: 'Das Verb steht am Ende.' },
        { sentence: 'Ich frage mich, wie das funktionieren ___. (sollen)', answer: 'soll', explanation: '„Ich frage mich“ zeigt einen Zweifel.' }
      ],
      multipleChoice: [
        { question: 'Welche weitergegebene Frage ist richtig?', options: ['Ich frage, ob der Termin frei ist.', 'Ich frage, ist der Termin frei.', 'Ich frage, wann ist der Termin frei.'], correctIndex: 0, explanation: '„ob“ und das Verb am Ende.' },
        { question: 'Welches Wort brauchst du bei einer Ja/Nein-Frage?', options: ['ob', 'dass', 'wenn'], correctIndex: 0, explanation: 'Es gibt kein W-Wort.' },
        { question: 'Was passiert mit dem W-Wort?', options: ['Es fällt weg.', 'Es bleibt.', 'Es wird zu „ob“.'], correctIndex: 1, explanation: 'Er fragt, wann der Kurs beginnt.' },
        { question: 'Welcher Satz mit „wann“ ist richtig?', options: [
            'Ich weiß nicht, wann beginnt der Kurs.',
            'Ich weiß nicht, wann der Kurs beginnt.',
            'Ich weiß nicht, wann der Kurs beginnen.'
          ], correctIndex: 1, explanation: 'Das Verb steht am Ende.' },
        { question: 'Was ist der Unterschied zwischen „ob“ und „wenn“?', options: [
            '„ob“ ist eine Frage, „wenn“ eine Bedingung',
            '„wenn“ ist eine Frage, „ob“ eine Bedingung',
            'kein Unterschied'
          ], correctIndex: 0, explanation: 'Ich weiß nicht, ob er kommt.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Ich weiß nicht, wenn er kommt.',
            'Ich weiß nicht, ob er kommt.',
            'Ich weiß nicht, dass er kommt.'
          ], correctIndex: 1, explanation: 'Hier geht es um eine Frage.' },
        { question: 'Wann setzt du ein Fragezeichen?', options: [
            'immer bei einer indirekten Frage',
            'nur wenn der ganze Satz eine Frage ist',
            'nie'
          ], correctIndex: 1, explanation: 'Wissen Sie, ob er kommt?' },
        { question: 'Wo steht die Präposition?', options: ['beim W-Wort', 'am Satzende', 'vor dem Komma'], correctIndex: 0, explanation: 'mit wem, für wen, worüber.' },
        { question: 'Wie gibst du „Hast du Zeit?“ weiter?', options: [
            'Er fragt, ob du Zeit hast.',
            'Er fragt, ob ich Zeit habe.',
            'Er fragt, hast du Zeit.'
          ], correctIndex: 1, explanation: 'Die Pronomen ändern sich.' },
        { question: 'Welcher Satz mit Modalverb ist richtig?', options: [
            'Können Sie mir sagen, wo muss ich unterschreiben?',
            'Können Sie mir sagen, wo ich unterschreiben muss?',
            'Können Sie mir sagen, wo ich muss unterschreiben?'
          ], correctIndex: 1, explanation: 'Das Modalverb steht am Ende.' },
        { question: 'Was gibt „dass“ weiter?', options: ['eine Frage', 'eine Aussage', 'eine Bitte'], correctIndex: 1, explanation: '„ob“ gibt eine Frage weiter.' },
        { question: 'Welcher Satz im Perfekt ist richtig?', options: [
            'Ich möchte wissen, ob sie hat angerufen.',
            'Ich möchte wissen, ob sie angerufen hat.',
            'Ich möchte wissen, ob angerufen sie hat.'
          ], correctIndex: 1, explanation: 'Das Hilfsverb schließt den Satz.' },
        { question: 'Welches Wort passt für eine Sache?', options: ['mit wem', 'worüber', 'für wen'], correctIndex: 1, explanation: 'wo + r + über.' },
        { question: 'Welche Frage klingt am höflichsten?', options: [
            'Wann kommt die Antwort?',
            'Können Sie mir sagen, wann die Antwort kommt?',
            'Antwort wann?'
          ], correctIndex: 1, explanation: 'Die indirekte Frage ist freundlicher.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag höflich: Ist das Büro geöffnet? (mit „Können Sie mir sagen“)', correctAnswer: 'Können Sie mir sagen, ob das Büro geöffnet ist?', explanation: 'Eine Ja/Nein-Frage → „ob“, das Verb am Ende.' },
        { prompt: 'Gib weiter: „Ist der Termin noch frei?“ (Sie fragt …)', correctAnswer: 'Sie fragt, ob der Termin noch frei ist.', explanation: 'Ohne W-Wort brauchst du „ob“.' },
        { prompt: 'Gib weiter: „Wann beginnt die Sprechstunde?“ (Er fragt …)', correctAnswer: 'Er fragt, wann die Sprechstunde beginnt.', explanation: 'Das W-Wort bleibt.' },
        { prompt: 'Frag höflich: Wo muss ich unterschreiben?', correctAnswer: 'Können Sie mir sagen, wo ich unterschreiben muss?', explanation: 'Das Modalverb steht am Ende.' },
        { prompt: 'Gib weiter: Er fragt: „Hast du morgen Zeit?“', correctAnswer: 'Er fragt, ob ich morgen Zeit habe.', explanation: 'Die Pronomen ändern sich.' },
        { prompt: 'Sag: Du weißt nicht, warum die Antwort so lange dauert.', correctAnswer: 'Ich weiß nicht, warum die Antwort so lange dauert.', explanation: 'Das W-Wort bleibt vorn.' },
        { prompt: 'Frag höflich: Wie lange dauert das?', correctAnswer: 'Können Sie mir sagen, wie lange das dauert?', explanation: '„wie lange“ bleibt vorn.' },
        { prompt: 'Sag: Du möchtest wissen: Hat sie schon angerufen?', correctAnswer: 'Ich möchte wissen, ob sie schon angerufen hat.', explanation: 'Im Perfekt schließt das Hilfsverb.' },
        { prompt: 'Gib weiter: „Können wir den Termin verschieben?“ (Sie fragt …)', correctAnswer: 'Sie fragt, ob wir den Termin verschieben können.', explanation: 'Das Modalverb steht am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Ja/Nein-Frage weitergeben', back: 'ob + Verb am Ende' },
      { front: 'Wann beginnt es? (weitergeben)', back: 'Ich weiß nicht, wann es beginnt.' },
      { front: 'W-Frage weitergeben', back: 'Das W-Wort bleibt: wann, wo, warum, wie.' },
      { front: 'Die Wortstellung', back: 'Das Verb steht immer am Ende.' },
      { front: 'Komma', back: 'Vor der indirekten Frage steht ein Komma.' },
      { front: 'Fragezeichen', back: 'Nur wenn der ganze Satz eine Frage ist.' },
      { front: '„ob“ oder „wenn“?', back: '„ob“ ist eine Frage, „wenn“ eine Bedingung.' },
      { front: 'Mit Präposition', back: 'mit wem, für wen, worüber' },
      { front: 'Pronomen', back: 'Er fragt: „Hast du Zeit?“ → ob ich Zeit habe.' },
      { front: 'Höflich fragen', back: 'Können Sie mir sagen, wann …?' },
      { front: 'Im Perfekt', back: 'ob sie schon angerufen hat' },
      { front: '„dass“ oder „ob“?', back: '„dass“ = Aussage. „ob“ = Frage.' }
    ],
    relatedTopics: ['b1-indirect-questions-review', 'b1-reported-speech-dass', 'b1-formal-emails-complaints', 'b1-appointments-symptoms-bureaucracy']
  }),
  createB1Topic({
    id: 'b1-everyday-opinions-agreement',
    category: 'Everyday Structures',
    title: 'Die eigene Meinung sagen — und zustimmen',
    shortDescription: 'Meinung, Zustimmung, höflicher Widerspruch — und immer mit einem Grund.',
    whyItMatters: 'Auf B1 musst du sagen, was du denkst, höflich reagieren und deine Meinung begründen.',
    difficulty: 'medium',
    estimatedMinutes: 34,
    prerequisites: ['b1-einerseits-text-flow', 'b1-konjunktiv-ii-polite'],
    tags: ['opinions', 'speaking', 'politeness', 'Diskussion'],
    lesson: {
      overview: 'Beim Sprechen zählt nicht nur die Grammatik. Du brauchst feste Ausdrücke, um höflich zuzustimmen oder zu widersprechen.',
      coreRule: 'Meinung + Grund: Ich finde, dass … / Meiner Meinung nach … / Ich stimme zu, weil … / Ich sehe das anders, denn …',
      detailedExplanation: [
        'In der mündlichen B1-Prüfung diskutierst du mit einem Partner. Dafür brauchst du feste Ausdrücke.',
        'Es gibt drei Situationen: die eigene Meinung sagen, zustimmen und widersprechen.',
        '„Ich finde/glaube/denke, dass …“ — danach steht ein dass-Satz mit dem Verb am Ende.',
        'Du kannst „dass“ auch weglassen: Ich finde, der Kurs ist praktisch. Dann bleibt die Wortstellung normal.',
        '„Meiner Meinung nach“ steht auf Position 1 — danach kommt sofort das Verb.',
        'Gleich funktionieren „Ich bin der Meinung, dass …“ und „Aus meiner Sicht …“.',
        'Für eine starke Meinung: Ich bin davon überzeugt, dass … / Ich halte das für …',
        '„Ich stimme dir/Ihnen zu“ heißt: Ich habe die gleiche Meinung.',
        '„zustimmen“ ist trennbar. Die Vorsilbe „zu“ steht am Ende: Ich stimme Ihnen zu.',
        'Es steht mit dem Dativ: Ich stimme dir zu, ich stimme Ihnen zu.',
        'Weitere Wege zuzustimmen: Da haben Sie recht. / Das sehe ich genauso. / Genau!',
        '„Ich sehe das anders“ ist die höfliche Art zu widersprechen.',
        'Sag nicht „Du bist falsch“. Das klingt hart. Widersprich der Idee, nicht der Person.',
        'Ein sehr guter Trick: Erst loben, dann widersprechen.',
        'Beispiel: Das ist ein guter Punkt. Trotzdem sehe ich das anders.',
        'Der Konjunktiv II macht alles weicher: Ich würde sagen … / Da wäre ich vorsichtig.',
        'Nenne auf B1 IMMER einen Grund: mit weil, denn, deshalb oder aus diesem Grund.',
        'Eine Meinung ohne Grund bekommt in der Prüfung weniger Punkte.',
        'Nützlich für ein Gespräch: Was meinst du dazu? / Wie sehen Sie das?',
        'So gibst du das Wort weiter und zeigst, dass du zuhörst.',
        'Achte auf du und Sie. In der Prüfung siezt du deinen Partner meistens nicht.'
      ],
      structurePatterns: [
        'Ich finde/glaube/denke, dass + … + Verb',
        'Meiner Meinung nach + Verb + Subjekt …',
        'Ich stimme dir/Ihnen zu, weil + … + Verb',
        'Ich sehe das anders, denn + Subjekt + Verb …',
        'Ich bin der Meinung, dass + … + Verb',
        'Aus meiner Sicht + Verb + Subjekt …',
        'Das ist ein guter Punkt. Trotzdem + Verb + Subjekt …',
        'Was meinst du dazu? / Wie sehen Sie das?'
      ],
      memoryTips: [
        'Meinung ohne Grund ist auf B1 zu wenig.',
        'Nach „Meiner Meinung nach“ kommt sofort das Verb.',
        'Widersprich der Idee — nicht der Person.',
        '„zustimmen“ ist trennbar und steht mit dem Dativ.',
        'Erst loben, dann widersprechen — das ist der höfliche Weg.',
        'Der Konjunktiv II macht jeden Satz weicher.'
      ],
      commonMistakes: [
        { mistake: '„Ich bin einverstanden“ mit falschem Verb mischen.', whyWrong: 'Das Verb heißt „zustimmen“ und ist trennbar.', correctForm: 'Ich stimme zu.' },
        { mistake: '„Meiner Meinung nach die Miete ist zu hoch“ sagen.', whyWrong: 'Der Ausdruck steht auf Position 1 — danach kommt das Verb.', correctForm: 'Meiner Meinung nach ist die Miete zu hoch.' },
        { mistake: '„Ich finde, dass ist gut“ sagen.', whyWrong: 'Der dass-Satz braucht ein Subjekt, und das Verb steht am Ende.', correctForm: 'Ich finde, dass das gut ist.' },
        { mistake: '„Ich stimme dich zu“ sagen.', whyWrong: '„zustimmen“ steht mit dem Dativ.', correctForm: 'Ich stimme dir zu.' },
        { mistake: '„Du bist falsch“ sagen.', whyWrong: 'Das klingt hart und persönlich.', correctForm: 'Ich sehe das anders.' },
        { mistake: 'Eine Meinung ohne Grund geben.', whyWrong: 'Auf B1 wird immer eine Begründung erwartet.', correctForm: 'Ich finde das gut, weil es Zeit spart.' },
        { mistake: '„Ich stimme zu dir“ sagen.', whyWrong: 'Die Vorsilbe „zu“ steht am Satzende.', correctForm: 'Ich stimme dir zu.' }
      ],
      examples: [
        { german: 'Ich finde, dass der Kurs sehr praktisch ist.', english: 'Nach „dass“ steht „ist“ am Ende.', breakdown: 'Meinung + dass-Satz.' },
        { german: 'Meiner Meinung nach sollte die Stadt mehr Wohnungen bauen.', english: 'Nach dem Ausdruck kommt sofort das Verb.', breakdown: 'Position 1 + Verb.' },
        { german: 'Ich stimme Ihnen zu, weil die Lösung fair ist.', english: '„zustimmen“ ist trennbar — und der Grund folgt mit „weil“.', breakdown: 'zustimmen + weil-Satz.' },
        { german: 'Ich sehe das anders, denn die Kosten sind zu hoch.', english: 'Höflicher Widerspruch mit einem Grund.', breakdown: 'Widerspruch + denn.' },
        { german: 'Das ist ein guter Punkt. Trotzdem habe ich eine andere Meinung.', english: 'Erst loben, dann widersprechen — das klingt sehr höflich.', breakdown: 'trotzdem + Verb.' },
        { german: 'Ich bin davon überzeugt, dass Deutsch im Alltag wichtig ist.', english: 'Das ist eine starke Meinung.', breakdown: 'überzeugt sein + dass-Satz.' },
        { german: 'Ich finde, der Kurs ist zu teuer.', english: 'Ohne „dass“ bleibt die Wortstellung normal.', breakdown: 'Variante ohne dass.' },
        { german: 'Aus meiner Sicht ist der Preis zu hoch.', english: 'Auch dieser Ausdruck besetzt Position 1.', breakdown: 'Position 1 + Verb.' },
        { german: 'Ich bin der Meinung, dass wir mehr Zeit brauchen.', english: 'Eine formellere Variante von „ich finde“.', breakdown: 'Meinung + dass-Satz.' },
        { german: 'Da haben Sie völlig recht.', english: 'Eine kurze, freundliche Zustimmung.', breakdown: 'recht haben.' },
        { german: 'Das sehe ich genauso.', english: 'Sehr natürlich im Gespräch.', breakdown: 'Zustimmung ohne dass-Satz.' },
        { german: 'Ich stimme dir zu, aber ich habe noch eine Frage.', english: 'Zustimmung plus Einschränkung.', breakdown: 'zustimmen + aber.' },
        { german: 'Ich würde sagen, dass beide Lösungen gut sind.', english: 'Der Konjunktiv II macht die Meinung weicher.', breakdown: 'würde + Infinitiv.' },
        { german: 'Da wäre ich vorsichtig.', english: 'Ein sehr höflicher Zweifel.', breakdown: 'Konjunktiv II von sein.' },
        { german: 'Ich halte den Vorschlag für sinnvoll.', english: 'Die Wendung heißt „halten für“.', breakdown: 'halten + Akkusativ + für.' },
        { german: 'Was meinst du dazu?', english: 'So gibst du das Wort weiter.', breakdown: 'Frage an den Partner.' },
        { german: 'Wie sehen Sie das?', english: 'Die formelle Variante derselben Frage.', breakdown: 'Sie-Form.' },
        { german: 'Ich finde das gut, weil es viel Zeit spart.', english: 'Meinung plus Grund — genau das erwartet die Prüfung.', breakdown: 'Meinung + weil-Satz.' }
      ],
      comparisons: [
        { concept: '„Ich finde“ oder „Meiner Meinung nach“?', explanation: 'Nach „Ich finde“ folgt ein dass-Satz. Nach „Meiner Meinung nach“ kommt sofort das Verb.' },
        { concept: 'Mit oder ohne „dass“?', explanation: 'Ich finde, dass der Kurs gut ist. / Ich finde, der Kurs ist gut. Beides ist richtig.' },
        { concept: '„zustimmen“ oder „einverstanden sein“?', explanation: 'Ich stimme Ihnen zu (Dativ). Ich bin mit dem Vorschlag einverstanden (mit + Dativ).' },
        { concept: 'Hart oder höflich?', explanation: '„Du bist falsch“ ist hart. „Ich sehe das anders“ ist höflich.' },
        { concept: 'Indikativ oder Konjunktiv II?', explanation: 'Ich sage … ist direkt. Ich würde sagen … klingt weicher und höflicher.' }
      ],
      quickSummary: [
        'Benutze feste Ausdrücke für deine Meinung.',
        'Im dass-Satz steht das Verb am Ende.',
        'Ohne „dass“ bleibt die Wortstellung normal.',
        'Nach „Meiner Meinung nach“ kommt das Verb.',
        '„zustimmen“ ist trennbar und steht mit dem Dativ.',
        'Widersprich der Idee, nicht der Person.',
        'Erst loben, dann widersprechen.',
        'Der Konjunktiv II macht alles weicher.',
        'Nenne immer einen Grund.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Meiner Meinung nach die Idee ist gut.“', answer: 'Meiner Meinung nach ist die Idee gut.', explanation: 'Nach dem Ausdruck auf Position 1 kommt das Verb.' },
        { question: 'Wo steht das Verb nach „Ich finde, dass …“?', answer: 'Am Ende.', explanation: 'Ich finde, dass der Kurs gut ist.' },
        { question: 'Welchen Fall verlangt „zustimmen“?', answer: 'Den Dativ.', explanation: 'Ich stimme dir zu.' },
        { question: 'Wo steht die Vorsilbe von „zustimmen“?', answer: 'Am Satzende.', explanation: 'Ich stimme Ihnen zu.' },
        { question: 'Wie widersprichst du höflich?', answer: 'Ich sehe das anders.', explanation: 'Widersprich der Idee, nicht der Person.' },
        { question: 'Was fehlt bei einer Meinung ohne „weil“?', answer: 'Der Grund.', explanation: 'Auf B1 wird immer eine Begründung erwartet.' },
        { question: 'Kannst du „dass“ weglassen?', answer: 'Ja.', explanation: 'Dann bleibt die Wortstellung normal.' },
        { question: 'Wie machst du eine Meinung weicher?', answer: 'Mit dem Konjunktiv II.', explanation: 'Ich würde sagen …' },
        { question: 'Wie lautet der höfliche Trick beim Widerspruch?', answer: 'Erst loben, dann widersprechen.', explanation: 'Das ist ein guter Punkt. Trotzdem …' },
        { question: 'Wie gibst du das Wort weiter?', answer: 'Was meinst du dazu?', explanation: 'Formell: Wie sehen Sie das?' },
        { question: 'Wie lautet die Wendung mit „halten“?', answer: 'halten für', explanation: 'Ich halte den Vorschlag für sinnvoll.' },
        { question: 'Korrigiere: „Ich stimme dich zu.“', answer: 'Ich stimme dir zu.', explanation: '„zustimmen“ steht mit dem Dativ.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich stimme Ihnen ___, weil Sie recht haben.', answer: 'zu', explanation: 'Das Verb heißt „zustimmen“ — die Vorsilbe steht am Ende.' },
        { sentence: 'Ich finde, dass der Kurs sehr praktisch ___. (sein)', answer: 'ist', explanation: 'Im dass-Satz steht das Verb am Ende.' },
        { sentence: 'Meiner Meinung nach ___ die Stadt mehr Wohnungen bauen. (sollen)', answer: 'sollte', explanation: 'Position 1, dann das Modalverb.' },
        { sentence: 'Ich sehe das anders, ___ die Kosten sind zu hoch. (Grund)', answer: 'denn', explanation: 'Nach „denn“ bleibt das Verb auf Position 2.' },
        { sentence: 'Ich stimme ___ zu. (du, Dativ)', answer: 'dir', explanation: '„zustimmen“ verlangt den Dativ.' },
        { sentence: 'Aus meiner ___ ist der Preis zu hoch.', answer: 'Sicht', explanation: 'Der Ausdruck heißt „aus meiner Sicht“.' },
        { sentence: 'Ich bin der ___, dass wir mehr Zeit brauchen.', answer: 'Meinung', explanation: 'Eine formellere Variante von „ich finde“.' },
        { sentence: 'Da haben Sie völlig ___.', answer: 'recht', explanation: 'Die Wendung heißt „recht haben“.' },
        { sentence: 'Ich ___ den Vorschlag für sinnvoll. (halten)', answer: 'halte', explanation: 'Die Wendung heißt „halten für“.' },
        { sentence: 'Ich ___ sagen, dass beide Lösungen gut sind. (Konjunktiv II von werden)', answer: 'würde', explanation: 'Der Konjunktiv II macht es weicher.' },
        { sentence: 'Das ist ein guter Punkt. ___ sehe ich das anders. (Gegensatz)', answer: 'Trotzdem', explanation: 'Erst loben, dann widersprechen.' },
        { sentence: 'Ich finde das gut, ___ es viel Zeit spart. (Grund, Nebensatz)', answer: 'weil', explanation: 'Meinung plus Grund.' },
        { sentence: 'Ich bin davon überzeugt, ___ Deutsch wichtig ist.', answer: 'dass', explanation: 'Nach „überzeugt sein“ folgt ein dass-Satz.' },
        { sentence: 'Wie ___ Sie das? (sehen)', answer: 'sehen', explanation: 'So gibst du das Wort weiter.' }
      ],
      multipleChoice: [
        { question: 'Wie widersprichst du höflich?', options: ['Du bist falsch.', 'Ich sehe das anders.', 'Das ist schlecht.'], correctIndex: 1, explanation: '„Ich sehe das anders“ ist freundlich und respektvoll.' },
        { question: 'Welcher Satz mit „Meiner Meinung nach“ ist richtig?', options: [
            'Meiner Meinung nach die Idee ist gut.',
            'Meiner Meinung nach ist die Idee gut.',
            'Meiner Meinung nach gut die Idee ist.'
          ], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welcher Satz mit „Ich finde“ ist richtig?', options: [
            'Ich finde, dass der Kurs ist gut.',
            'Ich finde, dass der Kurs gut ist.',
            'Ich finde, dass ist der Kurs gut.'
          ], correctIndex: 1, explanation: 'Im dass-Satz steht das Verb am Ende.' },
        { question: 'Welchen Fall verlangt „zustimmen“?', options: ['Akkusativ', 'Dativ', 'Genitiv'], correctIndex: 1, explanation: 'Ich stimme dir zu.' },
        { question: 'Welcher Satz mit „zustimmen“ ist richtig?', options: [
            'Ich stimme dich zu.',
            'Ich stimme dir zu.',
            'Ich stimme zu dir.'
          ], correctIndex: 1, explanation: 'Dativ, und die Vorsilbe steht am Ende.' },
        { question: 'Was fehlt bei einer Meinung ohne „weil“?', options: ['das Subjekt', 'der Grund', 'das Verb'], correctIndex: 1, explanation: 'Auf B1 wird eine Begründung erwartet.' },
        { question: 'Welcher Satz ohne „dass“ ist richtig?', options: [
            'Ich finde, der Kurs gut ist.',
            'Ich finde, der Kurs ist gut.',
            'Ich finde, ist der Kurs gut.'
          ], correctIndex: 1, explanation: 'Ohne „dass“ bleibt die Wortstellung normal.' },
        { question: 'Wie machst du eine Meinung weicher?', options: [
            'mit dem Konjunktiv II',
            'mit dem Perfekt',
            'mit dem Passiv'
          ], correctIndex: 0, explanation: 'Ich würde sagen …' },
        { question: 'Welche Reihenfolge ist beim höflichen Widerspruch am besten?', options: [
            'erst widersprechen, dann loben',
            'erst loben, dann widersprechen',
            'nur widersprechen'
          ], correctIndex: 1, explanation: 'Das ist ein guter Punkt. Trotzdem …' },
        { question: 'Welche Wendung ist richtig?', options: [
            'Ich halte den Vorschlag für sinnvoll.',
            'Ich halte den Vorschlag als sinnvoll.',
            'Ich halte den Vorschlag zu sinnvoll.'
          ], correctIndex: 0, explanation: 'Die Wendung heißt „halten für“.' },
        { question: 'Wie stimmst du kurz zu?', options: ['Das sehe ich genauso.', 'Das ist mir egal.', 'Ich verstehe nicht.'], correctIndex: 0, explanation: 'Kurz und freundlich.' },
        { question: 'Wie gibst du das Wort formell weiter?', options: [
            'Was meinst du dazu?',
            'Wie sehen Sie das?',
            'Sag was!'
          ], correctIndex: 1, explanation: 'Die Sie-Form ist formeller.' },
        { question: 'Welcher Ausdruck zeigt eine starke Meinung?', options: [
            'Vielleicht.',
            'Ich bin davon überzeugt, dass …',
            'Ich weiß nicht.'
          ], correctIndex: 1, explanation: 'überzeugt sein plus dass-Satz.' },
        { question: 'Welcher Ausdruck zeigt einen höflichen Zweifel?', options: [
            'Da wäre ich vorsichtig.',
            'Das stimmt nicht.',
            'Nein.'
          ], correctIndex: 0, explanation: 'Der Konjunktiv II macht es weich.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag deine Meinung: Die Lösung ist fair. (mit „Ich finde, dass …“)', correctAnswer: 'Ich finde, dass die Lösung fair ist.', explanation: '„dass“ schickt „ist“ ans Ende.' },
        { prompt: 'Sag deine Meinung: Die Stadt soll mehr Wohnungen bauen. (mit „Meiner Meinung nach“)', correctAnswer: 'Meiner Meinung nach sollte die Stadt mehr Wohnungen bauen.', explanation: 'Position 1, dann das Modalverb.' },
        { prompt: 'Stimm zu: Die Lösung ist fair. (mit „Ich stimme Ihnen zu“)', correctAnswer: 'Ich stimme Ihnen zu, weil die Lösung fair ist.', explanation: 'Zustimmung plus Grund.' },
        { prompt: 'Widersprich höflich: Die Kosten sind zu hoch. (mit „Ich sehe das anders“)', correctAnswer: 'Ich sehe das anders, denn die Kosten sind zu hoch.', explanation: 'Widerspruch plus Grund.' },
        { prompt: 'Lobe erst, dann widersprich. (mit „Trotzdem“)', correctAnswer: 'Das ist ein guter Punkt. Trotzdem sehe ich das anders.', explanation: 'Nach „Trotzdem“ kommt das Verb.' },
        { prompt: 'Sag es weicher: Beide Lösungen sind gut. (mit „Ich würde sagen“)', correctAnswer: 'Ich würde sagen, dass beide Lösungen gut sind.', explanation: 'Der Konjunktiv II macht es höflich.' },
        { prompt: 'Sag es ohne „dass“: Der Kurs ist zu teuer. (mit „Ich finde“)', correctAnswer: 'Ich finde, der Kurs ist zu teuer.', explanation: 'Ohne „dass“ bleibt die Wortstellung normal.' },
        { prompt: 'Sag deine Meinung mit „halten für“: Der Vorschlag ist sinnvoll.', correctAnswer: 'Ich halte den Vorschlag für sinnvoll.', explanation: 'halten plus Akkusativ plus für.' },
        { prompt: 'Sag deine Meinung mit Grund: Das ist gut. Es spart Zeit. (mit „weil“)', correctAnswer: 'Ich finde das gut, weil es Zeit spart.', explanation: 'Meinung plus Grund.' }
      ]
    },
    reviewCards: [
      { front: 'Höflich zustimmen (formell)', back: 'Ich stimme Ihnen zu.' },
      { front: 'Meine Meinung ist …', back: 'Meiner Meinung nach …' },
      { front: 'Meinung mit dass-Satz', back: 'Ich finde, dass der Kurs gut ist.' },
      { front: 'Ohne „dass“', back: 'Ich finde, der Kurs ist gut. — auch richtig.' },
      { front: '„zustimmen“', back: 'Trennbar und mit Dativ: Ich stimme dir zu.' },
      { front: 'Höflich widersprechen', back: 'Ich sehe das anders.' },
      { front: 'Der höfliche Trick', back: 'Erst loben, dann widersprechen.' },
      { front: 'Weicher machen', back: 'Ich würde sagen … / Da wäre ich vorsichtig.' },
      { front: 'Starke Meinung', back: 'Ich bin davon überzeugt, dass …' },
      { front: 'halten für', back: 'Ich halte den Vorschlag für sinnvoll.' },
      { front: 'Das Wort weitergeben', back: 'Was meinst du dazu? / Wie sehen Sie das?' },
      { front: 'Für die Prüfung', back: 'Jede Meinung braucht einen Grund.' }
    ],
    relatedTopics: ['b1-einerseits-text-flow', 'b1-reported-speech-dass', 'b1-formal-emails-complaints', 'b1-everyday-advice']
  }),
  createB1Topic({
    id: 'b1-formal-emails-complaints',
    category: 'Everyday Structures',
    title: 'Formelle E-Mails und Beschwerden',
    shortDescription: 'Höflich schreiben — an den Vermieter, ans Amt, an die Bank und an den Kundenservice.',
    whyItMatters: 'In Deutschland brauchst du geschriebenes Deutsch für Vermieter, Ämter, Banken, Versicherungen und den Kundenservice.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['b1-konjunktiv-ii-polite', 'b1-passive-present-praeteritum', 'b1-connectors-addition-limitation'],
    tags: ['formal writing', 'complaints', 'email', 'Behörden'],
    lesson: {
      overview: 'Eine formelle E-Mail hat immer den gleichen Bauplan: höfliche Anrede, klares Problem, höfliche Bitte, formeller Schluss.',
      coreRule: 'Nenne den Grund, beschreibe das Problem ruhig, bitte höflich um etwas — und schließe mit einer festen Grußformel.',
      detailedExplanation: [
        'Formelle E-Mails folgen in Deutschland einem festen Bauplan. Wenn du ihn kennst, wird jede E-Mail leicht.',
        'Der Bauplan hat vier Teile: Anrede, Grund, Bitte und Gruß.',
        'Beginne mit „Sehr geehrte Damen und Herren“. Kennst du den Namen, schreibe „Sehr geehrte Frau …“ / „Sehr geehrter Herr …“.',
        'Nach der Anrede steht ein Komma. Danach schreibst du klein weiter.',
        'Der erste Satz nennt den Grund: Hiermit möchte ich einen Termin vereinbaren.',
        'Ordne deine Information mit hiermit, bezüglich, leider und daher.',
        '„bezüglich“ nennt das Thema und steht mit dem Genitiv: bezüglich meiner Rechnung.',
        'Einfacher geht auch „wegen“ oder „zu“: Ich schreibe wegen meiner Rechnung.',
        'Beschreibe eine Beschwerde ruhig und sachlich: Die Heizung funktioniert seit Montag nicht.',
        'Nenne Fakten: Was ist passiert, seit wann und welche Nummer hat dein Vorgang?',
        'Schreib nicht wütend. „Leider“ reicht. Ein sachlicher Ton wirkt stärker.',
        'Das Passiv hilft, wenn die Person egal ist: Mein Antrag wurde noch nicht bearbeitet.',
        'Bitte höflich mit könnten, würden, „ich bitte Sie“ oder „ich wäre Ihnen dankbar“.',
        'Der Konjunktiv II ist hier das wichtigste Werkzeug: Könnten Sie mir bitte …?',
        'Sehr höflich: Ich wäre Ihnen dankbar, wenn Sie mir eine Bestätigung schicken könnten.',
        'Setz auch eine Frist, wenn nötig: bis zum 15. März, innerhalb von zwei Wochen.',
        'Schließe mit „Mit freundlichen Grüßen“. Danach kommt kein Komma.',
        'In der letzten Zeile steht dein Name.',
        'Benutze immer die Sie-Form. Auch Possessivartikel werden großgeschrieben: Ihre Antwort.',
        'Ein guter Schlusssatz: Vielen Dank im Voraus für Ihre Hilfe.',
        'Für die B1-Prüfung reicht ein kurzer, klarer Text mit diesen vier Teilen.'
      ],
      structurePatterns: [
        'Sehr geehrte Damen und Herren,',
        'Hiermit möchte ich …',
        'Leider + Verb + Subjekt …',
        'Ich wäre Ihnen dankbar, wenn + … + Verb',
        'Mit freundlichen Grüßen',
        'Könnten Sie mir bitte … ?',
        'Bezüglich + Genitiv + Verb + Subjekt …',
        'Vielen Dank im Voraus für Ihre Hilfe.'
      ],
      memoryTips: [
        'Der Bauplan: Grund — Fakten — Bitte — Gruß.',
        '„Leider“ reicht völlig. Du musst nicht wütend klingen.',
        'Der Konjunktiv II macht jede Bitte höflich.',
        'Nach der Anrede steht ein Komma, danach schreibst du klein weiter.',
        'Nach „Mit freundlichen Grüßen“ steht kein Komma.',
        'Sie, Ihnen und Ihre schreibst du immer groß.'
      ],
      commonMistakes: [
        { mistake: '„Hallo Amt“ schreiben.', whyWrong: 'An eine Behörde schreibst du mit einer formellen Anrede.', correctForm: 'Sehr geehrte Damen und Herren,' },
        { mistake: '„Ich will, dass Sie sofort antworten“ schreiben.', whyWrong: 'Das ist für eine formelle Bitte viel zu direkt.', correctForm: 'Ich wäre Ihnen dankbar, wenn Sie mir bald antworten könnten.' },
        { mistake: '„Mit freundliche Grüße“ schreiben.', whyWrong: 'Die feste Formel steht im Dativ Plural.', correctForm: 'Mit freundlichen Grüßen' },
        { mistake: 'Nach der Anrede großschreiben.', whyWrong: 'Nach dem Komma geht der Satz klein weiter.', correctForm: 'Sehr geehrte Damen und Herren, hiermit möchte ich …' },
        { mistake: '„Sehr geehrte Herr Müller“ schreiben.', whyWrong: 'Bei einem Mann heißt es „Sehr geehrter Herr“.', correctForm: 'Sehr geehrter Herr Müller,' },
        { mistake: 'In einer Beschwerde wütend schreiben.', whyWrong: 'Ein sachlicher Ton wirkt stärker und professioneller.', correctForm: 'Leider funktioniert die Heizung seit Montag nicht.' },
        { mistake: '„ihre Antwort“ klein schreiben.', whyWrong: 'In der Sie-Form wird der Possessivartikel großgeschrieben.', correctForm: 'Vielen Dank für Ihre Antwort.' }
      ],
      examples: [
        { german: 'Sehr geehrte Damen und Herren, hiermit möchte ich einen Termin vereinbaren.', english: 'Die formelle Anrede und gleich der Grund.', breakdown: 'Anrede + Zweck.' },
        { german: 'Leider funktioniert die Heizung seit Montag nicht.', english: 'Ruhig und sachlich — mit „seit“ für den Zeitraum.', breakdown: 'Leider + Verb auf Position 2.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir eine Bestätigung schicken könnten.', english: 'Der Konjunktiv II macht die Bitte sehr höflich.', breakdown: 'wäre + wenn-Satz mit könnten.' },
        { german: 'Bezüglich meiner Rechnung habe ich eine Frage.', english: '„Bezüglich“ nennt das Thema — sehr formell.', breakdown: 'bezüglich + Genitiv.' },
        { german: 'Daher bitte ich Sie um eine schnelle Rückmeldung.', english: '„Daher“ verbindet den Grund mit der Bitte.', breakdown: 'daher + Verb auf Position 2.' },
        { german: 'Mit freundlichen Grüßen', english: 'Die normale formelle Grußformel am Schluss.', breakdown: 'feste Formel im Dativ Plural.' },
        { german: 'Sehr geehrter Herr Müller, ich schreibe Ihnen wegen meines Vertrags.', english: 'Bei einem Mann heißt es „Sehr geehrter Herr“.', breakdown: 'Anrede maskulin.' },
        { german: 'Könnten Sie mir bitte einen neuen Termin geben?', english: 'Der Konjunktiv II als direkte, höfliche Bitte.', breakdown: 'könnten + Infinitiv am Ende.' },
        { german: 'Mein Antrag wurde leider noch nicht bearbeitet.', english: 'Das Passiv nennt keine Person — sehr sachlich.', breakdown: 'wurde + Partizip.' },
        { german: 'Ich bitte Sie um eine Antwort bis zum 15. März.', english: 'So setzt du höflich eine Frist.', breakdown: 'bitten um + Akkusativ.' },
        { german: 'Vielen Dank im Voraus für Ihre Hilfe.', english: 'Ein freundlicher Schlusssatz vor dem Gruß.', breakdown: 'feste Wendung.' },
        { german: 'Ich habe bereits zweimal angerufen, leider ohne Erfolg.', english: 'Fakten statt Ärger — das wirkt stärker.', breakdown: 'sachlicher Ton.' },
        { german: 'Meine Kundennummer lautet 4711.', english: 'Nenne immer deine Nummer oder dein Aktenzeichen.', breakdown: 'wichtige Fakten.' },
        { german: 'Ich würde den Termin gern auf nächste Woche verschieben.', english: '„würde gern“ ist höflicher als „ich will“.', breakdown: 'würde + gern + Infinitiv.' },
        { german: 'Für Rückfragen stehe ich Ihnen gern zur Verfügung.', english: 'Ein sehr formeller Schlusssatz.', breakdown: 'feste Wendung.' },
        { german: 'Anbei sende ich Ihnen die Kopie meines Ausweises.', english: 'So kündigst du einen Anhang an.', breakdown: 'anbei + Verb auf Position 2.' },
        { german: 'Ich bin mit der Abrechnung leider nicht einverstanden.', english: 'Höflicher Widerspruch in einer Beschwerde.', breakdown: 'einverstanden mit + Dativ.' },
        { german: 'Sollte das Problem weiter bestehen, melde ich mich erneut.', english: 'Ein höflicher Hinweis für den nächsten Schritt.', breakdown: 'Bedingung ohne „wenn“.' }
      ],
      comparisons: [
        { concept: 'Formell oder informell?', explanation: '„Sehr geehrte Damen und Herren“ ist formell. „Hallo Anna“ schreibst du nur an Freunde.' },
        { concept: '„Sehr geehrte“ oder „Sehr geehrter“?', explanation: 'Sehr geehrte Frau Müller (feminin) — Sehr geehrter Herr Müller (maskulin).' },
        { concept: 'Direkt oder höflich?', explanation: '„Ich will eine Antwort“ ist zu direkt. „Könnten Sie mir bitte antworten?“ ist höflich.' },
        { concept: 'Aktiv oder Passiv?', explanation: 'Sie haben meinen Antrag nicht bearbeitet klingt hart. Mein Antrag wurde nicht bearbeitet klingt sachlich.' },
        { concept: '„bezüglich“ oder „wegen“?', explanation: 'Beide nennen das Thema. „bezüglich“ ist formeller, „wegen“ ist einfacher.' }
      ],
      quickSummary: [
        'Formelle E-Mails brauchen eine formelle Anrede und einen formellen Gruß.',
        'Der Bauplan: Anrede — Grund — Fakten — Bitte — Gruß.',
        'Nach der Anrede steht ein Komma, danach schreibst du klein weiter.',
        'Beschreibe die Fakten ruhig und klar.',
        'Das Passiv hilft, wenn die Person egal ist.',
        'Bitte höflich mit dem Konjunktiv II.',
        'Verbinde Grund und Bitte mit „daher“ oder „deshalb“.',
        'Sie, Ihnen und Ihre schreibst du groß.',
        'Nach „Mit freundlichen Grüßen“ steht kein Komma.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie lautet die normale formelle Grußformel am Schluss?', answer: 'Mit freundlichen Grüßen', explanation: 'Das ist die Standardformel.' },
        { question: 'Wie lautet der Bauplan einer formellen E-Mail?', answer: 'Anrede, Grund, Fakten, Bitte, Gruß.', explanation: 'Immer in dieser Reihenfolge.' },
        { question: 'Welche Anrede nimmst du ohne Namen?', answer: 'Sehr geehrte Damen und Herren,', explanation: 'Das ist die sichere Standardanrede.' },
        { question: 'Wie schreibst du an Herrn Müller?', answer: 'Sehr geehrter Herr Müller,', explanation: 'Bei einem Mann steht „geehrter“.' },
        { question: 'Was steht nach der Anrede?', answer: 'Ein Komma.', explanation: 'Danach schreibst du klein weiter.' },
        { question: 'Was steht nach „Mit freundlichen Grüßen“?', answer: 'Kein Komma.', explanation: 'Nur dein Name in der nächsten Zeile.' },
        { question: 'Welches Werkzeug macht Bitten höflich?', answer: 'Der Konjunktiv II.', explanation: 'Könnten Sie mir bitte …?' },
        { question: 'Wann hilft das Passiv?', answer: 'Wenn die Person egal ist.', explanation: 'Mein Antrag wurde nicht bearbeitet.' },
        { question: 'Wie klingt eine gute Beschwerde?', answer: 'Ruhig und sachlich.', explanation: '„Leider“ reicht völlig.' },
        { question: 'Wie schreibst du „Ihre Antwort“ in der Sie-Form?', answer: 'Groß.', explanation: 'Sie, Ihnen und Ihre schreibst du groß.' },
        { question: 'Wie setzt du höflich eine Frist?', answer: 'Ich bitte Sie um eine Antwort bis zum …', explanation: 'Auch „innerhalb von zwei Wochen“ passt.' },
        { question: 'Welchen Fall verlangt „bezüglich“?', answer: 'Den Genitiv.', explanation: 'bezüglich meiner Rechnung.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich wäre Ihnen dankbar, wenn Sie mir antworten ___.', answer: 'könnten', explanation: '„könnten“ macht die Bitte höflich.' },
        { sentence: 'Sehr ___ Damen und Herren, hiermit möchte ich einen Termin vereinbaren.', answer: 'geehrte', explanation: 'Die feste Anrede ohne Namen.' },
        { sentence: 'Sehr ___ Herr Müller, ich schreibe Ihnen wegen meines Vertrags.', answer: 'geehrter', explanation: 'Bei einem Mann steht „geehrter“.' },
        { sentence: '___ funktioniert die Heizung seit Montag nicht.', answer: 'Leider', explanation: 'Nach „Leider“ kommt sofort das Verb.' },
        { sentence: 'Mit freundlichen ___', answer: 'Grüßen', explanation: 'Die feste Formel steht im Dativ Plural.' },
        { sentence: '___ meiner Rechnung habe ich eine Frage. (formell, Genitiv)', answer: 'Bezüglich', explanation: '„bezüglich“ nennt das Thema.' },
        { sentence: '___ bitte ich Sie um eine schnelle Rückmeldung. (Folge)', answer: 'Daher', explanation: '„Daher“ verbindet Grund und Bitte.' },
        { sentence: 'Mein Antrag ___ leider noch nicht bearbeitet. (werden, Präteritum Passiv)', answer: 'wurde', explanation: 'Das Passiv klingt sachlich.' },
        { sentence: '___ Sie mir bitte einen neuen Termin geben? (können, Konjunktiv II)', answer: 'Könnten', explanation: 'Eine direkte, höfliche Bitte.' },
        { sentence: 'Vielen Dank im ___ für Ihre Hilfe.', answer: 'Voraus', explanation: 'Eine feste Wendung.' },
        { sentence: 'Ich bitte Sie ___ eine Antwort bis zum 15. März.', answer: 'um', explanation: 'Die Wendung heißt „bitten um“.' },
        { sentence: '___ sende ich Ihnen die Kopie meines Ausweises. (Anhang)', answer: 'Anbei', explanation: 'So kündigst du einen Anhang an.' },
        { sentence: 'Ich bin mit der Abrechnung leider nicht ___.', answer: 'einverstanden', explanation: 'einverstanden mit + Dativ.' },
        { sentence: 'Für Rückfragen stehe ich Ihnen gern zur ___.', answer: 'Verfügung', explanation: 'Ein sehr formeller Schlusssatz.' }
      ],
      multipleChoice: [
        { question: 'Welche Anrede ist formell?', options: ['Hey Leute,', 'Sehr geehrte Damen und Herren,', 'Hallo Amt,'], correctIndex: 1, explanation: 'So schreibst du, wenn du den Namen nicht kennst.' },
        { question: 'Wie schreibst du an Herrn Müller?', options: ['Sehr geehrte Herr Müller,', 'Sehr geehrter Herr Müller,', 'Sehr geehrtes Herr Müller,'], correctIndex: 1, explanation: 'Bei einem Mann steht „geehrter“.' },
        { question: 'Welche Grußformel ist richtig?', options: ['Mit freundliche Grüße', 'Mit freundlichen Grüßen', 'Mit freundlicher Gruß'], correctIndex: 1, explanation: 'Die Formel steht im Dativ Plural.' },
        { question: 'Was steht direkt nach der Anrede?', options: ['ein Punkt', 'ein Komma', 'ein Ausrufezeichen'], correctIndex: 1, explanation: 'Danach schreibst du klein weiter.' },
        { question: 'Welche Bitte ist höflich?', options: [
            'Ich will sofort eine Antwort.',
            'Könnten Sie mir bitte antworten?',
            'Antworten Sie jetzt.'
          ], correctIndex: 1, explanation: 'Der Konjunktiv II macht die Bitte höflich.' },
        { question: 'Welcher Satz klingt am sachlichsten?', options: [
            'Sie haben meinen Antrag nicht bearbeitet!',
            'Mein Antrag wurde leider noch nicht bearbeitet.',
            'Ihr macht nie etwas.'
          ], correctIndex: 1, explanation: 'Das Passiv nennt keine Person.' },
        { question: 'Welchen Fall verlangt „bezüglich“?', options: ['Genitiv', 'Dativ', 'Akkusativ'], correctIndex: 0, explanation: 'bezüglich meiner Rechnung.' },
        { question: 'Wie schreibst du den Possessivartikel in der Sie-Form?', options: ['ihre Antwort', 'Ihre Antwort', 'IHRE Antwort'], correctIndex: 1, explanation: 'Sie, Ihnen und Ihre schreibst du groß.' },
        { question: 'Welcher Schlusssatz passt vor den Gruß?', options: [
            'Vielen Dank im Voraus für Ihre Hilfe.',
            'Tschüss und bis bald!',
            'Antworten Sie schnell.'
          ], correctIndex: 0, explanation: 'Freundlich und formell.' },
        { question: 'Wie kündigst du einen Anhang an?', options: [
            'Anbei sende ich Ihnen die Kopie.',
            'Guck mal ins Anhang.',
            'Die Kopie ist irgendwo.'
          ], correctIndex: 0, explanation: '„Anbei“ ist die feste Wendung.' },
        { question: 'Wie setzt du höflich eine Frist?', options: [
            'Antworten Sie bis Montag!',
            'Ich bitte Sie um eine Antwort bis Montag.',
            'Sonst gibt es Ärger.'
          ], correctIndex: 1, explanation: 'bitten um plus Akkusativ.' },
        { question: 'Welche Wendung heißt „für Fragen da sein“?', options: [
            'Für Rückfragen stehe ich Ihnen gern zur Verfügung.',
            'Fragen Sie einfach jemanden.',
            'Ich habe keine Zeit.'
          ], correctIndex: 0, explanation: 'Ein sehr formeller Schlusssatz.' },
        { question: 'Was steht nach „Mit freundlichen Grüßen“?', options: ['ein Komma', 'kein Komma', 'ein Punkt'], correctIndex: 1, explanation: 'Nur dein Name in der nächsten Zeile.' },
        { question: 'Welcher Ton passt in eine Beschwerde?', options: ['wütend', 'ruhig und sachlich', 'sehr lustig'], correctIndex: 1, explanation: 'Ein sachlicher Ton wirkt stärker.' }
      ],
      sentenceBuild: [
        { prompt: 'Schreib: Die Heizung funktioniert seit Montag nicht. (mit „leider“ am Anfang)', correctAnswer: 'Leider funktioniert die Heizung seit Montag nicht.', explanation: 'Nach „Leider“ kommt sofort das Verb.' },
        { prompt: 'Nenne den Grund formell: Du möchtest einen Termin vereinbaren. (mit „hiermit“)', correctAnswer: 'Hiermit möchte ich einen Termin vereinbaren.', explanation: 'Nach „Hiermit“ kommt das Modalverb.' },
        { prompt: 'Bitte höflich um eine Bestätigung. (mit „Ich wäre Ihnen dankbar“)', correctAnswer: 'Ich wäre Ihnen dankbar, wenn Sie mir schreiben könnten.', explanation: 'Der Konjunktiv II macht es höflich.' },
        { prompt: 'Bitte direkt und höflich um einen neuen Termin. (mit „Könnten Sie“)', correctAnswer: 'Könnten Sie mir bitte einen neuen Termin geben?', explanation: 'könnten plus Infinitiv am Ende.' },
        { prompt: 'Schreib sachlich: Das Amt hat meinen Antrag nicht bearbeitet. (im Passiv)', correctAnswer: 'Mein Antrag wurde leider noch nicht bearbeitet.', explanation: 'Das Passiv nennt keine Person.' },
        { prompt: 'Nenne das Thema formell: deine Rechnung. (mit „bezüglich“)', correctAnswer: 'Bezüglich meiner Rechnung habe ich eine Frage.', explanation: 'bezüglich plus Genitiv.' },
        { prompt: 'Setz eine Frist: Du möchtest bis zum 15. März eine Antwort.', correctAnswer: 'Ich bitte Sie um eine Antwort bis zum 15. März.', explanation: 'bitten um plus Akkusativ.' },
        { prompt: 'Schreib den Schlusssatz vor dem Gruß. (mit „im Voraus“)', correctAnswer: 'Vielen Dank im Voraus für Ihre Hilfe.', explanation: 'Freundlich und formell.' },
        { prompt: 'Kündige den Anhang an: die Kopie deines Ausweises.', correctAnswer: 'Anbei sende ich Ihnen die Kopie meines Ausweises.', explanation: 'Nach „Anbei“ kommt das Verb.' }
      ]
    },
    reviewCards: [
      { front: 'Formelle Anrede ohne Namen', back: 'Sehr geehrte Damen und Herren,' },
      { front: 'Höfliche Bitte', back: 'Ich wäre Ihnen dankbar, wenn Sie … könnten.' },
      { front: 'Der Bauplan', back: 'Anrede — Grund — Fakten — Bitte — Gruß' },
      { front: 'Anrede an einen Mann', back: 'Sehr geehrter Herr Müller,' },
      { front: 'Nach der Anrede', back: 'Ein Komma — danach klein weiterschreiben.' },
      { front: 'Grußformel', back: 'Mit freundlichen Grüßen — ohne Komma danach.' },
      { front: 'Direkte höfliche Bitte', back: 'Könnten Sie mir bitte …?' },
      { front: 'Sachlich bleiben', back: 'Mein Antrag wurde leider noch nicht bearbeitet.' },
      { front: 'Thema nennen', back: 'bezüglich + Genitiv — bezüglich meiner Rechnung' },
      { front: 'Frist setzen', back: 'Ich bitte Sie um eine Antwort bis zum 15. März.' },
      { front: 'Anhang', back: 'Anbei sende ich Ihnen …' },
      { front: 'Großschreibung', back: 'Sie, Ihnen und Ihre schreibst du groß.' }
    ],
    relatedTopics: ['b1-konjunktiv-ii-polite', 'b1-connectors-consequence-contrast', 'b1-appointments-symptoms-bureaucracy', 'b1-reported-questions']
  }),
  createB1Topic({
    id: 'b1-experiences-plans-problems',
    category: 'Everyday Structures',
    title: 'Erlebnisse, Pläne und Probleme beschreiben',
    shortDescription: 'Zeitformen, Konnektoren und Gründe verbinden — was war und was du planst.',
    whyItMatters: 'Im Gespräch auf B1 erzählst du ständig von Erlebnissen, Problemen, nächsten Schritten und Plänen.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['b1-perfekt-vs-praeteritum', 'b1-narration-time-connectors', 'b1-connectors-consequence-contrast'],
    tags: ['speaking', 'past tense', 'plans', 'Erzählen'],
    lesson: {
      overview: 'Zum Sprechen auf B1 brauchst du eine Kette: Was ist passiert? Warum? Was war die Folge? Was planst du jetzt?',
      coreRule: 'Perfekt und Präteritum für Erlebnisse. Konnektoren für die Reihenfolge und den Grund. Präsens oder „werden“ für Pläne.',
      detailedExplanation: [
        'In der mündlichen Prüfung erzählst du fast immer dieselbe Kette: Erlebnis, Problem, Lösung, Plan.',
        'Hier verbindest du alles, was du schon kannst: Zeitformen, Konnektoren und Wortstellung.',
        'Für Erlebnisse im Gespräch nimmst du das Perfekt: Ich habe ein Praktikum gemacht.',
        'Das Perfekt bildest du mit „haben“ oder „sein“ plus Partizip II.',
        '„sein“ nimmst du bei Bewegung und Veränderung: Ich bin nach Berlin gefahren.',
        'Für war, hatte, musste, konnte und wollte nimmst du das Präteritum.',
        'Diese Formen klingen im Perfekt komisch. Sag also „ich war“, nicht „ich bin gewesen“.',
        'Verbinde die Ereignisse mit zuerst, dann, danach, später und schließlich.',
        'Alle diese Wörter besetzen Position 1. Danach kommt sofort das Verb.',
        'Falsch ist also „Dann ich habe angerufen“. Richtig ist „Dann habe ich angerufen“.',
        'Erkläre Probleme mit weil, deshalb und trotzdem.',
        'Steht der weil-Satz vorn, kommt danach sofort das Verb des Hauptsatzes.',
        'Für Pläne reicht das Präsens mit einer Zeitangabe. Willst du die Zukunft betonen, nimm „werden“ + Infinitiv.',
        'Nach „werden“ steht der Infinitiv ganz am Ende: Morgen werde ich zum Amt gehen.',
        'Für einen unsicheren Plan hilft „vielleicht“ oder „wahrscheinlich“.',
        'Für einen festen Plan sagst du: Ich habe vor, … zu machen. Ich plane, … zu machen.',
        'Auch „Ich möchte“ und „Ich will“ zeigen einen Plan.',
        'Ein guter Aufbau: Zeitangabe — was passiert ist — Problem — Lösung — Plan.',
        'Beispiel: Letztes Jahr habe ich ein Praktikum gemacht. Zuerst war alles neu. Aber später konnte ich gut arbeiten.',
        'Erzähl in kurzen Sätzen. Zwei kurze Sätze sind besser als ein langer, falscher.',
        'Mit Zeitangaben wie letztes Jahr, damals und seit einem Monat wird deine Geschichte klar.'
      ],
      structurePatterns: [
        'Zuerst …, dann …, danach …, schließlich …',
        'Ich habe …, aber dann musste ich …',
        'Weil + … + Verb, musste/konnte/wollte + Subjekt …',
        'Morgen/Nächste Woche + Verb + Subjekt …',
        'werden + … + Infinitiv am Ende',
        'Ich habe vor, … zu + Infinitiv',
        'Zeitangabe + Verb + Subjekt + Rest',
        'Erlebnis — Problem — Lösung — Plan'
      ],
      memoryTips: [
        'Eine B1-Geschichte hat: wann, was passiert ist, welches Problem, welches Ergebnis.',
        'Mit Zeit-Konnektoren kann der Zuhörer dir leicht folgen.',
        'Für Pläne reicht meistens das Präsens mit einer Zeitangabe.',
        'war, hatte, musste, konnte — im Präteritum, nicht im Perfekt.',
        'Nach „Dann“ und „Danach“ kommt sofort das Verb.',
        'Zwei kurze Sätze sind besser als ein langer, falscher.'
      ],
      commonMistakes: [
        { mistake: '„Dann ich habe angerufen“ sagen.', whyWrong: '„Dann“ steht auf Position 1 — das Verb kommt auf Position 2.', correctForm: 'Dann habe ich angerufen.' },
        { mistake: '„Ich war gemacht ein Praktikum“ sagen.', whyWrong: '„machen“ bildet das Perfekt mit „haben“.', correctForm: 'Ich habe ein Praktikum gemacht.' },
        { mistake: '„Morgen werde ich gehen zum Amt“ sagen.', whyWrong: 'Nach „werden“ steht der Infinitiv am ENDE.', correctForm: 'Morgen werde ich zum Amt gehen.' },
        { mistake: '„Ich bin gewesen müde“ sagen.', whyWrong: 'Bei „sein“ nimmst du im Gespräch das Präteritum.', correctForm: 'Ich war müde.' },
        { mistake: '„Ich habe nach Berlin gefahren“ sagen.', whyWrong: 'Bei Bewegung bildest du das Perfekt mit „sein“.', correctForm: 'Ich bin nach Berlin gefahren.' },
        { mistake: '„Weil der Zug Verspätung hatte, ich habe angerufen“ sagen.', whyWrong: 'Der Nebensatz ist Position 1 — danach kommt das Verb.', correctForm: 'Weil der Zug Verspätung hatte, habe ich angerufen.' },
        { mistake: '„Ich habe vor, machen ein Praktikum“ sagen.', whyWrong: 'Nach „vorhaben“ folgt „zu“ plus Infinitiv am Ende.', correctForm: 'Ich habe vor, ein Praktikum zu machen.' }
      ],
      examples: [
        { german: 'Letztes Jahr habe ich ein Praktikum in einer Praxis gemacht.', english: 'Ein Erlebnis im Gespräch → Perfekt.', breakdown: 'Perfekt: habe … gemacht.' },
        { german: 'Zuerst war alles neu, aber später konnte ich selbstständig arbeiten.', english: 'war und konnte stehen im Präteritum.', breakdown: 'sein → war; können → konnte.' },
        { german: 'Weil mein Zug Verspätung hatte, habe ich den Termin verpasst.', english: 'Erst der Grund, dann die Folge.', breakdown: 'weil-Satz auf Position 1.' },
        { german: 'Trotzdem habe ich sofort angerufen und einen neuen Termin bekommen.', english: 'Nach „Trotzdem“ kommt sofort das Verb.', breakdown: 'trotzdem + Verb.' },
        { german: 'Nächste Woche bewerbe ich mich für eine neue Stelle.', english: 'Für einen Plan reicht das Präsens mit einer Zeitangabe.', breakdown: 'Präsens mit Zukunftsbedeutung.' },
        { german: 'Wenn ich die Zusage bekomme, werde ich im Sommer umziehen.', english: 'Nach „werden“ steht der Infinitiv am Ende.', breakdown: 'wenn-Satz + werden + Infinitiv.' },
        { german: 'Danach habe ich mich für einen Kurs angemeldet.', english: 'Auch „Danach“ besetzt Position 1.', breakdown: 'danach + Hilfsverb.' },
        { german: 'Ich bin letztes Jahr nach Deutschland gezogen.', english: 'Bei Bewegung bildest du das Perfekt mit „sein“.', breakdown: 'bin + Partizip.' },
        { german: 'Damals hatte ich noch keine Wohnung.', english: '„hatte“ steht im Präteritum.', breakdown: 'haben → hatte.' },
        { german: 'Schließlich habe ich eine kleine Wohnung gefunden.', english: '„Schließlich“ zeigt das Ende der Geschichte.', breakdown: 'schließlich + Hilfsverb.' },
        { german: 'Ich habe vor, im Herbst einen B2-Kurs zu machen.', english: '„vorhaben“ braucht „zu“ plus Infinitiv am Ende.', breakdown: 'Infinitivsatz mit zu.' },
        { german: 'Wahrscheinlich ziehe ich nächstes Jahr um.', english: '„Wahrscheinlich“ zeigt einen unsicheren Plan.', breakdown: 'Position 1 + Verb.' },
        { german: 'Zuerst musste ich viele Dokumente sammeln.', english: '„musste“ steht im Präteritum.', breakdown: 'müssen → musste.' },
        { german: 'Das Problem war, dass mein Ausweis abgelaufen war.', english: 'Ein Problem erklärst du mit einem dass-Satz.', breakdown: 'Problem + dass-Satz.' },
        { german: 'Deshalb bin ich noch einmal zum Amt gegangen.', english: 'Die Folge mit „deshalb“.', breakdown: 'deshalb + Hilfsverb.' },
        { german: 'Seit einem Monat arbeite ich in einem neuen Team.', english: '„seit“ plus Präsens zeigt: Es läuft noch.', breakdown: 'seit + Dativ + Präsens.' },
        { german: 'Im Sommer möchte ich meine Familie besuchen.', english: 'Auch „möchte“ zeigt einen Plan.', breakdown: 'Modalverb + Infinitiv am Ende.' },
        { german: 'Am Anfang war es schwierig, aber jetzt geht es gut.', english: 'Ein typischer Satz über eine Entwicklung.', breakdown: 'Präteritum plus Präsens.' }
      ],
      comparisons: [
        { concept: 'Perfekt oder Präteritum?', explanation: 'Erlebnisse im Gespräch: Perfekt. war, hatte und Modalverben: Präteritum.' },
        { concept: '„haben“ oder „sein“ im Perfekt?', explanation: '„sein“ bei Bewegung und Veränderung: Ich bin gefahren. Sonst „haben“: Ich habe gearbeitet.' },
        { concept: 'Präsens oder „werden“ für Pläne?', explanation: 'Präsens mit Zeitangabe reicht meistens. „werden“ betont die Zukunft stärker.' },
        { concept: '„weil“ oder „deshalb“?', explanation: '„weil“ nennt den Grund im Nebensatz. „deshalb“ nennt die Folge im Hauptsatz.' },
        { concept: 'Langer oder kurzer Satz?', explanation: 'Zwei kurze, richtige Sätze bringen mehr Punkte als ein langer, falscher.' }
      ],
      quickSummary: [
        'Erlebnisse im Gespräch → Perfekt.',
        'war, hatte und die Modalverben → Präteritum.',
        '„sein“ im Perfekt bei Bewegung und Veränderung.',
        'Zeit-Konnektoren ordnen die Ereignisse.',
        'Nach „Dann“ und „Danach“ kommt sofort das Verb.',
        'Pläne → Präsens mit Zeitangabe.',
        'Nach „werden“ steht der Infinitiv am Ende.',
        '„Ich habe vor, … zu machen“ zeigt einen festen Plan.',
        'Der Aufbau: Erlebnis — Problem — Lösung — Plan.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Dann ich habe angerufen.“', answer: 'Dann habe ich angerufen.', explanation: 'Nach „Dann“ kommt sofort das Verb.' },
        { question: 'Welche Zeitform nimmst du für Erlebnisse im Gespräch?', answer: 'Das Perfekt.', explanation: 'Ich habe ein Praktikum gemacht.' },
        { question: 'Welche Zeitform nimmst du bei „sein“ und „haben“?', answer: 'Das Präteritum.', explanation: 'Ich war müde. Ich hatte keine Zeit.' },
        { question: 'Wann bildest du das Perfekt mit „sein“?', answer: 'Bei Bewegung und Veränderung.', explanation: 'Ich bin nach Berlin gefahren.' },
        { question: 'Welche Konnektoren ordnen die Ereignisse?', answer: 'zuerst, dann, danach, schließlich', explanation: 'Sie besetzen Position 1.' },
        { question: 'Was kommt nach „Danach“?', answer: 'Das Verb.', explanation: 'Danach habe ich angerufen.' },
        { question: 'Welche Zeitform reicht für einen Plan?', answer: 'Das Präsens mit Zeitangabe.', explanation: 'Nächste Woche bewerbe ich mich.' },
        { question: 'Wo steht der Infinitiv nach „werden“?', answer: 'Am Ende.', explanation: 'Morgen werde ich zum Amt gehen.' },
        { question: 'Wie zeigst du einen festen Plan?', answer: 'Ich habe vor, … zu machen.', explanation: 'Auch „Ich plane, …“ passt.' },
        { question: 'Wie zeigst du einen unsicheren Plan?', answer: 'Mit „vielleicht“ oder „wahrscheinlich“.', explanation: 'Wahrscheinlich ziehe ich um.' },
        { question: 'Wie lautet der gute Aufbau?', answer: 'Erlebnis, Problem, Lösung, Plan.', explanation: 'Immer in dieser Reihenfolge.' },
        { question: 'Lange oder kurze Sätze?', answer: 'Lieber kurz und richtig.', explanation: 'Zwei kurze Sätze bringen mehr Punkte.' }
      ],
      fillInTheBlank: [
        { sentence: 'Letzte Woche ___ ich ein Gespräch gehabt.', answer: 'habe', explanation: 'Perfekt mit „haben“: habe … gehabt.' },
        { sentence: 'Letztes Jahr ___ ich ein Praktikum gemacht. (haben)', answer: 'habe', explanation: 'Ein Erlebnis im Perfekt.' },
        { sentence: 'Ich ___ letztes Jahr nach Deutschland gezogen. (sein)', answer: 'bin', explanation: 'Bei Bewegung nimmst du „sein“.' },
        { sentence: 'Zuerst ___ alles neu. (sein, Präteritum)', answer: 'war', explanation: '„sein“ steht im Präteritum.' },
        { sentence: 'Damals ___ ich noch keine Wohnung. (haben, Präteritum)', answer: 'hatte', explanation: '„haben“ steht im Präteritum.' },
        { sentence: 'Zuerst ___ ich viele Dokumente sammeln. (müssen, Präteritum)', answer: 'musste', explanation: 'Modalverben stehen im Präteritum.' },
        { sentence: 'Danach ___ ich mich für einen Kurs angemeldet. (haben)', answer: 'habe', explanation: 'Nach „Danach“ kommt das Hilfsverb.' },
        { sentence: '___ habe ich eine kleine Wohnung gefunden. (am Ende der Geschichte)', answer: 'Schließlich', explanation: '„Schließlich“ zeigt das Ende.' },
        { sentence: 'Morgen ___ ich zum Amt gehen. (werden)', answer: 'werde', explanation: 'Der Infinitiv steht am Ende.' },
        { sentence: 'Ich habe vor, im Herbst einen Kurs ___ machen.', answer: 'zu', explanation: '„vorhaben“ braucht „zu“ plus Infinitiv.' },
        { sentence: '___ ziehe ich nächstes Jahr um. (unsicherer Plan)', answer: 'Wahrscheinlich', explanation: 'Position 1, dann das Verb.' },
        { sentence: '___ mein Zug Verspätung hatte, habe ich den Termin verpasst. (Grund)', answer: 'Weil', explanation: 'Der Nebensatz steht auf Position 1.' },
        { sentence: '___ bin ich noch einmal zum Amt gegangen. (Folge)', answer: 'Deshalb', explanation: 'Nach „Deshalb“ kommt das Hilfsverb.' },
        { sentence: '___ einem Monat arbeite ich in einem neuen Team.', answer: 'Seit', explanation: '„seit“ plus Präsens zeigt: Es läuft noch.' }
      ],
      multipleChoice: [
        { question: 'Welcher Konnektor zeigt die Reihenfolge?', options: ['trotzdem', 'danach', 'obwohl'], correctIndex: 1, explanation: '„danach“ nennt den nächsten Schritt.' },
        { question: 'Welche Zeitform nimmst du für Erlebnisse im Gespräch?', options: ['Perfekt', 'Präteritum', 'Plusquamperfekt'], correctIndex: 0, explanation: 'Ich habe ein Praktikum gemacht.' },
        { question: 'Welcher Satz mit „Dann“ ist richtig?', options: ['Dann ich habe angerufen.', 'Dann habe ich angerufen.', 'Dann angerufen habe ich.'], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welches Hilfsverb passt bei „fahren“?', options: ['haben', 'sein', 'werden'], correctIndex: 1, explanation: 'Bei Bewegung nimmst du „sein“.' },
        { question: 'Welcher Satz mit „sein“ ist im Gespräch besser?', options: ['Ich bin müde gewesen.', 'Ich war müde.', 'Ich habe müde gewesen.'], correctIndex: 1, explanation: '„sein“ steht im Präteritum.' },
        { question: 'Welcher Satz mit „werden“ ist richtig?', options: [
            'Morgen werde ich gehen zum Amt.',
            'Morgen werde ich zum Amt gehen.',
            'Morgen ich werde zum Amt gehen.'
          ], correctIndex: 1, explanation: 'Der Infinitiv steht am Ende.' },
        { question: 'Welcher Satz mit „weil“ vorn ist richtig?', options: [
            'Weil der Zug Verspätung hatte, ich habe angerufen.',
            'Weil der Zug Verspätung hatte, habe ich angerufen.',
            'Weil der Zug hatte Verspätung, habe ich angerufen.'
          ], correctIndex: 1, explanation: 'Der Nebensatz ist Position 1.' },
        { question: 'Welche Zeitform reicht für einen Plan?', options: [
            'Präsens mit Zeitangabe',
            'nur Perfekt',
            'nur Plusquamperfekt'
          ], correctIndex: 0, explanation: 'Nächste Woche bewerbe ich mich.' },
        { question: 'Welcher Satz mit „vorhaben“ ist richtig?', options: [
            'Ich habe vor, machen ein Praktikum.',
            'Ich habe vor, ein Praktikum zu machen.',
            'Ich habe vor, zu machen ein Praktikum.'
          ], correctIndex: 1, explanation: '„zu“ plus Infinitiv am Ende.' },
        { question: 'Welches Wort zeigt einen unsicheren Plan?', options: ['bestimmt', 'wahrscheinlich', 'sicher'], correctIndex: 1, explanation: 'Wahrscheinlich ziehe ich um.' },
        { question: 'Welches Wort zeigt das Ende einer Geschichte?', options: ['zuerst', 'schließlich', 'damals'], correctIndex: 1, explanation: 'Schließlich habe ich eine Wohnung gefunden.' },
        { question: 'Welche Zeitform nimmst du bei „müssen“?', options: ['Perfekt', 'Präteritum', 'Futur'], correctIndex: 1, explanation: 'Ich musste viele Dokumente sammeln.' },
        { question: 'Was ist der beste Aufbau für eine Geschichte?', options: [
            'Plan — Problem — Erlebnis',
            'Erlebnis — Problem — Lösung — Plan',
            'Problem — Plan — Erlebnis'
          ], correctIndex: 1, explanation: 'So kann der Zuhörer gut folgen.' },
        { question: 'Was bringt in der Prüfung mehr Punkte?', options: [
            'ein sehr langer Satz',
            'zwei kurze, richtige Sätze',
            'gar kein Satz'
          ], correctIndex: 1, explanation: 'Klarheit zählt mehr als Länge.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Zug hatte Verspätung. Deshalb hast du angerufen. (mit „weil“ am Anfang)', correctAnswer: 'Weil der Zug Verspätung hatte, habe ich angerufen.', explanation: 'Der weil-Satz steht auf Position 1; danach kommt das Verb.' },
        { prompt: 'Erzähl: Du hast letztes Jahr ein Praktikum gemacht.', correctAnswer: 'Letztes Jahr habe ich ein Praktikum gemacht.', explanation: 'Ein Erlebnis im Perfekt.' },
        { prompt: 'Erzähl: Du bist letztes Jahr nach Deutschland gezogen.', correctAnswer: 'Ich bin letztes Jahr nach Deutschland gezogen.', explanation: 'Bei Bewegung nimmst du „sein“.' },
        { prompt: 'Erzähl den nächsten Schritt: Du hast dich für einen Kurs angemeldet. (mit „Danach“)', correctAnswer: 'Danach habe ich mich für einen Kurs angemeldet.', explanation: 'Position 1, dann das Hilfsverb.' },
        { prompt: 'Erzähl das Ende: Du hast eine Wohnung gefunden. (mit „Schließlich“)', correctAnswer: 'Schließlich habe ich eine Wohnung gefunden.', explanation: '„Schließlich“ zeigt das Ende.' },
        { prompt: 'Sag deinen Plan: Du gehst morgen zum Amt. (mit „werden“)', correctAnswer: 'Morgen werde ich zum Amt gehen.', explanation: 'Der Infinitiv steht am Ende.' },
        { prompt: 'Sag deinen festen Plan: Im Herbst machst du einen Kurs. (mit „vorhaben“)', correctAnswer: 'Ich habe vor, im Herbst einen Kurs zu machen.', explanation: '„zu“ plus Infinitiv am Ende.' },
        { prompt: 'Sag den Gegensatz: Du warst krank. Du bist trotzdem gekommen.', correctAnswer: 'Ich war krank, trotzdem bin ich gekommen.', explanation: 'Nach „trotzdem“ kommt das Hilfsverb.' },
        { prompt: 'Sag: Du arbeitest seit einem Monat in einem neuen Team.', correctAnswer: 'Seit einem Monat arbeite ich in einem neuen Team.', explanation: '„seit“ plus Präsens.' }
      ]
    },
    reviewCards: [
      { front: 'Danach hast du angerufen.', back: 'Danach habe ich angerufen.' },
      { front: 'Ein Plan für nächste Woche', back: 'Nächste Woche bewerbe ich mich.' },
      { front: 'Erlebnisse im Gespräch', back: 'Perfekt: Ich habe ein Praktikum gemacht.' },
      { front: 'sein, haben, Modalverben', back: 'Präteritum: war, hatte, musste, konnte' },
      { front: '„sein“ im Perfekt', back: 'Bei Bewegung: Ich bin nach Berlin gefahren.' },
      { front: 'Zeit-Konnektoren', back: 'zuerst, dann, danach, später, schließlich' },
      { front: 'Wortstellung', back: 'Nach „Dann“ kommt sofort das Verb.' },
      { front: 'Plan im Präsens', back: 'Nächste Woche bewerbe ich mich.' },
      { front: 'Plan mit „werden“', back: 'Morgen werde ich zum Amt gehen.' },
      { front: 'Fester Plan', back: 'Ich habe vor, einen Kurs zu machen.' },
      { front: 'Unsicherer Plan', back: 'Wahrscheinlich ziehe ich um.' },
      { front: 'Der Aufbau', back: 'Erlebnis — Problem — Lösung — Plan' }
    ],
    relatedTopics: ['b1-narration-time-connectors', 'b1-plusquamperfekt-intro', 'b1-connectors-consequence-contrast', 'b1-everyday-advice']
  }),
  createB1Topic({
    id: 'b1-everyday-advice',
    category: 'Everyday Structures',
    title: 'Ratschläge und Vorschläge geben',
    shortDescription: 'solltest, ich würde, an deiner Stelle — freundlich raten statt befehlen.',
    whyItMatters: 'Du gibst Ratschläge unter Freunden, bei der Arbeit, beim Arzt und im Service.',
    difficulty: 'medium',
    estimatedMinutes: 32,
    prerequisites: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite'],
    tags: ['advice', 'Konjunktiv II', 'speaking', 'Ratschläge'],
    lesson: {
      overview: 'Ein Rat soll helfen, nicht befehlen. Mit dem Konjunktiv II klingt dein Ton freundlich.',
      coreRule: 'Nimm „du solltest / Sie sollten“, „ich würde“ oder „an deiner/Ihrer Stelle“.',
      detailedExplanation: [
        'Ein Rat ist kein Befehl. Im Deutschen hörst du diesen Unterschied sofort.',
        'Der Imperativ klingt hart: Geh zum Arzt! Der Konjunktiv II klingt freundlich.',
        'Es gibt drei Stufen — von direkt bis sehr vorsichtig.',
        '„Du solltest …“ ist direkt, aber trotzdem ein normaler Rat.',
        '„sollen“ im Konjunktiv II heißt: ich sollte, du solltest, er sollte, wir sollten, Sie sollten.',
        'Der Infinitiv steht dabei immer am Ende: Du solltest früher kommen.',
        '„Ich würde …“ klingt weicher, weil du nur von DIR sprichst.',
        'Auch nach „würde“ steht der Infinitiv am Ende: Ich würde zum Arzt gehen.',
        '„An deiner Stelle“ heißt: Wenn ich du wäre. Formell: „An Ihrer Stelle“.',
        'Steht dieser Ausdruck vorn, kommt sofort das Verb: An deiner Stelle würde ich warten.',
        'Das ist der freundlichste Rat, weil du die andere Person nicht direkt ansprichst.',
        '„Vielleicht solltest du …“ macht den Rat noch vorsichtiger.',
        'Auch „Wie wäre es, wenn …?“ und „Warum machst du nicht …?“ sind gute Vorschläge.',
        'Für einen Vorschlag an eine Gruppe nimmst du „Wir könnten …“ oder „Lass uns …“.',
        'Ein Rat wirkt besser mit einem Grund: Du solltest früher kommen, weil es dann leerer ist.',
        'Beim Arzt und auf dem Amt nimmst du immer die Sie-Form.',
        'Falsch ist „An Sie Stelle“. Richtig ist „An Ihrer Stelle“.',
        'Sag auch nicht „Du musst kündigen“, wenn du nur einen Rat geben willst.',
        '„müssen“ ist Druck, „sollten“ ist ein Rat, „könnten“ ist eine Möglichkeit.',
        'In der Prüfung bekommst du oft die Aufgabe, einem Partner zu raten.',
        'Ein guter Rat hat drei Teile: Verständnis, Vorschlag und Grund.'
      ],
      structurePatterns: [
        'Du solltest + Infinitiv',
        'Sie sollten + Infinitiv',
        'Ich würde + … + Infinitiv',
        'An deiner/Ihrer Stelle würde ich + … + Infinitiv',
        'Vielleicht solltest du + Infinitiv',
        'Wie wäre es, wenn + … + Verb?',
        'Wir könnten + Infinitiv',
        'Rat + weil + Grund'
      ],
      memoryTips: [
        '„solltest“ ist ein Rat, „musst“ ist Druck.',
        '„Ich würde …“ klingt weicher als „Du musst …“.',
        '„An Ihrer Stelle“ ist perfekt für formelle Situationen.',
        'Nach „würde“ und „solltest“ steht der Infinitiv am Ende.',
        'Drei Stufen: solltest — würde — an deiner Stelle.',
        'Ein Rat mit Grund wirkt viel stärker.'
      ],
      commonMistakes: [
        { mistake: '„Du musst sofort kündigen“ als Rat sagen.', whyWrong: 'Das klingt viel zu stark für einen Rat.', correctForm: 'An deiner Stelle würde ich zuerst mit dem Chef sprechen.' },
        { mistake: '„Ich würde gehe zum Arzt“ sagen.', whyWrong: 'Nach „würde“ steht der Infinitiv am Ende.', correctForm: 'Ich würde zum Arzt gehen.' },
        { mistake: '„An Sie Stelle“ sagen.', whyWrong: 'Die formelle Form heißt „an Ihrer Stelle“.', correctForm: 'An Ihrer Stelle' },
        { mistake: '„Du solltest gehst früher“ sagen.', whyWrong: 'Nach „solltest“ steht der Infinitiv am Ende.', correctForm: 'Du solltest früher gehen.' },
        { mistake: '„An deiner Stelle ich würde warten“ sagen.', whyWrong: 'Der Ausdruck besetzt Position 1 — danach kommt das Verb.', correctForm: 'An deiner Stelle würde ich warten.' },
        { mistake: 'Einem Arzt „du“ sagen.', whyWrong: 'In formellen Situationen nimmst du die Sie-Form.', correctForm: 'Sie sollten viel trinken.' },
        { mistake: 'Einen Rat ohne Grund geben.', whyWrong: 'Mit einem Grund wirkt der Rat viel überzeugender.', correctForm: 'Du solltest früher kommen, weil es dann leerer ist.' }
      ],
      examples: [
        { german: 'Du solltest früher einen Termin buchen.', english: 'Ein direkter, aber freundlicher Rat.', breakdown: 'solltest + Infinitiv am Ende.' },
        { german: 'Sie sollten die Unterlagen noch einmal prüfen.', english: 'Der gleiche Rat in der Sie-Form.', breakdown: 'sollten + Infinitiv.' },
        { german: 'Ich würde zuerst beim Vermieter anrufen.', english: 'Weicher: Du sagst nur, was DU machen würdest.', breakdown: 'würde + Infinitiv am Ende.' },
        { german: 'An deiner Stelle würde ich eine schriftliche Bestätigung verlangen.', english: '„An deiner Stelle“ ist der freundlichste Rat.', breakdown: 'An deiner Stelle + würde + Infinitiv.' },
        { german: 'Vielleicht solltest du heute zu Hause bleiben.', english: '„Vielleicht“ macht den Rat noch vorsichtiger.', breakdown: 'vielleicht + solltest.' },
        { german: 'An Ihrer Stelle würde ich die Versicherung kontaktieren.', english: 'Die formelle Variante.', breakdown: 'An Ihrer Stelle + würde.' },
        { german: 'Wie wäre es, wenn wir uns morgen treffen?', english: 'Ein freundlicher Vorschlag als Frage.', breakdown: 'Wie wäre es + wenn-Satz.' },
        { german: 'Wir könnten auch später anfangen.', english: 'Ein Vorschlag an eine Gruppe.', breakdown: 'könnten + Infinitiv.' },
        { german: 'Warum rufst du nicht einfach an?', english: 'Eine Frage als freundlicher Vorschlag.', breakdown: 'Frage statt Befehl.' },
        { german: 'Du solltest früher kommen, weil es dann leerer ist.', english: 'Ein Rat mit Grund wirkt stärker.', breakdown: 'Rat + weil-Satz.' },
        { german: 'Sie sollten viel Wasser trinken und sich ausruhen.', english: 'Ein typischer Rat beim Arzt.', breakdown: 'sollten + zwei Infinitive.' },
        { german: 'Ich würde das Formular lieber online abschicken.', english: '„lieber“ macht den Rat konkreter.', breakdown: 'würde + lieber + Infinitiv.' },
        { german: 'An deiner Stelle würde ich nicht so lange warten.', english: 'Die Verneinung steht vor dem Infinitiv.', breakdown: 'nicht + Infinitiv.' },
        { german: 'Vielleicht könntest du es morgen noch einmal versuchen.', english: 'Sehr vorsichtig und höflich.', breakdown: 'vielleicht + könntest.' },
        { german: 'Es wäre besser, wenn du zuerst anrufst.', english: 'Auch das ist ein weicher Rat.', breakdown: 'wäre + wenn-Satz.' },
        { german: 'Lass uns einfach zusammen hingehen.', english: 'Ein direkter Vorschlag unter Freunden.', breakdown: 'Lass uns + Infinitiv.' },
        { german: 'Ich verstehe das Problem. Trotzdem würde ich noch warten.', english: 'Erst Verständnis, dann der Rat.', breakdown: 'Verständnis + Rat.' },
        { german: 'Sie sollten die Frist unbedingt einhalten.', english: '„unbedingt“ macht den Rat dringend.', breakdown: 'sollten + Infinitiv.' }
      ],
      comparisons: [
        { concept: '„solltest“ oder „musst“?', explanation: '„solltest“ ist ein Rat. „musst“ ist Druck oder eine Pflicht.' },
        { concept: '„Du solltest“ oder „Ich würde“?', explanation: '„Du solltest“ spricht die Person direkt an. „Ich würde“ klingt weicher.' },
        { concept: '„An deiner Stelle“ oder „An Ihrer Stelle“?', explanation: 'Unter Freunden: an deiner Stelle. Formell: an Ihrer Stelle.' },
        { concept: 'Imperativ oder Konjunktiv II?', explanation: '„Geh zum Arzt!“ ist ein Befehl. „Du solltest zum Arzt gehen“ ist ein Rat.' },
        { concept: '„sollten“ oder „könnten“?', explanation: '„sollten“ empfiehlt etwas. „könnten“ nennt nur eine Möglichkeit.' }
      ],
      quickSummary: [
        '„du solltest / Sie sollten“ = ein direkter Rat.',
        '„ich würde“ = ein weicher Rat.',
        '„an deiner/Ihrer Stelle“ = wenn ich du wäre.',
        'Nach „würde“ und „solltest“ steht der Infinitiv am Ende.',
        '„Vielleicht“ macht jeden Rat vorsichtiger.',
        '„Wie wäre es, wenn …?“ ist ein freundlicher Vorschlag.',
        '„Wir könnten …“ passt für eine Gruppe.',
        'In formellen Situationen nimmst du die Sie-Form.',
        'Ein Rat mit Grund wirkt viel stärker.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „Ich würde zum Arzt gehe.“', answer: 'Ich würde zum Arzt gehen.', explanation: 'Nach „würde“ steht der Infinitiv am Ende.' },
        { question: 'Was ist der Unterschied zwischen „solltest“ und „musst“?', answer: '„solltest“ ist ein Rat, „musst“ ist Druck.', explanation: 'Der Ton ist ganz anders.' },
        { question: 'Wo steht der Infinitiv nach „solltest“?', answer: 'Am Ende.', explanation: 'Du solltest früher gehen.' },
        { question: 'Was bedeutet „an deiner Stelle“?', answer: 'Wenn ich du wäre.', explanation: 'Der freundlichste Rat.' },
        { question: 'Wie lautet die formelle Form?', answer: 'An Ihrer Stelle', explanation: '„An Sie Stelle“ ist falsch.' },
        { question: 'Was kommt nach „An deiner Stelle“?', answer: 'Das Verb.', explanation: 'An deiner Stelle würde ich warten.' },
        { question: 'Wie machst du einen Rat vorsichtiger?', answer: 'Mit „vielleicht“.', explanation: 'Vielleicht solltest du warten.' },
        { question: 'Wie machst du einen Vorschlag als Frage?', answer: 'Wie wäre es, wenn …?', explanation: 'Sehr freundlich.' },
        { question: 'Wie schlägst du einer Gruppe etwas vor?', answer: 'Wir könnten …', explanation: 'Auch „Lass uns …“ passt.' },
        { question: 'Was macht einen Rat stärker?', answer: 'Ein Grund.', explanation: 'Du solltest früher kommen, weil es dann leerer ist.' },
        { question: 'Welche Form nimmst du beim Arzt?', answer: 'Die Sie-Form.', explanation: 'Sie sollten viel trinken.' },
        { question: 'Was ist der Unterschied zwischen „sollten“ und „könnten“?', answer: '„sollten“ empfiehlt, „könnten“ nennt nur eine Möglichkeit.', explanation: 'Der Ton ist weicher bei „könnten“.' }
      ],
      fillInTheBlank: [
        { sentence: 'An ___ Stelle würde ich noch einmal anrufen. (formell)', answer: 'Ihrer', explanation: 'Die formelle Form: an Ihrer Stelle.' },
        { sentence: 'Du ___ früher einen Termin buchen. (sollen, Konjunktiv II)', answer: 'solltest', explanation: 'Ein direkter, freundlicher Rat.' },
        { sentence: 'Sie ___ die Unterlagen noch einmal prüfen. (sollen, Sie-Form)', answer: 'sollten', explanation: 'Die formelle Variante.' },
        { sentence: 'Ich ___ zuerst beim Vermieter anrufen. (werden, Konjunktiv II)', answer: 'würde', explanation: 'Der Infinitiv steht am Ende.' },
        { sentence: 'An deiner Stelle ___ ich eine Bestätigung verlangen. (würde)', answer: 'würde', explanation: 'Position 1, dann das Verb.' },
        { sentence: '___ solltest du heute zu Hause bleiben. (vorsichtiger machen)', answer: 'Vielleicht', explanation: 'Das macht den Rat weicher.' },
        { sentence: 'Wie ___ es, wenn wir uns morgen treffen? (sein, Konjunktiv II)', answer: 'wäre', explanation: 'Ein freundlicher Vorschlag.' },
        { sentence: 'Wir ___ auch später anfangen. (können, Konjunktiv II)', answer: 'könnten', explanation: 'Ein Vorschlag an eine Gruppe.' },
        { sentence: 'Du solltest früher kommen, ___ es dann leerer ist. (Grund)', answer: 'weil', explanation: 'Ein Rat mit Grund wirkt stärker.' },
        { sentence: 'Ich würde das Formular ___ online abschicken. (Präferenz)', answer: 'lieber', explanation: '„lieber“ macht den Rat konkreter.' },
        { sentence: 'Es ___ besser, wenn du zuerst anrufst. (sein, Konjunktiv II)', answer: 'wäre', explanation: 'Auch das ist ein weicher Rat.' },
        { sentence: '___ uns einfach zusammen hingehen. (Vorschlag)', answer: 'Lass', explanation: 'Ein direkter Vorschlag unter Freunden.' },
        { sentence: 'Vielleicht ___ du es morgen noch einmal versuchen. (können, Konjunktiv II)', answer: 'könntest', explanation: 'Sehr vorsichtig und höflich.' },
        { sentence: 'Sie sollten die Frist ___ einhalten. (dringend machen)', answer: 'unbedingt', explanation: 'Das macht den Rat dringend.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist ein Rat und kein Befehl?', options: ['Du musst das machen.', 'Du solltest das prüfen.', 'Mach das sofort!'], correctIndex: 1, explanation: '„solltest“ gibt einen Rat.' },
        { question: 'Welcher Satz mit „würde“ ist richtig?', options: ['Ich würde zum Arzt gehe.', 'Ich würde zum Arzt gehen.', 'Ich würde gehe zum Arzt.'], correctIndex: 1, explanation: 'Der Infinitiv steht am Ende.' },
        { question: 'Welche formelle Form ist richtig?', options: ['An Sie Stelle', 'An Ihrer Stelle', 'An Ihre Stelle'], correctIndex: 1, explanation: 'Der Ausdruck steht im Dativ.' },
        { question: 'Welcher Satz mit „An deiner Stelle“ ist richtig?', options: [
            'An deiner Stelle ich würde warten.',
            'An deiner Stelle würde ich warten.',
            'An deiner Stelle warten würde ich.'
          ], correctIndex: 1, explanation: 'Position 1, dann das Verb.' },
        { question: 'Welcher Satz mit „solltest“ ist richtig?', options: [
            'Du solltest gehst früher.',
            'Du solltest früher gehen.',
            'Du solltest früher gehst.'
          ], correctIndex: 1, explanation: 'Der Infinitiv steht am Ende.' },
        { question: 'Wie machst du einen Rat vorsichtiger?', options: ['mit „unbedingt“', 'mit „vielleicht“', 'mit „sofort“'], correctIndex: 1, explanation: 'Vielleicht solltest du warten.' },
        { question: 'Welcher Vorschlag ist am freundlichsten?', options: [
            'Mach das!',
            'Wie wäre es, wenn wir uns morgen treffen?',
            'Du musst kommen.'
          ], correctIndex: 1, explanation: 'Eine Frage klingt einladend.' },
        { question: 'Wie schlägst du einer Gruppe etwas vor?', options: ['Wir könnten später anfangen.', 'Du musst später anfangen.', 'Fangt später an!'], correctIndex: 0, explanation: '„Wir könnten“ ist freundlich.' },
        { question: 'Was macht einen Rat stärker?', options: ['ein lauter Ton', 'ein Grund', 'ein Befehl'], correctIndex: 1, explanation: 'Du solltest früher kommen, weil es dann leerer ist.' },
        { question: 'Welche Form nimmst du beim Arzt?', options: ['die du-Form', 'die Sie-Form', 'den Imperativ'], correctIndex: 1, explanation: 'Sie sollten viel trinken.' },
        { question: 'Was ist der Unterschied zwischen „sollten“ und „könnten“?', options: [
            '„sollten“ empfiehlt, „könnten“ nennt eine Möglichkeit',
            '„könnten“ empfiehlt, „sollten“ nennt eine Möglichkeit',
            'kein Unterschied'
          ], correctIndex: 0, explanation: '„könnten“ klingt weicher.' },
        { question: 'Welcher Satz ist ein Befehl?', options: ['Du solltest zum Arzt gehen.', 'Geh zum Arzt!', 'Ich würde zum Arzt gehen.'], correctIndex: 1, explanation: 'Der Imperativ klingt hart.' },
        { question: 'Welcher Rat klingt am weichsten?', options: [
            'Du musst kündigen.',
            'Du solltest kündigen.',
            'An deiner Stelle würde ich erst mit dem Chef sprechen.'
          ], correctIndex: 2, explanation: 'Du sprichst die Person nicht direkt an.' },
        { question: 'Welcher Satz ist ein Vorschlag unter Freunden?', options: [
            'Lass uns zusammen hingehen.',
            'Sie sollten hingehen.',
            'Gehen Sie bitte hin.'
          ], correctIndex: 0, explanation: '„Lass uns“ ist informell und direkt.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib einen Rat: Die Person soll eine E-Mail schreiben. (mit „an deiner Stelle“)', correctAnswer: 'An deiner Stelle würde ich eine E-Mail schreiben.', explanation: 'Nach „würde“ steht der Infinitiv am Ende.' },
        { prompt: 'Gib einen Rat: Die Person soll früher einen Termin buchen. (mit „du solltest“)', correctAnswer: 'Du solltest früher einen Termin buchen.', explanation: 'Der Infinitiv steht am Ende.' },
        { prompt: 'Gib den Rat formell: Die Unterlagen noch einmal prüfen. (mit „Sie sollten“)', correctAnswer: 'Sie sollten die Unterlagen noch einmal prüfen.', explanation: 'Die Sie-Form ist formell.' },
        { prompt: 'Gib einen weichen Rat: beim Vermieter anrufen. (mit „ich würde“)', correctAnswer: 'Ich würde zuerst beim Vermieter anrufen.', explanation: 'Du sagst nur, was du machen würdest.' },
        { prompt: 'Gib den Rat formell: die Versicherung kontaktieren. (mit „an Ihrer Stelle“)', correctAnswer: 'An Ihrer Stelle würde ich die Versicherung kontaktieren.', explanation: 'Position 1, dann das Verb.' },
        { prompt: 'Mach den Rat vorsichtiger: Du solltest zu Hause bleiben.', correctAnswer: 'Vielleicht solltest du zu Hause bleiben.', explanation: '„Vielleicht“ macht es weicher.' },
        { prompt: 'Mach einen Vorschlag als Frage: euch morgen treffen. (mit „Wie wäre es“)', correctAnswer: 'Wie wäre es, wenn wir uns morgen treffen?', explanation: 'Eine Frage klingt einladend.' },
        { prompt: 'Schlag der Gruppe vor: später anfangen. (mit „wir könnten“)', correctAnswer: 'Wir könnten auch später anfangen.', explanation: 'Der Infinitiv steht am Ende.' },
        { prompt: 'Gib einen Rat mit Grund: früher kommen, weil es leerer ist.', correctAnswer: 'Du solltest früher kommen, weil es dann leerer ist.', explanation: 'Ein Rat mit Grund wirkt stärker.' }
      ]
    },
    reviewCards: [
      { front: 'Ein direkter Rat', back: 'Du solltest … / Sie sollten …' },
      { front: 'Ein Rat (formell)', back: 'An Ihrer Stelle würde ich …' },
      { front: 'Ein weicher Rat', back: 'Ich würde zuerst anrufen.' },
      { front: 'Die drei Stufen', back: 'solltest — würde — an deiner Stelle' },
      { front: 'Wortstellung', back: 'Nach „würde“ und „solltest“ steht der Infinitiv am Ende.' },
      { front: 'Noch vorsichtiger', back: 'Vielleicht solltest du …' },
      { front: 'Vorschlag als Frage', back: 'Wie wäre es, wenn …?' },
      { front: 'Vorschlag an eine Gruppe', back: 'Wir könnten … / Lass uns …' },
      { front: '„sollten“ oder „müssen“?', back: 'sollten = Rat. müssen = Druck.' },
      { front: '„sollten“ oder „könnten“?', back: 'sollten empfiehlt. könnten nennt eine Möglichkeit.' },
      { front: 'Beim Arzt und auf dem Amt', back: 'Immer die Sie-Form.' },
      { front: 'Der beste Rat', back: 'Verständnis, Vorschlag und Grund.' }
    ],
    relatedTopics: ['b1-wishes-advice-unreal', 'b1-konjunktiv-ii-polite', 'b1-everyday-opinions-agreement', 'b1-appointments-symptoms-bureaucracy']
  }),
  createB1Topic({
    id: 'b1-appointments-symptoms-bureaucracy',
    category: 'Everyday Structures',
    title: 'Termine, Symptome und Behörden',
    shortDescription: 'Einen Termin machen, Beschwerden beschreiben und Probleme mit dem Amt erklären.',
    whyItMatters: 'Genau das brauchst du im Alltag in Deutschland. Zum Beispiel beim Arzt, auf dem Amt, bei der Versicherung und beim Vermieter.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['b1-reported-questions', 'b1-formal-emails-complaints', 'b1-everyday-advice'],
    tags: ['daily life', 'doctor', 'bureaucracy', 'Alltag'],
    lesson: {
      overview: 'Hier kommen viele B1-Strukturen zusammen: höfliche Bitten, „seit“ für die Zeit, das Passiv und die indirekte Frage.',
      coreRule: 'Termine: höflich fragen. Symptome: „seit“ + Dativ. Behörden: Passiv oder „man“.',
      detailedExplanation: [
        'Dieses Thema ist eine Wiederholung. Du benutzt hier alles, was du auf B1 gelernt hast.',
        'Es gibt drei typische Situationen: einen Termin machen, Symptome beschreiben und mit dem Amt sprechen.',
        'Für einen Termin: ich möchte, ich hätte gern, könnten Sie, wäre es möglich.',
        '„Ich hätte gern“ ist Konjunktiv II und klingt viel höflicher als „Ich will“.',
        'Sehr höflich: Wäre es möglich, den Termin zu verschieben?',
        'Für Symptome: „seit“ + Zeitangabe. seit drei Tagen, seit letzter Woche.',
        '„seit“ steht immer mit dem Dativ. Im Plural bekommt das Nomen ein -n: seit drei Tagen.',
        'Nach „seit“ steht das Präsens, nicht das Perfekt: Ich habe seit drei Tagen Schmerzen.',
        'Typische Symptome: Kopfschmerzen, Halsschmerzen, Fieber, Husten und Rückenschmerzen.',
        'Für Schmerzen nimmst du oft „weh tun“: Mein Hals tut weh. Der Rücken tut mir weh.',
        'Für Dokumente: brauchen, fehlen, einreichen, ausfüllen, unterschreiben, prüfen.',
        'Das Passiv passt gut zu offiziellen Abläufen: Der Antrag wird geprüft. Das Formular muss unterschrieben werden.',
        'Im Passiv ist die Person egal. Das klingt sachlich und offiziell.',
        'Passiv mit Modalverb: Partizip II plus „werden“ plus Modalverb am Ende.',
        'Statt Passiv kannst du auch „man“ nehmen: Man muss das Formular unterschreiben.',
        'Die indirekte Frage macht dich höflich: Können Sie mir sagen, ob …?',
        'So gibst du weiter, was dir gesagt wurde: Mir wurde gesagt, dass ein Nachweis fehlt.',
        'Nützliche Wörter auf dem Amt: die Frist, der Nachweis, die Bescheinigung, das Aktenzeichen.',
        'Frag nach, wenn du etwas nicht verstehst: Könnten Sie das bitte wiederholen?',
        'Auch das ist wichtig: Was bedeutet das genau? / Wie meinen Sie das?',
        'In all diesen Situationen benutzt du die Sie-Form.'
      ],
      structurePatterns: [
        'Ich hätte gern einen Termin bei …',
        'Ich habe seit + Dativ + Symptom',
        'Könnten Sie mir sagen, ob/wann/wo + … + Verb?',
        'Das Formular muss + Partizip II + werden',
        'Mir wurde gesagt, dass + … + Verb',
        'Wäre es möglich, … zu + Infinitiv?',
        'Man muss + … + Infinitiv',
        'Mein/e … tut mir weh.'
      ],
      memoryTips: [
        'Für einen Termin brauchst du eine höfliche Form.',
        'Symptome beschreibst du fast immer mit „seit“.',
        'Auf dem Amt regiert das Passiv.',
        '„seit“ plus Dativ — im Plural mit -n: seit drei Tagen.',
        'Nach „seit“ steht das Präsens, nicht das Perfekt.',
        '„man“ ist die einfachere Alternative zum Passiv.'
      ],
      commonMistakes: [
        { mistake: '„Ich habe Kopfschmerzen seit drei Tage“ sagen.', whyWrong: '„seit“ steht mit dem Dativ — im Plural also mit -n.', correctForm: 'Ich habe seit drei Tagen Kopfschmerzen.' },
        { mistake: '„Kann ich Termin?“ sagen.', whyWrong: 'Der Satz braucht ein volles Verb und einen Artikel.', correctForm: 'Könnte ich bitte einen Termin bekommen?' },
        { mistake: '„Das Formular muss unterschreiben“ sagen.', whyWrong: 'Das Passiv mit Modalverb braucht Partizip II + werden.', correctForm: 'Das Formular muss unterschrieben werden.' },
        { mistake: '„Ich habe seit drei Tagen Schmerzen gehabt“ sagen.', whyWrong: 'Nach „seit“ steht das Präsens.', correctForm: 'Ich habe seit drei Tagen Schmerzen.' },
        { mistake: '„Ich will einen Termin“ sagen.', whyWrong: 'Das klingt sehr direkt.', correctForm: 'Ich hätte gern einen Termin.' },
        { mistake: '„Der Antrag prüft“ sagen.', whyWrong: 'Der Antrag prüft nicht selbst — hier brauchst du das Passiv.', correctForm: 'Der Antrag wird geprüft.' },
        { mistake: 'Beim Arzt oder auf dem Amt „du“ sagen.', whyWrong: 'In diesen Situationen nimmst du immer die Sie-Form.', correctForm: 'Könnten Sie mir bitte helfen?' }
      ],
      examples: [
        { german: 'Ich hätte gern einen Termin beim Hausarzt.', english: 'Die höfliche Bitte um einen Termin.', breakdown: 'hätte gern + Nomen.' },
        { german: 'Könnten Sie mir sagen, ob diese Woche noch ein Termin frei ist?', english: 'Eine höfliche indirekte Frage mit „ob“.', breakdown: 'ob + Verb am Ende.' },
        { german: 'Ich habe seit drei Tagen starke Halsschmerzen.', english: '„seit“ + Dativ Plural (drei Tagen).', breakdown: 'seit + Dativ.' },
        { german: 'Mir wurde gesagt, dass ein Nachweis fehlt.', english: 'So gibst du weiter, was das Amt gesagt hat.', breakdown: 'Passiv + dass-Satz.' },
        { german: 'Der Antrag wird gerade geprüft.', english: 'Wer prüft, ist nicht wichtig → Passiv.', breakdown: 'wird + Partizip II.' },
        { german: 'Das Formular muss bis Freitag unterschrieben werden.', english: 'Passiv mit Modalverb — typisch für eine Frist.', breakdown: 'muss + Partizip II + werden.' },
        { german: 'Wäre es möglich, den Termin zu verschieben?', english: 'Eine sehr höfliche Bitte.', breakdown: 'Wäre es möglich + zu-Infinitiv.' },
        { german: 'Mein Rücken tut mir seit einer Woche weh.', english: '„weh tun“ steht mit dem Dativ.', breakdown: 'seit + Dativ Singular.' },
        { german: 'Ich habe seit gestern Fieber und Husten.', english: 'Zwei Symptome in einem Satz.', breakdown: 'seit + Zeitangabe.' },
        { german: 'Man muss das Formular online ausfüllen.', english: '„man“ ist die einfachere Alternative zum Passiv.', breakdown: 'man + Modalverb.' },
        { german: 'Könnten Sie das bitte wiederholen?', english: 'So fragst du höflich nach.', breakdown: 'könnten + Infinitiv.' },
        { german: 'Ich weiß nicht, welche Unterlagen ich brauche.', english: 'Eine indirekte Frage mit „welche“.', breakdown: 'welche + Verb am Ende.' },
        { german: 'Die Bescheinigung wurde letzte Woche verschickt.', english: 'Passiv im Präteritum.', breakdown: 'wurde + Partizip II.' },
        { german: 'Ich möchte meinen Termin leider absagen.', english: 'Höflich absagen mit „möchten“.', breakdown: 'möchte + Infinitiv am Ende.' },
        { german: 'Bis wann muss der Antrag eingereicht werden?', english: 'Eine Frage nach der Frist im Passiv.', breakdown: 'muss + Partizip II + werden.' },
        { german: 'Was bedeutet das genau?', english: 'So fragst du nach, wenn du etwas nicht verstehst.', breakdown: 'kurze Nachfrage.' },
        { german: 'Ich bin seit einem Monat krankgeschrieben.', english: '„seit“ plus Dativ Singular: einem Monat.', breakdown: 'seit + Dativ.' },
        { german: 'Können Sie mir sagen, wo ich das abgeben muss?', english: 'Eine indirekte Frage mit Modalverb.', breakdown: 'wo + Modalverb am Ende.' }
      ],
      comparisons: [
        { concept: 'Passiv oder „man“?', explanation: 'Das Formular muss unterschrieben werden ist offiziell. Man muss das Formular unterschreiben ist einfacher.' },
        { concept: '„seit“ oder „vor“?', explanation: '„seit drei Tagen“ läuft noch. „vor drei Tagen“ ist vorbei.' },
        { concept: '„Ich will“ oder „Ich hätte gern“?', explanation: '„Ich will“ ist direkt. „Ich hätte gern“ ist höflich und passt beim Arzt und auf dem Amt.' },
        { concept: 'Direkte oder indirekte Frage?', explanation: '„Wann ist der Termin?“ ist direkt. „Könnten Sie mir sagen, wann der Termin ist?“ ist höflich.' },
        { concept: '„Schmerzen haben“ oder „weh tun“?', explanation: 'Ich habe Rückenschmerzen. / Mein Rücken tut mir weh. Beides ist richtig.' }
      ],
      quickSummary: [
        'Termine: höflich mit dem Konjunktiv II.',
        '„Ich hätte gern …“ ist die sichere Standardform.',
        'Symptome: „seit“ + Dativ.',
        'Im Plural bekommt das Nomen ein -n: seit drei Tagen.',
        'Nach „seit“ steht das Präsens.',
        'Auf dem Amt: indirekte Fragen.',
        'Offizielle Abläufe: Passiv.',
        '„man“ ist die einfachere Alternative.',
        'In all diesen Situationen nimmst du die Sie-Form.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Korrigiere: „seit drei Tage“', answer: 'seit drei Tagen', explanation: '„seit“ steht mit dem Dativ Plural.' },
        { question: 'Welchen Fall verlangt „seit“?', answer: 'Den Dativ.', explanation: 'seit einem Monat, seit drei Tagen.' },
        { question: 'Welche Zeitform steht nach „seit“?', answer: 'Das Präsens.', explanation: 'Ich habe seit drei Tagen Schmerzen.' },
        { question: 'Wie bittest du höflich um einen Termin?', answer: 'Ich hätte gern einen Termin.', explanation: 'Konjunktiv II klingt höflich.' },
        { question: 'Wie lautet die sehr höfliche Bitte?', answer: 'Wäre es möglich, …?', explanation: 'Danach folgt „zu“ plus Infinitiv.' },
        { question: 'Wie bildest du das Passiv mit Modalverb?', answer: 'Partizip II, werden, Modalverb.', explanation: 'Das Formular muss unterschrieben werden.' },
        { question: 'Was ist die einfachere Alternative zum Passiv?', answer: '„man“', explanation: 'Man muss das Formular ausfüllen.' },
        { question: 'Wie fragst du höflich nach?', answer: 'Könnten Sie das bitte wiederholen?', explanation: 'Auch „Was bedeutet das genau?“ passt.' },
        { question: 'Welche Form nimmst du beim Arzt?', answer: 'Die Sie-Form.', explanation: 'Immer, auch auf dem Amt.' },
        { question: 'Was ist der Unterschied zwischen „seit“ und „vor“?', answer: '„seit“ läuft noch, „vor“ ist vorbei.', explanation: 'seit drei Tagen / vor drei Tagen.' },
        { question: 'Welchen Fall verlangt „weh tun“?', answer: 'Den Dativ.', explanation: 'Mein Rücken tut mir weh.' },
        { question: 'Wie gibst du weiter, was das Amt gesagt hat?', answer: 'Mir wurde gesagt, dass …', explanation: 'Passiv plus dass-Satz.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Formular muss unterschrieben ___.', answer: 'werden', explanation: 'Passiv mit Modalverb: Partizip II + werden.' },
        { sentence: 'Ich habe ___ drei Tagen starke Halsschmerzen.', answer: 'seit', explanation: '„seit“ plus Dativ Plural.' },
        { sentence: 'Ich hätte ___ einen Termin beim Hausarzt.', answer: 'gern', explanation: 'Die höfliche Standardform.' },
        { sentence: 'Der Antrag ___ gerade geprüft. (werden)', answer: 'wird', explanation: 'Passiv im Präsens.' },
        { sentence: 'Mir ___ gesagt, dass ein Nachweis fehlt. (werden, Präteritum)', answer: 'wurde', explanation: 'Passiv plus dass-Satz.' },
        { sentence: '___ es möglich, den Termin zu verschieben? (sein, Konjunktiv II)', answer: 'Wäre', explanation: 'Eine sehr höfliche Bitte.' },
        { sentence: 'Mein Rücken tut ___ seit einer Woche weh. (ich, Dativ)', answer: 'mir', explanation: '„weh tun“ steht mit dem Dativ.' },
        { sentence: '___ muss das Formular online ausfüllen. (allgemein)', answer: 'Man', explanation: 'Die einfachere Alternative zum Passiv.' },
        { sentence: '___ Sie das bitte wiederholen? (können, Konjunktiv II)', answer: 'Könnten', explanation: 'So fragst du höflich nach.' },
        { sentence: 'Ich bin seit ___ Monat krankgeschrieben. (ein, Dativ)', answer: 'einem', explanation: '„seit“ plus Dativ Singular.' },
        { sentence: 'Die Bescheinigung ___ letzte Woche verschickt. (werden, Präteritum)', answer: 'wurde', explanation: 'Passiv im Präteritum.' },
        { sentence: 'Ich habe ___ gestern Fieber und Husten.', answer: 'seit', explanation: 'Symptome beschreibst du mit „seit“.' },
        { sentence: 'Bis wann muss der Antrag eingereicht ___?', answer: 'werden', explanation: 'Passiv mit Modalverb.' },
        { sentence: 'Können Sie mir sagen, wo ich das abgeben ___? (müssen)', answer: 'muss', explanation: 'Das Modalverb steht am Ende.' }
      ],
      multipleChoice: [
        { question: 'Wie fragst du am höflichsten nach einem Termin?', options: ['Termin jetzt.', 'Ich hätte gern einen Termin.', 'Gib mir Termin.'], correctIndex: 1, explanation: '„Ich hätte gern …“ ist höflich und vollständig.' },
        { question: 'Welchen Fall verlangt „seit“?', options: ['Akkusativ', 'Dativ', 'Genitiv'], correctIndex: 1, explanation: 'seit einem Monat, seit drei Tagen.' },
        { question: 'Welcher Satz mit „seit“ ist richtig?', options: [
            'Ich habe Kopfschmerzen seit drei Tage.',
            'Ich habe seit drei Tagen Kopfschmerzen.',
            'Ich habe seit drei Tage Kopfschmerzen.'
          ], correctIndex: 1, explanation: 'Im Dativ Plural steht ein -n.' },
        { question: 'Welche Zeitform steht nach „seit“?', options: ['Präsens', 'Perfekt', 'Plusquamperfekt'], correctIndex: 0, explanation: 'Ich habe seit drei Tagen Schmerzen.' },
        { question: 'Welcher Passivsatz mit Modalverb ist richtig?', options: [
            'Das Formular muss unterschreiben.',
            'Das Formular muss unterschrieben werden.',
            'Das Formular muss werden unterschrieben.'
          ], correctIndex: 1, explanation: 'Partizip II plus werden plus Modalverb.' },
        { question: 'Was ist die einfachere Alternative zum Passiv?', options: ['„es“', '„man“', '„jemand“'], correctIndex: 1, explanation: 'Man muss das Formular ausfüllen.' },
        { question: 'Welcher Satz ist richtig?', options: [
            'Der Antrag prüft gerade.',
            'Der Antrag wird gerade geprüft.',
            'Der Antrag ist gerade prüfen.'
          ], correctIndex: 1, explanation: 'Der Antrag prüft nicht selbst.' },
        { question: 'Was ist der Unterschied zwischen „seit“ und „vor“?', options: [
            '„seit“ läuft noch, „vor“ ist vorbei',
            '„vor“ läuft noch, „seit“ ist vorbei',
            'kein Unterschied'
          ], correctIndex: 0, explanation: 'seit drei Tagen / vor drei Tagen.' },
        { question: 'Welche Bitte ist am höflichsten?', options: [
            'Verschieben Sie den Termin!',
            'Wäre es möglich, den Termin zu verschieben?',
            'Ich will einen anderen Termin.'
          ], correctIndex: 1, explanation: 'Konjunktiv II plus zu-Infinitiv.' },
        { question: 'Welchen Fall verlangt „weh tun“?', options: ['Akkusativ', 'Dativ', 'Nominativ'], correctIndex: 1, explanation: 'Mein Rücken tut mir weh.' },
        { question: 'Wie fragst du höflich nach der Frist?', options: [
            'Bis wann muss der Antrag eingereicht werden?',
            'Wann Antrag?',
            'Sagen Sie mir die Frist!'
          ], correctIndex: 0, explanation: 'Eine Frage im Passiv klingt sachlich.' },
        { question: 'Welche Form nimmst du beim Arzt?', options: ['die du-Form', 'die Sie-Form', 'den Imperativ'], correctIndex: 1, explanation: 'Auch auf dem Amt.' },
        { question: 'Wie gibst du weiter, was das Amt gesagt hat?', options: [
            'Mir wurde gesagt, dass ein Nachweis fehlt.',
            'Das Amt sagt mir ein Nachweis fehlt.',
            'Ein Nachweis fehlt sagt das Amt.'
          ], correctIndex: 0, explanation: 'Passiv plus dass-Satz.' },
        { question: 'Wie fragst du höflich nach, wenn du etwas nicht verstehst?', options: [
            'Was?',
            'Könnten Sie das bitte wiederholen?',
            'Nochmal!'
          ], correctIndex: 1, explanation: 'Der Konjunktiv II klingt höflich.' }
      ],
      sentenceBuild: [
        { prompt: 'Frag höflich: Ist der Antrag vollständig? (mit „Könnten Sie mir sagen“)', correctAnswer: 'Könnten Sie mir sagen, ob der Antrag vollständig ist?', explanation: 'Eine Ja/Nein-Frage → „ob“, das Verb am Ende.' },
        { prompt: 'Bitte höflich um einen Termin beim Hausarzt.', correctAnswer: 'Ich hätte gern einen Termin beim Hausarzt.', explanation: 'Konjunktiv II klingt höflich.' },
        { prompt: 'Beschreib dein Symptom: Halsschmerzen seit drei Tagen.', correctAnswer: 'Ich habe seit drei Tagen Halsschmerzen.', explanation: '„seit“ plus Dativ Plural.' },
        { prompt: 'Sag es im Passiv: Jemand prüft gerade den Antrag.', correctAnswer: 'Der Antrag wird gerade geprüft.', explanation: 'Wer prüft, ist nicht wichtig.' },
        { prompt: 'Sag es im Passiv mit Modalverb: Man muss das Formular unterschreiben.', correctAnswer: 'Das Formular muss unterschrieben werden.', explanation: 'Partizip II plus werden plus Modalverb.' },
        { prompt: 'Bitte sehr höflich: Du möchtest den Termin verschieben.', correctAnswer: 'Wäre es möglich, den Termin zu verschieben?', explanation: 'Konjunktiv II plus zu-Infinitiv.' },
        { prompt: 'Gib weiter: Das Amt sagt, ein Nachweis fehlt.', correctAnswer: 'Mir wurde gesagt, dass ein Nachweis fehlt.', explanation: 'Passiv plus dass-Satz.' },
        { prompt: 'Frag höflich nach: Du hast es nicht verstanden.', correctAnswer: 'Könnten Sie das bitte wiederholen?', explanation: 'Der Konjunktiv II klingt höflich.' },
        { prompt: 'Frag höflich: Wo muss ich das abgeben?', correctAnswer: 'Können Sie mir sagen, wo ich das abgeben muss?', explanation: 'Das Modalverb steht am Ende.' }
      ]
    },
    reviewCards: [
      { front: 'Seit drei Tagen Schmerzen', back: 'Ich habe seit drei Tagen Schmerzen.' },
      { front: 'Das Formular unterschreiben (Passiv)', back: 'Das Formular muss unterschrieben werden.' },
      { front: 'Höflich um einen Termin bitten', back: 'Ich hätte gern einen Termin.' },
      { front: 'Sehr höflich bitten', back: 'Wäre es möglich, den Termin zu verschieben?' },
      { front: '„seit“', back: 'Immer Dativ — im Plural mit -n: seit drei Tagen.' },
      { front: 'Zeitform nach „seit“', back: 'Präsens, nicht Perfekt.' },
      { front: '„seit“ oder „vor“?', back: 'seit läuft noch, vor ist vorbei.' },
      { front: 'Schmerzen ausdrücken', back: 'Mein Rücken tut mir weh.' },
      { front: 'Offizieller Ablauf', back: 'Der Antrag wird gerade geprüft.' },
      { front: 'Alternative zum Passiv', back: 'Man muss das Formular ausfüllen.' },
      { front: 'Höflich nachfragen', back: 'Könnten Sie das bitte wiederholen?' },
      { front: 'Weitergeben, was das Amt sagt', back: 'Mir wurde gesagt, dass …' }
    ],
    relatedTopics: ['b1-passive-with-modals', 'b1-reported-questions', 'b1-formal-emails-complaints', 'b1-everyday-advice']
  })
];
