import { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Lightbulb, RefreshCw, Share2, ThumbsDown, ThumbsUp, X, Zap, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDailyTip } from '../../hooks/useDailyTip';
import { TIP_CATEGORY_META } from '../../types';
import type { AppView } from '../../types';
import { cn } from '../../lib/utils';
import { modalRegistry } from '../../lib/navigation/modalRegistry';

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
    exLines ? `\nExamples:\n${exLines}` : '',
    tip.memoryTrick ? `\n💡 ${tip.memoryTrick}` : '',
    '',
    `Learn German with DeutschFlow AI\n${APP_LINK}`,
  ].join('\n').trim();
}

function TipModal({
  onClose,
  setView,
}: {
  onClose: () => void;
  setView: (v: AppView) => void;
}) {
  const { tip, state, markHelpful, toggleSaved, regenerate } = useDailyTip();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  const [sharing, setSharing] = useState(false);
  const [rateState, setRateState] = useState<'helpful' | 'not-helpful' | null>(
    tip?.helpful == null ? null : tip.helpful ? 'helpful' : 'not-helpful',
  );

  const handleShare = async () => {
    if (!tip) return;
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
    setRateState(helpful ? 'helpful' : 'not-helpful');
    await markHelpful(helpful);
  };

  const meta = tip ? TIP_CATEGORY_META[tip.category] : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center p-4 pb-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] sm:pb-4"
      style={{ backgroundColor: 'rgba(14,37,71,0.55)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#16315A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Loading / no-AI states */}
        {(state === 'loading' || state === 'generating') && (
          <div className="p-6 space-y-4 animate-pulse">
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
            <p className="text-xs text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] text-center pt-1">
              {state === 'generating' ? 'Generating your tip…' : 'Loading…'}
            </p>
          </div>
        )}

        {state === 'no-ai' && (
          <div className="p-6 text-center space-y-3">
            <p className="text-3xl">✨</p>
            <p className="font-serif font-semibold text-[#0E2547] dark:text-[#FAF6EC]">AI key needed</p>
            <p className="text-sm text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Set up a Gemini API key to unlock daily tips.
            </p>
            <button
              onClick={() => { onClose(); setView('profile'); }}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0E2547] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              Go to Settings
            </button>
          </div>
        )}

        {tip && meta && (state === 'ready') && (
          <>
            {/* Header */}
            <div className="flex items-start gap-3 p-5 pb-3 pr-12">
              <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E] shrink-0">
                <Lightbulb size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                    {tip.level}
                  </span>
                  <span className="rounded-full bg-[rgba(14,37,71,0.06)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]">
                    {meta.emoji} {meta.label}
                  </span>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Today's Tip</p>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 space-y-4 max-h-[55vh] overflow-y-auto pb-2">
              <h3 className="font-serif text-xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC] leading-snug">
                {tip.title}
              </h3>

              <p className="text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
                {tip.tip}
              </p>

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

              {tip.memoryTrick && (
                <div className="flex gap-3 rounded-xl bg-[rgba(201,162,78,0.10)] px-4 py-3 dark:bg-[rgba(201,162,78,0.15)]">
                  <Lightbulb size={16} className="text-[#C9A24E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A8842F] dark:text-[#C9A24E]">Memory Trick</p>
                    <p className="text-xs font-medium text-[rgba(14,37,71,0.80)] dark:text-[rgba(250,246,236,0.80)] mt-1 leading-relaxed">{tip.memoryTrick}</p>
                  </div>
                </div>
              )}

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

            {/* Footer */}
            <div className="flex items-center gap-2 px-5 py-4 border-t border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] mt-2">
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

              <button
                onClick={() => { onClose(); setView('daily-tips'); }}
                className="rounded-full p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors"
                title="View history"
              >
                <History size={18} />
              </button>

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

              <button
                onClick={handleShare}
                className="relative rounded-full p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors"
                title="Share"
              >
                <Share2 size={18} />
                {sharing && (
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0E2547] px-2 py-1 text-[10px] font-bold text-white dark:bg-[#FAF6EC] dark:text-[#0E2547]">
                    Copied!
                  </span>
                )}
              </button>

              <button
                onClick={regenerate}
                className="rounded-full p-2 text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E] transition-colors"
                title="New tip"
              >
                <RefreshCw size={18} />
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export function DailyTipBubble({ setView }: { setView: (v: AppView) => void }) {
  const { tip, state } = useDailyTip();
  const [open, setOpen] = useState(false);

  const isReady = state === 'ready' && tip != null;
  const isLoading = state === 'loading' || state === 'generating';

  if (state === 'disabled') return null;

  useEffect(() => {
    if (!open) return;
    return modalRegistry.push(() => {
      setOpen(false);
      return true;
    });
  }, [open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Today's German tip"
        className={cn(
          'fixed z-[75] flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-all active:scale-95',
          'bottom-[calc(4rem+env(safe-area-inset-bottom)+1rem)] right-4',
          'bg-[#C9A24E] text-[#0E2547]',
          'hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#C9A24E]/25',
        )}
      >
        <Lightbulb size={20} />

        {isReady && (
          <span className="absolute inset-0 rounded-2xl animate-ping bg-[#C9A24E] opacity-30 pointer-events-none" />
        )}

        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#A8842F]/60">
            <span className="h-4 w-4 rounded-full border-2 border-[#FAF6EC]/30 border-t-[#FAF6EC] animate-spin" />
          </span>
        )}

        {isReady && tip?.saved && (
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#3B7A4D] ring-2 ring-white dark:ring-[#0E2547]" />
        )}
      </button>

      <AnimatePresence>
        {open && <TipModal onClose={handleClose} setView={setView} />}
      </AnimatePresence>
    </>
  );
}
