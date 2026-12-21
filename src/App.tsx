import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import './lib/i18n'; // initialise i18next before anything renders
import { useTranslation } from 'react-i18next';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { VersionProvider } from './context/VersionContext';
import { VersionGate } from './components/update/VersionGate';
import { isForceUpdateBlocking } from './lib/version/forceUpdateState';
import { Navigation } from './components/Navigation';
import { NotificationBell } from './components/social/NotificationBell';
import { AIProviderProvider, useAIProvider } from './hooks/useAIProvider';
import { CreditBalance } from './components/billing/CreditBalance';
import { OutOfCreditsSheet } from './components/billing/OutOfCreditsSheet';
import { PendingChallengeModal } from './components/games/PendingChallengeModal';
import { GameToast } from './components/games/GameToast';
import { ChallengeResultModal, parseChallengeResultFromMeta } from './components/games/ChallengeResultModal';
import type { ChallengeResultData } from './components/games/ChallengeResultModal';
import { useGameChallenges } from './hooks/useGameChallenges';
import { useGameToast } from './hooks/useGameToast';
import type { GameToastData } from './hooks/useGameToast';
import { DailyTipBubble } from './components/tips/DailyTipBubble';
import { CreditsProvider } from './hooks/useCredits';
import { AIProviderSetup } from './components/AIProviderSetup';
import { ConsentGate } from './components/ConsentGate';
import { ProfileLoadError } from './components/ProfileLoadError';
import { CURRENT_TOS_VERSION } from './lib/tos';
import { XpToast } from './components/xp/XpToast';
import { StreakBadge } from './components/xp/StreakBadge';
import { useLearningSession } from './hooks/useLearningSession';
import { modalRegistry } from './lib/navigation/modalRegistry';
import { BACK_PARENT, pathForView, resolveViewFromPath } from './lib/navigation/routes';
import { challengeCodeFromPath, resolvePublicRoute } from './lib/navigation/publicRoutes';
import { VIEWS } from './lib/navigation/viewRegistry';
import { LandingPage } from './components/marketing/LandingPage';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { ScreenErrorBoundary } from './components/ScreenErrorBoundary';
import { AppView } from './types';
import { cn } from './lib/utils';
import { applyThemePreference, getStoredThemePreference } from './lib/preferences';
import { parseInviteTarget } from './lib/social/inviteService';
import { findUserByInviteTarget } from './lib/social/userSearchService';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { userApi } from './lib/api/index';
import { ArrowLeft, WifiOff } from 'lucide-react';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import { motion, AnimatePresence } from 'motion/react';
import { OpenInPWABanner } from './components/OpenInPWABanner';

