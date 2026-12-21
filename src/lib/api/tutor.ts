/**
 * The tutor API. Shapes mirror backend/src/lib/tutor/types.ts.
 */

import { ApiError, api } from './client';
import type { CEFRLevel } from '../../types';

export type TutorTool =
  | 'weak_topics'
  | 'find_lessons'
  | 'read_lesson'
  | 'search_vocabulary'
  | 'give_exercise'
  | 'suggest_flashcards';

export interface TutorLessonLink {
  kind:  'lesson';
  id:    string;
  title: string;
  level: CEFRLevel;
}

/** correctIndex and explanation stay null until the server has recorded an answer. */
export interface TutorExercise {
  kind:         'exercise';
  id:           string;
  question:     string;
  options:      string[];
  chosenIndex:  number | null;
  correctIndex: number | null;
  explanation:  string | null;
}

export interface TutorCard {
  word:               string;
  article:            'der' | 'die' | 'das' | null;
  plural:             string | null;
  partOfSpeech:       'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'other';
  translation:        string;
  example:            string;
  exampleTranslation: string;
  alreadySaved:       boolean;
}

export interface TutorFlashcards {
  kind:  'flashcards';
  id:    string;
  level: CEFRLevel;
  cards: TutorCard[];
}

export type TutorPart = TutorLessonLink | TutorExercise | TutorFlashcards;

export interface TutorMessage {
  id:    string;
  role:  'user' | 'assistant';
  text:  string;
  parts: TutorPart[];
}

export interface TutorThreadSummary {
  id:        string;
  title:     string;
  updatedAt: string;
}

export interface TutorThread {
  id:       string;
  title:    string;
  messages: TutorMessage[];
}

export interface TutorDone {
  type:            'done';
  threadId:        string;
  title:           string;
  messageId:       string;
  creditsDeducted: number;
}

export type TutorEvent =
  | { type: 'start'; threadId: string }
  | { type: 'step';  tool: TutorTool }
  | { type: 'part';  part: TutorPart }
  | { type: 'text';  delta: string }
  | { type: 'replace'; text: string }
  | { type: 'error'; status: number; message: string }
  | TutorDone;

/**
 * The connection ended before the answer did. The server finishes and saves the turn
 * regardless, so this means "look again shortly", not "it failed".
 */
export class TutorConnectionLost extends Error {
  constructor() {
    super('The connection was lost.');
    this.name = 'TutorConnectionLost';
  }
}

/** Reads server-sent events from a fetch body. EventSource cannot POST, hence by hand. */
export async function* readTutorEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<TutorEvent> {
  const reader  = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      // stream: true holds back half an umlaut until the rest of it arrives.
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });

      let end: number;
      while ((end = buffer.indexOf('\n\n')) !== -1) {
        const block = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        // Anything else is a comment, which is how the server keeps the line open.
        if (block.startsWith('data: ')) yield JSON.parse(block.slice(6)) as TutorEvent;
      }
      if (done) return;
    }
  } finally {
    reader.releaseLock();
  }
}

export const tutorApi = {
  threads: () => api.get<{ threads: TutorThreadSummary[]; cost: number }>('/api/tutor/threads'),
  thread:  (id: string) => api.get<TutorThread>(`/api/tutor/threads/${id}`),
  delete:  (id: string) => api.delete<{ deleted: boolean }>(`/api/tutor/threads/${id}`),
  answer:  (messageId: string, exerciseId: string, choice: number) =>
    api.post<TutorExercise>('/api/tutor/exercises/answer', { messageId, exerciseId, choice }),

  /** Asks a question and reports events as they arrive. Resolves with the last one. */
  async ask(
    question: { text: string; threadId?: string },
    onEvent: (event: TutorEvent) => void,
    signal?: AbortSignal,
  ): Promise<TutorDone> {
    const res = await api.stream('/api/tutor/messages', question, signal);
    if (!res?.body) throw new TutorConnectionLost();
    try {
      for await (const event of readTutorEvents(res.body)) {
        if (event.type === 'error') throw new ApiError(event.message, event.status);
        onEvent(event);
        if (event.type === 'done') return event;
      }
    } catch (err) {
      if (err instanceof ApiError || signal?.aborted) throw err;
      throw new TutorConnectionLost();
    }
    throw new TutorConnectionLost();
  },
};
