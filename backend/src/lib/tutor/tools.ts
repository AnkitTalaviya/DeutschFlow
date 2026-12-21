/**
 * What the tutor can do besides talk.
 *
 * Every tool returns two things (LangChain's `content_and_artifact`): text for the model
 * to reason over, and an optional part for the app to render. Keeping them apart is what
 * lets an exercise be a real, gradeable card instead of something the model typed out.
 *
 * Two rules hold for all of them:
 *
 *   - READ OR SUGGEST, NEVER WRITE. No tool changes the learner's data. Saving a card is
 *     a button the learner presses. A model that misreads a sentence can then waste a
 *     suggestion, but it cannot fill someone's deck.
 *   - NEVER THROW FOR BAD ARGUMENTS. A model that sends a broken exercise gets told what
 *     was wrong and tries again; an exception would end the learner's turn instead.
 *
 * The learner's id is closed over by `deps`. It is not an argument, so no prompt can talk
 * the model into reading somebody else's words.
 */

import { randomInt, randomUUID } from 'node:crypto';
import { tool } from '@langchain/core/tools';
import { z } from 'zod';

import { knownConcepts, toConcept, type Concept } from '../topic-mastery.js';
import { settleExercise, type ExerciseSolver } from './exercise-check.js';
import { LessonRetriever, getLesson, normalise } from './lesson-retriever.js';
import { languageInstruction } from './prompt.js';
import type {
  CefrLevel, FlashcardsPart, StoredExercise, StoredPart, SuggestedCard, TutorLesson,
} from './types.js';

export const MAX_EXERCISES_PER_REPLY = 3;
export const MAX_CARDS_PER_REPLY     = 6;

export interface WeakTopic {
  concept:      string;
  errorCount:   number;
  successCount: number;
  lastTopicId:  string | null;
}

export type VocabularyFilter = 'hard' | 'due' | 'recent' | 'any';

export interface VocabularyRow {
  word:         string;
  article:      string | null;
  translation:  string;
  mistakeCount: number;
  correctCount: number;
}

/** The learner's data, already scoped to one learner. Faked in tests, Postgres in production. */
export interface TutorDeps {
  weakTopics():                                                Promise<WeakTopic[]>;
  searchVocabulary(filter: VocabularyFilter, query: string):   Promise<VocabularyRow[]>;
  /** Of these normalised words, the ones already in the learner's deck. */
  savedWords(normalised: string[]):                            Promise<Set<string>>;
}

type ToolOutput = [content: string, part: StoredPart | null];

const text = (content: string): ToolOutput => [content, null];

// ── Exercises ─────────────────────────────────────────────────────────────────

export interface ExerciseArgs {
  question:       string;
  correct_answer: string;
  wrong_answers:  string[];
  explanation:    string;
  concept:        string;
  lesson_id?:     string | null;
}

const same = (a: string, b: string) => a.trim().replace(/\s+/g, ' ') === b.trim().replace(/\s+/g, ' ');

/**
 * Turns the model's proposal into a card, or says what is wrong with it.
 *
 * The model names the right answer as TEXT and the server decides where it goes. Asking
 * for an index instead invites off-by-one answers — the learner is told a correct answer
 * is wrong, the worst thing this app can do — and models also like to put it first.
 */
