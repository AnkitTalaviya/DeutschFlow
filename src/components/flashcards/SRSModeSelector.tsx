import { cn } from '../../lib/utils';
import { SESSION_MODES, type SessionMode } from '../../lib/srs/queueBuilder';

interface SRSModeSelectorProps {
  selected: SessionMode;
  counts: Record<SessionMode, number>;
  onChange: (mode: SessionMode) => void;
}

export function SRSModeSelector({ selected, counts, onChange }: SRSModeSelectorProps) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
        Study mode
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SESSION_MODES.map((mode) => {
          const count = counts[mode.mode];
          const isSelected = selected === mode.mode;

          return (
            <button
              key={mode.mode}
              onClick={() => onChange(mode.mode)}
              className={cn(
                'flex flex-col items-start gap-1 rounded-2xl border p-3 text-left transition-all',
                isSelected
                  ? 'border-[#C9A24E] bg-[rgba(201,162,78,0.08)] dark:border-[#C9A24E] dark:bg-[rgba(201,162,78,0.12)]'
                  : 'border-[rgba(14,37,71,0.10)] bg-white hover:border-[rgba(14,37,71,0.20)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]',
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-[10px] font-bold uppercase tracking-[0.18em]',
                    isSelected
                      ? 'text-[#C9A24E]'
                      : 'text-[#0E2547] dark:text-[#FAF6EC]',
                  )}
                >
                  {mode.label}
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums',
                    isSelected
                      ? 'bg-[#C9A24E] text-[#0E2547]'
                      : 'bg-[rgba(14,37,71,0.08)] text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.08)] dark:text-[rgba(250,246,236,0.70)]',
                  )}
                >
                  {count}
                </span>
              </div>
              <p className="text-[10px] font-medium leading-tight text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                {mode.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
