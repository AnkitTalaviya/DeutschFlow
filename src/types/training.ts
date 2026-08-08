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
  /**
   * Where in the text the answer is found — teaches evidence-locating.
   * Empty only where the honest answer is that the text never says, which is
   * the whole point of a „Steht nicht im Text" option.
   */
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
  /**
   * 'truefalse' means the questions are statements judged against the text
   * rather than questions with three different answers. Same runner, same
   * shape — only the badge and the fixed option labels change. Absent means
   * ordinary multiple choice.
   */
  format?: 'choice' | 'truefalse';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  text: string;
  questions: ReadingQuestion[];
  focus: string;
}

/**
 * Wortbank — one text, one shared pool of words, more words than gaps.
 *
 * The difference from a ClozeTask is not cosmetic. Three options per gap can be
 * answered one gap at a time, by feel; a shared bank cannot. Every word taken is
 * a word the other gaps can no longer have, so the text has to be read whole and
 * the easy gaps have to be used to settle the hard ones. The surplus words exist
 * to stop the last gap being free.
 */
export interface BankGap {
  number: number;
  /** Must appear exactly once in the task's `bank` — the test suite checks it. */
  answer: string;
  explanation: string;
  tests: string;
  topicId?: string;
}

export interface BankTask {
  id: string;
  skill: 'sprachbausteine';
  format: 'bank';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  /** Text with {{1}} … {{n}} markers where the gaps go. */
  text: string;
  /** Every choosable word, in the order shown. Longer than `gaps`. */
  bank: string[];
  gaps: BankGap[];
  focus: string;
}

/**
 * Zuordnung — match each person to the text that suits them.
 *
 * The skill is scanning: eight short notices, five people, and the answer is
 * decided by one detail in each. `correctLetter: null` is the case that teaches
 * the most — sometimes nothing fits, and a learner who has never met that
 * option will always force a wrong match rather than leave it.
 */
export interface MatchingOption {
  /** A, B, C … as shown to the learner. */
  letter: string;
  title: string;
  text: string;
}

export interface MatchingItem {
  number: number;
  person: string;
  need: string;
  /** null when no text fits — offered as „X" in the UI. */
  correctLetter: string | null;
  explanation: string;
}

export interface MatchingTask {
  id: string;
  skill: 'lesen';
  format: 'matching';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  options: MatchingOption[];
  items: MatchingItem[];
  focus: string;
}

/**
 * Fehler finden — one sentence, one wrong word, tap it.
 *
 * Recognising an error in someone else's sentence is a different act from
 * choosing between three options, and it is much closer to what proofreading
 * your own writing requires. Marking the wrong word in the data rather than
 * numbering it by index keeps the sentences readable and the marker impossible
 * to put in the wrong place.
 */
export interface ErrorItem {
  number: number;
  /** The wrong word is wrapped in **asterisks** — exactly one per sentence. */
  sentence: string;
  /** What the marked word should have been. */
  correction: string;
  explanation: string;
  tests: string;
  topicId?: string;
}

export interface ErrorTask {
  id: string;
  skill: 'sprachbausteine';
  format: 'error';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  items: ErrorItem[];
  focus: string;
}

/**
 * Reihenfolge — put the parts back in order.
 *
 * German word order is positional, not intuitive, and the rules that decide it
 * (verb second, verb last after a subordinator, TeKaMoLo in the middle field)
 * cannot be tested by choosing between three finished sentences: the answer is
 * visible in the options. Building the order yourself is the only way to be
 * asked the question honestly.
 *
 * The same mechanic works one level up. At `granularity: 'text'` the parts are
 * whole lines of a dialogue or paragraphs of an article, and what is being
 * tested is cohesion — the pronoun that must refer back, the „deshalb" that
 * cannot come first.
 */
export interface OrderItem {
  number: number;
  /** The parts in their correct order; shuffled deterministically for display. */
  parts: string[];
  explanation: string;
  tests: string;
  topicId?: string;
  /** Optional nudge shown before answering — never the answer itself. */
  hint?: string;
}

export interface OrderTask {
  id: string;
  skill: 'sprachbausteine' | 'lesen';
  format: 'order';
  /** 'sentence' lays the parts out inline; 'text' stacks them as lines. */
  granularity: 'sentence' | 'text';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  items: OrderItem[];
  focus: string;
}

/**
 * Diktat — write down what you hear.
 *
 * Every other listening task here is answered by recognising the right option,
 * which can be done on gist alone. Writing the sentence down cannot: it needs
 * the article, the ending and the word order, and it is the one exercise that
 * exposes the difference between having understood a sentence and having
 * actually heard it.
 *
 * Marking is forgiving about the things a phone keyboard makes hard — case,
 * punctuation, ae/oe/ue for umlauts, ss for ß — and strict about everything
 * else, because that is where the learning is.
 */
export interface DictationItem {
  number: number;
  /** What is spoken and what the answer is compared against. */
  sentence: string;
  /** What to listen for, shown after answering. */
  explanation: string;
  tests: string;
  topicId?: string;
}

export interface DictationTask {
  id: string;
  skill: 'hoeren';
  format: 'dictation';
  level: CEFRLevel;
  title: string;
  instruction: string;
  minutes: number;
  items: DictationItem[];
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

export type TrainingTask =
  | ClozeTask | ReadingTask | ProductionTask
  | BankTask | MatchingTask | ErrorTask
  | OrderTask | DictationTask;

/**
 * How a task asks its questions, for the badge on the task list.
 *
 * Worth surfacing: the sections are named after the skill they test, so without
 * this a learner cannot tell that two Sprachbausteine tasks want completely
 * different things of them, and the variety may as well not exist.
 */
export type TaskFormat =
  | 'choice' | 'bank' | 'matching' | 'error' | 'truefalse' | 'production'
  | 'order' | 'dictation';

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
