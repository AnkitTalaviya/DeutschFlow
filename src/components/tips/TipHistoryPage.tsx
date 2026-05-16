import { useEffect, useState } from 'react';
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

function TipDetailModal({
  tip,
  onClose,
  onToggleSave,
}: {
  tip: DailyTip;
  onClose: () => void;
  onToggleSave: (id: string, saved: boolean) => void;
}) {
  const meta = TIP_CATEGORY_META[tip.category];
  const [saved, setSaved] = useState(tip.saved);
  const [rateState, setRateState] = useState<'helpful' | 'not-helpful' | null>(
    tip.helpful == null ? null : tip.helpful ? 'helpful' : 'not-helpful',
  );
  const [sharing, setSharing] = useState(false);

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
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-start gap-3 p-5 pb-3 pr-12">
          <div className="rounded-full border border-[rgba(201,162,78,0.30)] w-10 h-10 flex items-center justify-center text-[#C9A24E] shrink-0">
            <Lightbulb size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                {new Date(tip.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
              <span className="rounded-full bg-[rgba(14,37,71,0.08)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0E2547] dark:bg-[rgba(201,162,78,0.15)] dark:text-[#C9A24E]">
                {tip.level}
              </span>
              <span className="rounded-full bg-[rgba(14,37,71,0.06)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.55)]">
                {meta.emoji} {meta.label}
              </span>
            </div>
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
            onClick={handleToggleSave}
            className={cn(
              'rounded-full p-2 transition-colors',
              saved
                ? 'text-[#C9A24E]'
                : 'text-[rgba(14,37,71,0.38)] hover:text-[#C9A24E] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[#C9A24E]',
            )}
            title={saved ? 'Remove bookmark' : 'Bookmark'}
          >
            {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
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
        </div>
      </motion.div>
    </motion.div>
  );
}

function TipRow({ tip, onClick }: { tip: DailyTip; onClick: () => void }) {
  const meta = TIP_CATEGORY_META[tip.category];

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 text-left rounded-2xl bg-white border border-[rgba(14,37,71,0.10)] dark:bg-[#16315A] dark:border-[rgba(250,246,236,0.10)] hover:border-[#C9A24E]/40 dark:hover:border-[#C9A24E]/40 transition-colors"
    >
      <span className="shrink-0 text-base">{meta.emoji}</span>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#0E2547] dark:text-[#FAF6EC] truncate">{tip.title}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] mt-0.5">
          {new Date(tip.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          {' · '}{tip.level}
          {' · '}{meta.label}
        </p>
      </div>

      {tip.saved && (
        <BookmarkCheck size={15} className="shrink-0 text-[#C9A24E]" />
      )}

      <ChevronRight size={15} className="shrink-0 text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
    </motion.button>
  );
}

export function TipHistoryPage({ onBack }: { onBack: () => void }) {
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
    setSelected((prev) => prev?.id === id ? { ...prev, saved } : prev);
  };

  return (
    <>
      <div className="max-w-lg mx-auto space-y-4 pt-2 px-1 pb-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-full border border-[rgba(14,37,71,0.10)] w-10 h-10 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-serif text-2xl font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">Tip History</h1>
            <p className="text-xs font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Your past German learning tips</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {[
            { id: false, label: 'All Tips' },
            { id: true, label: '🔖 Saved' },
          ].map(({ id, label }) => (
            <button
              key={String(id)}
              onClick={() => setBookmarkedOnly(id)}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors',
                bookmarkedOnly === id
                  ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
                  : 'bg-white border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.70)] dark:bg-[#16315A] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.70)]',
              )}
            >
              {label}
            </button>
          ))}
          <div className="flex-1 flex justify-end items-center gap-1.5">
            <Filter size={13} className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
            <span className="text-xs font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{tips.length}</span>
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-white dark:bg-[#16315A]" />
            ))}
          </div>
        ) : tips.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] p-10 text-center">
            <p className="text-2xl mb-2">📚</p>
            <p className="font-serif font-semibold text-[#0E2547] dark:text-[#FAF6EC]">
              {bookmarkedOnly ? 'No saved tips yet' : 'No tips yet'}
            </p>
            <p className="text-sm text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] mt-1">
              {bookmarkedOnly
                ? 'Bookmark tips to find them here.'
                : 'Your daily tips will appear here.'}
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
