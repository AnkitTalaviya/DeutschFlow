import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart1: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-b1-review-bridge',
    category: 'B1 Review',
    title: 'Die Brücke von B1 zu B2',
    shortDescription: 'Die B1-Strukturen auffrischen, die auf B2 anspruchsvoller und präziser werden.',
    whyItMatters: 'B2 ist keine völlig neue Grammatik. Es ist B1-Grammatik in längerer, formellerer und feiner abgestufter Kommunikation.',
    difficulty: 'medium',
    estimatedMinutes: 30,
    prerequisites: ['b1-relative-pronouns-overview', 'b1-passive-present-praeteritum', 'b1-konjunktiv-ii-polite'],
    tags: ['b1 review', 'bridge', 'b2 foundation'],
    lesson: {
      overview: 'Bevor neue B2-Strukturen dazukommen, festigen wir die B1-Grundlagen: Nebensätze, Passiv, Relativsätze, Konjunktiv II, Satzklammer und die formelle Wortstellung.',
      coreRule: 'B2-Grammatik wächst aus B1: Es kommen Präzision, ein sicheres Register und eine längere Satzplanung dazu.',
      detailedExplanation: [
        'Nebensätze verbinden sich auf B2 oft mit Konnektoren, Relativsätzen und Infinitivsätzen. Das Verb am Ende muss völlig automatisch sitzen.',
        'Das Passiv wird häufiger — in Behördentexten, in offiziellen Briefen, in Nachrichten und im Beruf.',
        'Relativsätze geben nicht mehr nur eine Zusatzinformation. Sie fassen wiederholte Gedanken zusammen und verhindern einen abgehackten Stil.',
        'Der Konjunktiv II ist nicht mehr nur höflich. Er drückt jetzt auch hypothetische Überlegungen, vorsichtige Kritik und formelle Bitten aus.',
        'Die Wortstellung wird zum Mittel der Betonung. Die erste Position zeigt das Thema oder einen Gegensatz. Das Satzende trägt oft die wichtige neue Information.'
      ],
      structurePatterns: [
        'Hauptsatz + Nebensatz + Relativsatz',
        'Formelles Passiv: Der Antrag wird geprüft.',
        'Höfliche Bitte: Ich wäre Ihnen dankbar, wenn …',
        'Verdichtung mit Relativsatz: die Unterlagen, die noch fehlen',
        'Betonung im Vorfeld: Wegen des Problems musste der Termin verschoben werden.'
      ],
      memoryTips: [
        'B2 heißt: weniger kurze Einzelsätze, mehr bewusst verbundene Sätze.',
        'Wirkt ein Satz lang, such zuerst die konjugierten Verben.',
        'Formelles Deutsch nutzt gern Passiv, Nominalisierung und präzise Konnektoren.'
      ],
      commonMistakes: [
        {
          mistake: 'B2-Strukturen lernen, ohne dass der Nebensatz mit dem Verb am Ende sicher sitzt.',
          whyWrong: 'Die meisten B2-Strukturen bauen auf genau dieser Basis auf.',
          correctForm: '…, weil der Antrag noch geprüft werden muss.'
        },
        {
          mistake: 'Jeden formellen Satz im gesprochenen Stil schreiben.',
          whyWrong: 'Auf B2 erwartet man ein sicheres Register.',
          correctForm: 'Aufgrund der Verzögerung bitte ich um eine Rückmeldung.'
        },
        {
          mistake: 'Passiv und Nominalisierung überall benutzen.',
          whyWrong: 'Zu viel formelle Dichte klingt unnatürlich.',
          correctForm: 'Mische klare Aktivsätze mit formellen Strukturen, wo es passt.'
        }
      ],
      examples: [
        { german: 'Weil der Antrag noch geprüft werden muss, kann ich den Termin nicht früher bekommen.', english: 'B1-Nebensatz plus B2-Passiv mit Modalverb.', breakdown: 'weil-Satz + „geprüft werden muss“.' },
        { german: 'Die Unterlagen, die noch fehlen, müssen bis Freitag eingereicht werden.', english: 'Relativsatz plus Passiv mit Modalverb.', breakdown: 'Relativsatz + „müssen … werden“.' },
        { german: 'Ich wäre Ihnen dankbar, wenn Sie mir eine schriftliche Bestätigung schicken könnten.', english: 'Der B1-Konjunktiv II, jetzt formell und präzise.', breakdown: 'wäre + wenn-Satz mit könnten.' },
        { german: 'Wegen des Problems wurde die Besprechung auf nächste Woche verschoben.', english: 'Formelle Präposition plus Passiv.', breakdown: 'wegen + Genitiv; wurde + Partizip II.' },
        { german: 'Obwohl die Wohnung teurer ist, spricht die zentrale Lage für sie.', english: 'Ein B1-Gegensatz in formellerer Sprache.', breakdown: 'obwohl-Satz + Hauptsatz.' },
        { german: 'Der Vertrag, den ich gestern erhalten habe, enthält mehrere unklare Punkte.', english: 'Der Relativsatz spart einen zweiten kurzen Satz.', breakdown: 'Relativsatz im Akkusativ.' },
        { german: 'Nachdem ich alle Nachweise hochgeladen hatte, erhielt ich eine automatische Bestätigung.', english: 'Plusquamperfekt nach „nachdem“.', breakdown: 'hatte hochgeladen + erhielt.' },
        { german: 'Besonders wichtig ist, dass die Frist eingehalten wird.', english: 'Betonung im Vorfeld plus dass-Satz im Passiv.', breakdown: 'Vorfeld + dass-Satz.' }
      ],
      comparisons: [
        { concept: 'B1 oder B2?', explanation: 'Auf B1 zeigst du, dass du Strukturen bilden kannst. Auf B2 zeigst du, dass du sie für Register, Betonung und Präzision auswählen und kombinieren kannst.' }
      ],
      quickSummary: [
        'B2 baut auf B1 auf, es ersetzt es nicht.',
        'Rechne mit längeren Satzklammern und mehr formellen Strukturen.',
        'Relativsätze, Passiv und Konjunktiv II werden zentral.',
        'Die Wahl des Registers zählt so viel wie die Korrektheit.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist die wichtigste B2-Gewohnheit in langen Nebensätzen?', answer: 'Das konjugierte Verb finden und den Nebensatz mit dem Verb am Ende bauen.', explanation: 'Viele B2-Strukturen hängen von der stabilen Endstellung des Verbs ab.' },
        { question: 'Welche Struktur ist im formellen Deutsch häufig: das Passiv oder nur das Aktiv?', answer: 'Das Passiv ist im formellen Deutsch häufig.', explanation: 'Offizielles Deutsch betont oft den Vorgang, nicht die handelnde Person.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die Unterlagen müssen bis Freitag eingereicht ___.', answer: 'werden', explanation: 'Passiv mit Modalverb: Partizip II + werden.' },
        { sentence: 'Ich wäre Ihnen dankbar, wenn Sie mir antworten ___.', answer: 'könnten', explanation: 'Der Konjunktiv II macht die formelle Bitte höflich.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz klingt am formellsten (B2)?', options: ['Ich will schnell eine Antwort.', 'Bitte antworten Sie jetzt.', 'Ich wäre Ihnen dankbar, wenn Sie mir zeitnah antworten könnten.'], correctIndex: 2, explanation: 'Dieser Satz nutzt einen höflichen, formellen Rahmen.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Antrag muss noch geprüft werden. Deshalb wartest du. (mit „weil“ am Anfang)', correctAnswer: 'Weil der Antrag noch geprüft werden muss, warte ich.', explanation: 'Der Nebensatz im Passiv mit Modalverb endet auf „werden muss“.' }
      ]
    },
    reviewCards: [
      { front: 'Die B2-Brückenregel', back: 'B1-Strukturen + längere Satzplanung + sicheres Register.' },
      { front: 'Formelles Passiv mit Modalverb', back: 'Die Unterlagen müssen eingereicht werden.' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-passive-advanced', 'b2-konjunktiv2-advanced']
  }),
  createB2Topic({
    id: 'b2-word-order-advanced',
    category: 'Word Order',
    title: 'Wortstellung und Informationsfokus',
    shortDescription: 'Informationen gezielt platzieren, um Fokus, Gegensatz und Betonung in B2-Texten zu steuern.',
    whyItMatters: 'Im Deutschen rückt man wichtige Informationen an den Satzanfang. Wer das beherrscht, schreibt natürlich statt mechanisch.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-word-order-basics', 'b1-connector-families'],
    tags: ['word order', 'emphasis', 'focus', 'advanced'],
    lesson: {
      overview: 'Die B2-Wortstellung ist nicht nur eine Grammatikregel — sie ist Informationsverpackung. Was vorne steht, ist das Thema; was hinten steht, trägt die neue Information oder die Betonung.',
      coreRule: 'Stell Bekanntes nach vorne. Stell Neues oder Betontes ans Ende — oder zum Gegensatz an den Satzanfang.',
      detailedExplanation: [
        'Die normale Wortstellung im Hauptsatz ist: Subjekt + konjugiertes Verb + Mittelfeld + letzter Verbteil. Jedes Element kann auf Position 1 rücken (Vorfeldbesetzung).',
        'Vorfeldbesetzung: Steht ein Adverb, ein Objekt oder eine Partizipialphrase auf Position 1, folgt das Subjekt hinter dem Verb. Dieses Element wird dann zum Thema des Satzes.',
        'Das Mittelfeld hat eine eigene Ordnung: Pronomen vor Nomen, Kurzes vor Langem, Bekanntes vor Neuem, „nicht“ eher am Ende.',
        'Die Satzklammer ist mächtig: Schwere Teile wie erweiterte Infinitive oder Partizipphrasen können hinter die Klammer wandern — das nennt man Ausklammerung.',
        'Kontrastfokus: Man wiederholt eine Struktur und tauscht ein Element aus. „Nicht Hans, sondern Klaus hat das getan.“',
        'Partikeln wie ja, doch, eigentlich, schon und halt stehen im Mittelfeld. Sie tragen eine feine Bedeutung, die den ganzen Ton verändert.',
        'Indirekte Rede, indirekte Fragen und Relativsätze stehen alle mit dem Verb am Ende. Aber auch INNERHALB dieser Sätze verschieben Muttersprachler Elemente, um zu betonen.'
      ],
      structurePatterns: [
        'Position 1 (Thema) + Verb + Subjekt + Mittelfeld + letzter Verbteil',
        'Ausklammerung: Hauptsatz + [nach der Klammer: dass-Satz / zu-Infinitiv]',
        'Gegensatz: Nicht [A], sondern [B] + Verb + Rest',
        'Partikel: Subjekt + Verb + Pronomen + Partikel + Rest'
      ],
      memoryTips: [
        'Frag dich: Was ist schon bekannt? Das steht vorne. Was ist die Pointe? Die steht hinten.',
        'Für einen Gegensatz nimm „nicht … sondern“ mit genau parallelem Bau.',
        'Partikeln (ja, doch, schon) stehen tief im Mittelfeld, hinter den Pronomen.'
      ],
      commonMistakes: [
        {
          mistake: 'Die neue Information in jeden Satz ganz nach vorne stellen.',
          whyWrong: 'Position 1 liest der Deutsche als Thema (Bekanntes), nicht als die Neuigkeit.',
          correctForm: 'Gestern hat er angerufen. (gestern = Thema; der Anruf = die Neuigkeit)'
        },
        {
          mistake: '„nicht“ direkt vor das konjugierte Verb stellen.',
          whyWrong: '„nicht“ vor dem Verb verneint den ganzen Satz nur in bestimmten Fokus-Situationen.',
          correctForm: 'Ich komme heute nicht. (verneint das Adverb, nicht das Kommen)'
        },
        {
          mistake: 'Einen dass-Satz ausklammern, aber „es“ als Platzhalter vergessen.',
          whyWrong: 'Ohne „es“ wirkt das Mittelfeld leer und die Struktur falsch.',
          correctForm: 'Ich finde es wichtig, dass alle pünktlich kommen.'
        }
      ],
      examples: [
        { german: 'Den Bericht hat die Abteilungsleiterin gestern fertiggestellt.', english: '„Den Bericht“ steht im Vorfeld — er ist das Thema; die Fertigstellung ist die Neuigkeit.', breakdown: 'Objekt auf Position 1, Subjekt hinter dem Verb.' },
        { german: 'Nicht die Kosten, sondern die Qualität ist entscheidend.', english: 'Kontrastfokus mit „nicht … sondern“.', breakdown: 'nicht [A], sondern [B].' },
        { german: 'Es überrascht mich, dass er so früh kommt.', english: '„es“ als Platzhalter + ausgeklammerter dass-Satz.', breakdown: 'es + dass-Satz nach der Klammer.' },
        { german: 'Sie hat mir das Dokument ja schon geschickt.', english: '„ja“ und „schon“ als Partikeln im Mittelfeld — sie geben eine feine Bedeutung.', breakdown: 'Partikeln hinter dem Pronomen.' },
        { german: 'Trotz der Verzögerung konnte das Projekt rechtzeitig abgeschlossen werden.', english: 'Präpositionalphrase im Vorfeld, Passiv am Satzende.', breakdown: 'Vorfeld + „werden“ am Ende.' },
        { german: 'Das Problem besteht darin, die richtigen Prioritäten zu setzen.', english: 'Das da-Wort „darin“ als Thema; der zu-Infinitiv ist ausgeklammert.', breakdown: 'darin + zu-Infinitiv.' },
        { german: 'Wegen der unerwarteten Kosten musste der Vertrag noch einmal geprüft werden.', english: 'Präpositionalphrase im Vorfeld plus Passiv mit Modalverb.', breakdown: 'Vorfeld + „geprüft werden“.' },
        { german: 'Besonders schwierig fand ich die Abstimmung zwischen den verschiedenen Abteilungen.', english: 'Die Adjektivphrase auf Position 1 schafft Betonung.', breakdown: 'Adjektivphrase im Vorfeld.' }
      ],
      comparisons: [
        { concept: 'Vorfeldbesetzung oder Passiv?', explanation: 'Beide rücken etwas anderes als das Subjekt in den Vordergrund. Bei der Vorfeldbesetzung bleibt die handelnde Person sichtbar; im Passiv verschwindet sie oder tritt zurück.' },
        { concept: 'Ausklammerung oder Subjektsatz?', explanation: '„Dass er kommt, ist schön“ (Subjektsatz auf Position 1) im Vergleich zu „Es ist schön, dass er kommt“ (ausgeklammert, natürlicher).' }
      ],
      quickSummary: [
        'Position 1 = das Thema (Bekanntes); das Satzende = der Fokus (Neues).',
        '„nicht … sondern“ schafft einen scharfen Gegensatz mit parallelem Bau.',
        'Nimm „es“ als Platzhalter, wenn du einen dass-Satz oder zu-Infinitiv ausklammerst.',
        'Partikeln stehen tief im Mittelfeld, hinter den Pronomen.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was macht die Vorfeldbesetzung mit dem Satzbau?', answer: 'Sie rückt ein Nicht-Subjekt auf Position 1, und das Subjekt folgt hinter dem Verb.', explanation: 'Position 1 ist der Themen-Platz; das konjugierte Verb bleibt immer auf Position 2.' },
        { question: 'Wo steht „nicht“ meistens, um den ganzen Satz zu verneinen?', answer: 'Vor dem letzten Verbteil oder ganz am Ende des Mittelfelds.', explanation: '„nicht“ am Ende des Mittelfelds bezieht sich auf das ganze Prädikat.' }
      ],
      fillInTheBlank: [
        { sentence: 'Ich finde ___ wichtig, dass alle mitarbeiten. (Platzhalter)', answer: 'es', explanation: '„es“ ist der Platzhalter, wenn das eigentliche Subjekt ausgeklammert wird.' },
        { sentence: 'Nicht das Gehalt, ___ die Aufgabe motiviert mich.', answer: 'sondern', explanation: '„nicht … sondern“ ist das feste Gegensatzpaar.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig ins Vorfeld gestellt?',
          options: ['Den Vertrag hat unterschrieben der Chef.', 'Den Vertrag hat der Chef unterschrieben.', 'Der Chef hat den Vertrag unterschrieben den.'],
          correctIndex: 1,
          explanation: 'Objekt auf Position 1, konjugiertes Verb auf Position 2, dann das Subjekt, das Partizip am Ende.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Nicht der Preis war wichtig, sondern der Service. Er hat dich überzeugt. (mit „nicht … sondern“)', correctAnswer: 'Nicht der Preis, sondern der Service hat mich überzeugt.', explanation: '„nicht … sondern“ mit parallelen Nomengruppen.' }
      ]
    },
    reviewCards: [
      { front: 'Was ist die Ausklammerung?', back: 'Ein dass-Satz oder zu-Infinitiv rückt hinter die Satzklammer; „es“ bleibt als Platzhalter.' },
      { front: '„nicht … sondern“', back: 'Kontrastfokus: nicht A, sondern B. Beide Seiten brauchen denselben grammatischen Bau.' }
    ],
    relatedTopics: ['b2-subordinate-clause-types', 'b2-passive-advanced', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-subordinate-clause-types',
    category: 'Subordinate Clauses',
    title: 'Komplexe Nebensatztypen',
    shortDescription: 'Folge-, Gegensatz-, Bedingungs- und Kausalsätze auf B2-Niveau sicher benutzen.',
    whyItMatters: 'Auf B2 drückst du feine Beziehungen aus — Grund, Folge, Gegensatz, Bedingung — mit einer ganzen Reihe von Konnektoren.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-subordinate-clauses', 'b1-connector-families'],
    tags: ['subordinate clauses', 'connectors', 'complex sentences'],
    lesson: {
      overview: 'Über weil, obwohl und wenn hinaus kommen auf B2 viele Konnektoren dazu, die genaue logische und rhetorische Beziehungen ausdrücken.',
      coreRule: 'In jedem Nebensatz steht das konjugierte Verb am Ende. Der Konnektor bestimmt, welche Beziehung der Satz ausdrückt.',
      detailedExplanation: [
        'Kausalsätze (Grund): da (der Grund ist schon bekannt), weil (ein neuer Grund), zumal (besonders weil — betont den Grund).',
        'Konzessivsätze (Gegensatz): obwohl/obgleich (obwohl), auch wenn (verbindet Gegensatz und Bedingung), wenngleich (formell: obwohl).',
        'Konsekutivsätze (Folge): sodass / so … dass (die Folge ergibt sich natürlich aus dem Hauptsatz).',
        'Konditionalsätze (Bedingung): wenn (allgemein: wenn), falls (für den Fall, dass), sofern (unter der Bedingung, dass), es sei denn, dass (außer, wenn nicht).',
        'Temporalsätze (Zeit): sobald (sofort wenn), solange (während der ganzen Zeit), während (gleichzeitig), nachdem (danach), bevor (vorher), bis (bis zu diesem Punkt).',
        'Modalsätze (Art und Weise): indem (die Methode: dadurch, dass), ohne dass (ohne — anderes Subjekt als im Hauptsatz), (an)statt dass (statt — anderes Subjekt).',
        'Proportionalsätze: je … desto/umso (je mehr … desto mehr) — der je-Satz endet mit dem Verb, der desto-Satz hat das Verb auf Position 2.',
        'Relativsätze mit wer und was: „Wer nicht wagt, der nicht gewinnt.“ — freie Relativsätze ohne Bezugswort.'
      ],
      structurePatterns: [
        'Weil/da/zumal + Subjekt + Rest + Verb',
        'Obwohl + Subjekt + Rest + Verb, Hauptsatz',
        'So … dass + Subjekt + Rest + Verb (Folge)',
        'Je mehr + Verb am Ende, desto/umso mehr + Verb auf Position 2',
        'Es sei denn, dass + Subjekt + Rest + Verb (außer wenn nicht)',
        'Indem + Subjekt + Rest + Verb (die Methode)'
      ],
      memoryTips: [
        '„da“ klingt formeller als „weil“ und zeigt: Der Grund ist beiden schon bekannt.',
        '„je … desto“ ist ein Paar: Der erste Satz endet mit dem Verb, der zweite beginnt mit „desto“ + Adjektiv + Verb.',
        '„es sei denn, dass“ heißt „außer wenn nicht“ — das Verb steht am Ende dieses Satzes.'
      ],
      commonMistakes: [
        { mistake: '„da“ benutzen, wenn der Grund neu ist.', whyWrong: '„da“ zeigt gemeinsames Wissen. Für einen neuen Grund wirkt es anmaßend.', correctForm: 'Ich gehe nach Hause, weil ich krank bin. (neuer Grund)' },
        { mistake: 'Im desto-Satz „desto + Adjektiv + Subjekt + Verb“ falsch ordnen.', whyWrong: 'Der desto-Satz ist ein Hauptsatz — das Verb steht auf Position 2.', correctForm: 'Je mehr man übt, desto besser wird man.' },
        { mistake: '„ohne zu“ + Infinitiv und „ohne dass“ + Verb am Ende verwechseln.', whyWrong: '„ohne zu“ steht bei gleichem Subjekt; „ohne dass“ bei verschiedenen Subjekten.', correctForm: 'Er ging, ohne dass ich es bemerkte. (verschiedene Subjekte)' },
        { mistake: 'Für ein einmaliges Ereignis in der Vergangenheit „wenn“ statt „als“ benutzen.', whyWrong: '„wenn“ = wiederholt oder Bedingung; „als“ = einmal in der Vergangenheit.', correctForm: 'Als ich ankam, war es dunkel.' }
      ],
      examples: [
        { german: 'Da alle Unterlagen vorliegen, können wir die Sitzung beginnen.', english: '„da“ — ein gemeinsames, bekanntes Wissen; formeller Ton.', breakdown: 'da-Satz mit Verb am Ende.' },
        { german: 'Je komplexer das Thema, desto gründlicher muss man vorgehen.', english: '„je“ + Adjektiv (Verb am Ende) + „desto“ + Adjektiv + Verb auf Position 2.', breakdown: 'je … desto.' },
        { german: 'Er unterschrieb, ohne dass sein Anwalt anwesend war.', english: '„ohne dass“ — die beiden Seiten haben verschiedene Subjekte.', breakdown: 'ohne dass + Verb am Ende.' },
        { german: 'Sofern die Finanzierung gesichert ist, starten wir im März.', english: '„sofern“ — eine Bedingung.', breakdown: 'sofern-Satz.' },
        { german: 'Die Präsentation war so überzeugend, dass alle zustimmten.', english: '„so … dass“ — die Folge.', breakdown: 'so … dass (Konsekutivsatz).' },
        { german: 'Wer viel liest, der schreibt auch besser.', english: 'Freier Relativsatz mit „wer“; „der“ nimmt es wieder auf.', breakdown: 'wer … der.' },
        { german: 'Sobald die Bestätigung vorliegt, können wir den Vertrag unterschreiben.', english: '„sobald“ nennt den frühestmöglichen Zeitpunkt.', breakdown: 'sobald-Satz.' },
        { german: 'Falls die Versicherung nicht zahlt, müssen wir eine andere Lösung finden.', english: '„falls“ nennt eine mögliche Bedingung.', breakdown: 'falls-Satz.' }
      ],
      comparisons: [
        { concept: '„weil“ oder „da“?', explanation: '„weil“ nennt einen neuen Grund; „da“ einen bekannten. Beide schicken das Verb ans Ende.' },
        { concept: '„ohne zu“ oder „ohne dass“?', explanation: 'Gleiches Subjekt → „ohne zu“ + Infinitiv; verschiedene Subjekte → „ohne dass“ + Verb am Ende.' }
      ],
      quickSummary: [
        'da = bekannter Grund (formell); weil = neuer Grund; zumal = besonders weil.',
        'je … desto/umso: je-Satz mit Verb am Ende; desto-Satz mit Verb auf Position 2.',
        '„ohne dass“ und „anstatt dass“ stehen bei verschiedenen Subjekten.',
        '„es sei denn, dass“ = außer wenn nicht — das Verb steht am Ende.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was ist der Unterschied zwischen „weil“ und „da“?', answer: '„weil“ nennt einen neuen Grund; „da“ zeigt, dass der Grund beiden schon bekannt ist.', explanation: '„da“ klingt formeller und setzt gemeinsames Wissen voraus.' },
        { question: 'Welche Wortstellung hat der desto-Satz?', answer: 'Verb auf Position 2 (Hauptsatz): desto + Adjektiv + konjugiertes Verb + Subjekt.', explanation: 'Nur der je-Satz hat das Verb am Ende; „desto“ beginnt den Hauptsatz.' }
      ],
      fillInTheBlank: [
        { sentence: '___ mehr man trainiert, desto stärker wird man.', answer: 'Je', explanation: '„Je“ beginnt den Vergleichs-Nebensatz.' },
        { sentence: 'Er kam, ohne ___ ich ihn eingeladen hatte.', answer: 'dass', explanation: 'Verschiedene Subjekte brauchen „ohne dass“ + Verb am Ende.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Konnektor bedeutet „unter der Bedingung, dass“?',
          options: ['obwohl', 'sofern', 'zumal', 'sodass'],
          correctIndex: 1,
          explanation: '„sofern“ nennt eine Bedingung — der Hauptsatz gilt nur unter dieser Bedingung.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Je mehr sie übt, desto selbstbewusster wird sie.', correctAnswer: 'Je mehr sie übt, desto selbstbewusster wird sie.', explanation: 'je-Satz mit Verb am Ende; desto-Satz mit Verb auf Position 2.' }
      ]
    },
    reviewCards: [
      { front: 'Bau von „je … desto“', back: 'Je [Satz mit Verb am Ende], desto [Adjektiv] + Verb auf Position 2.' },
      { front: '„es sei denn, dass“', back: 'Bedeutet „außer wenn nicht“. Das Verb steht am Ende des Satzes.' },
      { front: '„da“ oder „weil“?', back: 'da = bekannter Grund (formell). weil = neuer Grund (neutral).' }
    ],
    relatedTopics: ['b2-connector-advanced', 'b2-word-order-advanced', 'b2-reported-speech']
  }),

  createB2Topic({
    id: 'b2-connector-advanced',
    category: 'Connectors',
    title: 'Anspruchsvolle Konnektoren und Textwörter',
    shortDescription: 'B2-Konnektoren für Gegensatz, Ergänzung, Einräumung, Folge und Präzision im formellen Deutsch.',
    whyItMatters: 'Vielfältige Konnektoren sind ein Zeichen für gutes Deutsch. Prüfer und Muttersprachler erkennen daran sofort das B2-Niveau.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-connector-families', 'b2-subordinate-clause-types'],
    tags: ['connectors', 'discourse', 'formal writing', 'advanced'],
    lesson: {
      overview: 'B2-Konnektoren gehen über denn, weil und trotzdem hinaus. Dazu gehören feine Gegensatzwörter, Ergänzungspaare, Einräumungsadverbien und Präzisionswörter aus wissenschaftlichen und beruflichen Texten.',
      coreRule: 'Jeder Konnektor gehört zu einer Gruppe: Hauptsatz-Verbindung (keine Umstellung), Nebensatz (Verb ans Ende) oder Adverb (Verb auf Position 2). Die Gruppen zu mischen ist der häufigste B2-Fehler.',
      detailedExplanation: [
        'Gegensatz und Einräumung (Adverbien): dennoch (trotzdem), gleichwohl (formell: dennoch), wenngleich (formell: obwohl — leitet einen Nebensatz ein), allerdings (jedoch/zwar — im Mittelfeld oder am Satzanfang).',
        'Ergänzung: außerdem (Verb auf Position 2), darüber hinaus (außerdem), zudem (formell: außerdem), überdies (sehr formell), nicht zuletzt.',
        'Folge: infolgedessen (formell), demzufolge, folglich, somit, mithin (formell: deshalb).',
        'Genauere Angabe und Einschränkung: jedoch (kann ohne Umstellung im Mittelfeld stehen), vielmehr (verbessernd: eher), insofern als, soweit.',
        'Alternativen: entweder … oder, weder … noch, beziehungsweise / bzw. (genauer gesagt), respektive (formell).',
        'Beispiel und Verallgemeinerung: etwa (geschrieben: zum Beispiel), nämlich (im Mittelfeld, keine Umstellung), das heißt / d. h., und zwar (genauer gesagt — angehängt, keine Umstellung).',
        '„nämlich“ steht im Mittelfeld hinter dem Verb und verursacht KEINE Umstellung — anders als „deshalb“ oder „dennoch“.'
      ],
      structurePatterns: [
        'Außerdem + Verb auf Position 2',
        'Subjekt + Verb + nämlich + Rest (keine Umstellung)',
        'Dennoch + Verb auf Position 2',
        'Entweder + A + oder + B (paralleler Bau)',
        'Nicht zuletzt + Verb auf Position 2',
        'Das Ergebnis war positiv, und zwar aus mehreren Gründen.'
      ],
      memoryTips: [
        '„nämlich“ rutscht ins Mittelfeld und stellt nie um.',
        '„allerdings“ kann im Mittelfeld (hinter dem Verb) ohne Umstellung stehen oder am Satzanfang mit Umstellung — beides ist richtig.',
        '„und zwar“ ergänzt eine genauere Angabe, ohne die Wortstellung zu ändern.'
      ],
      commonMistakes: [
        { mistake: '„nämlich“ auf Position 1 mit Umstellung benutzen.', whyWrong: '„nämlich“ ist ein Mittelfeld-Wort, kein Satzanfangs-Adverb.', correctForm: 'Das Projekt ist nämlich sehr komplex.' },
        { mistake: 'Nach „gleichwohl“ das Verb ans Ende stellen.', whyWrong: '„gleichwohl“ ist ein Adverb, kein Nebensatz-Konnektor — es stellt um.', correctForm: 'Es war teuer; gleichwohl haben wir es gekauft.' },
        { mistake: 'Bei „weder … noch“ noch ein „nicht“ dazusetzen.', whyWrong: '„weder … noch“ trägt die Verneinung schon. Ein „nicht“ ist falsch.', correctForm: 'Weder Zeit noch Geld war vorhanden.' }
      ],
      examples: [
        { german: 'Die Ergebnisse waren überzeugend; dennoch wurden weitere Tests angeordnet.', english: '„dennoch“ — Adverb, Verb auf Position 2.', breakdown: 'dennoch + Umstellung.' },
        { german: 'Das Projekt ist nämlich wegen der langen Planungsphase sehr komplex.', english: '„nämlich“ steht im Mittelfeld; keine Umstellung.', breakdown: 'nämlich im Mittelfeld.' },
        { german: 'Infolgedessen musste die Strategie grundlegend überarbeitet werden.', english: '„infolgedessen“ — formelles Folge-Adverb mit Umstellung.', breakdown: 'infolgedessen + Umstellung.' },
        { german: 'Das Angebot umfasst vier Workshops, und zwar zu den Themen Kommunikation, Führung, Feedback und Konflikt.', english: '„und zwar“ ergänzt eine genaue Angabe ohne Umstellung.', breakdown: 'und zwar (angehängt).' },
        { german: 'Weder die Kosten noch der Zeitplan waren realistisch.', english: '„weder … noch“ trägt die Verneinung — kein extra „nicht“.', breakdown: 'weder … noch.' },
        { german: 'Nicht zuletzt hat die Teamarbeit zum Erfolg beigetragen.', english: '„nicht zuletzt“ — ergänzend, Verb auf Position 2.', breakdown: 'nicht zuletzt + Umstellung.' },
        { german: 'Im Gegensatz dazu bietet die zweite Lösung deutlich mehr Flexibilität.', english: 'Ein Gegensatz-Ausdruck im Vorfeld.', breakdown: 'Vorfeld + Umstellung.' },
        { german: 'Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.', english: 'Ein Zusammenfassungs-Ausdruck plus Passiv-Ersatz.', breakdown: 'zusammenfassend + dass-Satz.' }
      ],
      comparisons: [
        { concept: '„dennoch“ oder „obwohl“?', explanation: '„dennoch“ ist ein Adverb (Verb auf Position 2, zwei Sätze); „obwohl“ ist ein Nebensatz-Konnektor (Verb am Ende, ein Satzgefüge).' },
        { concept: '„folglich“ oder „sodass“?', explanation: '„folglich“ ist ein Satzanfangs-Adverb (Umstellung); „sodass“ leitet einen Nebensatz ein (Verb am Ende).' }
      ],
      quickSummary: [
        '„nämlich“ ist ein Mittelfeld-Wort — keine Umstellung, nie am Satzanfang.',
        'dennoch, infolgedessen, folglich — Adverbien mit Umstellung.',
        '„weder … noch“ trägt die Verneinung; kein „nicht“ dazu.',
        '„und zwar“ ergänzt genau — ohne die Verbstellung zu ändern.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Stellt „nämlich“ den Satz um?', answer: 'Nein. „nämlich“ ist ein Mittelfeld-Wort und ändert die Wortstellung nicht.', explanation: 'Nur Satzanfangs-Adverbien wie „dennoch“ oder „infolgedessen“ stellen um.' },
        { question: 'Was ist der Unterschied zwischen „dennoch“ (Adverb) und „obwohl“ (Konnektor)?', answer: '„dennoch“ beginnt einen neuen Hauptsatz (Umstellung); „obwohl“ beginnt einen Nebensatz (Verb am Ende).', explanation: 'Beide drücken einen ähnlichen Gegensatz aus, aber mit anderem Satzbau.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Ergebnis war positiv; ___ wurden weitere Kontrollen eingeführt.', answer: 'dennoch', explanation: '„dennoch“ ist ein Adverb und stellt um.' },
        { sentence: '___ das Gehalt ___ die Zusatzleistungen haben mich überzeugt.', answer: 'Weder / noch', explanation: '„weder … noch“ — kein extra „nicht“.' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz benutzt „nämlich“ richtig?',
          options: [
            'Nämlich ist das Problem sehr groß.',
            'Das Problem ist nämlich sehr groß.',
            'Das Problem ist sehr groß, nämlich aber.'
          ],
          correctIndex: 1,
          explanation: '„nämlich“ gehört ins Mittelfeld hinter das Verb, nie auf Position 1.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Besprechung musste verschoben werden — als Folge. (formell, mit „infolgedessen“)', correctAnswer: 'Infolgedessen musste die Besprechung verschoben werden.', explanation: '„infolgedessen“ stellt um; Passiv mit „musste“.' }
      ]
    },
    reviewCards: [
      { front: '„nämlich“ — Position und Umstellung?', back: 'Nur im Mittelfeld. Keine Umstellung.' },
      { front: '„infolgedessen“', back: 'Als Folge. Satzanfangs-Adverb. Stellt um (Verb auf Position 2).' },
      { front: '„weder … noch“', back: 'Trägt die Verneinung schon — kein extra „nicht“.' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-subordinate-clause-types', 'b2-formal-german']
  }),

  createB2Topic({
    id: 'b2-relative-clauses-advanced',
    category: 'Relative Clauses',
    title: 'Anspruchsvolle Relativsätze',
    shortDescription: 'Erweiterte Relativsätze, „was“ und „wer“ als Relativpronomen und Präposition + Relativpronomen.',
    whyItMatters: 'Komplexe Relativsätze sind für präzises, formelles Deutsch wichtig. Du packst damit Informationen dicht und vermeidest Wiederholungen.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-relative-clauses', 'b2-word-order-advanced'],
    tags: ['relative clauses', 'was', 'wer', 'advanced grammar'],
    lesson: {
      overview: 'B2-Relativsätze gehen über das einfache Muster „der/die/das + Verb am Ende“ hinaus. Dazu kommen: „was“ (für ganze Sätze oder unbestimmte Bezugswörter), „wer“ (wer auch immer) und Präposition + Relativpronomen.',
      coreRule: 'Das Relativpronomen richtet sich in Genus und Numerus nach dem Bezugswort. Seinen Fall bekommt es aus seiner Rolle IM Relativsatz.',
      detailedExplanation: [
        'Die normalen Relativpronomen sehen aus wie der Artikel, aber im Genitiv und im Dativ Plural anders: der/die/das (Nom.), den/die/das (Akk.), dem/der/dem (Dat.), dessen/deren/dessen (Gen.); denen (Dativ Plural).',
        '„was“ als Relativpronomen: nach neutralen unbestimmten Wörtern (alles, nichts, etwas, vieles, manches, das Beste) und nach einem ganzen Hauptsatz.',
        '„wer“ leitet einen freien Relativsatz ein (ohne Bezugswort): „Wer früh aufsteht, hat mehr vom Tag.“',
        'Präposition + Relativpronomen: Ist das Bezugswort eine Person, nimm Präposition + dem/der/denen. Ist es eine Sache, nimm Präposition + dem/der oder eine wo-Form.',
        'wo-Formen im Relativsatz: „Das ist das Buch, worüber wir gesprochen haben“ (Sache). Bei Personen dagegen: „Das ist der Kollege, über den wir gesprochen haben“.',
        'Das erweiterte Partizipialattribut ist die geschriebene Alternative zum Relativsatz: „der auf dem Tisch liegende Bericht“ = „der Bericht, der auf dem Tisch liegt“.',
        'Verschachtelte Relativsätze kommen in formellen Texten vor: Der innere Satz endet erst ganz mit dem Verb, bevor der äußere weitergeht.'
      ],
      structurePatterns: [
        'Nomen + [der/die/das + Fall] + Rest + Verb',
        'das Einzige, was + Rest + Verb',
        'Wer + Satz mit Verb am Ende, [der] + Hauptsatz',
        'Nomen + [Präposition + dem/der] + Rest + Verb',
        'Nomen + [Präposition + wo(r)-] + Rest + Verb (Sachen)',
        'das [durch ein Partizip erweiterte Nomen] (= verdichteter Relativsatz)'
      ],
      memoryTips: [
        'Nach alles, nichts, etwas, vieles — immer „was“, nie „das“.',
        'worüber / woran / wobei — wo-Formen für Sachen in Präpositionalphrasen im Relativsatz.',
        'dessen/deren für den Genitiv: „der Mann, dessen Frau Ärztin ist.“'
      ],
      commonMistakes: [
        { mistake: 'Nach „alles“ „das“ statt „was“ benutzen.', whyWrong: '„was“ ist das richtige Relativpronomen nach alles, nichts, etwas und nach ganzen Sätzen.', correctForm: 'Alles, was ich weiß, habe ich gesagt.' },
        { mistake: 'Dem Relativpronomen den Fall des Bezugsworts geben.', whyWrong: 'Das Relativpronomen bekommt den Fall aus seiner Rolle im Relativsatz, nicht vom Bezugswort.', correctForm: 'Der Mann, dem ich geholfen habe, … (dem = Dativ-Rolle im Relativsatz)' },
        { mistake: '„worüber“ bei einer Person benutzen.', whyWrong: 'wo-Formen sind nur für Sachen; bei Personen nimm über + wen/den.', correctForm: 'Das ist der Kollege, über den wir gesprochen haben.' }
      ],
      examples: [
        { german: 'Das ist alles, was ich dazu sagen kann.', english: '„was“ nach „alles“; Verb am Ende des Relativsatzes.', breakdown: 'was nach alles.' },
        { german: 'Wer nicht hören will, muss fühlen.', english: 'Ein freier Relativsatz mit „wer“; das „der“ lässt man oft weg.', breakdown: 'wer … (der).' },
        { german: 'Das Projekt, an dem wir arbeiten, ist sehr ambitioniert.', english: 'Präposition „an“ + Relativpronomen „dem“ (neutral Dativ).', breakdown: 'an + dem.' },
        { german: 'Das ist ein Thema, worüber ich viel nachgedacht habe.', english: 'wo-Form „worüber“ für ein Sach-Bezugswort.', breakdown: 'worüber (Sache).' },
        { german: 'Die Direktorin, deren Entscheidung alle überraschte, erläuterte ihren Standpunkt.', english: '„deren“ = Relativpronomen im Genitiv (feminin).', breakdown: 'deren (Genitiv).' },
        { german: 'Der auf dem Schreibtisch liegende Bericht muss noch unterschrieben werden.', english: 'Ein erweitertes Partizipialattribut, das einen Relativsatz verdichtet.', breakdown: 'Partizipialattribut.' },
        { german: 'Die Stadt, in der ich studiert habe, hat sich stark verändert.', english: 'Relativsatz mit Präposition + Relativpronomen im Dativ.', breakdown: 'in + der.' },
        { german: 'Das Gespräch wurde verschoben, was mich ehrlich gesagt überrascht hat.', english: '„was“ bezieht sich auf den ganzen vorherigen Satz.', breakdown: 'was (ganzer Satz).' }
      ],
      comparisons: [
        { concept: 'Relativ- oder Demonstrativpronomen?', explanation: '„der/die/das“ kann beides sein. Die Position im Satz macht klar, was gemeint ist.' },
        { concept: 'Partizipialattribut oder Relativsatz?', explanation: 'Gleiche Bedeutung, anderes Register. Das Partizipialattribut ist kompakt und formell; der Relativsatz ist klarer und näher an der gesprochenen Sprache.' }
      ],
      quickSummary: [
        '„was“ = Relativpronomen nach alles, nichts, etwas, vieles und nach ganzen Sätzen.',
        '„wer“ leitet einen freien Relativsatz ein („wer auch immer“).',
        'Präposition + Relativpronomen: bei Personen dem/der, bei Sachen eine wo-Form.',
        'dessen/deren = Relativpronomen im Genitiv.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Relativpronomen folgt auf „alles“?', answer: 'was', explanation: 'Nach unbestimmten Wörtern wie alles, nichts, etwas steht „was“, nicht „das“.' },
        { question: 'Wie sagt man „das Projekt, an dem wir gearbeitet haben“?', answer: 'das Projekt, an dem wir gearbeitet haben', explanation: 'Präposition „an“ + Relativpronomen „dem“ (neutral Dativ nach „an“).' }
      ],
      fillInTheBlank: [
        { sentence: 'Das ist das Beste, ___ ich je gegessen habe.', answer: 'was', explanation: 'Nach dem Superlativ „das Beste“ steht „was“.' },
        { sentence: 'Das ist der Kollege, ___ ich sehr schätze.', answer: 'den', explanation: 'Maskulin Akkusativ: „den“ (direktes Objekt von „schätze“).' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Das ist ein Problem, worüber der Chef nachdenkt.',
            'Das ist ein Problem, über den der Chef nachdenkt.',
            'Das ist ein Problem, über das der Chef nachdenkt.'
          ],
          correctIndex: 0,
          explanation: '„worüber“ ist die richtige wo-Form für eine Sache (Problem) mit „über“.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Sag: Der Vertrag des Mitarbeiters läuft nächsten Monat aus. Er sucht eine neue Stelle. (als Relativsatz mit „dessen“)', correctAnswer: 'Der Mitarbeiter, dessen Vertrag nächsten Monat ausläuft, sucht eine neue Stelle.', explanation: '„dessen“ = Relativpronomen im Genitiv maskulin.' }
      ]
    },
    reviewCards: [
      { front: 'Wann steht „was“ als Relativpronomen?', back: 'Nach alles, nichts, etwas, vieles, das Beste/Schlimmste und nach ganzen Sätzen.' },
      { front: 'wo-Formen im Relativsatz', back: 'Bei einem Sach-Bezugswort: „das Thema, worüber wir sprachen.“' }
    ],
    relatedTopics: ['b2-word-order-advanced', 'b2-participial-attributes', 'b2-subordinate-clause-types']
  }),

  createB2Topic({
    id: 'b2-participial-attributes',
    category: 'Adjectives',
    title: 'Das erweiterte Partizipialattribut',
    shortDescription: 'Relativsätze zu einem Partizipialattribut verdichten — ein Kennzeichen der geschriebenen Sprache.',
    whyItMatters: 'Mit Partizipialattributen baust du dichte, informationsreiche Sätze — typisch für Zeitungen, wissenschaftliche Texte und Amtsschreiben.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b2-relative-clauses-advanced', 'b1-participle-adjectives'],
    tags: ['participles', 'adjectives', 'formal writing', 'Partizipialattribut'],
    lesson: {
      overview: 'Ein Partizipialattribut ist eine Partizipphrase vor einem Nomen. Sie funktioniert wie ein Relativsatz, aber viel gedrängter. Sie ist ein Kennzeichen des geschriebenen Deutsch.',
      coreRule: 'Stell die Partizipphrase (mit allen Ergänzungen) zwischen den Artikel und das Nomen. Das Partizip bekommt dieselbe Adjektivendung wie ein normales Adjektiv.',
      detailedExplanation: [
        'Das Partizip I zeigt eine gleichzeitige, laufende Handlung: „der lächelnde Mann“ = „der Mann, der lächelt“.',
        'Das Partizip II zeigt eine abgeschlossene oder passive Handlung: „der unterschriebene Vertrag“ = „der Vertrag, der unterschrieben wurde“.',
        'Erweiterte Attribute: Alle Ergänzungen des Partizips stehen zwischen dem Artikel und dem Partizip. „der von allen erwartete Bericht“ = „der Bericht, den alle erwarten“.',
        'Die Wortstellung im erweiterten Attribut: Artikel + Adverbien/Phrasen + Partizip + Nomen.',
        'Die Adjektivendungen am Partizip folgen den gleichen Regeln (stark/schwach/gemischt) wie bei normalen Adjektiven.',
        'Passive Bedeutung: Ein Partizip II vor dem Nomen hat oft eine passive Bedeutung, ohne „worden“ zu nennen. „das besprochene Thema“ = das Thema, das besprochen wurde.',
        'Notwendigkeit mit „zu“ + Partizip I: „das zu besprechende Thema“ = das Thema, das besprochen werden muss.'
      ],
      structurePatterns: [
        'Artikel + [Adverb/Präpositionalphrase] + Partizip I/II + Nomen',
        'Artikel + zu + Partizip I + Nomen (= muss getan werden)',
        'Die [gut vorbereitete] Präsentation',
        'Der [von der Kommission eingereichte] Antrag',
        'Ein [noch zu klärendes] Problem'
      ],
      memoryTips: [
        'Lies von rechts nach links: erst das Nomen, dann das Partizip, dann die Ergänzungen davor.',
        '„zu“ + Partizip I heißt: etwas, das getan werden muss.',
        'Die Adjektivendung hängt vom Artikel (bestimmt, unbestimmt oder keiner) und vom Fall des Nomens ab.'
      ],
      commonMistakes: [
        { mistake: 'Das Partizipialattribut hinter das Nomen stellen.', whyWrong: 'Im Deutschen stehen Adjektive und Partizipialattribute immer vor dem Nomen.', correctForm: 'der von allen erwartete Bericht (nicht: der Bericht, von allen erwartet)' },
        { mistake: 'Die Adjektivendung am Partizip vergessen.', whyWrong: 'Das Partizip bekommt eine Adjektivendung wie jedes andere Adjektiv vor dem Nomen.', correctForm: 'das unterschriebene Dokument (nach bestimmtem Artikel, Nominativ neutral: -e)' },
        { mistake: '„zu“ + Partizip I für eine laufende Handlung benutzen.', whyWrong: '„zu“ + Partizip I heißt „muss getan werden“, nicht „gleichzeitig“.', correctForm: 'das zu erledigende Problem (ein Problem, das gelöst werden muss)' }
      ],
      examples: [
        { german: 'Der auf dem Tisch liegende Bericht gehört dem Chef.', english: 'Partizip I „liegend“ + Endung -e; erweitertes Attribut „auf dem Tisch“.', breakdown: 'Partizip I (laufende Handlung).' },
        { german: 'Die von der EU beschlossenen Maßnahmen treten nächste Woche in Kraft.', english: 'Partizip II „beschlossen“ + erweitertes Attribut „von der EU“; Endung -en.', breakdown: 'Partizip II (Passiv).' },
        { german: 'Das noch zu lösende Problem erfordert kreative Ansätze.', english: '„zu“ + Partizip I „lösend“ + „noch“; Bedeutung: muss gelöst werden.', breakdown: 'zu + Partizip I (Notwendigkeit).' },
        { german: 'Der seit Jahren diskutierte Vorschlag wurde endlich umgesetzt.', english: 'Erweitertes Attribut „seit Jahren“ vor Partizip II „diskutiert“.', breakdown: 'Partizip II mit Zeitangabe.' },
        { german: 'Die für alle Beteiligten geltenden Regeln müssen eingehalten werden.', english: 'Partizip I „geltend“ im erweiterten Attribut mit „für alle Beteiligten“.', breakdown: 'Partizip I mit Ergänzung.' },
        { german: 'Die gestern im Sekretariat abgegebenen Unterlagen sind vollständig.', english: 'Erweitertes Partizip-II-Attribut vor dem Nomen.', breakdown: 'Partizip II mit Ort und Zeit.' },
        { german: 'Steigende Mietpreise stellen viele Familien vor große Probleme.', english: 'Das Partizip I „steigend“ zeigt eine laufende Entwicklung.', breakdown: 'Partizip I (Entwicklung).' },
        { german: 'Das zu unterschreibende Formular liegt dem Schreiben bei.', english: '„zu“ + Partizip I zeigt etwas, das getan werden muss.', breakdown: 'zu + Partizip I.' }
      ],
      comparisons: [
        { concept: 'Relativsatz oder Partizipialattribut?', explanation: 'Gleiche Information, anderes Register. Der Relativsatz ist gesprochen und klar; das Partizipialattribut ist formell und dicht.' },
        { concept: 'Partizip I oder Partizip II im Attribut?', explanation: 'Partizip I = laufend/gleichzeitig. Partizip II = abgeschlossen oder passiv.' }
      ],
      quickSummary: [
        'Partizipialattribute stehen vor dem Nomen, zwischen Artikel und Nomen.',
        'Partizip I = laufende Handlung; Partizip II = abgeschlossen oder passiv.',
        '„zu“ + Partizip I = muss getan werden.',
        'Das Partizip bekommt die Adjektivendung nach Genus, Fall und Numerus des Nomens.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „das zu besprechende Thema“?', answer: 'Das Thema, das besprochen werden muss.', explanation: '„zu“ + Partizip I drückt eine Notwendigkeit aus — wie „müssen“ + Passiv.' },
        { question: 'Mach daraus einen Relativsatz: „der gut vorbereitete Vortrag“', answer: 'der Vortrag, der gut vorbereitet wurde', explanation: 'Partizip II „vorbereitet“ in einem Relativsatz mit passiver Bedeutung.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die von der Behörde ___ (ausstellen) Genehmigung gilt ein Jahr.', answer: 'ausgestellte', explanation: 'Partizip II von „ausstellen“ + Endung -e (feminin Nominativ, bestimmter Artikel).' },
        { sentence: 'Das noch ___ (lösen) Problem muss morgen besprochen werden.', answer: 'zu lösende', explanation: '„zu“ + Partizip I „lösend“ + Endung -e (neutral Nominativ).' }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz hat ein richtiges Partizipialattribut?',
          options: [
            'Der Bericht, auf dem Tisch liegend, ist neu.',
            'Der auf dem Tisch liegende Bericht ist neu.',
            'Der Bericht ist auf dem Tisch liegend neu.'
          ],
          correctIndex: 1,
          explanation: 'Partizipialattribute stehen vor dem Nomen; alle Ergänzungen liegen zwischen Artikel und Partizip.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Verdichte zu einem Partizipialattribut: „die Unterlagen, die von der Abteilung eingereicht wurden“', correctAnswer: 'die von der Abteilung eingereichten Unterlagen', explanation: 'Partizip II „eingereicht“ + erweitertes Attribut „von der Abteilung“ + Endung -en (Plural, bestimmt).' }
      ]
    },
    reviewCards: [
      { front: 'Partizip I im Attribut', back: 'Laufende, gleichzeitige Handlung. „der schlafende Hund“.' },
      { front: '„zu“ + Partizip I', back: 'Notwendigkeit: „muss getan werden“. „das zu lösende Problem“.' }
    ],
    relatedTopics: ['b2-relative-clauses-advanced', 'b2-passive-advanced', 'b2-formal-german']
  }),
];
