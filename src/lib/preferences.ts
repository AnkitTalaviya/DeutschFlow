export type ThemePreference = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'deutschflow:theme-preference';
const AUDIO_RATE_STORAGE_KEY = 'deutschflow:audio-rate';

export function getStoredThemePreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system';
  }

  const rawValue = window.localStorage.getItem(THEME_STORAGE_KEY);
  return rawValue === 'light' || rawValue === 'dark' || rawValue === 'system' ? rawValue : 'system';
}

export function setStoredThemePreference(value: ThemePreference) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(THEME_STORAGE_KEY, value);
}

export function applyThemePreference(value: ThemePreference, mediaQuery?: MediaQueryList) {
  if (typeof document === 'undefined') {
    return;
  }

  const prefersDark = mediaQuery?.matches ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
  const shouldUseDark = value === 'dark' || (value === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', shouldUseDark);
}

export function getStoredAudioRate() {
  if (typeof window === 'undefined') {
    return 0.92;
  }

  const rawValue = Number(window.localStorage.getItem(AUDIO_RATE_STORAGE_KEY) ?? '0.92');
  return Number.isFinite(rawValue) && rawValue >= 0.6 && rawValue <= 1.2 ? rawValue : 0.92;
}

export function setStoredAudioRate(value: number) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(AUDIO_RATE_STORAGE_KEY, `${value}`);
}
