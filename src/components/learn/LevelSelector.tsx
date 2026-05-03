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
            'min-w-14 flex-shrink-0 rounded-2xl px-4 py-2 text-xs font-black transition-colors',
            selectedLevel === level
              ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950'
              : 'bg-white text-slate-500 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white',
          )}
        >
          {level}
        </button>
      ))}
    </div>
  );
}