export function buildExercise(
  args: ExerciseArgs,
  random: (max: number) => number = randomInt,
): StoredExercise | { problem: string } {
  const question    = args.question.trim();
  const correct     = args.correct_answer.trim();
  const wrong       = args.wrong_answers.map((w) => w.trim()).filter(Boolean);
  const explanation = args.explanation.trim();

  if (!question || !correct || !explanation) return { problem: 'question, correct_answer and explanation must not be empty.' };
  if (wrong.length < 1 || wrong.length > 3)  return { problem: 'Give 1 to 3 wrong_answers.' };
  if (wrong.some((w) => same(w, correct)))   return { problem: 'A wrong answer is identical to the correct answer.' };
  if (wrong.some((w, i) => wrong.findIndex((other) => same(w, other)) !== i)) return { problem: 'Two wrong answers are identical.' };
  // A whole-sentence answer that already stands in the question is a giveaway. Short
  // forms (den, ist) are exempt: they turn up in a sentence for innocent reasons.
  if (correct.split(/\s+/).length >= 3 && question.includes(correct)) {
    return { problem: 'The question already contains the correct answer.' };
  }

  const options = [correct, ...wrong];
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = random(i + 1);
    [options[i], options[j]] = [options[j]!, options[i]!];
  }

  return {
    kind:         'exercise',
    id:           randomUUID(),
    concept:      toConcept(args.concept),
    lessonId:     args.lesson_id && getLesson(args.lesson_id) ? args.lesson_id.trim() : null,
    question,
    options,
    correctIndex: options.indexOf(correct),
    explanation,
    chosenIndex:  null,
  };
}

// ── Flashcards ────────────────────────────────────────────────────────────────

const ARTICLES = ['der', 'die', 'das'] as const;

/** "die Wohnung" → { article: 'die', word: 'Wohnung' }, matching how the deck stores nouns. */
export function splitArticle(word: string): { article: SuggestedCard['article']; word: string } {
  const match = /^(der|die|das)\s+(\S.*)$/i.exec(word.trim());
  if (!match) return { article: null, word: word.trim() };
  return { article: match[1]!.toLowerCase() as SuggestedCard['article'], word: match[2]!.trim() };
}

// ── Lessons ───────────────────────────────────────────────────────────────────

export function formatLesson(lesson: TutorLesson, learner: CefrLevel): string {
  const list = (heading: string, items: string[]) =>
    items.length ? `${heading}:\n${items.map((i) => `- ${i}`).join('\n')}` : '';

  return [
    `LESSON ${lesson.id} (${lesson.level}): ${lesson.title}`,
    `LANGUAGE RULE: ${languageInstruction(learner, lesson.level)}`,
    `RULE: ${lesson.rule}`,
    list('DETAIL', lesson.detail),
    list('PATTERNS', lesson.patterns),
    list('CONTRASTS', lesson.comparisons),
    list('COMMON MISTAKES', lesson.mistakes.map((m) => `✗ ${m.wrong} → ✓ ${m.right} (${m.why})`)),
    list('EXAMPLES', lesson.examples.map((e) => `${e.de} (${e.gloss})`)),
  ].filter(Boolean).join('\n\n');
}

// ── The toolset ───────────────────────────────────────────────────────────────

const CONCEPTS = knownConcepts() as [Concept, ...Concept[]];

