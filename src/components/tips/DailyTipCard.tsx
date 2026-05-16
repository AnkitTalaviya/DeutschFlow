import { useState } from 'react';
import { Bookmark, BookmarkCheck, RefreshCw, Share2, ThumbsDown, ThumbsUp, History, Sparkles, Lightbulb, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDailyTip } from '../../hooks/useDailyTip';
import { TIP_CATEGORY_META } from '../../types';
import type { AppView } from '../../types';
import { cn } from '../../lib/utils';

const APP_LINK = 'https://deutschflow-ai.vercel.app/';

function buildShareText(tip: NonNullable<ReturnType<typeof useDailyTip>['tip']>): string {
  const meta = TIP_CATEGORY_META[tip.category];
  const exLines = tip.examples
    .slice(0, 2)
    .map((e) => `  • ${e.german} → ${e.english}`)
    .join('\n');

  return [
    `🇩🇪 Daily German Tip (${tip.level} level)`,
    '',
    `${meta.emoji} ${tip.title}`,
    '',
    tip.tip,
    '',
    exLines ? `Examples:\n${exLines}` : '',
    tip.memoryTrick ? `\n💡 ${tip.memoryTrick}` : '',
    '',
    `Learn German with DeutschFlow AI`,
    APP_LINK,
  ]
    .filter((l) => l !== undefined)
    .join('\n')
    .trim();
}

function Skeleton() {
  return (
    <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] space-y-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3 w-24 rounded bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
          <div className="h-5 w-48 rounded bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        <div className="h-3 w-5/6 rounded bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
        <div className="h-3 w-4/6 rounded bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)]" />
      </div>
    </div>
  );
}

export function DailyTipCard({ setView }: { setView: (v: AppView) => void }) {
  const { tip, state, markHelpful, toggleSaved, regenerate } = useDailyTip();
  const [sharing, setSharing] = useState(false);
  const [rateState, setRateState] = useState<'helpful' | 'not-helpful' | null>(
    tip?.helpful == null ? null : tip.helpful ? 'helpful' : 'not-helpful',
  );

  if (state === 'disabled') return null;
  if (state === 'loading' || state === 'generating') return <Skeleton />;

  if (state === 'no-ai') {
    return (
      <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E]">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Daily Tip</p>
            <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Set up your AI key to unlock daily tips</p>
          </div>
        </div>
      </div>
    );
  }

  if (!tip || state === 'error') return null;

  const meta = TIP_CATEGORY_META[tip.category];

  const handleShare = async () => {
    const text = buildShareText(tip);
    if (navigator.share) {
      try { await navigator.share({ title: tip.title, text }); } catch { /* dismissed */ }
    } else {
      setSharing(true);
      await navigator.clipboard.writeText(text).catch(() => undefined);
      setTimeout(() => setSharing(false), 2000);
    }
  };

  const handleRate = async (helpful: boolean) => {
    const next = helpful ? 'helpful' : 'not-helpful';
    setRateState(next);
    await markHelpful(helpful);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={tip.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E] shrink-0">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Today's Tip</p>
              <div className="mt-0.5 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(14,37,71,0.08)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                  {tip.level}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(14,37,71,0.06)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]">
                  {meta.emoji} {meta.label}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setView('daily-tips')}
            className="shrink-0 rounded-full border border-[rgba(14,37,71,0.10)] p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors"
            title="View tip history"
          >
            <History size={16} />
          </button>
        </div>

        {/* Tip body */}
        <div className="px-5 space-y-4">
          <h3 className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC] leading-snug">
            {tip.title}
          </h3>

          <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
            {tip.tip}
          </p>

          {/* Examples */}
          {tip.examples.length > 0 && (
            <div className="space-y-2">
              {tip.examples.map((ex, i) => (
                <div key={i} className="rounded-xl bg-[#FAF6EC] px-4 py-3 dark:bg-[rgba(250,246,236,0.05)]">
                  <p className="font-serif font-semibold text-[#0E2547] dark:text-[#FAF6EC] text-sm">{ex.german}</p>
                  <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] mt-0.5">{ex.english}</p>
                  {ex.note && (
                    <p className="text-[11px] font-bold text-[#C9A24E] mt-1">{ex.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Memory trick */}
          {tip.memoryTrick && (
            <div className="flex gap-3 rounded-xl bg-[rgba(201,162,78,0.10)] px-4 py-3 dark:bg-[rgba(201,162,78,0.15)]">
              <Lightbulb size={16} className="text-[#C9A24E] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A8842F] dark:text-[#C9A24E]">Memory Trick</p>
                <p className="text-xs font-medium text-[rgba(14,37,71,0.80)] dark:text-[rgba(250,246,236,0.80)] mt-1 leading-relaxed">{tip.memoryTrick}</p>
              </div>
            </div>
          )}

          {/* Pro tip */}
          {tip.proTip && (
            <div className="flex gap-3 rounded-xl bg-[rgba(14,37,71,0.05)] px-4 py-3 dark:bg-[rgba(250,246,236,0.05)]">
              <Zap size={16} className="text-[#0E2547] dark:text-[#C9A24E] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.55)] dark:text-[#C9A24E]">Pro Tip</p>
                <p className="text-xs font-medium text-[rgba(14,37,71,0.80)] dark:text-[rgba(250,246,236,0.80)] mt-1 leading-relaxed">{tip.proTip}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-2 p-5 pt-4 border-t border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] mt-4">
          {/* Helpful */}
          <button
            onClick={() => handleRate(true)}
            className={cn(
              'flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition-colors',
              rateState === 'helpful'
                ? 'bg-[rgba(59,122,77,0.12)] text-[#3B7A4D] dark:bg-[rgba(59,122,77,0.20)] dark:text-[#5BAF75]'
                : 'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.55)] hover:bg-[rgba(59,122,77,0.08)] hover:text-[#3B7A4D] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]',
            )}
          >
            <ThumbsUp size={13} />
            <span>Helpful</span>
          </button>
          <button
            onClick={() => handleRate(false)}
            className={cn(
              'flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition-colors',
              rateState === 'not-helpful'
                ? 'bg-[rgba(179,35,42,0.10)] text-[#B3232A] dark:bg-[rgba(179,35,42,0.15)] dark:text-[#E05A62]'
                : 'bg-[rgba(14,37,71,0.06)] text-[rgba(14,37,71,0.55)] hover:bg-[rgba(179,35,42,0.06)] hover:text-[#B3232A] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]',
            )}
          >
            <ThumbsDown size={13} />
          </button>

          <div className="flex-1" />

          {/* Save */}
          <button
            onClick={toggleSaved}
            className={cn(
              'rounded-full p-2 transition-colors',
              tip.saved
                ? 'text-[#C9A24E]'
                : 'text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E]',
            )}
            title={tip.saved ? 'Remove bookmark' : 'Bookmark'}
          >
            {tip.saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="rounded-full p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors relative"
            title="Share"
          >
            <Share2 size={18} />
            {sharing && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0E2547] px-2 py-1 text-[10px] font-bold text-white dark:bg-[#FAF6EC] dark:text-[#0E2547]">
                Copied!
              </span>
            )}
          </button>

          {/* Regenerate */}
          <button
            onClick={regenerate}
            className="rounded-full p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors"
            title="New tip"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
