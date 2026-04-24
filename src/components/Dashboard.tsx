import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Star, ChevronRight, Search, Settings, BookOpen, Brain, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AppView, SRSItem } from '../types';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useAIProvider } from '../hooks/useAIProvider';

export function Dashboard({ setView }: { setView: (view: AppView) => void }) {
  const { profile, user } = useAuth();
  const { getFeatureAvailability } = useAIProvider();
  const [dailyWord, setDailyWord] = useState<{ word: string; translation: string } | null>(null);
  const [srsItems, setSrsItems] = useState<SRSItem[]>([]);
  const storyFeature = getFeatureAvailability('story_generation');

  useEffect(() => {
    if (!user) return;
    const fetchSrsItems = async () => {
      const q = query(collection(db, `users/${user.uid}/srs_items`));
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SRSItem));
      setSrsItems(items);
    };
    fetchSrsItems();
  }, [user]);

  const stats = useMemo(() => {
    const mastered = srsItems.filter(i => i.interval >= 21).length;
    const learning = srsItems.filter(i => i.interval > 1 && i.interval < 21).length;
    const newbie = srsItems.filter(i => i.interval <= 1).length;

    return [
      { name: 'Mastered', value: mastered, color: '#10b981' },
      { name: 'Learning', value: learning, color: '#6366f1' },
      { name: 'New', value: newbie, color: '#cbd5e1' },
    ].filter(s => s.value > 0);
  }, [srsItems]);

  const dueCount = useMemo(
    () => srsItems.filter(i => new Date(i.nextReview) <= new Date()).length,
    [srsItems]
  );

  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`daily_vocab_${today}_${profile?.level}`);
    if (saved) {
      const words = JSON.parse(saved);
      if (words.length > 0) {
        setDailyWord(words[0]);
      }
    }
  }, [profile?.level]);

  if (!profile) return null;

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-8 max-w-lg mx-auto font-sans transition-colors duration-300">
      {/* Header */}
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
            Guten Tag, {profile.displayName.split(' ')[0]}!
          </h2>
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-0.5">Your Summary</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="flex gap-2">
            <button 
              onClick={() => setView('starred')}
              className="w-10 h-10 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center border border-amber-100 dark:border-amber-800 shadow-sm text-amber-500 hover:scale-105 active:scale-95 transition-all"
            >
              <Star size={18} fill="currentColor" />
            </button>
            <button 
              onClick={() => setView('dictionary')}
              className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
            >
              <Search size={18} />
            </button>
            <button 
              onClick={() => setView('profile')}
              className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
            >
              <Settings size={18} />
            </button>
          </div>
          <div className="bg-slate-900 dark:bg-indigo-600 px-3 py-1 rounded-full flex items-center gap-2 shadow-sm">
            <span className="text-[10px]">🔥</span>
            <span className="text-xs font-mono font-bold text-white leading-none">{profile.streak}</span>
          </div>
        </div>
      </header>

      {/* Daily Vocabulary Focus */}
      <div className="grid grid-cols-1 gap-6">
        {/* Progress Chart */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl transition-all shadow-sm space-y-6"
        >
          <div className="flex justify-between items-center px-1">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                   <TrendingUp size={20} />
                </div>
                <div>
                   <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">Vocabulary Mastery</h3>
                   <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Global Progress</p>
                </div>
             </div>
             <div className="text-right">
                <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">{srsItems.length}</span>
                <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total Words</p>
             </div>
          </div>

          <div className="flex items-center gap-8 h-40">
             <div className="w-1/2 h-full">
                {srsItems.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats}
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {stats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          borderRadius: '12px', 
                          border: 'none', 
                          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                          fontSize: '10px',
                          fontWeight: 'bold'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center border-4 border-slate-50 dark:border-slate-800 rounded-full">
                     <Brain size={24} className="text-slate-200 dark:text-slate-700" />
                  </div>
                )}
             </div>
             <div className="w-1/2 space-y-3">
                {stats.length > 0 ? stats.map(s => (
                  <div key={s.name} className="flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }}></div>
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{s.name}</span>
                     </div>
                     <span className="text-xs font-black text-slate-800 dark:text-white">{s.value}</span>
                  </div>
                )) : (
                  <p className="text-[10px] font-medium text-slate-400 italic">Start reviewing cards to see your mastery stats!</p>
                )}
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => setView('dictionary')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl relative overflow-hidden group cursor-pointer hover:border-slate-400 dark:hover:border-slate-600 transition-all shadow-sm"
        >
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
               <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Today's Focus</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-none tracking-tight">
              {dailyWord?.word || 'Die Freiheit'}
            </h2>
            <div className="pt-2">
               <p className="text-slate-500 dark:text-slate-400 font-bold text-base leading-tight uppercase tracking-tight">
                {dailyWord?.translation || 'Freedom'}
               </p>
            </div>
          </div>
        </motion.div>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setView('srs')}
            className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-indigo-600 dark:hover:border-indigo-400 transition-all text-left space-y-3 shadow-sm"
          >
            <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Review</p>
            <div>
              <h4 className="text-lg sm:text-xl font-black text-slate-800 dark:text-white leading-none mb-1">Flashcards</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {dueCount > 0 ? `${dueCount} ${dueCount === 1 ? 'word' : 'words'} due` : 'All caught up'}
              </p>
            </div>
          </button>

          <button 
            onClick={() => setView('quiz')}
            className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl hover:border-indigo-600 dark:hover:border-indigo-400 transition-all text-left space-y-3 shadow-sm"
          >
            <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Audio</p>
            <div>
              <h4 className="text-lg sm:text-xl font-black text-slate-800 dark:text-white leading-none mb-1">Speak</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Speech coach ready</p>
            </div>
          </button>
        </div>
      </div>

      {/* Path Component */}
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl space-y-4 shadow-inner border border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center px-1">
          <div className="space-y-0.5">
             <h3 className="text-sm font-bold text-slate-900 dark:text-white">Your Path</h3>
          </div>
          <span className="bg-slate-900 dark:bg-indigo-600 text-white px-3 py-1 rounded-full text-[9px] font-bold tracking-tight uppercase">Level {profile.level}</span>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-white dark:border-slate-700 shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h4 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100">Im Restaurant</h4>
            <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium uppercase tracking-tight">Ordering & Socials</p>
          </div>
          <button 
            onClick={() => setView('learn')}
            className="w-10 h-10 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Story Promo */}
      <div 
        onClick={() => setView('story')}
        className={cn(
          'p-6 rounded-3xl space-y-4 cursor-pointer transition-all text-white shadow-lg dark:shadow-none',
          storyFeature.enabled
            ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-600 shadow-indigo-100'
            : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 shadow-slate-200',
        )}
      >
        <div className="flex justify-between items-center">
           <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-100">
                {storyFeature.enabled ? 'Reading practice' : 'AI locked'}
              </p>
           </div>
           <BookOpen size={14} className="text-indigo-200" />
        </div>
        <div>
          <h3 className="text-2xl font-black tracking-tight leading-none mb-2">Der Schlüssel</h3>
          <p className="text-xs text-indigo-100 leading-relaxed font-medium">
            {storyFeature.enabled
              ? 'Practice grammar through AI generated adventure stories.'
              : 'Connect Gemini, OpenAI, or Anthropic to unlock personalized stories and reading drills.'}
          </p>
        </div>
      </div>
    </div>
  );
}
