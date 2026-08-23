/**
 * Hand-off keys for opening a specific thing from a search result.
 *
 * Kept in their own module rather than exported from SearchPage, because the
 * screens that *read* them (TrainingHub, the deck generator) would otherwise
 * import the search page and drag the whole search index into their chunk.
 *
 * Each is written by the search screen and read exactly once, then cleared, so
 * arriving at the same screen by any other route does not reopen the last
 * thing that was searched for.
 */

/** Flashcard deck to preselect, by theme label. */
export const FLASHCARD_THEME_KEY = 'sprako:flashcards:theme';

/** Zertifikatstraining task to open, by task id. */
export const TRAINING_TASK_ID_KEY = 'sprako:training:openTask';

/** Read a hand-off value and clear it in one go. */
export function takeHandoff(key: string): string | null {
  try {
    const value = window.sessionStorage.getItem(key);
    if (value) window.sessionStorage.removeItem(key);
    return value;
  } catch {
    return null; // private mode / storage disabled
  }
}

/**
 * Quick-practice preset to apply on arrival at Wiederholen.
 *
 * Lets a screen that *names* a problem — the weak-areas card, the learn path's
 * trouble spots — hand the user straight into drilling it, rather than listing
 * their weaknesses with nothing to click.
 */
export const SRS_PRESET_KEY = 'sprako:srs:preset';
