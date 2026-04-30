import { cn } from '../../lib/utils';
import { getSchedulePreview } from '../../lib/srs/scheduler';
import type { SRSItem, SRSRating } from '../../types';

interface SRSDifficultyButtonsProps {
  item: SRSItem;
  disabled?: boolean;
  onRate: (rating: SRSRating) => void;
  onFlip: () => void;
  flipped: boolean;
}

interface ButtonConfig {
  rating: SRSRating;
  label: string;
  shortcut: string;
  className: string;
  disabledClass: string;
}

const BUTTONS: ButtonConfig[] = [
  {
    rating: 'again',
    label: 'Again',
    shortcut: '1',
    className: 'bg-rose-500 text-white shadow-rose-500/25 hover:-translate-y-0.5',
    disabledClass: 'disabled:bg-rose-300 dark:disabled:bg-rose-900/40',
  },
  {
    rating: 'hard',
    label: 'Hard',
    shortcut: '2',
    className: 'bg-orange-400 text-white shadow-orange-400/25 hover:-translate-y-0.5',
    disabledClass: 'disabled:bg-orange-200 dark:disabled:bg-orange-900/40',
  },
  {
    rating: 'good',
    label: 'Good',
    shortcut: '3',
    className: 'bg-emerald-500 text-white shadow-emerald-500/25 hover:-translate-y-0.5',
    disabledClass: 'disabled:bg-emerald-300 dark:disabled:bg-emerald-900/40',
  },
  {
    rating: 'easy',
    label: 'Easy',
    shortcut: '4',
    className: 'bg-indigo-600 text-white shadow-indigo-600/25 hover:-translate-y-0.5',
    disabledClass: 'disabled:bg-indigo-300 dark:disabled:bg-indigo-900/40',
  },
];

export function SRSDifficultyButtons({
  item,
  disabled,
  onRate,
  onFlip,
  flipped,
}: SRSDifficultyButtonsProps) {
  return (
    <div className="space-y-2">
      {/* Flip button — shown when not yet flipped */}
      {!flipped && (
        <button
          onClick={onFlip}
          disabled={disabled}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          aria-label="Flip card to see answer"
        >
          Tap to flip / show answer
        </button>
      )}

      {/* 4-button rating row — shown after flip */}
      {flipped && (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {BUTTONS.map(({ rating, label, shortcut, className, disabledClass }) => (
            <button
              key={rating}
              onClick={() => onRate(rating)}
              disabled={disabled}
              className={cn(
                'flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-2.5 text-center shadow-lg transition-transform disabled:shadow-none disabled:translate-y-0',
                className,
                disabledClass,
              )}
              aria-label={`Rate ${item.word} as ${label}`}
            >
              <span className="text-[9px] font-black uppercase tracking-[0.22em] opacity-70">
                {shortcut}
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.16em] leading-tight">
                {label}
              </span>
              <span className="text-[9px] font-semibold opacity-75 tabular-nums">
                {getSchedulePreview(rating, item)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
