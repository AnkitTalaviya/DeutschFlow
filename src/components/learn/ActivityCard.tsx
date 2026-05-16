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
  const Icon = ACTIVITY_ICONS[activity.type] ?? MessageCircle;
  const disabled = locked || !activity.available;

  return (
    <article
      className={cn(
        'rounded-2xl border bg-white p-4 transition-colors dark:bg-[#16315A]',
        disabled
          ? 'border-[rgba(14,37,71,0.10)] opacity-70 dark:border-[rgba(250,246,236,0.10)]'
          : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]',
        completed && 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/20',
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-emerald-100 text-[#3B7A4D] dark:bg-emerald-900/40 dark:text-emerald-300'
              : disabled
              ? 'bg-[rgba(14,37,71,0.05)] text-[rgba(14,37,71,0.38)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]'
              : 'bg-[#FAF6EC] text-[#C9A24E] dark:bg-[#0E2547] dark:text-[#C9A24E]',
          )}
        >
          {locked ? <Lock size={18} /> : completed ? <CheckCircle2 size={18} /> : <Icon size={18} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{activity.title}</h3>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-widest',
                activity.required
                  ? 'bg-amber-100 text-[#C9A24E] dark:bg-amber-900/30 dark:text-[#C9A24E]'
                  : 'border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.38)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.38)]',
              )}
            >
              {activity.required ? 'Required' : 'Optional'}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium leading-5 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            {activity.description}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              {activity.estimatedMinutes} min
            </span>
            <button
              type="button"
              disabled={disabled}
              onClick={onAction}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors',
                disabled
                  ? 'cursor-not-allowed bg-[rgba(14,37,71,0.05)] text-[rgba(14,37,71,0.38)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]'
                  : completed
                  ? 'bg-[#3B7A4D] text-white hover:opacity-90'
                  : 'bg-[#0E2547] text-[#FAF6EC] hover:opacity-90 dark:bg-[#C9A24E] dark:text-[#0E2547]',
              )}
            >
              <Play size={12} />
              {completed ? 'Review' : activity.buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
