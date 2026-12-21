import { describe, expect, it, vi } from 'vitest';

import { TUTOR_LESSONS } from '../../../content/tutor/lessons.generated.js';
import { knownConcepts, toConcept } from '../../topic-mastery.js';
import { parseVerdict, settleExercise } from '../exercise-check.js';
import { LessonRetriever } from '../lesson-retriever.js';
import { languageInstruction, teachesInGerman } from '../prompt.js';
import { MAX_EXERCISES_PER_REPLY, buildExercise, createTutorTools, splitArticle, type ExerciseArgs, type TutorDeps } from '../tools.js';
import { toPublicPart, type FlashcardsPart, type StoredExercise } from '../types.js';

const ARGS: ExerciseArgs = {
  question: 'Ich helfe ___ Mann.', correct_answer: 'dem', wrong_answers: ['den', 'der', 'das'],
  explanation: 'helfen takes the dative.', concept: 'case-dative',
};

const deps = (over: Partial<TutorDeps> = {}): TutorDeps => ({
  weakTopics: async () => [], searchVocabulary: async () => [], savedWords: async () => new Set<string>(), ...over,
});

/** Calls a tool the way the agent does, so the result carries its artifact. */
async function call(tools: ReturnType<typeof createTutorTools>, name: string, args: unknown) {
  const found = tools.find((t) => t.name === name)! as unknown as { invoke(call: unknown): Promise<{ content: string; artifact: unknown }> };
  return found.invoke({ type: 'tool_call', id: 'c1', name, args });
}

describe('buildExercise', () => {
  it.each([0, 1, 2, 3])('tracks the right answer wherever the shuffle puts it (%i)', (n) => {
    const exercise = buildExercise(ARGS, (max) => n % max) as StoredExercise;
    expect(exercise.options[exercise.correctIndex]).toBe('dem');
    expect([...exercise.options].sort()).toEqual(['das', 'dem', 'den', 'der']);
  });

  it.each<[string, Partial<ExerciseArgs>]>([
    ['the answer repeated as a wrong answer', { wrong_answers: ['dem ', 'den'] }],
    ['two identical wrong answers', { wrong_answers: ['den', 'den'] }],
    ['no wrong answers', { wrong_answers: [] }],
    ['no explanation', { explanation: ' ' }],
    ['the answer already in the question', { question: 'Sag: „Ich gehe heute nicht hin“', correct_answer: 'Ich gehe heute nicht hin', wrong_answers: ['x'] }],
  ])('rejects %s', (_, over) => {
    expect(buildExercise({ ...ARGS, ...over })).toHaveProperty('problem');
  });

  it('drops a lesson id that does not exist', () => {
    expect(buildExercise({ ...ARGS, lesson_id: 'made-up' })).toMatchObject({ lessonId: null });
    expect(buildExercise({ ...ARGS, lesson_id: 'a1-articles' })).toMatchObject({ lessonId: 'a1-articles' });
  });

  it('files every concept it can be given under itself', () => {
    for (const concept of knownConcepts()) expect(toConcept(concept)).toBe(concept);
  });
});

describe('the exercise check', () => {
  const exercise = buildExercise(ARGS, (max) => max - 1) as StoredExercise; // unshuffled: dem den der das

  it.each<[string, number[] | null]>([
    ['1. … OK\n2. … WRONG\nCORRECT: 1', [0]],
    ['CORRECT: 1, 3', [0, 2]],
    ['CORRECT: none', []],
    ['CORRECT: 2, 2, 9', [1]],
    ['I am not sure.', null],
  ])('reads %j', (answer, expected) => {
    expect(parseVerdict(answer, 4)).toEqual(expected);
  });

  it('removes a second right answer and keeps the key pointing at the first', () => {
    const settled = settleExercise({ ...exercise, options: ['den', 'das', 'dem', 'der'], correctIndex: 2 }, [0, 2]) as StoredExercise;
    expect(settled.options).toEqual(['das', 'dem', 'der']);
    expect(settled.options[settled.correctIndex]).toBe('dem');
  });

  it('sends back an exercise whose answer key it disagrees with', () => {
    expect(settleExercise(exercise, [1])).toEqual({ problem: 'An independent check found that "den" is correct, not "dem".' });
    expect(settleExercise(exercise, [])).toHaveProperty('problem');
    expect(settleExercise(exercise, [0, 1, 2, 3])).toHaveProperty('problem');
  });

  it('shows the exercise when the check could not run', async () => {
    const result = await call(createTutorTools('A2', deps(), async () => null), 'give_exercise', ARGS);
    expect(result.artifact).toMatchObject({ kind: 'exercise' });
  });
});

