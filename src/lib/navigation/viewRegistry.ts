// The single declaration of what every screen in the app *is*.
//
// Before this file there were three hand-maintained maps of the same 25 views —
// VIEW_TO_TAB in Navigation.tsx (mobile tabs), GROUPS in Sidebar.tsx (desktop
// rail) and BACK_PARENT in routes.ts (the back button) — and they disagreed.
// Flashcards sat under Lernen on a phone and Heute on a laptop. The Dictionary
// was missing from the rail entirely, and opening it highlighted "Lernpfad", a
// screen that does not contain it. A learner who used both devices was being
// taught two different mental models of the same app.
//
// Everything now derives from VIEWS. `Record<AppView, ViewMeta>` is the
// enforcement: adding a member to the AppView union in src/types.ts is a
// compile error until it declares a section, a label and a parent. That is what
// stops a fourth taxonomy from being born.
//
// Naming rule: the rail label and the screen's own <h1> are the SAME German
// word, and `subtitleKey` carries the explanation in the reader's language. One
// name per concept, and the German word itself becomes part of the lesson.

import type { AppView } from '../../types';

export type DFSection = 'heute' | 'lernen' | 'sprechen' | 'du';

export interface ViewMeta {
  /** Owns the view. Mobile tabs and the desktop rail both read this field. */
  section: DFSection;
  /** Canonical URL. */
  path: string;
  /** Older URLs that still resolve here, so existing links never break. */
  altPaths?: string[];
  /** Where "back" goes when the in-app history stack is empty. */
  parent?: AppView;
  /** German label — used for both the rail entry and the screen heading. */
  navLabelKey: string;
  /** One line in the reader's UI language, shown under the heading. */
  subtitleKey: string;
  /** Whether it appears in the desktop rail. */
  rail: boolean;
  railOrder: number;
  /** Renders correctly from a cold load (deep link / refresh). */
  restorable: boolean;
  /** Where a non-restorable view lands instead on a cold load. */
  coldFallback?: AppView;
  /**
   * App.tsx draws the back affordance for this view. Only for screens whose
   * own component has none — setting it on a screen that already draws one
   * would give the user two back buttons.
   */
  chromeBack: boolean;
}

/** Tapping a tab, or a rail section heading, lands here. */
export const SECTION_ROOT: Record<DFSection, AppView> = {
  heute: 'dashboard',
  lernen: 'learn',
  sprechen: 'sprechen',
  du: 'profile',
};

export const SECTION_ORDER: readonly DFSection[] = ['heute', 'lernen', 'sprechen', 'du'] as const;

export const SECTION_LABEL_KEY: Record<DFSection, string> = {
  heute: 'nav.section.heute',
  lernen: 'nav.section.lernen',
  sprechen: 'nav.section.sprechen',
  du: 'nav.section.du',
};

