import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart4: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-passive-style-alternatives',
    category: 'Passive Voice',
    title: 'Anspruchsvolles Passiv und stilistische Alternativen',
    shortDescription: 'Zwischen Passiv, Aktiv, „man“, „sich lassen“, „sein zu“ und bekommen-Passiv nach stilistischer Wirkung wählen.',
    whyItMatters: 'C2-Schreibende verstehen, dass das Passiv nicht nur eine Form ist; es verändert Handlungsträger, Ton, Verantwortung und Fokus.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-passive-advanced'],
    tags: ['passive', 'bureaucratic', 'formal', 'style', 'agency'],
    overview: 'Die anspruchsvolle Passiv-Wahl hängt davon ab, was du in den Vordergrund stellen willst: den Vorgang, das Ergebnis, den Empfänger, die Pflicht, die Möglichkeit oder die handelnde Person.',
    coreRule: 'Nutze das Passiv, wenn der Vorgang oder das Ergebnis wichtiger ist als die handelnde Person; nimm das Aktiv oder Alternativen, wenn die Verantwortung klar sein soll.',
    detailedExplanation: [
      'Das Vorgangspassiv stellt den Vorgang in den Vordergrund: „Der Antrag wird geprüft.“',
      'Das Zustandspassiv stellt das Ergebnis in den Vordergrund: „Der Antrag ist geprüft.“',
      '„sein“ + „zu“ + Infinitiv klingt amtlich und drückt Notwendigkeit oder Möglichkeit aus.',
      '„sich lassen“ + Infinitiv klingt natürlich für die Machbarkeit: „Das lässt sich erklären.“',
      'Der C2-Stil ersetzt das amtliche Passiv oft durch aktive Formulierungen, wenn die Verantwortung zählt.'
    ],
    structurePatterns: [
      'Vorgang: Der Vertrag wird geprüft.',
      'Ergebnis: Der Vertrag ist geprüft.',
      'Pflicht: Die Frist ist einzuhalten.',
      'Möglichkeit: Das Problem lässt sich lösen.',
      'Empfänger: Sie bekam die Entscheidung zugeschickt.'
    ],
    memoryTips: [
      'Das Passiv verbirgt die handelnde Person oder stellt sie in den Hintergrund.',
      'Zählt die Verantwortung, benenne die handelnde Person.',
      'Der amtliche Ton ist nützlich, aber nicht immer ehrlich oder klar.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Entscheidung wurde getroffen worden.',
        whyWrong: 'Das mischt die Passiv-Zeiten falsch.',
        correctForm: 'Die Entscheidung wurde getroffen. ODER: Die Entscheidung ist getroffen worden.'
      },
      {
        mistake: 'Die Frist ist zu halten.',
        whyWrong: 'Die feste formelle Struktur nutzt für Fristen „einhalten“.',
        correctForm: 'Die Frist ist einzuhalten.'
      },
      {
        mistake: 'Das Passiv nutzen, um zu verschweigen, wer versagt hat.',
        whyWrong: 'In Beschwerden oder Analysen kann der versteckte Handlungsträger die Klarheit schwächen.',
        correctForm: 'Benenne die verantwortliche Stelle, wenn die Verantwortung zählt.'
      }
    ],
    examples: [
      { german: 'Der Antrag wird derzeit geprüft.', english: 'Vorgangspassiv (Vorgang).' },
      { german: 'Der Antrag ist geprüft; eine Entscheidung steht jedoch noch aus.', english: 'Zustandspassiv (Ergebnis).' },
      { german: 'Die Frist ist aus rechtlichen Gründen einzuhalten.', english: '„sein zu“ als Pflicht.' },
      { german: 'Die Ursache lässt sich anhand der Unterlagen nachvollziehen.', english: '„sich lassen“ als Möglichkeit.' },
      { german: 'Die Kundin bekam die neuen Vertragsbedingungen schriftlich mitgeteilt.', english: 'bekommen-Passiv (Empfänger).' },
      { german: 'Statt zu schreiben, dass Fehler gemacht wurden, sollte benannt werden, wer verantwortlich war.', english: 'Verantwortung statt verstecktem Handlungsträger.' },
      { german: 'In offiziellen Schreiben wirkt das Passiv oft neutraler als eine direkte Schuldzuweisung.', english: 'Passiv als neutraler Ton.' },
      { german: 'Der Schaden wurde nicht durch unsachgemäße Nutzung, sondern durch einen Materialfehler verursacht.', english: '„durch“ nennt die Ursache im Passiv.' },
      { german: 'Eine Rückerstattung kann erst nach Abschluss der Prüfung veranlasst werden.', english: 'Passiv + Nominalstil.' },
      { german: 'Diese Formulierung verschleiert, dass die Verwaltung zu spät reagiert hat.', english: 'Kritik am verschleiernden Passiv.' }
    ],
    quickSummary: [
      'Das Passiv verändert Fokus und Handlungsträger.',
      'Das Zustandspassiv ist das Ergebnis, das Vorgangspassiv der Vorgang.',
      '„sein zu“ und „sich lassen“ sind nützliche Alternativen.',
      'Klarheit verlangt manchmal das Aktiv.'
    ],
    relatedTopics: ['c2-bureaucratic-german', 'c2-nominalization-verbal-style', 'c2-error-correction-patterns']
  }),
  createC2Topic({
    id: 'c2-nominalization-verbal-style',
    category: 'Nominalization',
    title: 'Nominalstil gegen Verbalstil',
    shortDescription: 'Sätze in formelle Nominalphrasen umwandeln und schweren Nominalstil in klares Deutsch umschreiben.',
    whyItMatters: 'C2-Sprecher beherrschen dichtes nominales Deutsch, wissen aber auch, wie sie es vereinfachen, ohne an Genauigkeit zu verlieren.',
    difficulty: 'hard',
    estimatedMinutes: 47,
    prerequisites: ['c1-nominal-style', 'c1-advanced-prepositions'],
    tags: ['nominalization', 'formal', 'plain German', 'editing', 'academic'],
    overview: 'Die Nominalisierung verdichtet Information und erzeugt einen formellen Ton. Der Verbalstil macht Handlungen, Handelnde und Abfolge klarer.',
    coreRule: 'Nutze die Nominalisierung für Verdichtung und Abstraktion, aber verwende Verbalsätze, wenn Handlung, Verantwortung oder Lesbarkeit wichtig sind.',
    detailedExplanation: [
      'Formelles Deutsch macht oft aus Verben Nomen: „prüfen“ → „Prüfung“, „durchführen“ → „Durchführung“.',
      'Genitivketten verdichten Beziehungen, können aber schwer lesbar werden.',
      'Präpositionen wie „aufgrund“, „infolge“, „angesichts“, „im Rahmen“, „unter Berücksichtigung“ arbeiten mit Nominalstrukturen.',
      'Das Umschreiben in einfache Sprache macht aus versteckten Handlungen wieder Verben.',
      'C2-Überarbeitung heißt, professionelle Dichte und leserfreundliche Klarheit auszubalancieren.'
    ],
    structurePatterns: [
      'Satz: Weil die Kosten steigen, …',
      'Nominal: Aufgrund steigender Kosten …',
      'Schwer: Die Durchführung der Prüfung der Unterlagen …',
      'Klar: Die Unterlagen werden geprüft; deshalb …',
      'Einfache Fassung: Wer macht was bis wann?'
    ],
    memoryTips: [
      'Jede Nominalisierung verbirgt ein Verb.',
      'Genitivketten sollen keine Rätsel werden.',
      'Nutze den Verbalstil, wenn du Verantwortung willst.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Durchführung der Prüfung der Einreichung der Nachweise erfolgt.',
        whyWrong: 'Der Satz ist nomenlastig und fast unlesbar.',
        correctForm: 'Die Nachweise werden geprüft, sobald sie eingereicht wurden.'
      },
      {
        mistake: 'Aufgrund dass die Kosten steigen, …',
        whyWrong: '„aufgrund“ verlangt eine Nominalphrase, keinen dass-Satz.',
        correctForm: 'Aufgrund steigender Kosten … ODER: Weil die Kosten steigen, …'
      },
      {
        mistake: 'Jede Nominalisierung vermeiden.',
        whyWrong: 'Manche formellen Zusammenhänge brauchen knappe abstrakte Nomen.',
        correctForm: 'Nutze die Nominalisierung gezielt für Vorgänge, Ergebnisse und Kategorien.'
      }
    ],
    examples: [
      { german: 'Aufgrund steigender Kosten muss die Finanzierung neu bewertet werden.', english: 'Nominal: „aufgrund“ + Nomen.' },
      { german: 'Weil die Kosten steigen, müssen wir die Finanzierung neu bewerten.', english: 'Verbal: „weil“-Satz, klarer.' },
      { german: 'Die Umsetzung der Maßnahme erfordert eine enge Abstimmung zwischen den beteiligten Stellen.', english: 'Nominalstil (Umsetzung, Abstimmung).' },
      { german: 'Wenn mehrere Stellen eng zusammenarbeiten, lässt sich die Maßnahme leichter umsetzen.', english: 'Verbalstil derselben Idee.' },
      { german: 'Unter Berücksichtigung der sozialen Folgen erscheint eine schrittweise Einführung sinnvoll.', english: '„unter Berücksichtigung“ + Nomen.' },
      { german: 'Die Prüfung der Unterlagen kann mehrere Wochen in Anspruch nehmen.', english: 'Nomen „Prüfung“ statt Verb.' },
      { german: 'Sobald die Unterlagen geprüft wurden, erhalten Sie eine Rückmeldung.', english: 'Verbalstil mit „sobald“.' },
      { german: 'Die Ablehnung des Antrags wurde nicht ausreichend begründet.', english: 'Nomen „Ablehnung“.' },
      { german: 'Warum der Antrag abgelehnt wurde, wurde nicht ausreichend erklärt.', english: 'Verbalstil, klarer Handlungsbezug.' },
      { german: 'Nominalstil wirkt professionell, solange er die Verantwortung nicht verschleiert.', english: 'Grenze des Nominalstils.' }
    ],
    quickSummary: [
      'Der Nominalstil verdichtet und formalisiert.',
      'Der Verbalstil klärt Handlung und Verantwortung.',
      'Präpositionen ermöglichen oft die nominale Verdichtung.',
      'C2-Überarbeitung geht in beide Richtungen.'
    ],
    relatedTopics: ['c2-bureaucratic-german', 'c2-reformulation-skills', 'c2-passive-style-alternatives']
  }),
  createC2Topic({
    id: 'c2-idiomatic-collocations',
    category: 'Collocations',
    title: 'Idiomatische Kollokationen für C2-Präzision',
    shortDescription: 'Feste Verb-Nomen-Verbindungen auf hohem Niveau natürlich in beruflichen und akademischen Zusammenhängen nutzen.',
    whyItMatters: 'Muttersprachliches Deutsch hängt stark von Kollokationen ab: „Verantwortung übernehmen“, „Maßnahmen ergreifen“, „Kritik üben“, „Stellung nehmen“.',
    difficulty: 'medium',
    estimatedMinutes: 41,
    prerequisites: ['c1-verb-noun-collocations'],
    tags: ['collocations', 'idiomaticity', 'professional', 'academic', 'precision'],
    overview: 'C2-Kollokationen erlauben dir, institutionelles Handeln, Bewertung, Verantwortung und Argumentation ohne wörtliche Übersetzung auszudrücken.',
    coreRule: 'Lerne Kollokationen als Einheiten, denn das Verb ist oft nicht vorhersehbar.',
    detailedExplanation: [
      'Deutsch nutzt oft feste Nomen-Verb-Verbindungen, wo andere Sprachen ein einzelnes Verb verwenden.',
      'Kollokationen tragen ein Register: „einen Antrag stellen“ ist neutral-formell; „zur Kenntnis nehmen“ ist amtlich; „in Kauf nehmen“ ist wertend.',
      'Falsche Kollokationen klingen fremder als eine falsche Wortwahl allein.',
      'Professionelles Deutsch nutzt Kollokationen für Entscheidungen, Verantwortung, Kritik, Einfluss und Verfahren.',
      'C2-Idiomatik heißt, die Kollokation zu wählen, die zu Bedeutung und Register passt.'
    ],
    structurePatterns: [
      'eine Entscheidung treffen',
      'Maßnahmen ergreifen',
      'Kritik üben an + Dativ',
      'Stellung nehmen zu + Dativ',
      'in Kauf nehmen / in Erwägung ziehen / zur Verfügung stellen'
    ],
    memoryTips: [
      'Lerne die Präposition zusammen mit der Kollokation.',
      'Übersetze „machen/tun/nehmen“ nicht mechanisch.',
      'Nutze Kollokationen, um genau zu klingen, nicht schmückend.'
    ],
    commonMistakes: [
      {
        mistake: 'eine Entscheidung machen',
        whyWrong: 'Die deutsche Kollokation nutzt „treffen“, nicht „machen“.',
        correctForm: 'eine Entscheidung treffen'
      },
      {
        mistake: 'Kritik machen über die Politik',
        whyWrong: 'Die idiomatische Form ist „Kritik üben an“ + Dativ.',
        correctForm: 'Kritik an der Politik üben'
      },
      {
        mistake: 'einen Antrag machen',
        whyWrong: 'Die feste Wendung ist „einen Antrag stellen“.',
        correctForm: 'einen Antrag auf Verlängerung stellen'
      }
    ],
    examples: [
      { german: 'Die Regierung ergriff Maßnahmen, um die Auswirkungen der Krise abzufedern.', english: '„Maßnahmen ergreifen“.' },
      { german: 'Das Unternehmen übernimmt Verantwortung für die entstandenen Schäden.', english: '„Verantwortung übernehmen“.' },
      { german: 'Mehrere Verbände übten Kritik an der kurzfristigen Umsetzung.', english: '„Kritik üben an“ + Dativ.' },
      { german: 'Die Behörde nahm zu den Vorwürfen schriftlich Stellung.', english: '„Stellung nehmen zu“ + Dativ.' },
      { german: 'Eine außergerichtliche Lösung wird weiterhin in Erwägung gezogen.', english: '„in Erwägung ziehen“.' },
      { german: 'Die Maßnahme läuft letztlich auf eine stärkere Kontrolle hinaus.', english: '„hinauslaufen auf“.' },
      { german: 'Die Universität stellt den Studierenden zusätzliche Beratungsangebote zur Verfügung.', english: '„zur Verfügung stellen“.' },
      { german: 'Wer diese Option wählt, nimmt längere Wartezeiten in Kauf.', english: '„in Kauf nehmen“ (wertend).' },
      { german: 'Die Studie zieht aus den Daten eine vorsichtige Schlussfolgerung.', english: '„eine Schlussfolgerung ziehen“.' },
      { german: 'Die neue Regelung steht im Widerspruch zu den bisherigen Empfehlungen.', english: '„im Widerspruch stehen zu“.' }
    ],
    quickSummary: [
      'Kollokationen sind feste Bedeutungseinheiten.',
      'Das Verb und die Präposition zählen.',
      'Falsche Kollokationen klingen schnell unnatürlich.',
      'Professionelles Deutsch stützt sich auf diese Muster.'
    ],
    relatedTopics: ['c2-meaning-differences', 'c2-native-like-precision', 'c2-idioms-figurative-language']
  }),
  createC2Topic({
    id: 'c2-meaning-differences',
    category: 'Meaning Differences',
    title: 'Feine Bedeutungsunterschiede auf C2',
    shortDescription: 'Beinahe-Synonyme nach Haltung, Beleg, Register und Grad unterscheiden.',
    whyItMatters: 'Auf C2 können kleine Unterschiede zwischen „offenbar/offensichtlich“, „lediglich/nur“, „verhindern/vermeiden“ oder „behaupten/feststellen“ Ton und Glaubwürdigkeit verändern.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-meaning-differences'],
    tags: ['meaning differences', 'precision', 'style', 'academic', 'professional'],
    overview: 'C2-Präzision verlangt zu wissen, ob ein Wort neutral, skeptisch, formell, umgangssprachlich, stärker, schwächer oder belegt ist.',
    coreRule: 'Wähle Beinahe-Synonyme nach der Haltung, die sie andeuten, nicht nach der ersten Übersetzung.',
    detailedExplanation: [
      '„offensichtlich“ ist stärker als „offenbar“; „scheinbar“ kann „nur dem Anschein nach, nicht wirklich“ bedeuten.',
      '„behaupten“ kann Zweifel andeuten; „feststellen“ klingt sachlicher; „darlegen“ betont die Erklärung.',
      '„verhindern“ heißt, ein Ereignis abwenden; „vermeiden“ heißt, ein Verhalten oder Ergebnis umgehen; „vorbeugen“ heißt, vorbeugend verhindern.',
      '„letztlich“, „schließlich“ und „endlich“ erfüllen verschiedene argumentative oder emotionale Funktionen.',
      'C2-Wortentscheidungen verschlüsseln oft, wie sicher, formell oder wertend du bist.'
    ],
    structurePatterns: [
      'Anscheinend wurde der Termin verschoben. (belegter Anschein)',
      'Scheinbar einfache Lösungen können problematisch sein. (nur dem Anschein nach)',
      'Die Studie stellt fest / legt nahe / behauptet nicht.',
      'Maßnahmen verhindern Verzögerungen / vermeiden Kosten / beugen Risiken vor.',
      '„letztlich“ hängt von einer Wertung ab; „endlich“ drückt Erleichterung aus.'
    ],
    memoryTips: [
      'Frage, welche Haltung das Wort hinzufügt.',
      'Prüfe, ob das Wort Beleg, Wertung oder Emotion ist.',
      'Beinahe-Synonyme sind im formellen Schreiben nicht austauschbar.'
    ],
    commonMistakes: [
      {
        mistake: 'Scheinbar wurde der Termin verschoben. (gemeint: anscheinend)',
        whyWrong: '„scheinbar“ kann andeuten, dass etwas nur scheinbar wahr ist.',
        correctForm: 'Anscheinend wurde der Termin verschoben.'
      },
      {
        mistake: 'Die Studie behauptet, dass …',
        whyWrong: '„behaupten“ kann skeptisch oder anklagend klingen.',
        correctForm: 'Die Studie stellt fest / legt nahe / argumentiert, dass …'
      },
      {
        mistake: 'Endlich lässt sich sagen, dass …',
        whyWrong: '„endlich“ drückt Erleichterung aus; es ist kein Zusammenfassungs-Konnektor.',
        correctForm: 'Letztlich / Zusammenfassend lässt sich sagen, dass …'
      }
    ],
    examples: [
      { german: 'Offenbar gab es bei der Abstimmung organisatorische Probleme.', english: '„offenbar“ = belegter Anschein.' },
      { german: 'Es ist offensichtlich, dass die Frist zu kurz bemessen war.', english: '„offensichtlich“ = stärker, klarer.' },
      { german: 'Die scheinbar einfache Lösung wirft neue rechtliche Fragen auf.', english: '„scheinbar“ = nur dem Anschein nach.' },
      { german: 'Die Autorin legt dar, warum die bisherigen Maßnahmen nicht ausreichen.', english: '„darlegen“ betont die Erklärung.' },
      { german: 'Das Unternehmen behauptet, alle Sicherheitsstandards eingehalten zu haben.', english: '„behaupten“ mit Distanz.' },
      { german: 'Die Maßnahme soll Verzögerungen verhindern und zusätzliche Kosten vermeiden.', english: '„verhindern“ vs. „vermeiden“.' },
      { german: 'Regelmäßige Kontrollen sollen Missbrauch vorbeugen.', english: '„vorbeugen“ = vorbeugend.' },
      { german: 'Letztlich hängt die Bewertung von den gewählten Kriterien ab.', english: '„letztlich“ = abgewogener Schluss.' },
      { german: 'Endlich liegt der Bescheid vor.', english: '„endlich“ = Erleichterung.' },
      { german: 'Lediglich ein Teil der Befragten sprach sich ausdrücklich dagegen aus.', english: '„lediglich“ = einschränkend „nur“.' }
    ],
    quickSummary: [
      'Beinahe-Synonyme verschlüsseln eine Haltung.',
      'Beleg und Gewissheit beeinflussen die Wortwahl.',
      'Formelles Schreiben braucht genaue Redeverben.',
      'Kleine Wortverschiebungen können die Glaubwürdigkeit ändern.'
    ],
    relatedTopics: ['c2-native-like-precision', 'c2-idiomatic-collocations', 'c2-academic-german']
  })
];
