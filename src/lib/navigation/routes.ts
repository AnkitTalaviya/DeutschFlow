// Web URL ↔ in-app view mapping.
//
// The app uses a custom view stack in App.tsx (setView / goBack / historyRef) —
// NOT a router library. This module is a thin reflection layer that mirrors the
// current view in the address bar, so deep links, page refresh, and the browser
// back/forward buttons all work. It does not change navigation logic; App.tsx
// calls pushState/replaceState alongside its existing setView.
//
// Every table here is DERIVED from src/lib/navigation/viewRegistry.ts. They used
// to be hand-written literals that drifted out of step with the two other
// navigation maps; the registry is now the only place a view's identity is
// declared. The exported names and signatures are unchanged, so callers do not
// care that the values moved.

import type { AppView } from '../../types';
import { VIEWS } from './viewRegistry';

const ENTRIES = Object.entries(VIEWS) as [AppView, (typeof VIEWS)[AppView]][];

export const VIEW_TO_PATH: Record<AppView, string> = Object.fromEntries(
  ENTRIES.map(([view, meta]) => [view, meta.path]),
) as Record<AppView, string>;

// Canonical paths first, then alternates, so a duplicate can never shadow a
// canonical route. `altPaths` is how a renamed URL keeps resolving — /quiz
// still reaches pronunciation practice after it moved to /pronunciation.
const PATH_TO_VIEW: Record<string, AppView> = {};
for (const [view, meta] of ENTRIES) PATH_TO_VIEW[meta.path] = view;
for (const [view, meta] of ENTRIES) {
  for (const alt of meta.altPaths ?? []) {
    if (!(alt in PATH_TO_VIEW)) PATH_TO_VIEW[alt] = view;
  }
}

// Views that render correctly from a cold load (no extra in-memory context).
const RESTORABLE: ReadonlySet<AppView> = new Set(
  ENTRIES.filter(([, meta]) => meta.restorable).map(([view]) => view),
);

// Context-dependent views (need a selected topic/story/etc. held in memory) fall
// back to a safe parent when reached on a cold load — refreshing on /grammar/quiz
// lands on the grammar browser instead of a blank, contextless screen.
const COLD_FALLBACK: Partial<Record<AppView, AppView>> = Object.fromEntries(
  ENTRIES.filter(([, meta]) => meta.coldFallback).map(([view, meta]) => [view, meta.coldFallback]),
);

// Logical parent for each sub-view. Used by goBack() when the in-app history
// stack is empty (cold load, deep link, page refresh, or a drained stack) so the
// back button always lands somewhere sensible instead of doing nothing. Walking
// it repeatedly always terminates at 'dashboard', which has no parent.
export const BACK_PARENT: Partial<Record<AppView, AppView>> = Object.fromEntries(
  ENTRIES.filter(([, meta]) => meta.parent).map(([view, meta]) => [view, meta.parent]),
);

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
