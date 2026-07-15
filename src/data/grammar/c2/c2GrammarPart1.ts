import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart1: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-c1-c2-bridge',
    category: 'C1 Review',
    title: 'Von C1 zu C2: Grammatik als stilistische Wahl',
    shortDescription: 'Die C1-Grammatik zu natürlichem, publikumsbewusstem, muttersprachlichem Gebrauch verfeinern.',
    whyItMatters: 'Auf C2 zählt nicht nur die Korrektheit, sondern auch, ob die Grammatik in der Situation passend, genau und mühelos klingt.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['c1-b2-c1-bridge', 'c1-register-style-control', 'c1-formal-written-german'],
    tags: ['C1 review', 'style', 'register', 'clarity', 'exam writing'],
    overview: 'C2-Grammatik ist gesteuerte Variation. Du kannst Passiv, Nominalstil, Konjunktiv, lange Sätze und Konnektoren benutzen — aber du wählst sie nach Register, Leser und Zweck.',
    coreRule: 'Nimm komplexe Grammatik nur, wenn sie Genauigkeit, Zusammenhang oder Ton verbessert; sonst wähle die klarere Struktur.',
    detailedExplanation: [
      'Auf C1 zeigst du, dass du anspruchsvolle Grammatik beherrschst. Auf C2 zeigst du, dass du weißt, wann du sie NICHT benutzt.',
      'Ein amtlicher Satz braucht vielleicht Passiv und Nominalisierung; eine berufliche E-Mail braucht denselben Gedanken oft klarer und direkter.',
      'Muttersprachliches Deutsch wechselt oft zwischen dichten Sätzen und kurzen klärenden Sätzen, damit der Leser das Argument nicht verliert.',
      'Register ist keine Dekoration. Es verändert, wie respektvoll, sachlich, distanziert, dringend oder kooperativ dein Text wirkt.',
      'Der stärkste C2-Text ist ein überarbeiteter Text: unnötige Dichte streichen, Satzanfänge variieren und genaue Verben wählen.'
    ],
    structurePatterns: [
      'Gesprochen: Das Problem ist, dass die Frist zu kurz ist.',
      'Formell: Problematisch erscheint vor allem die kurze Frist.',
      'Wissenschaftlich: Die kurze Frist dürfte die Aussagekraft der Ergebnisse einschränken.',
      'Amtlich: Eine Verlängerung der Frist ist zu prüfen.',
      'C2-Überarbeitung: dichter Satz → kürzere Klärung → feiner Schluss'
    ],
    memoryTips: [
      'C2 ist nicht schwereres Deutsch, sondern besser abgestimmtes Deutsch.',
      'Wähle vor dem Schreiben das Register: gesprochen, neutral, formell, wissenschaftlich, journalistisch oder amtlich.',
      'Klingt der Satz beeindruckend, aber unklar, ist er noch nicht C2.'
    ],
    commonMistakes: [
      {
        mistake: 'Aufgrund der Durchführung der Prüfung der Unterlagen erfolgt eine Bearbeitung.',
        whyWrong: 'Der Satz ist mit Nomen überladen und versteckt die Handlung.',
        correctForm: 'Da die Unterlagen geprüft werden müssen, dauert die Bearbeitung länger.'
      },
      {
        mistake: 'Ich möchte hiermit höflichst darauf hinweisen, dass ich vielleicht eventuell nicht ganz zufrieden bin.',
        whyWrong: 'Zu viel Abmilderung schwächt die Botschaft und klingt unnatürlich.',
        correctForm: 'Ich möchte darauf hinweisen, dass ich mit der Bearbeitung nicht zufrieden bin.'
      },
      {
        mistake: 'In jedem Satz derselbe Konnektor und dieselbe Passiv-Struktur.',
        whyWrong: 'Wiederholung macht anspruchsvolles Schreiben mechanisch.',
        correctForm: 'Wechsle bewusst zwischen aktiven, passiven, nominalen und verbalen Strukturen.'
      }
    ],
    examples: [
      { german: 'Die Formulierung ist korrekt, wirkt in diesem Kontext jedoch unnötig schwerfällig.', english: 'Richtig, aber im Kontext unnötig schwer.' },
      { german: 'Statt weitere Nominalisierungen einzubauen, sollte der zentrale Gedanke klarer herausgestellt werden.', english: 'Weniger Nominalstil, mehr Klarheit für den Hauptgedanken.' },
      { german: 'Im Bewerbungsschreiben klingt eine präzise, aber nicht überladene Sprache überzeugender.', english: 'In der Bewerbung überzeugt genaue, nicht überladene Sprache.' },
      { german: 'Für eine Beschwerde ist ein sachlicher Ton wirkungsvoller als ein emotionaler Vorwurf.', english: 'Bei einer Beschwerde wirkt Sachlichkeit stärker als ein Vorwurf.' },
      { german: 'In einer wissenschaftlichen Zusammenfassung sollte die Aussage vorsichtig, aber nicht vage formuliert werden.', english: 'Wissenschaftlich: vorsichtig, aber nicht vage.' },
      { german: 'Die Behörde teilte mit, der Antrag sei eingegangen; über die Entscheidung werde gesondert informiert.', english: 'Indirekte Rede mit Konjunktiv I (sei, werde).' },
      { german: 'Die Ursache liegt weniger in fehlender Motivation als in unklaren Zuständigkeiten.', english: '„weniger … als …“ gewichtet zwei Gründe.' },
      { german: 'Eine einfache aktive Form wäre hier verständlicher als ein weiteres Passiv.', english: 'Manchmal ist das Aktiv klarer als noch ein Passiv.' },
      { german: 'Die Aussage gewinnt an Schärfe, wenn das entscheidende Argument am Satzende steht.', english: 'Das wichtige Argument ans Satzende stellen.' },
      { german: 'C2-Stil bedeutet, Komplexität zu beherrschen, ohne den Leser zu belasten.', english: 'Komplexität beherrschen, ohne den Leser zu belasten.' }
    ],
    quickSummary: [
      'C2-Grammatik ist ein Werkzeug für Stil und Genauigkeit.',
      'Komplexität muss der Klarheit dienen.',
      'Das Register entscheidet, welche Struktur natürlich klingt.',
      'Ein starker Text entsteht oft durch Umformulieren und Überarbeiten.'
    ],
    relatedTopics: ['c2-register-control', 'c2-native-sentence-architecture', 'c2-reformulation-skills']
  }),
  createC2Topic({
    id: 'c2-native-sentence-architecture',
    category: 'Sentence Architecture',
    title: 'Muttersprachlicher Satzbau',
    shortDescription: 'Lange deutsche Sätze bauen, die lesbar, ausgewogen und überzeugend bleiben.',
    whyItMatters: 'Anspruchsvolles Deutsch erlaubt dichte Strukturen; muttersprachliche Schreiber steuern aber, wo der Leser dem Thema, dem Gegensatz und der neuen Information begegnet.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['c1-sentence-architecture', 'c1-advanced-subordinate-clauses'],
    tags: ['sentence architecture', 'information flow', 'academic', 'professional', 'style'],
    overview: 'Ein C2-Satz ist um den Informationsfluss geplant: Was ist schon bekannt, was braucht Betonung, und wo soll die schwerste Information stehen?',
    coreRule: 'Setze den Rahmen nach vorne, halte das Mittelfeld geordnet — und behalte das Ende für schwere oder neue Information.',
    detailedExplanation: [
      'Deutsche Sätze sind flexibel, aber Flexibilität ist keine Zufälligkeit. Die erste Position rahmt den Satz, und das Satzende trägt oft die wichtige neue Information.',
      'Das Mittelfeld darf keine Abstellkammer für jedes Detail werden. Pronomen, Bekanntes, Zeit, Grund und Art brauchen eine lesbare Reihenfolge.',
      'Das Nachfeld ist nützlich, wenn ein Nebensatz oder eine Infinitivgruppe das Mittelfeld zu schwer machen würde.',
      'C2-Texte variieren die Satzlänge. Lange analytische Sätze brauchen kürzere Folgesätze, um das Argument zu stabilisieren.',
      'Ein Satz wird muttersprachlich, wenn seine Grammatik den Leser führt, statt ihn zum Entschlüsseln zu zwingen.'
    ],
    structurePatterns: [
      'Vorfeld-Rahmen + konjugiertes Verb + geordnetes Mittelfeld + Fokus am Ende',
      'Bekanntes Thema vorne, neue oder gegensätzliche Information hinten',
      'Langer Nebensatz im Nachfeld, wenn das die Lesbarkeit verbessert',
      'Analytischer Satz + kurze Klärung',
      'Gegensatz im Vorfeld: Nicht die Kosten, sondern die Umsetzung bereitet Probleme.'
    ],
    memoryTips: [
      'Frag dich, was der Leser schon weiß, bevor du die Wortstellung wählst.',
      'Lege nur eine Hauptlast auf einen Satz.',
      'Ein kurzer Satz nach einem langen kann sehr anspruchsvoll klingen.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Behörde hat aufgrund der seit Monaten von mehreren Stellen kritisierten unklaren Regelung gestern den Antrag erneut zurückgestellt.',
        whyWrong: 'Das Mittelfeld ist überladen und verzögert den Hauptpunkt zu lange.',
        correctForm: 'Aufgrund der unklaren Regelung hat die Behörde den Antrag erneut zurückgestellt. Diese Regelung wird seit Monaten von mehreren Stellen kritisiert.'
      },
      {
        mistake: 'Heute die Universität hat die neuen Regeln vorgestellt.',
        whyWrong: 'Nach einem Element im Vorfeld muss das konjugierte Verb auf Position 2 stehen.',
        correctForm: 'Heute hat die Universität die neuen Regeln vorgestellt.'
      },
      {
        mistake: 'Jeder Satz beginnt mit ich/man/es.',
        whyWrong: 'Eintönige Anfänge schwächen Rhythmus und Zusammenhang.',
        correctForm: 'Variiere das Vorfeld mit Zeit, Grund, Gegensatz, Thema oder Bewertung.'
      }
    ],
    examples: [
      { german: 'Vor dem Hintergrund steigender Mieten gewinnt die Frage nach sozialverträglichen Lösungen an Bedeutung.', english: 'Ein Rahmen im Vorfeld: „Vor dem Hintergrund …“.' },
      { german: 'Nicht die technische Machbarkeit, sondern die rechtliche Absicherung stellt derzeit die größte Hürde dar.', english: 'Gegensatzfokus mit „nicht … sondern“.' },
      { german: 'Die Entscheidung wurde vertagt, weil mehrere Gutachten noch nicht vorlagen.', english: 'Hauptsatz + Grund im Nebensatz.' },
      { german: 'Es bleibt offen, ob die vorgeschlagenen Maßnahmen langfristig finanzierbar sind.', english: '„es“ + ausgeklammerter ob-Satz.' },
      { german: 'Besonders problematisch ist, dass die Verantwortung zwischen mehreren Stellen aufgeteilt ist.', english: 'Bewertung im Vorfeld + dass-Satz im Nachfeld.' },
      { german: 'Die Studie zeigt nicht nur einen kurzfristigen Effekt, sondern deutet auch auf strukturelle Veränderungen hin.', english: '„nicht nur … sondern auch …“.' },
      { german: 'Der Vorschlag überzeugt inhaltlich, bleibt aber in der praktischen Umsetzung unklar.', english: 'Lob und Einschränkung in einem Satz.' },
      { german: 'Zu berücksichtigen ist außerdem, dass viele Betroffene keinen Zugang zu digitaler Beratung haben.', english: '„Zu berücksichtigen ist …“ im Vorfeld.' },
      { german: 'Die Frage lässt sich nicht allein rechtlich beantworten; sie hat auch eine soziale Dimension.', english: 'Dichter Satz + kurze Klärung.' },
      { german: 'Je komplexer das Thema ist, desto wichtiger wird eine klare Satzführung.', english: '„je … desto …“ als Merksatz.' }
    ],
    quickSummary: [
      'Das Vorfeld rahmt den Gedanken.',
      'Das Mittelfeld soll lesbar bleiben.',
      'Das Ende trägt oft den stärksten Fokus.',
      'Lange Sätze brauchen Rhythmus und Entlastung.'
    ],
    relatedTopics: ['c2-word-order-emphasis', 'c2-connector-nuance', 'c2-exam-writing-patterns']
  }),
  createC2Topic({
    id: 'c2-word-order-emphasis',
    category: 'Word Order',
    title: 'Wortstellung zur Betonung',
    shortDescription: 'Markierte und unmarkierte Wortstellung nutzen, um den Fokus zu verschieben, ohne künstlich zu klingen.',
    whyItMatters: 'Auf C2 kann die Wortstellung fein verändern, was neutral, gegensätzlich, verteidigend, überraschend oder überzeugend klingt.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['c1-sentence-architecture'],
    tags: ['word order', 'emphasis', 'speaking', 'writing', 'style'],
    overview: 'Die deutsche Wortstellung lässt dich Gegensatz, Korrektur, Themenkontinuität oder neue Information hervorheben. C2-Kontrolle heißt, diese Freiheit sparsam und bewusst zu nutzen.',
    coreRule: 'Rück ein Element nur nach vorne, wenn es den Satz rahmt, gegenüberstellt oder verbindet; sonst behalte die neutrale Reihenfolge.',
    detailedExplanation: [
      'Die unmarkierte Wortstellung wirkt ruhig und neutral. Die markierte Wortstellung lässt den Leser oder Hörer einen Gegensatz oder Fokus bemerken.',
      'Ein vorangestelltes Objekt kann natürlich sein, wenn es an den vorherigen Satz anknüpft: Den Punkt halte ich für entscheidend.',
      'Partikeln und Adverbien können den Ton je nach Position verändern. Im Gespräch tragen doch, ja, eben, wohl und schon oft eine zwischenmenschliche Bedeutung.',
      'Die Endposition ist stark, weil dort oft schwere oder neue Information landet.',
      'Zu viel Vorfeldbesetzung klingt theatralisch; der C2-Stil betont dort, wo der Text es wirklich braucht.'
    ],
    structurePatterns: [
      'Neutral: Die Kommission hat den Vorschlag abgelehnt.',
      'Objektfokus: Den Vorschlag hat die Kommission abgelehnt.',
      'Gegensatz: Nicht den Inhalt, sondern die Umsetzung kritisieren wir.',
      'Bewertung zuerst: Problematisch ist vor allem die fehlende Transparenz.',
      'Fokus am Ende: Entscheidend ist die Frage der Finanzierung.'
    ],
    memoryTips: [
      'Die Vorfeldbesetzung ist ein Scheinwerfer; lass ihn nicht dauernd an.',
      'Nimm die markierte Reihenfolge, um eine mitgedachte Frage zu beantworten.',
      'Gibt es keinen Gegensatz, ist die neutrale Reihenfolge oft stärker.'
    ],
    commonMistakes: [
      {
        mistake: 'Den Antrag ich habe gestern eingereicht.',
        whyWrong: 'Nach der Vorfeldbesetzung bleibt das konjugierte Verb auf Position 2.',
        correctForm: 'Den Antrag habe ich gestern eingereicht.'
      },
      {
        mistake: 'Jedes Adverbial nach vorne stellen, weil es anspruchsvoll klingt.',
        whyWrong: 'Zu viel Vorfeldbesetzung erzeugt einen künstlichen Rhythmus.',
        correctForm: 'Nimm die Vorfeldbesetzung für Zusammenhang, Gegensatz oder Betonung.'
      },
      {
        mistake: 'Schwere neue Information zu früh setzen.',
        whyWrong: 'Der Leser verarbeitet komplexe neue Information besser am Satzende.',
        correctForm: 'Setze zuerst den Rahmen, dann die neue Information.'
      }
    ],
    examples: [
      { german: 'Diesen Einwand sollte man nicht vorschnell abtun.', english: 'Objekt im Vorfeld: „Diesen Einwand …“.' },
      { german: 'Gerade in Krisenzeiten zeigt sich, wie belastbar eine Institution wirklich ist.', english: '„Gerade …“ setzt den Fokus im Vorfeld.' },
      { german: 'Nicht die Digitalisierung an sich ist problematisch, sondern ihre ungleiche Verteilung.', english: 'Gegensatzfokus mit „nicht … sondern“.' },
      { german: 'Aus rechtlicher Sicht ist die Lage weniger eindeutig, als sie zunächst wirkt.', english: 'Perspektive im Vorfeld: „Aus rechtlicher Sicht …“.' },
      { german: 'Den entscheidenden Unterschied macht hier die Art der Umsetzung.', english: 'Objekt im Vorfeld für Betonung.' },
      { german: 'Nur unter bestimmten Voraussetzungen lässt sich diese Lösung übertragen.', english: '„Nur …“ schränkt gleich zu Beginn ein.' },
      { german: 'Besonders deutlich wird das Problem im Bereich der Pflege.', english: 'Bewertung im Vorfeld: „Besonders deutlich …“.' },
      { german: 'Was häufig übersehen wird, ist die soziale Dimension der Entscheidung.', english: 'Ein ganzer Nebensatz füllt das Vorfeld.' },
      { german: 'Genau daran scheitern viele gut gemeinte Reformen.', english: '„Genau daran …“ mit da-Form im Vorfeld.' },
      { german: 'In dieser Hinsicht überzeugt der Vorschlag nur teilweise.', english: 'Einschränkender Bezug im Vorfeld.' }
    ],
    quickSummary: [
      'Die markierte Wortstellung schafft einen Fokus.',
      'Position 1 rahmt den ganzen Satz.',
      'Die Endposition trägt oft die neue Information.',
      'Die Betonung muss der Kontext rechtfertigen.'
    ],
    relatedTopics: ['c2-native-sentence-architecture', 'c2-particles-tone', 'c2-argumentation-templates']
  }),
  createC2Topic({
    id: 'c2-native-like-precision',
    category: 'Precision',
    title: 'Muttersprachliche Genauigkeit im Deutschen',
    shortDescription: 'Vage Verben, pauschale Aussagen und wörtliche Übersetzungen durch genaue C2-Formulierungen ersetzen.',
    whyItMatters: 'C2-Texte leben von Genauigkeit: das richtige Verb, der richtige Grad an Sicherheit und die richtige Menge an Detail.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['c1-meaning-differences', 'c1-verb-noun-collocations'],
    tags: ['precision', 'vocabulary', 'style', 'academic', 'professional'],
    overview: 'Muttersprachliche Genauigkeit heißt, Verben und Strukturen zu wählen, die die genaue Beziehung treffen: Grund, Folge, Bewertung, Einschränkung, Beleg, Verantwortung oder Wahrscheinlichkeit.',
    coreRule: 'Ersetze vage Verben wie machen, tun, sagen, geben durch genaue Verben, die die Beziehung direkt benennen.',
    detailedExplanation: [
      'C2-Genauigkeit beginnt oft bei den Verben. darlegen, erläutern, feststellen, behaupten, einräumen, bewerten und einschätzen sind nicht austauschbar.',
      'Grund und Folge brauchen genaue Wörter: führen zu, beruhen auf, sich ergeben aus, beitragen zu, verhindern, vorbeugen.',
      'Anspruchsvolle Schreiber vermeiden pauschale Aussagen, wenn die Belege sie nicht stützen.',
      'Ein genaues Nomen kann helfen, aber ein genaues Verb hält den Satz oft klarer.',
      'Genauigkeit heißt auch, zu wissen, wann ein einfacheres Wort besser ist als ein formelles.'
    ],
    structurePatterns: [
      'Vage: Das macht Probleme.',
      'Genau: Das führt zu erheblichen Verzögerungen.',
      'Vage: Die Studie sagt etwas über Migration.',
      'Genau: Die Studie deutet auf einen Zusammenhang zwischen Mobilität und Arbeitsmarktintegration hin.',
      'Vorsichtig: Die Daten legen nahe, dass …'
    ],
    memoryTips: [
      'Frag dich: Welche genaue Beziehung meine ich?',
      'Nimm „sagen“ nur für Gesprochenes; für Aussagen: zeigen, nahelegen, behaupten, feststellen.',
      'Genauigkeit schlägt eine Vokabel-Schau.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Statistik sagt, dass die Politik schlecht ist.',
        whyWrong: 'Eine Statistik spricht und urteilt nicht; die Formulierung ist vage und emotional.',
        correctForm: 'Die Daten deuten darauf hin, dass die Maßnahme nur begrenzt wirksam ist.'
      },
      {
        mistake: 'Die Reform macht viele Effekte.',
        whyWrong: '„machen“ ist zu vage und passt nicht zu „Effekte“.',
        correctForm: 'Die Reform hat weitreichende Auswirkungen.'
      },
      {
        mistake: 'Für jede weitergegebene Aussage „behaupten“ benutzen.',
        whyWrong: '„behaupten“ kann Zweifel oder einen Vorwurf andeuten.',
        correctForm: 'Nimm je nach Haltung erklären, mitteilen, feststellen, darlegen oder angeben.'
      }
    ],
    examples: [
      { german: 'Die Ergebnisse legen nahe, dass finanzielle Unsicherheit die Wohnortwahl beeinflusst.', english: '„nahelegen“ statt „sagen“ — vorsichtig und genau.' },
      { german: 'Der Bericht stellt fest, dass die bisherigen Maßnahmen nicht ausreichen.', english: '„feststellen“ statt „sagen“.' },
      { german: 'Die Verzögerung beruht nicht auf technischem Versagen, sondern auf fehlender Abstimmung.', english: '„beruhen auf“ nennt den genauen Grund.' },
      { german: 'Diese Entwicklung dürfte langfristig erhebliche Folgen für den Arbeitsmarkt haben.', english: '„dürfte“ zeigt eine vorsichtige Wahrscheinlichkeit.' },
      { german: 'Der Vorschlag trägt nur teilweise zur Lösung des Problems bei.', english: '„beitragen zu“ statt „machen“.' },
      { german: 'Eine solche Formulierung würde die Verantwortung unnötig verschleiern.', english: 'Genaues Verb: „verschleiern“.' },
      { german: 'Die Maßnahme zielt darauf ab, Missbrauch vorzubeugen.', english: '„abzielen auf“ und „vorbeugen“ statt „machen“.' },
      { german: 'Die Autorin räumt ein, dass die Datenlage begrenzt ist.', english: '„einräumen“ zeigt ein Zugeständnis.' },
      { german: 'Aus den Zahlen lässt sich kein eindeutiger Trend ableiten.', english: '„ableiten“ statt „sehen“.' },
      { german: 'Die Kritik richtet sich weniger gegen das Ziel als gegen die konkrete Ausgestaltung.', english: '„weniger … als …“ gewichtet genau.' }
    ],
    quickSummary: [
      'Genaue Verben machen einen C2-Text schärfer.',
      'Belege brauchen vorsichtige Aussage-Sprache.',
      'Vermeide vage Muster mit machen/tun/sagen.',
      'Genaue Formulierung verringert Mehrdeutigkeit und Übertreibung.'
    ],
    relatedTopics: ['c2-meaning-differences', 'c2-idiomatic-collocations', 'c2-academic-german']
  })
];
