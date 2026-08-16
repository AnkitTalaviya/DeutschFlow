import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

/**
 * B2, part 4 — syllabus gaps.
 *
 * B2 shipped with 16 topics against B1's 74, and the missing ones were not
 * exotic: the n-Deklination, the Genitiv as a case, Futur I and II, the
 * Plusquamperfekt, the subjective modals and the two-part connectors are all
 * standard B2 material that simply had no topic. A learner finishing B1 opened
 * B2 and found fewer topics than they had just left.
 *
 * These are authored at full depth from the start — 16 quiz questions each —
 * rather than to the four-question template the level was originally built on.
 *
 * German only, explanation prose in B1 German with examples at B2, per
 * docs/german-only-plan.md §0a.
 */
export const b2GrammarPart4: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-n-deklination',
    category: 'Cases',
    title: 'Die n-Deklination',
    shortDescription: 'Maskuline Nomen, die in fast allen Fällen ein -n bekommen.',
    whyItMatters: 'Diese Nomen kommen im Alltag ständig vor: Kollege, Kunde, Student, Nachbar, Herr. Ohne das -n klingt jeder zweite Satz falsch.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a2-accusative-vs-dative'],
    tags: ['n-deklination', 'nomen', 'kasus'],
    lesson: {
      overview: 'Eine kleine Gruppe maskuliner Nomen bekommt in allen Fällen außer dem Nominativ Singular ein -n oder -en.',
      coreRule: 'Nur maskuline Nomen gehören dazu. Im Nominativ Singular stehen sie ohne Endung, überall sonst mit -n oder -en.',
      detailedExplanation: [
        'Die Regel betrifft fast nur maskuline Nomen. Feminine Nomen sind nie dabei.',
        'Zur ersten Gruppe gehören maskuline Nomen auf -e, die Menschen oder Tiere bezeichnen: der Kollege, der Kunde, der Junge, der Löwe.',
        'Zur zweiten Gruppe gehören Nomen auf -ent, -ant, -ist, -at, -oge und -graf.',
        'Dazu zählen der Student, der Praktikant, der Journalist und der Biologe.',
        'Dazu kommen einzelne alte Wörter: der Mensch, der Nachbar, der Bauer, der Held, der Herr.',
        'der Herr ist unregelmäßig: im Singular dem Herrn, im Plural den Herren.',
        'Eine kleine Sondergruppe bekommt zusätzlich ein -s im Genitiv: der Name → des Namens. Genauso Gedanke, Wille, Glaube und Buchstabe.',
        'Achtung: Im Nominativ Singular steht nie ein -n. Der Kollege ist da, aber Ich frage den Kollegen.',
        'Ein einziges neutrales Nomen gehört dazu: das Herz. Es heißt dem Herzen und des Herzens, im Akkusativ aber das Herz.',
      ],
      structurePatterns: [
        'Nominativ: der Kollege — Akkusativ: den Kollegen',
        'Dativ: dem Kollegen — Genitiv: des Kollegen',
        'Sondergruppe: der Name → des Namens',
        'der Herr → dem Herrn (Singular) · den Herren (Plural)',
      ],
      memoryTips: [
        'Merke dir einen Satz mit allen vier Fällen: Der Kollege kennt den Kollegen, hilft dem Kollegen, das Auto des Kollegen.',
        'Fast alle diese Nomen bezeichnen Personen. Das ist der schnellste Test.',
      ],
      commonMistakes: [
        {
          mistake: 'Ich habe mit dem Kollege gesprochen.',
          whyWrong: 'Im Dativ bekommt das Nomen ein -n.',
          correctForm: 'Ich habe mit dem Kollegen gesprochen.',
        },
        {
          mistake: 'Der Kollegen ist heute krank.',
          whyWrong: 'Im Nominativ Singular steht das Nomen ohne Endung.',
          correctForm: 'Der Kollege ist heute krank.',
        },
        {
          mistake: 'Ich kenne den Name nicht.',
          whyWrong: 'Name gehört zur Sondergruppe und bekommt im Akkusativ ein -n.',
          correctForm: 'Ich kenne den Namen nicht.',
        },
      ],
      examples: [
        { german: 'Ich habe den Kunden bereits informiert.', english: 'Akkusativ mit -n.', breakdown: 'der Kunde → den Kunden.' },
        { german: 'Sprechen Sie bitte mit dem zuständigen Sachbearbeiter.', english: 'Kein n-Nomen — zum Vergleich.', breakdown: 'Sachbearbeiter gehört nicht dazu.' },
        { german: 'Die Prüfung des Kandidaten verlief ohne Probleme.', english: 'Genitiv mit -en.', breakdown: 'der Kandidat → des Kandidaten.' },
        { german: 'Wir haben dem Praktikanten die Aufgaben erklärt.', english: 'Dativ mit -en.', breakdown: 'der Praktikant → dem Praktikanten.' },
        { german: 'Können Sie mir den Namen des Herrn nennen?', english: 'Zwei Sonderfälle in einem Satz.', breakdown: 'den Namen (Sondergruppe), des Herrn.' },
        { german: 'Der Journalist hat den Biologen interviewt.', english: 'Nominativ ohne, Akkusativ mit -n.', breakdown: 'Beide gehören zur n-Deklination.' },
        { german: 'Nach Meinung des Experten ist der Plan realistisch.', english: 'Genitiv nach fester Wendung.', breakdown: 'der Experte → des Experten.' },
        { german: 'Wir suchen einen neuen Kollegen für das Team.', english: 'Akkusativ nach einen.', breakdown: 'Auch nach ein-Wörtern gilt die Endung.' },
      ],
      comparisons: [
        {
          concept: 'Kollege oder Kollegen?',
          explanation: 'Nur der Nominativ Singular ist endungslos: Der Kollege kommt. In jedem anderen Fall heißt es Kollegen: Ich sehe den Kollegen, mit dem Kollegen, das Büro des Kollegen.',
        },
      ],
      quickSummary: [
        'Nur maskuline Nomen sind betroffen.',
        'Nominativ Singular ohne Endung, sonst -n oder -en.',
        'Name, Gedanke und Wille bekommen im Genitiv zusätzlich ein -s.',
        'der Herr: dem Herrn im Singular, den Herren im Plural.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Welches Genus haben n-Deklinations-Nomen?', answer: 'Maskulin', explanation: 'Feminine nie; neutral nur das Herz.' },
        { question: 'Wie heißt der Genitiv von „der Name"?', answer: 'des Namens', explanation: 'Sondergruppe mit zusätzlichem -s.' },
        { question: 'Wie heißt der Dativ Singular von „der Herr"?', answer: 'dem Herrn', explanation: 'Im Plural dagegen den Herren.' },
      ],
      multipleChoice: [
        { question: 'Welche Form ist richtig?', options: ['Ich spreche mit dem Kollege.', 'Ich spreche mit dem Kollegen.', 'Ich spreche mit den Kollege.'], correctIndex: 1, explanation: 'Dativ: der Kollege → dem Kollegen.' },
        { question: 'Welche Form ist im Nominativ richtig?', options: ['Der Kollegen ist krank.', 'Der Kollege ist krank.', 'Den Kollegen ist krank.'], correctIndex: 1, explanation: 'Nur der Nominativ Singular ist endungslos.' },
        { question: 'Welches Nomen gehört NICHT zur n-Deklination?', options: ['der Student', 'der Lehrer', 'der Praktikant'], correctIndex: 1, explanation: 'Nomen auf -er gehören nicht dazu.' },
        { question: 'Ergänze: Ich kenne den ___ nicht. (der Name)', options: ['Name', 'Namen', 'Namens'], correctIndex: 1, explanation: 'Akkusativ: den Namen.' },
        { question: 'Ergänze: das Auto des ___ (der Nachbar)', options: ['Nachbar', 'Nachbarn', 'Nachbars'], correctIndex: 1, explanation: 'Genitiv: des Nachbarn.' },
        { question: 'Welche Endung hat „der Herr" im Plural Dativ?', options: ['den Herrn', 'den Herren', 'den Herrs'], correctIndex: 1, explanation: 'Singular Herrn, Plural Herren.' },
        { question: 'Welche Gruppe gehört zur n-Deklination?', options: ['Nomen auf -ung', 'Nomen auf -ent und -ant', 'Nomen auf -chen'], correctIndex: 1, explanation: 'Student, Praktikant, Assistent.' },
      ],
      fillInTheBlank: [
        { sentence: 'Ich habe den ___ bereits informiert. (der Kunde)', answer: 'Kunden', explanation: 'Akkusativ mit -n.' },
        { sentence: 'Wir haben dem ___ alles erklärt. (der Praktikant)', answer: 'Praktikanten', explanation: 'Dativ mit -en.' },
        { sentence: 'Die Prüfung des ___ verlief gut. (der Kandidat)', answer: 'Kandidaten', explanation: 'Genitiv mit -en.' },
        { sentence: 'Der ___ ist heute nicht im Büro. (der Kollege, Nominativ)', answer: 'Kollege', explanation: 'Nominativ Singular ohne Endung.' },
        { sentence: 'Können Sie mir den ___ buchstabieren? (der Name)', answer: 'Namen', explanation: 'Sondergruppe: Akkusativ Namen.' },
        { sentence: 'Ich habe mit dem ___ gesprochen. (der Herr)', answer: 'Herrn', explanation: 'Singular Dativ: dem Herrn.' },
      ],
      sentenceBuild: [
        { prompt: 'Sag: Ich habe den Kunden informiert.', correctAnswer: 'Ich habe den Kunden informiert.', explanation: 'Akkusativ mit -n.' },
        { prompt: 'Sag: Wir sprechen mit dem neuen Kollegen.', correctAnswer: 'Wir sprechen mit dem neuen Kollegen.', explanation: 'Dativ mit -n, Adjektiv auf -en.' },
        { prompt: 'Sag: Das ist das Büro des Nachbarn.', correctAnswer: 'Das ist das Büro des Nachbarn.', explanation: 'Genitiv mit -n.' },
      ],
    },
    reviewCards: [
      { front: 'Wann steht die n-Deklination ohne Endung?', back: 'Nur im Nominativ Singular: der Kollege.' },
      { front: 'Die Sondergruppe', back: 'Name, Gedanke, Wille, Glaube, Buchstabe — Genitiv auf -ns.' },
      { front: 'der Herr', back: 'dem Herrn im Singular, den Herren im Plural.' },
    ],
    relatedTopics: ['b2-genitiv-kasus', 'a2-accusative-vs-dative'],
  }),

  createB2Topic({
    id: 'b2-genitiv-kasus',
    category: 'Cases',
    title: 'Der Genitiv',
    shortDescription: 'Der vierte Fall: Besitz, feste Wendungen und formelle Präpositionen.',
    whyItMatters: 'Der Genitiv trägt fast jeden geschriebenen Text. Ohne ihn bleibt jede formelle E-Mail und jeder Bericht auf B1-Niveau.',
    difficulty: 'medium',
    estimatedMinutes: 22,
    prerequisites: ['a2-accusative-vs-dative'],
    tags: ['genitiv', 'kasus', 'formell'],
    lesson: {
      overview: 'Der Genitiv zeigt vor allem, wem etwas gehört oder wozu etwas gehört. Er ist der Fall der geschriebenen Sprache.',
      coreRule: 'Maskulin und neutral bekommen im Genitiv -(e)s am Nomen und des am Artikel. Feminin und Plural bekommen der und keine Endung am Nomen.',
      detailedExplanation: [
        'Maskuline und neutrale Nomen bekommen ein -s: des Autos, des Vertrags. Bei kurzen Wörtern oft -es: des Kindes, des Mannes.',
        'Feminine Nomen und alle Plurale ändern sich nicht: der Frau, der Kinder.',
        'Der Genitiv steht hinter dem Nomen, zu dem er gehört: das Auto meines Bruders.',
        'Bei Namen steht er davor und braucht nur ein -s ohne Apostroph: Annas Auto, Peters Idee.',
        'Endet ein Name auf s, ss, ß, x oder z, steht ein Apostroph: Klaus\' Auto.',
        'Oft klingt die Umschreibung mit von besser: das Auto von Klaus.',
        'Im Gespräch ersetzt von + Dativ den Genitiv fast immer: das Auto von meinem Bruder.',
        'Achtung: In der geschriebenen Sprache wirkt von + Dativ schnell zu einfach. Dort gehört der Genitiv hin.',
      ],
      structurePatterns: [
        'Maskulin/neutral: des Vertrags · des Kindes',
        'Feminin/Plural: der Frau · der Kinder',
        'Name: Annas Auto (ohne Apostroph)',
        'Gesprochen: von + Dativ',
      ],
      memoryTips: [
        'Nur maskulin und neutral verändern das Nomen selbst. Feminin und Plural ändern nur den Artikel.',
        'Frag mit wessen. Die Antwort steht im Genitiv.',
      ],
      commonMistakes: [
        {
          mistake: 'Das ist das Auto von mein Bruder.',
          whyWrong: 'Nach von steht der Dativ, also meinem Bruder — oder man nimmt gleich den Genitiv.',
          correctForm: 'Das ist das Auto meines Bruders.',
        },
        {
          mistake: 'Anna\'s Auto steht draußen.',
          whyWrong: 'Im Deutschen steht vor dem Genitiv-s kein Apostroph.',
          correctForm: 'Annas Auto steht draußen.',
        },
        {
          mistake: 'die Farbe des Tür',
          whyWrong: 'die Tür ist feminin: der Tür, ohne Endung am Nomen.',
          correctForm: 'die Farbe der Tür',
        },
      ],
      examples: [
        { german: 'Die Unterlagen des Antragstellers sind vollständig.', english: 'Maskulin: des + -s.', breakdown: 'der Antragsteller → des Antragstellers.' },
        { german: 'Die Bearbeitung der Anfrage dauert etwa zwei Wochen.', english: 'Feminin: nur der Artikel ändert sich.', breakdown: 'die Anfrage → der Anfrage.' },
        { german: 'Die Rechte der Mitarbeiterinnen sind vertraglich geregelt.', english: 'Plural: der, kein -s.', breakdown: 'die Mitarbeiterinnen → der Mitarbeiterinnen.' },
        { german: 'Wegen des schlechten Wetters wurde das Spiel abgesagt.', english: 'Genitiv nach einer Präposition.', breakdown: 'wegen + Genitiv.' },
        { german: 'Trotz mehrfacher Bitten kam keine Antwort.', english: 'Genitiv ohne Artikel.', breakdown: 'trotz + Genitiv Plural.' },
        { german: 'Das ist Annas Idee gewesen, nicht meine.', english: 'Name im Genitiv, ohne Apostroph.', breakdown: 'Annas steht vor dem Nomen.' },
        { german: 'Der Beginn des neuen Semesters wurde verschoben.', english: 'Adjektiv im Genitiv auf -en.', breakdown: 'des neuen Semesters.' },
        { german: 'Die Höhe der Kosten steht noch nicht fest.', english: 'Feminin Genitiv nach einem Nomen.', breakdown: 'die Kosten → der Kosten.' },
      ],
      comparisons: [
        {
          concept: 'Genitiv oder von + Dativ?',
          explanation: 'Das Auto meines Bruders und das Auto von meinem Bruder heißen dasselbe. Der Genitiv gehört in geschriebene Texte, von + Dativ ins Gespräch. In einer Prüfung schreibt man den Genitiv.',
        },
      ],
      quickSummary: [
        'Maskulin und neutral: des + -(e)s am Nomen.',
        'Feminin und Plural: der, das Nomen bleibt gleich.',
        'Namen bekommen -s ohne Apostroph.',
        'Im Gespräch ersetzt von + Dativ den Genitiv.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Mit welchem Fragewort findet man den Genitiv?', answer: 'wessen', explanation: 'Wessen Auto ist das?' },
        { question: 'Welche Nomen bekommen im Genitiv ein -s?', answer: 'Maskuline und neutrale', explanation: 'Feminine und Plurale nicht.' },
        { question: 'Steht vor dem Genitiv-s bei Namen ein Apostroph?', answer: 'Nein', explanation: 'Annas Auto, nicht Anna\'s Auto.' },
      ],
      multipleChoice: [
        { question: 'Ergänze: die Unterlagen ___ Antragstellers', options: ['der', 'des', 'dem'], correctIndex: 1, explanation: 'Maskulin Genitiv: des.' },
        { question: 'Ergänze: die Bearbeitung ___ Anfrage', options: ['der', 'des', 'den'], correctIndex: 0, explanation: 'Feminin Genitiv: der.' },
        { question: 'Welche Schreibweise ist richtig?', options: ['Anna\'s Auto', 'Annas Auto', 'Annas\' Auto'], correctIndex: 1, explanation: 'Kein Apostroph im Deutschen.' },
        { question: 'Ergänze: wegen ___ schlechten Wetters', options: ['dem', 'des', 'der'], correctIndex: 1, explanation: 'wegen + Genitiv, neutral: des.' },
        { question: 'Welche Form gehört ins Gespräch?', options: ['das Auto meines Bruders', 'das Auto von meinem Bruder', 'das Auto mein Bruder'], correctIndex: 1, explanation: 'von + Dativ ist die gesprochene Variante.' },
        { question: 'Ergänze: der Beginn des neu___ Semesters', options: ['e', 'en', 'es'], correctIndex: 1, explanation: 'Adjektiv im Genitiv endet auf -en.' },
        { question: 'Ergänze: die Rechte ___ Mitarbeiterinnen (Plural)', options: ['des', 'der', 'den'], correctIndex: 1, explanation: 'Plural Genitiv: der.' },
      ],
      fillInTheBlank: [
        { sentence: 'Die Unterlagen ___ Antragstellers fehlen. (der Antragsteller)', answer: 'des', explanation: 'Maskulin Genitiv.' },
        { sentence: 'Die Bearbeitung ___ Anfrage dauert lange. (die Anfrage)', answer: 'der', explanation: 'Feminin Genitiv.' },
        { sentence: 'Wegen ___ Wetters bleiben wir zu Hause. (das Wetter)', answer: 'des', explanation: 'wegen + Genitiv neutral.' },
        { sentence: 'Das ist ___ Idee gewesen. (Anna)', answer: 'Annas', explanation: 'Name mit -s, ohne Apostroph.' },
        { sentence: 'Die Höhe ___ Kosten steht nicht fest. (die Kosten)', answer: 'der', explanation: 'Plural Genitiv.' },
        { sentence: 'Der Titel ___ Buches ist lang. (das Buch)', answer: 'des', explanation: 'Neutral Genitiv: des Buches.' },
      ],
      sentenceBuild: [
        { prompt: 'Sag mit Genitiv: Das Auto gehört meinem Bruder.', correctAnswer: 'Das ist das Auto meines Bruders.', explanation: 'Maskulin Genitiv mit -s.' },
        { prompt: 'Formell: Weil das Wetter schlecht war, blieb ich zu Hause.', correctAnswer: 'Wegen des schlechten Wetters blieb ich zu Hause.', explanation: 'wegen + Genitiv.' },
        { prompt: 'Sag: Die Bearbeitung der Anfrage dauert zwei Wochen.', correctAnswer: 'Die Bearbeitung der Anfrage dauert zwei Wochen.', explanation: 'Feminin Genitiv.' },
      ],
    },
    reviewCards: [
      { front: 'Genitiv maskulin und neutral', back: 'des + Nomen mit -(e)s: des Vertrags, des Kindes.' },
      { front: 'Genitiv feminin und Plural', back: 'der, und das Nomen bleibt unverändert.' },
      { front: 'Namen im Genitiv', back: 'Annas Auto, ohne Apostroph. Nur nach s, ß, x, z: Klaus\' Auto.' },
    ],
    relatedTopics: ['b2-n-deklination', 'b2-prepositions-advanced'],
  }),

  createB2Topic({
    id: 'b2-futur-vermutung',
    category: 'Tenses',
    title: 'Futur I und II — Zukunft und Vermutung',
    shortDescription: 'werden + Infinitiv für Pläne, aber genauso oft für Vermutungen.',
    whyItMatters: 'Deutsche benutzen das Futur seltener für die Zukunft als für Vermutungen. Wer das nicht weiß, versteht die halbe Bedeutung nicht.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a2-future-present-werden'],
    tags: ['futur', 'vermutung', 'tempus'],
    lesson: {
      overview: 'Das Futur I bildet man mit werden plus Infinitiv, das Futur II mit werden plus Partizip II plus haben oder sein.',
      coreRule: 'Beide Formen zeigen oft keine Zeit, sondern eine Vermutung. Das Futur I vermutet über jetzt, das Futur II über früher.',
      detailedExplanation: [
        'Für einen normalen Plan reicht das Präsens mit einer Zeitangabe: Morgen fahre ich nach Köln.',
        'Das Futur I nimmt man für Versprechen, Vorhersagen und feierliche Ankündigungen.',
        'Sehr häufig drückt das Futur I aber eine Vermutung über die Gegenwart aus: Er wird jetzt wohl im Büro sein.',
        'Wörter wie wohl, wahrscheinlich und sicher machen diese Bedeutung eindeutig.',
        'Das Futur II beschreibt etwas, das zu einem späteren Zeitpunkt fertig sein wird: Bis Freitag werde ich den Bericht abgegeben haben.',
        'Viel häufiger drückt das Futur II eine Vermutung über die Vergangenheit aus: Er wird den Termin vergessen haben.',
        'Achtung: werden ist unregelmäßig — du wirst, er wird. Und der Infinitiv steht immer am Satzende.',
      ],
      structurePatterns: [
        'Futur I: werden + Infinitiv',
        'Futur II: werden + Partizip II + haben/sein',
        'Vermutung jetzt: Er wird wohl krank sein.',
        'Vermutung früher: Er wird es wohl vergessen haben.',
      ],
      memoryTips: [
        'Steht wohl im Satz, ist es fast immer eine Vermutung und keine Zukunft.',
        'Futur II klingt kompliziert, kommt aber meist nur als Vermutung über die Vergangenheit vor.',
      ],
      commonMistakes: [
        {
          mistake: 'Morgen werde ich einkaufen gehen werden.',
          whyWrong: 'werden steht nur einmal, der Infinitiv schließt den Satz.',
          correctForm: 'Morgen werde ich einkaufen gehen.',
        },
        {
          mistake: 'Er wird gestern krank gewesen.',
          whyWrong: 'Im Futur II fehlt das Hilfsverb am Ende.',
          correctForm: 'Er wird gestern krank gewesen sein.',
        },
      ],
      examples: [
        { german: 'Wir werden Sie über das Ergebnis rechtzeitig informieren.', english: 'Futur I als Zusage.', breakdown: 'werden + Infinitiv am Ende.' },
        { german: 'Sie wird jetzt wohl schon im Zug sitzen.', english: 'Futur I als Vermutung über jetzt.', breakdown: 'wohl macht die Vermutung deutlich.' },
        { german: 'Bis Ende des Monats werden wir die Prüfung abgeschlossen haben.', english: 'Futur II, echte Zukunft.', breakdown: 'werden + Partizip II + haben.' },
        { german: 'Er wird den Termin wohl vergessen haben.', english: 'Futur II als Vermutung über früher.', breakdown: 'Die häufigste Verwendung.' },
        { german: 'Das wird nicht ganz billig werden.', english: 'Vorhersage mit werden als Vollverb.', breakdown: 'werden + werden ist hier korrekt.' },
        { german: 'Bis dahin wird sich die Lage beruhigt haben.', english: 'Futur II mit Reflexivverb.', breakdown: 'sich beruhigen + haben.' },
        { german: 'Ihr werdet euch sicher schon kennengelernt haben.', english: 'Futur II, Vermutung im Plural.', breakdown: 'werdet + Partizip II + haben.' },
        { german: 'Der Zug wird Verspätung haben.', english: 'Vermutung, nicht Zukunft.', breakdown: 'Ohne wohl trotzdem als Vermutung lesbar.' },
      ],
      comparisons: [
        {
          concept: 'Zukunft oder Vermutung?',
          explanation: 'Er wird im Büro sein kann beides heißen. Steht eine Zeitangabe wie morgen dabei, ist es Zukunft. Steht wohl oder sicher dabei, ist es eine Vermutung über jetzt. Ohne beides entscheidet der Zusammenhang.',
        },
      ],
      quickSummary: [
        'Für Pläne reicht meist das Präsens plus Zeitangabe.',
        'Futur I vermutet über die Gegenwart, Futur II über die Vergangenheit.',
        'wohl ist das deutlichste Signal für eine Vermutung.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Wie bildet man das Futur II?', answer: 'werden + Partizip II + haben oder sein', explanation: 'Er wird es vergessen haben.' },
        { question: 'Welches Wort zeigt eine Vermutung an?', answer: 'wohl', explanation: 'Er wird wohl krank sein.' },
        { question: 'Worüber vermutet das Futur II?', answer: 'Über die Vergangenheit', explanation: 'Er wird es vergessen haben.' },
      ],
      multipleChoice: [
        { question: 'Was bedeutet „Er wird wohl im Büro sein"?', options: ['Er geht später ins Büro', 'Er ist vermutlich jetzt im Büro', 'Er war im Büro'], correctIndex: 1, explanation: 'Futur I als Vermutung über jetzt.' },
        { question: 'Was bedeutet „Er wird es vergessen haben"?', options: ['Er wird es später vergessen', 'Er hat es vermutlich vergessen', 'Er vergisst es immer'], correctIndex: 1, explanation: 'Futur II als Vermutung über früher.' },
        { question: 'Ergänze: Bis Freitag ___ wir den Bericht abgegeben haben.', options: ['werden', 'wurden', 'würden'], correctIndex: 0, explanation: 'Futur II mit werden.' },
        { question: 'Welcher Satz ist die natürlichste Art, einen Plan zu nennen?', options: ['Ich werde morgen einkaufen gehen.', 'Morgen gehe ich einkaufen.', 'Ich werde morgen einkaufen gehen werden.'], correctIndex: 1, explanation: 'Präsens plus Zeitangabe reicht.' },
        { question: 'Ergänze: Du ___ das sicher schaffen.', options: ['werdest', 'wirst', 'wird'], correctIndex: 1, explanation: 'werden ist unregelmäßig: du wirst.' },
        { question: 'Wo steht der Infinitiv im Futur I?', options: ['Direkt nach werden', 'Am Satzende', 'Vor dem Subjekt'], correctIndex: 1, explanation: 'werden öffnet die Klammer, der Infinitiv schließt sie.' },
        { question: 'Welcher Satz ist ein Futur II?', options: ['Er wird kommen.', 'Er wird gekommen sein.', 'Er ist gekommen.'], correctIndex: 1, explanation: 'werden + Partizip II + sein.' },
      ],
      fillInTheBlank: [
        { sentence: 'Sie ___ jetzt wohl schon im Zug sitzen. (werden)', answer: 'wird', explanation: 'Vermutung über die Gegenwart.' },
        { sentence: 'Bis Monatsende ___ wir die Prüfung abgeschlossen haben. (werden)', answer: 'werden', explanation: 'Futur II als echte Zukunft.' },
        { sentence: 'Er wird den Termin wohl vergessen ___. (haben)', answer: 'haben', explanation: 'Futur II braucht das Hilfsverb am Ende.' },
        { sentence: 'Du ___ das sicher schaffen. (werden)', answer: 'wirst', explanation: 'du wirst, unregelmäßig.' },
        { sentence: 'Ihr ___ euch schon kennengelernt haben. (werden)', answer: 'werdet', explanation: 'ihr werdet im Futur II.' },
        { sentence: 'Er wird gestern krank gewesen ___. (sein)', answer: 'sein', explanation: 'sein bildet sein Futur II mit sein.' },
      ],
      sentenceBuild: [
        { prompt: 'Vermutung über jetzt: Sie sitzt vermutlich schon im Zug.', correctAnswer: 'Sie wird jetzt wohl schon im Zug sitzen.', explanation: 'Futur I plus wohl.' },
        { prompt: 'Vermutung über früher: Er hat den Termin vermutlich vergessen.', correctAnswer: 'Er wird den Termin vergessen haben.', explanation: 'Futur II als Vermutung.' },
        { prompt: 'Zusage: Wir informieren Sie rechtzeitig.', correctAnswer: 'Wir werden Sie rechtzeitig informieren.', explanation: 'Futur I als Versprechen.' },
      ],
    },
    reviewCards: [
      { front: 'Futur I und II — was vermuten sie?', back: 'Futur I über die Gegenwart, Futur II über die Vergangenheit.' },
      { front: 'Das Signalwort', back: 'wohl — dann ist es fast immer eine Vermutung.' },
      { front: 'Futur II bilden', back: 'werden + Partizip II + haben/sein am Ende.' },
    ],
    relatedTopics: ['a2-future-present-werden', 'b2-subjektive-modalverben'],
  }),

  createB2Topic({
    id: 'b2-plusquamperfekt',
    category: 'Tenses',
    title: 'Plusquamperfekt und Vorzeitigkeit',
    shortDescription: 'Die Zeitform für das, was noch früher passiert ist.',
    whyItMatters: 'Ohne das Plusquamperfekt lassen sich zwei Ereignisse in der Vergangenheit nicht ordnen — und genau das verlangt jede Erzählung und jeder Bericht.',
    difficulty: 'medium',
    estimatedMinutes: 18,
    prerequisites: ['a2-perfekt-depth', 'a2-praeteritum-sein-haben-modals'],
    tags: ['plusquamperfekt', 'tempus', 'nachdem'],
    lesson: {
      overview: 'Das Plusquamperfekt bildet man mit hatte oder war plus Partizip II. Es beschreibt das frühere von zwei vergangenen Ereignissen.',
      coreRule: 'Immer wenn zwei Dinge in der Vergangenheit passiert sind, steht das frühere im Plusquamperfekt.',
      detailedExplanation: [
        'Die Bildung ist einfach: das Präteritum von haben oder sein plus Partizip II.',
        'Ob hatte oder war gilt, entscheidet dasselbe wie im Perfekt: Bewegung und Zustandswechsel nehmen sein.',
        'Das Plusquamperfekt steht fast nie allein. Es braucht ein zweites, späteres Ereignis.',
        'Der typische Partner ist nachdem: Nachdem ich gegessen hatte, ging ich spazieren.',
        'Im nachdem-Satz steht das Plusquamperfekt, im Hauptsatz das Präteritum oder Perfekt.',
        'Bei bevor ist es umgekehrt: Dort steht kein Plusquamperfekt, weil das Ereignis später liegt.',
        'Achtung: Ohne zweites Ereignis wirkt das Plusquamperfekt falsch. Dann reicht das Perfekt.',
      ],
      structurePatterns: [
        'hatte / war + Partizip II',
        'Nachdem + Plusquamperfekt, + Präteritum',
        'bevor + Präteritum (kein Plusquamperfekt)',
      ],
      memoryTips: [
        'Denk an zwei Punkte auf einer Linie. Der frühere Punkt bekommt das Plusquamperfekt.',
        'nachdem und Plusquamperfekt gehören zusammen wie weil und der Verbendstellung.',
      ],
      commonMistakes: [
        {
          mistake: 'Nachdem ich gegessen habe, ging ich spazieren.',
          whyWrong: 'Nach nachdem steht das frühere Ereignis, also das Plusquamperfekt.',
          correctForm: 'Nachdem ich gegessen hatte, ging ich spazieren.',
        },
        {
          mistake: 'Gestern hatte ich einen Film gesehen.',
          whyWrong: 'Es gibt kein zweites, späteres Ereignis — das Perfekt reicht.',
          correctForm: 'Gestern habe ich einen Film gesehen.',
        },
      ],
      examples: [
        { german: 'Nachdem alle Unterlagen eingegangen waren, begann die Prüfung.', english: 'Passiv-Partizip mit war.', breakdown: 'eingehen nimmt sein.' },
        { german: 'Als ich ankam, hatte die Sitzung bereits begonnen.', english: 'Das frühere Ereignis im Plusquamperfekt.', breakdown: 'hatte begonnen vor ankam.' },
        { german: 'Sie hatte den Antrag abgeschickt, bevor die Frist ablief.', english: 'Reihenfolge umgekehrt erzählt.', breakdown: 'Der Hauptsatz trägt hier das Plusquamperfekt.' },
        { german: 'Nachdem er umgezogen war, änderte sich vieles.', english: 'umziehen nimmt sein.', breakdown: 'war umgezogen.' },
        { german: 'Wir hatten lange diskutiert, bis eine Lösung gefunden wurde.', english: 'Plusquamperfekt plus Passiv.', breakdown: 'hatten diskutiert.' },
        { german: 'Er wusste nicht, dass sie schon abgereist war.', english: 'Vorzeitigkeit im dass-Satz.', breakdown: 'war abgereist.' },
        { german: 'Nachdem die Kosten gestiegen waren, wurde das Projekt gestoppt.', english: 'Zwei Ereignisse, klar geordnet.', breakdown: 'waren gestiegen → wurde gestoppt.' },
        { german: 'Kaum hatte sie das gesagt, klingelte das Telefon.', english: 'Kaum + Plusquamperfekt.', breakdown: 'Feste Wendung für unmittelbare Folge.' },
      ],
      comparisons: [
        {
          concept: 'nachdem oder bevor?',
          explanation: 'Nachdem ich gegessen hatte, ging ich — das Essen war zuerst, also Plusquamperfekt. Bevor ich ging, aß ich — hier liegt das Gehen später, also kein Plusquamperfekt. Der Konnektor entscheidet über die Zeitform.',
        },
      ],
      quickSummary: [
        'hatte oder war plus Partizip II.',
        'Immer das frühere von zwei vergangenen Ereignissen.',
        'nachdem verlangt es, bevor nicht.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Wie bildet man das Plusquamperfekt?', answer: 'hatte oder war + Partizip II', explanation: 'Das Präteritum des Hilfsverbs.' },
        { question: 'Welcher Konnektor verlangt das Plusquamperfekt?', answer: 'nachdem', explanation: 'Nachdem ich gegessen hatte, …' },
        { question: 'Braucht das Plusquamperfekt ein zweites Ereignis?', answer: 'Ja', explanation: 'Ohne späteres Ereignis reicht das Perfekt.' },
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Nachdem ich gegessen habe, ging ich.', 'Nachdem ich gegessen hatte, ging ich.', 'Nachdem ich esse, ging ich.'], correctIndex: 1, explanation: 'nachdem verlangt das frühere Ereignis im Plusquamperfekt.' },
        { question: 'Ergänze: Als ich ankam, ___ die Sitzung bereits begonnen.', options: ['hat', 'hatte', 'war'], correctIndex: 1, explanation: 'beginnen nimmt haben.' },
        { question: 'Ergänze: Nachdem er ___, änderte sich vieles. (umziehen)', options: ['umgezogen hatte', 'umgezogen war', 'umzog'], correctIndex: 1, explanation: 'umziehen ist Bewegung, also sein.' },
        { question: 'Welcher Satz braucht KEIN Plusquamperfekt?', options: ['Nachdem er gegangen war, …', 'Gestern habe ich einen Film gesehen.', 'Als ich kam, hatte es begonnen.'], correctIndex: 1, explanation: 'Nur ein Ereignis, also Perfekt.' },
        { question: 'Welche Zeitform steht im Hauptsatz nach einem nachdem-Satz?', options: ['Plusquamperfekt', 'Präteritum oder Perfekt', 'Futur'], correctIndex: 1, explanation: 'Das spätere Ereignis steht später in der Zeit.' },
        { question: 'Ergänze: Kaum ___ sie das gesagt, klingelte das Telefon.', options: ['hatte', 'hat', 'war'], correctIndex: 0, explanation: 'Feste Wendung: Kaum hatte …' },
        { question: 'Welches Hilfsverb nimmt „abreisen" im Plusquamperfekt?', options: ['hatte', 'war', 'wurde'], correctIndex: 1, explanation: 'Bewegung von A nach B → sein.' },
      ],
      fillInTheBlank: [
        { sentence: 'Nachdem ich gegessen ___, ging ich spazieren. (haben)', answer: 'hatte', explanation: 'Plusquamperfekt im nachdem-Satz.' },
        { sentence: 'Als wir ankamen, ___ der Film schon begonnen. (haben)', answer: 'hatte', explanation: 'Das frühere Ereignis.' },
        { sentence: 'Nachdem alle Unterlagen eingegangen ___, begann die Prüfung. (sein)', answer: 'waren', explanation: 'eingehen nimmt sein.' },
        { sentence: 'Er wusste nicht, dass sie schon abgereist ___. (sein)', answer: 'war', explanation: 'Vorzeitigkeit im dass-Satz.' },
        { sentence: 'Nachdem die Kosten gestiegen ___, wurde gestoppt. (sein)', answer: 'waren', explanation: 'steigen nimmt sein.' },
        { sentence: 'Wir ___ lange diskutiert, bis eine Lösung kam. (haben)', answer: 'hatten', explanation: 'diskutieren nimmt haben.' },
      ],
      sentenceBuild: [
        { prompt: 'Ordne: Ich aß. Danach ging ich spazieren.', correctAnswer: 'Nachdem ich gegessen hatte, ging ich spazieren.', explanation: 'Das frühere Ereignis im Plusquamperfekt.' },
        { prompt: 'Sag: Als ich ankam, hatte die Sitzung schon begonnen.', correctAnswer: 'Als ich ankam, hatte die Sitzung schon begonnen.', explanation: 'Zwei Ereignisse, klar geordnet.' },
        { prompt: 'Ordne: Alle Unterlagen kamen an. Danach begann die Prüfung.', correctAnswer: 'Nachdem alle Unterlagen eingegangen waren, begann die Prüfung.', explanation: 'eingehen nimmt sein.' },
      ],
    },
    reviewCards: [
      { front: 'Plusquamperfekt bilden', back: 'hatte oder war + Partizip II.' },
      { front: 'Der typische Partner', back: 'nachdem — dort steht immer das Plusquamperfekt.' },
      { front: 'Wann NICHT?', back: 'Wenn es kein zweites, späteres Ereignis gibt.' },
    ],
    relatedTopics: ['a2-perfekt-depth', 'b2-subordinate-clause-types'],
  }),

  createB2Topic({
    id: 'b2-subjektive-modalverben',
    category: 'Verb Patterns',
    title: 'Subjektive Modalverben — Vermutung und Distanz',
    shortDescription: 'Wenn müssen nicht Pflicht heißt, sondern hohe Sicherheit.',
    whyItMatters: 'In Nachrichten und Berichten steht fast jede Vermutung in einem Modalverb. Wer die Bedeutung nicht kennt, liest den Text falsch herum.',
    difficulty: 'hard',
    estimatedMinutes: 22,
    prerequisites: ['a2-modal-verbs-deeper'],
    tags: ['modalverben', 'vermutung', 'redewiedergabe'],
    lesson: {
      overview: 'Modalverben haben zwei Bedeutungen. Objektiv nennen sie Pflicht oder Erlaubnis, subjektiv nennen sie eine Einschätzung des Sprechers.',
      coreRule: 'Bei der subjektiven Bedeutung sagt das Modalverb nichts über die Handlung, sondern darüber, wie sicher der Sprecher ist.',
      detailedExplanation: [
        'müssen zeigt hohe Sicherheit: Er muss krank sein — anders lässt es sich nicht erklären.',
        'dürfte zeigt eine begründete Annahme: Das dürfte reichen.',
        'können und könnte zeigen eine offene Möglichkeit: Das könnte stimmen.',
        'mögen räumt etwas ein: Das mag stimmen, ändert aber nichts.',
        'sollen gibt eine fremde Behauptung wieder: Er soll sehr reich sein — andere sagen das.',
        'wollen gibt eine Behauptung der Person selbst wieder: Er will nichts gewusst haben.',
        'Für die Vergangenheit nimmt man das Modalverb plus Infinitiv Perfekt: Er muss es vergessen haben.',
        'Achtung: sollen und wollen markieren Distanz. Der Sprecher übernimmt die Aussage nicht.',
      ],
      structurePatterns: [
        'Sicherheit: muss > dürfte > könnte > mag',
        'Fremdbehauptung: Er soll … sein',
        'Selbstbehauptung: Er will … gewesen sein',
        'Vergangenheit: Modalverb + Partizip II + haben/sein',
      ],
      memoryTips: [
        'Frag: Geht es um die Handlung oder um die Sicherheit des Sprechers? Das trennt beide Bedeutungen.',
        'soll und will im Bericht heißen fast immer: Das behauptet jemand, nicht der Autor.',
      ],
      commonMistakes: [
        {
          mistake: 'Er muss krank sein — deshalb bleibt er zu Hause. (gemeint: Pflicht)',
          whyWrong: 'Hier liest man die subjektive Bedeutung. Für eine Pflicht bräuchte es einen anderen Satz.',
          correctForm: 'Er muss zu Hause bleiben, weil er krank ist.',
        },
        {
          mistake: 'Er soll nichts gewusst haben, das stimmt sicher.',
          whyWrong: 'sollen markiert gerade, dass der Sprecher die Aussage nicht bestätigt.',
          correctForm: 'Er soll nichts gewusst haben; belegt ist das nicht.',
        },
      ],
      examples: [
        { german: 'Bei dem Verkehr muss sie im Stau stehen.', english: 'müssen als hohe Sicherheit.', breakdown: 'Keine Pflicht, sondern ein Schluss.' },
        { german: 'Die Zahlen dürften im nächsten Quartal steigen.', english: 'dürfte als begründete Annahme.', breakdown: 'Typisch für Prognosen.' },
        { german: 'Das könnte auch an der Software liegen.', english: 'könnte als offene Möglichkeit.', breakdown: 'Schwächste Form der Vermutung.' },
        { german: 'Der Vorschlag mag teuer sein, langfristig lohnt er sich aber.', english: 'mögen als Einräumung.', breakdown: 'Zugeständnis vor dem Gegenargument.' },
        { german: 'Das Unternehmen soll seit Jahren von den Mängeln gewusst haben.', english: 'sollen: andere behaupten das.', breakdown: 'Distanz des Autors.' },
        { german: 'Der Angeklagte will die Unterlagen nie gesehen haben.', english: 'wollen: er selbst behauptet das.', breakdown: 'Ebenfalls Distanz.' },
        { german: 'Sie muss den Zug verpasst haben.', english: 'Vermutung über die Vergangenheit.', breakdown: 'muss + Infinitiv Perfekt.' },
        { german: 'Er kann das unmöglich gewusst haben.', english: 'können in der Verneinung.', breakdown: 'Ausschluss statt Möglichkeit.' },
      ],
      comparisons: [
        {
          concept: 'sollen oder wollen?',
          explanation: 'Er soll krank sein heißt: Andere sagen das. Er will krank gewesen sein heißt: Er selbst sagt das. Beide zeigen, dass der Sprecher die Aussage nur weitergibt und nicht bestätigt.',
        },
      ],
      quickSummary: [
        'Subjektiv beschreibt das Modalverb die Sicherheit des Sprechers.',
        'muss ist am sichersten, mag am schwächsten.',
        'sollen und wollen geben fremde beziehungsweise eigene Behauptungen wieder.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Was bedeutet „Er muss krank sein"?', answer: 'Der Sprecher ist sich fast sicher', explanation: 'Keine Pflicht, sondern ein Schluss.' },
        { question: 'Was bedeutet „Er soll reich sein"?', answer: 'Andere behaupten das', explanation: 'Der Sprecher bestätigt es nicht.' },
        { question: 'Wie bildet man die Vergangenheit?', answer: 'Modalverb + Partizip II + haben oder sein', explanation: 'Er muss es vergessen haben.' },
      ],
      multipleChoice: [
        { question: 'Was drückt „Das dürfte reichen" aus?', options: ['Eine Erlaubnis', 'Eine begründete Annahme', 'Eine Pflicht'], correctIndex: 1, explanation: 'dürfte ist die subjektive Vermutung.' },
        { question: 'Was bedeutet „Er will nichts gewusst haben"?', options: ['Er möchte nichts wissen', 'Er behauptet es selbst', 'Andere behaupten es'], correctIndex: 1, explanation: 'wollen gibt die Selbstaussage wieder.' },
        { question: 'Welches Modalverb zeigt die höchste Sicherheit?', options: ['mag', 'könnte', 'muss'], correctIndex: 2, explanation: 'muss lässt keine andere Erklärung zu.' },
        { question: 'Was bedeutet „Das mag stimmen, aber …"?', options: ['Eine Einräumung', 'Eine Pflicht', 'Ein Verbot'], correctIndex: 0, explanation: 'mögen räumt ein, bevor das Gegenargument kommt.' },
        { question: 'Ergänze: Sie ___ den Zug verpasst haben. (fast sicher)', options: ['darf', 'muss', 'mag'], correctIndex: 1, explanation: 'muss als hohe Sicherheit.' },
        { question: 'Welches Modalverb markiert eine fremde Behauptung?', options: ['sollen', 'dürfen', 'können'], correctIndex: 0, explanation: 'Er soll … sein.' },
        { question: 'Welcher Satz schließt etwas aus?', options: ['Er kann das gewusst haben.', 'Er kann das unmöglich gewusst haben.', 'Er darf das wissen.'], correctIndex: 1, explanation: 'können in der Verneinung schließt aus.' },
      ],
      fillInTheBlank: [
        { sentence: 'Bei dem Verkehr ___ sie im Stau stehen. (fast sicher)', answer: 'muss', explanation: 'müssen als Schluss.' },
        { sentence: 'Die Zahlen ___ im nächsten Quartal steigen. (Annahme)', answer: 'dürften', explanation: 'dürfte als begründete Vermutung.' },
        { sentence: 'Das Unternehmen ___ davon gewusst haben. (andere behaupten)', answer: 'soll', explanation: 'sollen gibt Fremdaussagen wieder.' },
        { sentence: 'Der Angeklagte ___ die Akten nie gesehen haben. (er selbst)', answer: 'will', explanation: 'wollen gibt die Selbstaussage wieder.' },
        { sentence: 'Das ___ auch an der Software liegen. (Möglichkeit)', answer: 'könnte', explanation: 'könnte als offene Möglichkeit.' },
        { sentence: 'Sie muss den Zug verpasst ___. (haben)', answer: 'haben', explanation: 'Vergangenheit mit Infinitiv Perfekt.' },
      ],
      sentenceBuild: [
        { prompt: 'Fast sicher: Sie steht vermutlich im Stau.', correctAnswer: 'Sie muss im Stau stehen.', explanation: 'müssen als hohe Sicherheit.' },
        { prompt: 'Fremdbehauptung: Andere sagen, die Firma wusste davon.', correctAnswer: 'Die Firma soll davon gewusst haben.', explanation: 'sollen plus Infinitiv Perfekt.' },
        { prompt: 'Vorsichtige Prognose: Die Zahlen steigen wahrscheinlich.', correctAnswer: 'Die Zahlen dürften steigen.', explanation: 'dürfte als begründete Annahme.' },
      ],
    },
    reviewCards: [
      { front: 'Die Sicherheitsskala', back: 'muss > dürfte > könnte > mag.' },
      { front: 'sollen gegen wollen', back: 'soll = andere behaupten · will = er selbst behauptet.' },
      { front: 'Vergangenheit', back: 'Modalverb + Partizip II + haben/sein: Er muss es vergessen haben.' },
    ],
    relatedTopics: ['a2-modal-verbs-deeper', 'b2-reported-speech'],
  }),

  createB2Topic({
    id: 'b2-zweiteilige-konnektoren',
    category: 'Connectors',
    title: 'Zweiteilige Konnektoren',
    shortDescription: 'sowohl … als auch, weder … noch, zwar … aber und die anderen Paare.',
    whyItMatters: 'Diese Paare machen aus einer Aufzählung ein Argument. Sie sind das schnellste Mittel, um von B1 nach B2 zu klingen.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    prerequisites: ['a2-coordinate-connectors'],
    tags: ['konnektoren', 'satzbau'],
    lesson: {
      overview: 'Zweiteilige Konnektoren bestehen aus zwei Wörtern, die zusammengehören und zwei gleichwertige Teile verbinden.',
      coreRule: 'Beide Teile müssen dieselbe Art von Element verbinden — zwei Nomen, zwei Verben oder zwei ganze Sätze.',
      detailedExplanation: [
        'sowohl … als auch verbindet zwei Dinge positiv. Das Verb steht dann im Plural.',
        'weder … noch verneint beide Teile. Ein zusätzliches nicht wäre falsch.',
        'entweder … oder nennt zwei Möglichkeiten, von denen eine gilt.',
        'zwar … aber räumt zuerst etwas ein und stellt dann den Gegensatz.',
        'nicht nur … sondern auch steigert: Der zweite Teil ist der wichtigere.',
        'je … desto verbindet zwei Entwicklungen. Nach je steht der Nebensatz, nach desto folgt sofort das Verb.',
        'einerseits … andererseits stellt zwei Seiten einer Sache nebeneinander.',
        'Achtung: Nach noch und nach entweder … oder kann sich die Wortstellung ändern — das Verb rückt oft nach vorn.',
      ],
      structurePatterns: [
        'sowohl A als auch B — Verb im Plural',
        'weder A noch B — schon verneint',
        'zwar A, aber B — Einräumung und Gegensatz',
        'je + Komparativ …, desto + Komparativ + Verb',
      ],
      memoryTips: [
        'Prüfe, ob beide Teile dieselbe Wortart sind. Passt das nicht, klingt der Satz schief.',
        'weder … noch enthält die Verneinung schon. Zweimal verneinen ist ein häufiger Fehler.',
      ],
      commonMistakes: [
        {
          mistake: 'Er hat weder angerufen noch hat er nicht geschrieben.',
          whyWrong: 'weder … noch ist bereits verneint; ein zweites nicht dreht die Bedeutung um.',
          correctForm: 'Er hat weder angerufen noch geschrieben.',
        },
        {
          mistake: 'Sowohl die Technik als auch der Service hat überzeugt.',
          whyWrong: 'Zwei Subjekte verlangen das Verb im Plural.',
          correctForm: 'Sowohl die Technik als auch der Service haben überzeugt.',
        },
        {
          mistake: 'Je mehr man übt, desto man wird besser.',
          whyWrong: 'Nach desto und dem Komparativ folgt sofort das Verb.',
          correctForm: 'Je mehr man übt, desto besser wird man.',
        },
      ],
      examples: [
        { german: 'Sowohl die Ausstattung als auch der Preis haben uns überzeugt.', english: 'Zwei Subjekte, Verb im Plural.', breakdown: 'haben, nicht hat.' },
        { german: 'Das Angebot ist weder besonders günstig noch besonders flexibel.', english: 'Beide Teile verneint.', breakdown: 'Kein zusätzliches nicht.' },
        { german: 'Wir können entweder den Termin verschieben oder das Team vergrößern.', english: 'Zwei Möglichkeiten.', breakdown: 'entweder … oder.' },
        { german: 'Das Verfahren ist zwar aufwendig, aber es liefert verlässliche Ergebnisse.', english: 'Einräumung plus Gegensatz.', breakdown: 'zwar … aber.' },
        { german: 'Die Maßnahme senkt nicht nur die Kosten, sondern verbessert auch den Service.', english: 'Steigerung mit dem Schwerpunkt hinten.', breakdown: 'nicht nur … sondern auch.' },
        { german: 'Je länger die Verhandlung dauerte, desto unruhiger wurden alle.', english: 'Zwei Entwicklungen.', breakdown: 'je + Verb am Ende, desto + Verb sofort.' },
        { german: 'Einerseits spart der Plan Geld, andererseits kostet er Zeit.', english: 'Zwei Seiten einer Sache.', breakdown: 'Beide Teile sind Hauptsätze.' },
        { german: 'Teils lag es am Wetter, teils an der Organisation.', english: 'Aufteilung einer Ursache.', breakdown: 'teils … teils.' },
      ],
      comparisons: [
        {
          concept: 'zwar … aber oder einerseits … andererseits?',
          explanation: 'zwar … aber gewichtet: Der zweite Teil ist wichtiger. einerseits … andererseits stellt beide Seiten gleichberechtigt nebeneinander. Wer sich nicht festlegen will, nimmt das zweite Paar.',
        },
      ],
      quickSummary: [
        'Beide Teile müssen dieselbe Art von Element verbinden.',
        'weder … noch ist schon verneint.',
        'sowohl … als auch verlangt das Verb im Plural.',
        'Nach desto folgt sofort das Verb.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Warum ist „weder … noch nicht" falsch?', answer: 'weder … noch ist bereits verneint', explanation: 'Ein zweites nicht dreht die Bedeutung um.' },
        { question: 'In welcher Zahl steht das Verb nach „sowohl … als auch"?', answer: 'Im Plural', explanation: 'Zwei Subjekte ergeben einen Plural.' },
        { question: 'Was folgt direkt nach „desto" und dem Komparativ?', answer: 'Das konjugierte Verb', explanation: '…, desto besser wird man.' },
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist richtig?', options: ['Er hat weder angerufen noch nicht geschrieben.', 'Er hat weder angerufen noch geschrieben.', 'Er hat nicht weder angerufen noch geschrieben.'], correctIndex: 1, explanation: 'weder … noch verneint bereits.' },
        { question: 'Ergänze: Sowohl die Technik als auch der Service ___ überzeugt.', options: ['hat', 'haben', 'habt'], correctIndex: 1, explanation: 'Zwei Subjekte verlangen den Plural.' },
        { question: 'Welches Paar nennt zwei Möglichkeiten?', options: ['weder … noch', 'entweder … oder', 'zwar … aber'], correctIndex: 1, explanation: 'Eine von beiden gilt.' },
        { question: 'Welcher Teil ist bei „nicht nur … sondern auch" der wichtigere?', options: ['Der erste', 'Der zweite', 'Beide gleich'], correctIndex: 1, explanation: 'Die Struktur steigert zum zweiten Teil hin.' },
        { question: 'Welche Wortstellung stimmt bei je … desto?', options: ['Je mehr man übt, desto man wird besser.', 'Je mehr man übt, desto besser wird man.', 'Je mehr übt man, desto besser wird man.'], correctIndex: 1, explanation: 'Nach je steht das Verb am Ende, nach desto sofort.' },
        { question: 'Welches Paar räumt zuerst etwas ein?', options: ['zwar … aber', 'sowohl … als auch', 'teils … teils'], correctIndex: 0, explanation: 'zwar leitet die Einräumung ein.' },
        { question: 'Welches Paar stellt zwei Seiten gleichberechtigt nebeneinander?', options: ['nicht nur … sondern auch', 'einerseits … andererseits', 'entweder … oder'], correctIndex: 1, explanation: 'Ohne Gewichtung.' },
      ],
      fillInTheBlank: [
        { sentence: '___ die Ausstattung ___ der Preis haben überzeugt. (beides)', answer: 'Sowohl / als auch', explanation: 'Verbindet zwei Subjekte positiv.' },
        { sentence: 'Er hat ___ angerufen noch geschrieben.', answer: 'weder', explanation: 'weder … noch, ohne zusätzliches nicht.' },
        { sentence: 'Wir können ___ verschieben oder das Team vergrößern.', answer: 'entweder', explanation: 'entweder … oder nennt zwei Möglichkeiten.' },
        { sentence: 'Das Verfahren ist ___ aufwendig, aber verlässlich.', answer: 'zwar', explanation: 'zwar leitet die Einräumung ein.' },
        { sentence: 'Je länger es dauerte, ___ unruhiger wurden alle.', answer: 'desto', explanation: 'je … desto verbindet zwei Entwicklungen.' },
        { sentence: 'Die Maßnahme senkt nicht nur die Kosten, ___ verbessert auch den Service.', answer: 'sondern', explanation: 'nicht nur … sondern auch.' },
      ],
      sentenceBuild: [
        { prompt: 'Verbinde positiv: Die Technik überzeugt. Der Service überzeugt.', correctAnswer: 'Sowohl die Technik als auch der Service überzeugen.', explanation: 'Verb im Plural.' },
        { prompt: 'Verneine beides: Er hat nicht angerufen. Er hat nicht geschrieben.', correctAnswer: 'Er hat weder angerufen noch geschrieben.', explanation: 'Die Verneinung steckt im Konnektor.' },
        { prompt: 'Räume ein: Das Verfahren ist aufwendig. Es ist verlässlich.', correctAnswer: 'Das Verfahren ist zwar aufwendig, aber verlässlich.', explanation: 'zwar … aber.' },
      ],
    },
    reviewCards: [
      { front: 'weder … noch', back: 'Schon verneint — kein zusätzliches nicht.' },
      { front: 'sowohl … als auch', back: 'Zwei Subjekte, Verb im Plural.' },
      { front: 'je … desto', back: 'Nach je Verb am Ende, nach desto Verb sofort.' },
    ],
    relatedTopics: ['a2-coordinate-connectors', 'b2-connector-advanced'],
  }),
];
