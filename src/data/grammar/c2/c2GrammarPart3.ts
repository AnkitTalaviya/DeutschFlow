import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart3: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-connector-nuance',
    category: 'Connectors',
    title: 'Anspruchsvolle Konnektoren nach Nuance und Register',
    shortDescription: 'Konnektoren nach logischer Funktion, Stärke und Register wählen, nicht nach Übersetzung.',
    whyItMatters: 'C2-Aufsätze und Berufstexte brauchen Konnektoren, die die Argumentation lenken, ohne wiederholend oder überförmlich zu wirken.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-advanced-connectors-cohesion'],
    tags: ['connectors', 'argumentation', 'academic', 'exam writing', 'style'],
    overview: 'Anspruchsvolle Konnektoren unterscheiden sich in Register und Nuance: „jedoch“, „hingegen“, „gleichwohl“, „nichtsdestotrotz“, „mithin“, „folglich“, „insofern“, „insoweit“, „ferner“ und „ungeachtet dessen“ sind nicht austauschbar.',
    coreRule: 'Wähle den Konnektor, der die genaue Beziehung ausdrückt: Gegensatz, Einräumung, Folge, Einschränkung, Hinzufügung, Abfolge oder Schluss.',
    detailedExplanation: [
      'Viele Konnektoren wirken auf den ersten Blick gleich, leisten im Deutschen aber Verschiedenes.',
      '„jedoch“ ist ein allgemeiner formeller Gegensatz; „hingegen“ vergleicht zwei Seiten; „gleichwohl“ und „nichtsdestotrotz“ sind stärkere Einräumungen.',
      '„folglich“, „demnach“, „mithin“ und „infolgedessen“ drücken eine Folge mit unterschiedlichem Grad an Förmlichkeit aus.',
      '„insofern“ und „insoweit“ schränken eine Aussage auf einen bestimmten Aspekt ein.',
      'Zu viele seltene Konnektoren klingen wie eine Aufzählung; guter Zusammenhalt nutzt auch Verweiswörter und den Satzrhythmus.'
    ],
    structurePatterns: [
      'Gegensatz: …, jedoch … / …, hingegen …',
      'Einräumung: …, gleichwohl … / Ungeachtet dessen …',
      'Folge: …, folglich … / …, mithin …',
      'Einschränkung: Insofern ist die Aussage richtig, als …',
      'Hinzufügung: Ferner ist zu berücksichtigen, dass …'
    ],
    memoryTips: [
      'Wähle die Funktion vor dem Wort.',
      '„hingegen“ vergleicht; „jedoch“ setzt entgegen; „gleichwohl“ räumt ein.',
      'Schmücke nicht jeden Satz mit einem seltenen Konnektor.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Maßnahme ist teuer, demgegenüber sie hilft vielen Menschen.',
        whyWrong: '„demgegenüber“ ist ein Konnektoradverb und verlangt die V2-Stellung.',
        correctForm: 'Die Maßnahme ist teuer; demgegenüber hilft sie vielen Menschen.'
      },
      {
        mistake: '„folglich“ für jeden nächsten Satz benutzen.',
        whyWrong: '„folglich“ verlangt eine echte logische Folge.',
        correctForm: 'Nimm „zudem/außerdem“ für die Hinzufügung und „folglich“ nur für die Folge.'
      },
      {
        mistake: '„jedoch“, „allerdings“, „trotzdem“, „dennoch“ alle in einem Absatz.',
        whyWrong: 'Konnektor-Wiederholung erzeugt einen künstlichen Stil.',
        correctForm: 'Variiere den Satzbau und nutze stattdessen Verweiswörter.'
      }
    ],
    examples: [
      { german: 'Die Maßnahme ist kurzfristig wirksam; langfristig hingegen bleiben strukturelle Probleme bestehen.', english: '„hingegen“ vergleicht zwei Zeithorizonte.' },
      { german: 'Die Daten sind begrenzt, gleichwohl lassen sie eine vorsichtige Einschätzung zu.', english: '„gleichwohl“ als starke Einräumung.' },
      { german: 'Die Nachfrage steigt kontinuierlich; folglich müssen zusätzliche Kapazitäten geschaffen werden.', english: '„folglich“ markiert eine echte Folge.' },
      { german: 'Insofern ist der Vorschlag überzeugend, als er kurzfristig Entlastung schafft.', english: '„insofern … als“ schränkt ein.' },
      { german: 'Ferner ist zu berücksichtigen, dass die Umsetzung regionale Unterschiede aufweist.', english: '„ferner“ fügt formell hinzu.' },
      { german: 'Ungeachtet dessen bleibt die Finanzierung ungeklärt.', english: '„ungeachtet dessen“ als starke Konzession.' },
      { german: 'Mithin handelt es sich nicht nur um ein technisches, sondern auch um ein politisches Problem.', english: '„mithin“ zieht formell einen Schluss.' },
      { german: 'Demgegenüber argumentieren Kritiker, dass die Kosten unterschätzt werden.', english: '„demgegenüber“ mit V2-Stellung.' },
      { german: 'Allerdings ist der Nutzen nur dann gegeben, wenn die Zielgruppe tatsächlich erreicht wird.', english: '„allerdings“ schränkt vorsichtig ein.' },
      { german: 'Alles in allem überwiegen die Vorteile, sofern die Umsetzung transparent erfolgt.', english: '„alles in allem“ + Bedingung „sofern“.' }
    ],
    quickSummary: [
      'Konnektoren tragen Logik und Register.',
      'Einräumung, Gegensatz und Folge sind verschieden.',
      'Anspruchsvolle Konnektoren verlangen je nach Typ V2- oder Endstellung.',
      'Guter Zusammenhalt ist mehr als Konnektor-Vielfalt.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-exam-writing-patterns', 'c2-academic-german']
  }),
  createC2Topic({
    id: 'c2-argumentation-templates',
    category: 'Argumentation',
    title: 'C2-Argumentationsmuster',
    shortDescription: 'Überzeugende, differenzierte Argumente für Debatten, Aufsätze, Vorträge und berufliche Entscheidungen aufbauen.',
    whyItMatters: 'Auf C2 muss deine Grammatik das Denken tragen: These, Beleg, Einräumung, Widerlegung und Schluss.',
    difficulty: 'medium',
    estimatedMinutes: 42,
    prerequisites: ['c2-connector-nuance', 'c2-academic-german'],
    tags: ['argumentation', 'exam writing', 'debate', 'presentation', 'professional'],
    overview: 'C2-Argumentation ist nicht nur Meinung. Sie ordnet Behauptungen, wägt Perspektiven ab, legt Kriterien fest und macht Grenzen sichtbar.',
    coreRule: 'Ein starkes C2-Argument geht von der Behauptung zum Beleg zur Deutung, greift dann einen Gegeneinwand auf und kommt erst danach zu einem abgewogenen Schluss.',
    detailedExplanation: [
      'Beginne mit einer klaren These, lasse aber Raum für Nuancen, wenn die Belege gemischt sind.',
      'Nutze die Einräumung, um Fairness zu zeigen: „Zwar ist …; dennoch …“',
      'Die Widerlegung soll respektvoll und kriterienbasiert sein, nicht abwertend.',
      'Problem-Lösungs-Strukturen brauchen eine genaue Problemdefinition, bevor Maßnahmen vorgeschlagen werden.',
      'C2-Schlüsse vermeiden oft absolute Sprache und nennen die Bedingungen, unter denen die Behauptung gilt.'
    ],
    structurePatterns: [
      'These: Es spricht viel dafür, dass …',
      'Beleg: Dies zeigt sich insbesondere daran, dass …',
      'Einräumung: Zwar ist einzuräumen, dass …',
      'Widerlegung: Dem lässt sich jedoch entgegenhalten, dass …',
      'Schluss: Unter diesen Voraussetzungen erscheint … plausibel.'
    ],
    memoryTips: [
      'Nutze einen Absatz für eine argumentative Funktion.',
      'Greife den stärksten Gegeneinwand auf, nicht den schwächsten.',
      'Ende mit einer Bedingung, nicht mit einer Parole.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich finde das gut, weil es gut ist.',
        whyWrong: 'Das Argument ist zirkulär und hat keine Kriterien.',
        correctForm: 'Die Maßnahme überzeugt, weil sie Kosten senkt, ohne den Zugang zu erschweren.'
      },
      {
        mistake: 'Gegenargumente werden ignoriert.',
        whyWrong: 'C2-Argumentation soll ein Bewusstsein für Komplexität zeigen.',
        correctForm: 'Räume einen echten Einwand ein und erkläre, warum dein Schluss trotzdem gilt.'
      },
      {
        mistake: 'Emotionale Etiketten statt Analyse benutzen.',
        whyWrong: 'Wörter wie „unfair“ oder „schrecklich“ brauchen eine Erklärung.',
        correctForm: 'Lege den Maßstab fest: rechtlich, sozial, finanziell, ethisch oder praktisch.'
      }
    ],
    examples: [
      { german: 'Es spricht viel dafür, digitale Verwaltungsangebote auszubauen, sofern analoge Alternativen erhalten bleiben.', english: 'These + Bedingung „sofern“.' },
      { german: 'Der zentrale Vorteil liegt darin, dass Wartezeiten reduziert und Ressourcen effizienter eingesetzt werden können.', english: 'Beleg mit „darin, dass …“.' },
      { german: 'Zwar verursacht die Umstellung zunächst Kosten, langfristig dürfte sie jedoch Verwaltungsaufwand verringern.', english: '„zwar … jedoch“ als Einräumung.' },
      { german: 'Dem Einwand, ältere Menschen würden ausgeschlossen, lässt sich nur teilweise widersprechen.', english: 'Vorsichtige Widerlegung.' },
      { german: 'Entscheidend ist daher nicht die Digitalisierung an sich, sondern ihre sozialverträgliche Ausgestaltung.', english: '„nicht … sondern“ verschiebt den Fokus.' },
      { german: 'Eine pauschale Ablehnung greift zu kurz, weil sie mögliche Entlastungseffekte außer Acht lässt.', english: 'Widerlegung mit Begründung.' },
      { german: 'Gleichzeitig wäre es problematisch, die Risiken lediglich als Übergangsproblem abzutun.', english: 'Ausgewogenheit durch Konjunktiv II.' },
      { german: 'Die stärkere Position ist aus meiner Sicht diejenige, die Effizienz und Teilhabe zusammendenkt.', english: 'Abgewogene Wertung.' },
      { german: 'Unter diesen Bedingungen erscheint der Vorschlag nicht nur praktikabel, sondern auch gesellschaftlich vertretbar.', english: 'Bedingter Schluss.' },
      { german: 'Letztlich hängt die Bewertung davon ab, welche Kriterien man höher gewichtet.', english: 'Schluss mit Kriterienbezug.' }
    ],
    quickSummary: [
      'Argumentation braucht Struktur.',
      'Die Einräumung erhöht die Glaubwürdigkeit.',
      'Die Widerlegung soll respektvoll und kriterienbasiert sein.',
      'C2-Schlüsse sind differenziert und bedingt.'
    ],
    relatedTopics: ['c2-exam-writing-patterns', 'c2-connector-nuance', 'c2-native-like-precision']
  }),
  createC2Topic({
    id: 'c2-exam-writing-patterns',
    category: 'Exam Writing',
    title: 'C2-Schreibmuster für die Prüfung',
    shortDescription: 'Verlässliche Strukturen für Aufsätze, Zusammenfassungen, Datenbeschreibungen, formelle Briefe und Schlüsse nutzen.',
    whyItMatters: 'C2-Prüfungen belohnen Klarheit unter Zeitdruck. Wiederverwendbare Muster helfen dir, genau zu schreiben, ohne auswendig gelernt zu klingen.',
    difficulty: 'medium',
    estimatedMinutes: 43,
    prerequisites: ['c2-argumentation-templates', 'c2-register-control'],
    tags: ['exam writing', 'templates', 'essay', 'formal letter', 'summary'],
    overview: 'Prüfungstexte brauchen kontrollierte Einleitungen, Übergänge, Beleg-Sprache, Absatzstruktur und Schlüsse, die die Aufgabe genau beantworten.',
    coreRule: 'Nutze Muster als flexible Gerüste: Passe sie an die Aufgabe an und variiere dann die Wortwahl, um formelhafte Wiederholung zu vermeiden.',
    detailedExplanation: [
      'Einleitungen sollen das Thema festlegen und deine Argumentationslinie andeuten, ohne jedes Detail zu verraten.',
      'Hauptabsätze brauchen einen Kernsatz, eine Stütze, eine Analyse und einen Mini-Schluss.',
      'Datenbeschreibungen sollen die Tendenzen nennen, bevor sie gedeutet werden.',
      'Formelle Briefe brauchen eine klare Bitte, einen Grund, Belege und einen gewünschten nächsten Schritt.',
      'Schlüsse sollen zusammenführen, nicht bloß wiederholen.'
    ],
    structurePatterns: [
      'Einleitung: Vor dem Hintergrund … stellt sich die Frage, ob …',
      'Absatz: Zunächst ist zu berücksichtigen, dass …',
      'Daten: Auffällig ist vor allem, dass …',
      'Beschwerde: Ich bitte Sie daher, …',
      'Schluss: Insgesamt zeigt sich, dass …'
    ],
    memoryTips: [
      'Ein Absatz, eine Funktion.',
      'Nutze die Schlüsselwörter der Aufgabe in Einleitung und Schluss.',
      'Muster helfen nur, wenn sie flexibel bleiben.'
    ],
    commonMistakes: [
      {
        mistake: 'Mit „Seit vielen Jahren ist das Thema sehr wichtig“ beginnen.',
        whyWrong: 'Der Einstieg ist allgemein und würde zu jedem Thema passen.',
        correctForm: 'Benenne die konkrete Spannung der Aufgabe schon im ersten Absatz.'
      },
      {
        mistake: 'In jedem Absatz denselben Konnektor wiederholen.',
        whyWrong: 'Es klingt auswendig gelernt und schwächt den Zusammenhalt.',
        correctForm: 'Nutze abwechslungsreiche Übergänge und Verweiswörter.'
      },
      {
        mistake: 'Der Schluss fügt ein völlig neues Argument hinzu.',
        whyWrong: 'Der Schluss soll zusammenführen, nicht überraschen.',
        correctForm: 'Hebe dir neue Argumente für die Hauptabsätze auf.'
      }
    ],
    examples: [
      { german: 'Vor dem Hintergrund steigender Lebenshaltungskosten stellt sich die Frage, wie soziale Entlastung zielgerichtet gestaltet werden kann.', english: 'Themenbezogene Einleitung.' },
      { german: 'Zunächst ist zu klären, welche Gruppen von der Maßnahme tatsächlich profitieren.', english: '„zunächst“ öffnet den ersten Absatz.' },
      { german: 'Ein weiteres Argument betrifft die langfristige Finanzierbarkeit.', english: '„ein weiteres Argument“ als Übergang.' },
      { german: 'Auffällig ist, dass der Anteil jüngerer Befragter deutlich stärker gestiegen ist als der älterer Gruppen.', english: 'Datenbeschreibung mit „auffällig ist“.' },
      { german: 'Die Grafik zeigt keinen kontinuierlichen Anstieg, sondern eine deutliche Schwankung zwischen den Jahren.', english: 'Tendenz statt Deutung.' },
      { german: 'Ich wende mich an Sie, weil die zugesagte Leistung bislang nicht erbracht wurde.', english: 'Klarer Grund im formellen Brief.' },
      { german: 'Ich bitte um eine schriftliche Stellungnahme sowie um eine nachvollziehbare Begründung.', english: 'Konkreter nächster Schritt.' },
      { german: 'Zusammenfassend lässt sich sagen, dass die Vorteile nur unter bestimmten Bedingungen überwiegen.', english: 'Zusammenführender Schluss.' },
      { german: 'Damit wird deutlich, dass eine rein technische Lösung dem Problem nicht gerecht wird.', english: '„damit wird deutlich“ als Folgerung.' },
      { german: 'Aus den genannten Gründen erscheint eine schrittweise Umsetzung am überzeugendsten.', english: 'Begründeter Schluss.' }
    ],
    quickSummary: [
      'Prüfungstexte brauchen wiederverwendbare, aber flexible Muster.',
      'Absätze sollen klare Funktionen haben.',
      'Erst die Daten, dann die Deutung.',
      'Schlüsse führen das Argument zusammen.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-connector-nuance', 'c2-writing-templates']
  }),
  createC2Topic({
    id: 'c2-konjunktiv-nuance',
    category: 'Konjunktiv',
    title: 'Feine Nuancen von Konjunktiv I und II',
    shortDescription: 'Den Konjunktiv für indirekte Rede, Distanz, Diplomatie, Bedauern und vorsichtige Spekulation nutzen.',
    whyItMatters: 'Deutsch auf C2-Niveau nutzt den Konjunktiv nicht nur für grammatische Genauigkeit, sondern auch für Haltung, Höflichkeit und Glaubwürdigkeit.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-konjunktiv-i-advanced', 'c1-konjunktiv-ii-advanced'],
    tags: ['Konjunktiv', 'reported speech', 'diplomacy', 'academic', 'journalistic'],
    overview: 'Der Konjunktiv I gibt Aussagen mit Distanz wieder; der Konjunktiv II mildert, stellt Hypothesen auf, wägt Alternativen ab und drückt Bedauern oder unwirkliche Bedingungen aus.',
    coreRule: 'Nutze den Konjunktiv I für die Distanz der Wiedergabe und den Konjunktiv II für hypothetische, diplomatische oder gegenfaktische Distanz.',
    detailedExplanation: [
      'Der Konjunktiv I ist zentral im Journalismus und in der formellen Berichterstattung, besonders mit „sei“, „habe“, „werde“, „könne“, „müsse“.',
      'Wenn der Konjunktiv I mit dem Indikativ übereinstimmt, bewahrt oft der Konjunktiv II die Distanz.',
      'Der Konjunktiv II kann Kritik mildern: „Es wäre wünschenswert, wenn …“',
      'Unwirkliche Vergangenheitsformen drücken oft Bedauern oder eine verpasste Gelegenheit aus: „hätte … sollen/können/müssen“.',
      'C2-Nuance heißt zu wissen, wann der Konjunktiv natürlich klingt und wann theatralisch.'
    ],
    structurePatterns: [
      'Er erklärte, die Lage sei stabil.',
      'Sie teilten mit, sie hätten keine weiteren Informationen.',
      'Es wäre zu prüfen, ob …',
      'Das hätte früher berücksichtigt werden müssen.',
      'Man könnte argumentieren, dass …'
    ],
    memoryTips: [
      'Der Konjunktiv I schafft Distanz zu einer Wiedergabe.',
      'Der Konjunktiv II schafft Distanz zu Realität, Ton oder Gewissheit.',
      'Zwinge den Konjunktiv nicht in die lockere Umgangssprache.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Ministerin sagte, die Reform ist nötig.',
        whyWrong: 'Der Indikativ kann klingen, als bestätige der Schreiber die Aussage.',
        correctForm: 'Die Ministerin sagte, die Reform sei nötig.'
      },
      {
        mistake: 'Wenn ich das gewusst würde, hätte ich reagiert.',
        whyWrong: 'Die unwirkliche Vergangenheit nutzt „hätte/wäre“ + Partizip II.',
        correctForm: 'Wenn ich das gewusst hätte, hätte ich reagiert.'
      },
      {
        mistake: 'Den Konjunktiv I in jedem formellen Satz benutzen.',
        whyWrong: 'Der Konjunktiv I ist vor allem für die indirekte Rede da, nicht für allgemeine Förmlichkeit.',
        correctForm: 'Nutze ihn, wenn die Quelle und die Distanz wichtig sind.'
      }
    ],
    examples: [
      { german: 'Der Sprecher betonte, die Sicherheit der Nutzer habe oberste Priorität.', english: 'Konjunktiv I (habe) für die Wiedergabe.' },
      { german: 'Die Behörde erklärte, der Antrag werde erneut geprüft.', english: 'Konjunktiv I (werde) für die Zukunft.' },
      { german: 'Kritiker wenden ein, die Kosten seien bislang unterschätzt worden.', english: 'Konjunktiv I + Passiv Perfekt.' },
      { german: 'Es wäre sinnvoll, die Betroffenen früher einzubeziehen.', english: 'Konjunktiv II als Vorschlag.' },
      { german: 'Das hätte im Vorfeld klarer kommuniziert werden müssen.', english: 'Bedauern: „hätte … müssen“.' },
      { german: 'Man könnte einwenden, dass die Datenlage noch zu unsicher ist.', english: '„könnte“ als vorsichtiger Einwand.' },
      { german: 'Wäre die Frist verlängert worden, hätten mehr Menschen teilnehmen können.', english: 'Gegenfaktische Bedingung.' },
      { german: 'Die Autorin vermutet, die Entwicklung könne sich weiter beschleunigen.', english: 'Konjunktiv I (könne) für Vermutung.' },
      { german: 'Es klänge überzeugender, wenn die These stärker belegt würde.', english: 'Diplomatischer Konjunktiv II.' },
      { german: 'Als wäre das Problem allein durch Technik zu lösen, wird Digitalisierung häufig überschätzt.', english: '„als wäre“ als irreale Vergleichsform.' }
    ],
    quickSummary: [
      'Der Konjunktiv I markiert die Distanz der Wiedergabe.',
      'Der Konjunktiv II markiert hypothetische oder diplomatische Distanz.',
      'Der Konjunktiv II der Vergangenheit drückt Bedauern und verpasste Alternativen aus.',
      'Nutze den Konjunktiv, wo die Haltung wichtig ist.'
    ],
    relatedTopics: ['c2-journalistic-german', 'c2-academic-german', 'c2-register-control']
  })
];
