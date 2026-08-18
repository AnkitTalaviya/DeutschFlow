import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for the Word Order and Adjectives categories.
 *
 * Word order is the part of A2 that makes a learner sound foreign even when
 * every word is right, so the drills here are almost all "which sentence is
 * built correctly" rather than "which word is missing". denn and weil mean the
 * same thing and behave differently; that contrast does more work than either
 * connector explained alone.
 */
export const a2DepthWordOrder: A2DepthMap = {
  'a2-main-clause-v2': {
    detail: [
      'The rule is about position, not about words. Whatever stands in position 1 — subject, time, place, object, even a whole subordinate clause — the conjugated verb comes straight after it.',
      'Only one element may stand in front of the verb. Am Montag um acht is a single time element; Am Montag, um acht Uhr, ich would be three, and the sentence collapses.',
      'A subordinate clause can itself fill position 1, and then the main verb still comes next: Weil ich krank bin, bleibe ich zu Hause. Two verbs meet in the middle, separated by a comma.',
      'Moving something to position 1 is how German emphasises. Den Vertrag unterschreibe ich morgen puts the contract in focus without changing a single word of meaning.',
      'Only the conjugated verb is fixed in position 2. Infinitives, participles and separable prefixes all go to the end.',
    ],
    patterns: [
      'Position 1 (one element) + conjugated verb + subject + rest',
      'Subordinate clause in position 1: Weil …, verb + subject',
    ],
    tips: [
      'Count the elements before the verb. If you can answer more than one question (when? and who?) from them, you have too many.',
      'When you move a time phrase to the front, the subject has to jump behind the verb — it does not stay put.',
    ],
    mistakes: [
      {
        mistake: 'Heute ich arbeite von zu Hause.',
        whyWrong: 'Heute already occupies position 1, so the verb must come next and ich moves behind it.',
        correctForm: 'Heute arbeite ich von zu Hause.',
      },
      {
        mistake: 'Weil ich krank bin, ich bleibe zu Hause.',
        whyWrong: 'The weil-clause is position 1, so the main clause has to start with its verb.',
        correctForm: 'Weil ich krank bin, bleibe ich zu Hause.',
      },
    ],
    examples: [
      { german: 'Den Termin verschiebe ich auf Freitag.', english: 'I am moving the appointment to Friday.', breakdown: 'The object stands in position 1 for emphasis; the verb still comes second.' },
      { german: 'Weil der Zug Verspätung hat, komme ich später.', english: 'Because the train is delayed, I will be late.', breakdown: 'Subordinate clause in position 1, main verb straight after the comma.' },
      { german: 'Am nächsten Montag beginnt der Kurs.', english: 'The course starts next Monday.', breakdown: 'Four words, one time element.' },
      { german: 'Deshalb nehme ich heute den Bus.', english: 'That is why I am taking the bus today.', breakdown: 'deshalb is an adverb in position 1, so the verb follows it.' },
    ],
    comparisons: [
      {
        concept: 'German V2 vs English word order',
        explanation: 'English can stack several things before the verb: "Tomorrow, after work, I will call you." German allows exactly one, so the same sentence becomes Morgen rufe ich dich nach der Arbeit an.',
      },
    ],
    summary: [
      'One element before the verb, never two.',
      'A whole subordinate clause counts as one element.',
    ],
    checks: [
      { question: 'How many elements may stand before the conjugated verb?', answer: 'One', explanation: 'However many words that element contains.' },
      { question: 'What follows a subordinate clause in position 1?', answer: 'The main clause verb', explanation: 'Wenn ich Zeit habe, rufe ich dich an.' },
    ],
    choices: [
      {
        question: 'Which sentence follows the V2 rule?',
        options: ['Nach der Arbeit ich gehe einkaufen.', 'Nach der Arbeit gehe ich einkaufen.', 'Ich nach der Arbeit gehe einkaufen.'],
        correctIndex: 1,
        explanation: 'The time phrase is position 1, so the verb is next and the subject third.',
      },
      {
        question: 'Which sentence is correct after a weil-clause?',
        options: ['Weil es regnet, ich bleibe zu Hause.', 'Weil es regnet, bleibe ich zu Hause.', 'Weil es regnet, zu Hause bleibe ich.'],
        correctIndex: 1,
        explanation: 'The subordinate clause fills position 1, so the main verb comes immediately after the comma.',
      },
      {
        question: 'Which element is in position 1 of "Den Vertrag unterschreibe ich morgen"?',
        options: ['ich', 'Den Vertrag', 'morgen'],
        correctIndex: 1,
        explanation: 'The object has been moved forward for emphasis.',
      },
      {
        question: 'Which sentence has TWO elements before the verb, and is therefore wrong?',
        options: ['Morgen früh fahre ich nach Köln.', 'Morgen ich fahre nach Köln.', 'Nach Köln fahre ich morgen.'],
        correctIndex: 1,
        explanation: 'Morgen and ich both stand before fahre.',
      },
      {
        question: 'What stands in position 2 of a main clause?',
        options: ['The subject', 'The conjugated verb', 'The object'],
        correctIndex: 1,
        explanation: 'Only the conjugated verb is fixed there.',
      },
    ],
    blanks: [
      { sentence: 'Am Wochenende ___ wir meine Eltern. (besuchen)', answer: 'besuchen', explanation: 'Time phrase in position 1, verb second, subject third.' },
      { sentence: 'Weil ich Fieber habe, ___ ich heute zu Hause. (bleiben)', answer: 'bleibe', explanation: 'The main clause starts with its verb after a fronted weil-clause.' },
      { sentence: 'Deshalb ___ ich den Termin verschieben. (müssen)', answer: 'muss', explanation: 'deshalb is position 1, so the modal comes second.' },
      { sentence: 'Den Antrag ___ ich schon gestern abgeschickt. (haben)', answer: 'habe', explanation: 'The object is fronted; the helper still takes position 2.' },
    ],
    builds: [
      { prompt: 'Say: Tomorrow I am going to the town hall.', correctAnswer: 'Morgen gehe ich zum Rathaus.', explanation: 'Time in position 1, verb second, subject third.' },
      { prompt: 'Say: Because I am ill, I am staying at home.', correctAnswer: 'Weil ich krank bin, bleibe ich zu Hause.', explanation: 'Subordinate clause first, then the main verb.' },
    ],
    cards: [
      { front: 'The V2 rule in one line', back: 'Exactly one element before the conjugated verb — subject, time, object or a whole clause.' },
      { front: 'After a fronted weil-clause', back: 'The main clause begins with its verb: Weil …, bleibe ich zu Hause.' },
    ],
  },

  'a2-inversion-time-place': {
    detail: [
      'Inversion is not a special rule — it is the V2 rule seen from the other side. Nothing extra happens; the subject simply has nowhere else to go once the verb is in position 2.',
      'Inside the middle of the sentence the neutral order is time, then reason, then manner, then place: Ich fahre morgen wegen des Termins mit dem Bus in die Stadt.',
      'Pronouns break that order and move as far forward as they can, right after the verb: Ich habe ihn gestern angerufen, not Ich habe gestern ihn angerufen.',
      'Fronting a place or an object is a choice, not an obligation. Ich warte am Bahnhof and Am Bahnhof warte ich are both correct; the second puts the station in focus.',
      'The subject can move a long way back if a pronoun object comes first: Gestern hat mir mein Kollege geholfen.',
    ],
    patterns: [
      'Fronted element + verb + subject + rest',
      'Middle field default: time – reason – manner – place',
      'Pronouns first, right after the conjugated verb',
    ],
    tips: [
      'If the sentence starts with anything other than the subject, check that the subject is behind the verb before you finish speaking.',
      'Never front two things at once — pick the one you want to stress.',
    ],
    mistakes: [
      {
        mistake: 'Im Büro ich trinke viel Kaffee.',
        whyWrong: 'The place phrase is in position 1, so the verb comes next.',
        correctForm: 'Im Büro trinke ich viel Kaffee.',
      },
      {
        mistake: 'Ich fahre mit dem Bus morgen zur Arbeit.',
        whyWrong: 'Time normally comes before manner in the middle field.',
        correctForm: 'Ich fahre morgen mit dem Bus zur Arbeit.',
      },
    ],
    examples: [
      { german: 'Um acht fährt mein Zug ab.', english: 'My train leaves at eight.', breakdown: 'Time fronted, verb second, subject third, prefix last.' },
      { german: 'Gestern hat mir mein Kollege geholfen.', english: 'My colleague helped me yesterday.', breakdown: 'The pronoun mir jumps in front of the subject.' },
      { german: 'Am Bahnhof wartet meine Schwester auf uns.', english: 'My sister is waiting for us at the station.', breakdown: 'Place fronted for emphasis.' },
      { german: 'Heute Abend möchte ich zu Hause bleiben.', english: 'I would like to stay at home this evening.', breakdown: 'Time fronted, modal second, infinitive last.' },
    ],
    comparisons: [
      {
        concept: 'Ich warte am Bahnhof vs Am Bahnhof warte ich',
        explanation: 'Both are correct and mean the same. The second answers "and where do you wait?" — fronting is how German points at the new information, the way English uses stress in the voice.',
      },
    ],
    summary: [
      'Inversion is just V2 with something other than the subject in front.',
      'Time before place; pronouns before everything else in the middle.',
    ],
    checks: [
      { question: 'Where does the subject go when a time phrase is fronted?', answer: 'Directly after the conjugated verb', explanation: 'Morgen fahre ich nach Köln.' },
      { question: 'Time or place first in the middle field?', answer: 'Time', explanation: 'Ich fahre morgen nach Berlin.' },
    ],
    choices: [
      {
        question: 'Which sentence orders the middle field normally?',
        options: ['Ich fahre nach Berlin morgen.', 'Ich fahre morgen nach Berlin.', 'Ich morgen fahre nach Berlin.'],
        correctIndex: 1,
        explanation: 'Time comes before place.',
      },
      {
        question: 'Complete: Nach dem Kurs ___ wir noch einen Kaffee.',
        options: ['trinken', 'wir trinken', 'trinkt'],
        correctIndex: 0,
        explanation: 'The time phrase is position 1, so the verb is second and wir third.',
      },
      {
        question: 'Where does the pronoun "ihn" go?',
        options: ['Ich habe gestern ihn gesehen.', 'Ich habe ihn gestern gesehen.', 'Ich ihn habe gestern gesehen.'],
        correctIndex: 1,
        explanation: 'Pronouns move as far forward in the middle field as they can.',
      },
      {
        question: 'Which sentence is wrong?',
        options: ['Im Sommer fahren wir nach Italien.', 'Wir fahren im Sommer nach Italien.', 'Im Sommer wir fahren nach Italien.'],
        correctIndex: 2,
        explanation: 'Two elements stand before the verb.',
      },
      {
        question: 'Why would you start a sentence with "Am Bahnhof"?',
        options: ['It is grammatically required', 'To put the place in focus', 'Because place always comes first'],
        correctIndex: 1,
        explanation: 'Fronting is how German highlights information.',
      },
    ],
    blanks: [
      { sentence: 'Um sieben Uhr ___ der Zug ab. (abfahren)', answer: 'fährt', explanation: 'Verb second, prefix last.' },
      { sentence: 'Nach dem Essen ___ wir den Vermieter an. (anrufen)', answer: 'rufen', explanation: 'Time fronted, subject after the verb.' },
      { sentence: 'Im Büro ___ ich meistens ruhiger arbeiten. (können)', answer: 'kann', explanation: 'Place fronted, modal second, infinitive last.' },
      { sentence: 'Gestern ___ mir meine Nachbarin geholfen. (haben)', answer: 'hat', explanation: 'The dative pronoun mir stands in front of the subject.' },
    ],
    builds: [
      { prompt: 'Say: After work I buy bread.', correctAnswer: 'Nach der Arbeit kaufe ich Brot.', explanation: 'Time fronted, verb second, subject third.' },
      { prompt: 'Say: Tomorrow I am going to the doctor by bus.', correctAnswer: 'Morgen fahre ich mit dem Bus zum Arzt.', explanation: 'Time fronted; manner before place in the middle field.' },
    ],
    cards: [
      { front: 'Middle field default order', back: 'Time – reason – manner – place (TeKaMoLo).' },
      { front: 'Where do pronouns sit?', back: 'As early as possible: Gestern hat mir mein Kollege geholfen.' },
    ],
  },

  'a2-subordinate-clauses': {
    detail: [
      'The A2 set is weil (reason), dass (that), wenn (if/whenever), ob (whether), obwohl (although), als (when, one past event) and damit (so that).',
      'The conjugated verb goes to the very end. With a modal, the modal is last: …, weil ich früh aufstehen muss. With the Perfekt, the helper is last: …, weil ich lange gearbeitet habe.',
      'A separable verb rejoins its prefix in a subordinate clause: …, dass der Zug um acht ankommt.',
      'wenn and als both translate as "when". als is for a single completed past event (Als ich in Berlin ankam …); wenn is for the present, the future, or a repeated past habit (Immer wenn ich in Berlin war …).',
      'ob is "whether" and only appears after verbs of asking or not knowing: Ich weiß nicht, ob er kommt. It is never interchangeable with wenn.',
      'A comma always separates the two clauses — this one is not optional in German.',
    ],
    patterns: [
      'Main clause, + connector + … + verb (very end)',
      'Connector + … + verb, + main verb + subject',
      'Modal or helper goes last of all: …, weil ich arbeiten muss',
    ],
    tips: [
      'Say the whole subordinate clause in your head before you speak it, so you know which verb has to land at the end.',
      'weil sends the verb to the end; denn does not. If you are unsure mid-sentence, denn is the safer escape.',
    ],
    mistakes: [
      {
        mistake: 'Ich bleibe zu Hause, weil ich bin krank.',
        whyWrong: 'weil is subordinating, so the conjugated verb has to go to the end.',
        correctForm: 'Ich bleibe zu Hause, weil ich krank bin.',
      },
      {
        mistake: 'Ich weiß nicht, wenn er kommt.',
        whyWrong: 'This means "whether", which is ob. wenn would mean "if/when".',
        correctForm: 'Ich weiß nicht, ob er kommt.',
      },
    ],
    examples: [
      { german: 'Ich kann nicht kommen, weil ich arbeiten muss.', english: 'I cannot come because I have to work.', breakdown: 'The modal muss lands at the very end.' },
      { german: 'Sie sagt, dass sie den Termin vergessen hat.', english: 'She says she forgot the appointment.', breakdown: 'Perfekt in a dass-clause: participle then helper.' },
      { german: 'Als ich in Deutschland ankam, sprach ich kein Wort Deutsch.', english: 'When I arrived in Germany, I did not speak a word of German.', breakdown: 'als for a single past event.' },
      { german: 'Obwohl es regnet, gehe ich zum Kurs.', english: 'Although it is raining, I am going to the course.', breakdown: 'Fronted subordinate clause, so the main verb follows the comma.' },
    ],
    comparisons: [
      {
        concept: 'weil and denn',
        explanation: 'They mean exactly the same thing and are built in opposite ways: Ich bleibe zu Hause, weil ich krank bin vs. Ich bleibe zu Hause, denn ich bin krank. weil is far more common in speech, but denn is a useful fallback because it needs no reordering.',
      },
    ],
    summary: [
      'The conjugated verb goes last — the modal or helper last of all.',
      'als = one past event, wenn = present, future or repeated past, ob = whether.',
    ],
    checks: [
      { question: 'Where does the verb go after weil?', answer: 'At the very end of that clause', explanation: '…, weil ich krank bin.' },
      { question: 'als or wenn for "when I arrived in Germany"?', answer: 'als', explanation: 'A single completed event in the past.' },
    ],
    choices: [
      {
        question: 'Which weil-clause is built correctly?',
        options: ['…, weil ich muss früh aufstehen.', '…, weil ich früh aufstehen muss.', '…, weil früh ich aufstehen muss.'],
        correctIndex: 1,
        explanation: 'The modal is the conjugated verb, so it goes last of all.',
      },
      {
        question: 'Complete: Ich frage ihn, ___ er Zeit hat.',
        options: ['wenn', 'ob', 'dass'],
        correctIndex: 1,
        explanation: 'ob = whether, after a verb of asking.',
      },
      {
        question: 'Which sentence uses als correctly?',
        options: ['Als ich jeden Tag zur Schule ging, …', 'Als ich letztes Jahr nach Berlin zog, …', 'Als ich morgen ankomme, …'],
        correctIndex: 1,
        explanation: 'als is for a single completed past event.',
      },
      {
        question: 'Complete: Ich hoffe, dass der Zug pünktlich ___.',
        options: ['ankommt', 'kommt an', 'an kommt'],
        correctIndex: 0,
        explanation: 'A separable verb rejoins its prefix at the end of a subordinate clause.',
      },
      {
        question: 'Which is correct?',
        options: ['…, dass er den Termin vergessen hat.', '…, dass er hat den Termin vergessen.', '…, dass hat er den Termin vergessen.'],
        correctIndex: 0,
        explanation: 'Participle first, then the conjugated helper, right at the end.',
      },
    ],
    blanks: [
      { sentence: 'Ich komme später, weil der Bus Verspätung ___. (haben)', answer: 'hat', explanation: 'Conjugated verb at the end of the weil-clause.' },
      { sentence: 'Wenn ich Zeit ___, besuche ich dich. (haben)', answer: 'habe', explanation: 'Verb last in the wenn-clause; the main clause then starts with its verb.' },
      { sentence: 'Ich weiß nicht, ob der Schalter noch offen ___. (sein)', answer: 'ist', explanation: 'ob = whether; verb at the end.' },
      { sentence: 'Sie sagt, dass sie den Antrag schon abgeschickt ___. (haben)', answer: 'hat', explanation: 'In the Perfekt the helper lands right at the end.' },
    ],
    builds: [
      { prompt: 'Say: I am staying at home because I have to work.', correctAnswer: 'Ich bleibe zu Hause, weil ich arbeiten muss.', explanation: 'The modal goes last in the weil-clause.' },
      { prompt: 'Say: I do not know whether he is coming.', correctAnswer: 'Ich weiß nicht, ob er kommt.', explanation: 'ob for "whether", verb at the end.' },
    ],
    cards: [
      { front: 'What lands at the very end of a subordinate clause?', back: 'The conjugated verb — and if there is a modal or helper, that one.' },
      { front: 'als, wenn or ob?', back: 'als = one past event · wenn = present/future/repeated · ob = whether.' },
    ],
  },

  'a2-sentence-brackets': {
    detail: [
      'The bracket is the single most useful picture of a German sentence: something opens it early, something closes it late, and everything else lives in between.',
      'Four things close the bracket: an infinitive after a modal, a participle in the Perfekt, a separable prefix, and an infinitive after werden.',
      'The longer the middle, the further apart the two halves stand — and German speakers happily hold a bracket open for a whole line: Ich habe gestern nach der Arbeit noch schnell im Supermarkt eingekauft.',
      'In a subordinate clause the bracket collapses: both halves end up together at the end, with the conjugated verb last: …, weil ich im Supermarkt eingekauft habe.',
      'Nothing may follow the closing half in a main clause, with one common exception: a comparison with als or wie can trail after it. Ich habe mehr bezahlt als erwartet.',
    ],
    patterns: [
      'Modal: muss … gehen · Perfekt: habe … gekauft',
      'Separable: rufe … an · Future: werde … schicken',
      'Subordinate clause: … gekauft habe (both halves together, at the end)',
    ],
    tips: [
      'Decide the closing word before you start speaking. If you know the sentence ends in anrufen, the middle can be as long as you like.',
      'If you find yourself adding words after the participle, stop — they belong before it.',
    ],
    mistakes: [
      {
        mistake: 'Ich habe eingekauft im Supermarkt.',
        whyWrong: 'The participle closes the bracket, so the place phrase has to come before it.',
        correctForm: 'Ich habe im Supermarkt eingekauft.',
      },
      {
        mistake: 'Ich muss gehen morgen zum Amt.',
        whyWrong: 'The infinitive closes the bracket and everything else sits inside it.',
        correctForm: 'Ich muss morgen zum Amt gehen.',
      },
    ],
    examples: [
      { german: 'Ich werde dir die Unterlagen morgen früh schicken.', english: 'I will send you the documents tomorrow morning.', breakdown: 'werde opens, schicken closes.' },
      { german: 'Sie ruft nach dem Termin ihre Mutter an.', english: 'She calls her mother after the appointment.', breakdown: 'ruft opens, an closes.' },
      { german: 'Wir haben den Vertrag gestern zusammen durchgelesen.', english: 'We read through the contract together yesterday.', breakdown: 'haben opens, durchgelesen closes.' },
      { german: 'Ich bin müde, weil ich lange gearbeitet habe.', english: 'I am tired because I worked late.', breakdown: 'In the subordinate clause both halves sit together at the end.' },
    ],
    comparisons: [
      {
        concept: 'Bracket in a main clause vs a subordinate clause',
        explanation: 'Main clause: Ich habe den Antrag abgeschickt — the two halves are far apart. Subordinate: …, dass ich den Antrag abgeschickt habe — they sit side by side at the end, with the conjugated part last.',
      },
    ],
    summary: [
      'Something opens the bracket early, something closes it at the end.',
      'In a subordinate clause the two halves join up at the end.',
    ],
    checks: [
      { question: 'What closes the bracket in "Ich werde dich anrufen"?', answer: 'anrufen', explanation: 'The infinitive after werden.' },
      { question: 'What happens to the bracket in a dass-clause?', answer: 'Both halves move to the end, conjugated verb last', explanation: '…, dass ich dich angerufen habe.' },
    ],
    choices: [
      {
        question: 'Which sentence keeps the bracket correctly?',
        options: ['Ich habe gekauft ein neues Handy.', 'Ich habe ein neues Handy gekauft.', 'Ich ein neues Handy habe gekauft.'],
        correctIndex: 1,
        explanation: 'The participle closes the bracket at the end.',
      },
      {
        question: 'What closes the bracket in "Ich muss morgen zum Arzt gehen"?',
        options: ['muss', 'morgen', 'gehen'],
        correctIndex: 2,
        explanation: 'The infinitive after a modal.',
      },
      {
        question: 'Which subordinate clause is right?',
        options: ['…, weil ich habe im Supermarkt eingekauft.', '…, weil ich im Supermarkt eingekauft habe.', '…, weil eingekauft ich habe im Supermarkt.'],
        correctIndex: 1,
        explanation: 'Participle then helper, both at the end.',
      },
      {
        question: 'Which sentence has something wrongly placed after the bracket?',
        options: ['Ich habe den Brief gestern abgeschickt.', 'Ich habe den Brief abgeschickt gestern.', 'Gestern habe ich den Brief abgeschickt.'],
        correctIndex: 1,
        explanation: 'gestern belongs inside the bracket, before the participle.',
      },
      {
        question: 'How many things can close a bracket at A2?',
        options: ['Two: infinitive and participle', 'Four: infinitive, participle, separable prefix, infinitive after werden', 'One: the participle'],
        correctIndex: 1,
        explanation: 'All four behave the same way — they wait at the end.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe gestern im Supermarkt ___. (einkaufen)', answer: 'eingekauft', explanation: 'The participle closes the bracket.' },
      { sentence: 'Wir werden dir die Adresse heute Abend ___. (schicken)', answer: 'schicken', explanation: 'The infinitive after werden closes the bracket.' },
      { sentence: 'Sie ruft ihre Mutter nach dem Termin ___. (anrufen)', answer: 'an', explanation: 'The separable prefix closes the bracket.' },
      { sentence: 'Ich bin müde, weil ich lange gearbeitet ___. (haben)', answer: 'habe', explanation: 'In a subordinate clause the helper comes last of all.' },
    ],
    builds: [
      { prompt: 'Say: I have to go to the office early tomorrow.', correctAnswer: 'Ich muss morgen früh ins Büro gehen.', explanation: 'Modal opens, infinitive closes.' },
      { prompt: 'Say: We read through the contract yesterday.', correctAnswer: 'Wir haben den Vertrag gestern durchgelesen.', explanation: 'Helper opens, participle closes.' },
    ],
    cards: [
      { front: 'What can close a sentence bracket?', back: 'An infinitive, a participle, a separable prefix, or an infinitive after werden.' },
      { front: 'The bracket in a subordinate clause', back: 'It collapses: both halves at the end, conjugated verb last.' },
    ],
  },

  'a2-coordinate-connectors': {
    detail: [
      'These five — und, aber, oder, denn, sondern — sit outside the sentence they join. They do not count as position 1, so the next clause starts normally with its subject.',
      'That is the whole difference between denn and weil. Both mean "because"; denn leaves the word order alone, weil sends the verb to the end.',
      'sondern only works after a negation, and it corrects what was just denied: Das ist nicht teuer, sondern günstig. Without a nicht or kein in the first half, the word you want is aber.',
      'A comma goes before aber, denn and sondern. Before und and oder it is usually left out when the subject is repeated.',
      'If both halves share a subject, you can drop it after und: Ich gehe einkaufen und koche danach.',
    ],
    patterns: [
      'Clause 1, + und/aber/oder/denn/sondern + clause 2 (normal order)',
      'nicht/kein …, sondern … — correction after a negation',
    ],
    tips: [
      'denn is the escape hatch: if a weil-sentence starts going wrong mid-speech, denn needs no reordering at all.',
      'No negation in the first half means sondern is wrong — use aber.',
    ],
    mistakes: [
      {
        mistake: 'Ich bleibe zu Hause, denn ich bin krank bin.',
        whyWrong: 'denn does not send the verb to the end; the clause keeps ordinary main-clause order.',
        correctForm: 'Ich bleibe zu Hause, denn ich bin krank.',
      },
      {
        mistake: 'Das Essen war gut, sondern teuer.',
        whyWrong: 'There is no negation in the first half, so sondern cannot correct anything.',
        correctForm: 'Das Essen war gut, aber teuer.',
      },
    ],
    examples: [
      { german: 'Ich nehme den Bus, denn mein Fahrrad ist kaputt.', english: 'I am taking the bus because my bike is broken.', breakdown: 'denn keeps normal word order: subject, then verb.' },
      { german: 'Wir suchen keine WG, sondern eine eigene Wohnung.', english: 'We are not looking for a flatshare but for our own flat.', breakdown: 'kein in the first half, sondern corrects it.' },
      { german: 'Ich habe angerufen, aber niemand war da.', english: 'I called, but nobody was there.', breakdown: 'aber joins two full main clauses.' },
      { german: 'Kommst du mit oder bleibst du hier?', english: 'Are you coming along or staying here?', breakdown: 'oder joins two questions, each keeping its own order.' },
    ],
    comparisons: [
      {
        concept: 'aber and sondern',
        explanation: 'Both translate as "but". aber adds a contrast to something positive (Es ist teuer, aber gut). sondern replaces something that was just denied (Es ist nicht teuer, sondern günstig). If there is no nicht, sondern is impossible.',
      },
    ],
    summary: [
      'These five never change the word order of the clause that follows.',
      'sondern needs a negation in front of it; otherwise use aber.',
    ],
    checks: [
      { question: 'Which connector means the same as denn but moves the verb?', answer: 'weil', explanation: 'weil sends the conjugated verb to the end; denn does not.' },
      { question: 'What has to appear before sondern?', answer: 'A negation (nicht or kein)', explanation: 'Das ist nicht teuer, sondern günstig.' },
    ],
    choices: [
      {
        question: 'Which sentence uses denn correctly?',
        options: ['Ich komme später, denn ich Verspätung habe.', 'Ich komme später, denn ich habe Verspätung.', 'Ich komme später, denn habe ich Verspätung.'],
        correctIndex: 1,
        explanation: 'denn leaves the word order untouched.',
      },
      {
        question: 'Complete: Ich trinke keinen Kaffee, ___ Tee.',
        options: ['aber', 'sondern', 'denn'],
        correctIndex: 1,
        explanation: 'The first half is negated, so sondern corrects it.',
      },
      {
        question: 'Complete: Die Wohnung ist klein, ___ sehr hell.',
        options: ['sondern', 'aber', 'denn'],
        correctIndex: 1,
        explanation: 'No negation, so aber is the contrast word.',
      },
      {
        question: 'Which pair means the same but changes the word order?',
        options: ['und / oder', 'denn / weil', 'aber / sondern'],
        correctIndex: 1,
        explanation: 'Both mean "because"; only weil sends the verb to the end.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Ich gehe einkaufen und ich koche danach.', 'Ich gehe einkaufen und koche danach.', 'Both are correct'],
        correctIndex: 2,
        explanation: 'The shared subject may be repeated or dropped after und.',
      },
    ],
    blanks: [
      { sentence: 'Ich bleibe heute zu Hause, ___ ich bin erkältet.', answer: 'denn', explanation: 'Reason with ordinary word order.' },
      { sentence: 'Das ist nicht mein Schlüssel, ___ deiner.', answer: 'sondern', explanation: 'Correction after a negation.' },
      { sentence: 'Der Termin ist am Montag, ___ ich kann leider nicht.', answer: 'aber', explanation: 'Contrast with no negation in front.' },
      { sentence: 'Nimmst du den Bus ___ fährst du mit dem Rad?', answer: 'oder', explanation: 'Alternative between two questions.' },
    ],
    builds: [
      { prompt: 'Say: I am staying at home because I am ill (using denn).', correctAnswer: 'Ich bleibe zu Hause, denn ich bin krank.', explanation: 'denn keeps subject before verb.' },
      { prompt: 'Say: That is not expensive but cheap.', correctAnswer: 'Das ist nicht teuer, sondern günstig.', explanation: 'sondern after a negation.' },
    ],
    cards: [
      { front: 'The five that change nothing', back: 'und, aber, oder, denn, sondern — the next clause keeps normal order.' },
      { front: 'When can you use sondern?', back: 'Only after nicht or kein, to correct what was denied.' },
    ],
  },

  'a2-adverbial-connectors': {
    detail: [
      'These are adverbs, not conjunctions. They occupy position 1 in their own right, which is exactly why the verb has to come next and the subject moves behind it.',
      'Consequence: deshalb, deswegen, darum, daher — all interchangeable at A2. Concession: trotzdem. Sequence: zuerst, dann, danach, später, schließlich.',
      'They can also stand inside the sentence rather than in front: Ich nehme deshalb den Bus. The meaning is the same, and the word order becomes ordinary.',
      'deshalb introduces the result, weil introduces the cause — they point in opposite directions. Der Zug fällt aus. Deshalb nehme ich den Bus. = Ich nehme den Bus, weil der Zug ausfällt.',
      'trotzdem is the concession partner of obwohl in the same way: Es regnet. Trotzdem gehe ich zum Kurs. = Obwohl es regnet, gehe ich zum Kurs.',
    ],
    patterns: [
      'Connector + verb + subject + rest — Deshalb nehme ich den Bus',
      'Cause → weil / Result → deshalb',
      'Concession: obwohl (clause) ↔ trotzdem (adverb)',
    ],
    tips: [
      'If a sentence starts with deshalb or trotzdem and the subject comes next, it is wrong — the verb belongs there.',
      'Sequence words make a story sound organised: zuerst, dann, danach, schließlich. They are the cheapest way to make a spoken answer sound structured.',
    ],
    mistakes: [
      {
        mistake: 'Deshalb ich bin zu spät gekommen.',
        whyWrong: 'deshalb fills position 1, so the conjugated verb has to follow it.',
        correctForm: 'Deshalb bin ich zu spät gekommen.',
      },
      {
        mistake: 'Trotzdem es regnet, gehe ich zum Kurs.',
        whyWrong: 'trotzdem is an adverb and cannot introduce a clause. The clause word is obwohl.',
        correctForm: 'Obwohl es regnet, gehe ich zum Kurs. — or: Es regnet. Trotzdem gehe ich zum Kurs.',
      },
    ],
    examples: [
      { german: 'Der Zug ist ausgefallen. Deshalb bin ich zu spät.', english: 'The train was cancelled. That is why I am late.', breakdown: 'deshalb in position 1, verb second.' },
      { german: 'Ich hatte keine Zeit. Trotzdem habe ich alles geschafft.', english: 'I had no time. Even so, I managed everything.', breakdown: 'Concession; verb straight after trotzdem.' },
      { german: 'Zuerst fülle ich das Formular aus, dann gehe ich zum Amt.', english: 'First I fill in the form, then I go to the office.', breakdown: 'Both halves invert after the sequence adverbs.' },
      { german: 'Ich nehme deswegen lieber den Bus.', english: 'That is why I prefer to take the bus.', breakdown: 'The connector inside the sentence: ordinary word order.' },
    ],
    comparisons: [
      {
        concept: 'weil and deshalb',
        explanation: 'They express one relationship from the two ends. weil names the cause and sends its verb to the end; deshalb names the result and takes position 1 with the verb next. Ich bleibe zu Hause, weil ich krank bin = Ich bin krank. Deshalb bleibe ich zu Hause.',
      },
    ],
    summary: [
      'These are adverbs: they take position 1 and the verb follows them.',
      'weil → cause, deshalb → result; obwohl → clause, trotzdem → adverb.',
    ],
    checks: [
      { question: 'What comes after "Deshalb" at the start of a sentence?', answer: 'The conjugated verb', explanation: 'Deshalb nehme ich den Bus.' },
      { question: 'Which word introduces a clause: trotzdem or obwohl?', answer: 'obwohl', explanation: 'trotzdem is an adverb and cannot start a subordinate clause.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Deshalb ich nehme den Bus.', 'Deshalb nehme ich den Bus.', 'Deshalb den Bus ich nehme.'],
        correctIndex: 1,
        explanation: 'The adverb fills position 1, so the verb comes second.',
      },
      {
        question: 'Which word expresses a concession?',
        options: ['deswegen', 'trotzdem', 'danach'],
        correctIndex: 1,
        explanation: 'trotzdem = even so, nevertheless.',
      },
      {
        question: 'Complete: Es hat geregnet. ___ sind wir spazieren gegangen.',
        options: ['Deshalb', 'Trotzdem', 'Zuerst'],
        correctIndex: 1,
        explanation: 'Going for a walk despite the rain is a concession.',
      },
      {
        question: 'Which sentence pairs correctly with "Ich bin krank"?',
        options: ['Deshalb gehe ich zur Arbeit.', 'Deshalb bleibe ich zu Hause.', 'Obwohl bleibe ich zu Hause.'],
        correctIndex: 1,
        explanation: 'deshalb introduces the result of being ill.',
      },
      {
        question: 'Where else can deshalb stand?',
        options: ['Only in position 1', 'Inside the sentence, after the verb', 'Only at the very end'],
        correctIndex: 1,
        explanation: 'Ich nehme deshalb den Bus — same meaning, ordinary word order.',
      },
      // ── The three relations: Grund, Gegengrund, Folge ──────────────────────
      { question: 'Which connector gives a consequence?', options: ['deshalb', 'obwohl', 'weil'], correctIndex: 0,
        explanation: 'deshalb, darum, daher and deswegen all introduce the Folge.' },
      { question: 'Which connector gives a reason?', options: ['trotzdem', 'denn', 'sodass'], correctIndex: 1,
        explanation: 'denn is a Grund and joins two main clauses.' },
      { question: 'Which connector marks a contrast?', options: ['deswegen', 'trotzdem', 'daher'], correctIndex: 1,
        explanation: 'trotzdem and dennoch say: this is true even so.' },
      { question: 'Complete: Der Kontakt zu den Kollegen ist wichtig, ___ gehe ich gern ins Büro.', options: ['deshalb', 'obwohl', 'weil'], correctIndex: 0,
        explanation: 'The second clause is the consequence, so deshalb plus inversion.' },
      { question: 'Complete: Viele Menschen gehen gern ins Büro, ___ der Kontakt ist ihnen wichtig.', options: ['denn', 'weil', 'deshalb'], correctIndex: 0,
        explanation: 'The verb stays in second position, so it must be denn, not weil.' },
      { question: 'Where does the verb go after denn?', options: ['At the end', 'In second position, as normal', 'Straight after denn'], correctIndex: 1,
        explanation: 'denn sits on position 0 like und, oder, aber and sondern, so nothing moves.' },
      { question: 'Where does the verb go after deshalb?', options: ['At the end', 'Directly after deshalb', 'In third position'], correctIndex: 1,
        explanation: 'deshalb takes position 1, so the verb follows immediately: Deshalb gehe ich …' },
      { question: 'Complete: Ich verdiene gut. ___ bin ich nicht zufrieden.', options: ['Deshalb', 'Trotzdem', 'Darum'], correctIndex: 1,
        explanation: 'Earning well would suggest satisfaction, so the sentence needs a contrast.' },
      { question: 'Complete: Die Arbeit ist eintönig, ___ brauchen Menschen Abwechslung.', options: ['deswegen', 'obwohl', 'denn'], correctIndex: 0,
        explanation: 'The need for variety is the consequence of the monotony.' },
      { question: 'Which pair means the same?', options: ['deshalb and darum', 'deshalb and trotzdem', 'denn and obwohl'], correctIndex: 0,
        explanation: 'deshalb, darum, daher and deswegen are interchangeable.' },
      { question: 'Complete: Sie hat wenig Zeit, ___ hat sie einige Hobbys aufgegeben.', options: ['obwohl', 'deshalb', 'denn'], correctIndex: 1,
        explanation: 'Giving up hobbies is the result of having little time.' },
      { question: 'Complete: Ich arbeite im Homeoffice, ___ spare ich mir den Weg.', options: ['dennoch', 'deswegen', 'denn'], correctIndex: 1,
        explanation: 'Saving the journey is the consequence of working from home.' },
      { question: 'Which sentence is right?', options: ['Trotzdem ich müde bin, arbeite ich.', 'Obwohl ich müde bin, arbeite ich.', 'Obwohl bin ich müde, arbeite ich.'], correctIndex: 1,
        explanation: 'trotzdem cannot open a subordinate clause; obwohl can, and sends the verb to the end.' },
      { question: 'Complete: Er hat eine gut bezahlte Stelle, ___ ist er nicht zufrieden.', options: ['trotzdem', 'deshalb', 'denn'], correctIndex: 0,
        explanation: 'The good pay and the dissatisfaction pull against each other.' },
    ],
    blanks: [
      { sentence: 'Mein Zug fällt aus. Deshalb ___ ich später. (kommen)', answer: 'komme', explanation: 'Verb straight after deshalb.' },
      { sentence: 'Es ist kalt. Trotzdem ___ wir spazieren. (gehen)', answer: 'gehen', explanation: 'Concession, and the verb follows the adverb.' },
      { sentence: 'Zuerst ___ ich einen Termin, danach gehe ich zum Amt. (machen)', answer: 'mache', explanation: 'Sequence adverb in position 1.' },
      { sentence: '___ es regnet, gehe ich zum Kurs. (clause word)', answer: 'Obwohl', explanation: 'Only obwohl can introduce the clause; trotzdem cannot.' },
      { sentence: 'Der Kontakt zu den Kollegen ist wichtig, ___ gehe ich gern ins Büro. (Folge)', answer: 'deshalb', explanation: 'A consequence: deshalb, then the verb.' },
      { sentence: 'Viele gehen gern ins Büro, ___ der Kontakt ist ihnen wichtig. (Grund, Position 0)', answer: 'denn', explanation: 'The verb stays in second position, so denn.' },
      { sentence: 'Er verdient gut. ___ ist er nicht zufrieden. (Gegengrund)', answer: 'Trotzdem', explanation: 'A contrast in position 1, verb straight after.' },
      { sentence: 'Zu viel Routine ist eintönig, ___ brauchen Menschen Abwechslung.', answer: 'deswegen', explanation: 'The need for variety follows from the monotony.' },
      { sentence: 'Ich arbeite im Homeoffice, ___ spare ich mir den Weg zur Arbeit.', answer: 'deshalb', explanation: 'Saving the journey is the result.' },
      { sentence: 'Sie hat wenig Zeit, ___ hat sie einige Hobbys aufgegeben.', answer: 'deshalb', explanation: 'Giving up hobbies is the consequence.' },
      { sentence: 'Ab Montag ist meine Kollegin nicht im Büro, ___ sie eine Pause macht. (Nebensatz)', answer: 'weil', explanation: 'A reason in a subordinate clause: verb to the end.' },
      { sentence: '___ ich meinen Job oft stressig finde, kann ich mir nicht vorstellen, nicht zu arbeiten.', answer: 'Obwohl', explanation: 'A concession in a subordinate clause.' },
      { sentence: 'Ich habe wenig Zeit, ___ ich kaum Sport mache. (Folge, Nebensatz)', answer: 'sodass', explanation: 'sodass introduces the consequence as a subordinate clause.' },
      { sentence: '___ meine Chefin auch schon mal weg war, hat sie Verständnis. (Grund, Nebensatz)', answer: 'Da', explanation: 'da is like weil but prefers to come first.' },
      { sentence: 'Ich habe viel gespart, ___ könnte ich mir eine Pause leisten.', answer: 'darum', explanation: 'darum is interchangeable with deshalb.' },
      { sentence: 'Er findet seine Arbeit langweilig, ___ sucht er eine neue Stelle.', answer: 'deshalb', explanation: 'The job search follows from the boredom.' },
      { sentence: 'Ich mag meine Kollegen, ___ gehe ich gern zur Arbeit.', answer: 'deswegen', explanation: 'Another consequence connector.' },
      { sentence: 'Ich hatte eine Woche frei, ___ bin ich immer noch müde.', answer: 'trotzdem', explanation: 'The week off and the tiredness contradict each other.' },
      { sentence: 'Die Arbeitsatmosphäre ist gut, ___ kommen die meisten gern ins Büro.', answer: 'deswegen', explanation: 'A consequence in a main clause.' },
    ],
    builds: [
      { prompt: 'Say: The train was cancelled. That is why I am taking the bus.', correctAnswer: 'Der Zug ist ausgefallen. Deshalb nehme ich den Bus.', explanation: 'Verb second after deshalb.' },
      { prompt: 'Say: It is raining. Even so, I am going to the course.', correctAnswer: 'Es regnet. Trotzdem gehe ich zum Kurs.', explanation: 'trotzdem in position 1, verb next.' },
      { prompt: 'Join with deshalb: Der Kontakt ist wichtig. Ich gehe gern ins Büro.', correctAnswer: 'Der Kontakt ist wichtig, deshalb gehe ich gern ins Büro.', explanation: 'deshalb takes position 1, so the verb follows it.' },
      { prompt: 'Join with denn: Viele gehen gern ins Büro. Der Kontakt ist ihnen wichtig.', correctAnswer: 'Viele gehen gern ins Büro, denn der Kontakt ist ihnen wichtig.', explanation: 'denn changes nothing in the word order.' },
      { prompt: 'Join with obwohl: Ich verdiene gut. Ich bin nicht zufrieden.', correctAnswer: 'Obwohl ich gut verdiene, bin ich nicht zufrieden.', explanation: 'obwohl sends the verb to the end of its clause.' },
      { prompt: 'Join with trotzdem: Ich verdiene gut. Ich bin nicht zufrieden.', correctAnswer: 'Ich verdiene gut, trotzdem bin ich nicht zufrieden.', explanation: 'The same meaning as obwohl, but two main clauses.' },
      { prompt: 'Join with sodass: Die Atmosphäre ist gut. Die meisten kommen gern ins Büro.', correctAnswer: 'Die Atmosphäre ist gut, sodass die meisten gern ins Büro kommen.', explanation: 'sodass sends the verb to the end.' },
      { prompt: 'Join with da: Meine Chefin war auch schon mal weg. Sie hat Verständnis.', correctAnswer: 'Da meine Chefin auch schon mal weg war, hat sie Verständnis.', explanation: 'da opens the sentence and the main clause then starts with the verb.' },
      { prompt: 'Join with weil: Meine Kollegin ist nicht im Büro. Sie macht eine Pause.', correctAnswer: 'Meine Kollegin ist nicht im Büro, weil sie eine Pause macht.', explanation: 'weil sends the verb to the end.' },
    ],
    cards: [
      { front: 'Why does the verb follow deshalb?', back: 'deshalb is an adverb filling position 1, so V2 puts the verb next.' },
      { front: 'Cause and result', back: 'weil = cause (verb last) · deshalb = result (verb second).' },
    ],
  },

  'a2-adjective-endings-definite': {
    detail: [
      'After der, die, das, dieser, jeder, welcher and alle, only two endings exist: -e and -en. Nothing else is possible, which makes this the easiest of the three tables.',
      '-e appears in exactly five places: masculine nominative, feminine nominative and accusative, neuter nominative and accusative. Everywhere else — all dative, all genitive, all plural, and masculine accusative — the ending is -en.',
      'That means a single sentence covers most of it: if the phrase is dative or plural, the adjective ends in -en.',
      'The article is doing the grammatical work here, so the adjective can afford to be almost featureless. This is called the weak ending pattern for exactly that reason.',
      'Several adjectives in a row all take the same ending: der neue, günstige Vertrag.',
    ],
    patterns: [
      '-e: der neue · die neue · das neue · die neue (acc.) · das neue (acc.)',
      '-en: everywhere else — den neuen, dem neuen, der neuen, die neuen (pl.)',
    ],
    tips: [
      'Learn the five -e slots and treat everything else as -en. That is faster than memorising the whole table.',
      'Dative or plural after der-words? Always -en, with no exceptions.',
    ],
    mistakes: [
      {
        mistake: 'Ich unterschreibe den neue Vertrag.',
        whyWrong: 'Masculine accusative after a der-word takes -en.',
        correctForm: 'Ich unterschreibe den neuen Vertrag.',
      },
      {
        mistake: 'Wir sprechen mit dem nette Kollegen.',
        whyWrong: 'Everything in the dative takes -en.',
        correctForm: 'Wir sprechen mit dem netten Kollegen.',
      },
    ],
    examples: [
      { german: 'Der neue Kollege ist sehr freundlich.', english: 'The new colleague is very friendly.', breakdown: 'Masculine nominative → -e.' },
      { german: 'Ich lese den langen Vertrag heute Abend.', english: 'I am reading the long contract this evening.', breakdown: 'Masculine accusative → -en.' },
      { german: 'Wir wohnen in der kleinen Wohnung.', english: 'We live in the small flat.', breakdown: 'Dative → -en.' },
      { german: 'Ich brauche die wichtigen Unterlagen.', english: 'I need the important documents.', breakdown: 'Plural → -en.' },
    ],
    comparisons: [
      {
        concept: 'der neue vs den neuen',
        explanation: 'The only difference is the case, and both the article and the adjective change together. Hearing der neue Vertrag against den neuen Vertrag a few times fixes the masculine pair better than any table.',
      },
    ],
    summary: [
      'Only two endings exist here: -e and -en.',
      '-e in five slots; -en for all dative, all plural and masculine accusative.',
    ],
    checks: [
      { question: 'What ending does a dative adjective take after a der-word?', answer: '-en', explanation: 'mit dem netten Kollegen.' },
      { question: 'der ___ Job (neu)?', answer: 'der neue Job', explanation: 'Masculine nominative is one of the five -e slots.' },
    ],
    choices: [
      {
        question: 'Which phrase is correct for "the new contract" as an object?',
        options: ['den neue Vertrag', 'den neuen Vertrag', 'der neuen Vertrag'],
        correctIndex: 1,
        explanation: 'Masculine accusative → -en.',
      },
      {
        question: 'Complete: Ich wohne in der ___ Wohnung. (klein)',
        options: ['kleine', 'kleinen', 'kleiner'],
        correctIndex: 1,
        explanation: 'Dative → -en.',
      },
      {
        question: 'Complete: Das ___ Formular liegt auf dem Tisch. (neu)',
        options: ['neue', 'neuen', 'neues'],
        correctIndex: 0,
        explanation: 'Neuter nominative after das → -e.',
      },
      {
        question: 'How many endings are possible after der, die and das?',
        options: ['Two: -e and -en', 'Three: -e, -en and -er', 'Five'],
        correctIndex: 0,
        explanation: 'The article carries the case signal, so the adjective needs almost none.',
      },
      {
        question: 'Complete: Ich kenne die ___ Kollegen gut. (neu, plural)',
        options: ['neue', 'neuen', 'neuer'],
        correctIndex: 1,
        explanation: 'All plurals after a der-word take -en.',
      },
    ],
    blanks: [
      { sentence: 'Ich unterschreibe den ___ Vertrag morgen. (neu)', answer: 'neuen', explanation: 'Masculine accusative → -en.' },
      { sentence: 'Die ___ Apotheke ist um die Ecke. (klein)', answer: 'kleine', explanation: 'Feminine nominative → -e.' },
      { sentence: 'Wir sprechen mit dem ___ Vermieter. (nett)', answer: 'netten', explanation: 'Dative → -en.' },
      { sentence: 'Ich brauche die ___ Unterlagen. (wichtig)', answer: 'wichtigen', explanation: 'Plural → -en.' },
    ],
    builds: [
      { prompt: 'Say: I am signing the new contract tomorrow.', correctAnswer: 'Ich unterschreibe morgen den neuen Vertrag.', explanation: 'Masculine accusative → -en.' },
      { prompt: 'Say: We live in the small flat.', correctAnswer: 'Wir wohnen in der kleinen Wohnung.', explanation: 'Dative → -en.' },
    ],
    cards: [
      { front: 'Endings after der/die/das', back: 'Only -e or -en — nothing else exists.' },
      { front: 'The shortcut', back: 'Dative, plural or masculine accusative → -en.' },
    ],
  },

  'a2-adjective-endings-indefinite': {
    detail: [
      'ein-words have three gaps where the article shows nothing: masculine nominative (ein), neuter nominative and neuter accusative (ein). In exactly those three places the adjective has to carry the case signal itself.',
      'Masculine nominative → -er: ein guter Arzt. Neuter → -es: ein gutes Angebot. Everywhere else the ending is the same as after der-words.',
      'This applies to all nine ein-words: ein, kein, mein, dein, sein, ihr, unser, euer, Ihr.',
      'In the plural there is no ein, so kein and the possessives behave like der-words and take -en: keine guten Angebote, meine neuen Kollegen.',
      'The dative is once again completely regular: -en for every gender. mit einem freundlichen Mitarbeiter, in einer neuen Wohnung.',
    ],
    patterns: [
      'ein guter Arzt (m. nom.) · ein gutes Angebot (n.) · eine gute Idee (f.)',
      'einen guten Termin (m. acc.) · einem guten Termin (dat.)',
      'Plural: keine guten Angebote — always -en',
    ],
    tips: [
      'The adjective only gets a "strong" ending where ein has none. Look at the article first: if it looks incomplete, the adjective fills in.',
      'Feminine is easy — eine gute Idee in both nominative and accusative.',
    ],
    mistakes: [
      {
        mistake: 'Das ist ein guten Arzt.',
        whyWrong: 'Masculine nominative after ein needs -er, because ein itself shows nothing.',
        correctForm: 'Das ist ein guter Arzt.',
      },
      {
        mistake: 'Ich habe einen neues Auto.',
        whyWrong: 'das Auto is neuter, so the article stays ein and the adjective takes -es.',
        correctForm: 'Ich habe ein neues Auto.',
      },
    ],
    examples: [
      { german: 'Mein neuer Job beginnt im Mai.', english: 'My new job starts in May.', breakdown: 'Masculine nominative after an ein-word → -er.' },
      { german: 'Das ist ein sehr gutes Angebot.', english: 'That is a very good offer.', breakdown: 'Neuter → -es.' },
      { german: 'Ich brauche einen freien Termin.', english: 'I need a free appointment.', breakdown: 'Masculine accusative → -en, like after der-words.' },
      { german: 'Wir suchen keine teuren Wohnungen.', english: 'We are not looking for expensive flats.', breakdown: 'Plural → -en.' },
    ],
    comparisons: [
      {
        concept: 'ein guter Arzt vs der gute Arzt',
        explanation: 'Same case, same meaning, different ending — because der already announces "masculine nominative" and ein does not. The adjective simply picks up whatever the article failed to say.',
      },
    ],
    summary: [
      'Three gaps: masculine nominative (-er) and neuter (-es), twice.',
      'Everything else matches the der-word endings.',
    ],
    checks: [
      { question: 'Why is it "ein guter Arzt" and not "ein gute Arzt"?', answer: 'ein shows no case, so the adjective takes the -er signal', explanation: 'der Arzt is masculine nominative.' },
      { question: 'What ending does a neuter noun take after ein?', answer: '-es', explanation: 'ein gutes Angebot, ein neues Auto.' },
    ],
    choices: [
      {
        question: 'Which phrase is correct?',
        options: ['ein gutes Wörterbuch', 'ein guter Wörterbuch', 'einen gutes Wörterbuch'],
        correctIndex: 0,
        explanation: 'das Wörterbuch is neuter → -es.',
      },
      {
        question: 'Complete: Ich spreche mit einem ___ Mitarbeiter. (freundlich)',
        options: ['freundlicher', 'freundlichen', 'freundliches'],
        correctIndex: 1,
        explanation: 'Dative → -en, for every gender.',
      },
      {
        question: 'Complete: ___ neuer Kollege beginnt heute. (mein)',
        options: ['Mein', 'Meinen', 'Meiner'],
        correctIndex: 0,
        explanation: 'Masculine nominative: the possessive has no ending and the adjective takes -er.',
      },
      {
        question: 'Complete: Sie sucht eine ___ Wohnung. (günstig)',
        options: ['günstige', 'günstigen', 'günstiger'],
        correctIndex: 0,
        explanation: 'Feminine accusative → -e.',
      },
      {
        question: 'Complete: Wir haben keine ___ Termine mehr. (frei)',
        options: ['freie', 'freien', 'freier'],
        correctIndex: 1,
        explanation: 'Plural after an ein-word behaves like a der-word: -en.',
      },
    ],
    blanks: [
      { sentence: 'Das ist ein ___ Angebot. (gut)', answer: 'gutes', explanation: 'Neuter → -es.' },
      { sentence: 'Ich habe einen ___ Termin bekommen. (früh)', answer: 'frühen', explanation: 'Masculine accusative → -en.' },
      { sentence: 'Mein ___ Chef ist sehr nett. (neu)', answer: 'neuer', explanation: 'Masculine nominative after an ein-word → -er.' },
      { sentence: 'Wir wohnen in einer ___ Straße. (ruhig)', answer: 'ruhigen', explanation: 'Dative → -en.' },
    ],
    builds: [
      { prompt: 'Say: I need a free appointment.', correctAnswer: 'Ich brauche einen freien Termin.', explanation: 'Masculine accusative → -en.' },
      { prompt: 'Say: That is a good offer.', correctAnswer: 'Das ist ein gutes Angebot.', explanation: 'Neuter → -es.' },
    ],
    cards: [
      { front: 'Where does the adjective take a strong ending?', back: 'Where ein has none: masculine nominative (-er) and neuter (-es).' },
      { front: 'Plural after kein or a possessive', back: 'Always -en: keine guten Angebote.' },
    ],
  },

  'a2-adjective-endings-no-article': {
    detail: [
      'With no article at all, the adjective takes over the article\'s job completely and copies its endings: guter Kaffee (like der), kaltes Wasser (like das), frische Milch (like die).',
      'This is the pattern of menus, signs, shopping lists and general statements — anywhere a noun appears without der or ein.',
      'The masculine accusative is the one that surprises people: schwarzen Kaffee, because den ends in -en.',
      'The dative copies dem and der: mit gutem Deutsch, mit frischer Milch, and in the plural mit guten Freunden.',
      'Plurals without an article are extremely common in general statements: Günstige Wohnungen sind selten. Deutsche Firmen suchen Fachkräfte.',
    ],
    patterns: [
      'Nominative: guter Kaffee · frische Milch · kaltes Wasser · gute Ideen',
      'Accusative: guten Kaffee · frische Milch · kaltes Wasser',
      'Dative: gutem Kaffee · frischer Milch · guten Freunden',
    ],
    tips: [
      'Say the article in your head, then use its ending on the adjective. der Kaffee → guter Kaffee.',
      'The one to watch is masculine accusative: Ich trinke schwarzen Kaffee, not schwarzer.',
    ],
    mistakes: [
      {
        mistake: 'Ich trinke gern schwarzer Kaffee.',
        whyWrong: 'trinken takes the accusative, and masculine accusative copies den: -en.',
        correctForm: 'Ich trinke gern schwarzen Kaffee.',
      },
      {
        mistake: 'Frisch Brötchen gibt es beim Bäcker.',
        whyWrong: 'An adjective in front of a noun always needs an ending, even with no article.',
        correctForm: 'Frische Brötchen gibt es beim Bäcker.',
      },
    ],
    examples: [
      { german: 'Frischer Kaffee kostet zwei Euro.', english: 'Fresh coffee costs two euros.', breakdown: 'Masculine nominative → -er, copying der.' },
      { german: 'Ich trinke gern kaltes Wasser.', english: 'I like drinking cold water.', breakdown: 'Neuter accusative → -es, copying das.' },
      { german: 'Mit gutem Deutsch findet man leichter Arbeit.', english: 'With good German it is easier to find work.', breakdown: 'Dative neuter → -em, copying dem.' },
      { german: 'Günstige Wohnungen sind schwer zu finden.', english: 'Affordable flats are hard to find.', breakdown: 'Plural nominative → -e, copying die.' },
    ],
    comparisons: [
      {
        concept: 'der gute Kaffee vs guter Kaffee',
        explanation: 'The information is identical; only the carrier moves. With an article the adjective relaxes to -e; without one it has to say "masculine nominative" itself with -er.',
      },
    ],
    summary: [
      'No article means the adjective copies the article\'s ending.',
      'Watch masculine accusative: schwarzen Kaffee.',
    ],
    checks: [
      { question: 'Where does the ending come from when there is no article?', answer: 'The adjective copies the article that would have been there', explanation: 'der Kaffee → frischer Kaffee.' },
      { question: 'What ending goes with a dative feminine noun and no article?', answer: '-er', explanation: 'mit frischer Milch, copying der.' },
    ],
    choices: [
      {
        question: 'Which phrase belongs on a menu?',
        options: ['kalt Wasser', 'kaltes Wasser', 'kalter Wasser'],
        correctIndex: 1,
        explanation: 'das Wasser is neuter → -es.',
      },
      {
        question: 'Complete: Ich trinke morgens ___ Kaffee. (schwarz)',
        options: ['schwarzer', 'schwarzen', 'schwarzes'],
        correctIndex: 1,
        explanation: 'Masculine accusative copies den → -en.',
      },
      {
        question: 'Complete: ___ Brötchen gibt es beim Bäcker. (frisch)',
        options: ['Frische', 'Frischen', 'Frisch'],
        correctIndex: 0,
        explanation: 'Plural nominative copies die → -e.',
      },
      {
        question: 'Complete: Mit ___ Milch schmeckt der Kaffee besser. (frisch)',
        options: ['frische', 'frischer', 'frischem'],
        correctIndex: 1,
        explanation: 'Dative feminine copies der → -er.',
      },
      {
        question: 'Why does the adjective take a strong ending here?',
        options: ['Because there is no article to show the case', 'Because the noun is plural', 'Because the sentence is a statement'],
        correctIndex: 0,
        explanation: 'The adjective takes over the article\'s job.',
      },
    ],
    blanks: [
      { sentence: 'Ich hätte gern ___ Wasser, bitte. (still, das Wasser)', answer: 'stilles', explanation: 'Neuter accusative copies das → -es.' },
      { sentence: '___ Kaffee schmeckt am besten. (frisch, der Kaffee)', answer: 'Frischer', explanation: 'Masculine nominative copies der → -er.' },
      { sentence: 'Er trinkt jeden Tag ___ Tee. (grün, der Tee)', answer: 'grünen', explanation: 'Masculine accusative copies den → -en.' },
      { sentence: 'Mit ___ Freunden macht alles mehr Spaß. (gut, plural dative)', answer: 'guten', explanation: 'Dative plural copies den → -en.' },
    ],
    builds: [
      { prompt: 'Say: I would like still water, please.', correctAnswer: 'Ich hätte gern stilles Wasser, bitte.', explanation: 'Neuter accusative → -es.' },
      { prompt: 'Say: Fresh rolls are available at the bakery.', correctAnswer: 'Frische Brötchen gibt es beim Bäcker.', explanation: 'Plural → -e, copying die.' },
    ],
    cards: [
      { front: 'No article — what does the adjective do?', back: 'It copies the article\'s ending: guter Kaffee, kaltes Wasser, frische Milch.' },
      { front: 'The trap in this pattern', back: 'Masculine accusative: schwarzen Kaffee, not schwarzer.' },
    ],
  },

  'a2-comparative-superlative-irregular': {
    detail: [
      'Comparative is -er, superlative is -st. Many short adjectives also take an umlaut: alt → älter → am ältesten, groß → größer → am größten, jung, lang, kalt, warm, stark, kurz.',
      'als is for a difference (größer als), so … wie is for equality (so groß wie). Mixing them is one of the most audible A2 errors.',
      'The superlative has two shapes. Before a noun it takes an article and an ending: der beste Termin, die größte Wohnung. On its own or after a verb it is am + -sten: Dieser Termin passt am besten.',
      'An extra e appears in the superlative after -t, -d, -s, -ß, -sch or -z, purely for pronunciation: am ältesten, am kürzesten, am heißesten.',
      'Four irregulars carry most of the load and are worth learning as a block: gut → besser → am besten, viel → mehr → am meisten, gern → lieber → am liebsten, hoch → höher → am höchsten.',
      'gern, lieber and am liebsten are how German expresses preference, and they modify the verb rather than a noun: Ich trinke lieber Tee.',
    ],
    patterns: [
      'Comparative: adjective + -er (+ umlaut) + als',
      'Equality: so + adjective + wie',
      'Superlative: der/die/das + -ste (before a noun) · am + -sten (otherwise)',
    ],
    tips: [
      'als means the two things are different; wie means they are the same. Größer als, so groß wie.',
      'For preferences, learn gern – lieber – am liebsten as one item; it comes up in nearly every speaking exam.',
    ],
    mistakes: [
      {
        mistake: 'Der Zug ist schneller wie der Bus.',
        whyWrong: 'A comparison of difference needs als; wie is only for equality.',
        correctForm: 'Der Zug ist schneller als der Bus.',
      },
      {
        mistake: 'Ich mag lieber Tee als Kaffee.',
        whyWrong: 'lieber already carries the comparison, so mögen is not needed — the natural verb is trinken.',
        correctForm: 'Ich trinke lieber Tee als Kaffee.',
      },
    ],
    examples: [
      { german: 'Diese Wohnung ist größer als unsere alte.', english: 'This flat is bigger than our old one.', breakdown: 'Umlaut in the comparative, als for the difference.' },
      { german: 'Der neue Kurs ist so gut wie der alte.', english: 'The new course is as good as the old one.', breakdown: 'so … wie for equality.' },
      { german: 'Das ist der beste Termin für mich.', english: 'That is the best appointment for me.', breakdown: 'Superlative before a noun: article plus ending.' },
      { german: 'Am liebsten lerne ich morgens.', english: 'I like studying in the morning best.', breakdown: 'am liebsten for a preference, in position 1.' },
    ],
    comparisons: [
      {
        concept: 'am besten vs der beste',
        explanation: 'am besten describes how something is done (Das funktioniert am besten); der beste describes a noun (der beste Weg). Choosing between them is a question of whether a noun follows.',
      },
    ],
    summary: [
      'als for difference, so … wie for equality.',
      'gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten.',
    ],
    checks: [
      { question: 'als or wie in "Der Zug ist schneller ___ der Bus"?', answer: 'als', explanation: 'The two are different, so als.' },
      { question: 'What is the superlative of gern?', answer: 'am liebsten', explanation: 'gern – lieber – am liebsten.' },
    ],
    choices: [
      {
        question: 'Complete: Die Wohnung ist so teuer ___ die alte.',
        options: ['als', 'wie', 'als wie'],
        correctIndex: 1,
        explanation: 'so … wie expresses equality.',
      },
      {
        question: 'What is the comparative of gut?',
        options: ['guter', 'besser', 'am besten'],
        correctIndex: 1,
        explanation: 'gut – besser – am besten.',
      },
      {
        question: 'Complete: Ich trinke ___ Tee als Kaffee.',
        options: ['gern', 'lieber', 'am liebsten'],
        correctIndex: 1,
        explanation: 'lieber is the comparative of gern.',
      },
      {
        question: 'Which superlative fits before a noun?',
        options: ['Das ist am besten Termin.', 'Das ist der beste Termin.', 'Das ist besser Termin.'],
        correctIndex: 1,
        explanation: 'Before a noun the superlative takes an article and an ending.',
      },
      {
        question: 'What is the superlative of alt?',
        options: ['am altsten', 'am ältesten', 'am älter'],
        correctIndex: 1,
        explanation: 'Umlaut plus a linking e after -t.',
      },
    ],
    blanks: [
      { sentence: 'Mein Bruder ist ___ als ich. (jung)', answer: 'jünger', explanation: 'Short adjective takes an umlaut in the comparative.' },
      { sentence: 'Dieser Weg ist ___ wie der andere. (lang — equality)', answer: 'so lang', explanation: 'so … wie for two things that are the same.' },
      { sentence: 'Am ___ esse ich abends warm. (gern)', answer: 'liebsten', explanation: 'gern – lieber – am liebsten.' },
      { sentence: 'Das ist die ___ Wohnung, die wir gesehen haben. (groß)', answer: 'größte', explanation: 'Superlative before a noun: umlaut plus -ste.' },
    ],
    builds: [
      { prompt: 'Say: The train is faster than the bus.', correctAnswer: 'Der Zug ist schneller als der Bus.', explanation: 'Comparative plus als.' },
      { prompt: 'Say: I prefer drinking water.', correctAnswer: 'Ich trinke lieber Wasser.', explanation: 'lieber expresses preference with the verb.' },
    ],
    cards: [
      { front: 'als or wie?', back: 'als = different (größer als) · so … wie = the same (so groß wie).' },
      { front: 'The four irregulars', back: 'gut/besser/am besten · viel/mehr/am meisten · gern/lieber/am liebsten · hoch/höher/am höchsten.' },
    ],
  },
};
