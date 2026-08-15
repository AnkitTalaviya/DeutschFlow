import { GrammarDepthMap } from '../grammarDepth';

/**
 * C1 depth, part 2: Nominalstil, Partizipialkonstruktionen, formelles
 * Schreiben, Relativsätze, Infinitivsätze, Präpositionen und Register.
 *
 * Register per docs/german-only-plan.md §0a: explanation prose in B2 German,
 * example sentences at C1, `examples[].english` as the short German gloss.
 */
export const c1DepthStyle: GrammarDepthMap = {
  'c1-nominal-style': {
    detail: [
      'Der Nominalstil verdichtet einen ganzen Nebensatz zu einer Präpositionalphrase.',
      'Typische Einleitungen sind unter Berücksichtigung, im Falle, nach Abschluss, anhand, mangels und mittels.',
      'Ein Funktionsverbgefüge besteht aus einem blassen Verb und einem Nomen: zur Anwendung kommen, in Betracht ziehen, Berücksichtigung finden.',
      'Solche Gefüge klingen amtlich. Sie sind oft nur eine gedehnte Form eines einfachen Verbs: anwenden, erwägen, berücksichtigen.',
      'Die eigentliche Gefahr ist nicht die Länge, sondern die verschwundene Person: Wer prüft, wer entscheidet, wer haftet?',
      'Eine Kette aus drei oder mehr Genitiven macht jeden Satz schwer: die Prüfung der Einhaltung der Vorgaben.',
      'Kurz gesagt: Verdichte, solange der Leser noch weiß, wer handelt.',
    ],
    patterns: [
      'Nebensatz → Phrase: weil … → wegen + Genitiv · wenn … → im Falle + Genitiv',
      'Funktionsverbgefüge: zur Anwendung kommen · in Betracht ziehen · Kritik üben',
      'Warnung: Genitivkette — die Prüfung der Einhaltung der Vorgaben',
    ],
    tips: [
      'Frag bei jedem verdichteten Satz: Steht noch da, wer handelt? Wenn nicht, war die Verdichtung zu stark.',
      'Ein Funktionsverbgefüge lässt sich fast immer durch ein einziges Verb ersetzen.',
    ],
    mistakes: [
      {
        mistake: 'Die Vornahme der Überprüfung der Einhaltung der Fristen erfolgt quartalsweise.',
        whyWrong: 'Vier Nomen hintereinander verstecken die Handlung und die handelnde Person.',
        correctForm: 'Wir überprüfen quartalsweise, ob die Fristen eingehalten werden.',
      },
      {
        mistake: 'Unter Berücksichtigung der Tatsache, dass es regnete, blieben wir zu Hause.',
        whyWrong: 'Amtsdeutsch in einer privaten Aussage — das Register passt nicht zur Situation.',
        correctForm: 'Weil es regnete, blieben wir zu Hause.',
      },
    ],
    examples: [
      { german: 'Unter Berücksichtigung der aktuellen Datenlage erscheint eine Revision unumgänglich.', english: 'Formelle Einleitung plus vorsichtige Bewertung.', breakdown: 'unter Berücksichtigung + Genitiv.' },
      { german: 'Im Falle einer erneuten Fristüberschreitung behalten wir uns rechtliche Schritte vor.', english: 'wenn-Satz als Phrase.', breakdown: 'im Falle + Genitiv.' },
      { german: 'Die neuen Vorgaben kommen ab Januar zur Anwendung.', english: 'Funktionsverbgefüge statt anwenden.', breakdown: 'zur Anwendung kommen = angewendet werden.' },
      { german: 'Mangels ausreichender Nachweise wurde der Antrag zurückgestellt.', english: 'mangels + Genitiv, sehr formell.', breakdown: 'Ersetzt einen weil-Satz.' },
    ],
    comparisons: [
      {
        concept: 'Verdichtung oder Verantwortung?',
        explanation: 'Es wurde eine Entscheidung getroffen nennt keine Person. Die Abteilungsleitung hat entschieden nennt sie. In Behördentexten ist das Verschwinden der Person manchmal Absicht — beim eigenen Schreiben sollte es eine bewusste Wahl sein.',
      },
    ],
    summary: [
      'Nominalstil verdichtet, versteckt aber leicht die handelnde Person.',
      'Funktionsverbgefüge lassen sich meist durch ein Verb ersetzen.',
    ],
    checks: [
      { question: 'Was ist ein Funktionsverbgefüge?', answer: 'Ein blasses Verb plus Nomen, z. B. zur Anwendung kommen', explanation: 'Es ersetzt ein einfaches Verb.' },
      { question: 'Was ist die größte Gefahr am Nominalstil?', answer: 'Die handelnde Person verschwindet', explanation: 'Der Leser weiß nicht mehr, wer etwas tut.' },
    ],
    choices: [
      {
        question: 'Welche Phrase ersetzt „wenn die Frist erneut überschritten wird"?',
        options: ['Im Falle einer erneuten Fristüberschreitung', 'Wegen einer erneuten Fristüberschreitung', 'Trotz einer erneuten Fristüberschreitung'],
        correctIndex: 0,
        explanation: 'im Falle + Genitiv ersetzt den wenn-Satz.',
      },
      {
        question: 'Welches einfache Verb steckt in „zur Anwendung kommen"?',
        options: ['ankommen', 'angewendet werden', 'anwendbar sein'],
        correctIndex: 1,
        explanation: 'Das Funktionsverbgefüge ist eine gedehnte Passivform.',
      },
      {
        question: 'Welchen Fall verlangt „mangels"?',
        options: ['Dativ', 'Genitiv', 'Akkusativ'],
        correctIndex: 1,
        explanation: 'mangels ausreichender Nachweise.',
      },
      {
        question: 'Was ist an einer Genitivkette problematisch?',
        options: ['Sie ist grammatisch falsch', 'Der Satz wird schwer verständlich', 'Sie ist zu informell'],
        correctIndex: 1,
        explanation: 'die Prüfung der Einhaltung der Vorgaben — drei Genitive hintereinander.',
      },
      {
        question: 'Wann ist der Verbalstil die bessere Wahl?',
        options: ['In einem Gesetzestext', 'Wenn klar bleiben soll, wer handelt', 'In einer Statistik'],
        correctIndex: 1,
        explanation: 'Das Verb nennt die handelnde Person.',
      },
      {
        question: 'Welche Einleitung passt zu „weil die Nachweise fehlten"?',
        options: ['Mangels Nachweisen', 'Im Falle der Nachweise', 'Anhand der Nachweise'],
        correctIndex: 0,
        explanation: 'mangels nennt genau das Fehlen.',
      },
    ],
    blanks: [
      { sentence: '___ einer erneuten Verzögerung kündigen wir den Vertrag. (wenn)', answer: 'Im Falle', explanation: 'im Falle + Genitiv.' },
      { sentence: '___ ausreichender Nachweise wurde der Antrag abgelehnt. (weil sie fehlten)', answer: 'Mangels', explanation: 'mangels + Genitiv.' },
      { sentence: 'Die Vorgaben kommen ab Januar zur ___. (anwenden)', answer: 'Anwendung', explanation: 'Funktionsverbgefüge: zur Anwendung kommen.' },
      { sentence: '___ der vorliegenden Daten ist eine Revision nötig. (wenn man sie berücksichtigt)', answer: 'Anhand', explanation: 'anhand + Genitiv nennt die Grundlage.' },
    ],
    builds: [
      { prompt: 'Verdichte: Wenn die Frist erneut überschritten wird, kündigen wir.', correctAnswer: 'Im Falle einer erneuten Fristüberschreitung kündigen wir.', explanation: 'wenn-Satz wird zur Präpositionalphrase.' },
      { prompt: 'Mach es klarer: Es wurde eine Entscheidung getroffen.', correctAnswer: 'Die Abteilungsleitung hat entschieden.', explanation: 'Das Verb nennt die handelnde Person wieder.' },
    ],
    cards: [
      { front: 'Funktionsverbgefüge', back: 'Blasses Verb + Nomen: zur Anwendung kommen = angewendet werden.' },
      { front: 'Die Grenze der Verdichtung', back: 'Sobald unklar wird, wer handelt, war sie zu stark.' },
    ],
  },

  'c1-participle-constructions': {
    detail: [
      'Ein erweitertes Attribut steht komplett zwischen Artikel und Nomen. Es kann sehr lang werden.',
      'Beim Lesen hilft immer dieselbe Reihenfolge: Artikel suchen, Nomen am Ende suchen, dann die Mitte lesen.',
      'Partizip I ist aktiv und gleichzeitig: die steigenden Kosten = die Kosten, die steigen.',
      'Partizip II ist passiv und abgeschlossen: die geprüften Anträge = die Anträge, die geprüft wurden.',
      'zu + Partizip I nennt eine Notwendigkeit im Passiv: die zu prüfenden Anträge = die geprüft werden müssen.',
      'Es gibt auch freie Partizipialsätze am Satzanfang: Von der Behörde geprüft, wurde der Antrag genehmigt.',
      'Achtung: Der freie Partizipialsatz muss sich auf das Subjekt des Hauptsatzes beziehen, sonst wird der Satz falsch.',
    ],
    patterns: [
      'Artikel + [Ergänzungen] + Partizip + Endung + Nomen',
      'Partizip I aktiv · Partizip II passiv · zu + Partizip I notwendig',
      'Freier Partizipialsatz: Geprüft und genehmigt, ging der Antrag zurück.',
    ],
    tips: [
      'Lös jedes Attribut probeweise in einen Relativsatz auf. Die Bedeutung wird dann sofort sichtbar.',
      'Beim Schreiben gilt: ein langes Attribut pro Satz reicht.',
    ],
    mistakes: [
      {
        mistake: 'Im Büro angekommen, klingelte sofort das Telefon.',
        whyWrong: 'Der Partizipialsatz bezieht sich auf das Subjekt — hier wäre das Telefon im Büro angekommen.',
        correctForm: 'Als ich im Büro ankam, klingelte sofort das Telefon.',
      },
      {
        mistake: 'die zu prüfende Anträge',
        whyWrong: 'Im Plural braucht das Partizip die Endung -en.',
        correctForm: 'die zu prüfenden Anträge',
      },
    ],
    examples: [
      { german: 'Die im vergangenen Quartal deutlich gestiegenen Betriebskosten belasten die Bilanz.', english: 'Langes Attribut mit Zeitangabe.', breakdown: 'Artikel — Betriebskosten — dann die Mitte.' },
      { german: 'Die von der Kommission noch zu prüfenden Unterlagen liegen bereits vor.', english: 'zu + Partizip I mit Ergänzung.', breakdown: '= die geprüft werden müssen.' },
      { german: 'Sorgfältig geprüft, erwies sich der Vorwurf als unbegründet.', english: 'Freier Partizipialsatz, Bezug auf das Subjekt.', breakdown: 'Der Vorwurf wurde geprüft.' },
      { german: 'Die ständig wachsende Zahl der Anträge überfordert die Behörde.', english: 'Partizip I, aktiv und gleichzeitig.', breakdown: '= die Zahl, die wächst.' },
    ],
    comparisons: [
      {
        concept: 'Attribut oder Relativsatz?',
        explanation: 'Beide sagen dasselbe. Das Attribut ist kürzer und wirkt sachlicher, der Relativsatz ist leichter zu lesen. Fachtexte nutzen das Attribut, Mails eher den Relativsatz.',
      },
    ],
    summary: [
      'Lesestrategie: Artikel, Nomen, dann die Mitte.',
      'Der freie Partizipialsatz bezieht sich immer auf das Subjekt.',
    ],
    checks: [
      { question: 'Worauf bezieht sich ein freier Partizipialsatz?', answer: 'Auf das Subjekt des Hauptsatzes', explanation: 'Sonst entsteht ein falscher Bezug.' },
      { question: 'Was bedeutet „die zu prüfenden Unterlagen"?', answer: 'Die Unterlagen, die geprüft werden müssen', explanation: 'zu + Partizip I zeigt Notwendigkeit.' },
    ],
    choices: [
      {
        question: 'Welcher Satz hat einen falschen Bezug?',
        options: ['Sorgfältig geprüft, erwies sich der Vorwurf als haltlos.', 'Im Büro angekommen, klingelte das Telefon.', 'Gut vorbereitet, hielt sie den Vortrag.'],
        correctIndex: 1,
        explanation: 'Das Telefon ist nicht im Büro angekommen.',
      },
      {
        question: 'Ergänze: die im letzten Quartal gestiegen___ Kosten',
        options: ['e', 'en', 'er'],
        correctIndex: 1,
        explanation: 'Plural nach die verlangt -en.',
      },
      {
        question: 'Welches Attribut ist aktiv?',
        options: ['die geprüften Anträge', 'die wachsende Zahl', 'die zu prüfenden Anträge'],
        correctIndex: 1,
        explanation: 'Partizip I: Die Zahl wächst selbst.',
      },
      {
        question: 'Womit beginnt man beim Lesen eines langen Attributs?',
        options: ['Mit dem Partizip', 'Mit Artikel und Nomen', 'Mit der ersten Ergänzung'],
        correctIndex: 1,
        explanation: 'Erst den Rahmen, dann die Mitte.',
      },
      {
        question: 'Wie viele lange Attribute pro Satz sind sinnvoll?',
        options: ['Eines', 'Drei', 'So viele wie möglich'],
        correctIndex: 0,
        explanation: 'Mehr kostet die Lesbarkeit.',
      },
      {
        question: 'Mach einen Relativsatz aus „die geprüften Unterlagen".',
        options: ['die Unterlagen, die prüfen', 'die Unterlagen, die geprüft wurden', 'die Unterlagen, die zu prüfen sind'],
        correctIndex: 1,
        explanation: 'Partizip II wird zum Passiv.',
      },
    ],
    blanks: [
      { sentence: 'Die im letzten Quartal gestiegen___ Kosten belasten die Bilanz.', answer: 'en', explanation: 'Plural nach die: -en.' },
      { sentence: 'Die von der Kommission noch zu ___ Unterlagen liegen vor. (prüfen)', answer: 'prüfenden', explanation: 'zu + Partizip I mit Pluralendung.' },
      { sentence: 'Die ständig wachsend___ Zahl der Anträge überfordert uns.', answer: 'e', explanation: 'Feminin Nominativ nach die: -e.' },
      { sentence: 'Sorgfältig ___, erwies sich der Vorwurf als haltlos. (prüfen)', answer: 'geprüft', explanation: 'Freier Partizipialsatz mit Partizip II.' },
    ],
    builds: [
      { prompt: 'Kürze: die Kosten, die im letzten Quartal gestiegen sind', correctAnswer: 'die im letzten Quartal gestiegenen Kosten', explanation: 'Partizip II als Attribut, Plural -en.' },
      { prompt: 'Kürze: die Unterlagen, die noch geprüft werden müssen', correctAnswer: 'die noch zu prüfenden Unterlagen', explanation: 'zu + Partizip I zeigt die Notwendigkeit.' },
    ],
    cards: [
      { front: 'Lesestrategie', back: 'Artikel → Nomen am Ende → dann die Mitte.' },
      { front: 'Freier Partizipialsatz', back: 'Bezieht sich immer auf das Subjekt des Hauptsatzes.' },
    ],
  },

  'c1-formal-written-german': {
    detail: [
      'Ein formeller Text hat fast immer vier Teile: Anlass, Sachverhalt, Forderung und Frist.',
      'Der Anlass steht im ersten Satz: Hiermit lege ich Widerspruch gegen … ein.',
      'Der Sachverhalt bleibt sachlich. Bewertungen gehören in den nächsten Absatz, nicht in die Beschreibung.',
      'Die Forderung wird mit dem Konjunktiv II abgemildert, ohne unklar zu werden.',
      'Eine Frist macht die Forderung überprüfbar: bis zum 15. des Monats.',
      'Feste Formeln tragen den Text: Bezug nehmend auf, hiermit, zusammenfassend, abschließend.',
      'Achtung: Formell heißt sachlich, nicht kalt. Ein klarer Satz wirkt stärker als ein verschachtelter.',
    ],
    patterns: [
      'Anlass → Sachverhalt → Forderung → Frist',
      'Hiermit lege ich Widerspruch gegen … ein.',
      'Ich wäre Ihnen dankbar, wenn Sie … bis zum … bestätigen könnten.',
    ],
    tips: [
      'Schreibe die Forderung zuerst und baue den Text darum. So verschwindet sie nicht im Fließtext.',
      'Lies zum Schluss nur die Verben. Sind sie klar, ist der Text klar.',
    ],
    mistakes: [
      {
        mistake: 'Ich finde das echt unmöglich und will sofort mein Geld zurück.',
        whyWrong: 'Bewertung und Ton gehören nicht in eine formelle Beschwerde.',
        correctForm: 'Ich bitte Sie, den Betrag bis zum 15. des Monats zu erstatten.',
      },
      {
        mistake: 'Vielleicht könnten Sie eventuell irgendwann antworten.',
        whyWrong: 'Zu viel Abmilderung macht die Forderung unklar.',
        correctForm: 'Bitte antworten Sie mir bis Freitag.',
      },
    ],
    examples: [
      { german: 'Bezug nehmend auf Ihr Schreiben vom 3. Mai teile ich Ihnen Folgendes mit.', english: 'Formelle Eröffnung mit Bezug.', breakdown: 'Bezug nehmend auf + Akkusativ.' },
      { german: 'Hiermit lege ich fristgerecht Widerspruch gegen den Bescheid ein.', english: 'Anlass im ersten Satz.', breakdown: 'Widerspruch einlegen gegen + Akkusativ.' },
      { german: 'Ich wäre Ihnen dankbar, wenn Sie den Eingang bis Freitag bestätigen könnten.', english: 'Abgemilderte Forderung mit Frist.', breakdown: 'wäre + könnten.' },
      { german: 'Zusammenfassend lässt sich festhalten, dass weitere Maßnahmen erforderlich sind.', english: 'Feste Schlussformel.', breakdown: 'sich festhalten lassen = man kann festhalten.' },
    ],
    comparisons: [
      {
        concept: 'Abgemildert oder unklar?',
        explanation: 'Könnten Sie mir bitte bis Freitag antworten? ist höflich und trotzdem eindeutig. Vielleicht könnten Sie eventuell antworten ist so weich, dass die Bitte verschwindet. Höflichkeit darf die Forderung nicht auflösen.',
      },
    ],
    summary: [
      'Vier Teile: Anlass, Sachverhalt, Forderung, Frist.',
      'Der Konjunktiv II mildert ab, ohne unklar zu machen.',
    ],
    checks: [
      { question: 'Was gehört in den ersten Satz einer Beschwerde?', answer: 'Der Anlass', explanation: 'Hiermit lege ich Widerspruch gegen … ein.' },
      { question: 'Warum gehört eine Frist in die Forderung?', answer: 'Sie macht die Forderung überprüfbar', explanation: 'bis zum 15. des Monats.' },
    ],
    choices: [
      {
        question: 'Welcher Satz eröffnet einen formellen Brief mit Bezug?',
        options: ['Wegen Ihrer Mail schreibe ich.', 'Bezug nehmend auf Ihr Schreiben vom 3. Mai …', 'Ich schreibe wegen der Mail.'],
        correctIndex: 1,
        explanation: 'Feste Formel für den Bezug.',
      },
      {
        question: 'Welche Forderung ist höflich und trotzdem klar?',
        options: ['Antworten Sie sofort!', 'Bitte antworten Sie mir bis Freitag.', 'Vielleicht könnten Sie eventuell antworten.'],
        correctIndex: 1,
        explanation: 'Klar in der Sache, höflich im Ton.',
      },
      {
        question: 'Wie viele Teile hat eine formelle Beschwerde?',
        options: ['Zwei', 'Vier', 'Sechs'],
        correctIndex: 1,
        explanation: 'Anlass, Sachverhalt, Forderung, Frist.',
      },
      {
        question: 'Ergänze: Hiermit lege ich Widerspruch ___ den Bescheid ein.',
        options: ['gegen', 'für', 'über'],
        correctIndex: 0,
        explanation: 'Widerspruch einlegen gegen + Akkusativ.',
      },
      {
        question: 'Welche Wendung leitet eine Zusammenfassung ein?',
        options: ['Zusammenfassend lässt sich festhalten', 'Also gut', 'Und noch was'],
        correctIndex: 0,
        explanation: 'Feste Formel am Textende.',
      },
      {
        question: 'Was heißt „formell" NICHT?',
        options: ['Sachlich', 'Höflich', 'Möglichst verschachtelt'],
        correctIndex: 2,
        explanation: 'Ein klarer Satz wirkt stärker.',
      },
    ],
    blanks: [
      { sentence: 'Ich bitte Sie, den Betrag ___ zum 15. zu erstatten. (Frist)', answer: 'bis', explanation: 'Die Frist macht die Forderung überprüfbar.' },
      { sentence: '___ nehmend auf Ihr Schreiben teile ich Ihnen Folgendes mit.', answer: 'Bezug', explanation: 'Bezug nehmend auf, feste Wendung.' },
      { sentence: 'Ich ___ Ihnen dankbar, wenn Sie den Eingang bestätigen könnten. (sein)', answer: 'wäre', explanation: 'Konjunktiv II mildert die Bitte ab.' },
      { sentence: 'Zusammenfassend lässt sich ___, dass Maßnahmen nötig sind.', answer: 'festhalten', explanation: 'Feste Schlussformel.' },
    ],
    builds: [
      { prompt: 'Formelle Forderung mit Frist: Ich will eine Bestätigung, schnell.', correctAnswer: 'Ich wäre Ihnen dankbar, wenn Sie den Eingang bis Freitag bestätigen könnten.', explanation: 'Konjunktiv II plus konkrete Frist.' },
      { prompt: 'Eröffne mit Bezug auf ein Schreiben vom 3. Mai.', correctAnswer: 'Bezug nehmend auf Ihr Schreiben vom 3. Mai teile ich Ihnen Folgendes mit.', explanation: 'Feste Eröffnungsformel.' },
    ],
    cards: [
      { front: 'Der Aufbau einer Beschwerde', back: 'Anlass → Sachverhalt → Forderung → Frist.' },
      { front: 'Höflich, aber klar', back: 'Der Konjunktiv II mildert ab; zu viel Abmilderung löst die Forderung auf.' },
    ],
  },

  'c1-advanced-relative-clauses': {
    detail: [
      'Das Relativwort richtet sich nach der Art des Bezugs, nicht nur nach dem Genus.',
      'was steht nach alles, nichts, etwas, vieles und nach einem neutralen Superlativ wie das Beste.',
      'was steht auch, wenn sich der Relativsatz auf den ganzen Hauptsatz bezieht.',
      'wo bezieht sich auf Orte, aber auch auf Situationen: in einer Zeit, wo …',
      'Bei einer Sache und einer Präposition nimmt man oft wo(r)-: das Thema, worüber wir sprachen.',
      'Bei einer Person bleibt die Präposition mit dem Pronomen: der Kollege, über den wir sprachen.',
      'Der Genitiv heißt dessen und deren, und danach folgt das Nomen ohne Artikel.',
      'wer … der ist ein freier Relativsatz ohne Bezugswort: Wer zu spät kommt, den bestraft das Leben.',
    ],
    patterns: [
      'was: nach alles, nichts, etwas, das Beste, ganzer Satz',
      'Sache: worüber, woran, wovon · Person: über den, an den, von dem',
      'Genitiv: dessen (m/n) · deren (f/Pl)',
      'Freier Relativsatz: Wer …, der …',
    ],
    tips: [
      'Frag zuerst: Bezieht sich der Satz auf ein Nomen, auf eine Idee oder auf einen ganzen Satz?',
      'Bei Personen niemals wo-Formen benutzen.',
    ],
    mistakes: [
      {
        mistake: 'Der Kollege, worüber wir gesprochen haben, kommt später.',
        whyWrong: 'wo-Formen gelten nur für Sachen, nicht für Personen.',
        correctForm: 'Der Kollege, über den wir gesprochen haben, kommt später.',
      },
      {
        mistake: 'Das ist alles, das ich weiß.',
        whyWrong: 'Nach alles steht was.',
        correctForm: 'Das ist alles, was ich weiß.',
      },
    ],
    examples: [
      { german: 'Die Sitzung wurde verschoben, was bei allen Beteiligten für Unmut sorgte.', english: 'was bezieht sich auf den ganzen Satz.', breakdown: 'Bezug = die ganze Aussage.' },
      { german: 'Das Verfahren, dessen Ergebnis noch aussteht, dauert bereits Monate.', english: 'Genitiv im Neutrum: dessen.', breakdown: 'dessen + Nomen ohne Artikel.' },
      { german: 'Das ist genau der Punkt, worauf es letztlich ankommt.', english: 'wo(r)- bei einer Sache.', breakdown: 'ankommen auf → worauf.' },
      { german: 'Wer die Frist versäumt, verliert seinen Anspruch.', english: 'Freier Relativsatz ohne Bezugswort.', breakdown: 'wer … , der …' },
    ],
    comparisons: [
      {
        concept: 'worüber oder über den?',
        explanation: 'Beide beziehen sich auf etwas Vorheriges. worüber gilt nur für Sachen, über den nur für Personen. Diese Grenze ist streng und wird oft übersehen.',
      },
    ],
    summary: [
      'was nach alles, nichts, etwas und nach ganzen Sätzen.',
      'wo-Formen nur für Sachen, nie für Personen.',
    ],
    checks: [
      { question: 'Welches Relativwort steht nach „nichts"?', answer: 'was', explanation: 'Es gibt nichts, was mich überrascht.' },
      { question: 'Gelten wo-Formen für Personen?', answer: 'Nein', explanation: 'Bei Personen: Präposition + Relativpronomen.' },
    ],
    choices: [
      {
        question: 'Ergänze: Die Sitzung wurde verschoben, ___ alle überraschte.',
        options: ['das', 'was', 'welches'],
        correctIndex: 1,
        explanation: 'Bezug auf den ganzen Satz: was.',
      },
      {
        question: 'Ergänze: Das Verfahren, ___ Ergebnis aussteht, dauert lange.',
        options: ['dessen', 'deren', 'des'],
        correctIndex: 0,
        explanation: 'das Verfahren ist neutral → dessen.',
      },
      {
        question: 'Ergänze: Der Kollege, über ___ wir sprachen, kommt später.',
        options: ['worüber', 'den', 'dem'],
        correctIndex: 1,
        explanation: 'Person plus Präposition: über den.',
      },
      {
        question: 'Welcher Satz ist ein freier Relativsatz?',
        options: ['Der Mann, der kam, ging wieder.', 'Wer die Frist versäumt, verliert den Anspruch.', 'Das Buch, das ich las, war gut.'],
        correctIndex: 1,
        explanation: 'wer … ohne Bezugswort.',
      },
      {
        question: 'Ergänze: Das ist der Punkt, ___ es ankommt.',
        options: ['worauf', 'auf den', 'woran'],
        correctIndex: 0,
        explanation: 'ankommen auf, Sache → worauf.',
      },
      {
        question: 'Ergänze: Das ist das Beste, ___ mir passieren konnte.',
        options: ['das', 'was', 'dem'],
        correctIndex: 1,
        explanation: 'Nach einem neutralen Superlativ steht was.',
      },
    ],
    blanks: [
      { sentence: 'Die Firma, ___ Angebot am besten war, bekam den Auftrag. (Genitiv)', answer: 'deren', explanation: 'die Firma ist feminin → deren.' },
      { sentence: 'Es gibt nichts, ___ mich noch überrascht.', answer: 'was', explanation: 'Nach nichts steht was.' },
      { sentence: 'Das Thema, ___ wir gesprochen haben, ist heikel. (Sache)', answer: 'worüber', explanation: 'sprechen über, Sache → worüber.' },
      { sentence: '___ die Frist versäumt, verliert seinen Anspruch. (frei)', answer: 'Wer', explanation: 'Freier Relativsatz ohne Bezugswort.' },
    ],
    builds: [
      { prompt: 'Verbinde: Die Sitzung wurde verschoben. Das überraschte alle.', correctAnswer: 'Die Sitzung wurde verschoben, was alle überraschte.', explanation: 'was bezieht sich auf den ganzen Satz.' },
      { prompt: 'Mit Genitiv: Das Verfahren dauert lange. Sein Ergebnis steht aus.', correctAnswer: 'Das Verfahren, dessen Ergebnis aussteht, dauert lange.', explanation: 'dessen + Nomen ohne Artikel.' },
    ],
    cards: [
      { front: 'Wann steht was?', back: 'Nach alles, nichts, etwas, das Beste — und nach einem ganzen Satz.' },
      { front: 'Sache oder Person?', back: 'Sache: worüber · Person: über den.' },
    ],
  },

  'c1-advanced-infinitive-clauses': {
    detail: [
      'sein + zu + Infinitiv drückt eine Notwendigkeit oder Möglichkeit im Passiv aus: Die Rechnung ist zu bezahlen.',
      'haben + zu + Infinitiv drückt dieselbe Pflicht im Aktiv aus: Sie haben die Rechnung zu bezahlen.',
      'scheinen und drohen bilden mit zu eine eigene Bedeutung: Die Lage scheint sich zu bessern. Die Lage droht zu eskalieren.',
      'pflegen zu beschreibt eine Gewohnheit im gehobenen Stil: Er pflegte früh aufzustehen.',
      'ohne zu, anstatt zu und um zu brauchen ein gemeinsames Subjekt.',
      'Sind die Subjekte verschieden, nimmt man ohne dass, anstatt dass oder damit.',
      'Achtung: Nach Modalverben, werden, sehen, hören und lassen steht nie ein zu.',
    ],
    patterns: [
      'sein + zu + Infinitiv = passive Pflicht · haben + zu + Infinitiv = aktive Pflicht',
      'scheinen zu · drohen zu · pflegen zu',
      'Gleiches Subjekt: ohne zu / anstatt zu / um zu',
      'Anderes Subjekt: ohne dass / anstatt dass / damit',
    ],
    tips: [
      'Frag bei sein + zu: Wer muss handeln? Steht die Person im Satz, passt oft haben + zu besser.',
      'drohen zu ist immer negativ, scheinen zu ist neutral.',
    ],
    mistakes: [
      {
        mistake: 'Er ging, ohne dass er sich zu verabschieden.',
        whyWrong: 'ohne dass und der zu-Infinitiv lassen sich nicht mischen.',
        correctForm: 'Er ging, ohne sich zu verabschieden.',
      },
      {
        mistake: 'Die Rechnung ist zu bezahlen worden.',
        whyWrong: 'sein + zu + Infinitiv hat keine Perfektform mit worden.',
        correctForm: 'Die Rechnung war zu bezahlen.',
      },
    ],
    examples: [
      { german: 'Die Unterlagen sind bis Freitag vollständig einzureichen.', english: 'sein + zu: passive Pflicht.', breakdown: '= müssen eingereicht werden.' },
      { german: 'Sie haben die Vorgaben ohne Ausnahme einzuhalten.', english: 'haben + zu: aktive Pflicht.', breakdown: '= müssen einhalten.' },
      { german: 'Der Konflikt droht sich weiter zu verschärfen.', english: 'drohen zu, immer negativ.', breakdown: 'Etwas Schlechtes steht bevor.' },
      { german: 'Anstatt das Problem zu lösen, wurde es lediglich verschoben.', english: 'anstatt zu bei gleichem Subjekt.', breakdown: 'Beide Teile beziehen sich auf dieselbe Handlung.' },
    ],
    comparisons: [
      {
        concept: 'sein + zu oder haben + zu?',
        explanation: 'Die Rechnung ist zu bezahlen nennt keine Person und wirkt wie eine Regel. Sie haben die Rechnung zu bezahlen nennt die Person und klingt fordernder. Beides ist formell, aber die Wirkung ist verschieden.',
      },
    ],
    summary: [
      'sein + zu = passive Pflicht · haben + zu = aktive Pflicht.',
      'ohne/anstatt/um zu nur bei gleichem Subjekt.',
    ],
    checks: [
      { question: 'Was bedeutet „Die Unterlagen sind einzureichen"?', answer: 'Sie müssen eingereicht werden', explanation: 'sein + zu + Infinitiv, passiv.' },
      { question: 'Ist „drohen zu" positiv oder negativ?', answer: 'Negativ', explanation: 'Es kündigt etwas Schlechtes an.' },
    ],
    choices: [
      {
        question: 'Was bedeutet „Sie haben die Vorgaben einzuhalten"?',
        options: ['Sie dürfen sie einhalten', 'Sie müssen sie einhalten', 'Sie können sie einhalten'],
        correctIndex: 1,
        explanation: 'haben + zu drückt eine Pflicht aus.',
      },
      {
        question: 'Welcher Satz ist richtig?',
        options: ['Er ging, ohne dass sich zu verabschieden.', 'Er ging, ohne sich zu verabschieden.', 'Er ging, ohne zu sich verabschieden.'],
        correctIndex: 1,
        explanation: 'Gleiches Subjekt: ohne zu.',
      },
      {
        question: 'Welches Verb kündigt etwas Negatives an?',
        options: ['scheinen zu', 'drohen zu', 'pflegen zu'],
        correctIndex: 1,
        explanation: 'Die Lage droht zu eskalieren.',
      },
      {
        question: 'Welche Form brauchst du bei verschiedenen Subjekten?',
        options: ['ohne zu', 'ohne dass', 'beides'],
        correctIndex: 1,
        explanation: 'Der zu-Infinitiv hat kein eigenes Subjekt.',
      },
      {
        question: 'Welches Verb nimmt KEIN zu?',
        options: ['scheinen', 'lassen', 'drohen'],
        correctIndex: 1,
        explanation: 'Ich lasse den Vertrag prüfen.',
      },
      {
        question: 'Ergänze: Die Unterlagen sind bis Freitag ___. (einreichen)',
        options: ['einzureichen', 'zu einreichen', 'eingereicht'],
        correctIndex: 0,
        explanation: 'Bei trennbaren Verben steht zu im Wort.',
      },
    ],
    blanks: [
      { sentence: 'Die Vorgaben sind ohne Ausnahme ___. (einhalten)', answer: 'einzuhalten', explanation: 'sein + zu + Infinitiv, zu im trennbaren Verb.' },
      { sentence: 'Der Konflikt droht sich weiter zu ___. (verschärfen)', answer: 'verschärfen', explanation: 'drohen zu kündigt etwas Negatives an.' },
      { sentence: 'Er ging, ___ sich zu verabschieden. (gleiches Subjekt)', answer: 'ohne', explanation: 'ohne zu bei gleichem Subjekt.' },
      { sentence: 'Sie ___ die Rechnung fristgerecht zu begleichen. (haben)', answer: 'haben', explanation: 'haben + zu drückt die aktive Pflicht aus.' },
    ],
    builds: [
      { prompt: 'Passive Pflicht: Man muss die Unterlagen bis Freitag einreichen.', correctAnswer: 'Die Unterlagen sind bis Freitag einzureichen.', explanation: 'sein + zu + Infinitiv.' },
      { prompt: 'Gleiches Subjekt: Er ging. Er verabschiedete sich nicht.', correctAnswer: 'Er ging, ohne sich zu verabschieden.', explanation: 'ohne zu statt ohne dass.' },
    ],
    cards: [
      { front: 'sein + zu gegen haben + zu', back: 'sein = passive Pflicht · haben = aktive Pflicht.' },
      { front: 'scheinen zu / drohen zu', back: 'scheinen ist neutral, drohen immer negativ.' },
    ],
  },

  'c1-advanced-prepositions': {
    detail: [
      'Formelle Texte nutzen eine eigene Gruppe von Präpositionen, fast alle mit dem Genitiv.',
      'Häufig sind aufgrund, anhand, angesichts, hinsichtlich, bezüglich, mangels, mittels, zwecks und seitens.',
      'Manche formelle Wendungen bestehen aus mehreren Wörtern und verlangen den Akkusativ: im Hinblick auf, in Bezug auf, mit Blick auf.',
      'unter Berücksichtigung und im Rahmen verlangen dagegen den Genitiv.',
      'laut ist die Ausnahme: Es steht meist mit dem Dativ, seltener mit dem Genitiv.',
      'Steht ein Nomen ohne Artikel im Singular, weicht man aus: mangels Beweisen statt mangels Beweises.',
      'Achtung: Diese Präpositionen ersetzen ganze Nebensätze — sie sind der Motor des Nominalstils.',
    ],
    patterns: [
      'Genitiv: aufgrund, anhand, angesichts, hinsichtlich, bezüglich, mangels, mittels, zwecks, seitens',
      'Akkusativ: im Hinblick auf, in Bezug auf, mit Blick auf',
      'Genitiv: unter Berücksichtigung + Genitiv · im Rahmen + Genitiv',
      'Dativ: laut dem Bericht',
    ],
    tips: [
      'Lerne jede formelle Präposition mit ihrem Fall als eine Einheit, nie allein.',
      'Endet die Wendung auf auf, folgt der Akkusativ. Das trennt im Hinblick auf von unter Berücksichtigung.',
    ],
    mistakes: [
      {
        mistake: 'Im Hinblick auf der Zeitplan müssen wir priorisieren.',
        whyWrong: 'im Hinblick auf verlangt den Akkusativ.',
        correctForm: 'Im Hinblick auf den Zeitplan müssen wir priorisieren.',
      },
      {
        mistake: 'Aufgrund dem Ergebnis wurde der Plan geändert.',
        whyWrong: 'aufgrund verlangt den Genitiv.',
        correctForm: 'Aufgrund des Ergebnisses wurde der Plan geändert.',
      },
    ],
    examples: [
      { german: 'Angesichts der veränderten Rechtslage ist eine Neubewertung geboten.', english: 'angesichts + Genitiv.', breakdown: 'Ersetzt einen weil-Satz.' },
      { german: 'Hinsichtlich der offenen Fragen bitten wir um eine kurze Rückmeldung.', english: 'hinsichtlich + Genitiv.', breakdown: 'Nennt das Thema.' },
      { german: 'Im Hinblick auf den engen Zeitplan werden Aufgaben neu priorisiert.', english: 'Mehrteilige Wendung mit Akkusativ.', breakdown: 'auf + Akkusativ.' },
      { german: 'Seitens der Behörde bestehen keine Einwände.', english: 'seitens + Genitiv, sehr formell.', breakdown: 'Nennt die Quelle der Aussage.' },
    ],
    comparisons: [
      {
        concept: 'Genitiv oder Akkusativ?',
        explanation: 'Einteilige Präpositionen wie aufgrund und angesichts nehmen den Genitiv. Mehrteilige Wendungen, die auf auf enden — im Hinblick auf, in Bezug auf — nehmen den Akkusativ. Das Wort auf entscheidet.',
      },
    ],
    summary: [
      'Fast alle formellen Präpositionen verlangen den Genitiv.',
      'Endet die Wendung auf auf, folgt der Akkusativ.',
    ],
    checks: [
      { question: 'Welchen Fall verlangt „angesichts"?', answer: 'Den Genitiv', explanation: 'angesichts der Lage.' },
      { question: 'Welchen Fall verlangt „im Hinblick auf"?', answer: 'Den Akkusativ', explanation: 'im Hinblick auf den Zeitplan.' },
    ],
    choices: [
      {
        question: 'Ergänze: Angesichts ___ veränderten Lage ist eine Prüfung nötig.',
        options: ['der', 'die', 'dem'],
        correctIndex: 0,
        explanation: 'angesichts + Genitiv feminin.',
      },
      {
        question: 'Ergänze: Im Hinblick auf ___ Zeitplan priorisieren wir.',
        options: ['des', 'den', 'dem'],
        correctIndex: 1,
        explanation: 'Die Wendung endet auf auf → Akkusativ.',
      },
      {
        question: 'Welche Präposition steht meist mit dem Dativ?',
        options: ['laut', 'mangels', 'zwecks'],
        correctIndex: 0,
        explanation: 'laut dem Bericht.',
      },
      {
        question: 'Welche Wendung nennt die Quelle einer Aussage?',
        options: ['zwecks', 'seitens', 'mittels'],
        correctIndex: 1,
        explanation: 'Seitens der Behörde bestehen keine Einwände.',
      },
      {
        question: 'Was entscheidet zwischen Genitiv und Akkusativ?',
        options: ['Die Länge der Wendung', 'Ob sie auf „auf" endet', 'Das Genus des Nomens'],
        correctIndex: 1,
        explanation: 'auf zieht immer den Akkusativ nach sich.',
      },
      {
        question: 'Ergänze: ___ der offenen Fragen bitten wir um Rückmeldung.',
        options: ['Hinsichtlich', 'Im Hinblick', 'Mittels'],
        correctIndex: 0,
        explanation: 'hinsichtlich + Genitiv nennt das Thema.',
      },
    ],
    blanks: [
      { sentence: 'Angesichts ___ neuen Lage ist eine Prüfung nötig. (die Lage)', answer: 'der', explanation: 'angesichts + Genitiv.' },
      { sentence: 'Im Hinblick auf ___ Zeitplan müssen wir kürzen. (der Zeitplan)', answer: 'den', explanation: 'auf + Akkusativ.' },
      { sentence: '___ der Behörde bestehen keine Einwände. (Quelle)', answer: 'Seitens', explanation: 'seitens + Genitiv.' },
      { sentence: '___ dem Bericht wurden mehrere Fristen versäumt. (Dativ)', answer: 'Laut', explanation: 'laut steht meist mit dem Dativ.' },
    ],
    builds: [
      { prompt: 'Formell: Weil sich die Rechtslage geändert hat, ist eine Prüfung nötig.', correctAnswer: 'Angesichts der veränderten Rechtslage ist eine Prüfung nötig.', explanation: 'angesichts + Genitiv ersetzt den weil-Satz.' },
      { prompt: 'Formell mit Akkusativ: Wegen des engen Zeitplans priorisieren wir.', correctAnswer: 'Im Hinblick auf den engen Zeitplan priorisieren wir.', explanation: 'Die Wendung endet auf auf → Akkusativ.' },
    ],
    cards: [
      { front: 'Neun formelle Genitivpräpositionen', back: 'aufgrund, anhand, angesichts, hinsichtlich, bezüglich, mangels, mittels, zwecks, seitens.' },
      { front: 'Wann Akkusativ?', back: 'Wenn die Wendung auf „auf" endet: im Hinblick auf, in Bezug auf.' },
    ],
  },

  'c1-register-style-control': {
    detail: [
      'Register ist keine Skala von schlecht nach gut. Jede Stufe ist an ihrem Platz richtig.',
      'Die Stufen reichen von gesprochen über neutral und formell bis amtlich und wissenschaftlich.',
      'Abschwächen geht mit dem Konjunktiv II, mit scheinen und mit Wörtern wie wohl, eher und durchaus.',
      'Die diplomatische Verneinung sagt das Gegenteil des Gegenteils: nicht ganz unproblematisch.',
      'Kritik wird an der Sache formuliert, nicht an der Person: Hier scheint ein Missverständnis vorzuliegen.',
      'Das Passiv schafft Distanz, weil es die handelnde Person nicht nennen muss.',
      'Achtung: Zu viel Abschwächung wirkt unentschlossen. Die Aussage muss erkennbar bleiben.',
    ],
    patterns: [
      'Abschwächen: dürfte · scheint zu · wohl · eher · durchaus',
      'Diplomatisch: nicht ganz unproblematisch · nicht unbedingt optimal',
      'Sache statt Person: Hier liegt offenbar ein Missverständnis vor.',
    ],
    tips: [
      'Prüfe vor dem Senden: Passt der Ton zum Empfänger und zur Sache?',
      'Eine klare Aussage mit einem weichen Rahmen wirkt stärker als eine unklare.',
    ],
    mistakes: [
      {
        mistake: 'Sie haben das komplett falsch gemacht.',
        whyWrong: 'Kritik an der Person, ohne Abschwächung — im beruflichen Kontext unbrauchbar.',
        correctForm: 'Hier scheint ein Missverständnis vorzuliegen.',
      },
      {
        mistake: 'Es wäre vielleicht eventuell unter Umständen möglicherweise denkbar.',
        whyWrong: 'Vier Abschwächungen heben die Aussage auf.',
        correctForm: 'Das wäre unter Umständen denkbar.',
      },
    ],
    examples: [
      { german: 'Die vorgeschlagene Lösung erscheint uns nicht ganz unproblematisch.', english: 'Diplomatische Verneinung.', breakdown: 'Höfliche Form von problematisch.' },
      { german: 'Zur abschließenden Bearbeitung benötigen wir noch einige Angaben.', english: 'Amtliches Register, sachlich.', breakdown: 'Nominalstil plus benötigen.' },
      { german: 'Der Befund dürfte sich mit weiteren Daten bestätigen lassen.', english: 'Wissenschaftliche Vorsicht.', breakdown: 'dürfte + sich lassen.' },
      { german: 'Aus unserer Sicht wäre eine Anpassung des Zeitplans sinnvoll.', english: 'Vorschlag statt Forderung.', breakdown: 'wäre mildert ab, ohne unklar zu werden.' },
    ],
    comparisons: [
      {
        concept: 'Weich oder unentschlossen?',
        explanation: 'Das wäre unter Umständen denkbar bleibt eine erkennbare Aussage. Es wäre vielleicht eventuell möglicherweise denkbar sagt am Ende gar nichts mehr. Eine Abschwächung pro Satz genügt.',
      },
    ],
    summary: [
      'Register wählt man nach Empfänger und Situation, nicht nach Niveau.',
      'Eine Abschwächung pro Satz reicht.',
    ],
    checks: [
      { question: 'Was ist eine diplomatische Verneinung?', answer: 'Das Gegenteil des Gegenteils, z. B. nicht ganz unproblematisch', explanation: 'Sie mildert Kritik ab.' },
      { question: 'Warum schafft das Passiv Distanz?', answer: 'Es muss die handelnde Person nicht nennen', explanation: 'Der Vorgang rückt in den Mittelpunkt.' },
    ],
    choices: [
      {
        question: 'Welcher Satz kritisiert die Sache statt der Person?',
        options: ['Sie haben das falsch verstanden.', 'Hier scheint ein Missverständnis vorzuliegen.', 'Das war Ihr Fehler.'],
        correctIndex: 1,
        explanation: 'Die Formulierung nennt niemanden.',
      },
      {
        question: 'Was bedeutet „nicht ganz unproblematisch"?',
        options: ['Völlig unproblematisch', 'Eher problematisch', 'Sehr gut'],
        correctIndex: 1,
        explanation: 'Die doppelte Verneinung mildert die Kritik ab.',
      },
      {
        question: 'Wie viele Abschwächungen sollte ein Satz haben?',
        options: ['Eine', 'Drei', 'So viele wie möglich'],
        correctIndex: 0,
        explanation: 'Mehr hebt die Aussage auf.',
      },
      {
        question: 'Welches Wort drückt wissenschaftliche Vorsicht aus?',
        options: ['sicher', 'dürfte', 'auf keinen Fall'],
        correctIndex: 1,
        explanation: 'dürfte nennt eine begründete Annahme.',
      },
      {
        question: 'Was ist die Gefahr, überall formell zu schreiben?',
        options: ['Es ist grammatisch falsch', 'Es wirkt distanziert und unpassend', 'Es ist zu kurz'],
        correctIndex: 1,
        explanation: 'Register muss zur Situation passen.',
      },
      {
        question: 'Welcher Satz ist ein Vorschlag statt einer Forderung?',
        options: ['Ändern Sie den Zeitplan.', 'Aus unserer Sicht wäre eine Anpassung sinnvoll.', 'Der Zeitplan ist falsch.'],
        correctIndex: 1,
        explanation: 'wäre macht daraus einen Vorschlag.',
      },
    ],
    blanks: [
      { sentence: 'Die Lösung erscheint uns nicht ganz ___. (problematisch, diplomatisch)', answer: 'unproblematisch', explanation: 'Doppelte Verneinung mildert ab.' },
      { sentence: 'Der Befund ___ sich bestätigen lassen. (Vermutung)', answer: 'dürfte', explanation: 'dürfte drückt eine begründete Annahme aus.' },
      { sentence: 'Hier scheint ein Missverständnis ___. (vorliegen)', answer: 'vorzuliegen', explanation: 'scheinen + zu + Infinitiv.' },
      { sentence: 'Aus unserer Sicht ___ eine Anpassung sinnvoll. (sein, Konjunktiv II)', answer: 'wäre', explanation: 'Vorschlag statt Forderung.' },
    ],
    builds: [
      { prompt: 'Diplomatisch: Ihre Lösung ist problematisch.', correctAnswer: 'Die Lösung erscheint uns nicht ganz unproblematisch.', explanation: 'Doppelte Verneinung plus erscheinen.' },
      { prompt: 'Kritik an der Sache: Sie haben das falsch verstanden.', correctAnswer: 'Hier scheint ein Missverständnis vorzuliegen.', explanation: 'Die Formulierung nennt keine Person.' },
    ],
    cards: [
      { front: 'Diplomatische Verneinung', back: 'Das Gegenteil des Gegenteils: nicht ganz unproblematisch.' },
      { front: 'Wie viel Abschwächung?', back: 'Eine pro Satz — mehr hebt die Aussage auf.' },
    ],
  },
};
