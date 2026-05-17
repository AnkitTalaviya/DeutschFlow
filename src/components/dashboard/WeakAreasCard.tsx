import { useTranslation } from 'react-i18next';
import { AlertTriangle, BookCheck, Star } from 'lucide-react';

import { buildDisplayWord } from '../../lib/srs/defaults';
import type { SRSItem } from '../../types';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';

export function WeakAreasCard({
  weakWords,
  weakGrammar,
}: {
  weakWords: SRSItem[];
  weakGrammar: Array<GrammarProgressRecord & { topic: GrammarTopicDefinition | null }>;
}) {
  const { t } = useTranslation();
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-rose-50 p-3 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
            <AlertTriangle size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('weakAreas.weakWords')}</p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white">{t('weakAreas.needsPass')}</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakWords.length > 0 ? (
            weakWords.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-[1.3rem] bg-slate-50 px-4 py-3 dark:bg-slate-950">
                <div>
                  <p className="font-black text-slate-900 dark:text-white">{buildDisplayWord(item.word, item.article)}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.translation}</p>
                </div>
                <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                  {t('weakAreas.misses', { count: item.mistakeCount ?? 0 })}
                </span>
              </div>
            ))
          ) : (
            <p className="rounded-[1.3rem] bg-slate-50 px-4 py-5 text-sm font-medium text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              {t('weakAreas.noClusters')}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
            <BookCheck size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('weakAreas.grammarWatchlist')}</p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white">{t('weakAreas.topicsToRevisit')}</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakGrammar.length > 0 ? (
            weakGrammar.map((entry) => (
              <div key={entry.id} className="rounded-[1.3rem] bg-slate-50 px-4 py-3 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-slate-900 dark:text-white">
                    {entry.topic?.title ?? entry.id}
                  </p>
                  {entry.difficult && <Star size={16} className="text-amber-500" fill="currentColor" />}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {entry.topic?.summary ?? t('weakAreas.openLibrary')}
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-[1.3rem] bg-slate-50 px-4 py-5 text-sm font-medium text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              {t('weakAreas.markDifficult')}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
