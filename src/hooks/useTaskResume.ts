import { useCallback, useEffect, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import {
  clearResumePoint, readResumePoint, saveResumePoint,
} from '../lib/progress/resumeStore';

/**
 * Resume for a training task.
 *
 * A training task is not a queue — every gap is on one page, so there is no
 * index to come back to. What has to survive is the answers already filled in.
 * The hook keeps them in the resume store and hands them back on the next
 * visit, but never applies them by itself: the learner is offered the choice,
 * the same way a part-finished flashcard deck is.
 *
 * `answers` must be JSON-serialisable — every task page keeps a plain
 * `Record<number, …>`, which it is.
 */
export function useTaskResume<T extends Record<string, unknown> | Record<number, unknown>>({
  taskId,
  label,
  answers,
  answeredCount,
  total,
  finished,
  onRestore,
}: {
  taskId: string;
  label: string;
  answers: T;
  answeredCount: number;
  total: number;
  /** Once submitted there is nothing left to resume. */
  finished: boolean;
  onRestore: (answers: T) => void;
}) {
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const [saved, setSaved] = useState<T | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  /** Only look for saved work once, on the way in. */
  const checked = useRef(false);

  useEffect(() => {
    if (checked.current || !uid || !taskId) return;
    checked.current = true;
    const point = readResumePoint(uid, 'training', taskId);
    const stored = point?.data?.answers as T | undefined;
    if (stored && Object.keys(stored).length > 0) {
      setSaved(stored);
      setSavedCount(point?.index ?? Object.keys(stored).length);
    }
  }, [taskId, uid]);

  // Write on every answer. Leaving a task is rarely a deliberate act, so
  // waiting for an explicit save would lose the work most of the time.
  useEffect(() => {
    if (!uid || !taskId || finished) return;
    if (answeredCount <= 0) return;
    saveResumePoint(uid, {
      kind: 'training',
      key: taskId,
      label,
      index: answeredCount,
      total,
      data: { answers },
    });
  }, [uid, taskId, label, answers, answeredCount, total, finished]);

  // A submitted task is finished; its saved answers are noise from here on.
  useEffect(() => {
    if (finished && uid && taskId) clearResumePoint(uid, 'training', taskId);
  }, [finished, taskId, uid]);

  const restore = useCallback(() => {
    if (saved) onRestore(saved);
    setSaved(null);
  }, [onRestore, saved]);

  const discard = useCallback(() => {
    if (uid && taskId) clearResumePoint(uid, 'training', taskId);
    setSaved(null);
  }, [taskId, uid]);

  return {
    /** Saved answers are waiting and the learner has not yet chosen. */
    hasSaved: saved !== null,
    savedCount,
    restore,
    discard,
  };
}
