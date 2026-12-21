import { useCallback, useEffect, useRef, useState } from 'react';

import { ApiError } from '../lib/api/client';
import {
  TutorConnectionLost, tutorApi,
  type TutorMessage, type TutorPart, type TutorThread, type TutorThreadSummary, type TutorTool,
} from '../lib/api/tutor';
import { announceCreditsExhausted, announceCreditsSpent } from '../lib/billing/creditEvents';

/** The question being answered right now. It joins `messages` once it is finished. */
export interface PendingTurn {
  question:     string;
  /** What the tutor is doing right now, for the status line. */
  activity:     TutorTool | 'thinking' | 'writing';
  text:         string;
  /** The connection dropped and we are waiting for the saved answer. */
  reconnecting: boolean;
}

export type TutorError = 'network' | 'busy' | 'failed' | 'load';

/**
 * Which conversation is open, kept for the tab. Opening a lesson from an answer unmounts
 * this screen, and "back" has to lead to the conversation, not to an empty page. If the
 * answer was still being written, `awaiting` says what to wait for.
 */
interface OpenThread {
  threadId:  string;
  awaiting?: { question: string; seen: number };
}

const OPEN_THREAD_KEY = 'sprako:tutor:open';

function readOpenThread(): OpenThread | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(OPEN_THREAD_KEY) ?? 'null') as OpenThread | null;
    return typeof value?.threadId === 'string' ? value : null;
  } catch {
    return null;
  }
}

function rememberOpenThread(value: OpenThread | null): void {
  try {
    if (value) sessionStorage.setItem(OPEN_THREAD_KEY, JSON.stringify(value));
    else sessionStorage.removeItem(OPEN_THREAD_KEY);
  } catch { /* private mode: the conversation is still in the list */ }
}

/** Adds up to a little more than the server's own limit for one turn. */
const RECONNECT_DELAYS_MS = [1_000, 3_000, 6_000, 10_000, 15_000, 20_000, 25_000];

/** The server saves an answer even if nobody is listening, so ask until it shows up. */
async function waitForAnswer(threadId: string, seen: number, isCurrent: () => boolean): Promise<TutorThread | null> {
  for (const delay of RECONNECT_DELAYS_MS) {
    await new Promise((resolve) => setTimeout(resolve, delay));
    if (!isCurrent()) return null;
    const thread = await tutorApi.thread(threadId).catch(() => null);
    if (thread && thread.messages.length > seen) return thread;
  }
  return null;
}

