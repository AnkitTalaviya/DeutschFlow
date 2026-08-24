/**
 * Collapsing the same word into one row for browsing.
 *
 * A word can sit in several decks at once — the chapter decks, the A–Z letter
 * decks and the topic decks all carry the common vocabulary, and that overlap
 * is deliberate: meeting "Termin" again inside a new theme is how it sticks.
 * For *studying* that repetition is the point and nothing here changes it.
 *
 * For *browsing* it is only noise. A learner opening Wortschatz to see what
 * they know does not want "Termin" five times because it appears in five
 * decks. This groups those rows into one, and leaves the underlying cards
 * completely untouched — every card keeps its own schedule.
 */
import { buildNormalizedWord, resolveArticle } from './defaults';
import { isWeakCard } from '../progress/metrics';
import type { SRSItem } from '../../types';

export interface VocabEntry {
  /** The card shown for this word — the one furthest along. */
  card: SRSItem;
  /** Every card behind it, including `card`. Starring applies to all of them. */
  cards: SRSItem[];
  /**
   * The gloss to show. The representative card is chosen for how far the
   * learner has got with it, and that card's translation may be the scrappier
   * of the duplicates — "the appointment" where a sibling says "appointment".
   * Display should not inherit that.
   */
  translation: string;
  /** True when any card for this word is starred. */
  starred: boolean;
  /**
   * True when any card for this word is one the learner keeps getting wrong.
   * Uses the same rule as the dashboard's weak-areas card, so "difficult"
   * means one thing across the app.
   */
  difficult: boolean;
}

function translationKey(translation: string): string {
  return translation
    .trim()
    .toLocaleLowerCase('en')
    // A leading article on the English side is noise: "the key" and "key" are
    // the same gloss written twice.
    .replace(/^(the|a|an|to)\s+/, '')
    .replace(/\s+/g, ' ');
}

/**
 * Two cards are the same entry when the German word, its gender and the gloss
 * all match.
 *
 * Gender is part of the key because `der See` (lake) and `die See` (sea) are
 * different words that happen to be spelled alike. The gloss is part of it
 * because `die Bank` is both a bench and a bank, and collapsing those would
 * delete a meaning rather than a duplicate.
 */
export function vocabKey(item: SRSItem): string {
  const word = item.normalizedWord || buildNormalizedWord(item.word, item.article);
  return `${word}|${resolveArticle(item) ?? ''}|${translationKey(item.translation)}`;
}

/**
 * The gloss most of the duplicates agree on, tie-broken by the shortest.
 *
 * They grouped because their glosses already match once a leading article is
 * ignored, so "shortest" here means "without the redundant article" rather
 * than "least informative".
 */
function pickTranslation(cards: SRSItem[]): string {
  const tally = new Map<string, number>();
  for (const c of cards) {
    const value = c.translation.trim();
    tally.set(value, (tally.get(value) ?? 0) + 1);
  }
  return [...tally.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].length - b[0].length,
  )[0][0];
}

/** How far along a card is, used to pick which one represents the group. */
function progressScore(item: SRSItem): number {
  return (item.repetitionCount ?? 0) * 100 + (item.correctCount ?? 0);
}

/**
 * One entry per distinct word, in the order the cards arrive.
 *
 * The representative is the card with the most review history, so the row
 * shows the learner's real progress on that word rather than whichever
 * duplicate happened to sort first. Ties keep the richer card — an example
 * sentence and a pronunciation are worth showing.
 */
export function dedupeVocab(items: SRSItem[]): VocabEntry[] {
  const groups = new Map<string, SRSItem[]>();

  for (const item of items) {
    const key = vocabKey(item);
    const existing = groups.get(key);
    if (existing) existing.push(item);
    else groups.set(key, [item]);
  }

  return [...groups.values()].map((cards) => {
    const card = cards.reduce((best, candidate) => {
      const delta = progressScore(candidate) - progressScore(best);
      if (delta !== 0) return delta > 0 ? candidate : best;
      const richness = (c: SRSItem) => (c.example ? 1 : 0) + (c.pronunciation ? 1 : 0);
      return richness(candidate) > richness(best) ? candidate : best;
    }, cards[0]);

    return {
      card,
      cards,
      translation: pickTranslation(cards),
      starred: cards.some((c) => c.isStarred),
      difficult: cards.some(isWeakCard),
    };
  });
}
