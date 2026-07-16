import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { userApi } from '../lib/api/index';
import { UserProfile } from '../types';
import { Trophy, Medal, Users, Flame } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

export function Leaderboard() {
  const { t } = useTranslation();
  const [topUsers, setTopUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const fetched = (await userApi.leaderboard()).slice(0, 10) as unknown as UserProfile[];
      setTopUsers(fetched);
      setLoading(false);
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Trophy size={48} className="text-indigo-100 animate-bounce" />
        <p className="text-indigo-300 font-black uppercase tracking-[0.3em] text-[10px]">{t('leaderboard.loading')}</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-8 max-w-lg mx-auto transition-colors duration-300">
      <header className="space-y-1">
        <div className="flex items-center space-x-2">
           <Trophy size={28} className="text-yellow-500 shadow-sm" />
           <h1 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white tracking-tighter italic">{t('leaderboard.title')}</h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{t('leaderboard.subtitle')}</p>
      </header>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl overflow-hidden p-1 sm:p-2">
        <div className="space-y-1">
          {topUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-[2rem] transition-all",
                user.id === currentUser?.uid 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none scale-[1.02]" 
                  : "hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm shrink-0",
                index === 0 ? "bg-yellow-400 text-yellow-900 ring-4 ring-yellow-50 dark:ring-yellow-900/20" :
                index === 1 ? "bg-slate-200 text-slate-600 ring-4 ring-slate-50 dark:ring-slate-700/20" :
                index === 2 ? "bg-orange-200 text-orange-800 ring-4 ring-orange-50 dark:ring-orange-900/20" :
                user.id === currentUser?.uid ? "bg-indigo-500/50 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
              )}>
                {index + 1}
              </div>

              <div className="flex-1 min-w-0">
                <p className={cn(
                  "font-black text-base sm:text-lg truncate tracking-tight italic uppercase",
                  user.id === currentUser?.uid ? "text-white" : "text-slate-800 dark:text-slate-200"
                )}>
                  {user.displayName}
                </p>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest",
                    user.id === currentUser?.uid ? "text-indigo-200" : "text-indigo-600 dark:text-indigo-400"
                  )}>
                    {t('dashboard.level')} {user.level}
                  </span>
                  {user.streak > 0 && (
                    <div className="flex items-center gap-1">
                      <Flame size={12} className="text-orange-500 fill-orange-500" />
                      <span className={cn(
                        "text-[10px] font-bold",
                        user.id === currentUser?.uid ? "text-orange-200" : "text-orange-500"
                      )}>{user.streak}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className={cn(
                  "text-xl sm:text-2xl font-black tracking-tighter leading-none",
                  user.id === currentUser?.uid ? "text-white" : "text-indigo-600 dark:text-indigo-400"
                )}>
                  {user.xp.toLocaleString()}
                </p>
                <p className={cn(
                  "text-[9px] font-black uppercase tracking-widest",
                  user.id === currentUser?.uid ? "text-indigo-300" : "text-slate-300 dark:text-slate-600"
                )}>{t('common.xp')}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Friends-only league: a lone entry means the user follows nobody yet (they
          always see their own row), so explain rather than show an empty podium. */}
      {topUsers.length === 1 && !loading && (
        <div className="text-center py-10 px-6 bg-white dark:bg-slate-900 rounded-[3rem] border border-indigo-50 dark:border-slate-800 border-dashed">
          <Users size={40} className="mx-auto text-indigo-200 dark:text-slate-700 mb-3" />
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm max-w-xs mx-auto">
            {t('leaderboard.soloHint')}
          </p>
        </div>
      )}

      {topUsers.length === 0 && !loading && (
        <div className="text-center py-20 animate-pulse bg-white dark:bg-slate-900 rounded-[3rem] border border-indigo-50 dark:border-slate-800 border-dashed">
           <Users size={64} className="mx-auto text-indigo-50 dark:text-slate-800 mb-4" />
           <p className="text-indigo-200 dark:text-slate-700 font-black uppercase tracking-[0.2em] text-[10px]">{t('leaderboard.noEntries')}</p>
        </div>
      )}
    </div>
  );
}
