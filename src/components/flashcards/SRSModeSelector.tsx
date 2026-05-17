import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { SESSION_MODES, type SessionMode } from '../../lib/srs/queueBuilder';

interface SRSModeSelectorProps {
  selected: SessionMode;
  counts: Record<SessionMode, number>;
  onChange: (mode: SessionMode) => void;
}

export function SRSModeSelector({ selected, counts, onChange }: SRSModeSelectorProps) {
  const { t } = useTranslation();
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-black uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
        {t('srs.studyMode')}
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
                  ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-950/40'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50',
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-[10px] font-black uppercase tracking-[0.18em]',
                    isSelected
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-300',
                  )}
                >
                  {t(`srs.mode_${mode.mode}_label`, { defaultValue: mode.label })}
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black tabular-nums',
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
                  )}
                >
                  {count}
                </span>
              </div>
              <p className="text-[10px] font-medium leading-tight text-slate-500 dark:text-slate-400">
                {t(`srs.mode_${mode.mode}_desc`, { defaultValue: mode.description })}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
