import { GrammarDepthMap } from '../grammarDepth';

/**
 * B2 depth, part 2: indirekte Rede, Nominalisierung, Präpositionen,
 * Verbmuster, formelles Deutsch, Adjektivendungen nach Mengenwörtern und
 * Partizipialkonstruktionen.
 *
 * Register per docs/german-only-plan.md §0a: explanation prose in B1 German,
 * example sentences at B2, `examples[].english` as the short German gloss.
 */
export const b2DepthStyle: GrammarDepthMap = {
  'b2-reported-speech': {
    detail: [
      'Den Konjunktiv I bildet man vom Infinitivstamm plus e: er sage, er komme, er habe, er könne.',
      'Nur sein ist unregelmäßig: ich sei, er sei, wir seien. In der 3. Person Singular fehlt das e.',
      'Für die Vergangenheit gibt es nur eine Form: habe oder sei plus Partizip II.',
      'Für die Zukunft nimmt man werde plus Infinitiv.',
      'Sieht der Konjunktiv I wie der Indikativ aus, weicht man auf den Konjunktiv II aus. Das betrifft vor allem den Plural.',
      'Eine Aufforderung gibt man mit solle wieder, eine Bitte mit möge.',
      'Auch indirekte Fragen gehören dazu: mit ob bei Ja/Nein-Fragen, sonst mit dem Fragewort.',
      'Achtung: Der Konjunktiv I sagt nichts über wahr oder falsch. Er zeigt nur, dass jemand anderes das gesagt hat.',
    ],
    patterns: [
      'Gegenwart: er sei · er habe · er komme · er könne',
      'Vergangenheit: er habe gesagt · er sei gekommen',
      'Zukunft: er werde prüfen · Aufforderung: er solle warten',
      'Indirekte Frage: …, ob … / …, wann …',
    ],
    tips: [
      'Prüfe jede Form: Unterscheidet sie sich vom Indikativ? Wenn nicht, nimm den Konjunktiv II.',
      'Es gibt nur eine Vergangenheitsform. Das macht die indirekte Rede leichter, als sie aussieht.',
    ],
    mistakes: [
      {
        mistake: 'Sie sagten, sie kommen später.',
        whyWrong: 'kommen ist hier gleich dem Indikativ, deshalb wird die Wiedergabe unklar.',
        correctForm: 'Sie sagten, sie kämen später.',
      },
      {
        mistake: 'Er fragte, ob kommt sie mit.',
        whyWrong: 'Die indirekte Frage ist ein Nebensatz, das Verb steht am Ende.',
        correctForm: 'Er fragte, ob sie mitkomme.',
      },
    ],
    examples: [
      { german: 'Die Sprecherin erklärte, die Prüfung sei bereits abgeschlossen.', english: 'Konjunktiv I in der Vergangenheit.', breakdown: 'sei + Partizip II.' },
      { german: 'Der Verband teilte mit, er werde die Zahlen im Herbst vorlegen.', english: 'Zukunft in der indirekten Rede.', breakdown: 'werde + Infinitiv.' },
      { german: 'Die Anwohner betonten, sie hätten davon nichts gewusst.', english: 'Ersatzform im Plural.', breakdown: 'hätten statt haben, sonst gleich dem Indikativ.' },
      { german: 'Der Arzt riet ihr, sie solle sich mehr schonen.', english: 'Aufforderung mit solle.', breakdown: 'solle gibt einen Rat wieder.' },
    ],
    comparisons: [
      {
        concept: 'Konjunktiv I oder Konjunktiv II?',
        explanation: 'Der Konjunktiv I ist die Grundform der indirekten Rede. Der Konjunktiv II springt nur ein, wenn der Konjunktiv I wie der Indikativ aussieht. Er drückt dann keine Distanz aus, sondern sorgt nur für Klarheit.',
      },
    ],
    summary: [
      'Konjunktiv I zeigt: Das hat jemand anderes gesagt.',
      'Bei Gleichheit mit dem Indikativ nimmt man den Konjunktiv II.',
    ],
    checks: [
      { question: 'Wie gibt man eine Aufforderung indirekt wieder?', answer: 'Mit solle', explanation: 'Er sagte, ich solle warten.' },
      { question: 'Welches Wort leitet eine indirekte Ja/Nein-Frage ein?', answer: 'ob', explanation: 'Er fragte, ob sie komme.' },
    ],
    choices: [
      {
        question: 'Ergänze: Er erklärte, die Prüfung ___ abgeschlossen.',
        options: ['ist', 'sei', 'wäre'],
        correctIndex: 1,
        explanation: 'Konjunktiv I ist die Grundform der indirekten Rede.',
      },
      {
        question: 'Warum heißt es „sie hätten" und nicht „sie haben"?',
        options: ['Weil es höflicher ist', 'Weil der Konjunktiv I hier wie der Indikativ aussieht', 'Weil der Plural immer Konjunktiv II nimmt'],
        correctIndex: 1,
        explanation: 'Die Ersatzform sorgt für Eindeutigkeit.',
      },
      {
        question: 'Ergänze: Die Firma teilte mit, sie ___ die Zahlen vorlegen.',
        options: ['wird', 'werde', 'würde'],
        correctIndex: 1,
        explanation: 'werde + Infinitiv gibt die Zukunft wieder.',
      },
      {
        question: 'Welcher Satz gibt eine indirekte Frage richtig wieder?',
        options: ['Er fragte, ob kommt sie mit.', 'Er fragte, ob sie mitkomme.', 'Er fragte, ob sie kommt mit.'],
        correctIndex: 1,
        explanation: 'Nebensatz: Das Verb steht am Ende.',
      },
      {
        question: 'Was zeigt der Konjunktiv I an?',
        options: ['Dass die Aussage falsch ist', 'Dass jemand anderes das gesagt hat', 'Dass der Sprecher zweifelt'],
        correctIndex: 1,
        explanation: 'Er markiert die Quelle, er bewertet nicht.',
      },
      {
        question: 'Wie viele Vergangenheitsformen hat der Konjunktiv I?',
        options: ['Eine', 'Zwei', 'Drei'],
        correctIndex: 0,
        explanation: 'habe oder sei plus Partizip II.',
      },
    ],
    blanks: [
      { sentence: 'Die Sprecherin erklärte, die Lage ___ stabil. (sein, Konjunktiv I)', answer: 'sei', explanation: '3. Person Singular ohne e.' },
      { sentence: 'Die Anwohner sagten, sie ___ nichts gewusst. (haben, Ersatzform)', answer: 'hätten', explanation: 'haben wäre gleich dem Indikativ, also Konjunktiv II.' },
      { sentence: 'Der Arzt riet ihr, sie ___ sich schonen. (sollen)', answer: 'solle', explanation: 'solle gibt eine Aufforderung wieder.' },
      { sentence: 'Er fragte, ___ der Termin noch frei sei. (Ja/Nein-Frage)', answer: 'ob', explanation: 'ob leitet die indirekte Ja/Nein-Frage ein.' },
    ],
    builds: [
      { prompt: 'Indirekt: „Die Prüfung ist abgeschlossen", erklärte sie.', correctAnswer: 'Sie erklärte, die Prüfung sei abgeschlossen.', explanation: 'Konjunktiv I mit sei.' },
      { prompt: 'Indirekt mit Ersatzform: „Wir wussten nichts davon", sagten die Anwohner.', correctAnswer: 'Die Anwohner sagten, sie hätten nichts davon gewusst.', explanation: 'hätten, weil haben gleich dem Indikativ wäre.' },
    ],
    cards: [
      { front: 'Konjunktiv I Vergangenheit', back: 'Nur eine Form: habe oder sei + Partizip II.' },
      { front: 'Wann Konjunktiv II?', back: 'Wenn der Konjunktiv I wie der Indikativ aussieht.' },
    ],
  },

  'b2-nominalization': {
    detail: [
      'Die häufigsten Endungen sind -ung, -heit, -keit, -schaft, -ion und -ität. Alle diese Nomen sind feminin.',
      'Jeder Infinitiv kann selbst zum Nomen werden. Er ist dann neutral und wird großgeschrieben: das Lesen, das Schreiben.',
      'Auch Adjektive werden zu Nomen. Sie behalten die Adjektivendung: der Kranke, die Kranke, etwas Neues.',
      'Nach etwas, nichts, viel und wenig steht das Adjektiv großgeschrieben mit -es: etwas Neues, nichts Wichtiges.',
      'Nominalstil verdichtet ganze Nebensätze zu einer Präpositionalphrase. Das ist die eigentliche Fähigkeit auf B2.',
      'Die Umwandlung folgt festen Paaren: weil → wegen, nachdem → nach, bevor → vor, obwohl → trotz, wenn → bei.',
      'Achtung: Zu viele Nomen hintereinander machen den Text schwer lesbar. Verdichte nur dort, wo es hilft.',
    ],
    patterns: [
      'Verb → Nomen: prüfen → die Prüfung · durchführen → die Durchführung',
      'Infinitiv als Nomen: das Lesen · das Schreiben (neutral)',
      'Nebensatz → Phrase: weil … → wegen + Genitiv · nachdem … → nach + Dativ',
    ],
    tips: [
      'Alle -ung-, -heit-, -keit- und -ion-Nomen sind feminin. Das spart viel Auswendiglernen.',
      'Lies deinen Satz laut. Stolperst du, ist er zu dicht gebaut.',
    ],
    mistakes: [
      {
        mistake: 'Wegen dem schlechten Wetter fiel das Spiel aus.',
        whyWrong: 'wegen verlangt im geschriebenen Deutsch den Genitiv.',
        correctForm: 'Wegen des schlechten Wetters fiel das Spiel aus.',
      },
      {
        mistake: 'Ich habe etwas neues gehört.',
        whyWrong: 'Nach etwas wird das Adjektiv großgeschrieben und endet auf -es.',
        correctForm: 'Ich habe etwas Neues gehört.',
      },
    ],
    examples: [
      { german: 'Nach Prüfung aller Unterlagen wurde der Antrag genehmigt.', english: 'nachdem-Satz als Phrase.', breakdown: 'nach + Dativ ersetzt den Nebensatz.' },
      { german: 'Trotz mehrfacher Nachfrage blieb eine Antwort aus.', english: 'obwohl-Satz als Phrase.', breakdown: 'trotz + Genitiv.' },
      { german: 'Das ständige Verschieben von Terminen ärgert die Kundschaft.', english: 'Infinitiv als Nomen, neutral.', breakdown: 'das Verschieben, großgeschrieben.' },
      { german: 'Bei Nichteinhaltung der Frist verfällt der Anspruch.', english: 'wenn-Satz als Phrase.', breakdown: 'bei + Dativ, typisch für Amtsdeutsch.' },
    ],
    comparisons: [
      {
        concept: 'Verbalstil oder Nominalstil?',
        explanation: 'Weil die Frist abgelaufen ist, … und Wegen Ablaufs der Frist … sagen dasselbe. Der erste Satz ist leichter zu lesen, der zweite kürzer und formeller. Gute Texte mischen beide.',
      },
    ],
    summary: [
      '-ung, -heit, -keit, -schaft, -ion, -ität sind alle feminin.',
      'Feste Paare: weil → wegen, nachdem → nach, obwohl → trotz, wenn → bei.',
    ],
    checks: [
      { question: 'Welches Genus hat ein Nomen auf -ung?', answer: 'Feminin', explanation: 'die Prüfung, die Durchführung, die Meinung.' },
      { question: 'Wie nominalisiert man einen wenn-Satz?', answer: 'Mit bei + Dativ', explanation: 'Bei Nichteinhaltung der Frist …' },
    ],
    choices: [
      {
        question: 'Welche Phrase ersetzt „nachdem alle Unterlagen geprüft wurden"?',
        options: ['Nach Prüfung aller Unterlagen', 'Wegen Prüfung aller Unterlagen', 'Trotz Prüfung aller Unterlagen'],
        correctIndex: 0,
        explanation: 'nachdem wird zu nach + Dativ.',
      },
      {
        question: 'Welches Genus hat „die Durchführung"?',
        options: ['Maskulin', 'Feminin', 'Neutral'],
        correctIndex: 1,
        explanation: 'Alle -ung-Nomen sind feminin.',
      },
      {
        question: 'Ergänze: Ich habe etwas ___ gehört.',
        options: ['neues', 'Neues', 'Neue'],
        correctIndex: 1,
        explanation: 'Nach etwas: großgeschrieben und mit -es.',
      },
      {
        question: 'Welches Genus hat ein Infinitiv als Nomen?',
        options: ['Maskulin', 'Feminin', 'Neutral'],
        correctIndex: 2,
        explanation: 'das Lesen, das Schreiben, das Verschieben.',
      },
      {
        question: 'Welche Präposition ersetzt „obwohl"?',
        options: ['wegen', 'trotz', 'bei'],
        correctIndex: 1,
        explanation: 'trotz + Genitiv drückt den Gegensatz aus.',
      },
      {
        question: 'Was ist das Risiko am Nominalstil?',
        options: ['Er ist grammatisch falsch', 'Der Text wird schwer lesbar', 'Er ist zu informell'],
        correctIndex: 1,
        explanation: 'Verdichtung kostet Verständlichkeit.',
      },
    ],
    blanks: [
      { sentence: '___ des schlechten Wetters fiel das Spiel aus. (weil)', answer: 'Wegen', explanation: 'wegen + Genitiv ersetzt den weil-Satz.' },
      { sentence: '___ mehrfacher Nachfrage kam keine Antwort. (obwohl)', answer: 'Trotz', explanation: 'trotz + Genitiv.' },
      { sentence: 'Die ___ der Frist ist zwingend. (einhalten)', answer: 'Einhaltung', explanation: 'Verb auf -ung, feminin.' },
      { sentence: 'Sie hat nichts ___ berichtet. (wichtig)', answer: 'Wichtiges', explanation: 'Nach nichts: groß und mit -es.' },
    ],
    builds: [
      { prompt: 'Verdichte: Nachdem alle Unterlagen geprüft wurden, kam die Zusage.', correctAnswer: 'Nach Prüfung aller Unterlagen kam die Zusage.', explanation: 'nachdem wird zu nach + Dativ.' },
      { prompt: 'Verdichte: Obwohl mehrfach nachgefragt wurde, kam keine Antwort.', correctAnswer: 'Trotz mehrfacher Nachfrage kam keine Antwort.', explanation: 'obwohl wird zu trotz + Genitiv.' },
    ],
    cards: [
      { front: 'Genus der -ung-Nomen', back: 'Immer feminin: die Prüfung, die Durchführung.' },
      { front: 'Vier feste Paare', back: 'weil → wegen · nachdem → nach · obwohl → trotz · wenn → bei.' },
    ],
  },

  'b2-prepositions-advanced': {
    detail: [
      'Die wichtigsten Genitivpräpositionen sind wegen, trotz, während, aufgrund, statt, innerhalb und außerhalb.',
      'Im Gespräch hört man nach wegen und trotz oft den Dativ. Im geschriebenen Deutsch bleibt der Genitiv die sichere Wahl.',
      'Steht ein Nomen ohne Artikel im Singular, weicht man aus: wegen Umbau, nicht wegen Umbaus.',
      'innerhalb und außerhalb können auch räumlich sein: innerhalb des Gebäudes, außerhalb der Stadt.',
      'Bei einem Verb mit fester Präposition gilt die Wechselregel nicht mehr. Der Fall ist dann fest.',
      'da(r)- ersetzt eine Sache nach einer Präposition: Ich verlasse mich darauf. Bei Personen bleibt die Präposition: auf ihn.',
      'Achtung: statt und während verlangen ebenfalls den Genitiv, auch wenn sie kurz sind.',
    ],
    patterns: [
      'Genitiv: wegen, trotz, während, aufgrund, statt, innerhalb, außerhalb',
      'Fest im Verb: warten auf + Akkusativ · Angst haben vor + Dativ',
      'Sache: darauf, damit, davon · Person: auf ihn, mit ihr, von ihm',
    ],
    tips: [
      'Beim Schreiben immer den Genitiv nehmen. Der Dativ gehört ins Gespräch.',
      'Kein Artikel im Singular? Dann bleibt das Nomen unverändert: wegen Umbau.',
    ],
    mistakes: [
      {
        mistake: 'Während dem Meeting klingelte mein Handy.',
        whyWrong: 'während verlangt den Genitiv.',
        correctForm: 'Während des Meetings klingelte mein Handy.',
      },
      {
        mistake: 'Ich freue mich auf darauf, dich zu sehen.',
        whyWrong: 'darauf enthält die Präposition schon; sie darf nicht doppelt stehen.',
        correctForm: 'Ich freue mich darauf, dich zu sehen.',
      },
    ],
    examples: [
      { german: 'Innerhalb der nächsten zwei Wochen erhalten Sie einen Bescheid.', english: 'innerhalb + Genitiv, zeitlich.', breakdown: 'Formelle Fristangabe.' },
      { german: 'Statt einer schriftlichen Antwort kam nur ein kurzer Anruf.', english: 'statt + Genitiv.', breakdown: 'statt einer Antwort, nicht statt eine.' },
      { german: 'Wegen Umbau bleibt die Filiale bis Freitag geschlossen.', english: 'Kein Artikel: Das Nomen bleibt unverändert.', breakdown: 'Typisch für Aushänge.' },
      { german: 'Wir müssen uns darauf verlassen, dass die Zahlen stimmen.', english: 'da(r)- als Platzhalter für den dass-Satz.', breakdown: 'sich verlassen auf + darauf.' },
    ],
    comparisons: [
      {
        concept: 'wegen des Wetters oder wegen dem Wetter?',
        explanation: 'Beides hört man. Der Genitiv gilt als Standard und gehört in jeden geschriebenen Text; der Dativ ist gesprochene Umgangssprache. In einer Prüfung schreibt man den Genitiv.',
      },
    ],
    summary: [
      'Sieben häufige Genitivpräpositionen — im Schreiben immer Genitiv.',
      'Bei festen Verbverbindungen ist der Fall fest, nicht beweglich.',
    ],
    checks: [
      { question: 'Welchen Fall verlangt „während"?', answer: 'Den Genitiv', explanation: 'während des Meetings.' },
      { question: 'Wie ersetzt man eine Sache nach einer Präposition?', answer: 'Mit da(r)- : darauf, damit, davon', explanation: 'Bei Personen bleibt die Präposition stehen.' },
    ],
    choices: [
      {
        question: 'Ergänze: Während ___ Meetings klingelte mein Handy.',
        options: ['dem', 'des', 'das'],
        correctIndex: 1,
        explanation: 'während + Genitiv.',
      },
      {
        question: 'Welche Präposition verlangt KEINEN Genitiv?',
        options: ['trotz', 'innerhalb', 'seit'],
        correctIndex: 2,
        explanation: 'seit ist eine Dativpräposition.',
      },
      {
        question: 'Was ist im geschriebenen Deutsch die sichere Wahl nach wegen?',
        options: ['Der Dativ', 'Der Genitiv', 'Der Akkusativ'],
        correctIndex: 1,
        explanation: 'Der Dativ gehört in die gesprochene Sprache.',
      },
      {
        question: 'Ergänze: Wir verlassen uns ___, dass die Zahlen stimmen.',
        options: ['auf', 'darauf', 'auf das'],
        correctIndex: 1,
        explanation: 'da(r)- steht als Platzhalter vor dem dass-Satz.',
      },
      {
        question: 'Wie sagt man es ohne Artikel?',
        options: ['wegen Umbaus', 'wegen Umbau', 'wegen dem Umbau'],
        correctIndex: 1,
        explanation: 'Ohne Artikel bleibt das Nomen im Singular unverändert.',
      },
      {
        question: 'Gilt bei „warten auf" die Wechselregel?',
        options: ['Ja, je nach Bewegung', 'Nein, der Fall ist fest', 'Nur im Passiv'],
        correctIndex: 1,
        explanation: 'warten auf steht immer mit dem Akkusativ.',
      },
    ],
    blanks: [
      { sentence: 'Innerhalb ___ nächsten Wochen kommt der Bescheid. (die Wochen)', answer: 'der', explanation: 'innerhalb + Genitiv Plural.' },
      { sentence: 'Statt ___ Antwort kam nur ein Anruf. (eine Antwort)', answer: 'einer', explanation: 'statt + Genitiv feminin.' },
      { sentence: 'Trotz ___ Wetters sind wir gefahren. (das Wetter)', answer: 'des', explanation: 'trotz + Genitiv neutrum.' },
      { sentence: 'Ich freue mich ___, dich bald zu sehen. (sich freuen auf)', answer: 'darauf', explanation: 'da(r)- als Platzhalter vor dem zu-Satz.' },
    ],
    builds: [
      { prompt: 'Formell: Weil das Wetter schlecht war, fiel das Spiel aus.', correctAnswer: 'Wegen des schlechten Wetters fiel das Spiel aus.', explanation: 'wegen + Genitiv.' },
      { prompt: 'Mit Platzhalter: Ich verlasse mich auf die Zahlen.', correctAnswer: 'Ich verlasse mich darauf, dass die Zahlen stimmen.', explanation: 'darauf kündigt den dass-Satz an.' },
    ],
    cards: [
      { front: 'Sieben Genitivpräpositionen', back: 'wegen, trotz, während, aufgrund, statt, innerhalb, außerhalb.' },
      { front: 'Sache oder Person?', back: 'Sache: darauf, damit · Person: auf ihn, mit ihr.' },
    ],
  },

  'b2-verb-patterns-advanced': {
    detail: [
      'Valenz heißt: Jedes Verb bestimmt selbst, wie viele und welche Ergänzungen es braucht.',
      'Manche Verben brauchen nur ein Subjekt, andere ein Objekt, wieder andere eine feste Präposition.',
      'Nach vielen Verben kann ein dass-Satz oder ein zu-Infinitiv folgen.',
      'Der zu-Infinitiv geht nur, wenn beide Teile dasselbe Subjekt haben: Ich hoffe, bald zu kommen.',
      'Sind die Subjekte verschieden, braucht man den dass-Satz: Ich hoffe, dass du bald kommst.',
      'Bei einem Verb mit fester Präposition kündigt da(r)- den Nebensatz an: Ich rechne damit, dass …',
      'Achtung: Modalverben, werden, sehen, hören und lassen nehmen nie ein zu.',
    ],
    patterns: [
      'Gleiches Subjekt: Verb + zu + Infinitiv',
      'Anderes Subjekt: Verb + dass-Satz',
      'Feste Präposition: Verb + da(r)-, dass …',
    ],
    tips: [
      'Nenne beide Subjekte, bevor du wählst. Gleich? Dann die kürzere zu-Form.',
      'Notiere jedes neue Verb mit seinem ganzen Rahmen, nicht nur mit der Bedeutung.',
    ],
    mistakes: [
      {
        mistake: 'Ich hoffe, dass bald zu kommen.',
        whyWrong: 'dass und zu-Infinitiv lassen sich nicht mischen.',
        correctForm: 'Ich hoffe, bald zu kommen.',
      },
      {
        mistake: 'Ich rechne, dass die Kosten steigen.',
        whyWrong: 'rechnen mit braucht den Platzhalter damit vor dem dass-Satz.',
        correctForm: 'Ich rechne damit, dass die Kosten steigen.',
      },
    ],
    examples: [
      { german: 'Das Unternehmen weigerte sich, die Unterlagen herauszugeben.', english: 'Gleiches Subjekt, also zu-Infinitiv.', breakdown: 'zu steht im trennbaren Verb.' },
      { german: 'Wir gehen davon aus, dass die Frist eingehalten wird.', english: 'Feste Präposition plus Platzhalter.', breakdown: 'ausgehen von → davon, dass …' },
      { german: 'Sie bat mich darum, den Bericht zu überarbeiten.', english: 'bitten um + darum + zu-Infinitiv.', breakdown: 'Zwei Subjekte, aber der zu-Satz bezieht sich auf mich.' },
      { german: 'Man hörte ihn kommen, noch bevor die Tür aufging.', english: 'hören nimmt kein zu.', breakdown: 'Reiner Infinitiv nach hören.' },
    ],
    comparisons: [
      {
        concept: 'dass-Satz oder zu-Infinitiv?',
        explanation: 'Beide geben denselben Inhalt wieder. Der zu-Infinitiv ist kürzer, geht aber nur bei gleichem Subjekt. Bei verschiedenen Subjekten bleibt nur der dass-Satz.',
      },
    ],
    summary: [
      'Gleiches Subjekt → zu-Infinitiv, anderes Subjekt → dass-Satz.',
      'Feste Präposition → da(r)- kündigt den Nebensatz an.',
    ],
    checks: [
      { question: 'Wann geht der zu-Infinitiv?', answer: 'Nur bei gleichem Subjekt', explanation: 'Sonst braucht man den dass-Satz.' },
      { question: 'Welche Verben nehmen nie ein zu?', answer: 'Modalverben, werden, sehen, hören, lassen', explanation: 'Ich muss gehen. Ich lasse es reparieren.' },
    ],
    choices: [
      {
        question: 'Welche Form passt bei gleichem Subjekt?',
        options: ['Ich hoffe, dass bald zu kommen.', 'Ich hoffe, bald zu kommen.', 'Ich hoffe zu, bald kommen.'],
        correctIndex: 1,
        explanation: 'Gleiches Subjekt, also der zu-Infinitiv allein.',
      },
      {
        question: 'Ergänze: Wir rechnen ___, dass die Kosten steigen.',
        options: ['darauf', 'damit', 'davon'],
        correctIndex: 1,
        explanation: 'rechnen mit → damit.',
      },
      {
        question: 'Welche Form brauchst du bei verschiedenen Subjekten?',
        options: ['zu-Infinitiv', 'dass-Satz', 'Beides möglich'],
        correctIndex: 1,
        explanation: 'Der zu-Infinitiv hat kein eigenes Subjekt.',
      },
      {
        question: 'Ergänze: Sie weigerte sich, die Akten ___. (herausgeben)',
        options: ['herauszugeben', 'zu herausgeben', 'herausgeben'],
        correctIndex: 0,
        explanation: 'Bei trennbaren Verben steht zu im Wort.',
      },
      {
        question: 'Welches Verb nimmt KEIN zu?',
        options: ['versuchen', 'lassen', 'hoffen'],
        correctIndex: 1,
        explanation: 'Ich lasse das Auto reparieren.',
      },
      {
        question: 'Ergänze: Wir gehen ___ aus, dass alles klappt.',
        options: ['darauf', 'davon', 'damit'],
        correctIndex: 1,
        explanation: 'ausgehen von → davon.',
      },
    ],
    blanks: [
      { sentence: 'Ich hoffe, bald ___ kommen.', answer: 'zu', explanation: 'Gleiches Subjekt, also zu-Infinitiv.' },
      { sentence: 'Wir rechnen ___, dass die Preise steigen. (rechnen mit)', answer: 'damit', explanation: 'Platzhalter vor dem dass-Satz.' },
      { sentence: 'Sie weigerte sich, die Akten ___. (herausgeben)', answer: 'herauszugeben', explanation: 'zu steht im trennbaren Verb.' },
      { sentence: 'Ich muss morgen früh ___. (aufstehen, ohne zu)', answer: 'aufstehen', explanation: 'Nach einem Modalverb steht kein zu.' },
    ],
    builds: [
      { prompt: 'Gleiches Subjekt: Ich hoffe. Ich komme bald.', correctAnswer: 'Ich hoffe, bald zu kommen.', explanation: 'Der zu-Infinitiv ist die kürzere Form.' },
      { prompt: 'Mit Platzhalter: Wir rechnen mit steigenden Kosten.', correctAnswer: 'Wir rechnen damit, dass die Kosten steigen.', explanation: 'damit kündigt den dass-Satz an.' },
    ],
    cards: [
      { front: 'zu-Infinitiv oder dass-Satz?', back: 'Gleiches Subjekt → zu · anderes Subjekt → dass.' },
      { front: 'Verben ohne zu', back: 'Modalverben, werden, sehen, hören, lassen.' },
    ],
  },

  'b2-formal-german': {
    detail: [
      'Register heißt: Die Sprache passt zur Situation. Eine Mail an eine Behörde klingt anders als eine an Freunde.',
      'Formelles Deutsch nutzt gern das Passiv, weil der Vorgang wichtiger ist als die Person.',
      'Es nutzt den Nominalstil und Genitivpräpositionen, um Sätze kurz und sachlich zu halten.',
      'Höfliche Bitten stehen im Konjunktiv II: Ich wäre Ihnen dankbar, wenn Sie … könnten.',
      'Viele Alltagswörter haben eine formelle Entsprechung: kriegen wird erhalten, machen wird durchführen, reden wird sich austauschen.',
      'Feste Formeln tragen den Brief: Sehr geehrte Frau …, Mit freundlichen Grüßen, Vielen Dank im Voraus.',
      'Achtung: Formell heißt nicht kompliziert. Ein klarer kurzer Satz bleibt auch im Amtsdeutsch gut.',
    ],
    patterns: [
      'Anrede: Sehr geehrte Frau … / Sehr geehrter Herr …',
      'Bitte: Ich wäre Ihnen dankbar, wenn Sie … könnten.',
      'Gruß: Mit freundlichen Grüßen',
      'kriegen → erhalten · machen → durchführen · fragen → sich erkundigen',
    ],
    tips: [
      'Kennst du den Namen nicht, schreibe: Sehr geehrte Damen und Herren.',
      'Prüfe am Ende, ob du irgendwo du statt Sie geschrieben hast.',
    ],
    mistakes: [
      {
        mistake: 'Hallo Frau Hoffmann, ich brauch die Unterlagen bis morgen.',
        whyWrong: 'Anrede und Wortwahl gehören in eine private Nachricht, nicht in eine Geschäftsmail.',
        correctForm: 'Sehr geehrte Frau Hoffmann, ich benötige die Unterlagen bis morgen.',
      },
      {
        mistake: 'Mit freundlichen Grüßen,',
        whyWrong: 'Nach der Grußformel steht kein Komma.',
        correctForm: 'Mit freundlichen Grüßen',
      },
    ],
    examples: [
      { german: 'Sehr geehrte Damen und Herren, hiermit bewerbe ich mich um die ausgeschriebene Stelle.', english: 'Anrede ohne Namen plus feste Wendung.', breakdown: 'hiermit ist typisch für den ersten Satz.' },
      { german: 'Für Rückfragen stehe ich Ihnen gerne zur Verfügung.', english: 'Feste Schlussformel vor dem Gruß.', breakdown: 'zur Verfügung stehen + Dativ.' },
      { german: 'Wir bitten Sie, den Betrag bis zum 15. des Monats zu überweisen.', english: 'Bitte mit zu-Infinitiv.', breakdown: 'bitten + Akkusativ + zu-Infinitiv.' },
      { german: 'Über eine kurze Rückmeldung würde ich mich sehr freuen.', english: 'Konjunktiv II macht die Bitte weicher.', breakdown: 'würde + sich freuen über.' },
    ],
    comparisons: [
      {
        concept: 'Formell oder unhöflich kurz?',
        explanation: 'Schicken Sie mir das Formular klingt knapp und fordernd. Könnten Sie mir das Formular zusenden? fragt dasselbe und lässt dem Gegenüber die Wahl. Formell heißt vor allem: rücksichtsvoll.',
      },
    ],
    summary: [
      'Passiv, Nominalstil und Konjunktiv II tragen das formelle Register.',
      'Feste Formeln für Anrede, Bitte und Gruß lernt man als Block.',
    ],
    checks: [
      { question: 'Wie schreibst du die Anrede ohne Namen?', answer: 'Sehr geehrte Damen und Herren', explanation: 'Standard, wenn der Empfänger unbekannt ist.' },
      { question: 'Steht nach „Mit freundlichen Grüßen" ein Komma?', answer: 'Nein', explanation: 'Danach folgt direkt der Name.' },
    ],
    choices: [
      {
        question: 'Welche Anrede gehört in eine Bewerbung ohne Ansprechpartner?',
        options: ['Hallo zusammen', 'Sehr geehrte Damen und Herren', 'Liebe Leute'],
        correctIndex: 1,
        explanation: 'Die Standardanrede, wenn kein Name bekannt ist.',
      },
      {
        question: 'Was ist die formelle Entsprechung von „kriegen"?',
        options: ['bekommen', 'erhalten', 'holen'],
        correctIndex: 1,
        explanation: 'erhalten gehört ins geschriebene, formelle Register.',
      },
      {
        question: 'Welche Bitte ist am höflichsten?',
        options: ['Schicken Sie mir das Formular.', 'Könnten Sie mir das Formular zusenden?', 'Ich brauche das Formular.'],
        correctIndex: 1,
        explanation: 'Der Konjunktiv II lässt dem Gegenüber die Wahl.',
      },
      {
        question: 'Welcher Satz passt ans Ende einer Geschäftsmail?',
        options: ['Meld dich mal.', 'Für Rückfragen stehe ich gerne zur Verfügung.', 'Bis dann!'],
        correctIndex: 1,
        explanation: 'Feste Schlussformel vor dem Gruß.',
      },
      {
        question: 'Warum nutzt formelles Deutsch oft das Passiv?',
        options: ['Weil es kürzer ist', 'Weil der Vorgang wichtiger ist als die Person', 'Weil es leichter ist'],
        correctIndex: 1,
        explanation: 'Der Handelnde muss nicht genannt werden.',
      },
      {
        question: 'Was heißt „formell" NICHT?',
        options: ['Rücksichtsvoll', 'Sachlich', 'Möglichst kompliziert'],
        correctIndex: 2,
        explanation: 'Ein klarer kurzer Satz bleibt auch formell gut.',
      },
    ],
    blanks: [
      { sentence: 'Sehr ___ Damen und Herren, (Anrede ohne Namen)', answer: 'geehrte', explanation: 'Feste Formel.' },
      { sentence: 'Für Rückfragen stehe ich Ihnen gerne ___ Verfügung.', answer: 'zur', explanation: 'zur Verfügung stehen, feste Wendung.' },
      { sentence: 'Wir ___ Sie, den Betrag zu überweisen. (bitten)', answer: 'bitten', explanation: 'bitten + Akkusativ + zu-Infinitiv.' },
      { sentence: 'Wir haben Ihre Anfrage ___. (kriegen, formell)', answer: 'erhalten', explanation: 'erhalten ersetzt kriegen im formellen Register.' },
    ],
    builds: [
      { prompt: 'Formell bitten: Schicken Sie mir bitte das Formular.', correctAnswer: 'Könnten Sie mir bitte das Formular zusenden?', explanation: 'Konjunktiv II plus zusenden statt schicken.' },
      { prompt: 'Formeller Schluss vor dem Gruß.', correctAnswer: 'Für Rückfragen stehe ich Ihnen gerne zur Verfügung.', explanation: 'Feste Schlussformel.' },
    ],
    cards: [
      { front: 'Anrede ohne Namen', back: 'Sehr geehrte Damen und Herren — und danach ein Komma.' },
      { front: 'Drei formelle Ersetzungen', back: 'kriegen → erhalten · machen → durchführen · fragen → sich erkundigen.' },
    ],
  },

  'b2-adjective-declension-quantifiers': {
    detail: [
      'Die Frage ist immer dieselbe: Wirkt das Mengenwort wie ein Artikel oder nicht?',
      'alle, beide, sämtliche, diese und die Possessivartikel wirken wie ein Artikel. Danach endet das Adjektiv auf -en.',
      'viele, wenige, einige, mehrere, andere und etliche wirken nicht wie ein Artikel. Danach endet das Adjektiv im Nominativ und Akkusativ auf -e.',
      'Im Dativ endet das Adjektiv nach diesen Wörtern auf -en: mit vielen guten Gründen.',
      'Das Mengenwort selbst bekommt dieselbe Endung wie das Adjektiv: viele gute Gründe, mehrere wichtige Fragen.',
      'Nach etwas, nichts, viel und wenig steht das Adjektiv großgeschrieben mit -es: etwas Wichtiges.',
      'Achtung: viel und wenig ohne Endung stehen vor unzählbaren Nomen: viel Zeit, wenig Geld.',
    ],
    patterns: [
      'Wie ein Artikel: alle, beide, sämtliche, diese → Adjektiv auf -en',
      'Nicht wie ein Artikel: viele, wenige, einige, mehrere, andere → Adjektiv auf -e',
      'Dativ nach beiden Gruppen: -en',
      'etwas/nichts/viel/wenig + großgeschriebenes Adjektiv auf -es',
    ],
    tips: [
      'Merke dir ein Beispiel pro Gruppe: alle wichtigen Fragen gegen viele wichtige Fragen.',
      'Das Mengenwort und das Adjektiv reimen sich auf dieselbe Endung.',
    ],
    mistakes: [
      {
        mistake: 'alle wichtige Dokumente',
        whyWrong: 'alle wirkt wie ein Artikel, deshalb endet das Adjektiv auf -en.',
        correctForm: 'alle wichtigen Dokumente',
      },
      {
        mistake: 'viele wichtigen Gründe',
        whyWrong: 'viele wirkt nicht wie ein Artikel, deshalb endet das Adjektiv auf -e.',
        correctForm: 'viele wichtige Gründe',
      },
    ],
    examples: [
      { german: 'Alle erforderlichen Nachweise wurden fristgerecht eingereicht.', english: 'alle wirkt wie ein Artikel: -en.', breakdown: 'alle + erforderlichen.' },
      { german: 'Mehrere unabhängige Studien kommen zum selben Ergebnis.', english: 'mehrere wirkt nicht wie ein Artikel: -e.', breakdown: 'mehrere + unabhängige.' },
      { german: 'Mit vielen guten Argumenten überzeugte sie das Gremium.', english: 'Dativ: immer -en.', breakdown: 'mit vielen guten.' },
      { german: 'In dem Bericht steht wenig Neues.', english: 'wenig + großgeschriebenes Adjektiv auf -es.', breakdown: 'wenig Neues.' },
    ],
    comparisons: [
      {
        concept: 'alle wichtigen gegen viele wichtige',
        explanation: 'Beide Male steht dasselbe Adjektiv vor demselben Nomen. Nur das Mengenwort entscheidet: alle verhält sich wie der Artikel die, viele verhält sich wie gar kein Artikel — und das Adjektiv muss die fehlende Information übernehmen.',
      },
    ],
    summary: [
      'alle, beide, diese → -en · viele, einige, mehrere → -e.',
      'Im Dativ immer -en, in beiden Gruppen.',
    ],
    checks: [
      { question: 'Wie heißt es richtig: alle wichtige oder alle wichtigen Dokumente?', answer: 'alle wichtigen Dokumente', explanation: 'alle wirkt wie ein Artikel.' },
      { question: 'Welche Endung steht nach etwas?', answer: 'Großgeschrieben mit -es', explanation: 'etwas Wichtiges.' },
    ],
    choices: [
      {
        question: 'Welche Form ist richtig?',
        options: ['viele wichtigen Gründe', 'viele wichtige Gründe', 'viele wichtiger Gründe'],
        correctIndex: 1,
        explanation: 'viele wirkt nicht wie ein Artikel: -e.',
      },
      {
        question: 'Und welche Form ist nach „alle" richtig?',
        options: ['alle erforderliche Nachweise', 'alle erforderlichen Nachweise', 'alle erforderlicher Nachweise'],
        correctIndex: 1,
        explanation: 'alle wirkt wie ein Artikel: -en.',
      },
      {
        question: 'Ergänze: mit mehreren gut___ Argumenten',
        options: ['e', 'en', 'er'],
        correctIndex: 1,
        explanation: 'Im Dativ endet das Adjektiv immer auf -en.',
      },
      {
        question: 'Welches Wort wirkt NICHT wie ein Artikel?',
        options: ['beide', 'sämtliche', 'einige'],
        correctIndex: 2,
        explanation: 'Nach einige endet das Adjektiv auf -e.',
      },
      {
        question: 'Ergänze: Es steht wenig ___ im Bericht. (neu)',
        options: ['neue', 'Neues', 'neuen'],
        correctIndex: 1,
        explanation: 'Nach wenig: groß und mit -es.',
      },
      {
        question: 'Wann steht viel ohne Endung?',
        options: ['Vor Plural', 'Vor unzählbaren Nomen', 'Nie'],
        correctIndex: 1,
        explanation: 'viel Zeit, viel Geld, viel Arbeit.',
      },
    ],
    blanks: [
      { sentence: 'Beide beteiligt___ Firmen haben zugestimmt.', answer: 'en', explanation: 'beide wirkt wie ein Artikel, also -en.' },
      { sentence: 'Mehrere unabhängig___ Studien bestätigen das.', answer: 'e', explanation: 'mehrere wirkt nicht wie ein Artikel.' },
      { sentence: 'Mit viel___ guten Argumenten überzeugte sie alle. (Dativ)', answer: 'en', explanation: 'Im Dativ endet beides auf -en.' },
      { sentence: 'Der Bericht enthält nichts ___. (wichtig)', answer: 'Wichtiges', explanation: 'Nach nichts: groß und mit -es.' },
    ],
    builds: [
      { prompt: 'Mit alle: erforderliche Nachweise fehlen.', correctAnswer: 'Alle erforderlichen Nachweise fehlen.', explanation: 'alle verlangt -en.' },
      { prompt: 'Mit mehrere: unabhängige Studien bestätigen das.', correctAnswer: 'Mehrere unabhängige Studien bestätigen das.', explanation: 'mehrere verlangt -e.' },
    ],
    cards: [
      { front: 'Die eine Frage', back: 'Wirkt das Mengenwort wie ein Artikel? Ja → -en, nein → -e.' },
      { front: 'Im Dativ', back: 'Immer -en, egal welche Gruppe.' },
    ],
  },

  'b2-participle-constructions-formal': {
    detail: [
      'Ein erweitertes Attribut kann lang sein. Der Trick beim Lesen ist immer derselbe.',
      'Such zuerst den Artikel, dann das Nomen ganz am Ende — und lies erst danach, was dazwischen steht.',
      'Aus der von der Behörde vor zwei Wochen ausgestellten Bescheinigung wird so: die Bescheinigung, die … ausgestellt wurde.',
      'Partizip I zeigt eine gleichzeitige, aktive Handlung: die steigenden Kosten = die Kosten, die steigen.',
      'Partizip II zeigt eine abgeschlossene, passive Handlung: die geprüften Anträge = die Anträge, die geprüft wurden.',
      'zu + Partizip I zeigt eine Notwendigkeit im Passiv: die zu prüfenden Anträge = die Anträge, die geprüft werden müssen.',
      'Achtung: Diese Formen gehören in geschriebene Texte. Im Gespräch klingt der Relativsatz natürlicher.',
    ],
    patterns: [
      'Artikel + [alle Ergänzungen] + Partizip + Endung + Nomen',
      'Lesestrategie: Artikel → Nomen → Mitte',
      'Partizip I aktiv · Partizip II passiv · zu + Partizip I notwendig',
    ],
    tips: [
      'Lös jedes Attribut im Kopf in einen Relativsatz auf. Dann siehst du die Bedeutung sofort.',
      'Beim Schreiben lieber ein kurzes Attribut als ein langes. Lesbarkeit schlägt Dichte.',
    ],
    mistakes: [
      {
        mistake: 'die von der Behörde ausgestellt Bescheinigung',
        whyWrong: 'Das Partizip braucht die Adjektivendung.',
        correctForm: 'die von der Behörde ausgestellte Bescheinigung',
      },
      {
        mistake: 'die zu prüfende Anträge',
        whyWrong: 'Im Plural endet das Partizip auf -en.',
        correctForm: 'die zu prüfenden Anträge',
      },
    ],
    examples: [
      { german: 'Die vom Amt geforderten Nachweise liegen inzwischen vor.', english: 'Partizip II, passiv und abgeschlossen.', breakdown: '= die Nachweise, die gefordert wurden.' },
      { german: 'Die in den letzten Jahren stark gestiegenen Mieten belasten viele Haushalte.', english: 'Langes Attribut mit Zeitangabe.', breakdown: 'Artikel — Mieten — dann die Mitte lesen.' },
      { german: 'Die noch zu klärenden Fragen stehen auf der Tagesordnung.', english: 'zu + Partizip I: Notwendigkeit.', breakdown: '= die geklärt werden müssen.' },
      { german: 'Die ständig wachsende Zahl der Anfragen überfordert das Team.', english: 'Partizip I, aktiv und gleichzeitig.', breakdown: '= die Zahl, die wächst.' },
    ],
    comparisons: [
      {
        concept: 'Attribut oder Relativsatz?',
        explanation: 'Beide sagen dasselbe. Das Attribut ist kürzer und wirkt sachlicher, der Relativsatz ist leichter zu lesen. In einer Mail nimmt man den Relativsatz, in einem Bericht das Attribut.',
      },
    ],
    summary: [
      'Lesestrategie: Artikel, dann Nomen, dann die Mitte.',
      'Partizip I aktiv, Partizip II passiv, zu + Partizip I notwendig.',
    ],
    checks: [
      { question: 'Wie liest man ein langes Attribut?', answer: 'Erst Artikel und Nomen, dann die Mitte', explanation: 'So findet man sofort, worum es geht.' },
      { question: 'Was bedeutet „die zu klärenden Fragen"?', answer: 'Die Fragen, die geklärt werden müssen', explanation: 'zu + Partizip I zeigt Notwendigkeit.' },
    ],
    choices: [
      {
        question: 'Was bedeutet „die vom Amt geforderten Nachweise"?',
        options: ['Die Nachweise, die das Amt fordert', 'Die Nachweise, die gefordert wurden', 'Die Nachweise, die zu fordern sind'],
        correctIndex: 1,
        explanation: 'Partizip II ist passiv und abgeschlossen.',
      },
      {
        question: 'Ergänze: die in den letzten Jahren stark gestiegen___ Mieten',
        options: ['e', 'en', 'er'],
        correctIndex: 1,
        explanation: 'Plural nach die verlangt -en.',
      },
      {
        question: 'Welches Attribut ist aktiv und gleichzeitig?',
        options: ['die geprüften Anträge', 'die wachsende Zahl', 'die zu prüfenden Anträge'],
        correctIndex: 1,
        explanation: 'Partizip I: Die Zahl wächst selbst.',
      },
      {
        question: 'Wo beginnt man beim Lesen eines langen Attributs?',
        options: ['Bei der ersten Ergänzung', 'Beim Artikel und dem Nomen', 'Beim Partizip'],
        correctIndex: 1,
        explanation: 'Der Rahmen zuerst, dann die Mitte.',
      },
      {
        question: 'Welche Form gehört eher ins Gespräch?',
        options: ['Das erweiterte Attribut', 'Der Relativsatz', 'Beide gleich'],
        correctIndex: 1,
        explanation: 'Attribute sind typisch für geschriebene Texte.',
      },
      {
        question: 'Mach einen Relativsatz aus „die geprüften Unterlagen".',
        options: ['die Unterlagen, die prüfen', 'die Unterlagen, die geprüft wurden', 'die Unterlagen, die zu prüfen sind'],
        correctIndex: 1,
        explanation: 'Partizip II wird zum Passiv.',
      },
    ],
    blanks: [
      { sentence: 'Die vom Amt gefordert___ Nachweise liegen vor.', answer: 'en', explanation: 'Plural nach die: -en.' },
      { sentence: 'Die ständig wachsend___ Zahl der Anfragen überfordert uns.', answer: 'e', explanation: 'Feminin Nominativ nach die: -e.' },
      { sentence: 'Die noch zu ___ Fragen kommen morgen dran. (klären)', answer: 'klärenden', explanation: 'zu + Partizip I mit Pluralendung.' },
      { sentence: 'Der gestern ___ Vertrag liegt im Büro. (unterschreiben)', answer: 'unterschriebene', explanation: 'Partizip II, maskulin Nominativ: -e.' },
    ],
    builds: [
      { prompt: 'Kürze: die Nachweise, die das Amt gefordert hat', correctAnswer: 'die vom Amt geforderten Nachweise', explanation: 'Partizip II als Attribut, Plural auf -en.' },
      { prompt: 'Kürze: die Fragen, die noch geklärt werden müssen', correctAnswer: 'die noch zu klärenden Fragen', explanation: 'zu + Partizip I zeigt die Notwendigkeit.' },
    ],
    cards: [
      { front: 'Lesestrategie für lange Attribute', back: 'Artikel → Nomen am Ende → dann erst die Mitte.' },
      { front: 'Drei Partizipformen', back: 'Partizip I aktiv · Partizip II passiv · zu + Partizip I notwendig.' },
    ],
  },
};
