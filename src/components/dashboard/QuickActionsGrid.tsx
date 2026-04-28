import { BookOpen, Brain, GraduationCap, Mic2, PenSquare, Sparkles } from 'lucide-react';

import type { AppView } from '../../types';

interface QuickAction {
  id: string;
  label: string;
  subtitle: string;
  view: AppView;
  icon: typeof Brain;
  usesAI?: boolean;
  onClick?: () => void;
}

export function QuickActionsGrid({
  onOpenView,
  onCreateFlashcard,
  storyUsesAI,
}: {
  onOpenView: (view: AppView) => void;
  onCreateFlashcard: () => void;
  storyUsesAI: boolean;
}) {
  const actions: QuickAction[] = [
    { id: 'review', label: 'Review Flashcards', subtitle: 'Clear your due queue', view: 'srs', icon: Brain },
    { id: 'create', label: 'Create Flashcard', subtitle: 'Add your own word', view: 'srs', icon: PenSquare, onClick: onCreateFlashcard },
    { id: 'story', label: 'Generate Story', subtitle: 'Reading at your level', view: 'story', icon: Sparkles, usesAI: storyUsesAI },
    { id: 'grammar', label: 'Grammar Practice', subtitle: 'One focused drill', view: 'learn', icon: GraduationCap },
    { id: 'dictionary', label: 'Dictionary', subtitle: 'Search and save words', view: 'dictionary', icon: BookOpen },
    { id: 'pronunciation', label: 'Pronunciation', subtitle: 'Speak and compare', view: 'quiz', icon: Mic2 },
  ];

  return (
    <section className="space-y-4">
      <div className="px-1">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Quick Actions</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">Jump into focused practice</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => (action.onClick ? action.onClick() : onOpenView(action.view))}
              className="rounded-[1.6rem] border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="rounded-2xl bg-slate-100 p-3 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Icon size={18} />
                </div>
                {action.usesAI && (
                  <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white dark:bg-indigo-500">
                    AI
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm font-black leading-tight text-slate-950 dark:text-white">{action.label}</p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{action.subtitle}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
