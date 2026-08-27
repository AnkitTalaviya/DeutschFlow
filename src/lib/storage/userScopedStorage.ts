/**
 * Browser storage is shared by everyone who uses the device. Most of what this
 * app writes belongs to one learner — drafts, exam plans, quiz scores, daily XP
 * budgets, dictionary lookups — and only some of it namespaces the user id into
 * the key. Signing out used to clear none of it, so the next person to sign in
 * on the same browser inherited the previous learner's work.
 *
 * The rule here is an allowlist, not a denylist: a key is wiped on a user change
 * unless it is named below as belonging to the *device*. A key added next month
 * is therefore cleared by default rather than leaking by default.
 */

/**
 * Keys that describe the browser rather than the person, and so survive a user
 * switch. Everything else in localStorage is treated as one learner's data.
 */
export const DEVICE_KEYS: readonly string[] = [
  // Appearance and playback — a shared tablet should not flip theme per login.
  'sprako:theme-mode',            // preferences.ts
  'sprako:theme-accent',          // preferences.ts
  'sprako:theme-preference',      // preferences.ts (legacy)
  'sprako:theme-light-flavour',   // preferences.ts — which light mode the toggle returns to
  'sprako:theme-dark-flavour',    // preferences.ts — which dark mode the toggle returns to
  'sprako:audio-rate',        // preferences.ts
  'sprako:language',          // preferences.ts — UI language, re-synced from the profile
  'sprako:reading-prefs',     // useReadingPreferences.ts — text size/spacing
  'df:flashcard-color-mode',  // FlashcardStudy.tsx

  // Version gate / update prompts — about this install, not this account.
  'df_version_config_v1',            // versionService.ts
  'df_update_banner_dismissed_at',   // UpdateBanner.tsx
  'df_soft_update_dismissed_at',     // UpdateModal.tsx

  // better-auth's own cross-tab signalling channel. Carries no PII, and the
  // library manages its lifetime — removing it mid-flight breaks tab sync.
  'better-auth.message',
] as const;

/** Remembers who this browser last had signed in, so a switch can be detected. */
export const LAST_USER_KEY = 'df:last-user-id';

/**
 * Removes every localStorage entry that is not device-level, then empties
 * sessionStorage.
 *
 * sessionStorage matters as much as localStorage here: signing out reloads the
 * page rather than closing the tab, so per-tab intents (the profile being
 * opened, a friend's word list queued for study, a pending purchase) would
 * otherwise survive straight into the next session.
 *
 * @param keep Keys to preserve. Defaults to {@link DEVICE_KEYS}; pass `[]` to
 *             wipe everything, which is what account deletion wants.
 */
export function clearUserScopedStorage(keep: readonly string[] = DEVICE_KEYS): void {
  const kept = new Set(keep);

  try {
    // Snapshot first — removing while iterating localStorage.key(i) reindexes it
    // and silently skips entries.
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k !== null) keys.push(k);
    }
    for (const k of keys) {
      if (!kept.has(k)) localStorage.removeItem(k);
    }
  } catch { /* storage disabled or full — nothing to clear */ }

  try {
    sessionStorage.clear();
  } catch { /* ditto */ }
}

/**
 * Wipes the previous learner's data when the signed-in user changes, and records
 * who holds the browser now.
 *
 * Clearing on sign-out alone is not enough: a session cookie can simply expire,
 * or be cleared by the browser, and then nobody ever "signs out" — the next
 * person just signs in on top of the leftovers. This runs on every resolved
 * session and closes that path.
 *
 * @param userId The currently signed-in user, or null when signed out.
 * @returns true when a different user was detected and storage was cleared.
 */
export function syncStorageOwner(userId: string | null): boolean {
  let previous: string | null = null;
  try {
    previous = localStorage.getItem(LAST_USER_KEY);
  } catch {
    return false;
  }

  // Signed out: leave the marker in place. Sign-out clears storage itself, and a
  // signed-out visit must not erase the marker that detects a later switch.
  if (!userId) return false;

  if (previous === userId) return false;

  // No marker means this browser predates the marker, so the data already here
  // belongs to the person signing in right now. Adopt it — do not clear. Wiping
  // on the absent-marker case would delete every existing learner's drafts,
  // exam plan and quiz scores the first time they loaded the new build.
  const isSwitch = previous !== null;
  if (isSwitch) clearUserScopedStorage();

  try {
    localStorage.setItem(LAST_USER_KEY, userId);
  } catch { /* best effort */ }

  return isSwitch;
}
