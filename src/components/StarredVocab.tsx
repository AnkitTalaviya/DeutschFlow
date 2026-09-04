import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, Volume2, Search, Brain, Loader2 } from 'lucide-react';
import { srsApi } from '../lib/api/index';
import { useAuth } from '../hooks/useAuth';
import { SRSItem, AppView } from '../types';
import { cn } from '../lib/utils';
import { GenderChip } from './ui';
import { resolveArticle } from '../lib/srs/defaults';
import { isCardDue } from '../lib/srs/filters';
import { SRS_PRESET_KEY } from '../lib/search/keys';
import { dedupeVocab, vocabKey } from '../lib/srs/dedupe';

type VocabFilter = 'starred' | 'difficult' | 'all';

/**
 * "All words" used to sit here and read as a claim about German rather than
 * about this learner — someone seeing seven entries concluded the dictionary
 * was nearly empty. Each chip now names whose words these are and why they are
 * grouped.
 */
const FILTERS: { id: VocabFilter; key: string }[] = [
  { id: 'starred',   key: 'starred.filterStarred' },
  { id: 'difficult', key: 'starred.filterDifficult' },
  { id: 'all',       key: 'starred.filterAll' },
];

/**
 * Practising from a filter drills that same set, not a generic deck.
 *
 * "All" cannot simply mean "due": a deck of freshly saved words has nothing due
 * — new cards are never due by design — so Wiederholen answered "no flashcards
 * match this practice group yet" for the one set the learner could see. Fall
 * back to the new cards, which is what there is to do.
 */
function presetForFilter(filter: VocabFilter, items: SRSItem[]): string {
  if (filter === 'starred') return 'starred';
  if (filter === 'difficult') return 'learn_again';
  return items.some((item) => isCardDue(item)) ? 'due' : 'new';
}

export function StarredVocab({ setView, onBack }: { setView: (view: AppView) => void; onBack?: () => void }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  // Starred first, because that is what this screen used to be and it is the
  // shortest list. The other two are reachable now: Wiederholen has presets and
  // filters but no card list at all, so this is the only place a learner can
  // *see* their words — and it used to hide most of them.
  const [filter, setFilter] = useState<VocabFilter>('starred');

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

  /**
   * Stars every card behind a word, not just the one on screen.
   *
   * A row can stand for the same word in five decks. Starring only the
   * representative would leave the other four unmarked, so the star would
   * appear to switch itself off next time a different duplicate won the tie.
   *
   * Un-starring keeps the word in the list — it is still one you saved — and
   * just clears the mark. It used to vanish, which read like a deletion.
   */
  const toggleStar = async (ids: string[], currentStarred: boolean) => {
    if (!user || ids.length === 0) return;
    const next = !currentStarred;
    const idSet = new Set(ids);
    // Optimistic: the list is grouped, so a lagging star reads as a bug.
    setItems((prev) => prev.map((i) => (idSet.has(i.id) ? { ...i, isStarred: next } : i)));
    try {
      await Promise.all(ids.map((id) => srsApi.star(id, next)));
    } catch (err) {
      console.error('Error toggling star:', err);
      setItems((prev) => prev.map((i) => (idSet.has(i.id) ? { ...i, isStarred: currentStarred } : i)));
    }
  };

  const playAudio = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  // One row per word. The same word lives in several decks by design, which is
  // right for studying and only noise when you are browsing what you know.
  const entries = useMemo(() => dedupeVocab(items), [items]);
  const counts = {
    starred: entries.filter((e) => e.starred).length,
    difficult: entries.filter((e) => e.difficult).length,
    all: entries.length,
  };
  const query = searchQuery.trim().toLowerCase();
  const filteredEntries = entries.filter((entry) => {
    if (filter === 'starred' && !entry.starred) return false;
    if (filter === 'difficult' && !entry.difficult) return false;
    if (!query) return true;
    const { word, translation } = entry.card;
    return word.toLowerCase().includes(query) || translation.toLowerCase().includes(query);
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
          {FILTERS.map(({ id, key }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={cn(
                'rounded-xl px-4 py-2 text-[11px] font-black uppercase tracking-widest transition-colors',
                filter === id
                  ? 'bg-df-coral text-white'
                  : 'border border-df-line bg-df-s1 text-df-tx3 hover:text-df-tx',
              )}
            >
              {t(key, { count: counts[id] })}
            </button>
          ))}
          <button
            onClick={() => {
              try {
                window.sessionStorage.setItem(SRS_PRESET_KEY, presetForFilter(filter, items));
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
      ) : filteredEntries.length === 0 ? (
        /* A chip can legitimately match nothing — "Schwierig · 0" is good news,
           not a broken screen. Say which, rather than showing a blank list. */
        <div className="py-16 flex flex-col items-center justify-center text-center space-y-3 px-8">
          <p className="text-3xl">{query ? '🔍' : filter === 'difficult' ? '🎉' : '⭐'}</p>
          <h3 className="text-lg font-bold text-df-tx">
            {query
              ? t('starred.noMatch')
              : filter === 'difficult'
                ? t('starred.emptyDifficult')
                : t('starred.emptyStarred')}
          </h3>
          <p className="text-sm text-df-tx4 font-medium">
            {query
              ? t('starred.noMatchDesc')
              : filter === 'difficult'
                ? t('starred.emptyDifficultDesc')
                : t('starred.emptyStarredDesc')}
          </p>
          {!query && (
            <button
              onClick={() => setFilter('all')}
              className="mt-2 rounded-2xl border border-df-line bg-df-s1 px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-df-tx3 transition-colors hover:text-df-coral"
            >
              {t('starred.filterAll', { count: counts.all })}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-4 px-2 mb-2">
            <span className="text-[10px] font-black text-df-tx4 uppercase tracking-widest">{t('starred.entries', { count: filteredEntries.length })}</span>
            <div className="h-px bg-df-s2 flex-1"></div>
          </div>
          
          <AnimatePresence mode="popLayout">
            {filteredEntries.map(({ card: item, cards, starred, translation }) => (
              <motion.div
                layout
                key={vocabKey(item)}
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
                  <p className="text-df-coral font-black text-[10px] uppercase tracking-widest">{translation}</p>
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
                   {/* The icon was always filled amber. That was fine when the
                       list only held starred words; now that unstarred ones are
                       visible it has to show which is which. */}
                   <button
                    onClick={() => toggleStar(cards.map((c) => c.id), starred)}
                    aria-pressed={starred}
                    aria-label={starred ? t('starred.unstar') : t('starred.star')}
                    title={starred ? t('starred.unstar') : t('starred.star')}
                    className={cn(
                      'w-10 h-10 rounded-xl transition-all flex items-center justify-center',
                      starred
                        ? 'bg-df-amber/10 text-df-amber hover:bg-df-rose/10 hover:text-df-rose'
                        : 'bg-df-s2 text-df-tx4 hover:bg-df-amber/10 hover:text-df-amber',
                    )}
                   >
                    <Star size={18} fill={starred ? 'currentColor' : 'none'} />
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
