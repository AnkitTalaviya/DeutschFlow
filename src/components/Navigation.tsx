import { LayoutDashboard, Brain, GraduationCap, Book, User } from 'lucide-react';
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
    { view: 'profile', icon: User, label: 'Profile' },
  ];

  const isActive = (view: AppView) => {
    if (view === 'dictionary' && currentView === 'phrasebook') return true;
    if (view === 'profile' && currentView === 'qr-scanner') return true;
    if (view === 'learn' && (currentView === 'grammar-topic' || currentView === 'grammar-quiz')) return true;
    return currentView === view;
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[70] bg-white/95 dark:bg-[#0E2547]/95 backdrop-blur-2xl border-t border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] transition-colors duration-300"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-4xl mx-auto flex justify-around items-center h-16 px-2 sm:px-4">
        {navItems.map(({ view, icon: Icon, label }) => (
          <button
            key={view}
            onClick={() => setView(view)}
            className={cn(
              'relative flex flex-col items-center justify-center gap-1.5 flex-1 h-full transition-all duration-200',
              isActive(view)
                ? 'text-[#0E2547] dark:text-[#FAF6EC]'
                : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]',
            )}
          >
            {isActive(view) && (
              <span className="absolute top-0 w-1 h-1 rounded-full bg-[#C9A24E]" />
            )}
            <Icon size={20} strokeWidth={isActive(view) ? 2.5 : 2} />
            <span className="text-[9px] font-bold uppercase tracking-[0.06em] leading-none">
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
