import type { SRSItem } from '../../types';
import { seededShuffle, DEFAULT_GAME_LEVEL, type GameWord, type GameDifficulty } from './gameTypes';
import { atLevel, MIN_POOL } from './levelBands';
import { GENERAL_POOL } from '../../data/games/wordPool.generated';

export const GAME_WORD_POOL: GameWord[] = [
  // A1 nouns
  { de: 'Hund', en: 'dog' },
  { de: 'Katze', en: 'cat' },
  { de: 'Haus', en: 'house' },
  { de: 'Auto', en: 'car' },
  { de: 'Buch', en: 'book' },
  { de: 'Tisch', en: 'table' },
  { de: 'Stuhl', en: 'chair' },
  { de: 'Wasser', en: 'water' },
  { de: 'Brot', en: 'bread' },
  { de: 'Milch', en: 'milk' },
  { de: 'Kind', en: 'child' },
  { de: 'Mann', en: 'man' },
  { de: 'Frau', en: 'woman' },
  { de: 'Tag', en: 'day' },
  { de: 'Nacht', en: 'night' },
  { de: 'Schule', en: 'school' },
  { de: 'Stadt', en: 'city' },
  { de: 'Zeit', en: 'time' },
  { de: 'Hand', en: 'hand' },
  { de: 'Auge', en: 'eye' },
  { de: 'Nase', en: 'nose' },
  { de: 'Mund', en: 'mouth' },
  { de: 'Kopf', en: 'head' },
  { de: 'Fuß', en: 'foot' },
  { de: 'Arm', en: 'arm' },
  // A2 words
  { de: 'Bahnhof', en: 'train station' },
  { de: 'Krankenhaus', en: 'hospital' },
  { de: 'Bibliothek', en: 'library' },
  { de: 'Supermarkt', en: 'supermarket' },
  { de: 'Arbeit', en: 'work' },
  { de: 'Reise', en: 'journey' },
  { de: 'Straße', en: 'street' },
  { de: 'Sprache', en: 'language' },
  { de: 'Küche', en: 'kitchen' },
  { de: 'Zimmer', en: 'room' },
  { de: 'Fenster', en: 'window' },
  { de: 'Tür', en: 'door' },
  { de: 'Farbe', en: 'color' },
  { de: 'Musik', en: 'music' },
  { de: 'Sport', en: 'sport' },
  { de: 'Sonne', en: 'sun' },
  { de: 'Regen', en: 'rain' },
  { de: 'Morgen', en: 'morning' },
  { de: 'Abend', en: 'evening' },
  { de: 'Freund', en: 'friend' },
  { de: 'Familie', en: 'family' },
  { de: 'Brief', en: 'letter' },
  { de: 'Preis', en: 'price' },
  { de: 'Stunde', en: 'hour' },
  { de: 'Woche', en: 'week' },
  // Common verbs (infinitive)
  { de: 'essen', en: 'to eat' },
  { de: 'trinken', en: 'to drink' },
  { de: 'schlafen', en: 'to sleep' },
  { de: 'gehen', en: 'to go' },
  { de: 'kommen', en: 'to come' },
  { de: 'sehen', en: 'to see' },
  { de: 'hören', en: 'to hear' },
  { de: 'sprechen', en: 'to speak' },
  { de: 'lesen', en: 'to read' },
  { de: 'schreiben', en: 'to write' },
  { de: 'kaufen', en: 'to buy' },
  { de: 'fahren', en: 'to drive' },
  { de: 'fliegen', en: 'to fly' },
  { de: 'schwimmen', en: 'to swim' },
  { de: 'lernen', en: 'to learn' },
  { de: 'arbeiten', en: 'to work' },
  { de: 'spielen', en: 'to play' },
  { de: 'kochen', en: 'to cook' },
  { de: 'helfen', en: 'to help' },
  { de: 'warten', en: 'to wait' },
  { de: 'öffnen', en: 'to open' },
  { de: 'schließen', en: 'to close' },
  { de: 'fragen', en: 'to ask' },
  { de: 'antworten', en: 'to answer' },
  { de: 'denken', en: 'to think' },
  // Adjectives
  { de: 'groß', en: 'big' },
  { de: 'klein', en: 'small' },
  { de: 'schnell', en: 'fast' },
  { de: 'langsam', en: 'slow' },
  { de: 'schön', en: 'beautiful' },
  { de: 'warm', en: 'warm' },
  { de: 'kalt', en: 'cold' },
  { de: 'neu', en: 'new' },
  { de: 'alt', en: 'old' },
  { de: 'teuer', en: 'expensive' },
  { de: 'billig', en: 'cheap' },
  { de: 'glücklich', en: 'happy' },
  { de: 'traurig', en: 'sad' },
  { de: 'müde', en: 'tired' },
  { de: 'hungrig', en: 'hungry' },
  { de: 'lustig', en: 'funny' },
  { de: 'interessant', en: 'interesting' },
  { de: 'wichtig', en: 'important' },
  { de: 'einfach', en: 'simple' },
  { de: 'schwierig', en: 'difficult' },
  { de: 'laut', en: 'loud' },
  { de: 'leise', en: 'quiet' },
  { de: 'früh', en: 'early' },
  { de: 'spät', en: 'late' },
  { de: 'jung', en: 'young' },
];

