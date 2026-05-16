import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, Volume2, Search, Brain, Loader2, Sparkles } from 'lucide-react';
import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';
import { useAuth } from '../hooks/useAuth';
import { SRSItem, AppView } from '../types';
import { cn } from '../lib/utils';

export function StarredVocab({ setView }: { setView: (view: AppView) => void }) {
  const { user } = useAuth();
  const [items, setItems] = useState<SRSItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchStarred = async () => {
      if (!user) return;
      try {
        const result = await databases.listDocuments({
          databaseId: DATABASE_ID,
          collectionId: COLLECTIONS.srsItems,
          queries: [Query.equal('userId', user.uid), Query.equal('isStarred', true), Query.limit(500)],
        });
        const fetched = result.documents
          .map((d) => ({ id: d.$id, ...d } as unknown as SRSItem))
          .sort((a, b) => a.word.localeCompare(b.word, 'de', { sensitivity: 'base' }));
        setItems(fetched);
      } catch (err) {
        console.error("Error fetching starred vocab:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStarred();
  }, [user]);

  const toggleStar = async (itemId: string, currentStarred: boolean) => {
    if (!user) return;
    try {
      await databases.updateDocument({ databaseId: DATABASE_ID, collectionId: COLLECTIONS.srsItems, documentId: itemId, data: { isStarred: !currentStarred } });
      setItems(prev => prev.filter(i => i.id !== itemId));
    } catch (err) {
      console.error("Error toggling star:", err);
    }
  };

  const playAudio = (word: string) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  const filteredItems = items.filter(i =>
    i.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.translation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setView('dashboard')}
            className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] transition-all dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-3xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Starred Vocab</h1>
            <p className="text-[10px] font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] uppercase tracking-[0.2em]">Your Personal Library</p>
          </div>
        </div>
        <div className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)]">
          <Star size={18} fill="currentColor" />
        </div>
      </header>

      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[rgba(14,37,71,0.38)] group-focus-within:text-[#C9A24E] transition-colors dark:text-[rgba(250,246,236,0.38)]">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder="Search your favorites..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white dark:bg-[#16315A] border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] focus:border-[#C9A24E] rounded-full py-4 pl-14 pr-6 text-[#0E2547] dark:text-[#FAF6EC] font-medium transition-all outline-none placeholder:text-[rgba(14,37,71,0.38)] dark:placeholder:text-[rgba(250,246,236,0.38)]"
        />
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 size={32} className="animate-spin text-[#C9A24E]" />
          <p className="text-xs font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] uppercase tracking-widest">Loading favorites...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
          <div className="rounded-full border border-[rgba(14,37,71,0.10)] w-20 h-20 flex items-center justify-center text-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.10)]">
            <Star size={40} />
          </div>
          <div className="space-y-1 px-8">
            <h3 className="text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">No stars yet</h3>
            <p className="text-sm text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-medium">Flashcards you star during study sessions will appear here for quick reference.</p>
          </div>
          <button
            onClick={() => setView('srs')}
            className="rounded-full bg-[#0E2547] dark:bg-[#C9A24E] text-[#FAF6EC] dark:text-[#0E2547] px-8 py-3 font-bold text-[11px] uppercase tracking-[0.08em] transition-all"
          >
            Start Studying
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-4 px-2 mb-2">
            <span className="text-[10px] font-black text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] uppercase tracking-widest">{filteredItems.length} ENTRIES</span>
            <div className="h-px bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)] flex-1"></div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-[#16315A] border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] p-5 rounded-2xl group hover:border-[#C9A24E]/30 transition-all flex items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="text-xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">{item.word}</h4>
                    {item.pronunciation && (
                      <span className="text-[9px] font-bold text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] uppercase tracking-widest italic">{item.pronunciation}</span>
                    )}
                  </div>
                  <p className="text-[#C9A24E] font-black text-[10px] uppercase tracking-widest">{item.translation}</p>
                  {item.example && (
                    <p className="text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-medium italic">"{item.example}"</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                   <button
                    onClick={() => playAudio(item.word)}
                    className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] hover:text-[#C9A24E] transition-all dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
                   >
                    <Volume2 size={16} />
                   </button>
                   <button
                    onClick={() => toggleStar(item.id, true)}
                    className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[#C9A24E] transition-all hover:border-[#B3232A] hover:text-[#B3232A] dark:border-[rgba(250,246,236,0.10)]"
                   >
                    <Star size={16} fill="currentColor" />
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredItems.length > 0 && (
         <div className="bg-[#0E2547] dark:bg-[#16315A] rounded-2xl p-8 text-[#FAF6EC] relative overflow-hidden border border-[rgba(250,246,236,0.10)]">
            <Sparkles className="absolute top-0 right-0 -translate-y-4 translate-x-4 opacity-10 w-32 h-32 text-[#C9A24E]" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                 <Brain size={18} className="text-[#C9A24E]" />
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C9A24E]">Mastery Tip</h3>
              </div>
              <p className="text-lg font-serif font-semibold tracking-[-0.02em] leading-tight">These words are your personal priorities. Focus on them during your next review session.</p>
              <button
                onClick={() => setView('srs')}
                className="rounded-full bg-[#C9A24E] text-[#0E2547] px-6 py-3 font-bold text-[11px] uppercase tracking-[0.08em] transition-all hover:opacity-90"
              >
                Launch Focused Review
              </button>
            </div>
         </div>
      )}
    </div>
  );
}
