/**
 * Top bar for the signed-in app.
 *
 * Carries the things that were floating over the content on a phone — search,
 * streak, notifications — and puts them in a real bar, which is what a desktop
 * window has room for. On mobile it collapses to a wordmark, a search icon and
 * the bell; the tab bar at the bottom keeps the navigation.
 */
import { useState } from 'react';
import { Search } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';
import { ThemeToggle } from '../ThemeToggle';
import type { AppView } from '../../types';

/** Seed the search screen with what was typed here. Read once on its mount. */
export const SEARCH_SEED_KEY = 'sprako:search:seed';

interface TopBarProps {
  setView: (view: AppView) => void;
  /** Rendered at the right edge — the notification bell and streak badge. */
  actions?: React.ReactNode;
}

export function TopBar({ setView, actions }: TopBarProps) {
  const [query, setQuery] = useState('');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      try {
        window.sessionStorage.setItem(SEARCH_SEED_KEY, trimmed);
      } catch {
        /* private mode — the search screen just opens empty */
      }
    }
    setQuery('');
    setView('search');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-df-line bg-df-bg-glass backdrop-blur-xl">
      {/* Same container as <main> in App.tsx, so the search field and the bell
          line up with the edges of the content column rather than the window. */}
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center gap-3 px-4 sm:px-6 xl:max-w-5xl">
        {/* The sidebar owns the wordmark from lg up, so this is mobile-only. */}
        <button
          onClick={() => setView('dashboard')}
          className="flex shrink-0 items-center gap-2 lg:hidden"
          aria-label="Sprako home"
        >
          <img src={logo} alt="" aria-hidden className="h-7 w-7 object-contain" />
        </button>

        <form onSubmit={submit} className="min-w-0 flex-1 sm:max-w-md" role="search">
          <label className="relative block">
            <span className="sr-only">Search grammar, decks and vocabulary</span>
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-df-tx4"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Suchen — Grammatik, Wörter, Decks…"
              className="w-full rounded-xl border border-df-line bg-df-s1 py-2.5 pl-10 pr-3 text-sm text-df-tx placeholder:text-df-tx4 focus:border-df-coral/50 focus:outline-none"
            />
          </label>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <ThemeToggle />
          {actions}
        </div>
      </div>
    </header>
  );
}
