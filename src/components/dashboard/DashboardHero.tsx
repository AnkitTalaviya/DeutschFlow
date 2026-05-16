import { Clock3, Flame, Sparkles, Trophy } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';

interface DashboardHeroProps {
  firstName: string;
  level: string;
  xp: number;
  streak: number;
  dueCount: number;
  masteryPercent: number;
  estimatedMinutesToday: number;
  goalMinutes: number;
}

export function DashboardHero({
  firstName,
  level,
  xp,
  streak,
  dueCount,
  masteryPercent,
  estimatedMinutesToday,
  goalMinutes,
}: DashboardHeroProps) {
  const goalProgress = Math.min(100, Math.round((estimatedMinutesToday / Math.max(goalMinutes, 1)) * 100));

  return (
    <section className="overflow-hidden rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[radial-gradient(circle_at_top_left,_rgba(14,37,71,0.10),_transparent_38%),linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(250,246,236,0.92))] p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(201,162,78,0.10),_transparent_40%),linear-gradient(180deg,_rgba(14,37,71,0.98),_rgba(5,14,28,0.96))]">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24E]/30 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#0E2547] dark:border-[#C9A24E]/20 dark:bg-[#16315A]/70 dark:text-[#C9A24E]">
            <img src={logo} alt="DeutschFlow AI" className="w-4 h-4 object-contain dark:brightness-0 dark:invert" />
            Daily Learning HQ
          </div>
          <div>
            <h1 className="text-3xl font-serif font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">Hallo, {firstName}</h1>
            <p className="mt-1 max-w-sm text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Keep your German momentum strong with deliberate review, one focused grammar bite, and one practical phrase set.
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-[#0E2547] px-3 py-2 text-right text-white dark:bg-[#C9A24E] dark:text-[#0E2547]">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/70">Level</p>
          <p className="text-xl font-bold">{level}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: 'Daily Goal', value: `${estimatedMinutesToday}/${goalMinutes}m`, detail: `${goalProgress}% complete`, icon: Clock3, accent: 'text-[#0E2547] dark:text-[#C9A24E]' },
          { label: 'Streak', value: `${streak} days`, detail: 'Consistency compounds', icon: Flame, accent: 'text-amber-500 dark:text-amber-300' },
          { label: 'XP', value: `${xp.toLocaleString()}`, detail: 'Lifetime progress', icon: Trophy, accent: 'text-emerald-600 dark:text-emerald-300' },
          { label: 'Due Now', value: `${dueCount}`, detail: `${masteryPercent}% mastery`, icon: Sparkles, accent: 'text-rose-600 dark:text-rose-300' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-white/70 bg-white/85 p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]/85"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">{item.value}</p>
                  <p className="mt-1 text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{item.detail}</p>
                </div>
                <div className={`rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center dark:border-[rgba(250,246,236,0.10)] ${item.accent}`}>
                  <Icon size={18} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0E2547] via-[#2a569d] to-[#C9A24E] transition-all"
          style={{ width: `${goalProgress}%` }}
        />
      </div>
    </section>
  );
}
