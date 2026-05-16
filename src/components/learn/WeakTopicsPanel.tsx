import { AlertCircle } from 'lucide-react';

import type { WeakTopic } from '../../lib/learn/recommendationEngine';

interface WeakTopicsPanelProps {
  topics: WeakTopic[];
}

export function WeakTopicsPanel({ topics }: WeakTopicsPanelProps) {
  if (topics.length === 0) {
    return (
      <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Weak Topics
        </p>
        <p className="mt-2 text-sm font-bold text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
          No weak topics yet. Your review list will appear here after quizzes and flashcards.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <div className="flex items-center gap-2">
        <AlertCircle size={16} className="text-[#C9A24E]" />
        <p className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Weak Topics
        </p>
      </div>
      <div className="mt-4 space-y-2">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF6EC] px-3 py-2.5 dark:bg-[rgba(250,246,236,0.04)]"
          >
            <span className="text-xs font-bold text-[#0E2547] dark:text-[#FAF6EC]">{topic.title}</span>
            <span className="text-[10px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{topic.reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
