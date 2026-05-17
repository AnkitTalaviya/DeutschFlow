import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { DailyPlanTask } from '../../lib/progress/dailyPlan';
import type { AppView } from '../../types';

export function DailyPlanCard({
  tasks,
  onOpenView,
}: {
  tasks: DailyPlanTask[];
  onOpenView: (view: AppView) => void;
}) {
  const { t } = useTranslation();
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('dashboard.dailyPlan')}</p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">{t('dashboard.whatToDoNext')}</h2>
        </div>
        <div className="rounded-2xl bg-indigo-50 px-3 py-2 text-xs font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
          {completedCount}/{tasks.length}
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => onOpenView(task.view)}
            className="flex w-full items-start justify-between gap-3 rounded-[1.5rem] border border-slate-100 bg-slate-50 px-4 py-4 text-left transition-all hover:border-indigo-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900/50"
          >
            <div className="flex gap-3">
              <div className="mt-0.5 text-indigo-500">
                {task.completed ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-black text-slate-900 dark:text-white">{task.title}</p>
                  {task.usesAI && (
                    <span className="rounded-full bg-slate-900 px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white dark:bg-indigo-500">
                      {t('dashboard.usesAI')}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{task.description}</p>
                <p className="mt-2 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">{task.ctaLabel}</p>
              </div>
            </div>
            <ChevronRight size={18} className="mt-1 text-slate-300 dark:text-slate-600" />
          </button>
        ))}
      </div>
    </section>
  );
}
