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
];

export const CLOZE_BY_LEVEL = CLOZE_TASKS.reduce<Record<string, ClozeTask[]>>((acc, task) => {
  (acc[task.level] ??= []).push(task);
  return acc;
}, {});
