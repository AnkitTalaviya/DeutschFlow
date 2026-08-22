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
 */
import {
  BookOpen,
  CalendarDays,
  Gamepad2,
  GraduationCap,
  Layers,
  LibraryBig,
  Lightbulb,
  Mic,
  NotebookPen,
  Puzzle,
  Star,
  Target,
  User,
  Wand2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';

interface NavLink {
  view: AppView;
  label: string;
  icon: LucideIcon;
}

interface NavGroup {
  /** German section name, matching the tab bar. */
  title: string;
  links: NavLink[];
}

const GROUPS: NavGroup[] = [
  {
    title: 'Heute',
    links: [
      { view: 'dashboard', label: 'Übersicht', icon: CalendarDays },
      { view: 'srs', label: 'Wiederholen', icon: Layers },
      { view: 'story', label: 'Geschichten', icon: Wand2 },
      { view: 'daily-tips', label: 'Tipps', icon: Lightbulb },
      { view: 'games', label: 'Spiele', icon: Gamepad2 },
    ],
  },
  {
    title: 'Lernen',
    links: [
      { view: 'learn', label: 'Lernpfad', icon: GraduationCap },
      { view: 'grammar-browser', label: 'Grammatik', icon: BookOpen },
      { view: 'quizzes', label: 'Quiz', icon: Puzzle },
      { view: 'training', label: 'Training', icon: NotebookPen },
      { view: 'starred', label: 'Wortschatz', icon: Star },
      { view: 'phrasebook', label: 'Redewendungen', icon: LibraryBig },
      { view: 'exam-plan', label: 'Prüfungsplan', icon: Target },
    ],
  },
  {
    title: 'Sprechen',
    links: [
      { view: 'sprechen', label: 'Gespräche', icon: Mic },
      { view: 'quiz', label: 'Aussprache', icon: Mic },
    ],
  },
  {
    title: 'Du',
    links: [{ view: 'profile', label: 'Profil', icon: User }],
  },
];

/**
 * Sub-views that should light up a link they are not literally equal to —
 * reading a grammar topic keeps "Grammatik" selected rather than clearing
 * every highlight in the rail.
 */
const ACTIVE_ALIAS: Partial<Record<AppView, AppView>> = {
  'grammar-topic': 'grammar-browser',
  'grammar-quiz': 'grammar-browser',
  dictionary: 'learn',
  search: 'learn',
  credits: 'profile',
  billing: 'profile',
  'payment-result': 'profile',
  'privacy-policy': 'profile',
  'terms-of-service': 'profile',
  'qr-scanner': 'profile',
};

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Sidebar({ currentView, setView }: SidebarProps) {
  const active = ACTIVE_ALIAS[currentView] ?? currentView;

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-df-line bg-df-s1/60 lg:flex xl:w-64"
      aria-label="Main"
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
        {GROUPS.map((group) => (
          <div key={group.title} className="mb-5">
            <p className="px-3 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-df-tx5">
              {group.title}
            </p>
            <ul>
              {group.links.map((link) => {
                const isActive = active === link.view;
                return (
                  <li key={`${group.title}-${link.view}`}>
                    <button
                      onClick={() => setView(link.view)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-df-coral/10 text-df-coral'
                          : 'text-df-tx3 hover:bg-df-s2 hover:text-df-tx',
                      )}
                    >
                      <link.icon size={17} className="shrink-0" />
                      <span className="truncate">{link.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
