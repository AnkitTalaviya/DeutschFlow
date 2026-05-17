import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { buildWeeklyReviewData, type StudySessionSummary } from '../../lib/progress/metrics';
import { getShiftedLocalISODate } from '../../lib/date';

const MAX_WEEKS_BACK = 12;

function formatDateRange(weekOffset: number): string {
  const endISO   = getShiftedLocalISODate(weekOffset * -7);
  const startISO = getShiftedLocalISODate(-6 + weekOffset * -7);

  const fmt = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return `${fmt(startISO)} – ${fmt(endISO)}`;
}

export function WeeklyLearningChart({
  studySessions,
}: {
  studySessions: StudySessionSummary[];
}) {
  const { t } = useTranslation();
  const [weekOffset, setWeekOffset] = useState(0);

  const data = useMemo(
    () => buildWeeklyReviewData(studySessions, weekOffset),
    [studySessions, weekOffset],
  );

  const totalReviewed = data.reduce((s, d) => s + d.reviewed, 0);
  const totalRetained = data.reduce((s, d) => s + d.retained, 0);
  const dateRange     = formatDateRange(weekOffset);
  const isCurrentWeek = weekOffset === 0;

  return (
    <section className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            {t('weeklyChart.title')}
          </p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">
            {isCurrentWeek ? t('weeklyChart.thisWeek') : dateRange}
          </h2>
          {isCurrentWeek && (
            <p className="mt-0.5 text-xs font-medium text-slate-400 dark:text-slate-500">
              {dateRange}
            </p>
          )}
        </div>

        {/* Week navigation */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setWeekOffset((w) => Math.min(w + 1, MAX_WEEKS_BACK))}
            disabled={weekOffset >= MAX_WEEKS_BACK}
            className="rounded-xl bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200 disabled:opacity-25 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label={t('weeklyChart.previousWeek')}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset((w) => Math.max(w - 1, 0))}
            disabled={isCurrentWeek}
            className="rounded-xl bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200 disabled:opacity-25 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label={t('weeklyChart.nextWeek')}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Mini stats */}
      <div className="flex items-center gap-4 text-xs font-bold">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#0E2547]" />
          <span className="text-slate-500 dark:text-slate-400">
            {t('weeklyChart.reviewedCount', { count: totalReviewed })}
          </span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="text-slate-500 dark:text-slate-400">
            {t('weeklyChart.retainedCount', { count: totalRetained })}
          </span>
        </span>
        {!isCurrentWeek && (
          <button
            type="button"
            onClick={() => setWeekOffset(0)}
            className="ml-auto text-[10px] font-black uppercase tracking-wider text-[#C9A24E]"
          >
            {t('weeklyChart.backToNow')}
          </button>
        )}
      </div>

      {/* Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="reviewedGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0E2547" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0E2547" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="retainedGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '1rem',
                border: '1px solid rgba(148,163,184,0.2)',
                backgroundColor: 'rgba(15,23,42,0.96)',
                color: '#fff',
                fontSize: 12,
              }}
              formatter={(value: number, name: string) => [
                value,
                name === 'reviewed' ? t('weeklyChart.reviewed') : t('weeklyChart.retained'),
              ]}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Area
              type="monotone"
              dataKey="reviewed"
              stroke="#0E2547"
              fill="url(#reviewedGradient)"
              strokeWidth={2.5}
            />
            <Area
              type="monotone"
              dataKey="retained"
              stroke="#10b981"
              fill="url(#retainedGradient)"
              strokeWidth={2.5}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
