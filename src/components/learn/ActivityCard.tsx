import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  CheckCircle2,
  Headphones,
  HelpCircle,
  Layers3,
  Lock,
  MessageCircle,
  Mic,
  PenLine,
  Play,
  Volume2,
} from 'lucide-react';

import type { ResolvedLearningActivity } from '../../data/learn';
import { cn } from '../../lib/utils';

const ACTIVITY_ICONS = {
  grammar: BookOpen,
  flashcards: Layers3,
  pronunciation: Volume2,
  story: BookOpen,
  quiz: HelpCircle,
  listening: Headphones,
  writing: PenLine,
  speaking: Mic,
} as const;

interface ActivityCardProps {
  activity: ResolvedLearningActivity;
  completed?: boolean;
  locked?: boolean;
  onAction: () => void;
}

export function ActivityCard({ activity, completed, locked, onAction }: ActivityCardProps) {
  const { t } = useTranslation();
  const Icon = ACTIVITY_ICONS[activity.type] ?? MessageCircle;
  const disabled = locked || !activity.available;

  return (
    <article
      className={cn(
        'rounded-3xl border bg-white p-4 shadow-sm transition-colors dark:bg-slate-900',
        disabled ? 'border-slate-100 opacity-70 dark:border-slate-800' : 'border-slate-100 dark:border-slate-800',
        completed && 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/20',
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
              : disabled
              ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
              : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300',
          )}
        >
          {locked ? <Lock size={18} /> : completed ? <CheckCircle2 size={18} /> : <Icon size={18} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">{activity.title}</h3>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-widest',
                activity.required
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
              )}
            >
              {activity.required ? t('learnPath.required') : t('learnPath.optional')}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium leading-5 text-slate-500 dark:text-slate-400">
            {activity.description}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
              {activity.estimatedMinutes} min
            </span>
            <button
              type="button"
              disabled={disabled}
              onClick={onAction}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors',
                disabled
                  ? 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
                  : completed
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200',
              )}
            >
              <Play size={12} />
              {completed ? t('learnPath.review') : activity.buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

