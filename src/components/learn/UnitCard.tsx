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
          ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-70 dark:border-slate-800 dark:bg-slate-900/50'
          : 'border-slate-100 bg-white hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-slate-800 dark:bg-slate-900',
        isRecommended && !locked && 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950',
      )}
    >
      <div className="flex gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
              : locked
              ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
              : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300',
          )}
        >
          {completed ? <CheckCircle2 size={20} /> : locked ? <Lock size={20} /> : <PlayCircle size={20} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
                  {t('learnPath.chapter', { order: chapter.order })}
                </p>
                {isRecommended && !locked && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    {t('learnPath.next')}
                  </span>
                )}
              </div>
              <h3 className={cn(
                'mt-1 text-base font-black tracking-tight',
                locked ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white',
              )}>
                {chapter.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-slate-500 dark:text-slate-400">
                {chapter.realLifeGoal}
              </p>
            </div>
            <ChevronRight
              size={18}
              className={cn(
                'mt-1 flex-shrink-0 transition-transform group-hover:translate-x-0.5',
                locked ? 'text-slate-300 dark:text-slate-700' : 'text-slate-400 dark:text-slate-500',
              )}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <ProgressBar value={progress.completionPercent} className="h-1.5 flex-1" />
            <span className="w-10 text-right text-[10px] font-black text-slate-400 dark:text-slate-600">
              {progress.completionPercent}%
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-400 dark:text-slate-600">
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

