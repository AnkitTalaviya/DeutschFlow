import { cn } from '../../lib/utils';
import type { SRSItem, SRSRating } from '../../types';

interface SRSDifficultyButtonsProps {
  item: SRSItem;
  disabled?: boolean;
  onRate: (rating: SRSRating) => void;
  onKnown: () => void;
  onFlip: () => void;
  flipped: boolean;
}

export function SRSDifficultyButtons({
  item,
  disabled,
  onRate,
  onKnown,
  onFlip,
  flipped,
}: SRSDifficultyButtonsProps) {
  return (
    <div>
      {/* Show answer button — visible before flip */}
      {!flipped && (
        <button
          onClick={onFlip}
          disabled={disabled}
          className={cn(
            'flex w-full items-center justify-center rounded-full bg-[#0E2547] dark:bg-[#C9A24E] py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FAF6EC] dark:text-[#0E2547] transition-all',
            'active:scale-[0.98] disabled:opacity-50',
          )}
          aria-label="Flip card to see answer"
        >
          Antwort zeigen
        </button>
      )}

      {/* Grade buttons — visible after flip */}
      {flipped && (
        <div className="grid grid-cols-4 gap-2">
          {/* Nochmal */}
          <button
            onClick={() => onRate('again')}
            disabled={disabled}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-xl py-3 transition-all active:scale-[0.97]',
              'bg-[#B3232A] text-white',
              'disabled:opacity-50',
            )}
            aria-label={`Mark ${item.word} as Again`}
          >
            <span className="text-[12px] font-bold tracking-[-0.005em]">Nochmal</span>
            <span className="font-mono text-[9px] opacity-75">&lt;1m</span>
          </button>

          {/* Schwer */}
          <button
            onClick={() => onRate('hard')}
            disabled={disabled}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-xl py-3 transition-all active:scale-[0.97]',
              'bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.08)] text-[#0E2547] dark:text-[#FAF6EC] border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]',
              'disabled:opacity-50',
            )}
            aria-label={`Mark ${item.word} as Hard`}
          >
            <span className="text-[12px] font-bold tracking-[-0.005em]">Schwer</span>
            <span className="font-mono text-[9px] opacity-60">6m</span>
          </button>

          {/* Gut */}
          <button
            onClick={() => onRate('good')}
            disabled={disabled}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-xl py-3 transition-all active:scale-[0.97]',
              'bg-[#FBF8F1] dark:bg-[rgba(250,246,236,0.08)] text-[#0E2547] dark:text-[#FAF6EC] border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]',
              'disabled:opacity-50',
            )}
            aria-label={`Mark ${item.word} as Good`}
          >
            <span className="text-[12px] font-bold tracking-[-0.005em]">Gut</span>
            <span className="font-mono text-[9px] opacity-60">1d</span>
          </button>

          {/* Leicht / Known */}
          <button
            onClick={onKnown}
            disabled={disabled}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-xl py-3 transition-all active:scale-[0.97]',
              'bg-[#3B7A4D] text-white',
              'disabled:opacity-50',
            )}
            aria-label={`Mark ${item.word} as Known`}
          >
            <span className="text-[12px] font-bold tracking-[-0.005em]">Leicht</span>
            <span className="font-mono text-[9px] opacity-75">4d</span>
          </button>
        </div>
      )}
    </div>
  );
}
