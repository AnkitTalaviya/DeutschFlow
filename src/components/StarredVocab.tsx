import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, Volume2, Search, Brain, Loader2, Sparkles } from 'lucide-react';
import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';
import { useAuth } from '../hooks/useAuth';
import { SRSItem, AppView } from '../types';
import { cn } from '../lib/utils';

export function StarredVocab({ setView, onBack }: { setView: (view: AppView) => void; onBack?: () => void }) {
  const { t } = useTranslation();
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
            onClick={() => (onBack ? onBack() : setView('dictionary'))}
            className="w-10 h-10 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{t('starred.title')}</h1>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">{t('starred.subtitle')}</p>
          </div>
        </div>
        <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/40 rounded-2xl flex items-center justify-center text-amber-500 shadow-sm border border-amber-100 dark:border-amber-800">
          <Star size={20} fill="currentColor" />
        </div>
      </header>

      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
          <Search size={18} />
        </div>
        <input 
          type="text"
          placeholder={t('starred.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500 rounded-3xl py-4 pl-14 pr-6 text-slate-700 dark:text-white font-bold transition-all outline-none shadow-sm placeholder:text-slate-300 dark:placeholder:text-slate-600"
        />
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('starred.loading')}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-slate-200 dark:text-slate-800">
            <Star size={40} />
          </div>
          <div className="space-y-1 px-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{t('starred.noStars')}</h3>
            <p className="text-sm text-slate-400 font-medium">{t('starred.noStarsDesc')}</p>
          </div>
          <button 
            onClick={() => setView('srs')}
            className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 dark:shadow-none hover:scale-105 active:scale-95 transition-all"
          >
            {t('starred.startStudying')}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-4 px-2 mb-2">
            <span className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest">{t('starred.entries', { count: filteredItems.length })}</span>
            <div className="h-px bg-slate-100 dark:bg-slate-800 flex-1"></div>
          </div>
          
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm group hover:border-indigo-200 dark:hover:border-slate-700 transition-all flex items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="text-xl font-black text-slate-900 dark:text-white italic tracking-tight">{item.word}</h4>
                    {item.pronunciation && (
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">{item.pronunciation}</span>
                    )}
                  </div>
                  <p className="text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-widest">{item.translation}</p>
                  {item.example && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic">"{item.example}"</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                   <button 
                    onClick={() => playAudio(item.word)}
                    className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex items-center justify-center"
                   >
                    <Volume2 size={18} />
                   </button>
                   <button 
                    onClick={() => toggleStar(item.id, true)}
                    className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-500 transition-all flex items-center justify-center hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-500"
                   >
                    <Star size={18} fill="currentColor" />
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredItems.length > 0 && (
         <div className="bg-indigo-600 dark:bg-indigo-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
            <Sparkles className="absolute top-0 right-0 -translate-y-4 translate-x-4 opacity-10 w-32 h-32" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                 <Brain size={18} />
                 <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">{t('starred.masteryTip')}</h3>
              </div>
              <p className="text-lg font-bold leading-tight">{t('starred.masteryTipDesc')}</p>
              <button
                onClick={() => setView('srs')}
                className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                {t('starred.launchReview')}
              </button>
            </div>
         </div>
      )}
    </div>
  );
}
