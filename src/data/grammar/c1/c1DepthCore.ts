import { GrammarDepthMap } from '../grammarDepth';

/**
 * C1 depth, part 1: Brücke, Satzarchitektur, Nebensätze, Konnektoren,
 * Konjunktiv I, Konjunktiv II, indirekter Stil, Passiv.
 *
 * Register per docs/german-only-plan.md §0a: the explanation prose is B2
 * German (target − 1), the example sentences stay at C1. `examples[].english`
 * is the short German gloss — the convention the c1/ files already use.
 *
 * Rule 1 of the rubric: never explain a structure with itself. Konjunktiv I is
 * explained in the indicative, the Passiv in the Aktiv.
 */
export const c1DepthCore: GrammarDepthMap = {
  'c1-b2-c1-bridge': {
    detail: [
      'Auf C1 geht es nicht mehr darum, ob du eine Struktur bilden kannst. Es geht darum, ob du die passende wählst.',
      'Fast jeder Inhalt lässt sich auf mehrere Arten sagen. Die Wahl zeigt dein Niveau.',
      'Der Nominalstil verdichtet: Aus einem Nebensatz wird eine Präpositionalphrase.',
      'Aufgrund der kurzen Frist sagt dasselbe wie weil die Frist kurz ist — nur kompakter und formeller.',
      'Achtung: Verdichtung hat eine Grenze. Zu viele Nomen hintereinander machen den Text schwer lesbar.',
      'Gutes C1-Deutsch mischt beide Stile. Es nutzt Verdichtung dort, wo sie Klarheit bringt.',
    ],
    patterns: [
      'Verbalstil: weil die Frist kurz ist → Nominalstil: aufgrund der kurzen Frist',
      'Nebensatz → Präpositionalphrase → Partizipialattribut (steigende Dichte)',
    ],
    tips: [
      'Frag bei jedem Satz: Wer liest das, und wie formell muss es sein?',
      'Wenn du beim Vorlesen stolperst, ist der Satz zu dicht gebaut.',
    ],
    mistakes: [
      {
        mistake: 'Jeden Nebensatz in eine Nominalphrase umwandeln.',
        whyWrong: 'Der Text wird dadurch nicht besser, sondern nur schwerer verständlich.',
        correctForm: 'Da die Frist kurz war, konnten wir nicht alle Angebote prüfen.',
      },
      {
        mistake: 'Formelle Wendungen in einer persönlichen Nachricht benutzen.',
        whyWrong: 'Register bedeutet Anpassung an die Situation, nicht möglichst hohe Sprache.',
        correctForm: 'Ich melde mich, sobald ich mehr weiß.',
      },
    ],
    examples: [
      { german: 'Angesichts der veränderten Rechtslage erscheint eine erneute Prüfung unumgänglich.', english: 'Nominalstil mit vorsichtiger Bewertung.', breakdown: 'angesichts + Genitiv; erscheinen statt sein.' },
      { german: 'Der Vorschlag ist zwar kostenintensiv, dürfte sich jedoch mittelfristig rechnen.', english: 'Einräumung plus vorsichtige Prognose.', breakdown: 'zwar … jedoch; dürfte als Vermutung.' },
      { german: 'Es wurde versäumt, die Beteiligten rechtzeitig zu informieren.', english: 'Unpersönliches Passiv vermeidet den Schuldigen.', breakdown: 'es wurde versäumt + zu-Infinitiv.' },
      { german: 'Nach Rücksprache mit der Fachabteilung teilen wir Ihnen Folgendes mit.', english: 'Formelhafte Einleitung im Behördendeutsch.', breakdown: 'nach + Dativ; Folgendes als Ankündigung.' },
    ],
    comparisons: [
      {
        concept: 'Dichte oder Klarheit?',
        explanation: 'Beides ist auf C1 möglich. Ein Fachtext verträgt viel Nominalstil, eine Kundenmail nicht. Wer immer maximal verdichtet, zeigt keine Kontrolle, sondern nur eine Vorliebe.',
      },
    ],
    summary: [
      'C1 heißt Auswahl, nicht Steigerung.',
      'Nominalstil verdichtet, aber nur bis zu einer Grenze.',
    ],
    checks: [
      { question: 'Was unterscheidet C1 vor allem von B2?', answer: 'Die bewusste Wahl zwischen mehreren richtigen Formen', explanation: 'Nicht die Zahl der Strukturen, sondern die Auswahl.' },
      { question: 'Was ist formeller: weil die Frist kurz ist oder aufgrund der kurzen Frist?', answer: 'aufgrund der kurzen Frist', explanation: 'Nominalstil wirkt formeller und kompakter.' },
    ],
    choices: [
      {
        question: 'Welche Formulierung ist am stärksten verdichtet?',
        options: ['Weil die Kosten gestiegen sind, wurde das Projekt gestoppt.', 'Aufgrund gestiegener Kosten wurde das Projekt gestoppt.', 'Die Kosten sind gestiegen. Deshalb wurde das Projekt gestoppt.'],
        correctIndex: 1,
        explanation: 'Der Nebensatz ist zu einer Präpositionalphrase geworden.',
      },
      {
        question: 'Wann ist der Verbalstil die bessere Wahl?',
        options: ['In einem Gesetzestext', 'In einer Mail an Kundinnen und Kunden', 'In einer Statistik'],
        correctIndex: 1,
        explanation: 'Verbalstil ist leichter verständlich und wirkt persönlicher.',
      },
      {
        question: 'Welcher Satz drückt eine vorsichtige Prognose aus?',
        options: ['Der Vorschlag rechnet sich.', 'Der Vorschlag dürfte sich rechnen.', 'Der Vorschlag hat sich gerechnet.'],
        correctIndex: 1,
        explanation: 'dürfte im Konjunktiv II bedeutet: wahrscheinlich, aber nicht sicher.',
      },
      {
        question: 'Was ist das Problem an zu vielen Nomen in Folge?',
        options: ['Es ist grammatisch falsch.', 'Der Text wird schwer lesbar.', 'Es ist zu informell.'],
        correctIndex: 1,
        explanation: 'Verdichtung kostet Verständlichkeit.',
      },
      {
        question: 'Welche Wendung gehört ins Behördendeutsch?',
        options: ['Ich sag dir dann Bescheid.', 'Wir teilen Ihnen Folgendes mit.', 'Melde dich mal.'],
        correctIndex: 1,
        explanation: 'Feste Formeln kennzeichnen das formelle Register.',
      },
      {
        question: 'Was zeigt sprachliche Kontrolle auf C1?',
        options: ['Möglichst lange Sätze', 'Die Anpassung an Leser und Zweck', 'Möglichst viele Fachwörter'],
        correctIndex: 1,
        explanation: 'Kontrolle heißt Auswahl, nicht Steigerung.',
      },
    ],
    blanks: [
      { sentence: '___ der kurzen Frist konnten wir nicht alle Angebote prüfen. (Nominalstil)', answer: 'Aufgrund', explanation: 'aufgrund + Genitiv ersetzt den weil-Satz.' },
      { sentence: 'Der Vorschlag ___ sich mittelfristig rechnen. (Vermutung)', answer: 'dürfte', explanation: 'dürfte drückt eine begründete Annahme aus.' },
      { sentence: '___ der veränderten Lage ist eine neue Prüfung nötig. (formell)', answer: 'Angesichts', explanation: 'angesichts + Genitiv, typisch für formelle Texte.' },
      { sentence: 'Es wurde ___, die Beteiligten zu informieren. (versäumen)', answer: 'versäumt', explanation: 'Unpersönliches Passiv nennt keine handelnde Person.' },
    ],
    builds: [
      { prompt: 'Verdichte: Weil die Kosten gestiegen sind, wurde das Projekt gestoppt.', correctAnswer: 'Aufgrund gestiegener Kosten wurde das Projekt gestoppt.', explanation: 'Nebensatz wird zur Präpositionalphrase.' },
      { prompt: 'Vorsichtig formulieren: Der Vorschlag rechnet sich.', correctAnswer: 'Der Vorschlag dürfte sich rechnen.', explanation: 'dürfte macht aus der Aussage eine Annahme.' },
    ],
    cards: [
      { front: 'Was ist der Kern von C1?', back: 'Die bewusste Wahl zwischen mehreren richtigen Formen.' },
      { front: 'Verbalstil → Nominalstil', back: 'weil die Frist kurz ist → aufgrund der kurzen Frist.' },
    ],
  },

  'c1-sentence-architecture': {
    detail: [
      'Ein deutscher Satz hat vier Bauplätze: Vorfeld, linke Klammer, Mittelfeld und rechte Klammer.',
      'Nach der rechten Klammer kommt das Nachfeld. Es ist optional und trägt Nachgestelltes.',
      'Das Vorfeld nimmt das Thema auf. Es verbindet den Satz mit dem, was vorher stand.',
      'Das Mittelfeld ordnet die Details: bekannt vor neu, Pronomen früh, unbestimmte Nomen spät.',
      'Ins Nachfeld schiebt man schwere Teile, damit das Mittelfeld nicht überladen wird.',
      'Typisch für das Nachfeld sind Vergleiche mit als und wie sowie lange Präpositionalphrasen.',
      'Diese bewusste Ausklammerung ist kein Fehler. Sie ist ein Mittel für gute Lesbarkeit.',
    ],
    patterns: [
      'Vorfeld | linke Klammer | Mittelfeld | rechte Klammer | Nachfeld',
      'Ausklammerung: Ich habe mehr bezahlt, als ursprünglich geplant war.',
      'Thema vorn, neue Information spät',
    ],
    tips: [
      'Wird das Mittelfeld zu lang, schieb den schwersten Teil hinter das Verbende.',
      'Prüfe beim Überarbeiten, ob das Vorfeld wirklich an den Satz davor anschließt.',
    ],
    mistakes: [
      {
        mistake: 'Alle Details ins Mittelfeld packen, egal wie lang es wird.',
        whyWrong: 'Der Leser wartet dann sehr lange auf das Verbende.',
        correctForm: 'Der Antrag wurde abgelehnt, obwohl alle Unterlagen vorlagen.',
      },
      {
        mistake: 'Das Vorfeld beliebig füllen, ohne an den Text davor zu denken.',
        whyWrong: 'Das Vorfeld steuert den roten Faden des Textes.',
        correctForm: 'Diese Regelung gilt allerdings nur für Neuverträge.',
      },
    ],
    examples: [
      { german: 'Deutlich kritischer äußerte sich der Verband zur geplanten Neuregelung.', english: 'Bewertung im Vorfeld, Subjekt nachgestellt.', breakdown: 'Vorfeld = Adverbphrase; Verb auf Position 2.' },
      { german: 'Wir haben deutlich mehr investiert, als ursprünglich vorgesehen war.', english: 'Vergleich im Nachfeld.', breakdown: 'als-Satz steht hinter dem Verbende.' },
      { german: 'Dem Vorschlag zugestimmt haben letztlich nur zwei Abteilungen.', english: 'Ganze Verbalphrase im Vorfeld, stark betont.', breakdown: 'Ungewöhnliche Stellung als Stilmittel.' },
      { german: 'Es hat sich in den vergangenen Monaten vieles verändert.', english: 'es füllt das Vorfeld, vieles kommt spät.', breakdown: 'Neue Information am Satzende.' },
    ],
    comparisons: [
      {
        concept: 'Mittelfeld oder Nachfeld?',
        explanation: 'Kurze Angaben bleiben im Mittelfeld. Lange Vergleiche und schwere Präpositionalphrasen wandern besser ins Nachfeld. Der Leser erreicht das Verb dann früher und versteht schneller.',
      },
    ],
    summary: [
      'Vier Bauplätze plus Nachfeld.',
      'Schweres nach hinten, Bekanntes nach vorn.',
    ],
    checks: [
      { question: 'Was steht im Nachfeld?', answer: 'Nachgestellte, meist schwere Teile wie Vergleiche', explanation: '…, als geplant war.' },
      { question: 'Welche Aufgabe hat das Vorfeld im Text?', answer: 'Es verbindet den Satz mit dem Vorherigen', explanation: 'Deshalb steht dort meist Bekanntes.' },
    ],
    choices: [
      {
        question: 'Welcher Satz nutzt das Nachfeld?',
        options: ['Ich habe mehr als geplant bezahlt.', 'Ich habe mehr bezahlt, als geplant war.', 'Mehr als geplant habe ich bezahlt.'],
        correctIndex: 1,
        explanation: 'Der als-Satz steht hinter dem Verbende.',
      },
      {
        question: 'Wohin gehört eine sehr lange Präpositionalphrase am besten?',
        options: ['Ins Mittelfeld', 'Ins Nachfeld', 'Zwischen Subjekt und Verb'],
        correctIndex: 1,
        explanation: 'So bleibt das Mittelfeld überschaubar.',
      },
      {
        question: 'Was steht typischerweise im Vorfeld?',
        options: ['Die neueste Information', 'Etwas Bekanntes aus dem Text davor', 'Immer das Subjekt'],
        correctIndex: 1,
        explanation: 'Das Vorfeld schafft den Anschluss.',
      },
      {
        question: 'Welche Reihenfolge gilt im Mittelfeld?',
        options: ['Neu vor bekannt', 'Bekannt vor neu', 'Nur alphabetisch'],
        correctIndex: 1,
        explanation: 'Die neue Information trägt das Satzende.',
      },
      {
        question: 'Was bewirkt „Deutlich kritischer äußerte sich der Verband“?',
        options: ['Es ist ein Fehler.', 'Die Bewertung wird betont.', 'Der Satz wird zur Frage.'],
        correctIndex: 1,
        explanation: 'Was im Vorfeld steht, bekommt Gewicht.',
      },
      {
        question: 'Ist die Ausklammerung ein Fehler?',
        options: ['Ja, immer', 'Nein, sie ist ein Stilmittel', 'Nur im Passiv'],
        correctIndex: 1,
        explanation: 'Sie verbessert die Lesbarkeit langer Sätze.',
      },
    ],
    blanks: [
      { sentence: 'Wir haben mehr investiert, ___ ursprünglich geplant war. (Nachfeld)', answer: 'als', explanation: 'Der Vergleich steht hinter dem Verbende.' },
      { sentence: '___ hat sich in den letzten Monaten vieles verändert. (Platzhalter)', answer: 'Es', explanation: 'es besetzt das Vorfeld, vieles kommt spät.' },
      { sentence: 'Deutlich kritischer ___ sich der Verband. (äußern)', answer: 'äußerte', explanation: 'Das Vorfeld ist besetzt, also folgt das Verb.' },
      { sentence: 'Der Antrag wurde abgelehnt, ___ alle Unterlagen vorlagen. (konzessiv)', answer: 'obwohl', explanation: 'obwohl leitet den Nebensatz ein, Verb am Ende.' },
    ],
    builds: [
      { prompt: 'Schieb den Vergleich ins Nachfeld: Wir haben mehr als geplant investiert.', correctAnswer: 'Wir haben mehr investiert, als geplant war.', explanation: 'Der als-Satz steht hinter dem Verbende.' },
      { prompt: 'Betone die Bewertung: Der Verband äußerte sich deutlich kritischer.', correctAnswer: 'Deutlich kritischer äußerte sich der Verband.', explanation: 'Die Bewertung rückt ins Vorfeld.' },
    ],
    cards: [
      { front: 'Die Bauplätze des Satzes', back: 'Vorfeld | linke Klammer | Mittelfeld | rechte Klammer | Nachfeld.' },
      { front: 'Wozu dient das Nachfeld?', back: 'Für schwere Teile, damit das Mittelfeld lesbar bleibt.' },
    ],
  },

  'c1-advanced-subordinate-clauses': {
    detail: [
      'Auf C1 zählt vor allem das Register. Viele Konnektoren bedeuten dasselbe, klingen aber verschieden.',
      'sofern und falls nennen eine Bedingung. sofern ist formeller als wenn.',
      'es sei denn nennt die Ausnahme: Es gilt, außer in diesem einen Fall.',
      'zumal verstärkt einen Grund, der schon bekannt ist.',
      'wobei schränkt ein oder ergänzt einen Nebengedanken.',
      'insofern als leitet eine genaue Einschränkung ein und ist typisch für Fachtexte.',
      'ungeachtet dessen und trotz allem drücken einen Gegensatz im gehobenen Register aus.',
      'Achtung: Die Wortstellung bleibt immer gleich. Nur das Register wechselt.',
    ],
    patterns: [
      'Bedingung: wenn (neutral) · falls (offen) · sofern (formell)',
      'Ausnahme: …, es sei denn, …',
      'Einschränkung: wobei · insofern als',
      'Verstärkter Grund: zumal',
    ],
    tips: [
      'Lern jeden neuen Konnektor mit seinem Register, nicht nur mit seiner Bedeutung.',
      'Im Zweifel ist der einfache Konnektor besser als der falsche formelle.',
    ],
    mistakes: [
      {
        mistake: 'Ich komme, es sei denn ich bin krank.',
        whyWrong: 'Vor es sei denn steht ein Komma, und der Satz braucht eine klare Grenze.',
        correctForm: 'Ich komme, es sei denn, ich bin krank.',
      },
      {
        mistake: 'Zumal er hat wenig Zeit, verschieben wir den Termin.',
        whyWrong: 'zumal leitet einen Nebensatz ein, das Verb muss ans Ende.',
        correctForm: 'Wir verschieben den Termin, zumal er wenig Zeit hat.',
      },
    ],
    examples: [
      { german: 'Sofern keine Einwände bestehen, gilt der Vorschlag als angenommen.', english: 'Formelle Bedingung.', breakdown: 'sofern + Verb am Ende.' },
      { german: 'Der Termin bleibt bestehen, es sei denn, es kommt etwas dazwischen.', english: 'Ausnahme nach der Regel.', breakdown: 'es sei denn + Hauptsatzstellung.' },
      { german: 'Die Regelung ist sinnvoll, zumal sie den Aufwand deutlich senkt.', english: 'zumal verstärkt den Grund.', breakdown: 'Verb am Ende des zumal-Satzes.' },
      { german: 'Das Verfahren ist schneller, wobei die Kosten etwas höher liegen.', english: 'wobei ergänzt einen Nebengedanken.', breakdown: 'Einschränkung ohne starken Gegensatz.' },
    ],
    comparisons: [
      {
        concept: 'wenn, falls oder sofern?',
        explanation: 'Alle drei nennen eine Bedingung. wenn ist neutral, falls betont die Unsicherheit, sofern klingt formell und juristisch. Die Grammatik ist gleich, die Wirkung nicht.',
      },
    ],
    summary: [
      'Gleiche Wortstellung, unterschiedliches Register.',
      'es sei denn nennt die Ausnahme, zumal verstärkt den Grund.',
    ],
    checks: [
      { question: 'Welcher Bedingungssatz klingt am formellsten?', answer: 'sofern', explanation: 'Typisch für Verträge und Behördentexte.' },
      { question: 'Was drückt „zumal“ aus?', answer: 'Einen zusätzlichen, verstärkenden Grund', explanation: 'Er stützt eine schon genannte Aussage.' },
    ],
    choices: [
      {
        question: 'Welcher Konnektor nennt eine Ausnahme?',
        options: ['zumal', 'es sei denn', 'wobei'],
        correctIndex: 1,
        explanation: 'Die Regel gilt, außer in diesem Fall.',
      },
      {
        question: 'Ergänze: ___ keine Einwände bestehen, gilt der Vorschlag.',
        options: ['Sofern', 'Zumal', 'Wobei'],
        correctIndex: 0,
        explanation: 'Formelle Bedingung.',
      },
      {
        question: 'Welcher Konnektor ergänzt einen Nebengedanken?',
        options: ['wobei', 'sofern', 'damit'],
        correctIndex: 0,
        explanation: 'wobei schränkt leicht ein.',
      },
      {
        question: 'Wo steht das Verb nach „zumal“?',
        options: ['Auf Position 2', 'Am Ende', 'Direkt danach'],
        correctIndex: 1,
        explanation: 'zumal leitet einen Nebensatz ein.',
      },
      {
        question: 'Welcher Satz ist am wenigsten formell?',
        options: ['Sofern es möglich ist, …', 'Falls es möglich ist, …', 'Wenn es geht, …'],
        correctIndex: 2,
        explanation: 'wenn es geht gehört in die gesprochene Sprache.',
      },
      {
        question: 'Was leitet „insofern als“ ein?',
        options: ['Eine genaue Einschränkung', 'Ein Ziel', 'Eine Zeitangabe'],
        correctIndex: 0,
        explanation: 'Typisch für Fach- und Argumentationstexte.',
      },
    ],
    blanks: [
      { sentence: '___ keine Einwände bestehen, gilt der Vorschlag als angenommen.', answer: 'Sofern', explanation: 'Formelle Bedingung mit Verb am Ende.' },
      { sentence: 'Der Termin bleibt, ___ ___ ___, es kommt etwas dazwischen. (Ausnahme)', answer: 'es sei denn', explanation: 'Die Ausnahme folgt nach dem Komma.' },
      { sentence: 'Die Regelung ist sinnvoll, ___ sie den Aufwand senkt. (verstärkter Grund)', answer: 'zumal', explanation: 'zumal stützt die Aussage zusätzlich.' },
      { sentence: 'Das Verfahren ist schneller, ___ die Kosten höher liegen. (Einschränkung)', answer: 'wobei', explanation: 'wobei ergänzt einen Nebengedanken.' },
    ],
    builds: [
      { prompt: 'Formelle Bedingung: Wenn niemand etwas dagegen hat, gilt der Vorschlag.', correctAnswer: 'Sofern keine Einwände bestehen, gilt der Vorschlag.', explanation: 'sofern hebt das Register.' },
      { prompt: 'Nenne die Ausnahme: Der Termin bleibt. Nur ein Zwischenfall ändert das.', correctAnswer: 'Der Termin bleibt, es sei denn, es kommt etwas dazwischen.', explanation: 'es sei denn nennt die einzige Ausnahme.' },
    ],
    cards: [
      { front: 'wenn, falls, sofern', back: 'Gleiche Bedingung, steigendes Register.' },
      { front: 'es sei denn', back: 'Nennt die eine Ausnahme von der Regel.' },
    ],
  },

  'c1-advanced-connectors-cohesion': {
    detail: [
      'Konnektoren sind auf C1 Wegweiser. Sie sagen dem Leser, wie der nächste Gedanke zum vorigen passt.',
      'vielmehr korrigiert: Nicht das, sondern eher jenes.',
      'zudem, ferner und überdies fügen hinzu. Sie unterscheiden sich nur im Register.',
      'hingegen und dagegen stellen gegenüber, ohne zu werten.',
      'gleichwohl und nichtsdestotrotz sind gehobene Formen von trotzdem.',
      'demzufolge, mithin und somit ziehen einen Schluss.',
      'diesbezüglich, hierbei und dabei greifen etwas Genanntes wieder auf und sparen eine Wiederholung.',
      'Achtung: Fast alle diese Wörter sind Adverbien. Nach ihnen folgt das Verb sofort.',
    ],
    patterns: [
      'Korrektur: nicht … , vielmehr …',
      'Hinzufügung: zudem · ferner · überdies',
      'Gegensatz: hingegen · dagegen · gleichwohl',
      'Schluss: folglich · demzufolge · mithin · somit',
    ],
    tips: [
      'Wechsle die Konnektoren im Text. Dreimal deshalb hintereinander wirkt arm.',
      'Prüfe nach dem Schreiben, ob jeder Konnektor die Beziehung wirklich trifft.',
    ],
    mistakes: [
      {
        mistake: 'Vielmehr die Kosten sind gestiegen.',
        whyWrong: 'vielmehr ist ein Adverb, nach ihm folgt das konjugierte Verb.',
        correctForm: 'Vielmehr sind die Kosten gestiegen.',
      },
      {
        mistake: 'Nichtsdestotrotz er kam zu spät.',
        whyWrong: 'Auch hier steht das Verb direkt nach dem Adverb.',
        correctForm: 'Nichtsdestotrotz kam er zu spät.',
      },
    ],
    examples: [
      { german: 'Es handelt sich nicht um einen Einzelfall, vielmehr zeigt sich ein Muster.', english: 'vielmehr korrigiert die erste Aussage.', breakdown: 'Verb folgt direkt auf vielmehr.' },
      { german: 'Die Nachfrage ist stabil; die Kosten hingegen steigen deutlich.', english: 'hingegen stellt sachlich gegenüber.', breakdown: 'hingegen steht hier im Mittelfeld.' },
      { german: 'Die Frist wurde versäumt; demzufolge ist der Antrag hinfällig.', english: 'demzufolge zieht einen Schluss.', breakdown: 'Adverb im Vorfeld, Verb folgt.' },
      { german: 'Diesbezüglich liegen derzeit keine belastbaren Zahlen vor.', english: 'Verweis auf vorher Genanntes.', breakdown: 'Spart die Wiederholung des Themas.' },
    ],
    comparisons: [
      {
        concept: 'sondern oder vielmehr?',
        explanation: 'Beide korrigieren. sondern verbindet zwei Teile in einem Satz und braucht eine Verneinung davor. vielmehr steht als Adverb und kann einen neuen Satz eröffnen.',
      },
    ],
    summary: [
      'Konnektoren zeigen die Beziehung zwischen zwei Gedanken.',
      'Die meisten sind Adverbien: Das Verb folgt sofort.',
    ],
    checks: [
      { question: 'Welches Wort korrigiert eine vorherige Aussage?', answer: 'vielmehr', explanation: 'Nicht das, sondern eher jenes.' },
      { question: 'Was folgt am Satzanfang auf „Folglich“?', answer: 'Das konjugierte Verb', explanation: 'Folglich wurde der Antrag abgelehnt.' },
    ],
    choices: [
      {
        question: 'Welcher Satz ist richtig gebaut?',
        options: ['Vielmehr die Kosten sind gestiegen.', 'Vielmehr sind die Kosten gestiegen.', 'Die Kosten vielmehr sind gestiegen.'],
        correctIndex: 1,
        explanation: 'Nach dem Adverb im Vorfeld folgt das Verb.',
      },
      {
        question: 'Welches Wort zieht einen Schluss?',
        options: ['zudem', 'demzufolge', 'hingegen'],
        correctIndex: 1,
        explanation: 'demzufolge nennt die Folgerung.',
      },
      {
        question: 'Welches Wort ist die gehobene Form von „trotzdem“?',
        options: ['gleichwohl', 'zudem', 'diesbezüglich'],
        correctIndex: 0,
        explanation: 'gleichwohl drückt denselben Gegensatz aus.',
      },
      {
        question: 'Welches Wort greift ein genanntes Thema wieder auf?',
        options: ['ferner', 'diesbezüglich', 'vielmehr'],
        correctIndex: 1,
        explanation: 'Es spart die Wiederholung des Themas.',
      },
      {
        question: 'Welches Wort fügt nur hinzu?',
        options: ['hingegen', 'überdies', 'mithin'],
        correctIndex: 1,
        explanation: 'überdies ist eine formelle Hinzufügung.',
      },
      {
        question: 'Was ist der Unterschied zwischen sondern und vielmehr?',
        options: ['Keiner', 'sondern braucht eine Verneinung davor', 'vielmehr steht immer am Satzende'],
        correctIndex: 1,
        explanation: 'vielmehr kann dagegen einen neuen Satz eröffnen.',
      },
    ],
    blanks: [
      { sentence: 'Es ist kein Einzelfall; ___ zeigt sich ein Muster. (Korrektur)', answer: 'vielmehr', explanation: 'Adverb im Vorfeld, Verb folgt sofort.' },
      { sentence: 'Die Frist wurde versäumt; ___ ist der Antrag hinfällig. (Schluss)', answer: 'demzufolge', explanation: 'demzufolge zieht die Folgerung.' },
      { sentence: 'Die Nachfrage ist stabil; die Kosten ___ steigen. (Gegensatz)', answer: 'hingegen', explanation: 'hingegen stellt sachlich gegenüber.' },
      { sentence: '___ liegen uns keine Zahlen vor. (Verweis)', answer: 'Diesbezüglich', explanation: 'Greift das genannte Thema wieder auf.' },
    ],
    builds: [
      { prompt: 'Korrigiere: Es ist kein Einzelfall. Es zeigt sich ein Muster.', correctAnswer: 'Es ist kein Einzelfall; vielmehr zeigt sich ein Muster.', explanation: 'vielmehr als Adverb, Verb folgt sofort.' },
      { prompt: 'Zieh den Schluss: Die Frist wurde versäumt. Der Antrag ist hinfällig.', correctAnswer: 'Die Frist wurde versäumt; demzufolge ist der Antrag hinfällig.', explanation: 'demzufolge kennzeichnet die Folgerung.' },
    ],
    cards: [
      { front: 'vielmehr', back: 'Korrigiert die vorherige Aussage; Adverb, Verb folgt sofort.' },
      { front: 'Vier Schlusswörter', back: 'folglich · demzufolge · mithin · somit.' },
    ],
  },

  'c1-konjunktiv-i-advanced': {
    detail: [
      'Den Konjunktiv I bildet man vom Infinitivstamm plus e: er sage, er komme, er habe, er könne.',
      'sein ist unregelmäßig: ich sei, er sei, wir seien. In der 3. Person Singular fehlt das e.',
      'Für die Vergangenheit gibt es nur eine Form: habe oder sei plus Partizip II.',
      'Für die Zukunft nimmt man werde plus Infinitiv.',
      'Sieht der Konjunktiv I genauso aus wie der Indikativ, weicht man auf den Konjunktiv II aus.',
      'Das betrifft vor allem den Plural: sie kommen wird zu sie kämen.',
      'Aufforderungen gibt man mit solle oder möge wieder.',
      'Achtung: Der Konjunktiv I bewertet nicht. Er zeigt nur an, dass jemand anderes das gesagt hat.',
    ],
    patterns: [
      'Gegenwart: er sei · er habe · er komme · er könne',
      'Vergangenheit: er habe gesagt · er sei gekommen',
      'Zukunft: er werde prüfen',
      'Ersatz bei Gleichheit mit dem Indikativ: sie kämen',
    ],
    tips: [
      'Prüfe jede Form: Unterscheidet sie sich vom Indikativ? Wenn nicht, nimm den Konjunktiv II.',
      'Es gibt nur eine Vergangenheitsform. Das macht die indirekte Rede einfacher als gedacht.',
    ],
    mistakes: [
      {
        mistake: 'Sie sagten, sie kommen später.',
        whyWrong: 'kommen ist hier gleich dem Indikativ, die Wiedergabe wird unklar.',
        correctForm: 'Sie sagten, sie kämen später.',
      },
      {
        mistake: 'Er sagte, er hätte den Antrag gestellt gehabt.',
        whyWrong: 'Für die Vergangenheit reicht eine Form: habe plus Partizip II.',
        correctForm: 'Er sagte, er habe den Antrag gestellt.',
      },
    ],
    examples: [
      { german: 'Der Sprecher erklärte, die Prüfung sei bereits abgeschlossen.', english: 'Konjunktiv I in der Vergangenheit.', breakdown: 'sei + Partizip II.' },
      { german: 'Die Behörde teilte mit, sie werde den Fall erneut prüfen.', english: 'Zukunft in der indirekten Rede.', breakdown: 'werde + Infinitiv.' },
      { german: 'Die Anwohner erklärten, sie hätten von den Plänen nichts gewusst.', english: 'Ersatzform im Plural.', breakdown: 'hätten statt haben, sonst gleich dem Indikativ.' },
      { german: 'Der Arzt riet ihr, sie solle sich mehr schonen.', english: 'Aufforderung mit solle.', breakdown: 'solle gibt einen Rat wieder.' },
    ],
    comparisons: [
      {
        concept: 'Konjunktiv I oder Konjunktiv II?',
        explanation: 'Der Konjunktiv I ist die Grundform der indirekten Rede. Der Konjunktiv II springt nur dann ein, wenn der Konjunktiv I wie der Indikativ aussieht. Er drückt dann keine Distanz aus, sondern sorgt nur für Klarheit.',
      },
    ],
    summary: [
      'Konjunktiv I zeigt: Das hat jemand anderes gesagt.',
      'Bei Gleichheit mit dem Indikativ nimmt man den Konjunktiv II.',
    ],
    checks: [
      { question: 'Wie lautet der Konjunktiv I von sein in der 3. Person Singular?', answer: 'sei', explanation: 'Ohne e am Ende — die Form ist unregelmäßig.' },
      { question: 'Wie viele Vergangenheitsformen hat der Konjunktiv I?', answer: 'Nur eine', explanation: 'habe oder sei plus Partizip II.' },
    ],
    choices: [
      {
        question: 'Ergänze: Er erklärte, die Prüfung ___ abgeschlossen.',
        options: ['ist', 'sei', 'wäre'],
        correctIndex: 1,
        explanation: 'Konjunktiv I ist die Grundform der indirekten Rede.',
      },
      {
        question: 'Warum heißt es „sie kämen“ und nicht „sie kommen“?',
        options: ['Weil es höflicher ist', 'Weil der Konjunktiv I hier wie der Indikativ aussieht', 'Weil der Plural immer Konjunktiv II nimmt'],
        correctIndex: 1,
        explanation: 'Die Ersatzform sorgt für Eindeutigkeit.',
      },
      {
        question: 'Ergänze: Die Behörde teilte mit, sie ___ den Fall prüfen.',
        options: ['wird', 'werde', 'würde'],
        correctIndex: 1,
        explanation: 'werde + Infinitiv gibt die Zukunft wieder.',
      },
      {
        question: 'Welches Verb gibt eine Aufforderung wieder?',
        options: ['solle', 'sei', 'habe'],
        correctIndex: 0,
        explanation: 'Er sagte, ich solle warten.',
      },
      {
        question: 'Ergänze: Er sagte, er ___ den Antrag gestellt.',
        options: ['habe', 'hat', 'hätte gehabt'],
        correctIndex: 0,
        explanation: 'Eine Vergangenheitsform genügt: habe + Partizip II.',
      },
      {
        question: 'Was zeigt der Konjunktiv I an?',
        options: ['Dass der Sprecher zweifelt', 'Dass jemand anderes das gesagt hat', 'Dass die Aussage falsch ist'],
        correctIndex: 1,
        explanation: 'Er markiert die Quelle, er bewertet nicht.',
      },
    ],
    blanks: [
      { sentence: 'Der Sprecher erklärte, die Lage ___ stabil. (sein, Konjunktiv I)', answer: 'sei', explanation: '3. Person Singular ohne e.' },
      { sentence: 'Die Anwohner sagten, sie ___ nichts gewusst. (haben, Ersatzform)', answer: 'hätten', explanation: 'haben wäre gleich dem Indikativ, also Konjunktiv II.' },
      { sentence: 'Die Firma teilte mit, sie ___ die Beschwerde prüfen. (werden)', answer: 'werde', explanation: 'werde + Infinitiv für die Zukunft.' },
      { sentence: 'Der Arzt riet ihr, sie ___ sich schonen. (sollen)', answer: 'solle', explanation: 'solle gibt eine Aufforderung wieder.' },
    ],
    builds: [
      { prompt: 'Indirekt: „Die Prüfung ist abgeschlossen“, erklärte der Sprecher.', correctAnswer: 'Der Sprecher erklärte, die Prüfung sei abgeschlossen.', explanation: 'Konjunktiv I mit sei.' },
      { prompt: 'Indirekt mit Ersatzform: „Wir wussten nichts davon“, sagten die Anwohner.', correctAnswer: 'Die Anwohner sagten, sie hätten nichts davon gewusst.', explanation: 'hätten, weil haben gleich dem Indikativ wäre.' },
    ],
    cards: [
      { front: 'Konjunktiv I Vergangenheit', back: 'Nur eine Form: habe oder sei + Partizip II.' },
      { front: 'Wann weicht man auf Konjunktiv II aus?', back: 'Wenn der Konjunktiv I wie der Indikativ aussieht.' },
    ],
  },

  'c1-konjunktiv-ii-advanced': {
    detail: [
      'Auf C1 dient der Konjunktiv II vor allem der Vorsicht und der Distanz.',
      'dürfte drückt eine begründete Vermutung aus: Das dürfte reichen.',
      'könnte nennt eine Möglichkeit, müsste eine logische Folgerung.',
      'Der irreale Wunsch nutzt oft doch nur oder bloß: Wenn ich das doch nur gewusst hätte.',
      'Die irreale Folge steht mit zu … als dass: Es ist zu spät, als dass wir noch etwas ändern könnten.',
      'beinahe und fast plus Konjunktiv II zeigen, dass etwas nicht passiert ist.',
      'In der Wissenschaftssprache mildert der Konjunktiv II Behauptungen ab.',
      'Achtung: Die Vergangenheit hat nur eine Form. hätte oder wäre plus Partizip II.',
    ],
    patterns: [
      'Vermutung: dürfte · Möglichkeit: könnte · Folgerung: müsste',
      'Irrealer Wunsch: Wenn … doch nur … hätte!',
      'Irreale Folge: zu … , als dass … könnte',
      'Beinahe/fast + Konjunktiv II Vergangenheit',
    ],
    tips: [
      'Im akademischen Schreiben macht der Konjunktiv II aus einer Behauptung eine Einschätzung.',
      'Prüfe zuerst die Zeit: Geht es um jetzt oder um früher?',
    ],
    mistakes: [
      {
        mistake: 'Beinahe wäre ich zu spät gekommen wäre.',
        whyWrong: 'Die Form steht nur einmal: wäre plus Partizip II.',
        correctForm: 'Beinahe wäre ich zu spät gekommen.',
      },
      {
        mistake: 'Es ist zu spät, als dass wir noch etwas ändern können.',
        whyWrong: 'Nach als dass steht der Konjunktiv II.',
        correctForm: 'Es ist zu spät, als dass wir noch etwas ändern könnten.',
      },
    ],
    examples: [
      { german: 'Die vorliegenden Daten dürften für eine erste Einschätzung ausreichen.', english: 'Vorsichtige Vermutung im Fachtext.', breakdown: 'dürften mildert die Aussage ab.' },
      { german: 'Hätte man die Frist verlängert, wäre der Konflikt vermeidbar gewesen.', english: 'Irreale Vergangenheit ohne wenn.', breakdown: 'Verb im Vorfeld ersetzt wenn.' },
      { german: 'Der Aufwand ist zu hoch, als dass sich das Verfahren lohnen würde.', english: 'Irreale Folge.', breakdown: 'zu … als dass + Konjunktiv II.' },
      { german: 'Beinahe wäre der Antrag aus formalen Gründen abgelehnt worden.', english: 'Etwas ist fast passiert.', breakdown: 'wäre + Partizip II + worden.' },
    ],
    comparisons: [
      {
        concept: 'dürfte, könnte oder müsste?',
        explanation: 'dürfte nennt eine wahrscheinliche Annahme, könnte eine offene Möglichkeit, müsste eine logische Folgerung aus bekannten Fakten. Alle drei mildern eine Behauptung, aber unterschiedlich stark.',
      },
    ],
    summary: [
      'Konjunktiv II schafft Vorsicht und Distanz.',
      'Ein wenn-Satz kann durch das Verb im Vorfeld ersetzt werden.',
    ],
    checks: [
      { question: 'Was drückt „Das dürfte reichen“ aus?', answer: 'Eine begründete Vermutung', explanation: 'Wahrscheinlich, aber nicht sicher.' },
      { question: 'Wie ersetzt man „wenn“ im irrealen Satz?', answer: 'Das Verb rückt an den Satzanfang', explanation: 'Hätte man verlängert, wäre …' },
    ],
    choices: [
      {
        question: 'Welcher Satz nennt eine logische Folgerung?',
        options: ['Das könnte stimmen.', 'Das müsste stimmen.', 'Das dürfte stimmen.'],
        correctIndex: 1,
        explanation: 'müsste schließt aus bekannten Fakten.',
      },
      {
        question: 'Ergänze: Es ist zu spät, als dass wir noch etwas ändern ___.',
        options: ['können', 'könnten', 'konnten'],
        correctIndex: 1,
        explanation: 'Nach als dass steht der Konjunktiv II.',
      },
      {
        question: 'Welcher Satz ersetzt „wenn“ korrekt?',
        options: ['Wenn hätte man verlängert, wäre …', 'Hätte man verlängert, wäre …', 'Man hätte verlängert, wäre …'],
        correctIndex: 1,
        explanation: 'Das Verb übernimmt die Rolle von wenn.',
      },
      {
        question: 'Was bedeutet „Beinahe wäre er gestürzt“?',
        options: ['Er ist gestürzt.', 'Er ist nicht gestürzt.', 'Er stürzt gleich.'],
        correctIndex: 1,
        explanation: 'beinahe zeigt: Es ist fast passiert, aber nicht.',
      },
      {
        question: 'Welche Funktion hat der Konjunktiv II im Fachtext?',
        options: ['Er verstärkt die Behauptung.', 'Er mildert sie zu einer Einschätzung.', 'Er macht sie zur Frage.'],
        correctIndex: 1,
        explanation: 'Aus einer Aussage wird eine vorsichtige Bewertung.',
      },
      {
        question: 'Welcher Ausdruck gehört zum irrealen Wunsch?',
        options: ['doch nur', 'sowohl … als auch', 'es sei denn'],
        correctIndex: 0,
        explanation: 'Wenn ich das doch nur gewusst hätte!',
      },
    ],
    blanks: [
      { sentence: 'Die Daten ___ für eine erste Einschätzung ausreichen. (Vermutung)', answer: 'dürften', explanation: 'dürfte drückt eine begründete Annahme aus.' },
      { sentence: '___ man die Frist verlängert, wäre der Konflikt vermeidbar gewesen. (ohne wenn)', answer: 'Hätte', explanation: 'Das Verb ersetzt wenn am Satzanfang.' },
      { sentence: 'Der Aufwand ist zu hoch, als dass es sich lohnen ___. (werden)', answer: 'würde', explanation: 'Nach als dass steht der Konjunktiv II.' },
      { sentence: 'Beinahe ___ der Antrag abgelehnt worden. (sein)', answer: 'wäre', explanation: 'Etwas ist fast passiert, aber nicht eingetreten.' },
    ],
    builds: [
      { prompt: 'Ohne wenn: Wenn man die Frist verlängert hätte, wäre es besser gewesen.', correctAnswer: 'Hätte man die Frist verlängert, wäre es besser gewesen.', explanation: 'Das Verb rückt an den Satzanfang.' },
      { prompt: 'Vorsichtig im Fachtext: Die Daten reichen aus.', correctAnswer: 'Die Daten dürften ausreichen.', explanation: 'dürften macht daraus eine Einschätzung.' },
    ],
    cards: [
      { front: 'dürfte, könnte, müsste', back: 'Vermutung · Möglichkeit · logische Folgerung.' },
      { front: 'Irrealer Satz ohne wenn', back: 'Das Verb steht am Satzanfang: Hätte man …, wäre …' },
    ],
  },

  'c1-indirect-style-news-academic': {
    detail: [
      'Im indirekten Stil trennst du klar: Was ist deine Aussage, was gibt jemand anderes wieder?',
      'Das Redeverb trägt die Bewertung. behaupten klingt skeptisch, betonen zustimmend, einräumen zugestehend.',
      'zufolge, laut und nach Angaben von nennen die Quelle ohne ganzen Nebensatz.',
      'zufolge steht meist hinter dem Nomen: dem Bericht zufolge.',
      'sollen als Modalverb gibt eine fremde Behauptung wieder: Er soll krank sein.',
      'wollen als Modalverb gibt eine Selbstbehauptung wieder: Er will nichts gewusst haben.',
      'Diese beiden Formen sind sehr ökonomisch. Sie ersetzen einen ganzen Redesatz.',
      'Achtung: Beide markieren Distanz. Der Autor übernimmt die Aussage nicht.',
    ],
    patterns: [
      'Quelle ohne Nebensatz: laut dem Bericht · dem Bericht zufolge · nach Angaben der Behörde',
      'Fremdbehauptung: Er soll … sein',
      'Selbstbehauptung: Er will … gewusst haben',
    ],
    tips: [
      'Wechsle die Redeverben. Zehnmal sagen wirkt in einem Bericht sehr schwach.',
      'Willst du Distanz zeigen, ohne zu werten, nimm den Konjunktiv I.',
    ],
    mistakes: [
      {
        mistake: 'Laut des Berichts wurde die Frist verlängert.',
        whyWrong: 'laut steht meist mit dem Dativ.',
        correctForm: 'Laut dem Bericht wurde die Frist verlängert.',
      },
      {
        mistake: 'Er soll nichts gewusst haben — das stimmt sicher.',
        whyWrong: 'sollen markiert gerade, dass der Autor die Aussage nicht bestätigt.',
        correctForm: 'Er soll nichts gewusst haben; belegt ist das bislang nicht.',
      },
    ],
    examples: [
      { german: 'Dem Bericht zufolge sind mehrere Fristen nicht eingehalten worden.', english: 'Quelle ohne Nebensatz, Passiv Perfekt.', breakdown: 'zufolge steht hinter dem Nomen.' },
      { german: 'Der Konzern soll seit Jahren von den Mängeln gewusst haben.', english: 'Fremdbehauptung mit sollen.', breakdown: 'soll + Infinitiv Perfekt.' },
      { german: 'Die Angeklagte will die Unterlagen nie gesehen haben.', english: 'Selbstbehauptung mit wollen.', breakdown: 'will + Infinitiv Perfekt.' },
      { german: 'Die Ministerin räumte ein, es habe organisatorische Fehler gegeben.', english: 'einräumen plus Konjunktiv I.', breakdown: 'habe + Partizip II.' },
    ],
    comparisons: [
      {
        concept: 'sollen oder wollen?',
        explanation: 'Er soll krank sein heißt: Andere sagen das. Er will krank gewesen sein heißt: Er selbst sagt das. Beide Formen zeigen, dass der Autor die Aussage nur weitergibt.',
      },
    ],
    summary: [
      'Das Redeverb trägt die Haltung des Autors.',
      'sollen = fremde Behauptung, wollen = eigene Behauptung.',
    ],
    checks: [
      { question: 'Was bedeutet „Er soll das gewusst haben“?', answer: 'Andere behaupten das', explanation: 'Der Autor bestätigt es nicht.' },
      { question: 'Welchen Fall verlangt „laut“ meistens?', answer: 'Den Dativ', explanation: 'laut dem Bericht.' },
    ],
    choices: [
      {
        question: 'Welches Redeverb klingt am skeptischsten?',
        options: ['betonen', 'behaupten', 'erklären'],
        correctIndex: 1,
        explanation: 'behaupten deutet an, dass Zweifel bestehen.',
      },
      {
        question: 'Was bedeutet „Die Angeklagte will nichts gewusst haben“?',
        options: ['Sie möchte nichts wissen.', 'Sie selbst behauptet das.', 'Andere behaupten das.'],
        correctIndex: 1,
        explanation: 'wollen gibt die Selbstaussage wieder.',
      },
      {
        question: 'Wo steht „zufolge“ meistens?',
        options: ['Vor dem Nomen', 'Hinter dem Nomen', 'Am Satzende'],
        correctIndex: 1,
        explanation: 'dem Bericht zufolge.',
      },
      {
        question: 'Welches Verb passt zu einem Zugeständnis?',
        options: ['einräumen', 'bestreiten', 'fordern'],
        correctIndex: 0,
        explanation: 'einräumen heißt: etwas zugeben.',
      },
      {
        question: 'Welche Form nennt die Quelle ohne Nebensatz?',
        options: ['Er sagte, dass …', 'Nach Angaben der Behörde …', 'Weil die Behörde …'],
        correctIndex: 1,
        explanation: 'Eine Präpositionalphrase ersetzt den Redesatz.',
      },
      {
        question: 'Welches Verb bedeutet, dass jemand etwas zurückweist?',
        options: ['bestreiten', 'betonen', 'ergänzen'],
        correctIndex: 0,
        explanation: 'bestreiten heißt: als falsch bezeichnen.',
      },
    ],
    blanks: [
      { sentence: 'Dem Bericht ___ wurden mehrere Fristen versäumt.', answer: 'zufolge', explanation: 'zufolge steht hinter dem Nomen im Dativ.' },
      { sentence: 'Der Konzern ___ seit Jahren davon gewusst haben. (fremde Behauptung)', answer: 'soll', explanation: 'sollen gibt die Aussage anderer wieder.' },
      { sentence: 'Die Angeklagte ___ die Unterlagen nie gesehen haben. (Selbstaussage)', answer: 'will', explanation: 'wollen gibt die eigene Behauptung wieder.' },
      { sentence: 'Die Ministerin räumte ein, es ___ Fehler gegeben. (haben, Konjunktiv I)', answer: 'habe', explanation: 'habe + Partizip II in der indirekten Rede.' },
    ],
    builds: [
      { prompt: 'Fremde Behauptung: Andere sagen, der Konzern wusste davon.', correctAnswer: 'Der Konzern soll davon gewusst haben.', explanation: 'sollen + Infinitiv Perfekt.' },
      { prompt: 'Quelle nennen: Der Bericht sagt, die Frist wurde versäumt.', correctAnswer: 'Dem Bericht zufolge wurde die Frist versäumt.', explanation: 'zufolge ersetzt den Redesatz.' },
    ],
    cards: [
      { front: 'sollen vs wollen im Bericht', back: 'soll = andere behaupten · will = er selbst behauptet.' },
      { front: 'Quelle ohne Nebensatz', back: 'laut + Dativ · dem Bericht zufolge · nach Angaben von.' },
    ],
  },

  'c1-passive-advanced': {
    detail: [
      'Auf C1 geht es weniger um die Bildung des Passivs als um die Auswahl der passenden Form.',
      'Das unpersönliche Passiv nennt keinen Handelnden: In der Sitzung wurde lange diskutiert.',
      'Das Dativpassiv mit bekommen hebt den Empfänger hervor: Er bekommt das Gehalt überwiesen.',
      'sein plus zu plus Infinitiv drückt Pflicht oder Möglichkeit aus: Die Rechnung ist zu bezahlen.',
      'sich lassen plus Infinitiv ersetzt können plus Passiv: Das lässt sich klären.',
      'Adjektive auf -bar und -lich nennen eine Möglichkeit: machbar, lösbar, verständlich.',
      'Funktionsverbgefüge klingen sehr formell: zur Anwendung kommen, in Betracht gezogen werden.',
      'Achtung: Zu viel Passiv verwischt die Verantwortung. In Berichten ist das manchmal Absicht.',
    ],
    patterns: [
      'Unpersönlich: Es wurde diskutiert · In der Sitzung wurde diskutiert',
      'Dativpassiv: Er bekommt den Betrag erstattet',
      'sein + zu + Infinitiv · sich lassen + Infinitiv · Adjektiv auf -bar',
    ],
    tips: [
      'Frag dich, warum du das Passiv wählst. Ist der Handelnde unwichtig oder unbekannt?',
      'Ersatzformen klingen oft leichter als ein volles Passiv mit Modalverb.',
    ],
    mistakes: [
      {
        mistake: 'Es wurde geschlafen von den Kindern.',
        whyWrong: 'Das unpersönliche Passiv nennt normalerweise keinen Handelnden.',
        correctForm: 'Die Kinder haben geschlafen.',
      },
      {
        mistake: 'Die Rechnung ist zu bezahlen worden.',
        whyWrong: 'sein plus zu plus Infinitiv hat keine Perfektform mit worden.',
        correctForm: 'Die Rechnung war zu bezahlen.',
      },
    ],
    examples: [
      { german: 'In der Sitzung wurde über die Neuregelung kontrovers diskutiert.', english: 'Unpersönliches Passiv ohne Handelnden.', breakdown: 'Kein Subjekt, Fokus auf dem Vorgang.' },
      { german: 'Die Betroffenen bekommen die Mehrkosten vollständig erstattet.', english: 'Dativpassiv mit bekommen.', breakdown: 'Der Empfänger wird zum Subjekt.' },
      { german: 'Diese Vorgaben sind bis Quartalsende umzusetzen.', english: 'sein + zu + Infinitiv als Pflicht.', breakdown: '= müssen umgesetzt werden.' },
      { german: 'Der Einwand lässt sich mit den vorliegenden Daten nicht entkräften.', english: 'sich lassen als Ersatzform.', breakdown: '= kann nicht entkräftet werden.' },
    ],
    comparisons: [
      {
        concept: 'Warum überhaupt Passiv?',
        explanation: 'Das Passiv rückt den Vorgang in den Mittelpunkt. Der Handelnde ist unbekannt, unwichtig oder soll nicht genannt werden. Genau der letzte Fall macht das Passiv in Behördentexten so häufig.',
      },
    ],
    summary: [
      'Auf C1 wählst du zwischen Passiv und Ersatzform.',
      'sein + zu + Infinitiv und sich lassen sind die wichtigsten Alternativen.',
    ],
    checks: [
      { question: 'Was bedeutet „Die Vorgaben sind umzusetzen“?', answer: 'Sie müssen umgesetzt werden', explanation: 'sein + zu + Infinitiv drückt eine Pflicht aus.' },
      { question: 'Welche Form hebt den Empfänger hervor?', answer: 'Das Dativpassiv mit bekommen', explanation: 'Er bekommt den Betrag erstattet.' },
    ],
    choices: [
      {
        question: 'Welcher Satz ist ein Dativpassiv?',
        options: ['Ihm wurde das Geld überwiesen.', 'Er bekommt das Geld überwiesen.', 'Das Geld wurde überwiesen.'],
        correctIndex: 1,
        explanation: 'bekommen macht den Empfänger zum Subjekt.',
      },
      {
        question: 'Was bedeutet „Das lässt sich klären“?',
        options: ['Das muss geklärt werden.', 'Das kann geklärt werden.', 'Das wurde geklärt.'],
        correctIndex: 1,
        explanation: 'sich lassen ersetzt können + Passiv.',
      },
      {
        question: 'Welcher Satz ist unpersönliches Passiv?',
        options: ['Der Antrag wurde geprüft.', 'In der Sitzung wurde diskutiert.', 'Er wurde gefragt.'],
        correctIndex: 1,
        explanation: 'Es gibt kein Subjekt und keinen genannten Handelnden.',
      },
      {
        question: 'Welche Endung nennt eine Möglichkeit?',
        options: ['-bar', '-ung', '-heit'],
        correctIndex: 0,
        explanation: 'lösbar heißt: kann gelöst werden.',
      },
      {
        question: 'Warum nutzen Behörden oft das Passiv?',
        options: ['Es ist kürzer.', 'Der Handelnde muss nicht genannt werden.', 'Es ist grammatisch einfacher.'],
        correctIndex: 1,
        explanation: 'Das Passiv kann Verantwortung offenlassen.',
      },
      {
        question: 'Welcher Ausdruck ist ein Funktionsverbgefüge?',
        options: ['zur Anwendung kommen', 'angewendet werden', 'anwenden'],
        correctIndex: 0,
        explanation: 'Nomen plus Funktionsverb, typisch für Amtsdeutsch.',
      },
    ],
    blanks: [
      { sentence: 'In der Sitzung ___ lange über den Vorschlag diskutiert. (unpersönlich)', answer: 'wurde', explanation: 'Unpersönliches Passiv ohne Subjekt.' },
      { sentence: 'Die Betroffenen ___ die Mehrkosten erstattet. (Dativpassiv)', answer: 'bekommen', explanation: 'Der Empfänger wird zum Subjekt.' },
      { sentence: 'Diese Vorgaben sind bis Freitag ___. (umsetzen)', answer: 'umzusetzen', explanation: 'sein + zu + Infinitiv, zu steht im Verb.' },
      { sentence: 'Der Einwand ___ sich nicht entkräften. (Ersatzform)', answer: 'lässt', explanation: 'sich lassen ersetzt können + Passiv.' },
    ],
    builds: [
      { prompt: 'Ersatzform: Diese Vorgaben müssen bis Freitag umgesetzt werden.', correctAnswer: 'Diese Vorgaben sind bis Freitag umzusetzen.', explanation: 'sein + zu + Infinitiv drückt die Pflicht aus.' },
      { prompt: 'Dativpassiv: Man erstattet den Betroffenen die Mehrkosten.', correctAnswer: 'Die Betroffenen bekommen die Mehrkosten erstattet.', explanation: 'bekommen hebt den Empfänger hervor.' },
    ],
    cards: [
      { front: 'sein + zu + Infinitiv', back: 'Pflicht oder Möglichkeit: Die Rechnung ist zu bezahlen.' },
      { front: 'Dativpassiv', back: 'Er bekommt das Gehalt überwiesen — der Empfänger wird Subjekt.' },
    ],
  },
};
