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
      <div className="rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-df-rose/10 p-3 text-df-rose dark:text-df-rose">
            <AlertTriangle size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('weakAreas.weakWords')}</p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-df-tx">{t('weakAreas.needsPass')}</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakWords.length > 0 ? (
            weakWords.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-[1.3rem] bg-df-s2 px-4 py-3 bg-df-bg">
                <div>
                  <p className="font-black text-df-tx">{buildDisplayWord(item.word, item.article)}</p>
                  <p className="text-xs font-medium text-df-tx3">{item.translation}</p>
                </div>
                <span className="rounded-full bg-df-rose/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-df-rose dark:text-df-rose">
                  {t('weakAreas.misses', { count: item.mistakeCount ?? 0 })}
                </span>
              </div>
            ))
          ) : (
            <p className="rounded-[1.3rem] bg-df-s2 px-4 py-5 text-sm font-medium text-df-tx3 bg-df-bg">
              {t('weakAreas.noClusters')}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-df-amber/10 p-3 text-df-amber dark:text-df-amber">
            <BookCheck size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('weakAreas.grammarWatchlist')}</p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-df-tx">{t('weakAreas.topicsToRevisit')}</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakGrammar.length > 0 ? (
            weakGrammar.map((entry) => (
              <div key={entry.id} className="rounded-[1.3rem] bg-df-s2 px-4 py-3 bg-df-bg">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black text-df-tx">
                    {entry.topic?.title ?? entry.id}
                  </p>
                  {entry.difficult && <Star size={16} className="text-df-amber" fill="currentColor" />}
                </div>
                <p className="mt-1 text-xs font-medium text-df-tx3">
                  {entry.topic?.summary ?? t('weakAreas.openLibrary')}
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-[1.3rem] bg-df-s2 px-4 py-5 text-sm font-medium text-df-tx3 bg-df-bg">
              {t('weakAreas.markDifficult')}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
