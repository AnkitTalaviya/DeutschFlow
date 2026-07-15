import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart2: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-register-control',
    category: 'Register & Style',
    title: 'Register sicher steuern',
    shortDescription: 'Zwischen gesprochenem, neutralem, formellem, wissenschaftlichem, journalistischem und amtlichem Deutsch wechseln.',
    whyItMatters: 'C2-Sprecher klingen natürlich, weil sie nicht einen anspruchsvollen Stil überall benutzen; sie passen Grammatik und Wortschatz an die Situation an.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-register-style-control', 'c2-c1-c2-bridge'],
    tags: ['register', 'style', 'speaking', 'formal email', 'professional'],
    overview: 'Register-Kontrolle ist die Fähigkeit, denselben Gedanken je nach Publikum, Machtdistanz, Medium und Zweck anders auszudrücken.',
    coreRule: 'Wähle das Register vor der Grammatik: Das gesprochene Deutsch bevorzugt Klarheit und Partikeln, das formelle Genauigkeit, das wissenschaftliche vorsichtige Abstraktion.',
    detailedExplanation: [
      'Das gesprochene Deutsch kann grammatisch komplex sein, nutzt aber oft kürzere Einheiten, Partikeln und eine direkte Abfolge.',
      'Formelle E-Mails brauchen Höflichkeit, Klarheit und gesteuerte Distanz. Zu viel Amtssprache klingt unnatürlich, wenn die Situation einfach ist.',
      'Das wissenschaftliche Deutsch schätzt Genauigkeit, Vorsicht, Quellenangabe und ausdrückliche logische Beziehungen.',
      'Das journalistische Deutsch verdichtet Information und nutzt oft die indirekte Rede, um Distanz zu halten.',
      'Ein C2-Sprecher kann bewusst vereinfachen, ohne weniger anspruchsvoll zu klingen.'
    ],
    structurePatterns: [
      'Gesprochen: Das klappt so wahrscheinlich nicht.',
      'Neutral: Diese Lösung funktioniert vermutlich nicht.',
      'Formell: Diese Lösung erscheint unter den gegebenen Umständen wenig tragfähig.',
      'Wissenschaftlich: Es ist fraglich, ob diese Lösung unter den gegebenen Bedingungen tragfähig ist.',
      'Amtlich: Von einer Umsetzung ist derzeit abzusehen.'
    ],
    memoryTips: [
      'Anspruchsvoll heißt nicht immer formell.',
      'Passe die Grammatik an den Leser an, nicht an das eigene Ego.',
      'Klingt ein Satz wie ein Formbrief in einer WhatsApp-Nachricht, stimmt das Register nicht.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich nehme Bezug auf deine Nachricht von gestern. (an eine enge Freundin)',
        whyWrong: 'Die Wendung ist für lockere Kommunikation zu formell.',
        correctForm: 'Ich habe deine Nachricht von gestern gesehen.'
      },
      {
        mistake: 'Hallo Leute, hiermit beantrage ich eine Fristverlängerung. (amtlicher Brief)',
        whyWrong: 'Die Anrede ist für eine amtliche Anfrage zu informell.',
        correctForm: 'Sehr geehrte Damen und Herren, hiermit beantrage ich eine Verlängerung der Frist.'
      },
      {
        mistake: 'In jeder beruflichen E-Mail das amtliche Passiv benutzen.',
        whyWrong: 'Professionell heißt nicht immer unpersönlich.',
        correctForm: 'Nutze klare Aktivsätze, wenn Verantwortung und Handlung wichtig sind.'
      }
    ],
    examples: [
      { german: 'Könnten Sie mir bitte mitteilen, bis wann mit einer Rückmeldung zu rechnen ist?', english: 'Formell und höflich.' },
      { german: 'Ich wollte kurz nachfragen, ob es schon Neuigkeiten gibt.', english: 'Locker und gesprochen.' },
      { german: 'Aus meiner Sicht wäre eine transparentere Kommunikation hilfreich.', english: 'Neutrale Meinung mit Distanz.' },
      { german: 'Die Studie kommt zu dem Schluss, dass der Effekt geringer ausfällt als erwartet.', english: 'Wissenschaftlicher Ton.' },
      { german: 'Die Regierung verweist darauf, dass weitere Prüfungen erforderlich seien.', english: 'Journalistisch mit Konjunktiv I.' },
      { german: 'Eine Bearbeitung kann erst nach Eingang sämtlicher Nachweise erfolgen.', english: 'Amtlicher Nominalstil.' },
      { german: 'Das klingt im Gespräch natürlich, wäre in einer Beschwerde aber zu salopp.', english: 'Register hängt vom Kontext ab.' },
      { german: 'Die Formulierung ist höflich, ohne den eigenen Standpunkt abzuschwächen.', english: 'Höflich, aber bestimmt.' },
      { german: 'In einer Präsentation wirkt ein klarer aktiver Satz oft stärker als ein langer Nominalstil.', english: 'Aktiv wirkt stärker als Nominalstil.' },
      { german: 'Je offizieller der Kontext, desto wichtiger werden Präzision, Distanz und Nachvollziehbarkeit.', english: 'Offizieller Kontext verlangt Genauigkeit.' }
    ],
    quickSummary: [
      'Das Register steuert die Natürlichkeit.',
      'Formelles, wissenschaftliches, amtliches und gesprochenes Deutsch folgen verschiedenen Erwartungen.',
      'Einfach kann C2 sein, wenn es zum Kontext passt.',
      'Überförmlichkeit ist ein häufiges Problem fortgeschrittener Lernender.'
    ],
    relatedTopics: ['c2-academic-german', 'c2-bureaucratic-german', 'c2-particles-tone']
  }),
  createC2Topic({
    id: 'c2-academic-german',
    category: 'Academic German',
    title: 'Wissenschaftliches Deutsch: Vorsicht, Belege und Sachlichkeit',
    shortDescription: 'Vorsichtige, genaue wissenschaftliche Aussagen schreiben, ohne vage oder leblos zu werden.',
    whyItMatters: 'Universitätsaufsätze, Forschungszusammenfassungen und C2-Prüfungen belohnen abgewogene Aussagen, klare Belege und eine gesteuerte Haltung.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['c1-formal-written-german', 'c1-nominal-style'],
    tags: ['academic', 'hedging', 'argumentation', 'exam writing', 'research'],
    overview: 'Wissenschaftliches Deutsch nutzt vorsichtige Aussagen, ausdrückliche Logik, Quellenangabe, Nominalisierung und Passiv-Alternativen, um Belege sachlich zu erörtern.',
    coreRule: 'Formuliere Aussagen nur so stark, wie es der Beleg erlaubt: „zeigen“ ist stärker als „hindeuten auf“, und „beweisen“ ist stärker als „nahelegen“.',
    detailedExplanation: [
      'Vorsichtiges Formulieren ist keine Schwäche. Es kennzeichnet den Grad der Gewissheit und schützt dein Argument vor Übertreibung.',
      'Der wissenschaftliche Stil nutzt oft abstrakte Nomen, aber zu viel Nominalstil verbirgt den Handelnden und verlangsamt das Lesen.',
      'Die Quellenangabe zählt: „die Studie zeigt“, „die Autorin argumentiert“, „der Bericht legt nahe“.',
      'Sachlichkeit heißt nicht, Wertung zu vermeiden; sie heißt, die Wertung nachvollziehbar zu machen.',
      'Ein starker wissenschaftlicher Absatz wägt Aussage, Beleg, Deutung und Grenze aus.'
    ],
    structurePatterns: [
      'Die Daten legen nahe, dass …',
      'Es spricht einiges dafür, dass …',
      'Dies lässt sich unter anderem daran erkennen, dass …',
      'Gleichwohl bleibt zu berücksichtigen, dass …',
      'Daraus lässt sich nicht ohne Weiteres schließen, dass …'
    ],
    memoryTips: [
      'Nutze die richtige Stärke: „zeigen“ > „nahelegen“ > „hindeuten auf“.',
      'Jede große Aussage braucht einen Beleg oder eine Grenze.',
      'Vermeide emotionale Adjektive, außer du legst die Wertung fest.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Studie beweist, dass Homeoffice immer besser ist.',
        whyWrong: '„beweist“ und „immer“ übertreiben den Beleg.',
        correctForm: 'Die Studie legt nahe, dass Homeoffice unter bestimmten Bedingungen Vorteile bietet.'
      },
      {
        mistake: 'Ich finde diese Politik schlecht.',
        whyWrong: 'Wissenschaftliches Schreiben braucht Gründe und Kriterien, keine bloße persönliche Reaktion.',
        correctForm: 'Die Maßnahme ist problematisch, weil sie soziale Ungleichheiten verstärken könnte.'
      },
      {
        mistake: 'Unklare Quellenangabe.',
        whyWrong: 'Der Leser kann nicht erkennen, wessen Aussage dargestellt wird.',
        correctForm: 'Benenne die Quelle oder kennzeichne die Aussage mit Konjunktiv bzw. Redeverben.'
      }
    ],
    examples: [
      { german: 'Die Ergebnisse deuten darauf hin, dass der Einfluss sozialer Faktoren bislang unterschätzt wurde.', english: '„hindeuten auf“ = vorsichtig.' },
      { german: 'Es ist davon auszugehen, dass die Reform kurzfristig zusätzliche Kosten verursacht.', english: '„davon auszugehen“ als Annahme.' },
      { german: 'Diese Interpretation erscheint plausibel, bedarf jedoch weiterer empirischer Überprüfung.', english: 'Aussage mit Grenze.' },
      { german: 'Die Autorin argumentiert, dass technische Innovation allein keine sozialen Probleme löst.', english: 'Quellenangabe „die Autorin argumentiert“.' },
      { german: 'Aus den vorliegenden Daten lässt sich kein kausaler Zusammenhang ableiten.', english: 'Vorsicht bei Kausalität.' },
      { german: 'Gleichwohl darf der regionale Kontext nicht außer Acht gelassen werden.', english: '„gleichwohl“ als Einräumung.' },
      { german: 'Die Untersuchung beschränkt sich auf städtische Räume und ist daher nur bedingt übertragbar.', english: 'Klare Grenze der Studie.' },
      { german: 'Diese Beobachtung spricht dafür, die bisherigen Annahmen zu differenzieren.', english: '„spricht dafür“ = vorsichtig.' },
      { german: 'Zwar überzeugt die Argumentation in weiten Teilen, doch bleibt die Methodik erklärungsbedürftig.', english: '„zwar … doch“ wägt ab.' },
      { german: 'Zusammenfassend lässt sich festhalten, dass die Evidenzlage uneinheitlich ist.', english: 'Abgewogener Schluss.' }
    ],
    quickSummary: [
      'Wissenschaftliches Deutsch braucht die Steuerung der Aussagestärke.',
      'Vorsichtiges Formulieren kennzeichnet die Qualität des Belegs.',
      'Die Quellenangabe verhindert Verwirrung.',
      'Sachlichkeit heißt nachvollziehbare Wertung.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-konjunktiv-nuance', 'c2-nominalization-verbal-style']
  }),
  createC2Topic({
    id: 'c2-journalistic-german',
    category: 'Journalistic German',
    title: 'Journalistisches Deutsch: Verdichtung und Distanz',
    shortDescription: 'Knappes Nachrichtendeutsch mit indirekter Rede und dichter Information verstehen und bilden.',
    whyItMatters: 'Fortgeschrittene Lernende treffen journalistische Strukturen in Nachrichten, Kommentaren, Interviews und in C2-Hör- und Leseprüfungen.',
    difficulty: 'medium',
    estimatedMinutes: 39,
    prerequisites: ['c1-konjunktiv-i-advanced', 'c1-advanced-connectors-cohesion'],
    tags: ['journalistic', 'reported speech', 'Konjunktiv I', 'media', 'style'],
    overview: 'Journalistisches Deutsch verdichtet: wer, was, warum und mit welcher Folge. Es nutzt oft den Konjunktiv I, Nominalphrasen und eine ausgewogene Konnektorwahl.',
    coreRule: 'Halte den Bericht knapp, kennzeichne weitergegebene Aussagen klar und trenne Fakten von Bewertung.',
    detailedExplanation: [
      'Überschriften lassen oft Artikel und Hilfsverben weg, um Platz zu sparen; der Fließtext stellt die grammatische Klarheit wieder her.',
      'Der Konjunktiv I zeigt: Eine Aussage wird wiedergegeben, aber vom Journalisten nicht unbedingt übernommen.',
      'Journalistische Texte verbinden oft Aktivverben für Ereignisse mit Passiv-/Nominalstrukturen für Vorgänge.',
      'Die Neutralität hängt von der Verbwahl ab: „behaupten“ klingt skeptischer als „mitteilen“ oder „erklären“.',
      'Guter Nachrichtenstil ist dicht, aber lesbar; er vermeidet wissenschaftliche Schwere, außer das Thema verlangt sie.'
    ],
    structurePatterns: [
      'Die Ministerin erklärte, die Reform sei notwendig.',
      'Nach Angaben der Polizei wurden mehrere Personen verletzt.',
      'Kritiker werfen der Regierung vor, zu spät reagiert zu haben.',
      'Der Bericht kommt zu dem Schluss, dass …',
      'Unterdessen fordern Verbände eine schnelle Klärung.'
    ],
    memoryTips: [
      'Redeverben tragen eine Haltung.',
      'Der Konjunktiv I schafft journalistische Distanz.',
      'Verdichtung ist nur nützlich, wenn der Leser dem Ereignis noch folgen kann.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Zeitung sagt, dass der Politiker lügt.',
        whyWrong: '„sagen“ ist für den Journalismus schwach, und „lügt“ ist ohne Beweis ein starker Vorwurf.',
        correctForm: 'Die Zeitung berichtet, der Politiker habe widersprüchliche Angaben gemacht.'
      },
      {
        mistake: 'Für jede weitergegebene Aussage den Indikativ benutzen.',
        whyWrong: 'Es kann klingen, als bestätige der Schreiber die Aussage.',
        correctForm: 'Nimm den Konjunktiv I oder Rede-Rahmen für die Distanz.'
      },
      {
        mistake: 'Einen Nachrichtensatz mit wissenschaftlichen Nebensätzen überladen.',
        whyWrong: 'Der journalistische Stil schätzt Tempo und Klarheit.',
        correctForm: 'Verteile die Hintergrundinformation auf einen zweiten Satz.'
      }
    ],
    examples: [
      { german: 'Die Regierung erklärte, die neuen Regeln seien ein notwendiger Schritt.', english: 'Konjunktiv I (seien) für die indirekte Rede.' },
      { german: 'Nach Angaben der Bahn kam es wegen technischer Probleme zu erheblichen Verzögerungen.', english: '„Nach Angaben …“ ordnet die Quelle zu.' },
      { german: 'Kritiker bemängeln, die Maßnahme gehe an den eigentlichen Ursachen vorbei.', english: 'Konjunktiv I (gehe) als Distanz.' },
      { german: 'Der Verband fordert, die Betroffenen stärker in die Planung einzubeziehen.', english: 'Eine weitergegebene Forderung.' },
      { german: 'Unterdessen wächst der Druck auf die zuständigen Behörden.', english: '„Unterdessen“ verbindet die Ereignisse.' },
      { german: 'Wie aus dem Bericht hervorgeht, wurden mehrere Warnungen ignoriert.', english: 'Quellenangabe + Passiv.' },
      { german: 'Die Opposition wirft der Regierung vor, die Risiken unterschätzt zu haben.', english: '„vorwerfen“ + Infinitiv Perfekt.' },
      { german: 'Ob die Reform die gewünschte Wirkung erzielt, bleibt offen.', english: 'Offene indirekte Frage im Vorfeld.' },
      { german: 'Experten halten die Prognose für vorsichtig optimistisch.', english: '„halten für“ gibt eine Einschätzung wieder.' },
      { german: 'Die Entscheidung könnte weitreichende Folgen für Kommunen haben.', english: '„könnte“ als vorsichtige Vorhersage.' }
    ],
    quickSummary: [
      'Nachrichtendeutsch verdichtet die Information.',
      'Der Konjunktiv I kennzeichnet weitergegebene Aussagen.',
      'Redeverben zeigen eine Haltung.',
      'Neutralität verlangt eine sorgfältige Wortwahl.'
    ],
    relatedTopics: ['c2-konjunktiv-nuance', 'c2-connector-nuance', 'c2-native-like-precision']
  }),
  createC2Topic({
    id: 'c2-bureaucratic-german',
    category: 'Bureaucratic German',
    title: 'Amtliches und behördliches Deutsch',
    shortDescription: 'Amtliche Formulierungen entschlüsseln und klare, höfliche Anfragen an Behörden schreiben.',
    whyItMatters: 'Amtliche Briefe, Verträge, Ausländerbehörden, Versicherungen und Banken nutzen oft dichte Passiv- und Nominalstrukturen, die fortgeschrittene Lernende verstehen müssen.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-passive-advanced', 'c1-advanced-prepositions', 'c1-nominal-style'],
    tags: ['bureaucratic', 'official letters', 'formal email', 'passive', 'nominalization'],
    overview: 'Amtsdeutsch versteckt oft die Handelnden, verdichtet Vorgänge zu Nomen und benutzt feste amtliche Wendungen. C2-Kontrolle heißt, es zu verstehen und bei Bedarf klar umzuschreiben.',
    coreRule: 'Nutze amtliche Formulierungen für Genauigkeit und rechtliche Klarheit, aber vermeide unnötige Behördensprache, wenn einfaches Deutsch dem Leser besser dient.',
    detailedExplanation: [
      'Amtsdeutsch nutzt oft das Passiv, weil die Institution oder das Verfahren wichtiger ist als die einzelne handelnde Person.',
      'Nominalisierungen wie „Bearbeitung“, „Prüfung“, „Bewilligung“, „Ablehnung“ und „Nachreichung“ sind in Briefen und Formularen häufig.',
      'Präpositionen wie „gemäß“, „hinsichtlich“, „bezüglich“, „seitens“, „aufgrund“ und „im Rahmen“ sind häufige Marker des amtlichen Registers.',
      'Das Umschreiben in einfache Sprache ist eine C2-Fähigkeit: Du kannst Amtsdeutsch in klare Handlungsschritte übersetzen.',
      'Wenn du an eine Behörde schreibst, sei höflich, konkret und beleg-orientiert.'
    ],
    structurePatterns: [
      'Eine Bearbeitung kann erst nach Eingang der Unterlagen erfolgen.',
      'Gemäß § … ist eine Nachreichung erforderlich.',
      'Ich bitte um schriftliche Bestätigung des Eingangs.',
      'Zur weiteren Prüfung werden folgende Nachweise benötigt.',
      'Einfache Fassung: Bitte schicken Sie die fehlenden Dokumente bis …'
    ],
    memoryTips: [
      'Finde die Handlung, die im Nomen versteckt ist.',
      'Frage: Wer muss was bis wann tun?',
      'Nutze den amtlichen Ton, aber mache deine eigenen Anliegen klar.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich will, dass Sie meinen Antrag sofort machen.',
        whyWrong: 'Der Ton ist zu direkt und das Verb „machen“ ist ungenau.',
        correctForm: 'Ich bitte um eine zeitnahe Bearbeitung meines Antrags.'
      },
      {
        mistake: 'Nachreichung die Dokumente ist nötig.',
        whyWrong: 'Die Nominalphrase hat eine falsche Struktur und einen falschen Artikel bzw. Fall.',
        correctForm: 'Die Nachreichung der Dokumente ist erforderlich.'
      },
      {
        mistake: 'Den amtlichen Stil in ein normales Gespräch übernehmen.',
        whyWrong: 'Außerhalb amtlicher Zusammenhänge klingt das steif und unnatürlich.',
        correctForm: 'Nutze einfaches Deutsch, wenn keine rechtliche Genauigkeit nötig ist.'
      }
    ],
    examples: [
      { german: 'Eine Entscheidung kann erst nach vollständiger Prüfung der Unterlagen getroffen werden.', english: 'Passiv + Nominalstil für ein Verfahren.' },
      { german: 'Wir bitten um Nachreichung der fehlenden Nachweise bis zum 15. Mai.', english: 'Amtliche Bitte mit Frist.' },
      { german: 'Der Eingang Ihres Schreibens wird hiermit bestätigt.', english: '„hiermit“ als feste amtliche Wendung.' },
      { german: 'Im Rahmen der weiteren Bearbeitung sind zusätzliche Angaben erforderlich.', english: '„im Rahmen“ markiert das amtliche Register.' },
      { german: 'Gegen den Bescheid kann innerhalb eines Monats Widerspruch eingelegt werden.', english: 'Rechtsformel mit Frist.' },
      { german: 'Seitens der Versicherung wurde bislang keine abschließende Stellungnahme abgegeben.', english: '„seitens“ + Passiv statt Handelndem.' },
      { german: 'Ich bitte um Prüfung, ob eine Fristverlängerung möglich ist.', english: 'Höfliche Anfrage an eine Behörde.' },
      { german: 'Die Auszahlung erfolgt nach Bewilligung des Antrags.', english: '„erfolgt“ + Nominalstil.' },
      { german: 'Zur Vermeidung weiterer Verzögerungen reiche ich die Unterlagen erneut ein.', english: '„zur Vermeidung“ als amtliche Zweckangabe.' },
      { german: 'Bitte teilen Sie mir mit, welche Nachweise noch erforderlich sind.', english: 'Klare, einfache Rückfrage.' }
    ],
    quickSummary: [
      'Amtsdeutsch nutzt oft Passiv und Nominalisierung.',
      'Entschlüssele Nomen zurück in Handlungen.',
      'Anfragen sollen höflich, konkret und belegt sein.',
      'Das Umschreiben in einfache Sprache gehört zur C2-Kompetenz.'
    ],
    relatedTopics: ['c2-passive-style-alternatives', 'c2-nominalization-verbal-style', 'c2-register-control']
  })
];
