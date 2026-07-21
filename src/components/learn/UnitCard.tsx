import { useTranslation } from 'react-i18next';
import { CheckCircle2, ChevronRight, Clock, Lock, PlayCircle } from 'lucide-react';

import type { LearningChapter, LearningChapterProgress } from '../../data/learn';
import { cn } from '../../lib/utils';
import { ProgressBar } from './ProgressBar';

interface UnitCardProps {
  chapter: LearningChapter;
  progress: LearningChapterProgress;
  isRecommended?: boolean;
  onClick: () => void;
}

export function UnitCard({ chapter, progress, isRecommended, onClick }: UnitCardProps) {
  const { t } = useTranslation();
  const locked = progress.status === 'locked';
  const completed = progress.status === 'completed';
  const inProgress = progress.status === 'in_progress';

  return (
    <button
      type="button"
      disabled={locked}
      onClick={onClick}
      className={cn(
        'group w-full rounded-3xl border p-4 text-left shadow-sm transition-all',
        locked
          ? 'cursor-not-allowed border-df-line bg-df-s2 opacity-70 bg-df-s1/50'
          : 'border-df-line hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] bg-df-s1',
        isRecommended && !locked && 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950',
      )}
    >
      <div className="flex gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-df-mint/10 text-df-mint dark:text-df-mint'
              : locked
              ? 'bg-df-s2 text-df-tx4'
              : 'bg-df-coral/10 text-df-coral',
          )}
        >
          {completed ? <CheckCircle2 size={20} /> : locked ? <Lock size={20} /> : <PlayCircle size={20} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
                  {t('learnPath.chapter', { order: chapter.order })}
                </p>
                {isRecommended && !locked && (
                  <span className="rounded-full bg-df-mint/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-df-mint dark:text-df-mint">
                    {t('learnPath.next')}
                  </span>
                )}
              </div>
              <h3 className={cn(
                'mt-1 text-base font-black tracking-tight',
                locked ? 'text-df-tx4' : 'text-df-tx',
              )}>
                {chapter.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-df-tx3">
                {chapter.realLifeGoal}
              </p>
            </div>
            <ChevronRight
              size={18}
              className={cn(
                'mt-1 flex-shrink-0 transition-transform group-hover:translate-x-0.5',
                locked ? 'text-df-tx4' : 'text-df-tx4',
              )}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <ProgressBar value={progress.completionPercent} className="h-1.5 flex-1" />
            <span className="w-10 text-right text-[10px] font-black text-df-tx4">
              {progress.completionPercent}%
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold text-df-tx4">
            <span className="inline-flex items-center gap-1">
              <Clock size={11} />
              {chapter.estimatedMinutes} min
            </span>
            <span>{t('learnPath.activities', { count: chapter.activities.length })}</span>
            {inProgress && <span>{t('learnPath.continue')}</span>}
            {locked && <span>{t('learnPath.completePrevious')}</span>}
          </div>
        </div>
      </div>
    </button>
  );
}