export function pickWords(pool: GameWord[], count: number, seed?: number): GameWord[] {
  const shuffled = seed !== undefined ? seededShuffle(pool, seed) : [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Words for a solo round: the learner's own deck first, then the shared pool.
 *
 * Personalising the list is the right call when you are playing alone — the
 * words you are actually learning are the ones worth drilling. It is the wrong
 * call for a challenge; see buildChallengePool.
 */
export function buildGamePool(deckItems: SRSItem[], count: number, seed?: number): GameWord[] {
  // Convert SRS items that have word and translation
  const deckWords: GameWord[] = deckItems
    .filter((item) => item.word && item.translation && item.word.length >= 3)
    .map((item) => ({ de: item.word, en: item.translation }));

  // Deduplicate against pool by German word
  const poolDeSet = new Set(GAME_WORD_POOL.map((w) => w.de.toLowerCase()));
  const uniqueDeckWords = deckWords.filter((w) => !poolDeSet.has(w.de.toLowerCase()));

  const combined = [...uniqueDeckWords, ...GAME_WORD_POOL];
  return pickWords(combined, count, seed);
}

/**
 * Words for a round two people are compared on.
 *
 * This has to ignore the player's own deck entirely. Challenges used to call
 * buildGamePool, which prepends whatever the player happens to have saved — so
 * a challenger with 500 saved words and a friend with 20 were seeded from
 * different lists, answered different questions, and had their scores put side
 * by side as though they had played the same game. The shared generated pool
 * is identical in both bundles, so the same seed genuinely means the same round.
 */
export function buildChallengePool(
  count: number,
  seed: number,
  difficulty: GameDifficulty = DEFAULT_GAME_LEVEL,
): GameWord[] {
  const banded = atLevel(GENERAL_POOL, difficulty, Math.max(MIN_POOL, count));
  return pickWords(banded.map((w) => ({ de: w.de, en: w.en })), count, seed);
}

/**
 * Wrong answers, from the same level as the right one.
 *
 * Word-Duel drew its options from the round's words plus GAME_WORD_POOL — a
 * hand-written list of a hundred A1 nouns. So a B1 round could ask for
 * "payment in instalments" and offer Ratenzahlung beside Bibliothek, Kind and
 * Stuhl: three words a beginner knows, next to one they do not. The answer was
 * whichever word looked unfamiliar, and the question never had to be read.
 *
 * Deeper than a round because every question needs three of these, and drawing
 * them from the twelve words being asked would mean each option had already
 * been an answer.
 */
export function buildDistractorPool(
  seed: number,
  difficulty: GameDifficulty = DEFAULT_GAME_LEVEL,
  size = 120,
): GameWord[] {
  const banded = atLevel(GENERAL_POOL, difficulty, size);
  return pickWords(banded.map((w) => ({ de: w.de, en: w.en })), size, seed + 7717);
}
