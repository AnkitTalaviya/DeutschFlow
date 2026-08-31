import type { ClozeTask } from '../../types/training';

/**
 * Sprachbausteine — gapped texts, three options per gap.
 *
 * One task per level, A1 through C2. Each text is an everyday piece of writing
 * a learner at that level would plausibly send or receive: a note, an email, a
 * complaint, a report.
 *
 * Every gap names the grammar point it probes (`tests`) and, where one exists,
 * links to the topic that teaches it (`topicId`). That is what turns a score
 * into a route: miss three gaps on Wechselpräpositionen and the review screen
 * sends you to that lesson rather than just telling you that you were wrong.
 *
 * The distractors are chosen to be wrong for a *reason* — the other case, the
 * other gender, the tense a learner reaches for by habit — so that reading the
 * explanation teaches the distinction instead of confirming a guess.
 */
export const CLOZE_TASKS: ClozeTask[] = [
  {
    id: 'cloze-a1-01',
    skill: 'sprachbausteine',
    level: 'A1',
    title: 'Eine Nachricht an die Nachbarin',
    instruction: 'Lesen Sie die Nachricht. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 8,
    focus: 'Artikel, Personalpronomen und die Verben sein und haben.',
    text: `Liebe Frau Wagner,

ich bin {{1}} neue Nachbarin aus Wohnung 4. Ich heiße Meera und ich {{2}} aus Indien.
Ich wohne seit zwei Wochen {{3}} Hamburg. Die Wohnung ist schön, aber ich kenne hier noch {{4}} Leute.

Am Samstag mache ich {{5}} kleines Fest. Haben Sie {{6}} Zeit? Es beginnt {{7}} 18 Uhr.
Meine Freundin kommt auch. {{8}} heißt Lena und sie ist sehr nett.

Ich koche indisches Essen. Essen Sie gern {{9}}?

Bitte schreiben Sie {{10}} kurz. Meine Nummer ist 0176 44 55 66.

Viele Grüße
Meera`,
    gaps: [
      { number: 1, options: ['die', 'der', 'das'], correctIndex: 0,
        tests: 'Nominativ feminin', topicId: 'a1-articles',
        explanation: '„Nachbarin“ ist feminin, und nach „ich bin“ steht der Nominativ: die neue Nachbarin.' },
      { number: 2, options: ['bin', 'komme', 'habe'], correctIndex: 1,
        tests: 'Verb + Präposition „aus“', topicId: 'a1-prepositions-dative',
        explanation: 'Für die Herkunft sagt man „kommen aus“: Ich komme aus Indien.' },
      { number: 3, options: ['in', 'nach', 'zu'], correctIndex: 0,
        tests: 'Ort vs. Richtung', topicId: 'a1-two-way-prepositions',
        explanation: '„wohnen“ fragt nach dem Ort (wo?), also „in Hamburg“. „nach“ wäre eine Richtung.' },
      { number: 4, options: ['kein', 'keine', 'nicht'], correctIndex: 1,
        tests: 'Negation mit kein-', topicId: 'a1-kein-negation',
        explanation: '„Leute“ ist Plural, also „keine Leute“. „nicht“ verneint kein Nomen mit Artikel.' },
      { number: 5, options: ['ein', 'eine', 'einen'], correctIndex: 0,
        tests: 'Akkusativ neutrum', topicId: 'a1-accusative-case',
        explanation: '„Fest“ ist neutrum, und im Akkusativ bleibt „ein“ unverändert: ein kleines Fest.' },
      { number: 6, options: ['ein', 'einen', 'Ø'], correctIndex: 2,
        tests: 'Nullartikel bei Abstrakta', topicId: 'a1-articles',
        explanation: '„Zeit“ steht hier ohne Artikel: Haben Sie Zeit? Ø bedeutet: kein Wort einsetzen.' },
      { number: 7, options: ['am', 'um', 'im'], correctIndex: 1,
        tests: 'Temporale Präposition bei Uhrzeit', topicId: 'a1-time-clock',
        explanation: 'Bei einer Uhrzeit steht „um“: um 18 Uhr. „am“ nimmt man für Tage, „im“ für Monate.' },
      { number: 8, options: ['Er', 'Sie', 'Es'], correctIndex: 1,
        tests: 'Personalpronomen, Genus', topicId: 'a1-personal-pronouns',
        explanation: 'Die Freundin ist weiblich, also „sie“.' },
      { number: 9, options: ['scharf', 'scharfes', 'scharfe'], correctIndex: 0,
        tests: 'Adjektiv als Adverb', topicId: 'a1-adjective-predicate',
        explanation: 'Ohne Nomen bleibt das Adjektiv unverändert: Essen Sie gern scharf?' },
      { number: 10, options: ['mir', 'mich', 'ich'], correctIndex: 0,
        tests: 'Dativ nach „schreiben“', topicId: 'a1-dative-intro',
        explanation: '„schreiben“ nimmt die Person im Dativ: Schreiben Sie mir.' },
    ],
  },

  {
    id: 'cloze-a1-02',
    skill: 'sprachbausteine',
    level: 'A1',
    title: 'Einkaufen und bezahlen',
    instruction: 'Lesen Sie den Text. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 8,
    focus: 'Artikel im Akkusativ, Verben im Präsens, Zahlen und Preise.',
    text: `Am Samstag gehe ich immer {{1}} Supermarkt. Ich nehme {{2}} Einkaufswagen und
gehe zuerst zum Obst.

Ich kaufe {{3}} Kilo Äpfel und eine Packung Milch. Milch {{4}} 1,19 Euro.
Brot kaufe ich nicht hier, {{5}} beim Bäcker — dort ist es frischer.

An der Kasse frage ich: „{{6}} ich mit Karte bezahlen?" Die Frau sagt: „Ja, gern."
Ich bezahle {{7}} Karte und stecke alles in {{8}} Tasche.

Draußen sehe ich, dass ich die Butter vergessen {{9}}. Also gehe ich noch einmal
zurück. {{10}} nächsten Mal schreibe ich eine Liste.`,
    gaps: [
      { number: 1, options: ['in den', 'in dem', 'in die'], correctIndex: 0,
        tests: 'Wechselpräposition mit Bewegung: Akkusativ',
        topicId: 'a1-two-way-prepositions',
        explanation: 'gehen ist eine Bewegung dorthin, also Akkusativ: in den Supermarkt. Mit Dativ (in dem) wäre man schon drin.' },
      { number: 2, options: ['ein', 'einen', 'eine'], correctIndex: 1,
        tests: 'unbestimmter Artikel im Akkusativ, maskulin',
        topicId: 'a1-accusative-case',
        explanation: 'der Einkaufswagen ist maskulin, im Akkusativ wird ein zu einen: Ich nehme einen Einkaufswagen.' },
      { number: 3, options: ['ein', 'eine', 'einen'], correctIndex: 0,
        tests: 'Genus: das Kilo',
        topicId: 'a1-noun-gender',
        explanation: 'das Kilo ist sächlich und bleibt im Akkusativ ein: ein Kilo Äpfel.' },
      { number: 4, options: ['kostet', 'kosten', 'kostest'], correctIndex: 0,
        tests: 'Verb im Singular',
        topicId: 'a1-present-tense',
        explanation: 'Milch ist Singular, also kostet. Im Plural hieße es: Die Äpfel kosten.' },
      { number: 5, options: ['aber', 'sondern', 'oder'], correctIndex: 1,
        tests: 'sondern nach einer Verneinung',
        topicId: 'a1-und-aber-oder',
        explanation: 'Nach nicht steht sondern, nicht aber: Ich kaufe es nicht hier, sondern beim Bäcker.' },
      { number: 6, options: ['Kann', 'Kanne', 'Könne'], correctIndex: 0,
        tests: 'können in der Ja/Nein-Frage',
        topicId: 'a1-modal-koennen',
        explanation: 'In der Frage steht das Verb ganz vorn und ohne Endung bei ich: Kann ich bezahlen?' },
      { number: 7, options: ['mit', 'bei', 'für'], correctIndex: 0,
        tests: 'mit für das Mittel',
        topicId: 'a1-prepositions-dative',
        explanation: 'Womit bezahle ich? — mit Karte, mit Bargeld. bei nennt einen Ort, für einen Zweck.' },
      { number: 8, options: ['die', 'der', 'das'], correctIndex: 0,
        tests: 'Akkusativ feminin',
        topicId: 'a1-accusative-case',
        explanation: 'die Tasche ist feminin und bleibt im Akkusativ die: in die Tasche.' },
      { number: 9, options: ['habe', 'bin', 'hat'], correctIndex: 0,
        tests: 'Perfekt mit haben, 1. Person',
        topicId: 'a1-perfekt-haben',
        explanation: 'vergessen bildet das Perfekt mit haben: ich habe vergessen. bin steht nur bei Bewegung und einigen anderen Verben.' },
      { number: 10, options: ['Am', 'Um', 'Beim'], correctIndex: 0,
        tests: 'am nächsten Mal — Zeitangabe',
        topicId: 'a1-time-clock',
        explanation: 'Bei Zeitpunkten wie Tagen und Gelegenheiten steht am: am Montag, am nächsten Mal. um gehört zur Uhrzeit.' },
    ],
  },
  {
    id: 'cloze-a1-03',
    skill: 'sprachbausteine',
    level: 'A1',
    title: 'Meine Familie und meine Wohnung',
    instruction: 'Lesen Sie den Text. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 8,
    focus: 'Possessivartikel, Pluralformen, Verbposition und Verneinung.',
    text: `Ich heiße Nora und ich wohne in Bremen. {{1}} Familie ist nicht groß:
ich habe einen Bruder und {{2}} Schwester.

{{3}} Bruder heißt Jan. Er ist zwanzig Jahre alt und {{4}} in Hamburg.
Meine Schwester Lena ist noch klein — sie geht in {{5}} Schule.

Unsere Wohnung hat drei {{6}}. Das Wohnzimmer ist groß, die Küche ist klein.
Einen Balkon haben wir leider {{7}}.

Am Wochenende {{8}} wir oft zusammen. Meine Mutter kocht gern, und ich helfe
{{9}}. Danach spielen wir Karten oder sehen einen Film.

{{10}} ihr auch am Wochenende Zeit für die Familie?`,
    gaps: [
      { number: 1, options: ['Meine', 'Mein', 'Meinen'], correctIndex: 0,
        tests: 'Possessivartikel im Nominativ, feminin',
        topicId: 'a1-possessive-articles',
        explanation: 'die Familie ist feminin, also meine Familie. Mein steht bei maskulin und neutral.' },
      { number: 2, options: ['ein', 'eine', 'einen'], correctIndex: 1,
        tests: 'Akkusativ feminin',
        topicId: 'a1-accusative-case',
        explanation: 'die Schwester ist feminin und bleibt im Akkusativ eine — anders als der Bruder, der zu einen wird.' },
      { number: 3, options: ['Mein', 'Meine', 'Meinen'], correctIndex: 0,
        tests: 'Possessivartikel im Nominativ, maskulin',
        topicId: 'a1-possessive-articles',
        explanation: 'der Bruder ist maskulin und Subjekt des Satzes, also Nominativ: Mein Bruder heißt Jan.' },
      { number: 4, options: ['wohnt', 'wohnen', 'wohne'], correctIndex: 0,
        tests: 'Verbendung in der 3. Person',
        topicId: 'a1-present-tense',
        explanation: 'Er ist 3. Person Singular, also wohnt. Die Endung -t gehört zu er, sie und es.' },
      { number: 5, options: ['die', 'der', 'dem'], correctIndex: 0,
        tests: 'in die Schule gehen',
        topicId: 'a1-two-way-prepositions',
        explanation: 'gehen ist eine Bewegung dorthin, also Akkusativ: in die Schule. Wo jemand ist, stünde im Dativ: in der Schule.' },
      { number: 6, options: ['Zimmer', 'Zimmern', 'Zimmers'], correctIndex: 0,
        tests: 'Plural: das Zimmer bleibt gleich',
        topicId: 'a1-noun-plural',
        explanation: 'Nomen auf -er ändern sich im Plural oft nicht: ein Zimmer, drei Zimmer.' },
      { number: 7, options: ['nicht', 'kein', 'keinen'], correctIndex: 0,
        tests: 'nicht bei einem schon genannten Objekt',
        topicId: 'a1-nicht-negation',
        explanation: 'Einen Balkon steht schon am Satzanfang, verneint wird das Verb: haben wir leider nicht. keinen bräuchte man ohne das vorangestellte Objekt: Wir haben keinen Balkon.' },
      { number: 8, options: ['kochen', 'kocht', 'koche'], correctIndex: 0,
        tests: 'Verb in der 1. Person Plural',
        topicId: 'a1-present-tense',
        explanation: 'wir verlangt die Endung -en: wir kochen. Das Verb steht an zweiter Stelle, weil der Satz mit Am Wochenende beginnt.' },
      { number: 9, options: ['ihr', 'sie', 'ihre'], correctIndex: 0,
        tests: 'helfen + Dativ',
        topicId: 'a1-dative-intro',
        explanation: 'helfen steht mit Dativ: Ich helfe ihr. Mit Akkusativ (sie) stünden andere Verben, etwa fragen.' },
      { number: 10, options: ['Habt', 'Habe', 'Hat'], correctIndex: 0,
        tests: 'haben in der 2. Person Plural',
        topicId: 'a1-haben',
        explanation: 'ihr habt — in der Frage steht das Verb vorn: Habt ihr Zeit?' },
    ],
  },
  {
    id: 'cloze-a2-01',
    skill: 'sprachbausteine',
    level: 'A2',
    title: 'Eine E-Mail an den Sprachkurs',
    instruction: 'Lesen Sie die E-Mail. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 10,
    focus: 'Perfekt, Modalverben, Wechselpräpositionen und Konnektoren.',
    text: `Sehr geehrte Frau Bauer,

ich {{1}} mich für den Deutschkurs im Herbst anmelden. Letztes Jahr {{2}} ich schon den A1-Kurs
bei Ihnen gemacht und er hat mir sehr gut {{3}}.

Ich arbeite von Montag {{4}} Freitag bis 16 Uhr. Deshalb {{5}} ich nur am Abend kommen.
Gibt es einen Kurs, {{6}} um 18 Uhr beginnt?

Meine Unterlagen habe ich schon {{7}} den Umschlag gelegt. Ich schicke sie morgen ab,
{{8}} ich noch eine Kopie vom Ausweis brauche.

Können Sie mir bitte sagen, {{9}} der Kurs kostet? Und wie viele Teilnehmer sind {{10}} einer Gruppe?

Vielen Dank im Voraus.

Mit freundlichen Grüßen
Tomas Nowak`,
    gaps: [
      { number: 1, options: ['will', 'möchte', 'muss'], correctIndex: 1,
        tests: 'Modalverben: höflicher Wunsch', topicId: 'a2-polite-requests-invitations-excuses',
        explanation: '„möchte“ ist die höfliche Form für einen Wunsch. „will“ klingt in einer formellen Mail zu direkt.' },
      { number: 2, options: ['habe', 'bin', 'war'], correctIndex: 0,
        tests: 'Perfekt mit haben', topicId: 'a2-perfekt-haben-vs-sein',
        explanation: '„machen“ bildet das Perfekt mit „haben“: Ich habe den Kurs gemacht.' },
      { number: 3, options: ['gefallen', 'gefällt', 'gefiel'], correctIndex: 0,
        tests: 'Partizip II im Perfekt', topicId: 'a2-regular-participles',
        explanation: 'Nach „hat mir sehr gut“ braucht man das Partizip II: gefallen.' },
      { number: 4, options: ['zu', 'bis', 'nach'], correctIndex: 1,
        tests: 'Zeitspanne mit von … bis', topicId: 'a2-daily-life-prepositional-phrases',
        explanation: 'Die feste Verbindung heißt „von … bis“: von Montag bis Freitag.' },
      { number: 5, options: ['kann', 'darf', 'soll'], correctIndex: 0,
        tests: 'Modalverben: Möglichkeit', topicId: 'a2-modal-verbs-deeper',
        explanation: 'Es geht um die Möglichkeit, nicht um Erlaubnis: Ich kann nur am Abend kommen.' },
      { number: 6, options: ['der', 'den', 'dem'], correctIndex: 0,
        tests: 'Relativpronomen im Nominativ', topicId: 'b1-relative-pronouns-overview',
        explanation: 'Im Relativsatz ist „Kurs“ das Subjekt (der Kurs beginnt), also Nominativ maskulin: der.' },
      { number: 7, options: ['in', 'im', 'an'], correctIndex: 0,
        tests: 'Wechselpräposition mit Akkusativ', topicId: 'a2-two-way-prepositions-depth',
        explanation: '„legen“ ist eine Bewegung (wohin?), also Akkusativ: in den Umschlag. „im“ wäre der Ort.' },
      { number: 8, options: ['weil', 'denn', 'obwohl'], correctIndex: 0,
        tests: 'Kausalsatz mit weil', topicId: 'a2-subordinate-clauses',
        explanation: 'Der Grund steht im Nebensatz mit dem Verb am Ende: …, weil ich eine Kopie brauche.' },
      { number: 9, options: ['was', 'wie viel', 'wie'], correctIndex: 1,
        tests: 'Indirekte Frage nach dem Preis', topicId: 'a2-indirect-questions',
        explanation: 'Nach dem Preis fragt man mit „wie viel“: …, wie viel der Kurs kostet.' },
      { number: 10, options: ['in', 'im', 'an'], correctIndex: 0,
        tests: 'Wechselpräposition mit Dativ', topicId: 'a2-two-way-prepositions-depth',
        explanation: 'Hier ist es ein Ort (wo?), und „Gruppe“ ist feminin: in einer Gruppe.' },
    ],
  },

  {
    id: 'cloze-a2-04',
    skill: 'sprachbausteine',
    level: 'A2',
    title: 'er, ihn oder ihm?',
    instruction: 'Lesen Sie die E-Mail. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 9,
    focus: 'Nominativ, Akkusativ und Dativ der Personalpronomen im selben Text unterscheiden.',
    text: `Sehr geehrte Frau Klein,

vielen Dank für Ihre E-Mail. Ich habe {{1}} gestern Abend gelesen.

Mein Kollege Herr Yilmaz hat mir gesagt, dass {{2}} am Montag eigentlich frei hat.
Ich habe {{3}} trotzdem gefragt, ob er kurz Zeit hat. {{4}} hat sofort Ja gesagt.
Der Termin um zehn Uhr passt {{5}} gut.

Meine Chefin ist auch dabei. Ich habe {{6}} heute Morgen informiert, und {{7}}
findet die Idee sehr gut.

Können {{8}} uns also am Montag um zehn Uhr treffen? Passt {{9}} das auch?
Bitte sagen Sie {{10}} kurz Bescheid.

Mit freundlichen Grüßen
Daniel Berg`,
    gaps: [
      { number: 1, options: ['sie', 'ihn', 'ihr'], correctIndex: 0,
        tests: 'Akkusativ, feminines Nomen', topicId: 'a2-object-pronouns-review',
        explanation: 'Gemeint ist die E-Mail — feminin. Im Akkusativ heißt es sie.' },
      { number: 2, options: ['er', 'ihn', 'ihm'], correctIndex: 0,
        tests: 'Nominativ als Subjekt im Nebensatz', topicId: 'a1-personal-pronouns',
        explanation: 'Im dass-Satz ist Herr Yilmaz das Subjekt, also Nominativ: dass er frei hat.' },
      { number: 3, options: ['er', 'ihn', 'ihm'], correctIndex: 1,
        tests: 'fragen + Akkusativ', topicId: 'a2-accusative-vs-dative-verbs',
        explanation: 'fragen verlangt die Person im Akkusativ: Ich habe ihn gefragt. Bei antworten wäre es ihm.' },
      { number: 4, options: ['Er', 'Ihn', 'Ihm'], correctIndex: 0,
        tests: 'Nominativ am Satzanfang', topicId: 'a1-personal-pronouns',
        explanation: 'Er ist das Subjekt des Satzes und steht auf Position 1.' },
      { number: 5, options: ['er', 'ihn', 'ihm'], correctIndex: 2,
        tests: 'passen + Dativ', topicId: 'a2-dative-verbs',
        explanation: 'passen gehört zu den Dativverben: Der Termin passt ihm.' },
      { number: 6, options: ['sie', 'ihr', 'ihnen'], correctIndex: 0,
        tests: 'informieren + Akkusativ', topicId: 'a2-accusative-vs-dative-verbs',
        explanation: 'jemanden informieren verlangt den Akkusativ. Bei sie (Singular) sieht man den Unterschied nicht — aber ihr wäre Dativ.' },
      { number: 7, options: ['sie', 'ihr', 'ihnen'], correctIndex: 0,
        tests: 'Nominativ als Subjekt', topicId: 'a1-personal-pronouns',
        explanation: 'Die Chefin ist hier das Subjekt von findet, also Nominativ: sie findet.' },
      { number: 8, options: ['wir', 'uns', 'Sie'], correctIndex: 0,
        tests: 'Subjekt in der Ja/Nein-Frage', topicId: 'a1-personal-pronouns',
        explanation: 'Das Subjekt ist wir; uns steht schon als Reflexivpronomen im Satz.' },
      { number: 9, options: ['Sie', 'Ihnen', 'sie'], correctIndex: 1,
        tests: 'passen + Dativ in der Höflichkeitsform', topicId: 'a2-object-pronouns-review',
        explanation: 'passen verlangt Dativ, und der höfliche Dativ heißt Ihnen — großgeschrieben.' },
      { number: 10, options: ['mich', 'mir', 'ich'], correctIndex: 1,
        tests: 'Bescheid sagen + Dativ', topicId: 'a2-object-pronouns-review',
        explanation: 'jemandem Bescheid sagen verlangt den Dativ: Sagen Sie mir Bescheid.' },
    ],
  },

  {
    id: 'cloze-b1-01',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Ein Brief über die Zeit',
    instruction: 'Lesen Sie den Brief. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 10,
    focus: 'Possessivartikel, Konnektoren, Verben mit Präposition und Wortstellung.',
    text: `Liebe Karin,

danke für {{1}} Brief. Ich habe mich sehr gefreut! Schön, {{2}} es dir in Mannheim gefällt
und du jetzt weniger Stress hast.

Ich habe letzte Woche einen Artikel in {{3}} Zeitung gelesen und musste an dich denken.
Stell {{4}} vor, du bekommst jeden Tag morgens von einem fremden Menschen 86 400 Euro.

Es gibt nur ein Problem: Wenn du das Geld nicht ausgibst, ist es {{5}} Mitternacht weg.
Was soll man am besten mit {{6}} Geld machen? Endlich ein neues Auto kaufen?

Aber eigentlich {{7}} es in dem Artikel um {{8}} Zeit: Wusstest du, dass jeder Tag
86 400 Sekunden hat? Man sollte diese Sekunden für das eigene Glück, für die {{9}} Familie
und das eigene Leben nutzen.

So, genug geredet. Ich {{10}} jetzt Schluss machen.

Viele liebe Grüße
Sonja`,
    gaps: [
      { number: 1, options: ['dein', 'deine', 'deinen'], correctIndex: 2,
        tests: 'Possessivartikel im Akkusativ', topicId: 'a2-possessives-cases',
        explanation: '„danke für“ verlangt den Akkusativ, und „Brief“ ist maskulin: für deinen Brief.' },
      { number: 2, options: ['weil', 'dass', 'und'], correctIndex: 1,
        tests: 'dass-Satz nach einem Ausdruck', topicId: 'b1-reported-speech-dass',
        explanation: 'Nach „Schön, …“ folgt ein dass-Satz mit dem Verb am Ende: Schön, dass es dir gefällt.' },
      { number: 3, options: ['die', 'das', 'der'], correctIndex: 2,
        tests: 'Dativ feminin nach „in“', topicId: 'a2-two-way-prepositions-depth',
        explanation: '„in“ mit Ort verlangt den Dativ, und „Zeitung“ ist feminin: in der Zeitung.' },
      { number: 4, options: ['sich', 'mich', 'dir'], correctIndex: 2,
        tests: 'Reflexivpronomen im Dativ', topicId: 'a2-reflexive-pronouns-cases',
        explanation: '„sich etwas vorstellen“ steht im Dativ, weil ein Akkusativobjekt folgt: Stell dir vor.' },
      { number: 5, options: ['im', 'am', 'um'], correctIndex: 2,
        tests: 'Temporale Präposition', topicId: 'a2-daily-life-prepositional-phrases',
        explanation: 'Bei einem Zeitpunkt steht „um“: um Mitternacht.' },
      { number: 6, options: ['dem', 'der', 'das'], correctIndex: 0,
        tests: 'Dativ neutrum nach „mit“', topicId: 'a2-dative-prepositions',
        explanation: '„mit“ verlangt immer den Dativ, und „Geld“ ist neutrum: mit dem Geld.' },
      { number: 7, options: ['geht', 'ging', 'gegangen'], correctIndex: 0,
        tests: 'Feste Wendung „es geht um“', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Die Wendung heißt „es geht um“ und steht hier im Präsens: eigentlich geht es um …' },
      { number: 8, options: ['die', 'der', 'das'], correctIndex: 0,
        tests: 'Akkusativ nach „um“', topicId: 'a2-accusative-prepositions',
        explanation: '„um“ verlangt den Akkusativ, und „Zeit“ ist feminin: um die Zeit.' },
      { number: 9, options: ['eigener', 'eigenen', 'eigene'], correctIndex: 2,
        tests: 'Adjektivendung nach bestimmtem Artikel', topicId: 'b1-adjective-endings-all-patterns',
        explanation: 'Nach „die“ im Akkusativ feminin endet das Adjektiv auf -e: die eigene Familie.' },
      { number: 10, options: ['muss', 'müssen', 'musst'], correctIndex: 0,
        tests: 'Konjugation des Modalverbs', topicId: 'a2-modal-verbs-deeper',
        explanation: 'Das Subjekt ist „ich“, also „muss“: Ich muss jetzt Schluss machen.' },
    ],
  },

  {
    id: 'cloze-b1-09',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Welche Präposition gehört zum Verb?',
    instruction: 'Lesen Sie die Nachricht. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 10,
    focus: 'Die Präposition wird vom Verb bestimmt — nicht von der Bedeutung und nicht vom Englischen.',
    text: `Hallo Tobias,

ich ärgere mich gerade ziemlich {{1}} unseren Vermieter.

Seit drei Wochen warte ich {{2}} eine Antwort auf meine Mail. Ich habe mich
inzwischen zweimal {{3}} ihm beschwert, aber er reagiert einfach nicht {{4}}
meine Nachrichten.

Gestern habe ich mich {{5}} der Hausverwaltung nach dem Termin erkundigt.
Die Frau dort meinte, das hängt {{6}} der Handwerkerfirma ab.

Ich habe ehrlich gesagt keine Lust mehr, mich {{7}} diese Sache zu kümmern.
Aber ich bestehe {{8}} einer schriftlichen Antwort.

Was hältst du {{9}} der Idee, einen Anwalt zu fragen? Ich denke schon länger
{{10}} diese Möglichkeit.

Viele Grüße
Nina`,
    gaps: [
      { number: 1, options: ['über', 'auf', 'an'], correctIndex: 0,
        tests: 'sich ärgern über + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich ärgern über — und über nimmt in festen Verbindungen immer den Akkusativ.' },
      { number: 2, options: ['für', 'auf', 'nach'], correctIndex: 1,
        tests: 'warten auf + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Im Englischen heißt es wait for, im Deutschen aber warten auf. Die Übersetzung hilft hier nicht.' },
      { number: 3, options: ['bei', 'über', 'mit'], correctIndex: 0,
        tests: 'sich beschweren bei + Dativ (Person)', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'Über eine Sache beschwert man sich, bei einer Person. Hier ist ihm die Person.' },
      { number: 4, options: ['an', 'auf', 'über'], correctIndex: 1,
        tests: 'reagieren auf + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'reagieren auf — meine Nachrichten steht im Akkusativ Plural.' },
      { number: 5, options: ['bei', 'nach', 'von'], correctIndex: 0,
        tests: 'sich erkundigen bei + Dativ (Stelle)', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'nach steht schon im Satz (nach dem Termin). Die Stelle, bei der man fragt, bekommt bei.' },
      { number: 6, options: ['auf', 'von', 'an'], correctIndex: 1,
        tests: 'abhängen von + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'abhängen von, immer mit Dativ: von der Handwerkerfirma.' },
      { number: 7, options: ['für', 'über', 'um'], correctIndex: 2,
        tests: 'sich kümmern um + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich kümmern um — diese Sache steht im Akkusativ.' },
      { number: 8, options: ['auf', 'an', 'für'], correctIndex: 0,
        tests: 'bestehen auf + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'bestehen auf ist die Ausnahme in der auf-Gruppe: es verlangt den Dativ, nicht den Akkusativ — einer schriftlichen Antwort.' },
      { number: 9, options: ['für', 'von', 'über'], correctIndex: 1,
        tests: 'halten von + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'halten von fragt nach der Meinung. halten für hieße: etwas für etwas anderes halten.' },
      { number: 10, options: ['über', 'an', 'auf'], correctIndex: 1,
        tests: 'denken an + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'denken an. Mit über bräuchte man nachdenken — und das steht hier nicht im Satz.' },
    ],
  },

  {
    id: 'cloze-b2-01',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Eine Beschwerde an den Vermieter',
    instruction: 'Lesen Sie das Schreiben. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 12,
    focus: 'Passiv, Konjunktiv II, Genitivpräpositionen und Nominalstil.',
    text: `Sehr geehrter Herr Kessler,

{{1}} meiner Wohnung in der Lindenstraße möchte ich Sie auf ein Problem hinweisen.

Die Heizung funktioniert seit dem 3. Oktober nicht mehr. Sie {{2}} bereits zweimal repariert,
allerdings ohne dauerhaften Erfolg. {{3}} der niedrigen Temperaturen ist die Wohnung
inzwischen kaum noch nutzbar.

Ich {{4}} Ihnen dankbar, wenn Sie sich kurzfristig darum kümmern könnten.
Sollte die Heizung bis zum 20. Oktober nicht instand gesetzt {{5}}, sehe ich mich gezwungen,
die Miete zu kürzen.

Außerdem weise ich darauf {{6}}, dass die Beleuchtung im Treppenhaus defekt ist.
Darüber hatte ich Sie bereits im September {{7}}.

Ich gehe davon aus, {{8}} sich beide Punkte rasch klären lassen.
Für Rückfragen stehe ich Ihnen {{9}} Verfügung.

{{10}} freundlichen Grüßen
Anna Lindqvist`,
    gaps: [
      { number: 1, options: ['Bezüglich', 'Wegen', 'Trotz'], correctIndex: 0,
        tests: 'Genitivpräposition, Thema nennen', topicId: 'b2-prepositions-advanced',
        explanation: '„bezüglich“ nennt das Thema und steht mit dem Genitiv: bezüglich meiner Wohnung.' },
      { number: 2, options: ['wurde', 'wurden', 'ist'], correctIndex: 0,
        tests: 'Passiv Präteritum, Numerus', topicId: 'b2-passive-advanced',
        explanation: 'Das Subjekt „Sie“ meint die Heizung, also Singular: Sie wurde repariert.' },
      { number: 3, options: ['Trotz', 'Aufgrund', 'Während'], correctIndex: 1,
        tests: 'Kausale Genitivpräposition', topicId: 'b2-prepositions-advanced',
        explanation: '„aufgrund“ nennt den Grund und steht mit dem Genitiv: aufgrund der Temperaturen.' },
      { number: 4, options: ['wäre', 'werde', 'bin'], correctIndex: 0,
        tests: 'Konjunktiv II für Höflichkeit', topicId: 'b1-konjunktiv-ii-polite',
        explanation: 'Die höfliche Bitte steht im Konjunktiv II: Ich wäre Ihnen dankbar, wenn …' },
      { number: 5, options: ['werden', 'sein', 'worden'], correctIndex: 0,
        tests: 'Passiv mit Modalverb im Nebensatz', topicId: 'b1-passive-with-modals',
        explanation: 'Passiv Perfekt im konditionalen Nebensatz: Sollte die Heizung nicht instand gesetzt werden …' },
      { number: 6, options: ['hin', 'an', 'auf'], correctIndex: 0,
        tests: 'Trennbares Verb „hinweisen auf“', topicId: 'b2-verb-patterns-advanced',
        explanation: 'Das Verb ist „hinweisen auf“; die Vorsilbe steht am Satzende: Ich weise darauf hin, dass …' },
      { number: 7, options: ['informiert', 'informieren', 'zu informieren'], correctIndex: 0,
        tests: 'Plusquamperfekt, Partizip II', topicId: 'b1-plusquamperfekt-intro',
        explanation: 'Nach „hatte ich Sie“ steht das Partizip II: hatte ich Sie informiert.' },
      { number: 8, options: ['dass', 'ob', 'wenn'], correctIndex: 0,
        tests: 'dass-Satz nach „davon ausgehen“', topicId: 'b2-verb-patterns-advanced',
        explanation: '„davon ausgehen“ verlangt einen dass-Satz: Ich gehe davon aus, dass …' },
      { number: 9, options: ['zur', 'zu', 'für'], correctIndex: 0,
        tests: 'Feste Wendung', topicId: 'b2-formal-german',
        explanation: 'Die feste Wendung lautet „zur Verfügung stehen“.' },
      { number: 10, options: ['Mit', 'Aus', 'In'], correctIndex: 0,
        tests: 'Grußformel', topicId: 'b2-formal-german',
        explanation: 'Die Standardformel ist „Mit freundlichen Grüßen“ — Dativ Plural.' },
    ],
  },

  {
    id: 'cloze-c1-01',
    skill: 'sprachbausteine',
    level: 'C1',
    title: 'Ein Kommentar über das Homeoffice',
    instruction: 'Lesen Sie den Text. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 12,
    focus: 'Nominalstil, Partizipialkonstruktionen, Konnektoren und feste Verbindungen.',
    text: `Seit der Pandemie hat sich die Arbeitswelt grundlegend verändert. Was zunächst als Notlösung
galt, ist {{1}} zur Selbstverständlichkeit geworden.

{{2}} der offensichtlichen Vorteile — kürzere Wege, flexiblere Zeiten — mehren sich kritische Stimmen.
Die im Homeoffice {{3}} Beschäftigten berichten häufiger über das Gefühl, nie wirklich Feierabend zu haben.

Hinzu {{4}}, dass informeller Austausch fast vollständig entfällt. Gerade dieser Austausch ist es,
{{5}} Innovation überhaupt erst ermöglicht.

Unternehmen stehen daher {{6}} der Aufgabe, beide Welten zu verbinden.
Ein Modell, das sich {{7}} bewährt hat, ist die feste Präsenzzeit an zwei Tagen pro Woche.

{{8}} allem aber kommt es auf Vertrauen an. Wer seine Mitarbeitenden kontrolliert,
{{9}} das Gegenteil dessen, was er erreichen will.

Ob sich diese Entwicklung als dauerhaft {{10}}, wird sich erst in einigen Jahren zeigen.`,
    gaps: [
      { number: 1, options: ['inzwischen', 'demnächst', 'seinerzeit'], correctIndex: 0,
        tests: 'Temporaladverb: Zeit bis jetzt', topicId: 'c1-meaning-differences',
        explanation: '„inzwischen“ meint die Zeit bis jetzt. „demnächst“ zeigt in die Zukunft, „seinerzeit“ in die Vergangenheit.' },
      { number: 2, options: ['Trotz', 'Wegen', 'Statt'], correctIndex: 0,
        tests: 'Konzessive Genitivpräposition', topicId: 'c1-advanced-prepositions',
        explanation: '„trotz“ zeigt den Gegensatz: Trotz der Vorteile mehren sich kritische Stimmen.' },
      { number: 3, options: ['arbeitenden', 'gearbeiteten', 'arbeiten'], correctIndex: 0,
        tests: 'Partizip I als Attribut', topicId: 'c1-participle-constructions',
        explanation: 'Partizip I beschreibt eine laufende Handlung und bekommt vor dem Nomen eine Endung: die arbeitenden Beschäftigten.' },
      { number: 4, options: ['kommt', 'kommen', 'käme'], correctIndex: 0,
        tests: 'Feste Wendung „hinzu kommt, dass“', topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'Die Wendung ist unpersönlich und steht im Singular: Hinzu kommt, dass …' },
      { number: 5, options: ['der', 'das', 'was'], correctIndex: 0,
        tests: 'Relativpronomen im Hervorhebungssatz', topicId: 'c1-advanced-relative-clauses',
        explanation: 'Bezug ist „dieser Austausch“, maskulin Nominativ: Gerade dieser Austausch ist es, der … ermöglicht.' },
      { number: 6, options: ['vor', 'für', 'an'], correctIndex: 0,
        tests: 'Feste Verbindung „vor einer Aufgabe stehen“', topicId: 'c1-verb-noun-collocations',
        explanation: 'Die feste Verbindung lautet „vor einer Aufgabe stehen“ — Dativ.' },
      { number: 7, options: ['bewährt', 'bewahrt', 'bewiesen'], correctIndex: 0,
        tests: 'Reflexives Verb „sich bewähren“', topicId: 'c1-meaning-differences',
        explanation: '„sich bewähren“ heißt: sich als gut erweisen. „bewahren“ heißt aufheben — ein anderer Stamm.' },
      { number: 8, options: ['Vor', 'Über', 'Nach'], correctIndex: 0,
        tests: 'Feste Wendung „vor allem“', topicId: 'c1-advanced-connectors-cohesion',
        explanation: 'Die feste Wendung heißt „vor allem“ und betont den wichtigsten Punkt.' },
      { number: 9, options: ['bewirkt', 'bewirken', 'bewirkte'], correctIndex: 0,
        tests: 'Kongruenz nach „wer“-Satz', topicId: 'c1-advanced-subordinate-clauses',
        explanation: 'Nach einem „Wer …“-Satz steht das Verb im Singular Präsens: Wer kontrolliert, bewirkt das Gegenteil.' },
      { number: 10, options: ['erweist', 'erweisen', 'erwiesen'], correctIndex: 0,
        tests: 'Reflexives Verb im Nebensatz', topicId: 'c1-sentence-architecture',
        explanation: '„sich erweisen als“ — im Nebensatz steht das konjugierte Verb am Ende: ob sich … als dauerhaft erweist.' },
    ],
  },

  {
    id: 'cloze-c2-01',
    skill: 'sprachbausteine',
    level: 'C2',
    title: 'Ein Essay über Erinnerung',
    instruction: 'Lesen Sie den Text. Welches Wort (a, b oder c) passt in die Lücken 1 bis 10?',
    minutes: 15,
    focus: 'Gehobener Stil, Konjunktiv, Nominalisierung und idiomatische Präzision.',
    text: `Erinnerung ist kein Archiv. Sie ist, {{1}} man annehmen möchte, keine getreue Aufzeichnung
des Geschehenen, sondern eine fortwährende Rekonstruktion.

Jedes Mal, wenn wir uns an ein Ereignis erinnern, schreiben wir es {{2}} um.
Was dabei verloren geht, fällt kaum {{3}} — was hinzukommt, umso weniger.

{{4}} dieser Unzuverlässigkeit hält die Gesellschaft an der Zeugenaussage fest.
Man {{5}} sich, wie ein Rechtssystem aussähe, das dieser Erkenntnis konsequent Rechnung trüge.

Nicht {{6}} ungefähr sprechen Historiker von Quellenkritik. Ihnen ist seit Langem bewusst,
{{7}} sehr Erinnerung von Interessen geformt wird.

Wer die Vergangenheit verstehen will, {{8}} daher gut daran, den Erzählungen zu misstrauen,
die am glattesten klingen.

Das {{9}} nicht, dass Erinnerung wertlos wäre. Sie ist nur etwas anderes,
{{10}} wir gemeinhin glauben: nicht Beweis, sondern Deutung.`,
    gaps: [
      { number: 1, options: ['anders als', 'sowie', 'indem'], correctIndex: 0,
        tests: 'Vergleichender Konnektor', topicId: 'c2-connector-nuance',
        explanation: '„anders als man annehmen möchte“ stellt die Erwartung dem Befund gegenüber.' },
      { number: 2, options: ['zugleich', 'ohnehin', 'insofern'], correctIndex: 0,
        tests: 'Adverb der Gleichzeitigkeit', topicId: 'c2-connector-nuance',
        explanation: '„zugleich“ betont, dass Erinnern und Umschreiben derselbe Vorgang sind.' },
      { number: 3, options: ['auf', 'an', 'ein'], correctIndex: 0,
        tests: 'Trennbares Verb „auffallen“', topicId: 'c2-meaning-differences',
        explanation: '„auffallen“ heißt bemerkt werden; die Vorsilbe steht am Ende: fällt kaum auf.' },
      { number: 4, options: ['Ungeachtet', 'Anstelle', 'Zugunsten'], correctIndex: 0,
        tests: 'Konzessive Genitivpräposition, gehoben', topicId: 'c2-register-control',
        explanation: '„ungeachtet“ heißt „trotz“ im gehobenen Register und steht mit dem Genitiv.' },
      { number: 5, options: ['fragt', 'frage', 'fragte'], correctIndex: 0,
        tests: 'Unpersönliches „man“ im Präsens', topicId: 'c2-passive-style-alternatives',
        explanation: 'Subjekt ist „man“, also 3. Person Singular: Man fragt sich, wie …' },
      { number: 6, options: ['von', 'aus', 'bei'], correctIndex: 0,
        tests: 'Idiom „nicht von ungefähr“', topicId: 'c2-idiomatic-collocations',
        explanation: 'Die feste Wendung lautet „nicht von ungefähr“ — nicht zufällig.' },
      { number: 7, options: ['wie', 'dass', 'ob'], correctIndex: 0,
        tests: 'Indirekte Frage mit Gradangabe', topicId: 'c2-native-sentence-architecture',
        explanation: 'Vor „sehr“ steht „wie“: bewusst, wie sehr Erinnerung geformt wird.' },
      { number: 8, options: ['tut', 'macht', 'ist'], correctIndex: 0,
        tests: 'Idiom „gut daran tun“', topicId: 'c2-idiomatic-collocations',
        explanation: 'Die Wendung lautet „gut daran tun, etwas zu tun“ — sich klug verhalten.' },
      { number: 9, options: ['heißt', 'bedeutet', 'sagt'], correctIndex: 0,
        tests: 'Verb der Bedeutung im Satzrahmen', topicId: 'c2-word-order-emphasis',
        explanation: '„Das heißt nicht, dass …“ ist die idiomatische Einleitung für eine Einschränkung.' },
      { number: 10, options: ['als', 'wie', 'denn'], correctIndex: 0,
        tests: 'Vergleichspartikel nach „anderes“', topicId: 'c2-connector-nuance',
        explanation: 'Nach „etwas anderes“ steht „als“, weil ein Unterschied ausgedrückt wird.' },
    ],
  },

  // ── B1 · Konsum & Teilen ───────────────────────────────────────────────────
  //
  // A second B1 task, themed on the sharing/consumption chapter so the two
  // grammar focuses of that chapter — the passive and the temporal
  // prepositions — get probed in one continuous text rather than in isolation.
  {
    id: 'cloze-b1-02',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Der Umsonstschrank im Hof',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'Passiv und temporale Präpositionen im Zusammenhang: Wer etwas tut, bleibt oft ungenannt — wichtig ist, was gemacht wird und wann.',
    text: `Liebe Nachbarinnen und Nachbarn,

{{1}} zwei Jahren steht bei uns im Hof ein Umsonstschrank. Die Idee dazu {{2}}
damals bei einem Hoffest entwickelt. Wer etwas nicht mehr braucht, stellt es
hinein; wer etwas gebrauchen kann, nimmt es mit. Bezahlt {{3}} nichts.

Der Schrank {{4}} von allen Bewohnerinnen und Bewohnern genutzt, und das
funktioniert erstaunlich gut. {{5}} den ersten Wochen hatten wir Sorge, dass
Müll darin landet — passiert ist das fast nie.

Ein paar Regeln haben sich bewährt. Kaputte Elektrogeräte {{6}} nicht abgelegt
werden, dafür gibt es das Repair-Café. Lebensmittel bitte nur, wenn sie
{{7}} einer Woche haltbar sind. Und alles, was {{8}} vier Wochen niemand
mitgenommen hat, wird von uns aussortiert.

{{9}} Samstag räumen wir den Schrank gemeinsam auf. Wir treffen uns gegen elf.
Wer mitmachen möchte, ist herzlich eingeladen — {{10}} des Aufräumens gibt es
Kaffee und Kuchen.

Viele Grüße
Eure Hofgemeinschaft`,
    gaps: [
      { number: 1, options: ['Seit', 'Vor', 'Ab'], correctIndex: 0,
        tests: 'Temporalpräposition: Zeitraum bis jetzt', topicId: 'a2-dative-prepositions',
        explanation: '„seit" beschreibt einen Zeitraum, der in der Vergangenheit beginnt und bis jetzt dauert. „vor zwei Jahren" wäre ein einzelner Punkt in der Vergangenheit, aber der Schrank steht ja immer noch da.' },
      { number: 2, options: ['wird', 'wurde', 'ist'], correctIndex: 1,
        tests: 'Passiv Präteritum', topicId: 'b1-passive-present-praeteritum',
        explanation: '„damals" verlangt die Vergangenheit: werden im Präteritum + Partizip II — die Idee wurde entwickelt.' },
      { number: 3, options: ['man', 'wird', 'sich'], correctIndex: 1,
        tests: 'Passiv ohne Handelnden', topicId: 'b1-man-vs-passive',
        explanation: 'Hier ist unwichtig, wer nicht bezahlt — wichtig ist der Vorgang. „Bezahlt wird nichts." Mit „man" müsste der Satz anders gebaut werden: „Man bezahlt nichts."' },
      { number: 4, options: ['ist', 'wird', 'hat'], correctIndex: 1,
        tests: 'Passiv Präsens', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Gegenwart, also werden im Präsens + Partizip II: Der Schrank wird genutzt. Das „von" danach nennt die handelnden Personen.' },
      { number: 5, options: ['In', 'Für', 'Während'], correctIndex: 0,
        tests: 'Temporalpräposition mit Dativ', topicId: 'a2-dative-prepositions',
        explanation: '„in den ersten Wochen" — ein Zeitraum, in dem etwas geschieht. „für" würde eine geplante Dauer angeben, „während" verlangt den Genitiv.' },
      { number: 6, options: ['dürfen', 'sollen', 'müssen'], correctIndex: 0,
        tests: 'Passiv mit Modalverb: Verbot', topicId: 'b1-passive-with-modals',
        explanation: 'Es geht um eine Regel, die etwas verbietet: dürfen nicht abgelegt werden. „müssen nicht" hieße, dass es erlaubt, aber nicht nötig ist — das Gegenteil.' },
      { number: 7, options: ['innerhalb', 'außerhalb', 'während'], correctIndex: 0,
        tests: 'Temporalpräposition mit Genitiv', topicId: 'b1-genitive-intro-articles',
        explanation: '„innerhalb einer Woche" heißt: in dem Zeitraum von höchstens einer Woche. Alle drei verlangen den Genitiv, aber nur „innerhalb" passt zur Haltbarkeit.' },
      { number: 8, options: ['seit', 'nach', 'in'], correctIndex: 1,
        tests: 'Temporalpräposition: Zeitpunkt danach', topicId: 'a2-dative-prepositions',
        explanation: '„nach vier Wochen" — der Zeitpunkt, ab dem aussortiert wird. „seit" würde einen noch andauernden Zeitraum bezeichnen.' },
      { number: 9, options: ['Am', 'Im', 'Um'], correctIndex: 0,
        tests: 'Temporalpräposition bei Wochentagen', topicId: 'a2-daily-life-prepositional-phrases',
        explanation: 'Bei Wochentagen steht „am": am Samstag. „im" nimmt man für Monate und Jahreszeiten, „um" für Uhrzeiten.' },
      { number: 10, options: ['Während', 'Innerhalb', 'Außerhalb'], correctIndex: 0,
        tests: 'Temporalpräposition mit Genitiv: Gleichzeitigkeit', topicId: 'b1-nachdem-bevor-waehrend-seitdem',
        explanation: '„während des Aufräumens" — beides passiert gleichzeitig. „innerhalb" wäre eine Frist, „außerhalb" schlösse die Zeit gerade aus.' },
    ],
  },

  // ── B1 · Gesundheit & Sport ────────────────────────────────────────────────
  //
  // Probes the health chapter's two grammar focuses in one text: final clauses
  // (damit / um … zu) and verbs with prepositions, plus the da(r)- forms that
  // learners reliably confuse with the personal ones.
  {
    id: 'cloze-b1-03',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Ein Lauftreff für Anfängerinnen',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'Finalsätze und Verben mit Präpositionen: Wozu tut man etwas — und welche Präposition verlangt das Verb?',
    text: `Seit dem Frühjahr gibt es bei uns einen Lauftreff. Wir haben ihn gegründet,
{{1}} auch Anfängerinnen einen leichten Einstieg finden. Wer nie gelaufen ist, traut
sich allein oft nicht los.

Wir treffen uns zweimal pro Woche. Am Anfang geht es gar nicht {{2}}, schnell zu
sein. Die ersten Wochen laufen wir langsam, {{3}} die Kondition langsam
aufzubauen. Wichtig ist, dass man sich realistische Ziele steckt und nicht {{4}}
viel auf einmal will.

An unserem Training nehmen inzwischen zwanzig Frauen {{5}}. Jede kann sich
{{6}} jede verlassen — wer hinten läuft, wird nie allein gelassen. Unsere
Trainerin achtet außerdem sehr {{7}} die richtige Technik, damit niemand sich
verletzt.

Viele fragen mich, {{8}} man denn beim Laufen denkt. Ehrlich gesagt: an nichts
Besonderes. Genau {{9}} tut es so gut. Und wenn Sie sich Sorgen {{10}} Ihre
Gesundheit machen, sprechen Sie vorher kurz mit Ihrer Ärztin.

Kommen Sie einfach vorbei — Sie müssen sich nicht anmelden.`,
    gaps: [
      { number: 1, options: ['damit', 'um', 'weil'], correctIndex: 0,
        tests: 'Finalsatz bei verschiedenen Subjekten', topicId: 'b1-damit-vs-umzu-advanced',
        explanation: 'Wir haben gegründet, die Anfängerinnen finden — zwei verschiedene Subjekte. Dann geht nur „damit".' },
      { number: 2, options: ['darum', 'darauf', 'davon'], correctIndex: 0,
        tests: 'Präpositionaladverb vor einem Nebensatz', topicId: 'b1-da-wo-compounds',
        explanation: 'Die Wendung heißt „es geht um" — vor dem Infinitivsatz wird daraus „darum": Es geht nicht darum, schnell zu sein.' },
      { number: 3, options: ['um', 'damit', 'zum'], correctIndex: 0,
        tests: 'Finalsatz bei gleichem Subjekt', topicId: 'b1-damit-vs-umzu-advanced',
        explanation: 'Wir laufen und wir bauen auf — gleiches Subjekt, also die kürzere Form „um … zu".' },
      { number: 4, options: ['zu', 'so', 'sehr'], correctIndex: 0,
        tests: 'Gradpartikel „zu" vor einer Menge', topicId: 'b1-nicht-position-advanced',
        explanation: '„zu viel" heißt: mehr als gut ist. „so viel" wäre eine neutrale Menge.' },
      { number: 5, options: ['teil', 'an', 'mit'], correctIndex: 0,
        tests: 'Trennbares Verb: teilnehmen an', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Das „an" steht schon vorne („An unserem Training"), also fehlt hinten das Präfix: nehmen … teil.' },
      { number: 6, options: ['auf', 'an', 'für'], correctIndex: 0,
        tests: 'sich verlassen auf (+ Akkusativ)', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich verlassen auf + Akkusativ. Das Verb bestimmt die Präposition, nicht die Bedeutung.' },
      { number: 7, options: ['auf', 'an', 'über'], correctIndex: 0,
        tests: 'achten auf (+ Akkusativ)', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'achten auf + Akkusativ: Sie achtet auf die richtige Technik.' },
      { number: 8, options: ['woran', 'an was', 'an wen'], correctIndex: 0,
        tests: 'Fragewort wo(r)- bei Sachen', topicId: 'b1-da-wo-compounds',
        explanation: 'Es geht um eine Sache, also wo(r)- + Präposition: woran. „an wen" wäre eine Person.' },
      { number: 9, options: ['darum', 'deshalb', 'dazu'], correctIndex: 0,
        tests: 'Rückverweis mit da(r)-', topicId: 'b1-da-wo-compounds',
        explanation: '„Genau darum tut es so gut" verweist auf das eben Gesagte zurück — mit derselben Präposition wie „es geht um".' },
      { number: 10, options: ['um', 'über', 'für'], correctIndex: 0,
        tests: 'sich Sorgen machen um (+ Akkusativ)', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Die feste Wendung ist „sich Sorgen machen um" + Akkusativ.' },
    ],
  },

  // ── A2 · Wortwahl ──────────────────────────────────────────────────────────
  //
  // Not grammar: near-synonym choice. Which of two words that both "mean" the
  // same thing does German actually put in this slot? These are the pairs that
  // stay wrong for years because both feel right and nothing ever corrects them.
  {
    id: 'cloze-a2-02',
    skill: 'sprachbausteine',
    level: 'A2',
    title: 'Was passt? — Wörter, die man leicht verwechselt',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 10,
    focus: 'Verwechselbare Alltagswörter: kennen/wissen, legen/stellen, holen/bringen — Paare, die beide „richtig" klingen und trotzdem nicht austauschbar sind.',
    text: `Hallo Marta,

danke für deine Nachricht! Ich {{1}} den Kurs schon, meine Schwester war letztes Jahr dort. Ich {{2}} allerdings nicht, ob es noch freie Plätze gibt.

Am Montag treffen wir uns bei mir. {{3}} deine Unterlagen bitte auf den Tisch im Flur, dann vergessen wir sie nicht. Die Wasserflaschen {{4}} ich in den Kühlschrank.

Kannst du auf dem Weg Brot {{5}}? Ich {{6}} dir das Geld später zurück. Und wenn du magst, {{7}} etwas zu essen mit.

Nach dem Kurs möchte ich noch etwas {{8}} — mein Deutsch wird nur besser, wenn ich viel {{9}}. Am Wochenende gehen wir dann zusammen etwas trinken, da können wir in Ruhe {{10}}.

Bis Montag!
Yasmin`,
    gaps: [
      { number: 1, options: ['kenne', 'weiß', 'kann'], correctIndex: 0,
        tests: 'kennen vs. wissen: Sache/Person', topicId: 'b2-meaning-differences',
        explanation: 'Etwas, das man aus Erfahrung kennt, steht mit „kennen": Ich kenne den Kurs. „wissen" braucht einen Nebensatz oder eine Tatsache.' },
      { number: 2, options: ['kenne', 'weiß', 'kann'], correctIndex: 1,
        tests: 'kennen vs. wissen: Nebensatz', topicId: 'b2-meaning-differences',
        explanation: 'Vor einem Nebensatz („ob …", „dass …") steht immer „wissen", nie „kennen".' },
      { number: 3, options: ['Leg', 'Stell', 'Setz'], correctIndex: 0,
        tests: 'legen vs. stellen: flach', topicId: 'b2-meaning-differences',
        explanation: 'Unterlagen liegen flach, also „legen". „stellen" wäre aufrecht.' },
      { number: 4, options: ['lege', 'stelle', 'setze'], correctIndex: 1,
        tests: 'legen vs. stellen: aufrecht', topicId: 'b2-meaning-differences',
        explanation: 'Flaschen stehen aufrecht, also „stellen". Dasselbe Regelpaar wie eben, nur andersherum.' },
      { number: 5, options: ['holen', 'bringen', 'nehmen'], correctIndex: 0,
        tests: 'holen vs. bringen: hingehen', topicId: 'b2-meaning-differences',
        explanation: '„holen" heißt: irgendwohin gehen und es mitnehmen. Auf dem Weg holt man etwas.' },
      { number: 6, options: ['hole', 'gebe', 'bringe'], correctIndex: 1,
        tests: 'geben vs. bringen', topicId: 'b2-meaning-differences',
        explanation: 'Geld gibt man jemandem direkt. „bringen" bräuchte einen Weg dorthin.' },
      { number: 7, options: ['nimm', 'bring', 'hol'], correctIndex: 1,
        tests: 'bringen: zum Sprecher hin', topicId: 'b2-meaning-differences',
        explanation: '„bring … mit" — die Richtung geht zu der Person, die spricht.' },
      { number: 8, options: ['lernen', 'studieren', 'lehren'], correctIndex: 0,
        tests: 'lernen vs. studieren', topicId: 'b2-meaning-differences',
        explanation: '„studieren" heißt an einer Universität eingeschrieben sein. Für alles andere gilt „lernen".' },
      { number: 9, options: ['spreche', 'sage', 'rede'], correctIndex: 0,
        tests: 'sprechen vs. sagen', topicId: 'b2-meaning-differences',
        explanation: '„sprechen" steht ohne Objekt: viel sprechen. „sagen" verlangt immer, WAS gesagt wird.' },
      { number: 10, options: ['reden', 'sagen', 'erzählen'], correctIndex: 0,
        tests: 'reden: miteinander', topicId: 'b2-meaning-differences',
        explanation: '„reden" passt für ein längeres Gespräch miteinander. „erzählen" bräuchte eine Geschichte als Objekt.' },
    ],
  },

  // ── B1 · Wortwahl ──────────────────────────────────────────────────────────
  {
    id: 'cloze-b1-04',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Was passt? — Umwelt und Konsum',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'Beinahe-Synonyme, bei denen nur eines die richtige Verbindung eingeht: die Umwelt schützen, Müll trennen, Energie sparen, das Verhalten ändern.',
    text: `Seit einem Jahr versuchen wir in unserer WG, bewusster zu leben. Angefangen hat es damit, dass wir den Müll konsequent {{1}} — vorher landete fast alles im Restmüll.

Dann haben wir gemerkt: Das allein reicht nicht. Wenn man wirklich etwas für die Umwelt tun will, muss man auch sein eigenes Verhalten {{2}}. Also haben wir überlegt, wo wir zu Hause Energie {{3}} können. Seitdem {{4}} wir alle Geräte aus, wenn wir sie nicht benutzen.

Mein Mitbewohner {{5}} sich außerdem sehr für den Naturschutz und geht regelmäßig zu Demonstrationen. Letzten Monat haben Tausende gegen die neuen Pläne {{6}}.

Wir haben uns auch überlegt, ob wir uns E-Bikes {{7}} sollen. Ein eigenes Auto {{8}} einfach zu viel Energie, und für die Stadt brauchen wir es kaum.

Natürlich kann man mit ein paar Änderungen nicht die ganze Welt {{9}}. Aber man kann eine Menge Müll {{10}}, und das ist schon mal ein Anfang.`,
    gaps: [
      { number: 1, options: ['trennen', 'teilen', 'sichern'], correctIndex: 0,
        tests: 'Müll trennen (nicht teilen)', topicId: 'b2-meaning-differences',
        explanation: 'Müll trennt man nach Sorten. „teilen" heißt etwas gemeinsam nutzen — bei Müll ergibt das keinen Sinn.' },
      { number: 2, options: ['ändern', 'tauschen', 'wechseln'], correctIndex: 0,
        tests: 'Verhalten ändern', topicId: 'b2-meaning-differences',
        explanation: 'Verhalten ändert man. „tauschen" braucht zwei Dinge, die den Platz wechseln.' },
      { number: 3, options: ['sparen', 'abnehmen', 'senken'], correctIndex: 0,
        tests: 'Energie sparen', topicId: 'b2-meaning-differences',
        explanation: 'Energie spart man. „abnehmen" heißt Gewicht verlieren — ein beliebter und sehr sichtbarer Fehler.' },
      { number: 4, options: ['machen', 'schalten', 'stellen'], correctIndex: 0,
        tests: 'ausmachen / ausschalten', topicId: 'b2-meaning-differences',
        explanation: 'Hier passt „machen … aus". „schalten … aus" wäre ebenfalls richtig — beide sind üblich, nur „stellen" nicht.' },
      { number: 5, options: ['engagiert', 'einsetzt', 'beschäftigt'], correctIndex: 0,
        tests: 'sich engagieren für', topicId: 'b2-meaning-differences',
        explanation: 'sich engagieren für + Akkusativ. „sich einsetzen für" ginge auch, aber dann ohne „sich … sehr für" in dieser Wortstellung.' },
      { number: 6, options: ['demonstriert', 'protestiert', 'reklamiert'], correctIndex: 0,
        tests: 'demonstrieren gegen', topicId: 'b2-meaning-differences',
        explanation: 'Bei einer Straßenaktion sagt man „demonstrieren". „protestieren" ginge auch; „reklamieren" gehört in den Laden.' },
      { number: 7, options: ['anschaffen', 'aufnehmen', 'einnehmen'], correctIndex: 0,
        tests: 'sich etwas anschaffen', topicId: 'b2-meaning-differences',
        explanation: 'sich etwas anschaffen = kaufen, mit Betonung auf der Entscheidung. „kaufen" wäre hier ebenso richtig.' },
      { number: 8, options: ['verbraucht', 'benutzt', 'gebraucht'], correctIndex: 0,
        tests: 'verbrauchen vs. benutzen', topicId: 'c1-meaning-differences',
        explanation: 'Energie wird verbraucht — sie ist danach weg. „benutzen" heißt nur: einsetzen.' },
      { number: 9, options: ['retten', 'sichern', 'schützen'], correctIndex: 0,
        tests: 'die Welt retten', topicId: 'b2-meaning-differences',
        explanation: 'Die feste Wendung ist „die Welt retten". „schützen" passt zur Umwelt, „sichern" zu einer Leiter.' },
      { number: 10, options: ['vermeiden', 'verhindern', 'verbieten'], correctIndex: 0,
        tests: 'Müll vermeiden', topicId: 'c1-meaning-differences',
        explanation: 'Müll vermeidet man — er entsteht gar nicht erst. „verhindern" hieße, etwas aktiv aufzuhalten.' },
    ],
  },

  // ── A2 · Wortwahl: Zuhause & Tagesablauf ───────────────────────────────────
  {
    id: 'cloze-a2-03',
    skill: 'sprachbausteine',
    level: 'A2',
    title: 'Was passt? — Zuhause und Tagesablauf',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 10,
    focus: 'wohnen/leben, dauern/brauchen, anfangen/beginnen — Paare aus dem Alltag, bei denen beide Wörter im Wörterbuch dasselbe zu bedeuten scheinen.',
    text: `Seit August {{1}} ich in Leipzig. Vorher war ich zwei Jahre in Wien — dort habe ich sehr gern {{2}}, aber die Miete war zu hoch.

Die Wohnung habe ich über eine Anzeige gefunden. Ich {{3}} sie von einem älteren Ehepaar, das nach Spanien gezogen ist. Der Umzug hat drei Tage {{4}}, und ich {{5}} danach eine ganze Woche, um alles auszupacken.

Mein Tag {{6}} um sieben. Zuerst dusche ich, dann {{7}} ich mich an den Tisch und frühstücke in Ruhe. Um halb neun {{8}} die Arbeit.

Abends {{9}} ich meistens zu Hause und koche. Am Wochenende {{10}} ich mich oft mit Freunden im Park.

Komm mich mal besuchen!`,
    gaps: [
      { number: 1, options: ['wohne', 'lebe', 'bleibe'], correctIndex: 0,
        tests: 'wohnen: konkrete Adresse', topicId: 'b2-meaning-differences',
        explanation: '„wohnen" nennt den konkreten Ort, an dem die Wohnung steht. „leben" wäre allgemeiner: in Deutschland leben.' },
      { number: 2, options: ['gewohnt', 'gelebt', 'geblieben'], correctIndex: 1,
        tests: 'leben: Lebensabschnitt', topicId: 'b2-meaning-differences',
        explanation: 'Hier geht es um die Zeit und das Leben dort insgesamt, nicht um die Adresse — also „leben".' },
      { number: 3, options: ['miete', 'vermiete', 'leihe'], correctIndex: 0,
        tests: 'mieten vs. vermieten', topicId: 'b2-meaning-differences',
        explanation: 'Wer zahlt, mietet. Wer die Wohnung besitzt und sie hergibt, vermietet. Eine Silbe, entgegengesetzte Rollen.' },
      { number: 4, options: ['gedauert', 'gebraucht', 'genommen'], correctIndex: 0,
        tests: 'dauern: die Sache', topicId: 'b2-meaning-differences',
        explanation: 'Eine Sache dauert: Der Umzug hat drei Tage gedauert. „brauchen" braucht eine Person als Subjekt.' },
      { number: 5, options: ['dauerte', 'brauchte', 'nahm'], correctIndex: 1,
        tests: 'brauchen: die Person', topicId: 'b2-meaning-differences',
        explanation: 'Hier ist „ich" das Subjekt, also „brauchte". Dasselbe Paar wie eben, nur andersherum.' },
      { number: 6, options: ['beginnt', 'anfängt', 'startet'], correctIndex: 0,
        tests: 'beginnen vs. anfangen: Wortstellung', topicId: 'b2-meaning-differences',
        explanation: 'Beide Verben passen inhaltlich, aber „anfangen" ist trennbar: „Mein Tag fängt um sieben an." Hier steht das Verb an Position zwei, also „beginnt".' },
      { number: 7, options: ['setze', 'sitze', 'stelle'], correctIndex: 0,
        tests: 'setzen vs. sitzen', topicId: 'b2-meaning-differences',
        explanation: '„sich setzen" ist die Bewegung, „sitzen" der Zustand danach. Man setzt sich an den Tisch und sitzt dann dort.' },
      { number: 8, options: ['fängt … an', 'beginnt', 'macht'], correctIndex: 0,
        tests: 'anfangen: trennbar', topicId: 'b2-meaning-differences',
        explanation: 'Hier passt die trennbare Form: „Um halb neun fängt die Arbeit an."' },
      { number: 9, options: ['bleibe', 'wohne', 'lebe'], correctIndex: 0,
        tests: 'bleiben vs. wohnen', topicId: 'b2-meaning-differences',
        explanation: '„bleiben" heißt: nicht weggehen. Wo man dauerhaft wohnt, sagt „wohnen".' },
      { number: 10, options: ['treffe', 'besuche', 'sehe'], correctIndex: 0,
        tests: 'sich treffen mit', topicId: 'b2-meaning-differences',
        explanation: '„sich treffen mit" ist verabredet und gegenseitig. „besuchen" hieße, zu jemandem nach Hause zu gehen.' },
    ],
  },

  // ── B1 · Wortwahl: Lernen & Arbeit ─────────────────────────────────────────
  {
    id: 'cloze-b1-05',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Was passt? — Lernen und Arbeit',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'lernen/studieren, verdienen/gewinnen, kündigen/entlassen — Paare, bei denen die falsche Wahl den Sinn kippt statt ihn nur zu trüben.',
    text: `Nach der Schule habe ich zuerst eine Ausbildung gemacht und später Informatik {{1}}. Nebenbei musste ich Geld {{2}}, also habe ich in einem Café gearbeitet.

Am Anfang war das Studium hart. Ich musste jeden Abend {{3}}, und vor den Prüfungen habe ich den Stoff mehrmals {{4}}. Manches konnte ich mir einfach nicht {{5}} — besonders die Formeln.

Nach dem Abschluss habe ich mich bei mehreren Firmen {{6}}. Die erste Stelle war leider schlecht: Nach acht Monaten hat mich die Firma {{7}}, weil eine ganze Abteilung geschlossen wurde.

Bei der jetzigen Stelle bin ich seit drei Jahren. Letztes Jahr wollte ich schon {{8}}, aber dann habe ich mit meinem Chef gesprochen und wir haben eine Lösung gefunden.

Jetzt {{9}} ich deutlich mehr als vorher, und die Arbeit macht mir wieder Spaß. Ich habe viel {{10}} in dieser Zeit.`,
    gaps: [
      { number: 1, options: ['studiert', 'gelernt', 'gelehrt'], correctIndex: 0,
        tests: 'studieren: Hochschule', topicId: 'b2-meaning-differences',
        explanation: '„studieren" heißt: an einer Hochschule eingeschrieben sein. Für alles andere gilt „lernen".' },
      { number: 2, options: ['verdienen', 'gewinnen', 'bekommen'], correctIndex: 0,
        tests: 'verdienen vs. gewinnen', topicId: 'b2-meaning-differences',
        explanation: 'Geld für Arbeit verdient man. „gewinnen" gehört zu Lotterie und Wettkampf.' },
      { number: 3, options: ['lernen', 'studieren', 'üben'], correctIndex: 0,
        tests: 'lernen: allgemein', topicId: 'b2-meaning-differences',
        explanation: 'Das tägliche Arbeiten am Stoff heißt „lernen", auch wenn man studiert.' },
      { number: 4, options: ['wiederholt', 'geübt', 'gelernt'], correctIndex: 0,
        tests: 'wiederholen vs. üben', topicId: 'b2-meaning-differences',
        explanation: '„wiederholen" heißt: schon Gelerntes noch einmal durchgehen. „üben" wäre eine Fertigkeit trainieren.' },
      { number: 5, options: ['merken', 'erinnern', 'behalten'], correctIndex: 0,
        tests: 'sich etwas merken vs. sich erinnern', topicId: 'b2-meaning-differences',
        explanation: 'sich etwas merken = ins Gedächtnis aufnehmen. sich an etwas erinnern = wieder herausholen. Hier geht es um das Aufnehmen.' },
      { number: 6, options: ['beworben', 'angemeldet', 'gemeldet'], correctIndex: 0,
        tests: 'sich bewerben vs. sich anmelden', topicId: 'b2-meaning-differences',
        explanation: 'Um eine Stelle bewirbt man sich. „sich anmelden" nimmt man für Kurse, Behörden und Konten.' },
      { number: 7, options: ['entlassen', 'gekündigt', 'verlassen'], correctIndex: 0,
        tests: 'entlassen vs. kündigen: Richtung', topicId: 'b2-meaning-differences',
        explanation: 'Die Firma entlässt den Menschen. Wenn die Firma kündigt, sagt man: „Die Firma hat mir gekündigt" — mit Dativ.' },
      { number: 8, options: ['kündigen', 'entlassen', 'aufhören'], correctIndex: 0,
        tests: 'kündigen: der Arbeitnehmer', topicId: 'b2-meaning-differences',
        explanation: 'Wer selbst geht, kündigt. Dasselbe Paar wie eben, nur aus der anderen Richtung.' },
      { number: 9, options: ['verdiene', 'gewinne', 'zahle'], correctIndex: 0,
        tests: 'verdienen: Gehalt', topicId: 'b2-meaning-differences',
        explanation: 'Wieder „verdienen" — das Gehalt bekommt man für Arbeit.' },
      { number: 10, options: ['gelernt', 'studiert', 'erfahren'], correctIndex: 0,
        tests: 'lernen: Erfahrung', topicId: 'b2-meaning-differences',
        explanation: '„viel gelernt" heißt hier: an Erfahrung gewonnen. „erfahren" wäre: eine Information bekommen.' },
    ],
  },

  // ── B1 · Wortwahl: Gesundheit ──────────────────────────────────────────────
  {
    id: 'cloze-b1-06',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Was passt? — Gesundheit und Körper',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'wehtun/schmerzen, behandeln/heilen, Medikament/Medizin — und der Klassiker: „Ich fühle mich" statt „Ich fühle".',
    text: `Seit dem Wochenende {{1}} mir der Rücken. Am Anfang dachte ich, das geht von allein weg, aber am Dienstag {{2}} ich mich so schlecht, dass ich zum Arzt gegangen bin.

Die Ärztin hat mich gründlich {{3}} und gesagt, es sei nichts Ernstes. Sie hat mir ein {{4}} gegen die Schmerzen verschrieben und mir geraten, mich mehr zu bewegen.

„Das {{5}} nicht von selbst", hat sie gesagt. „Sie müssen etwas ändern." Sie hat mir auch erklärt, dass Wärme oft hilft — sie {{6}} solche Beschwerden meistens ohne Tabletten.

Seitdem gehe ich jeden Tag eine halbe Stunde zügig spazieren. Es {{7}} noch ein bisschen, aber viel weniger als vorher. Ich hoffe, dass es bald ganz {{8}} ist.

Meine Kollegin hat übrigens dasselbe Problem. Sie hat sich aber nicht {{9}} lassen und nimmt seit Monaten Schmerztabletten. Ich glaube, das ist keine gute Idee — davon wird man nicht {{10}}.`,
    gaps: [
      { number: 1, options: ['tut … weh', 'schmerzt', 'schadet'], correctIndex: 0,
        tests: 'wehtun: Alltagssprache', topicId: 'b2-meaning-differences',
        explanation: '„wehtun" ist die normale gesprochene Form: Mir tut der Rücken weh. „schmerzen" gibt es auch, klingt aber gehobener.' },
      { number: 2, options: ['fühlte', 'fühlte mich', 'spürte'], correctIndex: 1,
        tests: 'sich fühlen: reflexiv', topicId: 'b2-meaning-differences',
        explanation: 'Wie es einem geht, sagt man mit „sich fühlen". „Ich fühle schlecht" ist einer der häufigsten Fehler überhaupt.' },
      { number: 3, options: ['untersucht', 'behandelt', 'geprüft'], correctIndex: 0,
        tests: 'untersuchen vs. behandeln', topicId: 'b2-meaning-differences',
        explanation: 'Erst untersuchen (herausfinden, was los ist), dann behandeln (dagegen etwas tun). Hier kommt die Untersuchung zuerst.' },
      { number: 4, options: ['Medikament', 'Medizin', 'Mittel'], correctIndex: 0,
        tests: 'Medikament vs. Medizin', topicId: 'b2-meaning-differences',
        explanation: '„Medizin" ist das Fach, das man studiert. Was man einnimmt, ist ein Medikament — oder umgangssprachlich ein Mittel.' },
      { number: 5, options: ['heilt', 'behandelt', 'vergeht'], correctIndex: 2,
        tests: 'vergehen: von selbst aufhören', topicId: 'b2-meaning-differences',
        explanation: 'Beschwerden vergehen. „heilen" bräuchte eine Wunde oder eine Krankheit als Subjekt.' },
      { number: 6, options: ['behandelt', 'heilt', 'untersucht'], correctIndex: 0,
        tests: 'behandeln: die Ärztin', topicId: 'b2-meaning-differences',
        explanation: 'Die Ärztin behandelt die Beschwerden — sie tut etwas dagegen.' },
      { number: 7, options: ['tut weh', 'schmerzt', 'schadet'], correctIndex: 0,
        tests: 'wehtun ohne Dativ', topicId: 'b2-meaning-differences',
        explanation: 'Auch ohne genannte Person: „Es tut noch ein bisschen weh."' },
      { number: 8, options: ['weg', 'vorbei', 'fertig'], correctIndex: 0,
        tests: 'weg sein: verschwunden', topicId: 'b2-meaning-differences',
        explanation: 'Schmerzen sind irgendwann weg. „fertig" passt zu Aufgaben, nicht zu Beschwerden.' },
      { number: 9, options: ['untersuchen', 'behandeln', 'heilen'], correctIndex: 0,
        tests: 'sich untersuchen lassen', topicId: 'b2-meaning-differences',
        explanation: 'sich untersuchen lassen = zum Arzt gehen und nachschauen lassen.' },
      { number: 10, options: ['gesund', 'heil', 'besser'], correctIndex: 0,
        tests: 'gesund werden', topicId: 'b2-meaning-differences',
        explanation: 'Die feste Wendung heißt „gesund werden". „heil" nimmt man für Sachen, die nicht kaputt sind.' },
    ],
  },

  // ── B2 · Wortwahl: Essen & Gastgeben ───────────────────────────────────────
  {
    id: 'cloze-b2-02',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Was passt? — Essen, Einladen, Gastgeben',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'schmecken/probieren/kosten, bestellen/reservieren, satt/voll — Paare rund ums Essen, die im Restaurant sofort auffallen.',
    text: `Am Samstag hatten wir Gäste. Ich habe schon am Donnerstag einen Tisch im Restaurant {{1}}, weil es am Wochenende immer voll ist. Die Getränke haben wir dann erst vor Ort {{2}}.

Meine Schwester wollte unbedingt die Kürbissuppe {{3}} — sie kannte das Gericht noch nicht. Sie hat einen Löffel genommen und gesagt: „Die {{4}} wirklich hervorragend."

Beim Hauptgang wurde es schwieriger. Der Fisch war gut, aber die Portion war riesig. Nach der Hälfte war ich schon {{5}}, und den Nachtisch habe ich gar nicht mehr geschafft.

Als die Rechnung kam, wollte mein Bruder unbedingt zahlen. „Ich {{6}} euch ein", hat er gesagt. Das Essen hat übrigens weniger {{7}}, als ich gedacht hatte.

Nächstes Mal koche ich selbst. Ich habe ein neues Rezept gefunden, das ich unbedingt {{8}} möchte. Wenn es {{9}}, {{10}} ich euch alle wieder ein.`,
    gaps: [
      { number: 1, options: ['reserviert', 'bestellt', 'gebucht'], correctIndex: 0,
        tests: 'reservieren vs. bestellen', topicId: 'b2-meaning-differences',
        explanation: 'Einen Tisch reserviert man. Bestellt wird das Essen, wenn man schon da ist.' },
      { number: 2, options: ['bestellt', 'reserviert', 'genommen'], correctIndex: 0,
        tests: 'bestellen: im Lokal', topicId: 'b2-meaning-differences',
        explanation: 'Getränke bestellt man vor Ort — dasselbe Paar wie eben, nur andersherum.' },
      { number: 3, options: ['probieren', 'schmecken', 'kosten'], correctIndex: 0,
        tests: 'probieren: aktiv', topicId: 'b2-meaning-differences',
        explanation: '„probieren" ist das, was der Mensch tut. „schmecken" beschreibt, wie das Essen ist.' },
      { number: 4, options: ['schmeckt', 'probiert', 'kostet'], correctIndex: 0,
        tests: 'schmecken: das Essen', topicId: 'b2-meaning-differences',
        explanation: 'Das Essen schmeckt. Dasselbe Paar, andere Rolle: Der Mensch probiert, das Gericht schmeckt.' },
      { number: 5, options: ['satt', 'voll', 'fertig'], correctIndex: 0,
        tests: 'satt vs. voll', topicId: 'b2-meaning-differences',
        explanation: 'Menschen sind satt. „voll" ist der Teller oder der Bus — und umgangssprachlich betrunken.' },
      { number: 6, options: ['lade', 'zahle', 'bezahle'], correctIndex: 0,
        tests: 'jemanden einladen', topicId: 'b2-meaning-differences',
        explanation: '„Ich lade euch ein" heißt: Ich übernehme die Rechnung. Nicht nur: Ich bitte euch zu kommen.' },
      { number: 7, options: ['gekostet', 'geschmeckt', 'probiert'], correctIndex: 0,
        tests: 'kosten: der Preis', topicId: 'b2-meaning-differences',
        explanation: '„kosten" hat zwei Bedeutungen: einen Preis haben (hier) und probieren. Der Kontext entscheidet.' },
      { number: 8, options: ['ausprobieren', 'schmecken', 'kosten'], correctIndex: 0,
        tests: 'ausprobieren: zum ersten Mal', topicId: 'b2-meaning-differences',
        explanation: 'Ein Rezept probiert man aus — man macht es zum ersten Mal.' },
      { number: 9, options: ['gelingt', 'schmeckt', 'klappt'], correctIndex: 0,
        tests: 'gelingen: das Gericht', topicId: 'b2-meaning-differences',
        explanation: 'Ein Gericht gelingt oder misslingt. „klappen" ginge umgangssprachlich auch.' },
      { number: 10, options: ['lade', 'rufe', 'frage'], correctIndex: 0,
        tests: 'einladen: trennbar', topicId: 'b2-meaning-differences',
        explanation: 'Wieder „einladen", trennbar: lade … ein.' },
    ],
  },

  // ── B2 · Wortwahl: Menschen & Beziehungen ──────────────────────────────────
  {
    id: 'cloze-b2-03',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Was passt? — Menschen und Beziehungen',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'kennenlernen/treffen, mögen/gefallen, sich streiten/diskutieren — Paare, bei denen der Unterschied nicht im Wörterbuch steht, sondern in der Grammatik.',
    text: `Meine beste Freundin habe ich vor zehn Jahren im Sprachkurs {{1}}. Wir haben uns sofort gut {{2}} und {{3}} uns seitdem fast jede Woche.

Am Anfang {{4}} mir vor allem ihr Humor. Sie {{5}} übrigens auch meine ganze Familie sehr — meine Mutter fragt jedes Mal nach ihr.

Natürlich läuft nicht immer alles glatt. Letztes Jahr haben wir uns richtig {{6}}, weil ich einen Termin vergessen hatte. Zwei Wochen lang haben wir nicht miteinander gesprochen. Danach haben wir lange über das Problem {{7}} und alles geklärt.

Ich glaube, das gehört dazu. Man {{8}} sich nur richtig kennen, wenn man auch mal aneinandergerät.

Nächsten Monat {{9}} sie — sie hat ihren Freund vor drei Jahren kennengelernt. Ich freue mich sehr für sie und hoffe, dass wir {{10}} bleiben, auch wenn sie in eine andere Stadt zieht.`,
    gaps: [
      { number: 1, options: ['kennengelernt', 'getroffen', 'gesehen'], correctIndex: 0,
        tests: 'kennenlernen: das erste Mal', topicId: 'b2-meaning-differences',
        explanation: '„kennenlernen" ist die erste Begegnung. „treffen" setzt voraus, dass man sich schon kennt.' },
      { number: 2, options: ['verstanden', 'verständigt', 'gekannt'], correctIndex: 0,
        tests: 'sich verstehen: sympathisch sein', topicId: 'b2-meaning-differences',
        explanation: '„sich gut verstehen" heißt: gut miteinander auskommen, nicht: die Sprache verstehen.' },
      { number: 3, options: ['treffen', 'lernen … kennen', 'besuchen'], correctIndex: 0,
        tests: 'treffen: wiederholt', topicId: 'b2-meaning-differences',
        explanation: 'Jetzt kennt man sich, also „treffen". Kennenlernen geht nur einmal.' },
      { number: 4, options: ['gefiel', 'mochte', 'liebte'], correctIndex: 0,
        tests: 'gefallen: Sache als Subjekt', topicId: 'b2-meaning-differences',
        explanation: 'Bei „gefallen" ist die Sache das Subjekt und die Person steht im Dativ: Ihr Humor gefiel mir.' },
      { number: 5, options: ['mag', 'gefällt', 'gefällt sich'], correctIndex: 0,
        tests: 'mögen: Person als Subjekt', topicId: 'b2-meaning-differences',
        explanation: 'Bei „mögen" ist die Person das Subjekt: Sie mag meine Familie. Dasselbe Gefühl, umgekehrter Satzbau.' },
      { number: 6, options: ['gestritten', 'diskutiert', 'besprochen'], correctIndex: 0,
        tests: 'sich streiten vs. diskutieren', topicId: 'b2-meaning-differences',
        explanation: '„sich streiten" ist der Konflikt mit Emotionen. „diskutieren" ist sachlich — hier passt es nicht.' },
      { number: 7, options: ['gesprochen', 'gestritten', 'gesagt'], correctIndex: 0,
        tests: 'sprechen über: sachlich', topicId: 'b2-meaning-differences',
        explanation: 'Nach dem Streit wird gesprochen — über + Akkusativ.' },
      { number: 8, options: ['lernt', 'kennt', 'weiß'], correctIndex: 0,
        tests: 'kennenlernen: Prozess', topicId: 'b2-meaning-differences',
        explanation: '„Man lernt sich kennen" beschreibt den Prozess. „kennen" wäre schon das Ergebnis.' },
      { number: 9, options: ['heiratet', 'verheiratet', 'heiratet sich'], correctIndex: 0,
        tests: 'heiraten: kein Reflexivpronomen', topicId: 'b2-meaning-differences',
        explanation: '„heiraten" steht ohne „sich" und ohne Präposition: Sie heiratet. Oder: Sie heiratet ihn.' },
      { number: 10, options: ['in Kontakt', 'im Kontakt', 'am Kontakt'], correctIndex: 0,
        tests: 'in Kontakt bleiben', topicId: 'b2-meaning-differences',
        explanation: 'Die feste Wendung ist „in Kontakt bleiben".' },
    ],
  },

  // ── C1 · Wortwahl: Meinung & Argument ──────────────────────────────────────
  {
    id: 'cloze-c1-02',
    skill: 'sprachbausteine',
    level: 'C1',
    title: 'Was passt? — Meinung, Zweifel, Argument',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 14,
    focus: 'behaupten/betonen, bezweifeln/leugnen, überzeugen/überreden — Wörter, die nicht die Sache beschreiben, sondern die Haltung des Sprechers dazu.',
    text: `In der Debatte um das neue Gesetz wird viel geredet und wenig belegt. Die Befürworter {{1}}, die Maßnahme werde die Kosten senken — belegt hat das bisher niemand.

Die Gegenseite {{2}} dagegen, dass es überhaupt einen Zusammenhang gibt. Das ist etwas anderes, als ihn schlicht zu {{3}}: Wer zweifelt, hält es für unwahrscheinlich; wer leugnet, bestreitet es rundheraus.

Der zuständige Ausschuss hat in seinem Bericht {{4}}, wie dünn die Datenlage ist. Er hat außerdem {{5}}, dass eine Nachbesserung nötig sein könnte — ohne sie allerdings zu fordern.

Am Ende geht es um die Frage, wen man {{6}} will. Die Fachleute wurden von den Zahlen {{7}}. Die Öffentlichkeit soll dagegen offenbar eher {{8}} werden, und das ist ein Unterschied ums Ganze.

Immerhin hat der Minister {{9}}, dass die erste Schätzung falsch war. Das ist mehr, als man erwarten konnte — und es {{10}} die Debatte deutlich.`,
    gaps: [
      { number: 1, options: ['behaupten', 'betonen', 'erwähnen'], correctIndex: 0,
        tests: 'behaupten: ohne Beleg', topicId: 'c1-meaning-differences',
        explanation: '„behaupten" signalisiert, dass der Beleg fehlt — genau das sagt der Nachsatz. Das Wort ist nie neutral.' },
      { number: 2, options: ['bezweifelt', 'leugnet', 'bestreitet'], correctIndex: 0,
        tests: 'bezweifeln: für unwahrscheinlich halten', topicId: 'c1-meaning-differences',
        explanation: '„bezweifeln" heißt: für unwahrscheinlich halten. Der nächste Satz erklärt den Unterschied ausdrücklich.' },
      { number: 3, options: ['leugnen', 'bezweifeln', 'ablehnen'], correctIndex: 0,
        tests: 'leugnen: rundheraus bestreiten', topicId: 'c1-meaning-differences',
        explanation: '„leugnen" ist die stärkere Form: das Bestehen einer Tatsache abstreiten.' },
      { number: 4, options: ['hervorgehoben', 'behauptet', 'geleugnet'], correctIndex: 0,
        tests: 'hervorheben: betonen', topicId: 'c1-meaning-differences',
        explanation: '„hervorheben" heißt: besonders deutlich machen. Es sagt nichts über Belege aus, anders als „behaupten".' },
      { number: 5, options: ['angedeutet', 'gefordert', 'betont'], correctIndex: 0,
        tests: 'andeuten: nicht ausdrücklich sagen', topicId: 'c1-meaning-differences',
        explanation: '„andeuten" passt zu „ohne sie allerdings zu fordern" — man sagt es, ohne es klar auszusprechen.' },
      { number: 6, options: ['überzeugen', 'überreden', 'beeindrucken'], correctIndex: 0,
        tests: 'überzeugen vs. überreden', topicId: 'c1-meaning-differences',
        explanation: '„überzeugen" wirkt über Argumente, „überreden" über Druck oder Beharrlichkeit. Der Text stellt beide gleich gegenüber.' },
      { number: 7, options: ['überzeugt', 'überredet', 'beeinflusst'], correctIndex: 0,
        tests: 'überzeugen: durch Argumente', topicId: 'c1-meaning-differences',
        explanation: 'Fachleute lassen sich von Zahlen überzeugen — das ist der argumentative Weg.' },
      { number: 8, options: ['überredet', 'überzeugt', 'informiert'], correctIndex: 0,
        tests: 'überreden: durch Druck', topicId: 'c1-meaning-differences',
        explanation: '„eher überredet" ist der kritische Punkt des Absatzes: nicht mit Argumenten, sondern mit Beharrlichkeit.' },
      { number: 9, options: ['eingeräumt', 'behauptet', 'geleugnet'], correctIndex: 0,
        tests: 'einräumen: zugeben', topicId: 'c1-meaning-differences',
        explanation: '„einräumen" heißt: etwas zugeben, das einem nicht nützt. Genau darum ist es „mehr, als man erwarten konnte".' },
      { number: 10, options: ['verändert', 'beeinflusst', 'beeindruckt'], correctIndex: 1,
        tests: 'beeinflussen vs. beeindrucken', topicId: 'c1-meaning-differences',
        explanation: '„beeinflussen" verändert den Verlauf der Debatte. „beeindrucken" hieße nur, dass sie Eindruck macht.' },
    ],
  },

  // ── B1 · Wortwahl: Reisen & Verkehr ────────────────────────────────────────
  {
    id: 'cloze-b1-07',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Was passt? — Reisen und Verkehr',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'reisen/fahren, Reise/Fahrt, ein-/um-/aussteigen — Paare, bei denen ein falsches Wort die Richtung oder die Dauer verändert.',
    text: `Letzten Sommer bin ich zum ersten Mal allein {{1}} — drei Wochen quer durch Skandinavien.

Die {{2}} von Hamburg nach Kopenhagen dauert nur fünf Stunden, aber ich habe fast den Zug {{3}}, weil ich am falschen Gleis stand. Zum Glück hatte er zwanzig Minuten {{4}}.

In Kopenhagen musste ich {{5}}. Ich habe die Ansage nicht verstanden und bin fast zu früh {{6}} — der Schaffner hat mich noch rechtzeitig aufgehalten.

Das Hotel hatte ich schon vorher online {{7}}. Als ich abends endlich {{8}}, war ich zwar müde, aber sehr zufrieden.

Insgesamt war ich drei Wochen {{9}}. Meiner Schwester habe ich aus jeder Stadt eine Postkarte geschickt, und meinen Eltern habe ich am Ende sogar Lakritz {{10}}.`,
    gaps: [
      { number: 1, options: ['gereist', 'gefahren', 'gegangen'], correctIndex: 0,
        tests: 'reisen: längere Reise allgemein', topicId: 'b2-meaning-differences',
        explanation: '„reisen" beschreibt das Unterwegssein insgesamt. „fahren" braucht ein Verkehrsmittel und meist ein Ziel.' },
      { number: 2, options: ['Fahrt', 'Reise', 'Strecke'], correctIndex: 0,
        tests: 'Fahrt vs. Reise', topicId: 'b2-meaning-differences',
        explanation: 'Eine Fahrt ist die einzelne Strecke von A nach B. Die Reise ist das Ganze — hier geht es um fünf Stunden Zug.' },
      { number: 3, options: ['verpasst', 'versäumt', 'verloren'], correctIndex: 0,
        tests: 'verpassen: Verkehrsmittel', topicId: 'b2-meaning-differences',
        explanation: 'Züge und Busse verpasst man. „versäumen" nimmt man für Termine und Fristen.' },
      { number: 4, options: ['Verspätung', 'Verzögerung', 'Wartezeit'], correctIndex: 0,
        tests: 'Verspätung: Verkehr', topicId: 'b2-meaning-differences',
        explanation: 'Bei Zügen heißt es Verspätung. „Verzögerung" passt eher zu Abläufen und Projekten.' },
      { number: 5, options: ['umsteigen', 'aussteigen', 'einsteigen'], correctIndex: 0,
        tests: 'umsteigen: Zug wechseln', topicId: 'b2-meaning-differences',
        explanation: 'umsteigen = von einem Zug in den anderen wechseln. Aussteigen wäre das Ende der Fahrt.' },
      { number: 6, options: ['ausgestiegen', 'umgestiegen', 'eingestiegen'], correctIndex: 0,
        tests: 'aussteigen: verlassen', topicId: 'b2-meaning-differences',
        explanation: 'Wer zu früh aussteigt, verlässt den Zug an der falschen Station — deshalb hält der Schaffner ihn auf.' },
      { number: 7, options: ['gebucht', 'reserviert', 'bestellt'], correctIndex: 0,
        tests: 'buchen: Reise und Hotel', topicId: 'b2-meaning-differences',
        explanation: 'Hotels, Flüge und Reisen bucht man. „reservieren" passt zu einem Tisch oder einem einzelnen Sitzplatz.' },
      { number: 8, options: ['ankam', 'erreichte', 'ankomme'], correctIndex: 0,
        tests: 'ankommen: ohne Objekt', topicId: 'b2-meaning-differences',
        explanation: '„ankommen" steht ohne Objekt: Ich kam an. „erreichen" verlangt ein Objekt: Ich erreichte das Hotel.' },
      { number: 9, options: ['unterwegs', 'auf dem Weg', 'weg'], correctIndex: 0,
        tests: 'unterwegs sein', topicId: 'b2-meaning-differences',
        explanation: '„unterwegs sein" beschreibt einen längeren Zeitraum des Reisens. „auf dem Weg" wäre eine einzelne Strecke gerade jetzt.' },
      { number: 10, options: ['mitgebracht', 'mitgenommen', 'gebracht'], correctIndex: 0,
        tests: 'mitbringen vs. mitnehmen', topicId: 'b2-meaning-differences',
        explanation: 'mitbringen = von dort hierher, für jemanden. mitnehmen = von hier nach dort. Aus dem Urlaub bringt man etwas mit.' },
    ],
  },

  // ── B2 · Wortwahl: Behörde & Formulare ─────────────────────────────────────
  {
    id: 'cloze-b2-04',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Was passt? — Behörde und Formulare',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'beantragen/sich bewerben, anmelden/melden, Bescheid/Bescheinigung — Amtswörter, die sich ähneln und nicht dasselbe tun.',
    text: `Nach dem Umzug musste ich mich innerhalb von zwei Wochen beim Bürgeramt {{1}}. Den Termin habe ich online gebucht.

Vor Ort bekam ich ein Formular, das ich vollständig {{2}} musste. Bei „Familienstand" gab es Kästchen zum {{3}}. Unterschrieben habe ich unten rechts, und meinen Ausweis musste ich zusätzlich {{4}}.

Gleichzeitig wollte ich Kindergeld {{5}}. Das geht allerdings nicht beim Bürgeramt, sondern bei der Familienkasse — dafür ist eine andere Stelle {{6}}.

Zwei Wochen später kam der {{7}}: Der Antrag wurde bewilligt. Für die Bank brauchte ich außerdem eine {{8}}, dass ich hier gemeldet bin.

Wichtig war noch die {{9}}: Widerspruch kann man nur einen Monat lang einlegen. Wer das versäumt, muss den ganzen Antrag noch einmal {{10}}.`,
    gaps: [
      { number: 1, options: ['anmelden', 'melden', 'bewerben'], correctIndex: 0,
        tests: 'sich anmelden: Wohnsitz', topicId: 'b2-meaning-differences',
        explanation: 'Den Wohnsitz meldet man an: sich anmelden. Bloßes „sich melden" heißt nur: Kontakt aufnehmen.' },
      { number: 2, options: ['ausfüllen', 'einfüllen', 'erfüllen'], correctIndex: 0,
        tests: 'ausfüllen: Formular', topicId: 'b2-meaning-differences',
        explanation: 'Formulare füllt man aus. „erfüllen" heißt eine Bedingung erfüllen — ein völlig anderes Verb.' },
      { number: 3, options: ['Ankreuzen', 'Anstreichen', 'Ausstreichen'], correctIndex: 0,
        tests: 'ankreuzen: Kästchen', topicId: 'b2-meaning-differences',
        explanation: 'Kästchen kreuzt man an. „ausstreichen" wäre durchstreichen — das Gegenteil der Absicht.' },
      { number: 4, options: ['vorlegen', 'auslegen', 'ablegen'], correctIndex: 0,
        tests: 'vorlegen: Dokument zeigen', topicId: 'b2-meaning-differences',
        explanation: 'vorlegen = zur Prüfung zeigen. Das ist das Standardverb im Amtsdeutsch für Ausweise und Nachweise.' },
      { number: 5, options: ['beantragen', 'bewerben', 'anfragen'], correctIndex: 0,
        tests: 'beantragen vs. sich bewerben', topicId: 'b2-meaning-differences',
        explanation: 'Leistungen und Genehmigungen beantragt man. „sich bewerben" gilt nur für Stellen und Studienplätze.' },
      { number: 6, options: ['zuständig', 'verantwortlich', 'beauftragt'], correctIndex: 0,
        tests: 'zuständig: Behörde', topicId: 'b2-meaning-differences',
        explanation: '„zuständig" beschreibt zugewiesene zuständige Aufgaben. „verantwortlich" hieße, jemand trägt die Schuld dafür.' },
      { number: 7, options: ['Bescheid', 'Bescheinigung', 'Beschluss'], correctIndex: 0,
        tests: 'Bescheid: die Entscheidung', topicId: 'b2-meaning-differences',
        explanation: 'Der Bescheid ist die Entscheidung der Behörde über einen Antrag.' },
      { number: 8, options: ['Bescheinigung', 'Bescheid', 'Bestätigung'], correctIndex: 0,
        tests: 'Bescheinigung: der Nachweis', topicId: 'b2-meaning-differences',
        explanation: 'Die Bescheinigung bestätigt eine Tatsache — hier die Meldung. Der Bescheid entscheidet, die Bescheinigung belegt.' },
      { number: 9, options: ['Frist', 'Zeit', 'Dauer'], correctIndex: 0,
        tests: 'Frist: rechtlicher Zeitraum', topicId: 'b2-meaning-differences',
        explanation: 'Eine Frist ist ein Zeitraum mit rechtlichen Folgen. „Dauer" sagt nur, wie lange etwas geht.' },
      { number: 10, options: ['stellen', 'machen', 'geben'], correctIndex: 0,
        tests: 'einen Antrag stellen', topicId: 'c1-verb-noun-collocations',
        explanation: 'Die feste Verbindung heißt „einen Antrag stellen" — nie „machen".' },
    ],
  },

  // ── B2 · Wortwahl: Geld & Wirtschaft ───────────────────────────────────────
  {
    id: 'cloze-b2-05',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Was passt? — Geld und Wirtschaft',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'leihen/verleihen/ausleihen, Rechnung/Quittung, steigen/erhöhen — Wörter, bei denen Richtung oder Subjekt über das richtige Verb entscheiden.',
    text: `Über Geld reden wir in der Familie eigentlich offen. Trotzdem gibt es jeden Monat dieselbe Diskussion: Wir {{1}} einfach zu viel für Dinge, die wir nicht brauchen.

Letztes Jahr habe ich meinem Bruder 500 Euro {{2}}. Er hat sie inzwischen zurückgezahlt — aber erst nach einem halben Jahr.

Die Mieten sind bei uns in zwei Jahren stark {{3}}. Der Vermieter hat sie im Frühjahr noch einmal {{4}}, obwohl er nichts renoviert hat.

Beim Einkaufen achte ich inzwischen mehr auf den Preis. Für die Steuer hebe ich jede {{5}} auf; im Supermarkt reicht mir dagegen der einfache {{6}} aus der Kasse.

Ein bisschen Geld {{7}} ich jeden Monat auch — nicht viel, aber es {{8}} sich langfristig. Meine Kollegin {{9}} ihres dagegen in Aktien an, was mir zu riskant ist.

Am Monatsende bleibt bei mir selten etwas übrig. Aber immerhin habe ich keine {{10}} mehr.`,
    gaps: [
      { number: 1, options: ['geben … aus', 'bezahlen', 'zahlen'], correctIndex: 0,
        tests: 'Geld ausgeben für', topicId: 'b2-meaning-differences',
        explanation: 'Geld gibt man aus. „bezahlen" braucht immer eine konkrete Sache oder Rechnung als Objekt.' },
      { number: 2, options: ['geliehen', 'ausgeliehen', 'verliehen'], correctIndex: 0,
        tests: 'leihen: geben (Dativ)', topicId: 'b2-meaning-differences',
        explanation: '„jemandem etwas leihen" heißt: hergeben. Mit „sich etwas leihen" wäre es umgekehrt — dann bekommt man es.' },
      { number: 3, options: ['gestiegen', 'erhöht', 'gewachsen'], correctIndex: 0,
        tests: 'steigen: von selbst', topicId: 'b2-meaning-differences',
        explanation: 'Preise steigen — das Verb braucht keinen Verursacher. Mit „erhöht" bräuchte der Satz jemanden, der es tut.' },
      { number: 4, options: ['erhöht', 'gestiegen', 'gewachsen'], correctIndex: 0,
        tests: 'erhöhen: jemand tut es', topicId: 'b2-meaning-differences',
        explanation: 'Hier ist der Vermieter das Subjekt, also „erhöhen". Dasselbe Paar wie eben, nur mit Verursacher.' },
      { number: 5, options: ['Rechnung', 'Quittung', 'Bestellung'], correctIndex: 0,
        tests: 'Rechnung: Zahlungsaufforderung', topicId: 'b2-meaning-differences',
        explanation: 'Die Rechnung fordert zur Zahlung auf und ist für die Steuer relevant.' },
      { number: 6, options: ['Bon', 'Rechnung', 'Vertrag'], correctIndex: 0,
        tests: 'Bon/Quittung: Zahlungsbeleg', topicId: 'b2-meaning-differences',
        explanation: 'Der Bon (oder die Quittung) belegt, dass schon bezahlt wurde. Rechnung vorher, Beleg nachher.' },
      { number: 7, options: ['spare', 'sparen', 'erspare'], correctIndex: 0,
        tests: 'sparen: zurücklegen', topicId: 'b2-meaning-differences',
        explanation: 'Geld sparen = zurücklegen. „ersparen" hieße: jemandem etwas Unangenehmes abnehmen.' },
      { number: 8, options: ['lohnt', 'rentiert', 'zahlt'], correctIndex: 0,
        tests: 'sich lohnen', topicId: 'b2-meaning-differences',
        explanation: '„sich lohnen" ist die alltägliche Form. „sich rentieren" ginge auch, klingt aber kaufmännischer.' },
      { number: 9, options: ['legt', 'spart', 'setzt'], correctIndex: 0,
        tests: 'Geld anlegen: investieren', topicId: 'b2-meaning-differences',
        explanation: 'Geld anlegen heißt investieren, damit es mehr wird. Sparen heißt nur: nicht ausgeben.' },
      { number: 10, options: ['Schulden', 'Kosten', 'Ausgaben'], correctIndex: 0,
        tests: 'Schulden vs. Kosten', topicId: 'b2-meaning-differences',
        explanation: 'Schulden sind Geld, das man jemandem zurückzahlen muss. Kosten entstehen einfach.' },
    ],
  },

  // ── B2 · Wortwahl: Technik & Medien ────────────────────────────────────────
  {
    id: 'cloze-b2-06',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Was passt? — Technik und Medien',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'speichern/sichern, löschen/entfernen, funktionieren/klappen — Technikwörter, die im Deutschen enger verteilt sind, als es aus dem Englischen wirkt.',
    text: `Gestern hat mein Laptop plötzlich nicht mehr {{1}}. Der Bildschirm blieb schwarz, obwohl das Gerät {{2}} war.

Zum Glück hatte ich meine Dateien am Tag vorher auf einer externen Festplatte {{3}} — sonst wäre alles weg gewesen.

Ein Kollege hat mir geholfen. Er hat zuerst das Kabel neu {{4}} und dann das System {{5}}. Danach musste er noch ein Update {{6}}, das seit Wochen offen war.

Am Ende hat er ein paar alte Programme {{7}}, die ich sowieso nicht mehr benutze. Das Gerät läuft seitdem deutlich schneller.

Ich muss zugeben: Ich kann das Gerät {{8}}, aber ich verstehe nicht wirklich, wie es funktioniert. Wenn etwas nicht {{9}}, rufe ich jemanden an.

Immerhin weiß ich jetzt, dass man wichtige Dateien regelmäßig {{10}} soll.`,
    gaps: [
      { number: 1, options: ['funktioniert', 'gearbeitet', 'gegangen'], correctIndex: 0,
        tests: 'funktionieren: Gerät', topicId: 'b2-meaning-differences',
        explanation: 'Geräte funktionieren. „arbeiten" nimmt man für Menschen — der häufigste Anglizismus-Fehler hier.' },
      { number: 2, options: ['eingeschaltet', 'angemacht', 'angezogen'], correctIndex: 0,
        tests: 'einschalten: Gerät an', topicId: 'b2-meaning-differences',
        explanation: '„eingeschaltet" ist die neutrale Form. „angemacht" ginge umgangssprachlich auch; „angezogen" gehört zu Kleidung.' },
      { number: 3, options: ['gesichert', 'gespeichert', 'gerettet'], correctIndex: 0,
        tests: 'sichern: Backup', topicId: 'b2-meaning-differences',
        explanation: '„sichern" ist das Backup auf ein zweites Medium. „speichern" ist das normale Ablegen einer Datei.' },
      { number: 4, options: ['angeschlossen', 'verbunden', 'angemacht'], correctIndex: 0,
        tests: 'anschließen: Kabel', topicId: 'b2-meaning-differences',
        explanation: 'Kabel und Geräte schließt man an. „verbinden" nimmt man eher für Netzwerke und Telefonate.' },
      { number: 5, options: ['neu gestartet', 'angefangen', 'eingerichtet'], correctIndex: 0,
        tests: 'neu starten vs. einrichten', topicId: 'b2-meaning-differences',
        explanation: 'neu starten = aus und wieder an. „einrichten" wäre die Erstkonfiguration.' },
      { number: 6, options: ['installieren', 'einrichten', 'aufbauen'], correctIndex: 0,
        tests: 'installieren: Software', topicId: 'b2-meaning-differences',
        explanation: 'Software und Updates installiert man.' },
      { number: 7, options: ['gelöscht', 'entfernt', 'gestrichen'], correctIndex: 0,
        tests: 'löschen: Daten', topicId: 'b2-meaning-differences',
        explanation: 'Dateien und Programme löscht man. „entfernen" ginge auch, ist aber allgemeiner; „streichen" gehört zu Terminen und Wänden.' },
      { number: 8, options: ['bedienen', 'benutzen', 'behandeln'], correctIndex: 0,
        tests: 'bedienen vs. benutzen', topicId: 'c1-meaning-differences',
        explanation: '„bedienen" heißt: mit den Funktionen umgehen können. „benutzen" heißt nur: einsetzen. Der Kontrast im Satz verlangt „bedienen".' },
      { number: 9, options: ['klappt', 'funktioniert', 'geht'], correctIndex: 0,
        tests: 'klappen: umgangssprachlich', topicId: 'b2-meaning-differences',
        explanation: '„klappen" ist die lockere Alltagsform für: es geht wie geplant. Alle drei sind hier möglich, „klappt" passt zum Ton.' },
      { number: 10, options: ['sichern', 'speichern', 'schützen'], correctIndex: 0,
        tests: 'sichern: Backup (Wiederholung)', topicId: 'b2-meaning-differences',
        explanation: 'Wieder das Backup: regelmäßig sichern. Dasselbe Paar wie in Lücke 3, damit der Unterschied sitzt.' },
    ],
  },

  // ── B1 · Wortwahl: Natur & Wetter ──────────────────────────────────────────
  {
    id: 'cloze-b1-08',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Was passt? — Natur und Wetter',
    instruction: 'Lesen Sie den Text und wählen Sie für jede Lücke das passende Wort.',
    minutes: 12,
    focus: 'Wetter/Klima, wachsen/anbauen, Boden/Erde — und die Wetterverben, die im Deutschen ein unpersönliches „es" verlangen.',
    text: `Meine Großeltern haben einen kleinen Garten am Stadtrand. Dort {{1}} sie seit Jahren Gemüse an — Tomaten, Bohnen und Kartoffeln.

Dieses Jahr war es schwierig. Im Mai hat es wochenlang nicht {{2}}, und der {{3}} war so trocken, dass nichts richtig {{4}} ist.

Im Juli wurde es dann sehr {{5}} — über dreißig {{6}} an mehreren Tagen hintereinander. Abends hat es zum Glück etwas {{7}}.

Mein Großvater sagt, das {{8}} habe sich in den letzten dreißig Jahren deutlich verändert. Früher sei das {{9}} im Sommer viel verlässlicher gewesen.

Trotzdem gibt er nicht auf. Nächstes Jahr will er andere Sorten {{10}}, die mit Trockenheit besser zurechtkommen.`,
    gaps: [
      { number: 1, options: ['bauen', 'wachsen', 'pflanzen'], correctIndex: 0,
        tests: 'anbauen: der Mensch', topicId: 'b2-meaning-differences',
        explanation: 'Menschen bauen Gemüse an. „wachsen" tut die Pflanze selbst und hat nie ein Objekt.' },
      { number: 2, options: ['geregnet', 'geschneit', 'gegossen'], correctIndex: 0,
        tests: 'regnen: unpersönliches es', topicId: 'b2-meaning-differences',
        explanation: 'Wetterverben brauchen ein unpersönliches „es": es regnet. „gießen" tut der Mensch mit der Kanne.' },
      { number: 3, options: ['Boden', 'Erde', 'Grund'], correctIndex: 0,
        tests: 'Boden vs. Erde', topicId: 'b2-meaning-differences',
        explanation: 'Der Boden ist die Fläche, auf der etwas wächst. „Erde" ist das Material — und mit großem E der Planet.' },
      { number: 4, options: ['gewachsen', 'angebaut', 'gepflanzt'], correctIndex: 0,
        tests: 'wachsen: die Pflanze', topicId: 'b2-meaning-differences',
        explanation: 'Jetzt ist die Pflanze das Subjekt, also „wachsen". Dasselbe Paar wie in Lücke 1, andersherum.' },
      { number: 5, options: ['heiß', 'warm', 'schwül'], correctIndex: 0,
        tests: 'heiß vs. warm', topicId: 'b2-meaning-differences',
        explanation: 'Über dreißig Grad ist heiß. „warm" ist angenehm und deutlich schwächer.' },
      { number: 6, options: ['Grad', 'Grade', 'Temperaturen'], correctIndex: 0,
        tests: 'Grad: unverändert nach Zahl', topicId: 'b2-meaning-differences',
        explanation: 'Nach einer Zahl bleibt „Grad" im Singular: dreißig Grad. Das gilt auch für Euro, Meter und Kilo.' },
      { number: 7, options: ['abgekühlt', 'gekühlt', 'erkältet'], correctIndex: 0,
        tests: 'sich abkühlen: Wetter', topicId: 'b2-meaning-differences',
        explanation: '„es kühlt ab" beschreibt das Wetter. „erkälten" betrifft Menschen und heißt krank werden.' },
      { number: 8, options: ['Klima', 'Wetter', 'Jahr'], correctIndex: 0,
        tests: 'Klima: über Jahrzehnte', topicId: 'b2-meaning-differences',
        explanation: 'Klima ist der langfristige Durchschnitt über Jahrzehnte — genau das sagt „in den letzten dreißig Jahren".' },
      { number: 9, options: ['Wetter', 'Klima', 'Land'], correctIndex: 0,
        tests: 'Wetter: der einzelne Sommer', topicId: 'b2-meaning-differences',
        explanation: 'Ein einzelner Sommer hat Wetter, kein Klima. Beide Wörter stehen hier absichtlich direkt nebeneinander.' },
      { number: 10, options: ['anpflanzen', 'anbauen', 'wachsen'], correctIndex: 0,
        tests: 'anpflanzen: einzeln setzen', topicId: 'b2-meaning-differences',
        explanation: '„anpflanzen" betont das Einsetzen der einzelnen Pflanze; „anbauen" den Anbau als Ganzes. Beides wäre hier vertretbar.' },
    ],
  },

  // ── Chapter grammar: the two points each chapter is actually built on ──────
  // Kapitel 5 turns on the Passiv in all four tenses; Kapitel 6 on Finalsätze
  // and Verben mit Präpositionen. Both texts are original.
  {
    id: 'cloze-b1-10',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Aushang im Hausflur',
    instruction: 'Lesen Sie den Aushang. Welches Wort (a, b oder c) passt in die Lücken 1 bis 12?',
    minutes: 10,
    focus: 'Passiv in allen Zeiten, Passiv mit Modalverb und Zeitangaben mit Präposition.',
    text: `Liebe Nachbarinnen und Nachbarn,

im Hinterhof {{1}} seit Anfang Mai ein Umsonstschrank betrieben. Dort können Dinge abgelegt werden, die nicht mehr gebraucht {{2}}.

Der Schrank {{3}} im letzten Jahr von drei Familien aus dem Haus gebaut. Das Holz {{4}} uns von einer Schreinerei gespendet. Inzwischen {{5}} das Projekt sehr gut angenommen worden.

Leider gibt es auch Probleme. In den letzten Wochen {{6}} immer wieder kaputte Geräte abgestellt. Solche Sachen {{7}} bitte nicht in den Schrank gelegt werden. Sie müssen von uns entsorgt {{8}}, und das kostet Zeit und Geld.

{{9}} Freitag treffen wir uns um 18 Uhr im Hof. Dann {{10}} der Schrank gestrichen und ein zweites Regal aufgebaut. Wer helfen möchte, meldet sich bitte {{11}} Mittwoch bei mir.

{{12}} einer Stunde ist alles erledigt — und danach gibt es Kaffee.

Viele Grüße
Nadia`,
    gaps: [
      { number: 1, options: ['ist', 'wird', 'hat'], correctIndex: 1,
        tests: 'Passiv Präsens', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Das Passiv Präsens heißt werden + Partizip II: wird betrieben. „ist betrieben" wäre ein Zustand, kein Vorgang.' },
      { number: 2, options: ['werden', 'wird', 'sind'], correctIndex: 0,
        tests: 'Passiv im Relativsatz', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Das Bezugswort ist „Dinge", also Plural: die nicht mehr gebraucht werden.' },
      { number: 3, options: ['ist', 'hat', 'wurde'], correctIndex: 2,
        tests: 'Passiv Präteritum', topicId: 'b1-passive-present-praeteritum',
        explanation: '„im letzten Jahr" verlangt die Vergangenheit. Das Passiv Präteritum bildet man mit wurde + Partizip II.' },
      { number: 4, options: ['hat', 'wurde', 'ist'], correctIndex: 1,
        tests: 'Agens mit von', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Auch hier ein Vorgang in der Vergangenheit: wurde gespendet. Die handelnde Person steht mit von.' },
      { number: 5, options: ['ist', 'hat', 'wird'], correctIndex: 0,
        tests: 'Passiv Perfekt', topicId: 'b1-passive-perfect',
        explanation: 'Das Passiv Perfekt lautet sein + Partizip II + worden: ist angenommen worden. Niemals haben.' },
      { number: 6, options: ['worden', 'wurden', 'werden'], correctIndex: 1,
        tests: 'Passiv Präteritum Plural', topicId: 'b1-passive-present-praeteritum',
        explanation: '„Geräte" ist Plural und „in den letzten Wochen" ist Vergangenheit: wurden abgestellt.' },
      { number: 7, options: ['sollen', 'sollte', 'sollten'], correctIndex: 0,
        tests: 'Passiv mit Modalverb', topicId: 'b1-passive-with-modals',
        explanation: '„Solche Sachen" ist Plural im Präsens: sollen … gelegt werden. Das Modalverb steht auf Position 2.' },
      { number: 8, options: ['worden', 'wurden', 'werden'], correctIndex: 2,
        tests: 'Infinitiv Passiv nach Modalverb', topicId: 'b1-passive-with-modals',
        explanation: 'Nach einem Modalverb steht der Infinitiv Passiv: entsorgt werden. worden gibt es nur im Perfekt.' },
      { number: 9, options: ['Im', 'Um', 'Am'], correctIndex: 2,
        tests: 'Wochentag mit an', topicId: 'a2-dative-prepositions',
        explanation: 'Wochentage stehen mit an + Dativ, zusammengezogen zu am: am Freitag. Um nennt die Uhrzeit.' },
      { number: 10, options: ['werden', 'wird', 'wurde'], correctIndex: 0,
        tests: 'zwei Subjekte im Passiv', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Zwei Dinge werden bearbeitet: der Schrank und ein Regal. Zusammen sind sie Plural, also werden.' },
      { number: 11, options: ['seit', 'bis', 'ab'], correctIndex: 1,
        tests: 'Frist mit bis', topicId: 'a2-accusative-prepositions',
        explanation: 'bis nennt den spätesten Zeitpunkt. seit blickt zurück, ab nennt den Beginn.' },
      { number: 12, options: ['Innerhalb', 'Außerhalb', 'Während'], correctIndex: 0,
        tests: 'innerhalb + Genitiv', topicId: 'b1-genitive-intro-articles',
        explanation: 'innerhalb einer Stunde heißt: in weniger als einer Stunde. Es steht mit dem Genitiv.' },
    ],
  },
  {
    id: 'cloze-b1-11',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Warum wir Sport treiben',
    instruction: 'Lesen Sie den Text. Welches Wort (a, b oder c) passt in die Lücken 1 bis 12?',
    minutes: 10,
    focus: 'Finalsätze mit damit und um … zu, zum + Infinitiv, Verben mit Präposition und da(r)-Formen.',
    text: `Warum wir Sport treiben

Fast jeder weiß, dass Bewegung guttut. Trotzdem melden sich viele erst im Januar im Fitnessstudio an, {{1}} den guten Vorsatz endlich umzusetzen.

Wer damit anfängt, sollte sich nicht zu viel vornehmen. {{2}} man dranbleibt, ist ein realistisches Ziel wichtiger als ein harter Plan. Viele hören schon nach drei Wochen wieder auf, {{3}} sie sich zu viel vorgenommen haben.

{{4}} Abnehmen reicht Sport allein übrigens nicht. Wer wirklich etwas verändern will, muss sich auch {{5}} seine Ernährung kümmern.

Interessant ist, {{6}} viele Menschen beim Sport gar nicht an die Gesundheit denken. Sie freuen sich eher {{7}} die Stunde ohne Handy. Andere entscheiden sich {{8}} eine Mannschaftssportart, weil sie sich {{9}} andere Menschen verlassen wollen.

{{10}} denken Sie beim Laufen? Diese Frage haben Forscher gestellt. Die häufigste Antwort war schlicht: {{11}} nichts. Genau {{12}} liegt für viele der eigentliche Gewinn.`,
    gaps: [
      { number: 1, options: ['damit', 'um', 'dass'], correctIndex: 1,
        tests: 'um … zu bei gleichem Subjekt', topicId: 'b1-damit-vs-umzu-advanced',
        explanation: 'Beide Sätze haben dasselbe Subjekt (viele), und im Nebensatz steht umzusetzen mit zu. Also um … zu.' },
      { number: 2, options: ['Damit', 'Um', 'Weil'], correctIndex: 0,
        tests: 'damit bei verschiedenem Subjekt', topicId: 'b1-damit-vs-umzu-advanced',
        explanation: 'Hier gibt es ein eigenes Subjekt im Nebensatz (man), und um … zu ist damit ausgeschlossen.' },
      { number: 3, options: ['damit', 'weil', 'um'], correctIndex: 1,
        tests: 'Grund gegen Absicht', topicId: 'b1-obwohl-damit-sodass',
        explanation: 'Der Satz nennt den Grund für das Aufhören, keine Absicht. Deshalb weil und nicht damit.' },
      { number: 4, options: ['Für', 'Beim', 'Zum'], correctIndex: 2,
        tests: 'zum + Infinitiv als Nomen', topicId: 'b1-zu-infinitive-expanded',
        explanation: 'Der Infinitiv wird zum Nomen: Zum Abnehmen. Das ist die kurze Form von Um abzunehmen.' },
      { number: 5, options: ['für', 'um', 'über'], correctIndex: 1,
        tests: 'sich kümmern um', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich kümmern steht fest mit um + Akkusativ: sich um die Ernährung kümmern.' },
      { number: 6, options: ['ob', 'dass', 'wenn'], correctIndex: 1,
        tests: 'dass-Satz nach Interessant ist', topicId: 'b1-a2-subordinate-clause-review',
        explanation: 'Der Nebensatz nennt eine Tatsache, keine offene Frage. Deshalb dass und nicht ob.' },
      { number: 7, options: ['über', 'auf', 'an'], correctIndex: 0,
        tests: 'sich freuen über gegen auf', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich freuen über gilt der Sache selbst, sich freuen auf etwas Kommendem. Die Stunde ist gemeint, nicht die Vorfreude.' },
      { number: 8, options: ['auf', 'zu', 'für'], correctIndex: 2,
        tests: 'sich entscheiden für', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich entscheiden steht fest mit für + Akkusativ.' },
      { number: 9, options: ['auf', 'an', 'über'], correctIndex: 0,
        tests: 'sich verlassen auf', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich verlassen auf + Akkusativ heißt: jemandem vertrauen.' },
      { number: 10, options: ['Worauf', 'Woran', 'Wovon'], correctIndex: 1,
        tests: 'Fragewort wo(r)- zum Verb', topicId: 'b1-da-wo-compounds',
        explanation: 'Das Verb ist denken an, also lautet die Frage nach einer Sache Woran. Das r steht, weil an mit Vokal beginnt.' },
      { number: 11, options: ['An', 'Auf', 'Über'], correctIndex: 0,
        tests: 'Präposition in der Kurzantwort', topicId: 'b1-da-wo-compounds',
        explanation: 'Die Antwort behält die Präposition des Verbs: An nichts.' },
      { number: 12, options: ['davon', 'daran', 'darin'], correctIndex: 2,
        tests: 'da(r)- passend zum Verb', topicId: 'b1-da-wo-compounds',
        explanation: 'Es heißt liegen in, also darin. Das r steht wieder wegen des Vokals am Anfang.' },
    ],
  },
  {
    id: 'cloze-b1-12',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Wann treffen wir uns?',
    instruction: 'Lesen Sie die Nachricht. Welches Wort (a, b oder c) passt in die Lücken 1 bis 12?',
    minutes: 10,
    focus: 'Zeitangaben mit Präposition: am, im, ab, bis, seit, vor, in, während, innerhalb.',
    text: `Hallo Jonas,

wir wollen uns unbedingt treffen, bevor du umziehst. Passt es dir {{1}} Samstag?
Ich habe erst {{2}} 18 Uhr Zeit, vorher bin ich noch im Training.

{{3}} zwei Wochen fängt mein neuer Kurs an, danach wird es schwierig.
{{4}} des Kurses habe ich nur noch abends frei.

Kannst du mir {{5}} Mittwoch Bescheid geben? Dann reserviere ich einen Tisch.
Das Lokal ist {{6}} der Woche meistens leer, nur am Wochenende ist viel los.

{{7}} drei Jahren gehen wir da hin, und das Essen ist immer noch gut.
{{8}} einer halben Stunde sind wir dort, mit dem Rad geht es schneller als mit dem Bus.

{{9}} September ziehst du dann wirklich weg? Ich kann es kaum glauben.
Melde dich bitte {{10}} spätestens Donnerstag, sonst rufe ich dich einfach an.

Und noch etwas: {{11}} deinem Umzug helfe ich dir gern beim Packen.
{{12}} Montag habe ich Urlaub, da bin ich völlig flexibel.

Liebe Grüße
Marie`,
    gaps: [
      { number: 1, options: ['im', 'am', 'um'], correctIndex: 1,
        tests: 'Wochentag mit an', topicId: 'a2-dative-prepositions',
        explanation: 'Wochentage stehen mit an, zusammengezogen zu am: am Samstag.' },
      { number: 2, options: ['ab', 'in', 'seit'], correctIndex: 0,
        tests: 'ab als Beginn', topicId: 'a2-dative-prepositions',
        explanation: 'ab nennt den Zeitpunkt, von dem an etwas gilt: ab 18 Uhr. seit blickt zurück.' },
      { number: 3, options: ['Vor', 'Nach', 'In'], correctIndex: 2,
        tests: 'in für die Zukunft', topicId: 'a2-dative-prepositions',
        explanation: 'in zwei Wochen heißt: zwei Wochen ab jetzt. vor zwei Wochen wäre Vergangenheit.' },
      { number: 4, options: ['Vor', 'Während', 'Seit'], correctIndex: 1,
        tests: 'während + Genitiv', topicId: 'b1-genitive-intro-articles',
        explanation: 'während nennt den Zeitraum, in dem etwas gilt, und steht mit dem Genitiv.' },
      { number: 5, options: ['bis', 'seit', 'ab'], correctIndex: 0,
        tests: 'bis als Frist', topicId: 'a2-accusative-prepositions',
        explanation: 'bis nennt den spätesten Zeitpunkt. Danach ist es zu spät.' },
      { number: 6, options: ['während', 'unter', 'zwischen'], correctIndex: 0,
        tests: 'während der Woche', topicId: 'b1-genitive-intro-articles',
        explanation: 'während der Woche ist eine feste Wendung und meint die Werktage.' },
      { number: 7, options: ['Vor', 'Seit', 'In'], correctIndex: 1,
        tests: 'seit für Andauerndes', topicId: 'a2-dative-prepositions',
        explanation: 'seit drei Jahren heißt: Es begann vor drei Jahren und gilt bis heute.' },
      { number: 8, options: ['Innerhalb', 'Außerhalb', 'Gegen'], correctIndex: 0,
        tests: 'innerhalb + Genitiv', topicId: 'b1-genitive-intro-articles',
        explanation: 'innerhalb einer halben Stunde heißt: in weniger als dreißig Minuten.' },
      { number: 9, options: ['Am', 'Um', 'Im'], correctIndex: 2,
        tests: 'Monat mit in', topicId: 'a2-dative-prepositions',
        explanation: 'Monate stehen mit in, zusammengezogen zu im: im September.' },
      { number: 10, options: ['bis', 'seit', 'nach'], correctIndex: 0,
        tests: 'bis spätestens', topicId: 'a2-accusative-prepositions',
        explanation: 'bis spätestens Donnerstag verschärft die Frist. seit passt nicht zu einer Bitte.' },
      { number: 11, options: ['Seit', 'Vor', 'Nach'], correctIndex: 1,
        tests: 'vor als früherer Zeitpunkt', topicId: 'a2-dative-prepositions',
        explanation: 'Gepackt wird vor dem Umzug. nach dem Umzug wäre zum Helfen zu spät.' },
      { number: 12, options: ['Ab', 'Um', 'Gegen'], correctIndex: 0,
        tests: 'ab als Beginn eines Zeitraums', topicId: 'a2-dative-prepositions',
        explanation: 'Ab Montag heißt: von Montag an. um und gegen nennen eine Uhrzeit.' },
    ],
  },
  {
    id: 'cloze-b1-13',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Aktiv oder Passiv?',
    instruction: 'Welche Form passt besser in die Situation? Wählen Sie a, b oder c.',
    minutes: 10,
    focus: 'Wann das Passiv besser passt als das Aktiv — und wann genau umgekehrt.',
    text: `Protokoll der Hausversammlung

1. Hof und Schrank
Der Umsonstschrank {{1}} weiterhin gut genutzt. Wer ihn gebaut hat, weiß niemand mehr;
er {{2}} vor zwei Jahren aufgestellt. Frau Demir sagt: „Ich {{3}} den Schrank jede Woche."
Das ist wichtig, denn sonst muss er von der Hausverwaltung {{4}}.

2. Müll
Die Papiertonnen {{5}} zurzeit nur alle vier Wochen geleert. Herr Kowalski fragt,
ob jemand bei der Stadt {{6}} kann. Herr Baum meldet sich: „Ich {{7}} dort morgen an."

3. Fahrradstellplätze
Vor dem Haus {{8}} im Frühjahr neue Stellplätze gebaut worden.
Sie dürfen nicht von Autos {{9}} werden. Der Hausmeister {{10}} das kontrollieren.

4. Nächste Schritte
Das Protokoll {{11}} bis Freitag an alle verschickt.
Wer Punkte für die nächste Sitzung hat, {{12}} sie bitte bis Monatsende.`,
    gaps: [
      { number: 1, options: ['wird', 'ist', 'hat'], correctIndex: 0,
        tests: 'Passiv, weil der Handelnde egal ist', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Wer den Schrank nutzt, ist unwichtig. Genau dafür gibt es das Passiv.' },
      { number: 2, options: ['ist', 'wurde', 'hat'], correctIndex: 1,
        tests: 'Passiv Präteritum ohne Agens', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Der Handelnde ist unbekannt und der Zeitpunkt liegt zurück: wurde aufgestellt.' },
      { number: 3, options: ['werde', 'putze', 'bin'], correctIndex: 1,
        tests: 'Aktiv, weil die Person zählt', topicId: 'b1-man-vs-passive',
        explanation: 'Frau Demir betont, dass sie selbst es tut. Das Passiv würde genau das verstecken.' },
      { number: 4, options: ['putzen', 'geputzt werden', 'putzt werden'], correctIndex: 1,
        tests: 'Infinitiv Passiv nach Modalverb', topicId: 'b1-passive-with-modals',
        explanation: 'Nach muss steht der Infinitiv Passiv: geputzt werden.' },
      { number: 5, options: ['wird', 'werden', 'worden'], correctIndex: 1,
        tests: 'Passiv Präsens im Plural', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Die Tonnen sind Plural, also werden geleert.' },
      { number: 6, options: ['anruft', 'anrufen', 'angerufen'], correctIndex: 1,
        tests: 'Aktiv nach Modalverb', topicId: 'b1-man-vs-passive',
        explanation: 'Hier soll eine bestimmte Person handeln, also Aktiv: ob jemand anrufen kann.' },
      { number: 7, options: ['rufe', 'werde', 'bin'], correctIndex: 0,
        tests: 'Aktiv bei einer Zusage', topicId: 'b1-man-vs-passive',
        explanation: 'Wer etwas zusagt, sagt es im Aktiv: Ich rufe dort an.' },
      { number: 8, options: ['ist', 'sind', 'haben'], correctIndex: 1,
        tests: 'Passiv Perfekt im Plural', topicId: 'b1-passive-perfect',
        explanation: 'Stellplätze ist Plural: sind gebaut worden. Das Passiv Perfekt nimmt immer sein.' },
      { number: 9, options: ['besetzt', 'besetzen', 'gebesetzt'], correctIndex: 0,
        tests: 'Partizip II im Passiv', topicId: 'b1-passive-with-modals',
        explanation: 'dürfen nicht besetzt werden — das Passiv braucht das Partizip II.' },
      { number: 10, options: ['wird', 'soll', 'ist'], correctIndex: 1,
        tests: 'Aktiv mit Modalverb', topicId: 'b1-man-vs-passive',
        explanation: 'Der Hausmeister ist genannt und handelt selbst, also Aktiv: soll das kontrollieren.' },
      { number: 11, options: ['wird', 'ist', 'hat'], correctIndex: 0,
        tests: 'Passiv für Abläufe', topicId: 'b1-passive-present-praeteritum',
        explanation: 'Wer verschickt, ist unwichtig — typisch für ein Protokoll: wird verschickt.' },
      { number: 12, options: ['wird geschickt', 'schickt', 'ist geschickt'], correctIndex: 1,
        tests: 'Aktiv bei einer Aufforderung', topicId: 'b1-man-vs-passive',
        explanation: 'Die Aufforderung richtet sich an eine Person, die handeln soll: Wer Punkte hat, schickt sie.' },
    ],
  },
  {
    id: 'cloze-b1-14',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Der Verein stellt sich vor',
    instruction: 'Welche Präposition passt? Wählen Sie a, b oder c.',
    minutes: 10,
    focus: 'Verben mit fester Präposition und der Fall, den sie verlangen.',
    text: `Unser Sportverein

In unserem Verein nehmen 17 Frauen regelmäßig {{1}} Training teil.
Wir sind ein gutes Team, und jede kann sich {{2}} die andere verlassen.

Unsere Trainerin engagiert sich sehr {{3}} den Frauenfußball und setzt sich {{4}} bessere Trainingszeiten ein.
Deshalb verfügt unsere Mannschaft inzwischen {{5}} mehrere Sponsoren.

Das Geld investieren wir {{6}} unsere Ausrüstung. So entstand auch der neue Platz,
auf dem wir uns optimal {{7}} wichtige Spiele vorbereiten können.

Natürlich streiten wir uns auch mal {{8}} den Trainingsplan.
Am Ende einigen wir uns aber immer, und niemand ärgert sich lange {{9}} eine Entscheidung.

Wir freuen uns schon {{10}} die neue Saison und rechnen {{11}} ein paar Siegen.
Wenn du Interesse hast: Melde dich einfach {{12}} unserer Trainerin.`,
    gaps: [
      { number: 1, options: ['an', 'am', 'im'], correctIndex: 1,
        tests: 'teilnehmen an + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'teilnehmen an + Dativ, hier zusammengezogen: am Training teilnehmen.' },
      { number: 2, options: ['an', 'auf', 'über'], correctIndex: 1,
        tests: 'sich verlassen auf + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich verlassen steht fest mit auf + Akkusativ.' },
      { number: 3, options: ['für', 'um', 'an'], correctIndex: 0,
        tests: 'sich engagieren für', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich engagieren für + Akkusativ heißt: sich für eine Sache einsetzen.' },
      { number: 4, options: ['auf', 'für', 'zu'], correctIndex: 1,
        tests: 'sich einsetzen für', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich einsetzen für + Akkusativ. Dieselbe Präposition wie bei sich engagieren.' },
      { number: 5, options: ['über', 'auf', 'an'], correctIndex: 0,
        tests: 'verfügen über + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'verfügen über + Akkusativ heißt: etwas haben, worüber man bestimmen kann.' },
      { number: 6, options: ['für', 'in', 'auf'], correctIndex: 1,
        tests: 'investieren in + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'investieren in + Akkusativ beantwortet die Frage wohin das Geld fließt.' },
      { number: 7, options: ['auf', 'für', 'an'], correctIndex: 0,
        tests: 'sich vorbereiten auf', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich vorbereiten auf + Akkusativ. für ist hier der häufigste Fehler.' },
      { number: 8, options: ['über', 'um', 'an'], correctIndex: 0,
        tests: 'sich streiten über', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich streiten über + Akkusativ nennt das Thema des Streits.' },
      { number: 9, options: ['auf', 'über', 'an'], correctIndex: 1,
        tests: 'sich ärgern über', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich ärgern über + Akkusativ nennt den Grund für den Ärger.' },
      { number: 10, options: ['über', 'an', 'auf'], correctIndex: 2,
        tests: 'sich freuen auf für Kommendes', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Die Saison kommt erst noch, also sich freuen auf. über gilt für Vergangenes.' },
      { number: 11, options: ['auf', 'mit', 'an'], correctIndex: 1,
        tests: 'rechnen mit + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'rechnen mit + Dativ heißt: etwas erwarten.' },
      { number: 12, options: ['an', 'bei', 'zu'], correctIndex: 1,
        tests: 'sich melden bei + Dativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich melden bei + Dativ nennt die Person, bei der man sich meldet.' },
    ],
  },
  {
    id: 'cloze-b1-15',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Ein Großvater erzählt',
    instruction: 'Welche Form passt? Wählen Sie a, b oder c.',
    minutes: 10,
    focus: 'Die drei Vergangenheitsformen im Zusammenspiel: Perfekt, Präteritum und Plusquamperfekt.',
    text: `Meine Eltern {{1}} damals eine kleine Bäckerei bei uns im Dorf.
Dort {{2}} ich schon als Schulkind {{3}}, und ich {{4}} nicht, dass ich das mein Leben lang machen würde.

Aber dann {{5}} ich die Ausbildung zum Bäcker gemacht. Meine Frau und ich, wir {{6}} uns
schon in der Schule kennengelernt. Nachdem wir {{7}}, übernahm ich die Bäckerei.

Heute sind unsere Kinder erwachsen, und die Bäckerei gibt es immer noch.
Mittlerweile {{8}} meine Tochter das Geschäft übernommen und das Konzept geändert:
Sie verkauft nur noch Bio-Backwaren.

Ich {{9}} nie viel Urlaub, aber ich war zufrieden. Meine Großmutter {{10}} fünf Kinder,
und ihr Mann war früh gestorben. Sie stand morgens um fünf auf und nähte bis spät in die Nacht.
Nachdem sie alles {{11}}, ging sie noch in den Garten.
Wenn ich heute daran denke, {{12}} ich, wie leicht wir es haben.`,
    gaps: [
      { number: 1, options: ['haben', 'hatten', 'hatte'], correctIndex: 1,
        tests: 'Präteritum von haben im Plural', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'haben steht auch in der gesprochenen Sprache im Präteritum: Meine Eltern hatten.' },
      { number: 2, options: ['habe', 'bin', 'war'], correctIndex: 0,
        tests: 'Perfekt mit haben', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'arbeiten nimmt haben. Das Partizip steht am Satzende.' },
      { number: 3, options: ['gearbeitet', 'arbeitete', 'arbeiten'], correctIndex: 0,
        tests: 'Partizip II regelmäßig', topicId: 'a2-perfekt-depth',
        explanation: 'ge + arbeit + et, weil der Stamm auf -t endet.' },
      { number: 4, options: ['dachte', 'denkte', 'gedacht'], correctIndex: 0,
        tests: 'Präteritum eines Mischverbs', topicId: 'a2-mixed-verbs',
        explanation: 'denken ist ein Mischverb: dachte, gedacht. denkte gibt es nicht.' },
      { number: 5, options: ['habe', 'bin', 'hatte'], correctIndex: 0,
        tests: 'Perfekt in der Erzählung', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'machen nimmt haben. Beim mündlichen Erzählen steht das Perfekt.' },
      { number: 6, options: ['haben', 'hatten', 'sind'], correctIndex: 1,
        tests: 'Plusquamperfekt', topicId: 'b1-plusquamperfekt-intro',
        explanation: 'Das Kennenlernen liegt vor der Ausbildung, also Plusquamperfekt: hatten kennengelernt.' },
      { number: 7, options: ['geheiratet haben', 'geheiratet hatten', 'heirateten'], correctIndex: 1,
        tests: 'nachdem + Plusquamperfekt', topicId: 'b1-plusquamperfekt-intro',
        explanation: 'Nach nachdem steht die frühere Zeitstufe. Der Hauptsatz steht im Präteritum.' },
      { number: 8, options: ['hat', 'ist', 'hatte'], correctIndex: 0,
        tests: 'Perfekt für die jüngste Vergangenheit', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'übernehmen nimmt haben, und mittlerweile weist auf die Gegenwart hin.' },
      { number: 9, options: ['habe', 'hatte', 'bin'], correctIndex: 1,
        tests: 'Präteritum von haben', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'haben bleibt auch beim Erzählen im Präteritum: Ich hatte nie viel Urlaub.' },
      { number: 10, options: ['hat', 'hatte', 'ist'], correctIndex: 1,
        tests: 'Präteritum von haben in der Erzählung', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'Wieder haben im Präteritum, hier über die Großmutter.' },
      { number: 11, options: ['geputzt hatte', 'geputzt hat', 'putzte'], correctIndex: 0,
        tests: 'nachdem + Plusquamperfekt', topicId: 'b1-plusquamperfekt-intro',
        explanation: 'Das Putzen kommt vor dem Gang in den Garten, also Plusquamperfekt.' },
      { number: 12, options: ['wusste', 'weiß', 'gewusst'], correctIndex: 1,
        tests: 'Gegenwart nach einer Rückschau', topicId: 'a2-mixed-verbs',
        explanation: 'Der Satz beginnt mit heute, also Präsens: weiß ich.' },
    ],
  },
  {
    id: 'cloze-b1-16',
    skill: 'sprachbausteine',
    level: 'B1',
    title: 'Ein Jahr im Verein',
    instruction: 'Welche Präposition passt? Wählen Sie a, b oder c.',
    minutes: 10,
    focus: 'Verben mit fester Präposition: sich kümmern um, hoffen auf, gehören zu, sich engagieren für.',
    text: `Liebe Mitglieder,

ein Jahr ist vorbei, und ich möchte kurz zurückblicken.

Seit Januar kümmere ich mich {{1}} die Öffentlichkeitsarbeit des Vereins.
Ich habe mich lange {{2}} dem Thema befasst, bevor ich angefangen habe.

Unser Verein gehört inzwischen {{3}} den größten im Stadtteil.
Viele von Ihnen engagieren sich {{4}} die Nachbarschaft, und dafür danke ich Ihnen.

Besonders freue ich mich {{5}} das gelungene Sommerfest im Juli.
Und ich freue mich schon jetzt {{6}} das nächste im kommenden Jahr.

Im Herbst haben wir uns {{7}} eine neue Satzung geeinigt.
Wir hoffen {{8}} eine schnelle Genehmigung durch die Stadt.

Für das Frühjahr bereiten wir uns {{9}} ein größeres Projekt vor.
Wir rechnen {{10}} etwa hundert Teilnehmenden.

Wer mitmachen möchte, wende sich bitte {{11}} mich.
Sie können sich {{12}} uns verlassen: Wir melden uns bei jeder Anfrage.

Herzliche Grüße
Ihre Vorsitzende`,
    gaps: [
      { number: 1, options: ['für', 'um', 'auf'], correctIndex: 1,
        tests: 'sich kümmern um + Akkusativ', topicId: 'a2-verbs-with-prepositions',
        explanation: 'sich kümmern steht fest mit um. für ist der häufigste Fehler.' },
      { number: 2, options: ['mit', 'über', 'an'], correctIndex: 0,
        tests: 'sich befassen mit + Dativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich befassen mit + Dativ, genau wie sich beschäftigen mit.' },
      { number: 3, options: ['an', 'zu', 'in'], correctIndex: 1,
        tests: 'gehören zu + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'gehören zu heißt: einer Gruppe angehören. Ohne zu hieße es: Eigentum sein.' },
      { number: 4, options: ['mit', 'für', 'in'], correctIndex: 1,
        tests: 'sich engagieren für + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich engagieren steht immer mit für, nie mit mit.' },
      { number: 5, options: ['über', 'auf', 'an'], correctIndex: 0,
        tests: 'sich freuen über für Vergangenes', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Das Fest war im Juli, ist also vorbei: sich freuen über.' },
      { number: 6, options: ['über', 'auf', 'für'], correctIndex: 1,
        tests: 'sich freuen auf für Kommendes', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Das nächste Fest kommt erst: sich freuen auf.' },
      { number: 7, options: ['über', 'auf', 'mit'], correctIndex: 1,
        tests: 'sich einigen auf + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich einigen auf nennt das Ergebnis. sich streiten über nennt das Thema.' },
      { number: 8, options: ['auf', 'für', 'über'], correctIndex: 0,
        tests: 'hoffen auf + Akkusativ', topicId: 'a2-verbs-with-prepositions',
        explanation: 'hoffen steht fest mit auf.' },
      { number: 9, options: ['für', 'auf', 'zu'], correctIndex: 1,
        tests: 'sich vorbereiten auf + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich vorbereiten auf, obwohl das Englische hier for nimmt.' },
      { number: 10, options: ['auf', 'mit', 'für'], correctIndex: 1,
        tests: 'rechnen mit + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'rechnen mit heißt: etwas erwarten.' },
      { number: 11, options: ['an', 'auf', 'zu'], correctIndex: 0,
        tests: 'sich wenden an + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich wenden an + Akkusativ nennt die Person, die man anspricht.' },
      { number: 12, options: ['an', 'auf', 'bei'], correctIndex: 1,
        tests: 'sich verlassen auf + Akkusativ', topicId: 'b1-reflexive-verbs-with-prepositions',
        explanation: 'sich verlassen auf + Akkusativ heißt: jemandem vertrauen.' },
    ],
  },
  {
    id: 'cloze-b2-07',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Neu in Berlin',
    instruction: 'Welches Wort passt? Wählen Sie a, b oder c.',
    minutes: 12,
    focus: 'Kapitel 1: Reflexivpronomen im Dativ und Akkusativ, Relativpronomen, Konnektoren und Verben mit fester Präposition.',
    text: `Liebe Nina,

schön, dass du nach Berlin ziehen willst. Du wirst hier eine Menge interessanter Menschen kennenlernen. Mach {{1}} keine Gedanken, es gibt wirklich viele Möglichkeiten, nette Leute zu treffen.

{{2}} kennst du ja schon mich, und das ist ein guter Anfang. Gib mir einfach Bescheid, wenn du da bist, dann mache ich dich gern mit meinen Freunden bekannt.

Du könntest auch ein Online-Netzwerk für Neuankömmlinge nutzen und dort Leute kennenlernen, mit {{3}} du etwas unternehmen kannst. Oder du wirst Mitglied in einem Verein. {{4}} man ein gemeinsames Hobby hat, hat man gleich ein Gesprächsthema.

Hast du eigentlich schon ein Zimmer gefunden? Ich frage nur, {{5}} in der anderen WG in unserem Haus nächsten Monat ein Zimmer frei wird. Eine Bewohnerin geht für zwei Semester in die USA, {{6}} ist das Zimmer nur für ein Jahr zu haben.

Wenn du Interesse hast, {{7}} ich dir die Kontaktdaten schicken.

Unsere Hausgemeinschaft ist übrigens super. Wir kümmern uns gemeinsam {{8}} eine ältere Nachbarin im Haus.

Ich habe mich von Anfang an wohl gefühlt und kann {{9}} gar nicht mehr vorstellen, woanders zu wohnen.

Aber vielleicht hast du ja schon etwas anderes gefunden, dann {{10}} ich gar nicht mehr so viel Werbung zu machen.

Ich freue mich schon jetzt {{11}} deinen Umzug. Melde {{12}} einfach!

Liebe Grüße
Anna`,
    gaps: [
      {
        number: 1, options: ['dich', 'dir', 'sich'], correctIndex: 1,
        tests: 'Reflexivpronomen im Dativ',
        topicId: 'a2-reflexive-pronouns-cases',
        explanation: 'sich Gedanken machen hat schon ein Akkusativobjekt (Gedanken), also steht das Reflexivpronomen im Dativ: Mach dir keine Gedanken.',
      },
      {
        number: 2, options: ['Außerdem', 'Zwar', 'Wirklich'], correctIndex: 0,
        tests: 'Konnektor: eine weitere Information anfügen',
        topicId: 'a2-adverbial-connectors',
        explanation: 'Außerdem fügt ein weiteres Argument an. zwar müsste ein aber folgen, und wirklich verbindet gar nichts.',
      },
      {
        number: 3, options: ['den', 'denen', 'die'], correctIndex: 1,
        tests: 'Relativpronomen im Dativ Plural',
        topicId: 'b1-relative-dative-plural',
        explanation: 'mit verlangt den Dativ, und Leute ist Plural. Im Dativ Plural heißt das Relativpronomen denen.',
      },
      {
        number: 4, options: ['Wenn', 'Darüber', 'Worüber'], correctIndex: 0,
        tests: 'Nebensatz mit wenn',
        topicId: 'b2-subordinate-clause-types',
        explanation: 'Der Satz nennt eine Bedingung, und das Verb steht am Ende: Wenn man ein gemeinsames Hobby hat.',
      },
      {
        number: 5, options: ['denn', 'weil', 'sodass'], correctIndex: 1,
        tests: 'weil im Nebensatz, Verb am Ende',
        topicId: 'b2-subordinate-clause-types',
        explanation: 'Nach weil steht das Verb am Ende: … weil ein Zimmer frei wird. Nach denn folgt die normale Wortstellung.',
      },
      {
        number: 6, options: ['obwohl', 'deshalb', 'trotzdem'], correctIndex: 1,
        tests: 'Konnektor: Folge',
        topicId: 'a2-adverbial-connectors',
        explanation: 'Sie geht weg, also ist das Zimmer frei — das ist eine Folge. obwohl und trotzdem drücken das Gegenteil aus.',
      },
      {
        number: 7, options: ['konnte', 'kann', 'könnte'], correctIndex: 2,
        tests: 'Konjunktiv II als höfliches Angebot',
        topicId: 'b1-konjunktiv-ii-polite',
        explanation: 'Der Konjunktiv II macht das Angebot höflich und unverbindlich: … könnte ich dir die Kontaktdaten schicken.',
      },
      {
        number: 8, options: ['für', 'mit', 'um'], correctIndex: 2,
        tests: 'Verb mit fester Präposition: sich kümmern um',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'sich kümmern steht fest mit um + Akkusativ: Wir kümmern uns um eine ältere Nachbarin.',
      },
      {
        number: 9, options: ['mir', 'mich', 'mein'], correctIndex: 0,
        tests: 'sich etwas vorstellen — Reflexivpronomen im Dativ',
        topicId: 'a2-reflexive-pronouns-cases',
        explanation: 'sich etwas vorstellen steht im Dativ, weil etwas schon der Akkusativ ist: Ich kann mir nicht vorstellen, …',
      },
      {
        number: 10, options: ['brauche', 'muss', 'will'], correctIndex: 0,
        tests: 'brauchen + nicht … zu + Infinitiv',
        topicId: 'a2-brauchen',
        explanation: 'Verneint heißt müssen im Alltag brauchen … nicht zu: … dann brauche ich nicht mehr so viel Werbung zu machen.',
      },
      {
        number: 11, options: ['auf', 'über', 'für'], correctIndex: 0,
        tests: 'sich freuen auf (Zukunft) gegen sich freuen über (Vergangenheit)',
        topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Der Umzug liegt in der Zukunft, deshalb sich freuen auf. Über etwas freut man sich, wenn es schon passiert ist.',
      },
      {
        number: 12, options: ['dir', 'dich', 'sich'], correctIndex: 1,
        tests: 'sich melden — Reflexivpronomen im Akkusativ',
        topicId: 'a2-reflexive-verbs-core',
        explanation: 'sich melden hat kein weiteres Objekt, also steht das Reflexivpronomen im Akkusativ: Melde dich!',
      },
    ],
  },
  {
    id: 'cloze-b2-08',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Auf der Party — welches Verb?',
    instruction: 'Welches Verb passt? Wählen Sie a, b oder c.',
    minutes: 11,
    focus: 'Kapitel 1: Verben rund um Begegnungen, die einander sehr ähnlich sehen — vorstellen und darstellen, grüßen und begrüßen, kennen und erkennen.',
    text: `Gestern war ich auf der Geburtstagsfeier von Laura.

Als ich ankam, hat mich Laura an der Tür {{1}} und mir gleich ein Getränk in die Hand gedrückt.

Dann wollte sie mir unbedingt ihre Schwester {{2}}: „Das ist Valerie."

Valerie und ich haben uns lange {{3}} — über Arbeit, über Berlin, über alles Mögliche.

Irgendwann kam Matteo dazu. Ich soll dich ganz herzlich von ihm {{4}}, sagte er zu Valerie.

Übrigens: Pina war auch da. Ich habe sie zuerst gar nicht {{5}} — sie hat jetzt eine ganz andere Frisur.

Alicja hat sich schon ewig nicht mehr bei mir {{6}}. Sie war gestern auch nicht da.

Später hat mich ein Typ von der anderen Seite des Raums {{7}}. Ich hatte keine Ahnung, wer das war.

Am Ende haben wir uns für nächste Woche {{8}}. Ich hoffe, niemand muss wieder {{9}}.

Das Beste an solchen Abenden ist, dass man ganz nebenbei neue Leute {{10}}.

Und ich habe festgestellt: Wenn man einfach jemanden {{11}}, ist der erste Schritt schon getan.

Ich muss zugeben, ich habe mich am Anfang etwas {{12}} — aber das hat sich schnell gelegt.`,
    gaps: [
      {
        number: 1, options: ['begrüßt', 'gegrüßt', 'gegrüßt hat'], correctIndex: 0,
        tests: 'begrüßen (jemanden empfangen) gegen grüßen (Hallo sagen)',
        topicId: 'b2-meaning-differences',
        explanation: 'begrüßen heißt jemanden empfangen, wenn er ankommt. grüßen ist nur der Gruß im Vorbeigehen.',
      },
      {
        number: 2, options: ['darstellen', 'vorstellen', 'herstellen'], correctIndex: 1,
        tests: 'jdn. vorstellen gegen etw. darstellen',
        topicId: 'b2-meaning-differences',
        explanation: 'Menschen stellt man einander vor. darstellen heißt zeigen oder verkörpern, etwa eine Rolle im Theater.',
      },
      {
        number: 3, options: ['unterhalten', 'gehalten', 'behalten'], correctIndex: 0,
        tests: 'sich unterhalten',
        topicId: 'a2-reflexive-verbs-core',
        explanation: 'sich unterhalten heißt miteinander reden. Es ist immer reflexiv.',
      },
      {
        number: 4, options: ['begrüßen', 'grüßen', 'ansprechen'], correctIndex: 1,
        tests: 'jdn. von jdm. grüßen',
        topicId: 'b2-meaning-differences',
        explanation: 'Einen Gruß richtet man aus: Ich soll dich von Matteo grüßen. begrüßen ginge hier nicht, denn Matteo ist nicht da.',
      },
      {
        number: 5, options: ['gekannt', 'erkannt', 'bekannt'], correctIndex: 1,
        tests: 'erkennen (wiedererkennen) gegen kennen',
        topicId: 'b2-meaning-differences',
        explanation: 'Er kennt Pina natürlich — er hat sie nur wegen der Frisur nicht wiedererkannt. Dafür steht erkennen.',
      },
      {
        number: 6, options: ['gemeldet', 'mitgeteilt', 'gemerkt'], correctIndex: 0,
        tests: 'sich melden (Kontakt aufnehmen)',
        topicId: 'a2-reflexive-verbs-core',
        explanation: 'sich melden heißt von sich hören lassen. mitteilen bräuchte ein Objekt: Sie hat mir etwas mitgeteilt.',
      },
      {
        number: 7, options: ['gelächelt', 'angelächelt', 'ausgelacht'], correctIndex: 1,
        tests: 'anlächeln (jemanden anlächeln) gegen lächeln',
        topicId: 'b1-verb-prefixes-system',
        explanation: 'anlächeln richtet sich an eine Person und hat ein Akkusativobjekt. lächeln hat keines, auslachen wäre unfreundlich.',
      },
      {
        number: 8, options: ['verabredet', 'abgesagt', 'vereinbart'], correctIndex: 0,
        tests: 'sich verabreden',
        topicId: 'a2-reflexive-verbs-core',
        explanation: 'Personen verabreden sich miteinander. Einen Termin dagegen vereinbart man.',
      },
      {
        number: 9, options: ['zusagen', 'absagen', 'aussagen'], correctIndex: 1,
        tests: 'absagen (einen Termin nicht wahrnehmen)',
        topicId: 'b1-verb-prefixes-system',
        explanation: 'absagen heißt, ein geplantes Treffen doch nicht stattfinden zu lassen.',
      },
      {
        number: 10, options: ['kennenlernt', 'kennenlernen', 'kennlernt'], correctIndex: 0,
        tests: 'kennenlernen im Nebensatz, Verb am Ende',
        topicId: 'b2-subordinate-clause-types',
        explanation: 'Nach dass steht das konjugierte Verb am Ende: … dass man neue Leute kennenlernt.',
      },
      {
        number: 11, options: ['anspricht', 'ausspricht', 'bespricht'], correctIndex: 0,
        tests: 'jdn. ansprechen',
        topicId: 'b1-verb-prefixes-system',
        explanation: 'jemanden ansprechen heißt, das Gespräch zu beginnen. besprechen bräuchte ein Thema als Objekt.',
      },
      {
        number: 12, options: ['überwunden', 'überrumpelt', 'überredet'], correctIndex: 1,
        tests: 'sich überrumpelt fühlen',
        topicId: 'b2-meaning-differences',
        explanation: 'überrumpelt heißt überfahren, ohne Zeit zum Nachdenken — genau das Gefühl am Anfang eines fremden Abends.',
      },
    ],
  },
  {
    id: 'cloze-b2-09',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Ein Anschreiben',
    instruction: 'Welches Wort passt? Wählen Sie a, b oder c.',
    minutes: 12,
    focus: 'Kapitel 2, Modul 2: die festen Wendungen eines Bewerbungsanschreibens und die Verben, die sich sehr ähnlich sehen.',
    text: `Sehr geehrte Frau Polster,

Ihr Unternehmen ist mir rund um das Thema Wohntrends sehr positiv {{1}}. Nun suchen Sie einen Social-Media-Manager, der Ihre Angebote in den digitalen Netzwerken präsentiert.

Da ich mich beruflich {{2}} möchte, bin ich auf der Suche nach einer neuen Herausforderung. An dieser Stelle {{3}} mich besonders die unterschiedlichen Aufgaben.

Seit drei Jahren bin ich als Projektleiter in einer Agentur {{4}} und bringe meine Erfahrungen aus diesem Bereich gern in Ihr Unternehmen ein.

Bereits während meines Studiums arbeitete ich für mehrere Start-ups und {{5}} dabei viele Möglichkeiten kennen, Produkte in den sozialen Medien zu präsentieren.

Ich {{6}} mehrere Sprachen auf hohem Niveau und arbeite gern mit Menschen unterschiedlicher Herkunft zusammen.

Von der Tätigkeit in Ihrem Unternehmen {{7}} ich mir innovative berufliche Themenfelder. Von meinen Fähigkeiten {{8}} ich Sie gern in einem persönlichen Gespräch.

Ab dem 1. Juli kann ich Ihnen meine Mitarbeit {{9}}.

Über eine Einladung zu einem persönlichen Vorstellungsgespräch {{10}} ich mich sehr.

Mit freundlichen Grüßen
Damian Tauber`,
    gaps: [
      { number: 1, options: ['aufgefallen', 'angefallen', 'eingefallen'], correctIndex: 0,
        tests: 'jdm. auffallen — einen Eindruck hinterlassen', topicId: 'b1-verb-prefixes-system',
        explanation: 'Etwas fällt jemandem auf, wenn es bemerkt wird. einfallen heißt: eine Idee haben.' },
      { number: 2, options: ['verwandeln', 'verändern', 'verwechseln'], correctIndex: 1,
        tests: 'sich beruflich verändern', topicId: 'b2-meaning-differences',
        explanation: 'sich verändern heißt hier: die Stelle wechseln. verwandeln wäre eine Verwandlung in etwas anderes.' },
      { number: 3, options: ['passen', 'reizen', 'gefallen'], correctIndex: 1,
        tests: 'jdn. an etw. reizen', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'An einer Stelle reizt einen etwas. Das ist die feste Wendung im Anschreiben.' },
      { number: 4, options: ['tätig', 'arbeitend', 'beschäftigt'], correctIndex: 0,
        tests: 'tätig sein in/bei + Dativ', topicId: 'b2-verb-patterns-advanced',
        explanation: 'tätig sein ist die formelle Wendung für arbeiten und passt in ein Anschreiben.' },
      { number: 5, options: ['lernte', 'kannte', 'wusste'], correctIndex: 0,
        tests: 'etwas kennenlernen im Präteritum', topicId: 'b1-irregular-praeteritum',
        explanation: 'kennenlernen wird getrennt: lernte … kennen. kannte hieße: schon vorher gewusst.' },
      { number: 6, options: ['beherrsche', 'herrsche', 'verstehe'], correctIndex: 0,
        tests: 'eine Sprache beherrschen', topicId: 'b2-meaning-differences',
        explanation: 'Eine Sprache beherrscht man. herrschen allein bedeutet regieren.' },
      { number: 7, options: ['verspreche', 'erhoffe', 'erwarte'], correctIndex: 1,
        tests: 'sich erhoffen von + Dativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Von der Tätigkeit erhoffe ich mir etwas. Die Wendung ist reflexiv und steht mit von.' },
      { number: 8, options: ['überzeuge', 'überrede', 'übernehme'], correctIndex: 0,
        tests: 'jdn. von etw. überzeugen', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Von etwas überzeugt man jemanden. überreden hieße: zu etwas drängen.' },
      { number: 9, options: ['anbieten', 'vorstellen', 'einstellen'], correctIndex: 0,
        tests: 'jdm. seine Mitarbeit anbieten', topicId: 'b2-verb-patterns-advanced',
        explanation: 'Die feste Schlussformel lautet: Ich kann Ihnen meine Mitarbeit anbieten.' },
      { number: 10, options: ['freue', 'erfreue', 'bedanke'], correctIndex: 0,
        tests: 'sich freuen über + Akkusativ', topicId: 'b1-verbs-with-prepositions-depth',
        explanation: 'Über eine Einladung freut man sich. bedanken bräuchte ein für.' },
    ],
  },
  {
    id: 'cloze-b2-10',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Ideen für die Verkehrswende',
    instruction: 'Partizip I oder Partizip II? Wählen Sie a, b oder c.',
    minutes: 12,
    focus: 'Kapitel 3, Modul 1: die Entscheidung zwischen Partizip I und II — und die Verben, deren Partizip II trotzdem aktiv ist.',
    text: `Wo man auch hinblickt, überall Autos, Autos, Autos. Verschiedene Städte möchten dagegen etwas tun.

Ein von der Stadt Köln {{1}} Verkehrskonzept sieht unter anderem vor, dass viele Parkplätze in der Innenstadt wegfallen. Die {{2}} freien Flächen sollen dann zum Beispiel für Fahrradstellplätze genutzt werden. Für Radfahrer und Radfahrerinnen soll die Stadt attraktiver werden, und die neu {{3}} Radwege sollen das Radfahren sicherer machen.

In München wird das {{4}} Verkehrsnetz weiter ausgebaut. {{5}} Verbindungen sollen für mehr Fahrgäste in Bus und Bahn sorgen. Ein viel {{6}} Thema ist außerdem, ob eine Seilbahn den Verkehr in der Stadt entlasten kann. Auch für außerhalb der Stadt {{7}} Menschen sollen die öffentlichen Verkehrsmittel attraktiver werden.

In der Stadt Ulm dürfen Autos in weiten Teilen nur noch 30 km/h fahren. Durch die {{8}} Geschwindigkeit nehmen Lärm und Luftverschmutzung ab. Der in den letzten Jahrzehnten {{9}} Verkehr bleibt trotzdem ein Problem. Samstags fahren alle Ulmer und Ulmerinnen kostenlos mit Bus und Straßenbahn — und die {{10}} Fahrgastzahlen geben der Stadt recht.`,
    gaps: [
      { number: 1, options: ['entwickelndes', 'entwickeltes', 'entwickelnd'], correctIndex: 1,
        tests: 'Partizip II als Adjektiv, passive Bedeutung', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Stadt hat das Konzept entwickelt, es entwickelt nicht selbst. Passiv, also Partizip II.' },
      { number: 2, options: ['gewinnenden', 'gewonnenen', 'gewinnende'], correctIndex: 1,
        tests: 'Partizip II eines starken Verbs', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Flächen wurden gewonnen. gewinnen bildet das Partizip II mit Vokalwechsel: gewonnen.' },
      { number: 3, options: ['bauenden', 'gebauten', 'bauende'], correctIndex: 1,
        tests: 'Partizip II nach einer Angabe', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Radwege wurden neu gebaut — sie bauen nichts. Passiv, also Partizip II.' },
      { number: 4, options: ['bestehende', 'bestandene', 'bestehend'], correctIndex: 0,
        tests: 'Partizip I, aktive Bedeutung', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Das Netz besteht selbst. Aktiv und gleichzeitig, also Partizip I mit Endung.' },
      { number: 5, options: ['Verbessernde', 'Verbesserte', 'Verbessern'], correctIndex: 1,
        tests: 'Partizip II ohne Artikel', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Verbindungen wurden verbessert. Ohne Artikel im Plural lautet die Endung -e.' },
      { number: 6, options: ['diskutierendes', 'diskutiertes', 'diskutierend'], correctIndex: 1,
        tests: 'Partizip II nach unbestimmtem Artikel', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Über das Thema wird diskutiert. Nach ein im Neutrum lautet die Endung -es.' },
      { number: 7, options: ['lebende', 'gelebte', 'lebend'], correctIndex: 0,
        tests: 'Partizip I in einem erweiterten Attribut', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Menschen leben selbst. Die Ergänzung außerhalb der Stadt steht davor.' },
      { number: 8, options: ['reduzierende', 'reduzierte', 'reduzierend'], correctIndex: 1,
        tests: 'Partizip II im Dativ nach durch die', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Geschwindigkeit wurde reduziert. Passiv, also Partizip II.' },
      { number: 9, options: ['wachsende', 'gewachsene', 'gewachsen'], correctIndex: 1,
        tests: 'Partizip II mit aktiver Bedeutung (sein-Perfekt)', topicId: 'b2-partizip-i-und-ii',
        explanation: 'wachsen bildet das Perfekt mit sein: der Verkehr ist gewachsen. Das Partizip II ist hier aktiv.' },
      { number: 10, options: ['steigenden', 'gestiegenen', 'gestiegene'], correctIndex: 1,
        tests: 'Partizip II Plural, sein-Perfekt', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Zahlen sind gestiegen. Nach dem Artikel im Plural lautet die Endung -en.' },
    ],
  },
  {
    id: 'cloze-b2-11',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Der Umzug — eine Mitteilung an alle',
    instruction: 'Welches Wort passt? Wählen Sie a, b oder c.',
    minutes: 12,
    focus: 'Kapitel 3, Modul 3: Gründe nennen — mit Konnektor, mit Präposition oder mit einer festen Wendung.',
    text: `Liebe Kolleginnen und Kollegen,

wie Sie wissen, zieht unsere Firma im Sommer in ein neues Gebäude um. Der Umzug findet in den Ferien statt, {{1}} dann sind viele von uns im Urlaub.

Einige von Ihnen haben gefragt, warum wir überhaupt umziehen. Wir brauchen weniger feste Arbeitsplätze, {{2}} inzwischen viele Kolleginnen und Kollegen zwei Tage pro Woche im Homeoffice arbeiten.

Das neue Gebäude liegt {{3}} der hohen Mietkosten in der Innenstadt am Stadtrand. Die Fahrt dorthin dauert {{4}} der guten Verkehrsanbindung aber nicht länger als bisher. {{5}} der veränderten Raumsituation bekommen wir außerdem mehr Besprechungsräume.

{{6}} alle Abteilungen betroffen sind, bitten wir Sie um etwas Geduld. {{7}} dessen haben wir für jede Abteilung eine Ansprechperson benannt.

{{8}} Rücksichtnahme auf unsere neuen Nachbarn beginnen die Arbeiten erst um acht Uhr. Aus diesem {{9}} kann es an den ersten Tagen im Haus etwas lauter werden.

Wir freuen uns alle auf das neue Gebäude. Direkt nebenan gibt es {{10}} einen großen Park.

Mit freundlichen Grüßen
Die Geschäftsleitung`,
    gaps: [
      { number: 1, options: ['weil', 'denn', 'da'], correctIndex: 1,
        tests: 'denn auf Position 0 mit unverändertem Hauptsatz', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Nach der Lücke folgt „dann sind viele im Urlaub" — ein Hauptsatz mit Verb auf Position 2. Das kann nur denn.' },
      { number: 2, options: ['weil', 'denn', 'nämlich'], correctIndex: 0,
        tests: 'weil mit Verb am Ende', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Das Verb arbeiten steht am Ende, also ist es ein Nebensatz. denn und nämlich passen dort nicht.' },
      { number: 3, options: ['aus', 'aufgrund', 'dank'], correctIndex: 1,
        tests: 'aufgrund + Genitiv, neutraler Grund', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Hohe Mietkosten sind kein Vorteil, also nicht dank. aus bräuchte den Dativ und einen inneren Grund.' },
      { number: 4, options: ['aus', 'dank', 'wegen'], correctIndex: 1,
        tests: 'dank + Genitiv, positiver Grund', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Eine gute Verkehrsanbindung ist ein Vorteil. Genau dafür gibt es dank.' },
      { number: 5, options: ['Aufgrund', 'Denn', 'Nämlich'], correctIndex: 0,
        tests: 'Präposition vor einem Genitiv auf Position 1', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Nach der Lücke steht ein Nomen im Genitiv, kein Satz. Also braucht es eine Präposition.' },
      { number: 6, options: ['Da', 'Denn', 'Nämlich'], correctIndex: 0,
        tests: 'da bei einem bekannten Grund, Verb am Ende', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Das Verb sind steht am Ende des ersten Teils. denn kann nicht am Satzanfang stehen, nämlich nie auf Position 1.' },
      { number: 7, options: ['Aufgrund', 'Wegen', 'Dank'], correctIndex: 0,
        tests: 'die feste Wendung aufgrund dessen', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'aufgrund dessen weist auf den Satz davor zurück. wegen dessen und dank dessen gibt es so nicht.' },
      { number: 8, options: ['Aus', 'Dank', 'Wegen'], correctIndex: 0,
        tests: 'aus + Dativ bei einer inneren Haltung', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Rücksichtnahme ist eine Haltung, kein äußerer Umstand. aus Rücksichtnahme steht ohne Artikel.' },
      { number: 9, options: ['Grund', 'Anlass', 'Zweck'], correctIndex: 0,
        tests: 'die feste Wendung aus diesem Grund', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'aus diesem Grund nennt eine Ursache. aus diesem Anlass wäre ein festlicher Anlass, kein Grund.' },
      { number: 10, options: ['nämlich', 'denn', 'deshalb'], correctIndex: 0,
        tests: 'nämlich auf Position 3', topicId: 'b2-kausale-zusammenhaenge',
        explanation: 'Der Satz begründet die Freude davor. Position 1 ist besetzt, Position 2 ist das Verb — also nämlich.' },
    ],
  },
  {
    id: 'cloze-b2-12',
    skill: 'sprachbausteine',
    level: 'B2',
    title: 'Eine Grafik beschreiben',
    instruction: 'Welches Wort passt? Wählen Sie a, b oder c.',
    minutes: 12,
    focus: 'Kapitel 3, Kommunikation in Alltag und Beruf: die Wörter, mit denen man eine Entwicklung beschreibt.',
    text: `In der Grafik geht es um die Konsumausgaben der privaten Haushalte in Deutschland von 1970 bis 2020.

Unten, in Blau, kann man sehen, dass die Ausgaben für Lebensmittel von 25 % auf 15 % {{1}} sind. Eine {{2}} Tendenz gibt es auch bei Bekleidung und Schuhen. Im Gegensatz dazu sieht man in der Mitte, dass die Ausgaben rund um das Wohnen deutlich {{3}} sind, von knapp 20 % auf über 25 %.

Neben dem Wohnen {{4}} nur die Ausgaben für Sonstiges einen Anstieg. Bei allen übrigen Bereichen liegt die {{5}} bei weniger als drei Prozentpunkten.

Man kann an der Grafik gut erkennen, dass es in den fünfzig Jahren insgesamt nur kleine {{6}} gab. Die Zahlen sind abwechselnd mal höher, mal {{7}}. Die {{8}} Zahlen lassen vermuten, dass die weitere Entwicklung ähnlich verlaufen wird.

Die Situation der Haushalte hat sich also weder deutlich verbessert noch {{9}}. Der {{10}} Anteil der Wohnkosten bleibt allerdings ein Thema, über das viel diskutiert wird.`,
    gaps: [
      { number: 1, options: ['zurückgegangen', 'zurückgekommen', 'zurückgefahren'], correctIndex: 0,
        tests: 'zurückgehen für eine sinkende Zahl', topicId: 'b1-verb-prefixes-system',
        explanation: 'Zahlen gehen zurück. zurückkommen und zurückfahren beschreiben eine Bewegung von Personen.' },
      { number: 2, options: ['abnehmende', 'abgenommene', 'abnehmend'], correctIndex: 0,
        tests: 'Partizip I als Adjektiv', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Tendenz nimmt selbst ab — aktiv, also Partizip I. Vor dem Nomen mit Endung.' },
      { number: 3, options: ['angestiegen', 'ansteigend', 'anstiegen'], correctIndex: 0,
        tests: 'Partizip II im Perfekt mit sein', topicId: 'b1-perfekt-vs-praeteritum',
        explanation: 'Nach sind steht das Partizip II: angestiegen. ansteigend wäre ein Partizip I.' },
      { number: 4, options: ['verzeichnen', 'bezeichnen', 'unterzeichnen'], correctIndex: 0,
        tests: 'verzeichnen — eine Entwicklung registrieren', topicId: 'b2-meaning-differences',
        explanation: 'Zahlen verzeichnen einen Anstieg. bezeichnen heißt benennen, unterzeichnen heißt unterschreiben.' },
      { number: 5, options: ['Differenz', 'Bilanz', 'Tendenz'], correctIndex: 0,
        tests: 'Redemittel: Die Differenz liegt bei … Prozent.', topicId: 'b2-nominalization',
        explanation: 'Die Differenz ist der Unterschied zwischen zwei Zahlen. Eine Tendenz zeigt eine Richtung, keinen Abstand.' },
      { number: 6, options: ['Veränderungen', 'Verwandlungen', 'Vertretungen'], correctIndex: 0,
        tests: 'Wortfeld Veränderung', topicId: 'b2-wortbildung',
        explanation: 'Zahlen verändern sich. Eine Verwandlung wäre ein vollständiger Wechsel in etwas anderes.' },
      { number: 7, options: ['niedriger', 'langsamer', 'seltener'], correctIndex: 0,
        tests: 'Gegensatzpaar hoch — niedrig bei Zahlen', topicId: 'b2-meaning-differences',
        explanation: 'Zu höher gehört niedriger. langsamer und seltener beschreiben kein Niveau.' },
      { number: 8, options: ['angegebenen', 'angebenden', 'angegebene'], correctIndex: 0,
        tests: 'Partizip II Plural nach dem Artikel', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Die Zahlen wurden angegeben — passiv. Nach die im Plural lautet die Endung -en.' },
      { number: 9, options: ['verschlechtert', 'verschlimmert', 'verkleinert'], correctIndex: 0,
        tests: 'Gegensatzpaar verbessern — verschlechtern', topicId: 'b2-wortbildung',
        explanation: 'Zu verbessert gehört verschlechtert. verschlimmern benutzt man vor allem für Krankheiten und Krisen.' },
      { number: 10, options: ['steigende', 'gestiegene', 'gestiegenen'], correctIndex: 1,
        tests: 'Partizip II, Nominativ maskulin', topicId: 'b2-partizip-i-und-ii',
        explanation: 'Der Anstieg ist abgeschlossen, also Partizip II. Nach der im Nominativ lautet die Endung -e.' },
    ],
  },
];

export const CLOZE_BY_LEVEL = CLOZE_TASKS.reduce<Record<string, ClozeTask[]>>((acc, task) => {
  (acc[task.level] ??= []).push(task);
  return acc;
}, {});
