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
      <section className="rounded-3xl border border-df-line p-5 shadow-sm bg-df-s1">
        <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
          {t('learnPath.recommendedNext')}
        </p>
        <p className="mt-2 text-sm font-bold text-df-tx2">
          {t('learnPath.levelClear')}
        </p>
      </section>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(chapter)}
      className="flex w-full items-center gap-4 rounded-3xl border border-df-mint/25 bg-df-mint/10 p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl text-df-mint bg-df-mint/10 dark:text-df-mint">
        <Sparkles size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-black uppercase tracking-widest text-df-mint">
          {t('learnPath.recommendedNext')}
        </span>
        <span className="mt-1 block text-sm font-black text-df-tx">
          {t('learnPath.chapter', { order: chapter.order })}: {chapter.title}
        </span>
        <span className="mt-0.5 block text-xs font-medium text-df-tx3">
          {chapter.realLifeGoal}
        </span>
      </span>
      <ArrowRight size={18} className="flex-shrink-0 text-df-mint dark:text-df-mint" />
    </button>
  );
}

