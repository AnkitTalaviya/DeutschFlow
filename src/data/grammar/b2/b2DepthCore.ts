import { GrammarDepthMap } from '../grammarDepth';

/**
 * B2 depth, part 1: Brücke, Wortstellung, Nebensätze, Konnektoren,
 * Relativsätze, Partizipialattribute, Konjunktiv II, Passiv.
 *
 * Register per docs/german-only-plan.md §0a: the explanation prose is B1
 * German (target − 1), the example sentences stay at B2. `examples[].english`
 * is the short easy-German gloss, not a translation — that is the existing
 * convention in b2/ and it is kept here.
 *
 * Rule 1 of the rubric matters most: never explain a structure using that same
 * structure. Konjunktiv II is explained in the indicative, the Passiv in the
 * Aktiv.
 */
export const b2DepthCore: GrammarDepthMap = {
  'b2-b1-review-bridge': {
    detail: [
      'Auf B2 wächst nicht die Zahl der Regeln. Es wächst die Länge der Sätze.',
      'Ein B2-Satz trägt oft zwei oder drei Informationen. Auf B1 wären das zwei kurze Sätze.',
      'Die Satzklammer wird länger. Zwischen Verb und Verbende steht mehr Material.',
      'Achtung: Ein langer Satz ist kein besserer Satz. Er ist nur dann gut, wenn er klar bleibt.',
      'Kurz gesagt: Such beim Lesen zuerst die konjugierten Verben. Sie zeigen dir den Bau des Satzes.',
    ],
    patterns: [
      'Hauptsatz + Nebensatz + Relativsatz in einem Satz',
      'Lange Satzklammer: Der Antrag muss bis Freitag vollständig eingereicht werden.',
    ],
    tips: [
      'Schreib zuerst kurze Sätze. Verbinde sie danach mit Konnektoren.',
      'Lies deinen Text laut. Wo dir die Luft ausgeht, ist der Satz zu lang.',
    ],
    mistakes: [
      {
        mistake: 'Sätze immer länger machen, um formeller zu klingen.',
        whyWrong: 'Länge allein hilft nicht. Sie macht den Text oft nur unklar.',
        correctForm: 'Der Antrag wurde geprüft. Die Entscheidung folgt nächste Woche.',
      },
      {
        mistake: 'In der E-Mail an das Amt wie im Gespräch mit Freunden schreiben.',
        whyWrong: 'Auf B2 erwartet man, dass du das Register wechseln kannst.',
        correctForm: 'Ich bitte Sie um eine kurze Rückmeldung bis Freitag.',
      },
    ],
    examples: [
      { german: 'Da die Frist bereits abgelaufen ist, kann der Antrag leider nicht mehr berücksichtigt werden.', english: 'da-Satz plus Passiv mit Modalverb.', breakdown: 'da + Verb am Ende; kann … berücksichtigt werden.' },
      { german: 'Die Kollegin, mit der ich das Projekt bearbeite, ist diese Woche im Urlaub.', english: 'Relativsatz mit Präposition.', breakdown: 'mit der = Präposition + Relativpronomen im Dativ.' },
      { german: 'Es wäre hilfreich, wenn Sie mir die Unterlagen vorab zusenden könnten.', english: 'Höfliche Bitte mit Konjunktiv II.', breakdown: 'wäre + wenn-Satz mit könnten.' },
      { german: 'Nachdem alle Nachweise eingereicht worden waren, wurde der Antrag genehmigt.', english: 'Plusquamperfekt im Passiv.', breakdown: 'waren eingereicht worden; wurde genehmigt.' },
    ],
    comparisons: [
      {
        concept: 'B1 oder B2 im Schreiben?',
        explanation: 'Auf B1 reicht es, wenn der Leser dich versteht. Auf B2 soll der Text auch zur Situation passen. Eine Mail an eine Behörde klingt anders als eine Nachricht an eine Freundin.',
      },
    ],
    summary: [
      'B2 heißt: längere Sätze, aber gleiche Grundregeln.',
      'Register wählen ist auf B2 genauso wichtig wie Formen bilden.',
    ],
    checks: [
      { question: 'Was zeigt dir beim Lesen den Bau eines langen Satzes?', answer: 'Die konjugierten Verben', explanation: 'Zähle sie. Jedes konjugierte Verb gehört zu einem Satzteil.' },
      { question: 'Ist ein längerer Satz automatisch besser?', answer: 'Nein', explanation: 'Er ist nur dann besser, wenn er klar bleibt.' },
    ],
    choices: [
      {
        question: 'Welcher Satz passt in eine formelle E-Mail?',
        options: ['Schick mir mal die Unterlagen.', 'Ich bitte Sie um die Unterlagen.', 'Unterlagen bitte!'],
        correctIndex: 1,
        explanation: 'Die Sie-Form und das Verb bitten passen zum formellen Register.',
      },
      {
        question: 'Wie viele konjugierte Verben hat der Satz „Da es regnet, bleibe ich zu Hause“?',
        options: ['Eins', 'Zwei', 'Drei'],
        correctIndex: 1,
        explanation: 'regnet im Nebensatz und bleibe im Hauptsatz.',
      },
      {
        question: 'Welche Struktur ist im formellen Deutsch besonders häufig?',
        options: ['Das Passiv', 'Der Imperativ', 'Die Frage'],
        correctIndex: 0,
        explanation: 'Behörden und Firmen schreiben oft, was gemacht wird — nicht, wer es macht.',
      },
      {
        question: 'Was steht am Ende eines Nebensatzes?',
        options: ['Das Subjekt', 'Das konjugierte Verb', 'Die Zeitangabe'],
        correctIndex: 1,
        explanation: 'Das gilt auf B1 wie auf B2. Auf B2 ist der Weg dorthin nur länger.',
      },
      {
        question: 'Welcher Satz verbindet zwei Informationen am klarsten?',
        options: ['Der Antrag ist da. Er wird geprüft. Es dauert.', 'Der Antrag, der eingegangen ist, wird geprüft und dauert.', 'Der eingegangene Antrag wird zurzeit geprüft.'],
        correctIndex: 2,
        explanation: 'Das Partizipialattribut fasst zwei Aussagen in einem klaren Satz zusammen.',
      },
      {
        question: 'Welches Wort leitet einen Grund formell ein?',
        options: ['weil', 'da', 'denn'],
        correctIndex: 1,
        explanation: 'da ist formeller und steht oft am Satzanfang. Alle drei sind aber richtig.',
      },
    ],
    blanks: [
      { sentence: 'Da die Frist abgelaufen ___, kann ich nichts mehr machen. (sein)', answer: 'ist', explanation: 'Im da-Satz steht das konjugierte Verb am Ende.' },
      { sentence: 'Die Kollegin, ___ der ich arbeite, ist im Urlaub. (Präposition)', answer: 'mit', explanation: 'arbeiten mit + Dativ; das Relativpronomen der steht im Dativ.' },
      { sentence: 'Der Antrag wurde gestern ___. (genehmigen)', answer: 'genehmigt', explanation: 'Vorgangspassiv im Präteritum: wurde + Partizip II.' },
      { sentence: 'Ich ___ Ihnen dankbar, wenn Sie mir schreiben könnten. (sein, Konjunktiv II)', answer: 'wäre', explanation: 'wäre ist die höfliche Form von bin.' },
    ],
    builds: [
      { prompt: 'Formell: Ich bitte um eine kurze Rückmeldung bis Freitag.', correctAnswer: 'Ich bitte Sie um eine kurze Rückmeldung bis Freitag.', explanation: 'bitten um + Akkusativ, Sie-Form für das formelle Register.' },
      { prompt: 'Verbinde mit da: Die Frist ist abgelaufen. Ich kann nichts machen.', correctAnswer: 'Da die Frist abgelaufen ist, kann ich nichts machen.', explanation: 'Nebensatz zuerst, dann das Verb des Hauptsatzes.' },
    ],
    cards: [
      { front: 'Was ändert sich von B1 zu B2?', back: 'Nicht die Regeln, sondern die Satzlänge und das Register.' },
      { front: 'Wie findest du den Bau eines langen Satzes?', back: 'Zähle die konjugierten Verben.' },
    ],
  },

  'b2-word-order-advanced': {
    detail: [
      'Das Vorfeld ist die Position vor dem Verb. Dort steht nur ein Element.',
      'Was im Vorfeld steht, verbindet den Satz mit dem Text davor. Es ist meist bekannt.',
      'Das Satzende trägt die neue oder wichtige Information. Deutsche Sätze bauen sich zum Ende hin auf.',
      'Im Mittelfeld gilt: Pronomen früh, Bekanntes vor Neuem, unbestimmte Nomen spät.',
      'Achtung: nicht steht vor dem Teil, den es verneint. Für den ganzen Satz steht es möglichst weit rechts.',
      'Kurz gesagt: Die Wortstellung ist auf B2 kein Zufall. Sie steuert, was der Leser betont.',
    ],
    patterns: [
      'Vorfeld (ein Element) + Verb + Mittelfeld + Verbende',
      'Bekannt → Neu: Den Vertrag hat mir gestern ein Kollege gegeben.',
      'es als Platzhalter im Vorfeld: Es wurde lange diskutiert.',
    ],
    tips: [
      'Willst du etwas betonen, stell es ans Satzende — nicht nur nach vorn.',
      'Ein unbestimmtes Nomen (ein Kollege) ist meist neu. Es steht spät im Mittelfeld.',
    ],
    mistakes: [
      {
        mistake: 'Zwei Elemente ins Vorfeld stellen: Gestern der Chef hat angerufen.',
        whyWrong: 'Vor dem konjugierten Verb steht nur ein Element.',
        correctForm: 'Gestern hat der Chef angerufen.',
      },
      {
        mistake: 'Das Wichtigste immer an den Satzanfang stellen.',
        whyWrong: 'Im Deutschen trägt oft das Satzende die neue Information.',
        correctForm: 'Überzeugt hat mich am Ende der Preis.',
      },
    ],
    examples: [
      { german: 'Über die Ergebnisse wird morgen im Team gesprochen.', english: 'Das Thema steht im Vorfeld, das Passiv folgt.', breakdown: 'Vorfeld = Präpositionalphrase; wird … gesprochen.' },
      { german: 'Es wurde bei der Sitzung lange über den Vorschlag diskutiert.', english: 'Unpersönliches Passiv mit es im Vorfeld.', breakdown: 'es füllt nur die Position; es gibt kein Subjekt.' },
      { german: 'Mir hat an dem Angebot vor allem der Preis gefallen.', english: 'Pronomen früh, neue Information am Ende.', breakdown: 'mir gleich nach dem Verb; der Preis am Schluss.' },
      { german: 'Nicht die Technik war das Problem, sondern die Organisation.', english: 'Teilverneinung mit sondern.', breakdown: 'nicht steht direkt vor dem verneinten Teil.' },
    ],
    comparisons: [
      {
        concept: 'nicht am Ende oder in der Mitte?',
        explanation: 'Ich kenne den Kollegen nicht verneint den ganzen Satz. Nicht den Kollegen, sondern die Chefin verneint nur ein Wort. Die Position von nicht entscheidet, was gemeint ist.',
      },
    ],
    summary: [
      'Vorfeld: bekannt. Satzende: neu und wichtig.',
      'Nur ein Element steht vor dem konjugierten Verb.',
    ],
    checks: [
      { question: 'Wie viele Elemente stehen im Vorfeld?', answer: 'Genau eins', explanation: 'Es kann aus mehreren Wörtern bestehen, ist aber ein Element.' },
      { question: 'Wo steht im Deutschen meist die neue Information?', answer: 'Am Satzende', explanation: 'Deshalb wirkt das Satzende betont.' },
    ],
    choices: [
      {
        question: 'Welcher Satz betont den Preis am stärksten?',
        options: ['Der Preis hat mich überzeugt.', 'Mich hat vor allem der Preis überzeugt.', 'Ich war vom Preis überzeugt.'],
        correctIndex: 1,
        explanation: 'Der Preis steht spät im Satz und trägt so die neue Information.',
      },
      {
        question: 'Welcher Satz ist falsch gebaut?',
        options: ['Gestern hat der Chef angerufen.', 'Der Chef hat gestern angerufen.', 'Gestern der Chef hat angerufen.'],
        correctIndex: 2,
        explanation: 'Vor dem Verb stehen zwei Elemente. Das geht nicht.',
      },
      {
        question: 'Wozu dient „es“ in „Es wurde lange diskutiert“?',
        options: ['Es ist das Subjekt.', 'Es füllt nur das Vorfeld.', 'Es ist ein Objekt.'],
        correctIndex: 1,
        explanation: 'Beim unpersönlichen Passiv gibt es kein echtes Subjekt.',
      },
      {
        question: 'Wo steht „nicht“, wenn der ganze Satz verneint wird?',
        options: ['Ganz vorne', 'Möglichst weit rechts', 'Direkt nach dem Subjekt'],
        correctIndex: 1,
        explanation: 'Aber immer noch vor dem Verbende: Ich habe ihn nicht gesehen.',
      },
      {
        question: 'Welches Nomen steht meist spät im Mittelfeld?',
        options: ['Ein unbestimmtes Nomen', 'Ein Pronomen', 'Ein bestimmtes Nomen'],
        correctIndex: 0,
        explanation: 'Unbestimmt heißt meist: neu für den Leser.',
      },
      {
        question: 'Welcher Satz verneint nur einen Teil?',
        options: ['Ich habe den Vertrag nicht gelesen.', 'Nicht ich habe den Vertrag gelesen, sondern sie.', 'Ich habe nicht gelesen.'],
        correctIndex: 1,
        explanation: 'nicht steht direkt vor dem Teil, der verneint wird.',
      },
    ],
    blanks: [
      { sentence: 'Über den Vorschlag ___ gestern lange diskutiert. (werden)', answer: 'wurde', explanation: 'Das Vorfeld ist besetzt, also folgt das konjugierte Verb.' },
      { sentence: '___ wurde bei der Sitzung viel gelacht. (Platzhalter)', answer: 'Es', explanation: 'Beim unpersönlichen Passiv füllt es das Vorfeld.' },
      { sentence: 'Nicht der Preis, ___ der Service hat mich überzeugt.', answer: 'sondern', explanation: 'Nach einer Verneinung korrigiert sondern.' },
      { sentence: 'Ich finde ___ gut, dass alle mitmachen. (Platzhalter)', answer: 'es', explanation: 'es steht als Platzhalter für den dass-Satz.' },
    ],
    builds: [
      { prompt: 'Stell das Thema ins Vorfeld: Man spricht morgen über die Ergebnisse.', correctAnswer: 'Über die Ergebnisse wird morgen gesprochen.', explanation: 'Vorfeld = Thema, danach das konjugierte Verb.' },
      { prompt: 'Betone die Organisation: Die Technik war nicht das Problem.', correctAnswer: 'Nicht die Technik war das Problem, sondern die Organisation.', explanation: 'nicht steht direkt vor dem verneinten Teil, sondern korrigiert.' },
    ],
    cards: [
      { front: 'Was gehört ins Vorfeld?', back: 'Ein Element, meist etwas Bekanntes aus dem Text davor.' },
      { front: 'Wo steht die neue Information?', back: 'Am Satzende. Deutsche Sätze bauen sich zum Ende hin auf.' },
    ],
  },

  'b2-subordinate-clause-types': {
    detail: [
      'Auf B2 kommt es weniger auf die Wortstellung an. Sie ist immer gleich: Verb ans Ende.',
      'Wichtig ist die Wahl des Konnektors. Er sagt, welche Beziehung zwischen den Sätzen besteht.',
      'indem nennt die Methode: Man erreicht etwas, indem man etwas tut.',
      'sodass nennt die Folge. damit nennt das Ziel. Beide klingen ähnlich, meinen aber Verschiedenes.',
      'ohne dass und anstatt dass brauchen zwei verschiedene Subjekte. Bei gleichem Subjekt nimmt man ohne zu und anstatt zu.',
      'Achtung beim je-desto-Satz: Nach je steht der Nebensatz mit Verb am Ende. Nach desto folgt sofort das Verb.',
    ],
    patterns: [
      'Je + Komparativ + …, desto + Komparativ + Verb + Subjekt',
      'indem = Methode · sodass = Folge · damit = Ziel',
      'ohne dass / anstatt dass (zwei Subjekte) · ohne zu / anstatt zu (ein Subjekt)',
    ],
    tips: [
      'Frag dich: Wie? → indem. Mit welchem Ergebnis? → sodass. Wozu? → damit.',
      'Steht in beiden Teilen dasselbe Subjekt, ist die zu-Form kürzer und besser.',
    ],
    mistakes: [
      {
        mistake: 'Je mehr man übt, desto man wird besser.',
        whyWrong: 'Nach desto und dem Komparativ folgt sofort das konjugierte Verb.',
        correctForm: 'Je mehr man übt, desto besser wird man.',
      },
      {
        mistake: 'Ich habe die Prüfung bestanden, damit ich viel gelernt habe.',
        whyWrong: 'damit nennt ein Ziel, hier ist aber ein Grund gemeint.',
        correctForm: 'Ich habe die Prüfung bestanden, weil ich viel gelernt habe.',
      },
    ],
    examples: [
      { german: 'Man verbessert seine Aussprache, indem man laut liest.', english: 'indem nennt die Methode.', breakdown: 'indem + Verb am Ende.' },
      { german: 'Der Zug hatte Verspätung, sodass wir den Anschluss verpassten.', english: 'sodass nennt die Folge.', breakdown: 'Folge im Nebensatz, Verb am Ende.' },
      { german: 'Er ging, ohne dass wir es bemerkt hatten.', english: 'ohne dass bei zwei Subjekten.', breakdown: 'er / wir sind verschieden.' },
      { german: 'Je länger die Sitzung dauerte, desto unruhiger wurden alle.', english: 'je-desto mit zwei Komparativen.', breakdown: 'je + Verb am Ende; desto + Verb sofort.' },
    ],
    comparisons: [
      {
        concept: 'sodass oder damit?',
        explanation: 'sodass nennt, was passiert ist. damit nennt, was jemand erreichen will. Der Zug war spät, sodass ich zu spät kam beschreibt die Folge. Ich fahre früher, damit ich pünktlich bin nennt die Absicht.',
      },
    ],
    summary: [
      'Die Wortstellung ist immer gleich. Nur der Konnektor wechselt.',
      'indem = wie · sodass = Folge · damit = Ziel.',
    ],
    checks: [
      { question: 'Welcher Konnektor nennt die Methode?', answer: 'indem', explanation: 'Indem man übt, wird man besser.' },
      { question: 'Was folgt direkt nach „desto“ und dem Komparativ?', answer: 'Das konjugierte Verb', explanation: '…, desto besser wird man.' },
    ],
    choices: [
      {
        question: 'Welcher Satz nennt eine Folge?',
        options: ['Ich lerne, damit ich bestehe.', 'Ich war krank, sodass ich fehlte.', 'Ich lerne, indem ich lese.'],
        correctIndex: 1,
        explanation: 'sodass beschreibt, was daraus entstanden ist.',
      },
      {
        question: 'Welcher Satz ist richtig?',
        options: ['Je mehr ich übe, desto ich werde sicherer.', 'Je mehr ich übe, desto sicherer werde ich.', 'Je mehr übe ich, desto sicherer werde ich.'],
        correctIndex: 1,
        explanation: 'Nach je steht das Verb am Ende, nach desto + Komparativ sofort.',
      },
      {
        question: 'Welche Form passt bei gleichem Subjekt?',
        options: ['ohne dass', 'ohne zu', 'ohne wenn'],
        correctIndex: 1,
        explanation: 'Er ging, ohne sich zu verabschieden.',
      },
      {
        question: 'Was bedeutet „indem“?',
        options: ['Während', 'Dadurch, dass', 'Obwohl'],
        correctIndex: 1,
        explanation: 'indem nennt das Mittel oder die Methode.',
      },
      {
        question: 'Welcher Satz nennt ein Ziel?',
        options: ['Ich spreche laut, damit mich alle hören.', 'Ich spreche laut, sodass mich alle hören.', 'Ich spreche laut, weil mich alle hören.'],
        correctIndex: 0,
        explanation: 'damit nennt die Absicht.',
      },
      {
        question: 'Wo steht das Verb nach „obwohl“?',
        options: ['Auf Position 2', 'Am Ende', 'Direkt nach obwohl'],
        correctIndex: 1,
        explanation: 'obwohl leitet einen Nebensatz ein.',
      },
    ],
    blanks: [
      { sentence: 'Man lernt schneller, ___ man regelmäßig übt. (Methode)', answer: 'indem', explanation: 'indem nennt das Mittel.' },
      { sentence: 'Es regnete stark, ___ das Spiel abgesagt wurde. (Folge)', answer: 'sodass', explanation: 'sodass nennt das Ergebnis.' },
      { sentence: 'Ich schreibe es auf, ___ ich es nicht vergesse. (Ziel)', answer: 'damit', explanation: 'damit nennt die Absicht.' },
      { sentence: 'Je später es wurde, ___ ruhiger wurde es. (Komparativ)', answer: 'desto', explanation: 'je … desto verbindet zwei Entwicklungen.' },
    ],
    builds: [
      { prompt: 'Nenne die Methode: laut lesen → bessere Aussprache', correctAnswer: 'Man verbessert die Aussprache, indem man laut liest.', explanation: 'indem + Verb am Ende.' },
      { prompt: 'Nenne die Folge: Der Zug war spät. Wir verpassten den Anschluss.', correctAnswer: 'Der Zug war spät, sodass wir den Anschluss verpassten.', explanation: 'sodass leitet die Folge ein.' },
    ],
    cards: [
      { front: 'indem, sodass oder damit?', back: 'indem = wie · sodass = Folge · damit = Ziel.' },
      { front: 'Wortstellung bei je … desto', back: 'je + Verb am Ende, desto + Komparativ + Verb sofort.' },
    ],
  },

  'b2-connector-advanced': {
    detail: [
      'Jeder Konnektor gehört zu einer von drei Gruppen. Die Gruppe entscheidet über die Wortstellung.',
      'Gruppe 1 sind die Hauptsatz-Verbinder: und, aber, oder, denn, sondern. Sie ändern nichts.',
      'Gruppe 2 sind die Nebensatz-Konnektoren: weil, obwohl, während, da. Das Verb geht ans Ende.',
      'Gruppe 3 sind Adverbien: deshalb, trotzdem, dennoch, allerdings, folglich. Sie füllen das Vorfeld, das Verb folgt sofort.',
      'nämlich ist eine Ausnahme. Es steht nie am Satzanfang, sondern immer im Mittelfeld.',
      'Zweiteilige Konnektoren verbinden zwei gleiche Teile: sowohl … als auch, weder … noch, entweder … oder, zwar … aber.',
      'Achtung bei weder … noch: Der Satz ist schon verneint. Ein zusätzliches nicht wäre falsch.',
    ],
    patterns: [
      'Gruppe 1 (und, aber, denn): keine Umstellung',
      'Gruppe 2 (weil, obwohl, da): Verb ans Ende',
      'Gruppe 3 (deshalb, trotzdem, folglich): Verb sofort danach',
      'nämlich: nur im Mittelfeld',
    ],
    tips: [
      'Merke dir zu jedem neuen Konnektor die Gruppe, nicht nur die Bedeutung.',
      'denn und weil heißen dasselbe. Nur weil stellt den Satz um.',
    ],
    mistakes: [
      {
        mistake: 'Trotzdem er krank war, kam er zur Arbeit.',
        whyWrong: 'trotzdem ist ein Adverb und kann keinen Nebensatz einleiten. Dafür gibt es obwohl.',
        correctForm: 'Obwohl er krank war, kam er zur Arbeit.',
      },
      {
        mistake: 'Nämlich hatte ich keine Zeit.',
        whyWrong: 'nämlich steht nie auf Position 1.',
        correctForm: 'Ich hatte nämlich keine Zeit.',
      },
    ],
    examples: [
      { german: 'Die Kosten stiegen; folglich wurde das Projekt gestoppt.', english: 'folglich ist ein Adverb, das Verb folgt sofort.', breakdown: 'folglich + wurde + Subjekt.' },
      { german: 'Sowohl die Technik als auch der Service haben überzeugt.', english: 'Zweiteiliger Konnektor, Verb im Plural.', breakdown: 'sowohl … als auch verbindet zwei Subjekte.' },
      { german: 'Er hat weder angerufen noch geschrieben.', english: 'weder … noch verneint schon selbst.', breakdown: 'kein zusätzliches nicht.' },
      { german: 'Das Angebot ist zwar teuer, aber die Qualität stimmt.', english: 'zwar … aber räumt erst ein, dann folgt der Gegensatz.', breakdown: 'zwar im ersten Teil, aber verbindet.' },
    ],
    comparisons: [
      {
        concept: 'obwohl oder trotzdem?',
        explanation: 'Beide zeigen einen Gegensatz. obwohl leitet einen Nebensatz ein: Obwohl es regnet, gehe ich. trotzdem ist ein Adverb im Hauptsatz: Es regnet. Trotzdem gehe ich. Die Bedeutung ist gleich, der Satzbau nicht.',
      },
    ],
    summary: [
      'Erst die Gruppe klären, dann die Wortstellung.',
      'weder … noch enthält die Verneinung bereits.',
    ],
    checks: [
      { question: 'Zu welcher Gruppe gehört „folglich“?', answer: 'Zu den Adverbien', explanation: 'Das Verb folgt sofort: Folglich wurde …' },
      { question: 'Wo steht „nämlich“?', answer: 'Immer im Mittelfeld', explanation: 'Nie auf Position 1.' },
    ],
    choices: [
      {
        question: 'Welcher Satz ist richtig?',
        options: ['Trotzdem es regnet, gehe ich.', 'Obwohl es regnet, gehe ich.', 'Obwohl regnet es, gehe ich.'],
        correctIndex: 1,
        explanation: 'Nur obwohl kann einen Nebensatz einleiten.',
      },
      {
        question: 'An welcher Stelle im Satz steht „nämlich“?',
        options: ['Nämlich ich war krank.', 'Ich war nämlich krank.', 'Nämlich war ich krank.'],
        correctIndex: 1,
        explanation: 'nämlich steht im Mittelfeld, nach dem Verb.',
      },
      {
        question: 'Welcher Satz mit weder … noch ist richtig?',
        options: ['Er hat weder angerufen noch nicht geschrieben.', 'Er hat weder angerufen noch geschrieben.', 'Er hat nicht weder angerufen noch geschrieben.'],
        correctIndex: 1,
        explanation: 'weder … noch verneint bereits.',
      },
      {
        question: 'Welcher Konnektor stellt den Satz NICHT um?',
        options: ['weil', 'denn', 'obwohl'],
        correctIndex: 1,
        explanation: 'denn gehört zu den Hauptsatz-Verbindern.',
      },
      {
        question: 'Was passt: „Das Gehalt ist gut, ___ die Arbeitszeiten sind hart.“',
        options: ['sondern', 'allerdings', 'nämlich'],
        correctIndex: 1,
        explanation: 'allerdings schränkt ein. sondern bräuchte eine Verneinung davor.',
      },
      {
        question: 'Welches Paar gehört zusammen?',
        options: ['sowohl … oder', 'entweder … noch', 'entweder … oder'],
        correctIndex: 2,
        explanation: 'entweder … oder nennt zwei Möglichkeiten.',
      },
    ],
    blanks: [
      { sentence: 'Die Kosten stiegen. ___ wurde das Projekt gestoppt. (Folge, Adverb)', answer: 'Folglich', explanation: 'Adverb im Vorfeld, Verb folgt sofort.' },
      { sentence: '___ die Technik ___ der Service haben überzeugt. (beide)', answer: 'Sowohl / als auch', explanation: 'sowohl … als auch verbindet zwei gleichwertige Teile.' },
      { sentence: 'Er hat ___ angerufen noch geschrieben.', answer: 'weder', explanation: 'weder … noch, ohne zusätzliches nicht.' },
      { sentence: 'Ich konnte nicht kommen. Ich hatte ___ keine Zeit.', answer: 'nämlich', explanation: 'nämlich steht im Mittelfeld und gibt den Grund.' },
    ],
    builds: [
      { prompt: 'Mit obwohl: Es regnet. Ich gehe zum Kurs.', correctAnswer: 'Obwohl es regnet, gehe ich zum Kurs.', explanation: 'Nebensatz zuerst, dann das Verb des Hauptsatzes.' },
      { prompt: 'Mit weder … noch: Er hat nicht angerufen. Er hat nicht geschrieben.', correctAnswer: 'Er hat weder angerufen noch geschrieben.', explanation: 'Die Verneinung steckt schon im Konnektor.' },
    ],
    cards: [
      { front: 'Die drei Konnektorgruppen', back: 'Hauptsatz-Verbinder (keine Umstellung) · Nebensatz (Verb ans Ende) · Adverb (Verb sofort).' },
      { front: 'Wo steht nämlich?', back: 'Immer im Mittelfeld, nie auf Position 1.' },
    ],
  },

  'b2-relative-clauses-advanced': {
    detail: [
      'Genus und Numerus kommen vom Bezugswort. Den Fall bestimmt die Rolle im Relativsatz.',
      'Der Genitiv heißt dessen bei maskulin und neutral, deren bei feminin und im Plural.',
      'Nach dessen und deren folgt das Nomen ohne Artikel: der Kollege, dessen Vertrag …',
      'Steht ein Verb mit fester Präposition im Relativsatz, kommt die Präposition vor das Relativpronomen.',
      'was steht nach alles, nichts, etwas, vieles und nach einem neutralen Superlativ wie das Beste.',
      'was steht auch dann, wenn sich der Relativsatz auf den ganzen Satz davor bezieht.',
      'Bei Orten kann wo den Relativsatz einleiten: die Stadt, wo ich studiert habe.',
    ],
    patterns: [
      'Bezugswort → Genus und Numerus · Rolle im Relativsatz → Fall',
      'Genitiv: dessen (m/n) · deren (f/Pl) + Nomen ohne Artikel',
      'Präposition + Relativpronomen: das Projekt, an dem wir arbeiten',
      'was nach alles, nichts, etwas, das Beste und nach ganzen Sätzen',
    ],
    tips: [
      'Bilde den Relativsatz zuerst als eigenen Satz. Dann siehst du den Fall sofort.',
      'Frag beim Fall nicht nach dem Hauptsatz, sondern nach dem Verb im Relativsatz.',
    ],
    mistakes: [
      {
        mistake: 'Der Kollege, den Vertrag ausläuft, sucht eine Stelle.',
        whyWrong: 'Hier gehört der Vertrag dem Kollegen. Das ist der Genitiv.',
        correctForm: 'Der Kollege, dessen Vertrag ausläuft, sucht eine Stelle.',
      },
      {
        mistake: 'Das ist alles, das ich weiß.',
        whyWrong: 'Nach alles steht was.',
        correctForm: 'Das ist alles, was ich weiß.',
      },
    ],
    examples: [
      { german: 'Die Firma, deren Angebot am besten war, hat den Auftrag bekommen.', english: 'Genitiv im Femininum: deren.', breakdown: 'deren + Nomen ohne Artikel.' },
      { german: 'Das Projekt, an dem wir seit Monaten arbeiten, ist fast fertig.', english: 'Präposition vor dem Relativpronomen.', breakdown: 'arbeiten an + Dativ → an dem.' },
      { german: 'Er hat sich nicht gemeldet, was mich sehr geärgert hat.', english: 'was bezieht sich auf den ganzen Satz.', breakdown: 'Bezug = die ganze Aussage davor.' },
      { german: 'Das ist das Beste, was mir passieren konnte.', english: 'was nach neutralem Superlativ.', breakdown: 'das Beste + was.' },
    ],
    comparisons: [
      {
        concept: 'der, den oder dem?',
        explanation: 'Alle drei können sich auf ein maskulines Nomen beziehen. Der Fall kommt aus dem Relativsatz: der Mann, der anruft (Subjekt), der Mann, den ich kenne (Akkusativ), der Mann, dem ich helfe (Dativ).',
      },
    ],
    summary: [
      'Genus vom Bezugswort, Fall aus dem Relativsatz.',
      'was nach alles, nichts, etwas und nach ganzen Sätzen.',
    ],
    checks: [
      { question: 'Welches Relativpronomen steht im Genitiv Plural?', answer: 'deren', explanation: 'Die Kollegen, deren Anträge fehlen …' },
      { question: 'Woher kommt der Fall des Relativpronomens?', answer: 'Aus seiner Rolle im Relativsatz', explanation: 'Nicht aus dem Hauptsatz.' },
    ],
    choices: [
      {
        question: 'Welches Relativpronomen ist hier das Subjekt?',
        options: ['Der Mann, den mir geholfen hat.', 'Der Mann, der mir geholfen hat.', 'Der Mann, dem mir geholfen hat.'],
        correctIndex: 1,
        explanation: 'Im Relativsatz ist der Mann das Subjekt, also Nominativ.',
      },
      {
        question: 'Ergänze: Das Projekt, ___ dem wir arbeiten, ist neu.',
        options: ['an', 'auf', 'über'],
        correctIndex: 0,
        explanation: 'arbeiten an + Dativ; die Präposition steht vor dem Pronomen.',
      },
      {
        question: 'Ergänze: Die Firma, ___ Angebot am besten war …',
        options: ['dessen', 'deren', 'derer'],
        correctIndex: 1,
        explanation: 'die Firma ist feminin, also deren.',
      },
      {
        question: 'Ergänze: Es gibt nichts, ___ mich überrascht.',
        options: ['das', 'was', 'dem'],
        correctIndex: 1,
        explanation: 'Nach nichts steht was.',
      },
      {
        question: 'Welcher Satz bezieht sich auf den ganzen Satz davor?',
        options: ['Er kam zu spät, der mich ärgerte.', 'Er kam zu spät, was mich ärgerte.', 'Er kam zu spät, den mich ärgerte.'],
        correctIndex: 1,
        explanation: 'Für einen ganzen Satz als Bezug steht was.',
      },
      {
        question: 'Ergänze: Der Kollege, ___ ich vertraue, ist heute da.',
        options: ['den', 'dem', 'dessen'],
        correctIndex: 1,
        explanation: 'vertrauen verlangt den Dativ.',
      },
    ],
    blanks: [
      { sentence: 'Die Kollegin, ___ Auto kaputt ist, kommt später. (Genitiv)', answer: 'deren', explanation: 'die Kollegin ist feminin → deren.' },
      { sentence: 'Das Thema, über ___ wir gesprochen haben, ist wichtig.', answer: 'das', explanation: 'sprechen über + Akkusativ, Neutrum → das.' },
      { sentence: 'Das ist alles, ___ ich dazu sagen kann.', answer: 'was', explanation: 'Nach alles steht was.' },
      { sentence: 'Der Mitarbeiter, ___ Vertrag ausläuft, sucht eine Stelle. (Genitiv)', answer: 'dessen', explanation: 'der Mitarbeiter ist maskulin → dessen.' },
    ],
    builds: [
      { prompt: 'Verbinde: Das Projekt ist neu. Wir arbeiten seit Monaten daran.', correctAnswer: 'Das Projekt, an dem wir seit Monaten arbeiten, ist neu.', explanation: 'Präposition vor dem Relativpronomen, Verb am Ende.' },
      { prompt: 'Verbinde mit Genitiv: Die Firma hat gewonnen. Ihr Angebot war am besten.', correctAnswer: 'Die Firma, deren Angebot am besten war, hat gewonnen.', explanation: 'deren + Nomen ohne Artikel.' },
    ],
    cards: [
      { front: 'Woher kommt der Fall im Relativsatz?', back: 'Aus der Rolle im Relativsatz — nicht aus dem Hauptsatz.' },
      { front: 'Wann steht was?', back: 'Nach alles, nichts, etwas, das Beste — und für einen ganzen Satz.' },
    ],
  },

  'b2-participial-attributes': {
    detail: [
      'Das Partizipialattribut ersetzt einen Relativsatz. Es macht Texte kürzer und formeller.',
      'Partizip I bildet man mit Infinitiv + d: lachend, wartend, steigend.',
      'Partizip I ist aktiv und gleichzeitig: der wartende Kunde = der Kunde, der wartet.',
      'Partizip II ist passiv und abgeschlossen: der geprüfte Antrag = der Antrag, der geprüft wurde.',
      'zu + Partizip I zeigt Notwendigkeit im Passiv: die zu prüfenden Anträge = die Anträge, die geprüft werden müssen.',
      'Das Partizip bekommt dieselbe Endung wie ein normales Adjektiv.',
      'Achtung: Diese Form gehört in geschriebene Texte. Im Gespräch nimmt man lieber den Relativsatz.',
    ],
    patterns: [
      'Artikel + (Ergänzungen) + Partizip + Endung + Nomen',
      'Partizip I = aktiv, gleichzeitig · Partizip II = passiv, abgeschlossen',
      'zu + Partizip I = muss oder kann gemacht werden',
    ],
    tips: [
      'Lös das Attribut im Kopf in einen Relativsatz auf. Dann siehst du sofort die Bedeutung.',
      'Frag: Tut es etwas (Partizip I) oder wurde etwas mit ihm getan (Partizip II)?',
    ],
    mistakes: [
      {
        mistake: 'der geprüfende Antrag',
        whyWrong: 'Der Antrag prüft nicht selbst. Er wird geprüft.',
        correctForm: 'der geprüfte Antrag',
      },
      {
        mistake: 'die zu prüfende Anträge',
        whyWrong: 'Das Partizip braucht die Pluralendung wie ein Adjektiv.',
        correctForm: 'die zu prüfenden Anträge',
      },
    ],
    examples: [
      { german: 'Die von der Behörde ausgestellte Bescheinigung gilt ein Jahr.', english: 'Partizip II, passiv und abgeschlossen.', breakdown: '= die Bescheinigung, die ausgestellt wurde.' },
      { german: 'Die stetig steigenden Kosten sind ein Problem.', english: 'Partizip I, aktiv und gleichzeitig.', breakdown: '= die Kosten, die stetig steigen.' },
      { german: 'Die noch zu klärenden Fragen stehen auf der Liste.', english: 'zu + Partizip I: Notwendigkeit.', breakdown: '= die Fragen, die geklärt werden müssen.' },
      { german: 'Der im letzten Jahr eingeführte Prozess funktioniert gut.', english: 'Zeitangabe steht im Attribut.', breakdown: '= der Prozess, der eingeführt wurde.' },
    ],
    comparisons: [
      {
        concept: 'Partizip I oder Partizip II?',
        explanation: 'das lesende Kind heißt: Das Kind liest. das gelesene Buch heißt: Jemand hat das Buch gelesen. Partizip I zeigt, wer handelt. Partizip II zeigt, womit gehandelt wurde.',
      },
    ],
    summary: [
      'Partizip I aktiv, Partizip II passiv, zu + Partizip I notwendig.',
      'Endungen wie beim Adjektiv.',
    ],
    checks: [
      { question: 'Was bedeutet „die zu lösende Aufgabe“?', answer: 'Die Aufgabe, die gelöst werden muss', explanation: 'zu + Partizip I zeigt Notwendigkeit.' },
      { question: 'Aktiv oder passiv: „der wartende Kunde“?', answer: 'Aktiv', explanation: 'Der Kunde wartet selbst.' },
    ],
    choices: [
      {
        question: 'Was bedeutet „der geprüfte Antrag“?',
        options: ['Der Antrag, der prüft', 'Der Antrag, der geprüft wurde', 'Der Antrag, der geprüft werden muss'],
        correctIndex: 1,
        explanation: 'Partizip II ist passiv und abgeschlossen.',
      },
      {
        question: 'Was bedeutet „die zu zahlenden Gebühren“?',
        options: ['Die Gebühren, die gezahlt wurden', 'Die Gebühren, die zahlen', 'Die Gebühren, die gezahlt werden müssen'],
        correctIndex: 2,
        explanation: 'zu + Partizip I zeigt eine Notwendigkeit.',
      },
      {
        question: 'Welche Form ist richtig?',
        options: ['die steigende Kosten', 'die steigenden Kosten', 'die gestiegene Kosten'],
        correctIndex: 1,
        explanation: 'Plural nach die verlangt die Endung -en.',
      },
      {
        question: 'Welches Attribut passt zu „das Kind liest“?',
        options: ['das gelesene Kind', 'das lesende Kind', 'das zu lesende Kind'],
        correctIndex: 1,
        explanation: 'Partizip I, weil das Kind selbst handelt.',
      },
      {
        question: 'Wo benutzt man Partizipialattribute vor allem?',
        options: ['Im Gespräch', 'In geschriebenen und formellen Texten', 'Nur in Fragen'],
        correctIndex: 1,
        explanation: 'Im Gespräch klingt der Relativsatz natürlicher.',
      },
      {
        question: 'Mach einen Relativsatz aus „der gut vorbereitete Vortrag“.',
        options: ['der Vortrag, der gut vorbereitet wurde', 'der Vortrag, der gut vorbereitet', 'der Vortrag, der sich gut vorbereitet'],
        correctIndex: 0,
        explanation: 'Partizip II wird zum Passiv im Relativsatz.',
      },
    ],
    blanks: [
      { sentence: 'Die von der Firma ___ (einreichen) Unterlagen sind vollständig.', answer: 'eingereichten', explanation: 'Partizip II mit Pluralendung -en.' },
      { sentence: 'Die stetig ___ (steigen) Preise sind ein Problem.', answer: 'steigenden', explanation: 'Partizip I: steigen + d + Endung.' },
      { sentence: 'Die noch zu ___ (klären) Fragen kommen morgen dran.', answer: 'klärenden', explanation: 'zu + Partizip I + Pluralendung.' },
      { sentence: 'Der gestern ___ (unterschreiben) Vertrag liegt im Büro.', answer: 'unterschriebene', explanation: 'Partizip II, maskulin Nominativ nach der → -e.' },
    ],
    builds: [
      { prompt: 'Kürze: die Unterlagen, die eingereicht wurden', correctAnswer: 'die eingereichten Unterlagen', explanation: 'Partizip II als Attribut, Endung wie beim Adjektiv.' },
      { prompt: 'Kürze: die Fragen, die geklärt werden müssen', correctAnswer: 'die zu klärenden Fragen', explanation: 'zu + Partizip I zeigt die Notwendigkeit.' },
    ],
    cards: [
      { front: 'Partizip I oder II?', back: 'I = aktiv und gleichzeitig · II = passiv und abgeschlossen.' },
      { front: 'die zu prüfenden Anträge', back: '= die Anträge, die geprüft werden müssen.' },
    ],
  },

  'b2-konjunktiv2-advanced': {
    detail: [
      'Der Konjunktiv II hat nur eine Form für die Vergangenheit: hätte oder wäre plus Partizip II.',
      'Man wählt hätte oder wäre genau so wie im Perfekt.',
      'Bei Modalverben steht am Ende ein doppelter Infinitiv: Ich hätte früher gehen müssen.',
      'Nach als ob steht der Konjunktiv II, und das Verb geht ans Ende.',
      'Nach als allein steht das Verb direkt danach: Er tut so, als wüsste er alles.',
      'Bei vielen Verben klingt die alte Form altmodisch. Dann nimmt man würde plus Infinitiv.',
      'Bei sein, haben, werden und den Modalverben nimmt man nie würde. Dort heißt es wäre, hätte, würde, könnte, müsste.',
      'Achtung: hätte … sollen drückt eine Kritik oder ein Bedauern über die Vergangenheit aus.',
    ],
    patterns: [
      'Vergangenheit: hätte / wäre + Partizip II',
      'Mit Modalverb: hätte + Infinitiv + Modalinfinitiv',
      'als ob + Verb am Ende · als + Verb sofort',
    ],
    tips: [
      'Es gibt nur eine Vergangenheitsform. Das macht den Konjunktiv II einfacher, als er aussieht.',
      'Prüfe zuerst: Rede ich über jetzt oder über früher? Danach wählst du die Form.',
    ],
    mistakes: [
      {
        mistake: 'Wenn ich das gewusst hätte, würde ich anders entschieden haben.',
        whyWrong: 'Für die Vergangenheit reicht hätte plus Partizip II.',
        correctForm: 'Wenn ich das gewusst hätte, hätte ich anders entschieden.',
      },
      {
        mistake: 'Er tut so, als ob er alles weiß.',
        whyWrong: 'Nach als ob steht der Konjunktiv II.',
        correctForm: 'Er tut so, als ob er alles wüsste.',
      },
    ],
    examples: [
      { german: 'Wenn wir früher gebucht hätten, wäre es deutlich günstiger gewesen.', english: 'Irreale Bedingung in der Vergangenheit.', breakdown: 'hätten gebucht + wäre gewesen.' },
      { german: 'Ich hätte den Termin absagen sollen.', english: 'Kritik an der eigenen Vergangenheit.', breakdown: 'hätte + absagen + sollen.' },
      { german: 'Sie tut so, als ob sie nichts davon gewusst hätte.', english: 'als ob mit Vergangenheit, Verb am Ende.', breakdown: 'als ob … gewusst hätte.' },
      { german: 'An Ihrer Stelle würde ich noch einmal nachfragen.', english: 'Vorsichtiger Rat mit würde.', breakdown: 'würde + Infinitiv am Ende.' },
    ],
    comparisons: [
      {
        concept: 'wäre oder würde sein?',
        explanation: 'Bei sein, haben und den Modalverben nimmt man immer die kurze Form: wäre, hätte, könnte, müsste. würde sein klingt falsch. Bei den meisten anderen Verben ist würde die normale Wahl.',
      },
    ],
    summary: [
      'Nur eine Vergangenheitsform: hätte oder wäre + Partizip II.',
      'Nach als ob steht das Verb am Ende, nach als sofort.',
    ],
    checks: [
      { question: 'Wie viele Vergangenheitsformen hat der Konjunktiv II?', answer: 'Nur eine', explanation: 'hätte oder wäre plus Partizip II.' },
      { question: 'Was drückt „Ich hätte anrufen sollen“ aus?', answer: 'Bedauern oder Kritik über die Vergangenheit', explanation: 'Ich habe es nicht getan, und das war ein Fehler.' },
    ],
    choices: [
      {
        question: 'Welcher Satz ist richtig?',
        options: ['Wenn ich Zeit hätte gehabt, wäre ich gekommen.', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.', 'Wenn ich Zeit haben würde, wäre ich gekommen.'],
        correctIndex: 1,
        explanation: 'Partizip II steht vor hätte am Satzende.',
      },
      {
        question: 'Ergänze: Er tut so, als ob er alles ___.',
        options: ['weiß', 'wüsste', 'gewusst'],
        correctIndex: 1,
        explanation: 'Nach als ob steht der Konjunktiv II.',
      },
      {
        question: 'Welche Form nimmt man NIE mit würde?',
        options: ['gehen', 'sein', 'arbeiten'],
        correctIndex: 1,
        explanation: 'Bei sein heißt es wäre.',
      },
      {
        question: 'Welcher Satz drückt eine Kritik an der Vergangenheit aus?',
        options: ['Ich sollte anrufen.', 'Ich hätte anrufen sollen.', 'Ich würde anrufen.'],
        correctIndex: 1,
        explanation: 'hätte … sollen bedeutet: Ich habe es nicht getan.',
      },
      {
        question: 'Ergänze: Er tut so, als ___ er alles.',
        options: ['wüsste', 'ob er wüsste', 'weiß'],
        correctIndex: 0,
        explanation: 'Nach als allein folgt das Verb sofort.',
      },
      {
        question: 'Welcher Satz ist ein vorsichtiger Rat?',
        options: ['Frag noch einmal nach!', 'An Ihrer Stelle würde ich nachfragen.', 'Sie fragen noch einmal nach.'],
        correctIndex: 1,
        explanation: 'Der Konjunktiv II macht den Rat weicher.',
      },
    ],
    blanks: [
      { sentence: 'Wenn wir früher ___ (buchen), wäre es günstiger gewesen.', answer: 'gebucht hätten', explanation: 'Vergangenheit: hätten + Partizip II am Ende.' },
      { sentence: 'Ich ___ den Termin absagen sollen. (haben, Konjunktiv II)', answer: 'hätte', explanation: 'hätte + Infinitiv + Modalinfinitiv.' },
      { sentence: 'Sie tut so, als ob sie nichts ___ (wissen).', answer: 'wüsste', explanation: 'Nach als ob steht der Konjunktiv II am Ende.' },
      { sentence: 'An deiner Stelle ___ ich noch einmal nachfragen. (werden)', answer: 'würde', explanation: 'würde + Infinitiv für einen vorsichtigen Rat.' },
    ],
    builds: [
      { prompt: 'Irreal, Vergangenheit: Wir haben nicht früher gebucht. Es war teuer.', correctAnswer: 'Wenn wir früher gebucht hätten, wäre es günstiger gewesen.', explanation: 'Beide Teile stehen in der Vergangenheitsform.' },
      { prompt: 'Kritik an dir selbst: Du hast nicht angerufen.', correctAnswer: 'Ich hätte anrufen sollen.', explanation: 'hätte + Infinitiv + sollen.' },
    ],
    cards: [
      { front: 'Konjunktiv II Vergangenheit', back: 'Nur eine Form: hätte oder wäre + Partizip II.' },
      { front: 'als ob oder als?', back: 'als ob → Verb am Ende · als → Verb sofort danach.' },
    ],
  },

  'b2-passive-advanced': {
    detail: [
      'Das Vorgangspassiv beschreibt, was passiert: werden plus Partizip II.',
      'Das Zustandspassiv beschreibt das Ergebnis: sein plus Partizip II.',
      'Im Perfekt des Vorgangspassivs steht am Ende worden, nicht geworden.',
      'Beim unpersönlichen Passiv gibt es kein Subjekt: Hier wird nicht geraucht.',
      'Mit Modalverb steht am Ende werden: Der Antrag muss geprüft werden.',
      'Für das Passiv gibt es Ersatzformen. Sie klingen oft leichter.',
      'Ersatzformen sind: man, sich lassen, sein plus zu plus Infinitiv und Adjektive auf -bar.',
      'Achtung: Nur Verben mit Akkusativobjekt bilden ein normales Passiv.',
    ],
    patterns: [
      'Vorgangspassiv: werden + Partizip II',
      'Zustandspassiv: sein + Partizip II',
      'Perfekt: ist … worden · Mit Modalverb: muss … werden',
      'Ersatzformen: man · sich lassen · sein + zu + Infinitiv · -bar',
    ],
    tips: [
      'Frag: Passiert es gerade (Vorgang) oder ist es schon fertig (Zustand)?',
      'worden ohne ge- gehört zum Passiv. geworden gehört zum Verb werden selbst.',
    ],
    mistakes: [
      {
        mistake: 'Der Antrag ist gestern geprüft geworden.',
        whyWrong: 'Im Passiv heißt das Partizip worden.',
        correctForm: 'Der Antrag ist gestern geprüft worden.',
      },
      {
        mistake: 'Das Problem kann gelöst.',
        whyWrong: 'Beim Passiv mit Modalverb fehlt werden am Ende.',
        correctForm: 'Das Problem kann gelöst werden.',
      },
    ],
    examples: [
      { german: 'Der Antrag ist bereits geprüft worden.', english: 'Perfekt im Vorgangspassiv.', breakdown: 'ist + Partizip II + worden.' },
      { german: 'Das Geschäft ist seit gestern geschlossen.', english: 'Zustandspassiv: das Ergebnis.', breakdown: 'ist + geschlossen, kein worden.' },
      { german: 'In der Kantine wird zwischen zwölf und zwei gegessen.', english: 'Unpersönliches Passiv ohne Subjekt.', breakdown: 'wird + gegessen, kein Handelnder.' },
      { german: 'Das Problem lässt sich schnell lösen.', english: 'Ersatzform mit sich lassen.', breakdown: '= kann gelöst werden.' },
    ],
    comparisons: [
      {
        concept: 'ist geöffnet oder ist geöffnet worden?',
        explanation: 'Das Geschäft ist geöffnet beschreibt den Zustand jetzt. Das Geschäft ist um neun geöffnet worden beschreibt den Vorgang von damals. Das kleine Wort worden macht den Unterschied.',
      },
    ],
    summary: [
      'werden = Vorgang, sein = Zustand.',
      'Ersatzformen: man, sich lassen, sein + zu + Infinitiv, -bar.',
    ],
    checks: [
      { question: 'Welches Partizip steht im Perfekt des Passivs?', answer: 'worden', explanation: 'ist geprüft worden, nicht geworden.' },
      { question: 'Was bedeutet „Das lässt sich lösen“?', answer: 'Das kann gelöst werden', explanation: 'sich lassen ist eine Ersatzform des Passivs.' },
    ],
    choices: [
      {
        question: 'Welcher Satz beschreibt einen Zustand?',
        options: ['Das Fenster wird geöffnet.', 'Das Fenster ist geöffnet.', 'Das Fenster ist geöffnet worden.'],
        correctIndex: 1,
        explanation: 'sein + Partizip II ohne worden ist das Zustandspassiv.',
      },
      {
        question: 'Ergänze: Der Antrag muss noch geprüft ___.',
        options: ['sein', 'werden', 'worden'],
        correctIndex: 1,
        explanation: 'Beim Passiv mit Modalverb steht werden am Ende.',
      },
      {
        question: 'Ergänze: Die Halle ist gestern renoviert ___.',
        options: ['geworden', 'worden', 'werden'],
        correctIndex: 1,
        explanation: 'Im Passiv verliert das Partizip von werden das ge-.',
      },
      {
        question: 'Welcher Satz ist unpersönliches Passiv?',
        options: ['Das Essen wird gekocht.', 'Hier wird nicht geraucht.', 'Er wird gefragt.'],
        correctIndex: 1,
        explanation: 'Es gibt kein Subjekt; die Regel gilt für alle.',
      },
      {
        question: 'Welche Ersatzform bedeutet „kann gemacht werden“?',
        options: ['Es ist gemacht.', 'Es lässt sich machen.', 'Es wurde gemacht.'],
        correctIndex: 1,
        explanation: 'sich lassen ersetzt können + Passiv.',
      },
      {
        question: 'Welcher Satz nutzt „sein + zu + Infinitiv“ richtig?',
        options: ['Das Formular ist auszufüllen.', 'Das Formular ist ausfüllen.', 'Das Formular ist ausgefüllt zu.'],
        correctIndex: 0,
        explanation: '= Das Formular muss ausgefüllt werden.',
      },
    ],
    blanks: [
      { sentence: 'Der Vertrag ist gestern unterschrieben ___.', answer: 'worden', explanation: 'Perfekt im Vorgangspassiv endet auf worden.' },
      { sentence: 'Das Problem muss bis Freitag gelöst ___.', answer: 'werden', explanation: 'Passiv mit Modalverb: werden am Ende.' },
      { sentence: 'In der Kantine ___ von zwölf bis zwei gegessen. (unpersönlich)', answer: 'wird', explanation: 'Unpersönliches Passiv ohne Subjekt.' },
      { sentence: 'Die Aufgabe ___ sich leicht lösen. (Ersatzform)', answer: 'lässt', explanation: 'sich lassen bedeutet: kann gelöst werden.' },
    ],
    builds: [
      { prompt: 'Passiv mit Modalverb: Man muss den Antrag prüfen.', correctAnswer: 'Der Antrag muss geprüft werden.', explanation: 'Modalverb auf Position 2, werden am Ende.' },
      { prompt: 'Ersatzform mit sich lassen: Das Problem kann gelöst werden.', correctAnswer: 'Das Problem lässt sich lösen.', explanation: 'sich lassen ersetzt können + Passiv.' },
    ],
    cards: [
      { front: 'worden oder geworden?', back: 'worden gehört zum Passiv · geworden zum Verb werden selbst.' },
      { front: 'Vier Ersatzformen des Passivs', back: 'man · sich lassen · sein + zu + Infinitiv · Adjektiv auf -bar.' },
    ],
  },
};
