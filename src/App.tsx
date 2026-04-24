import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { signInWithGoogle } from './lib/firebase';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { SRSStudy } from './components/SRSStudy';
import { AIStoryGenerator } from './components/AIStoryGenerator';
import { Social } from './components/Social';
import { PronunciationPractice } from './components/PronunciationPractice';
import { DictionarySearch } from './components/DictionarySearch';
import { Profile } from './components/Profile';
import { LearningPath } from './components/LearningPath';
import { StarredVocab } from './components/StarredVocab';
import { AIProviderProvider } from './hooks/useAIProvider';
import { AIProviderSetup } from './components/AIProviderSetup';
import { AppView } from './types';
import { cn } from './lib/utils';
import { LogIn, Rocket, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function Landing() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (e: any) {
      setLoading(false);
      if (e.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled. Please try again.');
      } else if (e.code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized. Check Firebase Console → Authentication → Authorized domains.');
      } else {
        setError(e.message || 'Sign-in failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center p-6 sm:p-8 space-y-12 text-center w-full max-w-lg mx-auto overflow-hidden transition-colors duration-300">
      <div className="space-y-6">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 sm:w-24 sm:h-24 bg-indigo-600 rounded-[2rem] mx-auto flex items-center justify-center shadow-2xl shadow-indigo-500/20"
        >
          <Rocket size={40} className="text-white sm:size-48" strokeWidth={2.5} />
        </motion.div>
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">DeutschFlow <span className="text-indigo-600">AI</span></h1>
          <p className="text-lg sm:text-xl font-medium text-slate-400 dark:text-slate-500">Advanced German learning, simplified.</p>
        </div>
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full space-y-4"
      >
        <button
          onClick={handleSignIn}
          disabled={loading}
          className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-black dark:hover:bg-slate-100 disabled:bg-slate-200 dark:disabled:bg-slate-800 p-5 rounded-3xl font-black text-lg flex items-center justify-center space-x-3 transition-all active:scale-95 shadow-xl shadow-slate-200 dark:shadow-none"
        >
          <LogIn size={24} />
          <span>{loading ? 'Entering...' : 'Get Started'}</span>
        </button>
        {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}
        <p className="text-xs font-bold text-slate-300 dark:text-slate-700 uppercase tracking-[0.2em]">Sign in with Google to sync progress</p>
      </motion.div>

      <div className="absolute bottom-12 left-0 right-0 flex justify-center space-x-12 opacity-30 grayscale pointer-events-none">
        <span className="text-2xl font-black italic">A1</span>
        <span className="text-2xl font-black italic">B2</span>
        <span className="text-2xl font-black italic">C1</span>
      </div>
    </div>
  );
}

function MainLayout() {
  const [view, setView] = useState<AppView>('dashboard');
  const { user, loading } = useAuth();

  // Initialize theme and handle system changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const applyTheme = () => {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark' || (!savedTheme && mediaQuery.matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyTheme();

    const listener = () => {
      if (!localStorage.getItem('theme')) {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center transition-colors duration-300">
        <div className="w-12 h-12 border-4 border-blue-100 dark:border-slate-800 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) return <Landing />;

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard setView={setView} />;
      case 'srs':
        return <SRSStudy setView={setView} />;
      case 'profile':
        return <Profile />;
      case 'dictionary':
        return <DictionarySearch />;
      case 'starred':
        return <StarredVocab setView={setView} />;
      case 'story':
        return <AIStoryGenerator />;
      case 'social':
        return <Social />;
      case 'quiz':
        return (
          <div className="p-6 h-[80vh] flex flex-col items-center justify-center space-y-12 max-w-lg mx-auto">
            <header className="text-center space-y-3">
              <h1 className="text-4xl font-black text-slate-800 dark:text-white tracking-tighter italic">Speak Native</h1>
              <p className="text-slate-400 dark:text-slate-500 font-medium">Perfect your German accent with AI analysis.</p>
            </header>
            <PronunciationPractice word="Streichholzschächtelchen" pronunciation="Shtry-kh-holts-sh-hekh-tel-kh-en" />
            <button 
              onClick={() => setView('dashboard')} 
              className="flex items-center space-x-2 text-slate-400 dark:text-slate-600 font-black uppercase tracking-widest text-[10px] hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>EXIT SESSION</span>
            </button>
          </div>
        );
      case 'learn':
        return <LearningPath setView={setView} />;
      default:
        return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen relative text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <main className={cn(
        "max-w-4xl mx-auto px-4 sm:px-6",
        view !== 'srs' ? "pb-32 sm:pb-40" : "pb-0"
      )}>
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
      
      {view !== 'srs' && <Navigation currentView={view} setView={setView} />}
      <AIProviderSetup />
    </div>
  );
}


export default function App() {
  return (
    <AuthProvider>
      <AIProviderProvider>
        <MainLayout />
      </AIProviderProvider>
    </AuthProvider>
  );
}
