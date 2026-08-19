import { GrammarTopic } from '../../../types/grammar';
import { createA2Topic } from './a2GrammarHelpers';

/**
 * Vocabulary strategy, taught as a topic rather than left as folklore.
 *
 * Everything else in this app teaches words. This teaches how to *hold onto*
 * them — the six ways German words hook onto each other, and onto English.
 *
 * It lives at A2 for a reason, not as a level dodge: the centrepiece is the
 * English→German sound bridge, which is inherently bilingual and cannot be
 * taught monolingually at all. A2 is also the last level where the learner
 * still has most of their vocabulary ahead of them, which is exactly when a
 * filing system is worth building.
 *
 * Deliberately does NOT re-teach Komposita or -bar/-los: those are b2-wortbildung.
 */
export const a2GrammarPart4: GrammarTopic[] = [
  createA2Topic({
    id: 'a2-woerter-verbinden',
    category: 'Vocabulary Building',
    title: 'Connecting Words: Six Ways to Make Vocabulary Stick',
    shortDescription: 'The sound bridge from English, word families, opposites, fields, partner verbs, and article hooks.',
    whyItMatters:
      'A word learned alone has one thread holding it in memory, and threads snap. A word learned attached to four other things has four. This is the difference between a learner who forgets 200 words a month and one who does not.',
    difficulty: 'easy',
    estimatedMinutes: 25,
    prerequisites: [],
    tags: ['vocabulary', 'memory', 'word families', 'collocations', 'cognates'],
    lesson: {
      overview:
        'German vocabulary is not a list. It is a network, and words that are connected to something are the ones you can still find under exam pressure. There are six reliable ways to connect a new German word to something you already have.',
      coreRule:
        'Never learn a German word alone. Every new word should arrive attached to at least one of these: its English cousin, its word family, its opposite, its situation, its partner verb, or its article.',
      detailedExplanation: [
        'TRICK 1 — THE SOUND BRIDGE. English and German split from the same language around 1,500 years ago, and the consonants drifted apart in regular, predictable ways. Once you know the drift, thousands of German words stop being new.',
        'English t became German z, tz or ss: to → zu, two → zwei, ten → zehn, tongue → Zunge, heart → Herz, salt → Salz, water → Wasser, eat → essen, foot → Fuß, better → besser, out → aus.',
        'English p became German pf or f: apple → Apfel, plant → Pflanze, pepper → Pfeffer, path → Pfad, ship → Schiff, sleep → schlafen, help → helfen, hope → hoffen, open → offen, deep → tief.',
        'English k became German ch: make → machen, book → Buch, week → Woche, milk → Milch, break → brechen, seek → suchen.',
        'English d became German t: day → Tag, do → tun, door → Tür, daughter → Tochter, drink → trinken, dream → Traum, red → rot, bed → Bett, dead → tot, wide → weit.',
        'English th became German d: thing → Ding, three → drei, thank → danken, thick → dick, thirst → Durst, brother → Bruder, bath → Bad.',
        'English v became German b: have → haben, give → geben, love → lieben, live → leben, seven → sieben, over → über, silver → Silber.',
        'English gh became German ch: night → Nacht, light → Licht, eight → acht, right → recht, laugh → lachen, through → durch, brought → brachte.',
        'The bridge is a hint generator, not a rule. It is superb for recalling a word you half-know and for guessing one you have never met, but it tells you nothing about the article, and it occasionally lies outright: bekommen is to receive, not to become; das Gift is poison, not a present; der Rat is advice, not a rat; also means so, not also. First guess, then check.',
        'TRICK 2 — WORD FAMILIES. One root grows a whole cluster, and the cluster costs barely more than the root: fahren → die Fahrt, der Fahrer, das Fahrzeug, die Abfahrt, erfahren, die Erfahrung. Learn the family, not the word.',
        'Families give you a hook, not a definition. erfahren belongs to fahren but means to find out, not to drive. Use the family to remember the shape of the word; use the dictionary for its meaning.',
        'TRICK 3 — OPPOSITE PAIRS. The brain files opposites next to each other, so a pair costs almost exactly what a single word costs: hell / dunkel, laut / leise, billig / teuer, früh / spät, die Frage / die Antwort, der Anfang / das Ende, die Abfahrt / die Ankunft. Never learn hell without dunkel.',
        'TRICK 4 — WORD FIELDS. Store words by situation instead of alphabetically, because that is how you will need to retrieve them. Everything at a train station in one block; everything at the doctor in another.',
        'Some fields are a gradient rather than a list, and the gradient is the point: gehen, laufen, rennen is one action at rising speed; sagen, erzählen, erklären, behaupten is one action at rising commitment.',
        'TRICK 5 — PARTNER VERBS. German fixes which verb goes with which noun, and the wrong choice is instantly audible to a native speaker. English "make" covers nearly everything; German splits it: eine Entscheidung treffen, eine Frage stellen, einen Termin vereinbaren, Verantwortung übernehmen, Rücksicht nehmen, eine Rolle spielen, eine Prüfung ablegen. Of these, machen fits only einen Fehler machen.',
        'Learn each pairing as one single item, exactly as if it were one word. This is where the most marks are lost in a B1 exam, because a partner verb cannot be reasoned out — it can only be known.',
        'TRICK 6 — A HOOK FOR THE ARTICLE. Most of the time the ending already tells you: -ung, -heit, -keit, -schaft and -tät are die; -chen and -lein are das; -ling and -ismus are der. Those have no exception you will ever meet.',
        'The next tier is reliable but not absolute, so learn the exception together with the rule: -ion is die (but der Spion, das Stadion), -ment is das (but der Moment, der Zement), -um is das (but der Reichtum), -or is der (but das Labor), -er is usually der (but die Butter, das Fenster).',
        'One trap is worth knowing early: the rule only holds when the ending is really a suffix. der Sprung and der Schwung end in the same four letters as die Wohnung, but there the letters belong to the stem — nothing was glued onto a verb. If you cannot find a verb inside the word, the ending rule does not apply to it.',
        'When the ending gives you nothing, build a picture instead. Pick a colour or a place for each gender and put the noun in it — der things in a blue room, die things in a red one, das things in a green one. It feels childish and it works, because an image is stored differently from a fact.',
        'THE META-RULE. Write every noun down as article + word + plural, in one breath: „die Leistung, -en". That is one item, not three. Adding the article or the plural later costs roughly three times what it costs now.',
      ],
      structurePatterns: [
        'Sound bridge: t → z/ss · p → pf/f · k → ch · d → t · th → d · v → b · gh → ch',
        'Word family: one root → verb + action noun + person + compound',
        'Opposite pair: hell ⇄ dunkel, learned in one go',
        'Word field: one situation → ten words you will need together',
        'Partner verb: Entscheidung + treffen, Frage + stellen, Termin + vereinbaren',
        'Every noun = article + word + plural, as a single item',
      ],
      memoryTips: [
        'Say the English word out loud in a heavy German accent and see what falls out: water → vasser → Wasser. It is a joke that happens to be a method.',
        'A word learned alone is a word half learned. Before you close the app, attach it to a family, an opposite, or a partner verb.',
        'When you meet a long unknown word, look for the root you already know inside it before you reach for the dictionary.',
        'Test yourself from German to English AND from English to German. Recognising a word is not the same skill as producing it, and only the second one gets you through a speaking exam.',
      ],
      commonMistakes: [
        {
          mistake: 'Ich mache eine Entscheidung.',
          whyWrong: 'German fixes the partner verb, and Entscheidung takes treffen. This is a direct translation of English "make a decision".',
          correctForm: 'Ich treffe eine Entscheidung.',
        },
        {
          mistake: 'Ich mache eine Frage.',
          whyWrong: 'A question in German is placed, not made.',
          correctForm: 'Ich stelle eine Frage.',
        },
        {
          mistake: 'Ich bekomme Lehrer.',
          whyWrong: 'The sound bridge is misleading here: bekommen means to receive, not to become.',
          correctForm: 'Ich werde Lehrer.',
        },
        {
          mistake: 'Leistung war sehr gut.',
          whyWrong: 'The noun was learned without its article, so there is nothing to put in front of it.',
          correctForm: 'Die Leistung war sehr gut.',
        },
        {
          mistake: 'Ich erfahre jeden Tag mit dem Bus zur Arbeit.',
          whyWrong: 'erfahren is in the family of fahren but means to find out. A family gives you the spelling, never the meaning.',
          correctForm: 'Ich fahre jeden Tag mit dem Bus zur Arbeit.',
        },
      ],
      examples: [
        { german: 'Das Wasser ist heute zu kalt zum Schwimmen.', english: 'The water is too cold for swimming today.', breakdown: 'water → Wasser: English t becomes German ss.' },
        { german: 'Das Kind trinkt jeden Morgen Milch.', english: 'The child drinks milk every morning.', breakdown: 'drink → trinken (d → t), milk → Milch (k → ch).' },
        { german: 'Meine Tochter liest jede Nacht ein Buch.', english: 'My daughter reads a book every night.', breakdown: 'daughter → Tochter and night → Nacht (gh → ch), book → Buch (k → ch).' },
        { german: 'Der Apfel ist gesund, aber der Pfeffer ist mir zu scharf.', english: 'The apple is healthy, but the pepper is too hot for me.', breakdown: 'apple → Apfel, pepper → Pfeffer: English p becomes pf.' },
        { german: 'Wir haben sieben Bücher über das Wochenende gelesen.', english: 'We read seven books over the weekend.', breakdown: 'have → haben, seven → sieben: English v becomes b.' },
        { german: 'Wir treffen die Entscheidung erst nächste Woche.', english: 'We will not make the decision until next week.', breakdown: 'Entscheidung takes treffen, never machen. week → Woche (k → ch).' },
        { german: 'Darf ich Ihnen eine Frage stellen?', english: 'May I ask you a question?', breakdown: 'A question is placed in German, not made.' },
        { german: 'Nach der Abfahrt dauert die Fahrt zwei Stunden.', english: 'After departure the journey takes two hours.', breakdown: 'One family: fahren, die Abfahrt, die Fahrt. One pair: die Abfahrt / die Ankunft.' },
        { german: 'Sie hat den Brief bekommen und ist danach ruhiger geworden.', english: 'She received the letter and became calmer afterwards.', breakdown: 'bekommen = to receive, werden = to become. The bridge misleads here.' },
        { german: 'Im Sommer bleibt es lange hell, im Winter wird es früh dunkel.', english: 'In summer it stays light for a long time, in winter it gets dark early.', breakdown: 'hell and dunkel are one pair, learned in one go.' },
        { german: 'Ich möchte für morgen einen Termin vereinbaren.', english: 'I would like to arrange an appointment for tomorrow.', breakdown: 'vereinbaren is the formal partner verb; ausmachen and machen are the everyday ones.' },
        { german: 'Er hat viel Erfahrung, aber er fährt nicht gern Auto.', english: 'He has a lot of experience, but he does not like driving.', breakdown: 'Erfahrung and fahren share a root and share no meaning.' },
      ],
      comparisons: [
        {
          concept: 'Word family or word field?',
          explanation:
            'A family shares a root: fahren, die Fahrt, der Fahrer, die Abfahrt. A field shares a situation: der Bahnhof, die Fahrkarte, der Zug, das Gleis, umsteigen. The family helps you build words you have never seen. The field helps you find words while you are speaking. You need both, and they overlap only by accident.',
        },
        {
          concept: 'When the sound bridge lies',
          explanation:
            'bekommen is to receive, not to become. das Gift is poison, not a present. der Rat is advice, not a rat. also means so, not also. der Chef is the boss, not a cook. eventuell means possibly, not eventually. Treat the bridge as a first guess you then verify — it is right often enough to be worth the occasional embarrassment.',
        },
        {
          concept: 'machen, treffen, stellen or vereinbaren?',
          explanation:
            'English „make" and „have" swallow a dozen German verbs. German keeps them apart: eine Entscheidung treffen, eine Frage stellen, einen Termin vereinbaren, Verantwortung übernehmen, Rücksicht nehmen, eine Rolle spielen. machen survives in einen Fehler machen and Urlaub machen — and, in speech, einen Termin machen, though vereinbaren is the safer choice in writing.',
        },
        {
          concept: 'Recognising a word or producing it',
          explanation:
            'Reading German → English is recognition, and it is the easy direction. Speaking needs English → German, which is production. A word can be solidly in the first list and completely missing from the second, which is why a learner who "knows" 3,000 words can still stall mid-sentence. Always drill both ways.',
        },
      ],
      quickSummary: [
        'Never learn a word alone — attach it to a family, an opposite, a field, or a partner verb.',
        'The sound bridge turns English into a first guess: t → z/ss, p → pf/f, k → ch, d → t, th → d, v → b, gh → ch.',
        'The bridge is a hint, not a rule: bekommen, Gift, Rat and also all break it.',
        'German fixes partner verbs — eine Entscheidung treffen, eine Frage stellen — and they can only be learned, never worked out.',
        'Learn every noun as article + word + plural, in one breath.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'English "water" and German "Wasser" — which consonant changed?', answer: 't became ss', explanation: 'The same shift gives eat → essen, foot → Fuß, better → besser.' },
        { question: 'Which German verb goes with "eine Entscheidung"?', answer: 'treffen', explanation: 'eine Entscheidung treffen. "machen" is a direct translation from English and is wrong.' },
        { question: 'Which German verb goes with "eine Frage"?', answer: 'stellen', explanation: 'A question in German is placed, not made.' },
        { question: 'What does "bekommen" actually mean?', answer: 'to receive', explanation: 'To become is werden. This is the most expensive false friend in German.' },
        { question: 'English "night" — what does the sound bridge predict?', answer: 'Nacht', explanation: 'gh becomes ch: light → Licht, eight → acht, right → recht.' },
        { question: 'Name three words in the family of "fahren".', answer: 'die Fahrt, der Fahrer, die Abfahrt', explanation: 'Also das Fahrzeug, erfahren and die Erfahrung.' },
        { question: 'What is the opposite of "hell"?', answer: 'dunkel', explanation: 'Learn the pair together — it costs almost nothing more than the single word.' },
        { question: 'Which endings tell you a noun is „die“?', answer: '-ung, -heit, -keit, -schaft, -tät', explanation: 'Those four are watertight. -ion is nearly as good, with der Spion and das Stadion as its exceptions.' },
        { question: 'What does "das Gift" mean?', answer: 'poison', explanation: 'A present is das Geschenk. The bridge fails here.' },
        { question: 'How should you write down a new noun?', answer: 'Article + word + plural, together', explanation: '„die Leistung, -en" is one item. Adding the article later costs three times as much.' },
        { question: 'What is the difference between a word family and a word field?', answer: 'A family shares a root, a field shares a situation', explanation: 'fahren/die Fahrt is a family; Bahnhof/Fahrkarte/Zug is a field.' },
        { question: 'Which verb goes with „einen Termin"?', answer: 'vereinbaren (formal) or ausmachen', explanation: 'machen is fine in speech, but vereinbaren is what a written or formal context wants.' },
      ],
      multipleChoice: [
        { question: 'English "water" became German "Wasser". Which change is that?', options: ['English t becomes German ss or z', 'English w becomes German v', 'English r disappears'], correctIndex: 0, explanation: 'The same shift gives eat → essen, foot → Fuß, out → aus.' },
        { question: 'The sound bridge turns English "book" into which German word?', options: ['das Bock', 'das Buch', 'das Back'], correctIndex: 1, explanation: 'English k becomes German ch: make → machen, week → Woche, milk → Milch.' },
        { question: 'Which verb belongs with „eine Entscheidung"?', options: ['machen', 'treffen', 'nehmen'], correctIndex: 1, explanation: 'eine Entscheidung treffen. "machen" copies English and marks you as a beginner.' },
        { question: 'Which verb belongs with „eine Frage"?', options: ['stellen', 'machen', 'geben'], correctIndex: 0, explanation: 'eine Frage stellen — a question is placed, not made.' },
        { question: 'English "night" becomes which German word?', options: ['die Nicht', 'die Nacht', 'die Nackt'], correctIndex: 1, explanation: 'gh becomes ch: light → Licht, eight → acht, brought → brachte.' },
        { question: 'What does „bekommen" mean?', options: ['to become', 'to receive', 'to come back'], correctIndex: 1, explanation: 'To become is werden. The sound bridge lies here, and it lies expensively.' },
        { question: 'Which word belongs to the family of „fahren"?', options: ['die Abfahrt', 'der Faden', 'die Ferien'], correctIndex: 0, explanation: 'Also die Fahrt, der Fahrer, das Fahrzeug, die Erfahrung.' },
        { question: 'What is the opposite of „hell"?', options: ['hoch', 'laut', 'dunkel'], correctIndex: 2, explanation: 'hell / dunkel is one pair. Learn both or neither.' },
        { question: 'English "apple" becomes which German word?', options: ['der Apfel', 'der Appel', 'der Afel'], correctIndex: 0, explanation: 'English p becomes pf: pepper → Pfeffer, plant → Pflanze, path → Pfad.' },
        { question: 'What does „das Gift" mean?', options: ['a present', 'poison', 'a talent'], correctIndex: 1, explanation: 'A present is das Geschenk. This is a classic false friend.' },
        { question: 'What does „der Rat" mean?', options: ['a rat', 'a wheel', 'advice'], correctIndex: 2, explanation: 'A rat is die Ratte and a wheel is das Rad. Three words, one trap.' },
        { question: 'English "give" becomes which German verb?', options: ['geben', 'gieben', 'kaben'], correctIndex: 0, explanation: 'English v becomes b: have → haben, love → lieben, seven → sieben.' },
        { question: 'Which ending points to the article „die“?', options: ['-chen', '-ung', '-ling'], correctIndex: 1, explanation: '-chen is das and -ling is der. Careful though: der Sprung only looks like an -ung word — there the letters belong to the stem, not to a suffix.' },
        { question: 'Which ending really does guarantee the article „das“?', options: ['-chen', '-heit', '-or'], correctIndex: 0, explanation: 'das Mädchen, das Brötchen — even when the meaning is female. -heit is die, and -or is usually der but not always (das Labor).' },
        { question: 'Which verb belongs with „einen Termin"?', options: ['stellen', 'treffen', 'vereinbaren'], correctIndex: 2, explanation: 'einen Termin vereinbaren, or ausmachen in everyday speech. stellen belongs to Frage and treffen to Entscheidung.' },
        { question: 'Which of these really does take „machen"?', options: ['eine Entscheidung', 'einen Fehler', 'eine Frage'], correctIndex: 1, explanation: 'einen Fehler machen and Urlaub machen are genuine. The other two take treffen and stellen.' },
        { question: 'What is the difference between a word family and a word field?', options: ['A family shares a root, a field shares a situation', 'A family shares a gender, a field shares a level', 'They are two names for the same thing'], correctIndex: 0, explanation: 'fahren/die Fahrt is a family; Bahnhof/Fahrkarte/Zug is a field.' },
        { question: 'Why is „gehen, laufen, rennen" worth learning as one block?', options: ['They are all irregular', 'They are one action at rising speed', 'They all take the dative'], correctIndex: 1, explanation: 'A gradient field: the block is easier to hold than three separate words.' },
        { question: 'What is the best way to write down a new noun?', options: ['The word alone', 'The word and its translation', 'Article + word + plural, together'], correctIndex: 2, explanation: '„die Leistung, -en" is one item, not three. Adding the rest later costs far more.' },
        { question: 'The verb „erfahren" is in the family of „fahren". What does it mean?', options: ['to drive away', 'to find out', 'to drive well'], correctIndex: 1, explanation: 'A word family gives you the spelling, never the meaning.' },
      ],
      fillInTheBlank: [
        { sentence: 'Ich trinke jeden Tag zwei Liter ___. (English: water)', answer: 'Wasser', explanation: 'water → Wasser: English t becomes German ss.' },
        { sentence: 'Meine ___ liest jeden Abend ein Buch. (English: daughter)', answer: 'Tochter', explanation: 'daughter → Tochter: gh becomes ch.' },
        { sentence: 'Wir ___ die Entscheidung morgen. (partner verb for Entscheidung)', answer: 'treffen', explanation: 'eine Entscheidung treffen, never machen.' },
        { sentence: 'Darf ich Ihnen eine Frage ___? (partner verb for Frage)', answer: 'stellen', explanation: 'A question is placed in German, not made.' },
        { sentence: 'Im Winter wird es sehr früh ___. (opposite of hell)', answer: 'dunkel', explanation: 'hell / dunkel is one pair, learned together.' },
        { sentence: 'Die ___ von Hamburg nach Berlin dauert zwei Stunden. (from fahren: the journey)', answer: 'Fahrt', explanation: 'Same family as fahren, der Fahrer and die Abfahrt.' },
        { sentence: 'Sie hat gestern einen langen Brief ___. (received — not "became")', answer: 'bekommen', explanation: 'bekommen = to receive. To become is werden.' },
        { sentence: 'Mein Bruder möchte Arzt ___. (to become)', answer: 'werden', explanation: 'This is the verb bekommen is so often confused with.' },
        { sentence: 'Zum Frühstück esse ich meistens einen ___. (English: apple)', answer: 'Apfel', explanation: 'apple → Apfel: English p becomes pf.' },
        { sentence: 'Das ___ liegt schon seit Wochen auf dem Tisch. (English: book)', answer: 'Buch', explanation: 'book → Buch: English k becomes ch.' },
        { sentence: 'Wir haben ___ Bücher gekauft. (English: seven)', answer: 'sieben', explanation: 'seven → sieben: English v becomes b, as in have → haben and love → lieben.' },
        { sentence: 'Die Sonne scheint und draußen ist es sehr ___. (opposite of dunkel)', answer: 'hell', explanation: 'The other half of the pair.' },
        { sentence: '___ Leistung war wirklich ausgezeichnet. (article for a noun ending in -ung)', answer: 'Die', explanation: '-ung is always die, without exception.' },
        { sentence: '___ Mädchen wartet vor der Tür. (article for a noun ending in -chen)', answer: 'Das', explanation: '-chen is always das, even when the meaning is female.' },
        { sentence: 'Ich möchte für Dienstag einen Termin ___. (the formal verb for arranging one)', answer: 'vereinbaren', explanation: 'einen Termin vereinbaren is the formal choice; ausmachen and machen are the everyday ones.' },
        { sentence: 'Entschuldigung, da habe ich einen Fehler ___. (the one that really does take machen)', answer: 'gemacht', explanation: 'einen Fehler machen is genuine German.' },
        { sentence: 'Die ___ ist um acht, die Ankunft um zehn. (opposite of Ankunft)', answer: 'Abfahrt', explanation: 'die Abfahrt / die Ankunft — one pair, and both are in the family of fahren and kommen.' },
        { sentence: 'Kannst du mir bitte kurz ___? (English: help)', answer: 'helfen', explanation: 'help → helfen: English p becomes f.' },
        { sentence: 'Wir gehen nächste ___ ins Kino. (English: week)', answer: 'Woche', explanation: 'week → Woche: English k becomes ch.' },
        { sentence: 'Er hat viel ___ in diesem Beruf. (from erfahren: experience)', answer: 'Erfahrung', explanation: 'Family of fahren, meaning of erfahren — the root gives spelling, not sense.' },
      ],
      sentenceBuild: [
        { prompt: 'Say: We are making the decision tomorrow. (use the right partner verb)', correctAnswer: 'Wir treffen die Entscheidung morgen.', explanation: 'eine Entscheidung treffen — machen would be a direct translation from English.' },
        { prompt: 'Say: May I ask you a question? (use the right partner verb)', correctAnswer: 'Darf ich Ihnen eine Frage stellen?', explanation: 'eine Frage stellen: a question is placed in German.' },
        { prompt: 'Say: The water is too cold for me today.', correctAnswer: 'Das Wasser ist mir heute zu kalt.', explanation: 'water → Wasser, and the person who finds it cold goes in the dative.' },
        { prompt: 'Say: My daughter reads a book every night.', correctAnswer: 'Meine Tochter liest jede Nacht ein Buch.', explanation: 'Three bridges in one sentence: daughter → Tochter, night → Nacht, book → Buch.' },
        { prompt: 'Say: She received the letter yesterday.', correctAnswer: 'Sie hat den Brief gestern bekommen.', explanation: 'bekommen = to receive. Using werden here would mean she turned into the letter.' },
        { prompt: 'Say: My brother wants to become a doctor.', correctAnswer: 'Mein Bruder möchte Arzt werden.', explanation: 'werden = to become, and the profession takes no article.' },
        { prompt: 'Say: The journey takes about two hours.', correctAnswer: 'Die Fahrt dauert etwa zwei Stunden.', explanation: 'die Fahrt, from the family of fahren.' },
        { prompt: 'Say: In winter it gets dark early.', correctAnswer: 'Im Winter wird es früh dunkel.', explanation: 'dunkel, the other half of the hell / dunkel pair.' },
        { prompt: 'Say: He has a lot of experience in this job.', correctAnswer: 'Er hat viel Erfahrung in diesem Beruf.', explanation: 'die Erfahrung sits in the family of fahren but keeps the meaning of erfahren.' },
      { prompt: 'Say: We would like to arrange an appointment for Tuesday. (formal)', correctAnswer: 'Wir möchten für Dienstag einen Termin vereinbaren.', explanation: 'vereinbaren is the formal partner verb for Termin.' },
      ],
    },
    reviewCards: [
      { front: 'The sound bridge, in one line', back: 't → z/ss · p → pf/f · k → ch · d → t · th → d · v → b · gh → ch' },
      { front: 'water · night · apple · give', back: 'Wasser · Nacht · Apfel · geben' },
      { front: 'When the bridge lies', back: 'bekommen = receive · Gift = poison · Rat = advice · also = so · Chef = boss' },
      { front: 'Family of fahren', back: 'die Fahrt · der Fahrer · das Fahrzeug · die Abfahrt · erfahren · die Erfahrung' },
      { front: 'Partner verbs you cannot guess', back: 'Entscheidung treffen · Frage stellen · Termin vereinbaren · Verantwortung übernehmen · Fehler machen' },
      { front: 'Family or field?', back: 'Family = same root (fahren, Fahrt). Field = same situation (Bahnhof, Fahrkarte, Zug).' },
      { front: 'How to write down a noun', back: 'Article + word + plural, in one breath: „die Leistung, -en".' },
      { front: 'Endings with no exceptions', back: 'die: -ung -heit -keit -schaft -tät · das: -chen -lein · der: -ling -ismus' },
      { front: 'Endings that need their exception learned too', back: '-ion die (der Spion) · -ment das (der Moment) · -or der (das Labor) · -er der (die Butter)' },
    ],
    relatedTopics: ['b2-wortbildung', 'a2-a1-case-bridge'],
  }),
];
