import type { CEFRLevel, FlashcardPartOfSpeech, SRSItem, SRSStatus } from '../../types';

export interface DeckFiltersState {
  dueOnly: boolean;
  status: 'all' | SRSStatus;
  starredOnly: boolean;
  theme: string;
  partOfSpeech: 'all' | FlashcardPartOfSpeech;
  level: 'all' | CEFRLevel;
  limit: number;
}

export const DEFAULT_DECK_FILTERS: DeckFiltersState = {
  dueOnly: true,
  status: 'all',
  starredOnly: false,
  theme: '',
  partOfSpeech: 'all',
  level: 'all',
  limit: 10,
};

export function isCardDue(item: SRSItem, now = new Date()) {
  return new Date(item.nextReview) <= now;
}

export function matchesDeckFilters(item: SRSItem, filters: DeckFiltersState, now = new Date()) {
  if (filters.dueOnly && !isCardDue(item, now)) {
    return false;
  }

  if (filters.status !== 'all' && item.status !== filters.status) {
    return false;
  }

  if (filters.starredOnly && !item.isStarred) {
    return false;
  }

  if (filters.theme && item.theme?.toLocaleLowerCase('de-DE') !== filters.theme.toLocaleLowerCase('de-DE')) {
    return false;
  }

  if (filters.partOfSpeech !== 'all' && item.partOfSpeech !== filters.partOfSpeech) {
    return false;
  }

  if (filters.level !== 'all' && item.level !== filters.level) {
    return false;
  }

  return true;
}

export function sortDeckForStudy(items: SRSItem[]) {
  return [...items].sort((left, right) => {
    const nextReviewDelta = new Date(left.nextReview).getTime() - new Date(right.nextReview).getTime();
    if (nextReviewDelta !== 0) {
      return nextReviewDelta;
    }

    const masteryDelta = (left.interval ?? 0) - (right.interval ?? 0);
    if (masteryDelta !== 0) {
      return masteryDelta;
    }

    return left.word.localeCompare(right.word, 'de', { sensitivity: 'base' });
  });
}

export function filterDeck(items: SRSItem[], filters: DeckFiltersState, now = new Date()) {
  const filtered = sortDeckForStudy(items).filter((item) => matchesDeckFilters(item, filters, now));
  return filtered.slice(0, filters.limit);
}

export function collectDeckThemes(items: SRSItem[]) {
  return Array.from(
    new Set(
      items
        .map((item) => item.theme?.trim())
        .filter((theme): theme is string => Boolean(theme)),
    ),
  ).sort((left, right) => left.localeCompare(right, 'de', { sensitivity: 'base' }));
}
