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
  limit: 20,
};

export function isCardDue(item: SRSItem, now = new Date()) {
  // A brand-new, never-studied card belongs to the "New" bucket, not "Due for
  // review" — even though it carries nextReview = createdAt. Only cards that
  // have actually entered the learning/review cycle can be "due". Without this,
  // every freshly added (or reset-to-new) card is double-counted as due.
  if (item.status === 'new') return false;
  const due = item.dueDate ?? item.nextReview;
  return new Date(due) <= now;
}

export function isCardSuspended(item: SRSItem) {
  return Boolean(item.suspended) || item.status === 'suspended';
}

export function isCardBuried(item: SRSItem, now = new Date()) {
  if (!item.buriedUntil) return false;
  return new Date(item.buriedUntil) > now;
}

export function isCardAvailable(item: SRSItem, now = new Date()) {
  return !isCardSuspended(item) && !isCardBuried(item, now);
}

export function matchesDeckFilters(item: SRSItem, filters: DeckFiltersState, now = new Date()) {
  if (!isCardAvailable(item, now)) {
    return false;
  }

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
    // Leech cards first so users see and address them
    if (left.leech !== right.leech) return left.leech ? -1 : 1;

    const leftDue = new Date(left.dueDate ?? left.nextReview).getTime();
    const rightDue = new Date(right.dueDate ?? right.nextReview).getTime();
    const nextReviewDelta = leftDue - rightDue;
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

/** Items that have lapsed many times — candidates for suspension or extra focus */
export function collectLeechCards(items: SRSItem[]) {
  return items.filter((item) => item.leech === true || Boolean(item.status === 'leech'));
}

/** Items with high lapse count or low stability — weak words mode */
export function collectWeakCards(items: SRSItem[], limit = 20) {
  return [...items]
    .filter((item) => isCardAvailable(item) && item.status !== 'new' && item.status !== 'mastered')
    .sort((a, b) => {
      const lapseScore = (b.lapseCount ?? 0) - (a.lapseCount ?? 0);
      if (lapseScore !== 0) return lapseScore;
      return (a.stability ?? 0) - (b.stability ?? 0);
    })
    .slice(0, limit);
}

/** Items with noun partOfSpeech that have an article — for gender drill */
export function collectGenderDrillCards(items: SRSItem[], limit = 20) {
  return items
    .filter(
      (item) =>
        isCardAvailable(item) &&
        item.partOfSpeech === 'noun' &&
        Boolean(item.article),
    )
    .slice(0, limit);
}
