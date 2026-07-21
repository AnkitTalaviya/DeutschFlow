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
      <p className="text-[10px] font-black uppercase tracking-[0.26em] text-df-tx4">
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
                  ? 'border-df-coral bg-df-coral/10'
                  : 'border-df-line hover:border-df-line bg-df-s1/50',
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-[10px] font-black uppercase tracking-[0.18em]',
                    isSelected
                      ? 'text-df-coral'
                      : 'text-df-tx2',
                  )}
                >
                  {t(`srs.mode_${mode.mode}_label`, { defaultValue: mode.label })}
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black tabular-nums',
                    isSelected
                      ? 'bg-df-coral text-white'
                      : 'bg-df-s2 text-df-tx2 text-df-tx3',
                  )}
                >
                  {count}
                </span>
              </div>
              <p className="text-[10px] font-medium leading-tight text-df-tx3">
                {t(`srs.mode_${mode.mode}_desc`, { defaultValue: mode.description })}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
