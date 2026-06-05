import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bookmark, BookmarkCheck, Lightbulb, RefreshCw, Share2, ThumbsDown, ThumbsUp, X, Zap, History, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDailyTip } from '../../hooks/useDailyTip';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { TIP_CATEGORY_META } from '../../types';
import type { AppView } from '../../types';
import { cn } from '../../lib/utils';
import { modalRegistry } from '../../lib/navigation/modalRegistry';

const APP_LINK = 'https://sprako-ai.vercel.app/';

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
    `Learn German with Sprako AI\n${APP_LINK}`,
  ].join('\n').trim();
}

function parseTipText(text: string, onSpeak: (w: string) => void) {
  const segments = text.split(/`([^`]+)`/);
  return segments.map((seg, i) =>
    i % 2 === 1 ? (
      <button
        key={i}
        type="button"
        onClick={() => onSpeak(seg)}
        title={`Hear: ${seg}`}
        className="inline-flex items-center gap-0.5 mx-0.5 rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-200 hover:bg-indigo-50 hover:text-indigo-700 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300 transition-colors"
      >
        {seg} <Volume2 size={9} className="opacity-50" />
      </button>
    ) : (
      <span key={i}>{seg}</span>
    )
  );
}

function TipModal({
  onClose,
  setView,
}: {
  onClose: () => void;
  setView: (v: AppView) => void;
}) {
  const { t } = useTranslation();
  const { tip, state, markHelpful, toggleSaved, regenerate } = useDailyTip();
  const { speak } = useSpeechSynthesis();

  // Lock body scroll while modal is mounted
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
  const isAudioCategory = tip?.category === 'pronunciation' || tip?.category === 'speaking' || tip?.category === 'listening';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center p-4 pb-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] sm:pb-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        className="relative w-full max-w-md rounded-[2rem] bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-2xl p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Loading / no-AI states */}
        {(state === 'loading' || state === 'generating') && (
          <div className="p-6 space-y-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl bg-slate-100 dark:bg-slate-800" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-24 rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-5 w-48 rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800" />
              <div className="h-3 w-5/6 rounded bg-slate-100 dark:bg-slate-800" />
              <div className="h-3 w-4/6 rounded bg-slate-100 dark:bg-slate-800" />
            </div>
            <p className="text-xs text-slate-400 text-center pt-1">
              {state === 'generating' ? t('tips.generating') : t('tips.loading')}
            </p>
          </div>
        )}

        {state === 'no-ai' && (
          <div className="p-6 text-center space-y-3">
            <p className="text-3xl">✨</p>
            <p className="font-black text-slate-900 dark:text-white">{t('tips.aiKeyNeeded')}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t('tips.aiKeyDesc')}
            </p>
            <button
              onClick={() => { onClose(); setView('profile'); }}
              className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white"
            >
              {t('tips.goToSettings')}
            </button>
          </div>
        )}

        {tip && meta && (state === 'ready') && (
          <>
            {/* Header */}
            <div className="flex items-start gap-3 p-5 pb-3 pr-12">
              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300 shrink-0">
                <Lightbulb size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                    {tip.level}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {meta.emoji} {meta.label}
                  </span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('tips.dailyTip')}</p>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 space-y-4 max-h-[55vh] overflow-y-auto pb-2">
              <div className="flex items-start gap-2">
                <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white leading-snug flex-1">
                  {tip.title}
                </h3>
                {isAudioCategory && (
                  <button
                    onClick={() => speak(tip.title)}
                    className="shrink-0 mt-0.5 rounded-xl p-1.5 text-slate-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-400 transition-colors"
                    title="Hear pronunciation"
                  >
                    <Volume2 size={16} />
                  </button>
                )}
              </div>

              <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                {parseTipText(tip.tip, speak)}
              </p>

              {tip.examples.length > 0 && (
                <div className="space-y-2">
                  {tip.examples.map((ex, i) => (
                    <div key={i} className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-black text-slate-900 dark:text-white text-sm">{ex.german}</p>
                        <button
                          onClick={() => speak(ex.german)}
                          className="shrink-0 rounded-xl p-1.5 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
                          title="Hear pronunciation"
                        >
                          <Volume2 size={14} />
                        </button>
                      </div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">{ex.english}</p>
                      {ex.note && (
                        <p className="text-[11px] font-bold text-indigo-500 dark:text-indigo-300 mt-1">{ex.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {tip.memoryTrick && (
                <div className="flex gap-3 rounded-2xl bg-amber-50 px-4 py-3 dark:bg-amber-950/20">
                  <Lightbulb size={16} className="text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">{t('tips.memoryTrick')}</p>
                    <p className="text-xs font-medium text-amber-800 dark:text-amber-200 mt-1 leading-relaxed">{parseTipText(tip.memoryTrick, speak)}</p>
                  </div>
                </div>
              )}

              {tip.proTip && (
                <div className="flex gap-3 rounded-2xl bg-indigo-50 px-4 py-3 dark:bg-indigo-950/20">
                  <Zap size={16} className="text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{t('tips.proTip')}</p>
                    <p className="text-xs font-medium text-indigo-800 dark:text-indigo-200 mt-1 leading-relaxed">{parseTipText(tip.proTip, speak)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-2 px-5 py-4 border-t border-slate-100 dark:border-slate-800 mt-2">
              <button
                onClick={() => handleRate(true)}
                className={cn(
                  'flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-black transition-colors',
                  rateState === 'helpful'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 dark:bg-slate-800 dark:text-slate-400',
                )}
              >
                <ThumbsUp size={13} />
                <span>{t('tips.helpful')}</span>
              </button>
              <button
                onClick={() => handleRate(false)}
                className={cn(
                  'flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-black transition-colors',
                  rateState === 'not-helpful'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-800 dark:text-slate-400',
                )}
              >
                <ThumbsDown size={13} />
              </button>

              <div className="flex-1" />

              <button
                onClick={() => { onClose(); setView('daily-tips'); }}
                className="rounded-2xl p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
                title="View history"
              >
                <History size={18} />
              </button>

              <button
                onClick={toggleSaved}
                className={cn(
                  'rounded-2xl p-2 transition-colors',
                  tip.saved
                    ? 'text-indigo-600 dark:text-indigo-300'
                    : 'text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300',
                )}
                title={tip.saved ? 'Remove bookmark' : 'Bookmark'}
              >
                {tip.saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              </button>

              <button
                onClick={handleShare}
                className="relative rounded-2xl p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
                title="Share"
              >
                <Share2 size={18} />
                {sharing && (
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white dark:bg-white dark:text-slate-900">
                    {t('tips.copied')}
                  </span>
                )}
              </button>

              <button
                onClick={regenerate}
                className="rounded-2xl p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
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

  // Don't render bubble when tips are disabled or there's an error with no content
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
          // Position: bottom-right, above the nav bar
          'bottom-[calc(4rem+env(safe-area-inset-bottom)+1rem)] right-4',
          // Colours
          'bg-indigo-600 text-white dark:bg-indigo-500',
          // Lift on hover
          'hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/25',
        )}
      >
        <Lightbulb size={20} />

        {/* Pulse ring when a tip is freshly ready and unread */}
        {isReady && (
          <span className="absolute inset-0 rounded-2xl animate-ping bg-indigo-400 opacity-30 pointer-events-none" />
        )}

        {/* Loading spinner overlay */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-indigo-700/60">
            <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          </span>
        )}

        {/* Green dot when tip is saved */}
        {isReady && tip?.saved && (
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-slate-900" />
        )}
      </button>

      <AnimatePresence>
        {open && <TipModal onClose={handleClose} setView={setView} />}
      </AnimatePresence>
    </>
  );
}
