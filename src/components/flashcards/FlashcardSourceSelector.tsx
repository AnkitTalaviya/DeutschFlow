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
            ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-indigo-950/30 dark:ring-indigo-500"
            : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
        )}
      >
        <div className={clsx("rounded-lg p-2", source === 'static' ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400")}>
          <Database size={18} />
        </div>
        <div>
          <h4 className={clsx("text-sm font-bold", source === 'static' ? "text-indigo-900 dark:text-indigo-100" : "text-slate-900 dark:text-white")}>
            {t('srs.preGenDeck')}
          </h4>
          <p className={clsx("mt-1 text-xs", source === 'static' ? "text-indigo-700 dark:text-indigo-300" : "text-slate-500 dark:text-slate-400")}>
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
            ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:border-indigo-500 dark:bg-indigo-950/30 dark:ring-indigo-500"
            : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
        )}
      >
        {!aiConnected && (
          <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-[1px] dark:bg-slate-950/50 z-10 flex flex-col items-center justify-center p-4 text-center">
             <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">{t('srs.aiLocked')}</p>
             <p className="text-[10px] text-slate-500 dark:text-slate-400">{t('srs.clickToAddGeminiKey')}</p>
          </div>
        )}
        <div className={clsx("rounded-lg p-2", source === 'ai' ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400")}>
          <Sparkles size={18} />
        </div>
        <div>
          <h4 className={clsx("text-sm font-bold", source === 'ai' ? "text-indigo-900 dark:text-indigo-100" : "text-slate-900 dark:text-white")}>
            {t('srs.generateWithAI')}
          </h4>
          <p className={clsx("mt-1 text-xs", source === 'ai' ? "text-indigo-700 dark:text-indigo-300" : "text-slate-500 dark:text-slate-400")}>
            {t('srs.aiGenDesc')}
          </p>
        </div>
      </button>
    </div>
  );
}
