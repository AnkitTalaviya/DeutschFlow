import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart3: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-passive-advanced',
    category: 'Passive Voice',
    title: 'Passiv und Passiv-Ersatzformen auf hohem Niveau',
    shortDescription: 'Vorgangspassiv, Zustandspassiv, unpersönliches Passiv, Passiv mit Modalverb und Ersatzformen wie „sich lassen“ und „sein + zu“.',
    whyItMatters: 'C1-Texte nutzen das Passiv, um Vorgänge, Regeln und Ergebnisse in den Mittelpunkt zu stellen — gute Schreiber wissen aber auch, wann das Aktiv klarer ist.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-passive-advanced'],
    tags: ['passive', 'formal German', 'bureaucracy', 'legal German'],
    lesson: {
      overview: 'Das Passiv auf hohem Niveau ist ein ganzer Werkzeugkasten, keine einzige Form: Vorgangspassiv, Zustandspassiv, unpersönliches Passiv, Passiv mit Modalverb, Rezipientenpassiv und Ersatzformen für Möglichkeit oder Notwendigkeit.',
      coreRule: 'Nimm das Passiv, wenn der Vorgang oder das Ergebnis wichtiger ist als die handelnde Person; nimm eine Ersatzform, wenn du Möglichkeit, Pflicht, den Empfänger oder klare Verantwortung brauchst.',
      detailedExplanation: [
        'Das Vorgangspassiv nimmt werden + Partizip II und betont den Vorgang: Der Antrag wird geprüft.',
        'Das Zustandspassiv nimmt sein + Partizip II und betont den Zustand: Der Antrag ist genehmigt.',
        'Das unpersönliche Passiv nimmt „es“ oder gar kein echtes Subjekt: Es wird diskutiert; Hier wird nicht geraucht.',
        'Das Passiv mit Modalverb kann lange Verbgruppen am Ende bilden: Das hätte früher entschieden werden müssen.',
        'Ersatzformen: man, „sich lassen“, „sein + zu“ + Infinitiv und bekommen/erhalten + Partizip II.'
      ],
      structurePatterns: [
        'werden + Partizip II',
        'sein + Partizip II',
        'Es wird + Partizip II',
        'Modalverb + Partizip II + werden',
        'sein + zu + Infinitiv',
        'sich lassen + Infinitiv',
        'bekommen/erhalten + Partizip II'
      ],
      memoryTips: [
        '„werden“ = Vorgang; „sein“ = Zustand.',
        '„sich lassen“ heißt: kann gemacht werden.',
        '„sein + zu“ heißt im formellen Stil oft: muss/kann gemacht werden.'
      ],
      commonMistakes: [
        {
          mistake: 'Das Zustandspassiv für einen Vorgang benutzen.',
          whyWrong: '„sein“ + Partizip beschreibt einen Zustand, nicht den Weg dorthin.',
          correctForm: 'Der Antrag wird geprüft. (Vorgang) / Der Antrag ist geprüft. (Zustand)'
        },
        {
          mistake: 'Im Passiv Perfekt „geworden“ dazusetzen.',
          whyWrong: 'Das Vorgangspassiv Perfekt nimmt „worden“, nicht „geworden“.',
          correctForm: 'Der Antrag ist geprüft worden.'
        },
        {
          mistake: 'Das Passiv benutzen, um Verantwortung zu verstecken, obwohl die handelnde Person wichtig ist.',
          whyWrong: 'C1-Texte schätzen Klarheit und Verantwortung.',
          correctForm: 'Die Abteilung hat den Fehler korrigiert.'
        }
      ],
      examples: [
        { german: 'Der Antrag wird derzeit von der zuständigen Stelle geprüft.', english: 'Vorgangspassiv mit handelnder Person.', breakdown: 'werden + Partizip II + von.' },
        { german: 'Der Antrag ist bereits genehmigt.', english: 'Zustandspassiv.', breakdown: 'sein + Partizip II.' },
        { german: 'In der Sitzung wurde lange über die Finanzierung diskutiert.', english: 'Unpersönliches Passiv — der Fokus liegt auf der Diskussion.', breakdown: 'unpersönliches Passiv.' },
        { german: 'Es wird erwartet, dass alle Unterlagen vollständig eingereicht werden.', english: 'Unpersönliches Passiv plus dass-Satz.', breakdown: 'Es wird + dass-Satz.' },
        { german: 'Die Entscheidung hätte transparenter begründet werden müssen.', english: 'Konjunktiv II Vergangenheit mit Passiv und Modalverb.', breakdown: 'hätte … werden müssen.' },
        { german: 'Das Problem lässt sich ohne zusätzliche Daten kaum beurteilen.', english: '„sich lassen“ für die Möglichkeit.', breakdown: 'sich lassen (Möglichkeit).' },
        { german: 'Die Rechnung ist innerhalb von zwei Wochen zu bezahlen.', english: '„sein + zu“ + Infinitiv, formelle Pflicht.', breakdown: 'sein + zu + Infinitiv.' },
        { german: 'Die Teilnehmer bekamen die Unterlagen erst am Morgen ausgehändigt.', english: 'Rezipientenpassiv mit „bekommen“.', breakdown: 'bekommen + Partizip II.' },
        { german: 'Hier wird nicht geparkt.', english: 'Unpersönliches Passiv im Stil einer Regel/eines Schilds.', breakdown: 'unpersönliches Passiv (Regel).' },
        { german: 'Durch die neue Regelung werden kleine Betriebe stärker belastet.', english: 'Passiv mit „durch“ als Ursache/Mittel.', breakdown: 'durch (Ursache).' }
      ],
      comparisons: [
        { concept: 'Vorgangspassiv oder Zustandspassiv?', explanation: 'Das Vorgangspassiv zeigt die Handlung/den Vorgang; das Zustandspassiv den Zustand als Ergebnis.' },
        { concept: 'Passiv oder „man“?', explanation: 'Das Passiv klingt formeller und vorgangsbezogen; „man“ klingt allgemeiner und oft gesprochener.' },
        { concept: '„sich lassen“ oder „sein + zu“?', explanation: '„sich lassen“ drückt oft eine Möglichkeit aus; „sein + zu“ im formellen Stil oft eine Pflicht oder Möglichkeit.' }
      ],
      quickSummary: [
        'werden-Passiv = Vorgang; sein-Passiv = Zustand.',
        'Das unpersönliche Passiv ist in Regeln und Berichten häufig.',
        'Passiv-Modal-Gruppen brauchen eine sorgfältige Endstellung.',
        'Nimm Ersatzformen für Möglichkeit, Pflicht oder Klarheit.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Passiv beschreibt einen Zustand: werden-Passiv oder sein-Passiv?', answer: 'das sein-Passiv', explanation: 'Das Zustandspassiv nimmt „sein“.' },
        { question: 'Was bedeutet „Das lässt sich lösen“?', answer: 'Das kann man lösen.', explanation: '„sich lassen“ drückt eine passivartige Möglichkeit aus.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Antrag ist geprüft ___. (Vorgangspassiv Perfekt)', answer: 'worden', explanation: '„worden“, nicht „geworden“.' },
        { sentence: 'Die Rechnung ist bis Freitag zu ___.', answer: 'bezahlen', explanation: '„sein + zu“ + Infinitiv drückt eine formelle Pflicht aus.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz beschreibt einen Zustand?', options: ['Die Tür wird geschlossen.', 'Die Tür ist geschlossen.', 'Die Tür wurde geschlossen.'], correctIndex: 1, explanation: '„ist geschlossen“ ist Zustandspassiv.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Man hätte die Entscheidung transparenter begründen müssen. (im Passiv)', correctAnswer: 'Die Entscheidung hätte transparenter begründet werden müssen.', explanation: 'Konjunktiv II + Passiv + Modalverb.' }
      ]
    },
    reviewCards: [
      { front: 'Vorgangspassiv Perfekt', back: 'ist geprüft worden' },
      { front: 'Formelle Pflicht', back: 'Die Rechnung ist zu bezahlen.' }
    ],
    relatedTopics: ['c1-formal-written-german', 'c1-nominal-style']
  }),
  createC1Topic({
    id: 'c1-nominal-style',
    category: 'Nominalization',
    title: 'Nominalstil und Satzverdichtung',
    shortDescription: 'Nebensätze in Nomengruppen umwandeln — und den formellen Text trotzdem lesbar halten.',
    whyItMatters: 'Formelles und wissenschaftliches C1-Deutsch nutzt den Nominalstil stark — in Berichten, Bewerbungen, Rechtstexten und Aufsätzen.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-nominalization', 'b2-prepositions-advanced'],
    tags: ['nominalization', 'formal German', 'academic writing', 'genitive'],
    lesson: {
      overview: 'Der Nominalstil verdichtet Handlungen und Gründe zu Nomen: „weil er krank war“ → „wegen seiner Krankheit“; „nachdem man geprüft hatte“ → „nach der Prüfung“.',
      coreRule: 'Nimm die Nominalisierung, um formelle Texte kompakt zu machen — aber vermeide Ketten, die die handelnde Person verstecken oder den Satz schwer verständlich machen.',
      detailedExplanation: [
        'Verben werden zu Nomen durch Endungen wie -ung, -tion, -keit, -heit oder durch „das“ + Infinitiv.',
        'Adjektive können zu Nomen werden: das Wesentliche, die Verantwortlichen, etwas Entscheidendes.',
        'Präpositionen wie aufgrund, infolge, angesichts, im Rahmen, unter Berücksichtigung leiten oft nominalisierte Information ein.',
        'Genitivketten sind häufig, aber riskant: die Durchführung der Prüfung der Unterlagen. Zu viele Genitive verringern die Klarheit.',
        'C1-Texte sollten Nominalstil und Verbalstil je nach Publikum und Zweck im Gleichgewicht halten.'
      ],
      structurePatterns: [
        'weil + Satz → aufgrund/wegen + Nomengruppe',
        'nachdem + Satz → nach + nominalisiertem Nomen',
        'wenn + Satz → bei/im Falle + Nomengruppe',
        'unter Berücksichtigung + Genitiv',
        'die Durchführung/Prüfung/Umsetzung + Genitiv'
      ],
      memoryTips: [
        'Der Nominalstil ist ein Werkzeug zum Verdichten, kein Versteck.',
        'Bei mehr als zwei Genitiven hintereinander: neu formulieren.',
        'Frag dich, ob die handelnde Person noch klar ist.'
      ],
      commonMistakes: [
        {
          mistake: 'Lange Nomenketten ohne Verben bilden.',
          whyWrong: 'Der Text wird dicht und schwer zu verstehen.',
          correctForm: 'Nimm eine Nominalgruppe, dann ein klares Verb.'
        },
        {
          mistake: 'Nach der Nominalisierung das Genus vergessen.',
          whyWrong: 'Nominalisierte Formen brauchen Artikel und Endungen.',
          correctForm: 'die Entscheidung, die Durchführung, das Lernen, etwas Wichtiges'
        },
        {
          mistake: 'Den Nominalstil im Gespräch benutzen.',
          whyWrong: 'Er klingt steif oder amtlich.',
          correctForm: 'Beim Sprechen Nebensätze: weil ich krank war.'
        }
      ],
      examples: [
        { german: 'Aufgrund seiner Erkrankung konnte er an der Prüfung nicht teilnehmen.', english: '„weil er krank war“ verdichtet zu „aufgrund“ + Nomen.', breakdown: 'Nebensatz → aufgrund + Nomen.' },
        { german: 'Nach Abschluss der Untersuchung werden die Ergebnisse veröffentlicht.', english: '„nachdem die Untersuchung abgeschlossen ist“ → „nach Abschluss“.', breakdown: 'nachdem → nach + Nomen.' },
        { german: 'Die Umsetzung der Maßnahme erfordert eine enge Abstimmung mit den Beteiligten.', english: 'Eine formelle Nomengruppe mit Genitiv.', breakdown: 'Nomen + Genitiv.' },
        { german: 'Unter Berücksichtigung der aktuellen Daten erscheint die Prognose realistisch.', english: 'Eine formelle nominale Präpositionalstruktur.', breakdown: 'unter Berücksichtigung + Genitiv.' },
        { german: 'Die wiederholte Verschiebung des Termins führte zu erheblicher Kritik.', english: 'Ein nominalisiertes Ereignis als Subjekt.', breakdown: 'Nominalisierung als Subjekt.' },
        { german: 'Das regelmäßige Überprüfen der Angaben verhindert spätere Fehler.', english: '„das“ + Infinitiv als Nomen.', breakdown: 'das + Infinitiv.' },
        { german: 'Die Verantwortlichen wurden über die Änderung informiert.', english: 'Ein nominalisiertes Adjektiv als Personengruppe.', breakdown: 'Adjektiv → Nomen.' },
        { german: 'Im Falle einer Ablehnung kann innerhalb eines Monats Widerspruch eingelegt werden.', english: 'Ein Bedingungssatz verdichtet zu „im Falle“.', breakdown: 'wenn → im Falle + Genitiv.' },
        { german: 'Die Klärung offener Fragen sollte vor Vertragsabschluss erfolgen.', english: 'Eine formelle Nomengruppe mit Zeitangabe.', breakdown: 'Nominalgruppe + Zeitangabe.' }
      ],
      comparisons: [
        { concept: 'Verbalstil oder Nominalstil?', explanation: 'Der Verbalstil ist klarer und direkter; der Nominalstil ist kompakt und formell.' },
        { concept: 'Formell oder amtlich?', explanation: 'Formelle Nominalisierung hilft der Genauigkeit; zu viel davon versteckt Personen und Handlungen.' }
      ],
      quickSummary: [
        'Die Nominalisierung verdichtet Nebensätze zu Nomengruppen.',
        'Sie ist im formellen und wissenschaftlichen Deutsch zentral.',
        'Zu viele Nomenketten verringern die Klarheit.',
        'Halte Nominalstil und Verbalstil im Gleichgewicht.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Mach aus „weil er krank war“ eine formelle Nomengruppe.', answer: 'wegen/aufgrund seiner Krankheit', explanation: 'Präposition + Nomengruppe.' },
        { question: 'Was ist die Gefahr bei zu viel Nominalstil?', answer: 'Der Text wird dicht und unklar.', explanation: 'Der C1-Stil schätzt die Lesbarkeit.' }
      ],
      fillInTheBlank: [
        { sentence: '___ der aktuellen Daten erscheint die Prognose realistisch. (Wenn man sie berücksichtigt)', answer: 'Unter Berücksichtigung', explanation: 'Eine formelle nominale Präpositionalstruktur.' },
        { sentence: 'Nach ___ der Untersuchung werden die Ergebnisse veröffentlicht.', answer: 'Abschluss', explanation: '„nach Abschluss“ verdichtet einen Temporalsatz.' }
      ],
      multipleChoice: [
        { question: 'Welcher formelle Satz ist am klarsten?', options: ['Die Durchführung der Umsetzung der Prüfung erfolgt.', 'Nach der Prüfung werden die Maßnahmen umgesetzt.', 'Maßnahmen Prüfung Durchführung Umsetzung.'], correctIndex: 1, explanation: 'Er nutzt den Nominalstil, hält aber das Verb klar.' }
      ],
      sentenceBuild: [
        { prompt: 'Formuliere formell: Wenn der Antrag abgelehnt wird, ist ein Widerspruch möglich. (mit „im Falle“)', correctAnswer: 'Im Falle einer Ablehnung ist ein Widerspruch möglich.', explanation: '„im Falle“ + Nomengruppe im Genitiv.' }
      ]
    },
    reviewCards: [
      { front: '„weil er krank war“ → formell', back: 'wegen/aufgrund seiner Krankheit' },
      { front: 'Gefahr des Nominalstils', back: 'Zu viele Nomenketten verstecken Handlung und Person.' }
    ],
    relatedTopics: ['c1-advanced-prepositions', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-participle-constructions',
    category: 'Participles',
    title: 'Partizipialkonstruktionen auf hohem Niveau',
    shortDescription: 'Erweiterte Partizipphrasen lesen und bilden, ohne das Deutsch unnatürlich schwer zu machen.',
    whyItMatters: 'C1-Texte verdichten Relativsätze oft mit Partizipien — besonders in wissenschaftlichen, juristischen und offiziellen Texten.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['b2-participle-constructions-formal'],
    tags: ['participles', 'relative clauses', 'formal German', 'adjectives'],
    lesson: {
      overview: 'Partizipialkonstruktionen erlauben viel Information vor dem Nomen: die von der Kommission vorgeschlagenen Änderungen.',
      coreRule: 'Nimm das Partizip I für eine aktive/laufende Bedeutung, das Partizip II für eine abgeschlossene/passive Bedeutung — und halte die ganze Phrase vor dem Nomen, mit Adjektivendungen.',
      detailedExplanation: [
        'Erweiterte Partizipphrasen können handelnde Personen, Zeitangaben, Adverbien und Präpositionalphrasen vor dem Partizip enthalten.',
        'Das Partizip I heißt oft: wer/was gerade etwas tut: die steigenden Kosten, die entscheidende Frage.',
        'Das Partizip II heißt oft: was gemacht wurde: die eingereichten Unterlagen, der abgelehnte Antrag.',
        '„zu“ + Partizip I drückt Notwendigkeit oder Möglichkeit aus: die zu klärenden Fragen.',
        'Zu viele Partizipphrasen klingen im Gespräch unnatürlich; Relativsätze sind oft klarer.'
      ],
      structurePatterns: [
        'Artikel + Ergänzungen + Partizip II + Endung + Nomen',
        'Artikel + Partizip I + Endung + Nomen',
        'Artikel + zu + Partizip I + Endung + Nomen',
        'Relativsatz → Partizipialattribut',
        'Partizipphrase vor dem Nomen, nicht dahinter'
      ],
      memoryTips: [
        'Das Partizip I wirkt aktiv; das Partizip II abgeschlossen/passiv.',
        'Die Phrase verhält sich wie ein langes Adjektiv.',
        'Ist die Phrase zu lang, nimm einen Relativsatz.'
      ],
      commonMistakes: [
        {
          mistake: 'Die Partizipphrase hinter das Nomen stellen.',
          whyWrong: 'Deutsche Partizipialattribute stehen normalerweise vor dem Nomen.',
          correctForm: 'die gestern eingereichten Unterlagen'
        },
        {
          mistake: 'Die Adjektivendung vergessen.',
          whyWrong: 'Partizipien vor dem Nomen werden wie Adjektive dekliniert.',
          correctForm: 'der von mir geschriebene Bericht'
        },
        {
          mistake: 'Partizipialkonstruktionen in jedem gesprochenen Satz benutzen.',
          whyWrong: 'Sie gehören meistens ins Geschriebene/Formelle; im Gespräch nimmt man oft Relativsätze.',
          correctForm: 'der Bericht, den ich gestern geschrieben habe'
        }
      ],
      examples: [
        { german: 'Die gestern bei der Behörde eingereichten Unterlagen sind vollständig.', english: 'Ein erweitertes Partizip-II-Attribut.', breakdown: 'Zeit + Ort + Partizip II.' },
        { german: 'Die von mehreren Expertinnen geäußerte Kritik wurde ernst genommen.', english: 'Eine handelnde Person vor dem Partizip II.', breakdown: 'von + Partizip II.' },
        { german: 'Die steigenden Energiekosten belasten besonders kleine Betriebe.', english: 'Das Partizip I mit aktiver/laufender Bedeutung.', breakdown: 'Partizip I (laufend).' },
        { german: 'Die zu klärenden Fragen sollten vor der Sitzung gesammelt werden.', english: '„zu“ + Partizip I für Notwendigkeit.', breakdown: 'zu + Partizip I.' },
        { german: 'Der im Vertrag festgelegte Zeitraum kann nicht ohne Weiteres verlängert werden.', english: 'Eine Präpositionalphrase im Partizipialattribut.', breakdown: 'im Vertrag + Partizip II.' },
        { german: 'Die seit Monaten diskutierte Reform soll im Herbst verabschiedet werden.', english: 'Eine Zeitangabe vor dem Partizip II.', breakdown: 'seit Monaten + Partizip II.' },
        { german: 'Ein gut strukturierter Vortrag erleichtert dem Publikum das Verständnis.', english: 'Ein kurzes, nützliches Partizipialadjektiv.', breakdown: 'kurzes Attribut.' },
        { german: 'Die alle Beteiligten betreffenden Änderungen treten sofort in Kraft.', english: 'Ein Partizip I mit Objekt vor dem Nomen.', breakdown: 'Partizip I + Objekt.' },
        { german: 'Die bereits gezahlten Beiträge werden automatisch verrechnet.', english: 'Das Partizip II als abgeschlossenes Ergebnis.', breakdown: 'Partizip II (Ergebnis).' }
      ],
      comparisons: [
        { concept: 'Partizipphrase oder Relativsatz?', explanation: 'Partizipphrasen sind kompakt und geschrieben; Relativsätze sind im Gespräch oft klarer und natürlicher.' },
        { concept: 'Partizip I oder Partizip II?', explanation: 'Das Partizip I ist aktiv/laufend; das Partizip II abgeschlossen/passiv/ergebnishaft.' }
      ],
      quickSummary: [
        'Erweiterte Partizipphrasen verdichten Relativsätze.',
        'Sie stehen vor dem Nomen und bekommen Adjektivendungen.',
        'Das Partizip I ist aktiv; das Partizip II abgeschlossen/passiv.',
        'Nimm sie, wenn sie die Genauigkeit erhöhen — nicht, wenn sie die Bedeutung verdunkeln.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „die zu klärenden Fragen“?', answer: 'die Fragen, die geklärt werden müssen', explanation: '„zu“ + Partizip I drückt eine Notwendigkeit aus.' },
        { question: 'Wo steht die Partizipphrase?', answer: 'Vor dem Nomen.', explanation: 'Sie verhält sich wie eine Adjektivphrase.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die gestern eingereicht___ Unterlagen sind vollständig.', answer: 'en', explanation: 'Plural nach „die“ → -en.' },
        { sentence: 'Der von mir geschrieben___ Bericht liegt vor.', answer: 'e', explanation: 'Maskulin Nominativ nach „der“ → -e.' }
      ],
      multipleChoice: [
        { question: 'Welcher Ausdruck ist richtig?', options: ['die Unterlagen gestern eingereichten', 'die gestern eingereichten Unterlagen', 'die eingereicht gestern Unterlagen'], correctIndex: 1, explanation: 'Ergänzungen und Partizip stehen vor dem Nomen.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Fragen, die geklärt werden müssen, sind wichtig. (als Partizipphrase)', correctAnswer: 'Die zu klärenden Fragen sind wichtig.', explanation: '„zu“ + Partizip I + Adjektivendung vor dem Nomen.' }
      ]
    },
    reviewCards: [
      { front: 'Bedeutung des Partizip I', back: 'aktiv/laufend: steigende Kosten' },
      { front: '„zu“ + Partizip I', back: 'Notwendigkeit: die zu klärenden Fragen' }
    ],
    relatedTopics: ['c1-advanced-relative-clauses', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-formal-written-german',
    category: 'Formal German',
    title: 'Formelles geschriebenes Deutsch',
    shortDescription: 'Formelle E-Mails, Beschwerden, Bewerbungen, Berichte, Zusammenfassungen und Argumente mit C1-Grammatik schreiben.',
    whyItMatters: 'C1-Deutsch wird oft über formelles Schreiben geprüft und benutzt: Aufsätze, Bewerbungen, Beschwerden, Berichte und offizielle Korrespondenz.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-formal-german', 'c1-advanced-connectors-cohesion'],
    tags: ['formal writing', 'reports', 'complaints', 'academic German', 'applications'],
    lesson: {
      overview: 'Formelles geschriebenes Deutsch verbindet höfliche Rahmung, genaue Konnektoren, Passiv- und Nominalstil, eine klare Absatzlogik und eine angemessene Kritik.',
      coreRule: 'Nenne den Zweck klar, ordne die Argumente mit Konnektoren, mildere Forderungen mit dem Konjunktiv II ab — und halte dichte formelle Strukturen lesbar.',
      detailedExplanation: [
        'Formelle E-Mails brauchen einen klaren Bezug: Bezug nehmend auf …, hinsichtlich …, in Bezug auf Ihre Nachricht …',
        'Beschwerden sollten Fakten, Auswirkung, Bitte und Frist trennen — ohne emotionale Übertreibung.',
        'Berichte und Zusammenfassungen nutzen Quellen-Ausdrücke, Passiv, Nominalisierung und vorsichtige Aussagen.',
        'Der Argumentation helfen einerseits/andererseits, zwar/jedoch, folglich, demgegenüber und zusammenfassend.',
        'Der C1-Stil vermeidet zu direkte Formulierungen. Er kann bestimmt sein und trotzdem höflich bleiben.'
      ],
      structurePatterns: [
        'Bezug nehmend auf … möchte ich …',
        'Ich wäre Ihnen dankbar, wenn Sie … könnten.',
        'Hiermit lege ich Widerspruch gegen … ein.',
        'Zusammenfassend lässt sich festhalten, dass …',
        'Aus den vorliegenden Daten geht hervor, dass …',
        'Es ist zu beachten, dass …'
      ],
      memoryTips: [
        'Formelles Schreiben braucht Struktur: Bezug, Fakten, Bitte, Schluss.',
        'Bestimmt heißt nicht unhöflich.',
        'Nimm Passiv- und Nominalstil, wenn sie den Text sachlicher machen.'
      ],
      commonMistakes: [
        {
          mistake: 'Eine formelle Beschwerde mit emotionalen Vorwürfen beginnen.',
          whyWrong: 'Deutsche formelle Beschwerden sind stärker, wenn sie sachlich und gegliedert sind.',
          correctForm: 'Leider wurde die vereinbarte Leistung bislang nicht erbracht.'
        },
        {
          mistake: 'In offiziellen Briefen einen lockeren Schluss benutzen.',
          whyWrong: 'Ein falsches Register schwächt den Text.',
          correctForm: 'Mit freundlichen Grüßen'
        },
        {
          mistake: 'Direkte Bitten zu wörtlich aus der eigenen Sprache übernehmen.',
          whyWrong: 'Der formelle deutsche Stil nutzt oft indirekte, konditionale Formulierungen.',
          correctForm: 'Ich wäre Ihnen dankbar, wenn Sie mir zeitnah antworten könnten.'
        }
      ],
      examples: [
        { german: 'Bezug nehmend auf Ihr Schreiben vom 12. Mai bitte ich um eine kurze Rückmeldung.', english: 'Ein formeller Bezugs-Anfang.', breakdown: 'Bezug nehmend auf …' },
        { german: 'Leider wurde die vereinbarte Leistung bislang nicht vollständig erbracht.', english: 'Eine sachliche Beschwerde mit Passiv.', breakdown: 'Passiv (sachlich).' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir den Eingang der Unterlagen schriftlich bestätigen könnten.', english: 'Eine höfliche formelle Bitte.', breakdown: 'wäre dankbar + könnten.' },
        { german: 'Hiermit lege ich Widerspruch gegen den Bescheid vom 12. Mai ein.', english: 'Eine offizielle Formel.', breakdown: 'Widerspruch einlegen.' },
        { german: 'Aus den vorliegenden Daten geht hervor, dass die Nachfrage deutlich gestiegen ist.', english: 'Eine Bericht-/Statistik-Formel.', breakdown: 'aus … geht hervor, dass …' },
        { german: 'Die Grafik veranschaulicht, wie sich die Kosten im Laufe des Jahres entwickelt haben.', english: 'Daten beschreiben.', breakdown: 'veranschaulichen, wie …' },
        { german: 'Einerseits spricht die Flexibilität für das Modell, andererseits bleiben die langfristigen Kosten unklar.', english: 'Ein ausgewogenes Argument.', breakdown: 'einerseits … andererseits.' },
        { german: 'Zusammenfassend lässt sich festhalten, dass weitere Maßnahmen erforderlich sind.', english: 'Eine formelle Schlussformel.', breakdown: 'zusammenfassend + dass-Satz.' },
        { german: 'Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.', english: 'Ein formeller Schlusssatz.', breakdown: 'zur Verfügung stehen.' }
      ],
      comparisons: [
        { concept: 'Beschwerde oder Vorwurf?', explanation: 'Eine Beschwerde nennt Fakten, Folgen und die gewünschte Handlung; ein Vorwurf klingt persönlich und weniger professionell.' },
        { concept: 'Wissenschaftliche Zusammenfassung oder Meinung?', explanation: 'Eine Zusammenfassung ordnet zu und verdichtet; eine Meinung bewertet und argumentiert.' }
      ],
      quickSummary: [
        'Formelles Schreiben braucht klare Struktur und ein klares Register.',
        'Der Konjunktiv II macht Bitten höflich, aber bestimmt.',
        'Passiv und Nominalisierung schaffen Sachlichkeit, wenn man sie sorgfältig nutzt.',
        'C1-Argumentation hält Beleg, Gegensatz und Schluss im Gleichgewicht.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Aus welchen vier Teilen besteht eine formelle Beschwerde?', answer: 'Bezug, Fakten/Problem, Bitte, Schluss.', explanation: 'Diese Struktur hält den Ton professionell.' },
        { question: 'Mit welchem Satz bittest du höflich um eine schriftliche Bestätigung?', answer: 'Ich wäre Ihnen dankbar, wenn Sie … schriftlich bestätigen könnten.', explanation: 'Der Konjunktiv II mildert die Bitte ab.' }
      ],
      fillInTheBlank: [
        { sentence: 'Hiermit lege ich Widerspruch ___ den Bescheid ein.', answer: 'gegen', explanation: '„Widerspruch gegen“ + Akkusativ.' },
        { sentence: 'Zusammenfassend lässt sich ___, dass weitere Maßnahmen nötig sind.', answer: 'festhalten', explanation: 'Eine feste formelle Schlussformel.' }
      ],
      multipleChoice: [
        { question: 'Welcher Beschwerde-Satz ist am formellsten?', options: ['Ihr habt alles falsch gemacht.', 'Leider wurde die vereinbarte Leistung bislang nicht vollständig erbracht.', 'Das ist total schlecht.'], correctIndex: 1, explanation: 'Er ist sachlich, passiv und formell.' }
      ],
      sentenceBuild: [
        { prompt: 'Schreib: Bitte bestätigen Sie den Eingang. (höflich, mit Konjunktiv II)', correctAnswer: 'Ich wäre Ihnen dankbar, wenn Sie den Eingang bestätigen könnten.', explanation: 'Eine höfliche Bitte im Konjunktiv II.' }
      ]
    },
    reviewCards: [
      { front: 'Formeller Widerspruch', back: 'Hiermit lege ich Widerspruch gegen … ein.' },
      { front: 'Formeller Schluss', back: 'Zusammenfassend lässt sich festhalten, dass …' }
    ],
    relatedTopics: ['c1-nominal-style', 'c1-register-style-control', 'c1-advanced-connectors-cohesion']
  })
];
