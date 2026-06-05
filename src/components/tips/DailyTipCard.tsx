import { useState } from 'react';
import { Bookmark, BookmarkCheck, RefreshCw, Share2, ThumbsDown, ThumbsUp, History, Sparkles, Lightbulb, Zap, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useDailyTip } from '../../hooks/useDailyTip';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { TIP_CATEGORY_META } from '../../types';
import type { AppView } from '../../types';
import { cn } from '../../lib/utils';

const APP_LINK = 'https://sprako-ai.vercel.app/';

type TFunction = (key: string, opts?: Record<string, unknown>) => string;

function buildShareText(tip: NonNullable<ReturnType<typeof useDailyTip>['tip']>, t: TFunction): string {
  const meta = TIP_CATEGORY_META[tip.category];
  const exLines = tip.examples
    .slice(0, 2)
    .map((e) => `  • ${e.german} → ${e.english}`)
    .join('\n');

  return [
    t('tips.shareHeader', { level: tip.level }),
    '',
    `${meta.emoji} ${tip.title}`,
    '',
    tip.tip,
    '',
    exLines ? `${t('tips.shareExamples')}\n${exLines}` : '',
    tip.memoryTrick ? `\n💡 ${tip.memoryTrick}` : '',
    '',
    t('tips.shareAppName'),
    APP_LINK,
  ]
    .filter((l) => l !== undefined)
    .join('\n')
    .trim();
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

function Skeleton() {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 animate-pulse">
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
    </div>
  );
}

export function DailyTipCard({ setView }: { setView: (v: AppView) => void }) {
  const { t } = useTranslation();
  const { tip, state, markHelpful, toggleSaved, regenerate } = useDailyTip();
  const { speak } = useSpeechSynthesis();
  const [sharing, setSharing] = useState(false);
  const [rateState, setRateState] = useState<'helpful' | 'not-helpful' | null>(
    tip?.helpful == null ? null : tip.helpful ? 'helpful' : 'not-helpful',
  );

  if (state === 'disabled') return null;
  if (state === 'loading' || state === 'generating') return <Skeleton />;

  if (state === 'no-ai') {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('tips.dailyTipLabel')}</p>
            <p className="text-sm font-black text-slate-900 dark:text-white">{t('tips.setupAiKey')}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!tip || state === 'error') return null;

  const meta = TIP_CATEGORY_META[tip.category];

  const isAudioCategory = tip.category === 'pronunciation' || tip.category === 'speaking' || tip.category === 'listening';

  const handleShare = async () => {
    const text = buildShareText(tip, t as TFunction);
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
        className="rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300 shrink-0">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('tips.dailyTip')}</p>
              <div className="mt-0.5 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                  {tip.level}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {meta.emoji} {meta.label}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setView('daily-tips')}
            className="shrink-0 rounded-2xl border border-slate-200 p-2 text-slate-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
            title={t('tips.viewTipHistory')}
          >
            <History size={16} />
          </button>
        </div>

        {/* Tip body */}
        <div className="px-5 space-y-4">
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

          {/* Examples */}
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

          {/* Memory trick */}
          {tip.memoryTrick && (
            <div className="flex gap-3 rounded-2xl bg-amber-50 px-4 py-3 dark:bg-amber-950/20">
              <Lightbulb size={16} className="text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">{t('tips.memoryTrick')}</p>
                <p className="text-xs font-medium text-amber-800 dark:text-amber-200 mt-1 leading-relaxed">{parseTipText(tip.memoryTrick, speak)}</p>
              </div>
            </div>
          )}

          {/* Pro tip */}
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

        {/* Footer actions */}
        <div className="flex items-center gap-2 p-5 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
          {/* Helpful */}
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

          {/* Save */}
          <button
            onClick={toggleSaved}
            className={cn(
              'rounded-2xl p-2 transition-colors',
              tip.saved
                ? 'text-indigo-600 dark:text-indigo-300'
                : 'text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300',
            )}
            title={tip.saved ? t('tips.removeBookmark') : t('tips.bookmark')}
          >
            {tip.saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="rounded-2xl p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors relative"
            title={t('tips.share')}
          >
            <Share2 size={18} />
            {sharing && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white dark:bg-white dark:text-slate-900">
                {t('tips.copied')}
              </span>
            )}
          </button>

          {/* Regenerate */}
          <button
            onClick={regenerate}
            className="rounded-2xl p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors"
            title={t('tips.newTip')}
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
