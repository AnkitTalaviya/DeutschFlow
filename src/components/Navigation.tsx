import { LayoutDashboard, Brain, Users2, GraduationCap, Book, User } from 'lucide-react';
import { AppView } from '../types';
import { cn } from '../lib/utils';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Navigation({ currentView, setView }: NavigationProps) {
  const navItems: { view: AppView; icon: any; label: string }[] = [
    { view: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { view: 'learn', icon: GraduationCap, label: 'Learn' },
    { view: 'srs', icon: Brain, label: 'Study' },
    { view: 'social', icon: Users2, label: 'Friends' },
    { view: 'dictionary', icon: Book, label: 'Dictionary' },
    { view: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-t border-indigo-100 dark:border-slate-800 pb-safe z-50 transition-colors duration-300 rounded-t-[2rem] sm:rounded-t-none">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map(({ view, icon: Icon, label }) => (
          <button
            key={view}
            onClick={() => setView(view)}
            className={cn(
              'flex flex-col items-center justify-center space-y-1 w-full h-full transition-all duration-300',
              currentView === view
                ? 'text-indigo-600 dark:text-indigo-400 scale-105'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300',
            )}
          >
            <div className={cn(
              'p-1.5 rounded-xl transition-colors',
              currentView === view ? 'bg-indigo-50 dark:bg-indigo-900/30' : 'bg-transparent',
            )}>
              <Icon size={20} strokeWidth={currentView === view ? 2.5 : 2} />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-tight">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
