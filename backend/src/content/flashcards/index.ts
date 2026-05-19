// ─────────────────────────────────────────────────────────────────────────────
// Vocabulary Flashcards — Backend Source of Truth
//
// HOW TO ADD A NEW CARD:
//   1. Find the right level section (a1Cards, a2Cards, etc.)
//   2. Find or create a theme group
//   3. Copy an existing card and modify it
//   4. Give it a unique id (e.g. 'a1-greet-6')
//   5. Restart the backend — appears in the app immediately
//
// HOW TO ADD A NEW THEME:
//   Just use any theme string you like (e.g. 'Sports', 'Music').
//   The frontend groups cards by theme automatically.
// ─────────────────────────────────────────────────────────────────────────────

import type { Flashcard, CEFRLevel } from '../types.js';

// ── A1 Vocabulary ─────────────────────────────────────────────────────────────

const a1Cards: Flashcard[] = [
  // Greetings
  { id: 'a1-greet-1', level: 'A1', theme: 'Greetings', word: 'Hallo', translation: 'Hello', partOfSpeech: 'phrase', pronunciation: '[ˈhalo]', examples: [{ de: 'Hallo, wie geht es dir?', en: 'Hello, how are you?' }], tags: ['greetings', 'basics'], source: 'static' },
  { id: 'a1-greet-2', level: 'A1', theme: 'Greetings', word: 'Guten Morgen', translation: 'Good morning', partOfSpeech: 'phrase', pronunciation: '[ˈɡuːtən ˈmɔʁɡən]', examples: [{ de: 'Guten Morgen! Hast du gut geschlafen?', en: 'Good morning! Did you sleep well?' }], tags: ['greetings', 'morning'], source: 'static' },
  { id: 'a1-greet-3', level: 'A1', theme: 'Greetings', word: 'Tschüss', translation: 'Bye', partOfSpeech: 'phrase', pronunciation: '[tʃʏs]', examples: [{ de: 'Tschüss, bis morgen!', en: 'Bye, see you tomorrow!' }], tags: ['greetings', 'farewell'], source: 'static' },
  { id: 'a1-greet-4', level: 'A1', theme: 'Greetings', word: 'Auf Wiedersehen', translation: 'Goodbye', partOfSpeech: 'phrase', pronunciation: '[aʊ̯f ˈviːdɐˌzeːən]', examples: [{ de: 'Auf Wiedersehen, Frau Müller.', en: 'Goodbye, Mrs. Müller.' }], tags: ['greetings', 'formal'], source: 'static' },
  { id: 'a1-greet-5', level: 'A1', theme: 'Greetings', word: 'Gute Nacht', translation: 'Good night', partOfSpeech: 'phrase', pronunciation: '[ˈɡuːtə naxt]', examples: [{ de: 'Gute Nacht, träum süß.', en: 'Good night, sweet dreams.' }], tags: ['greetings', 'night'], source: 'static' },

  // Daily Conversation
  { id: 'a1-daily-1', level: 'A1', theme: 'Daily Conversation', word: 'Bitte', translation: "Please / You're welcome", partOfSpeech: 'phrase', pronunciation: '[ˈbɪtə]', examples: [{ de: 'Einen Kaffee, bitte.', en: 'A coffee, please.' }], tags: ['polite', 'basics'], source: 'static' },
  { id: 'a1-daily-2', level: 'A1', theme: 'Daily Conversation', word: 'Danke', translation: 'Thank you', partOfSpeech: 'phrase', pronunciation: '[ˈdaŋkə]', examples: [{ de: 'Danke für deine Hilfe.', en: 'Thank you for your help.' }], tags: ['polite', 'basics'], source: 'static' },
  { id: 'a1-daily-3', level: 'A1', theme: 'Daily Conversation', word: 'Entschuldigung', translation: 'Excuse me / Sorry', partOfSpeech: 'noun', article: 'die', gender: 'feminine', pronunciation: '[ɛntˈʃʊldɪɡʊŋ]', examples: [{ de: 'Entschuldigung, wo ist der Bahnhof?', en: 'Excuse me, where is the train station?' }], tags: ['polite', 'directions'], source: 'static' },
  { id: 'a1-daily-4', level: 'A1', theme: 'Daily Conversation', word: 'Ja', translation: 'Yes', partOfSpeech: 'other', pronunciation: '[jaː]', examples: [{ de: 'Ja, ich spreche Deutsch.', en: 'Yes, I speak German.' }], tags: ['basics'], source: 'static' },
  { id: 'a1-daily-5', level: 'A1', theme: 'Daily Conversation', word: 'Nein', translation: 'No', partOfSpeech: 'other', pronunciation: '[naɪ̯n]', examples: [{ de: 'Nein, das möchte ich nicht.', en: "No, I don't want that." }], tags: ['basics'], source: 'static' },

  // Family
  { id: 'a1-fam-1', level: 'A1', theme: 'Family', word: 'Mutter', translation: 'Mother', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Mütter', pronunciation: '[ˈmʊtɐ]', examples: [{ de: 'Meine Mutter wohnt in Berlin.', en: 'My mother lives in Berlin.' }], tags: ['family'], source: 'static' },
  { id: 'a1-fam-2', level: 'A1', theme: 'Family', word: 'Vater', translation: 'Father', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Väter', pronunciation: '[ˈfaːtɐ]', examples: [{ de: 'Das ist mein Vater.', en: 'This is my father.' }], tags: ['family'], source: 'static' },
  { id: 'a1-fam-3', level: 'A1', theme: 'Family', word: 'Schwester', translation: 'Sister', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Schwestern', pronunciation: '[ˈʃvɛstɐ]', examples: [{ de: 'Ich habe eine Schwester.', en: 'I have one sister.' }], tags: ['family'], source: 'static' },
  { id: 'a1-fam-4', level: 'A1', theme: 'Family', word: 'Bruder', translation: 'Brother', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Brüder', pronunciation: '[ˈbʁuːdɐ]', examples: [{ de: 'Mein Bruder ist älter als ich.', en: 'My brother is older than me.' }], tags: ['family'], source: 'static' },
  { id: 'a1-fam-5', level: 'A1', theme: 'Family', word: 'Kind', translation: 'Child', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Kinder', pronunciation: '[kɪnt]', examples: [{ de: 'Das Kind spielt im Garten.', en: 'The child is playing in the garden.' }], tags: ['family'], source: 'static' },

  // Food & Drinks
  { id: 'a1-food-1', level: 'A1', theme: 'Food & Drinks', word: 'Wasser', translation: 'Water', partOfSpeech: 'noun', article: 'das', gender: 'neuter', pronunciation: '[ˈvasɐ]', examples: [{ de: 'Ich trinke jeden Tag viel Wasser.', en: 'I drink a lot of water every day.' }], tags: ['drinks', 'health'], source: 'static' },
  { id: 'a1-food-2', level: 'A1', theme: 'Food & Drinks', word: 'Brot', translation: 'Bread', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Brote', pronunciation: '[bʁoːt]', examples: [{ de: 'Ich kaufe frisches Brot.', en: 'I buy fresh bread.' }], tags: ['food'], source: 'static' },
  { id: 'a1-food-3', level: 'A1', theme: 'Food & Drinks', word: 'Kaffee', translation: 'Coffee', partOfSpeech: 'noun', article: 'der', gender: 'masculine', pronunciation: '[ˈkafe]', examples: [{ de: 'Ich brauche morgens einen Kaffee.', en: 'I need a coffee in the morning.' }], tags: ['drinks'], source: 'static' },
  { id: 'a1-food-4', level: 'A1', theme: 'Food & Drinks', word: 'Apfel', translation: 'Apple', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Äpfel', pronunciation: '[ˈapfəl]', examples: [{ de: 'Der Apfel ist sehr süß.', en: 'The apple is very sweet.' }], tags: ['food', 'fruit'], source: 'static' },
  { id: 'a1-food-5', level: 'A1', theme: 'Food & Drinks', word: 'Käse', translation: 'Cheese', partOfSpeech: 'noun', article: 'der', gender: 'masculine', pronunciation: '[ˈkɛːzə]', examples: [{ de: 'Möchtest du Brot mit Käse?', en: 'Would you like bread with cheese?' }], tags: ['food', 'dairy'], source: 'static' },

  // City & Directions
  { id: 'a1-city-1', level: 'A1', theme: 'City & Directions', word: 'Bahnhof', translation: 'Train station', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Bahnhöfe', pronunciation: '[ˈbaːnhoːf]', examples: [{ de: 'Der Zug fährt vom Bahnhof ab.', en: 'The train leaves from the station.' }], tags: ['city', 'transport'], source: 'static' },
  { id: 'a1-city-2', level: 'A1', theme: 'City & Directions', word: 'Straße', translation: 'Street', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Straßen', pronunciation: '[ˈʃtʁaːsə]', examples: [{ de: 'Ich wohne in dieser Straße.', en: 'I live on this street.' }], tags: ['city'], source: 'static' },
  { id: 'a1-city-3', level: 'A1', theme: 'City & Directions', word: 'links', translation: 'Left', partOfSpeech: 'adverb', pronunciation: '[lɪŋks]', examples: [{ de: 'Gehen Sie hier nach links.', en: 'Go left here.' }], tags: ['directions'], source: 'static' },
  { id: 'a1-city-4', level: 'A1', theme: 'City & Directions', word: 'rechts', translation: 'Right', partOfSpeech: 'adverb', pronunciation: '[ʁɛçts]', examples: [{ de: 'Das Krankenhaus ist rechts.', en: 'The hospital is on the right.' }], tags: ['directions'], source: 'static' },
  { id: 'a1-city-5', level: 'A1', theme: 'City & Directions', word: 'geradeaus', translation: 'Straight ahead', partOfSpeech: 'adverb', pronunciation: '[ɡəʁaːdəˈaʊ̯s]', examples: [{ de: 'Gehen Sie immer geradeaus.', en: 'Keep going straight ahead.' }], tags: ['directions'], source: 'static' },

  // Doctor Appointment
  { id: 'a1-doc-1', level: 'A1', theme: 'Doctor Appointment', word: 'Arzt', translation: 'Doctor (male)', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Ärzte', pronunciation: '[aʁt͡st]', examples: [{ de: 'Ich muss zum Arzt gehen.', en: 'I have to go to the doctor.' }], tags: ['health'], source: 'static' },
  { id: 'a1-doc-2', level: 'A1', theme: 'Doctor Appointment', word: 'Termin', translation: 'Appointment', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Termine', pronunciation: '[tɛʁˈmiːn]', examples: [{ de: 'Ich habe heute einen Termin.', en: 'I have an appointment today.' }], tags: ['health', 'time'], source: 'static' },
  { id: 'a1-doc-3', level: 'A1', theme: 'Doctor Appointment', word: 'Krankenhaus', translation: 'Hospital', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Krankenhäuser', pronunciation: '[ˈkʁaŋkənhaʊ̯s]', examples: [{ de: 'Sie liegt im Krankenhaus.', en: 'She is in the hospital.' }], tags: ['health', 'buildings'], source: 'static' },
  { id: 'a1-doc-4', level: 'A1', theme: 'Doctor Appointment', word: 'Schmerz', translation: 'Pain', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Schmerzen', pronunciation: '[ʃmɛʁt͡s]', examples: [{ de: 'Ich habe starke Schmerzen.', en: 'I am in severe pain.' }], tags: ['health', 'symptoms'], source: 'static' },
  { id: 'a1-doc-5', level: 'A1', theme: 'Doctor Appointment', word: 'Medikament', translation: 'Medicine', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Medikamente', pronunciation: '[medikaˈmɛnt]', examples: [{ de: 'Nehmen Sie dieses Medikament.', en: 'Take this medicine.' }], tags: ['health'], source: 'static' },

  // Work
  { id: 'a1-work-1', level: 'A1', theme: 'Work', word: 'Arbeit', translation: 'Work / Job', partOfSpeech: 'noun', article: 'die', gender: 'feminine', pronunciation: '[ˈaʁbaɪ̯t]', examples: [{ de: 'Ich fahre zur Arbeit.', en: 'I am driving to work.' }], tags: ['work'], source: 'static' },
  { id: 'a1-work-2', level: 'A1', theme: 'Work', word: 'Büro', translation: 'Office', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Büros', pronunciation: '[byˈʁoː]', examples: [{ de: 'Wir arbeiten im selben Büro.', en: 'We work in the same office.' }], tags: ['work'], source: 'static' },
  { id: 'a1-work-3', level: 'A1', theme: 'Work', word: 'Kollege', translation: 'Colleague (male)', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Kollegen', pronunciation: '[kɔˈleːɡə]', examples: [{ de: 'Er ist mein Kollege.', en: 'He is my colleague.' }], tags: ['work'], source: 'static' },
  { id: 'a1-work-4', level: 'A1', theme: 'Work', word: 'Chef', translation: 'Boss (male)', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Chefs', pronunciation: '[ʃɛf]', examples: [{ de: 'Der Chef ist heute nicht da.', en: 'The boss is not here today.' }], tags: ['work'], source: 'static' },
  { id: 'a1-work-5', level: 'A1', theme: 'Work', word: 'Pause', translation: 'Break', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Pausen', pronunciation: '[ˈpaʊ̯zə]', examples: [{ de: 'Um zwölf Uhr machen wir Pause.', en: "At twelve o'clock we take a break." }], tags: ['work', 'time'], source: 'static' },

  // Ausländerbehörde / Visa
  { id: 'a1-visa-1', level: 'A1', theme: 'Ausländerbehörde / Visa', word: 'Pass', translation: 'Passport', partOfSpeech: 'noun', article: 'der', gender: 'masculine', plural: 'Pässe', pronunciation: '[pas]', examples: [{ de: 'Hier ist mein Pass.', en: 'Here is my passport.' }], tags: ['visa', 'document'], source: 'static' },
  { id: 'a1-visa-2', level: 'A1', theme: 'Ausländerbehörde / Visa', word: 'Visum', translation: 'Visa', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Visa', pronunciation: '[ˈviːzʊm]', examples: [{ de: 'Ich brauche ein Visum für Deutschland.', en: 'I need a visa for Germany.' }], tags: ['visa', 'document'], source: 'static' },
  { id: 'a1-visa-3', level: 'A1', theme: 'Ausländerbehörde / Visa', word: 'Formular', translation: 'Form', partOfSpeech: 'noun', article: 'das', gender: 'neuter', plural: 'Formulare', pronunciation: '[fɔʁmuˈlaːɐ̯]', examples: [{ de: 'Bitte füllen Sie dieses Formular aus.', en: 'Please fill out this form.' }], tags: ['visa', 'bureaucracy'], source: 'static' },
  { id: 'a1-visa-4', level: 'A1', theme: 'Ausländerbehörde / Visa', word: 'Wohnung', translation: 'Apartment', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Wohnungen', pronunciation: '[ˈvoːnʊŋ]', examples: [{ de: 'Wir suchen eine neue Wohnung.', en: 'We are looking for a new apartment.' }], tags: ['housing', 'bureaucracy'], source: 'static' },
  { id: 'a1-visa-5', level: 'A1', theme: 'Ausländerbehörde / Visa', word: 'Anmeldung', translation: 'Registration', partOfSpeech: 'noun', article: 'die', gender: 'feminine', plural: 'Anmeldungen', pronunciation: '[ˈanmɛldʊŋ]', examples: [{ de: 'Ich brauche die Anmeldung für die Bank.', en: 'I need the registration for the bank.' }], tags: ['visa', 'bureaucracy'], source: 'static' },
];

// ── A2 Vocabulary ─────────────────────────────────────────────────────────────
// Add A2 vocabulary cards here following the same format as A1 above.

const a2Cards: Flashcard[] = [
  // Example:
  // { id: 'a2-theme-1', level: 'A2', theme: 'Shopping', word: 'Einkaufen', translation: 'Shopping', partOfSpeech: 'noun', article: 'das', ... },
];

// ── B1 Vocabulary ─────────────────────────────────────────────────────────────

const b1Cards: Flashcard[] = [];

// ── B2 Vocabulary ─────────────────────────────────────────────────────────────

const b2Cards: Flashcard[] = [];

// ── C1 Vocabulary ─────────────────────────────────────────────────────────────

const c1Cards: Flashcard[] = [];

// ── C2 Vocabulary ─────────────────────────────────────────────────────────────

const c2Cards: Flashcard[] = [];

// ── Aggregated exports ────────────────────────────────────────────────────────

export const ALL_FLASHCARDS: Flashcard[] = [
  ...a1Cards, ...a2Cards, ...b1Cards, ...b2Cards, ...c1Cards, ...c2Cards,
];

export function getFlashcardsByLevel(level: CEFRLevel): Flashcard[] {
  return ALL_FLASHCARDS.filter((c) => c.level === level);
}

export function getFlashcardsByTheme(theme: string, level?: CEFRLevel): Flashcard[] {
  return ALL_FLASHCARDS.filter(
    (c) => c.theme === theme && (level ? c.level === level : true),
  );
}

export function getFlashcardThemes(level?: CEFRLevel): string[] {
  const cards = level ? getFlashcardsByLevel(level) : ALL_FLASHCARDS;
  return [...new Set(cards.map((c) => c.theme))];
}
