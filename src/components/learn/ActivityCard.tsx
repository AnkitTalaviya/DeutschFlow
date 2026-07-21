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
        'rounded-3xl border p-4 shadow-sm transition-colors bg-df-s1',
        disabled ? 'border-df-line opacity-70' : 'border-df-line',
        completed && 'border-df-mint/25 bg-df-mint/10',
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-df-mint/10 text-df-mint dark:text-df-mint'
              : disabled
              ? 'bg-df-s2 text-df-tx4'
              : 'bg-df-coral/10 text-df-coral',
          )}
        >
          {locked ? <Lock size={18} /> : completed ? <CheckCircle2 size={18} /> : <Icon size={18} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-black text-df-tx">{activity.title}</h3>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-widest',
                activity.required
                  ? 'bg-df-amber/10 text-df-amber dark:text-df-amber'
                  : 'bg-df-s2 text-df-tx3',
              )}
            >
              {activity.required ? t('learnPath.required') : t('learnPath.optional')}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium leading-5 text-df-tx3">
            {activity.description}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
              {activity.estimatedMinutes} min
            </span>
            <button
              type="button"
              disabled={disabled}
              onClick={onAction}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors',
                disabled
                  ? 'cursor-not-allowed bg-df-s2 text-df-tx4'
                  : completed
                  ? 'bg-df-mint text-white hover:bg-df-mint/10'
                  : 'bg-df-s1 text-white hover:bg-df-s2 dark:bg-white dark:text-df-tx dark:hover:bg-df-s3',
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

