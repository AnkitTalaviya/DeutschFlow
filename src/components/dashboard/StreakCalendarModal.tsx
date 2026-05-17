import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { getLocalISODate } from '../../lib/date';
import type { StudySessionSummary } from '../../lib/progress/metrics';

interface Props {
  open: boolean;
  onClose: () => void;
  streak: number;
  studySessions: StudySessionSummary[];
}

const MONTH_KEYS = [
  'january','february','march','april','may','june',
  'july','august','september','october','november','december',
] as const;

function getLongestStreak(dates: Set<string>): number {
  if (dates.size === 0) return 0;
  const sorted = [...dates].sort();
  let longest = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    const [py, pm, pd] = sorted[i - 1].split('-').map(Number);
    const [cy, cm, cd] = sorted[i].split('-').map(Number);
    const diff = Math.round(
      (new Date(cy, cm - 1, cd).getTime() - new Date(py, pm - 1, pd).getTime()) / 86_400_000,
    );
    if (diff === 1) { current++; longest = Math.max(longest, current); }
    else { current = 1; }
  }
  return longest;
}

function firstWeekdayOfMonth(year: number, month: number): number {
  // Sun=0 → Mon=0..Sun=6
  return (new Date(year, month, 1).getDay() + 6) % 7;
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function toDateStr(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function StreakCalendarModal({ open, onClose, streak, studySessions }: Props) {
  const { t } = useTranslation();
  const MONTHS    = MONTH_KEYS.map((k) => t(`streak.months.${k}`));
  const DOW_LABELS: string[] = t('streak.dow', { returnObjects: true }) as string[];
  const today = new Date();
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  // Re-sync to current month whenever modal opens
  useEffect(() => {
    if (open) {
      setViewYear(today.getFullYear());
      setViewMonth(today.getMonth());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Body scroll lock
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const studyDates = useMemo(
    () => new Set(
      studySessions
        .map((s) => s.date ? getLocalISODate(new Date(s.date)) : null)
        .filter((d): d is string => Boolean(d)),
    ),
    [studySessions],
  );

  const longestStreak = useMemo(() => getLongestStreak(studyDates), [studyDates]);

  const isCurrentMonth =
    viewYear === today.getFullYear() && viewMonth === today.getMonth();

  function prevMonth() {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
    else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (isCurrentMonth) return;
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
    else setViewMonth((m) => m + 1);
  }

  const cells = useMemo<(number | null)[]>(() => {
    const leading = firstWeekdayOfMonth(viewYear, viewMonth);
    const total = daysInMonth(viewYear, viewMonth);
    const grid: (number | null)[] = [
      ...Array<null>(leading).fill(null),
      ...Array.from({ length: total }, (_, i) => i + 1),
    ];
    while (grid.length % 7 !== 0) grid.push(null);
    return grid;
  }, [viewYear, viewMonth]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] dark:bg-slate-900"
          >
            {/* Drag handle */}
            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-slate-200 dark:bg-slate-700" />

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3">
              <div className="flex items-center gap-2">
                <Flame size={20} className="text-amber-500" />
                <h2 className="text-lg font-black text-slate-950 dark:text-white">{t('streak.history')}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 px-5 pb-5">
              {[
                { label: t('streak.current'),   value: `${streak}d`,          color: 'text-amber-500' },
                { label: t('streak.longest'),   value: `${longestStreak}d`,   color: 'text-[#0E2547] dark:text-[#C9A24E]' },
                { label: t('streak.totalDays'), value: String(studyDates.size), color: 'text-emerald-500' },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-slate-50 p-3 text-center dark:bg-slate-800"
                >
                  <p className={cn('text-2xl font-black', color)}>{value}</p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Month navigation */}
            <div className="flex items-center justify-between px-5 pb-3">
              <button
                type="button"
                onClick={prevMonth}
                aria-label={t('weeklyChart.previousWeek')}
                className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm font-black text-slate-800 dark:text-slate-100">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                disabled={isCurrentMonth}
                aria-label={t('weeklyChart.nextWeek')}
                className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 disabled:opacity-25 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Day-of-week headers */}
            <div className="grid grid-cols-7 px-5 pb-1">
              {DOW_LABELS.map((label, i) => (
                <div
                  key={i}
                  className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-y-1 px-4 pb-8">
              {cells.map((day, i) => {
                if (!day) return <div key={i} />;

                const dateStr = toDateStr(viewYear, viewMonth, day);
                const isToday = dateStr === todayStr;
                const hasStudy = studyDates.has(dateStr);
                const isFuture = dateStr > todayStr;

                return (
                  <div key={i} className="flex aspect-square items-center justify-center">
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition-colors',
                        hasStudy && 'bg-amber-400 text-white shadow-sm shadow-amber-400/30',
                        !hasStudy && isToday && 'ring-2 ring-[#0E2547] text-[#0E2547] dark:ring-[#C9A24E] dark:text-[#C9A24E]',
                        !hasStudy && !isToday && !isFuture && 'text-slate-500 dark:text-slate-400',
                        isFuture && 'text-slate-200 dark:text-slate-700',
                      )}
                    >
                      {hasStudy ? (
                        <span title={dateStr}>🔥</span>
                      ) : (
                        day
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-5 px-5 pb-6 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-amber-400 text-[9px]">🔥</span>
                {t('streak.studied')}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded ring-2 ring-[#0E2547] text-[8px] font-black text-[#0E2547] dark:ring-[#C9A24E] dark:text-[#C9A24E]">T</span>
                {t('streak.today')}
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
