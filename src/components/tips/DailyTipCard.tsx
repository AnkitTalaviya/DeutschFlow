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
        className="inline-flex items-center gap-0.5 mx-0.5 rounded-md bg-df-s2 px-1.5 py-0.5 font-mono text-xs font-bold text-df-tx bg-df-s3 text-df-tx2 hover:bg-df-coral/10 hover:text-df-coral dark:hover:bg-df-coral/10 dark:hover:text-df-coral transition-colors"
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
    <div className="rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1 space-y-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-2xl bg-df-s2" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3 w-24 rounded bg-df-s2" />
          <div className="h-5 w-48 rounded bg-df-s2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-df-s2" />
        <div className="h-3 w-5/6 rounded bg-df-s2" />
        <div className="h-3 w-4/6 rounded bg-df-s2" />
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
      <div className="rounded-[2rem] border border-dashed border-df-line p-5 bg-df-s1">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-df-coral/10 p-3 text-df-coral dark:text-df-coral">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('tips.dailyTipLabel')}</p>
            <p className="text-sm font-black text-df-tx">{t('tips.setupAiKey')}</p>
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
        className="rounded-[2rem] border border-df-line shadow-sm bg-df-s1 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="rounded-2xl bg-df-coral/10 p-3 text-df-coral dark:text-df-coral shrink-0">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('tips.dailyTip')}</p>
              <div className="mt-0.5 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-df-coral/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-df-coral dark:text-df-coral">
                  {tip.level}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-df-s2 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-df-tx2">
                  {meta.emoji} {meta.label}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setView('daily-tips')}
            className="shrink-0 rounded-2xl border border-df-line p-2 text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-colors"
            title={t('tips.viewTipHistory')}
          >
            <History size={16} />
          </button>
        </div>

        {/* Tip body */}
        <div className="px-5 space-y-4">
          <div className="flex items-start gap-2">
            <h3 className="text-xl font-black tracking-tight text-df-tx leading-snug flex-1">
              {tip.title}
            </h3>
            {isAudioCategory && (
              <button
                onClick={() => speak(tip.title)}
                className="shrink-0 mt-0.5 rounded-xl p-1.5 text-df-tx4 hover:text-df-rose dark:hover:text-df-rose transition-colors"
                title="Hear pronunciation"
              >
                <Volume2 size={16} />
              </button>
            )}
          </div>

          <p className="text-sm font-medium leading-relaxed text-df-tx2">
            {parseTipText(tip.tip, speak)}
          </p>

          {/* Examples */}
          {tip.examples.length > 0 && (
            <div className="space-y-2">
              {tip.examples.map((ex, i) => (
                <div key={i} className="rounded-2xl bg-df-s2 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-black text-df-tx text-sm">{ex.german}</p>
                    <button
                      onClick={() => speak(ex.german)}
                      className="shrink-0 rounded-xl p-1.5 text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-colors"
                      title="Hear pronunciation"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  <p className="text-xs font-medium text-df-tx3 mt-0.5">{ex.english}</p>
                  {ex.note && (
                    <p className="text-[11px] font-bold text-df-coral dark:text-df-coral mt-1">{ex.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Memory trick */}
          {tip.memoryTrick && (
            <div className="flex gap-3 rounded-2xl bg-df-amber/10 px-4 py-3">
              <Lightbulb size={16} className="text-df-amber dark:text-df-amber shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-df-amber">{t('tips.memoryTrick')}</p>
                <p className="text-xs font-medium text-df-amber mt-1 leading-relaxed">{parseTipText(tip.memoryTrick, speak)}</p>
              </div>
            </div>
          )}

          {/* Pro tip */}
          {tip.proTip && (
            <div className="flex gap-3 rounded-2xl bg-df-coral/10 px-4 py-3">
              <Zap size={16} className="text-df-coral dark:text-df-coral shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-df-coral">{t('tips.proTip')}</p>
                <p className="text-xs font-medium text-df-coral mt-1 leading-relaxed">{parseTipText(tip.proTip, speak)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-2 p-5 pt-4 border-t border-df-line mt-4">
          {/* Helpful */}
          <button
            onClick={() => handleRate(true)}
            className={cn(
              'flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-black transition-colors',
              rateState === 'helpful'
                ? 'bg-df-mint/10 text-df-mint dark:text-df-mint'
                : 'bg-df-s2 text-df-tx3 hover:bg-df-mint/10 hover:text-df-mint',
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
                ? 'bg-df-rose/10 text-df-rose dark:text-df-rose'
                : 'bg-df-s2 text-df-tx3 hover:bg-df-rose/10 hover:text-df-rose',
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
                ? 'text-df-coral'
                : 'text-df-tx4 hover:text-df-coral dark:hover:text-df-coral',
            )}
            title={tip.saved ? t('tips.removeBookmark') : t('tips.bookmark')}
          >
            {tip.saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="rounded-2xl p-2 text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-colors relative"
            title={t('tips.share')}
          >
            <Share2 size={18} />
            {sharing && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-df-s1 px-2 py-1 text-[10px] font-bold text-white dark:bg-white dark:text-df-tx">
                {t('tips.copied')}
              </span>
            )}
          </button>

          {/* Regenerate */}
          <button
            onClick={regenerate}
            className="rounded-2xl p-2 text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-colors"
            title={t('tips.newTip')}
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
