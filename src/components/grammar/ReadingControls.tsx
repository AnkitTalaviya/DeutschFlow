import { useTranslation } from 'react-i18next';
import { X, Type } from 'lucide-react';

import type { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { cn } from '../../lib/utils';

interface ReadingControlsProps {
  prefs: ReadingPreferences;
  onChange: (patch: Partial<ReadingPreferences>) => void;
  onClose: () => void;
}

export function ReadingControls({ prefs, onChange, onClose }: ReadingControlsProps) {
  const { t } = useTranslation();
  return (
    <div className="rounded-[1.8rem] border border-df-line p-5 shadow-lg bg-df-s1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-df-tx2">
          <Type size={15} />
          <p className="text-sm font-black uppercase tracking-[0.2em]">{t('grammarTopic.readingSettings')}</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-xl bg-df-s2 p-2 text-df-tx3 text-df-tx2"
          aria-label="Close reading settings"
        >
          <X size={14} />
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Text size */}
        <div>
          <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx4">
            {t('grammarTopic.textSize')}
          </p>
          <div className="flex gap-2">
            {(['small', 'medium', 'large', 'xl'] as const).map((size) => {
              const label = { small: 'S', medium: 'M', large: 'L', xl: 'XL' }[size];
              return (
                <button
                  key={size}
                  onClick={() => onChange({ textSize: size })}
                  className={cn(
                    'flex-1 rounded-xl py-2 text-sm font-black transition-colors',
                    prefs.textSize === size
                      ? 'bg-df-coral text-white'
                      : 'bg-df-s2 text-df-tx2',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Line spacing */}
        <div>
          <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx4">
            {t('grammarTopic.lineSpacing')}
          </p>
          <div className="flex gap-2">
            {(['compact', 'comfortable', 'spacious'] as const).map((spacing) => {
              const label = t(`grammarTopic.spacing_${spacing}`, { defaultValue: spacing });
              return (
                <button
                  key={spacing}
                  onClick={() => onChange({ lineSpacing: spacing })}
                  className={cn(
                    'flex-1 rounded-xl py-2 text-[10px] font-black uppercase tracking-[0.12em] transition-colors',
                    prefs.lineSpacing === spacing
                      ? 'bg-df-coral text-white'
                      : 'bg-df-s2 text-df-tx2',
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggle switches */}
        <div className="space-y-2">
          {(
            [
              { key: 'showExamples' as const, label: t('grammarTopic.showExamples') },
              { key: 'showTranslations' as const, label: t('grammarTopic.showTranslations') },
            ]
          ).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => onChange({ [key]: !prefs[key] })}
              className="flex w-full items-center justify-between rounded-xl bg-df-s2 px-4 py-2.5"
            >
              <span className="text-sm font-bold text-df-tx2">{label}</span>
              <div
                className={cn(
                  'relative h-5 w-9 rounded-full transition-colors',
                  prefs[key] ? 'bg-df-coral' : 'bg-slate-300 dark:bg-slate-600',
                )}
              >
                <div
                  className={cn(
                    'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform',
                    prefs[key] ? 'left-5' : 'left-0.5',
                  )}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
