import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Database, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

interface FlashcardSourceSelectorProps {
  source: 'static' | 'ai';
  onSourceChange: (source: 'static' | 'ai') => void;
  aiConnected: boolean;
  onOpenSetup: () => void;
}

export function FlashcardSourceSelector({ source, onSourceChange, aiConnected, onOpenSetup }: FlashcardSourceSelectorProps) {
  const { t } = useTranslation();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        onClick={() => onSourceChange('static')}
        className={clsx(
          "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
          source === 'static'
            ? "border-df-coral bg-df-coral/10 ring-1 ring-indigo-600 dark:border-df-coral dark:ring-indigo-500"
            : "border-df-line hover:border-df-line bg-df-s1 dark:hover:border-df-line"
        )}
      >
        <div className={clsx("rounded-lg p-2", source === 'static' ? "bg-df-coral/10 text-df-coral dark:text-df-coral" : "bg-df-s2 text-df-tx3")}>
          <Database size={18} />
        </div>
        <div>
          <h4 className={clsx("text-sm font-bold", source === 'static' ? "text-df-coral" : "text-df-tx")}>
            {t('srs.preGenDeck')}
          </h4>
          <p className={clsx("mt-1 text-xs", source === 'static' ? "text-df-coral dark:text-df-coral" : "text-df-tx3")}>
            {t('srs.preGenDesc')}
          </p>
        </div>
      </button>

      <button
        onClick={() => {
          if (!aiConnected) {
            onOpenSetup();
            return;
          }
          onSourceChange('ai');
        }}
        className={clsx(
          "relative flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all overflow-hidden",
          source === 'ai'
            ? "border-df-coral bg-df-coral/10 ring-1 ring-indigo-600 dark:border-df-coral dark:ring-indigo-500"
            : "border-df-line hover:border-df-line bg-df-s1 dark:hover:border-df-line"
        )}
      >
        {!aiConnected && (
          <div className="absolute inset-0 bg-df-s2/50 backdrop-blur-[1px] bg-df-bg/50 z-10 flex flex-col items-center justify-center p-4 text-center">
             <p className="text-xs font-bold text-df-tx2 mb-1">{t('srs.aiLocked')}</p>
             <p className="text-[10px] text-df-tx3">{t('srs.clickToAddGeminiKey')}</p>
          </div>
        )}
        <div className={clsx("rounded-lg p-2", source === 'ai' ? "bg-df-coral/10 text-df-coral dark:text-df-coral" : "bg-df-s2 text-df-tx3")}>
          <Sparkles size={18} />
        </div>
        <div>
          <h4 className={clsx("text-sm font-bold", source === 'ai' ? "text-df-coral" : "text-df-tx")}>
            {t('srs.generateWithAI')}
          </h4>
          <p className={clsx("mt-1 text-xs", source === 'ai' ? "text-df-coral dark:text-df-coral" : "text-df-tx3")}>
            {t('srs.aiGenDesc')}
          </p>
        </div>
      </button>
    </div>
  );
}
