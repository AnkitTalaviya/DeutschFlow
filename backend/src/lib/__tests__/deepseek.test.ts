import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { callDeepSeek, DeepSeekError } from '../deepseek.js';
import { AIProviderError } from '../ai-errors.js';

const BASE = {
  prompt:          'Erklaere den Dativ.',
  model:           'deepseek-v4-flash',
  reasoningEffort: 'none' as const,
  maxTokens:       800,
  temperature:     0.7,
  apiKey:          'sk-test',
};

/** Shapes a DeepSeek chat-completion response with the given content. */
function reply(content: string, finish_reason = 'stop', usage?: Record<string, number>) {
  return {
    ok:   true,
    json: async () => ({
      choices: [{ message: { content }, finish_reason }],
      ...(usage ? { usage } : {}),
    }),
  } as unknown as Response;
}

/** The request body the client actually sent on its most recent call. */
function sentBody(): any {
  const call = vi.mocked(globalThis.fetch).mock.calls.at(-1)!;
  return JSON.parse((call[1] as RequestInit).body as string);
}

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => reply('{"ok":true}')));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('callDeepSeek request shape', () => {
  it('always sends reasoning_effort so the model does not think by default', async () => {
    await callDeepSeek({ ...BASE });
    expect(sentBody().reasoning_effort).toBe('none');
  });

  it('asks for json_object, never the unsupported json_schema', async () => {
    await callDeepSeek({ ...BASE, json: true });
    // The API rejects json_schema with "This response_format type is unavailable now".
    expect(sentBody().response_format).toEqual({ type: 'json_object' });
  });

  it('describes the responseSchema in the system message instead', async () => {
    const responseSchema = { type: 'object', properties: { article: { type: 'string' } } };
    await callDeepSeek({ ...BASE, json: true, systemInstruction: 'Du bist Lehrer.', responseSchema });

    const system = sentBody().messages[0];
    expect(system.role).toBe('system');
    expect(system.content).toContain('Du bist Lehrer.');
    expect(system.content).toContain(JSON.stringify(responseSchema));
  });

  it('puts the system message first and the prompt last, for prefix caching', async () => {
    await callDeepSeek({ ...BASE, systemInstruction: 'Du bist Lehrer.' });

    const { messages } = sentBody();
    expect(messages.map((m: { role: string }) => m.role)).toEqual(['system', 'user']);
    expect(messages[1].content).toBe(BASE.prompt);
  });

  it('omits the system message entirely when there is nothing to say', async () => {
    await callDeepSeek({ ...BASE });
    expect(sentBody().messages).toHaveLength(1);
  });

  it('measures the system-instruction limit before appending the schema', async () => {
    // A 1,900-char instruction plus a ~700-char schema is over MAX_SYSTEM but is a
    // perfectly legal request — the cap belongs to the caller's text alone.
    await expect(callDeepSeek({
      ...BASE,
      json:              true,
      systemInstruction: 'x'.repeat(1_900),
      responseSchema:    { type: 'object', properties: { a: { type: 'string' } } },
    })).resolves.toBeDefined();

    await expect(callDeepSeek({ ...BASE, systemInstruction: 'x'.repeat(2_100) }))
      .rejects.toThrow(/System instruction exceeds/);
  });

  it('rejects an oversized prompt as a 400, not a provider fault', async () => {
    await expect(callDeepSeek({ ...BASE, prompt: 'x'.repeat(8_001) }))
      .rejects.toMatchObject({ status: 400 });
  });
});

describe('callDeepSeek response handling', () => {
  it('strips markdown fences the model was told not to add', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply('```json\n{"a":1}\n```')));
    await expect(callDeepSeek({ ...BASE, json: true })).resolves.toMatchObject({ text: '{"a":1}' });
  });

  it('leaves plain-text replies untouched', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply('Der Zug faehrt um neun.')));
    await expect(callDeepSeek({ ...BASE })).resolves.toMatchObject({ text: 'Der Zug faehrt um neun.' });
  });

  it('reports truncation rather than handing back unparseable JSON', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply('{"title":"Der verl', 'length')));
    await expect(callDeepSeek({ ...BASE, json: true })).rejects.toThrow(/truncated/);
  });

  it('treats an empty completion as a provider failure', async () => {
    // This is what a reasoning model does when thinking eats the whole budget.
    vi.stubGlobal('fetch', vi.fn(async () => reply('')));
    await expect(callDeepSeek({ ...BASE })).rejects.toThrow(/empty response/);
  });
});

describe('callDeepSeek usage reporting', () => {
  it('reports the token counts the provider returned', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply('ok', 'stop', {
      prompt_tokens: 120, completion_tokens: 8, prompt_cache_hit_tokens: 96,
    })));

    await expect(callDeepSeek({ ...BASE })).resolves.toMatchObject({
      usage: { inputTokens: 120, outputTokens: 8, cachedInputTokens: 96 },
    });
  });

  it('reports null, not zero, when the provider says nothing', async () => {
    // Zero would be recorded as a free call. Null means unknown, and the cost
    // estimator refuses to price it rather than inventing a number.
    await expect(callDeepSeek({ ...BASE })).resolves.toMatchObject({
      usage: { inputTokens: null, outputTokens: null, cachedInputTokens: null },
    });
  });

  it('reports null for a field the provider omits from a usage block it did send', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply('ok', 'stop', { prompt_tokens: 50 })));

    await expect(callDeepSeek({ ...BASE })).resolves.toMatchObject({
      usage: { inputTokens: 50, outputTokens: null, cachedInputTokens: null },
    });
  });
});

describe('callDeepSeek error classification', () => {
  // The gateway and conversations.ts both refund only on status >= 500. Getting
  // this boundary wrong either charges users for our outages or refunds them for
  // their own bad input.
  it.each([
    [500, 502, 'upstream error'],
    [502, 502, 'bad gateway'],
    [429, 502, 'our rate limit'],
    [402, 502, 'our balance is empty'],
    [401, 502, 'our platform key was revoked'],
    [403, 502, 'our platform key is forbidden'],
    [400, 400, 'malformed request'],
  ])('maps HTTP %i to %i (%s)', async (upstream, expected) => {
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok:     false,
      status: upstream,
      text:   async () => 'boom',
    } as unknown as Response)));

    await expect(callDeepSeek({ ...BASE })).rejects.toMatchObject({ status: expected });
  });

  it('turns a timeout into a refundable 502', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      const err = new Error('aborted');
      err.name = 'AbortError';
      throw err;
    }));

    await expect(callDeepSeek({ ...BASE })).rejects.toMatchObject({ status: 502 });
  });

  it('throws errors the refund paths can recognise', async () => {
    // conversations.ts refunds the first turn on `instanceof AIProviderError`.
    // A DeepSeekError that missed this base class would disable that refund.
    vi.stubGlobal('fetch', vi.fn(async () => reply('')));

    const err = await callDeepSeek({ ...BASE }).catch((e) => e);
    expect(err).toBeInstanceOf(DeepSeekError);
    expect(err).toBeInstanceOf(AIProviderError);
  });
});