/** Built per turn: the limits below count what this one reply has already shown. */
export function createTutorTools(level: CefrLevel, deps: TutorDeps, solve?: ExerciseSolver) {
  const retriever = new LessonRetriever({ level, k: 5 });
  const shownLessons = new Set<string>();
  let exercisesGiven = 0;

  const weakTopics = tool(
    async (): Promise<ToolOutput> => {
      const topics = await deps.weakTopics();
      if (topics.length === 0) {
        return text('No mistakes recorded yet. Say honestly that you have no data on them, and offer an exercise to find out.');
      }
      return text(
        'Most urgent first. Recent mistakes count more than old ones.\n' +
        topics.map((t, i) => {
          const lesson = t.lastTopicId ? getLesson(t.lastTopicId) : null;
          return `${i + 1}. ${t.concept}: ${t.errorCount} wrong, ${t.successCount} right in total`
            + (lesson ? ` (last seen in lesson ${lesson.id})` : '');
        }).join('\n'),
      );
    },
    {
      name: 'weak_topics',
      description: 'The grammar concepts this learner keeps getting wrong in quizzes, conversations and exercises.',
      schema: z.object({}),
      responseFormat: 'content_and_artifact',
    },
  );

  const findLessons = tool(
    async ({ query }: { query: string }): Promise<ToolOutput> => {
      const docs = await retriever.invoke(query);
      if (docs.length === 0) return text(`No lesson matches "${query}". Try the German or English name of the grammar topic.`);
      return text(docs.map((d) => {
        const lesson = getLesson(String(d.metadata['id']))!;
        return `${lesson.id} (${lesson.level}) ${lesson.title}: ${lesson.summary}`;
      }).join('\n'));
    },
    {
      name: 'find_lessons',
      description: 'Search the app\'s grammar lessons, A1 to C2. Returns ids for read_lesson.',
      schema: z.object({
        query: z.string().min(1).max(200).describe('Only the topic, in as few words as possible and in the learner\'s own terms: "als wenn", "Dativ Präpositionen", "weil word order"'),
      }),
      responseFormat: 'content_and_artifact',
    },
  );

  const readLesson = tool(
    async ({ id }: { id: string }): Promise<ToolOutput> => {
      const lesson = getLesson(id);
      if (!lesson) return text(`There is no lesson "${id}". Use an id returned by find_lessons.`);
      // Reading the same lesson twice should not put two identical links on screen.
      const part: StoredPart | null = shownLessons.has(lesson.id)
        ? null
        : { kind: 'lesson', id: lesson.id, title: lesson.title, level: lesson.level };
      shownLessons.add(lesson.id);
      return [formatLesson(lesson, level), part];
    },
    {
      name: 'read_lesson',
      description: 'Read one lesson in full. The app shows the learner a link to it.',
      schema: z.object({ id: z.string().min(1).max(120).describe('Lesson id from find_lessons or weak_topics') }),
      responseFormat: 'content_and_artifact',
    },
  );

  const searchVocabulary = tool(
    async ({ filter, query }: { filter: VocabularyFilter; query?: string | null }): Promise<ToolOutput> => {
      const rows = await deps.searchVocabulary(filter, query?.trim() ?? '');
      if (rows.length === 0) return text('No saved words match. Say so; do not make words up.');
      return text(rows.map((r) =>
        `${r.article ? `${r.article} ` : ''}${r.word} = ${r.translation} (${r.mistakeCount} wrong, ${r.correctCount} right)`,
      ).join('\n'));
    },
    {
      name: 'search_vocabulary',
      description: 'Search the words this learner has saved in their own deck.',
      schema: z.object({
        filter: z.enum(['hard', 'due', 'recent', 'any']).describe('hard = most mistakes, due = up for review now, recent = newest'),
        query:  z.string().max(80).nullish().describe('Optional German or English text to match'),
      }),
      responseFormat: 'content_and_artifact',
    },
  );

  const giveExercise = tool(
    async (args: ExerciseArgs): Promise<ToolOutput> => {
      if (exercisesGiven >= MAX_EXERCISES_PER_REPLY) {
        return text(`Limit reached: ${MAX_EXERCISES_PER_REPLY} exercises per reply. Do not add more.`);
      }
      const proposed = buildExercise(args);
      if ('problem' in proposed) return text(`Not shown. ${proposed.problem} Fix it and call give_exercise again.`);
      // A check that could not run does not block the exercise: it is a second opinion,
      // and the learner asked to practise.
      const fitting  = await solve?.(proposed.question, proposed.options);
      const exercise = fitting ? settleExercise(proposed, fitting) : proposed;
      if ('problem' in exercise) return text(`Not shown. ${exercise.problem} Fix it and call give_exercise again.`);
      // Counted after the await, so check the limit again: calls can run in parallel.
      if (exercisesGiven >= MAX_EXERCISES_PER_REPLY) return text(`Limit reached: ${MAX_EXERCISES_PER_REPLY} exercises per reply.`);
      exercisesGiven += 1;
      return [
        'The learner sees this exercise as a card under your message, and the app grades it and explains the answer. '
          + 'Do not mention its content. If you have already written your explanation, stop here or add one short closing sentence.',
        exercise,
      ];
    },
    {
      name: 'give_exercise',
      description:
        'Show the learner one interactive multiple-choice question. The app shuffles the options and grades it. ' +
        'Exactly one option may be correct; every wrong answer must be clearly wrong in this sentence.',
      schema: z.object({
        question:       z.string().max(400).describe('The task. For a gap, write ___ and put any hint in brackets. Same language rule as your explanations.'),
        correct_answer: z.string().max(160),
        wrong_answers:  z.array(z.string().max(160)).describe('1 to 3 plausible mistakes a learner really makes'),
        explanation:    z.string().max(500).describe('Why the answer is right, in one or two sentences. Never mention option letters or positions.'),
        concept:        z.enum(CONCEPTS).describe('The grammar concept it tests; "other" for vocabulary'),
        lesson_id:      z.string().max(120).nullish().describe('Id of the lesson it practises, if you read one'),
      }),
      responseFormat: 'content_and_artifact',
    },
  );

  const suggestFlashcards = tool(
    async ({ cards }: { cards: CardArgs[] }): Promise<ToolOutput> => {
      const cleaned = cards.slice(0, MAX_CARDS_PER_REPLY).map((card) => {
        const { article, word } = splitArticle(card.word);
        return { ...card, word, article: article ?? card.article ?? null };
      });

      const nounWithoutArticle = cleaned.find((c) => c.part_of_speech === 'noun' && !c.article);
      if (nounWithoutArticle) {
        return text(`Not shown. The noun "${nounWithoutArticle.word}" has no article. Add der, die or das and call suggest_flashcards again.`);
      }

      const saved = await deps.savedWords(cleaned.map((c) => c.word.toLowerCase()));
      const part: FlashcardsPart = {
        kind:  'flashcards',
        id:    randomUUID(),
        level,
        cards: cleaned.map((c) => ({
          word:               c.word,
          article:            c.part_of_speech === 'noun' ? c.article : null,
          // The app's decks store the bare plural ("Mieten", not "die Mieten").
          plural:             c.plural?.trim().replace(/^die\s+/i, '') || null,
          partOfSpeech:       c.part_of_speech,
          translation:        c.translation.trim(),
          example:            c.example.trim(),
          exampleTranslation: c.example_translation.trim(),
          alreadySaved:       saved.has(c.word.toLowerCase()),
        })),
      };
      const known = part.cards.filter((c) => c.alreadySaved).map((c) => c.word);
      return [
        'The learner sees these words under your message, each with a save button. Do not list or describe them. One short sentence is enough.'
          + (known.length ? ` Already in their deck: ${known.join(', ')}.` : ''),
        part,
      ];
    },
    {
      name: 'suggest_flashcards',
      description: `Show up to ${MAX_CARDS_PER_REPLY} words the learner can save to their deck with one tap.`,
      schema: z.object({
        cards: z.array(z.object({
          word:                z.string().min(1).max(80).describe('Dictionary form, without the article'),
          article:             z.enum(ARTICLES).nullish().describe('Required for nouns'),
          plural:              z.string().max(80).nullish(),
          part_of_speech:      z.enum(['noun', 'verb', 'adjective', 'adverb', 'phrase', 'other']),
          translation:         z.string().min(1).max(160).describe('English meaning'),
          example:             z.string().min(1).max(240).describe('A natural German sentence at the learner\'s level'),
          example_translation: z.string().min(1).max(240).describe('English translation of the example'),
        })).min(1).max(MAX_CARDS_PER_REPLY),
      }),
      responseFormat: 'content_and_artifact',
    },
  );

  return [weakTopics, findLessons, readLesson, searchVocabulary, giveExercise, suggestFlashcards];
}

interface CardArgs {
  word:                string;
  article?:            (typeof ARTICLES)[number] | null;
  plural?:             string | null;
  part_of_speech:      'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'other';
  translation:         string;
  example:             string;
  example_translation: string;
}

/** Shared with the vocabulary query, so both sides fold umlauts the same way. */
export { normalise };
