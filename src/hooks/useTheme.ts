import { useCallback, useEffect, useSyncExternalStore } from 'react';

import {
  applyThemePreference,
  getStoredThemePreference,
  oppositeThemeMode,
  resolveThemeMode,
  setStoredThemePreference,
  subscribeToTheme,
  type ThemeMode,
} from '../lib/preferences';

/**
 * The single way to read or change the theme.
 *
 * The theme is settable from three places now — the toggle in the app chrome,
 * the toggle on the public site, and the full picker in Du → Appearance — so it
 * cannot live in one screen's useState any more. localStorage is the store and
 * useSyncExternalStore subscribes to it, which keeps every mounted control in
 * agreement, including across browser tabs.
 */
export function useTheme() {
  const mode = useSyncExternalStore(
    subscribeToTheme,
    getStoredThemePreference,
    () => 'system' as ThemeMode,   // server/prerender: no storage to read
  );

  // Re-render when the OS flips, but only while following it.
  const osChange = useSyncExternalStore(
    (onChange) => {
      if (typeof window === 'undefined') return () => {};
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => (typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-color-scheme: dark)').matches),
    () => false,
  );

  const resolved = resolveThemeMode(mode);

  // Keep the document in step with the stored value, whoever changed it.
  useEffect(() => {
    applyThemePreference(mode);
  }, [mode, osChange]);

  const setMode = useCallback((next: ThemeMode) => {
    setStoredThemePreference(next);   // notifies; the effect above applies it
  }, []);

  /** Flip light ↔ dark, keeping whichever flavour was last chosen on each side. */
  const toggle = useCallback(() => {
    setStoredThemePreference(oppositeThemeMode(getStoredThemePreference()));
  }, []);

  return { mode, resolved, setMode, toggle };
}