export const VIEWS: Record<AppView, ViewMeta> = {
  // ── Heute — where you are, and what to do today ────────────────────────────
  dashboard: {
    section: 'heute',
    path: '/',
    navLabelKey: 'nav.view.dashboard',
    subtitleKey: 'nav.sub.dashboard',
    rail: true,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
  story: {
    section: 'heute',
    path: '/story',
    parent: 'dashboard',
    navLabelKey: 'nav.view.story',
    subtitleKey: 'nav.sub.story',
    rail: true,
    railOrder: 1,
    restorable: false,
    coldFallback: 'dashboard',
    // AIStoryGenerator renders no back control of its own; entered mid-deck
    // from SRSStudy, the user could not get back to their deck.
    chromeBack: true,
  },
  'daily-tips': {
    section: 'heute',
    path: '/tips',
    parent: 'dashboard',
    navLabelKey: 'nav.view.daily-tips',
    subtitleKey: 'nav.sub.daily-tips',
    rail: true,
    railOrder: 2,
    restorable: true,
    chromeBack: false,
  },
  games: {
    section: 'heute',
    path: '/games',
    parent: 'dashboard',
    navLabelKey: 'nav.view.games',
    subtitleKey: 'nav.sub.games',
    rail: true,
    railOrder: 3,
    restorable: true,
    chromeBack: false,
  },

  // ── Lernen — the course, the reference, and the practice tools ─────────────
  learn: {
    // The Lernen index. It exists as the tab root on a phone; on desktop every
    // destination it links to is already in the rail, so listing it there too
    // would be the duplication this restructure is removing.
    section: 'lernen',
    path: '/learn',
    parent: 'dashboard',
    navLabelKey: 'nav.view.learn',
    subtitleKey: 'nav.sub.learn',
    rail: false,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
  'learn-path': {
    section: 'lernen',
    path: '/learn/path',
    parent: 'learn',
    navLabelKey: 'nav.view.learn-path',
    subtitleKey: 'nav.sub.learn-path',
    rail: true,
    railOrder: 1,
    restorable: true,
    chromeBack: false,
  },
  srs: {
    section: 'lernen',
    path: '/review',
    parent: 'learn',
    navLabelKey: 'nav.view.srs',
    subtitleKey: 'nav.sub.srs',
    rail: true,
    railOrder: 2,
    restorable: true,
    // SRSStudy's header is three icon buttons and no back control.
    chromeBack: true,
  },
  'grammar-browser': {
    section: 'lernen',
    path: '/grammar',
    parent: 'learn',
    navLabelKey: 'nav.view.grammar-browser',
    subtitleKey: 'nav.sub.grammar-browser',
    rail: true,
    railOrder: 3,
    restorable: true,
    chromeBack: false,
  },
  'grammar-topic': {
    // A lesson, not a place. Reached from the grammar list, never from nav.
    section: 'lernen',
    path: '/grammar/topic',
    parent: 'grammar-browser',
    navLabelKey: 'nav.view.grammar-topic',
    subtitleKey: 'nav.sub.grammar-topic',
    rail: false,
    railOrder: 0,
    restorable: false,
    coldFallback: 'grammar-browser',
    chromeBack: false,
  },
  'grammar-quiz': {
    // A runner, not a place.
    section: 'lernen',
    path: '/grammar/quiz',
    parent: 'grammar-browser',
    navLabelKey: 'nav.view.grammar-quiz',
    subtitleKey: 'nav.sub.grammar-quiz',
    rail: false,
    railOrder: 0,
    restorable: false,
    coldFallback: 'grammar-browser',
    chromeBack: false,
  },
  quizzes: {
    section: 'lernen',
    path: '/quizzes',
    parent: 'learn',
    navLabelKey: 'nav.view.quizzes',
    subtitleKey: 'nav.sub.quizzes',
    rail: true,
    railOrder: 4,
    restorable: true,
    chromeBack: false,
  },
  dictionary: {
    section: 'lernen',
    path: '/dictionary',
    parent: 'learn',
    navLabelKey: 'nav.view.dictionary',
    subtitleKey: 'nav.sub.dictionary',
    // Was absent from the rail entirely, while ACTIVE_ALIAS made it highlight
    // "Lernpfad" — a screen that does not contain it.
    rail: true,
    railOrder: 5,
    restorable: true,
    chromeBack: true,
  },
  starred: {
    section: 'lernen',
    path: '/vocabulary',
    parent: 'learn',
    navLabelKey: 'nav.view.starred',
    subtitleKey: 'nav.sub.starred',
    rail: true,
    railOrder: 6,
    restorable: true,
    chromeBack: false,
  },
  phrasebook: {
    section: 'lernen',
    path: '/phrasebook',
    parent: 'learn',
    navLabelKey: 'nav.view.phrasebook',
    subtitleKey: 'nav.sub.phrasebook',
    rail: true,
    railOrder: 7,
    restorable: true,
    chromeBack: false,
  },
  training: {
    section: 'lernen',
    path: '/training',
    parent: 'learn',
    navLabelKey: 'nav.view.training',
    subtitleKey: 'nav.sub.training',
    rail: true,
    railOrder: 8,
    restorable: true,
    chromeBack: false,
  },
  'exam-plan': {
    section: 'lernen',
    path: '/exam-plan',
    parent: 'learn',
    navLabelKey: 'nav.view.exam-plan',
    subtitleKey: 'nav.sub.exam-plan',
    rail: true,
    railOrder: 9,
    restorable: true,
    chromeBack: false,
  },
  tutor: {
    // The LangChain agent. Under Lernen rather than Sprechen: it explains and tests,
    // in writing, while Sprechen is where you practise talking to somebody.
    section: 'lernen',
    path: '/tutor',
    parent: 'learn',
    navLabelKey: 'nav.view.tutor',
    subtitleKey: 'nav.sub.tutor',
    rail: true,
    railOrder: 10,
    restorable: true,
    chromeBack: true,
  },
  search: {
    // The finder over the whole app. It is the field in the top bar, not a
    // rail destination — listing it would make it compete with the Dictionary.
    section: 'lernen',
    path: '/search',
    parent: 'learn',
    navLabelKey: 'nav.view.search',
    subtitleKey: 'nav.sub.search',
    rail: false,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },

  // ── Sprechen — saying it out loud ──────────────────────────────────────────
  sprechen: {
    section: 'sprechen',
    path: '/speak',
    parent: 'dashboard',
    navLabelKey: 'nav.view.sprechen',
    subtitleKey: 'nav.sub.sprechen',
    rail: true,
    railOrder: 0,
    restorable: true,
    // SprechenPage opens on character-select with no route back out.
    chromeBack: true,
  },
  quiz: {
    // Pronunciation practice. The id is a misnomer kept for URL and data
    // compatibility; '/quiz' still resolves here via altPaths.
    section: 'sprechen',
    path: '/pronunciation',
    altPaths: ['/quiz'],
    parent: 'sprechen',
    navLabelKey: 'nav.view.quiz',
    subtitleKey: 'nav.sub.quiz',
    rail: true,
    railOrder: 1,
    restorable: false,
    coldFallback: 'sprechen',
    chromeBack: false,
  },

  // ── Du — account, progress, money ──────────────────────────────────────────
  profile: {
    section: 'du',
    path: '/profile',
    parent: 'dashboard',
    navLabelKey: 'nav.view.profile',
    subtitleKey: 'nav.sub.profile',
    rail: true,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
  credits: {
    section: 'du',
    path: '/credits',
    parent: 'profile',
    navLabelKey: 'nav.view.credits',
    subtitleKey: 'nav.sub.credits',
    rail: true,
    railOrder: 1,
    restorable: true,
    chromeBack: false,
  },
  billing: {
    // Same screen as `credits`; kept so old /billing links and invoice emails
    // still land somewhere sensible.
    section: 'du',
    path: '/billing',
    parent: 'profile',
    navLabelKey: 'nav.view.credits',
    subtitleKey: 'nav.sub.credits',
    rail: false,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
  'qr-scanner': {
    section: 'du',
    path: '/scan',
    parent: 'profile',
    navLabelKey: 'nav.view.qr-scanner',
    subtitleKey: 'nav.sub.qr-scanner',
    rail: false,
    railOrder: 0,
    restorable: false,
    coldFallback: 'profile',
    chromeBack: false,
  },
  'payment-result': {
    section: 'du',
    path: '/payment',
    parent: 'profile',
    navLabelKey: 'nav.view.payment-result',
    subtitleKey: 'nav.sub.payment-result',
    rail: false,
    railOrder: 0,
    restorable: false,
    coldFallback: 'dashboard',
    chromeBack: false,
  },
  'privacy-policy': {
    section: 'du',
    path: '/privacy',
    parent: 'profile',
    navLabelKey: 'nav.view.privacy-policy',
    subtitleKey: 'nav.sub.privacy-policy',
    rail: false,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
  'terms-of-service': {
    section: 'du',
    path: '/terms',
    parent: 'profile',
    navLabelKey: 'nav.view.terms-of-service',
    subtitleKey: 'nav.sub.terms-of-service',
    rail: false,
    railOrder: 0,
    restorable: true,
    chromeBack: false,
  },
};

const ALL_VIEWS = Object.keys(VIEWS) as AppView[];

/** Rail entries for one section, in order. */
export function railViews(section: DFSection): AppView[] {
  return ALL_VIEWS.filter((v) => VIEWS[v].section === section && VIEWS[v].rail).sort(
    (a, b) => VIEWS[a].railOrder - VIEWS[b].railOrder,
  );
}

/**
 * The rail entry that should look selected for the current view.
 *
 * Walks up `parent` until it finds one that is in the rail, so reading a
 * grammar topic keeps "Grammatik" highlighted instead of clearing every
 * highlight in the sidebar. Replaces the hand-written ACTIVE_ALIAS map, which
 * had drifted — it pointed the Dictionary at "Lernpfad", a screen that does
 * not contain it.
 *
 * The walk stops at the section boundary. A parent chain eventually reaches
 * `dashboard`, so without that guard a Lernen screen with no rail ancestor
 * would light up "Übersicht" under Heute — telling the user they are in a
 * section they are not in. Returns null instead, and the caller marks the
 * section itself.
 */
export function railAncestor(view: AppView): AppView | null {
  const section = VIEWS[view].section;
  const seen = new Set<AppView>();
  let current: AppView | undefined = view;
  while (current && !seen.has(current) && VIEWS[current].section === section) {
    if (VIEWS[current].rail) return current;
    seen.add(current);
    current = VIEWS[current].parent;
  }
  return null;
}

export function sectionOf(view: AppView): DFSection {
  return VIEWS[view].section;
}
