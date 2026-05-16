import { useState, useEffect } from 'react';

import { COLLECTIONS, DATABASE_ID, databases, Query } from '../lib/appwrite';
import { UserProfile } from '../types';
import { Trophy, Medal, Users, Flame } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

export function Leaderboard() {
  const [topUsers, setTopUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const result = await databases.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.users,
        queries: [Query.orderDesc('xp'), Query.limit(10)],
      });
      const fetched = result.documents.map((d) => ({ id: d.$id, ...d } as unknown as UserProfile));
      setTopUsers(fetched);
      setLoading(false);
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Trophy size={48} className="text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)] animate-bounce" />
        <p className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] font-black uppercase tracking-[0.3em] text-[10px]">Loading League...</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-8 max-w-lg mx-auto">
      <header className="space-y-1">
        <div className="flex items-center space-x-2">
           <Trophy size={28} className="text-[#C9A24E]" />
           <h1 className="text-3xl sm:text-4xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Friends League</h1>
        </div>
        <p className="text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] font-medium">Climb the ranks and master German!</p>
      </header>

      <div className="bg-white dark:bg-[#16315A] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] overflow-hidden p-1 sm:p-2">
        <div className="space-y-1">
          {topUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl transition-all",
                user.id === currentUser?.uid
                  ? "bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547] scale-[1.02]"
                  : "hover:bg-[#FAF6EC] dark:hover:bg-[#0E2547]"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shrink-0",
                index === 0 ? "bg-[#C9A24E] text-[#0E2547]" :
                index === 1 ? "bg-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:bg-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]" :
                index === 2 ? "bg-amber-200 text-amber-800" :
                user.id === currentUser?.uid ? "bg-[rgba(250,246,236,0.20)] text-[#FAF6EC] dark:bg-[rgba(14,37,71,0.20)] dark:text-[#0E2547]" : "bg-[rgba(14,37,71,0.05)] dark:bg-[rgba(250,246,236,0.05)] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]"
              )}>
                {index + 1}
              </div>

              <div className="flex-1 min-w-0">
                <p className={cn(
                  "font-bold text-base sm:text-lg truncate tracking-tight",
                  user.id === currentUser?.uid ? "text-[#FAF6EC] dark:text-[#0E2547]" : "text-[#0E2547] dark:text-[#FAF6EC]"
                )}>
                  {user.displayName}
                </p>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest",
                    user.id === currentUser?.uid ? "text-[rgba(250,246,236,0.70)] dark:text-[rgba(14,37,71,0.70)]" : "text-[#C9A24E]"
                  )}>
                    Level {user.level}
                  </span>
                  {user.streak > 0 && (
                    <div className="flex items-center gap-1">
                      <Flame size={12} className="text-orange-500 fill-orange-500" />
                      <span className={cn(
                        "text-[10px] font-bold",
                        user.id === currentUser?.uid ? "text-orange-200 dark:text-orange-700" : "text-orange-500"
                      )}>{user.streak}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className={cn(
                  "text-xl sm:text-2xl font-black tracking-tighter leading-none",
                  user.id === currentUser?.uid ? "text-[#FAF6EC] dark:text-[#0E2547]" : "text-[#C9A24E]"
                )}>
                  {user.xp.toLocaleString()}
                </p>
                <p className={cn(
                  "text-[9px] font-black uppercase tracking-widest",
                  user.id === currentUser?.uid ? "text-[rgba(250,246,236,0.55)] dark:text-[rgba(14,37,71,0.55)]" : "text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]"
                )}>XP</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {topUsers.length === 0 && !loading && (
        <div className="text-center py-20 bg-white dark:bg-[#16315A] rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)]">
           <Users size={64} className="mx-auto text-[rgba(14,37,71,0.10)] dark:text-[rgba(250,246,236,0.10)] mb-4" />
           <p className="text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)] font-black uppercase tracking-[0.2em] text-[10px]">No entries yet</p>
        </div>
      )}
    </div>
  );
}
