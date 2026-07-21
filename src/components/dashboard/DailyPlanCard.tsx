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
    <section className="space-y-4 rounded-[2rem] border border-df-line p-5 shadow-sm bg-df-s1">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('dashboard.dailyPlan')}</p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-df-tx">{t('dashboard.whatToDoNext')}</h2>
        </div>
        <div className="rounded-2xl bg-df-coral/10 px-3 py-2 text-xs font-black text-df-coral dark:text-df-coral">
          {completedCount}/{tasks.length}
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => onOpenView(task.view)}
            className="flex w-full items-start justify-between gap-3 rounded-[1.5rem] border border-df-line bg-df-s2 px-4 py-4 text-left transition-all hover:border-df-coral/25 hover:bg-white bg-df-bg dark:hover:border-df-coral/25"
          >
            <div className="flex gap-3">
              <div className="mt-0.5 text-df-coral">
                {task.completed ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-black text-df-tx">{task.title}</p>
                  {task.usesAI && (
                    <span className="rounded-full bg-df-s1 px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white bg-df-coral/10">
                      {t('dashboard.usesAI')}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium leading-relaxed text-df-tx3">{task.description}</p>
                <p className="mt-2 text-[10px] font-black uppercase tracking-[0.22em] text-df-coral">{task.ctaLabel}</p>
              </div>
            </div>
            <ChevronRight size={18} className="mt-1 text-df-tx4" />
          </button>
        ))}
      </div>
    </section>
  );
}
