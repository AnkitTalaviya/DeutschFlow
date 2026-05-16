import { useState, useEffect, useCallback, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { VersionProvider } from './context/VersionContext';
import { VersionGate } from './components/update/VersionGate';
import { isForceUpdateBlocking } from './lib/version/forceUpdateState';
import { Navigation } from './components/Navigation';
import { NotificationBell } from './components/social/NotificationBell';
import { Dashboard } from './components/Dashboard';
import { SRSStudy } from './components/SRSStudy';
import { AIStoryGenerator } from './components/AIStoryGenerator';
import { PronunciationPractice } from './components/PronunciationPractice';
import { DictionarySearch } from './components/DictionarySearch';
import { Profile } from './components/Profile';
import { QRScannerPage } from './components/social/QRScannerPage';
import { LearningPath } from './components/LearningPath';
import { LearnPathPage } from './components/learn/LearnPathPage';
import { GrammarTopicPage } from './components/grammar/GrammarTopicPage';
import { GrammarQuizPage } from './components/grammar/GrammarQuizPage';
import { StarredVocab } from './components/StarredVocab';
import { Phrasebook } from './components/phrasebook/Phrasebook';
import { AIProviderProvider } from './hooks/useAIProvider';
import { TipHistoryPage } from './components/tips/TipHistoryPage';
import { DailyTipBubble } from './components/tips/DailyTipBubble';
// import { BillingProvider } from './hooks/useBilling';
// import { PricingPage } from './components/billing/PricingPage';
import { AIProviderSetup } from './components/AIProviderSetup';
import { modalRegistry } from './lib/navigation/modalRegistry';
import { COLLECTIONS, DATABASE_ID, databases } from './lib/appwrite';
import { AppView } from './types';
import { cn } from './lib/utils';
import { applyThemePreference, getStoredThemePreference } from './lib/preferences';
import { parseInviteTarget } from './lib/social/inviteService';
import { findUserByInviteTarget } from './lib/social/userSearchService';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { SplashScreen } from './components/SplashScreen';
import { LogIn, ArrowLeft } from 'lucide-react';
import logo from './assets/icon-mark.svg?url';
import { motion, AnimatePresence } from 'motion/react';
import { InstallAppButton } from './components/InstallAppButton';
import { OpenInPWABanner } from './components/OpenInPWABanner';

function SystemStatusBarBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] bg-[#0E2547]"
      style={{ height: 'env(safe-area-inset-top)' }}
    />
  );
}

