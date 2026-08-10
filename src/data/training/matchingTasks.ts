import type { MatchingTask } from '../../types/training';

/**
 * Zuordnung — five people, eight short texts, match them up.
 *
 * This trains scanning, which no other section here touches. The texts are not
 * meant to be read closely; they are meant to be swept for the one detail that
 * decides — a price ceiling, a weekday, whether pets are allowed — and every
 * near-miss in the data fails on exactly one such detail.
 *
 * `correctLetter: null` is the item that teaches the most. Sometimes nothing
 * fits, and a learner who has never met that option will force a wrong match
 * rather than leave a blank, which is precisely the habit that costs marks.
 */
export const MATCHING_TASKS: MatchingTask[] = [
  {
    id: 'zuordnung-a1-01',
    skill: 'lesen',
    format: 'matching',
    level: 'A1',
    title: 'Schilder und Aushänge',
    instruction: 'Wohin muss die Person gehen? Für eine Person passt kein Schild.',
    minutes: 8,
    focus: 'Kurze Schilder überfliegen und das eine Wort finden, das entscheidet.',
    options: [
      { letter: 'A', title: 'Apotheke', text: 'Mo–Fr 8–18 Uhr, Sa 9–13 Uhr. Notdienst am Wochenende: siehe Aushang.' },
      { letter: 'B', title: 'Post', text: 'Pakete und Briefe. Mo–Fr 9–17 Uhr. Samstag geschlossen.' },
      { letter: 'C', title: 'Bäckerei', text: 'Täglich frisches Brot ab 6 Uhr. Auch Kaffee zum Mitnehmen.' },
      { letter: 'D', title: 'Arztpraxis Dr. Klein', text: 'Termine nach Vereinbarung. Telefon 0221 445566. Mittwochnachmittag geschlossen.' },
      { letter: 'E', title: 'Waschsalon', text: 'Waschmaschine 4 €, Trockner 2 €. Täglich 7–22 Uhr. Nur Münzen.' },
      { letter: 'F', title: 'Bibliothek', text: 'Bücher ausleihen kostenlos mit Ausweis. Di–Sa 10–18 Uhr.' },
      { letter: 'G', title: 'Supermarkt', text: 'Mo–Sa 7–20 Uhr. Sonntag geschlossen. Pfandautomat im Eingang.' },
      { letter: 'H', title: 'Friseur Anna', text: 'Ohne Termin. Mo–Fr 10–19 Uhr. Haare schneiden ab 20 €.' },
    ],
    items: [
      {
        number: 1,
        person: 'Lea',
        need: 'braucht ein Medikament. Es ist Samstag, 10 Uhr.',
        correctLetter: 'A',
        explanation: 'A hat samstags von 9 bis 13 Uhr offen — 10 Uhr liegt genau darin. Medikamente gibt es nur dort.',
      },
      {
        number: 2,
        person: 'Herr Sahin',
        need: 'möchte am Mittwoch um 16 Uhr zum Arzt gehen.',
        correctLetter: null,
        explanation: 'D ist der Arzt, hat aber Mittwochnachmittag geschlossen. 16 Uhr am Mittwoch geht also nicht — und kein anderes Schild ist eine Arztpraxis. Wenn nichts passt, ist das die richtige Antwort.',
      },
      {
        number: 3,
        person: 'Mika',
        need: 'hat kein Bargeld dabei, nur eine Karte, und möchte ein Paket abgeben.',
        correctLetter: 'B',
        explanation: 'Pakete gibt man bei B ab. Nur E verlangt ausdrücklich Münzen — bei B steht dazu nichts, also ist es kein Hindernis.',
      },
      {
        number: 4,
        person: 'Frau Novak',
        need: 'will sich die Haare schneiden lassen, hat aber keinen Termin.',
        correctLetter: 'H',
        explanation: 'H sagt ausdrücklich „Ohne Termin". D wäre der Gegensatz: dort geht es nur nach Vereinbarung.',
      },
      {
        number: 5,
        person: 'Tom',
        need: 'sucht am Sonntagmorgen frische Brötchen.',
        correctLetter: 'C',
        explanation: 'C hat täglich ab 6 Uhr offen, also auch sonntags. G ist sonntags geschlossen.',
      },
    ],
  },
  {
    id: 'zuordnung-a2-01',
    skill: 'lesen',
    format: 'matching',
    level: 'A2',
    title: 'Kurse an der Volkshochschule',
    instruction: 'Welcher Kurs passt zu welcher Person? Für eine Person gibt es keinen passenden Kurs.',
    minutes: 10,
    focus: 'Schnelles Suchen nach Uhrzeit, Preis und Voraussetzung — nicht jedes Detail muss man verstehen.',
    options: [
      { letter: 'A', title: 'Nähen für Anfänger', text: 'Dienstags 18–20 Uhr, 10 Termine, 95 €. Eigene Nähmaschine nötig. Ab 16 Jahren.' },
      { letter: 'B', title: 'Spanisch A1', text: 'Montags und mittwochs 19–20.30 Uhr, 20 Termine, 180 €. Keine Vorkenntnisse nötig.' },
      { letter: 'C', title: 'Yoga am Morgen', text: 'Samstags 8–9 Uhr, 8 Termine, 60 €. Matten sind vorhanden. Auch für Schwangere geeignet.' },
      { letter: 'D', title: 'Fotografie mit dem Handy', text: 'Ein Samstag, 10–16 Uhr, 45 €. Nur ein Smartphone nötig. Treffpunkt: Stadtpark.' },
      { letter: 'E', title: 'Kochen für Berufstätige', text: 'Donnerstags 18.30–21 Uhr, 6 Termine, 120 € inkl. Zutaten. Vegetarisch.' },
      { letter: 'F', title: 'Gitarre für Fortgeschrittene', text: 'Freitags 17–18.30 Uhr, 12 Termine, 140 €. Mindestens zwei Jahre Erfahrung.' },
      { letter: 'G', title: 'Computerkurs 60+', text: 'Dienstags 10–12 Uhr, 10 Termine, 80 €. Für Menschen ab 60 Jahren. Geräte werden gestellt.' },
      { letter: 'H', title: 'Schwimmen für Erwachsene', text: 'Mittwochs 20–21 Uhr, 10 Termine, 110 €. Für Anfänger ohne Wassererfahrung.' },
    ],
    items: [
      {
        number: 1,
        person: 'Ana, 34',
        need: 'arbeitet bis 17 Uhr und möchte abends eine neue Sprache anfangen. Sie hat noch nie Spanisch gelernt.',
        correctLetter: 'B',
        explanation: 'B beginnt um 19 Uhr, also nach der Arbeit, und sagt ausdrücklich „Keine Vorkenntnisse nötig". Beides passt.',
      },
      {
        number: 2,
        person: 'Herr Balan, 68',
        need: 'möchte lernen, E-Mails zu schreiben, hat aber selbst keinen Computer zu Hause.',
        correctLetter: 'G',
        explanation: 'G ist für Menschen ab 60 und stellt die Geräte — genau das zweite Problem, das er nennt.',
      },
      {
        number: 3,
        person: 'Lisa, 27',
        need: 'ist schwanger und sucht etwas Ruhiges am Wochenende. Unter der Woche arbeitet sie im Schichtdienst.',
        correctLetter: 'C',
        explanation: 'C ist samstags und ausdrücklich „auch für Schwangere geeignet". D ist zwar auch samstags, aber ein Fotokurs im Park ist nichts Ruhiges für sie.',
      },
      {
        number: 4,
        person: 'Tobias, 19',
        need: 'spielt seit vier Jahren Gitarre und möchte in einer Gruppe weiterlernen. Freitagnachmittag hat er frei.',
        correctLetter: 'F',
        explanation: 'F verlangt mindestens zwei Jahre Erfahrung — er hat vier — und liegt freitags am Nachmittag.',
      },
      {
        number: 5,
        person: 'Familie Okoro',
        need: 'sucht einen Kurs, den Eltern und ihr zehnjähriger Sohn zusammen besuchen können.',
        correctLetter: null,
        explanation: 'Kein Kurs passt: A ist erst ab 16, G erst ab 60, H für Erwachsene, und bei den übrigen steht nichts über Kinder. Wo nichts passt, ist die richtige Antwort, nichts zu wählen.',
      },
    ],
  },
  {
    id: 'zuordnung-b1-01',
    skill: 'lesen',
    format: 'matching',
    level: 'B1',
    title: 'Wohnungsanzeigen',
    instruction: 'Welche Anzeige passt zu welcher Person? Für eine Person gibt es keine passende Anzeige.',
    minutes: 12,
    focus: 'Bedingungen in Anzeigen erkennen: Miete, Befristung, Haustiere, Kaution, WG oder eigene Wohnung.',
    options: [
      { letter: 'A', title: '2-Zimmer, Altbau', text: '58 m², 780 € warm, Kaution 3 Monatsmieten. Keine Haustiere. Ab sofort, unbefristet. 3. Stock ohne Aufzug.' },
      { letter: 'B', title: 'Zimmer in 3er-WG', text: '18 m², 420 € warm, ab 1. September. Nur an Studierende. Katze im Haus vorhanden.' },
      { letter: 'C', title: '1-Zimmer möbliert', text: '32 m², 690 € warm, befristet auf 6 Monate. Kaution 1 Monatsmiete. Internet inklusive.' },
      { letter: 'D', title: '3-Zimmer mit Garten', text: '84 m², 1.250 € warm. Haustiere nach Absprache erlaubt. Unbefristet, ab 1. Oktober. Erdgeschoss.' },
      { letter: 'E', title: 'Zimmer bei Familie', text: '20 m², 350 € warm, Mitbenutzung der Küche. Nur an Nichtraucher. Hilfe im Haushalt erwünscht.' },
      { letter: 'F', title: '2-Zimmer Neubau', text: '62 m², 1.100 € warm, Aufzug, Balkon. Kaution 2 Monatsmieten. Keine WG, keine Haustiere.' },
      { letter: 'G', title: '4-Zimmer, Stadtrand', text: '96 m², 1.180 € warm, Garage. Ab 1. Dezember, unbefristet. Haustiere erlaubt. 20 Min. mit dem Bus ins Zentrum.' },
      { letter: 'H', title: 'Apartment auf Zeit', text: '28 m², 850 € warm, wochenweise buchbar, voll möbliert. Mindestens 4 Wochen.' },
    ],
    items: [
      {
        number: 1,
        person: 'Yusuf',
        need: 'kommt für ein halbes Jahr als Gastwissenschaftler und braucht etwas Möbliertes mit Internet. Er will nicht mehr als 700 € zahlen.',
        correctLetter: 'C',
        explanation: 'C ist möbliert, auf sechs Monate befristet, hat Internet und liegt mit 690 € unter seiner Grenze. H wäre auch möbliert, kostet aber 850 €.',
      },
      {
        number: 2,
        person: 'Familie Weber',
        need: 'zieht im Oktober mit Hund um und möchte Platz für die Kinder draußen. Bis 1.300 € sind möglich.',
        correctLetter: 'D',
        explanation: 'D erlaubt Haustiere nach Absprache, hat einen Garten, ist ab Oktober frei und liegt mit 1.250 € im Rahmen. G erlaubt zwar auch Tiere, ist aber erst ab Dezember.',
      },
      {
        number: 3,
        person: 'Marie',
        need: 'studiert im ersten Semester, hat ein knappes Budget und mag Tiere.',
        correctLetter: 'B',
        explanation: 'B ist mit 420 € das günstigste Angebot für sie, ausdrücklich nur an Studierende, und die Katze im Haus ist für sie kein Hindernis.',
      },
      {
        number: 4,
        person: 'Herr Ferreira',
        need: 'sucht ab Dezember etwas Größeres mit Stellplatz für sein Auto und pendelt mit dem Bus zur Arbeit im Zentrum.',
        correctLetter: 'G',
        explanation: 'G ist ab 1. Dezember frei, hat eine Garage und ist in zwanzig Busminuten vom Zentrum entfernt — alle drei Punkte stehen in der Anzeige.',
      },
      {
        number: 5,
        person: 'Sandra',
        need: 'möchte mit einer Freundin zusammen eine Zweizimmerwohnung mieten und ihre Katze mitnehmen.',
        correctLetter: null,
        explanation: 'Keine Anzeige passt: A und F verbieten Haustiere, F schließt eine WG ausdrücklich aus, und die übrigen sind entweder Einzelzimmer, möbliert auf Zeit oder zu groß. Zwei Bedingungen gleichzeitig erfüllt hier nichts.',
      },
    ],
  },
  {
    id: 'zuordnung-b1-02',
    skill: 'lesen',
    format: 'matching',
    level: 'B1',
    title: 'Welches Redemittel passt zu welcher Absicht?',
    instruction: 'Was will die Person sagen? Ordnen Sie jeder Absicht das passende Redemittel zu.',
    minutes: 11,
    focus: 'Redemittel nach ihrer Funktion unterscheiden — mehrere klingen ähnlich und tun Verschiedenes.',
    options: [
      { letter: 'A', title: 'Ein Beispiel hierfür ist …', text: 'Leitet einen konkreten Fall ein, der eine allgemeine Aussage stützt.' },
      { letter: 'B', title: 'Im Gegensatz zu … ', text: 'Stellt zwei Dinge nebeneinander und hebt den Unterschied hervor.' },
      { letter: 'C', title: 'Man darf dabei nicht vergessen, dass …', text: 'Schränkt etwas ein, das gerade gesagt wurde, ohne es ganz zurückzunehmen.' },
      { letter: 'D', title: 'Ich komme jetzt zum nächsten Punkt.', text: 'Führt von einem Abschnitt des Vortrags in den nächsten.' },
      { letter: 'E', title: 'Zusammenfassend lässt sich sagen, dass …', text: 'Bündelt am Ende, was vorher einzeln gesagt wurde.' },
      { letter: 'F', title: 'Im Prinzip ja, allerdings …', text: 'Gibt zuerst nach und widerspricht dann trotzdem.' },
      { letter: 'G', title: 'Darauf habe ich leider keine Antwort.', text: 'Sagt offen, dass man etwas nicht weiß, statt zu raten.' },
      { letter: 'H', title: 'Ein weiterer Vorteil ist …', text: 'Fügt einen zweiten Punkt auf derselben Seite der Abwägung hinzu.' },
    ],
    items: [
      {
        number: 1,
        person: 'Nadia',
        need: 'hat gerade gesagt, dass Homeoffice Zeit spart. Jetzt möchte sie einen zweiten Punkt nennen, der ebenfalls dafür spricht.',
        correctLetter: 'H',
        explanation: 'Sie bleibt auf derselben Seite der Abwägung und ergänzt nur — das ist genau „Ein weiterer Vorteil ist …". B stellt dagegen zwei Dinge gegenüber, was hier nicht gemeint ist.',
      },
      {
        number: 2,
        person: 'Tarek',
        need: 'wird nach einer genauen Zahl gefragt, die er nicht kennt, und will nicht raten.',
        correctLetter: 'G',
        explanation: 'Offen zugeben ist besser als eine erfundene Zahl. C schränkt eine eigene Aussage ein und passt nicht auf eine Frage, die man nicht beantworten kann.',
      },
      {
        number: 3,
        person: 'Frau Iversen',
        need: 'stimmt ihrem Kollegen im Kern zu, hat aber einen wichtigen Vorbehalt, den sie loswerden möchte.',
        correctLetter: 'F',
        explanation: '„Im Prinzip ja, allerdings …" gibt zuerst nach und widerspricht dann — genau die Kombination, die sie braucht. C wäre eine Einschränkung der eigenen Aussage, nicht eine Antwort auf jemand anderen.',
      },
      {
        number: 4,
        person: 'Jonas',
        need: 'hat gerade eine allgemeine Behauptung aufgestellt und merkt, dass sie ohne einen konkreten Fall abstrakt bleibt.',
        correctLetter: 'A',
        explanation: 'Er braucht einen Beleg, keinen Übergang und keinen Gegensatz — „Ein Beispiel hierfür ist …".',
      },
      {
        number: 5,
        person: 'Frau Okonkwo',
        need: 'möchte mitten im Vortrag ankündigen, dass sie gleich eine Grafik zeigt und danach zum Schluss kommt.',
        correctLetter: null,
        explanation: 'Kein Redemittel passt: D führt zum nächsten Punkt, sagt aber nichts über eine Grafik an, und E fasst zusammen, statt etwas anzukündigen. Für „Wie Sie gleich auf der nächsten Folie sehen …" gibt es hier keine Entsprechung.',
      },
    ],
  },
  {
    id: 'zuordnung-b2-01',
    skill: 'lesen',
    format: 'matching',
    level: 'B2',
    title: 'Weiterbildungen im Betrieb',
    instruction: 'Welches Angebot passt zu welcher Person? Für eine Person gibt es kein passendes Angebot.',
    minutes: 13,
    focus: 'Voraussetzungen und Ausschlusskriterien in Ausschreibungen — der entscheidende Satz steht selten am Anfang.',
    options: [
      { letter: 'A', title: 'Führung auf Zeit', text: 'Für Beschäftigte, die erstmals ein Team übernehmen. 3 Tage in Präsenz. Voraussetzung: mindestens zwei Jahre Betriebszugehörigkeit.' },
      { letter: 'B', title: 'Datenschutz kompakt', text: 'Online, 4 × 90 Minuten, abends. Für alle Beschäftigten offen. Abschluss mit Zertifikat.' },
      { letter: 'C', title: 'Präsentieren auf Englisch', text: 'Zwei Tage, Präsenz. Sprachniveau mindestens B2 erforderlich. Begrenzt auf 8 Personen.' },
      { letter: 'D', title: 'Projektmanagement Grundlagen', text: 'Blended Learning über 6 Wochen. Keine Vorkenntnisse nötig. Wöchentlich ein halber Tag Freistellung.' },
      { letter: 'E', title: 'Konfliktmoderation', text: 'Für Personen mit Leitungserfahrung. 2 Tage. Teilnahme nur nach Rücksprache mit der Personalabteilung.' },
      { letter: 'F', title: 'Excel für Auswertungen', text: 'Ein Tag, Präsenz. Grundkenntnisse werden vorausgesetzt. Eigener Laptop erforderlich.' },
      { letter: 'G', title: 'Wiedereinstieg nach Elternzeit', text: 'Vier Halbtage, flexibel abrufbar. Für Rückkehrende in den ersten sechs Monaten nach der Elternzeit.' },
      { letter: 'H', title: 'Ausbildung der Ausbilder', text: 'Vollzeit über zwei Wochen. Voraussetzung: abgeschlossene Berufsausbildung und drei Jahre Praxis.' },
    ],
    items: [
      {
        number: 1,
        person: 'Frau Novak',
        need: 'ist seit vier Jahren im Betrieb und übernimmt im Frühjahr zum ersten Mal ein kleines Team.',
        correctLetter: 'A',
        explanation: 'A ist ausdrücklich für Beschäftigte gedacht, die erstmals ein Team übernehmen, und die verlangten zwei Jahre Betriebszugehörigkeit hat sie doppelt. E setzt bereits Leitungserfahrung voraus, die ihr noch fehlt.',
      },
      {
        number: 2,
        person: 'Herr Adeyemi',
        need: 'kommt nach zehn Monaten Elternzeit zurück und möchte sich langsam wieder einarbeiten, am liebsten in kleinen Einheiten.',
        correctLetter: null,
        explanation: 'G wäre das Richtige, gilt aber nur in den ersten sechs Monaten nach der Elternzeit — er ist seit zehn Monaten weg. Die Bedingung steht im letzten Halbsatz und schließt ihn aus; kein anderes Angebot passt zu seinem Anliegen.',
      },
      {
        number: 3,
        person: 'Frau Costa',
        need: 'soll künftig Auszubildende betreuen. Sie hat eine abgeschlossene Ausbildung und arbeitet seit fünf Jahren im Beruf.',
        correctLetter: 'H',
        explanation: 'H verlangt eine abgeschlossene Berufsausbildung und drei Jahre Praxis — beides erfüllt sie — und ist genau die Qualifikation für das Betreuen von Auszubildenden.',
      },
      {
        number: 4,
        person: 'Herr Lindqvist',
        need: 'muss ab Herbst regelmäßig vor internationalen Kunden sprechen. Sein Englisch ist auf C1.',
        correctLetter: 'C',
        explanation: 'C ist genau darauf zugeschnitten und verlangt mindestens B2 — sein C1 liegt darüber. Die Begrenzung auf acht Personen ist kein Ausschlusskriterium, nur ein Hinweis.',
      },
      {
        number: 5,
        person: 'Frau Schuster',
        need: 'arbeitet abends nach Feierabend gern von zu Hause und möchte eine Bescheinigung für ihre Personalakte.',
        correctLetter: 'B',
        explanation: 'B läuft online und abends, steht allen offen und schließt mit einem Zertifikat ab — die drei Punkte, die sie nennt.',
      },
    ],
  },
];

export const MATCHING_BY_LEVEL = MATCHING_TASKS.reduce<Record<string, MatchingTask[]>>((acc, task) => {
  (acc[task.level] ??= []).push(task);
  return acc;
}, {});
