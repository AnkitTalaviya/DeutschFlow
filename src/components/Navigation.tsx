import { LayoutDashboard, Brain, GraduationCap, Book, User, Users } from 'lucide-react';
import { AppView } from '../types';
import { cn } from '../lib/utils';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Navigation({ currentView, setView }: NavigationProps) {
  const navItems: { view: AppView; icon: React.ComponentType<{ size: number; strokeWidth: number }>; label: string }[] = [
    { view: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { view: 'learn', icon: GraduationCap, label: 'Learn' },
    { view: 'srs', icon: Brain, label: 'Study' },
    { view: 'dictionary', icon: Book, label: 'Dict' },
    { view: 'find-friends', icon: Users, label: 'Friends' },
    { view: 'profile', icon: User, label: 'Profile' },
  ];

  const isActive = (view: AppView) => {
    if (view === 'dictionary' && currentView === 'phrasebook') return true;
    if (view === 'find-friends' && currentView === 'qr-scanner') return true;
    if (view === 'learn' && (currentView === 'grammar-topic' || currentView === 'grammar-quiz')) return true;
    return currentView === view;
  };

  return (
    // Full-width bar so there are no transparent gaps on wide screens.
    // Inner div centres the icons at max-w-4xl to match page content width.
    <nav
      className="fixed bottom-0 left-0 right-0 z-[70] bg-white/98 dark:bg-slate-900/98 backdrop-blur-2xl border-t border-slate-200/80 shadow-[0_-18px_50px_-34px_rgba(15,23,42,0.55)] dark:border-slate-800 dark:shadow-none transition-colors duration-300"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-4xl mx-auto flex justify-around items-center h-16 px-2 sm:px-4">
        {navItems.map(({ view, icon: Icon, label }) => (
          <button
            key={view}
            onClick={() => setView(view)}
            className={cn(
              'flex flex-col items-center justify-center space-y-1 flex-1 h-full transition-all duration-200',
              isActive(view)
                ? 'text-indigo-600 dark:text-indigo-400 scale-105'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300',
            )}
          >
            <div
              className={cn(
                'p-1.5 rounded-xl transition-colors',
                isActive(view) ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'bg-transparent',
              )}
            >
              <Icon size={20} strokeWidth={isActive(view) ? 2.5 : 2} />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-tight leading-none">
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
