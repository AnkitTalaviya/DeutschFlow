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
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Quick Actions</p>
        <h2 className="mt-1 text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Jump into focused practice</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => (action.onClick ? action.onClick() : onOpenView(action.view))}
              className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#C9A24E]/30 hover:shadow-md dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:hover:border-[#C9A24E]/20"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="rounded-2xl bg-[#FAF6EC] p-3 text-[#0E2547] dark:bg-[#0E2547] dark:text-[#FAF6EC]">
                  <Icon size={18} />
                </div>
                {action.usesAI && (
                  <span className="rounded-full bg-[#C9A24E] px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#0E2547]">
                    AI
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm font-bold leading-tight text-[#0E2547] dark:text-[#FAF6EC]">{action.label}</p>
              <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{action.subtitle}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
