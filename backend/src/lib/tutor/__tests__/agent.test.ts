import { AIMessage, HumanMessage } from '@langchain/core/messages';
import { fakeModel } from '@langchain/core/testing';
import { describe, expect, it } from 'vitest';

import { MAX_MODEL_CALLS, runTutor, toModelMessages } from '../agent.js';
import type { TutorDeps } from '../tools.js';
import type { AgentEvent, StoredExercise } from '../types.js';

const deps: TutorDeps = {
  weakTopics: async () => [{ concept: 'case-dative', errorCount: 9, successCount: 3, lastTopicId: null }],
  searchVocabulary: async () => [], savedWords: async () => new Set<string>(),
};
const EXERCISE = {
  question: 'Ich helfe ___ Mann.', correct_answer: 'dem', wrong_answers: ['den'],
  explanation: 'helfen takes the dative.', concept: 'case-dative',
};

/** Runs a turn and rebuilds the text the way the client does, from events alone. */
async function run(model: ReturnType<typeof fakeModel>, over: Partial<Parameters<typeof runTutor>[0]> = {}) {
  const events: AgentEvent[] = [];
  const answer = await runTutor({ model, level: 'A2', deps, history: [], question: 'Test me', ...over }, (e) => events.push(e));
  const shown = events.reduce((s, e) => (e.type === 'text' ? s + e.delta : e.type === 'replace' ? e.text : s), '');
  return { answer, events, shown };
}

const say = (content: string, tool?: { name: string; args: Record<string, unknown> }, id?: string) => new AIMessage({
  content, id: id ?? `msg-${content}`, tool_calls: tool ? [{ ...tool, id: `call-${content}-${tool.name}`, type: 'tool_call' }] : [],
  usage_metadata: { input_tokens: 100, output_tokens: 10, total_tokens: 110 },
});

describe('runTutor', () => {
  it('looks things up, shows a card and answers', async () => {
    const { answer, events, shown } = await run(fakeModel()
      .respond(say('', { name: 'weak_topics', args: {} }))
      .respond(say('The dative needs **dem**.', { name: 'give_exercise', args: EXERCISE }))
      .respond(say('Try it below.')));

    expect(events.map((e) => (e.type === 'step' ? e.tool : e.type))).toEqual(['weak_topics', 'text', 'give_exercise', 'part', 'text']);
    expect(answer.text).toBe('The dative needs **dem**.\n\nTry it below.');
    expect(shown).toBe(answer.text);
    expect(answer.parts).toMatchObject([{ kind: 'exercise', question: 'Ich helfe ___ Mann.' }]);
    expect(answer).toMatchObject({ calls: 3, usage: { inputTokens: 300, outputTokens: 30 } });
  });

  it('forgets "let me look that up" but keeps an explanation given before a card', async () => {
    const { answer, shown } = await run(fakeModel()
      .respond(say('Let me check your mistakes.', { name: 'weak_topics', args: {} }))
      .respond(say('Dative it is.')));
    expect(answer.text).toBe('Dative it is.');
    expect(shown).toBe(answer.text);
  });

  it('keeps earlier text when a later, silent message does a lookup', async () => {
    const { answer } = await run(fakeModel()
      .respond(say('Short rule.', { name: 'give_exercise', args: EXERCISE }))
      .respond(say('', { name: 'weak_topics', args: {} }))
      .respond(say('Done.')));
    expect(answer.text).toBe('Short rule.\n\nDone.');
  });

  it('makes the last permitted call an answer', async () => {
    const model = fakeModel();
    for (let i = 1; i < MAX_MODEL_CALLS; i += 1) model.respond(say(`lookup ${i}`, { name: 'weak_topics', args: {} }));
    model.respond(say('Here is what I know.'));
    const { answer } = await run(model);

    expect(answer.text).toBe('Here is what I know.');
    expect(model.callCount).toBe(MAX_MODEL_CALLS);
    const note = (call: number) => String(model.calls[call]!.messages.at(-1)!.content);
    expect(note(MAX_MODEL_CALLS - 1)).toMatch(/Note from the app/);
    expect(note(MAX_MODEL_CALLS - 2)).not.toMatch(/Note from the app/);
  });

  it('never shows a tool call the model wrote out as text', async () => {
    const { answer, shown } = await run(fakeModel()
      .respond(say('Here is one.\n\n<｜｜DSML｜｜ invoke name="give_exercise">correct_answer: dem')));
    expect(answer.text).toBe('Here is one.');
    expect(shown.trim()).toBe(answer.text);
  });

  it('does not let the exercise check reach the learner, but counts what it cost', async () => {
    const checker = fakeModel().respond((messages) => {
      const options = String(messages.at(-1)!.content).split('\n').slice(1);
      return say(`CORRECT: ${options.findIndex((o) => o.endsWith('dem')) + 1}`);
    });
    const { answer, shown } = await run(fakeModel()
      .respond(say('', { name: 'give_exercise', args: EXERCISE }))
      .respond(say('Below.')), { checker });
    expect(answer.parts).toHaveLength(1);
    expect(shown).toBe('Below.');
    expect(answer.calls).toBe(3);
  });

  it('withholds an exercise the check disagrees with', async () => {
    const checker = fakeModel().respond(say('CORRECT: none'));
    const { answer } = await run(fakeModel()
      .respond(say('', { name: 'give_exercise', args: EXERCISE }))
      .respond(say('No exercise this time.')), { checker });
    expect(answer.parts).toEqual([]);
  });

  it('fails, and so is refunded, when there is nothing to show for it', async () => {
    await expect(run(fakeModel().respond(say('')))).rejects.toMatchObject({ status: 502 });
    await expect(run(fakeModel()
      .respond(say('', { name: 'read_lesson', args: { id: 'a1-articles' } }))
      .respond(say('')))).rejects.toMatchObject({ status: 502 });
  });

  it('hides provider errors from the learner and keeps them for the log', async () => {
    const error = await run(fakeModel().alwaysThrow(new Error('401 key sk-123 invalid'))).catch((e: unknown) => e as Error);
    expect(error).toMatchObject({ name: 'AIProviderError', status: 502, message: 'The tutor could not answer.' });
    expect(String((error as Error).cause)).toContain('401');
  });
});

describe('toModelMessages', () => {
  it('tells the tutor how an exercise went, so "why was that wrong?" makes sense', () => {
    const exercise: StoredExercise = {
      kind: 'exercise', id: 'e', concept: 'case-dative', lessonId: null, question: 'Ich helfe ___ Mann.',
      options: ['den', 'dem'], correctIndex: 1, explanation: '', chosenIndex: 0,
    };
    const messages = toModelMessages([
      { role: 'user', text: 'Test me', parts: [] },
      { role: 'assistant', text: 'Try this.', parts: [exercise] },
    ], 'Why was that wrong?');
    expect(messages.map((m) => m.constructor)).toEqual([HumanMessage, AIMessage, HumanMessage]);
    expect(messages[1]!.content).toContain('learner chose "den", wrong; the answer is "dem"');
  });
});
