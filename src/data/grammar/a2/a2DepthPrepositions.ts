import { A2DepthMap } from './a2GrammarDepth';

/**
 * Depth for the Prepositions and Pronouns categories.
 *
 * Prepositions are the part of A2 that cannot be reasoned out, so the questions
 * here drill recognition and the handful of pairs that genuinely mean different
 * things — nach and zu, aus and von, zu Hause and nach Hause. The pronoun topics
 * lean on the same wo(r)-/preposition split that the verb topics introduced.
 */
export const a2DepthPrepositions: A2DepthMap = {
  'a2-dative-prepositions': {
    detail: [
      'The seven are aus, bei, mit, nach, seit, von, zu, and they never take anything but dative. There is no situation and no meaning that changes that.',
      'aus and von both translate as "from" and split cleanly: aus is out of a container, a building or a country of origin (Ich komme aus Indien, Er kommt aus dem Büro); von is from a person or a starting point (Das ist von meiner Chefin, Der Bus kommt vom Flughafen).',
      'nach and zu both translate as "to": nach for cities, countries with no article, and the fixed nach Hause; zu for people, shops, institutions and buildings.',
      'bei means "at somebody\'s place" or "at a company" and never expresses movement: bei meiner Schwester, bei Siemens, beim Arzt.',
      'seit takes dative and goes with the present tense for something still going on: Seit zwei Jahren wohne ich hier.',
      'Four of them contract with the article: zu dem → zum, zu der → zur, von dem → vom, bei dem → beim.',
    ],
    patterns: [
      'aus, bei, mit, nach, seit, von, zu + dative — always',
      'zum, zur, vom, beim — the four dative contractions',
    ],
    tips: [
      'Learn them as a rhythm: aus-bei-mit-nach-seit-von-zu. Most learners who know the list never make a case error with them again.',
      'If the sentence means movement towards a person or a building, it is zu, not nach.',
    ],
    mistakes: [
      {
        mistake: 'Ich fahre nach dem Bahnhof.',
        whyWrong: 'Buildings and institutions take zu; nach is for cities and countries.',
        correctForm: 'Ich fahre zum Bahnhof.',
      },
      {
        mistake: 'Ich wohne bei meine Eltern.',
        whyWrong: 'bei takes dative, so the plural is meinen Eltern.',
        correctForm: 'Ich wohne bei meinen Eltern.',
      },
    ],
    examples: [
      { german: 'Der Bus kommt gerade vom Flughafen.', english: 'The bus is coming from the airport.', breakdown: 'von dem → vom, a starting point.' },
      { german: 'Sie ist gerade beim Zahnarzt.', english: 'She is at the dentist right now.', breakdown: 'bei = at someone\'s place, no movement.' },
      { german: 'Seit drei Monaten arbeite ich hier.', english: 'I have been working here for three months.', breakdown: 'seit + dative plural, present tense.' },
      { german: 'Nach dem Kurs fahre ich zu meiner Schwester.', english: 'After the course I am going to my sister\'s.', breakdown: 'nach for time, zu for a person.' },
    ],
    comparisons: [
      {
        concept: 'aus and von',
        explanation: 'Ich komme aus der Türkei says where you are originally from; Ich komme von der Arbeit says where you have just been. Both are "from" in English, and choosing wrongly changes the meaning rather than just sounding odd.',
      },
    ],
    summary: [
      'Seven prepositions, one case, no exceptions.',
      'nach = cities and countries · zu = people and buildings.',
    ],
    checks: [
      { question: 'Name the seven dative prepositions.', answer: 'aus, bei, mit, nach, seit, von, zu', explanation: 'They never take any other case.' },
      { question: 'zu or nach for "to the pharmacy"?', answer: 'zur Apotheke', explanation: 'Buildings take zu, and zu der contracts to zur.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich fahre nach der Arbeit mit dem Bus.', 'Ich fahre nach die Arbeit mit dem Bus.', 'Ich fahre nach der Arbeit mit den Bus.'],
        correctIndex: 0,
        explanation: 'Both nach and mit take dative.',
      },
      {
        question: 'Complete: Ich komme gerade ___ Büro. (out of the office)',
        options: ['von dem', 'aus dem', 'bei dem'],
        correctIndex: 1,
        explanation: 'aus = out of a building.',
      },
      {
        question: 'Complete: Ich wohne ___ meiner Tante.',
        options: ['bei', 'zu', 'nach'],
        correctIndex: 0,
        explanation: 'bei = at somebody\'s place.',
      },
      {
        question: 'Which contraction is correct for "zu der Bank"?',
        options: ['zum Bank', 'zur Bank', 'zun Bank'],
        correctIndex: 1,
        explanation: 'die Bank is feminine → zu der → zur.',
      },
      {
        question: 'Complete: ___ einem Jahr lerne ich Deutsch.',
        options: ['Für', 'Seit', 'Vor'],
        correctIndex: 1,
        explanation: 'seit + dative + present tense for something still going on.',
      },
    ],
    blanks: [
      { sentence: 'Ich fahre jeden Tag mit ___ Fahrrad zur Arbeit. (das Fahrrad)', answer: 'dem', explanation: 'mit + dative, neuter dem.' },
      { sentence: 'Das Paket ist von ___ Nachbarin. (die Nachbarin)', answer: 'meiner', explanation: 'von + dative; feminine dative of mein is meiner.' },
      { sentence: 'Wir kommen gerade aus ___ Kino. (das Kino)', answer: 'dem', explanation: 'aus + dative, neuter dem.' },
      { sentence: 'Sie ist heute ___ Arzt. (bei dem)', answer: 'beim', explanation: 'bei dem contracts to beim.' },
    ],
    builds: [
      { prompt: 'Say: I have been living here for a year.', correctAnswer: 'Ich wohne seit einem Jahr hier.', explanation: 'seit + dative, present tense.' },
      { prompt: 'Say: After work I am going to my sister\'s.', correctAnswer: 'Nach der Arbeit fahre ich zu meiner Schwester.', explanation: 'nach for time, zu for a person, both dative.' },
    ],
    cards: [
      { front: 'The seven dative prepositions', back: 'aus, bei, mit, nach, seit, von, zu.' },
      { front: 'aus or von?', back: 'aus = out of / origin · von = from a person or starting point.' },
    ],
  },

  'a2-accusative-prepositions': {
    detail: [
      'Five prepositions always take accusative: durch, für, gegen, ohne, um. Like the dative seven, they never change.',
      'Only masculine singular actually looks different — den, einen, meinen. Feminine, neuter and plural look the same as the nominative, so the accusative often goes unnoticed.',
      'gegen has three everyday meanings: against (gegen die Wand), for a symptom (ein Mittel gegen Kopfschmerzen) and approximately with a time (gegen acht Uhr).',
      'um also does double duty: around a place (um die Ecke) and at a clock time (um acht Uhr).',
      'ohne is followed by a bare noun far more often than English "without": ohne Auto, ohne Termin, ohne Zucker.',
      'durch das contracts to durchs and für das to fürs in casual speech, though writing them out is always safe.',
    ],
    patterns: [
      'durch, für, gegen, ohne, um + accusative — always',
      'Masculine: den / einen / meinen — the only visible change',
    ],
    tips: [
      'Learn them as a five-beat rhythm: durch-für-gegen-ohne-um.',
      'If the noun is not masculine, you will not see the accusative — but it is still there.',
    ],
    mistakes: [
      {
        mistake: 'Das Formular ist für dem Vermieter.',
        whyWrong: 'für always takes accusative, never dative.',
        correctForm: 'Das Formular ist für den Vermieter.',
      },
      {
        mistake: 'Ich komme ohne meinem Ausweis.',
        whyWrong: 'ohne takes accusative: meinen Ausweis.',
        correctForm: 'Ich komme ohne meinen Ausweis.',
      },
    ],
    examples: [
      { german: 'Ich komme gegen acht Uhr.', english: 'I will come at around eight.', breakdown: 'gegen for an approximate time.' },
      { german: 'Haben Sie etwas gegen Kopfschmerzen?', english: 'Do you have anything for a headache?', breakdown: 'gegen for a symptom.' },
      { german: 'Ohne Termin geht das leider nicht.', english: 'Unfortunately that is not possible without an appointment.', breakdown: 'ohne with a bare noun, very common in German.' },
      { german: 'Die Apotheke ist gleich um die Ecke.', english: 'The pharmacy is just around the corner.', breakdown: 'um + accusative for a place.' },
    ],
    comparisons: [
      {
        concept: 'gegen for time vs um for time',
        explanation: 'um acht Uhr is exactly eight; gegen acht Uhr is roughly eight. In an appointment context that difference matters, and German speakers use both deliberately.',
      },
    ],
    summary: [
      'Five prepositions, always accusative.',
      'Only masculine singular shows the change visibly.',
    ],
    checks: [
      { question: 'Name the five accusative prepositions.', answer: 'durch, für, gegen, ohne, um', explanation: 'They never take dative.' },
      { question: 'What does "gegen acht Uhr" mean?', answer: 'At around eight', explanation: 'um acht Uhr would be exactly eight.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Ich laufe durch den Park.', 'Ich laufe durch dem Park.', 'Ich laufe durch der Park.'],
        correctIndex: 0,
        explanation: 'durch + accusative; der Park is masculine → den.',
      },
      {
        question: 'Complete: Ich habe ein Geschenk für ___ Bruder. (mein Bruder)',
        options: ['meinem', 'meinen', 'meiner'],
        correctIndex: 1,
        explanation: 'für + masculine accusative → meinen.',
      },
      {
        question: 'What does "um acht Uhr" mean?',
        options: ['Around eight', 'Exactly at eight', 'Before eight'],
        correctIndex: 1,
        explanation: 'um is exact; gegen is approximate.',
      },
      {
        question: 'Complete: Ohne ___ Ausweis kommen Sie nicht rein. (Ihr)',
        options: ['Ihrem', 'Ihren', 'Ihrer'],
        correctIndex: 1,
        explanation: 'ohne + masculine accusative → Ihren.',
      },
      {
        question: 'Which preposition would you use for a headache remedy?',
        options: ['für', 'gegen', 'durch'],
        correctIndex: 1,
        explanation: 'ein Mittel gegen Kopfschmerzen.',
      },
    ],
    blanks: [
      { sentence: 'Ich brauche ein Foto für ___ Antrag. (der Antrag)', answer: 'den', explanation: 'für + masculine accusative.' },
      { sentence: 'Wir fahren durch ___ Stadt. (die Stadt)', answer: 'die', explanation: 'Feminine accusative is unchanged.' },
      { sentence: 'Das Medikament ist gegen ___ Husten. (der Husten)', answer: 'den', explanation: 'gegen + masculine accusative → den.' },
      { sentence: 'Der Termin ist ___ zehn Uhr. (approximately)', answer: 'gegen', explanation: 'gegen for an approximate time, um for an exact one.' },
    ],
    builds: [
      { prompt: 'Say: I need a photo for the application.', correctAnswer: 'Ich brauche ein Foto für den Antrag.', explanation: 'für + masculine accusative.' },
      { prompt: 'Say: Without my passport I cannot travel.', correctAnswer: 'Ohne meinen Pass kann ich nicht reisen.', explanation: 'ohne + accusative, modal second, infinitive last.' },
    ],
    cards: [
      { front: 'The five accusative prepositions', back: 'durch, für, gegen, ohne, um.' },
      { front: 'um or gegen for a time?', back: 'um acht = exactly eight · gegen acht = around eight.' },
    ],
  },

  'a2-two-way-preposition-set': {
    detail: [
      'Each of the nine has a spatial meaning worth fixing separately: an (on a vertical surface or right at), auf (on a horizontal surface), über (above or across), unter (below), vor (in front of), hinter (behind), neben (beside), zwischen (between), in (inside).',
      'an and auf are the pair English blurs. A picture hangs an der Wand (against a vertical surface) but a book lies auf dem Tisch (on a horizontal one).',
      'an also means "right at" for places you go to the edge of: am Bahnhof, am Fenster, am See.',
      'zwischen is the only one that normally takes a plural or two named things: zwischen den Häusern, zwischen dem Bahnhof und der Post.',
      'The same nine prepositions appear in time expressions with fixed cases: am Montag, im Mai, vor zwei Jahren, in einer Woche — those are dative and have nothing to do with movement.',
    ],
    patterns: [
      'an = vertical surface / right at · auf = horizontal surface · in = inside',
      'über / unter / vor / hinter / neben / zwischen = position words',
      'Time: am Montag · im Mai · in einer Woche · vor zwei Jahren (all dative)',
    ],
    tips: [
      'For a wall, a door or a window think an. For a table, a chair or a floor think auf.',
      'When these prepositions express time rather than place, they are always dative — there is no wohin question to ask.',
    ],
    mistakes: [
      {
        mistake: 'Das Bild hängt auf der Wand.',
        whyWrong: 'A wall is vertical, so German uses an.',
        correctForm: 'Das Bild hängt an der Wand.',
      },
      {
        mistake: 'Wir treffen uns in dem Bahnhof um acht.',
        whyWrong: 'A meeting point at the station is an dem → am; in dem would mean inside the building.',
        correctForm: 'Wir treffen uns am Bahnhof um acht.',
      },
    ],
    examples: [
      { german: 'Der Schlüssel liegt auf dem Tisch.', english: 'The key is on the table.', breakdown: 'auf for a horizontal surface, dative for position.' },
      { german: 'Das Fahrrad steht vor dem Haus.', english: 'The bike is in front of the house.', breakdown: 'vor + dative for a location.' },
      { german: 'Stell die Schuhe bitte neben die Tür.', english: 'Please put the shoes next to the door.', breakdown: 'Movement → accusative.' },
      { german: 'Die Apotheke ist zwischen der Bäckerei und der Post.', english: 'The pharmacy is between the bakery and the post office.', breakdown: 'zwischen with two named places, dative.' },
    ],
    comparisons: [
      {
        concept: 'an der Wand vs auf dem Tisch',
        explanation: 'German distinguishes what English calls "on" by the surface: vertical takes an, horizontal takes auf. Once that clicks, an der Wand, am Fenster and auf dem Boden stop needing thought.',
      },
    ],
    summary: [
      'Nine prepositions, each with a clear spatial job.',
      'In time expressions these prepositions are always dative.',
    ],
    checks: [
      { question: 'an or auf for a picture on the wall?', answer: 'an der Wand', explanation: 'Vertical surface → an.' },
      { question: 'Which case do these prepositions take in time expressions?', answer: 'Dative', explanation: 'am Montag, im Mai, vor zwei Jahren.' },
    ],
    choices: [
      {
        question: 'Which preposition goes with a wall?',
        options: ['auf', 'an', 'über'],
        correctIndex: 1,
        explanation: 'A wall is vertical → an der Wand.',
      },
      {
        question: 'Complete: Der Laptop steht ___ Tisch. (der Tisch, position)',
        options: ['auf den', 'auf dem', 'an dem'],
        correctIndex: 1,
        explanation: 'Horizontal surface, and a position → auf + dative.',
      },
      {
        question: 'Complete: Wir treffen uns ___ Bahnhof.',
        options: ['im', 'am', 'auf dem'],
        correctIndex: 1,
        explanation: 'A meeting point at the station is am Bahnhof.',
      },
      {
        question: 'Which sentence uses zwischen correctly?',
        options: ['Die Post ist zwischen der Bank.', 'Die Post ist zwischen der Bank und der Apotheke.', 'Die Post ist zwischen den Bank.'],
        correctIndex: 1,
        explanation: 'zwischen needs two things or a plural.',
      },
      {
        question: 'Complete: Ich komme ___ zwei Wochen zurück.',
        options: ['in', 'nach', 'seit'],
        correctIndex: 0,
        explanation: 'in + dative for a point in the future: in zwei Wochen.',
      },
    ],
    blanks: [
      { sentence: 'Das Bild hängt ___ der Wand.', answer: 'an', explanation: 'Vertical surface → an.' },
      { sentence: 'Die Tasche liegt ___ dem Stuhl. (below)', answer: 'unter', explanation: 'unter + dative for a position.' },
      { sentence: 'Stell den Stuhl bitte ___ das Fenster. (in front of, movement)', answer: 'vor', explanation: 'Movement → accusative: vor das Fenster.' },
      { sentence: 'Wir fahren ___ zwei Wochen in Urlaub.', answer: 'in', explanation: 'Time expression: in + dative.' },
    ],
    builds: [
      { prompt: 'Say: The key is on the table.', correctAnswer: 'Der Schlüssel liegt auf dem Tisch.', explanation: 'Horizontal surface, position → dative.' },
      { prompt: 'Say: Please put the bag next to the door.', correctAnswer: 'Stell die Tasche bitte neben die Tür.', explanation: 'Movement → accusative.' },
    ],
    cards: [
      { front: 'an or auf?', back: 'an = vertical surface or right at · auf = horizontal surface.' },
      { front: 'These prepositions in time phrases', back: 'Always dative: am Montag, im Mai, vor zwei Jahren, in einer Woche.' },
    ],
  },

  'a2-preposition-contractions': {
    detail: [
      'The eight everyday contractions are am, im, ans, ins, zum, zur, vom, beim. They are not casual speech — leaving them uncontracted sounds wrong in normal German.',
      'Unpacking them reveals the case: am = an dem (dative), ans = an das (accusative), im = in dem, ins = in das.',
      'That means the contraction itself tells you whether the sentence is about position or movement. ins Kino = going there, im Kino = being there.',
      'Some contractions are casual only and are best avoided in writing: aufs, durchs, fürs, ums. They appear constantly in speech.',
      'A contraction is impossible when the article is stressed or followed by a relative clause: Ich gehe zu dem Arzt, den du empfohlen hast.',
    ],
    patterns: [
      'Dative: am, im, zum, zur, vom, beim',
      'Accusative: ans, ins',
      'am = an dem · ins = in das · zur = zu der',
    ],
    tips: [
      'If you can hear the difference between im and ins, you already know the case difference — the contraction does the work.',
      'zur is the only one built on der, so it is the only feminine contraction in the set.',
    ],
    mistakes: [
      {
        mistake: 'Ich gehe in das Kino und dann zu dem Bahnhof.',
        whyWrong: 'Both should contract in ordinary German: ins and zum.',
        correctForm: 'Ich gehe ins Kino und dann zum Bahnhof.',
      },
      {
        mistake: 'Wir sind ins Büro und arbeiten.',
        whyWrong: 'ins means going into; being somewhere needs im.',
        correctForm: 'Wir sind im Büro und arbeiten.',
      },
    ],
    examples: [
      { german: 'Ich gehe heute Abend ins Theater.', english: 'I am going to the theatre tonight.', breakdown: 'ins = in das, movement → accusative.' },
      { german: 'Wir sitzen schon im Wartezimmer.', english: 'We are already sitting in the waiting room.', breakdown: 'im = in dem, position → dative.' },
      { german: 'Sie ist gerade beim Bäcker.', english: 'She is at the baker\'s right now.', breakdown: 'beim = bei dem.' },
      { german: 'Der Bus fährt vom Hauptbahnhof ab.', english: 'The bus leaves from the main station.', breakdown: 'vom = von dem.' },
    ],
    comparisons: [
      {
        concept: 'im and ins',
        explanation: 'One letter, and it carries the entire movement/location distinction. Ich gehe ins Büro means you are on your way; Ich bin im Büro means you have arrived. Learners who master this pair rarely get two-way prepositions wrong again.',
      },
    ],
    summary: [
      'Eight compulsory contractions: am, im, ans, ins, zum, zur, vom, beim.',
      'The contraction itself reveals the case.',
    ],
    checks: [
      { question: 'What does "ans" expand to?', answer: 'an das', explanation: 'Accusative — movement.' },
      { question: 'zum or zur for die Apotheke?', answer: 'zur Apotheke', explanation: 'Feminine dative: zu der → zur.' },
    ],
    choices: [
      {
        question: 'Which contraction means movement into a building?',
        options: ['im', 'ins', 'beim'],
        correctIndex: 1,
        explanation: 'ins = in das, accusative.',
      },
      {
        question: 'What does "beim" expand to?',
        options: ['bei dem', 'bei das', 'bei der'],
        correctIndex: 0,
        explanation: 'bei always takes dative.',
      },
      {
        question: 'Complete: Wir treffen uns ___ Bahnhof. (an dem)',
        options: ['ans', 'am', 'im'],
        correctIndex: 1,
        explanation: 'an dem contracts to am.',
      },
      {
        question: 'Complete: Ich gehe ___ Apotheke. (zu der)',
        options: ['zum', 'zur', 'zun'],
        correctIndex: 1,
        explanation: 'zu der → zur, feminine.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Ich bin ins Supermarkt.', 'Ich bin im Supermarkt.', 'Ich gehe im Supermarkt.'],
        correctIndex: 1,
        explanation: 'Being somewhere → im.',
      },
    ],
    blanks: [
      { sentence: 'Ich fahre morgen ___ Arzt. (zu dem)', answer: 'zum', explanation: 'zu dem contracts to zum.' },
      { sentence: 'Wir warten ___ Wartezimmer. (in dem)', answer: 'im', explanation: 'Position → in dem → im.' },
      { sentence: 'Häng die Jacke bitte ___ Fenster. (an das)', answer: 'ans', explanation: 'Movement → an das → ans.' },
      { sentence: 'Der Zug kommt gerade ___ Flughafen. (von dem)', answer: 'vom', explanation: 'von dem contracts to vom.' },
    ],
    builds: [
      { prompt: 'Say: I am going to the cinema this evening.', correctAnswer: 'Ich gehe heute Abend ins Kino.', explanation: 'Movement → ins.' },
      { prompt: 'Say: We are meeting at the station.', correctAnswer: 'Wir treffen uns am Bahnhof.', explanation: 'A meeting point → am.' },
    ],
    cards: [
      { front: 'The eight compulsory contractions', back: 'am, im, ans, ins, zum, zur, vom, beim.' },
      { front: 'im vs ins', back: 'im = in dem (being there) · ins = in das (going there).' },
    ],
  },

  'a2-daily-life-prepositional-phrases': {
    detail: [
      'These phrases are worth learning whole, the way you learned "good morning" — taking them apart to work out the case wastes time you do not have in a conversation.',
      'Appointments and services: beim Arzt, zum Arzt, in der Apotheke, auf der Bank, auf der Post, bei der Ausländerbehörde, im Krankenhaus.',
      'Work and study: zur Arbeit, im Büro, auf der Arbeit, in der Schule, an der Uni, im Homeoffice.',
      'Time: am Wochenende, am Montag, im Mai, um acht Uhr, in einer Woche, vor zwei Jahren, seit einem Monat.',
      'Transport: mit dem Bus, mit der U-Bahn, mit dem Auto, zu Fuß. Note that zu Fuß has no article at all.',
      'Address and place: im dritten Stock, in der Nähe, um die Ecke, auf der linken Seite.',
    ],
    patterns: [
      'Appointments: beim Arzt · zum Arzt · auf der Bank · bei der Behörde',
      'Transport: mit dem Bus · mit der U-Bahn · zu Fuß',
      'Time: am Wochenende · im Mai · um acht · seit einem Monat',
    ],
    tips: [
      'bei/zum for the doctor is the position/movement pair again: Ich bin beim Arzt, Ich gehe zum Arzt.',
      'zu Fuß is the exception in the transport set — no article, no case to think about.',
    ],
    mistakes: [
      {
        mistake: 'Ich fahre mit dem Fuß.',
        whyWrong: 'Walking is zu Fuß, a fixed phrase with no article, and it goes with gehen rather than fahren.',
        correctForm: 'Ich gehe zu Fuß.',
      },
      {
        mistake: 'Ich gehe beim Arzt.',
        whyWrong: 'beim is a position. Going there needs zum.',
        correctForm: 'Ich gehe zum Arzt.',
      },
    ],
    examples: [
      { german: 'Ich habe morgen einen Termin beim Zahnarzt.', english: 'I have an appointment at the dentist tomorrow.', breakdown: 'beim for the appointment location.' },
      { german: 'Sie fährt mit der U-Bahn zur Arbeit.', english: 'She takes the underground to work.', breakdown: 'mit + dative, zur Arbeit as a fixed phrase.' },
      { german: 'Die Wohnung ist im dritten Stock.', english: 'The flat is on the third floor.', breakdown: 'im for a floor, always.' },
      { german: 'Am Wochenende gehe ich meistens zu Fuß.', english: 'At the weekend I usually walk.', breakdown: 'am Wochenende and zu Fuß, both fixed.' },
    ],
    comparisons: [
      {
        concept: 'beim Arzt and zum Arzt',
        explanation: 'The same movement/position split that runs through the whole preposition system, in the phrase you will use most often. Ich muss zum Arzt (I have to go), Ich war beim Arzt (I was there).',
      },
    ],
    summary: [
      'Learn these as whole phrases, not as grammar to reconstruct.',
      'zu Fuß takes no article at all.',
    ],
    checks: [
      { question: 'Does German say auf dem or im dritten Stock?', answer: 'im dritten Stock', explanation: 'Floors always take im.' },
      { question: 'How do you say "on foot"?', answer: 'zu Fuß', explanation: 'No article — a fixed phrase.' },
    ],
    choices: [
      {
        question: 'Which phrase means you are currently at the doctor\'s?',
        options: ['zum Arzt', 'beim Arzt', 'aus dem Arzt'],
        correctIndex: 1,
        explanation: 'beim = at, zum = going to.',
      },
      {
        question: 'Complete: Sie fährt mit ___ U-Bahn.',
        options: ['die', 'der', 'den'],
        correctIndex: 1,
        explanation: 'mit + feminine dative → der U-Bahn.',
      },
      {
        question: 'How do you say the flat is on the third floor?',
        options: ['auf dem dritten Stock', 'im dritten Stock', 'am dritten Stock'],
        correctIndex: 1,
        explanation: 'German uses im for floors.',
      },
      {
        question: 'Which is correct for walking?',
        options: ['mit dem Fuß', 'zu Fuß', 'auf Fuß'],
        correctIndex: 1,
        explanation: 'zu Fuß, with no article.',
      },
      {
        question: 'Complete: Ich muss morgen ___ Ausländerbehörde.',
        options: ['zur', 'zum', 'bei der'],
        correctIndex: 0,
        explanation: 'die Behörde is feminine and this is movement → zur.',
      },
    ],
    blanks: [
      { sentence: 'Ich habe einen Termin ___ Arzt. (bei dem)', answer: 'beim', explanation: 'The appointment location.' },
      { sentence: 'Sie geht heute ___ Fuß zur Arbeit.', answer: 'zu', explanation: 'zu Fuß — fixed, no article.' },
      { sentence: 'Der Supermarkt ist gleich ___ die Ecke.', answer: 'um', explanation: 'um + accusative for a place.' },
      { sentence: 'Wir treffen uns ___ Wochenende.', answer: 'am', explanation: 'an dem Wochenende → am Wochenende.' },
    ],
    builds: [
      { prompt: 'Say: She takes the bus to work.', correctAnswer: 'Sie fährt mit dem Bus zur Arbeit.', explanation: 'mit + dative, zur Arbeit fixed.' },
      { prompt: 'Say: I have an appointment at the dentist tomorrow.', correctAnswer: 'Ich habe morgen einen Termin beim Zahnarzt.', explanation: 'beim for the location of the appointment.' },
    ],
    cards: [
      { front: 'Getting to work and being there', back: 'zur Arbeit (going) · auf der Arbeit or im Büro (being).' },
      { front: 'On foot', back: 'zu Fuß — no article, and it goes with gehen.' },
    ],
  },

  'a2-possessive-determiners-fuller': {
    detail: [
      'Two decisions, in order: who owns it (that picks mein, dein, sein, ihr …), and what case the noun is in (that picks the ending).',
      'sein and ihr are the pair to watch. sein belongs to a masculine or neuter owner, ihr to a feminine or plural one — the gender of the thing owned never matters.',
      'Ihr with a capital letter is the polite "your" and appears constantly in official letters and emails: Ihre Unterlagen, Ihren Termin, Ihrem Antrag.',
      'euer drops its second e as soon as an ending is added: euer Auto but eure Wohnung, euren Schlüssel, eurem Nachbarn.',
      'A possessive replaces the article — you can never have both. das mein Auto is impossible; it is simply mein Auto.',
    ],
    patterns: [
      'Owner picks the word · case picks the ending',
      'm/n owner → sein · f/pl owner → ihr · polite → Ihr',
      'euer + ending → eure, euren, eurem',
    ],
    tips: [
      'In a formal email, capital Ihr is the one to get right — lowercase ihr changes the meaning to "her" or "their".',
      'The endings are identical to kein, so if you can say kein Termin / keinen Termin you can say mein Termin / meinen Termin.',
    ],
    mistakes: [
      {
        mistake: 'Die Chefin hat seinen Termin abgesagt.',
        whyWrong: 'The owner is female, so the possessive is ihren, whatever the gender of Termin.',
        correctForm: 'Die Chefin hat ihren Termin abgesagt.',
      },
      {
        mistake: 'Wie ist das Ihre Adresse?',
        whyWrong: 'A possessive replaces the article; the two cannot stand together.',
        correctForm: 'Wie ist Ihre Adresse?',
      },
    ],
    examples: [
      { german: 'Können Sie mir bitte Ihren Ausweis zeigen?', english: 'Could you show me your ID please?', breakdown: 'Polite Ihr, masculine accusative → Ihren.' },
      { german: 'Bringt bitte eure Bücher mit.', english: 'Please bring your books.', breakdown: 'euer drops the e before the plural ending.' },
      { german: 'Sie spricht mit ihrem Chef über den Vertrag.', english: 'She is talking to her boss about the contract.', breakdown: 'Female owner → ihr; dative masculine → ihrem.' },
      { german: 'Unsere Wohnung ist im dritten Stock.', english: 'Our flat is on the third floor.', breakdown: 'unser keeps its e: unsere.' },
    ],
    comparisons: [
      {
        concept: 'sein and ihr',
        explanation: 'English marks the owner too ("his car", "her car"), so the concept is familiar — but German then adds an ending for the case, and learners often get the owner right and the ending wrong, or vice versa. Deciding them one at a time is what makes it reliable.',
      },
    ],
    summary: [
      'Owner first, ending second.',
      'Capital Ihr is polite "your"; lowercase ihr is "her" or "their".',
    ],
    checks: [
      { question: 'A woman and her appointment (der Termin), accusative — which form?', answer: 'ihren Termin', explanation: 'Female owner → ihr; masculine accusative → -en.' },
      { question: 'What is euer before "Wohnung"?', answer: 'eure Wohnung', explanation: 'The second e disappears when an ending is added.' },
    ],
    choices: [
      {
        question: 'Complete: Die Ärztin sucht ___ Kugelschreiber. (der Kugelschreiber)',
        options: ['seinen', 'ihren', 'ihre'],
        correctIndex: 1,
        explanation: 'Female owner → ihr; masculine accusative → ihren.',
      },
      {
        question: 'Which is the polite form in a letter?',
        options: ['ihre Unterlagen', 'Ihre Unterlagen', 'eure Unterlagen'],
        correctIndex: 1,
        explanation: 'Capital Ihr is the polite "your".',
      },
      {
        question: 'Complete: Habt ihr ___ Schlüssel dabei? (euer, plural)',
        options: ['euer', 'eure', 'euren'],
        correctIndex: 1,
        explanation: 'Plural accusative → eure, with the second e dropped.',
      },
      {
        question: 'Which sentence is correct?',
        options: ['Das ist das mein Auto.', 'Das ist mein Auto.', 'Das ist mein das Auto.'],
        correctIndex: 1,
        explanation: 'A possessive replaces the article.',
      },
      {
        question: 'Complete: Ich schreibe ___ Chefin eine Mail. (mein, die Chefin, dative)',
        options: ['meine', 'meiner', 'meinen'],
        correctIndex: 1,
        explanation: 'Feminine dative → meiner.',
      },
    ],
    blanks: [
      { sentence: 'Er sucht ___ Krankenkarte. (sein, die Karte)', answer: 'seine', explanation: 'Male owner → sein; feminine accusative → seine.' },
      { sentence: 'Können Sie bitte ___ Namen buchstabieren? (polite, der Name)', answer: 'Ihren', explanation: 'Capital Ihr, masculine accusative.' },
      { sentence: 'Wir fahren mit ___ Auto. (unser, das Auto)', answer: 'unserem', explanation: 'mit + dative neuter → unserem.' },
      { sentence: 'Bringt bitte ___ Unterlagen mit. (euer)', answer: 'eure', explanation: 'Plural accusative, second e dropped.' },
    ],
    builds: [
      { prompt: 'Say: I forgot my passport.', correctAnswer: 'Ich habe meinen Pass vergessen.', explanation: 'Masculine accusative → meinen.' },
      { prompt: 'Say: She is talking to her landlady.', correctAnswer: 'Sie spricht mit ihrer Vermieterin.', explanation: 'Female owner, feminine dative → ihrer.' },
    ],
    cards: [
      { front: 'Two decisions, in order', back: 'Who owns it (sein/ihr) → then what case (the ending).' },
      { front: 'Ihr vs ihr', back: 'Capital = polite "your" · lowercase = "her" or "their".' },
    ],
  },

  'a2-demonstratives-dieser': {
    detail: [
      'dieser takes exactly the same endings as der, die, das — dieser, diese, dieses, diesen, diesem, dieser. If you know the definite article, you already know this word.',
      'It points at something specific, usually one of several: Ich nehme diesen Termin, nicht den anderen.',
      'jeder (every), welcher (which) and mancher (some) follow the identical pattern, so learning dieser hands you three more words for free.',
      'An adjective after dieser takes the weak endings, exactly as after der: dieser neue Vertrag, mit diesem neuen Vertrag.',
      'In speech Germans very often use a stressed der, die, das instead: DER Termin passt mir. dieser sounds slightly more formal and is safer in writing.',
      'dieser can also stand alone without a noun: Welchen Vertrag meinst du? – Diesen.',
    ],
    patterns: [
      'dieser / diese / dieses — like der / die / das',
      'diesen (m. acc.) · diesem (dat. m/n) · dieser (dat. f.) · diese (pl.)',
      'Same pattern: jeder, welcher, mancher',
    ],
    tips: [
      'Say the definite article first, then swap it: den Vertrag → diesen Vertrag, dem Termin → diesem Termin.',
      'jeder is singular only. For "all" in the plural you need alle: jeder Termin, but alle Termine.',
    ],
    mistakes: [
      {
        mistake: 'Ich nehme dieser Bus.',
        whyWrong: 'nehmen takes the accusative, and masculine accusative is diesen.',
        correctForm: 'Ich nehme diesen Bus.',
      },
      {
        mistake: 'Mit diesen Ticket kannst du fahren.',
        whyWrong: 'das Ticket is neuter and mit takes dative, so it is diesem.',
        correctForm: 'Mit diesem Ticket kannst du fahren.',
      },
    ],
    examples: [
      { german: 'Dieser Termin passt mir gut.', english: 'This appointment suits me.', breakdown: 'Masculine nominative → dieser, like der.' },
      { german: 'Kann ich diesen Vertrag mitnehmen?', english: 'Can I take this contract with me?', breakdown: 'Masculine accusative → diesen.' },
      { german: 'Mit diesem neuen Ticket fahren Sie günstiger.', english: 'With this new ticket you travel more cheaply.', breakdown: 'Dative, and the adjective takes the weak -en.' },
      { german: 'Jeder Antrag braucht eine Unterschrift.', english: 'Every application needs a signature.', breakdown: 'jeder follows the same pattern and is singular only.' },
    ],
    comparisons: [
      {
        concept: 'dieser and der',
        explanation: 'They decline identically and differ only in emphasis: der Termin is "the appointment", dieser Termin is "this one, as opposed to another". In speech a stressed der often does the job of dieser.',
      },
    ],
    summary: [
      'dieser copies the definite article endings exactly.',
      'jeder, welcher and mancher follow the same pattern.',
    ],
    checks: [
      { question: 'What is "this contract" in the accusative? (der Vertrag)', answer: 'diesen Vertrag', explanation: 'Masculine accusative, like den.' },
      { question: 'Which word means "every" and follows the same pattern?', answer: 'jeder', explanation: 'jeder Termin, jeden Tag, jedem Kunden.' },
    ],
    choices: [
      {
        question: 'Complete: Ich nehme ___ Bus. (der Bus)',
        options: ['dieser', 'diesen', 'diesem'],
        correctIndex: 1,
        explanation: 'Masculine accusative → diesen.',
      },
      {
        question: 'Complete: ___ Formular ist neu. (das Formular)',
        options: ['Dieser', 'Diese', 'Dieses'],
        correctIndex: 2,
        explanation: 'Neuter nominative → dieses, like das.',
      },
      {
        question: 'Complete: Mit ___ Karte können Sie bezahlen. (die Karte)',
        options: ['dieser', 'diese', 'diesem'],
        correctIndex: 0,
        explanation: 'Feminine dative → dieser, like der.',
      },
      {
        question: 'Which adjective ending follows dieser?',
        options: ['The strong endings, like after ein', 'The weak endings, like after der', 'No ending at all'],
        correctIndex: 1,
        explanation: 'dieser neue Vertrag, mit diesem neuen Vertrag.',
      },
      {
        question: 'Which word is singular only?',
        options: ['dieser', 'jeder', 'welcher'],
        correctIndex: 1,
        explanation: 'For the plural you need alle: alle Termine.',
      },
    ],
    blanks: [
      { sentence: '___ Dokumente fehlen noch. (plural)', answer: 'Diese', explanation: 'Plural → diese, like die.' },
      { sentence: 'Ich möchte ___ Jacke anprobieren. (die Jacke)', answer: 'diese', explanation: 'Feminine accusative is unchanged: diese.' },
      { sentence: 'Mit ___ Ticket kannst du überall fahren. (das Ticket)', answer: 'diesem', explanation: 'Neuter dative → diesem.' },
      { sentence: '___ Tag mache ich einen Spaziergang. (jeder, der Tag, accusative)', answer: 'Jeden', explanation: 'jeden Tag is the standard way to say "every day".' },
    ],
    builds: [
      { prompt: 'Say: I would like to try on this jacket.', correctAnswer: 'Ich möchte diese Jacke anprobieren.', explanation: 'Feminine accusative → diese; infinitive at the end.' },
      { prompt: 'Say: With this ticket you can travel.', correctAnswer: 'Mit diesem Ticket kannst du fahren.', explanation: 'Neuter dative → diesem.' },
    ],
    cards: [
      { front: 'How does dieser decline?', back: 'Exactly like der/die/das — dieser, diese, dieses, diesen, diesem.' },
      { front: 'Three words for the price of one', back: 'jeder, welcher and mancher follow the same pattern as dieser.' },
    ],
  },

  'a2-indefinite-pronouns': {
    detail: [
      'man is not "man" — it is the general "you", "one" or "people". It always takes a third-person singular verb: man kann, man muss, man darf.',
      'man has its own object forms: einen in the accusative and einem in the dative. Das macht einen müde. Das hilft einem nicht.',
      'jemand and niemand can take endings — jemanden, jemandem — but in everyday speech the bare forms are very common and perfectly acceptable at A2.',
      'etwas and nichts never change, and an adjective after them is capitalised and takes -es: etwas Neues, nichts Wichtiges, etwas Kaltes.',
      'alles is singular: Alles ist vorbereitet, not sind. alle is the plural: Alle sind da.',
      'A useful pair to keep apart: nichts (nothing, a thing) and niemand (nobody, a person).',
    ],
    patterns: [
      'man + third-person singular verb — man kann, man muss',
      'man / einen / einem — nominative, accusative, dative',
      'etwas / nichts + capitalised adjective + -es',
    ],
    tips: [
      'man is the natural way to describe rules and general practice: Man muss vorher einen Termin machen.',
      'alles takes a singular verb; alle takes a plural one.',
    ],
    mistakes: [
      {
        mistake: 'Man können hier mit Karte bezahlen.',
        whyWrong: 'man always takes the third-person singular form.',
        correctForm: 'Man kann hier mit Karte bezahlen.',
      },
      {
        mistake: 'Ich möchte etwas kalt trinken.',
        whyWrong: 'After etwas the adjective is capitalised and takes -es.',
        correctForm: 'Ich möchte etwas Kaltes trinken.',
      },
    ],
    examples: [
      { german: 'Man muss vorher einen Termin machen.', english: 'You have to make an appointment beforehand.', breakdown: 'man for a general rule, singular verb.' },
      { german: 'Hat jemand für mich angerufen?', english: 'Did anyone call for me?', breakdown: 'jemand as the subject.' },
      { german: 'Es gibt nichts Neues.', english: 'There is nothing new.', breakdown: 'After nichts the adjective is capitalised and takes -es.' },
      { german: 'Alles ist schon vorbereitet.', english: 'Everything is already prepared.', breakdown: 'alles is singular: ist, not sind.' },
    ],
    comparisons: [
      {
        concept: 'man and du',
        explanation: 'English uses "you" for both a specific person and people in general. German keeps them apart: Du musst einen Termin machen tells one person what to do; Man muss einen Termin machen states the rule for everybody.',
      },
    ],
    summary: [
      'man takes a singular verb and becomes einen/einem as an object.',
      'etwas and nichts take a capitalised adjective ending in -es.',
    ],
    checks: [
      { question: 'Does man use a singular or plural verb?', answer: 'Singular', explanation: 'man kann, man muss, man darf.' },
      { question: 'How do you say "something cold"?', answer: 'etwas Kaltes', explanation: 'Capitalised adjective with -es.' },
    ],
    choices: [
      {
        question: 'Which sentence is correct?',
        options: ['Man dürfen hier nicht rauchen.', 'Man darf hier nicht rauchen.', 'Man darfst hier nicht rauchen.'],
        correctIndex: 1,
        explanation: 'man takes the third-person singular.',
      },
      {
        question: 'Complete: Ich habe ___ verstanden. (nothing)',
        options: ['niemand', 'nichts', 'nie'],
        correctIndex: 1,
        explanation: 'nichts is for things, niemand for people.',
      },
      {
        question: 'Complete: Im Büro war ___. (nobody)',
        options: ['nichts', 'niemand', 'nie'],
        correctIndex: 1,
        explanation: 'A person → niemand.',
      },
      {
        question: 'Which is correct?',
        options: ['Alles sind fertig.', 'Alles ist fertig.', 'Alle ist fertig.'],
        correctIndex: 1,
        explanation: 'alles is singular; alle would take sind.',
      },
      {
        question: 'How do you say "something important"?',
        options: ['etwas wichtig', 'etwas Wichtiges', 'etwas wichtige'],
        correctIndex: 1,
        explanation: 'Capitalised adjective plus -es.',
      },
    ],
    blanks: [
      { sentence: '___ muss hier leise sein. (general)', answer: 'Man', explanation: 'A general rule → man plus a singular verb.' },
      { sentence: 'Kann mir ___ helfen? (someone)', answer: 'jemand', explanation: 'jemand as the subject.' },
      { sentence: 'Ich möchte ___ Warmes essen.', answer: 'etwas', explanation: 'etwas plus a capitalised adjective in -es.' },
      { sentence: 'Ich habe ___ gehört. (nothing)', answer: 'nichts', explanation: 'nichts for things.' },
    ],
    builds: [
      { prompt: 'Say: You have to make an appointment beforehand.', correctAnswer: 'Man muss vorher einen Termin machen.', explanation: 'man plus a singular modal, infinitive at the end.' },
      { prompt: 'Say: Nobody was in the office.', correctAnswer: 'Niemand war im Büro.', explanation: 'niemand as the subject, singular verb.' },
    ],
    cards: [
      { front: 'man in the accusative and dative', back: 'einen and einem: Das macht einen müde. Das hilft einem nicht.' },
      { front: 'nichts or niemand?', back: 'nichts = nothing (a thing) · niemand = nobody (a person).' },
    ],
  },

  'a2-preposition-question-words': {
    detail: [
      'The split is simple and absolute: things use wo(r)- + preposition, people use the preposition + wen or wem.',
      'The r appears only when the preposition starts with a vowel: worauf, woran, worüber, worum — but womit, wofür, wovon, wozu.',
      'The same split works for answers, using da(r)-: Ich warte darauf (on it) but Ich warte auf ihn (for him).',
      'The case after the preposition follows the verb as usual: warten auf takes accusative, so it is auf wen; sprechen mit takes dative, so it is mit wem.',
      'Für was and mit was are heard in casual speech but are not standard — wofür and womit are the forms to use in an exam or in writing.',
    ],
    patterns: [
      'Thing: wo + preposition — womit, wofür, wovon',
      'Thing, preposition starts with a vowel: wor + preposition — worauf, woran, worüber',
      'Person: preposition + wen (accusative) or wem (dative)',
    ],
    tips: [
      'Decide person or thing first, then build the question. That order is faster than trying to remember individual forms.',
      'If the preposition begins with a vowel, slip in an r — otherwise leave it out.',
    ],
    mistakes: [
      {
        mistake: 'Für was interessierst du dich?',
        whyWrong: 'For a thing, the preposition fuses with wo-: wofür.',
        correctForm: 'Wofür interessierst du dich?',
      },
      {
        mistake: 'Womit sprichst du?',
        whyWrong: 'A person needs the preposition plus wem, not the wo-form.',
        correctForm: 'Mit wem sprichst du?',
      },
    ],
    examples: [
      { german: 'Worauf wartest du?', english: 'What are you waiting for?', breakdown: 'A thing, and auf starts with a vowel → wor + auf.' },
      { german: 'Auf wen wartest du?', english: 'Who are you waiting for?', breakdown: 'A person, and warten auf takes accusative → wen.' },
      { german: 'Mit wem hast du gesprochen?', english: 'Who did you speak to?', breakdown: 'mit takes dative → wem.' },
      { german: 'Womit fährst du zur Arbeit?', english: 'How do you get to work?', breakdown: 'A thing, and mit starts with a consonant → womit.' },
    ],
    comparisons: [
      {
        concept: 'wo(r)- and da(r)-',
        explanation: 'They are the question and the answer built the same way. Worauf wartest du? – Ich warte darauf. The r appears in both for exactly the same reason: to keep two vowels apart.',
      },
    ],
    summary: [
      'Things take wo(r)-, people take the preposition plus wen or wem.',
      'The r appears only before a vowel.',
    ],
    checks: [
      { question: 'Which form answers a question about a thing — darauf or auf ihn?', answer: 'darauf', explanation: 'da(r)- for things, preposition + pronoun for people.' },
      { question: 'Why does worauf have an r but wofür does not?', answer: 'auf begins with a vowel, für does not', explanation: 'The r stops two vowels colliding.' },
    ],
    choices: [
      {
        question: 'Which question asks about a thing?',
        options: ['An wen denkst du?', 'Woran denkst du?', 'Mit wem denkst du?'],
        correctIndex: 1,
        explanation: 'woran for a thing; an wen for a person.',
      },
      {
        question: 'Complete: ___ brauchst du den Nachweis? (a thing, brauchen für)',
        options: ['Für was', 'Wofür', 'Worfür'],
        correctIndex: 1,
        explanation: 'für starts with a consonant, so no r.',
      },
      {
        question: 'Complete: ___ hast du gestern telefoniert? (a person)',
        options: ['Womit', 'Mit wem', 'Wovon'],
        correctIndex: 1,
        explanation: 'A person keeps the preposition and takes wem.',
      },
      {
        question: 'Which answer matches "Worauf wartest du?"',
        options: ['Ich warte auf ihn.', 'Ich warte darauf.', 'Ich warte wem.'],
        correctIndex: 1,
        explanation: 'A thing is answered with da(r)- + preposition.',
      },
      {
        question: 'Complete: ___ sprecht ihr? (about a topic, sprechen über)',
        options: ['Über was', 'Worüber', 'Wer über'],
        correctIndex: 1,
        explanation: 'über starts with a vowel → wor + über.',
      },
    ],
    blanks: [
      { sentence: '___ wartest du? (a thing, warten auf)', answer: 'Worauf', explanation: 'Thing plus a vowel-initial preposition.' },
      { sentence: '___ wartest du? (a person, warten auf)', answer: 'Auf wen', explanation: 'Person, and warten auf takes accusative.' },
      { sentence: '___ fährst du zur Arbeit? (a thing, fahren mit)', answer: 'Womit', explanation: 'mit begins with a consonant, so no r.' },
      { sentence: '___ hast du gesprochen? (a person, sprechen mit)', answer: 'Mit wem', explanation: 'mit takes dative → wem.' },
    ],
    builds: [
      { prompt: 'Ask: What are you thinking about?', correctAnswer: 'Woran denkst du gerade?', explanation: 'denken an, a thing, vowel-initial preposition → woran.' },
      { prompt: 'Ask: Who are you waiting for?', correctAnswer: 'Auf wen wartest du?', explanation: 'A person, warten auf + accusative.' },
    ],
    cards: [
      { front: 'Thing or person?', back: 'Thing: Worauf wartest du? · Person: Auf wen wartest du?' },
      { front: 'When does the r appear?', back: 'Only before a vowel: worauf, woran, worüber — but womit, wofür.' },
    ],
  },
};
