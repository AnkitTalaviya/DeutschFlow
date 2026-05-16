import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

import type { DailyPlanTask } from '../../lib/progress/dailyPlan';
import type { AppView } from '../../types';

export function DailyPlanCard({
  tasks,
  onOpenView,
}: {
  tasks: DailyPlanTask[];
  onOpenView: (view: AppView) => void;
}) {
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Daily Plan</p>
          <h2 className="mt-1 text-xl font-serif font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">What to do next</h2>
        </div>
        <div className="rounded-2xl bg-[rgba(201,162,78,0.10)] px-3 py-2 text-xs font-bold text-[#0E2547] dark:text-[#C9A24E]">
          {completedCount}/{tasks.length}
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => onOpenView(task.view)}
            className="flex w-full items-start justify-between gap-3 rounded-xl border border-[rgba(14,37,71,0.08)] bg-[#FAF6EC] px-4 py-4 text-left transition-all hover:border-[rgba(14,37,71,0.20)] hover:bg-white dark:border-[rgba(250,246,236,0.08)] dark:bg-[#16315A] dark:hover:border-[rgba(250,246,236,0.20)]"
          >
            <div className="flex gap-3">
              <div className="mt-0.5 text-[#C9A24E]">
                {task.completed ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">{task.title}</p>
                  {task.usesAI && (
                    <span className="rounded-full bg-[#0E2547] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white dark:bg-[#C9A24E] dark:text-[#0E2547]">
                      Uses AI
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{task.description}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0E2547] dark:text-[#C9A24E]">{task.ctaLabel}</p>
              </div>
            </div>
            <ChevronRight size={18} className="mt-1 text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]" />
          </button>
        ))}
      </div>
    </section>
  );
}
