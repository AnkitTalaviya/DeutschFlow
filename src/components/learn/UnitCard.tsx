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
  const locked = progress.status === 'locked';
  const completed = progress.status === 'completed';
  const inProgress = progress.status === 'in_progress';

  return (
    <button
      type="button"
      disabled={locked}
      onClick={onClick}
      className={cn(
        'group w-full rounded-2xl border p-4 text-left transition-all',
        locked
          ? 'cursor-not-allowed border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] opacity-70 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]/50'
          : 'border-[rgba(14,37,71,0.10)] bg-white hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]',
        isRecommended && !locked && 'ring-2 ring-[#3B7A4D] ring-offset-2 ring-offset-[#FAF6EC] dark:ring-offset-[#0E2547]',
      )}
    >
      <div className="flex gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl',
            completed
              ? 'bg-emerald-100 text-[#3B7A4D] dark:bg-emerald-900/40 dark:text-emerald-300'
              : locked
              ? 'bg-[rgba(14,37,71,0.05)] text-[rgba(14,37,71,0.38)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.38)]'
              : 'bg-[#FAF6EC] text-[#C9A24E] dark:bg-[#0E2547] dark:text-[#C9A24E]',
          )}
        >
          {completed ? <CheckCircle2 size={20} /> : locked ? <Lock size={20} /> : <PlayCircle size={20} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                  Chapter {chapter.order}
                </p>
                {isRecommended && !locked && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-[#3B7A4D] dark:bg-emerald-900/40 dark:text-emerald-300">
                    Next
                  </span>
                )}
              </div>
              <h3 className={cn(
                'mt-1 text-base font-serif font-semibold tracking-[-0.02em]',
                locked ? 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]' : 'text-[#0E2547] dark:text-[#FAF6EC]',
              )}>
                {chapter.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                {chapter.realLifeGoal}
              </p>
            </div>
            <ChevronRight
              size={18}
              className={cn(
                'mt-1 flex-shrink-0 transition-transform group-hover:translate-x-0.5',
                locked ? 'text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)]' : 'text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]',
              )}
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <ProgressBar value={progress.completionPercent} className="h-1.5 flex-1" />
            <span className="w-10 text-right text-[10px] font-black text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
              {progress.completionPercent}%
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            <span className="inline-flex items-center gap-1">
              <Clock size={11} />
              {chapter.estimatedMinutes} min
            </span>
            <span>{chapter.activities.length} activities</span>
            {inProgress && <span>Continue</span>}
            {locked && <span>Complete previous chapter</span>}
          </div>
        </div>
      </div>
    </button>
  );
}