export function useTutor() {
  const [threads, setThreads]   = useState<TutorThreadSummary[]>([]);
  const [cost, setCost]         = useState<number | null>(null);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [pending, setPending]   = useState<PendingTurn | null>(null);
  const [loading, setLoading]   = useState(() => readOpenThread() !== null);
  const [error, setError]       = useState<TutorError | null>(null);

  // Everything asynchronous belongs to a run. Opening another conversation, starting a
  // new one or leaving the screen begins a new run, and late results of the old are dropped.
  const run = useRef<AbortController | null>(null);
  const beginRun = useCallback(() => {
    run.current?.abort();
    run.current = new AbortController();
    return run.current.signal;
  }, []);

  const refreshThreads = useCallback(async () => {
    try {
      const result = await tutorApi.threads();
      setThreads(result.threads);
      setCost(result.cost);
    } catch { /* the list is secondary; asking still works without it */ }
  }, []);

  const showThread = useCallback((thread: TutorThread) => {
    setThreadId(thread.id);
    setMessages(thread.messages);
    setPending(null);
    setError(null);
    rememberOpenThread({ threadId: thread.id });
  }, []);

  /** Resolves false when the answer never came, so the caller can restore the question. */
  const reconnect = useCallback(async (id: string, seen: number, signal: AbortSignal): Promise<boolean> => {
    setPending((p) => p && { ...p, reconnecting: true });
    const thread = await waitForAnswer(id, seen, () => !signal.aborted);
    if (signal.aborted) return true;
    if (thread) {
      showThread(thread);
      announceCreditsSpent();
      void refreshThreads();
      return true;
    }
    setPending(null);
    setError('network');
    rememberOpenThread(seen > 0 ? { threadId: id } : null);
    return false;
  }, [refreshThreads, showThread]);

  const openThread = useCallback(async (id: string, awaiting?: OpenThread['awaiting']) => {
    const signal = beginRun();
    setPending(null);
    setError(null);
    setLoading(true);
    const thread = await tutorApi.thread(id).catch((err: unknown) => err);
    if (signal.aborted) return;
    setLoading(false);

    const loaded = thread instanceof Error ? null : (thread as TutorThread);
    if (awaiting && (loaded?.messages.length ?? 0) <= awaiting.seen) {
      if (loaded) { setThreadId(loaded.id); setMessages(loaded.messages); }
      setPending({ question: awaiting.question, activity: 'thinking', text: '', reconnecting: true });
      await reconnect(id, awaiting.seen, signal);
      return;
    }
    if (loaded) { showThread(loaded); return; }
    rememberOpenThread(null);
    // Gone (deleted elsewhere) is not worth an error message; anything else is.
    if (!(thread instanceof ApiError && thread.status === 404)) setError('load');
  }, [beginRun, reconnect, showThread]);

  useEffect(() => {
    void refreshThreads();
    const open = readOpenThread();
    if (open) void openThread(open.threadId, open.awaiting);
    return () => run.current?.abort();
  }, [openThread, refreshThreads]);

  const startNew = useCallback(() => {
    beginRun();
    setThreadId(null);
    setMessages([]);
    setPending(null);
    setError(null);
    setLoading(false);
    rememberOpenThread(null);
  }, [beginRun]);

  /** Resolves false when there is no answer, so the caller can put the question back. */
  const ask = useCallback(async (question: string): Promise<boolean> => {
    const signal = beginRun();
    const seen   = messages.length;
    let id    = threadId;
    let text  = '';
    let live  = false;
    const parts: TutorPart[] = [];

    setError(null);
    setPending({ question, activity: 'thinking', text: '', reconnecting: false });

    try {
      const done = await tutorApi.ask({ text: question, threadId: threadId ?? undefined }, (event) => {
        if (signal.aborted) return;
        if (event.type === 'start') {
          live = true;
          id = event.threadId;
          rememberOpenThread({ threadId: id, awaiting: { question, seen } });
        } else if (event.type === 'step') {
          setPending((p) => p && { ...p, activity: event.tool });
        } else if (event.type === 'text') {
          text += event.delta;
          setPending((p) => p && { ...p, text, activity: 'writing' });
        } else if (event.type === 'replace') {
          text = event.text;
          setPending((p) => p && { ...p, text });
        } else if (event.type === 'part') {
          parts.push(event.part);
        }
      }, signal);
      if (signal.aborted) return true;

      setThreadId(done.threadId);
      setMessages((all) => [
        ...all,
        { id: `${done.messageId}:question`, role: 'user', text: question, parts: [] },
        { id: done.messageId, role: 'assistant', text: text.trim(), parts },
      ]);
      setPending(null);
      setThreads((all) => [
        { id: done.threadId, title: done.title, updatedAt: new Date().toISOString() },
        ...all.filter((t) => t.id !== done.threadId),
      ]);
      rememberOpenThread({ threadId: done.threadId });
      if (done.creditsDeducted > 0) announceCreditsSpent();
      return true;
    } catch (err) {
      if (signal.aborted) return true;
      if (err instanceof TutorConnectionLost && live && id) return reconnect(id, seen, signal);

      setPending(null);
      rememberOpenThread(threadId ? { threadId } : null);
      if (err instanceof ApiError && err.status === 402) {
        announceCreditsExhausted({ feature: 'tutorMessage', message: err.message, deviceKeyHelps: false });
      } else if (err instanceof ApiError) {
        setError(err.status === 429 ? 'busy' : 'failed');
      } else {
        setError('network');
      }
      return false;
    }
  }, [beginRun, messages.length, reconnect, threadId]);

  const answerExercise = useCallback(async (messageId: string, exerciseId: string, choice: number) => {
    const graded = await tutorApi.answer(messageId, exerciseId, choice);
    setMessages((all) => all.map((m) => (m.id === messageId
      ? { ...m, parts: m.parts.map((p) => (p.kind === 'exercise' && p.id === exerciseId ? graded : p)) }
      : m)));
  }, []);

  const deleteThread = useCallback(async (id: string) => {
    await tutorApi.delete(id);
    setThreads((all) => all.filter((t) => t.id !== id));
    if (id === threadId) startNew();
  }, [startNew, threadId]);

  return {
    threads, cost, threadId, messages, pending, loading, error,
    ask, answerExercise, openThread, startNew, deleteThread, refreshThreads,
  };
}
