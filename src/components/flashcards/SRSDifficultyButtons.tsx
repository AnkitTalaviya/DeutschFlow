import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
  return (
    <div>
      {/* Show answer button — visible before flip */}
      {!flipped && (
        <button
          onClick={onFlip}
          disabled={disabled}
          className={cn(
            'flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white py-4 text-[11px] font-black uppercase tracking-[0.22em] text-slate-600 shadow-sm transition-all',
            'hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:scale-[0.98]',
            'disabled:opacity-50 disabled:shadow-none',
            'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
          )}
          aria-label="Flip card to see answer"
        >
          {t('srs.showAnswer')}
        </button>
      )}

      {/* Hard / Known — visible after flip */}
      {flipped && (
        <div className="grid grid-cols-2 gap-3">
          {/* Hard */}
          <button
            onClick={() => onRate('hard')}
            disabled={disabled}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-2xl py-4 shadow-lg transition-all active:scale-[0.97]',
              'bg-amber-400 text-amber-900 shadow-amber-400/30',
              'hover:-translate-y-0.5 hover:bg-amber-500 hover:shadow-amber-500/35',
              'disabled:opacity-50 disabled:shadow-none disabled:translate-y-0',
            )}
            aria-label={`Mark ${item.word} as Hard — save and review in a future session`}
          >
            <span className="text-[13px] font-black uppercase tracking-[0.18em]">{t('srs.hard')}</span>
          </button>

          {/* Known */}
          <button
            onClick={onKnown}
            disabled={disabled}
            className={cn(
              'flex items-center justify-center rounded-2xl py-4 shadow-lg transition-all active:scale-[0.97]',
              'bg-emerald-500 text-white shadow-emerald-500/30',
              'hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-emerald-600/35',
              'disabled:opacity-50 disabled:shadow-none disabled:translate-y-0',
            )}
            aria-label={`Mark ${item.word} as Known — skip without saving`}
          >
            <span className="text-[13px] font-black uppercase tracking-[0.18em]">{t('srs.known')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
