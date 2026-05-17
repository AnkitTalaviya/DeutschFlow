import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';

import type { WeakTopic } from '../../lib/learn/recommendationEngine';

interface WeakTopicsPanelProps {
  topics: WeakTopic[];
}

export function WeakTopicsPanel({ topics }: WeakTopicsPanelProps) {
  const { t } = useTranslation();

  if (topics.length === 0) {
    return (
      <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
          {t('learnPath.weakTopics')}
        </p>
        <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">
          {t('learnPath.weakTopicsEmpty')}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <AlertCircle size={16} className="text-amber-500" />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600">
          {t('learnPath.weakTopics')}
        </p>
      </div>
      <div className="mt-4 space-y-2">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70"
          >
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">{topic.title}</span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{topic.reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

