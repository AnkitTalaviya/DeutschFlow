import { useState, useEffect, useCallback } from 'react';
import {
  collection, query, orderBy, limit, getDocs,
  doc, updateDoc, arrayUnion, arrayRemove, where, getDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserProfile } from '../types';
import {
  Trophy, Users, Flame, Search, UserPlus, UserCheck,
  BookOpen, ContactIcon, X, ChevronDown, ChevronUp,
} from 'lucide-react';
import {
  isContactImportSupported,
  getContactImportUnavailableReason,
  pickContacts,
} from '../lib/contacts/contactImport';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

// ─── helpers ────────────────────────────────────────────────────────────────

function Avatar({ profile, size = 'md' }: { profile: UserProfile; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-9 h-9 rounded-xl', md: 'w-12 h-12 rounded-2xl', lg: 'w-16 h-16 rounded-3xl' };
  return (
    <img
      src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
      className={cn(sizes[size], 'object-cover bg-slate-100 dark:bg-slate-800')}
      alt={profile.displayName}
    />
  );
}

// ─── League tab ──────────────────────────────────────────────────────────────

function LeagueTab({ currentUserId }: { currentUserId: string }) {
  const [topUsers, setTopUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('xp', 'desc'), limit(10));
    getDocs(q).then(snap => {
      setTopUsers(snap.docs.map(d => ({ id: d.id, ...d.data() } as UserProfile)));
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <Trophy size={40} className="text-indigo-100 dark:text-slate-800 animate-bounce" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-600">Loading League…</p>
      </div>
    );
  }

  if (topUsers.length === 0) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border border-dashed border-indigo-100 dark:border-slate-800">
        <Users size={48} className="mx-auto text-indigo-100 dark:text-slate-800 mb-3" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 dark:text-slate-600">No entries yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl overflow-hidden p-1 sm:p-2">
      <div className="space-y-1">
        {topUsers.map((u, i) => (
          <motion.div
            key={u.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.04 }}
            className={cn(
              'flex items-center gap-3 p-4 rounded-[2rem] transition-all',
              u.id === currentUserId
                ? 'bg-indigo-600 text-white shadow-lg scale-[1.02]'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800',
            )}
          >
            <div className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0',
              i === 0 ? 'bg-yellow-400 text-yellow-900 ring-4 ring-yellow-50 dark:ring-yellow-900/20'
              : i === 1 ? 'bg-slate-200 text-slate-600 ring-4 ring-slate-50 dark:ring-slate-700/20'
              : i === 2 ? 'bg-orange-200 text-orange-800 ring-4 ring-orange-50 dark:ring-orange-900/20'
              : u.id === currentUserId ? 'bg-indigo-500/50 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-400',
            )}>
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn(
                'font-black text-base truncate tracking-tight italic uppercase',
                u.id === currentUserId ? 'text-white' : 'text-slate-800 dark:text-slate-200',
              )}>
                {u.displayName}
              </p>
              <div className="flex items-center gap-2">
                <span className={cn(
                  'text-[10px] font-black uppercase tracking-widest',
                  u.id === currentUserId ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-400',
                )}>Level {u.level}</span>
                {(u.streak ?? 0) > 0 && (
                  <div className="flex items-center gap-0.5">
                    <Flame size={11} className="text-orange-500 fill-orange-500" />
                    <span className={cn(
                      'text-[10px] font-bold',
                      u.id === currentUserId ? 'text-orange-200' : 'text-orange-500',
                    )}>{u.streak}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className={cn(
                'text-xl font-black tracking-tighter leading-none',
                u.id === currentUserId ? 'text-white' : 'text-indigo-600 dark:text-indigo-400',
              )}>{(u.xp ?? 0).toLocaleString()}</p>
              <p className={cn(
                'text-[9px] font-black uppercase tracking-widest',
                u.id === currentUserId ? 'text-indigo-300' : 'text-slate-300 dark:text-slate-600',
              )}>XP</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Friend card ──────────────────────────────────────────────────────────────

function FriendCard({
  friend,
  isMutual,
  isFollowing,
  currentUserId,
  onFollow,
  onUnfollow,
}: {
  friend: UserProfile;
  isMutual: boolean;
  isFollowing: boolean;
  currentUserId: string;
  onFollow: (uid: string) => void;
  onUnfollow: (uid: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const canSeeWords = isMutual && friend.allowFriendsToSeeVocab && (friend.todayWords?.length ?? 0) > 0;

  return (
    <motion.div
      layout
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm"
    >
      <div className="flex items-center gap-3 p-4">
        <Avatar profile={friend} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-black text-slate-800 dark:text-white truncate">{friend.displayName}</p>
            {isMutual && (
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full shrink-0">
                Friends
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
              {friend.level}
            </span>
            {(friend.streak ?? 0) > 0 && (
              <div className="flex items-center gap-0.5">
                <Flame size={11} className="text-orange-500 fill-orange-500" />
                <span className="text-[10px] font-bold text-orange-500">{friend.streak}</span>
              </div>
            )}
            <span className="text-[10px] font-bold text-slate-400">{(friend.xp ?? 0).toLocaleString()} XP</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {canSeeWords && (
            <button
              onClick={() => setExpanded(e => !e)}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 transition-colors"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          )}
          {isFollowing ? (
            <button
              onClick={() => onUnfollow(friend.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/20 dark:hover:text-rose-400 transition-all group"
            >
              <UserCheck size={13} className="group-hover:hidden" />
              <X size={13} className="hidden group-hover:block" />
              <span className="group-hover:hidden">Following</span>
              <span className="hidden group-hover:inline">Unfollow</span>
            </button>
          ) : (
            <button
              onClick={() => onFollow(friend.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all"
            >
              <UserPlus size={13} />
              Follow
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {expanded && canSeeWords && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0 border-t border-slate-50 dark:border-slate-800">
              <div className="flex items-center gap-1.5 mb-2 mt-3">
                <BookOpen size={12} className="text-slate-400" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Learned today ({friend.todayWords!.length})
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {friend.todayWords!.map((w, i) => (
                  <div
                    key={i}
                    className="bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-xl px-2.5 py-1"
                  >
                    <span className="text-xs font-black text-indigo-700 dark:text-indigo-300">{w.word}</span>
                    <span className="text-[10px] text-indigo-400 dark:text-indigo-500 ml-1">{w.translation}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Friends tab ──────────────────────────────────────────────────────────────

function FriendsTab({ currentUser, profile, onProfileChange }: {
  currentUser: { uid: string };
  profile: UserProfile;
  onProfileChange: () => void;
}) {
  const [followingProfiles, setFollowingProfiles] = useState<UserProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<UserProfile[]>([]);
  const [loadingFollowing, setLoadingFollowing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [contactsImporting, setContactsImporting] = useState(false);
  const [contactsError, setContactsError] = useState<string | null>(null);
  const contactsSupported = isContactImportSupported();

  const fetchFollowing = useCallback(async () => {
    const uids = profile.following ?? [];
    if (!uids.length) { setFollowingProfiles([]); return; }
    setLoadingFollowing(true);
    const docs = await Promise.all(uids.map(uid => getDoc(doc(db, 'users', uid))));
    setFollowingProfiles(
      docs.filter(d => d.exists()).map(d => ({ id: d.id, ...d.data() } as UserProfile))
    );
    setLoadingFollowing(false);
  }, [profile.following]);

  useEffect(() => { fetchFollowing(); }, [fetchFollowing]);

  const handleFollow = async (targetUid: string) => {
    await updateDoc(doc(db, 'users', currentUser.uid), { following: arrayUnion(targetUid) });
    await updateDoc(doc(db, 'users', targetUid), { followers: arrayUnion(currentUser.uid) });
    onProfileChange();
  };

  const handleUnfollow = async (targetUid: string) => {
    await updateDoc(doc(db, 'users', currentUser.uid), { following: arrayRemove(targetUid) });
    await updateDoc(doc(db, 'users', targetUid), { followers: arrayRemove(currentUser.uid) });
    onProfileChange();
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearching(true);
    setSearchResults([]);
    try {
      const snap = await getDocs(
        query(
          collection(db, 'users'),
          where('displayName', '>=', q),
          where('displayName', '<=', q + ''),
          limit(10),
        )
      );
      setSearchResults(
        snap.docs
          .map(d => ({ id: d.id, ...d.data() } as UserProfile))
          .filter(u => u.id !== currentUser.uid)
      );
    } catch {
      // Silently fall through – Firestore index may not exist yet
    }
    setSearching(false);
  };

  const handleContactImport = async () => {
    setContactsError(null);
    setContactsImporting(true);
    try {
      const result = await pickContacts();
      if (result.ok) {
        const found: UserProfile[] = [];
        for (let i = 0; i < Math.min(result.emails.length, 30); i += 10) {
          const batch = result.emails.slice(i, i + 10);
          const snap = await getDocs(
            query(collection(db, 'users'), where('email', 'in', batch))
          );
          snap.docs.forEach(d => {
            if (d.id !== currentUser.uid) found.push({ id: d.id, ...d.data() } as UserProfile);
          });
        }
        setSearchResults(found);
        if (found.length === 0) setContactsError('No DeutschFlow users found in your contacts.');
      } else {
        // result.ok is false here; cast needed because TSC lacks strictNullChecks
        const fail = result as Extract<typeof result, { ok: false }>;
        if (fail.reason !== 'cancelled') setContactsError(fail.message);
      }
    } catch {
      setContactsError('Something went wrong. Please try again.');
    }
    setContactsImporting(false);
  };

  const isMutual = (fp: UserProfile) =>
    (fp.followers ?? []).includes(currentUser.uid);

  const isFollowingUser = (uid: string) =>
    (profile.following ?? []).includes(uid);

  const mutualFriends = followingProfiles.filter(isMutual);
  const onlyFollowing = followingProfiles.filter(fp => !isMutual(fp));

  // Deduplicate search results against already-following list
  const filteredResults = searchResults.filter(
    u => !followingProfiles.some(f => f.id === u.id)
  );

  return (
    <div className="space-y-6">
      {/* Search / Contact import */}
      <div className="space-y-3">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name…"
              className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl pl-9 pr-4 py-3 text-sm font-medium text-slate-800 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={searching || !searchQuery.trim()}
            className="px-4 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 transition-all"
          >
            {searching ? '…' : 'Find'}
          </button>
        </form>

        {contactsSupported ? (
          <button
            onClick={handleContactImport}
            disabled={contactsImporting}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-60 transition-all"
          >
            <ContactIcon size={15} />
            {contactsImporting ? 'Reading contacts…' : 'Find from Contacts'}
          </button>
        ) : (
          <div className="w-full flex items-start gap-2.5 py-3 px-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <ContactIcon size={15} className="text-slate-400 dark:text-slate-500 mt-0.5 shrink-0" />
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 leading-relaxed">
              {getContactImportUnavailableReason()}
            </p>
          </div>
        )}
        {contactsError && (
          <p className="text-center text-xs text-rose-500 font-medium">{contactsError}</p>
        )}
      </div>

      {/* Search results */}
      <AnimatePresence>
        {filteredResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <p className="px-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Results</p>
            {filteredResults.map(u => (
              <FriendCard
                key={u.id}
                friend={u}
                isMutual={false}
                isFollowing={isFollowingUser(u.id)}
                currentUserId={currentUser.uid}
                onFollow={handleFollow}
                onUnfollow={handleUnfollow}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mutual friends */}
      {mutualFriends.length > 0 && (
        <div className="space-y-3">
          <p className="px-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Friends · {mutualFriends.length}
          </p>
          {mutualFriends.map(f => (
            <FriendCard
              key={f.id}
              friend={f}
              isMutual={true}
              isFollowing={true}
              currentUserId={currentUser.uid}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
            />
          ))}
        </div>
      )}

      {/* Only following (no mutual yet) */}
      {onlyFollowing.length > 0 && (
        <div className="space-y-3">
          <p className="px-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Following · {onlyFollowing.length}
          </p>
          {onlyFollowing.map(f => (
            <FriendCard
              key={f.id}
              friend={f}
              isMutual={false}
              isFollowing={true}
              currentUserId={currentUser.uid}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loadingFollowing && followingProfiles.length === 0 && filteredResults.length === 0 && (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-[3rem] border border-dashed border-indigo-100 dark:border-slate-800">
          <Users size={40} className="mx-auto text-indigo-100 dark:text-slate-800 mb-3" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 dark:text-slate-600">
            Find friends above
          </p>
          <p className="text-xs text-slate-300 dark:text-slate-700 mt-1 font-medium">
            Follow someone to see their streak &amp; daily words
          </p>
        </div>
      )}

      {/* Privacy note */}
      <p className="text-center text-[10px] text-slate-300 dark:text-slate-700 font-medium px-4">
        Mutual friends can see your daily words if you allow it in Profile settings.
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Social() {
  const { user, profile } = useAuth();
  const [tab, setTab] = useState<'league' | 'friends'>('league');
  // Trigger re-fetch of following profiles after follow/unfollow
  const [followVersion, setFollowVersion] = useState(0);

  if (!user || !profile) return null;

  return (
    <div className="p-4 sm:p-6 pb-24 space-y-6 max-w-lg mx-auto transition-colors duration-300">
      <header className="space-y-1">
        <div className="flex items-center space-x-2">
          <Trophy size={26} className="text-yellow-500" />
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white tracking-tighter italic">
            Friends League
          </h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
          Compete, connect, and learn together.
        </p>
      </header>

      {/* Tab switcher */}
      <div className="flex bg-slate-100 dark:bg-slate-800 rounded-2xl p-1">
        {(['league', 'friends'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest transition-all',
              tab === t
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400',
            )}
          >
            {t === 'league' ? '🏆 League' : '👥 Friends'}
          </button>
        ))}
      </div>

      {tab === 'league' ? (
        <LeagueTab currentUserId={user.uid} />
      ) : (
        <FriendsTab
          key={followVersion}
          currentUser={user}
          profile={profile}
          onProfileChange={() => setFollowVersion(v => v + 1)}
        />
      )}
    </div>
  );
}