// ─── Route-level code splitting ──────────────────────────────────────────────
// Each screen is fetched only when it is first opened, instead of every user
// downloading every screen (and its content) up front. Chrome that is always
// on screen — Navigation, VersionGate, the game modals — stays eager.
const Dashboard = lazy(() => import('./components/Dashboard').then((m) => ({ default: m.Dashboard })));
const SRSStudy = lazy(() => import('./components/SRSStudy').then((m) => ({ default: m.SRSStudy })));
const AIStoryGenerator = lazy(() => import('./components/AIStoryGenerator').then((m) => ({ default: m.AIStoryGenerator })));
const PronunciationPractice = lazy(() => import('./components/PronunciationPractice').then((m) => ({ default: m.PronunciationPractice })));
const DictionarySearch = lazy(() => import('./components/DictionarySearch').then((m) => ({ default: m.DictionarySearch })));
const SearchPage = lazy(() => import('./components/search/SearchPage').then((m) => ({ default: m.SearchPage })));
const ExamPlanPage = lazy(() => import('./components/plan/ExamPlanPage').then((m) => ({ default: m.ExamPlanPage })));
const Profile = lazy(() => import('./components/Profile').then((m) => ({ default: m.Profile })));
const QRScannerPage = lazy(() => import('./components/social/QRScannerPage').then((m) => ({ default: m.QRScannerPage })));
const LearningPath = lazy(() => import('./components/LearningPath').then((m) => ({ default: m.LearningPath })));
const LernenTab = lazy(() => import('./components/learn/LernenTab').then((m) => ({ default: m.LernenTab })));
const LearnPathPage = lazy(() => import('./components/learn/LearnPathPage').then((m) => ({ default: m.LearnPathPage })));
const TutorPage = lazy(() => import('./components/tutor/TutorPage').then((m) => ({ default: m.TutorPage })));
const SprechenPage = lazy(() => import('./components/sprechen/SprechenPage').then((m) => ({ default: m.SprechenPage })));
const GrammarTopicPage = lazy(() => import('./components/grammar/GrammarTopicPage').then((m) => ({ default: m.GrammarTopicPage })));
const GrammarQuizPage = lazy(() => import('./components/grammar/GrammarQuizPage').then((m) => ({ default: m.GrammarQuizPage })));
const QuizzesLibraryPage = lazy(() => import('./components/quizzes/QuizzesLibraryPage').then((m) => ({ default: m.QuizzesLibraryPage })));
const TrainingHub = lazy(() => import('./components/training/TrainingHub').then((m) => ({ default: m.TrainingHub })));
const StarredVocab = lazy(() => import('./components/StarredVocab').then((m) => ({ default: m.StarredVocab })));
const Phrasebook = lazy(() => import('./components/phrasebook/Phrasebook').then((m) => ({ default: m.Phrasebook })));
const TipHistoryPage = lazy(() => import('./components/tips/TipHistoryPage').then((m) => ({ default: m.TipHistoryPage })));
const GamesHub = lazy(() => import('./components/games/GamesHub').then((m) => ({ default: m.GamesHub })));
const CreditsPage = lazy(() => import('./components/billing/CreditsPage').then((m) => ({ default: m.CreditsPage })));
const PaymentResultPage = lazy(() => import('./components/billing/PaymentResultPage').then((m) => ({ default: m.PaymentResultPage })));
const PrivacyPolicyPage = lazy(() => import('./components/legal/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsOfServicePage = lazy(() => import('./components/legal/TermsOfServicePage').then((m) => ({ default: m.TermsOfServicePage })));
const ChallengeLandingPage = lazy(() => import('./components/games/ChallengeLandingPage').then((m) => ({ default: m.ChallengeLandingPage })));

/** Shown while a screen's chunk is being fetched. Deliberately minimal — the
 *  chunks are local assets on native, so this is usually a single frame. */
function ViewFallback() {
  return (
    <div className="flex min-h-[50dvh] items-center justify-center" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-df-line border-t-indigo-600 dark:border-t-indigo-400" />
    </div>
  );
}

/**
 * Everything a signed-out visitor can see: the marketing site, plus the legal
 * pages, which must stay reachable without an account.
 */
function PublicSite() {
  const route = resolvePublicRoute(window.location.pathname);
  const backToHome = () => { window.location.href = '/'; };

  // A shared challenge link. Playable with no account: the round comes from the
  // code, so nothing here needs a session.
  if (route === 'challenge') {
    const code = challengeCodeFromPath(window.location.pathname);
    if (code) {
      return (
        <Suspense fallback={<ViewFallback />}>
          <ChallengeLandingPage code={code} onSignIn={() => { window.location.href = '/'; }} />
        </Suspense>
      );
    }
  }

  if (route === 'privacy-policy') {
    return (
      <div className="min-h-dvh bg-df-bg px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<ViewFallback />}>
            <PrivacyPolicyPage onBack={backToHome} />
          </Suspense>
        </div>
      </div>
    );
  }

  if (route === 'terms-of-service') {
    return (
      <div className="min-h-dvh bg-df-bg px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<ViewFallback />}>
            <TermsOfServicePage onBack={backToHome} />
          </Suspense>
        </div>
      </div>
    );
  }

  return <LandingPage />;
}

// ── AuthenticatedApp ──────────────────────────────────────────────────────────
// Mounted ONLY after: session resolved, profile loaded, ToS accepted, onboarding done.
// All hooks that call protected APIs live here — they will never fire before auth is
// fully confirmed, eliminating the 403-from-ToS-middleware loop.
function AuthenticatedApp() {
  const { t } = useTranslation();
  const { user, profile } = useAuth();
  const { openSetup } = useAIProvider();
  const [view, setViewRaw] = useState<AppView>('dashboard');
  const historyRef = useRef<AppView[]>([]);
  const viewRef = useRef<AppView>('dashboard');

  // The address bar mirrors the current view, so deep links, refresh, and the
  // browser back/forward buttons all work against the in-app view stack.
  const pushUrl = useCallback((next: AppView) => {
    const path = pathForView(next);
    if (window.location.pathname !== path) {
      window.history.pushState({ view: next }, '', path);
    }
  }, []);
  const replaceUrl = useCallback((next: AppView) => {
    window.history.replaceState({ view: next }, '', pathForView(next));
  }, []);

  // ── Auth-requiring hooks — safe here since ToS is already accepted ──────────
  const ls = useLearningSession();
  const { isOffline } = useOfflineStatus();
  const { challenges, dismissChallenge } = useGameChallenges();
  const { toast: gameToast, dismissToast: dismissGameToast } = useGameToast();
  const [resultModal, setResultModal] = useState<ChallengeResultData | null>(null);
  const [paymentResult, setPaymentResult] = useState<'success' | 'cancelled' | null>(null);
  const [stripeSessionId, setStripeSessionId] = useState<string | null>(null);

  // Detect Stripe redirect query params (?payment=success / ?payment=cancelled)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const payment = params.get('payment');
    if (payment === 'success' || payment === 'cancelled') {
      setPaymentResult(payment);
      setStripeSessionId(params.get('session_id'));
      setViewRaw('payment-result');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Restore the view from the URL on a cold load (deep link / refresh) and
  // normalise the address bar to the canonical path for whatever we render.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('payment')) return; // payment effect owns this load
    const initial = resolveViewFromPath(window.location.pathname);
    window.history.replaceState({ view: initial }, '', pathForView(initial));
    if (initial !== 'dashboard') {
      viewRef.current = initial;
      setViewRaw(initial);
    }
  }, []);

  // Keep the browser back/forward buttons in sync with the view.
  useEffect(() => {
    const onPopState = () => {
      const next = resolveViewFromPath(window.location.pathname);
      if (window.location.pathname !== pathForView(next)) {
        window.history.replaceState({ view: next }, '', pathForView(next));
      }
      viewRef.current = next;
      setViewRaw(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleGameToastTap = useCallback((t: GameToastData) => {
    const data = parseChallengeResultFromMeta(t.meta, t.actorDisplayName ?? '', t.actorUid ?? '');
    if (data) setResultModal(data);
  }, []);

  // A challenge result used to throw a full-screen modal over whatever the
  // learner was doing, unprompted — the classic "the app did something and I
  // don't know why". The toast announces it; tapping the toast opens it.

  const handleGameResult = useCallback((meta: string | undefined, actorDisplayName: string, actorUid: string) => {
    const data = parseChallengeResultFromMeta(meta, actorDisplayName, actorUid);
    if (data) setResultModal(data);
  }, []);

  const setView = useCallback((nextView: AppView) => {
    const prev = viewRef.current;
    if (prev === nextView) return;
    historyRef.current = [...historyRef.current, prev].slice(-30);
    viewRef.current = nextView;
    ls.signalScreenSwitch();
    setViewRaw(nextView);
    pushUrl(nextView);
  // ls is a stable singleton — no need to include in deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pushUrl]);

  const goBack = useCallback((): boolean => {
    if (historyRef.current.length > 0) {
      const prev = historyRef.current[historyRef.current.length - 1];
      historyRef.current = historyRef.current.slice(0, -1);
      viewRef.current = prev;
      setViewRaw(prev);
      replaceUrl(prev);
      return true;
    }
    // Empty stack (cold load / deep link / refresh / drained history): fall back
    // to the view's logical parent so the back button always does something.
    const parent = BACK_PARENT[viewRef.current];
    if (parent && parent !== viewRef.current) {
      viewRef.current = parent;
      setViewRaw(parent);
      replaceUrl(parent);
      return true;
    }
    return false;
  }, [replaceUrl]);

  const replaceView = useCallback((nextView: AppView) => {
    viewRef.current = nextView;
    setViewRaw(nextView);
    replaceUrl(nextView);
  }, [replaceUrl]);

  const openSocialProfile = useCallback((uid: string) => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('sprako:social:profileUid', uid);
      window.dispatchEvent(new CustomEvent('sprako:open-social-profile', { detail: uid }));
    }
    setView('profile');
  }, [setView]);

  useEffect(() => {
    const target = parseInviteTarget(window.location.href);
    if (!target) return;
    let cancelled = false;
    findUserByInviteTarget(target)
      .then((foundUser) => {
        if (!cancelled && foundUser) {
          openSocialProfile(foundUser.uid);
          window.history.replaceState({}, '', window.location.origin);
        }
      })
      .catch((error) => { console.error('Invite link lookup failed:', error); });
    return () => { cancelled = true; };
  }, [openSocialProfile]);

  // Escape closes the topmost modal. Suppressed while a force update is
  // blocking, so the user cannot dismiss their way past that screen.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || isForceUpdateBlocking) return;
      modalRegistry.tryCloseTop();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // The parent to offer as "back", for the handful of screens that draw none.
  const chromeBackParent = VIEWS[view].chromeBack ? VIEWS[view].parent ?? null : null;

  const renderView = () => {
    switch (view) {
      case 'dashboard':   return <Dashboard setView={setView} />;
      case 'srs':         return <SRSStudy setView={setView} />;
      case 'profile':     return <Profile setView={setView} />;
      case 'qr-scanner':  return <QRScannerPage onBack={() => goBack()} onOpenProfile={openSocialProfile} />;
      case 'dictionary':  return <DictionarySearch setView={setView} />;
      case 'search':      return <SearchPage setView={setView} onBack={() => goBack()} />;
      case 'exam-plan':   return <ExamPlanPage setView={setView} onBack={() => goBack()} />;
      case 'phrasebook':  return <Phrasebook setView={setView} onBack={() => { goBack(); }} />;
      case 'starred':     return <StarredVocab setView={setView} onBack={() => goBack()} />;
      case 'story':       return <AIStoryGenerator />;
      case 'sprechen':    return <SprechenPage />;
      case 'tutor':       return <TutorPage setView={setView} />;
      case 'learn':       return <LernenTab setView={setView} />;
      case 'learn-path':  return <LearnPathPage setView={setView} onShowGrammarBrowser={() => setView('grammar-browser')} />;
      case 'grammar-browser': return <LearningPath setView={setView} onBack={() => goBack()} />;
      case 'grammar-topic':   return <GrammarTopicPage setView={setView} onBack={() => goBack()} />;
      case 'grammar-quiz':    return <GrammarQuizPage setView={setView} onBack={() => goBack()} />;
      case 'quizzes':         return <QuizzesLibraryPage onBack={() => goBack()} setView={setView} />;
      case 'training':        return <TrainingHub setView={setView} onBack={() => goBack()} />;
      case 'daily-tips':  return <TipHistoryPage onBack={() => goBack()} />;
      case 'games':       return <GamesHub setView={setView} onBack={() => goBack()} />;
      // /billing is a routable, restorable URL with no screen of its own — it
      // fell through to the dashboard, so an old bookmark or a link in an
      // invoice email landed somewhere unrelated. Plans and credits live on
      // the same screen, so it points there.
      case 'billing':
      case 'credits':     return <CreditsPage onBack={() => goBack()} />;
      case 'payment-result':
        return (
          <PaymentResultPage
            result={paymentResult ?? 'cancelled'}
            sessionId={stripeSessionId}
            onViewCredits={() => setView('credits')}
            onTryAgain={() => setView('credits')}
          />
        );
      case 'quiz':
        return (
          <div className="max-w-lg mx-auto space-y-4 pt-2 px-1">
            <header className="text-center space-y-1.5">
              <h1 className="text-3xl font-black text-df-tx tracking-tight">{t('pronunciation.title')}</h1>
              <p className="text-df-tx4 font-medium text-sm">{t('nav.sub.quiz')}</p>
            </header>
            <PronunciationPractice />
            <div className="flex justify-center pb-2">
              <button onClick={() => goBack()} className="flex items-center space-x-2 text-df-tx4 font-black uppercase tracking-widest text-[10px] hover:text-df-coral dark:hover:text-df-coral transition-colors">
                <ArrowLeft size={14} /><span>{t('common.back')}</span>
              </button>
            </div>
          </div>
        );
      case 'privacy-policy':    return <PrivacyPolicyPage onBack={() => goBack()} />;
      case 'terms-of-service':  return <TermsOfServicePage onBack={() => goBack()} />;
      default: return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="bg-df-s2 bg-df-bg min-h-dvh overflow-x-hidden relative text-df-tx font-sans transition-colors duration-300">
      <AnimatePresence>
        {isOffline && (
          <motion.div
            key="offline-banner"
            initial={{ y: -48, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -48, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-[210] flex items-center justify-center gap-2 bg-[#FFB23E] px-4 py-2 text-[11px] font-black uppercase tracking-widest text-df-tx"
            style={{ paddingTop: 'calc(env(safe-area-inset-top) + 0.5rem)' }}
            aria-live="polite"
          >
            <WifiOff size={12} />
            No internet — some features are unavailable
          </motion.div>
        )}
      </AnimatePresence>
      {/* First tab stop on every screen: jump past the chrome to the content.
          Hidden until focused — see .skip-link in index.css. */}
      <a href="#main-content" className="skip-link">
        {t('a11y.skipToContent')}
      </a>

      {/* ≥lg: a persistent rail. Below that it renders nothing and the bottom
          tab bar takes over — the two are never both on screen. */}
      <Sidebar currentView={view} setView={setView} />

      <div className="lg:pl-60 xl:pl-64">
        <TopBar
          setView={setView}
          actions={
            <>
              {/* New accounts start with 50 free credits and the product never
                  said so — the first mention was an error message. */}
              <CreditBalance onClick={() => setView('credits')} />
              <NotificationBell
                onOpenProfile={openSocialProfile}
                onOpenGames={() => setView('games')}
                onGameResult={handleGameResult}
              />
            </>
          }
        />

        <main
          id="main-content"
          tabIndex={-1}
          className={cn(
            'mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6 xl:max-w-5xl',
            // Clears the fixed tab bar on mobile; on lg there is no tab bar,
            // so the padding drops back to ordinary page bottom spacing.
            'pb-[calc(4.5rem+env(safe-area-inset-bottom)+1.5rem)] lg:pb-16',
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              {/* Four screens render no back control of their own — a learner
                  who opened Wiederholen or the Dictionary had no route out
                  except the tab bar. The registry marks exactly those, so the
                  chrome can supply one without touching the components (and
                  without giving the other twenty-two a second back button). */}
              {chromeBackParent && (
                <button
                  onClick={() => goBack()}
                  className="mb-4 -ml-1 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-df-tx4 transition-colors hover:text-df-tx"
                >
                  <ArrowLeft size={15} />
                  {t(VIEWS[chromeBackParent].navLabelKey)}
                </button>
              )}
              {/* Scoped to the screen, not the app: a crash here leaves the
                  sidebar and tab bar alive so the user can navigate out. */}
              <ScreenErrorBoundary resetKey={view} onGoHome={() => replaceView('dashboard')}>
                <Suspense fallback={<ViewFallback />}>
                  {renderView()}
                </Suspense>
              </ScreenErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Navigation currentView={view} setView={setView} />
      {/* On the tutor it would sit on top of the send button. */}
      {view !== 'tutor' && <DailyTipBubble setView={setView} />}
      <AIProviderSetup />
      {/* Every AI call funnels through billingService, so one listener here
          covers all eight call sites that used to show a generic error. */}
      <OutOfCreditsSheet
        onBuyCredits={() => setView('credits')}
        onAddKey={() => openSetup('manual')}
      />
      <XpToast award={ls.latestAward} />
      <GameToast toast={gameToast} onDismiss={dismissGameToast} onTap={handleGameToastTap} />
      <StreakBadge streak={profile?.streak ?? 0} />
      <AnimatePresence>
        {/* Suppressed while a result is up: both are z-dialog, so without this
            they stack and the learner answers a challenge they cannot read. */}
        {challenges.length > 0 && view !== 'games' && !resultModal && (
          <PendingChallengeModal challenges={challenges} onAccept={() => setView('games')} onDismiss={dismissChallenge} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {resultModal && (
          <ChallengeResultModal
            result={resultModal}
            onClose={() => setResultModal(null)}
            currentUser={user && profile ? { uid: user.uid, displayName: profile.displayName, photoURL: profile.photoURL ?? '' } : undefined}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ── MainLayout — auth gate only ───────────────────────────────────────────────
// Keeps NO hooks that call protected APIs. Renders the correct pre-auth screen
// or delegates to AuthenticatedApp once every gate is passed.
function MainLayout() {
  const { user, loading, profile, profileError, acceptTos, refreshProfile, signOut } = useAuth();
  const [isOnboarding, setIsOnboarding] = useState(false);

  // Theme initialisation — safe here, no API calls
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => applyThemePreference(getStoredThemePreference(), mediaQuery);
    applyTheme();
    const listener = () => { if (getStoredThemePreference() === 'system') applyTheme(); };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    setIsOnboarding(Boolean(profile && !profile.onboardingCompleted));
  }, [profile?.id, profile?.onboardingCompleted]);

  const completeOnboarding = useCallback(async () => {
    if (profile) {
      localStorage.setItem(`sprako:onboarding:${profile.id}`, 'done');
      await userApi.updateMe({ onboardingCompleted: true } as Parameters<typeof userApi.updateMe>[0]).catch((err) => {
        console.warn('onboarding DB write failed:', err);
      });
    }
    setIsOnboarding(false);
  }, [profile]);

  // A shared challenge link is playable by anyone, signed in or not, so it is
  // answered before the auth gates rather than after them. Without this a
  // signed-in learner following a friend's link would land on their own
  // dashboard instead of the challenge.
  const challengeCode = challengeCodeFromPath(window.location.pathname);
  if (challengeCode) {
    return (
      <Suspense fallback={<ViewFallback />}>
        <ChallengeLandingPage code={challengeCode} onSignIn={() => { window.location.href = '/'; }} />
      </Suspense>
    );
  }

  // ── Gate 1: session + profile loading ────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-dvh bg-df-bg flex flex-col items-center justify-center transition-colors duration-300">
        <div className="w-12 h-12 border-4 border-blue-100 border-df-line border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  // ── Gate 2: must be signed in ─────────────────────────────────────────────
  if (!user) return <PublicSite />;

  // ── Gate 2b: the profile could not be loaded ──────────────────────────────
  // Distinct from "no profile yet", which is normal for a new account. Without
  // this branch a single failed /api/user/me left the user on the consent gate
  // for good: no profile means no ToS version, and accepting needs the same API
  // that just failed. Offer the two ways out instead.
  if (profileError && !profile) {
    return <ProfileLoadError message={profileError} onRetry={refreshProfile} onSignOut={signOut} />;
  }

  // ── Gate 3: must accept current ToS ──────────────────────────────────────
  // profile is guaranteed non-null here because loading includes profileLoading
  if (!profile || profile.tosVersion !== CURRENT_TOS_VERSION) {
    return <ConsentGate onAccept={acceptTos} />;
  }

  // ── Gate 4: onboarding ────────────────────────────────────────────────────
  if (isOnboarding) {
    return <OnboardingFlow onComplete={() => void completeOnboarding()} />;
  }

  // All gates passed — mount the authenticated shell (and its API-calling hooks)
  return <AuthenticatedApp />;
}

export default function App() {
  return (
    <VersionProvider>
      <AuthProvider>
        <CreditsProvider>
          <AIProviderProvider>
            <MainLayout />
          </AIProviderProvider>
        </CreditsProvider>
      </AuthProvider>
      <OpenInPWABanner />
      {/* VersionGate renders above all app content — force-update is z-9999 */}
      <VersionGate />
    </VersionProvider>
  );
}
