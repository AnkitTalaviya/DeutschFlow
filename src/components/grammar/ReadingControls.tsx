import { X, Type } from 'lucide-react';

import type { ReadingPreferences } from '../../hooks/useReadingPreferences';
import { cn } from '../../lib/utils';

interface ReadingControlsProps {
  prefs: ReadingPreferences;
  onChange: (patch: Partial<ReadingPreferences>) => void;
  onClose: () => void;
}

export function ReadingControls({ prefs, onChange, onClose }: ReadingControlsProps) {
  return (
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 shadow-lg dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#0E2547] dark:text-[#FAF6EC]">
          <Type size={15} />
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Reading settings</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-full border border-[rgba(14,37,71,0.10)] w-8 h-8 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          aria-label="Close reading settings"
        >
          <X size={14} />
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Text size */}
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            Text size
          </p>
          <div className="flex gap-2">
            {(['small', 'medium', 'large', 'xl'] as const).map((size) => {
              const label = { small: 'S', medium: 'M', large: 'L', xl: 'XL' }[size];
              return (
                <button
                  key={size}
                  onClick={() => onChange({ textSize: size })}
                  className={cn(
                    'flex-1 rounded-xl py-2 text-sm font-bold transition-colors',
                    prefs.textSize === size
                      ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
                      : 'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.70)]',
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
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            Line spacing
          </p>
          <div className="flex gap-2">
            {(['compact', 'comfortable', 'spacious'] as const).map((spacing) => {
              const label = { compact: 'Compact', comfortable: 'Normal', spacious: 'Wide' }[spacing];
              return (
                <button
                  key={spacing}
                  onClick={() => onChange({ lineSpacing: spacing })}
                  className={cn(
                    'flex-1 rounded-xl py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors',
                    prefs.lineSpacing === spacing
                      ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
                      : 'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.70)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.70)]',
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
              { key: 'showExamples', label: 'Show examples' },
              { key: 'showTranslations', label: 'Show English translations' },
            ] as const
          ).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => onChange({ [key]: !prefs[key] })}
              className="flex w-full items-center justify-between rounded-xl bg-[rgba(14,37,71,0.04)] px-4 py-2.5 dark:bg-[rgba(250,246,236,0.05)]"
            >
              <span className="text-sm font-medium text-[#0E2547] dark:text-[#FAF6EC]">{label}</span>
              <div
                className={cn(
                  'relative h-5 w-9 rounded-full transition-colors',
                  prefs[key] ? 'bg-[#0E2547] dark:bg-[#C9A24E]' : 'bg-[rgba(14,37,71,0.20)] dark:bg-[rgba(250,246,236,0.20)]',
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
