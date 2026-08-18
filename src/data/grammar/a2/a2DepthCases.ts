import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for the A1 Review and Cases categories.
 *
 * Case is where A2 either clicks or quietly fails. The base topics state the
 * rules correctly but give one question each, which is enough to recognise a
 * rule and nowhere near enough to apply it under time pressure. The questions
 * here deliberately mix the cases inside one item — that is the actual skill,
 * and a drill that only ever asks about dative teaches the learner to answer
 * "dative" rather than to look at the sentence.
 */
export const a2DepthCases: A2DepthMap = {
  'a2-a1-case-bridge': {
    detail: [
      'Two objects in one sentence follow a simple default: the person comes first, the thing second. Ich gebe meinem Kollegen die Unterlagen.',
      'If both objects are pronouns, the order flips and the accusative pronoun comes first: Ich gebe sie ihm.',
      'The question words carry the case with them — wer (nominative), wen (accusative), wem (dative). Answering with the matching word tells you which case the sentence needs.',
      'Masculine is the only gender whose definite article changes in the accusative: der becomes den. Feminine, neuter and plural look identical in nominative and accusative, which is why the accusative feels invisible until a masculine noun turns up.',
    ],
    patterns: [
      'wer? → nominative · wen? → accusative · wem? → dative',
      'Subject + verb + dative pronoun + accusative noun: Er schickt mir den Vertrag.',
    ],
    tips: [
      'If you can put "to" or "for" in front of the English word, the German is usually dative: he gives the key (to) his brother → seinem Bruder.',
      'Dative plural adds an -n to the noun itself wherever possible: mit den Kindern, mit den Kollegen, mit den Freunden.',
    ],
    mistakes: [
      {
        mistake: 'Ich danke dich für die Hilfe.',
        whyWrong: 'danken belongs to the small group of verbs that take a dative person, not an accusative one.',
        correctForm: 'Ich danke dir für die Hilfe.',
      },
      {
        mistake: 'Ich gebe das Buch meine Schwester.',
        whyWrong: 'The recipient needs dative, and the feminine dative form of mein is meiner.',
        correctForm: 'Ich gebe meiner Schwester das Buch.',
      },
    ],
    examples: [
      { german: 'Wem gehört die Tasche?', english: 'Whose bag is this?', breakdown: 'gehören takes dative, so the question word is wem.' },
      { german: 'Ich schicke dir die Adresse.', english: 'I am sending you the address.', breakdown: 'dir = dative pronoun, die Adresse = accusative thing.' },
      { german: 'Kannst du den Termin für mich verschieben?', english: 'Can you move the appointment for me?', breakdown: 'für always takes accusative: für mich.' },
      { german: 'Wir fahren mit den Kindern in den Urlaub.', english: 'We are going on holiday with the children.', breakdown: 'mit + dative plural adds -n (den Kindern); in + accusative for direction.' },
    ],
    comparisons: [
      {
        concept: 'wen and wem',
        explanation: 'wen asks for the accusative object (Wen siehst du? – Den Chef.) and wem asks for the dative (Wem hilfst du? – Dem Chef.). Learning the pair together is faster than learning each case on its own.',
      },
    ],
    summary: [
      'With two noun objects: person first, thing second.',
      'wer, wen and wem name the three cases you need at A2.',
    ],
    checks: [
      { question: 'Which case does the question word "wem" ask for?', answer: 'Dative', explanation: 'Wem hilfst du? – Dem Kollegen.' },
      { question: 'In "Ich kaufe meiner Tochter ein Buch", which part is accusative?', answer: 'ein Buch', explanation: 'The daughter receives (dative), the book is the thing given (accusative).' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich danke die Kollegin.', 'Ich danke der Kollegin.', 'Ich danke den Kollegin.'],
        correctIndex: 1,
        explanation: 'danken takes dative; feminine dative is der.',
      },
      {
        question: 'In "Der Vermieter schickt mir den Vertrag", which part is accusative?',
        options: ['Der Vermieter', 'mir', 'den Vertrag'],
        correctIndex: 2,
        explanation: 'den Vertrag is the thing being sent. mir is the dative recipient, der Vermieter the nominative subject.',
      },
      {
        question: 'Complete: Ich zeige ___ Nachbarn die Wohnung.',
        options: ['den', 'dem', 'der'],
        correctIndex: 1,
        explanation: 'The neighbour is the recipient, so masculine dative: dem Nachbarn.',
      },
      {
        question: 'Which sentence orders the two objects correctly?',
        options: ['Ich kaufe ein Buch meiner Tochter.', 'Ich kaufe meiner Tochter ein Buch.', 'Ich kaufe meine Tochter ein Buch.'],
        correctIndex: 1,
        explanation: 'Person before thing, and the person is dative: meiner Tochter.',
      },
      {
        question: 'Which case does "für" always take?',
        options: ['Nominative', 'Accusative', 'Dative'],
        correctIndex: 1,
        explanation: 'durch, für, gegen, ohne, um take accusative without exception.',
      },
    ],
    blanks: [
      { sentence: 'Der Kurs gefällt ___ Studenten. (die Studenten, Plural)', answer: 'den', explanation: 'gefallen takes dative; dative plural is den + an -n on the noun.' },
      { sentence: 'Ich zeige ___ Kollegen das Formular. (der Kollege)', answer: 'dem', explanation: 'The colleague receives the form, so masculine dative: dem.' },
      { sentence: 'Wir warten auf ___ Bus. (der Bus)', answer: 'den', explanation: 'warten auf takes accusative, so der becomes den.' },
      { sentence: 'Ich mache das für ___ Bruder. (mein Bruder)', answer: 'meinen', explanation: 'für takes accusative; masculine accusative of mein is meinen.' },
    ],
    builds: [
      { prompt: 'Say: The doctor explains the result to me.', correctAnswer: 'Der Arzt erklärt mir das Ergebnis.', explanation: 'mir is the dative person, das Ergebnis the accusative thing.' },
      { prompt: 'Say: We are waiting for the train.', correctAnswer: 'Wir warten auf den Zug.', explanation: 'warten auf + accusative.' },
    ],
    cards: [
      { front: 'Two noun objects — what order?', back: 'Dative person first, accusative thing second: Ich gebe dem Kind den Ball.' },
      { front: 'Dative plural marker', back: 'Article den plus an -n on the noun: mit den Freunden.' },
    ],
  },

  'a2-article-changes-map': {
    detail: [
      'There are only six article forms to learn per gender across the three A2 cases, and most of them repeat. Feminine and plural share der in the dative; neuter and masculine share dem.',
      'ein-words (ein, kein, mein, dein, sein, ihr, unser, euer, Ihr) all take the same endings. Learn one of them properly and you have learnt all nine.',
      'ein has no ending in the masculine nominative and the neuter — that gap is the only place where the ein-word is weaker than the definite article, and it is why kein Termin and keinen Termin are so often confused.',
      'zu dem and zu der always contract to zum and zur, and in dem contracts to im. These are not optional shortcuts; writing them out sounds wrong in normal German.',
    ],
    patterns: [
      'Masculine: der / den / dem — Feminine: die / die / der — Neuter: das / das / dem — Plural: die / die / den + -n',
      'Contractions: zu dem → zum · zu der → zur · in dem → im · an dem → am · in das → ins',
    ],
    tips: [
      'Only masculine changes between nominative and accusative. If a sentence has no masculine noun, the accusative is invisible.',
      'The dative is the case that changes the most, so if an article looks unfamiliar it is usually dative.',
    ],
    mistakes: [
      {
        mistake: 'Ich fahre zu der Bahnhof.',
        whyWrong: 'Bahnhof is masculine, so it needs zu dem, and zu dem always contracts to zum.',
        correctForm: 'Ich fahre zum Bahnhof.',
      },
      {
        mistake: 'Wir sprechen mit die Kinder.',
        whyWrong: 'mit forces dative; dative plural is den and the noun adds -n.',
        correctForm: 'Wir sprechen mit den Kindern.',
      },
    ],
    examples: [
      { german: 'Wir sprechen mit den Nachbarn.', english: 'We are talking to the neighbours.', breakdown: 'mit + dative plural: den Nachbarn.' },
      { german: 'Sie sucht einen neuen Job.', english: 'She is looking for a new job.', breakdown: 'der Job is masculine, accusative after suchen: einen.' },
      { german: 'Ich gehe zur Apotheke.', english: 'I am going to the pharmacy.', breakdown: 'zu der Apotheke contracts to zur.' },
      { german: 'Das Paket ist für dich.', english: 'The parcel is for you.', breakdown: 'für + accusative pronoun: dich.' },
    ],
    comparisons: [
      {
        concept: 'der as feminine dative and as masculine nominative',
        explanation: 'der Frau and der Mann look identical but are different cases. The verb and any preposition tell you which one you are reading: Ich helfe der Frau (dative) vs. Der Mann hilft (nominative).',
      },
    ],
    summary: [
      'All nine ein-words share one set of endings.',
      'zum, zur, im, am and ins are compulsory contractions, not casual speech.',
    ],
    checks: [
      { question: 'Which two contractions come up most at A2?', answer: 'zum (zu dem) and zur (zu der)', explanation: 'Both are compulsory in writing as well as speech.' },
      { question: 'What extra letter does a plural noun take in the dative?', answer: '-n', explanation: 'mit den Freunden, mit den Kindern.' },
    ],
    choices: [
      {
        question: 'Which form is dative plural?',
        options: ['die Kinder', 'den Kindern', 'der Kinder'],
        correctIndex: 1,
        explanation: 'Dative plural takes den and adds -n to the noun.',
      },
      {
        question: 'Choose the correct phrase for "through the city" (die Stadt).',
        options: ['durch die Stadt', 'durch der Stadt', 'durch den Stadt'],
        correctIndex: 0,
        explanation: 'durch takes accusative, and feminine accusative stays die.',
      },
      {
        question: 'Which is accusative masculine?',
        options: ['ein Vertrag', 'einen Vertrag', 'einem Vertrag'],
        correctIndex: 1,
        explanation: 'ein becomes einen in the masculine accusative — the one ending learners skip most.',
      },
      {
        question: 'Complete: Ich fahre ___ Bahnhof. (der Bahnhof)',
        options: ['zum', 'zur', 'zu die'],
        correctIndex: 0,
        explanation: 'zu takes dative, masculine dative is dem, and zu dem contracts to zum.',
      },
      {
        question: 'Which sentence uses kein correctly? (der Termin)',
        options: ['Ich habe kein Termin.', 'Ich habe keinen Termin.', 'Ich habe keiner Termin.'],
        correctIndex: 1,
        explanation: 'haben takes accusative and Termin is masculine, so kein becomes keinen.',
      },
    ],
    blanks: [
      { sentence: 'Wir sprechen mit ___ Kindern. (die Kinder)', answer: 'den', explanation: 'mit + dative plural = den, and the noun already carries the -n.' },
      { sentence: 'Sie sucht ___ neuen Job. (ein)', answer: 'einen', explanation: 'suchen takes accusative; der Job is masculine.' },
      { sentence: 'Das Auto gehört ___ Nachbarn. (der Nachbar)', answer: 'dem', explanation: 'gehören takes dative; masculine dative is dem.' },
      { sentence: 'Ich gehe ohne ___ Jacke raus. (die Jacke)', answer: 'die', explanation: 'ohne takes accusative, and the feminine accusative article is unchanged: die.' },
    ],
    builds: [
      { prompt: 'Say: I am going to the doctor.', correctAnswer: 'Ich gehe zum Arzt.', explanation: 'zu dem Arzt contracts to zum Arzt.' },
      { prompt: 'Say: We are travelling without our children.', correctAnswer: 'Wir reisen ohne unsere Kinder.', explanation: 'ohne + accusative plural: unsere Kinder.' },
    ],
    cards: [
      { front: 'Endings for ein, kein and every possessive', back: 'All identical: einen/keinen/meinen, einem/keinem/meinem, einer/keiner/meiner.' },
      { front: 'Compulsory contractions', back: 'zum, zur, im, am, ins, ans, beim, vom.' },
    ],
  },

  'a2-present-word-order-bridge': {
    detail: [
      'Position 1 holds exactly one idea, not one word. Am nächsten Montagmorgen is four words but a single time phrase, so the verb still comes straight after it.',
      'Yes/no questions and imperatives break V2 on purpose: the verb goes first. Kommst du mit? Nimm bitte den Schlüssel mit.',
      'When a modal verb or a separable verb is involved, the second half goes to the very end and the middle of the sentence sits inside that frame: Ich muss heute Abend meinen Vermieter anrufen.',
      'Inside the middle field the usual order is time, then reason, then manner, then place — often taught as TeKaMoLo. It is a default, not a law: whatever you want to stress can move to position 1 instead.',
    ],
    patterns: [
      'Position 1 (one idea) + conjugated verb + subject + rest',
      'Statement: V2 · Yes-no question: V1 · Imperative: V1',
    ],
    tips: [
      'Count ideas, not words, when you check position 1. Everything before the verb should be answerable as a single question: when? where? who?',
      'If you start a sentence with a time word and keep the subject in front of the verb, the sentence sounds foreign immediately — this is the single most audible A2 word-order error.',
    ],
    mistakes: [
      {
        mistake: 'Morgen ich gehe zum Amt.',
        whyWrong: 'The time phrase already fills position 1, so the verb has to come next and the subject moves behind it.',
        correctForm: 'Morgen gehe ich zum Amt.',
      },
      {
        mistake: 'Ich anrufe den Arzt.',
        whyWrong: 'anrufen is separable: the prefix leaves the verb and goes to the end of the clause.',
        correctForm: 'Ich rufe den Arzt an.',
      },
    ],
    examples: [
      { german: 'Am Montag beginnt mein neuer Kurs.', english: 'My new course starts on Monday.', breakdown: 'Time phrase in position 1, verb second, subject third.' },
      { german: 'Kommst du heute Abend mit?', english: 'Are you coming along tonight?', breakdown: 'Yes/no question: verb first, separable prefix last.' },
      { german: 'Ich muss morgen früh zum Zahnarzt gehen.', english: 'I have to go to the dentist early tomorrow.', breakdown: 'Modal second, infinitive at the very end.' },
      { german: 'Nach der Arbeit gehe ich meistens einkaufen.', english: 'After work I usually go shopping.', breakdown: 'Prepositional time phrase counts as one idea in position 1.' },
    ],
    comparisons: [
      {
        concept: 'German V2 vs English fixed subject-verb',
        explanation: 'English keeps the subject in front of the verb whatever comes first: Tomorrow I am going. German moves the subject behind the verb: Morgen gehe ich. Translating the English order word for word produces the most common A2 mistake.',
      },
    ],
    summary: [
      'Position 1 = one idea, however many words that takes.',
      'Modal and separable verbs open a frame: the second part waits at the end.',
    ],
    checks: [
      { question: 'How many ideas can stand before the conjugated verb in a statement?', answer: 'Exactly one', explanation: 'It can be several words, but only one idea.' },
      { question: 'Where does the prefix of "aufstehen" go in "Ich stehe um sechs Uhr auf"?', answer: 'At the end of the clause', explanation: 'Separable prefixes close the sentence frame.' },
    ],
    choices: [
      {
        question: 'Which sentence has correct word order?',
        options: ['Am Wochenende wir fahren nach Hamburg.', 'Am Wochenende fahren wir nach Hamburg.', 'Wir am Wochenende fahren nach Hamburg.'],
        correctIndex: 1,
        explanation: 'The time phrase takes position 1, so the verb comes second and the subject third.',
      },
      {
        question: 'Complete correctly: Ich ___ heute Abend meinen Chef ___.',
        options: ['anrufe … –', 'rufe … an', 'rufe an … –'],
        correctIndex: 1,
        explanation: 'anrufen splits: the verb takes position 2, the prefix an goes to the end.',
      },
      {
        question: 'Where does the infinitive go with a modal verb?',
        options: ['Directly after the modal', 'At the end of the clause', 'Before the subject'],
        correctIndex: 1,
        explanation: 'Ich kann heute nicht kommen — the infinitive closes the frame.',
      },
      {
        question: 'Which sentence is a correct yes/no question?',
        options: ['Du hast Zeit morgen?', 'Hast du morgen Zeit?', 'Morgen hast du Zeit?'],
        correctIndex: 1,
        explanation: 'A yes/no question puts the conjugated verb first.',
      },
      {
        question: 'Which order is the normal default in the middle of a sentence?',
        options: ['Place before time', 'Time before place', 'Manner before time'],
        correctIndex: 1,
        explanation: 'Ich fahre morgen nach Berlin — time comes before place in the neutral order.',
      },
    ],
    blanks: [
      { sentence: 'Am Montag ___ der Kurs um neun Uhr an. (anfangen)', answer: 'fängt', explanation: 'Time phrase in position 1, conjugated verb second, prefix an at the end.' },
      { sentence: 'Nach der Arbeit ___ wir meistens einkaufen. (gehen)', answer: 'gehen', explanation: 'The subject moves behind the verb because the time phrase fills position 1.' },
      { sentence: 'Ich ___ heute leider nicht kommen. (können)', answer: 'kann', explanation: 'The modal is conjugated in position 2; kommen waits at the end.' },
      { sentence: 'Um sieben Uhr ___ ich normalerweise auf. (aufstehen)', answer: 'stehe', explanation: 'stehe second, auf last.' },
    ],
    builds: [
      { prompt: 'Say: Tomorrow I have to work until six.', correctAnswer: 'Morgen muss ich bis sechs arbeiten.', explanation: 'Time first, modal second, subject third, infinitive last.' },
      { prompt: 'Say: On Friday the office closes at two.', correctAnswer: 'Am Freitag schließt das Büro um zwei.', explanation: 'One time idea in position 1, verb second.' },
    ],
    cards: [
      { front: 'What fills position 1?', back: 'Exactly one idea — Am nächsten Montag is one idea, not four.' },
      { front: 'The sentence frame', back: 'Modal or conjugated verb in position 2, infinitive or prefix at the very end.' },
    ],
  },

  'a2-accusative-vs-dative': {
    detail: [
      'The reliable test is the verb, not the meaning. Sehen, suchen, kaufen, brauchen and haben take accusative; helfen, danken, gefallen, gehören and passen take dative — no amount of reasoning about the sentence will tell you, so these are learned as pairs of verb and case.',
      'With two-way prepositions the test is different again: ask wohin (accusative, movement to a new place) or wo (dative, already there).',
      'A sentence can hold both cases at once. Ich stelle die Flasche in den Kühlschrank has an accusative object (die Flasche) and an accusative direction (in den Kühlschrank); Die Flasche steht im Kühlschrank has a dative location.',
      'Verb pairs make the movement/location split visible: stellen/stehen, legen/liegen, hängen/hängen, setzen/sitzen. The first of each pair is an action with an accusative target, the second a state with a dative place.',
    ],
    patterns: [
      'wohin? + accusative (movement) · wo? + dative (location)',
      'stellen/legen/hängen/setzen + accusative — stehen/liegen/hängen/sitzen + dative',
    ],
    tips: [
      'If you can add "to" or "into" in English, it is accusative: I am putting it into the fridge → in den Kühlschrank.',
      'If the sentence answers "where is it right now", it is dative: it is in the fridge → im Kühlschrank.',
    ],
    mistakes: [
      {
        mistake: 'Ich lege das Buch auf dem Tisch.',
        whyWrong: 'legen describes movement to a new place, so auf needs accusative.',
        correctForm: 'Ich lege das Buch auf den Tisch.',
      },
      {
        mistake: 'Das Buch liegt auf den Tisch.',
        whyWrong: 'liegen describes a state, so auf needs dative.',
        correctForm: 'Das Buch liegt auf dem Tisch.',
      },
    ],
    examples: [
      { german: 'Ich hänge das Bild an die Wand.', english: 'I am hanging the picture on the wall.', breakdown: 'Movement → accusative: an die Wand.' },
      { german: 'Das Bild hängt an der Wand.', english: 'The picture is hanging on the wall.', breakdown: 'Location → dative: an der Wand.' },
      { german: 'Setz dich bitte auf den Stuhl.', english: 'Please sit down on the chair.', breakdown: 'sich setzen is the movement verb, so auf + accusative.' },
      { german: 'Er sitzt schon auf dem Stuhl.', english: 'He is already sitting on the chair.', breakdown: 'sitzen is the state verb, so auf + dative.' },
    ],
    comparisons: [
      {
        concept: 'stellen vs stehen',
        explanation: 'stellen is what you do (Ich stelle die Tasse auf den Tisch); stehen is where it then is (Die Tasse steht auf dem Tisch). The pair changes the case of the whole prepositional phrase, so getting the verb right gets the case right for free.',
      },
    ],
    summary: [
      'The verb decides the case for objects; wo/wohin decides it for two-way prepositions.',
      'Action verbs take accusative targets, state verbs take dative places.',
    ],
    checks: [
      { question: 'Which verb of the pair stellen/stehen goes with accusative?', answer: 'stellen', explanation: 'It describes putting something somewhere — movement.' },
      { question: 'Wo or wohin for "Ich fahre in die Stadt"?', answer: 'wohin', explanation: 'It is movement into the city, so accusative: in die Stadt.' },
    ],
    choices: [
      {
        question: 'Which sentence describes movement?',
        options: ['Der Schlüssel liegt in der Schublade.', 'Ich lege den Schlüssel in die Schublade.', 'Der Schlüssel ist in der Schublade.'],
        correctIndex: 1,
        explanation: 'legen + in die Schublade: accusative, because the key changes place.',
      },
      {
        question: 'Complete: Wir gehen ___ Kino. (das Kino)',
        options: ['im', 'ins', 'in dem'],
        correctIndex: 1,
        explanation: 'Movement into the cinema: in das Kino, contracted to ins.',
      },
      {
        question: 'Complete: Wir sitzen ___ Kino und warten. (das Kino)',
        options: ['ins', 'im', 'in das'],
        correctIndex: 1,
        explanation: 'Already inside: in dem Kino, contracted to im.',
      },
      {
        question: 'Which verb takes a dative object?',
        options: ['brauchen', 'gefallen', 'kaufen'],
        correctIndex: 1,
        explanation: 'Die Wohnung gefällt mir — the person who likes it is dative.',
      },
      {
        question: 'Complete: Stell die Blumen bitte ___ Fenster. (das Fenster)',
        options: ['ans', 'am', 'an dem'],
        correctIndex: 0,
        explanation: 'stellen is movement, so an das Fenster, contracted to ans.',
      },
    ],
    blanks: [
      { sentence: 'Ich hänge den Mantel in ___ Schrank. (der Schrank)', answer: 'den', explanation: 'hängen here is the action verb: movement, so accusative.' },
      { sentence: 'Der Mantel hängt in ___ Schrank. (der Schrank)', answer: 'dem', explanation: 'Now it is a location, so dative.' },
      { sentence: 'Diese Wohnung gefällt ___ sehr gut. (wir)', answer: 'uns', explanation: 'gefallen takes a dative person.' },
      { sentence: 'Kannst du das Paket auf ___ Tisch legen? (der Tisch)', answer: 'den', explanation: 'legen = movement, so auf + accusative.' },
    ],
    builds: [
      { prompt: 'Say: I am putting the milk in the fridge.', correctAnswer: 'Ich stelle die Milch in den Kühlschrank.', explanation: 'stellen + movement → accusative.' },
      { prompt: 'Say: The milk is in the fridge.', correctAnswer: 'Die Milch steht im Kühlschrank.', explanation: 'stehen + location → dative, in dem contracts to im.' },
    ],
    cards: [
      { front: 'The four verb pairs', back: 'stellen/stehen, legen/liegen, hängen/hängen, setzen/sitzen — action takes accusative, state takes dative.' },
      { front: 'wo vs wohin', back: 'wo → dative (where it is) · wohin → accusative (where it is going).' },
    ],
  },

  'a2-dative-verbs': {
    detail: [
      'These verbs feel strange because their English translations have a direct object: I help him, I thank you. In German the person is dative, so the pronoun is ihm and dir, not ihn and dich.',
      'gefallen turns the English sentence around. The thing is the subject and the person is dative: Die Wohnung gefällt mir — literally "the flat pleases me".',
      'gehören works the same way: Das Auto gehört meinem Bruder. The owner is dative, not the subject.',
      'fehlen means something is missing to somebody: Mir fehlt ein Dokument. Beginning the sentence with the dative pronoun is completely normal and very common in speech.',
    ],
    patterns: [
      'Person (dative) + verb: Ich helfe dir · Ich danke Ihnen · Das gehört ihm',
      'Thing (nominative) + verb + person (dative): Die Jacke passt mir · Der Film gefällt uns',
    ],
    tips: [
      'Group them by meaning: helping and thanking (helfen, danken), liking and belonging (gefallen, gehören), fitting and missing (passen, fehlen).',
      'If the German sentence starts with mir, dir or uns, you are almost certainly dealing with one of these verbs.',
    ],
    mistakes: [
      {
        mistake: 'Ich gefalle die Wohnung.',
        whyWrong: 'gefallen makes the thing the subject and the person dative — the sentence is built the other way round from English.',
        correctForm: 'Die Wohnung gefällt mir.',
      },
      {
        mistake: 'Der Schlüssel gehört meinen Bruder.',
        whyWrong: 'gehören takes dative; masculine dative of mein is meinem.',
        correctForm: 'Der Schlüssel gehört meinem Bruder.',
      },
    ],
    examples: [
      { german: 'Diese Schuhe passen mir nicht.', english: 'These shoes do not fit me.', breakdown: 'The shoes are the subject, the person is dative.' },
      { german: 'Wem gehört der blaue Mantel?', english: 'Whose is the blue coat?', breakdown: 'gehören asks with wem, never with wen.' },
      { german: 'Mir fehlt noch die Unterschrift.', english: 'I am still missing the signature.', breakdown: 'Dative pronoun in position 1 — very natural German.' },
      { german: 'Der Film hat uns gut gefallen.', english: 'We liked the film.', breakdown: 'In the perfect the pattern is unchanged: thing = subject, person = dative.' },
    ],
    comparisons: [
      {
        concept: 'gefallen vs mögen',
        explanation: 'mögen takes an accusative object like English (Ich mag den Film), while gefallen flips the sentence (Der Film gefällt mir). Both are correct — gefallen is more common for first impressions, mögen for lasting taste.',
      },
    ],
    summary: [
      'Six core dative verbs: helfen, danken, gefallen, gehören, passen, fehlen.',
      'gefallen, gehören, passen and fehlen make the thing the subject.',
    ],
    checks: [
      { question: 'How do you say "I like this jacket" using gefallen?', answer: 'Die Jacke gefällt mir', explanation: 'The jacket is the subject; mir is dative.' },
      { question: 'Which pronoun follows helfen: dich or dir?', answer: 'dir', explanation: 'helfen always takes dative.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Können Sie mich helfen?', 'Können Sie mir helfen?', 'Können Sie meiner helfen?'],
        correctIndex: 1,
        explanation: 'helfen takes dative: mir.',
      },
      {
        question: 'Complete: Das Buch gehört ___. (sie, singular)',
        options: ['sie', 'ihr', 'ihn'],
        correctIndex: 1,
        explanation: 'gehören takes dative; the dative of sie (she) is ihr.',
      },
      {
        question: 'Which sentence means "we liked the concert"?',
        options: ['Wir haben das Konzert gefallen.', 'Das Konzert hat uns gefallen.', 'Uns hat das Konzert gefällt.'],
        correctIndex: 1,
        explanation: 'The concert is the subject, uns is dative, and the participle is gefallen.',
      },
      {
        question: 'Complete: ___ fehlt noch ein Formular.',
        options: ['Ich', 'Mich', 'Mir'],
        correctIndex: 2,
        explanation: 'fehlen takes a dative person, and starting with Mir is idiomatic.',
      },
      {
        question: 'Which verb does NOT take dative?',
        options: ['danken', 'passen', 'brauchen'],
        correctIndex: 2,
        explanation: 'brauchen takes an accusative object: Ich brauche einen Termin.',
      },
      // ── The verbs where the THING is the subject and the person is dative ──
      { question: 'Complete: Der Kuchen schmeckt ___ ausgezeichnet. (ich)', options: ['mich', 'mir', 'meiner'], correctIndex: 1,
        explanation: 'The cake is the subject and does the pleasing; the person goes in the dative.' },
      { question: 'Complete: Das Experiment ist ___ endlich gelungen. (wir)', options: ['uns', 'unser', 'wir'], correctIndex: 0,
        explanation: 'gelingen: the thing succeeds, the person is dative. Its Perfekt takes sein.' },
      { question: 'What is the opposite of gelingen?', options: ['misslingen', 'vergelingen', 'ungelingen'], correctIndex: 0,
        explanation: 'misslingen, also with a dative person: Der Kuchen ist mir misslungen.' },
      { question: 'Complete: Rauchen schadet ___ Gesundheit.', options: ['die', 'der', 'den'], correctIndex: 1,
        explanation: 'schaden takes the dative: der Gesundheit.' },
      { question: 'Complete: Ich stimme ___ Vorschlag zu.', options: ['den', 'dem', 'der'], correctIndex: 1,
        explanation: 'zustimmen takes a dative object and is separable: Ich stimme … zu.' },
      { question: 'Complete: ___ ist ein guter Titel eingefallen. (sie, Singular)', options: ['Sie', 'Ihr', 'Ihn'], correctIndex: 1,
        explanation: 'einfallen: the idea is the subject, the person is dative.' },
      { question: 'Complete: Ist ___ etwas aufgefallen? (du)', options: ['dich', 'dir', 'deiner'], correctIndex: 1,
        explanation: 'auffallen works like einfallen: the thing strikes the dative person.' },
      { question: 'Complete: Mein Rücken tut ___ seit Tagen weh. (ich)', options: ['mich', 'mir', 'meiner'], correctIndex: 1,
        explanation: 'wehtun: the body part is the subject, the person dative.' },
      // ── Person-directed dative verbs ───────────────────────────────────────
      { question: 'Complete: Hör ___ bitte gut zu! (ich)', options: ['mich', 'mir', 'meiner'], correctIndex: 1,
        explanation: 'zuhören takes the dative, unlike English "listen to me".' },
      { question: 'Complete: Wir gratulieren ___ herzlich. (Sie, höflich)', options: ['Sie', 'Ihnen', 'Ihrer'], correctIndex: 1,
        explanation: 'gratulieren takes the dative; the polite form is Ihnen with a capital.' },
      { question: 'Complete: Ich glaube ___ kein Wort. (er)', options: ['ihn', 'ihm', 'seiner'], correctIndex: 1,
        explanation: 'glauben takes the dative when you believe a person.' },
      { question: 'Complete: Gestern bin ich ___ in der Stadt begegnet. (er)', options: ['ihn', 'ihm', 'seiner'], correctIndex: 1,
        explanation: 'begegnen takes the dative and forms its Perfekt with sein.' },
      { question: 'What do most dative verbs have in common?', options: ['They are all reflexive', 'The dative names the person affected, not the thing acted on', 'They are all separable'], correctIndex: 1,
        explanation: 'Nothing is done TO the person; something happens FOR or TO them. That is why the dative fits.' },
      { question: 'Which pair is right?', options: ['helfen + Akkusativ, unterstützen + Dativ', 'helfen + Dativ, unterstützen + Akkusativ', 'both take the dative'], correctIndex: 1,
        explanation: 'Ich helfe dir, but Ich unterstütze dich. Same meaning, opposite cases — worth learning as a pair.' },
    ],
    blanks: [
      { sentence: 'Ich danke ___ für die Hilfe. (Sie)', answer: 'Ihnen', explanation: 'The polite dative form is Ihnen, capitalised.' },
      { sentence: 'Der neue Kurs gefällt ___ sehr. (die Studenten)', answer: 'den Studenten', explanation: 'Dative plural takes den and the noun already ends in -n.' },
      { sentence: 'Diese Hose passt ___ leider nicht. (er)', answer: 'ihm', explanation: 'passen takes dative; the dative of er is ihm.' },
      { sentence: '___ fehlt heute die Zeit. (wir)', answer: 'Uns', explanation: 'fehlen takes a dative person; in position 1 it is capitalised.' },
      { sentence: 'Der Kuchen schmeckt ___ ausgezeichnet. (ich)', answer: 'mir', explanation: 'schmecken: the food is the subject.' },
      { sentence: 'Das Experiment ist ___ endlich gelungen. (wir)', answer: 'uns', explanation: 'gelingen takes a dative person and sein in the Perfekt.' },
      { sentence: 'Der Kuchen ist ___ leider misslungen. (ich)', answer: 'mir', explanation: 'misslingen is the opposite of gelingen, same pattern.' },
      { sentence: 'Zu viel Zucker schadet ___ Zähnen. (die Zähne)', answer: 'den', explanation: 'schaden + dative; the dative plural adds -n: den Zähnen.' },
      { sentence: 'Ich stimme ___ Vorschlag gern zu. (der Vorschlag)', answer: 'dem', explanation: 'zustimmen takes the dative and is separable.' },
      { sentence: '___ ist ein guter Titel eingefallen. (sie, Singular)', answer: 'Ihr', explanation: 'einfallen: the idea is the subject.' },
      { sentence: 'Ist ___ an dem Text etwas aufgefallen? (du)', answer: 'dir', explanation: 'auffallen works like einfallen.' },
      { sentence: 'Mein Kopf tut ___ seit gestern weh. (ich)', answer: 'mir', explanation: 'wehtun: the body part is the subject.' },
      { sentence: 'Hör ___ bitte einmal richtig zu! (ich)', answer: 'mir', explanation: 'zuhören takes the dative.' },
      { sentence: 'Wir gratulieren ___ zum Geburtstag. (du)', answer: 'dir', explanation: 'gratulieren takes the dative.' },
      { sentence: 'Ich glaube ___ jedes Wort. (sie, Singular)', answer: 'ihr', explanation: 'glauben + dative when you believe a person.' },
      { sentence: 'Gestern bin ich ___ zufällig begegnet. (sie, Plural)', answer: 'ihnen', explanation: 'begegnen + dative, Perfekt with sein.' },
      { sentence: 'Sie ähnelt ___ Vater sehr. (ihr Vater)', answer: 'ihrem', explanation: 'ähneln takes the dative.' },
      { sentence: 'Er widerspricht ___ Kollegin nie. (die Kollegin)', answer: 'der', explanation: 'widersprechen takes the dative.' },
      { sentence: 'Ich helfe ___ gern, aber ich unterstütze ___ nur mit Rat. (du / du)', answer: 'dir, dich', explanation: 'helfen dative, unterstützen accusative — the pair worth memorising.' },
    ],
    builds: [
      { prompt: 'Say: The apartment does not appeal to us.', correctAnswer: 'Die Wohnung gefällt uns nicht.', explanation: 'Thing as subject, dative person, nicht at the end.' },
      { prompt: 'Say: Whose is this key?', correctAnswer: 'Wem gehört dieser Schlüssel?', explanation: 'gehören asks with wem.' },
      { prompt: 'Say: The cake tastes excellent to me.', correctAnswer: 'Der Kuchen schmeckt mir ausgezeichnet.', explanation: 'The food is the subject, the person dative.' },
      { prompt: 'Say: The experiment finally worked for us.', correctAnswer: 'Das Experiment ist uns endlich gelungen.', explanation: 'gelingen + dative, Perfekt with sein.' },
      { prompt: 'Say: Too much sugar harms your teeth.', correctAnswer: 'Zu viel Zucker schadet den Zähnen.', explanation: 'schaden + dative plural with -n.' },
      { prompt: 'Say: I agree with your suggestion.', correctAnswer: 'Ich stimme deinem Vorschlag zu.', explanation: 'zustimmen + dative, prefix at the end.' },
      { prompt: 'Say: A good title occurred to her.', correctAnswer: 'Ihr ist ein guter Titel eingefallen.', explanation: 'The idea is the subject; the person opens the sentence in the dative.' },
      { prompt: 'Say: My head has been hurting since yesterday.', correctAnswer: 'Mein Kopf tut mir seit gestern weh.', explanation: 'wehtun: body part as subject.' },
      { prompt: 'Say: I help you, but I only support you with advice.', correctAnswer: 'Ich helfe dir, aber ich unterstütze dich nur mit Rat.', explanation: 'helfen dative, unterstützen accusative, in one sentence.' },
    ],
    cards: [
      { front: 'Six dative verbs', back: 'helfen, danken, gefallen, gehören, passen, fehlen.' },
      { front: 'gefallen sentence shape', back: 'Thing = subject, person = dative: Der Film gefällt mir.' },
    ],
  },

  'a2-accusative-vs-dative-verbs': {
    detail: [
      'The safest approach is to learn the small dative list and treat everything else as accusative. The dative group is short; the accusative group is the whole rest of the language.',
      'Some verbs take both: a dative person and an accusative thing. geben, schicken, zeigen, erklären, bringen, empfehlen and schenken all work this way.',
      'antworten takes a dative person (Ich antworte dem Kunden) but beantworten takes an accusative thing (Ich beantworte die Frage). The prefix changes what the verb points at.',
      'fragen is the trap in this group: it takes an accusative person even though English "ask someone" feels like a recipient. Ich frage den Kollegen, never dem Kollegen.',
    ],
    patterns: [
      'Verb + dative person + accusative thing: Ich zeige dir den Weg',
      'antworten + dative person · beantworten + accusative thing',
    ],
    tips: [
      'Two objects, both nouns: person first. Two objects, both pronouns: thing first. Ich gebe dem Kind den Ball → Ich gebe es ihm.',
      'When in doubt with a new verb, assume accusative — you will be right far more often than not.',
    ],
    mistakes: [
      {
        mistake: 'Ich frage dem Lehrer.',
        whyWrong: 'fragen takes an accusative person, unlike antworten.',
        correctForm: 'Ich frage den Lehrer.',
      },
      {
        mistake: 'Ich antworte die E-Mail.',
        whyWrong: 'antworten answers a person in the dative; to answer a thing you need beantworten with accusative.',
        correctForm: 'Ich beantworte die E-Mail.',
      },
    ],
    examples: [
      { german: 'Ich empfehle Ihnen das Tagesmenü.', english: 'I recommend the set menu to you.', breakdown: 'Ihnen = dative person, das Tagesmenü = accusative thing.' },
      { german: 'Sie schenkt ihrem Bruder eine Uhr.', english: 'She is giving her brother a watch.', breakdown: 'Person before thing, dative before accusative.' },
      { german: 'Ich frage die Nachbarin nach dem Paket.', english: 'I am asking the neighbour about the parcel.', breakdown: 'fragen + accusative person, then nach + dative.' },
      { german: 'Können Sie mir das bitte zeigen?', english: 'Could you show me that please?', breakdown: 'mir dative, das accusative — pronoun order here keeps the dative first because das is a demonstrative.' },
    ],
    comparisons: [
      {
        concept: 'fragen vs antworten',
        explanation: 'They are opposites in meaning and opposites in case: Ich frage den Kollegen (accusative) but Ich antworte dem Kollegen (dative). Learning them as a contrasting pair is far more reliable than learning them apart.',
      },
    ],
    summary: [
      'Default to accusative; memorise the short dative list as exceptions.',
      'Giving-type verbs take a dative person and an accusative thing.',
    ],
    checks: [
      { question: 'Which case does fragen take for the person?', answer: 'Accusative', explanation: 'Ich frage den Chef.' },
      { question: 'What is the object order when both are nouns?', answer: 'Dative person, then accusative thing', explanation: 'Ich gebe dem Kind den Ball.' },
    ],
    choices: [
      {
        question: 'Which sentence uses fragen correctly?',
        options: ['Ich frage dem Verkäufer.', 'Ich frage den Verkäufer.', 'Ich frage der Verkäufer.'],
        correctIndex: 1,
        explanation: 'fragen takes an accusative person.',
      },
      {
        question: 'Complete: Sie erklärt ___ Kunden den Vertrag. (der Kunde)',
        options: ['den', 'dem', 'der'],
        correctIndex: 1,
        explanation: 'The customer receives the explanation → dative dem; the contract is accusative.',
      },
      {
        question: 'Which verb answers a thing rather than a person?',
        options: ['antworten', 'beantworten', 'fragen'],
        correctIndex: 1,
        explanation: 'beantworten + accusative: Ich beantworte die Frage.',
      },
      {
        question: 'Which order is right when both objects are pronouns?',
        options: ['Ich gebe ihm es.', 'Ich gebe es ihm.', 'Ich gebe ihn es.'],
        correctIndex: 1,
        explanation: 'With two pronouns the accusative comes first.',
      },
      {
        question: 'Complete: Kannst du ___ die Adresse schicken? (ich)',
        options: ['mich', 'mir', 'meiner'],
        correctIndex: 1,
        explanation: 'schicken takes a dative person and an accusative thing.',
      },
      // ── Which case does the verb want? The list worth knowing by heart ──────
      { question: 'Which case does helfen take?', options: ['Accusative', 'Dative', 'Genitive'], correctIndex: 1,
        explanation: 'Ich helfe dir. English "help him" misleads here.' },
      { question: 'Which case does anrufen take?', options: ['Accusative', 'Dative', 'Either'], correctIndex: 0,
        explanation: 'Ich rufe dich an — accusative, unlike telefonieren mit.' },
      { question: 'Which case does gehören take?', options: ['Accusative', 'Dative', 'Genitive'], correctIndex: 1,
        explanation: 'Das Buch gehört mir. Ownership goes in the dative.' },
      { question: 'Which case does gratulieren take?', options: ['Accusative', 'Dative', 'Either'], correctIndex: 1,
        explanation: 'Ich gratuliere dir. So do danken and zuhören.' },
      { question: 'Which case does besuchen take?', options: ['Accusative', 'Dative', 'Genitive'], correctIndex: 0,
        explanation: 'Ich besuche dich — a plain accusative object.' },
      { question: 'Which verb takes the dative?', options: ['vergessen', 'schmecken', 'verstehen'], correctIndex: 1,
        explanation: 'Das schmeckt mir. vergessen and verstehen take the accusative.' },
      { question: 'Which verb takes the accusative?', options: ['zuhören', 'schaden', 'kennenlernen'], correctIndex: 2,
        explanation: 'Ich lerne ihn kennen. zuhören and schaden take the dative.' },
      { question: 'Complete: Das Essen schmeckt ___ sehr gut. (ich)', options: ['mich', 'mir', 'meiner'], correctIndex: 1,
        explanation: 'schmecken takes the dative — the food pleases me.' },
      { question: 'Complete: Rauchen schadet ___ Gesundheit.', options: ['die', 'der', 'den'], correctIndex: 1,
        explanation: 'schaden takes the dative: der Gesundheit.' },
      { question: 'Complete: Hast du ___ Kollegin schon gratuliert?', options: ['die', 'der', 'den'], correctIndex: 1,
        explanation: 'gratulieren takes the dative: der Kollegin.' },
      { question: 'Complete: Ich habe ___ neuen Dozenten schon kennengelernt.', options: ['den', 'dem', 'der'], correctIndex: 0,
        explanation: 'kennenlernen takes the accusative: den Dozenten (n-Deklination).' },
      { question: 'Complete: Das ist mir noch nie ___. (gelingen)', options: ['gelungen', 'gelingt', 'gelangt'], correctIndex: 0,
        explanation: 'gelingen takes a dative person and forms its Perfekt with sein.' },
      { question: 'Which sentence is right?', options: ['Ich rufe dir morgen an.', 'Ich rufe dich morgen an.', 'Ich rufe dir morgen.'], correctIndex: 1,
        explanation: 'anrufen is accusative — one of the commonest errors at this level.' },
      { question: 'Complete: Der Termin passt ___ leider nicht. (wir)', options: ['uns', 'unser', 'wir'], correctIndex: 0,
        explanation: 'passen takes the dative; uns serves as both cases, and here it is dative.' },
    ],
    blanks: [
      { sentence: 'Ich zeige ___ Touristen den Weg. (die Touristen)', answer: 'den', explanation: 'Dative plural: den Touristen.' },
      { sentence: 'Er beantwortet ___ E-Mail sofort. (die E-Mail)', answer: 'die', explanation: 'beantworten takes an accusative thing.' },
      { sentence: 'Wir fragen ___ Nachbarn nach dem Paket. (der Nachbar)', answer: 'den', explanation: 'fragen takes an accusative person.' },
      { sentence: 'Der Kellner empfiehlt ___ Gästen den Fisch. (die Gäste)', answer: 'den', explanation: 'empfehlen takes a dative person; dative plural is den Gästen.' },
      { sentence: 'Kannst du ___ Kollegin bitte helfen? (die Kollegin)', answer: 'der', explanation: 'helfen takes the dative: der Kollegin.' },
      { sentence: 'Ich rufe ___ neuen Vermieter gleich an. (der Vermieter)', answer: 'den', explanation: 'anrufen takes the accusative: den Vermieter.' },
      { sentence: 'Das Fahrrad gehört ___ Nachbarn. (der Nachbar)', answer: 'dem', explanation: 'gehören takes the dative: dem Nachbarn.' },
      { sentence: 'Hast du ___ Chefin schon zum Geburtstag gratuliert? (die Chefin)', answer: 'der', explanation: 'gratulieren takes the dative.' },
      { sentence: 'Wir besuchen ___ Großeltern jeden Sonntag. (die Großeltern)', answer: 'die', explanation: 'besuchen takes the accusative; the plural stays die.' },
      { sentence: 'Zu viel Zucker schadet ___ Zähnen. (die Zähne)', answer: 'den', explanation: 'schaden takes the dative; dative plural adds -n: den Zähnen.' },
      { sentence: 'Hör ___ Lehrerin bitte gut zu! (die Lehrerin)', answer: 'der', explanation: 'zuhören takes the dative.' },
      { sentence: 'Ich habe ___ Namen leider vergessen. (der Name)', answer: 'den', explanation: 'vergessen takes the accusative: den Namen.' },
      { sentence: 'Der neue Kurs gefällt ___ Studierenden sehr. (die Studierenden)', answer: 'den', explanation: 'gefallen takes the dative plural: den Studierenden.' },
      { sentence: 'Danke, das Essen schmeckt ___ ausgezeichnet. (ich)', answer: 'mir', explanation: 'schmecken takes the dative.' },
      { sentence: 'Verstehst du ___ Aufgabe? (die Aufgabe)', answer: 'die', explanation: 'verstehen takes the accusative.' },
      { sentence: 'Der Termin passt ___ leider gar nicht. (ich)', answer: 'mir', explanation: 'passen takes the dative.' },
      { sentence: 'Ich habe ___ Praktikanten gut eingearbeitet. (der Praktikant)', answer: 'den', explanation: 'einarbeiten takes the accusative; Praktikant is n-Deklination.' },
      { sentence: 'Das ist ___ leider nicht gelungen. (wir)', answer: 'uns', explanation: 'gelingen takes a dative person.' },
      { sentence: 'Stimmst du ___ Vorschlag zu? (der Vorschlag)', answer: 'dem', explanation: 'zustimmen takes the dative.' },
    ],
    builds: [
      { prompt: 'Say: I am sending my colleague the file.', correctAnswer: 'Ich schicke meinem Kollegen die Datei.', explanation: 'Dative person, accusative thing.' },
      { prompt: 'Say: She is asking the landlord.', correctAnswer: 'Sie fragt den Vermieter.', explanation: 'fragen + accusative.' },
      { prompt: 'Say: Can you help my colleague?', correctAnswer: 'Kannst du meiner Kollegin helfen?', explanation: 'helfen + dative.' },
      { prompt: 'Say: The bike belongs to my neighbour.', correctAnswer: 'Das Fahrrad gehört meinem Nachbarn.', explanation: 'gehören + dative.' },
      { prompt: 'Say: I will call the landlord tomorrow.', correctAnswer: 'Ich rufe den Vermieter morgen an.', explanation: 'anrufen + accusative, prefix at the end.' },
      { prompt: 'Say: Too much sugar harms your teeth.', correctAnswer: 'Zu viel Zucker schadet den Zähnen.', explanation: 'schaden + dative, plural with -n.' },
      { prompt: 'Say: I congratulated my boss.', correctAnswer: 'Ich habe meiner Chefin gratuliert.', explanation: 'gratulieren + dative.' },
      { prompt: 'Say: Did you understand the task?', correctAnswer: 'Hast du die Aufgabe verstanden?', explanation: 'verstehen + accusative.' },
      { prompt: 'Say: The food tastes good to me.', correctAnswer: 'Das Essen schmeckt mir gut.', explanation: 'schmecken + dative.' },
    ],
    cards: [
      { front: 'fragen or antworten — which case?', back: 'fragen + accusative person · antworten + dative person.' },
      { front: 'Two pronoun objects', back: 'Accusative first: Ich gebe es ihm.' },
    ],
  },

  'a2-two-way-prepositions-depth': {
    detail: [
      'There are exactly nine two-way prepositions: an, auf, hinter, in, neben, über, unter, vor, zwischen. Every other preposition has one fixed case, so this list is worth memorising as a list.',
      'The case is not decided by the preposition and not by the meaning of the noun — it is decided by whether the sentence describes a change of place. Ich gehe in die Küche (change) vs. Ich bin in der Küche (no change).',
      'A verb of motion is not automatically accusative. Ich laufe im Park is dative, because the running happens inside the park and does not leave it; Ich laufe in den Park is accusative, because the park is the destination.',
      'Common contractions hide the case, so it helps to unpack them: ins = in das (accusative), im = in dem (dative), ans = an das, am = an dem.',
    ],
    patterns: [
      'an, auf, hinter, in, neben, über, unter, vor, zwischen',
      'Wohin? → accusative (ins Büro) · Wo? → dative (im Büro)',
    ],
    tips: [
      'Ask the question out loud before you choose: wohin or wo. If neither fits, the preposition probably is not a two-way one at all.',
      'Movement inside a place is still dative. The test is whether the place itself is the destination.',
    ],
    mistakes: [
      {
        mistake: 'Ich gehe in der Schule.',
        whyWrong: 'gehen here has the school as its destination, so in needs accusative.',
        correctForm: 'Ich gehe in die Schule.',
      },
      {
        mistake: 'Das Auto steht vor das Haus.',
        whyWrong: 'stehen describes a position, not a change of place, so vor needs dative.',
        correctForm: 'Das Auto steht vor dem Haus.',
      },
    ],
    examples: [
      { german: 'Der Hund läuft unter den Tisch.', english: 'The dog is running under the table.', breakdown: 'Destination → accusative: unter den Tisch.' },
      { german: 'Der Hund schläft unter dem Tisch.', english: 'The dog is sleeping under the table.', breakdown: 'Position → dative: unter dem Tisch.' },
      { german: 'Sie stellt die Schuhe neben die Tür.', english: 'She is putting the shoes next to the door.', breakdown: 'stellen = movement, so neben + accusative.' },
      { german: 'Wir treffen uns vor dem Kino.', english: 'We are meeting in front of the cinema.', breakdown: 'The meeting point is a location → dative.' },
    ],
    comparisons: [
      {
        concept: 'in die Stadt vs in der Stadt',
        explanation: 'Ich fahre in die Stadt means you are going there; Ich wohne in der Stadt means you are already there. Same preposition, same noun, and only the article tells the listener which one you mean.',
      },
    ],
    summary: [
      'Nine two-way prepositions, one question: wohin or wo.',
      'Movement within a place is dative; movement into a place is accusative.',
    ],
    checks: [
      { question: 'How many two-way prepositions are there?', answer: 'Nine', explanation: 'an, auf, hinter, in, neben, über, unter, vor, zwischen.' },
      { question: 'Which case is hidden in "ins"?', answer: 'Accusative', explanation: 'ins = in das.' },
    ],
    choices: [
      {
        question: 'Which sentence describes a change of place?',
        options: ['Die Kinder spielen im Garten.', 'Die Kinder laufen in den Garten.', 'Die Kinder sind im Garten.'],
        correctIndex: 1,
        explanation: 'The garden is the destination, so in takes accusative.',
      },
      {
        question: 'Complete: Häng das Bild bitte über ___ Sofa. (das Sofa)',
        options: ['dem', 'das', 'den'],
        correctIndex: 1,
        explanation: 'hängen as an action verb means movement, so über + accusative: über das Sofa.',
      },
      {
        question: 'Complete: Das Bild hängt über ___ Sofa. (das Sofa)',
        options: ['dem', 'das', 'des'],
        correctIndex: 0,
        explanation: 'Now it is a position, so über + dative: über dem Sofa.',
      },
      {
        question: 'Which of these is NOT a two-way preposition?',
        options: ['zwischen', 'hinter', 'mit'],
        correctIndex: 2,
        explanation: 'mit always takes dative and never changes.',
      },
      {
        question: 'Ich schwimme ___ See. (der See — you are swimming around in it)',
        options: ['in den', 'im', 'an den'],
        correctIndex: 1,
        explanation: 'The movement stays inside the lake, so it is a location: in dem → im.',
      },
      // ── The nine two-way prepositions, one situation each ──────────────────
      { question: 'Complete: Ich lege die Sachen ___ Schrank. (der Schrank)', options: ['in den', 'im', 'in dem'], correctIndex: 0,
        explanation: 'legen is movement, so wohin? and the accusative.' },
      { question: 'Complete: Die Sachen liegen ___ Schrank.', options: ['in den', 'im', 'in der'], correctIndex: 1,
        explanation: 'liegen is a position, so wo? and the dative.' },
      { question: 'Which pair tells you the case?', options: ['legen/liegen, stellen/stehen', 'gehen/kommen', 'haben/sein'], correctIndex: 0,
        explanation: 'The -en verbs of putting take the accusative; the state verbs take the dative.' },
      { question: 'Complete: Der Schlüssel hängt ___ Garderobe. (die Garderobe)', options: ['an die', 'an der', 'auf die'], correctIndex: 1,
        explanation: 'hängen as a state: wo? plus the dative.' },
      { question: 'Complete: Ich hänge die Jacke ___ Garderobe.', options: ['an die', 'an der', 'in der'], correctIndex: 0,
        explanation: 'Here hängen is the action of hanging something up: wohin? plus the accusative.' },
      { question: 'Complete: Die Spielsachen lagen ___ Teppich. (der Teppich)', options: ['unter den', 'unter dem', 'unter der'], correctIndex: 1,
        explanation: 'liegen is a position: unter dem Teppich.' },
      { question: 'Complete: Stell die Mülltonne ___ Tür. (die Tür)', options: ['vor die', 'vor der', 'von der'], correctIndex: 0,
        explanation: 'stellen is movement: wohin? plus the accusative.' },
      { question: 'Complete: Meine Tasche stand ___ Tür.', options: ['neben die', 'neben der', 'neben dem'], correctIndex: 1,
        explanation: 'stehen is a position: neben der Tür.' },
      { question: 'Complete: Ich habe den Schlüssel ___ Kommode gelegt. (die Kommode)', options: ['auf die', 'auf der', 'an der'], correctIndex: 0,
        explanation: 'legen is movement, so the accusative even though the key ends up lying there.' },
      { question: 'Which nine prepositions are two-way?', options: ['an, auf, hinter, in, neben, über, unter, vor, zwischen', 'mit, nach, aus, bei, von, zu', 'durch, für, gegen, ohne, um'], correctIndex: 0,
        explanation: 'Only these nine change case. The other two lists have a fixed case.' },
      { question: 'Complete: Der Mantel hing ___ Stuhl. (der Stuhl)', options: ['über den', 'über dem', 'über der'], correctIndex: 1,
        explanation: 'hängen as a state: wo? plus the dative.' },
      { question: 'Complete: Ich komme zu spät ___ Büro. (das Büro)', options: ['im', 'ins', 'in dem'], correctIndex: 1,
        explanation: 'Arriving is movement: in das Büro, contracted to ins.' },
      { question: 'Complete: Räum bitte ___ Wohnung auf. (die Wohnung)', options: ['in die', 'in der', 'an der'], correctIndex: 1,
        explanation: 'Tidying happens inside the flat, so it is a location despite all the movement.' },
      { question: 'Complete: Die Kartons stehen ___ Wohnzimmer. (das Wohnzimmer)', options: ['ins', 'im', 'in das'], correctIndex: 1,
        explanation: 'stehen is a position: in dem, contracted to im.' },
    ],
    blanks: [
      { sentence: 'Stell den Koffer bitte hinter ___ Tür. (die Tür)', answer: 'die', explanation: 'stellen = movement → accusative; feminine accusative is die.' },
      { sentence: 'Der Koffer steht hinter ___ Tür. (die Tür)', answer: 'der', explanation: 'Position → dative; feminine dative is der.' },
      { sentence: 'Wir setzen uns zwischen ___ Fenster. (die Fenster, Plural)', answer: 'die', explanation: 'sich setzen = movement → accusative plural die.' },
      { sentence: 'Der Schlüssel liegt auf ___ Kühlschrank. (der Kühlschrank)', answer: 'dem', explanation: 'liegen = position → dative.' },
      { sentence: 'Ich lege die Sachen in ___ Schrank. (der Schrank)', answer: 'den', explanation: 'legen = movement → accusative.' },
      { sentence: 'Die Sachen liegen in ___ Schrank. (der Schrank)', answer: 'dem', explanation: 'liegen = position → dative.' },
      { sentence: 'Ich hänge die Jacke an ___ Garderobe. (die Garderobe)', answer: 'die', explanation: 'Hanging something up is movement → accusative.' },
      { sentence: 'Die Jacke hängt an ___ Garderobe. (die Garderobe)', answer: 'der', explanation: 'hängen as a state → dative.' },
      { sentence: 'Stell die Tonne vor ___ Tür. (die Tür)', answer: 'die', explanation: 'stellen = movement → accusative.' },
      { sentence: 'Meine Tasche stand neben ___ Tür. (die Tür)', answer: 'der', explanation: 'stehen = position → dative.' },
      { sentence: 'Die Spielsachen lagen unter ___ Teppich. (der Teppich)', answer: 'dem', explanation: 'liegen = position → dative.' },
      { sentence: 'Ich habe die Schuhe unter ___ Sofa gestellt. (das Sofa)', answer: 'das', explanation: 'stellen = movement → accusative.' },
      { sentence: 'Jetzt sind sie ___ Schuhschrank. (in, der Schuhschrank)', answer: 'im', explanation: 'A position: in dem → im.' },
      { sentence: 'Der Mantel hing über ___ Stuhl. (der Stuhl)', answer: 'dem', explanation: 'hängen as a state → dative.' },
      { sentence: 'Sieh mal ___ Schrank nach. (in, der Schrank)', answer: 'im', explanation: 'Looking inside is a location, not a movement.' },
      { sentence: 'Jetzt komme ich zu spät ___ Büro. (in, das Büro)', answer: 'ins', explanation: 'Arriving is movement: in das → ins.' },
      { sentence: 'Räum doch selbst mal in ___ Wohnung auf. (die Wohnung)', answer: 'der', explanation: 'The tidying happens inside the flat → dative.' },
      { sentence: 'Die Kartons stehen ___ Wohnzimmer. (in, das Wohnzimmer)', answer: 'im', explanation: 'stehen = position → dative, contracted to im.' },
      { sentence: 'Breiten Sie eine Decke auf ___ Boden aus. (der Boden)', answer: 'den', explanation: 'ausbreiten = movement → accusative.' },
    ],
    builds: [
      { prompt: 'Say: I am hanging the key next to the door.', correctAnswer: 'Ich hänge den Schlüssel neben die Tür.', explanation: 'Action verb → accusative destination.' },
      { prompt: 'Say: The key is hanging next to the door.', correctAnswer: 'Der Schlüssel hängt neben der Tür.', explanation: 'State → dative location.' },
      { prompt: 'Say: I am putting the things in the cupboard.', correctAnswer: 'Ich lege die Sachen in den Schrank.', explanation: 'legen → movement → accusative.' },
      { prompt: 'Say: The things are lying in the cupboard.', correctAnswer: 'Die Sachen liegen im Schrank.', explanation: 'liegen → position → dative.' },
      { prompt: 'Say: Put the bin in front of the door.', correctAnswer: 'Stell die Tonne vor die Tür.', explanation: 'stellen → movement → accusative.' },
      { prompt: 'Say: My bag was standing next to the door.', correctAnswer: 'Meine Tasche stand neben der Tür.', explanation: 'stehen → position → dative.' },
      { prompt: 'Say: The toys were lying under the carpet.', correctAnswer: 'Die Spielsachen lagen unter dem Teppich.', explanation: 'liegen → position → dative.' },
      { prompt: 'Say: I hung the jacket on the coat rack.', correctAnswer: 'Ich habe die Jacke an die Garderobe gehängt.', explanation: 'Hanging something up → accusative.' },
      { prompt: 'Say: Tidy up in the flat yourself.', correctAnswer: 'Räum doch selbst mal in der Wohnung auf.', explanation: 'The action happens inside the flat → dative.' },
    ],
    cards: [
      { front: 'The nine two-way prepositions', back: 'an, auf, hinter, in, neben, über, unter, vor, zwischen.' },
      { front: 'ins / im', back: 'ins = in das (accusative, going there) · im = in dem (dative, being there).' },
    ],
  },

  'a2-fixed-case-prepositions': {
    detail: [
      'These prepositions never change case, so once you know the list you never have to think about the sentence at all — you only have to recognise the word.',
      'The accusative five are often learned as a rhythm: durch, für, gegen, ohne, um. The dative seven are aus, bei, mit, nach, seit, von, zu.',
      'seit is the one that catches English speakers out: it takes dative and it is used with the present tense for something still going on. Seit einem Jahr wohne ich hier — "I have been living here for a year".',
      'nach and zu both translate as "to". nach goes with cities, countries without an article and nach Hause; zu goes with people, businesses and buildings. Ich fahre nach Berlin, but Ich fahre zum Bahnhof.',
    ],
    patterns: [
      'Accusative: durch, für, gegen, ohne, um',
      'Dative: aus, bei, mit, nach, seit, von, zu',
    ],
    tips: [
      'bei means "at someone\'s place" or "at a company": bei meiner Schwester, bei Siemens. It is not used for movement.',
      'aus means out of a container or origin (Ich komme aus Indien); von means from a person or a starting point (Das ist von meinem Chef).',
    ],
    mistakes: [
      {
        mistake: 'Ich bin seit einem Jahr hier gewohnt.',
        whyWrong: 'German uses the present tense with seit for something that is still true.',
        correctForm: 'Ich wohne seit einem Jahr hier.',
      },
      {
        mistake: 'Ich fahre nach dem Arzt.',
        whyWrong: 'nach is for cities and countries; a person or an institution takes zu.',
        correctForm: 'Ich fahre zum Arzt.',
      },
    ],
    examples: [
      { german: 'Wir laufen durch den Park.', english: 'We are walking through the park.', breakdown: 'durch + accusative, always.' },
      { german: 'Ich arbeite seit drei Monaten bei einer Bank.', english: 'I have been working at a bank for three months.', breakdown: 'seit + dative plural (Monaten), bei + dative.' },
      { german: 'Ohne meinen Ausweis komme ich nicht rein.', english: 'I cannot get in without my ID.', breakdown: 'ohne + accusative: meinen Ausweis.' },
      { german: 'Das Geschenk ist von meinen Eltern.', english: 'The present is from my parents.', breakdown: 'von + dative plural: meinen Eltern.' },
    ],
    comparisons: [
      {
        concept: 'nach Hause vs zu Hause',
        explanation: 'nach Hause is movement — Ich gehe nach Hause. zu Hause is position — Ich bin zu Hause. They are fixed expressions with no article, and swapping them is one of the most noticeable A2 slips.',
      },
    ],
    summary: [
      'Five accusative prepositions, seven dative ones — memorise the lists, not the logic.',
      'seit + dative + present tense for something still going on.',
    ],
    checks: [
      { question: 'Name the five accusative prepositions.', answer: 'durch, für, gegen, ohne, um', explanation: 'They never take dative.' },
      { question: 'Which tense goes with seit?', answer: 'Present', explanation: 'Seit zwei Jahren lerne ich Deutsch.' },
    ],
    choices: [
      {
        question: 'Which preposition takes accusative?',
        options: ['bei', 'gegen', 'seit'],
        correctIndex: 1,
        explanation: 'gegen belongs to durch, für, gegen, ohne, um.',
      },
      {
        question: 'Complete: Ich wohne bei ___ Schwester. (meine Schwester)',
        options: ['meine', 'meiner', 'meinen'],
        correctIndex: 1,
        explanation: 'bei takes dative; feminine dative of mein is meiner.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Ich fliege zu Spanien.', 'Ich fliege nach Spanien.', 'Ich fliege bei Spanien.'],
        correctIndex: 1,
        explanation: 'Countries without an article take nach.',
      },
      {
        question: 'Complete: Wir fahren um ___ Ecke. (die Ecke)',
        options: ['die', 'der', 'den'],
        correctIndex: 0,
        explanation: 'um takes accusative; feminine accusative is die.',
      },
      {
        question: 'Which is correct for "I have been learning German for two years"?',
        options: ['Ich lerne seit zwei Jahren Deutsch.', 'Ich habe seit zwei Jahre Deutsch gelernt.', 'Ich lerne für zwei Jahre Deutsch.'],
        correctIndex: 0,
        explanation: 'seit + dative plural Jahren, and the present tense because it is still going on.',
      },
    ],
    blanks: [
      { sentence: 'Das Formular ist für ___ Vermieter. (der Vermieter)', answer: 'den', explanation: 'für + accusative, masculine den.' },
      { sentence: 'Sie kommt gerade aus ___ Büro. (das Büro)', answer: 'dem', explanation: 'aus + dative, neuter dem.' },
      { sentence: 'Wir fahren mit ___ Freunden in den Urlaub. (die Freunde)', answer: 'den', explanation: 'mit + dative plural den, noun adds -n.' },
      { sentence: 'Ich bin seit ___ Woche krank. (eine Woche)', answer: 'einer', explanation: 'seit + dative; feminine dative of ein is einer.' },
    ],
    builds: [
      { prompt: 'Say: I am going home after work.', correctAnswer: 'Nach der Arbeit gehe ich nach Hause.', explanation: 'nach + dative for the time phrase; nach Hause is a fixed movement expression.' },
      { prompt: 'Say: I cannot come without my car.', correctAnswer: 'Ohne mein Auto kann ich nicht kommen.', explanation: 'ohne + accusative; das Auto is neuter so mein has no ending.' },
    ],
    cards: [
      { front: 'Accusative prepositions', back: 'durch, für, gegen, ohne, um.' },
      { front: 'Dative prepositions', back: 'aus, bei, mit, nach, seit, von, zu.' },
    ],
  },

  'a2-object-pronouns-review': {
    detail: [
      'Only three pronouns actually look different in the two cases: ich (mich/mir), du (dich/dir) and er (ihn/ihm). uns and euch are identical in both, so the real learning load is small.',
      'sie is the busiest word in German: she, her, they, them and the polite you all share it, and only the verb ending and the context separate them. Sie ruft ihn an vs. Sie rufen ihn an.',
      'A pronoun object comes before a noun object, whatever the case: Ich gebe ihm den Schlüssel, not Ich gebe den Schlüssel ihm.',
      'Pronouns replace the whole noun phrase including its article, so the case comes from the verb or preposition, not from the noun it replaced.',
    ],
    patterns: [
      'Accusative: mich, dich, ihn, sie, es, uns, euch, sie/Sie',
      'Dative: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen',
    ],
    tips: [
      'The -r ending is the dative signal for the singular: mir, dir, ihr — and ihm follows the same "extra letter" feeling.',
      'Neuter es becomes ihm in the dative, exactly like er. Das Kind → Ich helfe ihm.',
    ],
    mistakes: [
      {
        mistake: 'Ich helfe ihn.',
        whyWrong: 'helfen takes dative, so er becomes ihm rather than ihn.',
        correctForm: 'Ich helfe ihm.',
      },
      {
        mistake: 'Kannst du mir anrufen?',
        whyWrong: 'anrufen takes an accusative object, so the pronoun is mich.',
        correctForm: 'Kannst du mich anrufen?',
      },
    ],
    examples: [
      { german: 'Ich habe ihn gestern getroffen.', english: 'I met him yesterday.', breakdown: 'treffen + accusative → ihn.' },
      { german: 'Das Paket gehört ihr.', english: 'The parcel belongs to her.', breakdown: 'gehören + dative → ihr.' },
      { german: 'Wir haben ihnen die Fotos geschickt.', english: 'We sent them the photos.', breakdown: 'ihnen = dative plural, die Fotos = accusative.' },
      { german: 'Ich gebe ihm den Schlüssel.', english: 'I am giving him the key.', breakdown: 'Pronoun object before noun object.' },
    ],
    comparisons: [
      {
        concept: 'ihn and ihm',
        explanation: 'One letter apart and constantly mixed up. ihn answers wen (Ich sehe ihn) and ihm answers wem (Ich helfe ihm). Practising them against the two question words is more reliable than practising them alone.',
      },
    ],
    summary: [
      'Only ich, du and er change shape noticeably between the cases.',
      'Pronoun before noun, regardless of case.',
    ],
    checks: [
      { question: 'What is the dative of "es"?', answer: 'ihm', explanation: 'The same as the dative of er.' },
      { question: 'Accusative or dative after anrufen?', answer: 'Accusative', explanation: 'Ich rufe dich an.' },
    ],
    choices: [
      {
        question: 'Which pronoun follows "von" — "the letter is from her"?',
        options: ['von sie', 'von ihr', 'von ihre'],
        correctIndex: 1,
        explanation: 'von takes dative, and the dative of sie (she) is ihr.',
      },
      {
        question: 'Complete: Der Termin passt ___ nicht. (ich)',
        options: ['mich', 'mir', 'meiner'],
        correctIndex: 1,
        explanation: 'passen takes dative: mir.',
      },
      {
        question: 'Complete: Ich sehe ___ jeden Tag im Bus. (er)',
        options: ['ihn', 'ihm', 'er'],
        correctIndex: 0,
        explanation: 'sehen takes accusative: ihn.',
      },
      {
        question: 'Which sentence has the right word order?',
        options: ['Ich gebe den Schlüssel ihm.', 'Ich gebe ihm den Schlüssel.', 'Ich ihm gebe den Schlüssel.'],
        correctIndex: 1,
        explanation: 'A pronoun object comes before a noun object.',
      },
      {
        question: 'Complete: Können Sie ___ bitte helfen? (wir)',
        options: ['uns', 'unser', 'wir'],
        correctIndex: 0,
        explanation: 'uns is both accusative and dative — here dative after helfen.',
      },
      // ── Position der Ergänzungen: two nouns, one pronoun, two pronouns ──────
      { question: 'Two nouns: which order?', options: ['Accusative before dative', 'Dative before accusative', 'Either'], correctIndex: 1,
        explanation: 'Hast du dem Chef eine Mail geschrieben? Person first, thing second.' },
      { question: 'Two pronouns: which order?', options: ['Accusative before dative', 'Dative before accusative', 'Either'], correctIndex: 0,
        explanation: 'Hast du sie ihm geschrieben? With pronouns the order flips.' },
      { question: 'One pronoun and one noun: which comes first?', options: ['The noun', 'The pronoun', 'The dative, whichever it is'], correctIndex: 1,
        explanation: 'Hast du ihm eine Mail geschrieben? A pronoun always precedes a noun.' },
      { question: 'Pronoun and noun — which sentence is right?', options: ['Ich gebe das Buch ihm.', 'Ich gebe ihm das Buch.', 'Ich gebe das Buch zu ihm.'], correctIndex: 1,
        explanation: 'Pronoun before noun, so ihm comes first.' },
      { question: 'Two pronouns — which sentence is right?', options: ['Ich schicke sie ihm.', 'Ich schicke ihm sie.', 'Ich schicke ihn ihm.'], correctIndex: 0,
        explanation: 'Two pronouns: accusative sie first, dative ihm second.' },
      { question: 'Complete: Hat die Chefin ___ ___ genehmigt? (der Urlaub / Frau Steger)', options: ['ihn ihr', 'ihr ihn', 'sie ihm'], correctIndex: 0,
        explanation: 'Both are pronouns, so accusative ihn comes before dative ihr.' },
      { question: 'Where does a pronoun sit relative to a time phrase?', options: ['After it', 'Before it', 'It does not matter'], correctIndex: 1,
        explanation: 'Ich habe ihm gestern geschrieben — pronouns push to the front of the middle field.' },
      { question: 'Which is right: Ich habe ___ die Datei geschickt. (der Kollege)', options: ['den Kollegen', 'dem Kollegen', 'der Kollege'], correctIndex: 1,
        explanation: 'schicken takes a dative person: dem Kollegen, before the accusative thing.' },
      { question: 'Complete: Sag ___ ___ bitte! (die Wahrheit / ich)', options: ['mir sie', 'sie mir', 'mich sie'], correctIndex: 1,
        explanation: 'Two pronouns: accusative sie first, then dative mir.' },
      { question: 'Which sentence is right?', options: ['Zeig es mir!', 'Zeig mir es!', 'Zeig mich es!'], correctIndex: 0,
        explanation: 'Accusative pronoun es before the dative mir.' },
      { question: 'Complete: Ich habe ___ das Protokoll gestern geschickt. (der Chef)', options: ['den Chef', 'dem Chef', 'der Chef'], correctIndex: 1,
        explanation: 'The person is dative and comes before the accusative noun.' },
      { question: 'Which order is right with a noun and a pronoun?', options: ['Ich erkläre die Regel ihm.', 'Ich erkläre ihm die Regel.', 'Ich erkläre ihn die Regel.'], correctIndex: 1,
        explanation: 'Pronoun before noun, and erklären takes a dative person.' },
      { question: 'Complete: Hast du ___ ___ schon mitgeteilt? (die Termine / das Team)', options: ['sie dem Team', 'dem Team sie', 'sie ihm'], correctIndex: 0,
        explanation: 'The pronoun sie comes before the noun dem Team, whatever their cases.' },
      { question: 'Why does the order flip with two pronouns?', options: ['To avoid two identical words', 'Because pronouns carry old information and the shortest goes first', 'There is no reason'], correctIndex: 1,
        explanation: 'Known information moves left, and the accusative pronoun is the lighter of the two.' },
    ],
    blanks: [
      { sentence: 'Ich schicke ___ die Unterlagen morgen. (Sie)', answer: 'Ihnen', explanation: 'Polite dative: Ihnen, capitalised.' },
      { sentence: 'Wir haben ___ schon zweimal angerufen. (sie, Plural)', answer: 'sie', explanation: 'anrufen takes accusative; the plural accusative is sie.' },
      { sentence: 'Die Wohnung gefällt ___ nicht. (er)', answer: 'ihm', explanation: 'gefallen takes dative: ihm.' },
      { sentence: 'Kannst du ___ das bitte erklären? (ich)', answer: 'mir', explanation: 'erklären takes a dative person and an accusative thing.' },
      { sentence: 'Ich habe ___ Chef die Mail schon geschickt. (der Chef)', answer: 'dem', explanation: 'Dative person before accusative thing: dem Chef die Mail.' },
      { sentence: 'Ich habe sie ___ gestern geschickt. (er)', answer: 'ihm', explanation: 'Two pronouns: accusative sie first, dative ihm second.' },
      { sentence: 'Zeig ___ das Foto bitte mal! (ich)', answer: 'mir', explanation: 'Pronoun before noun, and zeigen takes a dative person.' },
      { sentence: 'Zeig es ___ bitte mal! (ich)', answer: 'mir', explanation: 'With two pronouns the accusative es comes first.' },
      { sentence: 'Die Chefin hat ihn ___ genehmigt. (sie, Singular)', answer: 'ihr', explanation: 'Accusative ihn before dative ihr.' },
      { sentence: 'Hast du ___ die Termine schon mitgeteilt? (das Team)', answer: 'dem', explanation: 'mitteilen takes a dative person: dem Team.' },
      { sentence: 'Ich erkläre ___ die Regel gern noch einmal. (du)', answer: 'dir', explanation: 'Pronoun before noun; erklären takes the dative.' },
      { sentence: 'Kannst du ___ dem Kollegen bitte erklären? (die Aufgabe)', answer: 'sie', explanation: 'The pronoun sie comes before the noun dem Kollegen.' },
      { sentence: 'Ich habe ___ gestern das Protokoll geschickt. (er)', answer: 'ihm', explanation: 'Pronoun first, then the accusative noun.' },
      { sentence: 'Sag ___ bitte die Wahrheit! (ich)', answer: 'mir', explanation: 'Dative pronoun before the accusative noun.' },
      { sentence: 'Sag sie ___ bitte! (ich)', answer: 'mir', explanation: 'Two pronouns: accusative sie, then dative mir.' },
      { sentence: 'Hat die Firma ___ die Rechnung schon geschickt? (Sie, höflich)', answer: 'Ihnen', explanation: 'Polite dative is Ihnen, capitalised.' },
      { sentence: 'Wir haben ___ das Zimmer gestern gezeigt. (die Gäste)', answer: 'den', explanation: 'Dative plural takes -n: den Gästen — here the article is den.' },
      { sentence: 'Ich bringe ___ morgen mit. (es)', answer: 'es', explanation: 'A single accusative pronoun sits right after the verb.' },
      { sentence: 'Der Kollege hat ___ die Datei noch nicht geschickt. (wir)', answer: 'uns', explanation: 'uns covers both cases; after schicken it is dative.' },
    ],
    builds: [
      { prompt: 'Say: I will call you (informal) tomorrow.', correctAnswer: 'Ich rufe dich morgen an.', explanation: 'anrufen + accusative, prefix at the end.' },
      { prompt: 'Say: Can you send me the address?', correctAnswer: 'Kannst du mir die Adresse schicken?', explanation: 'mir dative, die Adresse accusative, infinitive last.' },
      { prompt: 'Say: I sent the boss the email. (two nouns)', correctAnswer: 'Ich habe dem Chef die Mail geschickt.', explanation: 'Dative before accusative.' },
      { prompt: 'Say: I sent it to him. (two pronouns)', correctAnswer: 'Ich habe sie ihm geschickt.', explanation: 'Accusative pronoun first, then the dative.' },
      { prompt: 'Say: Show me the photo.', correctAnswer: 'Zeig mir das Foto!', explanation: 'Pronoun before noun.' },
      { prompt: 'Say: Show it to me.', correctAnswer: 'Zeig es mir!', explanation: 'Two pronouns, so the accusative goes first.' },
      { prompt: 'Say: Have you told the team the dates yet?', correctAnswer: 'Hast du dem Team die Termine schon mitgeteilt?', explanation: 'mitteilen: dative person, accusative thing.' },
      { prompt: 'Say: I will explain the rule to you again.', correctAnswer: 'Ich erkläre dir die Regel noch einmal.', explanation: 'Pronoun dir before the noun die Regel.' },
      { prompt: 'Say: The boss approved it for her.', correctAnswer: 'Die Chefin hat ihn ihr genehmigt.', explanation: 'Accusative ihn before dative ihr.' },
    ],
    cards: [
      { front: 'ihn or ihm?', back: 'ihn answers wen (accusative) · ihm answers wem (dative).' },
      { front: 'Pronoun and noun objects together', back: 'Pronoun first: Ich gebe ihm den Schlüssel.' },
    ],
  },

  'a2-possessives-cases': {
    detail: [
      'There are nine possessives — mein, dein, sein, ihr, sein, unser, euer, ihr, Ihr — and exactly one ending set for all of them, the same one ein and kein use.',
      'sein and ihr are chosen by the owner, not by the thing owned. Die Frau und ihr Auto, der Mann und sein Auto — the car does not change anything.',
      'euer loses its second e when an ending is added: euer Auto but eure Wohnung, euren Schlüssel. unser keeps its e: unsere Wohnung, unseren Schlüssel.',
      'The masculine nominative and the neuter are the two places where the possessive has no ending at all, which is why mein Termin (nominative) and meinen Termin (accusative) are so easy to confuse.',
    ],
    patterns: [
      'Masculine: mein / meinen / meinem — Feminine: meine / meine / meiner',
      'Neuter: mein / mein / meinem — Plural: meine / meine / meinen',
    ],
    tips: [
      'Decide the owner first, then the case. Owner picks the word (sein or ihr), case picks the ending.',
      'If you can say the sentence with kein instead, the ending is identical — kein is a free check on your possessive.',
    ],
    mistakes: [
      {
        mistake: 'Die Frau sucht seinen Schlüssel.',
        whyWrong: 'The owner is a woman, so the possessive is ihr, not sein.',
        correctForm: 'Die Frau sucht ihren Schlüssel.',
      },
      {
        mistake: 'Ich fahre mit meine Kollegin.',
        whyWrong: 'mit forces dative, and the feminine dative ending is -er.',
        correctForm: 'Ich fahre mit meiner Kollegin.',
      },
    ],
    examples: [
      { german: 'Hast du deinen Ausweis dabei?', english: 'Do you have your ID with you?', breakdown: 'der Ausweis, accusative → deinen.' },
      { german: 'Wir fahren mit unserem Auto.', english: 'We are going in our car.', breakdown: 'mit + dative neuter → unserem.' },
      { german: 'Sie schreibt ihrer Chefin eine Mail.', english: 'She is writing her boss an email.', breakdown: 'Feminine dative recipient → ihrer.' },
      { german: 'Wo sind eure Sachen?', english: 'Where are your things?', breakdown: 'euer drops the second e before an ending: eure.' },
    ],
    comparisons: [
      {
        concept: 'ihr, ihre and Ihr',
        explanation: 'ihr can mean her or their, and capitalised Ihr means your (polite). Only capitalisation separates the polite form in writing, so in an email the capital letter carries real meaning: Ihre Unterlagen vs. ihre Unterlagen.',
      },
    ],
    summary: [
      'One ending set for all nine possessives, identical to ein and kein.',
      'Owner decides the word; case decides the ending.',
    ],
    checks: [
      { question: 'What is the plural of euer before a noun, e.g. "your things"?', answer: 'eure Sachen', explanation: 'euer drops the second e when it takes an ending.' },
      { question: 'A woman and her car — sein or ihr?', answer: 'ihr Auto', explanation: 'The owner decides, not the noun.' },
    ],
    choices: [
      {
        question: 'Complete: Sie fährt mit ___ Fahrrad zur Arbeit. (ihr, das Fahrrad)',
        options: ['ihrem', 'ihren', 'ihrer'],
        correctIndex: 0,
        explanation: 'mit takes dative and das Fahrrad is neuter → ihrem.',
      },
      {
        question: 'Complete: Der Mann sucht ___ Tochter.',
        options: ['seine', 'ihre', 'seinen'],
        correctIndex: 0,
        explanation: 'The owner is male → sein; die Tochter is feminine accusative → seine.',
      },
      {
        question: 'Complete: Ich schreibe ___ Bruder eine Nachricht. (mein)',
        options: ['meinen', 'meinem', 'meiner'],
        correctIndex: 1,
        explanation: 'The brother receives the message → masculine dative meinem.',
      },
      {
        question: 'Which is correct?',
        options: ['Wo ist euer Wohnung?', 'Wo ist eure Wohnung?', 'Wo ist euren Wohnung?'],
        correctIndex: 1,
        explanation: 'die Wohnung is feminine nominative → eure, with the second e dropped.',
      },
      {
        question: 'Complete: Können Sie bitte ___ Namen buchstabieren? (polite)',
        options: ['ihren', 'Ihren', 'Ihrem'],
        correctIndex: 1,
        explanation: 'Polite Ihr is capitalised; der Name is masculine accusative → Ihren.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe ___ Termin vergessen. (mein)', answer: 'meinen', explanation: 'der Termin, accusative after haben → meinen.' },
      { sentence: 'Sie wohnt bei ___ Eltern. (ihre Eltern)', answer: 'ihren', explanation: 'bei + dative plural → ihren.' },
      { sentence: 'Das ist ___ Fahrrad. (mein — nominative, das Fahrrad)', answer: 'mein', explanation: 'Neuter nominative takes no ending.' },
      { sentence: 'Wir danken ___ Kollegen für die Hilfe. (unsere Kollegen)', answer: 'unseren', explanation: 'danken + dative plural → unseren.' },
    ],
    builds: [
      { prompt: 'Say: I am looking for my keys.', correctAnswer: 'Ich suche meine Schlüssel.', explanation: 'Plural accusative → meine.' },
      { prompt: 'Say: She is talking to her landlady.', correctAnswer: 'Sie spricht mit ihrer Vermieterin.', explanation: 'mit + feminine dative → ihrer.' },
    ],
    cards: [
      { front: 'How many possessive ending sets are there?', back: 'One — shared by mein, dein, sein, ihr, unser, euer, Ihr, ein and kein.' },
      { front: 'euer + ending', back: 'Drops the second e: eure Wohnung, euren Schlüssel.' },
    ],
  },

  'a2-adjective-endings-cases-intro': {
    detail: [
      'An adjective only takes an ending when it stands in front of a noun. After sein, werden or bleiben it stays bare: Der Kaffee ist frisch, but frischer Kaffee.',
      'The system runs on one idea: the case signal has to appear once. If the article already shows it (der, dem, den), the adjective can relax and take -e or -en. If there is no article, the adjective has to carry the signal itself.',
      'After der-words the endings are only ever -e or -en, and -e appears in just five slots: masculine nominative and the feminine and neuter nominative and accusative. Everything else is -en.',
      'After ein-words the adjective has to fill the three gaps where ein has no ending of its own: ein neuer Vertrag, ein gutes Buch, and the feminine ein e — eine gute Idee.',
    ],
    patterns: [
      'der + adjective: -e in five slots, -en everywhere else',
      'ein + adjective: -er (masc. nom.), -es (neut.), -e (fem.), -en elsewhere',
    ],
    tips: [
      'Everything in the dative and everything in the plural after an article ends in -en. That single sentence covers close to half of all cases.',
      'Say the article and adjective as one block — den neuen Vertrag, mit dem netten Kollegen — so the ending is learned as sound, not as a table lookup.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe einen neues Auto.',
        whyWrong: 'das Auto is neuter, so the article is ein, not einen, and the adjective takes -es.',
        correctForm: 'Ich habe ein neues Auto.',
      },
      {
        mistake: 'Wir sprechen mit dem nette Nachbarn.',
        whyWrong: 'Every adjective in the dative ends in -en.',
        correctForm: 'Wir sprechen mit dem netten Nachbarn.',
      },
    ],
    examples: [
      { german: 'Ich suche eine günstige Wohnung.', english: 'I am looking for an affordable flat.', breakdown: 'Feminine accusative after ein-word → -e.' },
      { german: 'Das ist ein guter Vorschlag.', english: 'That is a good suggestion.', breakdown: 'Masculine nominative after ein → the adjective carries the signal: -er.' },
      { german: 'Wir wohnen in einem ruhigen Viertel.', english: 'We live in a quiet neighbourhood.', breakdown: 'Dative → -en, as always.' },
      { german: 'Sie trinkt gern schwarzen Kaffee.', english: 'She likes drinking black coffee.', breakdown: 'No article at all, masculine accusative → the adjective takes the article ending: -en.' },
    ],
    comparisons: [
      {
        concept: 'ein guter Vertrag vs der gute Vertrag',
        explanation: 'ein shows nothing, so the adjective has to say "masculine nominative" with -er. der already says it, so the adjective drops to -e. The information is the same; only the word carrying it moves.',
      },
    ],
    summary: [
      'No ending after sein, werden or bleiben.',
      'Dative and plural after an article are always -en.',
    ],
    checks: [
      { question: 'Does "Der Vertrag ist neu" need an ending on neu?', answer: 'No', explanation: 'The adjective comes after sein, so it stays bare.' },
      { question: 'What ending do all dative adjectives take after an article?', answer: '-en', explanation: 'mit dem netten Kollegen, in einer neuen Wohnung.' },
    ],
    choices: [
      {
        question: 'Which phrase is correct for "a new contract" (der Vertrag)?',
        options: ['ein neuer Vertrag', 'ein neues Vertrag', 'ein neuen Vertrag'],
        correctIndex: 0,
        explanation: 'der Vertrag is masculine nominative, and ein shows nothing, so the adjective takes -er.',
      },
      {
        question: 'Complete: Wir wohnen in einer ___ Wohnung. (klein)',
        options: ['kleine', 'kleinen', 'kleiner'],
        correctIndex: 1,
        explanation: 'Dative always takes -en.',
      },
      {
        question: 'Which is correct?',
        options: ['Ich habe ein gutes Wörterbuch.', 'Ich habe ein guter Wörterbuch.', 'Ich habe einen gutes Wörterbuch.'],
        correctIndex: 0,
        explanation: 'das Wörterbuch is neuter; ein has no ending so the adjective takes -es.',
      },
      {
        question: 'Complete: Ich möchte den ___ Termin verschieben. (früh)',
        options: ['frühe', 'frühen', 'früher'],
        correctIndex: 1,
        explanation: 'Masculine accusative after a der-word takes -en.',
      },
      {
        question: 'Which sentence needs NO adjective ending?',
        options: ['Das ist ein ___ Auto.', 'Der Kaffee ist ___.', 'Ich kaufe den ___ Wagen.'],
        correctIndex: 1,
        explanation: 'After sein the adjective stands alone and stays bare.',
      },
    ],
    blanks: [
      { sentence: 'Ich brauche eine ___ Wohnung. (ruhig)', answer: 'ruhige', explanation: 'Feminine accusative after ein-word → -e.' },
      { sentence: 'Wir sprechen mit dem ___ Kollegen. (neu)', answer: 'neuen', explanation: 'Dative → -en.' },
      { sentence: 'Das ist ein ___ Angebot. (gut, das Angebot)', answer: 'gutes', explanation: 'Neuter after ein → -es.' },
      { sentence: 'Er trinkt jeden Morgen ___ Kaffee. (schwarz, no article)', answer: 'schwarzen', explanation: 'Masculine accusative with no article: the adjective takes the article ending -en.' },
    ],
    builds: [
      { prompt: 'Say: I am looking for a cheap flat.', correctAnswer: 'Ich suche eine günstige Wohnung.', explanation: 'Feminine accusative after ein-word → -e.' },
      { prompt: 'Say: We live in a quiet street.', correctAnswer: 'Wir wohnen in einer ruhigen Straße.', explanation: 'Dative after in (location) → -en.' },
    ],
    cards: [
      { front: 'When does an adjective take no ending?', back: 'After sein, werden and bleiben: Der Kaffee ist frisch.' },
      { front: 'The one rule that covers the most cases', back: 'Dative and plural after an article are always -en.' },
    ],
  },
};
