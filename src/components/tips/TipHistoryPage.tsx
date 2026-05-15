import { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, BookmarkCheck, Lightbulb, Share2, Zap, Filter } from 'lucide-react';
import { motion } from 'motion/react';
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

function TipCard({ tip, onToggleSave }: { tip: DailyTip; onToggleSave: (id: string, saved: boolean) => void }) {
  const meta = TIP_CATEGORY_META[tip.category];
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = buildShareText(tip);
    if (navigator.share) {
      try { await navigator.share({ title: tip.title, text }); } catch { /* dismissed */ }
    } else {
      await navigator.clipboard.writeText(text).catch(() => undefined);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleToggleSave = async () => {
    const next = !tip.saved;
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.dailyTips,
      documentId: tip.id,
      data: { saved: next },
    });
    onToggleSave(tip.id, next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[2rem] border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-5 pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {new Date(tip.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              {tip.level}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {meta.emoji} {meta.label}
            </span>
          </div>
          <h3 className="text-base font-black text-slate-950 dark:text-white leading-snug">{tip.title}</h3>
        </div>
        <button onClick={handleToggleSave} className="shrink-0 mt-1">
          {tip.saved
            ? <BookmarkCheck size={18} className="text-indigo-600 dark:text-indigo-300" />
            : <Bookmark size={18} className="text-slate-300 dark:text-slate-600 hover:text-indigo-500" />
          }
        </button>
      </div>

      <div className="px-5 space-y-3 pb-3">
        <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">{tip.tip}</p>

        {tip.examples.length > 0 && (
          <div className="space-y-1.5">
            {tip.examples.map((ex, i) => (
              <div key={i} className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800">
                <p className="font-black text-slate-900 dark:text-white text-sm">{ex.german}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ex.english}</p>
              </div>
            ))}
          </div>
        )}

        {tip.memoryTrick && (
          <div className="flex gap-2 rounded-xl bg-amber-50 px-3 py-2 dark:bg-amber-950/20">
            <Lightbulb size={14} className="text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs font-medium text-amber-800 dark:text-amber-200">{tip.memoryTrick}</p>
          </div>
        )}

        {tip.proTip && (
          <div className="flex gap-2 rounded-xl bg-indigo-50 px-3 py-2 dark:bg-indigo-950/20">
            <Zap size={14} className="text-indigo-500 shrink-0 mt-0.5" />
            <p className="text-xs font-medium text-indigo-800 dark:text-indigo-200">{tip.proTip}</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-800">
        {tip.helpful != null ? (
          <span className={cn(
            'text-[10px] font-black uppercase tracking-wider',
            tip.helpful ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400',
          )}>
            {tip.helpful ? '👍 Helpful' : '👎 Not helpful'}
          </span>
        ) : <span />}
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-xs font-black text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-300 transition-colors relative"
        >
          {copied ? <span className="text-emerald-600 dark:text-emerald-400">Copied!</span> : (
            <><Share2 size={14} /> Share</>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export function TipHistoryPage({ onBack }: { onBack: () => void }) {
  const { user } = useAuth();
  const [tips, setTips] = useState<DailyTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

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
  };

  return (
    <div className="max-w-lg mx-auto space-y-4 pt-2 px-1">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="rounded-2xl bg-white border border-slate-200 p-2.5 text-slate-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Tip History</h1>
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500">Your past German learning tips</p>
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
              'flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-black transition-colors',
              bookmarkedOnly === id
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300',
            )}
          >
            {label}
          </button>
        ))}
        <div className="flex-1 flex justify-end items-center">
          <Filter size={14} className="text-slate-400" />
          <span className="ml-1.5 text-xs font-bold text-slate-400">{tips.length} tips</span>
        </div>
      </div>

      {/* Tips list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-[2rem] bg-white dark:bg-slate-900" />
          ))}
        </div>
      ) : tips.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-700 p-10 text-center">
          <p className="text-2xl mb-2">📚</p>
          <p className="font-black text-slate-900 dark:text-white">
            {bookmarkedOnly ? 'No saved tips yet' : 'No tips yet'}
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
            {bookmarkedOnly ? 'Bookmark tips from your dashboard to find them here.' : 'Your daily tips will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3 pb-6">
          {tips.map((tip) => (
            <TipCard key={tip.id} tip={tip} onToggleSave={handleToggleSave} />
          ))}
        </div>
      )}
    </div>
  );
}
