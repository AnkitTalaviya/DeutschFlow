// ─────────────────────────────────────────────────────────────────────────────
// Learning Chapters — Backend Source of Truth
//
// HOW TO ADD A NEW CHAPTER:
//   Copy an existing chapter below, give it a unique id, and fill in the fields.
//   Chapters are ordered by the 'order' field within each level.
//
// HOW TO ADD A NEW LEVEL:
//   Add chapters with the new level value (e.g. level: 'C2') and append them.
// ─────────────────────────────────────────────────────────────────────────────

import type { LearningChapter, LearningActivity, CEFRLevel } from '../types.js';

function makeActivities(
  chapterId: string,
  labels: { grammar: string; flashcards: string; pronunciation: string; story: string; quiz: string; listening: string; writing: string; speaking: string },
): LearningActivity[] {
  return [
    { id: `${chapterId}-grammar`, type: 'grammar', title: labels.grammar, description: 'Open the grammar lessons for this chapter.', buttonLabel: 'Start Grammar', estimatedMinutes: 12, required: true },
    { id: `${chapterId}-flashcards`, type: 'flashcards', title: labels.flashcards, description: 'Practice the vocabulary deck for this chapter.', buttonLabel: 'Load Flashcards', estimatedMinutes: 12, required: true },
    { id: `${chapterId}-pronunciation`, type: 'pronunciation', title: labels.pronunciation, description: 'Practice key sounds and phrases from this chapter.', buttonLabel: 'Start Pronunciation', estimatedMinutes: 8, required: false },
    { id: `${chapterId}-story`, type: 'story', title: labels.story, description: 'Read or generate a short story in German.', buttonLabel: 'Load Story', estimatedMinutes: 10, required: false },
    { id: `${chapterId}-quiz`, type: 'quiz', title: labels.quiz, description: 'Check the core grammar and vocabulary from this chapter.', buttonLabel: 'Start Quiz', estimatedMinutes: 8, required: true },
    { id: `${chapterId}-listening`, type: 'listening', title: labels.listening, description: 'Listen to short German prompts and practice comprehension.', buttonLabel: 'Start Listening', estimatedMinutes: 7, required: false },
    { id: `${chapterId}-writing`, type: 'writing', title: labels.writing, description: 'Write a short answer using this chapter\'s vocabulary.', buttonLabel: 'Start Writing', estimatedMinutes: 10, required: true },
    { id: `${chapterId}-speaking`, type: 'speaking', title: labels.speaking, description: 'Use the prompt as a speaking drill.', buttonLabel: 'Practice Speaking', estimatedMinutes: 7, required: false },
  ];
}

// ── A1 Chapters ───────────────────────────────────────────────────────────────

