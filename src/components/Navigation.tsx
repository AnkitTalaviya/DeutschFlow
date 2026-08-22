/**
 * Navigation — 4-tab German tab bar (Phase 2).
 * Replaces the old 6-tab English bar.
 * Maps the full AppView union to the 4 tab roots; does NOT touch
 * the history-stack, goBack(), or version-gate logic in App.tsx.
 */
import { AppView } from '../types';
import { TabBar } from './ui/TabBar';
import type { DFTab } from './ui/TabBar';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

/** Every AppView mapped to its owning tab. */
const VIEW_TO_TAB: Record<AppView, DFTab> = {
  // Heute — home, daily content, games
  dashboard:       'heute',
  'daily-tips':    'heute',
  story:           'heute',
  quiz:            'heute',
  games:           'heute',

  // Lernen — structured learning, SRS, grammar, dictionary
  learn:           'lernen',
  'grammar-browser': 'lernen',
  'grammar-topic': 'lernen',
  'grammar-quiz':  'lernen',
  quizzes:         'lernen',
  training:        'lernen',
  srs:             'lernen',
  dictionary:      'lernen',
  search:          'lernen',
  'exam-plan':     'lernen',
  phrasebook:      'lernen',
  starred:         'lernen',

  // Sprechen — voice conversations (Phase 4; placeholder for now)
  sprechen:        'sprechen',

  // Du — profile, billing, settings, legal
  profile:          'du',
  'qr-scanner':     'du',
  credits:          'du',
  billing:          'du',
  'payment-result': 'du',
  'privacy-policy': 'du',
  'terms-of-service': 'du',
};

/** Tapping a tab navigates to its root view. */
const TAB_ROOT: Record<DFTab, AppView> = {
  heute:    'dashboard',
  lernen:   'learn',
  sprechen: 'sprechen',
  du:       'profile',
};

export function Navigation({ currentView, setView }: NavigationProps) {
  const activeTab: DFTab = VIEW_TO_TAB[currentView] ?? 'heute';

  // Hidden from lg up, where Sidebar provides the same four sections expanded
  // into their destinations. Exactly one of the two is on screen at any width.
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[70] lg:hidden">
      <TabBar
        activeTab={activeTab}
        onTabChange={(tab) => setView(TAB_ROOT[tab])}
      />
    </div>
  );
}
