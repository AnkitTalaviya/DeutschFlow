import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles } from 'lucide-react';

import type { LearningChapter } from '../../data/learn';

interface RecommendedNextProps {
  chapter: LearningChapter | null;
  onOpen: (chapter: LearningChapter) => void;
}

export function RecommendedNext({ chapter, onOpen }: RecommendedNextProps) {
  const { t } = useTranslation();

  if (!chapter) {
    return (
      <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
          {t('learnPath.recommendedNext')}
        </p>
        <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">
          {t('learnPath.levelClear')}
        </p>
      </section>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(chapter)}
      className="flex w-full items-center gap-4 rounded-3xl border border-emerald-100 bg-emerald-50 p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-emerald-900/40 dark:bg-emerald-950/20"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
        <Sparkles size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          {t('learnPath.recommendedNext')}
        </span>
        <span className="mt-1 block text-sm font-black text-slate-900 dark:text-white">
          {t('learnPath.chapter', { order: chapter.order })}: {chapter.title}
        </span>
        <span className="mt-0.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
          {chapter.realLifeGoal}
        </span>
      </span>
      <ArrowRight size={18} className="flex-shrink-0 text-emerald-600 dark:text-emerald-300" />
    </button>
  );
}

