import type { CEFRLevel } from '../types';

/**
 * Zertifikatstraining — exam-style practice tasks.
 *
 * These deliberately do not name any particular certificate. The section
 * shapes (a gapped text, a reading text with questions, a writing brief) are
 * the common currency of German exams generally, and a learner benefits from
 * the format practice regardless of which one they eventually sit.
 *
 * The thing that makes this teaching rather than testing is `TrainingGap.tests`
 * and `topicId`: every gap records which grammar point it is probing, and can
 * point at the grammar topic that teaches it. A wrong answer therefore ends
 * with a route to the lesson instead of just a red cross.
 */

export type TrainingSkill =
  | 'sprachbausteine'   // gapped text — grammar and structure words
  | 'lesen'             // reading comprehension
  | 'hoeren'            // listening
  | 'schreiben'         // guided writing
  | 'sprechen';         // guided speaking

export interface TrainingGap {
  /** 1-based, matches the number shown in the text. */
  number: number;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  /** Why the right one is right — shown in review, never before submitting. */
  explanation: string;
  /** The grammar point being probed, e.g. 'Possessivartikel im Akkusativ'. */
  tests: string;
  /** Optional grammar topic id, so review can link to the lesson. */
  topicId?: string;
}

export interface ClozeTask {
  id: string;
  skill: 'sprachbausteine';
  level: CEFRLevel;
  title: string;
  /** The instruction line, in German, as an exam would phrase it. */
  instruction: string;
  /** Suggested working time in minutes; the timer is opt-in. */
  minutes: number;
  /** Text with {{1}} … {{n}} markers where the gaps go. */
  text: string;
  gaps: TrainingGap[];
  /** One line on what this task is training, shown before starting. */
  focus: string;
}

export interface ReadingQuestion {
  number: number;
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
  /** Where in the text the answer is found — teaches evidence-locating. */
  evidence: string;
}

export interface ReadingTask {
  id: string;
  /**
   * Listening reuses this shape. There is no audio file: the text is spoken by
   * the device's German voice via the existing speech hook, and kept hidden
   * until the learner has answered. That is closer to real listening practice
   * than a transcript on screen, it works offline on the phone, and it lets the
   * learner slow the voice down instead of replaying a fixed recording.
   */
  skill: 'lesen' | 'hoeren';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  text: string;
  questions: ReadingQuestion[];
  focus: string;
}

/** Writing and speaking cannot be auto-marked, so they ship a checklist the
 *  learner marks off themselves — which is also how exam criteria are worded. */
export interface ProductionTask {
  id: string;
  skill: 'schreiben' | 'sprechen';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  /** The situation the learner responds to. */
  prompt: string;
  /** Points that must be covered — mirrors the real marking sheet. */
  mustCover: string[];
  /** Ready-made openers so a blank page is never the obstacle. */
  usefulPhrases: string[];
  /** Self-check items, phrased as questions. */
  checklist: string[];
  focus: string;
}

export type TrainingTask = ClozeTask | ReadingTask | ProductionTask;

export interface TrainingResult {
  taskId: string;
  correct: number;
  total: number;
  /** Grammar points missed, for the "what to review" list. */
  weakPoints: string[];
  completedAt: string;
}

export const TRAINING_SKILLS: { id: TrainingSkill; de: string; en: string }[] = [
  { id: 'sprachbausteine', de: 'Sprachbausteine', en: 'Language building blocks' },
  { id: 'lesen', de: 'Leseverstehen', en: 'Reading' },
  { id: 'hoeren', de: 'Hörverstehen', en: 'Listening' },
  { id: 'schreiben', de: 'Schreiben', en: 'Writing' },
  { id: 'sprechen', de: 'Sprechen', en: 'Speaking' },
];