function Landing() {
  const { signInWithGoogle, authError, clearAuthError } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setLoading(true);
    setError(null);
    clearAuthError();
    try {
      await signInWithGoogle();
    } catch (e: any) {
      setLoading(false);
      setError(e.message || 'Sign-in failed. Please try again.');
    }
  };

  return (
    <div className="min-h-dvh bg-[#FAF6EC] dark:bg-[#0E2547] flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-300">
      {/* Decorative gate ornament */}
      <svg
        className="pointer-events-none absolute top-0 right-0 opacity-[0.06]"
        width="280"
        height="280"
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden
      >
        <circle cx="240" cy="40" r="140" stroke="#C9A24E" strokeWidth="1.5" />
        <circle cx="240" cy="40" r="100" stroke="#C9A24E" strokeWidth="1" />
        <circle cx="240" cy="40" r="60" stroke="#C9A24E" strokeWidth="0.5" />
      </svg>

      {/* Gold horizontal rule top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A24E] opacity-60" />

      <div className="w-full max-w-sm px-6 py-12 space-y-10 text-center relative z-10">
        {/* Brandmark */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center gap-5"
        >
          <svg width="48" height="48" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" className="text-[#0E2547] dark:text-[#FAF6EC]"/>
            <path d="M11 10h10c5 0 9 4.4 9 10s-4 10-9 10H11V10Zm5 4v12h4.5c2.7 0 4.7-2.6 4.7-6S23.2 14 20.5 14H16Z" fill="#C9A24E"/>
            <rect x="10" y="9" width="3" height="1.5" fill="#C9A24E"/>
            <rect x="10" y="29.5" width="3" height="1.5" fill="#C9A24E"/>
          </svg>

          <div className="space-y-2">
            <h1 className="font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]" style={{ fontSize: '44px', lineHeight: 1 }}>
              Deutsch<em style={{ fontStyle: 'italic', color: '#C9A24E' }}>Flow</em>
            </h1>
            <p className="df-eyebrow">KI-gestütztes Deutschlernen</p>
          </div>
        </motion.div>

        {/* Gold double rule */}
        <div className="df-gold-rule" />

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <p className="font-serif text-[#0E2547] dark:text-[#FAF6EC] font-semibold" style={{ fontSize: '22px', lineHeight: 1.3 }}>
            Fortgeschrittenes Deutschlernen,{' '}
            <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>vereinfacht.</em>
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <button
            onClick={handleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 rounded-full bg-[#0E2547] dark:bg-[#FAF6EC] py-4 font-bold text-[11px] uppercase tracking-[0.2em] text-white dark:text-[#0E2547] transition-all active:scale-[0.97] disabled:opacity-50 hover:bg-[#16315A] dark:hover:bg-[#F2E9D2]"
          >
            <LogIn size={18} />
            <span>{loading ? 'Wird geladen...' : 'Jetzt starten'}</span>
          </button>
          {(error || authError) && <p className="text-[#B3232A] text-sm font-medium text-center">{error || authError}</p>}
          <InstallAppButton variant="landing" />
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            Mit Google anmelden · Fortschritt synchronisieren
          </p>
        </motion.div>

        {/* Decorative CEFR levels */}
        <div className="flex justify-center gap-8 opacity-20 pointer-events-none select-none">
          <span className="font-serif text-xl italic text-[#0E2547] dark:text-[#FAF6EC]">A1</span>
          <span className="font-serif text-xl italic text-[#C9A24E]">B2</span>
          <span className="font-serif text-xl italic text-[#0E2547] dark:text-[#FAF6EC]">C1</span>
        </div>
      </div>

      {/* Gold bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A24E] opacity-40" />
    </div>
  );
}

function MainLayout() {
  const [view, setViewRaw] = useState<AppView>('dashboard');
  const { user, loading, profile } = useAuth();
  const [isOnboarding, setIsOnboarding] = useState(false);
  // Navigation history stack used by web and Android back navigation.
  const historyRef = useRef<AppView[]>([]);
  // Ref keeps back-button handler in sync with latest view without re-registering the listener
  const viewRef = useRef<AppView>('dashboard');

  // Wrap setView to maintain an in-app navigation history stack.
  const setView = useCallback((nextView: AppView) => {
    setViewRaw(prev => {
      if (prev === nextView) {
        return prev;
      }

      historyRef.current = [...historyRef.current, prev].slice(-30);
      viewRef.current = nextView;
      return nextView;
    });
  }, []);

  // Pop the history stack and return to the previous view. Returns false if already at root.
  const goBack = useCallback((): boolean => {
    if (historyRef.current.length > 0) {
      const prev = historyRef.current[historyRef.current.length - 1];
      historyRef.current = historyRef.current.slice(0, -1);
      viewRef.current = prev;
      setViewRaw(prev);
      return true;
    }
    return false;
  }, []);

  const replaceView = useCallback((nextView: AppView) => {
    viewRef.current = nextView;
    setViewRaw(nextView);
  }, []);

  const openSocialProfile = useCallback((uid: string) => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('deutschflow:social:profileUid', uid);
      window.dispatchEvent(new CustomEvent('deutschflow:open-social-profile', { detail: uid }));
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
      .catch((error) => {
        console.error('Invite link lookup failed:', error);
      });

    return () => {
      cancelled = true;
    };
  }, [openSocialProfile]);

  // Android back button priority: close modal, navigate back, go to dashboard, exit app.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let handle: { remove: () => void } | null = null;

    CapacitorApp.addListener('backButton', () => {
      // ForceUpdateScreen registers its own listener that also fires;
      // this guard prevents exitApp() from firing while force-update is shown.
      if (isForceUpdateBlocking) return;
      if (modalRegistry.tryCloseTop()) return;
      if (goBack()) return;
      if (viewRef.current !== 'dashboard') {
        replaceView('dashboard');
        return;
      }
      CapacitorApp.exitApp();
    }).then(h => {
      handle = h;
    });

    return () => {
      handle?.remove();
    };
  }, [goBack, replaceView]);

  // Show setup until the full first-time flow is completed.
  useEffect(() => {
    setIsOnboarding(Boolean(profile && !profile.onboardingCompleted));
  }, [profile?.id, profile?.onboardingCompleted]);

  const completeOnboarding = useCallback(async () => {
    if (profile) {
      try {
        await databases.updateDocument({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.users,
          documentId: profile.id,
          data: {
            onboardingCompleted: true,
            updatedAt: new Date().toISOString(),
          },
        });
      } catch (error) {
        console.error('Could not mark onboarding complete:', error);
      }
    }

    setIsOnboarding(false);
  }, [profile]);

  // Theme initialisation + system preference listener
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      applyThemePreference(getStoredThemePreference(), mediaQuery);
    };

    applyTheme();

    const listener = () => {
      if (getStoredThemePreference() === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  if (loading) {
    return (
      <div className="min-h-dvh bg-white dark:bg-slate-950 flex flex-col items-center justify-center transition-colors duration-300">
        <div className="w-12 h-12 border-4 border-blue-100 dark:border-slate-800 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return <Landing />;

  if (isOnboarding) {
    return <OnboardingFlow onComplete={() => void completeOnboarding()} />;
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard setView={setView} />;
      case 'srs':
        return <SRSStudy setView={setView} />;
      case 'profile':
        return <Profile setView={setView} />;
      case 'qr-scanner':
        return <QRScannerPage onBack={() => goBack()} onOpenProfile={openSocialProfile} />;
      case 'dictionary':
        return <DictionarySearch setView={setView} />;
      case 'phrasebook':
        return <Phrasebook setView={setView} onBack={() => { goBack(); }} />;
      case 'starred':
        return <StarredVocab setView={setView} />;
      case 'story':
        return <AIStoryGenerator />;
      case 'quiz':
        return (
          <div className="max-w-lg mx-auto space-y-4 pt-2 px-1">
            <header className="text-center space-y-1.5">
              <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter italic">
                Speak Native
              </h1>
              <p className="text-slate-400 dark:text-slate-500 font-medium text-sm">
                Perfect your German accent with AI analysis.
              </p>
            </header>
            <PronunciationPractice />
            <div className="flex justify-center pb-2">
              <button
                onClick={() => setView('dashboard')}
                className="flex items-center space-x-2 text-slate-400 dark:text-slate-600 font-black uppercase tracking-widest text-[10px] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>EXIT SESSION</span>
              </button>
            </div>
          </div>
        );
      case 'learn':
        return (
          <LearnPathPage
            setView={setView}
            onShowGrammarBrowser={() => setView('grammar-browser')}
          />
        );
      case 'grammar-browser':
        return <LearningPath setView={setView} />;
      case 'grammar-topic':
        return <GrammarTopicPage setView={setView} onBack={() => goBack()} />;
      case 'grammar-quiz':
        return <GrammarQuizPage setView={setView} onBack={() => goBack()} />;
      case 'daily-tips':
        return <TipHistoryPage onBack={() => goBack()} />;
      // case 'billing':
      //   return <PricingPage onBack={() => goBack()} />;
      default:
        return <Dashboard setView={setView} />;
    }
  };

  const showNav = true;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-dvh overflow-x-hidden relative text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <main
        className={cn(
          'max-w-4xl mx-auto px-4 pt-[calc(env(safe-area-inset-top)+1rem)] sm:px-6',
          // Bottom padding must clear the nav bar (4rem h-16) + safe area + extra breathing room
          showNav ? 'pb-[calc(4rem+env(safe-area-inset-bottom)+1.5rem)]' : 'pb-0',
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {view === 'profile' && <NotificationBell onOpenProfile={openSocialProfile} />}
      {showNav && <Navigation currentView={view} setView={setView} />}
      {!isOnboarding && <DailyTipBubble setView={setView} />}
      {!isOnboarding && <AIProviderSetup />}
    </div>
  );
}

function useSplash() {
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('df:splashed'); } catch { return false; }
  });
  const complete = useCallback(() => {
    try { sessionStorage.setItem('df:splashed', '1'); } catch { /* noop */ }
    setShow(false);
  }, []);
  return { show, complete };
}

export default function App() {
  const { show: showSplash, complete: onSplashComplete } = useSplash();

  return (
    <VersionProvider>
      <SystemStatusBarBackdrop />
      <AuthProvider>
        <AIProviderProvider>
          <MainLayout />
        </AIProviderProvider>
      </AuthProvider>
      <OpenInPWABanner />
      {/* VersionGate renders above all app content — force-update is z-9999 */}
      <VersionGate />
      {showSplash && <SplashScreen onComplete={onSplashComplete} />}
    </VersionProvider>
  );
}
