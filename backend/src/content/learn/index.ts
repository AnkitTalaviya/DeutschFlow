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
    listeningPrompt: {
      title: 'Greeting people politely',
      task: 'Listen for hello, goodbye, please, thank you, and formal address.',
      script: 'Guten Morgen! Ich heiße Anna. Ich komme aus Deutschland. Heute ist Montag. Die Sonne scheint und es ist ein schöner Tag. Auf dem Weg zur Schule treffe ich meinen Freund Tom. Hallo, Tom! Wie geht es dir? Tom lächelt und sagt: Danke, gut! Und dir? Mir geht es auch sehr gut, danke! Wir gehen zusammen zur Schule. In der Schule begrüßen wir unsere Lehrerin, Frau Schmidt. Guten Morgen, Frau Schmidt! sagen wir. Guten Morgen, Anna und Tom! Wie geht es euch? Danke, sehr gut! Ein neuer Student betritt die Klasse. Er sagt: Hallo! Ich heiße Lukas. Ich komme aus Österreich. Ich sage: Hallo, Lukas! Schön, dich kennenzulernen. Ich bin Anna. Frau Schmidt sagt: Willkommen in unserer Klasse, Lukas! Nach der Stunde gehen wir in die Cafeteria. Guten Appetit! sagen alle. Das Essen ist lecker. Am Nachmittag geht Tom nach Hause. Tschüs, Anna! Bis morgen! Auf Wiedersehen, Tom! Schönen Abend! Am Abend ist meine Familie zusammen. Mama sagt: Guten Abend! Das Abendessen ist fertig. Wir essen zusammen und sprechen. Um zehn Uhr gehe ich schlafen. Gute Nacht, Mama! Gute Nacht, Papa! Gute Nacht, Anna! Schlaf gut und bis morgen!',
      translation: 'Good morning! My name is Anna. I come from Germany. Today is Monday. The sun is shining and it is a beautiful day. On the way to school I meet my friend Tom. "Hello, Tom! How are you?" Tom smiles and says: "Thanks, fine! And you?" "I am very well too, thank you!" We walk to school together. At school we greet our teacher, Mrs. Schmidt. "Good morning, Mrs. Schmidt!" we say. "Good morning, Anna and Tom! How are you?" "Thanks, very good!" A new student enters the class. He says: "Hello! My name is Lukas. I come from Austria." I say: "Hello, Lukas! Nice to meet you. I am Anna." Mrs. Schmidt says: "Welcome to our class, Lukas!" After the lesson we go to the cafeteria. "Enjoy your meal!" everyone says. The food is delicious. In the afternoon Tom goes home. "Bye, Anna! See you tomorrow!" "Goodbye, Tom! Have a nice evening!" In the evening my family is together. Mom says: "Good evening! Dinner is ready." We eat together and talk. At ten o\'clock I go to sleep. "Good night, Mom! Good night, Dad!" "Good night, Anna! Sleep well and see you tomorrow!"',
    },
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
    listeningPrompt: {
      title: 'Names and countries',
      task: 'Listen for name, country, language, and city.',
      script: 'Hallo! Ich heiße David. Ich bin fünfundzwanzig Jahre alt. Ich komme aus Indien, aber ich wohne jetzt in Berlin. Ich spreche Englisch und Hindi. Jetzt lerne ich Deutsch. Heute ist mein erster Tag im Deutschkurs. Im Kurs sind viele Menschen aus verschiedenen Ländern. Neben mir sitzt eine Frau. Sie sagt: Guten Tag! Ich bin Sofia. Ich komme aus Spanien. Ich wohne in München. Ich frage: Sprichst du Deutsch? Sie antwortet: Ja, ein bisschen. Und du? Ich sage: Ich lerne noch. Auf der anderen Seite sitzt ein Mann. Er heißt Kenji. Er kommt aus Japan. Er sagt: Ich lebe seit zwei Monaten in Hamburg. Ich verstehe noch nicht viel, aber ich lerne schnell. Unsere Lehrerin, Frau Berg, begrüßt alle. Sie sagt: Willkommen! Bitte stellen Sie sich vor. Sagen Sie Ihren Namen, woher Sie kommen, und was Sie sprechen. Ich sage: Ich heiße David. Ich komme aus Indien. Ich wohne in Berlin, Hauptstraße zehn. Ich spreche Englisch und Hindi, und ich lerne jetzt Deutsch. Frau Berg lächelt und sagt: Sehr gut, David! Nach der Stunde sprechen Sofia, Kenji und ich auf Englisch. Wir trinken Kaffee und lachen viel. Das war ein guter Tag.',
      translation: 'Hello! My name is David. I am twenty-five years old. I come from India, but I live in Berlin now. I speak English and Hindi. Now I am learning German. Today is my first day in the German course. In the course there are many people from different countries. Next to me sits a woman. She says: "Good day! I am Sofia. I come from Spain. I live in Munich." I ask: "Do you speak German?" She answers: "Yes, a little. And you?" I say: "I am still learning." On the other side sits a man. His name is Kenji. He comes from Japan. He says: "I have been living in Hamburg for two months. I do not understand much yet, but I learn quickly." Our teacher, Ms. Berg, greets everyone. She says: "Welcome! Please introduce yourself. Say your name, where you come from, and what you speak." I say: "My name is David. I come from India. I live in Berlin, Hauptstrasse ten. I speak English and Hindi, and I am learning German now." Ms. Berg smiles and says: "Very good, David!" After the lesson Sofia, Kenji and I speak in English. We drink coffee and laugh a lot. That was a good day.',
    },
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
    listeningPrompt: {
      title: 'Family introductions',
      task: 'Listen for family members, ages, and simple adjectives.',
      script: 'Meine Familie ist nicht sehr groß, aber ich liebe sie sehr. Ich heiße Maria und ich bin dreiundzwanzig Jahre alt. Mein Vater heißt Klaus. Er ist zweiundfünfzig Jahre alt und er ist Lehrer. Er ist groß und freundlich. Meine Mutter heißt Sabine. Sie ist neunundvierzig Jahre alt. Sie ist Ärztin. Sie ist sehr klug und nett. Ich habe einen Bruder. Sein Name ist Jonas. Er ist neunzehn Jahre alt und er studiert Informatik in München. Er ist lustig und sportlich. Ich habe auch eine Schwester. Sie heißt Lena. Lena ist sechzehn Jahre alt. Sie ist in der Schule. Sie ist sehr kreativ und malt gern Bilder. Meine Großmutter wohnt auch bei uns. Alle nennen sie Oma Erna. Sie ist achtundsiebzig Jahre alt. Sie kocht sehr gut und erzählt schöne Geschichten. Mein Großvater ist leider gestorben. Wir vermissen ihn sehr. Am Wochenende kommen meine Tante und mein Onkel zu Besuch. Sie haben zwei kleine Kinder, meine Cousine Lisa und meinen Cousin Tobias. Lisa ist fünf und Tobias ist acht Jahre alt. Zusammen spielen wir im Garten. Meine Familie ist laut und fröhlich. Wir lachen viel und wir helfen uns gegenseitig. Ich bin sehr glücklich.',
      translation: 'My family is not very big, but I love them very much. My name is Maria and I am twenty-three years old. My father\'s name is Klaus. He is fifty-two years old and he is a teacher. He is tall and friendly. My mother\'s name is Sabine. She is forty-nine years old. She is a doctor. She is very smart and kind. I have a brother. His name is Jonas. He is nineteen years old and he studies computer science in Munich. He is funny and sporty. I also have a sister. Her name is Lena. Lena is sixteen years old. She is at school. She is very creative and likes to paint pictures. My grandmother also lives with us. Everyone calls her Grandma Erna. She is seventy-eight years old. She cooks very well and tells lovely stories. My grandfather has unfortunately passed away. We miss him very much. On the weekend my aunt and uncle come to visit. They have two small children, my cousin Lisa and my cousin Tobias. Lisa is five and Tobias is eight years old. Together we play in the garden. My family is loud and cheerful. We laugh a lot and we help each other. I am very happy.',
    },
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
    listeningPrompt: {
      title: 'Appointment times',
      task: 'Listen for days, clock times, and short schedule phrases.',
      script: 'Es ist sieben Uhr morgens. Mein Wecker klingelt. Ich stehe auf und dusche. Um halb acht esse ich Frühstück. Um acht Uhr gehe ich zur Arbeit. Der Bus kommt um acht Uhr zehn. Ich bin um halb neun im Büro. Meine Kollegin Petra fragt: Hast du heute einen Termin? Ich sage: Ja! Um zehn Uhr habe ich ein Meeting. Das dauert eine Stunde. Um zwölf Uhr esse ich Mittagessen in der Kantine. Das Essen kostet vier Euro fünfzig. Um zwei Uhr nachmittags habe ich einen Arzttermin. Der Arzt sagt: Der nächste Termin ist am Donnerstag, den sechzehnten März, um Viertel nach drei. Ich schreibe das in meinen Kalender. Um fünf Uhr gehe ich nach Hause. Der Supermarkt schließt um acht Uhr abends. Ich kaufe schnell Brot, Milch und Äpfel. Zu Hause koche ich Abendessen. Ich esse um halb sieben. Am Abend ruft mein Freund an. Er fragt: Kommst du am Samstag zum Fußballspiel? Das Spiel beginnt um halb vier. Ich sage: Ja, gerne! Bis Samstag! Ich gehe um elf Uhr schlafen. Morgen ist Dienstag. Ich habe um neun Uhr einen wichtigen Termin. Ich stelle meinen Wecker auf Viertel vor sieben.',
      translation: 'It is seven o\'clock in the morning. My alarm clock rings. I get up and shower. At half past seven I eat breakfast. At eight o\'clock I go to work. The bus comes at ten past eight. I am at the office at half past eight. My colleague Petra asks: "Do you have an appointment today?" I say: "Yes! At ten o\'clock I have a meeting. It lasts one hour." At twelve o\'clock I eat lunch in the canteen. The food costs four euros fifty. At two o\'clock in the afternoon I have a doctor\'s appointment. The doctor says: "The next appointment is on Thursday, the sixteenth of March, at quarter past three." I write this in my calendar. At five o\'clock I go home. The supermarket closes at eight o\'clock in the evening. I quickly buy bread, milk and apples. At home I cook dinner. I eat at half past six. In the evening my friend calls. He asks: "Are you coming to the football game on Saturday? The game starts at half past three." I say: "Yes, gladly! See you Saturday!" I go to sleep at eleven o\'clock. Tomorrow is Tuesday. I have an important appointment at nine o\'clock. I set my alarm for quarter to seven.',
    },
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
    listeningPrompt: {
      title: 'At the counter',
      task: 'Listen for items, prices, please, and anything else.',
      script: 'Guten Morgen! Heute gehe ich in ein Café. Das Café heißt Café Central und es ist sehr gemütlich. Ich setze mich an einen Tisch am Fenster. Die Kellnerin kommt und fragt: Was möchten Sie bitte? Ich sage: Ich möchte einen Kaffee und ein Croissant, bitte. Die Kellnerin fragt: Mit Milch oder ohne? Ich antworte: Mit Milch, bitte. Und das Croissant möchte ich mit Butter. Die Kellnerin nickt und sagt: Sehr gerne. Kommt sofort! Der Kaffee ist heiß und lecker. Das Croissant ist frisch und knusprig. Nach einer Weile kommt meine Freundin Sarah. Sie sagt: Hallo! Was nimmst du? Ich sage: Ich habe Kaffee und ein Croissant. Sehr gut! Sarah ruft die Kellnerin: Entschuldigung! Ich möchte bitte einen Tee mit Zitrone und einen Apfelkuchen. Die Kellnerin antwortet: Natürlich. Der Apfelkuchen kostet drei Euro achtzig und der Tee kostet zwei Euro zwanzig. Sarah bezahlt mit Karte. Wir sprechen und lachen. Dann möchte ich auch noch ein Stück Schokoladenkuchen. Die Kellnerin bringt ihn. Er ist sehr süß und lecker. Am Ende kommt die Rechnung. Zusammen kostet alles zwölf Euro fünfzig. Ich zahle mit einem Zehn-Euro-Schein und zwei Euro Münzen. Die Kellnerin sagt: Danke schön! Auf Wiedersehen! Wir sagen: Tschüs! Das war ein schöner Morgen.',
      translation: 'Good morning! Today I go to a café. The café is called Café Central and it is very cosy. I sit down at a table by the window. The waitress comes and asks: "What would you like, please?" I say: "I would like a coffee and a croissant, please." The waitress asks: "With milk or without?" I answer: "With milk, please. And I would like the croissant with butter." The waitress nods and says: "Of course. Coming right away!" The coffee is hot and delicious. The croissant is fresh and crispy. After a while my friend Sarah arrives. She says: "Hello! What are you having?" I say: "I have coffee and a croissant. Very good!" Sarah calls the waitress: "Excuse me! I would like a tea with lemon and an apple cake, please." The waitress answers: "Of course. The apple cake costs three euros eighty and the tea costs two euros twenty." Sarah pays by card. We talk and laugh. Then I also want a slice of chocolate cake. The waitress brings it. It is very sweet and delicious. At the end the bill comes. Together everything costs twelve euros fifty. I pay with a ten-euro note and two euro coins. The waitress says: "Thank you! Goodbye!" We say: "Bye! That was a lovely morning."',
    },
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
    listeningPrompt: {
      title: 'Daily routine',
      task: 'Listen for actions, times, and hobby words.',
      script: 'Mein Name ist Kai und ich erzähle euch von meinem Alltag. Ich stehe jeden Morgen um sechs Uhr auf. Zuerst dusche ich und dann ziehe ich mich an. Um halb sieben frühstücke ich. Ich esse meistens Brot mit Käse und trinke einen Kaffee. Um sieben Uhr fahre ich mit dem Fahrrad zur Arbeit. Das dauert zwanzig Minuten. Im Büro beginne ich um halb acht. Ich arbeite als Grafiker. Ich designe Logos und Webseiten. Das macht mir viel Spaß. Um zwölf Uhr mache ich Mittagspause. Ich esse in der Kantine oder kaufe mir ein Sandwich. Um halb fünf höre ich mit der Arbeit auf. Dann fahre ich nach Hause. In meiner Freizeit habe ich viele Hobbys. Ich spiele sehr gern Gitarre. Das mache ich fast jeden Abend. Außerdem laufe ich dreimal pro Woche. Ich laufe meistens im Park in der Nähe von meiner Wohnung. Am Wochenende treffe ich meine Freunde. Wir gehen zusammen ins Kino oder spielen Fußball. Ich koche auch gern. Mein Lieblingsessen ist Pasta. Samstags koche ich etwas Besonderes. Abends lese ich ein Buch oder schaue einen Film. Um elf Uhr gehe ich schlafen. Mein Alltag ist einfach, aber ich bin sehr zufrieden. Ich liebe mein Leben!',
      translation: 'My name is Kai and I will tell you about my daily routine. I get up every morning at six o\'clock. First I shower and then I get dressed. At half past six I have breakfast. I usually eat bread with cheese and drink a coffee. At seven o\'clock I cycle to work. That takes twenty minutes. In the office I start at half past seven. I work as a graphic designer. I design logos and websites. I really enjoy that. At twelve o\'clock I take a lunch break. I eat in the canteen or buy a sandwich. At half past four I finish work. Then I cycle home. In my free time I have many hobbies. I love playing guitar. I do that almost every evening. I also go running three times a week. I usually run in the park near my flat. On the weekend I meet my friends. We go to the cinema together or play football. I also enjoy cooking. My favourite food is pasta. On Saturdays I cook something special. In the evenings I read a book or watch a film. At eleven o\'clock I go to sleep. My everyday life is simple, but I am very content. I love my life!',
    },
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
    listeningPrompt: {
      title: 'Street directions',
      task: 'Listen for left, right, straight ahead, next to, and station.',
      script: 'Hallo! Ich heiße Emma und ich bin neu in dieser Stadt. Ich suche den Bahnhof. Ich frage eine ältere Frau auf der Straße: Entschuldigung! Können Sie mir helfen? Ich suche den Hauptbahnhof. Wo ist er bitte? Die Frau lächelt und sagt: Natürlich! Gehen Sie hier geradeaus. Nach zweihundert Metern kommen Sie zu einer Ampel. An der Ampel biegen Sie links ab. Dann gehen Sie noch einmal geradeaus. Der Bahnhof ist auf der rechten Seite, neben dem Hotel Zentral. Sie können ihn nicht übersehen! Ich sage: Danke sehr! Wie weit ist es zu Fuß? Die Frau antwortet: Ungefähr zehn Minuten. Kein Problem! Ich folge der Beschreibung. Ich gehe geradeaus, biege links ab, und wirklich: Nach zehn Minuten sehe ich den Bahnhof. Er ist groß und modern. Vor dem Bahnhof gibt es eine Bushaltestelle und einen Taxistand. Innen gibt es viele Geschäfte und ein Café. Ich kaufe eine Fahrkarte. Der Schalter ist im Erdgeschoss, neben der Information. Der Mann am Schalter fragt: Wohin möchten Sie fahren? Ich sage: Nach Frankfurt, bitte. Einmal hin und zurück. Das kostet neunundzwanzig Euro. Ich bezahle und nehme meine Fahrkarte. Mein Zug fährt um vierzehn Uhr ab, auf Gleis sieben. Ich habe noch zwanzig Minuten. Ich trinke schnell einen Kaffee und warte dann auf meinen Zug.',
      translation: 'Hello! My name is Emma and I am new to this city. I am looking for the train station. I ask an older woman on the street: "Excuse me! Can you help me? I am looking for the central station. Where is it please?" The woman smiles and says: "Of course! Go straight ahead here. After two hundred metres you will come to a traffic light. At the traffic light turn left. Then go straight ahead again. The station is on the right side, next to the Hotel Zentral. You cannot miss it!" I say: "Thank you very much! How far is it on foot?" The woman answers: "About ten minutes. No problem!" I follow the directions. I go straight ahead, turn left, and truly: after ten minutes I see the station. It is large and modern. In front of the station there is a bus stop and a taxi stand. Inside there are many shops and a café. I buy a ticket. The counter is on the ground floor, next to the information desk. The man at the counter asks: "Where would you like to go?" I say: "To Frankfurt, please. One return ticket." That costs twenty-nine euros. I pay and take my ticket. My train departs at two o\'clock on platform seven. I still have twenty minutes. I quickly drink a coffee and then wait for my train.',
    },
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
    listeningPrompt: {
      title: 'Apartment description',
      task: 'Listen for rooms, floor, rent, and simple problems.',
      script: 'Hallo! Ich heiße Felix und ich suche eine neue Wohnung in Berlin. Ich schaue mir heute eine Wohnung an. Die Wohnung ist im dritten Stock. Es gibt keinen Aufzug, aber das ist kein Problem. Der Vermieter heißt Herr Wagner. Er öffnet die Tür und sagt: Herzlich willkommen! Bitte kommen Sie herein. Die Wohnung ist nicht sehr groß. Es gibt ein Wohnzimmer, ein Schlafzimmer, eine Küche und ein Badezimmer. Das Wohnzimmer ist hell und freundlich. Dort sind große Fenster. Im Schlafzimmer gibt es einen Kleiderschrank und einen kleinen Balkon. Die Küche ist modern. Es gibt einen Herd, einen Kühlschrank und eine Spülmaschine. Das Badezimmer hat eine Dusche, aber keine Badewanne. Das ist okay für mich. Herr Wagner sagt: Die Kaltmiete ist achthundert Euro pro Monat. Mit Nebenkosten sind es neunhundertfünfzig Euro. Ich frage: Gibt es Probleme mit der Wohnung? Herr Wagner antwortet: Nein, keine Probleme. Aber das Heizung im Schlafzimmer ist ein bisschen laut. Der Handwerker kommt nächste Woche. Ich denke: Die Wohnung ist schön und der Preis ist okay für Berlin. Ich frage: Wann kann ich einziehen? Herr Wagner sagt: Am ersten Oktober. Ich sage: Sehr gut! Ich nehme die Wohnung. Ich freue mich auf mein neues Zuhause.',
      translation: 'Hello! My name is Felix and I am looking for a new flat in Berlin. Today I am viewing a flat. The flat is on the third floor. There is no lift, but that is no problem. The landlord\'s name is Mr. Wagner. He opens the door and says: "Welcome! Please come in." The flat is not very big. There is a living room, a bedroom, a kitchen and a bathroom. The living room is bright and pleasant. There are large windows. In the bedroom there is a wardrobe and a small balcony. The kitchen is modern. There is a stove, a fridge and a dishwasher. The bathroom has a shower but no bathtub. That is fine for me. Mr. Wagner says: "The cold rent is eight hundred euros per month. With utilities it is nine hundred and fifty euros." I ask: "Are there any problems with the flat?" Mr. Wagner answers: "No, no problems. But the heating in the bedroom is a bit noisy. The handyman is coming next week." I think: The flat is nice and the price is okay for Berlin. I ask: "When can I move in?" Mr. Wagner says: "On the first of October." I say: "Very good! I will take the flat." I am looking forward to my new home.',
    },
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
    listeningPrompt: {
      title: 'At the doctor',
      task: 'Listen for symptoms, appointment time, and advice.',
      script: 'Ich heiße Lisa und ich fühle mich heute nicht gut. Mein Hals tut weh und ich habe Kopfschmerzen. Ich rufe die Arztpraxis an. Die Sprechstundenhilfe sagt: Praxis Dr. Braun, guten Tag! Was kann ich für Sie tun? Ich sage: Guten Tag! Ich bin Lisa Hoffmann. Ich bin Patientin bei Dr. Braun. Ich brauche dringend einen Termin. Mein Hals tut sehr weh und ich habe seit gestern Fieber. Die Frau sagt: Das tut mir leid. Können Sie heute um elf Uhr kommen? Ich sage: Ja, das passt gut. Danke sehr! Um elf Uhr bin ich in der Praxis. Ich warte kurz im Wartezimmer. Dann ruft die Helferin: Lisa Hoffmann, bitte! Ich gehe ins Sprechzimmer. Dr. Braun sagt: Guten Tag, Frau Hoffmann. Was fehlt Ihnen? Ich erzähle: Mein Hals schmerzt stark, ich habe Kopfschmerzen und seit gestern habe ich achtunddreißig Komma fünf Grad Fieber. Außerdem bin ich sehr müde. Der Arzt schaut in meinen Hals. Er sagt: Sie haben eine Halsentzündung. Das ist eine Bakterieninfektion. Sie müssen Antibiotika nehmen, dreimal täglich eine Tablette. Außerdem sollen Sie viel Wasser trinken und sich ausruhen. Gehen Sie bitte diese Woche nicht zur Arbeit. Ich frage: Wie lange dauert das? Er sagt: Ungefähr fünf bis sieben Tage. Dann geht es Ihnen besser. Ich sage: Danke, Herr Doktor. Auf Wiedersehen!',
      translation: 'My name is Lisa and I am not feeling well today. My throat hurts and I have a headache. I call the doctor\'s practice. The receptionist says: "Practice Dr. Braun, good day! How can I help you?" I say: "Good day! I am Lisa Hoffmann. I am a patient of Dr. Braun. I urgently need an appointment. My throat hurts a lot and I have had a fever since yesterday." The woman says: "I am sorry to hear that. Can you come today at eleven o\'clock?" I say: "Yes, that works well. Thank you very much!" At eleven o\'clock I am at the practice. I wait briefly in the waiting room. Then the assistant calls: "Lisa Hoffmann, please!" I go into the consulting room. Dr. Braun says: "Good day, Mrs. Hoffmann. What is the matter?" I explain: "My throat hurts badly, I have a headache and since yesterday I have had a temperature of thirty-eight point five degrees. I am also very tired." The doctor looks at my throat. He says: "You have a throat infection. It is a bacterial infection. You must take antibiotics, one tablet three times a day. You should also drink a lot of water and rest. Please do not go to work this week." I ask: "How long will it take?" He says: "About five to seven days. Then you will feel better." I say: "Thank you, doctor. Goodbye!"',
    },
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
    listeningPrompt: {
      title: 'Office basics',
      task: 'Listen for colleague, office, break, task, and permission.',
      script: 'Heute ist mein erster Tag im neuen Büro. Ich heiße Jan und ich arbeite jetzt bei der Firma Technik Plus in Frankfurt. Ich bin etwas nervös, aber auch sehr aufgeregt. Mein Chef heißt Herr König. Er begrüßt mich: Willkommen, Jan! Schön, dass Sie da sind. Ich zeige Ihnen jetzt das Büro. Herr König führt mich durch das Büro. Er sagt: Hier ist Ihr Schreibtisch. Ihr Computer ist schon eingerichtet. Ihr Passwort müssen Sie noch ändern. Dort ist die Küche. Sie dürfen jederzeit Kaffee kochen. Und das Badezimmer ist am Ende des Flurs. Ich lerne meine Kollegen kennen. Neben mir sitzt Mia. Sie sagt: Hallo, Jan! Ich bin Mia. Wenn du Fragen hast, kannst du immer zu mir kommen. Ich frage: Was soll ich heute machen? Mia antwortet: Du sollst zuerst die E-Mails lesen und dann an dem Projektbericht arbeiten. Um zehn Uhr haben wir ein Teammeeting. Da können alle Fragen stellen. Um zwölf Uhr machen wir Mittagspause. Wir dürfen eine Stunde pausieren. Manche Kollegen essen in der Kantine, andere gehen in ein Restaurant. Ich esse heute in der Kantine. Das Essen ist gut und günstig. Am Nachmittag arbeite ich an meinem ersten Bericht. Mia hilft mir. Um fünf Uhr gehe ich nach Hause. Der erste Tag war toll. Ich bin sehr froh, diesen Job zu haben.',
      translation: 'Today is my first day at the new office. My name is Jan and I now work at the company Technik Plus in Frankfurt. I am a little nervous but also very excited. My boss is called Mr. König. He greets me: "Welcome, Jan! Glad you are here. I will show you the office now." Mr. König leads me through the office. He says: "Here is your desk. Your computer is already set up. You still need to change your password. There is the kitchen. You may make coffee at any time. And the bathroom is at the end of the corridor." I get to know my colleagues. Next to me sits Mia. She says: "Hello, Jan! I am Mia. If you have questions, you can always come to me." I ask: "What should I do today?" Mia answers: "You should first read the emails and then work on the project report. At ten o\'clock we have a team meeting. Everyone can ask questions there." At twelve o\'clock we take a lunch break. We are allowed to take a one-hour break. Some colleagues eat in the canteen, others go to a restaurant. Today I eat in the canteen. The food is good and affordable. In the afternoon I work on my first report. Mia helps me. At five o\'clock I go home. The first day was great. I am very glad to have this job.',
    },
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
    listeningPrompt: {
      title: 'At the office counter',
      task: 'Listen for passport, form, registration, appointment, and please wait.',
      script: 'Ich heiße Mia. Ich komme aus Brasilien und ich wohne seit drei Monaten in Deutschland. Heute muss ich zur Ausländerbehörde. Ich brauche meine Aufenthaltserlaubnis. Ich habe einen Termin um neun Uhr dreißig. Ich komme pünktlich an. Am Eingang gibt es eine Sicherheitskontrolle. Danach gehe ich zum Empfang. Die Dame fragt: Guten Morgen! Haben Sie einen Termin? Ich sage: Ja, ich habe einen Termin um neun Uhr dreißig. Mein Name ist Mia Santos. Die Dame sagt: Einen Moment bitte. Sie tippt meinen Namen in den Computer. Dann sagt sie: Ja, ich sehe Ihren Termin. Bitte nehmen Sie Platz im Wartezimmer. Sie werden aufgerufen. Ich warte ungefähr zwanzig Minuten. Dann höre ich meinen Namen: Mia Santos, Zimmer drei, bitte! Ich gehe in Zimmer drei. Der Beamte sagt: Guten Morgen! Bitte setzen Sie sich. Haben Sie alle Unterlagen dabei? Ich sage: Ja, ich denke schon. Ich habe meinen Reisepass, meine Anmeldebescheinigung, meinen Arbeitsvertrag und die Fotos. Der Beamte schaut die Dokumente an. Er sagt: Sehr gut. Aber ich brauche noch eine Kopie Ihres Mietvertrages. Haben Sie den? Ich sage: Oh, den habe ich leider nicht dabei. Entschuldigung! Er sagt: Kein Problem. Bringen Sie ihn einfach beim nächsten Termin mit. Der nächste Termin ist am Freitag, den zehnten, um vierzehn Uhr. Ist das okay? Ich sage: Ja, danke sehr. Auf Wiedersehen!',
      translation: 'My name is Mia. I come from Brazil and I have been living in Germany for three months. Today I have to go to the foreigners\' registration office. I need my residence permit. I have an appointment at nine thirty. I arrive on time. At the entrance there is a security check. Then I go to reception. The lady asks: "Good morning! Do you have an appointment?" I say: "Yes, I have an appointment at nine thirty. My name is Mia Santos." The lady says: "One moment please." She types my name into the computer. Then she says: "Yes, I can see your appointment. Please take a seat in the waiting room. You will be called." I wait about twenty minutes. Then I hear my name: "Mia Santos, room three, please!" I go to room three. The officer says: "Good morning! Please sit down. Do you have all your documents with you?" I say: "Yes, I think so. I have my passport, my registration certificate, my employment contract and the photos." The officer looks at the documents. He says: "Very good. But I still need a copy of your tenancy agreement. Do you have it?" I say: "Oh, I unfortunately do not have it with me. I am sorry!" He says: "No problem. Just bring it to the next appointment. The next appointment is on Friday the tenth at two o\'clock. Is that okay?" I say: "Yes, thank you very much. Goodbye!"',
    },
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
    listeningPrompt: {
      title: 'A1 mixed listening',
      task: 'Listen for greetings, time, food, directions, office words, and health phrases.',
      script: 'Guten Morgen! Heute ist ein besonderer Tag. Mein Name ist Lena und ich lebe seit einem Jahr in Deutschland. Heute möchte ich erzählen, was ich alles gelernt habe. Morgens sage ich Guten Morgen und Auf Wiedersehen. Ich frage: Wie geht es Ihnen? Ich antworte: Danke, gut! Ich stelle mich vor: Ich heiße Lena, ich komme aus Polen und ich wohne in Hamburg. Ich habe eine kleine Familie: meine Mutter, meinen Vater und eine Schwester. Jeden Morgen stehe ich um sieben Uhr auf. Ich frühstücke und fahre dann zur Arbeit. Ich arbeite von neun bis fünf Uhr. In der Pause kaufe ich mir ein Sandwich oder gehe in die Cafeteria. Manchmal brauche ich Hilfe in der Stadt. Ich frage: Entschuldigung, wo ist die nächste U-Bahn-Station? Und man antwortet: Gehen Sie geradeaus und dann links. Letzte Woche war ich beim Arzt. Ich hatte Bauchschmerzen. Der Arzt sagte: Sie müssen viel Wasser trinken und sich ausruhen. Und nächste Woche muss ich zur Ausländerbehörde. Ich brauche meinen Reisepass und meine Anmeldebescheinigung. Ich lerne jeden Tag neue Wörter auf Deutsch. Ich übe Sprechen, Hören, Lesen und Schreiben. Deutsch ist schwierig, aber ich mache Fortschritte. Ich bin sehr stolz auf mich! Herzlichen Glückwunsch und weiter so!',
      translation: 'Good morning! Today is a special day. My name is Lena and I have been living in Germany for a year. Today I would like to tell you about everything I have learned. In the morning I say good morning and goodbye. I ask: "How are you?" I answer: "Thanks, fine!" I introduce myself: "My name is Lena, I come from Poland and I live in Hamburg." I have a small family: my mother, my father and a sister. Every morning I get up at seven o\'clock. I have breakfast and then go to work. I work from nine to five. During the break I buy a sandwich or go to the canteen. Sometimes I need help in the city. I ask: "Excuse me, where is the nearest underground station?" And someone answers: "Go straight ahead and then left." Last week I went to the doctor. I had a stomach ache. The doctor said: "You must drink plenty of water and rest." And next week I have to go to the foreigners\' registration office. I need my passport and my registration certificate. Every day I learn new words in German. I practise speaking, listening, reading and writing. German is difficult, but I am making progress. I am very proud of myself! Congratulations and keep it up!',
    },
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
