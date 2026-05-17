import { useTranslation } from 'react-i18next';
import type { LearningChapter, LearningChapterProgress } from '../../data/learn';
import { UnitCard } from './UnitCard';

interface UnitListProps {
  chapters: LearningChapter[];
  progressMap: Map<string, LearningChapterProgress>;
  recommendedChapterId?: string;
  onSelect: (chapter: LearningChapter) => void;
}

export function UnitList({ chapters, progressMap, recommendedChapterId, onSelect }: UnitListProps) {
  const { t } = useTranslation();

  if (chapters.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{t('learnPath.noChaptersYet')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {chapters.map((chapter) => {
        const progress = progressMap.get(chapter.id);
        if (!progress) {
          return null;
        }

        return (
          <UnitCard
            key={chapter.id}
            chapter={chapter}
            progress={progress}
            isRecommended={recommendedChapterId === chapter.id}
            onClick={() => onSelect(chapter)}
          />
        );
      })}
    </div>
  );
}

