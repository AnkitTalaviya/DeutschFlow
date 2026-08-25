import { beforeEach, describe, expect, it } from 'vitest';

import {
  DEVICE_KEYS,
  LAST_USER_KEY,
  clearUserScopedStorage,
  syncStorageOwner,
} from '../userScopedStorage';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe('clearUserScopedStorage', () => {
  it('keeps device-level keys and drops everything else', () => {
    localStorage.setItem('sprako:theme-mode', 'obsidian');
    localStorage.setItem('sprako:audio-rate', '1.2');
    localStorage.setItem('sprako:examPlan', '{"date":"2026-09-01"}');
    localStorage.setItem('sprako:training:draft:letter-1', 'Sehr geehrte Damen');
    localStorage.setItem('df:daily_xp:2026-08-25', '120');

    clearUserScopedStorage();

    expect(localStorage.getItem('sprako:theme-mode')).toBe('obsidian');
    expect(localStorage.getItem('sprako:audio-rate')).toBe('1.2');
    expect(localStorage.getItem('sprako:examPlan')).toBeNull();
    expect(localStorage.getItem('sprako:training:draft:letter-1')).toBeNull();
    expect(localStorage.getItem('df:daily_xp:2026-08-25')).toBeNull();
  });

  it('clears a key it has never heard of — the allowlist fails closed', () => {
    localStorage.setItem('some:feature:shipped:next:month', 'private');

    clearUserScopedStorage();

    expect(localStorage.getItem('some:feature:shipped:next:month')).toBeNull();
  });

  it('empties sessionStorage, which a page reload would not', () => {
    sessionStorage.setItem('pending_purchase', '{"credits":500}');
    sessionStorage.setItem('sprako:srs:friendWords', '["Haus"]');

    clearUserScopedStorage();

    expect(sessionStorage.length).toBe(0);
  });

  it('removes even device keys when given an empty keep list', () => {
    for (const k of DEVICE_KEYS) localStorage.setItem(k, 'x');

    clearUserScopedStorage([]);

    expect(localStorage.length).toBe(0);
  });

  it('clears the stale Appwrite session secrets left by pre-migration builds', () => {
    localStorage.setItem('cookieFallback', '{"a_session":"secret"}');
    localStorage.setItem('df_session_69f271140029d54acf58', 'secret');
    localStorage.setItem('df_fb_69f271140029d54acf58', 'secret');

    clearUserScopedStorage();

    expect(localStorage.getItem('cookieFallback')).toBeNull();
    expect(localStorage.getItem('df_session_69f271140029d54acf58')).toBeNull();
    expect(localStorage.getItem('df_fb_69f271140029d54acf58')).toBeNull();
  });

  it('removes every entry rather than skipping alternate ones', () => {
    // Removing while walking localStorage.key(i) reindexes the store, so a naive
    // loop drops only half the keys. Enough entries here to catch that.
    for (let i = 0; i < 20; i++) localStorage.setItem(`user:key:${i}`, String(i));

    clearUserScopedStorage();

    expect(localStorage.length).toBe(0);
  });
});

describe('syncStorageOwner', () => {
  it('adopts an existing browser without clearing it', () => {
    // No marker: this data predates the marker, so it belongs to whoever is
    // signing in now. Wiping here would delete every current learner's work.
    localStorage.setItem('sprako:examPlan', '{"date":"2026-09-01"}');

    const cleared = syncStorageOwner('user-a');

    expect(cleared).toBe(false);
    expect(localStorage.getItem('sprako:examPlan')).toBe('{"date":"2026-09-01"}');
    expect(localStorage.getItem(LAST_USER_KEY)).toBe('user-a');
  });

  it('clears when a different user signs in', () => {
    syncStorageOwner('user-a');
    localStorage.setItem('sprako:training:results', '{"task-1":92}');
    localStorage.setItem('sprako:theme-mode', 'paper');

    const cleared = syncStorageOwner('user-b');

    expect(cleared).toBe(true);
    expect(localStorage.getItem('sprako:training:results')).toBeNull();
    expect(localStorage.getItem('sprako:theme-mode')).toBe('paper');
    expect(localStorage.getItem(LAST_USER_KEY)).toBe('user-b');
  });

  it('leaves storage alone when the same user signs in again', () => {
    syncStorageOwner('user-a');
    localStorage.setItem('sprako:examPlan', '{"date":"2026-09-01"}');

    const cleared = syncStorageOwner('user-a');

    expect(cleared).toBe(false);
    expect(localStorage.getItem('sprako:examPlan')).toBe('{"date":"2026-09-01"}');
  });

  it('does not touch the marker when signed out', () => {
    syncStorageOwner('user-a');

    const cleared = syncStorageOwner(null);

    expect(cleared).toBe(false);
    // The marker has to survive a signed-out visit, otherwise the next sign-in
    // looks like a first-ever one and the switch goes undetected.
    expect(localStorage.getItem(LAST_USER_KEY)).toBe('user-a');
  });

  it('detects a switch after an expired session, where nobody signed out', () => {
    syncStorageOwner('user-a');
    localStorage.setItem('sprako:social:recent-searches', '["anna"]');
    // Cookie expires; user A never signs out. B lands on the landing page and
    // signs in on top of A's leftovers.
    const cleared = syncStorageOwner('user-b');

    expect(cleared).toBe(true);
    expect(localStorage.getItem('sprako:social:recent-searches')).toBeNull();
  });
});
