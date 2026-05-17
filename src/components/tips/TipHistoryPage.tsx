import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Bookmark, BookmarkCheck, ChevronRight, Filter, Lightbulb, Share2, ThumbsDown, ThumbsUp, X, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../hooks/useAuth';
import { fetchTipHistory } from '../../hooks/useDailyTip';
import { COLLECTIONS, DATABASE_ID, databases } from '../../lib/appwrite';
import { TIP_CATEGORY_META } from '../../types';
import type { DailyTip } from '../../types';
import { cn } from '../../lib/utils';

const APP_LINK = 'https://deutschflow-ai.vercel.app/';

function buildShareText(tip: DailyTip): string {
  const meta = TIP_CATEGORY_META[tip.category];
  const exLines = tip.examples.slice(0, 2).map((e) => `  • ${e.german} → ${e.english}`).join('\n');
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

// ── Full-tip modal ────────────────────────────────────────────────────────────

function TipDetailModal({
  tip,
  onClose,
  onToggleSave,
}: {
  tip: DailyTip;
  onClose: () => void;
  onToggleSave: (id: string, saved: boolean) => void;
}) {
  const { t } = useTranslation();
  const meta = TIP_CATEGORY_META[tip.category];
  const [saved, setSaved] = useState(tip.saved);
  const [rateState, setRateState] = useState<'helpful' | 'not-helpful' | null>(
    tip.helpful == null ? null : tip.helpful ? 'helpful' : 'not-helpful',
  );
  const [sharing, setSharing] = useState(false);

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleToggleSave = async () => {
    const next = !saved;
    setSaved(next);
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.dailyTips,
      documentId: tip.id,
      data: { saved: next },
    });
    onToggleSave(tip.id, next);
  };

  const handleRate = async (helpful: boolean) => {
    setRateState(helpful ? 'helpful' : 'not-helpful');
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.dailyTips,
      documentId: tip.id,
      data: { helpful },
    });
  };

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
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-2xl p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-start gap-3 p-5 pb-3 pr-12">
          <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300 shrink-0">
            <Lightbulb size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {new Date(tip.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
                {tip.level}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {meta.emoji} {meta.label}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 space-y-4 max-h-[55vh] overflow-y-auto pb-2">
          <h3 className="text-xl font-black tracking-tight text-slate-950 dark:text-white leading-snug">
            {tip.title}
          </h3>

          <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">
            {tip.tip}
          </p>

          {tip.examples.length > 0 && (
            <div className="space-y-2">
              {tip.examples.map((ex, i) => (
                <div key={i} className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
                  <p className="font-black text-slate-900 dark:text-white text-sm">{ex.german}</p>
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
                <p className="text-xs font-medium text-amber-800 dark:text-amber-200 mt-1 leading-relaxed">{tip.memoryTrick}</p>
              </div>
            </div>
          )}

          {tip.proTip && (
            <div className="flex gap-3 rounded-2xl bg-indigo-50 px-4 py-3 dark:bg-indigo-950/20">
              <Zap size={16} className="text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{t('tips.proTip')}</p>
                <p className="text-xs font-medium text-indigo-800 dark:text-indigo-200 mt-1 leading-relaxed">{tip.proTip}</p>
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
            onClick={handleToggleSave}
            className={cn(
              'rounded-2xl p-2 transition-colors',
              saved
                ? 'text-indigo-600 dark:text-indigo-300'
                : 'text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300',
            )}
            title={saved ? 'Remove bookmark' : 'Bookmark'}
          >
            {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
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
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Compact row ───────────────────────────────────────────────────────────────

function TipRow({ tip, onClick }: { tip: DailyTip; onClick: () => void }) {
  const meta = TIP_CATEGORY_META[tip.category];

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 text-left rounded-2xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-colors"
    >
      {/* Category emoji pill */}
      <span className="shrink-0 text-base">{meta.emoji}</span>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black text-slate-900 dark:text-white truncate">{tip.title}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-0.5">
          {new Date(tip.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          {' · '}{tip.level}
          {' · '}{meta.label}
        </p>
      </div>

      {/* Saved indicator */}
      {tip.saved && (
        <BookmarkCheck size={15} className="shrink-0 text-indigo-500 dark:text-indigo-300" />
      )}

      <ChevronRight size={15} className="shrink-0 text-slate-300 dark:text-slate-600" />
    </motion.button>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function TipHistoryPage({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [tips, setTips] = useState<DailyTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [selected, setSelected] = useState<DailyTip | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetchTipHistory(user.uid, bookmarkedOnly)
      .then(setTips)
      .finally(() => setLoading(false));
  }, [user?.uid, bookmarkedOnly]);

  const handleToggleSave = (id: string, saved: boolean) => {
    setTips((prev) => {
      const updated = prev.map((t) => t.id === id ? { ...t, saved } : t);
      if (bookmarkedOnly) return updated.filter((t) => t.saved);
      return updated;
    });
    // Keep selected in sync
    setSelected((prev) => prev?.id === id ? { ...prev, saved } : prev);
  };

  return (
    <>
      <div className="max-w-lg mx-auto space-y-4 pt-2 px-1 pb-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-2xl bg-white border border-slate-200 p-2.5 text-slate-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{t('tips.historyTitle')}</h1>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{t('tips.historySubtitle')}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {[
            { id: false, label: t('tips.allTips') },
            { id: true, label: `🔖 ${t('tips.saved')}` },
          ].map(({ id, label }) => (
            <button
              key={String(id)}
              onClick={() => setBookmarkedOnly(id)}
              className={cn(
                'flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-black transition-colors',
                bookmarkedOnly === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300',
              )}
            >
              {label}
            </button>
          ))}
          <div className="flex-1 flex justify-end items-center gap-1.5">
            <Filter size={13} className="text-slate-400" />
            <span className="text-xs font-bold text-slate-400">{tips.length}</span>
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
            ))}
          </div>
        ) : tips.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-700 p-10 text-center">
            <p className="text-2xl mb-2">📚</p>
            <p className="font-black text-slate-900 dark:text-white">
              {bookmarkedOnly ? t('tips.noSavedTips') : t('tips.noTipsYet')}
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
              {bookmarkedOnly
                ? t('tips.noSavedTipsDesc')
                : t('tips.noTipsDesc')}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {tips.map((tip) => (
              <TipRow key={tip.id} tip={tip} onClick={() => setSelected(tip)} />
            ))}
          </div>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <TipDetailModal
            tip={selected}
            onClose={() => setSelected(null)}
            onToggleSave={handleToggleSave}
          />
        )}
      </AnimatePresence>
    </>
  );
}
