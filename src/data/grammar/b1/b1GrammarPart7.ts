import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

/**
 * The "why" behind the endings.
 *
 * b1-genus-am-wortende teaches WHICH article an ending takes, and the four
 * Endungen decks drill it. Neither says why there is an ending at all — so the
 * rules land as arbitrary facts, which is exactly how they get forgotten.
 *
 * The claim this topic makes is a single one: the gender belongs to the ending,
 * not to the word, because the ending is a working part with a job. das Mädchen
 * is the proof, not the exception.
 *
 * German-only per R3, prose calibrated to A2–B1, sentences kept under 18 words.
 */
export const b1GrammarPart7: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-warum-diese-endungen',
    category: 'Wortbausteine',
    title: 'Warum Nomen so enden, wie sie enden',
    shortDescription: 'Jede Endung hat eine Aufgabe — und die Aufgabe bestimmt den Artikel.',
    whyItMatters:
      'Wer nur die Regel lernt, vergisst sie. Wer versteht, warum -ung feminin ist, braucht die Regel nicht mehr auswendig.',
    difficulty: 'medium',
    estimatedMinutes: 25,
    prerequisites: [],
    tags: ['wortbildung', 'endungen', 'genus', 'nachsilben'],
    lesson: {
      overview:
        'Deutsche Nomen enden nicht zufällig. Fast jede Endung ist ein Werkzeug mit einer festen Aufgabe. Wenn man die Aufgabe kennt, versteht man auch den Artikel.',
      coreRule:
        'Das Genus gehört nicht zum Wort. Es gehört zur Endung. Deshalb ist der Artikel vorhersagbar, sobald man die Endung erkennt.',
      detailedExplanation: [
        'Deutsch baut neue Nomen aus alten Wörtern. Die Endung sagt, woraus das Nomen gebaut wurde.',
        'Beispiel: prüfen ist ein Verb. Die Endung -ung macht daraus ein Nomen: die Prüfung.',
        '-ung nimmt also ein Verb und liefert die Handlung oder ihr Ergebnis. Das ist die Aufgabe dieser Endung.',
        'Deshalb steckt in fast jedem Wort auf -ung ein Verb. Wer das Verb findet, versteht das Nomen sofort.',
        '-heit nimmt kein Verb, sondern ein Adjektiv. Es liefert die Eigenschaft: frei wird zu die Freiheit.',
        '-keit macht genau dieselbe Arbeit wie -heit. Es gibt keinen Bedeutungsunterschied.',
        'Warum dann zwei Endungen? Nur wegen des Klangs. Nach -ig, -lich, -bar und -sam steht -keit.',
        'Deshalb heißt es die Möglichkeit und nicht die Möglichheit. Man hört sofort, warum.',
        '-schaft nimmt meistens ein Nomen und liefert eine Gruppe oder eine Beziehung.',
        'Ein Freund ist eine Person. Die Freundschaft ist das, was zwischen zwei Personen läuft.',
        '-nis nimmt ein Verb und liefert ein Ergebnis oder einen Zustand: erleben wird zu das Erlebnis.',
        '-er nimmt ein Verb und liefert die Person, die etwas tut: lehren wird zu der Lehrer.',
        '-in nimmt eine Person und liefert die weibliche Form: der Arzt wird zu die Ärztin.',
        '-chen und -lein machen etwas klein: das Brot wird zu das Brötchen.',
        '-ei liefert den Ort oder eine Tätigkeit ohne Ende: backen wird zu die Bäckerei.',
        'Ge- steht als einziger Baustein vorne. Es sammelt vieles zu einem: der Berg wird zu das Gebirge.',
        'JETZT KOMMT DER WICHTIGSTE PUNKT. Warum haben diese Endungen ein festes Genus?',
        'Weil das Genus zur Endung gehört und nicht zum Wort. Die Endung steht am Schluss und entscheidet.',
        'Alle Endungen, die aus Verben und Adjektiven abstrakte Nomen machen, sind feminin.',
        'Das gilt für -ung, -heit, -keit, -schaft und -ei. Diese Gruppe war schon im Althochdeutschen feminin.',
        'Die Verkleinerung auf -chen und -lein ist dagegen immer neutral. Auch das ist sehr alt.',
        'Deshalb heißt es das Mädchen, obwohl ein Mädchen weiblich ist. Hier gewinnt die Endung gegen die Bedeutung.',
        'Genau das ist der beste Beweis für die Regel. Nicht der Sinn entscheidet, sondern der Baustein am Ende.',
        'Die Person auf -er ist maskulin: der Lehrer, der Fahrer, der Leser. Auch das ist eine feste Gruppe.',
        'Fremdwörter bringen ihre Endung mit. -ion, -tät und -ur kommen aus dem Lateinischen und sind feminin.',
        '-ismus kommt aus dem Griechischen und ist immer maskulin: der Kapitalismus, der Tourismus.',
        'ACHTUNG, EINE FALLE. Die Regel gilt nur, wenn die Endung wirklich eine Endung ist.',
        'der Sprung sieht aus wie ein Wort auf -ung. Aber hier wurde nichts an ein Verb gehängt.',
        'Prüfe deshalb immer: Steckt ein Verb oder ein Adjektiv darin? Wenn nicht, hilft die Regel nicht.',
        'Bei zusammengesetzten Wörtern zählt nur der letzte Teil: die Haustür, weil die Tür.',
      ],
      structurePatterns: [
        'Verb + -ung → die Handlung: prüfen → die Prüfung',
        'Adjektiv + -heit / -keit → die Eigenschaft: frei → die Freiheit',
        'Nomen + -schaft → die Gruppe: der Freund → die Freundschaft',
        'Verb + -er → die Person: lehren → der Lehrer',
        'Nomen + -chen → klein, immer das: das Brot → das Brötchen',
        'Ge- + Wort → die Sammlung: der Berg → das Gebirge',
      ],
      memoryTips: [
        'Lies ein langes Nomen von hinten. Der letzte Baustein sagt dir Genus und Grundbedeutung.',
        'Frage bei jedem neuen Nomen: Welches Wort steckt darin? Meistens findest du ein Verb oder ein Adjektiv.',
        'Merke dir das Mädchen als Beweis. Wenn Endung und Bedeutung streiten, gewinnt immer die Endung.',
      ],
      commonMistakes: [
        {
          mistake: 'die Möglichheit',
          whyWrong: 'Nach -lich steht nie -heit, sondern -keit.',
          correctForm: 'die Möglichkeit',
        },
        {
          mistake: 'der Mädchen, weil ein Mädchen weiblich ist.',
          whyWrong: 'Die Endung -chen bestimmt das Genus, nicht die Bedeutung.',
          correctForm: 'das Mädchen',
        },
        {
          mistake: 'die Sprung, weil das Wort auf -ung endet.',
          whyWrong: 'Hier ist -ung keine Endung. Es wurde nichts an ein Verb gehängt.',
          correctForm: 'der Sprung',
        },
        {
          mistake: 'der Haustür, weil das Haus maskulin ist.',
          whyWrong: 'Bei zusammengesetzten Wörtern zählt immer der letzte Teil.',
          correctForm: 'die Haustür',
        },
        {
          mistake: 'das Freiheit',
          whyWrong: '-heit macht aus einem Adjektiv ein abstraktes Nomen. Diese Gruppe ist immer feminin.',
          correctForm: 'die Freiheit',
        },
      ],
      examples: [
        { german: 'Die Prüfung war schwer, aber ich habe gut geübt.', english: 'prüfen → die Prüfung.', breakdown: 'Verb + -ung = die Handlung. Immer feminin.' },
        { german: 'Die Freiheit ist vielen Menschen wichtiger als Geld.', english: 'frei → die Freiheit.', breakdown: 'Adjektiv + -heit = die Eigenschaft.' },
        { german: 'Ich sehe leider keine Möglichkeit, das heute zu schaffen.', english: 'möglich → die Möglichkeit.', breakdown: 'Nach -lich steht -keit, nie -heit. Nur der Klang entscheidet.' },
        { german: 'Unsere Freundschaft hält schon seit der Schulzeit.', english: 'der Freund → die Freundschaft.', breakdown: 'Nomen + -schaft = die Beziehung.' },
        { german: 'Das Erlebnis vergesse ich mein Leben lang nicht.', english: 'erleben → das Erlebnis.', breakdown: 'Verb + -nis = das Ergebnis. Meistens neutral.' },
        { german: 'Das Mädchen wartet vor der Tür auf seine Mutter.', english: 'die Magd → das Mädchen.', breakdown: 'Die Endung -chen gewinnt gegen die Bedeutung. Deshalb das und seine.' },
        { german: 'Zum Frühstück esse ich am liebsten ein frisches Brötchen.', english: 'das Brot → das Brötchen.', breakdown: 'Verkleinerung mit Umlaut. Immer das.' },
        { german: 'Der Bäcker öffnet seine Bäckerei schon um fünf Uhr.', english: 'backen → der Bäcker → die Bäckerei.', breakdown: 'Zwei Bausteine an einem Stamm: -er die Person, -ei der Ort.' },
        { german: 'Nach dem Regen sah man das ganze Gebirge klar vor sich.', english: 'der Berg → das Gebirge.', breakdown: 'Ge- steht vorne und sammelt. Ergebnis meistens neutral.' },
        { german: 'Der Sprung ins kalte Wasser hat allen gutgetan.', english: 'springen → der Sprung.', breakdown: 'Sieht aus wie -ung, ist aber keins. Hier fehlt die angehängte Endung.' },
        { german: 'Die Haustür klemmt seit dem letzten Winter.', english: 'das Haus + die Tür.', breakdown: 'Nur der letzte Teil zählt: die Tür, also die Haustür.' },
        { german: 'Der Tourismus ist für diese Region sehr wichtig geworden.', english: 'der Tourist → der Tourismus.', breakdown: '-ismus kommt aus dem Griechischen und ist immer maskulin.' },
      ],
      comparisons: [
        {
          concept: '-heit oder -keit?',
          explanation:
            'Beide machen dieselbe Arbeit: Aus einem Adjektiv wird ein abstraktes Nomen. Es gibt keinen Unterschied in der Bedeutung. Nach -ig, -lich, -bar und -sam steht -keit, sonst steht -heit. Also die Freiheit, aber die Möglichkeit.',
        },
        {
          concept: 'Endung oder Zufall?',
          explanation:
            'die Wohnung kommt von wohnen. Der Sprung kommt zwar von springen, aber hier wurde nichts angehängt: die Buchstaben gehören zum Stamm. Frage dich immer, ob du ein ganzes Verb im Wort findest. Bei Wohn-ung ja, bei Sprung nein.',
        },
        {
          concept: 'Bedeutung gegen Endung',
          explanation:
            'Ein Mädchen ist ein Mensch weiblichen Geschlechts. Trotzdem heißt es das Mädchen. Der Grund: -chen ist ein Baustein mit festem Genus, und der Baustein steht am Ende. Wenn Bedeutung und Endung streiten, gewinnt die Endung. Dasselbe gilt für das Fräulein.',
        },
        {
          concept: 'Warum sind so viele Endungen feminin?',
          explanation:
            'Die Endungen, die aus Verben und Adjektiven abstrakte Nomen machen, gehören zu einer alten Gruppe. Diese Gruppe war schon vor tausend Jahren feminin. -ung, -heit, -keit, -schaft und -ei stammen alle daraus. Deshalb ist es kein Zufall, sondern eine Familie.',
        },
      ],
      quickSummary: [
        'Jede Endung ist ein Werkzeug mit einer festen Aufgabe.',
        'Das Genus gehört zur Endung, nicht zum Wort.',
        'Abstrakte Endungen aus Verb oder Adjektiv sind feminin: -ung, -heit, -keit, -schaft, -ei.',
        '-chen und -lein sind immer neutral, auch bei das Mädchen.',
        'Die Regel gilt nur, wenn die Endung wirklich angehängt wurde.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Welche Aufgabe hat die Endung -ung?', answer: 'Sie macht aus einem Verb die Handlung', explanation: 'prüfen → die Prüfung. Immer feminin.' },
        { question: 'Welche Aufgabe hat die Endung -heit?', answer: 'Sie macht aus einem Adjektiv die Eigenschaft', explanation: 'frei → die Freiheit.' },
        { question: 'Wann steht -keit statt -heit?', answer: 'Nach -ig, -lich, -bar und -sam', explanation: 'möglich → die Möglichkeit. Nur der Klang entscheidet.' },
        { question: 'Warum heißt es das Mädchen?', answer: 'Weil -chen immer neutral ist', explanation: 'Die Endung gewinnt gegen die Bedeutung.' },
        { question: 'Wo gehört das Genus hin: zum Wort oder zur Endung?', answer: 'Zur Endung', explanation: 'Deshalb kann man den Artikel überhaupt vorhersagen.' },
        { question: 'Warum ist der Sprung nicht feminin?', answer: 'Weil -ung hier keine Endung ist', explanation: 'Es wurde nichts an ein Verb gehängt. Die Buchstaben gehören zum Stamm.' },
        { question: 'Welchen Artikel hat die Haustür und warum?', answer: 'die, wegen die Tür', explanation: 'Bei zusammengesetzten Wörtern zählt nur der letzte Teil.' },
        { question: 'Welche Aufgabe hat -schaft?', answer: 'Sie zeigt eine Gruppe oder eine Beziehung', explanation: 'der Freund → die Freundschaft.' },
        { question: 'Welcher Baustein steht vorne statt hinten?', answer: 'Ge-', explanation: 'der Berg → das Gebirge. Es sammelt vieles zu einem.' },
        { question: 'Welches Genus hat -ismus?', answer: 'Immer maskulin', explanation: 'der Kapitalismus, der Tourismus, der Journalismus.' },
      ],
      multipleChoice: [
        { question: 'Was macht die Endung -ung mit einem Verb?', options: ['Sie macht daraus die Handlung', 'Sie macht daraus die Person', 'Sie macht es kleiner'], correctIndex: 0, explanation: 'prüfen → die Prüfung. Das Ergebnis ist immer feminin.' },
        { question: 'Was macht die Endung -heit mit einem Adjektiv?', options: ['Sie macht daraus einen Ort', 'Sie macht daraus die Eigenschaft', 'Sie macht daraus ein Verb'], correctIndex: 1, explanation: 'frei → die Freiheit.' },
        { question: 'Warum heißt es die Möglichkeit und nicht die Möglichheit?', options: ['Wegen der Bedeutung', 'Wegen des Klangs nach -lich', 'Wegen des Plurals'], correctIndex: 1, explanation: 'Nach -ig, -lich, -bar und -sam steht -keit. Die Bedeutung ist gleich.' },
        { question: 'Welchen Artikel hat „Mädchen"?', options: ['der', 'die', 'das'], correctIndex: 2, explanation: 'Die Endung -chen ist immer neutral, auch gegen die Bedeutung.' },
        { question: 'Wozu gehört das Genus eines Nomens?', options: ['Zur Bedeutung', 'Zur Endung', 'Zum ersten Buchstaben'], correctIndex: 1, explanation: 'Deshalb ist der Artikel überhaupt vorhersagbar.' },
        { question: 'Welches Wort steckt in „die Freundschaft"?', options: ['der Freund', 'frei', 'freuen'], correctIndex: 0, explanation: '-schaft nimmt ein Nomen und liefert eine Beziehung.' },
        { question: 'Welchen Artikel hat „Sprung"?', options: ['der', 'die', 'das'], correctIndex: 0, explanation: 'Hier ist -ung keine Endung. Die Buchstaben gehören zum Stamm.' },
        { question: 'Welche Endung macht aus einem Verb die Person?', options: ['-ung', '-er', '-heit'], correctIndex: 1, explanation: 'lehren → der Lehrer. Immer maskulin.' },
        { question: 'Welchen Artikel hat „Haustür"?', options: ['der', 'die', 'das'], correctIndex: 1, explanation: 'Bei zusammengesetzten Wörtern zählt der letzte Teil: die Tür.' },
        { question: 'Welcher Baustein steht am Wortanfang?', options: ['-nis', 'Ge-', '-schaft'], correctIndex: 1, explanation: 'der Berg → das Gebirge. Er sammelt vieles zu einem.' },
        { question: 'Welches Genus haben Nomen auf -ismus?', options: ['maskulin', 'feminin', 'neutral'], correctIndex: 0, explanation: 'der Kapitalismus, der Tourismus. Ohne Ausnahme.' },
        { question: 'Was liefert die Endung -nis?', options: ['Ein Ergebnis oder einen Zustand', 'Einen Ort', 'Eine weibliche Person'], correctIndex: 0, explanation: 'erleben → das Erlebnis.' },
        { question: 'Welche Endung zeigt den Ort einer Tätigkeit?', options: ['-ei', '-in', '-tum'], correctIndex: 0, explanation: 'backen → die Bäckerei. Immer feminin.' },
        { question: 'Warum sind -ung, -heit und -schaft alle feminin?', options: ['Das ist reiner Zufall', 'Sie gehören zu einer alten Gruppe', 'Sie enden alle auf einen Konsonanten'], correctIndex: 1, explanation: 'Die Endungen für abstrakte Nomen waren schon im Althochdeutschen feminin.' },
        { question: 'Was macht die Endung -in?', options: ['Sie zeigt die weibliche Person', 'Sie macht das Wort kleiner', 'Sie zeigt einen Beruf'], correctIndex: 0, explanation: 'der Arzt → die Ärztin. Der Stamm bekommt oft einen Umlaut.' },
        { question: 'Welches Nomen gehört NICHT zur Endung -ung?', options: ['die Wohnung', 'die Meinung', 'der Schwung'], correctIndex: 2, explanation: 'Bei Schwung wurde nichts an ein Verb gehängt.' },
        { question: 'Wie prüft man, ob die Endungsregel gilt?', options: ['Man zählt die Buchstaben', 'Man sucht das Verb oder Adjektiv im Wort', 'Man schaut auf den Plural'], correctIndex: 1, explanation: 'Bei Wohn-ung findet man wohnen. Bei Sprung findet man nichts Angehängtes.' },
        { question: 'Welchen Artikel hat „Erlaubnis"?', options: ['der', 'die', 'das'], correctIndex: 1, explanation: '-nis ist meistens neutral, aber die Erlaubnis, die Kenntnis und die Erkenntnis sind feminin.' },
        { question: 'Was passiert bei -chen mit dem Stammvokal?', options: ['Er bekommt oft einen Umlaut', 'Er fällt weg', 'Er wird verdoppelt'], correctIndex: 0, explanation: 'das Brot → das Brötchen, der Hund → das Hündchen.' },
        { question: 'Was ist der beste Beweis dafür, dass die Endung das Genus bestimmt?', options: ['die Wohnung', 'das Mädchen', 'der Lehrer'], correctIndex: 1, explanation: 'Bedeutung und Endung widersprechen sich, und die Endung gewinnt.' },
      ],
      fillInTheBlank: [
        { sentence: 'prüfen → ___ Prüfung. (Artikel)', answer: 'die', explanation: 'Verb + -ung ergibt immer ein feminines Nomen.' },
        { sentence: 'frei → die Frei___. (Endung für die Eigenschaft)', answer: 'heit', explanation: '-heit macht aus einem Adjektiv ein abstraktes Nomen.' },
        { sentence: 'möglich → die Möglich___. (Endung nach -lich)', answer: 'keit', explanation: 'Nach -ig, -lich, -bar und -sam steht -keit.' },
        { sentence: 'der Freund → die Freund___. (Endung für die Beziehung)', answer: 'schaft', explanation: '-schaft liefert eine Gruppe oder eine Beziehung.' },
        { sentence: 'erleben → ___ Erlebnis. (Artikel)', answer: 'das', explanation: '-nis ist meistens neutral.' },
        { sentence: 'lehren → ___ Lehrer. (Artikel)', answer: 'der', explanation: 'Die Person auf -er ist immer maskulin.' },
        { sentence: 'das Brot → ___ Brötchen. (Artikel)', answer: 'das', explanation: 'Die Verkleinerung auf -chen ist immer neutral.' },
        { sentence: '___ Mädchen wartet vor der Tür. (Artikel)', answer: 'Das', explanation: 'Die Endung gewinnt gegen die Bedeutung.' },
        { sentence: 'backen → die Bäcker___. (Endung für den Ort)', answer: 'ei', explanation: '-ei zeigt den Ort einer Tätigkeit.' },
        { sentence: 'der Arzt → die Ärzt___. (Endung für die weibliche Person)', answer: 'in', explanation: 'Der Stamm bekommt dabei oft einen Umlaut.' },
        { sentence: 'der Berg → ___ Gebirge. (Artikel)', answer: 'das', explanation: 'Ge- sammelt vieles zu einem, und das Ergebnis ist meistens neutral.' },
        { sentence: '___ Sprung ins Wasser war eiskalt. (Artikel)', answer: 'Der', explanation: 'Hier ist -ung keine Endung, deshalb gilt die Regel nicht.' },
        { sentence: '___ Haustür klemmt seit dem Winter. (Artikel)', answer: 'Die', explanation: 'Bei zusammengesetzten Wörtern zählt der letzte Teil: die Tür.' },
        { sentence: 'der Tourist → ___ Tourismus. (Artikel)', answer: 'der', explanation: '-ismus ist ohne Ausnahme maskulin.' },
        { sentence: 'wohnen → die Wohn___. (Endung)', answer: 'ung', explanation: 'Das Verb steckt sichtbar im Nomen. Genau deshalb gilt die Regel hier.' },
        { sentence: 'krank → die Krank___. (Endung)', answer: 'heit', explanation: 'Nach einem einfachen Adjektiv steht -heit.' },
        { sentence: 'schwierig → die Schwierig___. (Endung nach -ig)', answer: 'keit', explanation: 'Nach -ig steht immer -keit.' },
        { sentence: '___ Erlaubnis liegt schriftlich vor. (Artikel)', answer: 'Die', explanation: 'Eine der drei Ausnahmen bei -nis, neben Kenntnis und Erkenntnis.' },
        { sentence: 'das Land → die Land___. (Endung)', answer: 'schaft', explanation: '-schaft macht aus einem Nomen ein neues Nomen.' },
        { sentence: 'eigen → ___ Eigentum. (Artikel)', answer: 'das', explanation: '-tum ist meistens neutral, aber der Reichtum und der Irrtum sind maskulin.' },
      ],
      sentenceBuild: [
        { prompt: 'Sag: Die Prüfung war schwer.', correctAnswer: 'Die Prüfung war schwer.', explanation: 'prüfen + -ung ergibt ein feminines Nomen.' },
        { prompt: 'Sag: Ich sehe keine Möglichkeit.', correctAnswer: 'Ich sehe keine Möglichkeit.', explanation: 'Nach -lich steht -keit, nie -heit.' },
        { prompt: 'Sag: Das Mädchen wartet vor der Tür.', correctAnswer: 'Das Mädchen wartet vor der Tür.', explanation: 'Die Endung -chen ist neutral, auch gegen die Bedeutung.' },
        { prompt: 'Sag: Unsere Freundschaft hält schon lange.', correctAnswer: 'Unsere Freundschaft hält schon lange.', explanation: 'der Freund + -schaft ergibt eine Beziehung.' },
        { prompt: 'Sag: Der Bäcker öffnet die Bäckerei um fünf.', correctAnswer: 'Der Bäcker öffnet die Bäckerei um fünf.', explanation: 'Zwei Bausteine an einem Stamm: -er die Person, -ei der Ort.' },
        { prompt: 'Sag: Die Haustür klemmt seit dem Winter.', correctAnswer: 'Die Haustür klemmt seit dem Winter.', explanation: 'Nur der letzte Teil bestimmt das Genus.' },
        { prompt: 'Sag: Der Sprung ins Wasser war eiskalt.', correctAnswer: 'Der Sprung ins Wasser war eiskalt.', explanation: 'Hier ist -ung keine angehängte Endung.' },
        { prompt: 'Sag: Das Erlebnis vergesse ich nie.', correctAnswer: 'Das Erlebnis vergesse ich nie.', explanation: 'erleben + -nis ergibt ein neutrales Ergebnis.' },
        { prompt: 'Sag: Die Freiheit ist vielen Menschen wichtig.', correctAnswer: 'Die Freiheit ist vielen Menschen wichtig.', explanation: 'frei + -heit ergibt die Eigenschaft, immer feminin.' },
        { prompt: 'Sag: Der Tourismus ist hier sehr wichtig.', correctAnswer: 'Der Tourismus ist hier sehr wichtig.', explanation: '-ismus ist ohne Ausnahme maskulin.' },
      ],
    },
    reviewCards: [
      { front: 'Der Kerngedanke', back: 'Das Genus gehört zur Endung, nicht zum Wort.' },
      { front: 'Was die Endungen tun', back: '-ung Verb→Handlung · -heit/-keit Adjektiv→Eigenschaft · -schaft Nomen→Gruppe · -nis Verb→Ergebnis · -er Verb→Person' },
      { front: '-heit oder -keit?', back: 'Nach -ig, -lich, -bar und -sam steht -keit. Sonst -heit. Kein Bedeutungsunterschied.' },
      { front: 'Warum so viele feminin?', back: 'Abstrakte Endungen aus Verb oder Adjektiv sind eine alte Gruppe: -ung, -heit, -keit, -schaft, -ei.' },
      { front: 'Der Beweis', back: 'das Mädchen. Endung gegen Bedeutung — die Endung gewinnt.' },
      { front: 'Die Falle', back: 'der Sprung, der Schwung. Ohne angehängtes Verb gilt die Regel nicht.' },
      { front: 'Zusammengesetzt', back: 'Nur der letzte Teil zählt: die Haustür, weil die Tür.' },
    ],
    relatedTopics: ['b1-genus-am-wortende', 'b2-wortbildung'],
    practiceDecks: [
      'Word Building: What Each Ending Means (Wortbausteine)',
      'Noun Endings: die (Endungen)',
      'Word Families: Verb → Noun (Wortfamilien)',
    ],
  }),
];
