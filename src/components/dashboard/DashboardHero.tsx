import { Clock3, Flame, Sparkles, Trophy } from 'lucide-react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
  const goalProgress = Math.min(100, Math.round((estimatedMinutesToday / Math.max(goalMinutes, 1)) * 100));

  return (
    <section className="overflow-hidden rounded-[2rem] border border-df-line bg-[radial-gradient(circle_at_top_left,_rgba(14,37,71,0.10),_transparent_38%),linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(250,246,236,0.92))] p-5 shadow-[0_25px_60px_-35px_rgba(14,37,71,0.25)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(201,162,78,0.10),_transparent_40%),linear-gradient(180deg,_rgba(14,37,71,0.98),_rgba(5,14,28,0.96))] dark:shadow-none">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24E]/30 bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-[#0E2547] shadow-sm dark:border-[#C9A24E]/20 bg-df-s1/70 dark:text-[#C9A24E]">
            <img src={logo} alt="Sprako AI" className="w-4 h-4 object-contain dark:brightness-0 dark:invert" />
            {t('dashboard.dailyLearningHQ')}
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-df-tx">{t('dashboard.greeting', { name: firstName })}</h1>
            <p className="mt-1 max-w-sm text-sm font-medium leading-relaxed text-df-tx2">
              {t('dashboard.heroDesc')}
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-[#0E2547] px-3 py-2 text-right text-white dark:bg-[#C9A24E] dark:text-[#0E2547]">
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white/70">{t('dashboard.level')}</p>
          <p className="text-xl font-black">{level}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: t('dashboard.statDailyGoal'), value: `${estimatedMinutesToday}/${goalMinutes}m`, detail: t('dashboard.goalComplete', { progress: goalProgress }), icon: Clock3, accent: 'text-[#0E2547] dark:text-[#C9A24E]' },
          { label: t('dashboard.statStreak'), value: t('common.days', { count: streak }), detail: t('dashboard.consistencyCompounds'), icon: Flame, accent: 'text-df-amber dark:text-df-amber' },
          { label: t('dashboard.statXP'), value: xp.toLocaleString(), detail: t('dashboard.lifetimeProgress'), icon: Trophy, accent: 'text-df-mint dark:text-df-mint' },
          { label: t('dashboard.statDueNow'), value: `${dueCount}`, detail: t('dashboard.masteryPercent', { percent: masteryPercent }), icon: Sparkles, accent: 'text-df-rose dark:text-df-rose' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-[1.5rem] border border-white/70 bg-white/85 p-4 shadow-sm border-df-line bg-df-s1/85"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-df-tx4">{item.label}</p>
                  <p className="mt-2 text-2xl font-black tracking-tight text-df-tx">{item.value}</p>
                  <p className="mt-1 text-xs font-medium text-df-tx3">{item.detail}</p>
                </div>
                <div className={`rounded-2xl bg-df-s2 p-3 bg-df-s2 ${item.accent}`}>
                  <Icon size={18} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-df-s3/80 bg-df-s2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0E2547] via-[#2a569d] to-[#C9A24E] transition-all"
          style={{ width: `${goalProgress}%` }}
        />
      </div>
    </section>
  );
}
