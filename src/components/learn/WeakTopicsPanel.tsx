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
      <section className="rounded-3xl border border-df-line p-5 shadow-sm bg-df-s1">
        <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
          {t('learnPath.weakTopics')}
        </p>
        <p className="mt-2 text-sm font-bold text-df-tx2">
          {t('learnPath.weakTopicsEmpty')}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-df-line p-5 shadow-sm bg-df-s1">
      <div className="flex items-center gap-2">
        <AlertCircle size={16} className="text-df-amber" />
        <p className="text-[10px] font-black uppercase tracking-widest text-df-tx4">
          {t('learnPath.weakTopics')}
        </p>
      </div>
      <div className="mt-4 space-y-2">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="flex items-center justify-between gap-3 rounded-2xl bg-df-s2 px-3 py-2.5 bg-df-s2/70"
          >
            <span className="text-xs font-black text-df-tx2">{topic.title}</span>
            <span className="text-[10px] font-bold text-df-tx4">{topic.reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

