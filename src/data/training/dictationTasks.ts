import type { DictationTask } from '../../types/training';

/**
 * Diktat — write down what you hear.
 *
 * Every other listening task in the hub is answered by recognising the right
 * option, which gist alone can do. Writing the sentence down cannot: it needs
 * the article, the ending, the word order. It is the exercise that separates
 * having understood a sentence from having actually heard it.
 *
 * The sentences are deliberately short — a phone keyboard is the enemy here —
 * and built around the things German listeners genuinely lose: unstressed
 * endings, the difference between „den" and „dem", numbers said backwards,
 * separable prefixes stranded at the end.
 *
 * `tests` names what the sentence was hiding, so a miss is diagnostic rather
 * than just a red cross.
 */
export const DICTATION_TASKS: DictationTask[] = [
  {
    id: 'diktat-a1-01',
    skill: 'hoeren',
    format: 'dictation',
    level: 'A1',
    title: 'Zahlen, Zeiten und kurze Sätze',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 10,
    focus: 'Zahlen über zwanzig, Uhrzeiten und einfache Aussagesätze.',
    items: [
      {
        number: 1,
        sentence: 'Der Zug fährt um sieben Uhr dreißig.',
        tests: 'Uhrzeit hören',
        topicId: 'a1-time-clock',
        explanation: 'Uhrzeiten werden oft schnell gesprochen. sieben Uhr dreißig ist halb acht — beide Formen kommen vor.',
      },
      {
        number: 2,
        sentence: 'Ich wohne in der Bahnhofstraße siebenundzwanzig.',
        tests: 'Zahlen werden rückwärts gesprochen',
        topicId: 'a1-numbers',
        explanation: 'siebenundzwanzig ist 27 — erst die Sieben, dann die Zwanzig. Wer die Ziffern in der Hörreihenfolge notiert, schreibt 72.',
      },
      {
        number: 3,
        sentence: 'Meine Tochter ist vier Jahre alt.',
        tests: 'Possessivartikel und Alter',
        topicId: 'a1-possessive-articles',
        explanation: 'Meine Tochter ist feminin. Jahre steht im Plural, auch wenn die Zahl klein ist.',
      },
      {
        number: 4,
        sentence: 'Am Samstag habe ich keine Zeit.',
        tests: 'kein im Akkusativ',
        topicId: 'a1-kein-negation',
        explanation: 'keine Zeit, nicht kein Zeit — die Zeit ist feminin. Das Verb habe steht an zweiter Stelle, weil der Satz mit Am Samstag beginnt.',
      },
      {
        number: 5,
        sentence: 'Das Brot kostet zwei Euro fünfzig.',
        tests: 'Preise hören',
        topicId: 'a1-numbers',
        explanation: 'Preise werden als zwei Euro fünfzig gesprochen, nicht als zwei Komma fünf.',
      },
      {
        number: 6,
        sentence: 'Ich stehe jeden Morgen um sechs Uhr auf.',
        tests: 'trennbares Verb: auf am Ende',
        topicId: 'a1-separable-verbs',
        explanation: 'Das auf am Satzende gehört zu aufstehen. Es klingt unbetont und wird beim Schreiben leicht vergessen.',
      },
    ],
  },
  {
    id: 'diktat-a1-02',
    skill: 'hoeren',
    format: 'dictation',
    level: 'A1',
    title: 'Sätze über Familie und Wohnung',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 10,
    focus: 'Artikel, Possessivartikel und Verbendungen — die kurzen Wörter, die man überhört.',
    items: [
      {
        number: 1,
        sentence: 'Meine Schwester wohnt in München.',
        tests: 'Possessivartikel und Verbendung',
        topicId: 'a1-possessive-articles',
        explanation: 'Meine mit -e, weil die Schwester feminin ist, und wohnt mit -t, weil sie 3. Person ist.',
      },
      {
        number: 2,
        sentence: 'Wir haben eine kleine Wohnung.',
        tests: 'unbestimmter Artikel im Akkusativ',
        topicId: 'a1-accusative-case',
        explanation: 'eine kleine Wohnung — feminin bleibt im Akkusativ eine. Die Adjektivendung -e hört man kaum.',
      },
      {
        number: 3,
        sentence: 'Der Kurs beginnt am Montag um neun Uhr.',
        tests: 'am beim Tag, um bei der Uhrzeit',
        topicId: 'a1-time-clock',
        explanation: 'Zwei verschiedene Präpositionen in einem Satz: am Montag, aber um neun Uhr.',
      },
      {
        number: 4,
        sentence: 'Ich gehe heute nicht ins Kino.',
        tests: 'nicht vor der Ortsangabe',
        topicId: 'a1-nicht-negation',
        explanation: 'nicht steht vor ins Kino. ins ist die Kurzform von in das.',
      },
      {
        number: 5,
        sentence: 'Mein Bruder ist einundzwanzig Jahre alt.',
        tests: 'Zahlen rückwärts, Alter mit sein',
        topicId: 'a1-numbers',
        explanation: 'einundzwanzig ist 21 — erst die Eins, dann die Zwanzig. Und das Alter steht mit ist, nicht mit hat.',
      },
      {
        number: 6,
        sentence: 'Können Sie das bitte wiederholen?',
        tests: 'Modalverb vorn, Infinitiv am Ende',
        topicId: 'a1-modal-koennen',
        explanation: 'In der Frage steht Können ganz vorn und wiederholen ganz am Ende — der Satz ist auseinandergezogen.',
      },
    ],
  },
  {
    id: 'diktat-a2-01',
    skill: 'hoeren',
    format: 'dictation',
    level: 'A2',
    title: 'Sätze aus dem Alltag',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 11,
    focus: 'Perfekt, Dativ und Akkusativ, und Endungen, die man kaum hört.',
    items: [
      {
        number: 1,
        sentence: 'Ich habe den Termin leider vergessen.',
        tests: 'den im Akkusativ maskulin',
        topicId: 'a1-accusative-case',
        explanation: 'den Termin, nicht dem Termin. vergessen steht mit Akkusativ, und der Unterschied zwischen den und dem ist beim Hören sehr klein.',
      },
      {
        number: 2,
        sentence: 'Kannst du mir bitte helfen?',
        tests: 'helfen + Dativ',
        topicId: 'a1-dative-intro',
        explanation: 'helfen steht mit Dativ: mir, nicht mich. Genau umgekehrt bei anrufen: Kannst du mich anrufen?',
      },
      {
        number: 3,
        sentence: 'Wir sind gestern mit dem Fahrrad gefahren.',
        tests: 'Perfekt mit sein',
        topicId: 'a1-perfekt-sein',
        explanation: 'fahren ist ein Bewegungsverb und bildet das Perfekt mit sein: Wir sind gefahren.',
      },
      {
        number: 4,
        sentence: 'Der Kurs fängt nächste Woche an.',
        tests: 'trennbares Verb über den Satz gespannt',
        topicId: 'a1-separable-verbs',
        explanation: 'fängt … an gehört zusammen. Zwischen den beiden Teilen steht die Zeitangabe.',
      },
      {
        number: 5,
        sentence: 'Ich komme nicht, weil ich krank bin.',
        tests: 'weil schickt das Verb ans Ende',
        topicId: 'a1-weil',
        explanation: 'Nach weil steht bin ganz am Ende. Beim Hören merkt man das daran, dass der Satz mit dem Verb aufhört.',
      },
      {
        number: 6,
        sentence: 'Meine Wohnung liegt im dritten Stock.',
        tests: 'Ordnungszahl mit Endung',
        topicId: 'a1-dates-days',
        explanation: 'im dritten Stock — die Ordnungszahl bekommt nach im die Endung -en.',
      },
    ],
  },
  {
    id: 'diktat-b1-01',
    skill: 'hoeren',
    format: 'dictation',
    level: 'B1',
    title: 'Eine Telefonnotiz mitschreiben',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 12,
    focus: 'Nebensätze, Passiv und Präpositionen, die man beim Mitschreiben leicht verliert.',
    items: [
      {
        number: 1,
        sentence: 'Frau Berger bittet um einen Rückruf bis Freitag.',
        tests: 'bitten um + Akkusativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'bitten steht mit um und Akkusativ: um einen Rückruf. Ohne die Präposition fehlt dem Satz der Kern.',
      },
      {
        number: 2,
        sentence: 'Der Termin wurde auf nächsten Montag verschoben.',
        tests: 'Passiv im Präteritum',
        topicId: 'b1-passive-present-praeteritum',
        explanation: 'wurde … verschoben ist Passiv Präteritum. Das Partizip steht ganz am Ende, weit weg von wurde.',
      },
      {
        number: 3,
        sentence: 'Er hat gesagt, dass er die Unterlagen schon geschickt hat.',
        tests: 'dass-Satz mit Perfekt am Ende',
        topicId: 'b1-reported-speech-dass',
        explanation: 'Im dass-Satz steht das konjugierte hat ganz am Ende, hinter dem Partizip geschickt.',
      },
      {
        number: 4,
        sentence: 'Bitte melden Sie sich, sobald Sie die Bestätigung erhalten haben.',
        tests: 'sobald mit Perfekt',
        topicId: 'b1-nachdem-bevor-waehrend-seitdem',
        explanation: 'sobald leitet einen Nebensatz ein; erhalten haben steht am Ende. Das sich gehört zu sich melden und darf nicht fehlen.',
      },
      {
        number: 5,
        sentence: 'Die Rechnung liegt der Sendung bei.',
        tests: 'beiliegen + Dativ',
        topicId: 'a2-dative-prepositions',
        explanation: 'beiliegen ist trennbar und steht mit Dativ: liegt der Sendung bei. Das bei am Ende ist leicht zu überhören.',
      },
      {
        number: 6,
        sentence: 'Wir rechnen mit einer Verzögerung von zwei Wochen.',
        tests: 'rechnen mit + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'rechnen mit heißt erwarten. mit verlangt Dativ: mit einer Verzögerung.',
      },
    ],
  },
  {
    id: 'diktat-b1-02',
    skill: 'hoeren',
    format: 'dictation',
    level: 'B1',
    title: 'Redemittel aus einem Vortrag',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 12,
    focus: 'Feste Wendungen für Meinung, Beispiel und Abwägung — Wort für Wort richtig.',
    items: [
      {
        number: 1,
        sentence: 'Meiner Meinung nach sollte man das Thema stärker eingrenzen.',
        tests: 'meiner Meinung nach',
        topicId: 'a2-dative-prepositions',
        explanation: 'nach steht hinter dem Nomen: meiner Meinung nach. Beim Hören wirkt es wie ein Anhängsel und fällt leicht weg.',
      },
      {
        number: 2,
        sentence: 'Ein Beispiel hierfür ist die Umstellung im letzten Jahr.',
        tests: 'ein Beispiel hierfür',
        topicId: 'b1-da-wo-compounds',
        explanation: 'hierfür ist ein Wort und ersetzt für dieses. Nicht zu verwechseln mit hiervon oder hierzu.',
      },
      {
        number: 3,
        sentence: 'Einerseits spart man Zeit, andererseits fehlt der Kontakt.',
        tests: 'einerseits … andererseits',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'andererseits hat ein -er- in der Mitte, das beim schnellen Sprechen fast verschwindet.',
      },
      {
        number: 4,
        sentence: 'Insgesamt überwiegen die Vorteile die Nachteile deutlich.',
        tests: 'überwiegen: Nominativ und Akkusativ',
        topicId: 'a1-accusative-case',
        explanation: 'Die Vorteile ist Subjekt, die Nachteile Objekt. Die Formen klingen gleich — die Reihenfolge entscheidet, wer wen überwiegt.',
      },
      {
        number: 5,
        sentence: 'Abschließend möchte ich noch sagen, dass sich das lohnt.',
        tests: 'Infinitiv nach möchten, sich lohnen',
        topicId: 'a1-moechten',
        explanation: 'sagen bleibt Infinitiv am Ende des Hauptsatzes. Im dass-Satz steht sich direkt hinter dass.',
      },
      {
        number: 6,
        sentence: 'Vielen Dank für Ihre Aufmerksamkeit, gibt es Fragen?',
        tests: 'Schlussformel eines Vortrags',
        topicId: 'a2-polite-requests-invitations-excuses',
        explanation: 'Aufmerksamkeit endet auf -keit und wird großgeschrieben. Die Wendung ist Wort für Wort fest.',
      },
    ],
  },
  {
    id: 'diktat-b2-01',
    skill: 'hoeren',
    format: 'dictation',
    level: 'B2',
    title: 'Sätze aus einer Besprechung',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 13,
    focus: 'Konnektoren, Passiversatz und feste Verbindungen im gesprochenen Fachdeutsch.',
    items: [
      {
        number: 1,
        sentence: 'Die Entscheidung lässt sich nicht weiter aufschieben.',
        tests: 'sich lassen als Passiversatz',
        topicId: 'b2-passive-advanced',
        explanation: 'lässt sich nicht aufschieben heißt kann nicht aufgeschoben werden. Das sich gehört zur Konstruktion.',
      },
      {
        number: 2,
        sentence: 'Es handelt sich um ein Missverständnis zwischen den Abteilungen.',
        tests: 'es handelt sich um',
        topicId: 'b2-verb-patterns-advanced',
        explanation: 'Die feste Wendung ist es handelt sich um. zwischen steht hier mit Dativ Plural: den Abteilungen.',
      },
      {
        number: 3,
        sentence: 'Obwohl die Frist knapp war, wurde der Bericht rechtzeitig fertig.',
        tests: 'obwohl mit nachfolgender Inversion',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'Der obwohl-Satz steht vorn, deshalb beginnt der Hauptsatz mit dem Verb: wurde der Bericht.',
      },
      {
        number: 4,
        sentence: 'Die Kosten belaufen sich auf etwa vierzigtausend Euro.',
        tests: 'sich belaufen auf und große Zahlen',
        topicId: 'b2-prepositions-advanced',
        explanation: 'sich belaufen auf ist fest. vierzigtausend wird als ein Wort gesprochen und geschrieben.',
      },
      {
        number: 5,
        sentence: 'Wir sollten darauf achten, dass alle Fristen eingehalten werden.',
        tests: 'darauf achten, dass …',
        topicId: 'b1-da-wo-compounds',
        explanation: 'achten auf wird vor einem dass-Satz zu darauf. Der dass-Satz endet mit dem Passiv eingehalten werden.',
      },
      {
        number: 6,
        sentence: 'Der Vorschlag wurde von der Geschäftsleitung abgelehnt.',
        tests: 'von-Agens im Passiv',
        topicId: 'b2-passive-advanced',
        explanation: 'Wer handelt, steht im Passiv mit von und Dativ: von der Geschäftsleitung.',
      },
    ],
  },
  {
    id: 'diktat-c1-01',
    skill: 'hoeren',
    format: 'dictation',
    level: 'C1',
    title: 'Sätze aus einem Vortrag',
    instruction: 'Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn mehrmals hören.',
    minutes: 14,
    focus: 'Erweiterte Attribute, Konjunktiv und Nominalstil — beim Hören besonders schwer zu halten.',
    items: [
      {
        number: 1,
        sentence: 'Die in der Studie erhobenen Daten stammen aus drei Regionen.',
        tests: 'erweitertes Partizipialattribut',
        topicId: 'c1-participle-constructions',
        explanation: 'Zwischen Die und Daten steht das ganze Attribut. Wer nur auf Anfang und Ende hört, verliert genau diesen Teil.',
      },
      {
        number: 2,
        sentence: 'Es bleibt abzuwarten, ob sich der Befund bestätigen lässt.',
        tests: 'es bleibt + Infinitiv mit zu',
        topicId: 'c1-sentence-architecture',
        explanation: 'abzuwarten ist ein Wort — das zu steht in der Mitte des trennbaren Verbs. Am Ende steht die Klammer bestätigen lässt.',
      },
      {
        number: 3,
        sentence: 'Der Autor behauptet, die Methode sei nicht ausreichend dokumentiert.',
        tests: 'Konjunktiv I in der indirekten Rede',
        topicId: 'b1-reported-speech-dass',
        explanation: 'sei, nicht ist. Der Konjunktiv I zeigt an, dass die Behauptung dem Autor gehört und nicht dem Sprecher.',
      },
      {
        number: 4,
        sentence: 'Ungeachtet der Einwände wurde das Projekt fortgesetzt.',
        tests: 'ungeachtet + Genitiv',
        topicId: 'c1-advanced-prepositions',
        explanation: 'ungeachtet steht mit Genitiv: der Einwände. Weil die Gruppe vorn steht, folgt sofort wurde.',
      },
      {
        number: 5,
        sentence: 'Die Ergebnisse lassen sich nur unter Vorbehalt verallgemeinern.',
        tests: 'sich lassen als Passiversatz',
        topicId: 'c2-passive-style-alternatives',
        explanation: 'lassen sich … verallgemeinern spannt den ganzen Satz. Das sich gehört zur Konstruktion und fehlt beim Mitschreiben oft.',
      },
      {
        number: 6,
        sentence: 'Insofern ist die Kritik berechtigt, als die Datenbasis schmal bleibt.',
        tests: 'insofern … als',
        topicId: 'c2-connector-nuance',
        explanation: 'Die beiden Teile insofern und als gehören zusammen. Das als ist unbetont und wird leicht als ob oder dass gehört.',
      },
    ],
  },
];

export const DICTATION_BY_LEVEL = DICTATION_TASKS.reduce<Record<string, DictationTask[]>>((acc, task) => {
  (acc[task.level] ??= []).push(task);
  return acc;
}, {});
