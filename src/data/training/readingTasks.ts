import type { ReadingTask } from '../../types/training';

/**
 * Leseverstehen and Hörverstehen tasks, A1–C2.
 *
 * All texts are written for this app. The question sets deliberately avoid the
 * "find the matching word" trick — a question whose answer can be located by
 * scanning for a repeated noun tests nothing. Instead each question needs one
 * of: a paraphrase resolved, an inference made, or a distractor rejected
 * because the text says something adjacent but not the same.
 *
 * Every question carries `evidence`: the phrase in the text that settles it.
 * Being told "you were wrong" teaches very little; being shown the seven words
 * that decided it teaches the habit of locating evidence, which is the actual
 * examined skill.
 *
 * Listening tasks are the same shape. The device's German voice reads the text
 * and the text stays hidden until the questions are answered — see the note on
 * ReadingTask.skill.
 */

export const READING_TASKS: ReadingTask[] = [
  // ── A1 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-a1-01',
    skill: 'lesen',
    level: 'A1',
    title: 'Aushang im Hausflur',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 8,
    focus: 'Kurze Alltagstexte verstehen: Zeiten, Orte und Regeln aus einem Aushang herauslesen.',
    text: `Liebe Nachbarn,

am Samstag, dem 14. September, machen wir das Treppenhaus sauber. Wir treffen uns um 9 Uhr unten an der Haustür. Bitte bringen Sie einen Eimer mit. Putzmittel sind da.

Wer keine Zeit hat, kann am Sonntag den Hof kehren. Der Besen steht im Keller neben den Fahrrädern.

Nach der Arbeit gibt es Kaffee und Kuchen bei Familie Ortmann in der zweiten Etage. Bitte sagen Sie bis Donnerstag Bescheid, damit wir genug Kuchen haben. Sie können einfach klingeln oder eine Nachricht in den Briefkasten werfen.

Der Aufzug funktioniert am Samstag nicht, weil ein Techniker kommt.

Viele Grüße
Ihre Hausgemeinschaft`,
    questions: [
      {
        number: 1,
        question: 'Was sollen die Nachbarn mitbringen?',
        options: ['Putzmittel', 'einen Eimer', 'einen Besen'],
        correctIndex: 1,
        explanation: 'Putzmittel sind schon da, und der Besen steht im Keller. Nur der Eimer muss von zu Hause kommen.',
        evidence: '„Bitte bringen Sie einen Eimer mit. Putzmittel sind da."',
      },
      {
        number: 2,
        question: 'Wo treffen sich die Nachbarn am Samstag?',
        options: ['im Keller', 'im Hof', 'an der Haustür'],
        correctIndex: 2,
        explanation: 'Der Keller und der Hof kommen im Text vor, aber an anderen Stellen: der Keller wegen des Besens, der Hof wegen der Arbeit am Sonntag.',
        evidence: '„Wir treffen uns um 9 Uhr unten an der Haustür."',
      },
      {
        number: 3,
        question: 'Was macht man am Sonntag?',
        options: ['den Hof kehren', 'das Treppenhaus putzen', 'Kuchen backen'],
        correctIndex: 0,
        explanation: 'Der Sonntag ist die Alternative für alle, die am Samstag nicht können.',
        evidence: '„Wer keine Zeit hat, kann am Sonntag den Hof kehren."',
      },
      {
        number: 4,
        question: 'Bis wann soll man Bescheid sagen?',
        options: ['bis Donnerstag', 'bis Samstag', 'bis Sonntag'],
        correctIndex: 0,
        explanation: 'Samstag und Sonntag sind die Arbeitstage, nicht der letzte Termin für die Anmeldung.',
        evidence: '„Bitte sagen Sie bis Donnerstag Bescheid"',
      },
      {
        number: 5,
        question: 'Warum funktioniert der Aufzug am Samstag nicht?',
        options: ['Er ist kaputt.', 'Ein Techniker arbeitet daran.', 'Das Treppenhaus wird geputzt.'],
        correctIndex: 1,
        explanation: 'Der Text sagt nicht, dass der Aufzug kaputt ist — nur, dass ein Techniker kommt. Das ist ein kleiner, aber wichtiger Unterschied.',
        evidence: '„weil ein Techniker kommt"',
      },
    ],
  },

  // ── A2 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-a2-01',
    skill: 'lesen',
    level: 'A2',
    title: 'Ein Zimmer in einer WG',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 10,
    focus: 'Anzeigen und persönliche Texte verstehen: Bedingungen, Preise und Wünsche unterscheiden.',
    text: `Hallo zusammen,

wir suchen ab dem 1. Oktober jemanden für unser freies Zimmer. Die Wohnung liegt im dritten Stock, hat einen Balkon und ist zehn Minuten zu Fuß vom Bahnhof entfernt.

Das Zimmer ist 16 Quadratmeter groß und schon möbliert — Bett, Schreibtisch, Schrank. Wenn du eigene Möbel hast, kannst du unsere in den Keller stellen. Die Miete beträgt 420 Euro warm. Strom und Internet sind darin enthalten, aber nicht die Waschmaschine im Waschkeller; die kostet zwei Euro pro Waschgang.

Wir sind zu dritt: Yusuf studiert Medizin, Lena arbeitet als Erzieherin und ich mache eine Ausbildung. Wir kochen oft zusammen, aber niemand muss das. Wichtig ist uns nur, dass man in der Küche aufräumt und am Wochenende nicht ständig laute Partys feiert. Gegen Besuch hat niemand etwas.

Haustiere gehen leider nicht, weil Lena eine Katzenallergie hat.

Schreib uns einfach, dann können wir einen Termin ausmachen. Am liebsten wäre uns jemand, der länger als ein Jahr bleiben möchte.`,
    questions: [
      {
        number: 1,
        question: 'Was ist in der Miete NICHT enthalten?',
        options: ['Strom', 'Internet', 'das Waschen'],
        correctIndex: 2,
        explanation: '„aber nicht die Waschmaschine" schließt genau eine Sache aus der Warmmiete aus.',
        evidence: '„Strom und Internet sind darin enthalten, aber nicht die Waschmaschine"',
      },
      {
        number: 2,
        question: 'Was passiert, wenn man eigene Möbel mitbringt?',
        options: ['Man darf nicht einziehen.', 'Die alten Möbel kommen in den Keller.', 'Man muss die Möbel selbst kaufen.'],
        correctIndex: 1,
        explanation: 'Das Zimmer ist möbliert, aber die WG bietet eine Lösung an — die Möbel sind kein Hindernis.',
        evidence: '„kannst du unsere in den Keller stellen"',
      },
      {
        number: 3,
        question: 'Was erwartet die WG von der neuen Person?',
        options: ['dass sie jeden Abend mitkocht', 'dass sie die Küche sauber hält', 'dass sie keinen Besuch mitbringt'],
        correctIndex: 1,
        explanation: 'Gemeinsam kochen ist ein Angebot („niemand muss das"), und gegen Besuch hat ausdrücklich niemand etwas. Nur das Aufräumen ist eine echte Bedingung.',
        evidence: '„Wichtig ist uns nur, dass man in der Küche aufräumt"',
      },
      {
        number: 4,
        question: 'Warum sind Haustiere nicht möglich?',
        options: ['Die Wohnung ist zu klein.', 'Der Vermieter verbietet es.', 'Eine Mitbewohnerin ist allergisch.'],
        correctIndex: 2,
        explanation: 'Der Grund steht direkt im Nebensatz mit „weil".',
        evidence: '„weil Lena eine Katzenallergie hat"',
      },
      {
        number: 5,
        question: 'Wen sucht die WG am liebsten?',
        options: ['jemanden, der lange bleibt', 'jemanden, der studiert', 'jemanden, der Möbel mitbringt'],
        correctIndex: 0,
        explanation: 'Dass zwei Bewohner studieren bzw. eine Ausbildung machen, ist eine Beschreibung der WG, keine Bedingung.',
        evidence: '„jemand, der länger als ein Jahr bleiben möchte"',
      },
    ],
  },

  // ── B1 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-b1-01',
    skill: 'lesen',
    level: 'B1',
    title: 'Warum ich mein Auto verkauft habe',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 12,
    focus: 'Meinungstexte verstehen: Argument, Beispiel und Einschränkung auseinanderhalten.',
    text: `Vor zwei Jahren habe ich mein Auto verkauft. Damals hielten das viele in meinem Umfeld für eine Schnapsidee, und ehrlich gesagt war ich mir selbst nicht sicher.

Der Auslöser war banal: Die Werkstattrechnung lag höher als der Wert des Wagens. Ich rechnete zum ersten Mal alles zusammen — Versicherung, Steuer, Sprit, Reparaturen, Stellplatz — und kam auf einen Betrag, für den man jeden Monat zweimal mit dem Zug quer durchs Land fahren könnte. Dabei stand das Auto an fünf von sieben Tagen einfach nur herum.

Was ich unterschätzt hatte, war nicht das Geld, sondern die Umstellung. Die ersten Monate waren mühsam. Ich musste plötzlich planen: Wann fährt der letzte Bus? Passt der Wocheneinkauf in einen Rucksack? Zweimal habe ich ein Auto gemietet, weil es anders nicht ging, und beide Male war das billiger, als ich befürchtet hatte.

Ich würde trotzdem niemandem pauschal raten, es mir nachzumachen. Wer auf dem Land wohnt, wo der Bus dreimal am Tag fährt, hat schlicht keine Wahl. Bei mir war die Sache einfach: Zwei Buslinien und ein Supermarkt liegen in Gehweite.

Am meisten überrascht hat mich etwas, mit dem ich gar nicht gerechnet hatte. Ich gehe seither jeden Tag etwa vierzig Minuten zu Fuß, ohne dafür extra Zeit einzuplanen. Mein Rücken dankt es mir mehr als mein Konto.`,
    questions: [
      {
        number: 1,
        question: 'Was gab den Anstoß zum Verkauf?',
        options: [
          'eine teure Reparatur',
          'ein Umzug in die Stadt',
          'der Rat von Freunden',
        ],
        correctIndex: 0,
        explanation: 'Die Freunde hielten es sogar für eine „Schnapsidee" — sie haben also eher abgeraten.',
        evidence: '„Die Werkstattrechnung lag höher als der Wert des Wagens."',
      },
      {
        number: 2,
        question: 'Was war für den Autor schwieriger als erwartet?',
        options: ['die Kosten', 'die neue Planung im Alltag', 'die Reaktion der Nachbarn'],
        correctIndex: 1,
        explanation: '„Was ich unterschätzt hatte, war nicht das Geld, sondern …" stellt genau diese beiden Dinge gegenüber.',
        evidence: '„war nicht das Geld, sondern die Umstellung"',
      },
      {
        number: 3,
        question: 'Was sagt der Text über Mietwagen?',
        options: [
          'Sie waren günstiger als gedacht.',
          'Er hat nie einen gebraucht.',
          'Sie waren die größte Ausgabe.',
        ],
        correctIndex: 0,
        explanation: 'Er hat zweimal gemietet, und beide Male hat der Preis ihn positiv überrascht.',
        evidence: '„beide Male war das billiger, als ich befürchtet hatte"',
      },
      {
        number: 4,
        question: 'Wie steht der Autor dazu, dass andere es ihm nachmachen?',
        options: [
          'Er empfiehlt es allen.',
          'Er hält es nur unter bestimmten Bedingungen für sinnvoll.',
          'Er rät grundsätzlich davon ab.',
        ],
        correctIndex: 1,
        explanation: 'Er nennt ausdrücklich einen Fall, in dem es nicht funktioniert — auf dem Land —, und einen, in dem es leicht ist. Das ist weder eine allgemeine Empfehlung noch eine Warnung.',
        evidence: '„Wer auf dem Land wohnt, wo der Bus dreimal am Tag fährt, hat schlicht keine Wahl"',
      },
      {
        number: 5,
        question: 'Welchen Vorteil hatte er nicht erwartet?',
        options: ['mehr Geld', 'mehr Bewegung', 'mehr Zeit'],
        correctIndex: 1,
        explanation: 'Der letzte Satz stellt Rücken und Konto gegenüber und gibt der Bewegung den Vorrang.',
        evidence: '„Mein Rücken dankt es mir mehr als mein Konto."',
      },
    ],
  },

  // ── B2 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-b2-01',
    skill: 'lesen',
    level: 'B2',
    title: 'Die Rückkehr der Vier-Tage-Woche',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 14,
    focus: 'Sachtexte auswerten: Studienergebnisse von Meinungen trennen und Einschränkungen erkennen.',
    text: `Die Idee ist alles andere als neu, doch sie kehrt in bemerkenswerter Regelmäßigkeit zurück: vier Arbeitstage statt fünf, bei gleichem Lohn. In mehreren Ländern haben Unternehmen das inzwischen über Monate hinweg erprobt, und die Ergebnisse fallen deutlich freundlicher aus, als die Skeptiker erwartet hatten.

Die am häufigsten zitierte Untersuchung begleitete gut sechzig Betriebe über ein halbes Jahr. Der Krankenstand ging spürbar zurück, die Zahl der Kündigungen sank, und der Umsatz blieb im Schnitt stabil. Ein knappes Viertel der Betriebe meldete sogar Zuwächse. Nach Ende des Versuchs entschied sich die überwiegende Mehrheit dafür, das Modell beizubehalten.

Wer daraus jedoch ableitet, die Vier-Tage-Woche funktioniere überall, verkürzt die Sache erheblich. Auffällig ist nämlich, welche Betriebe teilgenommen haben: überwiegend kleinere Unternehmen aus der Beratung, der Software-Entwicklung und dem Marketing — Branchen also, in denen sich Arbeit vergleichsweise leicht verdichten lässt. Wo eine Maschine läuft oder ein Bett belegt ist, lässt sich nicht einfach schneller arbeiten. Gerade Kliniken und Pflegeeinrichtungen, in denen die Belastung am größten ist, kämpfen ohnehin damit, ihre Schichten überhaupt zu besetzen.

Hinzu kommt ein Effekt, den die Beschäftigten selbst berichten: Die verbleibenden vier Tage werden dichter. Pausen fallen weg, Besprechungen werden gestrichen, der Feierabend verschiebt sich nach hinten. Für viele ist das ein guter Tausch. Wer allerdings ohnehin am Limit arbeitet, gewinnt am freien Freitag wenig, wenn er die Erschöpfung der übrigen Woche mitbringt.

Realistisch ist deshalb weniger ein flächendeckender Wandel als ein Nebeneinander: Dort, wo Arbeit sich verdichten lässt, wird das Modell an Boden gewinnen. Anderswo dürfte die Debatte vor allem eines bewirken — dass über die Verteilung von Arbeitszeit überhaupt wieder gestritten wird.`,
    questions: [
      {
        number: 1,
        question: 'Was ergab die zitierte Untersuchung in Bezug auf den Umsatz?',
        options: [
          'Er stieg bei allen Betrieben.',
          'Er blieb im Durchschnitt gleich.',
          'Er ging leicht zurück.',
        ],
        correctIndex: 1,
        explanation: 'Zuwächse meldete nur ein knappes Viertel — der Durchschnitt blieb stabil. Der Text unterscheidet hier sorgfältig zwischen Mittelwert und Einzelfall.',
        evidence: '„der Umsatz blieb im Schnitt stabil"',
      },
      {
        number: 2,
        question: 'Warum ist die Aussagekraft der Studie begrenzt?',
        options: [
          'Sie dauerte nur wenige Wochen.',
          'Die beteiligten Branchen waren einseitig.',
          'Die Betriebe machten keine Angaben zum Umsatz.',
        ],
        correctIndex: 1,
        explanation: 'Der Einwand richtet sich nicht gegen die Dauer, sondern gegen die Auswahl: Beratung, Software, Marketing — Branchen, in denen Verdichtung leicht ist.',
        evidence: '„Auffällig ist nämlich, welche Betriebe teilgenommen haben"',
      },
      {
        number: 3,
        question: 'Was sagt der Text über Kliniken und Pflegeeinrichtungen?',
        options: [
          'Dort wäre das Modell besonders dringend nötig, aber schwer umsetzbar.',
          'Dort wurde das Modell bereits erfolgreich getestet.',
          'Dort lehnen die Beschäftigten das Modell ab.',
        ],
        correctIndex: 0,
        explanation: 'Der Text nennt beides zugleich: die größte Belastung und das Problem, Schichten überhaupt zu besetzen. Von einer Ablehnung durch die Beschäftigten steht nichts da.',
        evidence: '„in denen die Belastung am größten ist, kämpfen ohnehin damit, ihre Schichten überhaupt zu besetzen"',
      },
      {
        number: 4,
        question: 'Welchen Nachteil berichten die Beschäftigten selbst?',
        options: [
          'Sie verdienen weniger.',
          'Die vier Tage werden anstrengender.',
          'Sie haben weniger Kontakt zu Kollegen.',
        ],
        correctIndex: 1,
        explanation: 'Der Lohn bleibt ausdrücklich gleich („bei gleichem Lohn"). Der berichtete Nachteil ist die Verdichtung der verbleibenden Tage.',
        evidence: '„Die verbleibenden vier Tage werden dichter."',
      },
      {
        number: 5,
        question: 'Wie schätzt der Text die weitere Entwicklung ein?',
        options: [
          'Das Modell wird sich überall durchsetzen.',
          'Das Modell wird bald wieder verschwinden.',
          'Das Modell wird sich in Teilen der Wirtschaft durchsetzen.',
        ],
        correctIndex: 2,
        explanation: '„weniger ein flächendeckender Wandel als ein Nebeneinander" — also weder überall noch nirgends.',
        evidence: '„Dort, wo Arbeit sich verdichten lässt, wird das Modell an Boden gewinnen."',
      },
    ],
  },

  // ── C1 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-c1-01',
    skill: 'lesen',
    level: 'C1',
    title: 'Vom Wert des Vergessens',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 16,
    focus: 'Anspruchsvolle Texte erschließen: Argumentationslinie, Ironie und implizite Wertung erkennen.',
    text: `Dass wir vergessen, gilt gemeinhin als Mangel. Gedächtnistrainings versprechen Abhilfe, Notiz-Apps bewahren jeden Einfall auf, und wer sich einen Namen nicht merkt, entschuldigt sich dafür. Die Vorstellung, ein besseres Gedächtnis sei in jedem Fall ein besseres Leben, ist so selbstverständlich geworden, dass sie kaum noch begründet wird.

Die Gedächtnisforschung hat diese Selbstverständlichkeit inzwischen gründlich untergraben. Vergessen erscheint dort nicht als Versagen des Systems, sondern als eine seiner Leistungen. Wer jede Einzelheit behält, verliert die Fähigkeit zur Abstraktion: Wenn hundert Begegnungen mit hundert Hunden als hundert unverbundene Episoden gespeichert bleiben, entsteht daraus kein Begriff des Hundes. Erst indem das Unwesentliche verblasst, tritt das Gemeinsame hervor. Das Gedächtnis, so gesehen, ist weniger ein Archiv als ein Redakteur.

Die wenigen dokumentierten Fälle von Menschen, die nahezu nichts vergessen, stützen diesen Befund auf unbehagliche Weise. Sie berichten selten von Souveränität, häufiger von Aufdringlichkeit: Erinnerungen, die sich nicht abweisen lassen, Kränkungen, die nach Jahrzehnten unvermindert schmerzen. Was uns als Gabe erscheint, erleben sie eher als eine Form von Lärm.

Nun ließe sich einwenden, digitale Speicher träfen keine solche Auswahl und seien deshalb dem menschlichen Gedächtnis überlegen. Doch die Frage ist weniger, was aufbewahrt, als was wiedergefunden wird. Ein Archiv, das alles enthält und nichts gewichtet, verschiebt das Problem lediglich vom Speichern zum Suchen. Die eigentliche Leistung — zu entscheiden, was jetzt zählt — bleibt zu erbringen; sie wird nur später fällig und, was die Sache nicht verbessert, zunehmend von Systemen erbracht, deren Kriterien niemand kennt.

Man muss daraus keine Absage an das Erinnern machen. Wohl aber lässt sich der Verdacht formulieren, dass die Klage über das eigene schlechte Gedächtnis gelegentlich am falschen Adressaten hängen bleibt. Nicht selten ist nicht zu wenig behalten worden, sondern zu wenig ausgewählt.`,
    questions: [
      {
        number: 1,
        question: 'Welche Funktion schreibt der Text dem Vergessen zu?',
        options: [
          'Es schützt vor unangenehmen Erinnerungen.',
          'Es ermöglicht Verallgemeinerung.',
          'Es entlastet die Speicherkapazität.',
        ],
        correctIndex: 1,
        explanation: 'Der Schutz vor Kränkungen ist ein Nebenbefund aus dem dritten Absatz, nicht die Funktion, um die es geht. Der Kapazitätsgedanke kommt gar nicht vor — der Text argumentiert ausdrücklich mit Abstraktion, nicht mit Platz.',
        evidence: '„Erst indem das Unwesentliche verblasst, tritt das Gemeinsame hervor."',
      },
      {
        number: 2,
        question: 'Was bedeutet der Vergleich „weniger ein Archiv als ein Redakteur"?',
        options: [
          'Das Gedächtnis bewahrt alles geordnet auf.',
          'Das Gedächtnis wählt aus und gewichtet.',
          'Das Gedächtnis arbeitet unzuverlässig.',
        ],
        correctIndex: 1,
        explanation: 'Ein Redakteur streicht und gewichtet, ein Archiv bewahrt nur auf. Das Bild ist positiv gemeint, nicht als Vorwurf der Unzuverlässigkeit.',
        evidence: '„weniger ein Archiv als ein Redakteur"',
      },
      {
        number: 3,
        question: 'Wie werden die Menschen dargestellt, die kaum etwas vergessen?',
        options: [
          'als Beleg gegen die These des Textes',
          'als Beleg für die These des Textes',
          'als Sonderfälle ohne Aussagekraft',
        ],
        correctIndex: 1,
        explanation: '„stützen diesen Befund" ist eindeutig. Das Wort „unbehaglich" bezieht sich auf die Art der Bestätigung, nicht auf einen Widerspruch.',
        evidence: '„stützen diesen Befund auf unbehagliche Weise"',
      },
      {
        number: 4,
        question: 'Wie entkräftet der Text den Einwand mit den digitalen Speichern?',
        options: [
          'Digitale Speicher sind unzuverlässig.',
          'Das Auswahlproblem verschwindet nicht, sondern verlagert sich.',
          'Digitale Speicher enthalten zu wenig.',
        ],
        correctIndex: 1,
        explanation: 'Der Text bestreitet gar nicht, dass digitale Speicher alles behalten — genau das ist sein Argument: Die Auswahl wird dann beim Suchen fällig.',
        evidence: '„verschiebt das Problem lediglich vom Speichern zum Suchen"',
      },
      {
        number: 5,
        question: 'Worauf zielt der Schlusssatz?',
        options: [
          'Viele erinnern sich zu wenig.',
          'Viele wählen zu wenig aus.',
          'Viele vertrauen zu sehr auf Technik.',
        ],
        correctIndex: 1,
        explanation: 'Der Satz dreht die übliche Klage um: Das Problem sei nicht zu wenig Behalten, sondern zu wenig Auswählen.',
        evidence: '„Nicht selten ist nicht zu wenig behalten worden, sondern zu wenig ausgewählt."',
      },
    ],
  },

  // ── C2 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lesen-c2-01',
    skill: 'lesen',
    level: 'C2',
    title: 'Der Streit um die Nutzlosigkeit',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 18,
    focus: 'Vielschichtige Argumentation durchdringen: Position, Gegenposition und die Distanz des Autors zu beiden.',
    text: `Kaum eine Rechtfertigung wird so bereitwillig vorgetragen wie die des späteren Nutzens. Wer öffentliche Mittel für die Grundlagenforschung verteidigt, greift fast reflexhaft zum Verweis auf das Unerwartete: Die Zahlentheorie galt Jahrhunderte als das Reinste und Nutzloseste, was der menschliche Geist hervorgebracht hat, und verschlüsselt heute jede Überweisung. Die Pointe sitzt zuverlässig, und sie ist nicht falsch.

Sie ist nur, als Argument, prekärer, als ihre Beliebtheit vermuten lässt. Denn wer so verteidigt, hat den Maßstab der Gegenseite bereits übernommen und verhandelt nur noch über die Frist. Nützlichkeit bleibt das Kriterium; strittig ist allein, ob sie in fünf Jahren nachzuweisen sei oder in fünfhundert. Ein Feld, das die Frist verstreichen lässt, ohne zu liefern, steht dann schlechter da als zuvor — und die Beispiele, die man beibringt, sind sämtlich Überlebende. Die ungezählten Forschungsprogramme, die nichts nach sich zogen, treten in keiner Festrede auf.

Die entgegengesetzte Haltung — Erkenntnis rechtfertige sich allein durch sich selbst — hat den Vorzug der Konsequenz und den Nachteil, dass sie niemanden überzeugt, der nicht ohnehin überzeugt ist. Wer sie öffentlich vorträgt, wird den Verdacht nicht los, sich einer Rechenschaft zu entziehen, die von jedem anderen Empfänger öffentlicher Mittel selbstverständlich verlangt wird. Dass der Verdacht unfair sein mag, macht ihn nicht wirkungslos.

Vielleicht liegt der Fehler beider Lager in der Annahme, es müsse sich entscheiden lassen. Eine Gesellschaft, die ausschließlich finanziert, was absehbar trägt, schafft die Bedingungen ab, unter denen Unabsehbares überhaupt entstehen kann; eine, die auf jede Rechenschaft verzichtet, wird über kurz oder lang ihre eigenen Gewohnheiten für Erkenntnis halten. Die zweite Gefahr ist die weniger diskutierte, und sie hat den Vorteil, dass man sie sich selbst zuzuschreiben hat.

Was folgt daraus? Wenig Griffiges, was der Debatte nicht guttut. Am ehesten dies: Der Verweis auf den späteren Nutzen sollte seltener und nicht öfter vorgebracht werden — nicht weil er unwahr wäre, sondern weil jede Wiederholung den Maßstab weiter befestigt, gegen den er sich zu wehren vorgibt.`,
    questions: [
      {
        number: 1,
        question: 'Welchen Einwand erhebt der Text gegen das Zahlentheorie-Beispiel?',
        options: [
          'Es ist historisch ungenau.',
          'Es akzeptiert stillschweigend den Maßstab der Gegenseite.',
          'Es ist zu wenig bekannt.',
        ],
        correctIndex: 1,
        explanation: 'Der Text nennt die Pointe ausdrücklich „nicht falsch". Der Einwand ist strategisch, nicht sachlich: Wer so argumentiert, streitet nur noch über die Frist.',
        evidence: '„hat den Maßstab der Gegenseite bereits übernommen und verhandelt nur noch über die Frist"',
      },
      {
        number: 2,
        question: 'Was ist mit „die Beispiele … sind sämtlich Überlebende" gemeint?',
        options: [
          'Nur erfolgreiche Fälle werden angeführt.',
          'Die Forscher sind meist schon verstorben.',
          'Die Beispiele stammen aus alten Zeiten.',
        ],
        correctIndex: 0,
        explanation: 'Der Folgesatz macht es explizit: Die erfolglosen Programme kommen in keiner Festrede vor. Es geht um eine verzerrte Auswahl.',
        evidence: '„Die ungezählten Forschungsprogramme, die nichts nach sich zogen, treten in keiner Festrede auf."',
      },
      {
        number: 3,
        question: 'Wie bewertet der Text die Position „Erkenntnis rechtfertigt sich selbst"?',
        options: [
          'als in sich stimmig, aber öffentlich wirkungslos',
          'als widersprüchlich und deshalb unhaltbar',
          'als die einzig vertretbare Haltung',
        ],
        correctIndex: 0,
        explanation: '„Vorzug der Konsequenz" und „Nachteil, dass sie niemanden überzeugt" stehen im selben Satz — Stimmigkeit ja, Wirkung nein.',
        evidence: '„hat den Vorzug der Konsequenz und den Nachteil, dass sie niemanden überzeugt"',
      },
      {
        number: 4,
        question: 'Welche der beiden Gefahren hält der Text für die vernachlässigte?',
        options: [
          'dass nur noch Absehbares finanziert wird',
          'dass Forschung sich keiner Rechenschaft mehr stellt',
          'dass die Öffentlichkeit das Interesse verliert',
        ],
        correctIndex: 1,
        explanation: '„Die zweite Gefahr" verweist auf den zweiten Halbsatz davor — den Verzicht auf jede Rechenschaft.',
        evidence: '„Die zweite Gefahr ist die weniger diskutierte"',
      },
      {
        number: 5,
        question: 'Warum soll der Verweis auf den späteren Nutzen seltener vorgebracht werden?',
        options: [
          'weil er sachlich unzutreffend ist',
          'weil er den Maßstab bestärkt, den er bestreiten will',
          'weil ihn niemand mehr hören will',
        ],
        correctIndex: 1,
        explanation: 'Der Schlusssatz sagt beides ausdrücklich: „nicht weil er unwahr wäre, sondern weil …". Die erste Option ist genau das, was der Text ausschließt.',
        evidence: '„weil jede Wiederholung den Maßstab weiter befestigt, gegen den er sich zu wehren vorgibt"',
      },
    ],
  },

  // ── Hörverstehen ───────────────────────────────────────────────────────────
  {
    id: 'hoeren-a1-01',
    skill: 'hoeren',
    level: 'A1',
    title: 'Durchsage am Bahnhof',
    instruction: 'Hören Sie zu. Sie können den Text zweimal hören. Lösen Sie dann die Aufgaben.',
    minutes: 6,
    focus: 'Zahlen, Zeiten und Gleise heraushören — die Angaben, auf die es bei Durchsagen wirklich ankommt.',
    text: `Sehr geehrte Fahrgäste, Achtung auf Gleis vier. Der Regionalzug nach Freiburg, Abfahrt vierzehn Uhr zwanzig, hat heute etwa zehn Minuten Verspätung. Grund dafür ist ein Signalproblem bei Offenburg. Der Zug fährt heute außerdem nicht von Gleis vier, sondern von Gleis sieben. Reisende nach Basel steigen bitte in Freiburg um. Wir bitten um Ihr Verständnis.`,
    questions: [
      {
        number: 1,
        question: 'Wohin fährt der Zug?',
        options: ['nach Basel', 'nach Freiburg', 'nach Offenburg'],
        correctIndex: 1,
        explanation: 'Basel und Offenburg kommen beide vor — Basel als Umsteigeziel, Offenburg als Ort der Störung. Das Ziel des Zuges ist Freiburg.',
        evidence: '„Der Regionalzug nach Freiburg"',
      },
      {
        number: 2,
        question: 'Wann sollte der Zug abfahren?',
        options: ['um 14:20', 'um 14:10', 'um 4:20'],
        correctIndex: 0,
        explanation: '„vierzehn Uhr zwanzig" ist 14:20. Die zehn Minuten sind die Verspätung, nicht die Uhrzeit.',
        evidence: '„Abfahrt vierzehn Uhr zwanzig"',
      },
      {
        number: 3,
        question: 'Von welchem Gleis fährt der Zug heute?',
        options: ['von Gleis vier', 'von Gleis sieben', 'von Gleis zehn'],
        correctIndex: 1,
        explanation: 'Gleis vier steht am Anfang der Durchsage und ist genau die Information, die danach widerrufen wird — der klassische Stolperstein bei Durchsagen.',
        evidence: '„nicht von Gleis vier, sondern von Gleis sieben"',
      },
      {
        number: 4,
        question: 'Warum hat der Zug Verspätung?',
        options: ['wegen des Wetters', 'wegen eines Signalproblems', 'wegen eines Unfalls'],
        correctIndex: 1,
        explanation: 'Der Grund wird ausdrücklich genannt.',
        evidence: '„Grund dafür ist ein Signalproblem bei Offenburg."',
      },
      {
        number: 5,
        question: 'Was sollen Reisende nach Basel tun?',
        options: ['in Freiburg umsteigen', 'in Offenburg warten', 'einen anderen Zug nehmen'],
        correctIndex: 0,
        explanation: 'Die Durchsage gibt genau eine Anweisung für diese Gruppe.',
        evidence: '„Reisende nach Basel steigen bitte in Freiburg um."',
      },
    ],
  },
  {
    id: 'hoeren-a2-01',
    skill: 'hoeren',
    level: 'A2',
    title: 'Nachricht auf der Mailbox',
    instruction: 'Hören Sie zu. Sie können den Text zweimal hören. Lösen Sie dann die Aufgaben.',
    minutes: 7,
    focus: 'Absprachen verstehen: wer, wann, wo — und was sich gegenüber dem ursprünglichen Plan geändert hat.',
    text: `Hallo Sandra, hier ist Marek. Du, das mit Samstag klappt leider nicht wie geplant. Meine Schwester kommt überraschend zu Besuch, sie bleibt bis Sonntagmittag. Wir könnten stattdessen am Freitagabend ins Kino gehen, der Film läuft um acht. Falls dir Freitag nicht passt, geht auch nächste Woche Dienstag, aber dann bitte etwas früher, weil ich am Mittwoch früh raus muss. Sag mir einfach per Nachricht Bescheid, ich sitze heute Nachmittag im Zug und kann nicht telefonieren. Ach ja, die Karten habe ich noch nicht gekauft — das mache ich erst, wenn wir uns einig sind. Bis dann!`,
    questions: [
      {
        number: 1,
        question: 'Warum sagt Marek den Samstag ab?',
        options: ['Er muss arbeiten.', 'Seine Schwester besucht ihn.', 'Er ist krank.'],
        correctIndex: 1,
        explanation: 'Der Grund kommt gleich im zweiten Satz.',
        evidence: '„Meine Schwester kommt überraschend zu Besuch"',
      },
      {
        number: 2,
        question: 'Was schlägt Marek zuerst vor?',
        options: ['Freitagabend ins Kino', 'Dienstag ins Kino', 'Sonntagmittag essen gehen'],
        correctIndex: 0,
        explanation: 'Dienstag ist der zweite Vorschlag, für den Fall, dass Freitag nicht passt. Sonntagmittag ist nur die Abreise der Schwester.',
        evidence: '„Wir könnten stattdessen am Freitagabend ins Kino gehen"',
      },
      {
        number: 3,
        question: 'Warum soll es am Dienstag früher losgehen?',
        options: [
          'weil der Film früher anfängt',
          'weil Marek am Mittwoch früh aufstehen muss',
          'weil das Kino früher schließt',
        ],
        correctIndex: 1,
        explanation: 'Die acht Uhr gehören zum Freitagsfilm, nicht zum Dienstag.',
        evidence: '„weil ich am Mittwoch früh raus muss"',
      },
      {
        number: 4,
        question: 'Wie soll Sandra antworten?',
        options: ['per Nachricht', 'per Anruf', 'per E-Mail'],
        correctIndex: 0,
        explanation: 'Er nennt sogar den Grund: Er sitzt im Zug und kann nicht telefonieren.',
        evidence: '„Sag mir einfach per Nachricht Bescheid"',
      },
      {
        number: 5,
        question: 'Wie ist der Stand bei den Kinokarten?',
        options: [
          'Marek hat sie schon gekauft.',
          'Sandra soll sie kaufen.',
          'Sie sind noch nicht gekauft.',
        ],
        correctIndex: 2,
        explanation: 'Er wartet bewusst ab, bis der Termin steht.',
        evidence: '„die Karten habe ich noch nicht gekauft"',
      },
    ],
  },
  {
    id: 'hoeren-b1-01',
    skill: 'hoeren',
    level: 'B1',
    title: 'Im Fundbüro',
    instruction: 'Hören Sie das Gespräch. Sie können es zweimal hören. Lösen Sie dann die Aufgaben.',
    minutes: 9,
    focus: 'Gespräche mit Rückfragen verstehen: Bedingungen, Fristen und Kosten korrekt mitschreiben.',
    text: `— Guten Tag, ich habe gestern Abend meinen Rucksack in der Straßenbahn liegen lassen, Linie drei.
— Guten Tag. Um welche Uhrzeit war das ungefähr?
— So gegen halb sieben, kurz nach Feierabend.
— Moment. Also, bei uns eingegangen ist heute Morgen ein grauer Rucksack von der Linie drei. Beschreiben Sie ihn mir bitte kurz.
— Grau, mit einem roten Anhänger am Reißverschluss. Drin sind ein Laptop und ein Regenschirm.
— Der Anhänger stimmt. Allerdings ist bei dem Rucksack hier kein Laptop dabei.
— Kein Laptop? Das wäre schlimm.
— Warten Sie, elektronische Geräte lagern wir getrennt, im Safe. Ich schaue nach … ja, ein Laptop wurde separat abgegeben, gleiche Fundnummer. Dann passt das.
— Was für ein Glück. Kann ich beides gleich mitnehmen?
— Grundsätzlich ja. Bringen Sie bitte Ihren Ausweis mit, den brauchen wir für die Übergabe. Eine Gebühr fällt in den ersten vierzehn Tagen nicht an, danach kostet die Lagerung drei Euro pro Woche.
— Und wenn ich es heute nicht mehr schaffe?
— Kein Problem, wir haben bis achtzehn Uhr geöffnet, samstags bis zwölf. Der Rucksack bleibt sechs Monate hier.`,
    questions: [
      {
        number: 1,
        question: 'Woran erkennt die Mitarbeiterin den Rucksack?',
        options: ['an der Farbe', 'am roten Anhänger', 'an der Fundnummer'],
        correctIndex: 1,
        explanation: 'Grau sind viele Rucksäcke; die Fundnummer kommt erst später ins Spiel. Bestätigt wird ausdrücklich der Anhänger.',
        evidence: '„Der Anhänger stimmt."',
      },
      {
        number: 2,
        question: 'Warum fehlte der Laptop zunächst?',
        options: [
          'Er wurde gestohlen.',
          'Geräte werden getrennt aufbewahrt.',
          'Er wurde noch nicht abgegeben.',
        ],
        correctIndex: 1,
        explanation: 'Die kurze Schrecksekunde löst sich sofort auf: Der Laptop liegt im Safe, unter derselben Fundnummer.',
        evidence: '„elektronische Geräte lagern wir getrennt, im Safe"',
      },
      {
        number: 3,
        question: 'Was muss der Mann zur Abholung mitbringen?',
        options: ['einen Ausweis', 'eine Quittung', 'die Fundnummer'],
        correctIndex: 0,
        explanation: 'Die Fundnummer erwähnt die Mitarbeiterin intern; verlangt wird nur der Ausweis.',
        evidence: '„Bringen Sie bitte Ihren Ausweis mit"',
      },
      {
        number: 4,
        question: 'Wann fallen Gebühren an?',
        options: [
          'sofort, drei Euro pro Woche',
          'erst nach zwei Wochen',
          'gar nicht',
        ],
        correctIndex: 1,
        explanation: 'Vierzehn Tage sind kostenlos, danach drei Euro pro Woche. Beide Angaben gehören zusammen.',
        evidence: '„Eine Gebühr fällt in den ersten vierzehn Tagen nicht an"',
      },
      {
        number: 5,
        question: 'Wie lange wird der Rucksack aufbewahrt?',
        options: ['vierzehn Tage', 'sechs Wochen', 'sechs Monate'],
        correctIndex: 2,
        explanation: 'Die vierzehn Tage betreffen die Gebühr, nicht die Aufbewahrung — zwei Fristen im selben Gespräch, die man auseinanderhalten muss.',
        evidence: '„Der Rucksack bleibt sechs Monate hier."',
      },
    ],
  },
  {
    id: 'hoeren-b2-01',
    skill: 'hoeren',
    level: 'B2',
    title: 'Radiointerview: Lärm in der Stadt',
    instruction: 'Hören Sie das Interview. Sie können es zweimal hören. Lösen Sie dann die Aufgaben.',
    minutes: 12,
    focus: 'Standpunkte im Gespräch verfolgen: Was behauptet die Expertin, was schränkt sie ein, was weist sie zurück?',
    text: `— Frau Dr. Reinhardt, Sie forschen zu Straßenlärm. Ist das wirklich mehr als ein Ärgernis?
— Deutlich mehr. Wir sehen bei dauerhafter Belastung messbare Effekte auf den Blutdruck, und zwar auch dann, wenn die Betroffenen angeben, sich an den Lärm gewöhnt zu haben. Das Gewöhnungsgefühl ist da, die körperliche Reaktion bleibt trotzdem.
— Nachts ist es vermutlich am schlimmsten?
— Nachts ist es am folgenreichsten, ja. Interessant ist aber, dass nicht die Lautstärke allein entscheidet. Ein gleichmäßiges Rauschen stört den Schlaf weniger als einzelne laute Ereignisse — ein einzelner Motorroller um drei Uhr wiegt schwerer als eine durchgehend befahrene Straße mit demselben Mittelwert.
— Was hilft? Schallschutzfenster?
— Sie helfen, aber sie verlagern das Problem nach innen. Wer bei geschlossenem Fenster schlafen muss, hat andere Nachteile. Wirksamer sind Maßnahmen an der Quelle: Tempo dreißig bringt oft mehr als teure Wände, weil der Reifenlärm mit der Geschwindigkeit stark zunimmt.
— Also Tempolimits überall?
— Das würde ich so nicht sagen. Auf einer Ausfallstraße ohne Wohnbebauung bringt das wenig. Es geht darum, wo Menschen schlafen — und dort ist die Wirkung gut belegt. Was ich für einen Irrweg halte, ist die Vorstellung, man könne das Problem allein den Betroffenen überlassen, nach dem Motto: Ohrstöpsel kaufen, fertig.`,
    questions: [
      {
        number: 1,
        question: 'Was sagt die Expertin über Gewöhnung an Lärm?',
        options: [
          'Wer sich gewöhnt hat, ist nicht mehr betroffen.',
          'Die körperliche Reaktion bleibt trotz Gewöhnung.',
          'Gewöhnung ist nur bei Nachtlärm möglich.',
        ],
        correctIndex: 1,
        explanation: 'Sie trennt ausdrücklich das subjektive Gefühl von der messbaren Reaktion.',
        evidence: '„Das Gewöhnungsgefühl ist da, die körperliche Reaktion bleibt trotzdem."',
      },
      {
        number: 2,
        question: 'Was stört den Schlaf laut Interview am meisten?',
        options: [
          'einzelne laute Ereignisse',
          'ein gleichmäßiges Rauschen',
          'die durchschnittliche Lautstärke',
        ],
        correctIndex: 0,
        explanation: 'Das Beispiel mit dem Motorroller ist genau dazu da, den Mittelwert als Maßstab zu entkräften.',
        evidence: '„Ein gleichmäßiges Rauschen stört den Schlaf weniger als einzelne laute Ereignisse"',
      },
      {
        number: 3,
        question: 'Welchen Nachteil nennt sie bei Schallschutzfenstern?',
        options: [
          'Sie sind wirkungslos.',
          'Man muss bei geschlossenem Fenster schlafen.',
          'Sie sind zu teuer.',
        ],
        correctIndex: 1,
        explanation: 'Sie sagt ausdrücklich, dass sie helfen — der Einwand ist ein anderer.',
        evidence: '„Wer bei geschlossenem Fenster schlafen muss, hat andere Nachteile."',
      },
      {
        number: 4,
        question: 'Wie steht sie zu Tempo dreißig?',
        options: [
          'überall, ohne Ausnahme',
          'dort, wo Menschen wohnen',
          'grundsätzlich wirkungslos',
        ],
        correctIndex: 1,
        explanation: 'Sie weist die Verallgemeinerung des Moderators zurück und grenzt ein: dort, wo Menschen schlafen.',
        evidence: '„Auf einer Ausfallstraße ohne Wohnbebauung bringt das wenig."',
      },
      {
        number: 5,
        question: 'Was hält sie für einen Irrweg?',
        options: [
          'die Verantwortung allein den Betroffenen zu geben',
          'Maßnahmen an der Lärmquelle',
          'Messungen des Mittelwerts',
        ],
        correctIndex: 0,
        explanation: 'Maßnahmen an der Quelle empfiehlt sie ja gerade. Der Irrweg ist die Individualisierung des Problems.',
        evidence: '„man könne das Problem allein den Betroffenen überlassen"',
      },
    ],
  },
  {
    id: 'hoeren-c1-01',
    skill: 'hoeren',
    level: 'C1',
    title: 'Vortrag: Warum Prognosen scheitern',
    instruction: 'Hören Sie den Vortragsausschnitt. Sie können ihn zweimal hören. Lösen Sie dann die Aufgaben.',
    minutes: 14,
    focus: 'Einem längeren Vortrag folgen: Gliederung, Beispiele und die eigentliche These auseinanderhalten.',
    text: `Ich möchte mit einem Missverständnis beginnen. Wenn eine Prognose nicht eintrifft, lautet der übliche Schluss, das Modell sei zu einfach gewesen. Man müsse mehr Variablen aufnehmen, feiner rechnen, länger messen. Diese Reaktion ist verständlich, und in manchen Fällen ist sie richtig. In vielen ist sie es nicht.

Denn es gibt eine Klasse von Systemen, bei denen zusätzliche Genauigkeit den Vorhersagehorizont nicht nennenswert verschiebt. Beim Wetter etwa verdoppelt eine wesentlich bessere Messung der Ausgangslage den brauchbaren Zeitraum nicht, sie verlängert ihn um Stunden. Nicht weil unsere Instrumente schlecht wären, sondern weil kleinste Abweichungen sich mit der Zeit vergrößern. Wer die Prognose retten will, indem er genauer misst, kämpft gegen die Struktur des Systems, nicht gegen die Grenzen seiner Technik.

Der zweite und meines Erachtens gravierendere Punkt betrifft Prognosen über Menschen. Hier wirkt die Vorhersage auf das zurück, was sie vorhersagt. Eine öffentlich verkündete Erwartung, ein bestimmter Markt werde einbrechen, verändert das Verhalten der Beteiligten — und zwar unabhängig davon, ob sie zutraf. Das ist kein Messproblem und durch keine Datenmenge zu beheben.

Was folgt daraus für die Praxis? Nicht, dass man das Prognostizieren einstellen sollte. Wohl aber, dass die Qualität einer Vorhersage weniger an ihrem Eintreffen zu messen wäre als an der Redlichkeit, mit der sie ihre eigene Reichweite angibt. Eine Prognose, die ihren Unsicherheitsbereich klar benennt und dann danebenliegt, hat mehr geleistet als eine, die zufällig trifft und den Eindruck erweckt, das sei planbar gewesen.`,
    questions: [
      {
        number: 1,
        question: 'Welches Missverständnis nennt der Vortragende zu Beginn?',
        options: [
          'dass Prognosen grundsätzlich unmöglich sind',
          'dass gescheiterte Prognosen immer an zu einfachen Modellen liegen',
          'dass Modelle zu viele Variablen enthalten',
        ],
        correctIndex: 1,
        explanation: 'Er bestreitet nicht, dass es diesen Fall gibt — er bestreitet, dass es immer der Fall ist.',
        evidence: '„lautet der übliche Schluss, das Modell sei zu einfach gewesen"',
      },
      {
        number: 2,
        question: 'Was zeigt das Wetter-Beispiel?',
        options: [
          'Bessere Messung verlängert den Horizont nur geringfügig.',
          'Wetterprognosen sind grundsätzlich unbrauchbar.',
          'Die Instrumente sind noch nicht genau genug.',
        ],
        correctIndex: 0,
        explanation: 'Er sagt ausdrücklich, es liege nicht an den Instrumenten — genau diese Deutung will das Beispiel ausschließen.',
        evidence: '„sie verlängert ihn um Stunden"',
      },
      {
        number: 3,
        question: 'Was ist das Besondere an Prognosen über Menschen?',
        options: [
          'Sie sind schwerer zu berechnen.',
          'Sie verändern das Verhalten, das sie vorhersagen.',
          'Sie beruhen auf zu wenigen Daten.',
        ],
        correctIndex: 1,
        explanation: 'Er stellt ausdrücklich klar, dass das kein Datenproblem ist.',
        evidence: '„Hier wirkt die Vorhersage auf das zurück, was sie vorhersagt."',
      },
      {
        number: 4,
        question: 'Woran soll die Qualität einer Prognose gemessen werden?',
        options: [
          'daran, ob sie eintrifft',
          'daran, wie offen sie ihre Unsicherheit angibt',
          'daran, wie viele Daten sie verarbeitet',
        ],
        correctIndex: 1,
        explanation: 'Das ist der eigentliche Vorschlag des Vortrags — ein anderer Maßstab, nicht ein besseres Modell.',
        evidence: '„an der Redlichkeit, mit der sie ihre eigene Reichweite angibt"',
      },
      {
        number: 5,
        question: 'Wie bewertet er eine zufällig zutreffende Prognose?',
        options: [
          'als bestes mögliches Ergebnis',
          'als weniger wertvoll als eine ehrliche Fehlprognose',
          'als gleichwertig mit jeder anderen',
        ],
        correctIndex: 1,
        explanation: 'Der Schlusssatz vergleicht genau diese beiden Fälle und gibt der ehrlichen Fehlprognose den Vorzug.',
        evidence: '„hat mehr geleistet als eine, die zufällig trifft"',
      },
    ],
  },
  {
    id: 'hoeren-c2-01',
    skill: 'hoeren',
    level: 'C2',
    title: 'Podiumsgespräch: Das Ende der Fußnote',
    instruction: 'Hören Sie den Ausschnitt aus einem Podiumsgespräch. Sie können ihn zweimal hören.',
    minutes: 15,
    focus: 'Mehrere Sprechende unterscheiden, Ironie erkennen und Zustimmung von höflichem Widerspruch trennen.',
    text: `— Herr Kollege, Sie haben geschrieben, die Fußnote sei ein Auslaufmodell. Das klingt kokett.
— Es war auch etwas kokett gemeint, aber nicht nur. Meine Beobachtung ist schlicht: Der Zweck der Fußnote war die Überprüfbarkeit. Wer wissen wollte, worauf sich eine Behauptung stützt, konnte nachschlagen. Diese Funktion ist inzwischen weitgehend an die Suchmaschine übergegangen.
— Da würde ich sofort widersprechen. Die Suchmaschine zeigt mir, dass etwas existiert. Die Fußnote sagt mir, warum der Autor es für einschlägig hielt. Das ist nicht dasselbe, und der Unterschied ist der ganze Punkt.
— Das räume ich ein. Nur beobachte ich, dass die Fußnote diese zweite Funktion immer seltener erfüllt. Sie ist zur Geste geworden — man belegt, dass man belegt hat. Ein Verweis auf dreihundert Seiten ohne Seitenzahl ist keine Rechenschaft, sondern deren Simulation.
— Dem stimme ich zu, aber daraus folgt doch nicht, dass die Fußnote überholt ist. Es folgt, dass sie schlecht gemacht wird. Sie diagnostizieren einen Verfall und nennen ihn Fortschritt.
— Der Vorwurf sitzt. Ich würde meine These deshalb enger fassen: Nicht die Fußnote ist überholt, sondern die Selbstverständlichkeit, mit der ihre bloße Anwesenheit als Beleg von Sorgfalt gilt.
— So formuliert, sind wir uns überraschend einig — was das Podium natürlich ruiniert.`,
    questions: [
      {
        number: 1,
        question: 'Welche Funktion der Fußnote ist laut dem ersten Sprecher an die Suchmaschine übergegangen?',
        options: ['die Überprüfbarkeit', 'die Auswahl des Einschlägigen', 'die Wertung der Quellen'],
        correctIndex: 0,
        explanation: 'Genau die zweite Funktion — die Auswahl — hält der Widerpart der Suchmaschine ja entgegen.',
        evidence: '„Der Zweck der Fußnote war die Überprüfbarkeit."',
      },
      {
        number: 2,
        question: 'Worin besteht der Einwand der zweiten Sprecherin?',
        options: [
          'Suchmaschinen sind unzuverlässig.',
          'Die Fußnote zeigt die Relevanzentscheidung des Autors.',
          'Fußnoten sind leichter zu lesen.',
        ],
        correctIndex: 1,
        explanation: 'Sie bestreitet nicht die Existenzauskunft der Suchmaschine, sondern deren Gleichsetzung mit einer Begründung.',
        evidence: '„Die Fußnote sagt mir, warum der Autor es für einschlägig hielt."',
      },
      {
        number: 3,
        question: 'Was meint der erste Sprecher mit „man belegt, dass man belegt hat"?',
        options: [
          'Belege werden doppelt geprüft.',
          'Der Beleg ist nur noch eine Form ohne Inhalt.',
          'Es wird zu viel belegt.',
        ],
        correctIndex: 1,
        explanation: 'Der Folgesatz macht es explizit: Simulation von Rechenschaft, nicht Rechenschaft.',
        evidence: '„sondern deren Simulation"',
      },
      {
        number: 4,
        question: 'Wie reagiert der erste Sprecher auf den Vorwurf „Verfall und nennen ihn Fortschritt"?',
        options: [
          'Er weist ihn zurück.',
          'Er akzeptiert ihn und schränkt seine These ein.',
          'Er ignoriert ihn.',
        ],
        correctIndex: 1,
        explanation: '„Der Vorwurf sitzt" ist eine Zustimmung; darauf folgt eine engere Fassung der These.',
        evidence: '„Ich würde meine These deshalb enger fassen"',
      },
      {
        number: 5,
        question: 'Wie ist der letzte Satz zu verstehen?',
        options: [
          'als ernste Kritik am Podium',
          'als ironische Bemerkung über die entstandene Einigkeit',
          'als Ankündigung, das Gespräch zu beenden',
        ],
        correctIndex: 1,
        explanation: 'Ein Podium lebt vom Streit; die Bemerkung kommentiert scherzhaft, dass der Streit gerade beigelegt wurde.',
        evidence: '„was das Podium natürlich ruiniert"',
      },
    ],
  },

  // ── B1 · Konsum ────────────────────────────────────────────────────────────
  //
  // Four short notices rather than one long text. That is its own reading
  // skill: you are not following an argument, you are deciding which of several
  // similar-sounding items answers the question — and the distractors here are
  // all true statements about the *wrong* notice.
  {
    id: 'lesen-b1-02',
    skill: 'lesen',
    level: 'B1',
    title: 'Vier Meldungen zum Thema Konsum',
    instruction: 'Lesen Sie die vier Meldungen und lösen Sie die Aufgaben 1–5.',
    minutes: 12,
    focus: 'Mehrere kurze Texte nebeneinander auswerten: die Meldung finden, die wirklich gemeint ist, statt die, die ähnlich klingt.',
    // One line per paragraph, like the other tasks here: the reader renders with
    // pre-wrap, so hard wraps would break both the phone layout and the
    // evidence highlighting, which matches on plain substrings.
    text: `A — Alt wird wieder neu
Im Stadtteilzentrum Nordend öffnet einmal im Monat die Reparaturwerkstatt. Handwerklich versierte Nachbarinnen und Nachbarn bringen dort defekte Toaster, Lampen und Fahrräder wieder zum Laufen. Alle helfen ehrenamtlich; Werkzeug und Material stehen bereit. Wer nichts zu reparieren hat, kommt trotzdem — für Kaffee und Gespräche. Nächste Termine: 12. und 26. Oktober, 15–18 Uhr.

B — Zu schade für die Tonne
Die App Restfein verbindet Betriebe, bei denen abends Ware übrig bleibt, mit Kundinnen und Kunden in der Nähe. Bäckereien, Kantinen und kleine Läden stellen kurz vor Ladenschluss ein, was noch da ist; abgeholt wird meist zum halben Preis. Was genau in der Tüte landet, erfährt man erst beim Abholen — das gehört zum Konzept.

C — Wer teilt sich ein Auto?
Eine Befragung unter 2.400 Personen zeigt, wer Carsharing wirklich nutzt. Am höchsten ist der Anteil bei den 18- bis 29-Jährigen. Deutlich seltener greifen Haushalte mit mehreren Personen darauf zurück: Wer Kinder hat, entscheidet sich in der Regel doch für einen eigenen Wagen. Das Einkommen spielt dagegen eine kleinere Rolle als erwartet.

D — Erst denken, dann entrümpeln
Der Ratgeber „Weniger tut gut" nimmt sich auf knapp 120 Seiten vor, was die meisten Aufräumbücher auslassen: nicht den Kleiderschrank, sondern die Gewohnheiten dahinter. Warum kaufen wir Dinge, die wir schon besitzen? Die Antworten sind unbequem, aber der Ton bleibt freundlich.`,
    questions: [
      {
        number: 1,
        question: 'In welcher Meldung geht es darum, Dinge wieder brauchbar zu machen?',
        options: ['A', 'B', 'D'],
        correctIndex: 0,
        explanation: 'B rettet Lebensmittel, D räumt auf. Nur in A werden kaputte Gegenstände tatsächlich repariert.',
        evidence: 'bringen dort defekte Toaster, Lampen und Fahrräder wieder zum Laufen',
      },
      {
        number: 2,
        question: 'Was ist bei der App in Meldung B ungewöhnlich?',
        options: [
          'Man zahlt den vollen Preis.',
          'Man weiß vorher nicht, was man bekommt.',
          'Man muss die Ware liefern lassen.',
        ],
        correctIndex: 1,
        explanation: 'Der halbe Preis und das Abholen sind beide genannt — aber als normale Merkmale. Das Ungewöhnliche ist die Überraschung, und der Text sagt ausdrücklich, dass sie zum Konzept gehört.',
        evidence: 'erfährt man erst beim Abholen — das gehört zum Konzept',
      },
      {
        number: 3,
        question: 'Was sagt Meldung C über Familien?',
        options: [
          'Sie nutzen Carsharing besonders oft.',
          'Sie kaufen meistens doch ein eigenes Auto.',
          'Sie wurden nicht befragt.',
        ],
        correctIndex: 1,
        explanation: 'Die 18- bis 29-Jährigen sind die Gruppe mit dem höchsten Anteil, nicht die Familien. Für Haushalte mit Kindern sagt der Text das Gegenteil.',
        evidence: 'Wer Kinder hat, entscheidet sich in der Regel doch für einen eigenen Wagen',
      },
      {
        number: 4,
        question: 'Wodurch unterscheidet sich das Buch in Meldung D von anderen Aufräumbüchern?',
        options: [
          'Es ist deutlich kürzer.',
          'Es beschäftigt sich mit dem Verhalten, nicht mit dem Schrank.',
          'Es ist strenger im Ton.',
        ],
        correctIndex: 1,
        explanation: 'Die Seitenzahl wird genannt, aber nicht als Unterschied; und der Ton bleibt laut Text ausdrücklich freundlich. Der Unterschied liegt im Gegenstand: die Gewohnheiten.',
        evidence: 'nicht den Kleiderschrank, sondern die Gewohnheiten dahinter',
      },
      {
        number: 5,
        question: 'Welche zwei Meldungen kommen ohne Bezahlung aus?',
        options: ['A und D', 'nur A', 'B und C'],
        correctIndex: 1,
        explanation: 'In A helfen alle ehrenamtlich und das Material steht bereit. D ist ein Buch, das man kauft; in B zahlt man den halben Preis. Also nur A.',
        evidence: 'Alle helfen ehrenamtlich; Werkzeug und Material stehen bereit',
      },
    ],
  },

  // ── B1 · Gesundheit ────────────────────────────────────────────────────────
  //
  // The health chapter's own move: a short popular-science text whose claims are
  // all hedged. The questions turn on those hedges — "wirkt wie", "es scheint
  // so", "kann" — because reading health writing badly means reading a maybe as
  // a promise.
  {
    id: 'lesen-b1-03',
    skill: 'lesen',
    level: 'B1',
    title: 'Wandern — unterschätzt?',
    instruction: 'Lesen Sie den Text und lösen Sie die Aufgaben 1–5.',
    minutes: 12,
    focus: 'Populärwissenschaftliche Texte genau lesen: Was ist belegt, was ist nur eine Vermutung, und was steht gar nicht da?',
    text: `Wandern gilt vielen als Sport für Ältere, über den man höchstens milde lächelt. Wer es einmal ernsthaft versucht hat, sieht das anders — und die Forschung inzwischen auch.

Eine breit angelegte Untersuchung hat nachgewiesen, dass eine dreistündige Wanderung ähnlich wirkt wie ein Ausdauertraining. Sie stärkt das Herz-Kreislauf-System, und anders als beim Laufen werden Knochen und Gelenke dabei kaum belastet. Registriert wurde außerdem, dass die Stimmung der Untersuchten nach der Wanderung deutlich besser war als vorher.

Woran das genau liegt, ist offen. Es scheint so, als würde das Gehirn beim Wandern auf Entspannungsmodus schalten; eine große Rolle spielt dabei wohl auch die Landschaft. Sicher ist dagegen, dass die Bewegung die Durchblutung des Gehirns anregt.

Die gute Nachricht für alle ohne Berge in der Nähe: Man muss gar nicht wandern. Schon eine halbe Stunde zügiges Gehen pro Tag fördert die Gesundheit spürbar. Entscheidend ist weniger, wo man geht, als dass man überhaupt regelmäßig losgeht.`,
    questions: [
      {
        number: 1,
        question: 'Was hat die Untersuchung nachgewiesen?',
        options: [
          'dass Wandern besser wirkt als Ausdauertraining',
          'dass Wandern ähnlich wirkt wie Ausdauertraining',
          'dass Wandern nur für Ältere geeignet ist',
        ],
        correctIndex: 1,
        explanation: '„ähnlich wie" heißt vergleichbar, nicht besser. Der Text steigert an keiner Stelle.',
        evidence: 'dass eine dreistündige Wanderung ähnlich wirkt wie ein Ausdauertraining',
      },
      {
        number: 2,
        question: 'Welchen Vorteil hat Wandern gegenüber dem Laufen?',
        options: [
          'Es geht schneller.',
          'Knochen und Gelenke werden weniger belastet.',
          'Man braucht keine Ausrüstung.',
        ],
        correctIndex: 1,
        explanation: 'Der Vergleich mit dem Laufen kommt genau einmal vor, und zwar an dieser Stelle.',
        evidence: 'anders als beim Laufen werden Knochen und Gelenke dabei kaum belastet',
      },
      {
        number: 3,
        question: 'Was sagt der Text über die Ursache der besseren Stimmung?',
        options: [
          'Sie ist wissenschaftlich geklärt.',
          'Sie ist noch nicht geklärt.',
          'Sie liegt allein an der Landschaft.',
        ],
        correctIndex: 1,
        explanation: '„Woran das genau liegt, ist offen" und „Es scheint so, als würde …" sind beides Hedges. Die Landschaft spielt „wohl auch" eine Rolle — also vermutlich, und nicht allein.',
        evidence: 'Woran das genau liegt, ist offen',
      },
      {
        number: 4,
        question: 'Welche Aussage im Text ist NICHT als Vermutung formuliert?',
        options: [
          'dass das Gehirn auf Entspannungsmodus schaltet',
          'dass die Landschaft eine große Rolle spielt',
          'dass die Bewegung die Durchblutung des Gehirns anregt',
        ],
        correctIndex: 2,
        explanation: 'Die ersten beiden stehen mit „es scheint so" und „wohl". Nur die Durchblutung wird mit „Sicher ist dagegen" eingeleitet.',
        evidence: 'Sicher ist dagegen, dass die Bewegung die Durchblutung des Gehirns anregt',
      },
      {
        number: 5,
        question: 'Was empfiehlt der Text Menschen ohne Berge in der Nähe?',
        options: [
          'täglich eine halbe Stunde zügig zu gehen',
          'stattdessen Ausdauertraining im Studio',
          'am Wochenende längere Strecken zu fahren',
        ],
        correctIndex: 0,
        explanation: 'Der letzte Absatz nennt genau diese Alternative — und begründet sie damit, dass die Regelmäßigkeit wichtiger ist als der Ort.',
        evidence: 'Schon eine halbe Stunde zügiges Gehen pro Tag fördert die Gesundheit spürbar',
      },
    ],
  },

  // ── Richtig / Falsch / Steht nicht im Text ────────────────────────────────
  //
  // The third option is what makes this format worth having. Judging a
  // statement false and finding that the text simply never addressed it are
  // different mistakes, and only the first is about comprehension — the second
  // is about resisting the urge to fill a gap with what you already assume.
  // Those items carry no evidence quote, because there is nothing to quote.
  {
    id: 'lesen-a1-02',
    skill: 'lesen',
    format: 'truefalse',
    level: 'A1',
    title: 'Hausordnung im Mehrfamilienhaus',
    instruction: 'Lesen Sie die Hausordnung. Sind die Sätze richtig oder falsch? Manches steht nicht im Text.',
    minutes: 8,
    focus: 'Nur das bewerten, was wirklich dasteht — nicht das, was man erwartet.',
    text: `Hausordnung — Lindenweg 8

Ruhezeiten: von 22.00 bis 7.00 Uhr und sonntags den ganzen Tag.

Müll: Die gelbe Tonne wird jeden zweiten Dienstag geleert. Papier und Glas bringen Sie bitte selbst zu den Containern am Parkplatz.

Treppenhaus: Bitte stellen Sie keine Fahrräder, Schuhe oder Kinderwagen ins Treppenhaus. Der Fahrradkeller ist im Erdgeschoss.

Waschküche: Jede Wohnung hat einen festen Waschtag. Der Plan hängt an der Tür der Waschküche.

Haustür: Ab 21.00 Uhr bitte immer abschließen.

Bei Fragen wenden Sie sich an Frau Kern, Wohnung 3.`,
    questions: [
      {
        number: 1,
        question: 'Am Sonntag muss man den ganzen Tag leise sein.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Die Ruhezeiten nennen den Sonntag ausdrücklich und ohne Einschränkung: den ganzen Tag.',
        evidence: 'sonntags den ganzen Tag',
      },
      {
        number: 2,
        question: 'Fahrräder darf man im Treppenhaus abstellen.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 1,
        explanation: 'Der Text verbietet genau das und nennt sogar die Alternative: den Fahrradkeller im Erdgeschoss.',
        evidence: 'Bitte stellen Sie keine Fahrräder, Schuhe oder Kinderwagen ins Treppenhaus.',
      },
      {
        number: 3,
        question: 'Das Waschen in der Waschküche kostet zwei Euro.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 2,
        explanation: 'Über Kosten sagt die Hausordnung nichts. Sie regelt nur, dass jede Wohnung einen festen Waschtag hat. Weder richtig noch falsch — es steht einfach nicht da.',
        evidence: '',
      },
      {
        number: 4,
        question: 'Papier muss man selbst zu den Containern bringen.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Nur die gelbe Tonne wird abgeholt. Für Papier und Glas nennt der Text die Container am Parkplatz.',
        evidence: 'Papier und Glas bringen Sie bitte selbst zu den Containern am Parkplatz.',
      },
      {
        number: 5,
        question: 'Die Haustür muss ab 21 Uhr abgeschlossen werden.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Der Abschnitt Haustür nennt genau diese Uhrzeit.',
        evidence: 'Ab 21.00 Uhr bitte immer abschließen.',
      },
      {
        number: 6,
        question: 'Frau Kern ist die Hausmeisterin.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 2,
        explanation: 'Der Text sagt nur, dass man sich bei Fragen an Frau Kern wenden soll — nicht, was sie ist. Sie könnte auch einfach eine Nachbarin sein.',
        evidence: '',
      },
    ],
  },
  {
    id: 'lesen-a1-03',
    skill: 'lesen',
    level: 'A1',
    title: 'Eine Speisekarte',
    instruction: 'Lesen Sie die Karte und beantworten Sie die Fragen.',
    minutes: 7,
    focus: 'Preise, Zeiten und Zusätze in einer Karte finden — nicht jedes Wort verstehen.',
    text: `Café am Markt — Speisekarte

Frühstück (nur bis 11.30 Uhr)
Kleines Frühstück: Brötchen, Butter, Marmelade, Kaffee — 5,50 €
Großes Frühstück: dazu Ei, Käse, Wurst, Orangensaft — 9,80 €

Mittagessen (11.30–15.00 Uhr)
Suppe des Tages — 4,20 €
Nudeln mit Tomatensoße (vegetarisch) — 8,50 €
Schnitzel mit Kartoffeln und Salat — 12,90 €

Kuchen — 3,50 € pro Stück
Kaffee — 2,80 € · Tee — 2,50 € · Wasser — 2,20 €

Montag Ruhetag. Dienstag bis Sonntag 8–18 Uhr.
Wir nehmen keine Karte. Bitte bar bezahlen.`,
    questions: [
      {
        number: 1,
        question: 'Sie kommen um 12 Uhr. Was können Sie noch bestellen?',
        options: ['nur das Mittagessen', 'Frühstück und Mittagessen', 'nur das große Frühstück'],
        correctIndex: 0,
        explanation: 'Frühstück gibt es nur bis 11.30 Uhr. Um 12 Uhr ist die Zeit vorbei, das Mittagessen läuft aber schon.',
        evidence: 'Frühstück (nur bis 11.30 Uhr)',
      },
      {
        number: 2,
        question: 'Was kostet das große Frühstück?',
        options: ['5,50 €', '9,80 €', '12,90 €'],
        correctIndex: 1,
        explanation: 'Der Preis steht direkt hinter der Beschreibung des großen Frühstücks.',
        evidence: 'Großes Frühstück: dazu Ei, Käse, Wurst, Orangensaft — 9,80 €',
      },
      {
        number: 3,
        question: 'Sie essen kein Fleisch. Was passt?',
        options: ['Schnitzel mit Kartoffeln', 'Nudeln mit Tomatensoße', 'Suppe des Tages'],
        correctIndex: 1,
        explanation: 'Bei den Nudeln steht ausdrücklich „vegetarisch". Bei der Suppe steht nicht, was darin ist — das reicht nicht.',
        evidence: 'Nudeln mit Tomatensoße (vegetarisch)',
      },
      {
        number: 4,
        question: 'Sie möchten am Montag ins Café gehen. Geht das?',
        options: ['Ja, von 8 bis 18 Uhr', 'Nein, montags ist geschlossen', 'Nur am Vormittag'],
        correctIndex: 1,
        explanation: 'Ruhetag heißt geschlossen. Die Öffnungszeiten gelten erst ab Dienstag.',
        evidence: 'Montag Ruhetag.',
      },
      {
        number: 5,
        question: 'Wie können Sie bezahlen?',
        options: ['mit Karte', 'mit Bargeld', 'mit Karte oder bar'],
        correctIndex: 1,
        explanation: 'Der letzte Satz sagt es direkt: keine Karte, bitte bar bezahlen.',
        evidence: 'Wir nehmen keine Karte.',
      },
    ],
  },
  {
    id: 'hoeren-a1-02',
    skill: 'hoeren',
    level: 'A1',
    title: 'Nachricht auf dem Anrufbeantworter',
    instruction: 'Hören Sie die Nachricht und beantworten Sie die Fragen.',
    minutes: 8,
    focus: 'Namen, Uhrzeiten und Telefonnummern beim Hören festhalten.',
    text: `Hallo Frau Bauer, hier ist Kaya Demir von der Sprachschule Mitte.

Ich rufe wegen Ihres Kurses an. Der Deutschkurs A1 beginnt nicht am Montag, sondern erst am Mittwoch. Wir fangen um achtzehn Uhr an, nicht um siebzehn Uhr.

Der Raum ist auch neu: Raum zweihundertvier im zweiten Stock.

Bitte bringen Sie zur ersten Stunde das Buch mit. Sie können es bei uns kaufen, es kostet vierundzwanzig Euro.

Wenn Sie Fragen haben, rufen Sie mich an: null zwei zwei eins, vier vier fünf fünf sechs sechs.

Auf Wiederhören!`,
    questions: [
      {
        number: 1,
        question: 'Wann beginnt der Kurs?',
        options: ['am Montag', 'am Mittwoch', 'am Freitag'],
        correctIndex: 1,
        explanation: 'Die Nachricht nennt beide Tage. Montag ist der alte Termin — „nicht am Montag, sondern erst am Mittwoch".',
        evidence: 'Der Deutschkurs A1 beginnt nicht am Montag, sondern erst am Mittwoch.',
      },
      {
        number: 2,
        question: 'Um wie viel Uhr fängt der Kurs an?',
        options: ['um 17 Uhr', 'um 18 Uhr', 'um 20 Uhr'],
        correctIndex: 1,
        explanation: 'Auch hier stehen zwei Zeiten im Satz. Die neue ist achtzehn Uhr, siebzehn Uhr wird ausdrücklich verneint.',
        evidence: 'Wir fangen um achtzehn Uhr an, nicht um siebzehn Uhr.',
      },
      {
        number: 3,
        question: 'Wo findet der Kurs statt?',
        options: ['in Raum 204', 'in Raum 240', 'in Raum 402'],
        correctIndex: 0,
        explanation: 'zweihundertvier ist 204. Die Ziffern in der Hörreihenfolge zu notieren führt hier zum Fehler.',
        evidence: 'Raum zweihundertvier im zweiten Stock',
      },
      {
        number: 4,
        question: 'Was kostet das Buch?',
        options: ['14 Euro', '24 Euro', '44 Euro'],
        correctIndex: 1,
        explanation: 'vierundzwanzig ist 24 — erst die Vier, dann die Zwanzig.',
        evidence: 'es kostet vierundzwanzig Euro',
      },
      {
        number: 5,
        question: 'Was soll Frau Bauer zur ersten Stunde mitbringen?',
        options: ['das Buch', 'einen Ausweis', 'das Geld für den Kurs'],
        correctIndex: 0,
        explanation: 'Nur das Buch wird genannt. Über Ausweis oder Kursgebühr sagt die Nachricht nichts.',
        evidence: 'Bitte bringen Sie zur ersten Stunde das Buch mit.',
      },
    ],
  },
  {
    id: 'lesen-a2-02',
    skill: 'lesen',
    format: 'truefalse',
    level: 'A2',
    title: 'E-Mail von der Sprachschule',
    instruction: 'Lesen Sie die E-Mail. Sind die Sätze richtig oder falsch? Manches steht nicht im Text.',
    minutes: 9,
    focus: 'Genau lesen, was zugesagt wird und was offenbleibt.',
    text: `Betreff: Ihr Kurs B1.2 — wichtige Informationen

Liebe Kursteilnehmerinnen und Kursteilnehmer,

der Kurs B1.2 beginnt am Montag, dem 14. April, um 18.00 Uhr in Raum 204.

Bitte bringen Sie zur ersten Stunde das Lehrbuch mit. Es kostet 24 Euro und ist im Sekretariat erhältlich. Das Arbeitsbuch brauchen Sie erst ab der dritten Woche.

Der Kurs findet montags und mittwochs statt, insgesamt 16 Termine. In den Osterferien (21. bis 25. April) fällt der Unterricht aus.

Wenn Sie mehr als vier Termine versäumen, können wir Ihnen leider keine Teilnahmebestätigung ausstellen.

Die Prüfung am Ende des Kurses ist freiwillig. Wer teilnehmen möchte, meldet sich bitte bis zum 30. Mai im Sekretariat an.

Mit freundlichen Grüßen
Sprachschule Mitte`,
    questions: [
      {
        number: 1,
        question: 'Der Kurs findet zweimal pro Woche statt.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Montags und mittwochs sind zwei Tage in der Woche.',
        evidence: 'Der Kurs findet montags und mittwochs statt',
      },
      {
        number: 2,
        question: 'Das Arbeitsbuch muss man zur ersten Stunde mitbringen.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 1,
        explanation: 'Zur ersten Stunde ist nur das Lehrbuch nötig. Das Arbeitsbuch wird ausdrücklich erst ab der dritten Woche gebraucht.',
        evidence: 'Das Arbeitsbuch brauchen Sie erst ab der dritten Woche.',
      },
      {
        number: 3,
        question: 'Die Prüfung kostet zusätzlich Geld.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 2,
        explanation: 'Die E-Mail sagt, dass die Prüfung freiwillig ist und wie man sich anmeldet — über Kosten steht nichts. Dass eine Prüfung meistens etwas kostet, ist Vorwissen, kein Textinhalt.',
        evidence: '',
      },
      {
        number: 4,
        question: 'Wer fünf Termine verpasst, bekommt keine Teilnahmebestätigung.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Die Grenze liegt bei mehr als vier Terminen — fünf ist mehr als vier.',
        evidence: 'Wenn Sie mehr als vier Termine versäumen',
      },
      {
        number: 5,
        question: 'In der Woche vom 21. April gibt es keinen Unterricht.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Die Osterferien sind mit genau diesen Daten genannt, und in dieser Zeit fällt der Unterricht aus.',
        evidence: 'In den Osterferien (21. bis 25. April) fällt der Unterricht aus.',
      },
      {
        number: 6,
        question: 'Man kann sich noch im Juni für die Prüfung anmelden.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 1,
        explanation: 'Die Anmeldung läuft bis zum 30. Mai. Im Juni ist die Frist vorbei.',
        evidence: 'meldet sich bitte bis zum 30. Mai im Sekretariat an',
      },
    ],
  },
  {
    id: 'lesen-a2-03',
    skill: 'lesen',
    level: 'A2',
    title: 'Vier Wohnungsanzeigen',
    instruction: 'Lesen Sie die Anzeigen und beantworten Sie die Fragen.',
    minutes: 9,
    focus: 'Abkürzungen und Bedingungen in Anzeigen verstehen, ohne jedes Wort zu kennen.',
    text: `A) 2-Zimmer-Wohnung, 54 m², 3. Stock ohne Aufzug. 620 € warm.
Kaution: 2 Monatsmieten. Keine Haustiere. Frei ab 1. März.

B) 1-Zimmer-Apartment, 28 m², möbliert, Internet inklusive. 550 € warm.
Nur für 6 Monate zu vermieten. Frei ab sofort.

C) 3-Zimmer-Wohnung mit Balkon, 78 m², Erdgeschoss. 890 € warm.
Haustiere nach Absprache. Waschmaschine vorhanden. Frei ab 15. April.

D) Zimmer in 4er-WG, 16 m², 380 € warm. Küche und Bad gemeinsam.
Nur an Studierende. Frei ab 1. März.

Alle Anzeigen: Besichtigung nur nach Terminvereinbarung, Tel. 0221 998877.`,
    questions: [
      {
        number: 1,
        question: 'Welche Wohnung ist möbliert?',
        options: ['A', 'B', 'C'],
        correctIndex: 1,
        explanation: 'Nur bei B steht „möbliert". Bei den anderen wird nichts über Möbel gesagt.',
        evidence: '1-Zimmer-Apartment, 28 m², möbliert, Internet inklusive.',
      },
      {
        number: 2,
        question: 'Sie haben eine Katze. Welche Wohnung kommt infrage?',
        options: ['A', 'C', 'D'],
        correctIndex: 1,
        explanation: 'C erlaubt Haustiere nach Absprache. A verbietet sie ausdrücklich, und bei D geht es um ein WG-Zimmer nur für Studierende.',
        evidence: 'Haustiere nach Absprache.',
      },
      {
        number: 3,
        question: 'Welche Wohnung ist am günstigsten?',
        options: ['B', 'D', 'A'],
        correctIndex: 1,
        explanation: 'D kostet 380 € — deutlich weniger als B mit 550 €.',
        evidence: 'Zimmer in 4er-WG, 16 m², 380 € warm.',
      },
      {
        number: 4,
        question: 'Sie brauchen eine Wohnung nur für ein halbes Jahr.',
        options: ['B passt', 'C passt', 'Keine passt'],
        correctIndex: 0,
        explanation: 'B wird ausdrücklich nur für sechs Monate vermietet — genau ein halbes Jahr.',
        evidence: 'Nur für 6 Monate zu vermieten.',
      },
      {
        number: 5,
        question: 'Wie bekommt man einen Besichtigungstermin?',
        options: ['einfach vorbeikommen', 'anrufen', 'eine E-Mail schreiben'],
        correctIndex: 1,
        explanation: 'Am Ende steht: Besichtigung nur nach Terminvereinbarung, mit einer Telefonnummer.',
        evidence: 'Besichtigung nur nach Terminvereinbarung, Tel. 0221 998877.',
      },
      {
        number: 6,
        question: 'Welche Wohnung hat keinen Aufzug?',
        options: ['A', 'B', 'C'],
        correctIndex: 0,
        explanation: 'Bei A steht „3. Stock ohne Aufzug". C liegt im Erdgeschoss, dort braucht man keinen.',
        evidence: '3. Stock ohne Aufzug.',
      },
    ],
  },
  {
    id: 'hoeren-a2-02',
    skill: 'hoeren',
    level: 'A2',
    title: 'Durchsage im Kaufhaus',
    instruction: 'Hören Sie die Durchsage und beantworten Sie die Fragen.',
    minutes: 8,
    focus: 'Stockwerke, Uhrzeiten und Angebote heraushören.',
    text: `Liebe Kundinnen und Kunden, herzlich willkommen im Kaufhaus Nord.

Wir möchten Sie auf unser Angebot der Woche hinweisen: Im zweiten Stock finden Sie alle Winterjacken um dreißig Prozent reduziert. Das Angebot gilt nur noch bis Samstag.

Unser Restaurant im vierten Stock hat heute bis zwanzig Uhr geöffnet. Der Mittagstisch kostet acht Euro fünfzig.

Bitte beachten Sie: Die Rolltreppe zum dritten Stock wird gerade repariert. Benutzen Sie bitte den Aufzug neben der Information im Erdgeschoss.

Das Kaufhaus schließt heute um einundzwanzig Uhr. Wir danken für Ihren Einkauf.`,
    questions: [
      {
        number: 1,
        question: 'Wo finden Sie die reduzierten Winterjacken?',
        options: ['im zweiten Stock', 'im dritten Stock', 'im vierten Stock'],
        correctIndex: 0,
        explanation: 'Die Durchsage nennt drei Stockwerke. Die Jacken sind im zweiten, das Restaurant im vierten.',
        evidence: 'Im zweiten Stock finden Sie alle Winterjacken um dreißig Prozent reduziert.',
      },
      {
        number: 2,
        question: 'Wie lange gilt das Angebot?',
        options: ['bis Freitag', 'bis Samstag', 'bis Sonntag'],
        correctIndex: 1,
        explanation: 'Das Angebot gilt nur noch bis Samstag.',
        evidence: 'Das Angebot gilt nur noch bis Samstag.',
      },
      {
        number: 3,
        question: 'Was kostet der Mittagstisch?',
        options: ['8,50 €', '8,15 €', '18,50 €'],
        correctIndex: 0,
        explanation: 'acht Euro fünfzig ist 8,50 €. Preise werden ohne Komma gesprochen.',
        evidence: 'Der Mittagstisch kostet acht Euro fünfzig.',
      },
      {
        number: 4,
        question: 'Warum sollen Sie den Aufzug benutzen?',
        options: [
          'Die Rolltreppe zum dritten Stock ist kaputt',
          'Der Aufzug ist schneller',
          'Die Rolltreppe ist zu voll',
        ],
        correctIndex: 0,
        explanation: 'Die Rolltreppe wird gerade repariert, deshalb der Hinweis auf den Aufzug.',
        evidence: 'Die Rolltreppe zum dritten Stock wird gerade repariert.',
      },
      {
        number: 5,
        question: 'Wann schließt das Kaufhaus?',
        options: ['um 20 Uhr', 'um 21 Uhr', 'um 22 Uhr'],
        correctIndex: 1,
        explanation: 'Zwei Uhrzeiten kommen vor: das Restaurant schließt um 20 Uhr, das Kaufhaus um 21 Uhr.',
        evidence: 'Das Kaufhaus schließt heute um einundzwanzig Uhr.',
      },
      {
        number: 6,
        question: 'Wo steht der Aufzug?',
        options: ['neben der Information im Erdgeschoss', 'im zweiten Stock', 'neben dem Restaurant'],
        correctIndex: 0,
        explanation: 'Der Aufzug steht neben der Information im Erdgeschoss.',
        evidence: 'Benutzen Sie bitte den Aufzug neben der Information im Erdgeschoss.',
      },
    ],
  },
  {
    id: 'hoeren-b1-02',
    skill: 'hoeren',
    format: 'truefalse',
    level: 'B1',
    title: 'Durchsage im Schwimmbad',
    instruction: 'Hören Sie die Durchsage. Sind die Sätze richtig oder falsch? Manches wird nicht gesagt.',
    minutes: 8,
    focus: 'Beim Hören unterscheiden, was gesagt wurde und was man nur annimmt.',
    text: `Liebe Badegäste, eine Durchsage der Badeleitung.

Wegen einer technischen Störung bleibt das Sportbecken heute ab 15 Uhr geschlossen. Das Freizeitbecken und die Sauna sind wie gewohnt geöffnet.

Der Kursbetrieb ist ebenfalls betroffen: Das Aquafitness um 16 Uhr und der Schwimmkurs für Kinder um 17 Uhr fallen heute aus. Bereits gezahlte Kursgebühren werden Ihnen an der Kasse zurückerstattet oder auf den nächsten Termin gutgeschrieben.

Wir bitten alle Gäste, das Sportbecken bis 14.45 Uhr zu verlassen.

Die Rutsche ist ab 18 Uhr wieder in Betrieb.

Wir bedanken uns für Ihr Verständnis und wünschen Ihnen einen angenehmen Aufenthalt.`,
    questions: [
      {
        number: 1,
        question: 'Das ganze Schwimmbad schließt heute um 15 Uhr.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 1,
        explanation: 'Nur das Sportbecken schließt. Freizeitbecken und Sauna bleiben ausdrücklich geöffnet — ein klassischer Hörfehler, weil man den ersten Satz allein behält.',
        evidence: 'Das Freizeitbecken und die Sauna sind wie gewohnt geöffnet.',
      },
      {
        number: 2,
        question: 'Der Kinderschwimmkurs findet heute nicht statt.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Der Schwimmkurs für Kinder um 17 Uhr wird ausdrücklich als ausgefallen genannt.',
        evidence: 'der Schwimmkurs für Kinder um 17 Uhr fallen heute aus',
      },
      {
        number: 3,
        question: 'Die Störung wird bis morgen früh repariert.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 2,
        explanation: 'Die Durchsage nennt keine Reparaturzeit. Dass die Rutsche ab 18 Uhr wieder läuft, sagt nichts über das Sportbecken.',
        evidence: '',
      },
      {
        number: 4,
        question: 'Wer den Kurs bezahlt hat, bekommt das Geld zurück oder einen neuen Termin.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: 'Beide Möglichkeiten werden genannt: Rückerstattung an der Kasse oder Gutschrift auf den nächsten Termin.',
        evidence: 'werden Ihnen an der Kasse zurückerstattet oder auf den nächsten Termin gutgeschrieben',
      },
      {
        number: 5,
        question: 'Gäste sollen das Sportbecken schon vor 15 Uhr verlassen.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 0,
        explanation: '14.45 Uhr liegt vor 15 Uhr. Die Durchsage bittet ausdrücklich um diesen Vorlauf.',
        evidence: 'das Sportbecken bis 14.45 Uhr zu verlassen',
      },
      {
        number: 6,
        question: 'Der Eintritt ist heute billiger.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'],
        correctIndex: 2,
        explanation: 'Über den Eintrittspreis wird nichts gesagt. Erstattet werden nur Kursgebühren — das ist etwas anderes.',
        evidence: '',
      },
    ],
  },
  {
    id: 'lesen-b2-02',
    skill: 'lesen',
    level: 'B2',
    title: 'Gutes Beispiel — ein Wettbewerb',
    instruction: 'Lesen Sie die Ankündigung und beantworten Sie die Fragen.',
    minutes: 12,
    focus: 'Kapitel 1, Modul 3: eine Ausschreibung genau lesen — wer darf mitmachen, wie wird entschieden, was gibt es zu gewinnen.',
    text: `GUTES BEISPIEL

Welche Veränderungen braucht unsere Gesellschaft, um lebenswert zu bleiben? Wie wollen wir in Zukunft leben? Wie können wir den Zusammenhalt stärken? Diese Fragen beschäftigen viele Menschen.

Mit der Aktion Gutes Beispiel zeichnet der Radiosender Bayern 2 jährlich Projekte aus, die sich vorbildlich für eine bessere Gesellschaft einsetzen. Durch den Wettbewerb bekommen diese guten Beispiele mehr Aufmerksamkeit. Und es wird gezeigt, wie man mit Mut, Engagement und Leidenschaft die Gesellschaft positiv beeinflussen kann. So sollen auch andere motiviert werden, ebenfalls mit gutem Beispiel voranzugehen.

Mitmachen oder nominiert werden können alle Engagierten, die dazu beitragen, die Gesellschaft positiv zu verändern. Dabei kann es sich um Projekte handeln, die auf freiwilligem Engagement basieren, oder Geschäftsmodelle, die mit kreativen Ideen soziale, kulturelle oder ökologische Probleme angehen.

Unter allen Einsendungen wählt die Jury fünf Projekte aus, die auf der Webseite, im Radio und auf den Social-Media-Kanälen vorgestellt werden. Alle Hörerinnen und Hörer können dann für ihren Favoriten stimmen.

Für den 1. Platz gibt es 4000 Euro, für den 2. Platz 2500 Euro, für den 3. Platz 1500 Euro und für die letzten beiden Plätze jeweils 1000 Euro.`,
    questions: [
      {
        number: 1,
        question: 'Was ist das Ziel der Aktion Gutes Beispiel?',
        options: [
          'Gute Projekte bekannter machen und andere zum Mitmachen motivieren.',
          'Geld für neue soziale Projekte in Bayern sammeln.',
          'Untersuchen, welche Probleme die Gesellschaft am meisten belasten.',
        ],
        correctIndex: 0,
        explanation: 'Der Wettbewerb verschafft guten Beispielen Aufmerksamkeit, damit andere ebenfalls mit gutem Beispiel vorangehen.',
        evidence: 'bekommen diese guten Beispiele mehr Aufmerksamkeit',
      },
      {
        number: 2,
        question: 'Wer kann an dem Wettbewerb teilnehmen?',
        options: [
          'Nur eingetragene Vereine ohne wirtschaftliche Interessen.',
          'Alle Engagierten, auch Geschäftsmodelle mit sozialen oder ökologischen Ideen.',
          'Nur Projekte, die schon einmal im Radio vorgestellt wurden.',
        ],
        correctIndex: 1,
        explanation: 'Der Text nennt ausdrücklich beides: freiwilliges Engagement und Geschäftsmodelle mit kreativen Ideen.',
        evidence: 'oder Geschäftsmodelle, die mit kreativen Ideen soziale, kulturelle oder ökologische Probleme angehen',
      },
      {
        number: 3,
        question: 'Wie wird entschieden, wer gewinnt?',
        options: [
          'Die Jury bestimmt allein die Reihenfolge der fünf Plätze.',
          'Die Jury wählt fünf Projekte aus, danach stimmen die Hörerinnen und Hörer ab.',
          'Alle eingesendeten Projekte werden vom Publikum bewertet.',
        ],
        correctIndex: 1,
        explanation: 'Es sind zwei Schritte: erst die Auswahl durch die Jury, dann die Abstimmung des Publikums.',
        evidence: 'wählt die Jury fünf Projekte aus',
      },
      {
        number: 4,
        question: 'Wie viel bekommt ein Projekt, das auf dem letzten der fünf Plätze landet?',
        options: ['1500 Euro', '1000 Euro', 'Es gibt nur für die ersten drei Plätze Geld.'],
        correctIndex: 1,
        explanation: 'Die beiden letzten Plätze bekommen jeweils 1000 Euro — also auch der fünfte.',
        evidence: 'für die letzten beiden Plätze jeweils 1000 Euro',
      },
      {
        number: 5,
        question: 'Wie oft findet die Aktion statt?',
        options: ['Einmal im Jahr', 'Alle zwei Jahre', 'Das steht nicht im Text'],
        correctIndex: 0,
        explanation: 'jährlich heißt einmal pro Jahr. Das Wort steht direkt neben zeichnet aus.',
        evidence: 'zeichnet der Radiosender Bayern 2 jährlich Projekte aus',
      },
    ],
  },
  {
    id: 'hoeren-b2-02',
    skill: 'hoeren',
    level: 'B2',
    title: 'Was tun Sie für die Gesellschaft?',
    instruction: 'Hören Sie die Umfrage und beantworten Sie die Fragen.',
    minutes: 10,
    focus: 'Kapitel 1, Modul 3: heraushören, wer sich wie engagiert — und wer es gerade nicht tut.',
    text: `Person 1: Also, ich engagiere mich seit fünf Jahren in einem Verein für Nachbarschaftshilfe. Wir unterstützen vor allem ältere Menschen — Einkäufe, Behördengänge, so etwas. Eine ältere Nachbarin von mir besuche ich sogar zweimal pro Woche.

Person 2: Ehrlich gesagt: im Moment gar nichts. Ich habe zwei kleine Kinder und einen Vollzeitjob, da bleibt einfach keine Zeit, sich regelmäßig für etwas zu engagieren. Aber ich würde mich gern in einem Projekt engagieren, sobald die Kinder größer sind.

Person 3: Ich war früher bei der freiwilligen Feuerwehr, viele Jahre lang. Das mache ich heute nicht mehr. Dafür sammle ich jetzt regelmäßig Müll in der Natur — jeden Sonntag eine Stunde, meistens am Fluss.

Person 4: Ich gebe Kindern aus dem Viertel Fußballtraining, jeden Samstagvormittag. Und während meines Studiums habe ich Kindern auch Nachhilfe gegeben, vor allem in Mathematik.`,
    questions: [
      {
        number: 1,
        question: 'Wer unterstützt eine ältere Nachbarin?',
        options: ['Person 1', 'Person 2', 'Person 3'],
        correctIndex: 0,
        explanation: 'Person 1 besucht eine ältere Nachbarin zweimal pro Woche.',
        evidence: 'Eine ältere Nachbarin von mir besuche ich sogar zweimal pro Woche',
      },
      {
        number: 2,
        question: 'Wer engagiert sich zurzeit gar nicht?',
        options: ['Person 2', 'Person 3', 'Person 4'],
        correctIndex: 0,
        explanation: 'Person 2 sagt selbst, dass im Moment keine Zeit bleibt — der Wunsch besteht aber.',
        evidence: 'da bleibt einfach keine Zeit, sich regelmäßig für etwas zu engagieren',
      },
      {
        number: 3,
        question: 'Wer war früher bei der freiwilligen Feuerwehr?',
        options: ['Person 1', 'Person 3', 'Person 4'],
        correctIndex: 1,
        explanation: 'Person 3 nennt die Feuerwehr ausdrücklich als etwas Vergangenes: früher, viele Jahre lang.',
        evidence: 'Ich war früher bei der freiwilligen Feuerwehr',
      },
      {
        number: 4,
        question: 'Wer sammelt regelmäßig Müll in der Natur?',
        options: ['Person 2', 'Person 3', 'Person 4'],
        correctIndex: 1,
        explanation: 'Dieselbe Person, die früher bei der Feuerwehr war, sammelt heute jeden Sonntag Müll.',
        evidence: 'sammle ich jetzt regelmäßig Müll in der Natur',
      },
      {
        number: 5,
        question: 'Wer hat während des Studiums Nachhilfe gegeben?',
        options: ['Person 1', 'Person 3', 'Person 4'],
        correctIndex: 2,
        explanation: 'Person 4 gibt heute Fußballtraining und hat früher, im Studium, Nachhilfe gegeben.',
        evidence: 'während meines Studiums habe ich Kindern auch Nachhilfe gegeben',
      },
    ],
  },
  {
    id: 'lesen-b2-03',
    skill: 'lesen',
    level: 'B2',
    title: 'Arbeiten ohne Führungskraft',
    instruction: 'Lesen Sie die beiden Meinungen und beantworten Sie die Fragen.',
    minutes: 14,
    focus: 'Kapitel 2, Modul 3: in einem Pro-und-Contra-Text erkennen, wer was behauptet und womit er es begründet.',
    text: `PRO — Vera Kislowski, 31 Jahre

Seit zwei Jahren arbeite ich in einem kleinen Start-up-Unternehmen in Bremen. Vorher habe ich in einer klassisch strukturierten Firma gearbeitet. Wenn dort etwas entschieden werden musste, war allein die Chefetage zuständig.

In meinem Job ist das ganz anders, und meiner Meinung nach ist eine Arbeit ohne Chefin eine tolle Chance für alle. Wenn eine Firma kreative Ideen umsetzen möchte, dann ist es wichtig, allen im Team viel Entscheidungsfreiheit zu geben.

Braucht man für eine Idee Unterstützung, dann sucht man sich ein kleines Team. Falls man auch dann zu keinem Ergebnis kommt, holt man noch mehr Leute ins Team.

Wir fühlen uns alle verantwortlich für die Projekte der Firma, deshalb engagiert man sich auch für andere. Die Identifikation mit der eigenen Firma ist dadurch groß, und die Leute wechseln viel seltener ihre Stelle.

CONTRA — Felix Feneberg, 42 Jahre

Arbeiten ohne Chef oder Chefin klingt erstmal reizvoll, aber so einfach ist das meines Erachtens nicht. Was ist mit Ehrgeiz und Karriere? Wenn man in einer cheflosen Firma arbeitet, dann kann man keine Karriere im klassischen Sinn machen.

Eine Firma ohne Hierarchien ist deshalb vielleicht wenig attraktiv für Top-Personal. Außerdem gibt es auch viele Menschen, die nicht eigenverantwortlich arbeiten möchten. Brauchen sie Unterstützung, dann holen sie sich diese am liebsten von der Führungskraft.

Ein wichtiger Aspekt ist auch, um welche Branche es sich handelt. Bei der Produktion von Waren muss es doch jemanden geben, der den Überblick hat und Aufgaben verteilt.

Natürlich kann die Führungskraft auch die Mitarbeitenden einbinden, sofern diese das wollen und können. Aber niemand sollte gezwungen werden, diesen Trend mitzumachen, wenn er oder sie sich das nicht wünscht.`,
    questions: [
      { number: 1,
        question: 'Was war in Vera Kislowskis früherer Firma anders?',
        options: [
          'Entscheidungen traf dort nur die Chefetage.',
          'Es gab dort überhaupt keine Hierarchien.',
          'Sie durfte dort keine eigenen Ideen einbringen.',
        ],
        correctIndex: 0,
        explanation: 'Sie nennt genau diesen Unterschied als Erstes.',
        evidence: 'war allein die Chefetage zuständig' },
      { number: 2,
        question: 'Warum wechseln die Leute in ihrer jetzigen Firma seltener die Stelle?',
        options: [
          'Weil die Bezahlung besser ist.',
          'Weil die Identifikation mit der Firma groß ist.',
          'Weil es kaum andere Stellen in Bremen gibt.',
        ],
        correctIndex: 1,
        explanation: 'Sie führt die geringe Fluktuation direkt auf die Identifikation zurück.',
        evidence: 'Die Identifikation mit der eigenen Firma ist dadurch groß' },
      { number: 3,
        question: 'Welches Problem sieht Felix Feneberg für ehrgeizige Beschäftigte?',
        options: [
          'Sie müssen zu viele Entscheidungen selbst treffen.',
          'Sie können keine Karriere im klassischen Sinn machen.',
          'Sie verdienen in flachen Hierarchien weniger.',
        ],
        correctIndex: 1,
        explanation: 'Er verbindet Ehrgeiz und Karriere ausdrücklich mit diesem Nachteil.',
        evidence: 'kann man keine Karriere im klassischen Sinn machen' },
      { number: 4,
        question: 'Wovon hängt es laut Feneberg ab, ob das Konzept funktioniert?',
        options: ['Von der Größe der Firma', 'Von der Branche', 'Vom Alter der Mitarbeitenden'],
        correctIndex: 1,
        explanation: 'Er nennt die Branche als wichtigen Aspekt und begründet das mit der Warenproduktion.',
        evidence: 'um welche Branche es sich handelt' },
      { number: 5,
        question: 'Was hält Feneberg für inakzeptabel?',
        options: [
          'Dass Führungskräfte Mitarbeitende einbinden.',
          'Dass jemand zu diesem Arbeitsmodell gezwungen wird.',
          'Dass Start-ups ohne Hierarchien arbeiten.',
        ],
        correctIndex: 1,
        explanation: 'Sein Schlusssatz zieht genau diese Grenze.',
        evidence: 'niemand sollte gezwungen werden' },
      { number: 6,
        question: 'Was sagen beide Texte übereinstimmend?',
        options: [
          'Flache Hierarchien passen zu jeder Firma.',
          'Ohne Führungskraft arbeitet man effektiver.',
          'Steht nicht im Text',
        ],
        correctIndex: 2,
        explanation: 'Es gibt keine gemeinsame Aussage: Kislowski hält das Modell für eine Chance für alle, Feneberg sieht Grenzen.',
        evidence: '' },
    ],
  },
  {
    id: 'hoeren-b2-03',
    skill: 'hoeren',
    level: 'B2',
    title: 'Zwei Vorstellungsgespräche',
    instruction: 'Hören Sie die beiden Ausschnitte und beantworten Sie die Fragen.',
    minutes: 12,
    focus: 'Kapitel 2, Modul 4: heraushören, wer souverän antwortet und wer sich selbst im Weg steht.',
    text: `Gespräch 1

Personalchefin: Guten Morgen, Herr Laue. Haben Sie den Weg zu uns gut gefunden?
Herr Laue: Guten Morgen. Ja, danke. Ich hatte ja eine sehr gute Beschreibung von Ihnen bekommen. Das hat perfekt funktioniert.
Personalchefin: Sehr schön. Vielleicht beginnen wir gleich mit der ersten Frage: Was reizt Sie an einer Tätigkeit als Informatiker bei uns?
Herr Laue: Ihre Firma ist im Bereich der regenerativen Energien sehr bekannt. Diese Energien sind die Zukunft. Deshalb hat mich die Stelle sofort interessiert.
Personalchefin: Was qualifiziert Sie für die Mitarbeit bei uns?
Herr Laue: Sie haben geschrieben, dass Sie bei der Entwicklung von Datenbanken Unterstützung suchen. Darin habe ich mehrjährige Erfahrung.
Personalchefin: Wir sind ein Unternehmen, das weltweit tätig ist. Könnten Sie sich vorstellen, für eine Weile im Ausland zu arbeiten?
Herr Laue: Natürlich. Ich war bereits mehrfach beruflich im Ausland und habe sehr gern in internationalen Teams gearbeitet.

Gespräch 2

Personalchef: Schön, Sie kennenzulernen. Erzählen Sie doch kurz, warum Sie sich beworben haben.
Frau Ortner: Ähm, ja. Also, ich suche halt etwas Neues.
Personalchef: Und was sind Ihre Stärken?
Frau Ortner: Schwer zu sagen. Das müssten eigentlich andere beurteilen.
Personalchef: Wo sehen Sie sich in fünf Jahren?
Frau Ortner: Puh. Darüber habe ich ehrlich gesagt noch nie nachgedacht.
Personalchef: Haben Sie Fragen an uns?
Frau Ortner: Wie viele Urlaubstage gibt es denn? Und wie ist das mit dem Freizeitausgleich?`,
    questions: [
      { number: 1,
        question: 'Wie reagiert Herr Laue auf die erste Frage?',
        options: ['Er antwortet knapp und unsicher.', 'Er begründet sein Interesse mit der Branche.', 'Er stellt sofort eine Gegenfrage.'],
        correctIndex: 1,
        explanation: 'Er nennt die regenerativen Energien und nennt sie die Zukunft.',
        evidence: 'Diese Energien sind die Zukunft' },
      { number: 2,
        question: 'Womit begründet Herr Laue seine Qualifikation?',
        options: ['Mit seinem Studium', 'Mit mehrjähriger Erfahrung mit Datenbanken', 'Mit einem Praktikum im Ausland'],
        correctIndex: 1,
        explanation: 'Er greift die Anforderung aus der Anzeige auf und belegt sie mit Erfahrung.',
        evidence: 'Darin habe ich mehrjährige Erfahrung' },
      { number: 3,
        question: 'Wie steht Herr Laue zu einem Auslandseinsatz?',
        options: ['Er lehnt ihn höflich ab.', 'Er zögert und will es sich überlegen.', 'Er stimmt zu und verweist auf Erfahrung.'],
        correctIndex: 2,
        explanation: 'Er sagt natürlich und nennt frühere Auslandseinsätze.',
        evidence: 'Ich war bereits mehrfach beruflich im Ausland' },
      { number: 4,
        question: 'Was macht Frau Ortner bei der Frage nach ihren Stärken?',
        options: ['Sie nennt zwei konkrete Stärken.', 'Sie weicht der Frage aus.', 'Sie fragt zurück, was gemeint ist.'],
        correctIndex: 1,
        explanation: 'Sie schiebt die Einschätzung auf andere ab, statt selbst zu antworten.',
        evidence: 'Das müssten eigentlich andere beurteilen' },
      { number: 5,
        question: 'Was ist an Frau Ortners Frage am Ende problematisch?',
        options: [
          'Fragen sind im Vorstellungsgespräch nicht erlaubt.',
          'Fragen nach Urlaub und Freizeitausgleich machen sich zu Beginn schlecht.',
          'Sie hätte die Frage schriftlich stellen müssen.',
        ],
        correctIndex: 1,
        explanation: 'Das Kapitel nennt genau diese Fragen als Fettnäpfchen im ersten Gespräch.',
        evidence: 'Wie viele Urlaubstage gibt es denn?' },
      { number: 6,
        question: 'Welches Gespräch verläuft insgesamt souveräner?',
        options: ['Gespräch 1', 'Gespräch 2', 'Beide etwa gleich'],
        correctIndex: 0,
        explanation: 'Herr Laue antwortet ausführlich und begründet; Frau Ortner antwortet knapp und ausweichend.',
        evidence: 'Darin habe ich mehrjährige Erfahrung' },
    ],
  },
  {
    id: 'lesen-b2-04',
    skill: 'lesen',
    level: 'B2',
    title: 'Jobwechsel — welche Faktoren sind entscheidend?',
    instruction: 'Lesen Sie den Artikel und beantworten Sie die Fragen.',
    minutes: 15,
    focus: 'Kapitel 3, Modul 4: Zahlen und Aussagen in einem Zeitschriftenartikel auseinanderhalten — und merken, wenn der Text etwas gar nicht sagt.',
    text: `Die Mehrheit der Beschäftigten ist laut einer Umfrage mit dem aktuellen Job zufrieden, dennoch sind immerhin gut 30 Prozent grundsätzlich wechselbereit. In einer neuen Studie wurde untersucht, was einen neuen Job für die Wechselwilligen überhaupt interessant macht.

Wie nicht anders zu erwarten, steht ein attraktives Gehalt an erster Stelle. Dicht gefolgt wird der Geld-Faktor von zwei menschlichen Faktoren: einem guten Verhältnis unter Kollegen und Kolleginnen sowie zu den Vorgesetzten. Denn man möchte in der Arbeit eine angenehme Zeit verbringen, und dabei spielen eben die Menschen eine wichtige Rolle, mit denen man so viele Stunden täglich zusammenarbeitet.

So ist die Fahrtdauer zur Arbeit für immerhin 67 Prozent wichtig — sie wünschen sich einen kurzen Arbeitsweg. Ebenso wäre für mehr als die Hälfte der Befragten auch eine flexible Arbeitszeit entscheidend bei einem Jobwechsel. Ein fester Arbeitsbeginn ist also im Gegensatz zu früher nicht mehr unattraktiv, sondern für viele einfach kein Thema mehr.

Außerdem wollen die Befragten keine monotonen oder langweiligen Aufgaben übernehmen, sondern suchen die Herausforderung. Dass dies auch mehr Stress und Belastung mit sich bringt, wird dabei wohl manchmal vergessen. Viele Menschen setzen aber auch, wie 39 Prozent der Befragten angaben, auf gute Weiterbildungsmöglichkeiten. Dank dieser Faktoren können nämlich die Karrierechancen steigen.

Ein Drittel der Befragten bestätigt, dass gute Aufstiegsmöglichkeiten für sie bei einem Jobwechsel relevant sind. Ebenfalls rund ein Drittel gibt an, die Möglichkeit zum Homeoffice haben zu wollen. Schließlich hat man dies in der Pandemie kennen und schätzen gelernt.`,
    questions: [
      { number: 1, question: 'Wie viele Beschäftigte würden grundsätzlich den Job wechseln?',
        options: ['Etwa ein Drittel', 'Die deutliche Mehrheit', 'Weniger als ein Zehntel'], correctIndex: 0,
        evidence: 'dennoch sind immerhin gut 30 Prozent grundsätzlich wechselbereit',
        explanation: 'Gut 30 Prozent sind ungefähr ein Drittel. Die Mehrheit ist dagegen zufrieden und bleibt.' },
      { number: 2, question: 'Was steht bei einem neuen Job an erster Stelle?',
        options: ['Ein attraktives Gehalt', 'Ein kurzer Arbeitsweg', 'Die Möglichkeit zum Homeoffice'], correctIndex: 0,
        evidence: 'steht ein attraktives Gehalt an erster Stelle',
        explanation: 'Das Gehalt kommt zuerst, die menschlichen Faktoren folgen dicht dahinter.' },
      { number: 3, question: 'Warum sind die Kolleginnen und Kollegen so wichtig?',
        options: ['Weil sie über die Bezahlung mitentscheiden.', 'Weil man täglich viele Stunden mit ihnen zusammenarbeitet.', 'Weil sie die Weiterbildung organisieren.'], correctIndex: 1,
        evidence: 'mit denen man so viele Stunden täglich zusammenarbeitet',
        explanation: 'Der Text begründet es mit der gemeinsamen Zeit, nicht mit Geld oder Weiterbildung.' },
      { number: 4, question: 'Was wünscht sich mehr als die Hälfte der Befragten?',
        options: ['Eine flexible Arbeitszeit', 'Einen festen Arbeitsbeginn', 'Weniger Verantwortung'], correctIndex: 0,
        evidence: 'wäre für mehr als die Hälfte der Befragten auch eine flexible Arbeitszeit entscheidend',
        explanation: 'Ein fester Arbeitsbeginn ist laut Text für viele schlicht kein Thema mehr.' },
      { number: 5, question: 'Was wird bei der Suche nach Herausforderung oft vergessen?',
        options: ['Dass sie mehr Stress und Belastung bringt.', 'Dass sie schlechter bezahlt wird.', 'Dass sie längere Arbeitswege bedeutet.'], correctIndex: 0,
        evidence: 'Dass dies auch mehr Stress und Belastung mit sich bringt, wird dabei wohl manchmal vergessen',
        explanation: 'Der Text nennt ausdrücklich Stress und Belastung als übersehene Folge.' },
      { number: 6, question: 'Wer bezahlt die Weiterbildungen?',
        options: ['Immer der Arbeitgeber', 'Immer die Beschäftigten selbst', 'Steht nicht im Text'], correctIndex: 2,
        evidence: '',
        explanation: 'Der Text sagt nur, dass 39 Prozent auf gute Weiterbildungsmöglichkeiten setzen. Über die Kosten steht dort nichts.' },
    ],
  },
  {
    id: 'hoeren-b2-04',
    skill: 'hoeren',
    format: 'truefalse',
    level: 'B2',
    title: 'Das neue Büro',
    instruction: 'Hören Sie das Gespräch. Sind die Aussagen richtig oder falsch?',
    minutes: 12,
    focus: 'Kapitel 3, Modul 3: einem Planungsgespräch folgen — Vorschlag, Bedenken und Zustimmung unterscheiden.',
    text: `Herr Pinotti: Also, im zukünftigen Büro haben wir leider nicht mehr für jeden einen festen Arbeitsplatz. Es wird für ungefähr siebzig Prozent der Belegschaft reichen.

Nadine: Und wie soll das funktionieren? Ich habe da Bedenken, ob man das so genau planen kann.

Herr Pinotti: Deshalb mein Vorschlag: Zwei Tage Homeoffice pro Woche, drei Tage im Büro. Mehr als zwei Tage zu Hause soll niemand arbeiten.

Nadine: Könnten wir nicht gemeinsam die Tage festlegen, an denen man kommt? Eine starre Regelung ist nämlich keine gute Lösung.

Herr Pinotti: Das sehe ich genauso wie Sie. Feste Bürozeiten sind für niemanden langfristig planbar.

Nadine: Mir fällt dazu ein, dass wir die Bürotage einfach am Ende der Woche in einen gemeinsamen Wochenplan eintragen könnten.

Herr Pinotti: Einen Wochenplan finde ich einen guten Vorschlag. Und bei dringenden Terminen helfen dann flexible Absprachen.

Nadine: Genau. Wir profitieren sicher alle davon, wenn wir uns generell an den Wochenplan halten.`,
    questions: [
      { number: 1, question: 'Im zukünftigen Büro gibt es genug Arbeitsplätze für alle.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 1,
        evidence: 'nicht mehr für jeden einen festen Arbeitsplatz',
        explanation: 'Die Plätze reichen nur für ungefähr siebzig Prozent der Belegschaft.' },
      { number: 2, question: 'Die Kolleginnen und Kollegen dürfen nicht mehr als zwei Tage im Homeoffice arbeiten.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 0,
        evidence: 'Mehr als zwei Tage zu Hause soll niemand arbeiten',
        explanation: 'Der Vorschlag lautet zwei Tage Homeoffice und drei Tage Büro.' },
      { number: 3, question: 'Feste Bürozeiten sind für alle langfristig planbar.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 1,
        evidence: 'Feste Bürozeiten sind für niemanden langfristig planbar',
        explanation: 'Herr Pinotti sagt das Gegenteil und stimmt Nadine damit zu.' },
      { number: 4, question: 'Die Bürotage sollen am Ende der Woche in den Plan eingetragen werden.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 0,
        evidence: 'die Bürotage einfach am Ende der Woche in einen gemeinsamen Wochenplan eintragen',
        explanation: 'Das ist Nadines Vorschlag, den Herr Pinotti anschließend gut findet.' },
      { number: 5, question: 'Bei dringenden Terminen sollen flexible Absprachen helfen.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 0,
        evidence: 'bei dringenden Terminen helfen dann flexible Absprachen',
        explanation: 'Herr Pinotti nennt das als Ergänzung zum Wochenplan.' },
      { number: 6, question: 'Der Wochenplan wird von der Geschäftsleitung kontrolliert.',
        options: ['Richtig', 'Falsch', 'Steht nicht im Text'], correctIndex: 2,
        evidence: '',
        explanation: 'Über eine Kontrolle sprechen die beiden nicht. Nadine sagt nur, dass sich alle daran halten sollten.' },
    ],
  },
];

export const READING_BY_LEVEL = READING_TASKS.reduce<Record<string, ReadingTask[]>>((acc, task) => {
  (acc[task.level] ||= []).push(task);
  return acc;
}, {});
