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
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-rose-50 p-3 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
            <AlertTriangle size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Weak Words</p>
            <h2 className="mt-1 text-lg font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Needs another pass</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakWords.length > 0 ? (
            weakWords.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-2xl bg-[#FAF6EC] px-4 py-3 dark:bg-[#0E2547]">
                <div>
                  <p className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">{buildDisplayWord(item.word, item.article)}</p>
                  <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{item.translation}</p>
                </div>
                <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                  {item.mistakeCount ?? 0} misses
                </span>
              </div>
            ))
          ) : (
            <p className="rounded-2xl bg-[#FAF6EC] px-4 py-5 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]">
              No obvious weak-card cluster right now. Your deck is balancing out nicely.
            </p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-amber-50 p-3 text-[#C9A24E] dark:bg-amber-950/40 dark:text-[#C9A24E]">
            <BookCheck size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Grammar Watchlist</p>
            <h2 className="mt-1 text-lg font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Topics to revisit</h2>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {weakGrammar.length > 0 ? (
            weakGrammar.map((entry) => (
              <div key={entry.id} className="rounded-2xl bg-[#FAF6EC] px-4 py-3 dark:bg-[#0E2547]">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                    {entry.topic?.title ?? entry.id}
                  </p>
                  {entry.difficult && <Star size={16} className="text-[#C9A24E]" fill="currentColor" />}
                </div>
                <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  {entry.topic?.summary ?? 'Open the grammar library to reload this backend topic.'}
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-2xl bg-[#FAF6EC] px-4 py-5 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]">
              Mark tricky grammar topics as difficult and they will appear here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
