import type { BankTask } from '../../types/training';

/**
 * Wortbank — one text, one shared pool of words, more words than gaps.
 *
 * The difference from three options per gap is not cosmetic. A shortlist can be
 * worked gap by gap, on feel; a shared bank cannot, because every word taken is
 * a word the remaining gaps can no longer have. The text has to be read whole,
 * and the gaps you are sure of are what settle the ones you are not — which is
 * the actual reading strategy the format exists to teach.
 *
 * The surplus words are the second half of the design. Without them the last
 * gap is free, and a learner who has guessed their way through nine gaps is
 * rewarded for it.
 *
 * Authoring rule, enforced by the test suite: every `answer` appears exactly
 * once in `bank`, and the bank holds more words than there are gaps.
 */
export const BANK_TASKS: BankTask[] = [
  {
    id: 'bank-a1-01',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'A1',
    title: 'Eine Nachricht an einen Freund',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 8,
    focus: 'Die häufigsten Wörter einer kurzen Nachricht: Artikel, sein und haben, Zeitangaben.',
    bank: [
      'bin', 'habe', 'um', 'am', 'einen', 'eine',
      'kannst', 'mit', 'zu', 'ist', 'aber', 'sehr',
    ],
    text: `Hallo Ben,

wie geht es dir? Ich {{1}} jetzt in Köln. Die Stadt ist schön, {{2}} sehr groß.

Ich {{3}} eine kleine Wohnung im dritten Stock. Sie hat nur ein Zimmer, aber das
reicht mir.

Ich habe {{4}} Samstag Zeit. Wollen wir {{5}} 15 Uhr einen Kaffee trinken?
Es gibt hier {{6}} nette Bäckerei am Bahnhof.

Du {{7}} mir gern schreiben, ob das geht. Ich komme dann {{8}} dem Bus.

Viele Grüße
Amir`,
    gaps: [
      {
        number: 1,
        answer: 'bin',
        tests: 'sein in der 1. Person',
        topicId: 'a1-sein',
        explanation: 'ich bin — sein ist unregelmäßig. Man kann es nicht aus dem Infinitiv ableiten, man muss es lernen.',
      },
      {
        number: 2,
        answer: 'aber',
        tests: 'aber verbindet zwei Aussagen',
        topicId: 'a1-und-aber-oder',
        explanation: 'Schön und sehr groß passen nicht ganz zusammen, deshalb aber. Mit und wären es einfach zwei gute Dinge.',
      },
      {
        number: 3,
        answer: 'habe',
        tests: 'haben in der 1. Person',
        topicId: 'a1-haben',
        explanation: 'Besitz sagt man mit haben: Ich habe eine Wohnung. Mit bin würde der Satz bedeuten, dass ich selbst die Wohnung wäre.',
      },
      {
        number: 4,
        answer: 'am',
        tests: 'am bei Wochentagen',
        topicId: 'a1-time-clock',
        explanation: 'Bei Tagen steht am: am Samstag, am Montag. Bei Uhrzeiten steht um.',
      },
      {
        number: 5,
        answer: 'um',
        tests: 'um bei Uhrzeiten',
        topicId: 'a1-time-clock',
        explanation: 'Uhrzeiten stehen mit um: um 15 Uhr. Genau darum geht es hier — nicht um den Tag.',
      },
      {
        number: 6,
        answer: 'eine',
        tests: 'unbestimmter Artikel im Akkusativ, feminin',
        topicId: 'a1-articles',
        explanation: 'die Bäckerei ist feminin und bleibt im Akkusativ eine: es gibt eine nette Bäckerei. Nur maskuline Nomen werden zu einen.',
      },
      {
        number: 7,
        answer: 'kannst',
        tests: 'Modalverb mit Infinitiv am Ende',
        topicId: 'a1-modal-koennen',
        explanation: 'Nach können steht der Infinitiv am Satzende: Du kannst mir schreiben. Nur das Modalverb wird konjugiert.',
      },
      {
        number: 8,
        answer: 'mit',
        tests: 'mit + Dativ für Verkehrsmittel',
        topicId: 'a1-prepositions-dative',
        explanation: 'Verkehrsmittel stehen mit mit und Dativ: mit dem Bus, mit dem Zug, mit dem Fahrrad.',
      },
    ],
  },
  {
    id: 'bank-a2-01',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'A2',
    title: 'Eine Einladung zum Umzugsfest',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 9,
    focus: 'Alltagsverben, Präpositionen und Zeitangaben in einer kurzen Einladung.',
    bank: [
      'freuen', 'bringen', 'gefunden', 'wohnen', 'ab', 'gegen',
      'Bescheid', 'Weg', 'zusammen', 'wenn', 'damit', 'holen',
    ],
    text: `Liebe Freunde,

endlich haben wir eine neue Wohnung {{1}}! Sie liegt in der Gartenstraße, im dritten Stock,
und ab dem 1. Juni {{2}} wir dort.

Das müssen wir feiern. Am Samstag, dem 8. Juni, machen wir eine kleine Party — {{3}} 18 Uhr
geht es los. Kommt einfach, {{4}} ihr Zeit habt.

Ihr müsst nichts mitbringen, aber wer möchte, kann gern einen Salat {{5}}.
Getränke sind genug da.

Die Wohnung ist leicht zu finden: vom Bahnhof sind es zehn Minuten zu Fuß. Ich schicke euch
den {{6}} noch per Nachricht.

Bitte gebt uns kurz {{7}}, ob ihr kommt. Wir {{8}} uns sehr auf euch!

Liebe Grüße
Nele und Tim`,
    gaps: [
      {
        number: 1,
        answer: 'gefunden',
        tests: 'Partizip II im Perfekt',
        topicId: 'a2-regular-participles',
        explanation: 'haben … gefunden ist das Perfekt von finden. Das Partizip steht am Satzende, weit weg von haben — das ist die Satzklammer.',
      },
      {
        number: 2,
        answer: 'wohnen',
        tests: 'Verb im Präsens für die Zukunft',
        topicId: 'a1-present-tense',
        explanation: 'Mit einer Zeitangabe wie ab dem 1. Juni reicht das Präsens für die Zukunft: ab Juni wohnen wir dort.',
      },
      {
        number: 3,
        answer: 'gegen',
        tests: 'gegen für eine ungefähre Uhrzeit',
        topicId: 'a1-time-clock',
        explanation: 'gegen 18 Uhr heißt ungefähr um 18 Uhr. um wäre genau, ab hieße von da an ohne Ende.',
      },
      {
        number: 4,
        answer: 'wenn',
        tests: 'wenn im Bedingungssatz',
        topicId: 'a2-subordinate-clauses',
        explanation: 'wenn nennt die Bedingung: Kommt, wenn ihr Zeit habt. damit nennt einen Zweck und passt hier nicht.',
      },
      {
        number: 5,
        answer: 'bringen',
        tests: 'bringen und holen',
        topicId: 'b2-meaning-differences',
        explanation: 'bringen heißt etwas hierher zu jemandem tragen, holen heißt es woanders abzuholen. Die Gäste bringen den Salat mit.',
      },
      {
        number: 6,
        answer: 'Weg',
        tests: 'Nomen: der Weg',
        topicId: 'a1-noun-gender',
        explanation: 'den Weg schicken heißt, die Wegbeschreibung zu schicken. Nach ich schicke euch den steht ein maskulines Nomen im Akkusativ.',
      },
      {
        number: 7,
        answer: 'Bescheid',
        tests: 'feste Wendung: Bescheid geben',
        topicId: 'a2-polite-requests-invitations-excuses',
        explanation: 'Bescheid geben heißt Bescheid sagen, also mitteilen. Die Wendung steht immer ohne Artikel: Gib mir Bescheid.',
      },
      {
        number: 8,
        answer: 'freuen',
        tests: 'sich freuen auf',
        topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich freuen auf blickt nach vorn: Wir freuen uns auf euch. Das uns im Satz zeigt schon, dass ein reflexives Verb fehlt.',
      },
    ],
  },
  {
    id: 'bank-a2-02',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'A2',
    title: 'Ein Tag beim Arzt',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Perfekt, Modalverben und feste Wendungen rund um Arzt und Apotheke.',
    bank: [
      'wehgetan', 'anrufen', 'musste', 'Termin', 'verschrieben', 'krankgeschrieben',
      'darf', 'Rezept', 'gegangen', 'abgeholt', 'wollte', 'Beschwerden',
      'genommen', 'gefragt',
    ],
    text: `Letzte Woche hat mir drei Tage lang der Rücken {{1}}. Am Montag habe ich
in der Praxis angerufen und einen {{2}} für Dienstag bekommen.

Beim Arzt {{3}} ich erst zwanzig Minuten warten. Dann hat mich die Ärztin nach meinen
{{4}} gefragt und den Rücken untersucht.

Sie hat mir eine Salbe {{5}} und gesagt, ich soll mich mehr bewegen. Für zwei Tage hat
sie mich auch {{6}}.

Danach bin ich in die Apotheke {{7}} und habe das Medikament {{8}}.
Jetzt geht es mir schon viel besser.`,
    gaps: [
      {
        number: 1,
        answer: 'wehgetan',
        tests: 'wehtun im Perfekt',
        topicId: 'a2-regular-participles',
        explanation: 'wehtun ist trennbar: hat wehgetan, mit dem ge- in der Mitte. Der Rücken tut mir weh — im Perfekt hat mir der Rücken wehgetan.',
      },
      {
        number: 2,
        answer: 'Termin',
        tests: 'einen Termin bekommen',
        topicId: 'a2-polite-requests-invitations-excuses',
        explanation: 'Einen Termin bekommt oder vereinbart man. Nach einen steht ein maskulines Nomen im Akkusativ.',
      },
      {
        number: 3,
        answer: 'musste',
        tests: 'Modalverb im Präteritum',
        topicId: 'a2-modal-verbs-deeper',
        explanation: 'Modalverben stehen in der Vergangenheit im Präteritum, nicht im Perfekt: ich musste warten, nicht ich habe warten müssen.',
      },
      {
        number: 4,
        answer: 'Beschwerden',
        tests: 'fragen nach + Dativ',
        topicId: 'a2-dative-prepositions',
        explanation: 'fragen nach steht mit Dativ: nach meinen Beschwerden. Beschwerden sind das, was einem fehlt.',
      },
      {
        number: 5,
        answer: 'verschrieben',
        tests: 'ein Medikament verschreiben',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Ein Arzt verschreibt ein Medikament. Das Partizip hat kein ge-, weil das Verb mit ver- beginnt.',
      },
      {
        number: 6,
        answer: 'krankgeschrieben',
        tests: 'jemanden krankschreiben',
        topicId: 'a1-separable-verbs',
        explanation: 'krankschreiben ist trennbar, das ge- steht in der Mitte: hat mich krankgeschrieben. Es heißt, man darf offiziell zu Hause bleiben.',
      },
      {
        number: 7,
        answer: 'gegangen',
        tests: 'Perfekt mit sein',
        topicId: 'a1-perfekt-sein',
        explanation: 'gehen ist ein Bewegungsverb: ich bin gegangen. Das bin im Satz zeigt schon an, dass hier kein haben-Partizip stehen kann.',
      },
      {
        number: 8,
        answer: 'abgeholt',
        tests: 'etwas abholen im Perfekt',
        topicId: 'a2-regular-participles',
        explanation: 'abholen ist trennbar und regelmäßig: hat abgeholt, mit ge- in der Mitte und -t am Ende.',
      },
    ],
  },
  {
    id: 'bank-a2-03',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'A2',
    title: 'Pronomen in einer E-Mail',
    instruction: 'Welches Pronomen passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 9,
    focus: 'Personalpronomen im Akkusativ und Dativ — welches Verb welchen Fall verlangt.',
    bank: [
      'sie', 'ihn', 'mir', 'ihm', 'uns', 'dich',
      'ihr', 'ihnen', 'euch', 'mich', 'dir', 'es',
    ],
    text: `Hallo Sara,

danke für deine Nachricht! Ich habe {{1}} erst heute Morgen gelesen.

Tom hat mich gestern angerufen. Ich habe {{2}} lange nicht gesehen. Er wollte
wissen, wie es {{3}} geht. Er hat jetzt eine neue Stelle, und die Arbeit
gefällt {{4}} sehr gut.

Am Freitag treffen wir {{5}} um sieben am Bahnhof. Kommst du mit? Ich hätte
{{6}} wirklich gern dabei.

Meine Kollegin Frau Weber kommt auch. Ich habe {{7}} schon viel von dir erzählt.
Ihre beiden Kinder kommen mit, und ich habe {{8}} versprochen, dass wir Pizza
essen.

Wenn ihr wirklich alle kommt, hole ich {{9}} gern am Bahnhof ab.

Liebe Grüße
Nadja`,
    gaps: [
      {
        number: 1,
        answer: 'sie',
        tests: 'Akkusativpronomen für ein feminines Nomen',
        topicId: 'a2-object-pronouns-review',
        explanation: 'Gemeint ist die Nachricht — feminin. Im Akkusativ bleibt sie unverändert: Ich habe sie gelesen.',
      },
      {
        number: 2,
        answer: 'ihn',
        tests: 'sehen + Akkusativ',
        topicId: 'a2-object-pronouns-review',
        explanation: 'Tom ist maskulin und das direkte Objekt von sehen, also ihn. ihm wäre Dativ.',
      },
      {
        number: 3,
        answer: 'mir',
        tests: 'Es geht + Dativ',
        topicId: 'a2-dative-verbs',
        explanation: 'Die feste Wendung heißt: Wie geht es dir/mir/ihm? Immer mit Dativ.',
      },
      {
        number: 4,
        answer: 'ihm',
        tests: 'gefallen + Dativ',
        topicId: 'a2-dative-verbs',
        explanation: 'Bei gefallen ist die Sache das Subjekt und die Person steht im Dativ: Die Arbeit gefällt ihm.',
      },
      {
        number: 5,
        answer: 'uns',
        tests: 'Reflexivpronomen bei sich treffen',
        topicId: 'a2-reflexive-verbs-core',
        explanation: 'sich treffen braucht ein Reflexivpronomen. Für wir heißt es uns.',
      },
      {
        number: 6,
        answer: 'dich',
        tests: 'Akkusativ bei du',
        topicId: 'a2-object-pronouns-review',
        explanation: 'jemanden dabeihaben verlangt den Akkusativ: Ich hätte dich gern dabei.',
      },
      {
        number: 7,
        answer: 'ihr',
        tests: 'erzählen + Dativ der Person',
        topicId: 'a2-object-pronouns-review',
        explanation: 'Frau Weber bekommt die Erzählung, also Dativ. Der Dativ von sie (Singular) ist ihr.',
      },
      {
        number: 8,
        answer: 'ihnen',
        tests: 'Dativ im Plural',
        topicId: 'a2-object-pronouns-review',
        explanation: 'Die Kinder sind Plural, und versprechen verlangt den Dativ: ihnen.',
      },
      {
        number: 9,
        answer: 'euch',
        tests: 'Akkusativ bei ihr',
        topicId: 'a2-object-pronouns-review',
        explanation: 'Angesprochen sind mehrere Personen (ihr), und abholen verlangt den Akkusativ: euch.',
      },
    ],
  },
  {
    id: 'bank-b1-01',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Eine Anfrage an die Hausverwaltung',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 11,
    focus: 'Formelle Wendungen, Konnektoren und Verben mit Präposition in einem Anliegen.',
    bank: [
      'bezüglich', 'seitdem', 'beheben', 'zuständig', 'Mangel', 'darum',
      'obwohl', 'Bescheid', 'umgehend', 'verantwortlich', 'weshalb', 'melden',
      'Frist', 'trotzdem',
    ],
    text: `Sehr geehrte Damen und Herren,

ich wende mich an Sie {{1}} eines Problems in meiner Wohnung in der Lindenstraße 12.

Seit etwa zwei Wochen tropft der Wasserhahn im Bad. Die Wasserrechnung ist {{2}} deutlich
gestiegen, und nachts ist das Geräusch kaum auszuhalten.

Ich habe den {{3}} bereits am 3. März telefonisch gemeldet. Leider ist bisher nichts
geschehen, {{4}} ich mich nun schriftlich an Sie wende.

Könnten Sie mir bitte mitteilen, welche Firma für die Reparatur {{5}} ist? Ich bitte Sie,
den Schaden {{6}} zu lassen.

Für Ihre Rückmeldung setze ich mir eine {{7}} von zwei Wochen. Bitte geben Sie mir kurz
{{8}}, wann ein Handwerker kommen kann.

Mit freundlichen Grüßen
Amina Yildiz`,
    gaps: [
      {
        number: 1,
        answer: 'bezüglich',
        tests: 'bezüglich + Genitiv in formellen Briefen',
        topicId: 'b2-formal-german',
        explanation: 'bezüglich eines Problems ist die formelle Art, das Thema zu nennen — wie wegen, nur schriftsprachlicher.',
      },
      {
        number: 2,
        answer: 'seitdem',
        tests: 'seitdem als Zeitadverb',
        topicId: 'b1-nachdem-bevor-waehrend-seitdem',
        explanation: 'Hier steht seitdem als Adverb: seit diesem Zeitpunkt. Es knüpft an den Satz davor an — seit der Hahn tropft. Als Konjunktion würde es einen Nebensatz einleiten.',
      },
      {
        number: 3,
        answer: 'Mangel',
        tests: 'der Mangel im Mietrecht',
        topicId: 'b2-formal-german',
        explanation: 'Ein Mangel ist ein Fehler an der Mietsache. Das ist der Fachbegriff, den eine Hausverwaltung erwartet — nicht Problem.',
      },
      {
        number: 4,
        answer: 'weshalb',
        tests: 'weshalb als anknüpfender Relativsatz',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'weshalb knüpft an den ganzen Satz davor an und nennt die Folge: … nichts geschehen, weshalb ich mich schriftlich wende.',
      },
      {
        number: 5,
        answer: 'zuständig',
        tests: 'zuständig für',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'zuständig sein für heißt: dafür ist diese Stelle da. verantwortlich klingt nach Schuld und passt hier weniger.',
      },
      {
        number: 6,
        answer: 'beheben',
        tests: 'einen Schaden beheben',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Einen Schaden behebt man. Die Konstruktion etwas beheben lassen heißt, es von jemand anderem machen zu lassen.',
      },
      {
        number: 7,
        answer: 'Frist',
        tests: 'eine Frist setzen',
        topicId: 'b2-formal-german',
        explanation: 'Eine Frist ist der letzte mögliche Zeitpunkt. Eine Frist setzen ist die feste Wendung — im Schriftverkehr mit Behörden und Vermietern überall.',
      },
      {
        number: 8,
        answer: 'Bescheid',
        tests: 'Bescheid geben',
        topicId: 'a2-polite-requests-invitations-excuses',
        explanation: 'Bescheid geben heißt mitteilen und steht ohne Artikel. Nicht zu verwechseln mit der Bescheid, dem amtlichen Schreiben.',
      },
    ],
  },
  {
    id: 'bank-b1-02',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Warum ich das Fahrrad genommen habe',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Konnektoren, Vergleiche und Verben mit Präposition in einem persönlichen Text.',
    bank: [
      'sondern', 'deshalb', 'nämlich', 'kaum', 'sowieso', 'obwohl',
      'gewöhnt', 'entschieden', 'lohnt', 'trotzdem', 'gespart', 'verzichtet',
      'weder',
    ],
    text: `Vor einem Jahr habe ich mich {{1}}, nicht mehr mit dem Auto zur Arbeit zu fahren,
{{2}} mit dem Fahrrad.

Der Grund war zuerst das Geld. Parken kostet in der Innenstadt fast hundert Euro im Monat,
und das Benzin kommt noch dazu. Ich habe im ersten Jahr über tausend Euro {{3}}.

Inzwischen ist mir aber etwas anderes wichtiger. Mit dem Rad bin ich morgens {{4}} langsamer
als mit dem Auto — im Berufsverkehr sogar oft schneller. Und ich komme wach im Büro an.

Ich würde nicht mehr zurückwechseln, {{5}} es im Winter manchmal unangenehm ist. Man
{{6}} sich schneller daran, als man denkt.

Auf ein Auto habe ich ganz {{7}}. Für die zwei Wochen Urlaub im Jahr miete ich eines —
das {{8}} sich mehr, als das ganze Jahr über eines zu besitzen.`,
    gaps: [
      {
        number: 1,
        answer: 'entschieden',
        tests: 'sich entscheiden, etwas zu tun',
        topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich entscheiden steht hier mit einer Infinitivgruppe: Ich habe mich entschieden, nicht mehr zu fahren. Das mich im Satz verlangt ein reflexives Verb.',
      },
      {
        number: 2,
        answer: 'sondern',
        tests: 'nicht … sondern',
        topicId: 'a1-und-aber-oder',
        explanation: 'Nach einer Verneinung steht sondern, nicht aber: nicht mit dem Auto, sondern mit dem Fahrrad.',
      },
      {
        number: 3,
        answer: 'gespart',
        tests: 'Geld sparen',
        topicId: 'b2-meaning-differences',
        explanation: 'Geld spart man. verzichten hieße, ganz darauf zu verzichten, und braucht auf: auf etwas verzichten.',
      },
      {
        number: 4,
        answer: 'kaum',
        tests: 'kaum als Abschwächung',
        topicId: 'b1-nicht-position-advanced',
        explanation: 'kaum langsamer heißt fast gar nicht langsamer. Es ist eine Verneinung, ohne nicht zu sagen.',
      },
      {
        number: 5,
        answer: 'obwohl',
        tests: 'obwohl im Nebensatz',
        topicId: 'a2-subordinate-clauses',
        explanation: 'Das Verb steht am Ende — ist —, also braucht der Satz obwohl. trotzdem verbindet zwei Hauptsätze.',
      },
      {
        number: 6,
        answer: 'gewöhnt',
        tests: 'sich an etwas gewöhnen',
        topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich an etwas gewöhnen steht mit Akkusativ und wird hier durch daran aufgenommen: Man gewöhnt sich daran.',
      },
      {
        number: 7,
        answer: 'verzichtet',
        tests: 'auf etwas verzichten',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'verzichten steht immer mit auf: Auf ein Auto habe ich verzichtet. Das vorangestellte Auf ein Auto zeigt das Verb schon an.',
      },
      {
        number: 8,
        answer: 'lohnt',
        tests: 'sich lohnen',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'sich lohnen heißt, den Aufwand wert zu sein: Das lohnt sich mehr. Das sich direkt danach gehört zum Verb.',
      },
    ],
  },
  {
    id: 'bank-b1-04',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Verben mit Präpositionen: eine Bewerbung',
    instruction: 'Welche Präposition passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Feste Verb-Präposition-Verbindungen — jede Präposition gehört zu genau einem Verb im Text.',
    bank: [
      'auf', 'für', 'über', 'an', 'mit', 'von',
      'vor', 'um', 'nach', 'zu', 'bei', 'aus',
    ],
    text: `Liebe Frau Sander,

vielen Dank für Ihre Nachricht. Ich freue mich sehr {{1}} das Gespräch am Montag.

Ich interessiere mich schon lange {{2}} diese Stelle und habe mich gründlich
{{3}} Ihre Firma informiert.

In meiner jetzigen Stelle arbeite ich {{4}} einem größeren Projekt. Ich beschäftige
mich dort vor allem {{5}} der Auswertung von Daten.

Ob ich pünktlich ankomme, hängt {{6}} der Bahn ab. Ehrlich gesagt habe ich immer
ein bisschen Angst {{7}} Verspätungen, deshalb fahre ich lieber früher los.

Darf ich Sie noch {{8}} eine Information bitten? Ich habe mich zwar {{9}} dem Weg
erkundigt, finde aber die Hausnummer nicht.

Mit freundlichen Grüßen
Jana Weber`,
    gaps: [
      {
        number: 1,
        answer: 'auf',
        tests: 'sich freuen auf + Akkusativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Das Gespräch liegt noch vor ihr, also sich freuen auf. Bei etwas Vergangenem stünde über.',
      },
      {
        number: 2,
        answer: 'für',
        tests: 'sich interessieren für + Akkusativ',
        topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'Das Verb nimmt immer für. Das Nomen dagegen nimmt an: Interesse an dieser Stelle.',
      },
      {
        number: 3,
        answer: 'über',
        tests: 'sich informieren über + Akkusativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich informieren über — und über steht in solchen Verbindungen immer mit dem Akkusativ.',
      },
      {
        number: 4,
        answer: 'an',
        tests: 'arbeiten an + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'arbeiten an gehört zur Dativgruppe von an — anders als denken an, das den Akkusativ nimmt.',
      },
      {
        number: 5,
        answer: 'mit',
        tests: 'sich beschäftigen mit + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'mit ist ohnehin eine Dativpräposition, deshalb gibt es hier keinen Fall zu entscheiden.',
      },
      {
        number: 6,
        answer: 'von',
        tests: 'abhängen von + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'abhängen von — im Englischen depend on, was hier keine Hilfe ist.',
      },
      {
        number: 7,
        answer: 'vor',
        tests: 'Angst haben vor + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Angst haben vor steht immer mit dem Dativ, obwohl vor sonst eine Wechselpräposition ist.',
      },
      {
        number: 8,
        answer: 'um',
        tests: 'bitten um + Akkusativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'bitten um heißt, um etwas zu bitten. fragen dagegen nimmt die Person im Akkusativ.',
      },
      {
        number: 9,
        answer: 'nach',
        tests: 'sich erkundigen nach + Dativ',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Man erkundigt sich nach einer Sache — und bei einer Person: Ich erkundige mich bei ihr nach dem Weg.',
      },
    ],
  },
  {
    id: 'bank-b2-01',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Homeoffice — eine Zwischenbilanz',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 12,
    focus: 'Konnektoren, Nominalstil und feste Verb-Nomen-Verbindungen im Sachtext.',
    bank: [
      'zufolge', 'hingegen', 'Voraussetzung', 'erweist', 'Verzicht', 'zunehmend',
      'insofern', 'ergriffen', 'Auswirkungen', 'stellt', 'gleichwohl', 'Rücksicht',
      'nachweisen', 'Anspruch',
    ],
    text: `Einer aktuellen Untersuchung {{1}} arbeitet inzwischen etwa ein Drittel der Beschäftigten
in Deutschland zumindest zeitweise von zu Hause aus.

Die {{2}} auf die Produktivität sind schwerer zu messen, als man zunächst annahm. Wer
konzentriert allein arbeitet, kommt zu Hause oft weiter. Wer auf Absprachen angewiesen ist,
verliert {{3}} Zeit — Fragen, die im Büro nebenbei geklärt würden, brauchen plötzlich einen
Termin.

Eine wesentliche {{4}} ist deshalb eine klare Regelung, an welchen Tagen das Team vor Ort ist.
Wo eine solche Regelung fehlt, {{5}} sich die Freiheit schnell als Belastung: Man ist ständig
erreichbar und nie wirklich im Feierabend.

Interessant ist, dass viele Beschäftigte den {{6}} auf das tägliche Pendeln höher bewerten als
eine Gehaltserhöhung. Arbeitgeber, die daraus keine Konsequenzen ziehen, geraten bei der
Personalsuche {{7}} unter Druck.

Ein Recht auf Homeoffice besteht in Deutschland {{8}} nicht. Wer es nutzen will, ist auf eine
Vereinbarung mit dem Arbeitgeber angewiesen.`,
    gaps: [
      {
        number: 1,
        answer: 'zufolge',
        tests: 'zufolge nachgestellt mit Dativ',
        topicId: 'b2-prepositions-advanced',
        explanation: 'zufolge steht hinter dem Nomen und mit Dativ: einer Untersuchung zufolge. Es nennt die Quelle, wie laut oder nach.',
      },
      {
        number: 2,
        answer: 'Auswirkungen',
        tests: 'Auswirkungen auf',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Auswirkungen haben immer ein auf: die Auswirkungen auf die Produktivität. Es ist der Nominalstil zu sich auswirken auf.',
      },
      {
        number: 3,
        answer: 'hingegen',
        tests: 'hingegen als Gegensatz',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'hingegen stellt zwei Fälle gegenüber und steht im Mittelfeld: Wer allein arbeitet …, wer auf Absprachen angewiesen ist, verliert hingegen Zeit.',
      },
      {
        number: 4,
        answer: 'Voraussetzung',
        tests: 'eine Voraussetzung für etwas',
        topicId: 'b2-formal-german',
        explanation: 'Eine Voraussetzung ist das, was vorher erfüllt sein muss. Anspruch wäre ein Recht, das man geltend macht — ein anderer Gedanke.',
      },
      {
        number: 5,
        answer: 'erweist',
        tests: 'sich erweisen als',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'sich als etwas erweisen heißt, sich als etwas herausstellen: Die Freiheit erweist sich als Belastung. Nach als steht das Nomen ohne Artikel oder das Adjektiv ohne Endung.',
      },
      {
        number: 6,
        answer: 'Verzicht',
        tests: 'der Verzicht auf',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Der Verzicht auf etwas ist die Nominalform von auf etwas verzichten — hier: nicht mehr pendeln zu müssen.',
      },
      {
        number: 7,
        answer: 'zunehmend',
        tests: 'zunehmend als Gradadverb',
        topicId: 'b1-adjective-endings-all-patterns',
        explanation: 'zunehmend heißt immer mehr und steht hier endungslos beim Verb: geraten zunehmend unter Druck.',
      },
      {
        number: 8,
        answer: 'gleichwohl',
        tests: 'gleichwohl als einschränkender Konnektor',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'gleichwohl heißt dennoch und gehört in die gehobene Schriftsprache: Ein Recht besteht gleichwohl nicht — trotz allem, was zuvor gesagt wurde.',
      },
    ],
  },
  {
    id: 'bank-b1-03',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Eine Präsentation vorbereiten',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 11,
    focus: 'Redemittel für Vortrag und Meinung: gliedern, nennen, betonen, zusammenfassen.',
    bank: [
      'Meinung', 'gliedert', 'Vorteil', 'Beispiel', 'zusammen', 'Aufmerksamkeit',
      'Ansicht', 'Nachteil', 'überzeugt', 'betonen', 'Fazit', 'eingrenzen',
      'Gliederung', 'abwägen',
    ],
    text: `Am Montag halte ich meinen ersten Vortrag auf Deutsch. Zehn Minuten klingen kurz,
aber ich habe gemerkt: Man muss das Thema stark {{1}}, sonst schafft man es nie.

Mein Vortrag {{2}} sich in drei Teile. Zuerst erkläre ich, worum es geht, dann nenne ich
Vor- und Nachteile, und am Ende sage ich, was ich selbst denke.

Ein großer {{3}} des Themas ist, dass es alle betrifft — niemand muss sich erst einlesen.
Ein Nachteil ist, dass viele schon eine feste {{4}} dazu haben.

Zu jedem Punkt möchte ich ein {{5}} nennen, weil abstrakte Sätze schnell vergessen werden.
Besonders {{6}} möchte ich, dass es hier nicht um Schuld geht.

Am Schluss fasse ich die drei Punkte kurz {{7}} und bedanke mich für die {{8}}.
Dann bleibt hoffentlich noch Zeit für Fragen.`,
    gaps: [
      {
        number: 1,
        answer: 'eingrenzen',
        tests: 'ein Thema eingrenzen',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Ein Thema grenzt man ein, wenn man es kleiner macht. abwägen heißt zwei Seiten gegeneinander halten und passt hier nicht.',
      },
      {
        number: 2,
        answer: 'gliedert',
        tests: 'sich gliedern in',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich gliedern in heißt aus Teilen bestehen: Der Vortrag gliedert sich in drei Teile. Das sich im Satz zeigt an, dass ein reflexives Verb fehlt.',
      },
      {
        number: 3,
        answer: 'Vorteil',
        tests: 'der Vorteil',
        topicId: 'a1-noun-gender',
        explanation: 'Der Gegensatz folgt zwei Zeilen später mit „Ein Nachteil ist …". Nach Ein großer steht hier ein maskulines Nomen.',
      },
      {
        number: 4,
        answer: 'Meinung',
        tests: 'eine feste Meinung haben',
        topicId: 'b2-meaning-differences',
        explanation: 'Eine Meinung hat man zu einem Thema. Ansicht wäre ebenfalls möglich, wird aber im Text schon nicht gebraucht — und eine feste Meinung ist die übliche Verbindung.',
      },
      {
        number: 5,
        answer: 'Beispiel',
        tests: 'ein Beispiel nennen',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Ein Beispiel nennt man. Der Nachsatz über abstrakte Sätze erklärt genau, wozu das Beispiel dient.',
      },
      {
        number: 6,
        answer: 'betonen',
        tests: 'betonen, dass …',
        topicId: 'b2-verb-patterns-advanced',
        explanation: 'Ich möchte betonen, dass … hebt einen Punkt hervor. Nach möchte steht der Infinitiv, hier durch Besonders ans Satzende gerückt.',
      },
      {
        number: 7,
        answer: 'zusammen',
        tests: 'trennbares Verb: zusammenfassen',
        topicId: 'a1-separable-verbs',
        explanation: 'fasse … zusammen gehört zusammen. Die Vorsilbe steht am Ende des Satzteils, weit weg vom Verb.',
      },
      {
        number: 8,
        answer: 'Aufmerksamkeit',
        tests: 'Vielen Dank für Ihre Aufmerksamkeit',
        topicId: 'a2-polite-requests-invitations-excuses',
        explanation: 'Der Standardschluss eines Vortrags lautet: Vielen Dank für Ihre Aufmerksamkeit. Die Wendung ist fest.',
      },
    ],
  },
  {
    id: 'bank-c1-01',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'C1',
    title: 'Über den Wert des Nichtwissens',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 13,
    focus: 'Gehobene Konnektoren, Nominalstil und feste Wendungen im argumentativen Text.',
    bank: [
      'mithin', 'Ermangelung', 'gebietet', 'insofern', 'Umstand', 'zumal',
      'entzieht', 'geschuldet', 'vermeintlich', 'ungeachtet', 'Maßstab', 'obliegt',
      'zuweilen', 'Rechenschaft',
    ],
    text: `Wer eine Frage nicht beantworten kann, gilt schnell als unvorbereitet. Der {{1}}, dass
manche Fragen sich beim heutigen Kenntnisstand schlicht nicht beantworten lassen, wird dabei
gern übergangen.

Dabei ist das Eingeständnis des Nichtwissens keine Schwäche, sondern die Voraussetzung jeder
ernsthaften Untersuchung. Wissenschaftliche Redlichkeit {{2}} es, die Grenzen der eigenen
Daten zu benennen — auch dann, wenn eine klare Aussage erwartet wird.

Das Problem {{3}} sich einer einfachen Lösung. Öffentlichkeit und Politik verlangen
Eindeutigkeit, {{4}} Entscheidungen getroffen werden müssen, bevor die Forschung
abgeschlossen ist. Die {{5}} sichere Antwort ist deshalb oft nur eine, die früh genug kam.

Wem die Deutungshoheit zufällt, ist damit weniger eine Frage der Sorgfalt als des Zeitpunkts.
Der {{6}}, an dem eine Aussage gemessen wird, verschiebt sich von der Belastbarkeit zur
Verfügbarkeit.

Sinnvoller wäre es, über Unsicherheit ebenso {{7}} abzulegen wie über Ergebnisse. Wer angibt,
wie sicher er sich ist, sagt mehr als jemand, der nur sagt, was er gefunden hat — auch wenn
eine solche Angabe {{8}} als Schwäche gelesen wird.`,
    gaps: [
      {
        number: 1,
        answer: 'Umstand',
        tests: 'der Umstand, dass …',
        topicId: 'c1-sentence-architecture',
        explanation: 'Der Umstand, dass … ist die Standardwendung, um einen ganzen Sachverhalt zum Subjekt zu machen. Das folgende dass zeigt an, dass ein solches Nomen fehlt.',
      },
      {
        number: 2,
        answer: 'gebietet',
        tests: 'etwas gebietet, etwas zu tun',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'gebieten heißt hier zwingend verlangen: Die Redlichkeit gebietet es, die Grenzen zu benennen. Das vorweggenommene es gehört zur Konstruktion.',
      },
      {
        number: 3,
        answer: 'entzieht',
        tests: 'sich einer Sache entziehen (+ Dativ)',
        topicId: 'c1-advanced-prepositions',
        explanation: 'sich einer Sache entziehen steht mit Dativ: entzieht sich einer einfachen Lösung — es lässt sich so nicht fassen.',
      },
      {
        number: 4,
        answer: 'zumal',
        tests: 'zumal als verstärkender Grund',
        topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'zumal liefert einen zusätzlichen, besonders gewichtigen Grund und leitet einen Nebensatz ein: …, zumal Entscheidungen getroffen werden müssen.',
      },
      {
        number: 5,
        answer: 'vermeintlich',
        tests: 'vermeintlich und tatsächlich',
        topicId: 'c1-meaning-differences',
        explanation: 'vermeintlich heißt: nur scheinbar, man hielt es dafür. Die vermeintlich sichere Antwort war also gar nicht sicher.',
      },
      {
        number: 6,
        answer: 'Maßstab',
        tests: 'der Maßstab, an dem etwas gemessen wird',
        topicId: 'c1-advanced-relative-clauses',
        explanation: 'Der Maßstab ist das, woran man misst. Der Relativsatz an dem … gemessen wird verlangt genau dieses Nomen.',
      },
      {
        number: 7,
        answer: 'Rechenschaft',
        tests: 'über etwas Rechenschaft ablegen',
        topicId: 'c1-verb-noun-collocations',
        explanation: 'Rechenschaft ablegen über heißt offenlegen und begründen. Die Verbindung ist fest — Rechenschaft steht dabei ohne Artikel.',
      },
      {
        number: 8,
        answer: 'zuweilen',
        tests: 'zuweilen als gehobenes manchmal',
        topicId: 'c2-register-control',
        explanation: 'zuweilen heißt gelegentlich und gehört in die gehobene Schriftsprache. Es schwächt die Aussage ab: nicht immer, aber immer wieder wird Offenheit als Schwäche gelesen.',
      },
    ],
  },

  // ── Chapter vocabulary: the word-bank gap-fill the chapter decks lack ──────
  // The Kapitel 5 and 6 decks carry the words; nothing asked the learner to put
  // one back into a sentence. Texts are original, on the chapters' themes.
  {
    id: 'bank-b1-05',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Teilen statt besitzen',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Wortschatz rund um Konsum, Teilen und Minimalismus.',
    text: `Teilen statt besitzen

Immer mehr Menschen fragen sich, ob sie wirklich alles {{1}} müssen, was sie ab und zu brauchen. Eine Bohrmaschine läuft im Schnitt nur dreizehn Minuten in ihrem ganzen Leben. Trotzdem steht sie in fast jedem {{2}}.

Genau hier setzen die neuen Plattformen an. Wer ein Werkzeug nur einmal braucht, kann es sich heute in der {{3}} ausleihen, statt es zu kaufen. Auch Autos, Fahrräder und sogar Zimmer werden inzwischen {{4}}. Das spart Geld und schont zugleich die {{5}}.

Der Trend {{6}} seit Jahren, und das hat mehrere Gründe. Zum einen sind viele Wohnungen klein geworden. Zum anderen wollen die Leute weniger {{7}} besitzen und dafür mehr Zeit haben.

Wer damit anfangen will, braucht keinen großen Plan. Sortieren Sie einmal im Jahr aus und {{8}} Sie sich, was Sie im letzten Jahr wirklich benutzt haben. Alles andere ist {{9}}. Vieles davon lässt sich verschenken, verkaufen oder {{10}}.

Einen {{11}} zum Umweltschutz leistet man dabei ganz nebenbei. Und die Nachbarn lernt man auch noch kennen — das ist vielleicht der schönste {{12}} daran.`,
    bank: [
      'besitzen', 'Keller', 'Nachbarschaft', 'vermietet', 'Ressourcen', 'boomt',
      'Gegenstände', 'überlegen', 'überflüssig', 'tauschen', 'Beitrag', 'Vorteil',
      'kostenlos', 'Prognose', 'liefern', 'Schublade', 'sinkt', 'Eigentum',
    ],
    gaps: [
      { number: 1, answer: 'besitzen', tests: 'besitzen als gehobenes haben',
        explanation: 'besitzen heißt Eigentümer von etwas sein. Genau darum geht es im Text: Muss man alles wirklich kaufen?' },
      { number: 2, answer: 'Keller', tests: 'Wortschatz Wohnen',
        explanation: 'Der Keller ist der Ort, an dem selten benutzte Dinge landen. Eine Schublade wäre für eine Bohrmaschine zu klein.' },
      { number: 3, answer: 'Nachbarschaft', tests: 'Wortschatz Teilen',
        explanation: 'Die Nachbarschaft ist die Gruppe der Leute, die in der Nähe wohnen. Genau dort leiht man Werkzeug aus.' },
      { number: 4, answer: 'vermietet', tests: 'vermieten gegen verleihen',
        explanation: 'vermieten heißt: gegen Geld überlassen. Man vermietet ein Zimmer, man verleiht dagegen kostenlos.' },
      { number: 5, answer: 'Ressourcen', tests: 'Wortschatz Umwelt',
        explanation: 'Ressourcen sind Rohstoffe und Energie. Man schont sie, wenn weniger produziert wird.' },
      { number: 6, answer: 'boomt', tests: 'boomen als stark wachsen',
        explanation: 'boomen heißt stark zunehmen. sinkt wäre das Gegenteil und passt nicht zu seit Jahren.' },
      { number: 7, answer: 'Gegenstände', tests: 'Gegenstand als Oberbegriff',
        explanation: 'Ein Gegenstand ist ein einzelnes Ding. Eigentum wäre der Besitz insgesamt und passt nicht zu weniger … besitzen.' },
      { number: 8, answer: 'überlegen', tests: 'sich etwas überlegen',
        explanation: 'sich etwas überlegen heißt nachdenken. Der Imperativ lautet: Überlegen Sie sich, was Sie benutzt haben.' },
      { number: 9, answer: 'überflüssig', tests: 'überflüssig als nicht nötig',
        explanation: 'überflüssig heißt: wird nicht gebraucht. Das ist genau der Gegensatz zu wirklich benutzt.' },
      { number: 10, answer: 'tauschen', tests: 'Wortschatz Teilen',
        explanation: 'tauschen heißt: Ich gebe dir etwas und bekomme etwas dafür. Es passt in die Reihe mit verschenken und verkaufen.' },
      { number: 11, answer: 'Beitrag', tests: 'einen Beitrag leisten',
        explanation: 'einen Beitrag zu etwas leisten ist eine feste Wendung und heißt: bei etwas mithelfen.' },
      { number: 12, answer: 'Vorteil', tests: 'Wortschatz Bewertung',
        explanation: 'Ein Vorteil ist etwas Gutes an einer Sache. Der Satz bewertet das Kennenlernen positiv.' },
    ],
  },
  {
    id: 'bank-b1-06',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Gesund durch den Alltag',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Wortschatz rund um Ernährung, Gesundheit und Apotheke.',
    text: `Gesund durch den Alltag

Wer den ganzen Tag am Schreibtisch sitzt, merkt es abends im Rücken. Dabei braucht es keinen teuren Vertrag im Fitnessstudio, um mehr {{1}} in den Alltag zu bringen.

Schon eine halbe Stunde zügiges Gehen pro Tag fördert die {{2}}. Beim Wandern wirkt eine dreistündige Tour sogar wie ein richtiges {{3}}: Das Herz-Kreislauf-System wird gestärkt, und die {{4}} des Gehirns wird angeregt.

Auch beim Essen entscheidet die Gewohnheit. Wer morgens ein Müsli mit Obst isst, startet gut in den Tag und hat am Vormittag keinen {{5}}. Wichtig sind vor allem die {{6}}: Vitamine, Eiweiß und gesunde Fette.

Nicht jede Kleinigkeit gehört gleich in die Praxis. Bei leichten {{7}} reicht oft ein pflanzliches Mittel aus der Apotheke. Vorsicht ist trotzdem geboten: Manche Tabletten sind {{8}} und dürfen nur mit Rezept abgegeben werden, andere haben {{9}}, über die man sich informieren sollte.

Wer Symptome im Internet sucht, findet schnell eine {{10}} — aber selten die richtige. Für einen {{11}} ist kaum zu erkennen, welche Seite seriös ist. Wenn die {{12}} nach drei Tagen nicht besser werden, sollte man deshalb einen Arzt aufsuchen.`,
    bank: [
      'Bewegung', 'Gesundheit', 'Ausdauertraining', 'Durchblutung', 'Hunger',
      'Nährstoffe', 'Beschwerden', 'verschreibungspflichtig', 'Nebenwirkungen',
      'Diagnose', 'Laien', 'Schmerzen', 'Blutdruck', 'Wohlbefinden', 'heiser',
      'Ausschlag', 'Übelkeit', 'Rezept',
    ],
    gaps: [
      { number: 1, answer: 'Bewegung', tests: 'Bewegung als Sport im Alltag',
        explanation: 'Bewegung ist der Oberbegriff für alles vom Spaziergang bis zum Training. Genau darum geht es hier.' },
      { number: 2, answer: 'Gesundheit', tests: 'Wortschatz Gesundheit',
        explanation: 'etwas fördert die Gesundheit ist eine feste Verbindung. Wohlbefinden wäre das Gefühl, nicht der Zustand.' },
      { number: 3, answer: 'Ausdauertraining', tests: 'Wortschatz Sport',
        explanation: 'Ausdauertraining stärkt Herz und Kreislauf über längere Zeit — genau das leistet eine lange Wanderung.' },
      { number: 4, answer: 'Durchblutung', tests: 'Wortschatz Körper',
        explanation: 'Die Durchblutung ist der Fluss des Blutes durch ein Organ. Sie wird durch Bewegung angeregt.' },
      { number: 5, answer: 'Hunger', tests: 'Wortschatz Ernährung',
        explanation: 'Wer gut frühstückt, hat vormittags keinen Hunger. Das ist der Punkt des ganzen Absatzes.' },
      { number: 6, answer: 'Nährstoffe', tests: 'Nährstoff als Oberbegriff',
        explanation: 'Nährstoffe sind die Bestandteile der Nahrung. Vitamine, Eiweiß und Fette sind Beispiele dafür.' },
      { number: 7, answer: 'Beschwerden', tests: 'Beschwerden gegen Krankheit',
        explanation: 'Beschwerden sind leichte gesundheitliche Probleme. Das Wort steht fast immer im Plural.' },
      { number: 8, answer: 'verschreibungspflichtig', tests: 'Wortschatz Apotheke',
        explanation: 'verschreibungspflichtig heißt: Es geht nur mit einem Rezept vom Arzt.' },
      { number: 9, answer: 'Nebenwirkungen', tests: 'Wortschatz Apotheke',
        explanation: 'Nebenwirkungen sind unerwünschte Wirkungen eines Medikaments. Auch dieses Wort steht meist im Plural.' },
      { number: 10, answer: 'Diagnose', tests: 'Wortschatz Arztbesuch',
        explanation: 'Die Diagnose ist die Feststellung, welche Krankheit jemand hat. Im Netz findet man viele, aber selten die passende.' },
      { number: 11, answer: 'Laien', tests: 'Laie als Nicht-Fachmann',
        explanation: 'Ein Laie kennt sich in einem Bereich nicht aus. Nach für steht der Akkusativ: für einen Laien.' },
      { number: 12, answer: 'Schmerzen', tests: 'Wortschatz Körper',
        explanation: 'Schmerzen sind das, was man körperlich spürt. Nach drei Tagen ohne Besserung geht man zum Arzt.' },
    ],
  },
  {
    id: 'bank-b1-07',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Eine Grafik beschreiben',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Die Redemittel, mit denen man eine Statistik in Worte fasst.',
    text: `Wie wollen wir in Zukunft einkaufen?

Die {{1}} mit dem Titel „Einkaufen im Jahr 2035" zeigt, wie 1000 Befragte ihre Zukunft sehen.
In der Grafik werden die Erwartungen der Befragten {{2}}.

Die {{3}} der Befragten, nämlich 41 Prozent, rechnet damit, weiterhin im Laden vor Ort zu kaufen.
An zweiter {{4}} steht der Onlinehandel mit 33 Prozent.

{{5}} ist, dass immerhin 18 Prozent an eine Lieferung per Drohne glauben.
Nur {{6}}, genau acht Prozent, halten das Einkaufen im virtuellen Raum für wahrscheinlich.

Auffällig ist der {{7}} zwischen den Altersgruppen: Bei den unter 30-Jährigen {{8}} der Anteil
für den Onlinehandel deutlich höher als bei den über 60-Jährigen.

{{9}} kann man sagen, dass der Laden vor Ort seine Rolle behält.
Der Trend {{10}} allerdings klar in Richtung Lieferung nach Hause.

Die Zahlen {{11}} aus einer Umfrage vom Frühjahr. Ob sie {{12}} werden, wird sich zeigen.`,
    bank: [
      'Grafik', 'dargestellt', 'meisten', 'Stelle', 'Interessant', 'wenige',
      'Unterschied', 'liegt', 'Zusammenfassend', 'geht', 'stammen', 'eintreffen',
      'Prognose', 'sinkt', 'Voraussage', 'erstellt', 'Titel', 'wahr',
    ],
    gaps: [
      { number: 1, answer: 'Grafik', tests: 'Redemittel Grafikbeschreibung',
        explanation: 'Die Grafik mit dem Titel … zeigt … ist der Standardeinstieg einer Beschreibung.' },
      { number: 2, answer: 'dargestellt', tests: 'darstellen im Passiv',
        explanation: 'etwas wird dargestellt heißt: es ist bildlich gezeigt. Typisch für Grafiken.' },
      { number: 3, answer: 'meisten', tests: 'die meisten als Mengenangabe',
        explanation: 'die meisten Befragten bezeichnet die größte Gruppe. Der Satz nennt sie mit Prozentzahl.' },
      { number: 4, answer: 'Stelle', tests: 'an zweiter Stelle stehen',
        explanation: 'an erster/zweiter Stelle stehen ordnet die Werte nach Größe.' },
      { number: 5, answer: 'Interessant', tests: 'Interessant ist, dass …',
        explanation: 'Mit Interessant ist, dass … hebt man einen einzelnen Wert hervor.' },
      { number: 6, answer: 'wenige', tests: 'wenige als Gegenstück zu die meisten',
        explanation: 'nur wenige markiert die kleinste Gruppe, hier acht Prozent.' },
      { number: 7, answer: 'Unterschied', tests: 'Vergleich in der Grafik',
        explanation: 'der Unterschied zwischen … nennt den Vergleich, den die Grafik erlaubt.' },
      { number: 8, answer: 'liegt', tests: 'liegen bei einem Wert',
        explanation: 'Ein Anteil liegt höher oder niedriger. Das Verb für Werte ist liegen.' },
      { number: 9, answer: 'Zusammenfassend', tests: 'Redemittel Schluss',
        explanation: 'Zusammenfassend kann man sagen, dass … leitet den Schlusssatz ein.' },
      { number: 10, answer: 'geht', tests: 'der Trend geht in Richtung',
        explanation: 'Der Trend geht in Richtung … ist eine feste Wendung für Entwicklungen.' },
      { number: 11, answer: 'stammen', tests: 'Quelle nennen',
        explanation: 'Die Zahlen stammen aus … nennt die Quelle der Grafik.' },
      { number: 12, answer: 'eintreffen', tests: 'eintreffen bei Prognosen',
        explanation: 'Eine Voraussage trifft ein, wenn sie sich später als richtig erweist.' },
    ],
  },
  {
    id: 'bank-b1-08',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Beim Arzt und in der Apotheke',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Feste Verbindungen aus Verb und Nomen rund um Praxis und Apotheke.',
    text: `Ein Vormittag in der Praxis

„Machen Sie bitte den {{1}} frei", sagt die Ärztin. Dann hört sie die Lunge ab
und {{2}} den Blutdruck. Der ist zum Glück in Ordnung.

Herr Talic klagt seit Tagen über {{3}} im unteren Rücken. Er kann nachts kaum schlafen.
Die Ärztin führt eine kurze {{4}} durch und {{5}} ihm ein Medikament.

„Nehmen Sie die Tabletten dreimal täglich {{6}} dem Essen ein, aber nicht länger als drei Tage."
Für den Sportverein braucht Herr Talic außerdem ein Attest — sie {{7}} ihm eines aus.

In der Apotheke fragt er nach einem pflanzlichen {{8}} gegen die Schmerzen.
„Das hier ist nicht {{9}}, das bekommen Sie ohne Rezept", sagt die Apothekerin.

„Hat es {{10}}?" — „Kaum. Lesen Sie trotzdem den Beipackzettel."
Wenn die {{11}} in drei Tagen nicht besser sind, soll er wieder in die Praxis kommen.

Zum Abschied wünscht sie ihm gute {{12}}.`,
    bank: [
      'Oberkörper', 'misst', 'Schmerzen', 'Untersuchung', 'verschreibt', 'vor',
      'stellt', 'Mittel', 'verschreibungspflichtig', 'Nebenwirkungen', 'Beschwerden',
      'Besserung', 'anlegt', 'Verband', 'zieht', 'Spritze', 'Diagnose', 'leidet',
    ],
    gaps: [
      { number: 1, answer: 'Oberkörper', tests: 'Wortschatz Körper',
        explanation: 'Machen Sie den Oberkörper frei ist der Standardsatz in der Praxis.' },
      { number: 2, answer: 'misst', tests: 'den Blutdruck messen',
        explanation: 'Blutdruck wird gemessen. Das Verb messen gehört fest dazu.' },
      { number: 3, answer: 'Schmerzen', tests: 'klagen über + Akkusativ',
        explanation: 'über Schmerzen klagen heißt: sie dem Arzt schildern.' },
      { number: 4, answer: 'Untersuchung', tests: 'eine Untersuchung durchführen',
        explanation: 'Eine Untersuchung führt man durch. Man macht sie nicht.' },
      { number: 5, answer: 'verschreibt', tests: 'ein Medikament verschreiben',
        explanation: 'Nur eine Ärztin verschreibt. Eine Apothekerin empfiehlt.' },
      { number: 6, answer: 'vor', tests: 'Zeitangabe beim Einnehmen',
        explanation: 'vor dem Essen einnehmen sagt, wann die Tablette genommen wird.' },
      { number: 7, answer: 'stellt', tests: 'ein Attest ausstellen',
        explanation: 'Ein Rezept oder ein Attest wird ausgestellt: Sie stellt ihm eines aus.' },
      { number: 8, answer: 'Mittel', tests: 'Wortschatz Apotheke',
        explanation: 'Ein Mittel gegen etwas ist das allgemeine Wort für ein Präparat.' },
      { number: 9, answer: 'verschreibungspflichtig', tests: 'Wortschatz Apotheke',
        explanation: 'Was nicht verschreibungspflichtig ist, gibt es ohne Rezept.' },
      { number: 10, answer: 'Nebenwirkungen', tests: 'Wortschatz Medikamente',
        explanation: 'Nebenwirkungen sind unerwünschte Wirkungen. Das Wort steht im Plural.' },
      { number: 11, answer: 'Beschwerden', tests: 'Beschwerden werden besser',
        explanation: 'Beschwerden ist der Sammelbegriff für leichte Probleme. Auch dieses Wort steht im Plural.' },
      { number: 12, answer: 'Besserung', tests: 'Gute Besserung als feste Formel',
        explanation: 'Gute Besserung ist der feste Abschiedsgruß an Kranke.' },
    ],
  },
  {
    id: 'bank-b1-09',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B1',
    title: 'Wie die Zeit vergeht',
    instruction: 'Welches Wort passt in welche Lücke? Es gibt mehr Wörter als Lücken.',
    minutes: 10,
    focus: 'Wortschatz rund um Zeit, Alltag und das Zeitempfinden.',
    text: `Warum die Zeit mal schnell und mal langsam vergeht

Für Riechen, Tasten, Schmecken, Hören und Sehen haben wir je ein {{1}}.
Für die Zeit fehlt uns eines — und trotzdem {{2}} wir sie ganz deutlich.

Alle Lebewesen verfügen über eine {{3}} Uhr. Sie {{4}} bei jedem Menschen etwas anders
und {{5}} unseren Schlaf-Wach-Rhythmus. Deshalb gibt es unterschiedliche {{6}}:
Frühaufsteher sind morgens {{7}}, Langschläfer können Nachtschichten nur schlecht {{8}}.

Ob die Zeit für uns schnell oder langsam {{9}}, hängt von der Situation ab.
Entscheidend ist, wie viele neue Informationen unser {{10}} in einer bestimmten Zeit verarbeiten muss.

Der {{11}} daraus ist paradox: Wenn wir uns langweilen, erleben wir die Zeit als sehr langsam,
im Rückblick ist sie aber schnell vergangen. Wissenschaftler sprechen deshalb von einem {{12}}.`,
    bank: [
      'Sinnesorgan', 'empfinden', 'innere', 'tickt', 'reguliert', 'Zeittypen',
      'topfit', 'verkraften', 'vergeht', 'Gehirn', 'Effekt', 'Widerspruch',
      'Vorgang', 'hellwach', 'erleben', 'übersichtlich', 'unternehmen', 'Verbindung',
    ],
    gaps: [
      { number: 1, answer: 'Sinnesorgan', tests: 'Wortschatz Wahrnehmung',
        explanation: 'Ein Sinnesorgan ist ein Organ für einen der fünf Sinne. Für die Zeit gibt es keines.' },
      { number: 2, answer: 'empfinden', tests: 'empfinden als wahrnehmen',
        explanation: 'empfinden heißt: innerlich wahrnehmen. Zeit empfinden ist die feste Verbindung.' },
      { number: 3, answer: 'innere', tests: 'die innere Uhr',
        explanation: 'die innere Uhr ist der feste Ausdruck für den biologischen Rhythmus.' },
      { number: 4, answer: 'tickt', tests: 'Die innere Uhr tickt',
        explanation: 'ticken gehört zur Uhr und wird hier bildlich gebraucht.' },
      { number: 5, answer: 'reguliert', tests: 'etwas regulieren',
        explanation: 'regulieren heißt: steuern, in einem bestimmten Rahmen halten.' },
      { number: 6, answer: 'Zeittypen', tests: 'Wortschatz Chronobiologie',
        explanation: 'Ein Zeittyp beschreibt, wann jemand wach und leistungsfähig ist.' },
      { number: 7, answer: 'topfit', tests: 'topfit als umgangssprachliches Adjektiv',
        explanation: 'topfit heißt: sofort voll leistungsfähig.' },
      { number: 8, answer: 'verkraften', tests: 'etwas verkraften',
        explanation: 'verkraften heißt: etwas Schwieriges aushalten.' },
      { number: 9, answer: 'vergeht', tests: 'Die Zeit vergeht',
        explanation: 'vergehen ist das feste Verb für Zeit: Die Zeit vergeht schnell.' },
      { number: 10, answer: 'Gehirn', tests: 'Wortschatz Körper',
        explanation: 'Das Gehirn ist das Organ, mit dem man denkt und Informationen verarbeitet.' },
      { number: 11, answer: 'Effekt', tests: 'Wortschatz Wissenschaft',
        explanation: 'Ein Effekt ist die Wirkung, die sich aus etwas ergibt.' },
      { number: 12, answer: 'Widerspruch', tests: 'Widerspruch als Paradox',
        explanation: 'Ein Widerspruch ist eine Aussage, die sich selbst zu widersprechen scheint.' },
    ],
  },
  {
    id: 'bank-b2-02',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Ein Tag voller Begegnungen',
    instruction: 'Welches Wort passt in welche Lücke? Es bleiben Wörter übrig.',
    minutes: 10,
    focus: 'Kapitel 1: der Wortschatz der alltäglichen Begegnung — plaudern, begegnen, vergehen, sich verstehen.',
    text: `Ich muss morgens ganz früh raus und {{1}} um sieben das Haus.

Im Treppenhaus treffe ich jeden Tag einen Nachbarn, den ich sehr mag. Wir {{2}} ein bisschen über dies und das, und dann muss ich schnell los.

Die Zeit {{3}} so schnell — wie kommt das bloß?

Im Bus sehe ich dieselben Leute, so wie immer ist es auch heute. Ich rede oft mit einer netten Frau über das {{4}}.

So, und jetzt bin ich auch schon da, das Büro ist nun ganz {{5}}.

Ich {{6}} auf dem Weg dahin ganz oft auch meinem Kollegen Tim. Wir reden über die Arbeit, das ist klar — und das macht uns sogar Spaß.

In der {{7}} gehe ich essen und kann den Stress auch mal vergessen. Mit den Kollegen rede ich über viele {{8}}, über die wir oft auch lachen.

Danach auf dem Weg nach Hause mache ich im Café oft eine {{9}}, denn dort sind meine Freunde.

Wir {{10}} uns sehr gut, das ist mir wichtig. Ich treffe viele Leute jeden Tag — und das ist etwas, was ich wirklich mag.`,
    bank: [
      'begegne', 'Mittagspause', 'nah', 'plaudern', 'Sachen', 'vergeht', 'verlasse',
      'verstehen', 'Wetter', 'Pause', 'begrüße', 'weit', 'Termine', 'schweigen',
    ],
    gaps: [
      { number: 1, answer: 'verlasse', tests: 'verlassen + Akkusativ', topicId: 'b1-akkusativverben-sicher',
        explanation: 'verlassen steht mit dem Akkusativ und ohne Präposition: Ich verlasse das Haus.' },
      { number: 2, answer: 'plaudern', tests: 'plaudern — locker miteinander reden', topicId: 'b2-meaning-differences',
        explanation: 'plaudern ist das lockere Reden über Nebensächliches, genau das, was im Treppenhaus passiert.' },
      { number: 3, answer: 'vergeht', tests: 'die Zeit vergeht', topicId: 'b2-meaning-differences',
        explanation: 'Zeit vergeht. verbringen bräuchte ein Objekt: Ich verbringe die Zeit mit …' },
      { number: 4, answer: 'Wetter', tests: 'Smalltalk-Themen', topicId: 'b2-meaning-differences',
        explanation: 'Über das Wetter reden ist der klassische Smalltalk mit Fremden.' },
      { number: 5, answer: 'nah', tests: 'nah als Adjektiv der Entfernung', topicId: 'a1-adjective-predicate',
        explanation: 'nah heißt: nicht mehr weit entfernt. Als Prädikativ steht es ohne Endung.' },
      { number: 6, answer: 'begegne', tests: 'jdm. begegnen + Dativ', topicId: 'a1-dative-verbs',
        explanation: 'begegnen steht mit dem Dativ: Ich begegne meinem Kollegen. Nicht: meinen Kollegen.' },
      { number: 7, answer: 'Mittagspause', tests: 'Tagesablauf im Beruf', topicId: 'b2-meaning-differences',
        explanation: 'Die Mittagspause ist die Pause zum Essen mitten am Arbeitstag.' },
      { number: 8, answer: 'Sachen', tests: 'Sachen als umgangssprachliches Sammelwort', topicId: 'b2-meaning-differences',
        explanation: 'Sachen ist hier ganz allgemein: Dinge, Themen. Termine wären etwas Konkretes und Geplantes.' },
      { number: 9, answer: 'Pause', tests: 'eine Pause machen', topicId: 'a2-woerter-verbinden',
        explanation: 'Eine Pause macht man. Es ist eine feste Verbindung aus Nomen und Verb.' },
      { number: 10, answer: 'verstehen', tests: 'sich (gut) verstehen', topicId: 'a2-reflexive-verbs-core',
        explanation: 'sich verstehen heißt gut miteinander auskommen — reflexiv und meist mit gut oder schlecht.' },
    ],
  },
  {
    id: 'bank-b2-03',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Zwei Projekte für die Gesellschaft',
    instruction: 'Welches Wort passt in welche Lücke? Es bleiben Wörter übrig.',
    minutes: 12,
    focus: 'Kapitel 1, Modul 3: der Wortschatz des gesellschaftlichen Engagements.',
    text: `einsmehr — Das Inklusionshotel

Im Hotel einsmehr arbeiten Menschen mit und ohne {{1}} ganz selbstverständlich zusammen. Für den Verein einsmehr ist mit der Eröffnung ein {{2}} in Erfüllung gegangen.

Ziel des Hotels ist es, Beschäftigungsmöglichkeiten für Menschen zu schaffen, die auf dem normalen Arbeitsmarkt meistens keine {{3}} haben. Menschen mit Behinderung werden oft in speziellen Einrichtungen betreut und arbeiten dort in {{4}}. Jetzt können sie im Hotel einsmehr ihre {{5}} einbringen.

AELIUS — Das Förderwerk für benachteiligte Schüler*innen

Faire {{6}} für alle — das ist das Ziel von Aelius. Der Verein unterstützt Kinder und Jugendliche aus benachteiligten Familien mit Workshops, Beratung und Mentoringprogrammen.

Die Jugendlichen erhalten {{7}} beim Schulabschluss, bei der Finanzierung eines Studiums oder bei {{8}}.

Der Verein bietet alles, um die {{9}} der Jugendlichen zu entfalten und ihnen {{10}} aufzuzeigen.`,
    bank: [
      'Behinderung', 'Traum', 'Chancen', 'Werkstätten', 'Talente', 'Bildungschancen',
      'Hilfe', 'Bewerbungen', 'Potenziale', 'Perspektiven', 'Zusammenhalt',
      'Leidenschaft', 'Engagement', 'Beiträge',
    ],
    gaps: [
      { number: 1, answer: 'Behinderung', tests: 'Menschen mit und ohne Behinderung', topicId: 'b2-wortbildung',
        explanation: 'Die feste Wendung heißt Menschen mit Behinderung — im Singular, ohne Artikel.' },
      { number: 2, answer: 'Traum', tests: 'ein Traum geht in Erfüllung', topicId: 'a2-woerter-verbinden',
        explanation: 'In Erfüllung gehen kann nur ein Traum oder ein Wunsch. Es ist eine feste Verbindung.' },
      { number: 3, answer: 'Chancen', tests: 'eine Chance haben', topicId: 'a2-woerter-verbinden',
        explanation: 'Auf dem Arbeitsmarkt hat man Chancen. Perspektiven zeigt man dagegen jemandem auf.' },
      { number: 4, answer: 'Werkstätten', tests: 'die Werkstatt, die Werkstätten', topicId: 'b1-warum-diese-endungen',
        explanation: 'Werkstätten sind geschützte Arbeitsplätze. Der Plural bekommt einen Umlaut: Werkstatt → Werkstätten.' },
      { number: 5, answer: 'Talente', tests: 'Talente einbringen', topicId: 'a2-woerter-verbinden',
        explanation: 'Einbringen kann man Talente oder Fähigkeiten — das, was man selbst mitbringt.' },
      { number: 6, answer: 'Bildungschancen', tests: 'Komposita: Bildung + Chance', topicId: 'b2-wortbildung',
        explanation: 'Faire Bildungschancen: das Genus kommt vom letzten Teil, also die Chance → die Bildungschancen.' },
      { number: 7, answer: 'Hilfe', tests: 'Hilfe erhalten', topicId: 'a2-woerter-verbinden',
        explanation: 'Hilfe erhält oder bekommt man. Beiträge würden hier nichts bedeuten.' },
      { number: 8, answer: 'Bewerbungen', tests: 'bei etwas unterstützt werden', topicId: 'b2-wortbildung',
        explanation: 'Bei Bewerbungen braucht man Unterstützung — das Nomen zu sich bewerben.' },
      { number: 9, answer: 'Potenziale', tests: 'Potenziale entfalten', topicId: 'a2-woerter-verbinden',
        explanation: 'Entfalten kann man Potenziale — das, was in jemandem schon angelegt ist.' },
      { number: 10, answer: 'Perspektiven', tests: 'jdm. Perspektiven aufzeigen', topicId: 'a2-woerter-verbinden',
        explanation: 'Aufzeigen kann man Perspektiven, also mögliche Wege in die Zukunft.' },
    ],
  },
  {
    id: 'bank-b2-04',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Der erste Tag im neuen Job',
    instruction: 'Welches Wort passt in welche Lücke? Es bleiben Wörter übrig.',
    minutes: 11,
    focus: 'Kapitel 2: der Wortschatz des Berufseinstiegs — vorstellen, begrüßen, einarbeiten, Personalabteilung.',
    text: `Wie war dein erster Tag im neuen Job? Schreib uns, welche {{1}} du gemacht hast!

Also, ich war am ersten Tag total {{2}}. Dann hat mich meine neue Chefin nett {{3}} und mir das ganze Team {{4}}.

Besonders ein Kollege war hilfsbereit und hat mir meinen Arbeitsplatz {{5}} und mir die wichtigsten Sachen erklärt.

Ich war echt erstaunt, wie viel hier schon {{6}} abläuft — bei meiner alten {{7}} war das anders.

Mein erster Arbeitstag war der 2. Januar, und fast niemand war da. Ich musste mich am Empfang {{8}}, dann hat mich jemand aus der {{9}} abgeholt.

Ich habe auch gleich meine Passwörter und meinen Laptop {{10}} und musste mich dann selbst etwas einarbeiten.

Meine Fähigkeiten und {{11}} konnte ich erst in der nächsten Woche zeigen, als alle wieder aus dem {{12}} zurück waren.`,
    bank: [
      'Erfahrungen', 'aufgeregt', 'begrüßt', 'vorgestellt', 'gezeigt', 'digital',
      'Stelle', 'anmelden', 'Personalabteilung', 'erhalten', 'Kenntnisse', 'Urlaub',
      'Bewerbung', 'Vertrag', 'entspannt',
    ],
    gaps: [
      { number: 1, answer: 'Erfahrungen', tests: 'Erfahrungen machen', topicId: 'a2-woerter-verbinden',
        explanation: 'Erfahrungen macht man. Es ist eine feste Nomen-Verb-Verbindung.' },
      { number: 2, answer: 'aufgeregt', tests: 'aufgeregt sein', topicId: 'a1-adjective-predicate',
        explanation: 'Vor einem ersten Arbeitstag ist man aufgeregt, nicht entspannt.' },
      { number: 3, answer: 'begrüßt', tests: 'jdn. begrüßen', topicId: 'b2-meaning-differences',
        explanation: 'begrüßen heißt jemanden empfangen, wenn er ankommt.' },
      { number: 4, answer: 'vorgestellt', tests: 'jdm. jdn. vorstellen', topicId: 'b2-meaning-differences',
        explanation: 'Menschen stellt man einander vor. darstellen hieße: verkörpern.' },
      { number: 5, answer: 'gezeigt', tests: 'jdm. etw. zeigen', topicId: 'a1-dative-verbs',
        explanation: 'zeigen steht mit Dativ der Person und Akkusativ der Sache.' },
      { number: 6, answer: 'digital', tests: 'digital als Adverb', topicId: 'a1-adjective-predicate',
        explanation: 'Hier beschreibt digital, wie etwas abläuft, also ohne Endung.' },
      { number: 7, answer: 'Stelle', tests: 'die alte Stelle', topicId: 'b2-meaning-differences',
        explanation: 'Die Stelle ist der Arbeitsplatz. Eine Bewerbung wäre der Vorgang davor.' },
      { number: 8, answer: 'anmelden', tests: 'sich anmelden', topicId: 'a2-reflexive-verbs-core',
        explanation: 'Am Empfang meldet man sich an. Das Verb ist reflexiv und trennbar.' },
      { number: 9, answer: 'Personalabteilung', tests: 'die Personalabteilung', topicId: 'b2-wortbildung',
        explanation: 'Das Genus kommt vom letzten Teil: die Abteilung.' },
      { number: 10, answer: 'erhalten', tests: 'etw. erhalten', topicId: 'b2-meaning-differences',
        explanation: 'erhalten heißt bekommen. Es ist die formellere Variante.' },
      { number: 11, answer: 'Kenntnisse', tests: 'Kenntnisse zeigen', topicId: 'b1-warum-diese-endungen',
        explanation: 'die Kenntnis, die Kenntnisse — eine der femininen Ausnahmen bei -nis.' },
      { number: 12, answer: 'Urlaub', tests: 'aus dem Urlaub zurück sein', topicId: 'a2-fixed-case-prepositions',
        explanation: 'aus + Dativ: aus dem Urlaub zurück.' },
    ],
  },
  {
    id: 'bank-b2-05',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Politik in Deutschland',
    instruction: 'Welches Wort passt wo? Vier Wörter bleiben übrig.',
    minutes: 10,
    focus: 'Kapitel 3, Modul 2: die Wörter, mit denen über Wahlen und Politik gesprochen wird.',
    text: `In Deutschland findet alle vier Jahre die Bundestagswahl statt. Wählen dürfen alle Personen, die die deutsche {{1}} haben und mindestens 18 Jahre alt sind.

Bei der Wahl hat man zwei {{2}}. Mit der ersten entscheiden die Wählerinnen und Wähler, wer als Abgeordnete oder Abgeordneter in den {{3}} kommen soll. Mit der zweiten wird eine {{4}} gewählt.

Um Sitze im Parlament zu bekommen, muss eine Liste mindestens fünf Prozent erreichen. Wer das beste Ergebnis erzielt, stellt im Normalfall den oder die {{5}}. Diese Person wird anschließend vom Parlament gewählt.

Erreicht niemand über 50 Prozent, kommt es zu einer {{6}}, also zu einem Zusammenschluss mehrerer Parteien. Gemeinsam bilden sie dann die {{7}}.`,
    bank: [
      'Staatsangehörigkeit', 'Stimmen', 'Bundestag', 'Partei', 'Bundeskanzler/in',
      'Koalition', 'Regierung', 'Verfassung', 'Mehrheit', 'Abstimmung', 'Bürgerinitiative',
    ],
    gaps: [
      { number: 1, answer: 'Staatsangehörigkeit', tests: 'Voraussetzung für das Wahlrecht',
        explanation: 'Die deutsche Staatsangehörigkeit ist die Bedingung, um wählen zu dürfen — nicht der Wohnort.' },
      { number: 2, answer: 'Stimmen', tests: 'Erst- und Zweitstimme',
        explanation: 'Jede Person hat bei der Bundestagswahl zwei Stimmen: eine für eine Person, eine für eine Partei.' },
      { number: 3, answer: 'Bundestag', tests: 'das deutsche Parlament',
        explanation: 'Abgeordnete kommen in den Bundestag. Das ist das Parlament auf Bundesebene.' },
      { number: 4, answer: 'Partei', tests: 'Zweitstimme für eine Liste',
        explanation: 'Mit der Zweitstimme wählt man keine Person, sondern eine Partei.' },
      { number: 5, answer: 'Bundeskanzler/in', tests: 'die Regierungsspitze',
        explanation: 'Die stärkste Partei schlägt die Person für dieses Amt vor, gewählt wird sie vom Parlament.' },
      { number: 6, answer: 'Koalition', tests: 'Zusammenschluss mehrerer Parteien',
        explanation: 'Ohne eigene Mehrheit schließen sich Parteien zu einer Koalition zusammen.' },
      { number: 7, answer: 'Regierung', tests: 'was aus der Koalition entsteht',
        explanation: 'Die Koalitionsparteien bilden gemeinsam die Regierung.' },
    ],
  },
  {
    id: 'bank-b2-06',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Wörter für Veränderung',
    instruction: 'Welches Wort passt wo? Vier Wörter bleiben übrig.',
    minutes: 10,
    focus: 'Kapitel 3, Wortschatz: sechs Nomen für Veränderung, die sich sehr ähnlich anhören und doch Verschiedenes meinen.',
    text: `Die technische {{1}} sorgt in allen Bereichen für Veränderung. Durch die Digitalisierung ist in der Arbeitswelt vieles im {{2}}.

Durch den {{3}} zum mobilen Arbeiten ist es möglich, zeitlich und örtlich flexibler zu arbeiten. Für viele Unternehmen war die Pandemie ein {{4}}: Plötzlich war das Arbeiten im Homeoffice für sehr viele Menschen möglich.

Der technische {{5}} sorgt aber auch dafür, dass manche Berufe nicht mehr gefragt sind. Auf der anderen Seite entstehen neue Berufe, die gerade im {{6}} liegen.

Wer die Stelle {{7}} will, sollte sich früh informieren. Manche Menschen müssen sich beruflich völlig {{8}}, andere reduzieren nur ihre Arbeitszeit.`,
    bank: [
      'Entwicklung', 'Umbruch', 'Wandel', 'Wendepunkt', 'Fortschritt', 'Trend',
      'wechseln', 'umstellen', 'Bewegung', 'Richtung', 'tauschen', 'ersetzen',
    ],
    gaps: [
      { number: 1, answer: 'Entwicklung', tests: 'Entwicklung — der lange, laufende Prozess',
        explanation: 'Eine Entwicklung läuft über längere Zeit und hat keine feste Grenze.' },
      { number: 2, answer: 'Umbruch', tests: 'im Umbruch sein',
        explanation: 'Etwas ist im Umbruch, wenn sich vieles gleichzeitig und schnell ändert.' },
      { number: 3, answer: 'Wandel', tests: 'Wandel — die grundsätzliche Veränderung',
        explanation: 'Der Wandel beschreibt, dass etwas grundsätzlich anders wird als vorher.' },
      { number: 4, answer: 'Wendepunkt', tests: 'Wendepunkt — der eine Moment',
        explanation: 'Ein Wendepunkt ist ein einzelner Moment, ab dem es anders weitergeht.' },
      { number: 5, answer: 'Fortschritt', tests: 'Fortschritt — Veränderung nach vorn',
        explanation: 'Fortschritt meint eine Verbesserung, hier in der Technik.' },
      { number: 6, answer: 'Trend', tests: 'im Trend liegen',
        explanation: 'Etwas liegt im Trend, wenn es gerade besonders gefragt ist.' },
      { number: 7, answer: 'wechseln', tests: 'die Stelle wechseln',
        explanation: 'Man wechselt die Stelle. tauschen bräuchte einen Partner, der die eigene Stelle übernimmt.' },
      { number: 8, answer: 'umstellen', tests: 'sich umstellen — sich anpassen',
        explanation: 'Wer sich umstellt, passt sich an etwas Neues an. ersetzen ginge nur mit einem Objekt.' },
    ],
  },
  {
    id: 'bank-b2-07',
    skill: 'sprachbausteine',
    format: 'bank',
    level: 'B2',
    title: 'Wie flexibel ist der Mensch?',
    instruction: 'Welches Wort passt wo? Drei Wörter bleiben übrig. Achten Sie auf die richtige Form.',
    minutes: 12,
    focus: 'Kapitel 3, Modul 4: die Wörter, mit denen man über Umzug, Anpassung und Routine spricht.',
    text: `Nach dem Umzug brauche ich noch etwas Zeit, um mich an die neue Umgebung zu {{1}}. Mein Zimmer ist aber schon toll {{2}}, da werde ich mich sicher bald einleben.

Über den Sportverein habe ich gleich nette Leute kennengelernt und unternehme viel mit ihnen. So {{3}} ich auch hier keine tollen Events.

Das neue Jobangebot habe ich einfach {{4}}. Ich ziehe doch nicht {{5}} in eine andere Stadt!

Natürlich gibt es Routinen in meiner Arbeit, die mich manchmal {{6}}. Aber ich weiß es sehr zu {{7}}, dass ich viele spannende Projekte betreuen darf.

Wo ich nach dem Studium hinziehe, weiß ich noch nicht. Ich bin da eigentlich ziemlich {{8}}. Manche Veränderungen sind ohnehin {{9}} — die Zeit kann man nicht {{10}}.`,
    bank: [
      'gewöhnen', 'eingerichtet', 'vermisse', 'ignoriert', 'freiwillig', 'nerven',
      'schätzen', 'flexibel', 'unausweichlich', 'zurückdrehen', 'verpasse', 'gelassen', 'zunächst',
    ],
    gaps: [
      { number: 1, answer: 'gewöhnen', tests: 'sich an etwas gewöhnen',
        explanation: 'Man gewöhnt sich an eine neue Umgebung. Nach zu steht der Infinitiv.' },
      { number: 2, answer: 'eingerichtet', tests: 'eine Wohnung einrichten, Partizip II',
        explanation: 'Nach ist steht das Partizip II. Ein Zimmer wird eingerichtet, nicht möbliert gebaut.' },
      { number: 3, answer: 'vermisse', tests: 'vermissen gegen verpassen',
        explanation: 'vermissen heißt: etwas fehlt mir. verpassen hieße: ich komme zu spät und bin nicht dabei.' },
      { number: 4, answer: 'ignoriert', tests: 'etwas ignorieren, Partizip II',
        explanation: 'Wer ein Angebot ignoriert, reagiert bewusst nicht darauf.' },
      { number: 5, answer: 'freiwillig', tests: 'freiwillig als Adverb',
        explanation: 'freiwillig heißt: ohne Zwang, aus eigener Entscheidung.' },
      { number: 6, answer: 'nerven', tests: 'jdn. nerven',
        explanation: 'Routinen nerven jemanden, wenn sie auf Dauer stören.' },
      { number: 7, answer: 'schätzen', tests: 'etwas zu schätzen wissen',
        explanation: 'Die feste Wendung lautet: Ich weiß es zu schätzen. Sie drückt Dankbarkeit aus.' },
      { number: 8, answer: 'flexibel', tests: 'flexibel als Adjektiv',
        explanation: 'Wer flexibel ist, legt sich nicht fest. gelassen wäre ruhig, nicht offen.' },
      { number: 9, answer: 'unausweichlich', tests: 'unausweichlich — nicht vermeidbar',
        explanation: 'Was unausweichlich ist, kommt auf jeden Fall. Man kann ihm nicht ausweichen.' },
      { number: 10, answer: 'zurückdrehen', tests: 'die Zeit zurückdrehen',
        explanation: 'Die feste Wendung für „das Vergangene rückgängig machen" lautet: die Zeit zurückdrehen.' },
    ],
  },
];

export const BANK_BY_LEVEL = BANK_TASKS.reduce<Record<string, BankTask[]>>((acc, task) => {
  (acc[task.level] ??= []).push(task);
  return acc;
}, {});
