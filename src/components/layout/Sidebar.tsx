/**
 * Desktop navigation rail (≥1024px).
 *
 * The tab bar exists because a phone has room for four targets. A desktop
 * window has room for twenty, and burying Grammatik two taps deep on a 1440px
 * screen is a worse experience, not a more consistent one. So the same four
 * sections are here, expanded into the destinations they actually contain.
 *
 * Below `lg` this renders nothing and `Navigation` (the bottom tab bar) takes
 * over — the two are mutually exclusive, never both on screen.
 *
 * Both read the same source: src/lib/navigation/viewRegistry.ts. This file used
 * to keep its own GROUPS list and its own ACTIVE_ALIAS map, which is how the
 * rail came to disagree with the tab bar about where Wiederholen lives.
 */
import { useTranslation } from 'react-i18next';
import logo from '../../assets/icon-mark.svg?url';
import { cn } from '../../lib/utils';
import {
  SECTION_LABEL_KEY,
  SECTION_ORDER,
  VIEWS,
  railAncestor,
  railViews,
  sectionOf,
} from '../../lib/navigation/viewRegistry';
import { VIEW_ICON } from '../../lib/navigation/viewIcons';
import type { AppView } from '../../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Sidebar({ currentView, setView }: SidebarProps) {
  const { t } = useTranslation();
  const active = railAncestor(currentView);
  const activeSection = sectionOf(currentView);

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-df-line bg-df-s1/60 lg:flex xl:w-64"
      aria-label={t('a11y.mainNav')}
    >
      <button
        onClick={() => setView('dashboard')}
        className="flex h-16 shrink-0 items-center gap-2.5 px-5 text-left"
      >
        <img src={logo} alt="" aria-hidden className="h-7 w-7 object-contain" />
        <span className="font-display text-lg tracking-tight text-df-tx">
          Sprako<span className="text-df-coral">.</span>
        </span>
      </button>

      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        {SECTION_ORDER.map((section) => {
          const views = railViews(section);
          if (views.length === 0) return null;

          return (
            <div key={section} className="mb-5">
              {/* A few screens (the Lernen index, the search results) sit in a
                  section without being a rail destination. Marking the section
                  keeps the user oriented instead of clearing every highlight. */}
              <p
                className={cn(
                  'px-3 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  activeSection === section && active === null ? 'text-df-coral' : 'text-df-tx5',
                )}
              >
                {t(SECTION_LABEL_KEY[section])}
              </p>
              <ul>
                {views.map((view) => {
                  const Icon = VIEW_ICON[view];
                  const isActive = active === view;
                  return (
                    <li key={view}>
                      <button
                        onClick={() => setView(view)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-df-coral/10 text-df-coral'
                            : 'text-df-tx3 hover:bg-df-s2 hover:text-df-tx',
                        )}
                      >
                        {Icon && <Icon size={17} className="shrink-0" />}
                        <span className="truncate">{t(VIEWS[view].navLabelKey)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
