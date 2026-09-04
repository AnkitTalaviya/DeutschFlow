import { useTranslation } from 'react-i18next';
import { AlertTriangle, BookCheck, ChevronRight, Star } from 'lucide-react';

import { buildDisplayWord } from '../../lib/srs/defaults';
import { SRS_PRESET_KEY } from '../../lib/search/keys';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import type { AppView, SRSItem } from '../../types';
import type { GrammarProgressRecord } from '../../hooks/useGrammarProgress';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { PracticeConcept } from '../../lib/api/index.js';
import { conceptLabel } from '../../lib/learn/conceptLabels';

/**
 * This card named your weak words and shaky grammar topics and had not a
 * single clickable element in it — a diagnosis with no treatment. Every row is
 * now the way into fixing it: a word opens Wiederholen filtered to the cards
 * you keep getting wrong, a topic opens the lesson for it.
 */
export function WeakAreasCard({
  weakWords,
  weakGrammar,
  practiceConcepts = [],
  setView,
}: {
  weakWords: SRSItem[];
  weakGrammar: Array<GrammarProgressRecord & { topic: GrammarTopicDefinition | null }>;
  /**
   * Concepts ranked by decayed error memory. Preferred over `weakGrammar` when present,
   * because `weakGrammar` ranks on a BEST quiz score that never falls — score 90% once
   * and the old list believes you know Dativ forever.
   *
   * Optional and defaulted, so the card behaves exactly as before when the list is
   * empty: a new learner with no history, or any deploy where the backing migration
   * has not landed yet.
   */
  practiceConcepts?: PracticeConcept[];
  setView: (view: AppView) => void;
}) {
  const { t } = useTranslation();

  const stash = (key: string, value: string) => {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      /* private mode — the destination just opens unfiltered */
    }
  };

  const drillWeakWords = () => {
    stash(SRS_PRESET_KEY, 'learn_again');
    setView('srs');
  };

  const openTopic = (topicId: string) => {
    stash(GRAMMAR_TOPIC_ID_KEY, topicId);
    setView('grammar-topic');
  };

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
              <button
                key={item.id}
                type="button"
                onClick={drillWeakWords}
                className="flex w-full items-center justify-between gap-3 rounded-[1.3rem] bg-df-s2 px-4 py-3 text-left transition-colors bg-df-bg hover:bg-df-s3"
              >
                <div className="min-w-0">
                  <p className="truncate font-black text-df-tx">{buildDisplayWord(item.word, item.article)}</p>
                  <p className="truncate text-xs font-medium text-df-tx3">{item.translation}</p>
                </div>
                <span className="shrink-0 rounded-full bg-df-rose/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-df-rose dark:text-df-rose">
                  {t('weakAreas.misses', { count: item.mistakeCount ?? 0 })}
                </span>
              </button>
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
          {practiceConcepts.length > 0 ? (
            // Ranked by what the learner is still getting wrong, lately — mistakes from
            // quizzes and from conversation corrections, decayed so recent ones weigh
            // most. A concept with no lesson attached still opens the grammar library.
            practiceConcepts.map((entry) => (
              <button
                key={entry.concept}
                type="button"
                onClick={() => entry.topicId ? openTopic(entry.topicId) : setView('grammar-browser')}
                className="w-full rounded-[1.3rem] bg-df-s2 px-4 py-3 text-left transition-colors bg-df-bg hover:bg-df-s3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate font-black text-df-tx">
                    {conceptLabel(entry.concept)}
                  </p>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <ChevronRight size={15} className="text-df-tx4" />
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-df-tx3">
                  {t('weakAreas.recentMistakes', { count: entry.errorCount })}
                </p>
              </button>
            ))
          ) : weakGrammar.length > 0 ? (
            weakGrammar.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => openTopic(entry.topic?.id ?? entry.id)}
                className="w-full rounded-[1.3rem] bg-df-s2 px-4 py-3 text-left transition-colors bg-df-bg hover:bg-df-s3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="min-w-0 truncate font-black text-df-tx">
                    {entry.topic?.title ?? entry.id}
                  </p>
                  <span className="flex shrink-0 items-center gap-1.5">
                    {entry.difficult && <Star size={16} className="text-df-amber" fill="currentColor" />}
                    <ChevronRight size={15} className="text-df-tx4" />
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-df-tx3">
                  {entry.topic?.summary ?? t('weakAreas.openLibrary')}
                </p>
              </button>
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
