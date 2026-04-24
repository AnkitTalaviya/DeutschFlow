import { useState, useEffect } from 'react';
import { User, LogOut, Moon, Sun, ChevronRight, GraduationCap, Eye } from 'lucide-react';
import { signOut, db } from '../lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { GERMAN_LEVELS } from '../constants';
import { cn } from '../lib/utils';
import { AIProviderStatusCard } from './AIProviderStatusCard';

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'w-14 h-8 rounded-full p-1 transition-colors duration-300 relative',
        on ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700',
      )}
    >
      <div className={cn(
        'w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300',
        on ? 'translate-x-6' : 'translate-x-0',
      )} />
    </button>
  );
}

export function Profile() {
  const { profile } = useAuth();
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const updateProfile = async (fields: Record<string, unknown>) => {
    if (!profile) return;
    try {
      await updateDoc(doc(db, 'users', profile.id), fields);
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  if (!profile) return null;

  return (
    <div className="p-6 pb-24 space-y-8 max-w-lg mx-auto">
      <header className="flex flex-col items-center space-y-4 pt-4">
        <div className="relative">
          <img
            src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.id}`}
            className="w-24 h-24 rounded-[2rem] border-4 border-white dark:border-slate-800 shadow-xl"
            alt="Profile"
          />
          <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg ring-4 ring-white dark:ring-slate-900">
            <User size={16} />
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">{profile.displayName}</h1>
          <div className="flex items-center justify-center gap-3 mt-1">
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">{profile.level}</span>
            <span className="text-[9px] text-slate-300 dark:text-slate-600">·</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{(profile.xp ?? 0).toLocaleString()} XP</span>
            <span className="text-[9px] text-slate-300 dark:text-slate-600">·</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-orange-500">🔥 {profile.streak ?? 0}</span>
          </div>
        </div>
      </header>

      {/* Settings */}
      <section className="space-y-3">
        <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Settings</h3>

        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden p-6 space-y-6">
          {/* Level */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 mb-2">
              <GraduationCap size={16} className="text-indigo-600" />
              <span className="font-bold text-slate-800 dark:text-white text-sm">German Level</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {GERMAN_LEVELS.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => updateProfile({ level: lvl })}
                  className={cn(
                    'py-2 rounded-xl font-bold text-xs transition-all border',
                    profile.level === lvl
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-700 border-transparent text-slate-400 hover:border-slate-200',
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-50 dark:bg-slate-700 w-full" />

          {/* Dark mode */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                {darkMode ? <Moon size={20} /> : <Sun size={20} />}
              </div>
              <span className="font-bold text-slate-800 dark:text-white">Dark Mode</span>
            </div>
            <Toggle on={darkMode} onToggle={() => setDarkMode(d => !d)} />
          </div>

          <div className="h-px bg-slate-50 dark:bg-slate-700 w-full" />

          {/* Friends vocab visibility */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Eye size={20} />
              </div>
              <div>
                <span className="font-bold text-slate-800 dark:text-white block leading-tight">Share Daily Words</span>
                <span className="text-[10px] text-slate-400 font-medium">Let mutual friends see what you learned</span>
              </div>
            </div>
            <Toggle
              on={profile.allowFriendsToSeeVocab ?? true}
              onToggle={() => updateProfile({ allowFriendsToSeeVocab: !(profile.allowFriendsToSeeVocab ?? true) })}
            />
          </div>
        </div>
      </section>

      <AIProviderStatusCard />

      {/* Account */}
      <section className="space-y-3">
        <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Account</h3>
        <button
          onClick={() => signOut()}
          className="w-full bg-white dark:bg-slate-800 text-rose-600 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-between group transition-all shadow-sm"
        >
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-rose-50 dark:bg-rose-900/20 rounded-xl flex items-center justify-center text-rose-600">
              <LogOut size={18} />
            </div>
            <span className="font-bold uppercase tracking-widest text-[10px]">Sign Out</span>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </button>
      </section>

      <div className="text-center pt-8">
        <p className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.4em]">DeutschFlow AI v1.2</p>
      </div>
    </div>
  );
}
