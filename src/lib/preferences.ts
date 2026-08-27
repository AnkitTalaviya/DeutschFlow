// 'paper' = warm cream light, 'obsidian' = deep true-dark
export type ThemeMode = 'light' | 'dark' | 'system' | 'paper' | 'obsidian';
// Kept as alias so existing imports of ThemePreference continue to compile
export type ThemePreference = ThemeMode;

export type ThemeAccent = 'indigo' | 'violet' | 'emerald' | 'amber';

const THEME_MODE_KEY    = 'sprako:theme-mode';
const THEME_ACCENT_KEY  = 'sprako:theme-accent';
const LEGACY_THEME_KEY  = 'sprako:theme-preference';
const AUDIO_RATE_KEY    = 'sprako:audio-rate';
/** Which light and dark flavour the one-tap toggle should return to. */
const LIGHT_FLAVOUR_KEY = 'sprako:theme-light-flavour';
const DARK_FLAVOUR_KEY  = 'sprako:theme-dark-flavour';

// ── Mode ──────────────────────────────────────────────────────

function isValidMode(v: string | null): v is ThemeMode {
  return v === 'light' || v === 'dark' || v === 'system' || v === 'paper' || v === 'obsidian';
}

export function getStoredThemePreference(): ThemeMode {
  if (typeof window === 'undefined') return 'system';
  const raw = localStorage.getItem(THEME_MODE_KEY) ?? localStorage.getItem(LEGACY_THEME_KEY);
  return isValidMode(raw) ? raw : 'system';
}

/**
 * Records a concrete mode as the flavour its side should return to, so toggling
 * away and back does not silently demote someone's Paper or Void choice to
 * plain light/dark. `system` names no flavour, so it is skipped.
 */
function rememberFlavour(mode: ThemeMode) {
  if (typeof window === 'undefined') return;
  if (mode === 'light' || mode === 'paper')    localStorage.setItem(LIGHT_FLAVOUR_KEY, mode);
  if (mode === 'dark'  || mode === 'obsidian') localStorage.setItem(DARK_FLAVOUR_KEY,  mode);
}

export function setStoredThemePreference(value: ThemeMode) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THEME_MODE_KEY, value);
  rememberFlavour(value);
  notifyThemeChange();
}

// ── Resolution ────────────────────────────────────────────────

/** True when the OS asks for a dark UI. */
export function prefersDarkOS(mediaQuery?: MediaQueryList): boolean {
  if (typeof window === 'undefined') return true;
  return mediaQuery?.matches ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** What a mode actually looks like once `system` is resolved against the OS. */
export function resolveThemeMode(mode: ThemeMode, mediaQuery?: MediaQueryList): 'light' | 'dark' {
  const resolved = mode === 'system' ? (prefersDarkOS(mediaQuery) ? 'dark' : 'light') : mode;
  return resolved === 'dark' || resolved === 'obsidian' ? 'dark' : 'light';
}

/**
 * The mode a one-tap light/dark toggle should switch to, preserving the
 * flavour the reader last chose on each side.
 */
export function oppositeThemeMode(mode: ThemeMode, mediaQuery?: MediaQueryList): ThemeMode {
  const goingToDark = resolveThemeMode(mode, mediaQuery) === 'light';
  if (typeof window === 'undefined') return goingToDark ? 'dark' : 'light';

  // Capture the side we are leaving before flipping. Someone who set Paper long
  // before this toggle existed — or who set it through the picker — has no
  // stored flavour yet, and without this their first toggle would drop them
  // back into plain light rather than Paper.
  rememberFlavour(mode);

  const stored = localStorage.getItem(goingToDark ? DARK_FLAVOUR_KEY : LIGHT_FLAVOUR_KEY);
  if (goingToDark) return stored === 'obsidian' ? 'obsidian' : 'dark';
  return stored === 'paper' ? 'paper' : 'light';
}

// ── Change notification ───────────────────────────────────────
// The theme is now settable from three places — the toggle in the app chrome,
// the toggle on the public site, and the full picker in Du → Appearance — so
// they need to agree. Mirrors the event pattern in lib/ai/aiFeatureToggles.ts
// rather than introducing another context provider.

export const THEME_CHANGE_EVENT = 'sprako:theme-change';

function notifyThemeChange() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT));
}

/** Subscribe to theme changes from anywhere in the app, or from another tab. */
export function subscribeToTheme(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_MODE_KEY || e.key === THEME_ACCENT_KEY) onChange();
  };
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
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
  notifyThemeChange();
}

// ── Apply ─────────────────────────────────────────────────────

export function applyThemePreference(mode: ThemeMode, mediaQuery?: MediaQueryList) {
  if (typeof document === 'undefined') return;

  const html = document.documentElement;
  // `system` resolves to plain light/dark; the flavours (paper, obsidian) are
  // only ever reached by choosing them explicitly.
  const resolved = mode === 'system' ? (prefersDarkOS(mediaQuery) ? 'dark' : 'light') : mode;

  html.classList.toggle('dark', resolveThemeMode(mode, mediaQuery) === 'dark');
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

const LANGUAGE_KEY = 'sprako:language';

export function getStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  const raw = localStorage.getItem(LANGUAGE_KEY);
  return raw === 'de' ? 'de' : 'en';
}

export function setStoredLanguage(value: AppLanguage) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANGUAGE_KEY, value);
}
