import { BookOpen, Brain, GraduationCap, Mic2, PenSquare, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const actions: QuickAction[] = [
    { id: 'review', label: t('dashboard.reviewFlashcards'), subtitle: t('dashboard.clearDueQueue'), view: 'srs', icon: Brain },
    { id: 'create', label: t('srs.createFlashcard'), subtitle: t('dashboard.addYourOwnWord'), view: 'srs', icon: PenSquare, onClick: onCreateFlashcard },
    { id: 'story', label: t('dashboard.generateStory'), subtitle: t('dashboard.readingAtLevel'), view: 'story', icon: Sparkles, usesAI: storyUsesAI },
    { id: 'grammar', label: t('dashboard.grammarPractice'), subtitle: t('dashboard.oneFocusedDrill'), view: 'learn', icon: GraduationCap },
    { id: 'dictionary', label: t('dashboard.dictionary'), subtitle: t('dashboard.searchSave'), view: 'dictionary', icon: BookOpen },
    { id: 'pronunciation', label: t('dashboard.pronunciation'), subtitle: t('dashboard.speakCompare'), view: 'quiz', icon: Mic2 },
  ];

  return (
    <section className="space-y-4">
      <div className="px-1">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('dashboard.quickActions')}</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">{t('dashboard.jumpIntoPractice')}</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => (action.onClick ? action.onClick() : onOpenView(action.view))}
              className="rounded-[1.6rem] border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C9A24E]/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#C9A24E]/20"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="rounded-2xl bg-slate-100 p-3 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Icon size={18} />
                </div>
                {action.usesAI && (
                  <span className="rounded-full bg-[#C9A24E] px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#0E2547]">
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
