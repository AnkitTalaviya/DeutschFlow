// Web URL ↔ in-app view mapping.
//
// The app uses a custom view stack in App.tsx (setView / goBack / historyRef) —
// NOT a router library. This module is a thin reflection layer that lets the web
// build mirror the current view in the address bar, so deep links, page refresh,
// and the browser back/forward buttons all work. It does not change navigation
// logic; App.tsx calls pushState/replaceState alongside its existing setView.
//
// Native (Capacitor) does NOT use this — it keeps its existing stack and the
// hardware back button. URL syncing is gated to the web platform in App.tsx.

import type { AppView } from '../../types';

export const VIEW_TO_PATH: Record<AppView, string> = {
  dashboard: '/',
  learn: '/learn',
  'grammar-browser': '/grammar',
  'grammar-topic': '/grammar/topic',
  'grammar-quiz': '/grammar/quiz',
  quizzes: '/quizzes',
  training: '/training',
  srs: '/review',
  sprechen: '/speak',
  profile: '/profile',
  billing: '/billing',
  credits: '/credits',
  'qr-scanner': '/scan',
  story: '/story',
  quiz: '/quiz',
  dictionary: '/dictionary',
  search: '/search',
  'exam-plan': '/exam-plan',
  starred: '/vocabulary',
  phrasebook: '/phrasebook',
  'daily-tips': '/tips',
  games: '/games',
  'payment-result': '/payment',
  'privacy-policy': '/privacy',
  'terms-of-service': '/terms',
};

const PATH_TO_VIEW: Record<string, AppView> = Object.fromEntries(
  Object.entries(VIEW_TO_PATH).map(([view, path]) => [path, view as AppView]),
) as Record<string, AppView>;

// Views that render correctly from a cold load (no extra in-memory context).
const RESTORABLE: ReadonlySet<AppView> = new Set<AppView>([
  'dashboard',
  'learn',
  'grammar-browser',
  'quizzes',
  'training',
  'srs',
  'sprechen',
  'profile',
  'billing',
  'credits',
  'dictionary',
  'search',
  'exam-plan',
  'starred',
  'phrasebook',
  'daily-tips',
  'games',
  'privacy-policy',
  'terms-of-service',
]);

// Context-dependent views (need a selected topic/story/etc. held in memory) fall
// back to a safe parent when reached on a cold load — refreshing on /grammar/quiz
// lands on the grammar browser instead of a blank, contextless screen.
const COLD_FALLBACK: Partial<Record<AppView, AppView>> = {
  'grammar-topic': 'grammar-browser',
  'grammar-quiz': 'grammar-browser',
  story: 'dashboard',
  quiz: 'dashboard',
  'qr-scanner': 'dashboard',
  'payment-result': 'dashboard',
};

// Logical parent for each sub-view. Used by goBack() when the in-app history
// stack is empty (cold load, deep link, page refresh, or a drained stack) so the
// back button always lands somewhere sensible instead of doing nothing. Ordered
// deepest → shallowest; walking it repeatedly always terminates at 'dashboard'
// (which has no parent, letting the native hardware-back exit the app).
export const BACK_PARENT: Partial<Record<AppView, AppView>> = {
  'grammar-topic': 'grammar-browser',
  'grammar-quiz': 'grammar-browser',
  'grammar-browser': 'learn',
  quizzes: 'learn',
  training: 'learn',
  srs: 'learn',
  dictionary: 'learn',
  search: 'learn',
  'exam-plan': 'learn',
  starred: 'learn',
  phrasebook: 'learn',
  billing: 'profile',
  credits: 'profile',
  'privacy-policy': 'profile',
  'terms-of-service': 'profile',
  games: 'dashboard',
  'daily-tips': 'dashboard',
  story: 'dashboard',
  quiz: 'dashboard',
  'qr-scanner': 'dashboard',
  'payment-result': 'dashboard',
  sprechen: 'dashboard',
  profile: 'dashboard',
  learn: 'dashboard',
};

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname;
}

/** Canonical URL path for a view. Unknown views map to home. */
export function pathForView(view: AppView): string {
  return VIEW_TO_PATH[view] ?? '/';
}

/**
 * View to render on a cold load (deep link / refresh / browser back-forward).
 * Unknown paths and context-dependent views resolve to a safe, renderable view.
 */
export function resolveViewFromPath(pathname: string): AppView {
  const view = PATH_TO_VIEW[normalize(pathname)];
  if (!view) return 'dashboard';
  if (RESTORABLE.has(view)) return view;
  return COLD_FALLBACK[view] ?? 'dashboard';
}