const a1Chapters: LearningChapter[] = [
  {
    id: 'a1-chapter-01-greetings', level: 'A1', order: 1,
    title: 'First German Words & Greetings', subtitle: 'Say hello and build your first sentence.',
    realLifeGoal: 'Greet people, say your name, and understand basic polite phrases.',
    estimatedMinutes: 55, difficulty: 'easy',
    outcomes: ['Use common greetings and polite phrases.', 'Recognize personal pronouns and simple main clauses.', 'Introduce yourself with ich heiße and ich bin.'],
    grammarTopicIds: ['a1-sentence-structure', 'a1-personal-pronouns', 'a1-sein', 'a1-du-sie-formality'],
    vocabThemes: ['Greetings', 'Daily Conversation'], pronunciationFocus: ['ich', 'ch', 'ei vs ie', 'polite intonation'],
    storyPrompt: { title: 'Mein erster Tag in Deutschland', topic: 'first greetings in Germany', level: 'A1', fallbackStaticReadingId: 'a1-reading-greetings' },
    listeningPrompt: { title: 'Greeting people politely', task: 'Listen for hello, goodbye, please, thank you, and formal address.' },
    writingPrompt: { title: 'Introduce yourself', prompt: 'Write 3 short sentences: your name, where you are from, and one greeting.', minWords: 15 },
    activities: makeActivities('a1-chapter-01-greetings', { grammar: 'Sentence basics, pronouns, and sein', flashcards: 'Greetings and polite phrases', pronunciation: 'ich, ch, ei, and ie', story: 'Mein erster Tag in Deutschland', quiz: 'Greetings + sentence order check', listening: 'Recognize basic greetings', writing: 'Write your first introduction', speaking: 'Say hello in formal and informal style' }),
    completionRules: { requiredActivityIds: ['a1-chapter-01-greetings-grammar', 'a1-chapter-01-greetings-flashcards', 'a1-chapter-01-greetings-quiz', 'a1-chapter-01-greetings-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-02-introducing-yourself', level: 'A1', order: 2,
    title: 'Introducing Yourself', subtitle: 'Talk about name, origin, language, and basic facts.',
    realLifeGoal: 'Introduce yourself in a class, office, or new social situation.',
    estimatedMinutes: 60, difficulty: 'easy',
    unlockRequirement: { previousChapterId: 'a1-chapter-01-greetings', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Ask and answer simple W-questions.', 'Use sein and haben for personal facts.', 'Choose du or Sie appropriately.'],
    grammarTopicIds: ['a1-w-questions', 'a1-yes-no-questions', 'a1-haben', 'a1-v2-rule'],
    vocabThemes: ['Daily Conversation', 'Greetings'], pronunciationFocus: ['w sound', 'sentence melody in questions', 'long vowels'],
    storyPrompt: { title: 'Ich stelle mich vor', topic: 'introducing yourself in a German course', level: 'A1', fallbackStaticReadingId: 'a1-reading-introductions' },
    listeningPrompt: { title: 'Names and countries', task: 'Listen for name, country, language, and city.' },
    writingPrompt: { title: 'My mini profile', prompt: 'Write 4 sentences introducing yourself to a German teacher.', minWords: 20 },
    activities: makeActivities('a1-chapter-02-introducing-yourself', { grammar: 'Questions, haben, and V2 word order', flashcards: 'Daily conversation basics', pronunciation: 'Questions and long vowels', story: 'Ich stelle mich vor', quiz: 'Introduction questions', listening: 'Hear personal details', writing: 'Write a mini profile', speaking: 'Answer a first-day course interview' }),
    completionRules: { requiredActivityIds: ['a1-chapter-02-introducing-yourself-grammar', 'a1-chapter-02-introducing-yourself-flashcards', 'a1-chapter-02-introducing-yourself-quiz', 'a1-chapter-02-introducing-yourself-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-03-family-people', level: 'A1', order: 3,
    title: 'Family & People', subtitle: 'Talk about people, relationships, and simple descriptions.',
    realLifeGoal: 'Describe your family and ask about other people.',
    estimatedMinutes: 65, difficulty: 'easy',
    unlockRequirement: { previousChapterId: 'a1-chapter-02-introducing-yourself', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use der, die, das with common people nouns.', 'Use possessive articles like mein and meine.', 'Describe people with simple adjectives.'],
    grammarTopicIds: ['a1-articles', 'a1-noun-gender', 'a1-possessive-articles', 'a1-adjective-predicate'],
    vocabThemes: ['Family', 'Daily Conversation'], pronunciationFocus: ['sch', 'st/sp', 'word stress in family words'],
    storyPrompt: { title: 'Meine Familie', topic: 'talking about family and people', level: 'A1', fallbackStaticReadingId: 'a1-reading-family' },
    listeningPrompt: { title: 'Family introductions', task: 'Listen for family members, ages, and simple adjectives.' },
    writingPrompt: { title: 'My family', prompt: 'Write 5 short sentences about your family or people close to you.', minWords: 25 },
    activities: makeActivities('a1-chapter-03-family-people', { grammar: 'Articles, gender, and possession', flashcards: 'Family vocabulary', pronunciation: 'sch, st, and sp sounds', story: 'Meine Familie', quiz: 'Family + articles check', listening: 'Understand family descriptions', writing: 'Describe your family', speaking: 'Introduce two people you know' }),
    completionRules: { requiredActivityIds: ['a1-chapter-03-family-people-grammar', 'a1-chapter-03-family-people-flashcards', 'a1-chapter-03-family-people-quiz', 'a1-chapter-03-family-people-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-04-numbers-time-dates', level: 'A1', order: 4,
    title: 'Numbers, Time & Dates', subtitle: 'Handle schedules, appointments, and simple quantities.',
    realLifeGoal: 'Understand times, dates, prices, phone numbers, and appointments.',
    estimatedMinutes: 60, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-03-family-people', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Count and recognize basic numbers.', 'Tell the time and understand dates.', 'Use simple time information in sentence order.'],
    grammarTopicIds: ['a1-numbers', 'a1-time-clock', 'a1-dates-days', 'a1-word-order-tmp'],
    vocabThemes: ['Daily Conversation', 'Work'], pronunciationFocus: ['z', 'ei', 'zw sounds', 'number rhythm'],
    storyPrompt: { title: 'Mein Montag', topic: 'a simple Monday schedule', level: 'A1', fallbackStaticReadingId: 'a1-reading-time' },
    listeningPrompt: { title: 'Appointment times', task: 'Listen for days, clock times, and short schedule phrases.' },
    writingPrompt: { title: 'My schedule', prompt: 'Write 5 sentences about your day using times or days.', minWords: 25 },
    activities: makeActivities('a1-chapter-04-numbers-time-dates', { grammar: 'Numbers, time, dates, and time-manner-place', flashcards: 'Time and appointment words', pronunciation: 'Number sounds', story: 'Mein Montag', quiz: 'Time + schedule check', listening: 'Hear appointment times', writing: 'Write your daily schedule', speaking: 'Say three appointment times aloud' }),
    completionRules: { requiredActivityIds: ['a1-chapter-04-numbers-time-dates-grammar', 'a1-chapter-04-numbers-time-dates-flashcards', 'a1-chapter-04-numbers-time-dates-quiz', 'a1-chapter-04-numbers-time-dates-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-05-food-supermarket-cafe', level: 'A1', order: 5,
    title: 'Food, Supermarket & Cafe', subtitle: 'Order, shop, pay, and ask politely.',
    realLifeGoal: 'Buy food, order in a cafe, and understand simple checkout language.',
    estimatedMinutes: 65, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-04-numbers-time-dates', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use accusative for direct objects.', 'Use möchten and gern for polite wants.', 'Use kein for negating nouns.'],
    grammarTopicIds: ['a1-accusative-case', 'a1-moechten', 'a1-gern', 'a1-kein-negation'],
    vocabThemes: ['Food & Drinks', 'Daily Conversation'], pronunciationFocus: ['oe sound in möchte', 'r after vowels', 'polite falling intonation'],
    storyPrompt: { title: 'Im Cafe', topic: 'ordering food and drinks in a cafe', level: 'A1', fallbackStaticReadingId: 'a1-reading-food' },
    listeningPrompt: { title: 'At the counter', task: 'Listen for items, prices, please, and anything else.' },
    writingPrompt: { title: 'My cafe order', prompt: 'Write a short cafe order with at least 4 food or drink words.', minWords: 25 },
    activities: makeActivities('a1-chapter-05-food-supermarket-cafe', { grammar: 'Accusative, möchten, gern, and kein', flashcards: 'Food and polite ordering', pronunciation: 'möchte and cafe phrases', story: 'Im Cafe', quiz: 'Ordering + accusative check', listening: 'Understand a cafe order', writing: 'Write a cafe order', speaking: 'Roleplay ordering coffee' }),
    completionRules: { requiredActivityIds: ['a1-chapter-05-food-supermarket-cafe-grammar', 'a1-chapter-05-food-supermarket-cafe-flashcards', 'a1-chapter-05-food-supermarket-cafe-quiz', 'a1-chapter-05-food-supermarket-cafe-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-06-daily-routine-hobbies', level: 'A1', order: 6,
    title: 'Daily Routine & Hobbies', subtitle: 'Talk about regular actions and free time.',
    realLifeGoal: 'Explain your day, your hobbies, and what you like doing.',
    estimatedMinutes: 70, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-05-food-supermarket-cafe', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Conjugate present-tense verbs.', 'Use separable verbs for daily routine.', 'Use gern and mögen for likes.'],
    grammarTopicIds: ['a1-present-tense', 'a1-irregular-present', 'a1-separable-verbs', 'a1-modal-moegen'],
    vocabThemes: ['Daily Conversation', 'Work'], pronunciationFocus: ['verb endings -e, -st, -t', 'separable verb stress'],
    storyPrompt: { title: 'Ein normaler Tag', topic: 'daily routine and hobbies', level: 'A1', fallbackStaticReadingId: 'a1-reading-routine' },
    listeningPrompt: { title: 'Daily routine', task: 'Listen for actions, times, and hobby words.' },
    writingPrompt: { title: 'My day', prompt: 'Write 6 short sentences about your normal day and one hobby.', minWords: 35 },
    activities: makeActivities('a1-chapter-06-daily-routine-hobbies', { grammar: 'Present tense and separable verbs', flashcards: 'Routine and work words', pronunciation: 'Verb endings', story: 'Ein normaler Tag', quiz: 'Routine verbs check', listening: 'Follow a daily routine', writing: 'Write about your day', speaking: 'Describe your morning aloud' }),
    completionRules: { requiredActivityIds: ['a1-chapter-06-daily-routine-hobbies-grammar', 'a1-chapter-06-daily-routine-hobbies-flashcards', 'a1-chapter-06-daily-routine-hobbies-quiz', 'a1-chapter-06-daily-routine-hobbies-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-07-city-directions-transport', level: 'A1', order: 7,
    title: 'City, Directions & Transport', subtitle: 'Move around town and ask where things are.',
    realLifeGoal: 'Ask for directions, understand simple route instructions, and talk about places.',
    estimatedMinutes: 65, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-06-daily-routine-hobbies', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use es gibt for places.', 'Use dative and accusative prepositions in basic contexts.', 'Understand left, right, and straight ahead.'],
    grammarTopicIds: ['a1-es-gibt', 'a1-prepositions-dative', 'a1-prepositions-accusative', 'a1-two-way-prepositions'],
    vocabThemes: ['City & Directions', 'Daily Conversation'], pronunciationFocus: ['ue/oe sounds', 'links/rechts clarity', 'compound nouns'],
    storyPrompt: { title: 'Wo ist der Bahnhof?', topic: 'asking for directions to the train station', level: 'A1', fallbackStaticReadingId: 'a1-reading-city' },
    listeningPrompt: { title: 'Street directions', task: 'Listen for left, right, straight ahead, next to, and station.' },
    writingPrompt: { title: 'Directions to a place', prompt: 'Write simple directions from your home to a nearby place.', minWords: 30 },
    activities: makeActivities('a1-chapter-07-city-directions-transport', { grammar: 'Prepositions and es gibt', flashcards: 'City and directions', pronunciation: 'Direction words', story: 'Wo ist der Bahnhof?', quiz: 'Directions + prepositions check', listening: 'Follow route instructions', writing: 'Write simple directions', speaking: 'Ask for the train station' }),
    completionRules: { requiredActivityIds: ['a1-chapter-07-city-directions-transport-grammar', 'a1-chapter-07-city-directions-transport-flashcards', 'a1-chapter-07-city-directions-transport-quiz', 'a1-chapter-07-city-directions-transport-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-08-housing-apartment', level: 'A1', order: 8,
    title: 'Housing & Apartment', subtitle: 'Describe where you live and what you need.',
    realLifeGoal: 'Talk about an apartment, rooms, rent, and basic housing problems.',
    estimatedMinutes: 65, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-07-city-directions-transport', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use dative for static location.', 'Use possessives for rooms and objects.', 'Use nicht and kein for simple problems.'],
    grammarTopicIds: ['a1-dative-intro', 'a1-cases-overview', 'a1-nicht-negation', 'a1-possessive-articles'],
    vocabThemes: ['Ausländerbehörde / Visa', 'Daily Conversation'], pronunciationFocus: ['wohn sound', 'ng in Wohnung', 'short vs long vowels'],
    storyPrompt: { title: 'Meine Wohnung', topic: 'describing a small apartment', level: 'A1', fallbackStaticReadingId: 'a1-reading-housing' },
    listeningPrompt: { title: 'Apartment description', task: 'Listen for rooms, floor, rent, and simple problems.' },
    writingPrompt: { title: 'My apartment', prompt: 'Write 5 sentences about your room, apartment, or dream apartment.', minWords: 30 },
    activities: makeActivities('a1-chapter-08-housing-apartment', { grammar: 'Dative, cases, and negation', flashcards: 'Apartment and document words', pronunciation: 'Wohnung and room words', story: 'Meine Wohnung', quiz: 'Housing + dative check', listening: 'Understand an apartment description', writing: 'Describe your apartment', speaking: 'Say what your apartment has' }),
    completionRules: { requiredActivityIds: ['a1-chapter-08-housing-apartment-grammar', 'a1-chapter-08-housing-apartment-flashcards', 'a1-chapter-08-housing-apartment-quiz', 'a1-chapter-08-housing-apartment-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-09-doctor-health', level: 'A1', order: 9,
    title: 'Doctor & Health Basics', subtitle: 'Say what hurts and understand simple advice.',
    realLifeGoal: 'Make a basic doctor appointment and explain simple symptoms.',
    estimatedMinutes: 65, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-08-housing-apartment', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use müssen and können for needs and ability.', 'Use imperative forms for advice.', 'Understand body and appointment phrases.'],
    grammarTopicIds: ['a1-modal-muessen', 'a1-modal-koennen', 'a1-imperative', 'a1-accusative-case'],
    vocabThemes: ['Doctor Appointment', 'Daily Conversation'], pronunciationFocus: ['arzt cluster', 'schmerz', 'formal advice intonation'],
    storyPrompt: { title: 'Beim Arzt', topic: 'a simple doctor appointment', level: 'A1', fallbackStaticReadingId: 'a1-reading-health' },
    listeningPrompt: { title: 'At the doctor', task: 'Listen for symptoms, appointment time, and advice.' },
    writingPrompt: { title: 'My symptoms', prompt: 'Write a short message to a doctor saying what hurts and asking for an appointment.', minWords: 35 },
    activities: makeActivities('a1-chapter-09-doctor-health', { grammar: 'Modal verbs and imperative', flashcards: 'Doctor appointment words', pronunciation: 'Health words', story: 'Beim Arzt', quiz: 'Doctor + modal verbs check', listening: 'Understand basic medical advice', writing: 'Write a doctor message', speaking: 'Explain one symptom' }),
    completionRules: { requiredActivityIds: ['a1-chapter-09-doctor-health-grammar', 'a1-chapter-09-doctor-health-flashcards', 'a1-chapter-09-doctor-health-quiz', 'a1-chapter-09-doctor-health-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-10-university-work', level: 'A1', order: 10,
    title: 'University & Work Basics', subtitle: 'Handle simple school and office communication.',
    realLifeGoal: 'Talk about your work or studies and understand basic office/classroom language.',
    estimatedMinutes: 70, difficulty: 'medium',
    unlockRequirement: { previousChapterId: 'a1-chapter-09-doctor-health', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use sollen, wollen, and dürfen in simple situations.', 'Use coordinators to connect basic ideas.', 'Read short office or class messages.'],
    grammarTopicIds: ['a1-modal-sollen', 'a1-modal-wollen', 'a1-modal-duerfen', 'a1-und-aber-oder'],
    vocabThemes: ['Work', 'Daily Conversation'], pronunciationFocus: ['wollen vs wohnen', 'ue in Büro', 'sentence stress in requests'],
    storyPrompt: { title: 'Im Büro', topic: 'a first day at work or university', level: 'A1', fallbackStaticReadingId: 'a1-reading-work' },
    listeningPrompt: { title: 'Office basics', task: 'Listen for colleague, office, break, task, and permission.' },
    writingPrompt: { title: 'Work or study message', prompt: 'Write a short message saying where you work or study and what you need today.', minWords: 35 },
    activities: makeActivities('a1-chapter-10-university-work', { grammar: 'Modal verbs and connectors', flashcards: 'Work and study words', pronunciation: 'Office words', story: 'Im Büro', quiz: 'Work + modal verbs check', listening: 'Understand a simple work message', writing: 'Write a work/study message', speaking: 'Ask a colleague for help' }),
    completionRules: { requiredActivityIds: ['a1-chapter-10-university-work-grammar', 'a1-chapter-10-university-work-flashcards', 'a1-chapter-10-university-work-quiz', 'a1-chapter-10-university-work-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-11-bureaucracy', level: 'A1', order: 11,
    title: 'Ausländerbehörde / German Bureaucracy Basics', subtitle: 'Appointments, forms, documents, and polite office phrases.',
    realLifeGoal: 'Survive a basic appointment at an office using simple German.',
    estimatedMinutes: 75, difficulty: 'hard',
    unlockRequirement: { previousChapterId: 'a1-chapter-10-university-work', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Use dass and weil at recognition level.', 'Understand documents and appointment language.', 'Ask for repetition or clarification politely.'],
    grammarTopicIds: ['a1-dass', 'a1-weil', 'a1-inversion', 'a1-man'],
    vocabThemes: ['Ausländerbehörde / Visa', 'Daily Conversation'], pronunciationFocus: ['long compound words', 'behörde rhythm', 'formal speech pace'],
    storyPrompt: { title: 'Ein Termin beim Amt', topic: 'a simple office appointment for documents', level: 'A1', fallbackStaticReadingId: 'a1-reading-bureaucracy' },
    listeningPrompt: { title: 'At the office counter', task: 'Listen for passport, form, registration, appointment, and please wait.' },
    writingPrompt: { title: 'Office appointment note', prompt: 'Write a short note asking what documents you need for an appointment.', minWords: 40 },
    activities: makeActivities('a1-chapter-11-bureaucracy', { grammar: 'weil, dass, inversion, and man', flashcards: 'Visa and office words', pronunciation: 'Long official words', story: 'Ein Termin beim Amt', quiz: 'Bureaucracy + clauses check', listening: 'Understand office instructions', writing: 'Ask about documents', speaking: 'Ask someone to repeat slowly' }),
    completionRules: { requiredActivityIds: ['a1-chapter-11-bureaucracy-grammar', 'a1-chapter-11-bureaucracy-flashcards', 'a1-chapter-11-bureaucracy-quiz', 'a1-chapter-11-bureaucracy-writing'], minQuizScore: 70, minFlashcardsReviewed: 8 },
  },
  {
    id: 'a1-chapter-12-review-final', level: 'A1', order: 12,
    title: 'A1 Review & Final Challenge', subtitle: 'Pull the whole A1 course together.',
    realLifeGoal: 'Handle a simple day in Germany using greetings, shopping, travel, work, and appointments.',
    estimatedMinutes: 90, difficulty: 'hard',
    unlockRequirement: { previousChapterId: 'a1-chapter-11-bureaucracy', minCompletionPercent: 70, minQuizScore: 70 },
    outcomes: ['Review A1 cases and word order.', 'Use Perfekt at recognition level.', 'Complete a final mixed practice set.'],
    grammarTopicIds: ['a1-cases-overview', 'a1-perfekt-haben', 'a1-perfekt-sein', 'a1-partizip-regular', 'a1-partizip-irregular'],
    vocabThemes: ['Greetings', 'Food & Drinks', 'City & Directions', 'Doctor Appointment', 'Work', 'Ausländerbehörde / Visa'],
    pronunciationFocus: ['mixed review', 'clear vowels', 'sentence rhythm'],
    storyPrompt: { title: 'Ein Tag in Deutschland', topic: 'a full beginner day in Germany', level: 'A1', fallbackStaticReadingId: 'a1-reading-review' },
    listeningPrompt: { title: 'A1 mixed listening', task: 'Listen for greetings, time, food, directions, office words, and health phrases.' },
    writingPrompt: { title: 'My A1 final text', prompt: 'Write 8-10 simple sentences about a day in Germany using at least 3 A1 themes.', minWords: 55 },
    activities: makeActivities('a1-chapter-12-review-final', { grammar: 'A1 cases and Perfekt review', flashcards: 'Mixed A1 review deck', pronunciation: 'Full A1 sound review', story: 'Ein Tag in Deutschland', quiz: 'A1 final challenge', listening: 'Mixed A1 listening', writing: 'Write a full A1 day', speaking: 'Tell your day aloud' }),
    completionRules: { requiredActivityIds: ['a1-chapter-12-review-final-grammar', 'a1-chapter-12-review-final-flashcards', 'a1-chapter-12-review-final-quiz', 'a1-chapter-12-review-final-writing'], minQuizScore: 75, minFlashcardsReviewed: 15 },
  },
];

// ── A2+ Chapters ──────────────────────────────────────────────────────────────
// Add A2, B1, B2, C1, C2 chapters below following the same pattern as A1.

const a2Chapters: LearningChapter[] = [];
const b1Chapters: LearningChapter[] = [];
const b2Chapters: LearningChapter[] = [];
const c1Chapters: LearningChapter[] = [];
const c2Chapters: LearningChapter[] = [];

// ── Aggregated exports ────────────────────────────────────────────────────────

export const ALL_CHAPTERS: LearningChapter[] = [
  ...a1Chapters, ...a2Chapters, ...b1Chapters, ...b2Chapters, ...c1Chapters, ...c2Chapters,
];

export function getChaptersByLevel(level: CEFRLevel): LearningChapter[] {
  return ALL_CHAPTERS.filter((c) => c.level === level).sort((a, b) => a.order - b.order);
}

export function getChapterById(id: string): LearningChapter | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}
