import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart5: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-particles-tone',
    category: 'Particles',
    title: 'Partikeln und Ton im gesprochenen Deutsch',
    shortDescription: '„ja“, „doch“, „eben“, „halt“, „wohl“, „schon“, „denn“ und „mal“ als Werkzeuge für den Ton verstehen.',
    whyItMatters: 'Partikeln sind klein, aber mächtig: Sie können Deutsch wärmer, ungeduldig, selbstverständlich, skeptisch, weich oder locker klingen lassen.',
    difficulty: 'hard',
    estimatedMinutes: 39,
    prerequisites: ['c2-register-control'],
    tags: ['particles', 'speaking', 'tone', 'register', 'idiomaticity'],
    overview: 'Deutsche Partikeln lassen sich selten direkt übersetzen. Sie prägen die zwischenmenschliche Bedeutung und passen meist nicht in formelles, wissenschaftliches Schreiben.',
    coreRule: 'Nutze Partikeln, um den Ton in gesprochenen oder informellen Zusammenhängen zu steuern, aber vermeide sie im formellen Schreiben, außer du zitierst Gesprochenes.',
    detailedExplanation: [
      '„ja“ kann gemeinsames Wissen signalisieren: „Das ist ja klar.“',
      '„doch“ kann korrigieren oder ermutigen: „Komm doch mit.“',
      '„eben“ und „halt“ können etwas als unvermeidlich darstellen, manchmal resigniert.',
      '„wohl“ kann eine Vermutung ausdrücken; „schon“ kann je nach Zusammenhang mildern oder beruhigen.',
      'C2-Gebrauch heißt, den Ton zu erkennen, ohne Partikeln zu übertreiben.'
    ],
    structurePatterns: [
      'Das ist ja das Problem.',
      'Kommen Sie doch kurz vorbei.',
      'Das lässt sich eben nicht vermeiden.',
      'Er wird wohl später kommen.',
      'Das wird schon funktionieren.'
    ],
    memoryTips: [
      'Partikeln sind Ton, nicht Information.',
      'Ersetze Partikeln im formellen Schreiben durch eine ausdrückliche Haltung.',
      'Eine Partikel kann natürlich sein; fünf können theatralisch klingen.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Maßnahme ist ja eben halt problematisch. (formeller Aufsatz)',
        whyWrong: 'Das Stapeln von Partikeln ist informell und ungenau.',
        correctForm: 'Die Maßnahme ist aus mehreren Gründen problematisch.'
      },
      {
        mistake: '„doch“ als einfache Übersetzung von „aber“ benutzen.',
        whyWrong: '„doch“ ist oft eine Partikel oder Korrektur, nicht nur ein Konnektor.',
        correctForm: 'Nimm „aber/jedoch“ für den Gegensatz und „doch“ für Korrektur oder Ton.'
      },
      {
        mistake: 'Partikeln beim Hören überhören.',
        whyWrong: 'Du kannst Haltung, Ärger, Beruhigung oder gemeinsames Wissen verpassen.',
        correctForm: 'Höre auf die Ton-Funktion, nicht auf ein einzelnes Wort.'
      }
    ],
    examples: [
      { german: 'Das ist ja genau der Punkt.', english: '„ja“ = gemeinsames Wissen.' },
      { german: 'Kommen Sie doch morgen noch einmal vorbei.', english: '„doch“ = freundliche Einladung.' },
      { german: 'Das kann man eben nicht so einfach vergleichen.', english: '„eben“ = unvermeidlich.' },
      { german: 'Er wird wohl noch im Termin sein.', english: '„wohl“ = Vermutung.' },
      { german: 'Das wird schon klappen.', english: '„schon“ = beruhigend.' },
      { german: 'Was meinen Sie denn mit dieser Formulierung?', english: '„denn“ = echtes Interesse.' },
      { german: 'Schicken Sie mir die Unterlagen mal kurz per E-Mail.', english: '„mal“ = lockere Bitte.' },
      { german: 'Das ist halt die Schwierigkeit bei solchen Verfahren.', english: '„halt“ = resigniert.' },
      { german: 'Der Unterschied ist doch erheblich.', english: '„doch“ = betonter Widerspruch.' },
      { german: 'In einem Gutachten würde man diese Partikel normalerweise vermeiden.', english: 'Partikeln passen nicht ins Gutachten.' }
    ],
    quickSummary: [
      'Partikeln prägen Ton und Beziehung.',
      'Sie sind meist gesprochen oder informell.',
      'Formelles Schreiben nutzt stattdessen eine ausdrückliche Haltung.',
      'C2-Lernende sollten sie verstehen, bevor sie sie viel benutzen.'
    ],
    relatedTopics: ['c2-register-control', 'c2-idioms-figurative-language', 'c2-meaning-differences']
  }),
  createC2Topic({
    id: 'c2-idioms-figurative-language',
    category: 'Idioms',
    title: 'Redewendungen und Bildsprache sicher einsetzen',
    shortDescription: 'Anspruchsvolle Redewendungen verstehen, sie neutral umschreiben und Register-Fehler vermeiden.',
    whyItMatters: 'Redewendungen können Deutsch natürlich klingen lassen, aber in Aufsätzen und im Berufstext auch zu locker oder ungenau wirken.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['c2-register-control', 'c2-idiomatic-collocations'],
    tags: ['idioms', 'figurative language', 'speaking', 'style', 'register'],
    overview: 'C2-Kontrolle über Redewendungen heißt, Bildsprache zu verstehen und zu entscheiden, ob man sie nutzt, mildert oder umschreibt.',
    coreRule: 'Nutze Redewendungen, wenn sie zum Register passen; im formellen Schreiben schreibe sie in genaues, neutrales Deutsch um.',
    detailedExplanation: [
      'Viele Redewendungen sind in Gespräch und Journalismus üblich, aber für wissenschaftliche Aufsätze zu informell.',
      'Eine sichere C2-Fähigkeit ist die neutrale Umschreibung: „den Nagel auf den Kopf treffen“ → „den Kern des Problems genau benennen“.',
      'Bildsprache kann eine Haltung schnell zusammenfassen, kann aber die Genauigkeit verringern.',
      'Manche Redewendungen passen ins journalistische Kommentar, aber nicht in amtliche Briefe.',
      'C2-Lernende sollten wenige, genau genutzte Redewendungen vielen ungefähr genutzten vorziehen.'
    ],
    structurePatterns: [
      'Bildhaft: Das trifft den Nagel auf den Kopf.',
      'Neutral: Das benennt den Kern des Problems sehr genau.',
      'Bildhaft: Das geht nach hinten los.',
      'Formell: Die Maßnahme erzielt den gegenteiligen Effekt.',
      'Journalistisch: Der Vorschlag stößt auf breite Kritik.'
    ],
    memoryTips: [
      'Frage, ob die Redewendung ins Gespräch, in den Journalismus oder ins formelle Schreiben gehört.',
      'Bist du im Prüfungsaufsatz unsicher, schreibe neutral um.',
      'Übersetze fremdsprachige Redewendungen nicht wörtlich.'
    ],
    commonMistakes: [
      {
        mistake: 'Das ist nicht meine Tasse Tee.',
        whyWrong: 'Das ist eine wörtlich übertragene fremde Redewendung und kein idiomatisches Deutsch.',
        correctForm: 'Das ist nicht mein Fall.'
      },
      {
        mistake: 'Eine lockere Redewendung in einer formellen Beschwerde benutzen.',
        whyWrong: 'Sie kann die Ernsthaftigkeit und Genauigkeit verringern.',
        correctForm: 'Nutze eine neutrale Formulierung wie „Die Leistung entspricht nicht den vereinbarten Bedingungen“.'
      },
      {
        mistake: 'Redewendungen übertreiben, um muttersprachlich zu klingen.',
        whyWrong: 'Zu viele Redewendungen klingen gezwungen und lenken vom Argument ab.',
        correctForm: 'Nutze Redewendungen sparsam und register-bewusst.'
      }
    ],
    examples: [
      { german: 'Diese Kritik trifft den Kern des Problems.', english: 'Neutrale Fassung einer Redewendung.' },
      { german: 'Der Vorschlag könnte nach hinten losgehen.', english: '„nach hinten losgehen“ = fehlschlagen.' },
      { german: 'Die Debatte gerät zunehmend aus dem Ruder.', english: '„aus dem Ruder geraten“.' },
      { german: 'Das Thema wurde lange unter den Teppich gekehrt.', english: '„unter den Teppich kehren“.' },
      { german: 'In einem Gutachten wäre die neutrale Formulierung vorzuziehen.', english: 'Register-Hinweis.' },
      { german: 'Der Plan steht auf wackeligen Beinen.', english: 'Bildhaft: unsicher.' },
      { german: 'Formell: Die Tragfähigkeit des Plans ist fraglich.', english: 'Neutrale Fassung desselben Gedankens.' },
      { german: 'Die Reform stößt bei Verbänden auf breite Kritik.', english: 'Journalistisch, register-sicher.' },
      { german: 'Die Entscheidung hat eine Lawine von Beschwerden ausgelöst.', english: 'Bildhaft: „eine Lawine auslösen“.' },
      { german: 'Neutraler wäre: Die Entscheidung führte zu zahlreichen Beschwerden.', english: 'Neutrale Umschreibung.' }
    ],
    quickSummary: [
      'Redewendungen sind register-empfindlich.',
      'Die neutrale Umschreibung ist eine C2-Fähigkeit.',
      'Vermeide wörtlich übertragene fremde Redewendungen.',
      'Nutze Bildsprache in formellen Zusammenhängen sparsam.'
    ],
    relatedTopics: ['c2-register-control', 'c2-reformulation-skills', 'c2-idiomatic-collocations']
  }),
  createC2Topic({
    id: 'c2-reformulation-skills',
    category: 'Reformulation',
    title: 'C2-Umformulierung',
    shortDescription: 'Sätze zwischen gesprochenem, neutralem, formellem, wissenschaftlichem, journalistischem und amtlichem Stil verschieben.',
    whyItMatters: 'Umformulierung ist der praktische Kern von C2: Prüfungen, Aufsätze, E-Mails und Überarbeitung verlangen, den Stil zu ändern, ohne die Bedeutung zu ändern.',
    difficulty: 'hard',
    estimatedMinutes: 50,
    prerequisites: ['c2-c1-c2-bridge', 'c2-nominalization-verbal-style', 'c2-register-control'],
    tags: ['reformulation', 'editing', 'register-shift', 'nominalization', 'verbalization'],
    overview: 'C2-Umformulierung umfasst Verdichtung, Ausweitung, Register-Wechsel, Nominalisierung, Verbalisierung, Passiv-Aktiv-Wechsel und die Verbesserung des Zusammenhalts.',
    coreRule: 'Bewahre die Bedeutung, während du Register, Dichte, Fokus oder argumentative Funktion änderst.',
    detailedExplanation: [
      'Verdichtung entfernt Wiederholung und macht aus Sätzen bei Bedarf Nominalphrasen.',
      'Ausweitung macht versteckte Logik ausdrücklich, für Klarheit oder Vermittlung.',
      'Der Register-Wechsel ändert Wortschatz, Grammatik und Höflichkeitsgrad zusammen.',
      'Die Nominalisierung erzeugt formelle Dichte; die Verbalisierung stellt Handlungen und Verantwortung wieder her.',
      'Eine gute Umformulierung verbessert die Passung, nicht nur die Wortwahl.'
    ],
    structurePatterns: [
      'Gesprochen → formell: Das klappt nicht. → Diese Lösung erscheint nicht tragfähig.',
      'Satz → Nominalphrase: weil die Kosten steigen → aufgrund steigender Kosten',
      'Passiv → Aktiv: Es wurde entschieden → Der Ausschuss entschied',
      'Formell → einfach: Eine Nachreichung ist erforderlich → Bitte reichen Sie die Unterlagen nach.',
      'Neutral → wissenschaftlich: Das zeigt → Dies deutet darauf hin'
    ],
    memoryTips: [
      'Ändere eine Dimension nach der anderen: Register, Dichte, Fokus oder Haltung.',
      'Prüfe, dass keine Bedeutung versehentlich hinzugefügt wurde.',
      'Lies den neuen Satz laut, um den Rhythmus zu prüfen.'
    ],
    commonMistakes: [
      {
        mistake: 'Nur Wörter durch längere Synonyme ersetzen.',
        whyWrong: 'Umformulierung ändert auch Struktur, Fokus und Register.',
        correctForm: 'Passe Grammatik und Informationsfluss an, nicht nur den Wortschatz.'
      },
      {
        mistake: 'Jeden Satz in den Nominalstil verwandeln.',
        whyWrong: 'Das kann Klarheit und Handlungsbezug verringern.',
        correctForm: 'Nutze den Nominalstil gezielt und verbalisiere, wenn die Handlung zählt.'
      },
      {
        mistake: 'Die Stärke der Aussage ändern.',
        whyWrong: 'Eine Umformulierung muss Gewissheit und Belegniveau bewahren, außer es wird anders verlangt.',
        correctForm: 'Halte vorsichtige Aussagen vorsichtig und starke Aussagen belegt.'
      }
    ],
    examples: [
      { german: 'Gesprochen: Das klappt so nicht.', english: 'Ausgangsfassung (locker).' },
      { german: 'Formell: Diese Vorgehensweise erscheint unter den gegebenen Umständen nicht tragfähig.', english: 'Formeller Register-Wechsel.' },
      { german: 'Einfach: Bitte schicken Sie die fehlenden Unterlagen bis Freitag.', english: 'Klare, einfache Bitte.' },
      { german: 'Amtlich: Die Nachreichung der fehlenden Unterlagen hat bis Freitag zu erfolgen.', english: 'Amtliche Fassung derselben Bitte.' },
      { german: 'Wissenschaftlich: Die Ergebnisse legen nahe, dass die Maßnahme nur begrenzt wirksam ist.', english: 'Vorsichtiger wissenschaftlicher Stil.' },
      { german: 'Journalistisch: Kritiker bezweifeln die Wirksamkeit der Maßnahme.', english: 'Verdichtete journalistische Fassung.' },
      { german: 'Nominal: Aufgrund der Verzögerung kam es zu zusätzlichen Kosten.', english: 'Nominalstil.' },
      { german: 'Verbal: Weil sich das Verfahren verzögerte, entstanden zusätzliche Kosten.', english: 'Verbalstil derselben Idee.' },
      { german: 'Aktiv: Die Verwaltung informierte die Betroffenen zu spät.', english: 'Aktiv, klarer Handlungsträger.' },
      { german: 'Passiv: Die Betroffenen wurden zu spät informiert.', english: 'Passiv, Fokus auf den Betroffenen.' }
    ],
    quickSummary: [
      'Umformulierung bewahrt die Bedeutung und ändert den Stil.',
      'C2-Sprecher wechseln das Register bewusst.',
      'Verdichtung und Ausweitung sind beide fortgeschrittene Fähigkeiten.',
      'Prüfe immer die Stärke der Aussage und die Verantwortung.'
    ],
    relatedTopics: ['c2-nominalization-verbal-style', 'c2-register-control', 'c2-error-correction-patterns']
  }),
  createC2Topic({
    id: 'c2-error-correction-patterns',
    category: 'Error Correction',
    title: 'C2-Fehlerkorrektur und stilistische Überarbeitung',
    shortDescription: 'Fehler finden, die bleiben, wenn die Grammatik technisch richtig ist: Register-Bruch, unklarer Bezug, schwacher Zusammenhalt und unnatürliche Kollokation.',
    whyItMatters: 'Fortgeschrittene Texte scheitern oft nicht an einfachen Fehlern, sondern an unnatürlicher Formulierung, versteckter Mehrdeutigkeit oder unpassendem Stil.',
    difficulty: 'hard',
    estimatedMinutes: 48,
    prerequisites: ['c2-reformulation-skills', 'c2-native-like-precision'],
    tags: ['error correction', 'editing', 'style', 'collocations', 'exam writing'],
    overview: 'C2-Überarbeitung prüft mehr als Grammatik: Register, Kollokation, Informationsfluss, Klarheit des Bezugs, Konnektor-Nuance und Satzrhythmus.',
    coreRule: 'Überarbeite in Schichten: zuerst die Bedeutung, dann die Struktur, dann das Register, zuletzt die Details.',
    detailedExplanation: [
      'Ein Satz kann grammatisch sein und trotzdem übersetzt, vage oder zu schwer klingen.',
      'Prüfe Kollokationen vor seltenem Wortschatz; ein falsches Verb-Nomen-Paar fällt stark auf.',
      'Bezugsketten müssen klar sein: „dieser“, „dabei“, „dadurch“, „damit“, „was“, „worauf“ brauchen alle einen sichtbaren Anker.',
      'Die Konnektor-Nuance soll zur Logik passen; nicht alle Gegensatz-Konnektoren sind austauschbar.',
      'Die letzte Überarbeitung soll Wiederholung verringern und die Satzanfänge variieren.'
    ],
    structurePatterns: [
      'Schicht 1: Sagt der Satz das Gemeinte?',
      'Schicht 2: Ist die Reihenfolge der Information lesbar?',
      'Schicht 3: Passt das Register zur Aufgabe?',
      'Schicht 4: Sind Kollokationen und Präpositionen natürlich?',
      'Schicht 5: Lässt sich ein Wort ohne Verlust streichen?'
    ],
    memoryTips: [
      'Korrektheit ist der Boden; Natürlichkeit ist das Ziel.',
      'Lies mit Blick auf den Aufwand des Lesers, nicht nur auf Grammatikregeln.',
      'Die beste Überarbeitung entfernt oft eine überflüssige Struktur.'
    ],
    commonMistakes: [
      {
        mistake: 'Der Satz ist grammatisch richtig, also muss er gut sein.',
        whyWrong: 'Die C2-Bewertung schätzt auch Zusammenhalt, Register und Idiomatik.',
        correctForm: 'Prüfe, ob der Satz in seinem Zusammenhang natürlich klingt.'
      },
      {
        mistake: 'Seltene Wörter statt klarer Wörter benutzen.',
        whyWrong: 'Seltener Wortschatz kann gezwungen klingen, wenn das Register ihn nicht verlangt.',
        correctForm: 'Ziehe eine genaue, natürliche Formulierung einer beeindruckenden vor.'
      },
      {
        mistake: 'Unklarer Pronomenbezug in langen Sätzen.',
        whyWrong: 'Der Leser weiß vielleicht nicht, worauf sich „dies“, „dadurch“ oder „damit“ bezieht.',
        correctForm: 'Wiederhole oder kläre das Nomen, wenn der Bezug mehrdeutig wird.'
      }
    ],
    examples: [
      { german: 'Schwach: Die Politik macht viele Probleme.', english: 'Vage: „machen“ + „Probleme“.' },
      { german: 'Besser: Die Maßnahme führt zu erheblichen Umsetzungsproblemen.', english: 'Genau: klare Kollokation.' },
      { german: 'Schwach: Dies ist schlecht für alle.', english: 'Vage: kein klarer Bezug.' },
      { german: 'Besser: Davon betroffen sind vor allem Haushalte mit geringem Einkommen.', english: 'Konkret: benennt die Betroffenen.' },
      { german: 'Schwach: Jedoch ist es auch gut, jedoch gibt es Risiken.', english: 'Konnektor-Wiederholung.' },
      { german: 'Besser: Zwar bietet die Lösung Vorteile, sie ist jedoch mit erheblichen Risiken verbunden.', english: 'Klare „zwar … jedoch“-Struktur.' },
      { german: 'Schwach: Ich schreibe Ihnen, weil ich mega unzufrieden bin.', english: 'Register-Bruch („mega“).' },
      { german: 'Besser: Ich wende mich an Sie, weil die vereinbarte Leistung nicht erbracht wurde.', english: 'Passendes formelles Register.' },
      { german: 'Schwach: Die Durchführung der Umsetzung der Veränderung ist wichtig.', english: 'Nomen-Stau.' },
      { german: 'Besser: Entscheidend ist, dass die Änderung konsequent umgesetzt wird.', english: 'Verbalstil, klarer.' }
    ],
    quickSummary: [
      'C2-Überarbeitung prüft Natürlichkeit und Register.',
      'Kläre die Bedeutung vor den Details.',
      'Kollokation und Klarheit des Bezugs zählen sehr.',
      'Entferne überflüssige Dichte.'
    ],
    relatedTopics: ['c2-reformulation-skills', 'c2-native-like-precision', 'c2-connector-nuance']
  })
];
