import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for the Tenses category.
 *
 * The Perfekt is the tense an A2 learner speaks in, and it fails in two places:
 * choosing haben or sein, and building the participle. Both are drilled here
 * with the irregular forms the learner will actually meet, rather than with a
 * table to memorise — a participle is only useful once it is attached to a
 * sentence somebody might say.
 */
export const a2DepthTenses: A2DepthMap = {
  'a2-perfekt-depth': {
    detail: [
      'The Perfekt is the normal past tense in spoken German. The Präteritum is mostly written — with the exception of sein, haben and the modals, which use the Präteritum even in speech.',
      'The conjugated part is the helper, never the participle. Ich habe gearbeitet: habe carries the person, gearbeitet never changes.',
      'The participle closes the sentence frame, so everything else fits between the helper and it: Ich habe gestern mit meinem Vermieter über den Vertrag gesprochen.',
      'In a subordinate clause the whole verb group moves to the end and the helper goes last: …, weil ich lange gearbeitet habe.',
      'Time words such as gestern, letzte Woche and vor zwei Tagen do not change the tense — they just tell the listener when. The Perfekt is used with or without them.',
    ],
    patterns: [
      'Main clause: helper (position 2) + … + participle (end)',
      'Subordinate clause: … + participle + helper (very end)',
      'Question: helper first — Hast du schon gegessen?',
    ],
    tips: [
      'If you can say the sentence in English with "have", the German Perfekt is nearly always right — and it is right in plenty of places English would use a simple past too.',
      'Build the sentence from the outside in: helper first, participle last, then fill the middle.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe gearbeitet gestern lange.',
        whyWrong: 'The participle closes the clause; nothing may follow it.',
        correctForm: 'Ich habe gestern lange gearbeitet.',
      },
      {
        mistake: '…, weil ich habe lange gearbeitet.',
        whyWrong: 'In a weil-clause the conjugated helper goes to the very end, behind the participle.',
        correctForm: '…, weil ich lange gearbeitet habe.',
      },
    ],
    examples: [
      { german: 'Hast du den Antrag schon abgeschickt?', english: 'Have you already sent off the application?', breakdown: 'Question: helper first, participle last.' },
      { german: 'Wir haben letzte Woche eine Wohnung besichtigt.', english: 'We viewed a flat last week.', breakdown: 'Time phrase inside the frame.' },
      { german: 'Ich konnte nicht kommen, weil ich lange gearbeitet habe.', english: 'I could not come because I worked late.', breakdown: 'weil-clause: participle then helper.' },
      { german: 'Gestern bin ich sehr früh aufgestanden.', english: 'Yesterday I got up very early.', breakdown: 'Time phrase in position 1, sein as helper, participle last.' },
    ],
    comparisons: [
      {
        concept: 'Perfekt vs Präteritum in speech',
        explanation: 'Ich habe gearbeitet and Ich arbeitete mean the same thing, but only the first sounds natural in conversation. The Präteritum survives in speech for war, hatte and the modals, and otherwise belongs to books and news reports.',
      },
    ],
    summary: [
      'The helper is conjugated; the participle never changes.',
      'Participle last in a main clause, helper last in a subordinate one.',
    ],
    checks: [
      { question: 'Where does the participle go in a main clause?', answer: 'At the very end', explanation: 'Nothing follows it.' },
      { question: 'What happens in a weil-clause?', answer: 'The helper moves behind the participle, to the very end', explanation: '…, weil ich lange gearbeitet habe.' },
    ],
    choices: [
      {
        question: 'Which weil-clause is correct?',
        options: ['…, weil ich habe lange gearbeitet.', '…, weil ich lange gearbeitet habe.', '…, weil habe ich lange gearbeitet.'],
        correctIndex: 1,
        explanation: 'Participle first, conjugated helper last.',
      },
      {
        question: 'Complete: ___ du gestern den Vermieter angerufen?',
        options: ['Hast', 'Bist', 'Warst'],
        correctIndex: 0,
        explanation: 'anrufen takes haben, and the helper opens a yes/no question.',
      },
      {
        question: 'Which part carries the person in the Perfekt?',
        options: ['The participle', 'The helper verb', 'Both'],
        correctIndex: 1,
        explanation: 'ich habe / du hast / er hat — the participle never changes.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Wir haben besichtigt die Wohnung.', 'Wir haben die Wohnung besichtigt.', 'Wir die Wohnung besichtigt haben.'],
        correctIndex: 1,
        explanation: 'The participle closes the frame.',
      },
      {
        question: 'Which tense do Germans normally speak the past in?',
        options: ['Präteritum', 'Perfekt', 'Plusquamperfekt'],
        correctIndex: 1,
        explanation: 'Except for sein, haben and the modals, speech uses the Perfekt.',
      },
      // ── Participle formation: the four shapes, one after the other ──────────
      { question: 'What is the participle of probieren?', options: ['probiert', 'geprobiert', 'geprobt'], correctIndex: 0,
        explanation: 'Verbs ending in -ieren never take ge-. The participle looks like the present tense.' },
      { question: 'What is the participle of erzählen?', options: ['geerzählt', 'erzählt', 'erzählen'], correctIndex: 1,
        explanation: 'er- is inseparable, and inseparable verbs take no ge-.' },
      { question: 'What is the participle of aufräumen?', options: ['geaufräumt', 'aufgeräumt', 'aufräumt'], correctIndex: 1,
        explanation: 'In a separable verb the ge- sits between the prefix and the stem.' },
      { question: 'What is the participle of beginnen?', options: ['begonnen', 'gebegonnen', 'begonnt'], correctIndex: 0,
        explanation: 'Inseparable and irregular: no ge-, but the vowel changes and the ending is -en.' },
      { question: 'What is the participle of aufgeben?', options: ['aufgegeben', 'geaufgegeben', 'aufgegebt'], correctIndex: 0,
        explanation: 'Separable and irregular: prefix, then ge-, then the irregular stem with -en.' },
      { question: 'What is the participle of gießen?', options: ['gegießt', 'gegossen', 'gegießen'], correctIndex: 1,
        explanation: 'Irregular: the vowel changes to o and the ending is -en.' },
      { question: 'Which group never takes ge-?', options: ['Separable verbs', 'Verbs on -ieren and inseparable verbs', 'Irregular verbs'], correctIndex: 1,
        explanation: 'Those two groups have an unstressed first syllable, and ge- only attaches to a stressed stem.' },
      { question: 'Where does ge- go in a separable verb?', options: ['In front of the prefix', 'Between prefix and stem', 'It is dropped'], correctIndex: 1,
        explanation: 'eingekauft, aufgestanden, mitgebracht — always sandwiched inside.' },
      // ── haben or sein ──────────────────────────────────────────────────────
      { question: 'Complete: Ich ___ heute früh aufgestanden.', options: ['habe', 'bin', 'war'], correctIndex: 1,
        explanation: 'aufstehen is a change of position, so it takes sein.' },
      { question: 'Complete: Der Bus ___ leider schon weggefahren.', options: ['hat', 'ist', 'war'], correctIndex: 1,
        explanation: 'wegfahren is movement from A to B, so sein.' },
      { question: 'Complete: Sie ___ den ganzen Garten gegossen.', options: ['hat', 'ist', 'war'], correctIndex: 0,
        explanation: 'gießen has a direct object, so it takes haben.' },
      { question: 'Which verb takes sein in the Perfekt?', options: ['bleiben', 'kaufen', 'lesen'], correctIndex: 0,
        explanation: 'bleiben and passieren take sein even though nothing moves — they are learned as exceptions.' },
      { question: 'Which past sentence about going home is right?', options: ['Ich habe nach Hause gegangen.', 'Ich bin nach Hause gegangen.', 'Ich war nach Hause gegangen.'], correctIndex: 1,
        explanation: 'gehen is movement, so sein. The third option is Plusquamperfekt and needs a second past event.' },
      { question: 'Complete: Was ___ dir denn passiert?', options: ['hat', 'ist', 'war'], correctIndex: 1,
        explanation: 'passieren always takes sein.' },
    ],
    blanks: [
      { sentence: 'Wir ___ am Wochenende viel Deutsch gelernt.', answer: 'haben', explanation: 'lernen takes haben.' },
      { sentence: 'Ich bin müde, weil ich schlecht geschlafen ___.', answer: 'habe', explanation: 'In a weil-clause the helper goes to the very end.' },
      { sentence: '___ ihr gestern im Kino gewesen?', answer: 'Seid', explanation: 'sein forms its own Perfekt with sein: ihr seid gewesen.' },
      { sentence: 'Sie hat den ganzen Nachmittag beim Arzt ___. (warten)', answer: 'gewartet', explanation: 'Regular participle: ge + wart + et, because the stem ends in -t.' },
      { sentence: 'Ich habe die Blumen schon ___. (gießen)', answer: 'gegossen', explanation: 'Irregular: the vowel changes to o, ending -en.' },
      { sentence: 'Wir haben das neue Café gestern ___. (probieren)', answer: 'probiert', explanation: 'Verbs on -ieren take no ge-.' },
      { sentence: 'Er hat mir die ganze Geschichte ___. (erzählen)', answer: 'erzählt', explanation: 'er- is inseparable, so no ge-.' },
      { sentence: 'Sie hat ihr Zimmer endlich ___. (aufräumen)', answer: 'aufgeräumt', explanation: 'Separable: auf + ge + räum + t.' },
      { sentence: 'Der Kurs hat schon im September ___. (beginnen)', answer: 'begonnen', explanation: 'Inseparable and irregular: begonnen, never gebegonnen.' },
      { sentence: 'Ich habe das Rauchen letztes Jahr ___. (aufgeben)', answer: 'aufgegeben', explanation: 'Separable and irregular: auf + ge + geben.' },
      { sentence: 'Wir haben das Formular gemeinsam ___. (ausfüllen)', answer: 'ausgefüllt', explanation: 'Separable: aus + ge + füll + t.' },
      { sentence: 'Hast du den Vertrag wirklich ___? (verstehen)', answer: 'verstanden', explanation: 'ver- is inseparable and the stem is irregular.' },
      { sentence: 'Ich ___ gestern sehr früh aufgestanden.', answer: 'bin', explanation: 'aufstehen is a change of position, so sein.' },
      { sentence: 'Der Zug ___ pünktlich angekommen.', answer: 'ist', explanation: 'ankommen is movement, so sein.' },
      { sentence: 'Sie ___ den ganzen Tag im Büro gearbeitet.', answer: 'hat', explanation: 'arbeiten takes haben.' },
      { sentence: 'Wir ___ zwei Stunden im Stau gestanden.', answer: 'haben', explanation: 'stehen takes haben in the north and centre; sein is heard in the south.' },
      { sentence: 'Was ___ dir denn gestern passiert?', answer: 'ist', explanation: 'passieren always takes sein.' },
      { sentence: 'Ich bin heute zu spät gekommen, weil ich ___. (verschlafen)', answer: 'verschlafen habe', explanation: 'In a weil-clause the participle comes first and the helper closes the sentence.' },
      { sentence: 'Sie sind gestern lange ___. (bleiben)', answer: 'geblieben', explanation: 'bleiben takes sein and is irregular: geblieben.' },
    ],
    builds: [
      { prompt: 'Say: I filled in the application yesterday.', correctAnswer: 'Ich habe gestern den Antrag ausgefüllt.', explanation: 'Helper second, participle last.' },
      { prompt: 'Say: Have you already paid the rent?', correctAnswer: 'Hast du die Miete schon bezahlt?', explanation: 'Question: helper first, participle at the end.' },
      { prompt: 'Say: I watered the garden this morning.', correctAnswer: 'Ich habe heute Morgen den Garten gegossen.', explanation: 'gießen → gegossen, and the participle closes the sentence.' },
      { prompt: 'Say: She tidied up her room yesterday.', correctAnswer: 'Sie hat gestern ihr Zimmer aufgeräumt.', explanation: 'Separable participle: auf + ge + räumt.' },
      { prompt: 'Say: The course began in September.', correctAnswer: 'Der Kurs hat im September begonnen.', explanation: 'Inseparable, so begonnen without ge-.' },
      { prompt: 'Say: I got up at six today.', correctAnswer: 'Ich bin heute um sechs aufgestanden.', explanation: 'aufstehen takes sein.' },
      { prompt: 'Say: We tried the new restaurant.', correctAnswer: 'Wir haben das neue Restaurant probiert.', explanation: 'Verbs on -ieren take no ge-.' },
      { prompt: 'Say: He told me the whole story.', correctAnswer: 'Er hat mir die ganze Geschichte erzählt.', explanation: 'Dative before accusative, participle last.' },
      { prompt: 'Say: I am tired because I slept badly.', correctAnswer: 'Ich bin müde, weil ich schlecht geschlafen habe.', explanation: 'In the weil-clause the helper moves right to the end.' },
    ],
    cards: [
      { front: 'What is conjugated in the Perfekt?', back: 'The helper (habe/bin). The participle never changes.' },
      { front: 'Perfekt in a weil-clause', back: '…, weil ich lange gearbeitet habe — participle, then helper, at the very end.' },
    ],
  },

  'a2-perfekt-haben-vs-sein': {
    detail: [
      'sein is used by a small, learnable group: verbs of movement from A to B (gehen, fahren, fliegen, kommen, laufen, reisen), verbs of change of state (aufstehen, einschlafen, aufwachen, werden, wachsen), and the three specials bleiben, sein and passieren.',
      'Everything else — which is the overwhelming majority — takes haben. If a verb has an accusative object, it takes haben, without exception.',
      'bleiben is the one that surprises people: it means the opposite of movement and still takes sein. Ich bin zu Hause geblieben.',
      'sein forms its own Perfekt with sein: Ich bin krank gewesen. So does werden: Er ist Lehrer geworden.',
      'A few verbs switch depending on the sentence. Ich bin nach Hause gefahren (movement, sein) but Ich habe das Auto gefahren (accusative object, haben).',
    ],
    patterns: [
      'sein: movement A → B · change of state · bleiben, sein, passieren',
      'haben: everything else, and always when there is an accusative object',
    ],
    tips: [
      'Ask one question: does the subject end up somewhere or in some state that it was not in before? If yes, sein.',
      'An accusative object settles it instantly — haben.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe nach Berlin gefahren.',
        whyWrong: 'This is movement from one place to another with no object, so it needs sein.',
        correctForm: 'Ich bin nach Berlin gefahren.',
      },
      {
        mistake: 'Ich habe zu Hause geblieben.',
        whyWrong: 'bleiben takes sein even though nothing moves.',
        correctForm: 'Ich bin zu Hause geblieben.',
      },
    ],
    examples: [
      { german: 'Das Kind ist sofort eingeschlafen.', english: 'The child fell asleep immediately.', breakdown: 'Change of state → sein.' },
      { german: 'Ich habe das Auto in die Garage gefahren.', english: 'I drove the car into the garage.', breakdown: 'das Auto is an accusative object → haben.' },
      { german: 'Was ist gestern passiert?', english: 'What happened yesterday?', breakdown: 'passieren always takes sein.' },
      { german: 'Er ist letztes Jahr Vater geworden.', english: 'He became a father last year.', breakdown: 'werden takes sein.' },
    ],
    comparisons: [
      {
        concept: 'Ich bin gefahren vs Ich habe gefahren',
        explanation: 'Same verb, two auxiliaries, and the object decides. Without an object it is movement (Ich bin zur Arbeit gefahren); with one it is an action performed on something (Ich habe den Bus gefahren — I drove the bus).',
      },
    ],
    summary: [
      'sein = movement, change of state, plus bleiben, sein and passieren.',
      'An accusative object always means haben.',
    ],
    checks: [
      { question: 'Which helper does bleiben take?', answer: 'sein', explanation: 'Ich bin zu Hause geblieben — the exception worth memorising.' },
      { question: 'Which helper does a verb with an accusative object take?', answer: 'haben', explanation: 'Always, with no exceptions.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich habe gestern lange geschlafen.', 'Ich bin gestern lange geschlafen.', 'Ich habe gestern lange geschlaft.'],
        correctIndex: 0,
        explanation: 'schlafen is not movement and not a change of state → haben. The participle is geschlafen.',
      },
      {
        question: 'Complete: Das Kind ___ um acht eingeschlafen.',
        options: ['hat', 'ist', 'war'],
        correctIndex: 1,
        explanation: 'einschlafen is a change of state → sein.',
      },
      {
        question: 'Complete: Ich ___ den Wagen in die Garage gefahren.',
        options: ['bin', 'habe', 'war'],
        correctIndex: 1,
        explanation: 'den Wagen is an accusative object, so fahren takes haben here.',
      },
      {
        question: 'Which verb takes sein?',
        options: ['bezahlen', 'bleiben', 'kaufen'],
        correctIndex: 1,
        explanation: 'bleiben is one of the three specials: bleiben, sein, passieren.',
      },
      {
        question: 'Complete: Was ___ denn gestern passiert?',
        options: ['hat', 'ist', 'wurde'],
        correctIndex: 1,
        explanation: 'passieren always takes sein.',
      },
    ],
    blanks: [
      { sentence: 'Wir ___ am Samstag nach Leipzig gefahren.', answer: 'sind', explanation: 'Movement with no object → sein.' },
      { sentence: 'Ich ___ die ganze Nacht wach geblieben.', answer: 'bin', explanation: 'bleiben always takes sein.' },
      { sentence: 'Sie ___ den Vertrag gestern unterschrieben.', answer: 'hat', explanation: 'Accusative object → haben.' },
      { sentence: 'Mein Bruder ___ letztes Jahr Ingenieur geworden.', answer: 'ist', explanation: 'werden takes sein.' },
    ],
    builds: [
      { prompt: 'Say: I stayed at home yesterday.', correctAnswer: 'Ich bin gestern zu Hause geblieben.', explanation: 'bleiben + sein.' },
      { prompt: 'Say: We booked the tickets online.', correctAnswer: 'Wir haben die Tickets online gebucht.', explanation: 'Accusative object → haben.' },
    ],
    cards: [
      { front: 'The three sein-verbs that are not movement', back: 'bleiben, sein, passieren — plus werden.' },
      { front: 'Fastest test for haben', back: 'Is there an accusative object? Then haben, always.' },
    ],
  },

  'a2-regular-participles': {
    detail: [
      'The pattern is ge + stem + t, and roughly three quarters of German verbs follow it: machen → gemacht, kaufen → gekauft, sagen → gesagt, fragen → gefragt.',
      'If the stem already ends in -t or -d, an extra e appears so the word can be pronounced: arbeiten → gearbeitet, warten → gewartet, reden → geredet, öffnen → geöffnet.',
      'Verbs ending in -ieren never take ge-: studieren → studiert, telefonieren → telefoniert, funktionieren → funktioniert.',
      'Inseparable verbs never take ge- either, but they still use the -t ending if they are regular: bezahlen → bezahlt, erklären → erklärt, besuchen → besucht.',
      'Separable verbs keep the ge- but tuck it inside: einkaufen → eingekauft, ausfüllen → ausgefüllt, zumachen → zugemacht.',
    ],
    patterns: [
      'ge + stem + t — gemacht, gekauft, gelernt',
      'Stem ends in -t/-d → ge + stem + et — gearbeitet, geredet',
      'No ge-: -ieren verbs and inseparable verbs',
    ],
    tips: [
      'Say the participle out loud. If it is unpronounceable without an extra e (gearbeitt), the e belongs there.',
      'A regular verb keeps its stem completely unchanged — that is exactly what makes it regular.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe gestern viel gearbeitt.',
        whyWrong: 'The stem ends in -t, so the participle needs a linking e: gearbeitet.',
        correctForm: 'Ich habe gestern viel gearbeitet.',
      },
      {
        mistake: 'Wir haben zwei Jahre in Köln gestudiert.',
        whyWrong: 'Verbs ending in -ieren form the participle without ge-.',
        correctForm: 'Wir haben zwei Jahre in Köln studiert.',
      },
    ],
    examples: [
      { german: 'Ich habe lange auf den Bus gewartet.', english: 'I waited a long time for the bus.', breakdown: 'Stem ends in -t → gewartet.' },
      { german: 'Wir haben das Fenster geöffnet.', english: 'We opened the window.', breakdown: 'öffnen → geöffnet, with the linking e.' },
      { german: 'Hast du schon mit ihr telefoniert?', english: 'Have you already spoken to her on the phone?', breakdown: '-ieren verb: no ge-.' },
      { german: 'Er hat das Formular ausgefüllt.', english: 'He filled in the form.', breakdown: 'Separable: ge- sits between prefix and stem.' },
    ],
    comparisons: [
      {
        concept: 'gemacht vs gearbeitet',
        explanation: 'Both are regular; only the linking e separates them, and it is there purely for pronunciation. machen has a stem ending in a sound that takes -t easily; arbeiten does not.',
      },
    ],
    summary: [
      'ge + stem + t, with an extra e after a stem ending in -t or -d.',
      '-ieren verbs and inseparable verbs drop the ge-.',
    ],
    checks: [
      { question: 'What is the participle of arbeiten?', answer: 'gearbeitet', explanation: 'The stem ends in -t, so a linking e appears.' },
      { question: 'What is the participle of reservieren?', answer: 'reserviert', explanation: 'No ge- on -ieren verbs.' },
    ],
    choices: [
      {
        question: 'Which participle is correct for warten?',
        options: ['gewartt', 'gewartet', 'gewartete'],
        correctIndex: 1,
        explanation: 'A stem ending in -t needs the linking e.',
      },
      {
        question: 'Which participle is correct for aufräumen?',
        options: ['geaufräumt', 'aufgeräumt', 'aufräumt'],
        correctIndex: 1,
        explanation: 'Separable verbs put ge- between prefix and stem.',
      },
      {
        question: 'Which participle is correct for erklären?',
        options: ['geerklärt', 'erklärt', 'erklären'],
        correctIndex: 1,
        explanation: 'er- is inseparable, so there is no ge-.',
      },
      {
        question: 'Complete: Wir haben das Zimmer schon ___. (buchen)',
        options: ['gebucht', 'gebuchen', 'bucht'],
        correctIndex: 0,
        explanation: 'Regular: ge + buch + t.',
      },
      {
        question: 'Which verb does NOT form its participle with ge-?',
        options: ['kochen', 'kaufen', 'organisieren'],
        correctIndex: 2,
        explanation: 'Every -ieren verb drops the ge-.',
      },
    ],
    blanks: [
      { sentence: 'Sie hat den ganzen Tag im Büro ___. (arbeiten)', answer: 'gearbeitet', explanation: 'Linking e after a stem ending in -t.' },
      { sentence: 'Wir haben gestern lange ___. (reden)', answer: 'geredet', explanation: 'Stem ends in -d, so the e appears.' },
      { sentence: 'Ich habe den Termin gestern ___. (buchen)', answer: 'gebucht', explanation: 'Straightforward ge + stem + t.' },
      { sentence: 'Habt ihr den Vertrag schon ___? (unterschreiben — inseparable, irregular)', answer: 'unterschrieben', explanation: 'No ge-, and the stem changes because the verb is irregular.' },
    ],
    builds: [
      { prompt: 'Say: I waited an hour for the doctor.', correctAnswer: 'Ich habe eine Stunde auf den Arzt gewartet.', explanation: 'warten auf + accusative, participle gewartet.' },
      { prompt: 'Say: We tidied the flat yesterday.', correctAnswer: 'Wir haben gestern die Wohnung aufgeräumt.', explanation: 'Separable participle aufgeräumt.' },
    ],
    cards: [
      { front: 'When does a regular participle take -et?', back: 'When the stem ends in -t or -d: gearbeitet, geredet, geöffnet.' },
      { front: 'Two groups with no ge-', back: '-ieren verbs (studiert) and inseparable verbs (bezahlt).' },
    ],
  },

  'a2-irregular-participles': {
    detail: [
      'Irregular participles end in -en and usually change the stem vowel. There is no rule that predicts the vowel, so these are learned as a list — but the list you actually need at A2 is about forty verbs long, not four hundred.',
      'A large group shifts to o: sprechen → gesprochen, nehmen → genommen, helfen → geholfen, treffen → getroffen, brechen → gebrochen.',
      'Another group shifts to u: trinken → getrunken, finden → gefunden, singen → gesungen, schwimmen → geschwommen.',
      'Some keep their vowel entirely: lesen → gelesen, sehen → gesehen, geben → gegeben, kommen → gekommen, fahren → gefahren.',
      'Learn each verb as a triple — infinitive, Präteritum, participle: sprechen, sprach, gesprochen. That is the form every dictionary lists and the form B1 will need.',
    ],
    patterns: [
      'ge + (changed) stem + en',
      'i → u: trinken/getrunken, finden/gefunden',
      'e → o: sprechen/gesprochen, nehmen/genommen, helfen/geholfen',
    ],
    tips: [
      'Group them by the vowel change rather than alphabetically — the ear learns patterns much faster than lists.',
      'If a participle ends in -en, it is irregular, and its helper still follows the normal haben/sein rule.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe mit dem Chef gesprecht.',
        whyWrong: 'sprechen is irregular: the vowel changes and the ending is -en.',
        correctForm: 'Ich habe mit dem Chef gesprochen.',
      },
      {
        mistake: 'Wir haben den Schlüssel gefindet.',
        whyWrong: 'finden is irregular: gefunden.',
        correctForm: 'Wir haben den Schlüssel gefunden.',
      },
    ],
    examples: [
      { german: 'Ich habe den Termin leider vergessen.', english: 'Unfortunately I forgot the appointment.', breakdown: 'Irregular and inseparable: no ge-, ending -en.' },
      { german: 'Wir haben uns gestern getroffen.', english: 'We met yesterday.', breakdown: 'treffen → getroffen, with the reflexive pronoun in the middle.' },
      { german: 'Sie hat mir sehr geholfen.', english: 'She helped me a lot.', breakdown: 'helfen → geholfen, and mir is dative.' },
      { german: 'Ich bin gestern zu spät gekommen.', english: 'I arrived too late yesterday.', breakdown: 'kommen keeps its vowel and takes sein.' },
    ],
    comparisons: [
      {
        concept: 'gelernt vs gelesen',
        explanation: 'Both look similar and behave differently: lernen is regular (ge + lern + t) while lesen is irregular (ge + les + en). The -t or -en ending is the only visible signal, which is why the ending is worth learning with the verb.',
      },
    ],
    summary: [
      'Irregular participles end in -en and usually change the vowel.',
      'Learn infinitive, Präteritum and participle together as one triple.',
    ],
    checks: [
      { question: 'What is the participle of nehmen?', answer: 'genommen', explanation: 'e → o, ending -en.' },
      { question: 'What is the participle of finden?', answer: 'gefunden', explanation: 'i → u, ending -en.' },
    ],
    choices: [
      {
        question: 'Which participle is correct for sprechen?',
        options: ['gesprecht', 'gesprochen', 'gesprachen'],
        correctIndex: 1,
        explanation: 'e → o and the ending -en.',
      },
      {
        question: 'Complete: Ich habe den Schlüssel endlich ___. (finden)',
        options: ['gefindet', 'gefunden', 'gefanden'],
        correctIndex: 1,
        explanation: 'i → u: gefunden.',
      },
      {
        question: 'Which participle is correct for helfen?',
        options: ['gehelft', 'geholfen', 'gehilft'],
        correctIndex: 1,
        explanation: 'e → o: geholfen.',
      },
      {
        question: 'Which of these is a REGULAR participle?',
        options: ['getrunken', 'gekauft', 'gegeben'],
        correctIndex: 1,
        explanation: 'The -t ending and unchanged stem mark it as regular.',
      },
      {
        question: 'Complete: Wir haben uns letzte Woche ___. (treffen)',
        options: ['getreffen', 'getroffen', 'getrefft'],
        correctIndex: 1,
        explanation: 'e → o: getroffen.',
      },
    ],
    blanks: [
      { sentence: 'Hast du das Buch schon ___? (lesen)', answer: 'gelesen', explanation: 'lesen keeps its vowel but takes -en.' },
      { sentence: 'Ich habe gestern zu viel Kaffee ___. (trinken)', answer: 'getrunken', explanation: 'trinken is irregular: i → u, ending -en.' },
      { sentence: 'Er hat mir die Adresse ___. (geben)', answer: 'gegeben', explanation: 'Vowel unchanged, ending -en.' },
      { sentence: 'Wir sind letzten Sommer im Meer ___. (schwimmen)', answer: 'geschwommen', explanation: 'i → o, and schwimmen takes sein for movement.' },
    ],
    builds: [
      { prompt: 'Say: I spoke to the doctor yesterday.', correctAnswer: 'Ich habe gestern mit dem Arzt gesprochen.', explanation: 'sprechen mit + dative, participle gesprochen.' },
      { prompt: 'Say: We found the keys.', correctAnswer: 'Wir haben die Schlüssel gefunden.', explanation: 'finden → gefunden, accusative object → haben.' },
    ],
    cards: [
      { front: 'How do you recognise an irregular participle?', back: 'It ends in -en, and the stem vowel usually changes.' },
      { front: 'Learn each strong verb as', back: 'A triple: sprechen – sprach – gesprochen.' },
    ],
  },

  'a2-separable-inseparable-perfekt': {
    detail: [
      'These two groups look identical on the page and behave in opposite ways, so the only reliable move is to know which prefixes belong to which group.',
      'Separable prefixes are ordinary words: ab, an, auf, aus, ein, mit, nach, vor, weg, zu, zurück. The participle wraps ge- inside: abgeholt, angerufen, eingekauft, mitgebracht.',
      'Inseparable prefixes are be-, emp-, ent-, er-, ge-, miss-, ver-, zer- and are never words on their own. Their participles have no ge- at all: bezahlt, empfohlen, erklärt, verstanden.',
      'The ending still follows the ordinary rules: -t if the verb is regular, -en if it is irregular. angerufen is irregular (rufen), aufgeräumt is regular (räumen).',
      'In speech the stress gives it away instantly: ANgerufen stresses the prefix, verSTANden stresses the stem.',
    ],
    patterns: [
      'Separable: prefix + ge + stem + t/en — abgeholt, angerufen',
      'Inseparable: prefix + stem + t/en — bezahlt, verstanden',
    ],
    tips: [
      'Ask whether the prefix is a word you could use on its own. auf, mit and zu are; be-, ver- and er- are not.',
      'Both groups obey the normal haben/sein rule — aufstehen is separable and still takes sein because it is a change of state.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe den Arzt geangerufen.',
        whyWrong: 'The ge- goes inside the word, between prefix and stem.',
        correctForm: 'Ich habe den Arzt angerufen.',
      },
      {
        mistake: 'Ich habe den Text geverstanden.',
        whyWrong: 'Inseparable verbs take no ge- at all.',
        correctForm: 'Ich habe den Text verstanden.',
      },
    ],
    examples: [
      { german: 'Ich bin um sechs Uhr aufgestanden.', english: 'I got up at six.', breakdown: 'Separable, and a change of state → sein.' },
      { german: 'Sie hat mir ein Restaurant empfohlen.', english: 'She recommended a restaurant to me.', breakdown: 'emp- is inseparable and empfehlen is irregular: empfohlen.' },
      { german: 'Wir haben die Kinder von der Schule abgeholt.', english: 'We picked the children up from school.', breakdown: 'ab + ge + holt.' },
      { german: 'Hast du den Termin schon bestätigt?', english: 'Have you confirmed the appointment yet?', breakdown: 'be- inseparable, regular ending: bestätigt.' },
    ],
    comparisons: [
      {
        concept: 'aufgestanden vs verstanden',
        explanation: 'Both come from stehen, both are irregular, and only the prefix decides whether ge- appears. auf is a real word, so it separates and wraps the ge-; ver- is not, so it does neither.',
      },
    ],
    summary: [
      'If the prefix is a word on its own, ge- goes inside; if not, there is no ge-.',
      'The -t/-en ending still follows the regular/irregular rule.',
    ],
    checks: [
      { question: 'What is the participle of abholen?', answer: 'abgeholt', explanation: 'ab + ge + holt.' },
      { question: 'What is the participle of verstehen?', answer: 'verstanden', explanation: 'No ge-, irregular ending -en.' },
    ],
    choices: [
      {
        question: 'Which participle is correct for mitbringen?',
        options: ['gemitbringt', 'mitgebracht', 'mitgebringt'],
        correctIndex: 1,
        explanation: 'mit + ge + bracht — bringen is a mixed verb.',
      },
      {
        question: 'Which participle is correct for empfehlen?',
        options: ['geempfohlen', 'empfohlen', 'empfehlt'],
        correctIndex: 1,
        explanation: 'emp- is inseparable, and the verb is irregular.',
      },
      {
        question: 'Complete: Ich habe die Tür ___. (zumachen)',
        options: ['gezumacht', 'zugemacht', 'zumacht'],
        correctIndex: 1,
        explanation: 'zu + ge + macht.',
      },
      {
        question: 'Which helper does "aufstehen" take?',
        options: ['haben', 'sein', 'werden'],
        correctIndex: 1,
        explanation: 'Change of state → sein, whether the verb is separable or not.',
      },
      {
        question: 'Which prefix is inseparable?',
        options: ['zurück-', 'ent-', 'weg-'],
        correctIndex: 1,
        explanation: 'ent- is one of the eight inseparable prefixes.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe dich gestern dreimal ___. (anrufen)', answer: 'angerufen', explanation: 'an + ge + rufen, irregular ending.' },
      { sentence: 'Wir haben die Wohnung schon ___. (besichtigen)', answer: 'besichtigt', explanation: 'be- inseparable, regular ending.' },
      { sentence: 'Er ist heute sehr früh ___. (aufstehen)', answer: 'aufgestanden', explanation: 'Separable and a change of state → sein.' },
      { sentence: 'Hast du das Formular ___? (ausfüllen)', answer: 'ausgefüllt', explanation: 'aus + ge + füllt.' },
    ],
    builds: [
      { prompt: 'Say: I picked up the parcel yesterday.', correctAnswer: 'Ich habe das Paket gestern abgeholt.', explanation: 'Separable participle abgeholt.' },
      { prompt: 'Say: We did not understand the text.', correctAnswer: 'Wir haben den Text nicht verstanden.', explanation: 'Inseparable: no ge-, and nicht before the participle.' },
    ],
    cards: [
      { front: 'One question that sorts the two groups', back: 'Is the prefix a word on its own? Yes → ge- inside. No → no ge- at all.' },
      { front: 'Same verb, two prefixes', back: 'aufgestanden (separable) vs verstanden (inseparable).' },
    ],
  },

  'a2-mixed-verbs': {
    detail: [
      'Mixed verbs take the regular -t ending but change their stem like an irregular verb — that combination is exactly what "mixed" means.',
      'The full A2 list is short: bringen → gebracht, denken → gedacht, kennen → gekannt, nennen → genannt, rennen → gerannt, brennen → gebrannt, wissen → gewusst.',
      'Their Präteritum forms are worth knowing too, because they follow the same stem change: brachte, dachte, kannte, nannte, wusste.',
      'kennen and wissen are both "to know" and are not interchangeable. kennen goes with people and places (Ich kenne ihn), wissen with facts and clauses (Ich weiß, dass er kommt).',
      'Prefixed versions inherit the pattern: verbringen → verbracht, mitbringen → mitgebracht, erkennen → erkannt.',
    ],
    patterns: [
      'ge + changed stem + t — gebracht, gedacht, gekannt, gewusst',
      'Präteritum: brachte, dachte, kannte, nannte, wusste',
    ],
    tips: [
      'Say them together as a rhythm — gebracht, gedacht, gekannt, genannt — and the group sticks in one go.',
      'If a participle ends in -acht or -annt, it is one of this small family.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe an dich gedenkt.',
        whyWrong: 'denken changes its stem: gedacht.',
        correctForm: 'Ich habe an dich gedacht.',
      },
      {
        mistake: 'Ich habe nicht gewisst, wo das Amt ist.',
        whyWrong: 'wissen belongs to the mixed group: gewusst.',
        correctForm: 'Ich habe nicht gewusst, wo das Amt ist.',
      },
    ],
    examples: [
      { german: 'Ich habe die Unterlagen mitgebracht.', english: 'I brought the documents with me.', breakdown: 'mit + ge + bracht — the mixed stem survives the prefix.' },
      { german: 'Wir haben den Sommer in Italien verbracht.', english: 'We spent the summer in Italy.', breakdown: 'verbringen is inseparable, so no ge-: verbracht.' },
      { german: 'Ich habe ihn sofort erkannt.', english: 'I recognised him immediately.', breakdown: 'erkennen → erkannt, inseparable so no ge-.' },
      { german: 'Sie haben ihre Tochter Emma genannt.', english: 'They named their daughter Emma.', breakdown: 'nennen → genannt.' },
    ],
    comparisons: [
      {
        concept: 'kennen and wissen',
        explanation: 'kennen is about acquaintance — a person, a city, a song: Ich kenne Berlin. wissen is about information, and it is usually followed by a clause: Ich weiß, wo das ist. English uses "know" for both, which is why this pair needs deliberate practice.',
      },
    ],
    summary: [
      'Seven mixed verbs: bringen, denken, kennen, nennen, rennen, brennen, wissen.',
      'Regular ending, irregular stem.',
    ],
    checks: [
      { question: 'What is the participle of wissen?', answer: 'gewusst', explanation: 'Mixed: stem changes, ending stays -t.' },
      { question: 'kennen or wissen for "I know Berlin"?', answer: 'kennen', explanation: 'Ich kenne Berlin — places and people take kennen.' },
    ],
    choices: [
      {
        question: 'Which participle is correct for denken?',
        options: ['gedenkt', 'gedacht', 'gedenken'],
        correctIndex: 1,
        explanation: 'Stem changes to dach-, ending stays -t.',
      },
      {
        question: 'Complete: Ich habe nicht ___, dass der Termin heute ist. (wissen)',
        options: ['gewisst', 'gewusst', 'gekannt'],
        correctIndex: 1,
        explanation: 'wissen → gewusst; kennen would need a person or place.',
      },
      {
        question: 'Which sentence uses kennen correctly?',
        options: ['Ich kenne, dass er kommt.', 'Ich kenne seinen Bruder gut.', 'Ich kenne, wo das Amt ist.'],
        correctIndex: 1,
        explanation: 'kennen takes a direct object — a person, place or thing.',
      },
      {
        question: 'What is the participle of verbringen?',
        options: ['verbracht', 'gebracht', 'verbringt'],
        correctIndex: 0,
        explanation: 'Inseparable, so no ge-, but the mixed stem stays.',
      },
      {
        question: 'What is the Präteritum of bringen in the ich-form?',
        options: ['bringte', 'brachte', 'brang'],
        correctIndex: 1,
        explanation: 'Mixed verbs take -te on a changed stem.',
      },
      // ── The five that matter, in all three forms ───────────────────────────
      { question: 'What is the Präteritum of kennen?', options: ['kennte', 'kannte', 'konnte'], correctIndex: 1,
        explanation: 'kennen → kannte. konnte belongs to können and means something else entirely.' },
      { question: 'What is the Präteritum of wissen?', options: ['wisste', 'wusste', 'weißte'], correctIndex: 1,
        explanation: 'wissen → wusste → gewusst. The vowel changes to u throughout the past.' },
      { question: 'What is the Präteritum of mögen?', options: ['mochte', 'mögte', 'machte'], correctIndex: 0,
        explanation: 'mögen → mochte → gemocht. machte belongs to machen.' },
      { question: 'What is the participle of mögen?', options: ['gemögt', 'gemocht', 'gemagt'], correctIndex: 1,
        explanation: 'The o of mochte stays in gemocht.' },
      { question: 'What is the participle of bringen?', options: ['gebringt', 'gebracht', 'gebrungen'], correctIndex: 1,
        explanation: 'bringen → brachte → gebracht.' },
      { question: 'What makes a verb "mixed"?', options: ['It changes the stem but keeps the -t ending', 'It has two meanings', 'It takes both haben and sein'], correctIndex: 0,
        explanation: 'Irregular in the stem, regular in the ending — half of each pattern.' },
      { question: 'Which sentence is right?', options: ['Ich habe ihn schon lange gewusst.', 'Ich habe ihn schon lange gekannt.', 'Ich habe ihn schon lange gedacht.'], correctIndex: 1,
        explanation: 'A person is always kennen. wissen takes facts and dass-clauses.' },
      { question: 'Complete: ___ du, wann der Kurs anfängt?', options: ['Kennst', 'Weißt', 'Denkst'], correctIndex: 1,
        explanation: 'A whole clause follows, so wissen. kennen would need a noun.' },
      { question: 'Complete: Wir ___ den Weg leider nicht. (Präteritum)', options: ['wussten', 'kannten', 'dachten'], correctIndex: 1,
        explanation: 'A route is a thing you are familiar with, so kennen → kannten.' },
      { question: 'Which verb goes with an-?', options: ['andenken', 'anbringen', 'ankennen'], correctIndex: 1,
        explanation: 'anbringen exists and keeps the mixed pattern: brachte an, angebracht.' },
      { question: 'What is the participle of mitbringen?', options: ['mitgebracht', 'gemitbracht', 'mitbringt'], correctIndex: 0,
        explanation: 'Separable, so ge- sits inside: mit + ge + bracht.' },
      { question: 'Which is right: Ich habe an dich ___.', options: ['gedenkt', 'gedacht', 'gedenken'], correctIndex: 1,
        explanation: 'denken → dachte → gedacht, and denken an takes the accusative.' },
      { question: 'Which of these is NOT a mixed verb?', options: ['nennen', 'rennen', 'singen'], correctIndex: 2,
        explanation: 'singen is fully irregular: sang, gesungen. nennen and rennen follow the mixed pattern.' },
    ],
    blanks: [
      { sentence: 'Hast du an deinen Termin ___? (denken)', answer: 'gedacht', explanation: 'denken → gedacht.' },
      { sentence: 'Ich habe ihn sofort ___. (erkennen)', answer: 'erkannt', explanation: 'Inseparable, so no ge-: erkannt.' },
      { sentence: 'Wir haben den Vermieter schon vorher ___. (kennen)', answer: 'gekannt', explanation: 'kennen → gekannt.' },
      { sentence: 'Sie hat mir einen Kaffee ___. (bringen)', answer: 'gebracht', explanation: 'bringen → gebracht.' },
      { sentence: 'Ich habe das leider nicht ___. (wissen)', answer: 'gewusst', explanation: 'wissen → gewusst.' },
      { sentence: 'Als Kind habe ich Spinat gar nicht ___. (mögen)', answer: 'gemocht', explanation: 'mögen → gemocht.' },
      { sentence: 'Wir ___ den Weg damals leider nicht. (kennen, Präteritum)', answer: 'kannten', explanation: 'kennen → kannte, plural kannten.' },
      { sentence: 'Ich ___ nicht, dass der Termin heute ist. (wissen, Präteritum)', answer: 'wusste', explanation: 'wissen → wusste.' },
      { sentence: 'Er ___ lange über die Frage nach. (nachdenken, Präteritum)', answer: 'dachte', explanation: 'Separable: dachte … nach, with the prefix at the end.' },
      { sentence: 'Sie hat ihren Urlaub in Italien ___. (verbringen)', answer: 'verbracht', explanation: 'Inseparable, so no ge-: verbracht.' },
      { sentence: 'Was hast du mir denn ___? (mitbringen)', answer: 'mitgebracht', explanation: 'Separable, so ge- goes inside: mitgebracht.' },
      { sentence: 'Die Eltern haben ihr Kind Amira ___. (nennen)', answer: 'genannt', explanation: 'nennen follows the same pattern: nannte, genannt.' },
      { sentence: 'Der Hund ist über die Straße ___. (rennen)', answer: 'gerannt', explanation: 'rennen → rannte → gerannt, and it takes sein.' },
      { sentence: '___ du zufällig, wann die Bäckerei aufmacht?', answer: 'Weißt', explanation: 'A clause follows, so wissen and not kennen.' },
      { sentence: '___ du seinen Bruder eigentlich?', answer: 'Kennst', explanation: 'A person follows, so kennen.' },
      { sentence: 'Ich habe die ganze Zeit an dich ___. (denken)', answer: 'gedacht', explanation: 'denken → gedacht.' },
      { sentence: 'Früher ___ ich klassische Musik überhaupt nicht. (mögen, Präteritum)', answer: 'mochte', explanation: 'mögen → mochte.' },
      { sentence: 'Er hat mich sofort wieder ___. (erkennen)', answer: 'erkannt', explanation: 'Inseparable, so erkannt without ge-.' },
      { sentence: 'Wir haben ihn gestern zum Bahnhof ___. (bringen)', answer: 'gebracht', explanation: 'bringen → gebracht, with the participle at the end.' },
    ],
    builds: [
      { prompt: 'Say: I did not know that.', correctAnswer: 'Das habe ich nicht gewusst.', explanation: 'wissen → gewusst; starting with Das is idiomatic.' },
      { prompt: 'Say: I thought about you yesterday.', correctAnswer: 'Ich habe gestern an dich gedacht.', explanation: 'denken an + accusative, participle gedacht.' },
      { prompt: 'Say: Do you know his brother?', correctAnswer: 'Kennst du seinen Bruder?', explanation: 'A person, so kennen with the accusative.' },
      { prompt: 'Say: Do you know when the shop opens?', correctAnswer: 'Weißt du, wann der Laden aufmacht?', explanation: 'A clause follows, so wissen.' },
      { prompt: 'Say: As a child I did not like spinach.', correctAnswer: 'Als Kind habe ich Spinat nicht gemocht.', explanation: 'mögen → gemocht.' },
      { prompt: 'Say: She spent her holiday in Italy.', correctAnswer: 'Sie hat ihren Urlaub in Italien verbracht.', explanation: 'verbringen is inseparable: verbracht.' },
      { prompt: 'Say: What did you bring me?', correctAnswer: 'Was hast du mir mitgebracht?', explanation: 'Separable, so mitgebracht with ge- inside.' },
      { prompt: 'Say: We did not know the way.', correctAnswer: 'Wir haben den Weg nicht gekannt.', explanation: 'A route is kennen, not wissen.' },
      { prompt: 'Say: He recognised me immediately.', correctAnswer: 'Er hat mich sofort erkannt.', explanation: 'erkennen is inseparable: erkannt.' },
    ],
    cards: [
      { front: 'What makes a verb "mixed"?', back: 'Regular -t ending on an irregular, changed stem: gebracht, gedacht, gewusst.' },
      { front: 'kennen or wissen?', back: 'kennen + person/place/thing · wissen + fact or clause.' },
    ],
  },

  'a2-praeteritum-sein-haben-modals': {
    detail: [
      'This is the one place where the Präteritum wins in everyday speech. Ich war, ich hatte, ich konnte all sound completely normal in conversation; Ich bin gewesen and Ich habe gehabt sound heavy.',
      'sein: war, warst, war, waren, wart, waren. The ich- and er-forms are identical and take no ending — the same pattern as the modals.',
      'haben: hatte, hattest, hatte, hatten, hattet, hatten.',
      'Modals lose the umlaut and add -te: musste, konnte, durfte, wollte, sollte, mochte. Note that mögen changes more than the others: mochte.',
      'es gibt goes into the past as es gab: Gestern gab es ein Problem. It is worth learning as its own item because it appears constantly.',
    ],
    patterns: [
      'sein: war / warst / war / waren / wart / waren',
      'haben: hatte / hattest / hatte / hatten / hattet / hatten',
      'Modals: umlaut off, -te on — musste, konnte, durfte, wollte, sollte, mochte',
    ],
    tips: [
      'ich and er are always identical in the Präteritum — for sein, haben and every modal.',
      'If you catch yourself saying Ich habe gehabt, swap it for Ich hatte.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe gestern krank gewesen.',
        whyWrong: 'sein takes sein in the Perfekt — and the Präteritum is what a German would actually say.',
        correctForm: 'Ich war gestern krank.',
      },
      {
        mistake: 'Ich habe keine Zeit gehabt.',
        whyWrong: 'Grammatically possible but unnatural. haben goes into the Präteritum in speech.',
        correctForm: 'Ich hatte keine Zeit.',
      },
    ],
    examples: [
      { german: 'Als Kind wollte ich Pilot werden.', english: 'As a child I wanted to be a pilot.', breakdown: 'wollen → wollte, and als introduces a single past situation.' },
      { german: 'Wir hatten leider keinen Termin.', english: 'Unfortunately we did not have an appointment.', breakdown: 'hatten — the natural spoken past of haben.' },
      { german: 'Gestern gab es ein Problem mit dem Internet.', english: 'There was a problem with the internet yesterday.', breakdown: 'es gibt → es gab.' },
      { german: 'Durftest du früher nach Hause gehen?', english: 'Were you allowed to leave early?', breakdown: 'dürfen → durfte, plus the du-ending -st.' },
    ],
    comparisons: [
      {
        concept: 'war vs ist gewesen',
        explanation: 'Both are correct German, but war is what people say and ist gewesen is what people write — and even in writing war is far more common. This is the exact opposite of the pattern for ordinary verbs.',
      },
    ],
    summary: [
      'sein, haben and the modals use the Präteritum in speech.',
      'ich and er share the same form, with no ending.',
    ],
    checks: [
      { question: 'What is the Präteritum of "wir sind"?', answer: 'wir waren', explanation: 'sein: war, warst, war, waren, wart, waren.' },
      { question: 'What is the past of "es gibt"?', answer: 'es gab', explanation: 'Gestern gab es viel Verkehr.' },
    ],
    choices: [
      {
        question: 'Which sounds most natural in conversation?',
        options: ['Ich bin gestern krank gewesen.', 'Ich war gestern krank.', 'Ich habe gestern krank gewesen.'],
        correctIndex: 1,
        explanation: 'sein uses the Präteritum in speech.',
      },
      {
        question: 'Complete: Wir ___ letztes Jahr in Österreich. (sein)',
        options: ['waren', 'wart', 'sind gewesen'],
        correctIndex: 0,
        explanation: 'The wir-form of sein in the Präteritum is waren.',
      },
      {
        question: 'What is the Präteritum of dürfen in the ich-form?',
        options: ['dürfte', 'durfte', 'gedurft'],
        correctIndex: 1,
        explanation: 'Umlaut off, -te on. dürfte is the polite conditional.',
      },
      {
        question: 'Complete: Als Kind ___ ich keinen Kaffee. (mögen)',
        options: ['mochte', 'möchte', 'gemocht'],
        correctIndex: 0,
        explanation: 'mögen → mochte in the Präteritum.',
      },
      {
        question: 'Complete: Gestern ___ es viel Verkehr.',
        options: ['gab', 'gibt', 'hat gegeben'],
        correctIndex: 0,
        explanation: 'es gibt → es gab.',
      },
    ],
    blanks: [
      { sentence: 'Wo ___ du gestern Abend? (sein)', answer: 'warst', explanation: 'du-form of war.' },
      { sentence: 'Wir ___ keine Zeit für das Treffen. (haben)', answer: 'hatten', explanation: 'wir hatten.' },
      { sentence: 'Er ___ den Zug nehmen, weil das Auto kaputt war. (müssen)', answer: 'musste', explanation: 'The er-form takes no ending.' },
      { sentence: 'Ihr ___ letztes Jahr in Spanien, oder? (sein)', answer: 'wart', explanation: 'The ihr-form of sein in the Präteritum is wart.' },
    ],
    builds: [
      { prompt: 'Say: I was ill yesterday and could not come.', correctAnswer: 'Ich war gestern krank und konnte nicht kommen.', explanation: 'Two Präteritum forms; the infinitive closes the second clause.' },
      { prompt: 'Say: We had no appointment.', correctAnswer: 'Wir hatten keinen Termin.', explanation: 'hatten + keinen for a masculine accusative object.' },
    ],
    cards: [
      { front: 'Which verbs use the Präteritum in speech?', back: 'sein, haben and the six modals — everything else uses the Perfekt.' },
      { front: 'Modal Präteritum in one line', back: 'Umlaut off, -te on: musste, konnte, durfte, wollte, sollte, mochte.' },
    ],
  },

  'a2-future-present-werden': {
    detail: [
      'German has a future tense but uses it far less than English does. For an ordinary plan the present tense plus a time word is the normal choice: Morgen fahre ich nach Berlin.',
      'werden + infinitive is reserved for something extra — a prediction, a promise, or an assumption: Das wird bestimmt teuer. Ich werde dir helfen, versprochen.',
      'werden conjugates irregularly: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. The du- and er-forms are the ones that catch people out.',
      'The infinitive goes to the very end, exactly like a modal: Ich werde dich morgen anrufen.',
      'werden is also a full verb meaning "to become", and then it needs no infinitive: Er wird Lehrer. In the Perfekt that is Er ist Lehrer geworden.',
    ],
    patterns: [
      'Plan: present + time word — Nächste Woche fange ich an',
      'Prediction/promise: werden (position 2) + infinitive (end)',
      'werden as a full verb: Er wird Vater · Er ist Vater geworden',
    ],
    tips: [
      'If a time word is already in the sentence, the present tense is enough. Adding werden usually adds emphasis rather than information.',
      'du wirst, not du werdest — and er wird, with one d.',
    ],
    mistakes: [
      {
        mistake: 'Ich werde morgen zur Arbeit gehen werden.',
        whyWrong: 'werden appears once, and the infinitive closes the sentence.',
        correctForm: 'Ich werde morgen zur Arbeit gehen. — or simply: Morgen gehe ich zur Arbeit.',
      },
      {
        mistake: 'Ich bekomme nächstes Jahr dreißig.',
        whyWrong: 'bekommen means "to receive". Turning an age needs werden.',
        correctForm: 'Ich werde nächstes Jahr dreißig.',
      },
    ],
    examples: [
      { german: 'Nächste Woche fange ich den neuen Job an.', english: 'I am starting the new job next week.', breakdown: 'A plan: present tense plus a time word.' },
      { german: 'Das wird bestimmt nicht einfach.', english: 'That will certainly not be easy.', breakdown: 'A prediction → werden.' },
      { german: 'Ich werde dir morgen die Unterlagen schicken.', english: 'I will send you the documents tomorrow.', breakdown: 'A promise; infinitive at the end.' },
      { german: 'Meine Schwester ist Ärztin geworden.', english: 'My sister became a doctor.', breakdown: 'werden as a full verb, Perfekt with sein.' },
    ],
    comparisons: [
      {
        concept: 'werden vs bekommen',
        explanation: 'werden = to become, bekommen = to receive. English speakers routinely say Ich bekomme müde when they mean Ich werde müde, because "become" and "get" overlap in English and not at all in German.',
      },
    ],
    summary: [
      'Present tense plus a time word is the normal future.',
      'werden + infinitive adds prediction, promise or assumption.',
    ],
    checks: [
      { question: 'When do you actually need werden rather than the present?', answer: 'For a prediction, a promise or an assumption', explanation: 'A plain plan with a time word does not need it.' },
      { question: 'What is the du-form of werden?', answer: 'du wirst', explanation: 'Irregular — not werdest.' },
    ],
    choices: [
      {
        question: 'Which is the most natural way to state a plan?',
        options: ['Ich werde morgen einkaufen gehen.', 'Morgen gehe ich einkaufen.', 'Morgen werde ich einkaufen gehen werden.'],
        correctIndex: 1,
        explanation: 'A plan with a time word needs no werden at all.',
      },
      {
        question: 'Complete: Du ___ das bestimmt schaffen.',
        options: ['werdest', 'wirst', 'wird'],
        correctIndex: 1,
        explanation: 'du wirst — irregular.',
      },
      {
        question: 'Which sentence is a prediction?',
        options: ['Ich fahre morgen nach Köln.', 'Das wird teuer.', 'Ich habe das gemacht.'],
        correctIndex: 1,
        explanation: 'werden + adjective, with no time word — a guess about the future.',
      },
      {
        question: 'How do you say "she became a teacher"?',
        options: ['Sie hat Lehrerin geworden.', 'Sie ist Lehrerin geworden.', 'Sie ist Lehrerin gewerdet.'],
        correctIndex: 1,
        explanation: 'werden as a full verb takes sein in the Perfekt.',
      },
      {
        question: 'Where does the infinitive stand after werden?',
        options: ['Right after werden', 'At the end of the clause', 'Before the subject'],
        correctIndex: 1,
        explanation: 'Exactly like a modal: werden opens the frame, the infinitive closes it.',
      },
    ],
    blanks: [
      { sentence: 'Er ___ nächsten Monat dreißig.', answer: 'wird', explanation: 'werden as a full verb: turning an age.' },
      { sentence: 'Ich ___ dir die Adresse heute Abend schicken.', answer: 'werde', explanation: 'A promise → werden + infinitive at the end.' },
      { sentence: 'Nächsten Montag ___ der neue Kurs an. (anfangen)', answer: 'fängt', explanation: 'A plan with a time word: present tense is enough.' },
      { sentence: 'Ihr ___ das sicher schaffen.', answer: 'werdet', explanation: 'The ihr-form of werden.' },
    ],
    builds: [
      { prompt: 'Say: I am flying to Munich next week.', correctAnswer: 'Nächste Woche fliege ich nach München.', explanation: 'Plan with a time word → present tense, verb second.' },
      { prompt: 'Say: I will call you tomorrow, I promise.', correctAnswer: 'Ich werde dich morgen anrufen, versprochen.', explanation: 'A promise → werden, infinitive at the end of the clause.' },
    ],
    cards: [
      { front: 'How does German usually say the future?', back: 'Present tense plus a time word: Morgen fahre ich nach Berlin.' },
      { front: 'werden conjugation', back: 'werde, wirst, wird, werden, werdet, werden.' },
    ],
  },
};
