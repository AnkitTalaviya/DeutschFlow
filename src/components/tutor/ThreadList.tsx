import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2 } from 'lucide-react';

import type { TutorThreadSummary } from '../../lib/api/tutor';
import { cn } from '../../lib/utils';
import { Button } from '../ui';

interface ThreadListProps {
  threads:   TutorThreadSummary[];
  currentId: string | null;
  onOpen:    (id: string) => void;
  onDelete:  (id: string) => Promise<void>;
}

export function ThreadList({ threads, currentId, onOpen, onDelete }: ThreadListProps) {
  const { t, i18n } = useTranslation();
  const [confirming, setConfirming] = useState<string | null>(null);
  const [failedId, setFailedId]     = useState<string | null>(null);

  const remove = async (id: string) => {
    setConfirming(null);
    setFailedId(null);
    try { await onDelete(id); } catch { setFailedId(id); }
  };

  if (threads.length === 0) {
    return <p className="px-4 py-5 font-body text-[14px] text-df-tx3">{t('tutor.historyEmpty')}</p>;
  }

  return (
    <ul className="max-h-[50dvh] divide-y divide-df-line-soft overflow-y-auto">
      {threads.map((thread) => (
        <li key={thread.id} className="flex items-center gap-1 pr-2">
          <button
            onClick={() => onOpen(thread.id)}
            aria-current={thread.id === currentId ? 'true' : undefined}
            className="min-w-0 flex-1 px-4 py-3 text-left font-body transition-colors hover:bg-df-s2"
          >
            <span className={cn('block truncate text-[14px]', thread.id === currentId ? 'font-semibold text-df-tx' : 'text-df-tx2')}>
              {thread.title}
            </span>
            <span className={cn('block text-[12px]', failedId === thread.id ? 'text-df-rose' : 'text-df-tx3')}>
              {failedId === thread.id
                ? t('tutor.deleteFailed')
                : new Date(thread.updatedAt).toLocaleDateString(i18n.language, { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </button>
          {confirming === thread.id ? (
            <span className="flex shrink-0 items-center gap-1">
              <Button size="sm" variant="destructive" onClick={() => void remove(thread.id)}>{t('tutor.delete')}</Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirming(null)}>{t('tutor.keep')}</Button>
            </span>
          ) : (
            <button
              onClick={() => setConfirming(thread.id)}
              aria-label={t('tutor.deleteThread', { title: thread.title })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-df-tx4 transition-colors hover:text-df-rose"
            >
              <Trash2 size={16} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
