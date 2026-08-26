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
    <section className="space-y-4 rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
            {t('weeklyChart.title')}
          </p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-df-tx">
            {isCurrentWeek ? t('weeklyChart.thisWeek') : dateRange}
          </h2>
          {isCurrentWeek && (
            <p className="mt-0.5 text-xs font-medium text-df-tx4">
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
            className="rounded-xl bg-df-s2 p-2 text-df-tx3 transition-colors hover:bg-df-s3 disabled:opacity-25"
            aria-label={t('weeklyChart.previousWeek')}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => setWeekOffset((w) => Math.max(w - 1, 0))}
            disabled={isCurrentWeek}
            className="rounded-xl bg-df-s2 p-2 text-df-tx3 transition-colors hover:bg-df-s3 disabled:opacity-25"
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
          <span className="text-df-tx3">
            {t('weeklyChart.reviewedCount', { count: totalReviewed })}
          </span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-df-mint" />
          <span className="text-df-tx3">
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

      {/* An all-zero week rendered as two flat lines pinned to the bottom, with
          no Y axis and no message — indistinguishable from a broken feed. That
          is exactly how this looked while nothing was reporting its counts. */}
      {totalReviewed === 0 && totalRetained === 0 ? (
        <div className="flex h-48 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-df-line px-6 text-center">
          <p className="text-sm font-bold text-df-tx3">
            {isCurrentWeek ? t('weeklyChart.emptyThisWeek') : t('weeklyChart.emptyPastWeek')}
          </p>
          <p className="text-xs text-df-tx4">{t('weeklyChart.emptyHint')}</p>
        </div>
      ) : (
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
      )}
    </section>
  );
}
