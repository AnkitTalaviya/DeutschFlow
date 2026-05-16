import { CEFR_LEVELS } from '../../data/cefrLevels';
import { cn } from '../../lib/utils';
import type { CEFRLevel } from '../../types';

interface LevelSelectorProps {
  selectedLevel: CEFRLevel;
  onSelect: (level: CEFRLevel) => void;
}

export function LevelSelector({ selectedLevel, onSelect }: LevelSelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="tablist" aria-label="CEFR levels">
      {CEFR_LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          role="tab"
          aria-selected={selectedLevel === level}
          onClick={() => onSelect(level)}
          className={cn(
            'min-w-14 flex-shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors',
            selectedLevel === level
              ? 'bg-[#0E2547] text-[#FAF6EC] shadow-sm dark:bg-[#C9A24E] dark:text-[#0E2547]'
              : 'bg-white text-[rgba(14,37,71,0.55)] hover:text-[#0E2547] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]',
          )}
        >
          {level}
        </button>
      ))}
    </div>
  );
}
