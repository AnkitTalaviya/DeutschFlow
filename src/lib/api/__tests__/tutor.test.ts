import { afterEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '../client';
import { TutorConnectionLost, readTutorEvents, tutorApi, type TutorEvent } from '../tutor';

/** Splits by bytes, not characters: the network does not respect umlauts. */
function streamOf(text: string, chunkSize: number): ReadableStream<Uint8Array> {
  const bytes = new TextEncoder().encode(text);
  return new ReadableStream({
    start(controller) {
      for (let i = 0; i < bytes.length; i += chunkSize) controller.enqueue(bytes.slice(i, i + chunkSize));
      controller.close();
    },
  });
}

const line = (event: TutorEvent) => `data: ${JSON.stringify(event)}\n\n`;
const DONE: TutorEvent = { type: 'done', threadId: 't', title: 'x', messageId: 'm', creditsDeducted: 3 };

const respond = (body: string, status = 200) => vi.stubGlobal('fetch', vi.fn(async () =>
  new Response(status === 200 ? streamOf(body, 7) : body, { status })));

afterEach(() => vi.unstubAllGlobals());

describe('readTutorEvents', () => {
  it.each([1, 2, 3, 1000])('survives any chunking (%i bytes)', async (size) => {
    const events: TutorEvent[] = [{ type: 'start', threadId: 't' }, { type: 'text', delta: 'Übung für Größe\n\n– ja' }, DONE];
    const seen: TutorEvent[] = [];
    for await (const event of readTutorEvents(streamOf(`: ping\n\n${events.map(line).join(': ping\n\n')}`, size))) seen.push(event);
    expect(seen).toEqual(events);
  });
});

describe('tutorApi.ask', () => {
  it('resolves with the final event', async () => {
    respond(line({ type: 'text', delta: 'a' }) + line(DONE));
    const seen: string[] = [];
    await expect(tutorApi.ask({ text: 'q' }, (e) => seen.push(e.type))).resolves.toEqual(DONE);
    expect(seen).toEqual(['text', 'done']);
  });

  it('turns an error event into the error a normal request would throw', async () => {
    respond(line({ type: 'error', status: 502, message: 'nope' }));
    const error = await tutorApi.ask({ text: 'q' }, () => {}).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(502);
  });

  it('reports a stream that just stops as a lost connection, not as a failure', async () => {
    respond(line({ type: 'start', threadId: 't' }));
    await expect(tutorApi.ask({ text: 'q' }, () => {})).rejects.toBeInstanceOf(TutorConnectionLost);
  });

  it('passes a refusal before the stream through with its status', async () => {
    respond(JSON.stringify({ error: 'Insufficient credits.' }), 402);
    await expect(tutorApi.ask({ text: 'q' }, () => {})).rejects.toMatchObject({ status: 402, message: 'Insufficient credits.' });
  });
});
