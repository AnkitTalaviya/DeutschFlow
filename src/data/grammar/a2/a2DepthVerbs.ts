import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for the Verbs category.
 *
 * Separable and inseparable verbs are the same shape on the page — prefix plus
 * verb — and behave in opposite ways, so they are taught here against each
 * other rather than one after the other. The same goes for the accusative and
 * dative reflexive pronouns, which differ only when a second object appears.
 */
export const a2DepthVerbs: A2DepthMap = {
  'a2-separable-verbs-present-perfekt': {
    detail: [
      'The common separable prefixes are ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu- and zurück-. They are all words you already know on their own, and they keep their meaning: aufstehen is literally "to stand up".',
      'The prefix goes to the end of the clause, not just after the verb. Everything else in the sentence sits between the two halves: Ich rufe dich morgen nach der Arbeit an.',
      'In a subordinate clause the verb rejoins its prefix and the whole word moves to the end: Ich weiß, dass er morgen ankommt.',
      'With a modal verb the separable verb stays whole in the infinitive at the end: Ich muss ihn morgen anrufen — not an … rufen.',
      'Stress is a reliable test in speech: separable verbs stress the prefix (ANrufen), inseparable ones stress the stem (besuchen).',
    ],
    patterns: [
      'Present: subject + verb(position 2) … + prefix(end)',
      'Perfekt: prefix + ge + stem + t/en — angerufen, eingekauft, mitgebracht',
      'With a modal or in a dass-clause: the verb stays whole',
    ],
    tips: [
      'The ge- of the participle is sandwiched inside the word, never in front of it: aufgestanden, not geaufstanden.',
      'If you can put the prefix at the end and the sentence still makes sense, the verb is separable.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe gestern geeinkauft.',
        whyWrong: 'With separable verbs the ge- goes between the prefix and the stem.',
        correctForm: 'Ich habe gestern eingekauft.',
      },
      {
        mistake: 'Ich muss ihn morgen an rufen.',
        whyWrong: 'The verb only splits when it is conjugated. As an infinitive after a modal it stays in one piece.',
        correctForm: 'Ich muss ihn morgen anrufen.',
      },
    ],
    examples: [
      { german: 'Ich stehe jeden Tag um sechs Uhr auf.', english: 'I get up at six every day.', breakdown: 'Verb second, prefix auf at the very end.' },
      { german: 'Wann fängt der Kurs an?', english: 'When does the course start?', breakdown: 'In a question the prefix still closes the clause.' },
      { german: 'Ich habe das Formular schon ausgefüllt.', english: 'I have already filled in the form.', breakdown: 'aus + ge + füllt = ausgefüllt.' },
      { german: 'Ich weiß, dass der Zug um acht ankommt.', english: 'I know the train arrives at eight.', breakdown: 'In a dass-clause the verb rejoins its prefix at the end.' },
    ],
    comparisons: [
      {
        concept: 'anrufen vs telefonieren',
        explanation: 'anrufen is separable and takes an accusative person (Ich rufe dich an). telefonieren is not separable, takes no ge- in the perfect (telefoniert) and needs mit (Ich telefoniere mit dir). Same idea, three different grammatical habits.',
      },
    ],
    summary: [
      'Split only when conjugated — never after a modal, never in a dass-clause.',
      'Participle: prefix + ge + stem, all in one word.',
    ],
    checks: [
      { question: 'Where does the prefix go in "Ich hole dich um acht ab"?', answer: 'At the very end of the clause', explanation: 'Everything else sits between the verb and its prefix.' },
      { question: 'What is the Perfekt participle of aufstehen?', answer: 'aufgestanden', explanation: 'ge- sits between prefix and stem; stehen is strong, so the ending is -en.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich aufstehe um sieben.', 'Ich stehe um sieben auf.', 'Ich stehe auf um sieben.'],
        correctIndex: 1,
        explanation: 'The verb takes position 2 and the prefix closes the clause.',
      },
      {
        question: 'What is the participle of einladen?',
        options: ['geeinladen', 'eingeladen', 'eingeladet'],
        correctIndex: 1,
        explanation: 'ein + ge + laden; laden is strong, so the ending is -en.',
      },
      {
        question: 'Complete: Ich möchte dich zum Essen ___.',
        options: ['ein laden', 'einladen', 'lade ein'],
        correctIndex: 1,
        explanation: 'After a modal the separable verb stays whole as an infinitive.',
      },
      {
        question: 'Which sentence is correct in a dass-clause?',
        options: ['Ich hoffe, dass er bald an kommt.', 'Ich hoffe, dass er bald ankommt.', 'Ich hoffe, dass er kommt bald an.'],
        correctIndex: 1,
        explanation: 'In a subordinate clause the verb rejoins its prefix and goes last.',
      },
      {
        question: 'Which verb is separable?',
        options: ['besuchen', 'verstehen', 'mitbringen'],
        correctIndex: 2,
        explanation: 'mit- is a separable prefix; be- and ver- are inseparable.',
      },
    ],
    blanks: [
      { sentence: 'Der Film ___ um acht Uhr ___. (anfangen)', answer: 'fängt ... an', explanation: 'Conjugated verb second, prefix at the end.' },
      { sentence: 'Ich habe das Fenster ___. (zumachen)', answer: 'zugemacht', explanation: 'zu + ge + macht.' },
      { sentence: 'Kannst du mich um sieben ___? (abholen)', answer: 'abholen', explanation: 'After a modal the verb stays whole.' },
      { sentence: 'Gestern haben wir ferngesehen und ___. (einkaufen)', answer: 'eingekauft', explanation: 'ein + ge + kauft.' },
    ],
    builds: [
      { prompt: 'Say: I am picking you up at seven.', correctAnswer: 'Ich hole dich um sieben ab.', explanation: 'Verb second, prefix last.' },
      { prompt: 'Say: We filled in the form yesterday.', correctAnswer: 'Wir haben gestern das Formular ausgefüllt.', explanation: 'Perfekt with haben, participle ausgefüllt at the end.' },
    ],
    cards: [
      { front: 'When does a separable verb NOT split?', back: 'After a modal, and in a subordinate clause — it stays whole at the end.' },
      { front: 'Separable participle shape', back: 'prefix + ge + stem: angerufen, eingekauft, aufgestanden.' },
    ],
  },

  'a2-inseparable-verbs-basics': {
    detail: [
      'The inseparable prefixes are be-, emp-, ent-, er-, ge-, miss-, ver- and zer-. There are only eight, they are never stressed, and none of them is a word on its own.',
      'They never split and never take ge- in the participle: besucht, bezahlt, verstanden, erklärt, bekommen, vergessen.',
      'Verbs ending in -ieren behave the same way for a different reason: studiert, telefoniert, reserviert, funktioniert, passiert. No ge-, no split.',
      'A few prefixes can go either way. wiederholen is inseparable (Ich wiederhole den Satz) but wiederkommen is separable (Ich komme morgen wieder). Stress tells them apart in speech.',
      'bekommen is a false friend worth flagging: it means "to receive", not "to become". "To become" is werden.',
    ],
    patterns: [
      'Inseparable prefixes: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-',
      'Participle: no ge- — besucht, verstanden, erklärt, bezahlt',
      '-ieren verbs: no ge- either — studiert, telefoniert, reserviert',
    ],
    tips: [
      'None of the eight inseparable prefixes is a standalone word. If the prefix is a word you know (auf, mit, an), the verb is separable.',
      'Stress the stem, not the prefix: beSUCHen, verSTEHen, erKLÄren.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe meine Eltern gebesucht.',
        whyWrong: 'Inseparable verbs never take ge- in the participle.',
        correctForm: 'Ich habe meine Eltern besucht.',
      },
      {
        mistake: 'Ich habe gestern getelefoniert.',
        whyWrong: 'Verbs ending in -ieren form the participle without ge-.',
        correctForm: 'Ich habe gestern telefoniert.',
      },
    ],
    examples: [
      { german: 'Ich habe den Termin leider vergessen.', english: 'Unfortunately I forgot the appointment.', breakdown: 'ver- is inseparable, so no ge-.' },
      { german: 'Wir haben einen Tisch reserviert.', english: 'We reserved a table.', breakdown: '-ieren verb: participle without ge-.' },
      { german: 'Sie hat mir den Weg erklärt.', english: 'She explained the way to me.', breakdown: 'er- is inseparable; mir is dative, den Weg accusative.' },
      { german: 'Ich bekomme morgen die Schlüssel.', english: 'I am getting the keys tomorrow.', breakdown: 'bekommen = to receive, not to become.' },
    ],
    comparisons: [
      {
        concept: 'bekommen vs werden',
        explanation: 'Ich bekomme einen Brief means "I receive a letter". Ich werde Lehrer means "I am becoming a teacher". English speakers reach for bekommen when they mean werden almost every time at A2.',
      },
    ],
    summary: [
      'Eight inseparable prefixes, none of them a word on its own.',
      'No ge- in the participle — and the same is true of every -ieren verb.',
    ],
    checks: [
      { question: 'Does an inseparable verb take ge- in the participle?', answer: 'No', explanation: 'besucht, bezahlt, verstanden.' },
      { question: 'What is the participle of studieren?', answer: 'studiert', explanation: '-ieren verbs drop the ge-.' },
    ],
    choices: [
      {
        question: 'Which participle is correct?',
        options: ['gebezahlt', 'bezahlt', 'bezahlen'],
        correctIndex: 1,
        explanation: 'be- is inseparable, so there is no ge-.',
      },
      {
        question: 'Which verb is inseparable?',
        options: ['aufstehen', 'verstehen', 'mitkommen'],
        correctIndex: 1,
        explanation: 'ver- is one of the eight inseparable prefixes.',
      },
      {
        question: 'Complete: Wir haben das Hotel online ___. (reservieren)',
        options: ['gereserviert', 'reserviert', 'reservieren'],
        correctIndex: 1,
        explanation: '-ieren verbs form the participle without ge-.',
      },
      {
        question: 'What does "Ich bekomme einen Brief" mean?',
        options: ['I am becoming a letter', 'I am receiving a letter', 'I am writing a letter'],
        correctIndex: 1,
        explanation: 'bekommen means to receive. "To become" is werden.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Ich verstehe die Frage nicht.', 'Ich stehe die Frage nicht ver.', 'Ich verstehe nicht die Frage ver.'],
        correctIndex: 0,
        explanation: 'Inseparable verbs never split.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe die Rechnung schon ___. (bezahlen)', answer: 'bezahlt', explanation: 'No ge- after an inseparable prefix.' },
      { sentence: 'Was ist gestern ___? (passieren)', answer: 'passiert', explanation: '-ieren verb, and passieren takes sein: Was ist passiert?' },
      { sentence: 'Er hat mir alles genau ___. (erklären)', answer: 'erklärt', explanation: 'er- is inseparable.' },
      { sentence: 'Wir haben deine Nachricht leider nicht ___. (bekommen)', answer: 'bekommen', explanation: 'Strong verb, no ge-, so the participle looks like the infinitive.' },
    ],
    builds: [
      { prompt: 'Say: I have already paid the bill.', correctAnswer: 'Ich habe die Rechnung schon bezahlt.', explanation: 'Perfekt with haben, participle without ge-.' },
      { prompt: 'Say: She explained the problem to me.', correctAnswer: 'Sie hat mir das Problem erklärt.', explanation: 'Dative person, accusative thing, inseparable participle last.' },
    ],
    cards: [
      { front: 'The eight inseparable prefixes', back: 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer- — none is a word on its own.' },
      { front: 'Which verbs skip the ge-?', back: 'Inseparable verbs and every verb ending in -ieren.' },
    ],
  },

  'a2-modal-verbs-deeper': {
    detail: [
      'All six modals share one irregularity: the ich and er/sie/es forms are identical and have no ending. ich kann / er kann, ich muss / er muss, ich will / er will.',
      'Five of the six also change their vowel in the singular: können → kann, müssen → muss, dürfen → darf, wollen → will, mögen → mag. sollen is the only one that does not.',
      'nicht müssen does not mean "must not". It means "does not have to". The real prohibition is nicht dürfen: Du darfst hier nicht parken.',
      'sollen reports someone else\'s instruction: Ich soll die Unterlagen bis Freitag schicken — someone told me to. It is not the same as müssen, which is a plain necessity.',
      'The infinitive can be dropped when the meaning is obvious, especially with movement: Ich muss jetzt nach Hause. Everyone understands gehen.',
    ],
    patterns: [
      'Modal (position 2) + … + infinitive (end)',
      'ich kann = er kann · ich muss = er muss — no ending on either',
      'nicht müssen = do not have to · nicht dürfen = must not',
    ],
    tips: [
      'möchten is the polite one and the one to reach for in a shop or restaurant. wollen sounds blunt to German ears in the same situation.',
      'If you can say "should" in English, you almost always want sollen or the softer sollten.',
    ],
    mistakes: [
      {
        mistake: 'Du musst hier nicht rauchen. (meaning: smoking is forbidden)',
        whyWrong: 'nicht müssen only removes an obligation. A prohibition needs nicht dürfen.',
        correctForm: 'Du darfst hier nicht rauchen.',
      },
      {
        mistake: 'Ich will einen Kaffee, bitte.',
        whyWrong: 'wollen is a statement of will and sounds abrupt when ordering.',
        correctForm: 'Ich möchte einen Kaffee, bitte.',
      },
    ],
    examples: [
      { german: 'Ich kann leider nicht kommen.', english: 'Unfortunately I cannot come.', breakdown: 'Modal second, nicht before the infinitive, infinitive last.' },
      { german: 'Hier darf man nicht parken.', english: 'You are not allowed to park here.', breakdown: 'dürfen + nicht = prohibition; man for a general rule.' },
      { german: 'Du musst das nicht heute machen.', english: 'You do not have to do that today.', breakdown: 'nicht müssen removes the obligation, it does not forbid.' },
      { german: 'Ich soll den Chef um 14 Uhr anrufen.', english: 'I am supposed to call the boss at two.', breakdown: 'sollen reports somebody else\'s instruction.' },
    ],
    comparisons: [
      {
        concept: 'müssen and dürfen in the negative',
        explanation: 'The two negatives split the English "must not" and "need not" in the opposite way from what most learners expect: nicht müssen = need not, nicht dürfen = must not. Getting these round the wrong way turns a rule into permission.',
      },
    ],
    summary: [
      'ich- and er-forms of a modal are identical and endingless.',
      'nicht müssen ≠ nicht dürfen — one removes duty, the other forbids.',
    ],
    checks: [
      { question: 'Which modal does not change its vowel in the singular?', answer: 'sollen', explanation: 'ich soll, du sollst, er soll — the stem never changes.' },
      { question: 'How do you forbid something with a modal?', answer: 'nicht dürfen', explanation: 'Du darfst hier nicht rauchen.' },
    ],
    choices: [
      {
        question: 'Which sentence forbids parking?',
        options: ['Sie müssen hier nicht parken.', 'Sie dürfen hier nicht parken.', 'Sie können hier nicht parken.'],
        correctIndex: 1,
        explanation: 'nicht dürfen is the prohibition.',
      },
      {
        question: 'Complete: Er ___ heute länger arbeiten. (müssen)',
        options: ['muss', 'musst', 'müssen'],
        correctIndex: 0,
        explanation: 'The er-form of a modal has no ending: er muss.',
      },
      {
        question: 'Which sentence reports an instruction from someone else?',
        options: ['Ich muss das Formular schicken.', 'Ich soll das Formular schicken.', 'Ich will das Formular schicken.'],
        correctIndex: 1,
        explanation: 'sollen means somebody has told me to.',
      },
      {
        question: 'Where does the infinitive stand?',
        options: ['Straight after the modal', 'At the end of the clause', 'Before the subject'],
        correctIndex: 1,
        explanation: 'The modal opens the frame and the infinitive closes it.',
      },
      {
        question: 'Complete: ___ ich Sie kurz etwas fragen?',
        options: ['Will', 'Darf', 'Muss'],
        correctIndex: 1,
        explanation: 'dürfen asks for permission and is the polite choice here.',
      },
    ],
    blanks: [
      { sentence: 'Du ___ nicht so schnell fahren. (dürfen — it is forbidden)', answer: 'darfst', explanation: 'nicht dürfen expresses a prohibition.' },
      { sentence: 'Wir ___ am Wochenende nicht arbeiten. (müssen — no obligation)', answer: 'müssen', explanation: 'nicht müssen removes the obligation.' },
      { sentence: 'Sie ___ sehr gut Deutsch sprechen. (können)', answer: 'kann', explanation: 'The er/sie form takes no ending.' },
      { sentence: '___ Sie mir bitte helfen? (können)', answer: 'Können', explanation: 'Yes/no question: modal first, infinitive last.' },
    ],
    builds: [
      { prompt: 'Say: I have to go to the town hall tomorrow.', correctAnswer: 'Ich muss morgen zum Rathaus gehen.', explanation: 'Modal second, infinitive at the end.' },
      { prompt: 'Say: You do not have to come today.', correctAnswer: 'Du musst heute nicht kommen.', explanation: 'nicht müssen = no obligation, not a prohibition.' },
    ],
    cards: [
      { front: 'nicht müssen vs nicht dürfen', back: 'nicht müssen = do not have to · nicht dürfen = must not.' },
      { front: 'Modal singular forms', back: 'ich and er are identical and take no ending: ich kann, er kann.' },
    ],
  },

  'a2-modal-verbs-perfekt-intro': {
    detail: [
      'For the past of a modal, A2 speakers use the Präteritum, not the Perfekt: Ich musste arbeiten, Ich konnte nicht kommen. It is shorter, and it is what Germans actually say.',
      'The modal Präteritum is easy because the umlaut simply disappears and a -t- appears: musste, konnte, durfte, wollte, sollte, mochte.',
      'The Perfekt form exists and you will hear it, so it is worth recognising: haben + main infinitive + modal infinitive. Ich habe arbeiten müssen — two infinitives at the end, and the modal is last.',
      'The modal never appears as a participle in that structure. gemusst and gekonnt exist only when there is no second verb: Das habe ich nicht gekonnt.',
      'In a dass-clause with a double infinitive, haben jumps in front of the two infinitives: …, dass ich habe arbeiten müssen. This is B1 territory — recognise it, do not produce it yet.',
    ],
    patterns: [
      'A2 default: Präteritum — musste, konnte, durfte, wollte, sollte, mochte',
      'Perfekt (recognise): haben + infinitive + modal infinitive — Ich habe warten müssen',
    ],
    tips: [
      'Umlaut off, -te on: müssen → musste, können → konnte, dürfen → durfte, mögen → mochte.',
      'If a sentence ends in two infinitives, the last one is the modal.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe gestern arbeiten gemusst.',
        whyWrong: 'With a second verb the modal appears as an infinitive, not a participle.',
        correctForm: 'Ich habe gestern arbeiten müssen. — or simply: Ich musste gestern arbeiten.',
      },
      {
        mistake: 'Ich bin nicht kommen können.',
        whyWrong: 'Modal perfect always uses haben, whatever the main verb would take on its own.',
        correctForm: 'Ich habe nicht kommen können. — or: Ich konnte nicht kommen.',
      },
    ],
    examples: [
      { german: 'Ich musste den Termin absagen.', english: 'I had to cancel the appointment.', breakdown: 'Präteritum — the normal A2 choice.' },
      { german: 'Wir konnten die Wohnung leider nicht besichtigen.', english: 'Unfortunately we could not view the flat.', breakdown: 'konnten + infinitive at the end.' },
      { german: 'Sie hat lange warten müssen.', english: 'She had to wait a long time.', breakdown: 'haben + warten + müssen: two infinitives, modal last.' },
      { german: 'Das habe ich leider nicht gekonnt.', english: 'I was not able to do that.', breakdown: 'No second verb, so the modal does take a participle.' },
    ],
    comparisons: [
      {
        concept: 'Präteritum vs Perfekt for modals',
        explanation: 'For almost every other verb German speech prefers the Perfekt, but modals go the other way: Ich musste is far more common than Ich habe müssen. sein, haben and the modals are the group where the Präteritum wins in everyday speech.',
      },
    ],
    summary: [
      'Use the Präteritum for modals in the past — it is standard, not a shortcut.',
      'The Perfekt uses haben and two infinitives, modal last.',
    ],
    checks: [
      { question: 'What is the Präteritum of können in the ich-form?', answer: 'konnte', explanation: 'Umlaut disappears, -te is added.' },
      { question: 'Which auxiliary does a modal perfect always take?', answer: 'haben', explanation: 'Ich habe kommen können — never bin.' },
    ],
    choices: [
      {
        question: 'Which is the normal A2 way to say "I had to work"?',
        options: ['Ich habe arbeiten gemusst.', 'Ich musste arbeiten.', 'Ich bin arbeiten müssen.'],
        correctIndex: 1,
        explanation: 'The Präteritum is the everyday form for modals.',
      },
      {
        question: 'Complete the Präteritum: Wir ___ gestern lange warten. (müssen)',
        options: ['mussten', 'müssten', 'gemusst'],
        correctIndex: 0,
        explanation: 'Umlaut off, -ten for wir.',
      },
      {
        question: 'Which sentence has the double infinitive in the right order?',
        options: ['Ich habe müssen arbeiten.', 'Ich habe arbeiten müssen.', 'Ich habe gearbeitet müssen.'],
        correctIndex: 1,
        explanation: 'The main verb comes first, the modal last.',
      },
      {
        question: 'Complete: Er ___ als Kind keinen Kaffee. (mögen, Präteritum)',
        options: ['mochte', 'möchte', 'gemocht'],
        correctIndex: 0,
        explanation: 'mögen → mochte; möchte is the polite present form.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Sie ist früher gehen können.', 'Sie hat früher gehen können.', 'Sie hat früher gehen gekonnt.'],
        correctIndex: 1,
        explanation: 'Modal perfect takes haben and a double infinitive.',
      },
    ],
    blanks: [
      { sentence: 'Ich ___ gestern nicht kommen. (können, Präteritum)', answer: 'konnte', explanation: 'Umlaut off, -te on.' },
      { sentence: 'Als Kind ___ ich um acht ins Bett. (müssen, Präteritum)', answer: 'musste', explanation: 'The infinitive gehen can be left out after a movement idea.' },
      { sentence: 'Wir haben zwei Stunden warten ___. (müssen)', answer: 'müssen', explanation: 'The modal stays an infinitive and comes last.' },
      { sentence: 'Sie ___ den Termin leider absagen. (müssen, Präteritum)', answer: 'musste', explanation: 'Präteritum is the normal past for modals.' },
    ],
    builds: [
      { prompt: 'Say: I could not come yesterday.', correctAnswer: 'Ich konnte gestern nicht kommen.', explanation: 'Präteritum of können, infinitive last.' },
      { prompt: 'Say: We had to wait at the station.', correctAnswer: 'Wir mussten am Bahnhof warten.', explanation: 'mussten + infinitive at the end.' },
    ],
    cards: [
      { front: 'Past of a modal at A2', back: 'Präteritum: musste, konnte, durfte, wollte, sollte, mochte.' },
      { front: 'Double infinitive order', back: 'haben + main infinitive + modal infinitive: Ich habe warten müssen.' },
    ],
  },

  'a2-reflexive-verbs-core': {
    detail: [
      'Only the third person has its own reflexive word: sich. Everywhere else the reflexive pronoun is the ordinary object pronoun — mich, dich, uns, euch.',
      'Many reflexive verbs are not reflexive in English at all, so the pronoun has to be learned as part of the verb: sich freuen, sich interessieren, sich erinnern, sich fühlen, sich beeilen, sich entschuldigen.',
      'The pronoun normally sits straight after the conjugated verb: Ich freue mich sehr. If the subject moves behind the verb, the pronoun follows it: Heute freue ich mich besonders.',
      'sich freuen changes preposition with time: auf + accusative for something coming (Ich freue mich auf den Urlaub), über + accusative for something that already happened (Ich freue mich über dein Geschenk).',
      'In the Perfekt the pronoun stays where it is and the participle goes to the end: Ich habe mich sehr gefreut.',
    ],
    patterns: [
      'ich mich · du dich · er/sie/es sich · wir uns · ihr euch · sie/Sie sich',
      'Verb (position 2) + reflexive pronoun + rest',
      'sich freuen auf (future) · sich freuen über (past)',
    ],
    tips: [
      'sich covers he, she, it, they and the polite Sie — five persons, one word.',
      'Learn the verb with its pronoun and preposition as a single chunk: sich interessieren für.',
    ],
    mistakes: [
      {
        mistake: 'Ich interessiere für Musik.',
        whyWrong: 'sich interessieren cannot lose its reflexive pronoun.',
        correctForm: 'Ich interessiere mich für Musik.',
      },
      {
        mistake: 'Ich freue mich über das Wochenende.',
        whyWrong: 'The weekend is still ahead, so it needs auf rather than über.',
        correctForm: 'Ich freue mich auf das Wochenende.',
      },
    ],
    examples: [
      { german: 'Beeil dich, der Bus kommt!', english: 'Hurry up, the bus is coming!', breakdown: 'Imperative: verb first, pronoun straight after.' },
      { german: 'Wir müssen uns beeilen.', english: 'We have to hurry.', breakdown: 'With a modal the pronoun stays in the middle, the infinitive goes last.' },
      { german: 'Ich habe mich für den Kurs angemeldet.', english: 'I registered for the course.', breakdown: 'Perfekt: pronoun in the middle, participle at the end.' },
      { german: 'Erinnerst du dich an unseren Termin?', english: 'Do you remember our appointment?', breakdown: 'sich erinnern an + accusative.' },
    ],
    comparisons: [
      {
        concept: 'sich fühlen vs fühlen',
        explanation: 'Ich fühle mich gut describes your own state. Ich fühle den Wind means you physically feel something else. Dropping the pronoun changes what the sentence is about, not just how it sounds.',
      },
    ],
    summary: [
      'sich is only for the third person and the polite Sie.',
      'The pronoun follows the conjugated verb and stays there in the Perfekt.',
    ],
    checks: [
      { question: 'What is the reflexive pronoun for "ihr"?', answer: 'euch', explanation: 'Ihr trefft euch um acht.' },
      { question: 'auf or über with sich freuen for next weekend?', answer: 'auf', explanation: 'It is still ahead: Ich freue mich auf das Wochenende.' },
    ],
    choices: [
      {
        question: 'Complete: Wir ___ uns auf den Urlaub.',
        options: ['freut', 'freuen', 'freust'],
        correctIndex: 1,
        explanation: 'wir takes freuen, and the pronoun is uns.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Er interessiert sich für Sport.', 'Er interessiert ihn für Sport.', 'Er interessiert für Sport.'],
        correctIndex: 0,
        explanation: 'Third person always uses sich.',
      },
      {
        question: 'Complete: ___ dich bitte, wir sind spät!',
        options: ['Beeilst', 'Beeil', 'Beeilen'],
        correctIndex: 1,
        explanation: 'du-imperative drops the ending, and the pronoun follows.',
      },
      {
        question: 'Which is right for something that already happened?',
        options: ['Ich freue mich auf deine Nachricht.', 'Ich freue mich über deine Nachricht.', 'Ich freue mich für deine Nachricht.'],
        correctIndex: 1,
        explanation: 'über + accusative looks back; auf looks forward.',
      },
      {
        question: 'Complete: Habt ihr ___ schon angemeldet?',
        options: ['sich', 'euch', 'uns'],
        correctIndex: 1,
        explanation: 'The reflexive pronoun for ihr is euch.',
      },
    ],
    blanks: [
      { sentence: 'Ich erinnere ___ nicht an seinen Namen.', answer: 'mich', explanation: 'sich erinnern an + accusative; the ich-form is mich.' },
      { sentence: 'Sie fühlt ___ heute viel besser.', answer: 'sich', explanation: 'Third person singular uses sich.' },
      { sentence: 'Wir treffen ___ um sieben vor dem Kino.', answer: 'uns', explanation: 'The reflexive pronoun for wir is uns.' },
      { sentence: 'Ich möchte ___ für die Verspätung entschuldigen.', answer: 'mich', explanation: 'With a modal the pronoun stays in the middle.' },
    ],
    builds: [
      { prompt: 'Say: I am looking forward to the holiday.', correctAnswer: 'Ich freue mich auf den Urlaub.', explanation: 'auf + accusative for something still ahead.' },
      { prompt: 'Say: Are you interested in the course?', correctAnswer: 'Interessierst du dich für den Kurs?', explanation: 'sich interessieren für + accusative; verb first in a yes/no question.' },
    ],
    cards: [
      { front: 'Which persons use sich?', back: 'er, sie, es, sie (plural) and the polite Sie — everything else uses the ordinary object pronoun.' },
      { front: 'sich freuen auf or über?', back: 'auf = still coming · über = already happened.' },
    ],
  },

  'a2-reflexive-pronouns-cases': {
    detail: [
      'The dative reflexive only exists for ich and du — mir and dir. Every other person uses the same word in both cases, which is why this feels harder than it is.',
      'The rule is mechanical: if there is already an accusative object in the sentence, the reflexive pronoun goes dative. Ich wasche mich (no other object) vs. Ich wasche mir die Hände (die Hände is accusative).',
      'This shows up most with body care and clothing: sich die Zähne putzen, sich die Haare waschen, sich die Hände waschen, sich eine Jacke anziehen.',
      'German uses the definite article where English uses a possessive: Ich putze mir die Zähne — "I brush my teeth". The dative pronoun already says whose they are, so meine Zähne would be redundant.',
      'The same logic works with anything you do for yourself: Ich kaufe mir ein Buch, Ich bestelle mir einen Kaffee.',
    ],
    patterns: [
      'No other object → accusative: Ich wasche mich',
      'Another accusative object → dative: Ich wasche mir die Hände',
      'Only ich and du differ: mich/mir, dich/dir',
    ],
    tips: [
      'Count the objects. One object → accusative reflexive. Two → the reflexive takes dative.',
      'If English uses "my" with a body part, German uses the dative pronoun plus der/die/das.',
    ],
    mistakes: [
      {
        mistake: 'Ich putze mich die Zähne.',
        whyWrong: 'die Zähne is already the accusative object, so the reflexive pronoun has to be dative.',
        correctForm: 'Ich putze mir die Zähne.',
      },
      {
        mistake: 'Ich wasche mir jeden Morgen.',
        whyWrong: 'There is no second object here, so the reflexive pronoun is the accusative object itself.',
        correctForm: 'Ich wasche mich jeden Morgen.',
      },
    ],
    examples: [
      { german: 'Ich ziehe mich schnell an.', english: 'I am getting dressed quickly.', breakdown: 'No other object → accusative mich.' },
      { german: 'Ich ziehe mir eine Jacke an.', english: 'I am putting on a jacket.', breakdown: 'eine Jacke is accusative → reflexive goes dative: mir.' },
      { german: 'Hast du dir die Haare geschnitten?', english: 'Did you cut your hair?', breakdown: 'die Haare accusative, dir dative; German uses die, not deine.' },
      { german: 'Wir bestellen uns noch einen Kaffee.', english: 'We are ordering ourselves another coffee.', breakdown: 'uns is the same word in both cases — only ich and du change.' },
    ],
    comparisons: [
      {
        concept: 'German dative reflexive vs English possessive',
        explanation: 'English marks the owner on the body part ("I wash my hands"); German marks it on the person with a dative pronoun and leaves the noun with a plain article ("Ich wasche mir die Hände"). Saying meine Hände is not wrong so much as oddly emphatic.',
      },
    ],
    summary: [
      'Two objects means a dative reflexive.',
      'Only mich/mir and dich/dir actually change shape.',
    ],
    checks: [
      { question: 'Which persons have a separate dative reflexive form?', answer: 'ich (mir) and du (dir)', explanation: 'All others use the same word in both cases.' },
      { question: 'Why is it "Ich kaufe mir ein Buch"?', answer: 'ein Buch is the accusative object, so the reflexive goes dative', explanation: 'The book is what is being bought; mir says who it is for.' },
    ],
    choices: [
      {
        question: 'Which sentence means "I am washing my hair"?',
        options: ['Ich wasche mich die Haare.', 'Ich wasche mir die Haare.', 'Ich wasche meine mir Haare.'],
        correctIndex: 1,
        explanation: 'die Haare is accusative, so the reflexive pronoun is dative.',
      },
      {
        question: 'Complete: Zieh ___ bitte warm an! (du, no other object)',
        options: ['dir', 'dich', 'du'],
        correctIndex: 1,
        explanation: 'No second object, so the reflexive pronoun is accusative: dich.',
      },
      {
        question: 'Complete: Ich habe ___ einen neuen Laptop gekauft.',
        options: ['mich', 'mir', 'meiner'],
        correctIndex: 1,
        explanation: 'einen Laptop is the accusative object, so the reflexive is dative.',
      },
      {
        question: 'Which sentence needs an accusative reflexive?',
        options: ['Ich ziehe ___ die Schuhe an.', 'Ich setze ___ auf den Stuhl.', 'Ich putze ___ die Zähne.'],
        correctIndex: 1,
        explanation: 'There is no other object, so it is mich.',
      },
      {
        question: 'How do you say "he is brushing his teeth"?',
        options: ['Er putzt sich die Zähne.', 'Er putzt seine Zähne sich.', 'Er putzt ihm die Zähne.'],
        correctIndex: 0,
        explanation: 'Third person uses sich in both cases, and German uses die, not seine.',
      },
    ],
    blanks: [
      { sentence: 'Ich wasche ___ vor dem Essen die Hände.', answer: 'mir', explanation: 'die Hände is accusative → dative reflexive.' },
      { sentence: 'Setz ___ bitte hin, der Termin dauert lange.', answer: 'dich', explanation: 'No other object → accusative reflexive.' },
      { sentence: 'Wir haben ___ ein Taxi bestellt.', answer: 'uns', explanation: 'uns is both accusative and dative; here it is dative.' },
      { sentence: 'Hast du ___ schon die Zähne geputzt?', answer: 'dir', explanation: 'die Zähne is accusative, so du takes dir.' },
    ],
    builds: [
      { prompt: 'Say: I am washing my hands.', correctAnswer: 'Ich wasche mir die Hände.', explanation: 'Dative reflexive plus a plain article on the body part.' },
      { prompt: 'Say: I am getting dressed quickly.', correctAnswer: 'Ich ziehe mich schnell an.', explanation: 'No second object, so the reflexive is accusative.' },
    ],
    cards: [
      { front: 'When does the reflexive pronoun go dative?', back: 'When the sentence already has an accusative object: Ich wasche mir die Hände.' },
      { front: '"I brush my teeth" in German', back: 'Ich putze mir die Zähne — dative pronoun, plain article.' },
    ],
  },

  'a2-verbs-with-prepositions': {
    detail: [
      'The preposition here has nothing to do with its usual meaning. warten auf does not mean "wait on"; auf is simply part of the verb and has to be memorised with it.',
      'A useful core list: warten auf + A, denken an + A, sich erinnern an + A, sich freuen auf/über + A, sich interessieren für + A, sich kümmern um + A, sprechen über + A, sprechen mit + D, teilnehmen an + D, gehören zu + D, bitten um + A, danken für + A.',
      'To ask about a thing, the preposition fuses with wo(r)-: Worauf wartest du? Woran denkst du? Wofür interessierst du dich? The r appears when the preposition starts with a vowel.',
      'To ask about a person, the preposition keeps its normal shape and takes a pronoun: Auf wen wartest du? An wen denkst du?',
      'The same split works for answers: da(r)- replaces a thing (Ich warte darauf), while a person keeps the preposition (Ich warte auf ihn).',
    ],
    patterns: [
      'Thing: wo(r) + preposition — worauf, woran, worüber, wofür',
      'Person: preposition + wen/wem — auf wen, an wen, mit wem',
      'Answer about a thing: da(r) + preposition — darauf, daran, darüber',
    ],
    tips: [
      'Write the verb into your notes with its preposition and case attached — warten auf + A — and never as warten alone.',
      'The extra r is only there to stop two vowels colliding: wo + auf → worauf, but wo + für → wofür.',
    ],
    mistakes: [
      {
        mistake: 'Ich warte für den Bus.',
        whyWrong: 'warten takes auf, regardless of what the English preposition is.',
        correctForm: 'Ich warte auf den Bus.',
      },
      {
        mistake: 'Über was sprichst du?',
        whyWrong: 'When asking about a thing, the preposition fuses with wo(r)-.',
        correctForm: 'Worüber sprichst du?',
      },
    ],
    examples: [
      { german: 'Ich denke oft an meine Familie.', english: 'I often think about my family.', breakdown: 'denken an + accusative.' },
      { german: 'Worauf wartest du?', english: 'What are you waiting for?', breakdown: 'Asking about a thing: wo + r + auf.' },
      { german: 'Auf wen wartest du?', english: 'Who are you waiting for?', breakdown: 'Asking about a person: auf + wen.' },
      { german: 'Wir nehmen an dem Kurs teil.', english: 'We are taking part in the course.', breakdown: 'teilnehmen an + dative, and teil goes to the end.' },
    ],
    comparisons: [
      {
        concept: 'sprechen mit vs sprechen über',
        explanation: 'mit + dative names the person you talk to; über + accusative names the topic. A full sentence often has both: Ich spreche mit dem Arzt über meine Schmerzen.',
      },
    ],
    summary: [
      'Memorise verb + preposition + case as one unit.',
      'wo(r)- for things, preposition + wen/wem for people.',
    ],
    checks: [
      { question: 'How do you ask "what are you thinking about?"', answer: 'Woran denkst du?', explanation: 'denken an + a thing → woran.' },
      { question: 'Which case follows teilnehmen an?', answer: 'Dative', explanation: 'Ich nehme an dem Kurs teil.' },
    ],
    choices: [
      {
        question: 'Complete: Ich erinnere mich nicht ___ seinen Namen.',
        options: ['auf', 'an', 'für'],
        correctIndex: 1,
        explanation: 'sich erinnern an + accusative.',
      },
      {
        question: 'How do you ask about a thing with sich interessieren?',
        options: ['Für was interessierst du dich?', 'Wofür interessierst du dich?', 'Worfür interessierst du dich?'],
        correctIndex: 1,
        explanation: 'für begins with a consonant, so there is no extra r: wofür.',
      },
      {
        question: 'Complete: Können Sie sich bitte ___ die Anmeldung kümmern?',
        options: ['um', 'für', 'an'],
        correctIndex: 0,
        explanation: 'sich kümmern um + accusative.',
      },
      {
        question: 'Which question asks about a person?',
        options: ['Worauf wartest du?', 'Auf wen wartest du?', 'Wofür wartest du?'],
        correctIndex: 1,
        explanation: 'People keep the preposition and take wen or wem.',
      },
      {
        question: 'Complete: Ich habe mit der Ärztin ___ meine Schmerzen gesprochen.',
        options: ['von', 'über', 'für'],
        correctIndex: 1,
        explanation: 'sprechen über + accusative names the topic.',
      },
      // ── The verbs a learner meets first, one sentence each ─────────────────
      { question: 'Complete: Ich kümmere mich ___ meine kleine Schwester.', options: ['für', 'um', 'auf'], correctIndex: 1,
        explanation: 'sich kümmern um + accusative. für is the commonest wrong guess here.' },
      { question: 'Complete: Wir hoffen ___ besseres Wetter am Wochenende.', options: ['auf', 'für', 'über'], correctIndex: 0,
        explanation: 'hoffen auf + accusative.' },
      { question: 'Complete: Dieses Buch gehört ___ den besten, die ich kenne.', options: ['an', 'zu', 'für'], correctIndex: 1,
        explanation: 'gehören zu + dative means to be one of a group. gehören alone with a dative means to belong to somebody.' },
      { question: 'Complete: Sie beschäftigt sich ___ alten Sprachen.', options: ['mit', 'über', 'an'], correctIndex: 0,
        explanation: 'sich beschäftigen mit + dative. sich befassen mit works the same way.' },
      { question: 'Complete: Er engagiert sich ___ den Umweltschutz.', options: ['mit', 'für', 'in'], correctIndex: 1,
        explanation: 'sich engagieren für + accusative — not mit, which is a frequent mistake.' },
      { question: 'Complete: Ich freue mich schon ___ das Wochenende.', options: ['über', 'auf', 'für'], correctIndex: 1,
        explanation: 'The weekend is still to come, so sich freuen auf.' },
      { question: 'Complete: Ich freue mich sehr ___ dein Geschenk.', options: ['über', 'auf', 'an'], correctIndex: 0,
        explanation: 'The present is already here, so sich freuen über.' },
      { question: 'Complete: Kannst du dich ___ mich verlassen?', options: ['an', 'auf', 'für'], correctIndex: 1,
        explanation: 'sich verlassen auf + accusative means to rely on somebody.' },
      { question: 'Complete: Wir bereiten uns ___ die Prüfung vor.', options: ['für', 'auf', 'zu'], correctIndex: 1,
        explanation: 'sich vorbereiten auf + accusative. für is the usual slip.' },
      { question: 'Complete: Ich denke oft ___ meine Großeltern.', options: ['an', 'über', 'auf'], correctIndex: 0,
        explanation: 'denken an + accusative. denken über exists but means to hold an opinion.' },
      { question: 'Which preposition goes with teilnehmen?', options: ['an + dative', 'auf + accusative', 'für + accusative'], correctIndex: 0,
        explanation: 'an einer Besprechung teilnehmen — dative, unlike most an-verbs.' },
      { question: 'Complete: Ich interessiere mich ___ alte Filme.', options: ['für', 'an', 'über'], correctIndex: 0,
        explanation: 'sich interessieren für + accusative. But: Interesse haben an + dative.' },
      { question: 'Complete: Wir müssen ___ Verspätungen rechnen.', options: ['auf', 'mit', 'für'], correctIndex: 1,
        explanation: 'rechnen mit + dative means to expect something.' },
      { question: 'Why must the preposition be learned with the verb?', options: ['It follows the English one', 'It has nothing to do with its normal meaning', 'It changes with the tense'], correctIndex: 1,
        explanation: 'warten auf is not "wait on" and denken an is not "think at". The pair is one unit.' },
    ],
    blanks: [
      { sentence: 'Ich warte schon zwanzig Minuten ___ den Bus.', answer: 'auf', explanation: 'warten auf + accusative.' },
      { sentence: 'Vielen Dank ___ Ihre schnelle Antwort.', answer: 'für', explanation: 'danken für + accusative.' },
      { sentence: '___ denkst du gerade? (about a thing)', answer: 'Woran', explanation: 'denken an + thing → woran.' },
      { sentence: 'Wir nehmen morgen ___ der Besprechung teil.', answer: 'an', explanation: 'teilnehmen an + dative.' },
      { sentence: 'Ich kümmere mich ___ die Anmeldung. (um/für)', answer: 'um', explanation: 'sich kümmern um + accusative.' },
      { sentence: 'Wir hoffen ___ eine schnelle Antwort. (auf/für)', answer: 'auf', explanation: 'hoffen auf + accusative.' },
      { sentence: 'Wien gehört ___ den schönsten Städten Europas. (zu/an)', answer: 'zu', explanation: 'gehören zu + dative: to be one of a group.' },
      { sentence: 'Sie befasst sich ___ dem Thema seit Jahren. (mit/über)', answer: 'mit', explanation: 'sich befassen mit + dative.' },
      { sentence: 'Er beschäftigt sich gern ___ alten Autos. (mit/an)', answer: 'mit', explanation: 'sich beschäftigen mit + dative.' },
      { sentence: 'Sie engagiert sich ___ Kinder in der Nachbarschaft. (für/mit)', answer: 'für', explanation: 'sich engagieren für + accusative.' },
      { sentence: 'Ich setze mich ___ bessere Radwege ein. (für/auf)', answer: 'für', explanation: 'sich einsetzen für + accusative.' },
      { sentence: 'Der Verein verfügt ___ genug Geld. (über/auf)', answer: 'über', explanation: 'verfügen über + accusative.' },
      { sentence: 'Ich freue mich schon ___ den Urlaub. (kommend)', answer: 'auf', explanation: 'Something still ahead takes auf.' },
      { sentence: 'Ich freue mich sehr ___ deine Nachricht. (schon da)', answer: 'über', explanation: 'Something already here takes über.' },
      { sentence: 'Sie bereitet sich ___ das Vorstellungsgespräch vor.', answer: 'auf', explanation: 'sich vorbereiten auf + accusative.' },
      { sentence: 'Er hat sich ___ die Stelle beworben.', answer: 'um', explanation: 'sich bewerben um + accusative.' },
      { sentence: 'Wir müssen ___ Verspätungen rechnen.', answer: 'mit', explanation: 'rechnen mit + dative.' },
      { sentence: 'Sie ärgert sich ___ die laute Musik.', answer: 'über', explanation: 'sich ärgern über + accusative.' },
      { sentence: 'Ich bedanke mich ___ dir für die Hilfe.', answer: 'bei', explanation: 'sich bedanken bei + dative for the person.' },
    ],
    builds: [
      { prompt: 'Say: I am interested in the German course.', correctAnswer: 'Ich interessiere mich für den Deutschkurs.', explanation: 'sich interessieren für + accusative.' },
      { prompt: 'Say: We are talking to the landlord about the contract.', correctAnswer: 'Wir sprechen mit dem Vermieter über den Vertrag.', explanation: 'mit + dative person, über + accusative topic.' },
      { prompt: 'Say: I look after my little sister.', correctAnswer: 'Ich kümmere mich um meine kleine Schwester.', explanation: 'sich kümmern um + accusative.' },
      { prompt: 'Say: We are hoping for a quick reply.', correctAnswer: 'Wir hoffen auf eine schnelle Antwort.', explanation: 'hoffen auf + accusative.' },
      { prompt: 'Say: Vienna is one of the finest cities in Europe.', correctAnswer: 'Wien gehört zu den schönsten Städten Europas.', explanation: 'gehören zu + dative, and the superlative takes the dative plural -n.' },
      { prompt: 'Say: She has been working on this topic for years.', correctAnswer: 'Sie befasst sich seit Jahren mit diesem Thema.', explanation: 'sich befassen mit + dative.' },
      { prompt: 'Say: He is committed to protecting the environment.', correctAnswer: 'Er engagiert sich für den Umweltschutz.', explanation: 'sich engagieren für + accusative, never mit.' },
      { prompt: 'Say: I am looking forward to the holiday.', correctAnswer: 'Ich freue mich auf den Urlaub.', explanation: 'Still ahead, so auf.' },
      { prompt: 'Say: I am very pleased about your message.', correctAnswer: 'Ich freue mich sehr über deine Nachricht.', explanation: 'Already here, so über.' },
    ],
    cards: [
      { front: 'Asking about a thing vs a person', back: 'Thing: Worauf wartest du? · Person: Auf wen wartest du?' },
      { front: 'Why the extra r in worauf?', back: 'It stops two vowels colliding — wofür has no r because f is a consonant.' },
    ],
  },

  'a2-imperative-politeness': {
    detail: [
      'The du-imperative is the present-tense du form with the -st removed: du wartest → Warte!, du kommst → Komm!, du rufst an → Ruf an!',
      'Verbs that change e to i or ie keep the change in the imperative: nehmen → Nimm!, geben → Gib!, sprechen → Sprich!, lesen → Lies!, helfen → Hilf!',
      'Verbs that take an umlaut in the du-form lose it in the imperative: du fährst → Fahr!, du läufst → Lauf!, du schläfst → Schlaf!',
      'The ihr-imperative is simply the present ihr form with no pronoun: Kommt!, Wartet!, Füllt das Formular aus!',
      'The Sie-imperative keeps the pronoun and puts it after the verb: Kommen Sie bitte herein. Without Sie it is not a polite form at all.',
      'sein is irregular in all three: Sei ruhig! Seid ruhig! Seien Sie ruhig!',
    ],
    patterns: [
      'du: stem without -st — Komm! Warte! Nimm!',
      'ihr: present form without pronoun — Kommt! Wartet!',
      'Sie: infinitive + Sie — Kommen Sie! Warten Sie!',
    ],
    tips: [
      'bitte softens almost anything, and it is the single cheapest politeness upgrade available: Warten Sie bitte kurz.',
      'Könnten Sie …? and Würden Sie …? are softer than an imperative and always safe with strangers.',
    ],
    mistakes: [
      {
        mistake: 'Fahre vorsichtig!',
        whyWrong: 'fahren takes an umlaut in the du-form, and the imperative drops both the umlaut and the ending.',
        correctForm: 'Fahr vorsichtig!',
      },
      {
        mistake: 'Nehme bitte den Schlüssel.',
        whyWrong: 'nehmen changes e to i in the du-form, and that change stays in the imperative.',
        correctForm: 'Nimm bitte den Schlüssel.',
      },
    ],
    examples: [
      { german: 'Sprich bitte etwas langsamer.', english: 'Please speak a bit more slowly.', breakdown: 'sprechen → sprich, keeping the e/i change.' },
      { german: 'Seien Sie bitte pünktlich.', english: 'Please be on time.', breakdown: 'sein is irregular in the Sie-imperative.' },
      { german: 'Könnten Sie das bitte wiederholen?', english: 'Could you repeat that please?', breakdown: 'Softer than an imperative; the infinitive goes last.' },
      { german: 'Macht bitte die Fenster zu.', english: 'Please close the windows.', breakdown: 'ihr-imperative, separable prefix at the end.' },
    ],
    comparisons: [
      {
        concept: 'Imperative vs Könnten Sie …?',
        explanation: 'Füllen Sie das Formular aus is a clear instruction and normal from an official. Könnten Sie das Formular ausfüllen? is a request and normal between equals. Both are polite; they signal different relationships.',
      },
    ],
    summary: [
      'du drops the -st, ihr keeps its ending, Sie keeps its pronoun.',
      'e→i changes stay in the imperative; umlauts do not.',
    ],
    checks: [
      { question: 'What is the du-imperative of fahren?', answer: 'Fahr!', explanation: 'The umlaut disappears in the imperative.' },
      { question: 'What is the Sie-imperative of sein?', answer: 'Seien Sie', explanation: 'Irregular — not "Sind Sie".' },
    ],
    choices: [
      {
        question: 'What is the du-imperative of nehmen?',
        options: ['Nehme!', 'Nimm!', 'Nimmst!'],
        correctIndex: 1,
        explanation: 'The e→i change stays, the ending goes.',
      },
      {
        question: 'Which is the correct Sie-imperative?',
        options: ['Warten bitte kurz.', 'Warten Sie bitte kurz.', 'Sie warten bitte kurz.'],
        correctIndex: 1,
        explanation: 'The polite imperative keeps Sie directly after the verb.',
      },
      {
        question: 'Which is the du-imperative of fahren?',
        options: ['Fähr!', 'Fahr!', 'Fahre du!'],
        correctIndex: 1,
        explanation: 'Umlauts disappear in the imperative.',
      },
      {
        question: 'Complete the ihr-imperative: ___ bitte das Formular aus!',
        options: ['Füllt', 'Füllen', 'Füll'],
        correctIndex: 0,
        explanation: 'The ihr-imperative is the present ihr form without the pronoun.',
      },
      {
        question: 'Which sounds most polite to a stranger?',
        options: ['Helfen Sie mir!', 'Könnten Sie mir bitte helfen?', 'Hilf mir!'],
        correctIndex: 1,
        explanation: 'Könnten Sie …? turns the instruction into a request.',
      },
    ],
    blanks: [
      { sentence: '___ mich bitte heute Abend an. (anrufen, du)', answer: 'Ruf', explanation: 'du-imperative drops the -st; the prefix goes to the end.' },
      { sentence: '___ Sie bitte hier Ihren Namen. (schreiben)', answer: 'Schreiben', explanation: 'Sie-imperative: infinitive form plus Sie.' },
      { sentence: '___ bitte langsamer, ich verstehe dich nicht. (sprechen, du)', answer: 'Sprich', explanation: 'sprechen keeps its e→i change in the imperative.' },
      { sentence: '___ bitte ruhig, die Prüfung läuft. (sein, ihr)', answer: 'Seid', explanation: 'sein is irregular: Sei / Seid / Seien Sie.' },
    ],
    builds: [
      { prompt: 'Say politely to a stranger: Please fill in the form.', correctAnswer: 'Füllen Sie bitte das Formular aus.', explanation: 'Sie-imperative, bitte in the middle, prefix last.' },
      { prompt: 'Say to a friend: Please call me after the appointment.', correctAnswer: 'Ruf mich bitte nach dem Termin an.', explanation: 'du-imperative of anrufen, prefix at the end.' },
    ],
    cards: [
      { front: 'du-imperative in one line', back: 'Take the du-form, drop the -st, drop any umlaut, keep any e→i change.' },
      { front: 'sein imperative', back: 'Sei! · Seid! · Seien Sie!' },
    ],
  },
};