describe('the tools', () => {
  it('stop at the exercise limit, even when called in parallel', async () => {
    const tools = createTutorTools('A2', deps(), async (_q, options) => [options.indexOf('dem')]);
    const results = await Promise.all(Array.from({ length: MAX_EXERCISES_PER_REPLY + 2 }, () => call(tools, 'give_exercise', ARGS)));
    expect(results.filter((r) => r.artifact)).toHaveLength(MAX_EXERCISES_PER_REPLY);
  });

  it('link a lesson once, however often it is read', async () => {
    const tools = createTutorTools('A2', deps());
    expect((await call(tools, 'read_lesson', { id: 'a1-articles' })).artifact).toMatchObject({ kind: 'lesson', id: 'a1-articles' });
    expect((await call(tools, 'read_lesson', { id: 'a1-articles' })).artifact).toBeNull();
  });

  it('refuse a noun without an article, and mark words already in the deck', async () => {
    const card = { word: 'Miete', part_of_speech: 'noun', translation: 'rent', example: 'Die Miete ist hoch.', example_translation: 'The rent is high.' };
    const savedWords = vi.fn(async () => new Set(['miete']));
    const tools = createTutorTools('A2', deps({ savedWords }));
    expect((await call(tools, 'suggest_flashcards', { cards: [card] })).artifact).toBeNull();

    const { artifact } = await call(tools, 'suggest_flashcards', { cards: [{ ...card, word: 'die Miete', plural: 'die Mieten' }] });
    expect((artifact as FlashcardsPart).cards[0]).toMatchObject({ word: 'Miete', article: 'die', plural: 'Mieten', alreadySaved: true });
    expect(savedWords).toHaveBeenCalledWith(['miete']);
  });

  it('say there is no data instead of leaving the model to invent some', async () => {
    const tools = createTutorTools('A2', deps());
    expect((await call(tools, 'weak_topics', {})).content).toMatch(/no data/i);
    expect((await call(tools, 'search_vocabulary', { filter: 'hard' })).content).toMatch(/do not make words up/i);
  });
});

describe('splitArticle', () => {
  it('separates an article from its noun and nothing else', () => {
    expect(splitArticle('Die Wohnung')).toEqual({ article: 'die', word: 'Wohnung' });
    expect(splitArticle('dienen')).toEqual({ article: null, word: 'dienen' });
  });
});

describe('lesson search', () => {
  it.each([
    ['two-way prepositions', /wechselpr|two-way/i],
    ['difference between als and wenn', /\bals\b.*\bwenn\b|\bwenn\b.*\bals\b/i],
    ['Relativsaetze', /relativs/i],
    ['adjective endings', /adjekti/i],
  ])('%s', (query, title) => {
    const found = new LessonRetriever({ level: 'B1', k: 5 }).search(query);
    expect(found.map((r) => JSON.stringify(r)).join('\n')).toMatch(title);
  });

  it('holds no quiz answers', () => {
    const allowed = new Set(['id', 'level', 'category', 'title', 'summary', 'rule', 'detail', 'patterns', 'comparisons', 'mistakes', 'examples']);
    expect(TUTOR_LESSONS.flatMap((l) => Object.keys(l)).filter((k) => !allowed.has(k))).toEqual([]);
  });
});

describe('teaching language', () => {
  it('follows the German-only plan: the higher of learner and topic decides', () => {
    expect(teachesInGerman('A2')).toBe(false);
    expect(teachesInGerman('B1')).toBe(true);
    expect(teachesInGerman('A2', 'B1')).toBe(true);
    expect(teachesInGerman('B2', 'A1')).toBe(true);
    expect(languageInstruction('A1')).toMatch(/ENGLISH/);
    expect(languageInstruction('C1')).toMatch(/GERMAN ONLY/);
  });
});

describe('what the learner is sent', () => {
  const exercise = buildExercise(ARGS) as StoredExercise;

  it('keeps the answer back until one is given', () => {
    expect(toPublicPart(exercise)).toMatchObject({ correctIndex: null, explanation: null });
    expect(JSON.stringify(toPublicPart(exercise))).not.toContain('helfen takes');
    expect(toPublicPart({ ...exercise, chosenIndex: 0 })).toMatchObject({ correctIndex: exercise.correctIndex, explanation: ARGS.explanation });
  });
});
