import { ArrowRight, Sparkles } from 'lucide-react';

import type { LearningChapter } from '../../data/learn';

interface RecommendedNextProps {
  chapter: LearningChapter | null;
  onOpen: (chapter: LearningChapter) => void;
}

export function RecommendedNext({ chapter, onOpen }: RecommendedNextProps) {
  if (!chapter) {
    return (
      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Recommended Next
        </p>
        <p className="mt-2 text-sm font-bold text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
          This level is clear for now. Review flashcards or switch levels when you are ready.
        </p>
      </section>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(chapter)}
      className="flex w-full items-center gap-4 rounded-2xl border border-[rgba(59,122,77,0.25)] bg-[rgba(59,122,77,0.06)] p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-[rgba(59,122,77,0.20)] dark:bg-[rgba(59,122,77,0.08)]"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(59,122,77,0.30)] text-[#3B7A4D]">
        <Sparkles size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-widest text-[#3B7A4D]">
          Recommended Next
        </span>
        <span className="mt-1 block font-serif text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
          Chapter {chapter.order}: {chapter.title}
        </span>
        <span className="mt-0.5 block text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          {chapter.realLifeGoal}
        </span>
      </span>
      <ArrowRight size={18} className="flex-shrink-0 text-[#3B7A4D]" />
    </button>
  );
}
