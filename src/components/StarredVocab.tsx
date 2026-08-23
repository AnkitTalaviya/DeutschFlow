import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, Volume2, Search, Brain, Loader2 } from 'lucide-react';
import { srsApi } from '../lib/api/index';
import { useAuth } from '../hooks/useAuth';
import { SRSItem, AppView } from '../types';
import { cn } from '../lib/utils';
import { GenderChip } from './ui';
import { resolveArticle } from '../lib/srs/defaults';
import { SRS_PRESET_KEY } from '../lib/search/keys';

export function StarredVocab({ setView, onBack }: { setView: (view: AppView) => void; onBack?: () => void }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  // Starred-only by default, because that is what this screen used to be and
  // it is the shorter list. But the whole deck is now reachable: Wiederholen
  // has presets and filters and no card list at all, so this was the only
  // place a learner could *see* their words — and it hid most of them.
  const [starredOnly, setStarredOnly] = useState(true);

  useEffect(() => {
    const fetchDeck = async () => {
      if (!user) return;
      try {
        const all = await srsApi.all();
        setItems(
          all
            .map((c) => c as unknown as SRSItem)
            .sort((a, b) => a.word.localeCompare(b.word, 'de', { sensitivity: 'base' })),
        );
      } catch (err) {
        console.error('Error fetching vocabulary:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeck();
  }, [user]);

  // Un-starring keeps the card in the list (it is still a word you saved) and
  // just clears the mark. It used to vanish, which read like a deletion.
  const toggleStar = async (itemId: string, currentStarred: boolean) => {
    if (!user) return;
    try {
      await srsApi.star(itemId, !currentStarred);
      setItems((prev) =>
        prev.map((i) => (i.id === itemId ? { ...i, isStarred: !currentStarred } : i)),
      );
    } catch (err) {
      console.error('Error toggling star:', err);
    }
  };

  const playAudio = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  const starredCount = items.filter((i) => i.isStarred).length;
  const query = searchQuery.trim().toLowerCase();
  const filteredItems = items.filter((i) => {
    if (starredOnly && !i.isStarred) return false;
    if (!query) return true;
    return i.word.toLowerCase().includes(query) || i.translation.toLowerCase().includes(query);
  });

  return (
    <div className="space-y-8 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onBack?.()}
            className="w-10 h-10 rounded-2xl bg-df-s1 border border-df-line flex items-center justify-center text-df-tx4 hover:text-df-coral transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-df-tx">{t('starred.title')}</h1>
            <p className="mt-1 text-sm font-medium text-df-tx4">{t('starred.subtitle')}</p>
          </div>
        </div>
        <div className="w-10 h-10 bg-df-amber/10 rounded-2xl flex items-center justify-center text-df-amber shadow-sm border border-df-amber/25 border-df-amber">
          <Star size={20} fill="currentColor" />
        </div>
      </header>

      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-df-tx4 group-focus-within:text-df-coral transition-colors">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder={t('starred.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-df-s1 border-2 border-df-line focus:border-df-coral dark:focus:border-df-coral rounded-3xl py-4 pl-14 pr-6 text-df-tx2 text-df-tx font-bold transition-all outline-none shadow-sm placeholder:text-df-tx4"
        />
      </div>

      {/* Browse here, drill in Wiederholen. The overlap between this screen and
          the flashcard screen's Starred preset was never explained; now the two
          have different jobs and this one says so. */}
      {items.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {([
            { on: true,  label: t('starred.filterStarred', { count: starredCount }) },
            { on: false, label: t('starred.filterAll',     { count: items.length }) },
          ]).map((option) => (
            <button
              key={String(option.on)}
              onClick={() => setStarredOnly(option.on)}
              aria-pressed={starredOnly === option.on}
              className={cn(
                'rounded-xl px-4 py-2 text-[11px] font-black uppercase tracking-widest transition-colors',
                starredOnly === option.on
                  ? 'bg-df-coral text-white'
                  : 'border border-df-line bg-df-s1 text-df-tx3 hover:text-df-tx',
              )}
            >
              {option.label}
            </button>
          ))}
          <button
            onClick={() => {
              try {
                window.sessionStorage.setItem(SRS_PRESET_KEY, starredOnly ? 'starred' : 'due');
              } catch { /* private mode — Wiederholen opens unfiltered */ }
              setView('srs');
            }}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-df-line bg-df-s1 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-df-tx3 transition-colors hover:text-df-coral"
          >
            <Brain size={13} />
            {t('starred.practiseThese')}
          </button>
        </div>
      )}

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 size={32} className="animate-spin text-df-coral" />
          <p className="text-xs font-bold text-df-tx4 uppercase tracking-widest">{t('starred.loading')}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-20 h-20 bg-df-s1 rounded-[2.5rem] flex items-center justify-center text-df-tx2 dark:text-df-tx">
            <Star size={40} />
          </div>
          <div className="space-y-1 px-8">
            <h3 className="text-xl font-bold text-df-tx">{t('starred.noStars')}</h3>
            <p className="text-sm text-df-tx4 font-medium">{t('starred.noStarsDesc')}</p>
          </div>
          <button 
            onClick={() => setView('srs')}
            className="bg-df-coral text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-df-coral dark:shadow-none hover:scale-105 active:scale-95 transition-all"
          >
            {t('starred.startStudying')}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-4 px-2 mb-2">
            <span className="text-[10px] font-black text-df-tx4 uppercase tracking-widest">{t('starred.entries', { count: filteredItems.length })}</span>
            <div className="h-px bg-df-s2 flex-1"></div>
          </div>
          
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-df-s1 border border-df-line p-5 rounded-3xl shadow-sm group hover:border-df-coral/25 dark:hover:border-df-line transition-all flex items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {(() => { const a = resolveArticle(item); return a ? <GenderChip article={a} size="sm" /> : null; })()}
                    <h4 className="text-xl font-black text-df-tx italic tracking-tight">{item.word}</h4>
                    {item.pronunciation && (
                      <span className="text-[9px] font-bold text-df-tx4 uppercase tracking-widest italic">{item.pronunciation}</span>
                    )}
                  </div>
                  <p className="text-df-coral font-black text-[10px] uppercase tracking-widest">{item.translation}</p>
                  {item.example && (
                    <p className="text-xs text-df-tx3 font-medium italic">"{item.example}"</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                   <button 
                    onClick={() => playAudio(item.word)}
                    className="w-10 h-10 rounded-xl bg-df-s2 text-df-tx4 hover:text-df-coral dark:hover:text-df-coral transition-all flex items-center justify-center"
                   >
                    <Volume2 size={18} />
                   </button>
                   <button 
                    onClick={() => toggleStar(item.id, true)}
                    className="w-10 h-10 rounded-xl bg-df-amber/10 text-df-amber transition-all flex items-center justify-center hover:bg-df-rose/10 dark:hover:bg-df-rose/10 hover:text-df-rose"
                   >
                    <Star size={18} fill="currentColor" />
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* The full-width "Launch focused review" banner that used to sit here did
          exactly what "Practise these" above the list does. One screen, one way
          to start a session. */}
    </div>
  );
}
