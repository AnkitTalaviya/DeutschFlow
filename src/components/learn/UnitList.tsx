import type { LearningChapter, LearningChapterProgress } from '../../data/learn';
import { UnitCard } from './UnitCard';

interface UnitListProps {
  chapters: LearningChapter[];
  progressMap: Map<string, LearningChapterProgress>;
  recommendedChapterId?: string;
  onSelect: (chapter: LearningChapter) => void;
}

export function UnitList({ chapters, progressMap, recommendedChapterId, onSelect }: UnitListProps) {
  if (chapters.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-6 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">No chapters yet.</p>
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
