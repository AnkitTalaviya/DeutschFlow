// 'paper' = warm cream light, 'obsidian' = deep true-dark
export type ThemeMode = 'light' | 'dark' | 'system' | 'paper' | 'obsidian';
// Kept as alias so existing imports of ThemePreference continue to compile
export type ThemePreference = ThemeMode;

export type ThemeAccent = 'indigo' | 'violet' | 'emerald' | 'amber';

const THEME_MODE_KEY    = 'deutschflow:theme-mode';
const THEME_ACCENT_KEY  = 'deutschflow:theme-accent';
const LEGACY_THEME_KEY  = 'deutschflow:theme-preference';
const AUDIO_RATE_KEY    = 'deutschflow:audio-rate';

// ── Mode ──────────────────────────────────────────────────────

function isValidMode(v: string | null): v is ThemeMode {
  return v === 'light' || v === 'dark' || v === 'system' || v === 'paper' || v === 'obsidian';
}

export function getStoredThemePreference(): ThemeMode {
  if (typeof window === 'undefined') return 'system';
  const raw = localStorage.getItem(THEME_MODE_KEY) ?? localStorage.getItem(LEGACY_THEME_KEY);
  return isValidMode(raw) ? raw : 'system';
}

export function setStoredThemePreference(value: ThemeMode) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THEME_MODE_KEY, value);
}

// ── Accent ────────────────────────────────────────────────────

function isValidAccent(v: string | null): v is ThemeAccent {
  return v === 'indigo' || v === 'violet' || v === 'emerald' || v === 'amber';
}

export function getStoredThemeAccent(): ThemeAccent {
  if (typeof window === 'undefined') return 'indigo';
  const raw = localStorage.getItem(THEME_ACCENT_KEY);
  return isValidAccent(raw) ? raw : 'indigo';
}

export function setStoredThemeAccent(value: ThemeAccent) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THEME_ACCENT_KEY, value);
}

// ── Apply ─────────────────────────────────────────────────────

export function applyThemePreference(mode: ThemeMode, mediaQuery?: MediaQueryList) {
  if (typeof document === 'undefined') return;

  const html = document.documentElement;
  const prefersDark = mediaQuery?.matches ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
  const resolved = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode;

  const isDark = resolved === 'dark' || resolved === 'obsidian';
  html.classList.toggle('dark', isDark);
  html.dataset.mode = resolved;

  // Sync accent from storage so a single call rehydrates both
  html.dataset.accent = getStoredThemeAccent();
}

export function applyThemeAccent(accent: ThemeAccent) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.accent = accent;
}

// ── Audio rate ────────────────────────────────────────────────

export function getStoredAudioRate(): number {
  if (typeof window === 'undefined') return 0.92;
  const raw = Number(localStorage.getItem(AUDIO_RATE_KEY) ?? '0.92');
  return Number.isFinite(raw) && raw >= 0.6 && raw <= 1.2 ? raw : 0.92;
}

export function setStoredAudioRate(value: number) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUDIO_RATE_KEY, `${value}`);
}

// ── Language ──────────────────────────────────────────────────

export type AppLanguage = 'en' | 'de';

const LANGUAGE_KEY = 'deutschflow:language';

export function getStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  const raw = localStorage.getItem(LANGUAGE_KEY);
  return raw === 'de' ? 'de' : 'en';
}

export function setStoredLanguage(value: AppLanguage) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANGUAGE_KEY, value);
}
