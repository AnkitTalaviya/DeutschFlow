import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for Negation, Everyday Structures and Infinitive Clauses.
 *
 * These are the topics an A2 learner uses in the speaking exam, so the drills
 * favour whole usable sentences over isolated forms. The nicht/kein split and
 * the um…zu / damit split both come down to one question each, and the
 * questions here ask it repeatedly rather than describing it once.
 */
export const a2DepthEveryday: A2DepthMap = {
  'a2-nicht-position': {
    detail: [
      'The first decision is not where nicht goes but whether nicht is the right word at all. A noun with an indefinite article or no article is negated with kein; everything else uses nicht.',
      'To negate the whole sentence, nicht goes as far right as it can — but it still has to stand in front of anything that closes the sentence bracket: an infinitive, a participle, a separable prefix, or a predicate adjective.',
      'To negate one particular element, nicht goes directly in front of it: Ich fahre nicht mit dem Auto, sondern mit dem Bus.',
      'nicht comes after a definite direct object but before a prepositional phrase: Ich kenne den Mann nicht, but Ich warte nicht auf den Bus.',
      'nicht never stands between the subject and the conjugated verb. Ich nicht komme is impossible in any variety of German.',
    ],
    patterns: [
      'Whole sentence: … nicht + (infinitive / participle / prefix / adjective)',
      'One element: nicht directly in front of it',
      'After a definite object: Ich kenne den Mann nicht',
    ],
    tips: [
      'Say the positive sentence first, then slide nicht in as far right as it will go without passing the closing bracket.',
      'If a nicht sentence sounds wrong, check whether it should have been kein.',
    ],
    mistakes: [
      {
        mistake: 'Ich nicht komme heute.',
        whyWrong: 'nicht cannot stand between the subject and the conjugated verb.',
        correctForm: 'Ich komme heute nicht.',
      },
      {
        mistake: 'Ich habe nicht den Brief gelesen.',
        whyWrong: 'With a definite object, nicht follows the object.',
        correctForm: 'Ich habe den Brief nicht gelesen.',
      },
    ],
    examples: [
      { german: 'Ich kann morgen leider nicht kommen.', english: 'Unfortunately I cannot come tomorrow.', breakdown: 'nicht in front of the infinitive that closes the bracket.' },
      { german: 'Sie hat den Vertrag nicht unterschrieben.', english: 'She did not sign the contract.', breakdown: 'After the definite object, before the participle.' },
      { german: 'Das ist nicht teuer.', english: 'That is not expensive.', breakdown: 'nicht in front of the predicate adjective.' },
      { german: 'Ich rufe ihn heute nicht an.', english: 'I am not calling him today.', breakdown: 'nicht before the separable prefix.' },
    ],
    comparisons: [
      {
        concept: 'nicht and kein',
        explanation: 'Ich habe keinen Termin negates a noun with no definite article. Ich habe den Termin nicht negates a specific one. Choosing the wrong one is more noticeable than putting nicht slightly in the wrong place.',
      },
    ],
    summary: [
      'nicht goes as far right as possible, but never past the closing bracket.',
      'Directly in front of whatever it negates, if it is not the whole sentence.',
    ],
    checks: [
      { question: 'What is wrong with "Ich nicht komme"?', answer: 'nicht cannot stand before the conjugated verb', explanation: 'It should be Ich komme nicht.' },
      { question: 'Where does nicht go with a separable verb?', answer: 'In front of the prefix', explanation: 'Ich rufe ihn nicht an.' },
    ],
    choices: [
      {
        question: 'Which sentence puts nicht correctly?',
        options: ['Ich habe nicht den Brief gelesen.', 'Ich habe den Brief nicht gelesen.', 'Ich nicht habe den Brief gelesen.'],
        correctIndex: 1,
        explanation: 'After the definite object, before the participle.',
      },
      {
        question: 'Complete: Ich kann morgen ___ kommen.',
        options: ['nicht', 'kein', 'nichts'],
        correctIndex: 0,
        explanation: 'A verb idea is negated with nicht.',
      },
      {
        question: 'Which sentence negates only the means of transport?',
        options: ['Ich fahre nicht mit dem Auto.', 'Ich fahre mit dem Auto nicht.', 'Ich nicht fahre mit dem Auto.'],
        correctIndex: 0,
        explanation: 'nicht stands directly in front of the element it negates.',
      },
      {
        question: 'Where does nicht go in "Das ist teuer"?',
        options: ['Das nicht ist teuer.', 'Das ist nicht teuer.', 'Das ist teuer nicht.'],
        correctIndex: 1,
        explanation: 'In front of the predicate adjective.',
      },
      {
        question: 'Which word negates "Ich habe einen Termin"?',
        options: ['nicht', 'kein', 'nie'],
        correctIndex: 1,
        explanation: 'A noun with an indefinite article takes kein: Ich habe keinen Termin.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe den Vertrag noch ___ gelesen.', answer: 'nicht', explanation: 'After the definite object, before the participle.' },
      { sentence: 'Wir fahren ___ mit dem Auto, sondern mit dem Zug.', answer: 'nicht', explanation: 'nicht directly in front of the negated element.' },
      { sentence: 'Sie ruft mich heute ___ an.', answer: 'nicht', explanation: 'In front of the separable prefix.' },
      { sentence: 'Ich habe ___ Zeit für das Treffen. (die Zeit, no article)', answer: 'keine', explanation: 'A noun without a definite article takes kein, not nicht.' },
    ],
    builds: [
      { prompt: 'Say: I cannot come tomorrow.', correctAnswer: 'Ich kann morgen nicht kommen.', explanation: 'nicht in front of the infinitive.' },
      { prompt: 'Say: She did not sign the contract.', correctAnswer: 'Sie hat den Vertrag nicht unterschrieben.', explanation: 'After the definite object, before the participle.' },
    ],
    cards: [
      { front: 'How far right can nicht go?', back: 'As far as possible, but always in front of the infinitive, participle, prefix or predicate adjective.' },
      { front: 'nicht or kein?', back: 'kein for a noun with an indefinite article or none · nicht for everything else.' },
    ],
  },

  'a2-kein-cases': {
    detail: [
      'kein takes exactly the endings of ein, plus a full set of plural forms that ein does not have: keine, keine, keinen (dative plural).',
      'Use kein when the positive sentence would have ein, or no article at all. Ich habe einen Termin → Ich habe keinen Termin. Ich habe Zeit → Ich habe keine Zeit.',
      'Use nicht when the positive sentence has der, die, das, a possessive or a name. Das ist nicht mein Schlüssel, not kein.',
      'kein can stand alone without a noun, and then it takes a strong ending: Hast du einen Stift? – Nein, ich habe keinen.',
      'nicht ein is almost always wrong. The only place it appears is a deliberate contrast: Ich habe nicht ein Problem, sondern drei.',
    ],
    patterns: [
      'kein / keinen / keinem (m.) · keine / keine / keiner (f.) · kein / kein / keinem (n.)',
      'Plural: keine / keine / keinen',
      'ein or no article → kein · der/die/das or a possessive → nicht',
    ],
    tips: [
      'Build the positive sentence first and look at the article. That answers kein-or-nicht instantly.',
      'Uncountable nouns take kein even though they never had an article: kein Geld, keine Zeit, kein Wasser.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe nicht einen Termin.',
        whyWrong: 'A noun with an indefinite article is negated with kein.',
        correctForm: 'Ich habe keinen Termin.',
      },
      {
        mistake: 'Das ist kein mein Schlüssel.',
        whyWrong: 'A possessive means the negation is nicht, and kein cannot stand next to another determiner.',
        correctForm: 'Das ist nicht mein Schlüssel.',
      },
    ],
    examples: [
      { german: 'Wir haben leider keine freien Termine mehr.', english: 'Unfortunately we have no free appointments left.', breakdown: 'Plural accusative → keine, and the adjective takes -en.' },
      { german: 'Ohne Ausweis geht das nicht — ich habe keinen dabei.', english: 'It does not work without ID — I do not have one with me.', breakdown: 'keinen standing alone, with a strong ending.' },
      { german: 'Ich habe heute keine Zeit.', english: 'I have no time today.', breakdown: 'Uncountable noun → kein.' },
      { german: 'Mit keinem anderen Arzt hatte ich so gute Erfahrungen.', english: 'I have not had such good experiences with any other doctor.', breakdown: 'Dative masculine → keinem.' },
    ],
    comparisons: [
      {
        concept: 'kein and nicht',
        explanation: 'They divide the work cleanly: kein negates nouns that had ein or nothing, nicht negates everything else — verbs, adjectives, adverbs, and nouns that had a definite article or possessive.',
      },
    ],
    summary: [
      'kein takes ein\'s endings plus a full plural set.',
      'ein or no article → kein; der or a possessive → nicht.',
    ],
    checks: [
      { question: 'What ending does kein take in the dative plural?', answer: 'keinen', explanation: 'mit keinen Unterlagen.' },
      { question: 'kein or nicht for "Das ist mein Auto"?', answer: 'nicht', explanation: 'A possessive is negated with nicht: Das ist nicht mein Auto.' },
    ],
    choices: [
      {
        question: 'Complete: Ich habe ___ Termin heute. (der Termin)',
        options: ['kein', 'keinen', 'keine'],
        correctIndex: 1,
        explanation: 'Masculine accusative → keinen.',
      },
      {
        question: 'Which negation is right for "Das ist mein Schlüssel"?',
        options: ['Das ist kein mein Schlüssel.', 'Das ist nicht mein Schlüssel.', 'Das ist keinen Schlüssel.'],
        correctIndex: 1,
        explanation: 'A possessive takes nicht.',
      },
      {
        question: 'Complete: Sie hat ___ Dokumente dabei. (plural)',
        options: ['keine', 'kein', 'keinen'],
        correctIndex: 0,
        explanation: 'Plural accusative → keine.',
      },
      {
        question: 'Complete: Hast du einen Stift? – Nein, ich habe ___.',
        options: ['kein', 'keinen', 'keine'],
        correctIndex: 1,
        explanation: 'Standing alone, kein still shows masculine accusative: keinen.',
      },
      {
        question: 'Complete: Mit ___ Ausweis geht das nicht. (der Ausweis, dative)',
        options: ['keinen', 'keinem', 'keiner'],
        correctIndex: 1,
        explanation: 'mit + masculine dative → keinem.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe heute ___ Zeit. (die Zeit)', answer: 'keine', explanation: 'Feminine accusative → keine.' },
      { sentence: 'Das ist ___ Problem. (das Problem)', answer: 'kein', explanation: 'Neuter nominative → kein, with no ending.' },
      { sentence: 'Wir haben ___ freien Termine mehr. (plural)', answer: 'keine', explanation: 'Plural accusative → keine.' },
      { sentence: 'Ich kenne ___ guten Arzt in der Nähe. (der Arzt)', answer: 'keinen', explanation: 'Masculine accusative → keinen, and the adjective takes -en.' },
    ],
    builds: [
      { prompt: 'Say: I do not have an appointment.', correctAnswer: 'Ich habe keinen Termin.', explanation: 'Masculine accusative → keinen.' },
      { prompt: 'Say: We have no free appointments left.', correctAnswer: 'Wir haben keine freien Termine mehr.', explanation: 'Plural accusative → keine, adjective → -en, mehr at the end.' },
    ],
    cards: [
      { front: 'kein or nicht?', back: 'ein or no article → kein · der/die/das or possessive → nicht.' },
      { front: 'kein without a noun', back: 'It takes a strong ending: Ich habe keinen.' },
    ],
  },

  'a2-nie-niemand-nichts': {
    detail: [
      'Keep the three apart by what they replace: nie replaces a time, niemand replaces a person, nichts replaces a thing.',
      'German does not stack negations. Ich habe nichts gesehen means "I saw nothing" — adding a second nicht would be wrong, not emphatic.',
      'niemand and jemand may take endings (niemanden, niemandem), but the bare forms are widely used and fully acceptable at A2.',
      'nie and niemals mean the same; niemals is simply stronger. Both go where nicht would go: Ich komme nie zu spät.',
      'After nichts and etwas an adjective is capitalised and takes -es: nichts Neues, nichts Wichtiges, etwas Schönes.',
      'The positive partners are worth learning alongside: immer/nie, jemand/niemand, etwas/nichts.',
    ],
    patterns: [
      'nie = never (time) · niemand = nobody (person) · nichts = nothing (thing)',
      'Pairs: immer ↔ nie · jemand ↔ niemand · etwas ↔ nichts',
      'nichts/etwas + capitalised adjective + -es',
    ],
    tips: [
      'One negation per sentence. If you already said nichts, do not add nicht.',
      'niemand is a subject as often as an object: Niemand hat angerufen.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe nichts nicht verstanden.',
        whyWrong: 'German uses one negation; nichts already negates the sentence.',
        correctForm: 'Ich habe nichts verstanden.',
      },
      {
        mistake: 'Niemand ist nicht gekommen.',
        whyWrong: 'Two negations again — niemand does the whole job.',
        correctForm: 'Niemand ist gekommen.',
      },
    ],
    examples: [
      { german: 'Ich trinke nie Alkohol.', english: 'I never drink alcohol.', breakdown: 'nie replaces a time expression.' },
      { german: 'Niemand hat heute angerufen.', english: 'Nobody called today.', breakdown: 'niemand as the subject, singular verb.' },
      { german: 'Es gibt nichts Neues.', english: 'There is nothing new.', breakdown: 'Capitalised adjective with -es.' },
      { german: 'Ich habe niemanden im Büro gesehen.', english: 'I did not see anyone in the office.', breakdown: 'niemand with the accusative ending, which is optional at A2.' },
    ],
    comparisons: [
      {
        concept: 'German single negation vs English "I did not see nothing"',
        explanation: 'English marks the negative twice in non-standard speech; German marks it once and means it. Ich habe nichts gesehen is complete on its own, and adding nicht would be a grammatical error rather than emphasis.',
      },
    ],
    summary: [
      'nie for time, niemand for people, nichts for things.',
      'One negation per sentence.',
    ],
    checks: [
      { question: 'How many negations does one German sentence take?', answer: 'One', explanation: 'Ich habe nichts gesehen — never nichts nicht.' },
      { question: 'What is the positive partner of nie?', answer: 'immer', explanation: 'Ich komme immer pünktlich / Ich komme nie zu spät.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich habe nichts nicht gehört.', 'Ich habe nichts gehört.', 'Ich habe nicht nichts gehört.'],
        correctIndex: 1,
        explanation: 'German uses only one negation.',
      },
      {
        question: 'Complete: ___ war heute im Büro.',
        options: ['Nichts', 'Niemand', 'Nie'],
        correctIndex: 1,
        explanation: 'A person → niemand.',
      },
      {
        question: 'Complete: Ich komme ___ zu spät.',
        options: ['nichts', 'niemand', 'nie'],
        correctIndex: 2,
        explanation: 'A time expression → nie.',
      },
      {
        question: 'How do you say "nothing new"?',
        options: ['nichts neu', 'nichts Neues', 'nichts neue'],
        correctIndex: 1,
        explanation: 'Capitalised adjective plus -es.',
      },
      {
        question: 'Which pair goes together?',
        options: ['immer / nichts', 'jemand / niemand', 'etwas / nie'],
        correctIndex: 1,
        explanation: 'jemand and niemand are the person pair.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe ___ verstanden. (nothing)', answer: 'nichts', explanation: 'A thing → nichts.' },
      { sentence: '___ hat den Termin abgesagt. (nobody)', answer: 'Niemand', explanation: 'A person, and the verb stays singular.' },
      { sentence: 'Sie kommt ___ zu spät. (never)', answer: 'nie', explanation: 'A time expression → nie.' },
      { sentence: 'Es gibt ___ Wichtiges zu besprechen. (nothing)', answer: 'nichts', explanation: 'nichts plus a capitalised adjective in -es.' },
    ],
    builds: [
      { prompt: 'Say: Nobody called.', correctAnswer: 'Niemand hat angerufen.', explanation: 'niemand as subject, Perfekt with haben.' },
      { prompt: 'Say: I never drink coffee in the evening.', correctAnswer: 'Ich trinke abends nie Kaffee.', explanation: 'nie in the middle field, where nicht would go.' },
    ],
    cards: [
      { front: 'The three negative words', back: 'nie (time) · niemand (person) · nichts (thing).' },
      { front: 'How many negations per sentence?', back: 'One. Ich habe nichts gesehen — never nichts nicht.' },
    ],
  },

  'a2-noch-nicht-nicht-mehr-schon-noch': {
    detail: [
      'These four form two pairs that mirror each other. schon (already) is answered negatively by noch nicht (not yet); noch (still) is answered negatively by nicht mehr (not any more).',
      'The logic is about change over time: noch nicht expects the thing to happen later, nicht mehr says it used to be true and has stopped.',
      'With a noun the negative of noch is kein … mehr: Ich habe keine Zeit mehr, Es gibt keine Termine mehr. The mehr goes after the noun.',
      'erst means "only" or "not until" and is the one learners miss: Es ist erst acht Uhr (it is only eight), Ich komme erst um neun (not until nine).',
      'noch also means "another" when ordering: Noch einen Kaffee, bitte.',
    ],
    patterns: [
      'schon ↔ noch nicht · noch ↔ nicht mehr',
      'With a noun: kein … mehr — Ich habe keine Zeit mehr',
      'erst = only / not until',
    ],
    tips: [
      'Ask whether the thing is still to come (noch nicht) or already over (nicht mehr). That one question settles it every time.',
      'Hast du schon …? is the standard way to ask whether something is done, and the honest negative answer is Nein, noch nicht.',
    ],
    mistakes: [
      {
        mistake: 'Ich wohne noch nicht in Köln. (meaning: I moved away)',
        whyWrong: 'noch nicht means it has not happened yet. Something that has stopped needs nicht mehr.',
        correctForm: 'Ich wohne nicht mehr in Köln.',
      },
      {
        mistake: 'Ich habe nicht mehr Zeit.',
        whyWrong: 'With a noun the pattern is kein … mehr.',
        correctForm: 'Ich habe keine Zeit mehr.',
      },
    ],
    examples: [
      { german: 'Hast du die Miete schon bezahlt?', english: 'Have you already paid the rent?', breakdown: 'schon asks whether something is done.' },
      { german: 'Nein, ich habe sie noch nicht bezahlt.', english: 'No, I have not paid it yet.', breakdown: 'noch nicht — still to come.' },
      { german: 'Der Termin ist leider nicht mehr frei.', english: 'Unfortunately the appointment is no longer available.', breakdown: 'nicht mehr — it was, and now is not.' },
      { german: 'Es ist erst sieben Uhr, wir haben noch Zeit.', english: 'It is only seven, we still have time.', breakdown: 'erst for "only", noch for "still".' },
    ],
    comparisons: [
      {
        concept: 'schon and erst',
        explanation: 'Both point at a time, with opposite attitudes. Es ist schon acht means "already eight, we are late"; Es ist erst acht means "only eight, no rush". The clock is the same; the speaker\'s view is not.',
      },
    ],
    summary: [
      'noch nicht = still to come · nicht mehr = over.',
      'With a noun, use kein … mehr.',
    ],
    checks: [
      { question: 'What does erst mean in "Es ist erst acht Uhr"?', answer: 'Only — earlier than expected', explanation: 'schon acht would mean the opposite.' },
      { question: 'How do you say "I have no more time"?', answer: 'Ich habe keine Zeit mehr', explanation: 'With a noun, kein … mehr.' },
    ],
    choices: [
      {
        question: 'Which sentence says the flat is no longer available?',
        options: ['Die Wohnung ist noch nicht frei.', 'Die Wohnung ist nicht mehr frei.', 'Die Wohnung ist schon frei.'],
        correctIndex: 1,
        explanation: 'nicht mehr = it was available and has stopped being so.',
      },
      {
        question: 'Complete: Hast du schon gegessen? – Nein, ___.',
        options: ['nicht mehr', 'noch nicht', 'schon nicht'],
        correctIndex: 1,
        explanation: 'It has not happened yet.',
      },
      {
        question: 'Complete: Ich habe leider ___ Zeit ___.',
        options: ['nicht … mehr', 'keine … mehr', 'noch … nicht'],
        correctIndex: 1,
        explanation: 'With a noun the pattern is kein … mehr.',
      },
      {
        question: 'What does "Es ist erst acht Uhr" mean?',
        options: ['It is already eight', 'It is only eight', 'It is nearly eight'],
        correctIndex: 1,
        explanation: 'erst = only, with time to spare.',
      },
      {
        question: 'Complete: Ich warte ___ auf den Bus. (still)',
        options: ['schon', 'noch', 'erst'],
        correctIndex: 1,
        explanation: 'noch = still, the situation continues.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe die Miete ___ nicht bezahlt. (not yet)', answer: 'noch', explanation: 'noch nicht — still to come.' },
      { sentence: 'Der Termin ist leider ___ mehr frei. (no longer)', answer: 'nicht', explanation: 'nicht mehr — it was free and now is not.' },
      { sentence: 'Wir haben leider keine Termine ___. (no more)', answer: 'mehr', explanation: 'With a noun: kein … mehr.' },
      { sentence: 'Es ist ___ sieben Uhr, wir haben Zeit. (only)', answer: 'erst', explanation: 'erst = only, earlier than expected.' },
    ],
    builds: [
      { prompt: 'Say: I have not paid the rent yet.', correctAnswer: 'Ich habe die Miete noch nicht bezahlt.', explanation: 'noch nicht in front of the participle.' },
      { prompt: 'Say: I no longer live in Cologne.', correctAnswer: 'Ich wohne nicht mehr in Köln.', explanation: 'nicht mehr for something that has stopped.' },
    ],
    cards: [
      { front: 'The two pairs', back: 'schon ↔ noch nicht (not yet) · noch ↔ nicht mehr (no longer).' },
      { front: '"No more" with a noun', back: 'kein … mehr: Ich habe keine Zeit mehr.' },
    ],
  },

  'a2-es-gibt-es-ist': {
    detail: [
      'es gibt is fixed: it never becomes es geben, whether what follows is singular or plural. Es gibt einen Supermarkt, Es gibt viele Supermärkte.',
      'It always takes the accusative, which is why the masculine article changes: Gibt es hier einen Geldautomaten?',
      'The negative is es gibt kein-: Es gibt keine freien Termine. Not es gibt nicht.',
      'es ist and es sind describe a state or say what something is like, and they take the nominative: Es ist kalt, Es sind viele Leute da.',
      'Its past is es gab, and its future is es wird … geben: Gestern gab es ein Problem. Morgen wird es Regen geben.',
      'es gibt states existence in general; da ist / da sind points at something present in a specific place.',
    ],
    patterns: [
      'es gibt + accusative — singular and plural alike',
      'Negative: es gibt kein…',
      'Past: es gab · es ist/sind + nominative',
    ],
    tips: [
      'es gibt never changes its verb form. If you catch yourself saying es geben, stop — it does not exist.',
      'The accusative shows up only in the masculine, so einen is the form to watch.',
    ],
    mistakes: [
      {
        mistake: 'Es geben viele Restaurants hier.',
        whyWrong: 'es gibt is invariable, even with a plural noun.',
        correctForm: 'Es gibt viele Restaurants hier.',
      },
      {
        mistake: 'Gibt es hier ein Geldautomat?',
        whyWrong: 'es gibt takes the accusative, so the masculine article is einen.',
        correctForm: 'Gibt es hier einen Geldautomaten?',
      },
    ],
    examples: [
      { german: 'Gibt es hier in der Nähe eine Apotheke?', english: 'Is there a pharmacy nearby?', breakdown: 'Feminine accusative is unchanged: eine.' },
      { german: 'Es gibt leider keine freien Termine mehr.', english: 'Unfortunately there are no free appointments left.', breakdown: 'The negative of es gibt is kein.' },
      { german: 'Gestern gab es ein Problem mit der Heizung.', english: 'Yesterday there was a problem with the heating.', breakdown: 'Past: es gab.' },
      { german: 'Es sind viele Leute im Wartezimmer.', english: 'There are a lot of people in the waiting room.', breakdown: 'es sind + nominative, describing what is present.' },
    ],
    comparisons: [
      {
        concept: 'es gibt and es ist',
        explanation: 'es gibt says that something exists at all (Es gibt hier ein Café); es ist describes it or its state (Es ist heute kalt). English uses "there is" for the first and "it is" for the second, which mostly lines up.',
      },
    ],
    summary: [
      'es gibt never changes and always takes the accusative.',
      'Negate it with kein, and put it in the past with es gab.',
    ],
    checks: [
      { question: 'How do you negate es gibt?', answer: 'With kein — es gibt keine…', explanation: 'Never es gibt nicht.' },
      { question: 'What is the past of es gibt?', answer: 'es gab', explanation: 'Gestern gab es viel Verkehr.' },
    ],
    choices: [
      {
        question: 'Complete: Es gibt hier ___ Supermarkt. (der Supermarkt)',
        options: ['ein', 'einen', 'einem'],
        correctIndex: 1,
        explanation: 'Accusative masculine → einen.',
      },
      {
        question: 'Which sentence is correct with a plural noun?',
        options: ['Es geben viele Cafés.', 'Es gibt viele Cafés.', 'Es sind viele Cafés gibt.'],
        correctIndex: 1,
        explanation: 'es gibt never changes form.',
      },
      {
        question: 'How do you negate "Es gibt freie Termine"?',
        options: ['Es gibt nicht freie Termine.', 'Es gibt keine freien Termine.', 'Es ist keine freien Termine.'],
        correctIndex: 1,
        explanation: 'The negative of es gibt is kein.',
      },
      {
        question: 'Complete: Gestern ___ es ein Problem mit dem Internet.',
        options: ['gab', 'gibt', 'hat gegeben'],
        correctIndex: 0,
        explanation: 'The past of es gibt is es gab.',
      },
      {
        question: 'Which describes the weather?',
        options: ['Es gibt kalt.', 'Es ist kalt.', 'Es sind kalt.'],
        correctIndex: 1,
        explanation: 'A state → es ist.',
      },
    ],
    blanks: [
      { sentence: 'Gibt es hier ___ Geldautomaten? (der Geldautomat)', answer: 'einen', explanation: 'es gibt + accusative masculine.' },
      { sentence: 'Es gibt leider ___ freien Plätze mehr. (plural)', answer: 'keine', explanation: 'The negative of es gibt is kein.' },
      { sentence: 'Gestern ___ es viel Verkehr.', answer: 'gab', explanation: 'Past of es gibt.' },
      { sentence: '___ sind heute viele Leute im Wartezimmer.', answer: 'Es', explanation: 'es sind + nominative plural.' },
    ],
    builds: [
      { prompt: 'Ask: Is there a cash machine here?', correctAnswer: 'Gibt es hier einen Geldautomaten?', explanation: 'es gibt + accusative masculine.' },
      { prompt: 'Say: There are no free appointments.', correctAnswer: 'Es gibt keine freien Termine.', explanation: 'Negated with kein, plural accusative.' },
    ],
    cards: [
      { front: 'What case follows es gibt?', back: 'Accusative — Gibt es hier einen Automaten?' },
      { front: 'es gibt in the past', back: 'es gab: Gestern gab es ein Problem.' },
    ],
  },

  'a2-man-kann-man-muss': {
    detail: [
      'man is the standard way to state rules, instructions and general practice, and it appears constantly on signs, in offices and in exam speaking tasks.',
      'It always takes the third-person singular, so it pairs with kann, muss, darf, soll, ist, hat — never with the plural forms.',
      'Its object forms are einen (accusative) and einem (dative), which look like ein but are not: Das macht einen müde. Das hilft einem sehr.',
      'man is not the same as ein Mann. It has no gender and no plural, and it is never capitalised in the middle of a sentence.',
      'Alternatives that mean roughly the same thing: du in casual speech among friends, Sie in service situations, and the passive in formal writing.',
      'Combining man with modals is what makes it useful: man kann (possible), man muss (necessary), man darf (allowed), man darf nicht (forbidden), man soll (expected).',
    ],
    patterns: [
      'man + third-person singular: man kann, man muss, man darf',
      'Objects: einen (acc.), einem (dat.)',
      'man darf nicht = forbidden · man muss nicht = not necessary',
    ],
    tips: [
      'For any question about rules — Was muss man machen? — answering with man is both natural and safe.',
      'man darf nicht is the polite way to state a prohibition without pointing at anybody.',
    ],
    mistakes: [
      {
        mistake: 'Man müssen einen Termin machen.',
        whyWrong: 'man always takes the third-person singular form.',
        correctForm: 'Man muss einen Termin machen.',
      },
      {
        mistake: 'Man muss hier nicht rauchen. (meaning: smoking is forbidden)',
        whyWrong: 'man muss nicht only removes the obligation. A prohibition is man darf nicht.',
        correctForm: 'Man darf hier nicht rauchen.',
      },
    ],
    examples: [
      { german: 'Kann man hier mit Karte bezahlen?', english: 'Can you pay by card here?', breakdown: 'A general question about what is possible.' },
      { german: 'Man muss vorher einen Termin vereinbaren.', english: 'You have to make an appointment beforehand.', breakdown: 'A rule, stated impersonally.' },
      { german: 'Im Wartezimmer darf man nicht telefonieren.', english: 'You are not allowed to make calls in the waiting room.', breakdown: 'man darf nicht for a prohibition.' },
      { german: 'Diese Arbeit macht einen ziemlich müde.', english: 'This work makes you quite tired.', breakdown: 'The accusative of man is einen.' },
    ],
    comparisons: [
      {
        concept: 'man and du',
        explanation: 'Man muss einen Termin machen is a rule for everyone; Du musst einen Termin machen tells one person what to do. In a written notice or an exam answer, man is almost always the right choice.',
      },
    ],
    summary: [
      'man takes the third-person singular, always.',
      'man darf nicht forbids; man muss nicht merely releases from duty.',
    ],
    checks: [
      { question: 'man kann or man können?', answer: 'man kann', explanation: 'Third-person singular, always.' },
      { question: 'What is the accusative form of man?', answer: 'einen', explanation: 'Das macht einen müde.' },
    ],
    choices: [
      {
        question: 'Which sentence states a prohibition?',
        options: ['Man muss hier nicht parken.', 'Man darf hier nicht parken.', 'Man kann hier nicht parken.'],
        correctIndex: 1,
        explanation: 'man darf nicht is the prohibition.',
      },
      {
        question: 'Complete: Man ___ die Unterlagen online hochladen. (soll)',
        options: ['soll', 'sollen', 'sollst'],
        correctIndex: 0,
        explanation: 'Third-person singular.',
      },
      {
        question: 'Which is the natural way to describe a general rule?',
        options: ['Du musst einen Termin machen.', 'Man muss einen Termin machen.', 'Wir müssen einen Termin machen.'],
        correctIndex: 1,
        explanation: 'man states a rule that applies to everyone.',
      },
      {
        question: 'Complete: Diese Arbeit macht ___ müde.',
        options: ['man', 'einen', 'einem'],
        correctIndex: 1,
        explanation: 'The accusative of man is einen.',
      },
      {
        question: 'What does "Man muss nicht warten" mean?',
        options: ['Waiting is forbidden', 'You do not have to wait', 'You cannot wait'],
        correctIndex: 1,
        explanation: 'nicht müssen removes the obligation.',
      },
      // ── Saying the same thing without a modal verb ─────────────────────────
      { question: 'Es ist möglich = ?', options: ['man muss', 'man kann', 'man darf'], correctIndex: 1,
        explanation: 'Possibility is können. Es ist möglich, hier zu parken = Man kann hier parken.' },
      { question: 'Es ist notwendig = ?', options: ['man muss', 'man kann', 'man darf nicht'], correctIndex: 0,
        explanation: 'Necessity is müssen.' },
      { question: 'Es ist erlaubt = ?', options: ['man muss', 'man darf', 'man soll'], correctIndex: 1,
        explanation: 'Permission is dürfen.' },
      { question: 'Es ist verboten = ?', options: ['man muss nicht', 'man darf nicht', 'man kann nicht'], correctIndex: 1,
        explanation: 'A prohibition is nicht dürfen — never nicht müssen, which only removes an obligation.' },
      { question: 'Which phrase replaces können in the sense of ability?', options: ['in der Lage sein', 'verpflichtet sein', 'die Erlaubnis haben'], correctIndex: 0,
        explanation: 'in der Lage sein and die Fähigkeit haben both mean being able to.' },
      { question: 'Which phrase replaces müssen?', options: ['die Gelegenheit haben', 'verpflichtet sein', 'Lust haben'], correctIndex: 1,
        explanation: 'verpflichtet sein and es ist erforderlich both express necessity.' },
      { question: 'Which phrase replaces wollen?', options: ['die Absicht haben', 'das Recht haben', 'es ist gestattet'], correctIndex: 0,
        explanation: 'die Absicht haben, beabsichtigen and vorhaben all express intention.' },
      { question: 'Which phrase replaces dürfen?', options: ['das Recht haben', 'die Aufgabe haben', 'in der Lage sein'], correctIndex: 0,
        explanation: 'das Recht haben and die Erlaubnis haben both mean being permitted.' },
      { question: 'Which phrase replaces sollen?', options: ['Lust haben', 'den Auftrag haben', 'die Möglichkeit haben'], correctIndex: 1,
        explanation: 'sollen is an outside demand: den Auftrag haben, or man erwartet von jemandem, dass …' },
      { question: 'Rewrite with a modal: Jeder hat das Recht, seinen Beruf zu wählen.', options: ['Jeder muss seinen Beruf wählen.', 'Jeder darf seinen Beruf wählen.', 'Jeder soll seinen Beruf wählen.'], correctIndex: 1,
        explanation: 'das Recht haben is a permission, so dürfen.' },
      { question: 'Rewrite with a modal: Es ist nicht erforderlich, darüber zu diskutieren.', options: ['Man muss nicht darüber diskutieren.', 'Man darf nicht darüber diskutieren.', 'Man kann nicht darüber diskutieren.'], correctIndex: 0,
        explanation: 'nicht erforderlich removes a necessity, so nicht müssen.' },
      { question: 'Rewrite without a modal: Man darf hier keine Handys benutzen.', options: ['Es ist möglich, Handys zu benutzen.', 'Es ist verboten, Handys zu benutzen.', 'Es ist notwendig, Handys zu benutzen.'], correctIndex: 1,
        explanation: 'nicht dürfen is a prohibition: es ist verboten.' },
      { question: 'Why do these alternatives nearly always need zu?', options: ['Because es is the subject', 'Because they are adjectives or nouns, not modal verbs', 'Because they are formal'], correctIndex: 1,
        explanation: 'Only modal verbs take a bare infinitive. es ist möglich and die Möglichkeit haben are not modals.' },
      { question: 'Which sentence is right?', options: ['Es ist möglich, hier parken.', 'Es ist möglich, hier zu parken.', 'Es ist möglich, hier zu parkt.'], correctIndex: 1,
        explanation: 'The alternative construction needs a zu-infinitive.' },
    ],
    blanks: [
      { sentence: 'Man ___ hier nicht rauchen. (it is forbidden)', answer: 'darf', explanation: 'man darf nicht for a prohibition.' },
      { sentence: '___ kann den Antrag auch per Post schicken.', answer: 'Man', explanation: 'A general statement.' },
      { sentence: 'Man ___ vorher einen Termin machen. (necessary)', answer: 'muss', explanation: 'Third-person singular of müssen.' },
      { sentence: 'Das hilft ___ wirklich sehr. (dative of man)', answer: 'einem', explanation: 'helfen takes dative, and the dative of man is einem.' },
      { sentence: 'Es ist möglich, hier zu parken. = Man ___ hier parken.', answer: 'kann', explanation: 'es ist möglich = man kann.' },
      { sentence: 'Es ist notwendig, früh zu kommen. = Man ___ früh kommen.', answer: 'muss', explanation: 'es ist notwendig = man muss.' },
      { sentence: 'Es ist erlaubt, hier zu fotografieren. = Man ___ hier fotografieren.', answer: 'darf', explanation: 'es ist erlaubt = man darf.' },
      { sentence: 'Es ist verboten zu rauchen. = Man ___ nicht rauchen.', answer: 'darf', explanation: 'es ist verboten = man darf nicht.' },
      { sentence: 'Man muss sich zuerst aufwärmen. = Es ist ___, sich zuerst aufzuwärmen.', answer: 'notwendig', explanation: 'müssen becomes es ist notwendig or erforderlich.' },
      { sentence: 'Man darf alle Geräte ausprobieren. = Es ist ___, alle Geräte auszuprobieren.', answer: 'erlaubt', explanation: 'dürfen becomes es ist erlaubt or gestattet.' },
      { sentence: 'Man kann Hilfe bekommen. = Es ist ___, Hilfe zu bekommen.', answer: 'möglich', explanation: 'können becomes es ist möglich.' },
      { sentence: 'Jeder hat das ___, seinen Wunschberuf zu erlernen. (dürfen)', answer: 'Recht', explanation: 'das Recht haben replaces dürfen.' },
      { sentence: 'Sie ist ___ der Lage, das allein zu machen. (können)', answer: 'in', explanation: 'in der Lage sein replaces können in the sense of ability.' },
      { sentence: 'Ich habe die ___, im Herbst anzufangen. (können)', answer: 'Möglichkeit', explanation: 'die Möglichkeit haben replaces können.' },
      { sentence: 'Viele haben ___, ein Instrument zu lernen. (wollen)', answer: 'vor', explanation: 'vorhaben replaces wollen: Sie haben vor, …' },
      { sentence: 'Alle sind ___, an der Weiterbildung teilzunehmen. (müssen)', answer: 'verpflichtet', explanation: 'verpflichtet sein replaces müssen.' },
      { sentence: 'Ich habe den ___, gut Geige zu spielen. (möchten)', answer: 'Wunsch', explanation: 'den Wunsch haben replaces möchten.' },
      { sentence: 'Von Profis ___ man, dass sie hart trainieren. (sollen)', answer: 'erwartet', explanation: 'erwarten replaces sollen — a demand from outside.' },
      { sentence: 'Es ist nicht ___, ständig darüber zu diskutieren. (nicht müssen)', answer: 'erforderlich', explanation: 'nicht erforderlich removes the necessity.' },
    ],
    builds: [
      { prompt: 'Ask: Can you pay by card here?', correctAnswer: 'Kann man hier mit Karte bezahlen?', explanation: 'Yes/no question with man.' },
      { prompt: 'Say: You are not allowed to smoke here.', correctAnswer: 'Man darf hier nicht rauchen.', explanation: 'man darf nicht for a prohibition, infinitive last.' },
      { prompt: 'Rewrite with a modal: Es ist möglich, hier zu parken.', correctAnswer: 'Man kann hier parken.', explanation: 'es ist möglich = man kann, and the zu disappears.' },
      { prompt: 'Rewrite with a modal: Es ist verboten, Handys zu benutzen.', correctAnswer: 'Man darf keine Handys benutzen.', explanation: 'A prohibition is nicht dürfen.' },
      { prompt: 'Rewrite without a modal: Man muss sich zuerst aufwärmen.', correctAnswer: 'Es ist notwendig, sich zuerst aufzuwärmen.', explanation: 'müssen becomes es ist notwendig plus a zu-infinitive.' },
      { prompt: 'Rewrite without a modal: Man darf alle Geräte ausprobieren.', correctAnswer: 'Es ist erlaubt, alle Geräte auszuprobieren.', explanation: 'dürfen becomes es ist erlaubt.' },
      { prompt: 'Say with a noun instead of a modal: Jeder darf seinen Beruf wählen.', correctAnswer: 'Jeder hat das Recht, seinen Beruf zu wählen.', explanation: 'das Recht haben replaces dürfen.' },
      { prompt: 'Say with a noun instead of a modal: Ich will eine Prüfung machen.', correctAnswer: 'Ich habe vor, eine Prüfung zu machen.', explanation: 'vorhaben replaces wollen.' },
      { prompt: 'Say without a modal: Man kann hier Sport treiben.', correctAnswer: 'Hier ist es möglich, Sport zu treiben.', explanation: 'können becomes es ist möglich.' },
    ],
    cards: [
      { front: 'What verb form does man take?', back: 'Third-person singular, always: man kann, man muss, man darf.' },
      { front: 'man in the accusative and dative', back: 'einen and einem — not man.' },
    ],
  },

  'a2-zu-hause-nach-hause': {
    detail: [
      'Both are fixed expressions with no article at all, and the -e on Hause is a leftover old dative form that survives only here.',
      'zu Hause is where you are; nach Hause is where you are going. The rest of the German preposition system works the same way, so this pair is a good anchor for it.',
      'The verb usually gives it away: sein, bleiben, arbeiten go with zu Hause; gehen, fahren, kommen go with nach Hause.',
      'von zu Hause means "from home" and is the phrase for remote work: Ich arbeite von zu Hause.',
      'zuhause and nachhause written as one word are accepted in modern spelling, but the two-word forms are the safe choice in an exam.',
      'In Austria and Switzerland you will hear zu Hause used where Germans might say daheim — both are correct.',
    ],
    patterns: [
      'zu Hause = at home (sein, bleiben, arbeiten)',
      'nach Hause = home, as a destination (gehen, fahren, kommen)',
      'von zu Hause = from home',
    ],
    tips: [
      'Ask wo or wohin, exactly as with any other preposition. wo → zu Hause, wohin → nach Hause.',
      'Neither phrase ever takes an article. Not das Hause, not dem Haus.',
    ],
    mistakes: [
      {
        mistake: 'Ich gehe zu Hause.',
        whyWrong: 'gehen is movement, so the destination form is nach Hause.',
        correctForm: 'Ich gehe nach Hause.',
      },
      {
        mistake: 'Ich bin nach Hause und arbeite.',
        whyWrong: 'sein describes a position, which needs zu Hause.',
        correctForm: 'Ich bin zu Hause und arbeite.',
      },
    ],
    examples: [
      { german: 'Nach dem Kurs gehe ich sofort nach Hause.', english: 'After the course I am going straight home.', breakdown: 'Movement → nach Hause.' },
      { german: 'Am Freitag arbeite ich von zu Hause.', english: 'On Friday I work from home.', breakdown: 'von zu Hause for remote work.' },
      { german: 'Wann kommst du heute nach Hause?', english: 'When are you coming home today?', breakdown: 'kommen is movement → nach Hause.' },
      { german: 'Zu Hause koche ich viel lieber.', english: 'I much prefer cooking at home.', breakdown: 'Position → zu Hause, fronted for emphasis.' },
    ],
    comparisons: [
      {
        concept: 'zu Hause and nach Hause vs im Büro and ins Büro',
        explanation: 'It is the same position/movement split as everywhere else, just with a fossilised phrase instead of an article. Once you see zu/nach Hause as im/ins Büro in disguise, it stops being a special case.',
      },
    ],
    summary: [
      'zu Hause = position · nach Hause = destination.',
      'No article, ever.',
    ],
    checks: [
      { question: 'Which article does Hause take in these phrases?', answer: 'None — both are fixed and article-free', explanation: 'The -e is a fossilised old dative ending.' },
      { question: 'How do you say "I work from home"?', answer: 'Ich arbeite von zu Hause', explanation: 'von plus the position phrase.' },
    ],
    choices: [
      {
        question: 'Which sentence describes a position?',
        options: ['Ich fahre nach Hause.', 'Ich bin zu Hause.', 'Ich komme nach Hause.'],
        correctIndex: 1,
        explanation: 'sein describes where you are.',
      },
      {
        question: 'Complete: Nach der Arbeit fahre ich ___ Hause.',
        options: ['zu', 'nach', 'in'],
        correctIndex: 1,
        explanation: 'fahren is movement → nach Hause.',
      },
      {
        question: 'Complete: Ich bleibe heute ___ Hause.',
        options: ['zu', 'nach', 'im'],
        correctIndex: 0,
        explanation: 'bleiben describes a position.',
      },
      {
        question: 'Which is correct for remote work?',
        options: ['Ich arbeite von nach Hause.', 'Ich arbeite von zu Hause.', 'Ich arbeite zu nach Hause.'],
        correctIndex: 1,
        explanation: 'von zu Hause is the fixed phrase.',
      },
      {
        question: 'Which article does "Hause" take in these phrases?',
        options: ['das', 'dem', 'None at all'],
        correctIndex: 2,
        explanation: 'Both phrases are fixed and article-free.',
      },
    ],
    blanks: [
      { sentence: 'Wir fahren nach dem Kurs ___ Hause.', answer: 'nach', explanation: 'fahren is movement → nach Hause.' },
      { sentence: 'Ich bin heute den ganzen Tag ___ Hause.', answer: 'zu', explanation: 'Position → zu Hause.' },
      { sentence: 'Sie arbeitet morgen von ___ Hause.', answer: 'zu', explanation: 'von zu Hause for working from home.' },
      { sentence: 'Wann kommst du ___ Hause?', answer: 'nach', explanation: 'kommen is movement.' },
    ],
    builds: [
      { prompt: 'Say: After the course I am going home.', correctAnswer: 'Nach dem Kurs gehe ich nach Hause.', explanation: 'Movement → nach Hause; time phrase fronted so the verb comes second.' },
      { prompt: 'Say: I am working from home tomorrow.', correctAnswer: 'Morgen arbeite ich von zu Hause.', explanation: 'von zu Hause, verb second after the fronted time word.' },
    ],
    cards: [
      { front: 'zu Hause or nach Hause?', back: 'zu Hause = where you are · nach Hause = where you are going.' },
      { front: 'Which verbs go with which?', back: 'sein/bleiben/arbeiten + zu Hause · gehen/fahren/kommen + nach Hause.' },
    ],
  },

  'a2-lassen-basic': {
    detail: [
      'lassen has three everyday jobs: to have something done by somebody else, to allow, and to leave something somewhere or in some state.',
      'The "have it done" meaning is the one English has no single word for. Ich lasse mein Fahrrad reparieren does not mean you repair it — it means you take it to be repaired.',
      'It conjugates irregularly in the singular: ich lasse, du lässt, er lässt. The Präteritum is ließ.',
      'With a second verb the Perfekt uses a double infinitive, exactly like the modals: Ich habe mein Auto waschen lassen — not gelassen.',
      'gelassen is the participle only when lassen stands alone: Ich habe den Schlüssel zu Hause gelassen.',
      'The imperative is very common in speech: Lass uns gehen. Lassen Sie mich kurz erklären.',
    ],
    patterns: [
      'lassen + object + infinitive (end) — Ich lasse das Auto reparieren',
      'Perfekt with a second verb: habe … infinitive + lassen',
      'Alone: Ich habe den Schlüssel gelassen',
    ],
    tips: [
      'If somebody else does the work, it is lassen. If you do it yourself, use the plain verb: Ich repariere mein Fahrrad.',
      'Lass uns … is the natural German for "let\'s …".',
    ],
    mistakes: [
      {
        mistake: 'Ich habe mein Auto gewaschen lassen.',
        whyWrong: 'With a second verb both verbs stay as infinitives — there is no participle.',
        correctForm: 'Ich habe mein Auto waschen lassen.',
      },
      {
        mistake: 'Du lasst die Tür bitte offen.',
        whyWrong: 'The du-form is irregular: lässt.',
        correctForm: 'Lass die Tür bitte offen.',
      },
    ],
    examples: [
      { german: 'Ich lasse mir die Haare schneiden.', english: 'I am getting my hair cut.', breakdown: 'Somebody else does it; mir is the dative reflexive.' },
      { german: 'Meine Chefin lässt mich heute früher gehen.', english: 'My boss is letting me leave early today.', breakdown: 'The "allow" meaning; mich is accusative.' },
      { german: 'Ich habe meinen Schlüssel im Büro gelassen.', english: 'I left my key at the office.', breakdown: 'lassen alone → the participle gelassen.' },
      { german: 'Lass uns nach dem Kurs einen Kaffee trinken.', english: 'Let\'s have a coffee after the course.', breakdown: 'Lass uns … for a suggestion.' },
    ],
    comparisons: [
      {
        concept: 'lassen and the modals',
        explanation: 'lassen behaves exactly like a modal when a second verb follows: infinitive at the end, and a double infinitive in the Perfekt. Ich habe warten müssen and Ich habe waschen lassen have the same shape.',
      },
    ],
    summary: [
      'lassen = have it done, allow, or leave.',
      'With a second verb the Perfekt takes a double infinitive.',
    ],
    checks: [
      { question: 'Which participle does lassen take when it stands alone?', answer: 'gelassen', explanation: 'Ich habe den Schlüssel zu Hause gelassen.' },
      { question: 'What is the du-form of lassen?', answer: 'du lässt', explanation: 'Irregular, with an umlaut.' },
    ],
    choices: [
      {
        question: 'Which sentence means "I am having my hair cut"?',
        options: ['Ich schneide meine Haare.', 'Ich lasse mir die Haare schneiden.', 'Ich habe die Haare geschnitten.'],
        correctIndex: 1,
        explanation: 'lassen means somebody else does it.',
      },
      {
        question: 'Complete the Perfekt: Ich habe mein Auto waschen ___.',
        options: ['gelassen', 'lassen', 'gelasst'],
        correctIndex: 1,
        explanation: 'With a second verb, a double infinitive.',
      },
      {
        question: 'Complete: Meine Chefin ___ mich früher gehen.',
        options: ['lasst', 'lässt', 'lassen'],
        correctIndex: 1,
        explanation: 'The er/sie form is lässt.',
      },
      {
        question: 'Which sentence uses lassen as "leave"?',
        options: ['Ich lasse den Schlüssel nachmachen.', 'Ich habe den Schlüssel zu Hause gelassen.', 'Ich lasse mich beraten.'],
        correctIndex: 1,
        explanation: 'lassen alone, with the participle gelassen.',
      },
      {
        question: 'How do you say "let\'s go"?',
        options: ['Lassen wir gehen.', 'Lass uns gehen.', 'Wir lassen gehen.'],
        correctIndex: 1,
        explanation: 'Lass uns … is the standard suggestion form.',
      },
    ],
    blanks: [
      { sentence: 'Ich ___ mein Fahrrad reparieren. (ich-form)', answer: 'lasse', explanation: 'Regular in the ich-form.' },
      { sentence: 'Er ___ die Tür immer offen. (er-form)', answer: 'lässt', explanation: 'Irregular with an umlaut.' },
      { sentence: 'Wir haben den Schlüssel nachmachen ___. (Perfekt)', answer: 'lassen', explanation: 'Double infinitive with a second verb.' },
      { sentence: 'Ich habe meinen Ausweis zu Hause ___. (Perfekt, alone)', answer: 'gelassen', explanation: 'Standing alone, lassen takes the participle gelassen.' },
    ],
    builds: [
      { prompt: 'Say: I am getting my bike repaired.', correctAnswer: 'Ich lasse mein Fahrrad reparieren.', explanation: 'lassen + object + infinitive at the end.' },
      { prompt: 'Say: I had my car washed.', correctAnswer: 'Ich habe mein Auto waschen lassen.', explanation: 'Perfekt with a double infinitive.' },
    ],
    cards: [
      { front: 'The three meanings of lassen', back: 'Have something done · allow · leave.' },
      { front: 'lassen in the Perfekt', back: 'With a second verb: waschen lassen. Alone: gelassen.' },
    ],
  },

  'a2-brauchen': {
    detail: [
      'brauchen with a noun means "to need" and takes the accusative: Ich brauche einen Termin, Wir brauchen Hilfe.',
      'With a verb it only works in the negative, and careful standard German adds zu: Du brauchst nicht zu warten.',
      'In everyday speech the zu is very often dropped — Du brauchst nicht warten — but an exam will expect it, so it is worth writing in.',
      'nicht brauchen zu and nicht müssen mean the same thing: Du brauchst nicht zu kommen = Du musst nicht kommen. The second is simpler and always safe.',
      'nur brauchen zu means "only have to": Du brauchst nur anzurufen — you only need to call.',
      'A positive brauchen plus infinitive is not standard. Ich brauche zu arbeiten is wrong; the sentence needs müssen.',
    ],
    patterns: [
      'brauchen + accusative noun — Ich brauche einen Termin',
      'nicht brauchen zu + infinitive — Du brauchst nicht zu warten',
      'nur brauchen zu — Du brauchst nur anzurufen',
    ],
    tips: [
      'If the sentence is positive and has a verb, use müssen, not brauchen.',
      'When in doubt, swap nicht brauchen zu for nicht müssen — the meaning is identical and the grammar is simpler.',
    ],
    mistakes: [
      {
        mistake: 'Ich brauche zu arbeiten.',
        whyWrong: 'brauchen with an infinitive only works in the negative; a positive obligation needs müssen.',
        correctForm: 'Ich muss arbeiten.',
      },
      {
        mistake: 'Ich brauche einem Termin.',
        whyWrong: 'brauchen takes the accusative.',
        correctForm: 'Ich brauche einen Termin.',
      },
    ],
    examples: [
      { german: 'Ich brauche noch einen Nachweis für die Behörde.', english: 'I still need a certificate for the authorities.', breakdown: 'Accusative object.' },
      { german: 'Du brauchst nicht zu warten, es dauert lange.', english: 'You do not need to wait, it will take a while.', breakdown: 'nicht brauchen zu, the careful standard form.' },
      { german: 'Sie brauchen nur das Formular auszufüllen.', english: 'You only need to fill in the form.', breakdown: 'nur brauchen zu, and the zu goes inside the separable verb.' },
      { german: 'Brauchst du Hilfe mit dem Antrag?', english: 'Do you need help with the application?', breakdown: 'A positive question with a noun object is perfectly normal.' },
    ],
    comparisons: [
      {
        concept: 'nicht brauchen zu and nicht müssen',
        explanation: 'Two ways to say the same thing. Du brauchst nicht zu kommen is slightly more formal; Du musst nicht kommen is what most people say. Neither is a prohibition — that would be Du darfst nicht kommen.',
      },
    ],
    summary: [
      'brauchen + noun in the accusative; brauchen + zu + infinitive only in the negative.',
      'A positive obligation always needs müssen.',
    ],
    checks: [
      { question: 'What case does brauchen take?', answer: 'Accusative', explanation: 'Ich brauche einen Termin.' },
      { question: 'Is "Ich brauche zu arbeiten" correct?', answer: 'No', explanation: 'Positive obligation needs müssen: Ich muss arbeiten.' },
    ],
    choices: [
      {
        question: 'Which form does careful written German prefer?',
        options: ['Du brauchst nicht kommen.', 'Du brauchst nicht zu kommen.', 'Du brauchst nicht kommst.'],
        correctIndex: 1,
        explanation: 'The zu is kept in writing, though speech often drops it.',
      },
      {
        question: 'Complete: Ich brauche ___ Pass für die Anmeldung. (der Pass)',
        options: ['ein', 'einen', 'einem'],
        correctIndex: 1,
        explanation: 'Masculine accusative → einen.',
      },
      {
        question: 'Which means the same as "Du musst nicht kommen"?',
        options: ['Du darfst nicht kommen.', 'Du brauchst nicht zu kommen.', 'Du kannst nicht kommen.'],
        correctIndex: 1,
        explanation: 'Both remove the obligation; darfst nicht would forbid.',
      },
      {
        question: 'Complete: Sie brauchen nur das Formular ___.',
        options: ['ausfüllen', 'auszufüllen', 'zu ausfüllen'],
        correctIndex: 1,
        explanation: 'With a separable verb the zu goes inside: auszufüllen.',
      },
      {
        question: 'Which sentence is wrong?',
        options: ['Ich brauche Hilfe.', 'Ich brauche zu arbeiten.', 'Ich brauche nicht zu arbeiten.'],
        correctIndex: 1,
        explanation: 'brauchen plus infinitive works only in the negative.',
      },
    ],
    blanks: [
      { sentence: 'Ich brauche ___ neuen Termin. (der Termin)', answer: 'einen', explanation: 'Accusative masculine.' },
      { sentence: 'Du brauchst nicht ___ warten.', answer: 'zu', explanation: 'Careful standard German keeps the zu.' },
      { sentence: 'Sie brauchen nur kurz ___. (anrufen)', answer: 'anzurufen', explanation: 'zu goes inside a separable verb.' },
      { sentence: 'Wir brauchen ___ neues Passwort. (das Passwort)', answer: 'ein', explanation: 'Neuter accusative is unchanged: ein.' },
    ],
    builds: [
      { prompt: 'Say: I need an appointment.', correctAnswer: 'Ich brauche einen Termin.', explanation: 'Accusative object.' },
      { prompt: 'Say: You do not need to wait.', correctAnswer: 'Du brauchst nicht zu warten.', explanation: 'nicht brauchen zu plus infinitive.' },
    ],
    cards: [
      { front: 'When does brauchen take zu + infinitive?', back: 'Only in the negative or with nur: Du brauchst nicht zu warten.' },
      { front: 'Positive obligation', back: 'Not brauchen — use müssen: Ich muss arbeiten.' },
    ],
  },

  'a2-gern-lieber-am-liebsten': {
    detail: [
      'These three modify the verb, not a noun, and they never take an ending. Ich koche gern, Ich koche lieber, Am liebsten koche ich.',
      'gern goes after the verb and its object in a simple sentence: Ich trinke Kaffee gern. With a short object both orders are heard, and Ich trinke gern Kaffee is the more usual.',
      'The comparison word is als, exactly as with adjectives: Ich trinke lieber Tee als Kaffee.',
      'am liebsten is a superlative and very often starts the sentence, which then triggers inversion: Am liebsten arbeite ich von zu Hause.',
      'gern haben means "to like" a person or thing: Ich habe meine Kollegen gern. That is different from gern plus another verb.',
      'nicht gern is the natural negative: Ich stehe nicht gern früh auf.',
    ],
    patterns: [
      'gern – lieber – am liebsten (never take endings)',
      'Comparison with als: lieber Tee als Kaffee',
      'Am liebsten + verb + subject (inversion)',
    ],
    tips: [
      'Any speaking task about hobbies, food or routines wants these three. Preparing one sentence with each is time well spent.',
      'They describe how you do something, so they attach to the verb — not to the noun.',
    ],
    mistakes: [
      {
        mistake: 'Ich mag lieber Tee als Kaffee.',
        whyWrong: 'lieber already carries the preference; with a drink the natural verb is trinken.',
        correctForm: 'Ich trinke lieber Tee als Kaffee.',
      },
      {
        mistake: 'Am liebsten ich arbeite von zu Hause.',
        whyWrong: 'Am liebsten fills position 1, so the verb has to come next.',
        correctForm: 'Am liebsten arbeite ich von zu Hause.',
      },
    ],
    examples: [
      { german: 'Ich lerne gern morgens.', english: 'I like studying in the morning.', breakdown: 'gern after the verb.' },
      { german: 'Sie fährt lieber mit dem Fahrrad als mit dem Auto.', english: 'She prefers cycling to driving.', breakdown: 'lieber plus als for the comparison.' },
      { german: 'Am liebsten koche ich am Wochenende.', english: 'I like cooking at the weekend best.', breakdown: 'Superlative in position 1 → inversion.' },
      { german: 'Ich stehe nicht gern früh auf.', english: 'I do not like getting up early.', breakdown: 'nicht gern for the negative.' },
    ],
    comparisons: [
      {
        concept: 'gern and mögen',
        explanation: 'mögen takes a noun (Ich mag Kaffee); gern goes with a verb (Ich trinke gern Kaffee). Both are correct here, but only gern works when there is an activity: Ich schwimme gern, never Ich mag schwimmen at A2.',
      },
    ],
    summary: [
      'gern, lieber and am liebsten never take endings.',
      'Am liebsten in position 1 puts the verb next.',
    ],
    checks: [
      { question: 'Do gern, lieber and am liebsten ever take endings?', answer: 'No', explanation: 'They modify the verb, not a noun.' },
      { question: 'How do you say you do not like doing something?', answer: 'nicht gern', explanation: 'Ich stehe nicht gern früh auf.' },
    ],
    choices: [
      {
        question: 'Complete: Ich trinke ___ Tee als Kaffee.',
        options: ['gern', 'lieber', 'am liebsten'],
        correctIndex: 1,
        explanation: 'A preference between two things → lieber.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Am liebsten ich koche zu Hause.', 'Am liebsten koche ich zu Hause.', 'Ich am liebsten koche zu Hause.'],
        correctIndex: 1,
        explanation: 'Am liebsten is position 1, so the verb follows.',
      },
      {
        question: 'Which word compares two options?',
        options: ['wie', 'als', 'so'],
        correctIndex: 1,
        explanation: 'lieber Tee als Kaffee.',
      },
      {
        question: 'How do you say "I do not like cooking"?',
        options: ['Ich koche nicht gern.', 'Ich koche gern nicht.', 'Ich nicht koche gern.'],
        correctIndex: 0,
        explanation: 'nicht goes in front of gern.',
      },
      {
        question: 'Which sentence uses gern with a noun correctly?',
        options: ['Ich gern Kaffee.', 'Ich habe meine Kollegen gern.', 'Ich bin gern Kaffee.'],
        correctIndex: 1,
        explanation: 'gern haben means "to like" a person or thing.',
      },
    ],
    blanks: [
      { sentence: 'Ich gehe ___ spazieren. (like doing)', answer: 'gern', explanation: 'gern after the verb.' },
      { sentence: 'Sie fährt ___ mit dem Fahrrad. (prefer)', answer: 'lieber', explanation: 'Comparative of gern.' },
      { sentence: 'Am ___ arbeite ich von zu Hause. (most of all)', answer: 'liebsten', explanation: 'Superlative form.' },
      { sentence: 'Ich stehe ___ gern früh auf. (negative)', answer: 'nicht', explanation: 'nicht goes in front of gern.' },
    ],
    builds: [
      { prompt: 'Say: I prefer drinking tea than coffee.', correctAnswer: 'Ich trinke lieber Tee als Kaffee.', explanation: 'lieber plus als.' },
      { prompt: 'Say: I like working from home best.', correctAnswer: 'Am liebsten arbeite ich von zu Hause.', explanation: 'Superlative fronted → verb second.' },
    ],
    cards: [
      { front: 'The preference set', back: 'gern – lieber – am liebsten. No endings, ever.' },
      { front: 'gern or mögen?', back: 'mögen + noun · gern + verb: Ich mag Kaffee / Ich trinke gern Kaffee.' },
    ],
  },

  'a2-polite-requests-invitations-excuses': {
    detail: [
      'Politeness in German is built from a small set of forms: könnten, würden, hätten, möchten, plus bitte and leider. Learning six words changes how every request sounds.',
      'könnten and würden are the softened forms of können and werden, and they are what you use with strangers, officials and colleagues you do not know well.',
      'hätten Sie … is the standard opening for asking about availability: Hätten Sie am Montag einen Termin frei?',
      'möchten is already polite and is the right verb for ordering and requesting: Ich möchte einen Termin vereinbaren. wollen sounds blunt in the same sentence.',
      'leider is the standard softener for a refusal or an excuse, and it usually comes early: Leider kann ich heute nicht kommen.',
      'A reason makes an excuse acceptable in German: Leider kann ich nicht kommen, weil ich krank bin. Refusing without one sounds abrupt.',
    ],
    patterns: [
      'Könnten Sie bitte …? · Würden Sie bitte …? · Hätten Sie …?',
      'Ich möchte … + infinitive at the end',
      'Leider kann ich … + weil-clause',
    ],
    tips: [
      'bitte can go almost anywhere, but after the subject is always safe: Könnten Sie mir bitte helfen?',
      'Pair a refusal with leider and a reason. That combination is what makes it sound polite rather than curt.',
    ],
    mistakes: [
      {
        mistake: 'Ich will einen Termin.',
        whyWrong: 'wollen states your will and sounds demanding in a service situation.',
        correctForm: 'Ich möchte einen Termin vereinbaren.',
      },
      {
        mistake: 'Geben Sie mir das Formular.',
        whyWrong: 'A bare imperative to a stranger sounds like an order.',
        correctForm: 'Könnten Sie mir bitte das Formular geben?',
      },
    ],
    examples: [
      { german: 'Könnten Sie das bitte wiederholen?', english: 'Could you repeat that please?', breakdown: 'könnten plus bitte, infinitive at the end.' },
      { german: 'Hätten Sie am Montag einen Termin frei?', english: 'Would you have an appointment free on Monday?', breakdown: 'hätten for availability.' },
      { german: 'Leider kann ich heute nicht kommen, weil ich krank bin.', english: 'Unfortunately I cannot come today because I am ill.', breakdown: 'leider plus a reason — the standard excuse shape.' },
      { german: 'Möchtest du am Samstag mitkommen?', english: 'Would you like to come along on Saturday?', breakdown: 'möchten for an invitation.' },
    ],
    comparisons: [
      {
        concept: 'Können Sie …? and Könnten Sie …?',
        explanation: 'Können Sie mir helfen? asks whether you are able to. Könnten Sie mir helfen? asks whether you would be willing. Both are understood; the second is what makes the difference at a counter or in an office.',
      },
    ],
    summary: [
      'könnten, würden, hätten, möchten, bitte, leider — six words that carry German politeness.',
      'An excuse needs leider and a reason.',
    ],
    checks: [
      { question: 'Which is more polite: Ich will or Ich möchte?', answer: 'Ich möchte', explanation: 'wollen sounds blunt in a request.' },
      { question: 'How do you ask about a free appointment politely?', answer: 'Hätten Sie einen Termin frei?', explanation: 'hätten is the standard opening.' },
    ],
    choices: [
      {
        question: 'Which request is the most polite to a stranger?',
        options: ['Helfen Sie mir!', 'Können Sie mir helfen?', 'Könnten Sie mir bitte helfen?'],
        correctIndex: 2,
        explanation: 'könnten plus bitte is the softest of the three.',
      },
      {
        question: 'Complete: ___ Sie mir bitte das Formular geben?',
        options: ['Können', 'Könnten', 'Konnten'],
        correctIndex: 1,
        explanation: 'könnten is the polite form; konnten is the past.',
      },
      {
        question: 'Which is the natural way to decline?',
        options: ['Ich komme nicht.', 'Leider kann ich nicht kommen, weil ich arbeiten muss.', 'Nein, unmöglich.'],
        correctIndex: 1,
        explanation: 'leider plus a reason.',
      },
      {
        question: 'Complete: Ich ___ einen Termin vereinbaren.',
        options: ['will', 'möchte', 'muss'],
        correctIndex: 1,
        explanation: 'möchten is the polite verb for a request.',
      },
      {
        question: 'Which asks about availability?',
        options: ['Haben Sie Zeit!', 'Hätten Sie am Montag Zeit?', 'Sie haben Zeit?'],
        correctIndex: 1,
        explanation: 'hätten softens the question.',
      },
    ],
    blanks: [
      { sentence: '___ Sie das bitte wiederholen? (could, formal)', answer: 'Könnten', explanation: 'The polite form of können; the infinitive closes the clause.' },
      { sentence: '___ kann ich heute leider nicht kommen. — starts the sentence', answer: 'Leider', explanation: 'leider is the standard softener; here it fills position 1.' },
      { sentence: 'Ich ___ einen Termin für nächste Woche. (polite)', answer: 'möchte', explanation: 'möchten for a polite request.' },
      { sentence: '___ du mich bitte zurückrufen? (would, informal)', answer: 'Würdest', explanation: 'würden is the informal polite request form.' },
    ],
    builds: [
      { prompt: 'Ask politely: Could you help me please?', correctAnswer: 'Könnten Sie mir bitte helfen?', explanation: 'könnten plus bitte, infinitive last.' },
      { prompt: 'Say: Unfortunately I cannot come today.', correctAnswer: 'Leider kann ich heute nicht kommen.', explanation: 'leider fronted, so the modal comes second.' },
    ],
    cards: [
      { front: 'The politeness toolkit', back: 'könnten, würden, hätten, möchten, bitte, leider.' },
      { front: 'How to refuse politely', back: 'leider + refusal + weil-clause with a reason.' },
    ],
  },

  'a2-um-zu': {
    detail: [
      'um … zu answers the question warum or wozu — the purpose of an action. It is the German for "in order to".',
      'The clause has no subject of its own. It borrows the subject of the main clause, which is exactly why it only works when both actions belong to the same person.',
      'zu goes directly in front of the infinitive at the very end — and inside a separable verb: um mich anzumelden, um das Formular auszufüllen.',
      'A comma always separates the two parts: Ich lerne Deutsch, um eine Arbeit zu finden.',
      'A negative purpose is built with nicht in front of the infinitive: um den Zug nicht zu verpassen.',
      'The order inside the clause is normal: um + objects and details + zu + infinitive.',
    ],
    patterns: [
      'Main clause, + um + details + zu + infinitive',
      'Separable verb: um … anzurufen, auszufüllen, mitzubringen',
      'Negative: um … nicht zu verpassen',
    ],
    tips: [
      'Check the subject before you start: if the two halves have different subjects, um … zu is impossible and you need damit.',
      'The infinitive always comes last, so decide it first and build backwards.',
    ],
    mistakes: [
      {
        mistake: 'Ich lerne Deutsch, um ich eine Arbeit finde.',
        whyWrong: 'An um…zu clause has no subject and no conjugated verb — only zu plus an infinitive.',
        correctForm: 'Ich lerne Deutsch, um eine Arbeit zu finden.',
      },
      {
        mistake: 'Wir gehen zum Amt, um uns zu anmelden.',
        whyWrong: 'With a separable verb the zu goes inside the word.',
        correctForm: 'Wir gehen zum Amt, um uns anzumelden.',
      },
    ],
    examples: [
      { german: 'Ich rufe an, um einen Termin zu vereinbaren.', english: 'I am calling to make an appointment.', breakdown: 'Same subject in both halves.' },
      { german: 'Er geht früher los, um den Zug nicht zu verpassen.', english: 'He leaves earlier so as not to miss the train.', breakdown: 'nicht directly in front of the infinitive.' },
      { german: 'Wir gehen zum Bürgeramt, um uns anzumelden.', english: 'We are going to the registration office to register.', breakdown: 'zu inside the separable verb.' },
      { german: 'Ich spare Geld, um eine größere Wohnung zu mieten.', english: 'I am saving money to rent a bigger flat.', breakdown: 'Objects and details sit between um and zu.' },
    ],
    comparisons: [
      {
        concept: 'um … zu and weil',
        explanation: 'weil gives the cause, um … zu gives the purpose. Ich lerne Deutsch, weil ich hier lebe (why it is true) vs. Ich lerne Deutsch, um hier zu arbeiten (what I am aiming at). German keeps them apart more strictly than English does.',
      },
    ],
    summary: [
      'Same subject in both halves, or um … zu is impossible.',
      'zu goes inside a separable verb: anzurufen, auszufüllen.',
    ],
    checks: [
      { question: 'Does an um…zu clause have its own subject?', answer: 'No — it borrows the main clause subject', explanation: 'That is why both halves must share one.' },
      { question: 'What must be true of the two subjects?', answer: 'They must be the same', explanation: 'Otherwise the sentence needs damit.' },
    ],
    choices: [
      {
        question: 'Which purpose clause is correct?',
        options: ['Ich lerne Deutsch, um ich Arbeit finde.', 'Ich lerne Deutsch, um Arbeit zu finden.', 'Ich lerne Deutsch, um zu Arbeit finden.'],
        correctIndex: 1,
        explanation: 'No subject, zu directly before the infinitive at the end.',
      },
      {
        question: 'Complete: Wir gehen zum Amt, um uns ___.',
        options: ['zu anmelden', 'anzumelden', 'anmelden zu'],
        correctIndex: 1,
        explanation: 'zu goes inside a separable verb.',
      },
      {
        question: 'Where does nicht go in a negative purpose clause?',
        options: ['Directly after um', 'Directly before the infinitive', 'At the very end'],
        correctIndex: 1,
        explanation: 'um den Zug nicht zu verpassen.',
      },
      {
        question: 'Which question does um … zu answer?',
        options: ['Wann?', 'Wozu?', 'Wo?'],
        correctIndex: 1,
        explanation: 'It gives the purpose.',
      },
      {
        question: 'Complete: Ich spare Geld, um eine Wohnung ___.',
        options: ['zu mieten', 'mieten zu', 'zu mieten zu'],
        correctIndex: 0,
        explanation: 'zu plus the infinitive at the very end.',
      },
    ],
    blanks: [
      { sentence: 'Ich lerne Deutsch, um eine Arbeit ___ finden.', answer: 'zu', explanation: 'zu directly before the infinitive.' },
      { sentence: 'Wir gehen zum Bürgeramt, um uns ___. (anmelden)', answer: 'anzumelden', explanation: 'zu goes inside the separable verb.' },
      { sentence: 'Er geht früher los, um den Zug ___ zu verpassen.', answer: 'nicht', explanation: 'nicht sits directly in front of the infinitive.' },
      { sentence: 'Ich rufe an, um einen Termin ___ vereinbaren.', answer: 'zu', explanation: 'The infinitive closes the clause.' },
    ],
    builds: [
      { prompt: 'Say: I am calling to make an appointment.', correctAnswer: 'Ich rufe an, um einen Termin zu vereinbaren.', explanation: 'Same subject, zu plus infinitive at the end.' },
      { prompt: 'Say: I am learning German to find a job.', correctAnswer: 'Ich lerne Deutsch, um eine Arbeit zu finden.', explanation: 'Purpose clause with no subject of its own.' },
    ],
    cards: [
      { front: 'When can you use um … zu?', back: 'Only when both halves share the same subject.' },
      { front: 'zu with a separable verb', back: 'It goes inside: anzurufen, auszufüllen, mitzubringen.' },
    ],
  },

  'a2-zu-infinitive-common': {
    detail: [
      'A zu-infinitive follows certain expressions, and the list is worth learning as a list: es ist wichtig/möglich/schwer/interessant, Zeit haben, Lust haben, versuchen, anfangen, aufhören, vergessen, vorhaben, hoffen, planen.',
      'Modal verbs never take zu, and neither do werden, sehen, hören, lassen or bleiben: Ich muss arbeiten, Ich lasse es reparieren.',
      'With a separable verb the zu is tucked inside: anzurufen, mitzubringen, aufzustehen, einzukaufen.',
      'A comma goes in front of the zu-clause whenever it has more than just zu plus the infinitive: Ich habe vergessen, den Arzt anzurufen.',
      'es ist wichtig, … zu … is the standard shape for stating an opinion or a rule, and it appears in almost every A2 writing task.',
      'The zu-clause has no subject — it belongs to the main clause, exactly like um … zu.',
    ],
    patterns: [
      'Expression + comma + … + zu + infinitive',
      'Separable: anzurufen, mitzubringen, auszufüllen',
      'No zu after modals, werden, lassen, sehen, hören, bleiben',
    ],
    tips: [
      'If the main verb is a modal, there is no zu. That single rule prevents most errors here.',
      'es ist wichtig, pünktlich zu sein is worth memorising whole — it is the frame for dozens of sentences.',
    ],
    mistakes: [
      {
        mistake: 'Ich muss zu arbeiten.',
        whyWrong: 'Modal verbs take a bare infinitive.',
        correctForm: 'Ich muss arbeiten.',
      },
      {
        mistake: 'Ich habe vergessen, den Arzt zu anrufen.',
        whyWrong: 'With a separable verb the zu goes inside the word.',
        correctForm: 'Ich habe vergessen, den Arzt anzurufen.',
      },
    ],
    examples: [
      { german: 'Es ist wichtig, pünktlich zu sein.', english: 'It is important to be on time.', breakdown: 'The standard opinion frame.' },
      { german: 'Hast du Zeit, mir kurz zu helfen?', english: 'Do you have time to help me for a moment?', breakdown: 'Zeit haben + zu-infinitive.' },
      { german: 'Ich habe vergessen, die Unterlagen mitzubringen.', english: 'I forgot to bring the documents.', breakdown: 'zu inside the separable verb.' },
      { german: 'Wir fangen an, die Wohnung zu putzen.', english: 'We are starting to clean the flat.', breakdown: 'anfangen + zu-infinitive.' },
    ],
    comparisons: [
      {
        concept: 'zu-infinitive and modal verbs',
        explanation: 'Both put an infinitive at the end of the clause, and only one of them uses zu. Ich muss den Arzt anrufen has no zu; Ich habe vergessen, den Arzt anzurufen does. The main verb decides.',
      },
    ],
    summary: [
      'Certain expressions take zu; modals never do.',
      'With a separable verb the zu goes inside.',
    ],
    checks: [
      { question: 'Name three expressions that DO take a zu-infinitive.', answer: 'es ist wichtig, Zeit haben, vergessen', explanation: 'Also versuchen, anfangen, Lust haben, vorhaben.' },
      { question: 'Where does zu go with mitbringen?', answer: 'Inside: mitzubringen', explanation: 'Between the prefix and the stem.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich versuche, jeden Tag Deutsch zu sprechen.', 'Ich versuche, jeden Tag Deutsch sprechen.', 'Ich versuche zu jeden Tag Deutsch sprechen.'],
        correctIndex: 0,
        explanation: 'versuchen takes a zu-infinitive at the end.',
      },
      {
        question: 'Complete: Ich habe vergessen, den Arzt ___.',
        options: ['zu anrufen', 'anzurufen', 'anrufen zu'],
        correctIndex: 1,
        explanation: 'zu goes inside a separable verb.',
      },
      {
        question: 'Which verb does NOT take zu?',
        options: ['versuchen', 'müssen', 'anfangen'],
        correctIndex: 1,
        explanation: 'Modals always take a bare infinitive.',
      },
      {
        question: 'Complete: Es ist wichtig, die Unterlagen ___. (mitbringen)',
        options: ['mitzubringen', 'zu mitbringen', 'mitbringen'],
        correctIndex: 0,
        explanation: 'Separable verb with zu inside.',
      },
      {
        question: 'Complete: Hast du Lust, ins Kino ___?',
        options: ['gehen', 'zu gehen', 'zu geht'],
        correctIndex: 1,
        explanation: 'Lust haben takes a zu-infinitive.',
      },
      // ── The three triggers that take zu ────────────────────────────────────
      { question: 'Complete: Es ist wichtig, pünktlich ___.', options: ['sein', 'zu sein', 'ist'], correctIndex: 1,
        explanation: 'es ist + adjective is the first of the three zu-triggers.' },
      { question: 'Complete: Ich finde es gut, etwas Neues ___.', options: ['lernen', 'zu lernen', 'gelernt'], correctIndex: 1,
        explanation: 'ich finde es + adjective behaves exactly like es ist + adjective.' },
      { question: 'Complete: Sie hat die Fähigkeit, sehr schnell ___.', options: ['lesen', 'zu lesen', 'liest'], correctIndex: 1,
        explanation: 'A noun with haben — die Fähigkeit haben — is the second trigger.' },
      { question: 'Complete: Es macht ihr Spaß, mit dem Motorrad ___.', options: ['fahren', 'zu fahren', 'fährt'], correctIndex: 1,
        explanation: 'Spaß machen belongs to the noun group and takes zu.' },
      { question: 'Complete: Sie hat vor, einen Laden ___.', options: ['aufmachen', 'aufzumachen', 'zu aufmachen'], correctIndex: 1,
        explanation: 'vorhaben takes zu, and in a separable verb the zu goes inside: aufzumachen.' },
      { question: 'Where does zu go with a separable verb?', options: ['Before the whole verb', 'Between prefix and stem', 'After the verb'], correctIndex: 1,
        explanation: 'anzurufen, aufzumachen, einzukaufen — never zu anrufen.' },
      { question: 'Which verb takes a zu-infinitive?', options: ['müssen', 'versuchen', 'lassen'], correctIndex: 1,
        explanation: 'versuchen belongs to the third group. Modals and lassen never take zu.' },
      { question: 'Which of these takes a bare infinitive?', options: ['aufhören', 'planen', 'werden'], correctIndex: 2,
        explanation: 'werden as a future auxiliary takes a bare infinitive.' },
      // ── The verbs that take a bare infinitive ─────────────────────────────
      { question: 'Complete: Ich kann an dem Kurs ___.', options: ['teilnehmen', 'zu teilnehmen', 'teilzunehmen'], correctIndex: 0,
        explanation: 'After a modal the infinitive is bare.' },
      { question: 'Complete: Wird deine Firma dir ___?', options: ['helfen', 'zu helfen', 'geholfen'], correctIndex: 0,
        explanation: 'werden for the future takes a bare infinitive.' },
      { question: 'Complete: Ich lasse mir ein paar Vorschläge ___.', options: ['machen', 'zu machen', 'gemacht'], correctIndex: 0,
        explanation: 'lassen takes a bare infinitive.' },
      { question: 'Complete: Wir gehen heute Abend ___.', options: ['tanzen', 'zu tanzen', 'getanzt'], correctIndex: 0,
        explanation: 'gehen plus a second verb takes a bare infinitive: gehen tanzen.' },
      { question: 'Complete: Ich höre meine Kollegin oft Chinesisch ___.', options: ['sprechen', 'zu sprechen', 'gesprochen'], correctIndex: 0,
        explanation: 'Verbs of perception — hören, sehen — take a bare infinitive.' },
      { question: 'Which verb allows both, with and without zu?', options: ['lernen', 'dürfen', 'vorhaben'], correctIndex: 0,
        explanation: 'Ich lerne Salsa tanzen and Ich lerne, Salsa zu tanzen are both correct. helfen is the same.' },
    ],
    blanks: [
      { sentence: 'Es ist wichtig, pünktlich ___ sein.', answer: 'zu', explanation: 'The standard zu-infinitive frame.' },
      { sentence: 'Ich habe vergessen, den Termin ___. (absagen)', answer: 'abzusagen', explanation: 'zu inside the separable verb.' },
      { sentence: 'Wir fangen an, die Wohnung ___ putzen.', answer: 'zu', explanation: 'anfangen takes a zu-infinitive.' },
      { sentence: 'Ich muss morgen früh ___. (aufstehen — no zu)', answer: 'aufstehen', explanation: 'After a modal there is no zu.' },
      { sentence: 'Es ist wichtig, regelmäßig ___. (üben)', answer: 'zu üben', explanation: 'es ist + adjective takes a zu-infinitive.' },
      { sentence: 'Ich finde es gut, Filme auf Deutsch ___. (sehen)', answer: 'zu sehen', explanation: 'ich finde es + adjective works like es ist.' },
      { sentence: 'Hast du Zeit, mir kurz ___? (helfen)', answer: 'zu helfen', explanation: 'Zeit haben belongs to the noun group.' },
      { sentence: 'Sie hatte Angst, ihren Arbeitsplatz ___. (verlieren)', answer: 'zu verlieren', explanation: 'Angst haben takes zu.' },
      { sentence: 'Er hat vor, in China ___. (arbeiten)', answer: 'zu arbeiten', explanation: 'vorhaben takes a zu-infinitive.' },
      { sentence: 'Sie hat geplant, einen eigenen Laden ___. (aufmachen)', answer: 'aufzumachen', explanation: 'Separable verb: the zu goes inside.' },
      { sentence: 'Ich habe versucht, dich gestern ___. (anrufen)', answer: 'anzurufen', explanation: 'versuchen takes zu, and anrufen splits around it.' },
      { sentence: 'Wann fängst du an, für die Prüfung ___? (lernen)', answer: 'zu lernen', explanation: 'anfangen takes a zu-infinitive.' },
      { sentence: 'Ich kann an einem Intensivkurs ___. (teilnehmen)', answer: 'teilnehmen', explanation: 'After a modal the infinitive stays bare.' },
      { sentence: 'Wird deine Firma das ___? (bezahlen)', answer: 'bezahlen', explanation: 'werden for the future takes a bare infinitive.' },
      { sentence: 'Ich lasse mir ein paar Terminvorschläge ___. (schicken)', answer: 'schicken', explanation: 'lassen takes a bare infinitive.' },
      { sentence: 'Am liebsten würde ich das auch ___. (machen)', answer: 'machen', explanation: 'würde plus a bare infinitive.' },
      { sentence: 'Sie blieb im Job ___ und machte Kurse. (stehen)', answer: 'stehen', explanation: 'bleiben plus a second verb takes a bare infinitive.' },
      { sentence: 'Ich sehe dich immer nur ___. (arbeiten)', answer: 'arbeiten', explanation: 'sehen is a verb of perception: bare infinitive.' },
      { sentence: 'Hilfst du mir, das Fest ___? (organisieren)', answer: 'zu organisieren', explanation: 'helfen allows both; with zu is the fuller form.' },
    ],
    builds: [
      { prompt: 'Say: It is important to be on time.', correctAnswer: 'Es ist wichtig, pünktlich zu sein.', explanation: 'The standard opinion frame.' },
      { prompt: 'Say: I forgot to call the doctor.', correctAnswer: 'Ich habe vergessen, den Arzt anzurufen.', explanation: 'zu inside the separable verb.' },
      { prompt: 'Say: It is important to practise regularly.', correctAnswer: 'Es ist wichtig, regelmäßig zu üben.', explanation: 'es ist + adjective takes zu.' },
      { prompt: 'Say: Do you fancy learning an instrument?', correctAnswer: 'Hast du Lust, ein Instrument zu lernen?', explanation: 'Lust haben belongs to the noun group.' },
      { prompt: 'Say: She plans to open her own shop.', correctAnswer: 'Sie hat vor, einen eigenen Laden aufzumachen.', explanation: 'vorhaben plus a separable verb: zu goes inside.' },
      { prompt: 'Say: I can take part in the course.', correctAnswer: 'Ich kann an dem Kurs teilnehmen.', explanation: 'No zu after a modal.' },
      { prompt: 'Say: I am having the documents sent to me.', correctAnswer: 'Ich lasse mir die Unterlagen schicken.', explanation: 'lassen takes a bare infinitive.' },
      { prompt: 'Say: She was afraid of losing her job.', correctAnswer: 'Sie hatte Angst, ihren Arbeitsplatz zu verlieren.', explanation: 'Angst haben takes zu.' },
      { prompt: 'Say: We are going dancing this evening.', correctAnswer: 'Wir gehen heute Abend tanzen.', explanation: 'gehen plus a bare infinitive.' },
    ],
    cards: [
      { front: 'Which verbs never take zu?', back: 'The modals, plus werden, lassen, sehen, hören and bleiben.' },
      { front: 'zu with a separable verb', back: 'Inside the word: anzurufen, mitzubringen, aufzustehen.' },
    ],
  },

  'a2-damit-vs-um-zu': {
    detail: [
      'One question decides it: is the person doing the first action the same as the person doing the second? Same → um … zu. Different → damit.',
      'damit introduces a full subordinate clause with its own subject and a conjugated verb at the end: Ich spreche langsam, damit du mich verstehst.',
      'um … zu has no subject at all, which is precisely why it cannot be used when the subjects differ.',
      'damit also works when the subjects are the same, so it is never wrong — but um … zu is shorter and sounds more natural there.',
      'Both are purpose clauses and both answer wozu. Neither gives a reason — that would be weil.',
      'A comma separates the clauses in both structures, without exception.',
    ],
    patterns: [
      'Same subject: …, um + details + zu + infinitive',
      'Different subject: …, damit + subject + … + verb (end)',
      'damit works for both; um … zu only for the same subject',
    ],
    tips: [
      'Name both subjects out loud before choosing. If you have to say two different names, it is damit.',
      'If you are unsure under time pressure, damit is always grammatically safe.',
    ],
    mistakes: [
      {
        mistake: 'Ich spreche langsam, um du mich zu verstehen.',
        whyWrong: 'The subjects differ (ich and du), so um … zu is impossible.',
        correctForm: 'Ich spreche langsam, damit du mich verstehst.',
      },
      {
        mistake: 'Ich lerne Deutsch, damit ich eine Arbeit zu finden.',
        whyWrong: 'damit takes a conjugated verb at the end, not zu plus an infinitive.',
        correctForm: 'Ich lerne Deutsch, damit ich eine Arbeit finde. — or, better: …, um eine Arbeit zu finden.',
      },
    ],
    examples: [
      { german: 'Ich schreibe es auf, damit ich es nicht vergesse.', english: 'I am writing it down so that I do not forget it.', breakdown: 'Same subject, but damit is still correct.' },
      { german: 'Er macht das Fenster zu, damit das Baby schlafen kann.', english: 'He is closing the window so the baby can sleep.', breakdown: 'Different subjects → damit, with the modal at the end.' },
      { german: 'Wir gehen früh los, um den Zug zu bekommen.', english: 'We are leaving early to catch the train.', breakdown: 'Same subject → um … zu.' },
      { german: 'Ich erkläre es noch einmal, damit alle es verstehen.', english: 'I will explain it again so that everyone understands.', breakdown: 'Different subject, verb at the end.' },
    ],
    comparisons: [
      {
        concept: 'damit and um … zu',
        explanation: 'They express the same purpose with different machinery. damit is a full clause and never wrong; um … zu is a compressed version available only when the subject is shared. German speakers reach for the shorter one whenever they can.',
      },
    ],
    summary: [
      'Same subject → um … zu · different subject → damit.',
      'damit takes a conjugated verb at the end, never zu.',
    ],
    checks: [
      { question: 'Which structure do you need when the subjects differ?', answer: 'damit', explanation: 'um … zu has no subject of its own.' },
      { question: 'Does damit take zu?', answer: 'No', explanation: 'It takes a conjugated verb at the end of the clause.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich spreche langsam, um du mich zu verstehen.', 'Ich spreche langsam, damit du mich verstehst.', 'Ich spreche langsam, damit du mich zu verstehen.'],
        correctIndex: 1,
        explanation: 'Different subjects → damit plus a conjugated verb at the end.',
      },
      {
        question: 'Complete: Wir gehen früh los, ___ den Zug zu bekommen.',
        options: ['damit', 'um', 'weil'],
        correctIndex: 1,
        explanation: 'Same subject → um … zu.',
      },
      {
        question: 'Which is correct with the same subject and the shorter structure?',
        options: ['Ich spare Geld, damit ich eine Wohnung zu mieten.', 'Ich spare Geld, um eine Wohnung zu mieten.', 'Ich spare Geld, um ich eine Wohnung miete.'],
        correctIndex: 1,
        explanation: 'um … zu with no subject and zu at the end.',
      },
      {
        question: 'Where does the verb go in a damit-clause?',
        options: ['Second, as in a main clause', 'At the end of the clause', 'Directly after damit'],
        correctIndex: 1,
        explanation: 'damit is subordinating.',
      },
      {
        question: 'Which structure is never grammatically wrong?',
        options: ['um … zu', 'damit', 'Both are equally restricted'],
        correctIndex: 1,
        explanation: 'damit works with the same or different subjects.',
      },
    ],
    blanks: [
      { sentence: 'Ich erkläre es noch einmal, ___ alle es verstehen.', answer: 'damit', explanation: 'The subjects differ, so um…zu is impossible.' },
      { sentence: 'Wir gehen früh los, ___ den Zug zu bekommen.', answer: 'um', explanation: 'Same subject → um … zu.' },
      { sentence: 'Er macht das Fenster zu, damit das Kind schlafen ___. (können)', answer: 'kann', explanation: 'The modal goes to the end of the damit-clause.' },
      { sentence: 'Ich schreibe es auf, damit ich es nicht ___. (vergessen)', answer: 'vergesse', explanation: 'Conjugated verb at the end.' },
    ],
    builds: [
      { prompt: 'Say: I speak slowly so that you understand me.', correctAnswer: 'Ich spreche langsam, damit du mich verstehst.', explanation: 'Different subjects → damit, verb last.' },
      { prompt: 'Say: We are leaving early to catch the train.', correctAnswer: 'Wir gehen früh los, um den Zug zu bekommen.', explanation: 'Same subject → um … zu.' },
    ],
    cards: [
      { front: 'The one question to ask', back: 'Same subject in both halves? Yes → um … zu. No → damit.' },
      { front: 'damit takes what?', back: 'A full clause with its own subject and the conjugated verb at the end. Never zu.' },
    ],
  },

  'a2-indirect-questions': {
    detail: [
      'An indirect question is a question wrapped inside another sentence, and wrapping it moves the verb to the end: Wann kommt der Zug? → Wissen Sie, wann der Zug kommt?',
      'The question word stays and does the joining work — wann, wo, wie, warum, wie viel, wer, was.',
      'A yes/no question has no question word, so ob steps in: Kommt er? → Ich weiß nicht, ob er kommt.',
      'The word order becomes statement order with the verb last, so the inversion of a direct question disappears entirely.',
      'A prepositional question keeps its preposition: Mit wem soll ich sprechen? → Ich weiß nicht, mit wem ich sprechen soll.',
      'Indirect questions are the polite way to ask a stranger for information: Können Sie mir sagen, wo der Eingang ist? is far softer than Wo ist der Eingang?',
    ],
    patterns: [
      'W-question: Können Sie mir sagen, wo … ist?',
      'Yes/no question: Ich weiß nicht, ob … kommt.',
      'Verb at the end, always',
    ],
    tips: [
      'Say the direct question first, then move the verb to the end. That is the whole transformation.',
      'Können Sie mir sagen, … is the single most useful phrase for asking a stranger anything.',
    ],
    mistakes: [
      {
        mistake: 'Wissen Sie, wo ist der Eingang?',
        whyWrong: 'In an indirect question the verb goes to the end, not into second place.',
        correctForm: 'Wissen Sie, wo der Eingang ist?',
      },
      {
        mistake: 'Ich weiß nicht, wenn er kommt.',
        whyWrong: 'A yes/no question becomes ob, not wenn.',
        correctForm: 'Ich weiß nicht, ob er kommt.',
      },
    ],
    examples: [
      { german: 'Können Sie mir sagen, wo die Anmeldung ist?', english: 'Could you tell me where the registration desk is?', breakdown: 'W-word plus verb at the end.' },
      { german: 'Ich weiß nicht, ob der Termin noch frei ist.', english: 'I do not know whether the appointment is still free.', breakdown: 'ob for a yes/no question.' },
      { german: 'Weißt du, wann der Kurs anfängt?', english: 'Do you know when the course starts?', breakdown: 'Separable verb rejoins its prefix at the end.' },
      { german: 'Ich weiß nicht, mit wem ich sprechen soll.', english: 'I do not know who I should speak to.', breakdown: 'The preposition stays with its question word; the modal goes last.' },
    ],
    comparisons: [
      {
        concept: 'Direct and indirect questions',
        explanation: 'Wo ist der Eingang? is a direct question with the verb second. Können Sie mir sagen, wo der Eingang ist? is the same question inside a polite frame, and the verb has moved to the end. Only the frame and the word order change.',
      },
    ],
    summary: [
      'W-word or ob, and the conjugated verb at the end.',
      'Können Sie mir sagen, … turns any question into a polite one.',
    ],
    checks: [
      { question: 'What introduces an indirect yes/no question?', answer: 'ob', explanation: 'Ich weiß nicht, ob er kommt.' },
      { question: 'Where does the verb go?', answer: 'At the end of the indirect question', explanation: '…, wo der Eingang ist.' },
    ],
    choices: [
      {
        question: 'Which sentence puts the verb in the right place?',
        options: ['Wissen Sie, wo ist die Post?', 'Wissen Sie, wo die Post ist?', 'Wissen Sie, ist wo die Post?'],
        correctIndex: 1,
        explanation: 'An indirect question sends the conjugated verb to the end.',
      },
      {
        question: 'Complete: Ich frage, ___ das Ticket kostet.',
        options: ['wie viel', 'ob viel', 'wenn viel'],
        correctIndex: 0,
        explanation: 'The question word stays and joins the clauses.',
      },
      {
        question: 'Complete: Kannst du prüfen, ___ die Datei angekommen ist?',
        options: ['wenn', 'ob', 'dass'],
        correctIndex: 1,
        explanation: 'A yes/no question becomes ob.',
      },
      {
        question: 'Complete: Weißt du, wann der Kurs ___? (anfangen)',
        options: ['anfängt', 'fängt an', 'an fängt'],
        correctIndex: 0,
        explanation: 'The separable verb rejoins its prefix at the end.',
      },
      {
        question: 'Which is the polite way to ask a stranger?',
        options: ['Wo ist der Bahnhof?', 'Können Sie mir sagen, wo der Bahnhof ist?', 'Sagen Sie den Bahnhof!'],
        correctIndex: 1,
        explanation: 'The indirect frame softens the question.',
      },
    ],
    blanks: [
      { sentence: 'Können Sie mir sagen, wo der Eingang ___? (sein)', answer: 'ist', explanation: 'Verb at the end.' },
      { sentence: 'Ich weiß nicht, ___ der Termin heute ist. (yes/no)', answer: 'ob', explanation: 'A yes/no question takes ob.' },
      { sentence: 'Weißt du, wann der Kurs ___? (anfangen)', answer: 'anfängt', explanation: 'The separable verb rejoins its prefix.' },
      { sentence: 'Ich frage, wie viel das Ticket ___. (kosten)', answer: 'kostet', explanation: 'Conjugated verb at the end.' },
    ],
    builds: [
      { prompt: 'Ask politely: Could you tell me where the entrance is?', correctAnswer: 'Können Sie mir sagen, wo der Eingang ist?', explanation: 'W-word plus the verb at the end.' },
      { prompt: 'Say: I do not know whether he is coming tomorrow.', correctAnswer: 'Ich weiß nicht, ob er morgen kommt.', explanation: 'ob for a yes/no question, verb last.' },
    ],
    cards: [
      { front: 'How do you make a question indirect?', back: 'Keep the W-word (or use ob) and move the conjugated verb to the end.' },
      { front: 'The most useful polite frame', back: 'Können Sie mir sagen, … + question with the verb at the end.' },
    ],
  },
};
