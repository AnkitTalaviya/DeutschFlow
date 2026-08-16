import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

/**
 * B2, part 6 — precision instead of vielleicht.
 *
 * The word-level half of expressing certainty: the adverbs, the Konjunktiv II
 * hedges and the formal frames that replace a learner's one all-purpose
 * "vielleicht". b2-subjektive-modalverben covers the modal verbs themselves, so
 * this topic points at it rather than teaching them twice.
 *
 * Carries the full practice load the adapter allows: 20 / 20 / 10.
 *
 * German only, explanation prose in B1 German with examples at B2, per §0a.
 */
export const b2GrammarPart6: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-vermutung-praezise',
    category: 'Register & Style',
    title: 'Statt vielleicht — Sicherheit genau ausdrücken',
    shortDescription: 'wohl, dürfte, müsste, anscheinend: für jede Stufe der Sicherheit ein eigenes Wort.',
    whyItMatters: 'vielleicht sagt nur, dass etwas offen ist. Auf B2 wird erwartet, dass man zeigt, wie sicher man ist — und vielleicht kann das nicht.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b2-subjektive-modalverben'],
    tags: ['vermutung', 'sicherheit', 'adverbien', 'register'],
    lesson: {
      overview: 'vielleicht ist nicht falsch, aber es ist die schwächste Form. Deutsch hat für jede Stufe der Sicherheit ein eigenes Wort.',
      coreRule: 'Wähle das Wort nach deiner Sicherheit: bestimmt ganz oben, wohl und dürfte in der Mitte, könnte und eventuell unten.',
      detailedExplanation: [
        'Die Skala von oben nach unten: zweifellos, bestimmt, höchstwahrscheinlich, wohl, vermutlich, möglicherweise, eventuell, kaum.',
        'wohl ist der einfachste Ersatz für vielleicht und klingt sofort erwachsener: Er ist wohl schon weg.',
        'dürfte nennt eine begründete Schätzung: Die Reparatur dürfte dreihundert Euro kosten.',
        'müsste nennt eine logische Erwartung: Der Zug müsste in zwei Minuten kommen.',
        'Der Unterschied ist klein, aber hörbar: dürfte schätzt, müsste rechnet.',
        'Beide stehen im Konjunktiv II und klingen dadurch höflicher als eine feste Aussage.',
        'offenbar und anscheinend stützen sich auf etwas Sichtbares: Anscheinend ist niemand zu Hause.',
        'scheinbar heißt das Gegenteil: Es sieht so aus, ist aber nicht so.',
        'angeblich gibt eine fremde Behauptung wieder und geht auf Abstand dazu.',
        'voraussichtlich gehört zu Plänen und Terminen, nicht zu Vermutungen über Menschen.',
        'kaum und schwerlich sagen, dass etwas fast ausgeschlossen ist.',
        'Im Bericht und in der Mail schreibt man vermutlich oder dürfte, nicht vielleicht.',
        'Ganz formell geht auch ein Satz: Es ist davon auszugehen, dass die Kosten steigen.',
        'Achtung: Eine Vermutung pro Satz genügt. vielleicht könnte möglicherweise wirkt unsicher, nicht vorsichtig.',
        'Achtung: eventuell heißt möglicherweise. Es heißt nicht endlich und nicht schließlich.',
      ],
      structurePatterns: [
        'Hoch: zweifellos · bestimmt · höchstwahrscheinlich',
        'Mitte: wohl · dürfte · vermutlich · offenbar',
        'Niedrig: könnte · möglicherweise · eventuell',
        'Fast ausgeschlossen: kaum · schwerlich',
        'Formell: Es ist davon auszugehen, dass …',
      ],
      memoryTips: [
        'Ersetze vielleicht zuerst durch wohl. Ein Wort, und der Satz klingt sofort anders.',
        'dürfte schätzt eine Zahl, müsste zieht einen Schluss aus etwas Bekanntem.',
        'anscheinend stimmt meistens, scheinbar stimmt gerade nicht.',
        'Frag dich vor jedem Satz: Wie sicher bin ich wirklich? Danach wählst du das Wort.',
      ],
      commonMistakes: [
        {
          mistake: 'Vielleicht könnte das möglicherweise ein Problem sein.',
          whyWrong: 'Drei Vermutungen in einem Satz. Das wirkt unsicher, nicht vorsichtig.',
          correctForm: 'Das könnte ein Problem sein.',
        },
        {
          mistake: 'Scheinbar ist niemand zu Hause, es ist überall dunkel.',
          whyWrong: 'scheinbar sagt, dass der Eindruck falsch ist. Hier stimmt der Eindruck aber.',
          correctForm: 'Anscheinend ist niemand zu Hause, es ist überall dunkel.',
        },
        {
          mistake: 'Sehr geehrte Frau Berger, vielleicht kommen die Zahlen nächste Woche.',
          whyWrong: 'vielleicht ist für eine formelle Mail zu locker und klingt planlos.',
          correctForm: 'Sehr geehrte Frau Berger, die Zahlen dürften nächste Woche vorliegen.',
        },
        {
          mistake: 'Die Sitzung beginnt eventuell um neun. (Der Termin steht fest.)',
          whyWrong: 'Bei einem festen Plan gehört voraussichtlich hin, nicht eventuell.',
          correctForm: 'Die Sitzung beginnt voraussichtlich um neun.',
        },
      ],
      examples: [
        { german: 'Er ist wohl schon nach Hause gegangen.', english: 'wohl statt vielleicht.', breakdown: 'Die einfachste Aufwertung.' },
        { german: 'Die Reparatur dürfte um die dreihundert Euro kosten.', english: 'dürfte schätzt einen Wert.', breakdown: 'Typisch für Preise und Prognosen.' },
        { german: 'Der Zug müsste jeden Moment einfahren.', english: 'müsste zieht einen Schluss.', breakdown: 'Aus dem Fahrplan gerechnet.' },
        { german: 'Anscheinend hat niemand die Mail gelesen.', english: 'anscheinend stützt sich auf einen Hinweis.', breakdown: 'Der Eindruck stimmt wahrscheinlich.' },
        { german: 'Er hörte scheinbar aufmerksam zu, dachte aber an etwas anderes.', english: 'scheinbar: der Eindruck täuscht.', breakdown: 'Genau das Gegenteil.' },
        { german: 'Die Lieferung kommt voraussichtlich am Donnerstag.', english: 'voraussichtlich passt zu Terminen.', breakdown: 'Plan, nicht Vermutung.' },
        { german: 'Das Gerät ist angeblich längst repariert worden.', english: 'angeblich: das sagen andere.', breakdown: 'Der Sprecher bleibt auf Abstand.' },
        { german: 'Es ist davon auszugehen, dass die Preise weiter steigen.', english: 'Formelle Vermutung als ganzer Satz.', breakdown: 'Bericht und Gutachten.' },
        { german: 'Er wird sich kaum noch melden.', english: 'kaum: fast ausgeschlossen.', breakdown: 'Verneinung ohne nicht.' },
        { german: 'Offenbar hat er den Termin schlicht vergessen.', english: 'offenbar ist stärker als anscheinend.', breakdown: 'Der Hinweis ist deutlich.' },
      ],
      comparisons: [
        {
          concept: 'dürfte oder müsste?',
          explanation: 'dürfte schätzt: Die Fahrt dürfte zwei Stunden dauern. müsste rechnet aus etwas Bekanntem: Bei dem Tempo müsste sie längst da sein. Wer eine Zahl rät, nimmt dürfte. Wer aus Fakten schließt, nimmt müsste.',
        },
        {
          concept: 'anscheinend oder scheinbar?',
          explanation: 'anscheinend heißt: Es sieht so aus, und es stimmt wahrscheinlich auch. scheinbar heißt: Es sieht so aus, aber es stimmt nicht. Viele Muttersprachler verwechseln die beiden, in einer Prüfung wird der Unterschied trotzdem erwartet.',
        },
        {
          concept: 'vielleicht oder eventuell?',
          explanation: 'Beide sind schwach, eventuell klingt nur eine Spur formeller. Wer wirklich präziser werden will, greift zu wohl, dürfte oder vermutlich.',
        },
        {
          concept: 'voraussichtlich oder vermutlich?',
          explanation: 'voraussichtlich gehört zu Plänen: Die Lieferung kommt voraussichtlich am Freitag. vermutlich gehört zu Vermutungen über Menschen und Ursachen: Er hat vermutlich verschlafen.',
        },
      ],
      quickSummary: [
        'wohl, dürfte und vermutlich sind der schnellste Ersatz für vielleicht.',
        'dürfte schätzt, müsste schließt, könnte lässt offen.',
        'anscheinend stimmt meistens, scheinbar stimmt gerade nicht.',
        'voraussichtlich gehört zu Terminen, nicht zu Personen.',
        'Eine Vermutung pro Satz genügt.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Was ersetzt vielleicht am einfachsten?', answer: 'wohl', explanation: 'Er ist wohl schon weg.' },
        { question: 'Was drückt dürfte aus?', answer: 'Eine begründete Schätzung', explanation: 'Das dürfte zwei Stunden dauern.' },
        { question: 'Was drückt müsste aus?', answer: 'Eine logische Erwartung', explanation: 'Der Zug müsste gleich kommen.' },
        { question: 'Was heißt scheinbar?', answer: 'Es sieht so aus, stimmt aber nicht', explanation: 'Er hörte scheinbar zu.' },
        { question: 'Was heißt anscheinend?', answer: 'Es sieht so aus und stimmt wohl auch', explanation: 'Anscheinend ist niemand da.' },
        { question: 'Wofür steht voraussichtlich?', answer: 'Für Pläne und Termine', explanation: 'Die Lieferung kommt voraussichtlich am Freitag.' },
        { question: 'Was macht angeblich mit einer Aussage?', answer: 'Es schreibt sie anderen zu', explanation: 'Der Sprecher bleibt auf Abstand.' },
        { question: 'Wie viele Vermutungswörter passen in einen Satz?', answer: 'Eines', explanation: 'Mehrere wirken unsicher.' },
        { question: 'Was heißt eventuell?', answer: 'Möglicherweise', explanation: 'Nicht endlich und nicht schließlich.' },
        { question: 'Welches Wort passt in eine formelle Mail?', answer: 'vermutlich', explanation: 'vielleicht klingt dort zu locker.' },
      ],
      multipleChoice: [
        { question: 'Welches Wort ersetzt vielleicht am besten?', options: ['wohl', 'sehr', 'schon'], correctIndex: 0, explanation: 'Er ist wohl schon weg.' },
        { question: 'Was bedeutet: Das dürfte reichen?', options: ['Das ist erlaubt', 'Das reicht wahrscheinlich', 'Das muss reichen'], correctIndex: 1, explanation: 'dürfte ist eine begründete Schätzung.' },
        { question: 'Was bedeutet: Der Zug müsste gleich kommen?', options: ['Der Zug hat die Pflicht zu kommen', 'Nach dem Fahrplan kommt er gleich', 'Der Zug kommt sicher nicht'], correctIndex: 1, explanation: 'müsste zieht einen Schluss.' },
        { question: 'Welcher Satz passt, wenn der Eindruck stimmt?', options: ['Scheinbar ist niemand da', 'Anscheinend ist niemand da', 'Angeblich ist niemand da'], correctIndex: 1, explanation: 'anscheinend stimmt meistens.' },
        { question: 'Was sagt scheinbar über den Eindruck?', options: ['Er stimmt', 'Er täuscht', 'Er ist unklar'], correctIndex: 1, explanation: 'scheinbar heißt: nur dem Anschein nach.' },
        { question: 'Welches Wort passt zu einem festen Termin?', options: ['voraussichtlich', 'eventuell', 'kaum'], correctIndex: 0, explanation: 'voraussichtlich gehört zu Plänen.' },
        { question: 'Welche Reihenfolge geht von sicher zu unsicher?', options: ['bestimmt, wohl, eventuell', 'eventuell, wohl, bestimmt', 'wohl, bestimmt, eventuell'], correctIndex: 0, explanation: 'Das ist die Skala nach unten.' },
        { question: 'Welches Wort zeigt die geringste Sicherheit?', options: ['kaum', 'wohl', 'bestimmt'], correctIndex: 0, explanation: 'kaum heißt: fast ausgeschlossen.' },
        { question: 'Was stimmt nicht an „Vielleicht könnte es möglicherweise klappen"?', options: ['Die Grammatik', 'Drei Vermutungen in einem Satz', 'Das Tempus'], correctIndex: 1, explanation: 'Eine Vermutung pro Satz genügt.' },
        { question: 'Welches Wort gehört in einen Bericht?', options: ['vermutlich', 'vielleicht mal', 'irgendwie'], correctIndex: 0, explanation: 'Die anderen beiden sind gesprochene Sprache.' },
        { question: 'Was bedeutet eventuell?', options: ['möglicherweise', 'schließlich', 'ganz sicher'], correctIndex: 0, explanation: 'Es ist ein schwaches vielleicht.' },
        { question: 'In welchem Modus stehen dürfte und müsste?', options: ['Indikativ', 'Konjunktiv II', 'Imperativ'], correctIndex: 1, explanation: 'Daher klingen sie höflicher.' },
        { question: 'Welcher Satz schätzt einen Preis?', options: ['Die Reparatur dürfte teuer werden', 'Die Reparatur muss teuer werden', 'Die Reparatur will teuer werden'], correctIndex: 0, explanation: 'dürfte schätzt einen Wert.' },
        { question: 'Welches Wort stützt sich auf einen deutlichen Hinweis?', options: ['offenbar', 'bestimmt', 'eventuell'], correctIndex: 0, explanation: 'offenbar ist stärker als anscheinend.' },
        { question: 'Wo steht wohl in einem normalen Aussagesatz?', options: ['Im Mittelfeld', 'Immer am Satzanfang', 'Immer am Satzende'], correctIndex: 0, explanation: 'Er ist wohl schon gegangen.' },
        { question: 'Welche Formulierung ist am formellsten?', options: ['Es ist davon auszugehen, dass …', 'Vielleicht ja', 'Kann schon sein'], correctIndex: 0, explanation: 'Typisch für Berichte und Gutachten.' },
        { question: 'Welches Wort zeigt die höchste Sicherheit?', options: ['zweifellos', 'wohl', 'eventuell'], correctIndex: 0, explanation: 'Es lässt keinen Zweifel offen.' },
        { question: 'Welcher Satz klingt höflicher?', options: ['Das ist falsch', 'Das dürfte nicht ganz stimmen', 'Das stimmt nie'], correctIndex: 1, explanation: 'Der Konjunktiv II nimmt die Schärfe.' },
        { question: 'Ergänze: Die Kosten ___ bei etwa tausend Euro liegen.', options: ['dürften', 'durften', 'dürfen'], correctIndex: 0, explanation: 'Konjunktiv II im Plural.' },
        { question: 'Wozu gehört voraussichtlich nicht?', options: ['Zu einem Liefertermin', 'Zu einer Vermutung über eine Person', 'Zu einem Zeitplan'], correctIndex: 1, explanation: 'Für Personen nimmt man vermutlich.' },
      ],
      fillInTheBlank: [
        { sentence: 'Er ist ___ schon nach Hause gegangen. (statt vielleicht)', answer: 'wohl', explanation: 'Die einfachste Aufwertung.' },
        { sentence: 'Die Reparatur ___ dreihundert Euro kosten. (Schätzung)', answer: 'dürfte', explanation: 'dürfte schätzt einen Wert.' },
        { sentence: 'Der Zug ___ jeden Moment einfahren. (Schluss aus dem Fahrplan)', answer: 'müsste', explanation: 'müsste rechnet.' },
        { sentence: '___ hat niemand die Mail gelesen. (Eindruck stimmt)', answer: 'Anscheinend', explanation: 'Stützt sich auf einen Hinweis.' },
        { sentence: 'Er hörte ___ zu, dachte aber an etwas anderes. (Eindruck täuscht)', answer: 'scheinbar', explanation: 'Nur dem Anschein nach.' },
        { sentence: 'Die Lieferung kommt ___ am Donnerstag. (fester Plan)', answer: 'voraussichtlich', explanation: 'Termine bekommen voraussichtlich.' },
        { sentence: 'Das Gerät ist ___ längst repariert. (fremde Behauptung)', answer: 'angeblich', explanation: 'Der Sprecher geht auf Abstand.' },
        { sentence: 'Es ist davon ___, dass die Preise steigen. (formell)', answer: 'auszugehen', explanation: 'Feste Wendung im Bericht.' },
        { sentence: 'Die Kosten ___ bei etwa tausend Euro liegen. (Plural)', answer: 'dürften', explanation: 'Konjunktiv II im Plural.' },
        { sentence: 'Das ___ stimmen, sicher bin ich aber nicht. (offen)', answer: 'könnte', explanation: 'Die schwächste Vermutung.' },
        { sentence: 'Er wird sich ___ noch melden. (fast ausgeschlossen)', answer: 'kaum', explanation: 'Verneinung ohne nicht.' },
        { sentence: '___ hat er den Termin schlicht vergessen. (deutlicher Hinweis)', answer: 'Offenbar', explanation: 'Stärker als anscheinend.' },
        { sentence: 'Ich gehe davon ___, dass wir pünktlich fertig werden.', answer: 'aus', explanation: 'davon ausgehen, dass …' },
        { sentence: 'Alles ___ darauf hin, dass der Plan aufgeht.', answer: 'deutet', explanation: 'darauf hindeuten, dass …' },
        { sentence: 'Vieles ___ dafür, dass die Zahlen stimmen.', answer: 'spricht', explanation: 'dafür sprechen, dass …' },
        { sentence: 'Er kommt ___ nicht mehr, es ist schon nach elf. (hohe Sicherheit)', answer: 'bestimmt', explanation: 'Oben auf der Skala.' },
        { sentence: 'Das ist ___ die beste Lösung, die wir haben. (ohne Zweifel)', answer: 'zweifellos', explanation: 'Lässt keinen Zweifel offen.' },
        { sentence: 'Sie ist ___ krank, sonst wäre sie längst hier. (Vermutung über eine Person)', answer: 'vermutlich', explanation: 'Für Personen, nicht voraussichtlich.' },
        { sentence: '___ heißt möglicherweise und nicht schließlich.', answer: 'Eventuell', explanation: 'Ein häufiger Übersetzungsfehler.' },
        { sentence: 'Bei dem Frost ___ die Straßen glatt sein. (begründete Schätzung, Plural)', answer: 'dürften', explanation: 'Aus dem Wetter geschlossen.' },
      ],
      sentenceBuild: [
        { prompt: 'Ersetze vielleicht: Vielleicht ist er schon weg.', correctAnswer: 'Er ist wohl schon weg.', explanation: 'wohl steht im Mittelfeld.' },
        { prompt: 'Schätze einen Preis: Ich glaube, die Reparatur kostet dreihundert Euro.', correctAnswer: 'Die Reparatur dürfte dreihundert Euro kosten.', explanation: 'dürfte schätzt.' },
        { prompt: 'Schließe aus dem Fahrplan: Der Zug kommt gleich.', correctAnswer: 'Der Zug müsste gleich kommen.', explanation: 'müsste rechnet.' },
        { prompt: 'Der Eindruck stimmt: Es ist dunkel, also ist niemand da.', correctAnswer: 'Anscheinend ist niemand da.', explanation: 'anscheinend, nicht scheinbar.' },
        { prompt: 'Der Eindruck täuscht: Er tat nur so, als würde er zuhören.', correctAnswer: 'Er hörte scheinbar zu.', explanation: 'scheinbar heißt: nur dem Anschein nach.' },
        { prompt: 'Formell: Ich glaube, die Preise steigen weiter.', correctAnswer: 'Es ist davon auszugehen, dass die Preise weiter steigen.', explanation: 'Feste Wendung im Bericht.' },
        { prompt: 'Geh auf Abstand: Andere sagen, das Gerät sei repariert.', correctAnswer: 'Das Gerät ist angeblich repariert.', explanation: 'angeblich gibt fremde Rede wieder.' },
        { prompt: 'Nenne einen geplanten Termin: Die Lieferung kommt Donnerstag.', correctAnswer: 'Die Lieferung kommt voraussichtlich am Donnerstag.', explanation: 'Termine bekommen voraussichtlich.' },
        { prompt: 'Streiche die doppelte Vermutung: Vielleicht könnte das möglicherweise klappen.', correctAnswer: 'Das könnte klappen.', explanation: 'Eine Vermutung genügt.' },
        { prompt: 'Formuliere höflich: Das ist falsch.', correctAnswer: 'Das dürfte nicht ganz stimmen.', explanation: 'Konjunktiv II nimmt die Schärfe.' },
      ],
    },
    reviewCards: [
      { front: 'Der schnellste Ersatz für vielleicht', back: 'wohl. Er ist wohl schon weg.' },
      { front: 'dürfte oder müsste?', back: 'dürfte schätzt, müsste schließt. Beide Konjunktiv II.' },
      { front: 'anscheinend oder scheinbar?', back: 'anscheinend stimmt meistens, scheinbar täuscht.' },
      { front: 'voraussichtlich', back: 'Nur für Termine und Pläne, nie für Personen.' },
      { front: 'Die Grenze', back: 'Eine Vermutung pro Satz. Mehrere wirken unsicher.' },
    ],
    relatedTopics: ['b2-subjektive-modalverben', 'b2-modalpartikeln', 'b2-konjunktiv2-advanced'],
  }),
];
