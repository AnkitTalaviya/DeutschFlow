import { LayoutDashboard, Brain, GraduationCap, Book, User, Gamepad2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppView } from '../types';
import { cn } from '../lib/utils';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export function Navigation({ currentView, setView }: NavigationProps) {
  const { t } = useTranslation();

  const navItems: { view: AppView; icon: React.ComponentType<{ size: number; strokeWidth: number }>; label: string }[] = [
    { view: 'dashboard', icon: LayoutDashboard, label: t('nav.home') },
    { view: 'learn', icon: GraduationCap, label: t('nav.learn') },
    { view: 'srs', icon: Brain, label: t('nav.study') },
    { view: 'dictionary', icon: Book, label: t('nav.dict') },
    { view: 'games', icon: Gamepad2, label: t('nav.games') },
    { view: 'profile', icon: User, label: t('nav.profile') },
  ];

  const isActive = (view: AppView) => {
    if (view === 'dictionary' && currentView === 'phrasebook') return true;
    if (view === 'profile' && currentView === 'qr-scanner') return true;
    if (view === 'learn' && (currentView === 'grammar-topic' || currentView === 'grammar-quiz')) return true;
    if (view === 'games' && currentView === 'games') return true;
    return currentView === view;
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[70] bg-white/98 dark:bg-slate-900/98 backdrop-blur-2xl border-t border-slate-200/80 shadow-[0_-18px_50px_-34px_rgba(15,23,42,0.55)] dark:border-slate-800 dark:shadow-none transition-colors duration-300"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-4xl mx-auto flex justify-around items-center h-14 px-1 sm:px-2">
        {navItems.map(({ view, icon: Icon, label }) => (
          <button
            key={view}
            onClick={() => setView(view)}
            className={cn(
              'flex flex-col items-center justify-center space-y-1 flex-1 h-full transition-all duration-200',
              isActive(view)
                ? 'text-[#0E2547] dark:text-[#C9A24E] scale-105'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300',
            )}
          >
            <div
              className={cn(
                'p-1.5 rounded-xl transition-colors',
                isActive(view) ? 'bg-[#0E2547]/8 dark:bg-[#C9A24E]/10' : 'bg-transparent',
              )}
            >
              <Icon size={18} strokeWidth={isActive(view) ? 2.5 : 2} />
            </div>
            <span className="text-[8px] font-bold uppercase tracking-tight leading-none">
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
