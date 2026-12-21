/**
 * The tutor agent: a LangChain agent, and the only place in the app that uses LangChain.
 *
 * Everything else here makes one model call and gets one answer, and ai-gateway.ts does
 * that better than a framework would. This is the case it cannot do: the model decides
 * what to look up, reads it, and only then answers. LangChain runs that loop and streams
 * it; credits, logging and storage stay in service.ts, where the rest of the app has them.
 *
 * Loaded on first use (see routes/tutor.ts), so a server that never gets a tutor question
 * never pays the memory for it.
 */

import { AIMessage, AIMessageChunk, HumanMessage, ToolMessage, type BaseMessage, type UsageMetadata } from '@langchain/core/messages';
import type { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { ChatDeepSeek } from '@langchain/deepseek';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { createAgent, createMiddleware } from 'langchain';

import { AIProviderError } from '../ai-errors.js';
import { NO_USAGE, type ProviderUsage } from '../ai-pricing.js';
import { resolveModel } from '../model-router.js';
import { createSolver } from './exercise-check.js';
import { buildTutorPrompt } from './prompt.js';
import { createTutorTools, type TutorDeps } from './tools.js';
import type { AgentEvent, CefrLevel, StoredPart, TutorToolName } from './types.js';

export const TUTOR_FEATURE = 'tutorMessage';

/** weak spots → find → read → exercise → answer is five. Six leaves room to redo an exercise. */
export const MAX_MODEL_CALLS = 6;

const GEMINI_MODEL   = 'gemini-2.5-flash';
const CALL_TIMEOUT_MS = 45_000;

// ── Models ────────────────────────────────────────────────────────────────────

export interface TutorModels {
  name:    string;
  /** Talks to the learner and uses the tools. */
  model:   BaseChatModel;
  /** Solves each exercise before it is shown. Same model, at temperature 0. */
  checker: BaseChatModel;
}

/** One verdict line per option, each a full sentence. */
const CHECKER_MAX_TOKENS = 400;

/** Credit path. Same model settings as every other feature: model-router.ts decides. */
export function platformModel(apiKey: string): TutorModels {
  const choice = resolveModel(TUTOR_FEATURE);
  const create = (temperature: number, maxTokens: number) => new ChatDeepSeek({
    apiKey,
    model:       choice.model,
    temperature,
    maxTokens,
    timeout:     CALL_TIMEOUT_MS,
    maxRetries:  1,
    streamUsage: true,
    // Always explicit. Left alone these models reason first, bill it as output, and
    // can spend the whole budget thinking — see the note in lib/deepseek.ts.
    modelKwargs: { reasoning_effort: choice.reasoningEffort },
  });
  return {
    name:    choice.model,
    model:   create(choice.temperature, choice.maxTokens),
    checker: create(0, CHECKER_MAX_TOKENS),
  };
}

/** Own-key path: the learner's Gemini key, at no cost in credits. */
export function ownKeyModel(apiKey: string): TutorModels {
  const { temperature, maxTokens } = resolveModel(TUTOR_FEATURE);
  const create = (temp: number, maxOutputTokens: number) => new ChatGoogleGenerativeAI({
    apiKey,
    model:           GEMINI_MODEL,
    temperature:     temp,
    maxOutputTokens,
    maxRetries:      0,   // a failing key should fall through to credits quickly
    // Thinking counts against maxOutputTokens, so it would shorten the answer.
    thinkingConfig:  { thinkingBudget: 0 },
  });
  return {
    name:    GEMINI_MODEL,
    model:   create(temperature, maxTokens),
    checker: create(0, CHECKER_MAX_TOKENS),
  };
}

/** Tools that inform the answer, as opposed to those that put a card under it. */
const LOOKUPS: ReadonlySet<string> = new Set<TutorToolName>(['weak_topics', 'find_lessons', 'read_lesson', 'search_vocabulary']);

/** Anything longer, or with a line break, is taken to be part of the answer and kept. */
const PREAMBLE_LENGTH = 160;

// ── The loop ──────────────────────────────────────────────────────────────────

const ANSWER_NOW = '[Note from the app, not from the learner: no more lookups or cards in this reply. '
  + 'Write your answer to the learner now with what you have. Do not mention this note, and do not write out an exercise.]';

/**
 * Makes the last permitted call an answer. The built-in call limit would stop the run
 * instead, and the learner would pay for a tutor that researched their question and then
 * said nothing.
 *
 * The tools stay listed and only their use is ruled out. With the list removed, DeepSeek
 * still tries to call one and prints the call as text.
 */
const answerOnLastCall = (maxCalls: number) => createMiddleware({
  name: 'AnswerOnLastCall',
  wrapModelCall: (request, handler) => {
    let callsMade = 0;
    for (let i = request.messages.length - 1; i >= 0 && !HumanMessage.isInstance(request.messages[i]); i -= 1) {
      if (AIMessage.isInstance(request.messages[i])) callsMade += 1;
    }
    if (callsMade < maxCalls - 1) return handler(request);
    return handler({ ...request, toolChoice: 'none', messages: [...request.messages, new HumanMessage(ANSWER_NOW)] });
  },
});

export interface HistoryMessage {
  role:  'user' | 'assistant';
  text:  string;
  parts: StoredPart[];
}

/**
 * Past turns as the model sees them. Cards are not text, so an exercise is summarised
 * with its result — otherwise "why was that wrong?" would mean nothing to the tutor.
 */
export function toModelMessages(history: HistoryMessage[], question: string): BaseMessage[] {
  const past = history.map((m) => {
    if (m.role === 'user') return new HumanMessage(m.text);
    const notes = m.parts.flatMap((part) => {
      if (part.kind === 'exercise') {
        const result = part.chosenIndex === null
          ? 'not answered yet'
          : part.chosenIndex === part.correctIndex
            ? `learner chose "${part.options[part.chosenIndex]}", correct`
            : `learner chose "${part.options[part.chosenIndex]}", wrong; the answer is "${part.options[part.correctIndex]}"`;
        return [`[Exercise card: ${part.question} (${result})]`];
      }
      if (part.kind === 'flashcards') return [`[Flashcards shown: ${part.cards.map((c) => c.word).join(', ')}]`];
      return [];
    });
    return new AIMessage([m.text, ...notes].filter(Boolean).join('\n\n'));
  });
  return [...past, new HumanMessage(question)];
}

export interface RunTutorOptions {
  model:    BaseChatModel;
  checker?: BaseChatModel;
  level:    CefrLevel;
  deps:     TutorDeps;
  history:  HistoryMessage[];
  question: string;
  signal?:  AbortSignal;
  maxCalls?: number;
}

export interface TutorAnswer {
  text:  string;
  parts: StoredPart[];
  usage: ProviderUsage;
  calls: number;
}

/**
 * The part of the agent this file uses, spelled out. LangChain infers these types through
 * conditional types that only resolve under `strict`, and the root `npm run lint` checks
 * this file without it.
 */
type StreamItem =
  | ['messages', [BaseMessage, unknown]]
  | ['updates', Record<string, { messages?: BaseMessage[] } | undefined>];

interface StreamingAgent {
  stream(
    input: { messages: BaseMessage[] },
    options: { streamMode: Array<StreamItem[0]>; signal?: AbortSignal; recursionLimit: number },
  ): Promise<AsyncIterable<StreamItem>>;
}

/**
 * What the learner may see of a message that is still arriving. DeepSeek's own markup for
 * a tool call opens with "<｜"; if it leaks into the text, everything from there on is not
 * prose, and for an exercise it would contain the answer.
 */
function withoutMarkup(raw: string): string {
  const start = raw.indexOf('<｜');
  if (start !== -1) return raw.slice(0, start).trimEnd();
  return raw.endsWith('<') ? raw.slice(0, -1) : raw;
}

/** Runs one turn, reporting progress through `emit`, and returns the finished answer. */
export async function runTutor(opts: RunTutorOptions, emit: (event: AgentEvent) => void): Promise<TutorAnswer> {
  let usage: ProviderUsage = NO_USAGE;
  let calls = 0;
  const count = (message: BaseMessage) => {
    if (!AIMessage.isInstance(message)) return;
    calls += 1;
    usage = addUsage(usage, message);
  };

  const maxCalls = opts.maxCalls ?? MAX_MODEL_CALLS;
  const agent = createAgent({
    model:        opts.model,
    tools:        createTutorTools(opts.level, opts.deps, opts.checker && createSolver(opts.checker, count, opts.signal)),
    systemPrompt: buildTutorPrompt(opts.level),
    middleware:   [answerOnLastCall(maxCalls)],
  }) as unknown as StreamingAgent;

  let text = '';
  /** The message now arriving: its text as received, and where it starts in `text`. */
  let raw = '';
  let messageStart = 0;
  let speakingMessageId: string | undefined;
  const parts: StoredPart[] = [];
  const announced = new Set<string>();

  const hear = (message: BaseMessage) => {
    if (!message.text) return;
    if (message.id !== speakingMessageId) {
      speakingMessageId = message.id;
      messageStart = text.length;
      raw = '';
    }
    raw += message.text;
    // Text from a later model call is a new paragraph, not a continued sentence.
    const shown = withoutMarkup(raw);
    const next  = text.slice(0, messageStart) + (messageStart > 0 && shown ? '\n\n' : '') + shown;
    if (next.length <= text.length) return;
    const delta = next.slice(text.length);
    text = next;
    emit({ type: 'text', delta });
  };

  const announce = (message: BaseMessage, callId: string | undefined, name: string | undefined) => {
    if (!name || !callId || announced.has(callId)) return;
    announced.add(callId);
    if (LOOKUPS.has(name) && message.id === speakingMessageId) dropPreamble();
    emit({ type: 'step', tool: name as TutorToolName });
  };

  /** "Let me look that up." is not part of the answer once the looking up is done. */
  const dropPreamble = () => {
    const said = text.slice(messageStart).trim();
    if (!said || said.length > PREAMBLE_LENGTH || said.includes('\n')) return;
    text = text.slice(0, messageStart);
    raw  = '';
    emit({ type: 'replace', text });
  };

  try {
    const stream = await agent.stream(
      { messages: toModelMessages(opts.history, opts.question) },
      {
        streamMode:     ['messages', 'updates'],
        signal:         opts.signal,
        // Two graph steps per model call (model, tools), plus slack. A backstop only:
        // answerOnLastCall ends the loop first.
        recursionLimit: maxCalls * 2 + 5,
      },
    );

    for await (const [mode, payload] of stream) {
      if (mode === 'messages') {
        const [message] = payload;

        if (ToolMessage.isInstance(message)) {
          const part = message.artifact as StoredPart | null | undefined;
          if (part) {
            parts.push(part);
            emit({ type: 'part', part });
          }
          continue;
        }

        if (!AIMessage.isInstance(message)) continue;
        // Text first: a provider may send it in the same piece as the tool call, and the
        // call decides whether that text stays.
        hear(message);
        const toolCalls = AIMessageChunk.isInstance(message) ? message.tool_call_chunks : message.tool_calls;
        for (const call of toolCalls ?? []) announce(message, call.id, call.name);
      } else {
        // Whole messages, so token counts are already added up per call.
        for (const update of Object.values(payload)) {
          for (const message of update?.messages ?? []) count(message);
        }
      }
    }
  } catch (err) {
    throw toProviderError(err);
  }

  text = text.trim();
  // A link to a lesson on its own is not an answer worth paying for.
  if (!text && parts.every((part) => part.kind === 'lesson')) throw new AIProviderError('The tutor returned an empty answer.', 502);

  return { text, parts, usage, calls };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Null stays null until a call reports numbers: unknown is not the same as free. */
function addUsage(total: ProviderUsage, message: AIMessage): ProviderUsage {
  const u = message.usage_metadata as UsageMetadata | undefined;
  if (!u) return total;
  return {
    inputTokens:       (total.inputTokens       ?? 0) + u.input_tokens,
    outputTokens:      (total.outputTokens      ?? 0) + u.output_tokens,
    cachedInputTokens: (total.cachedInputTokens ?? 0) + (u.input_token_details?.cache_read ?? 0),
  };
}

/**
 * Every failure here is ours, so everything maps to 5xx and is refunded: the learner's
 * question was length-checked before the run began. Provider detail goes to the log via
 * `cause`, never to the learner.
 */
function toProviderError(err: unknown): AIProviderError {
  if (err instanceof AIProviderError) return err;
  const aborted = err instanceof Error && (err.name === 'AbortError' || err.name === 'TimeoutError' || /abort|timed? ?out/i.test(err.message));
  const wrapped = new AIProviderError(
    aborted ? 'The tutor took too long to answer.' : 'The tutor could not answer.',
    aborted ? 504 : 502,
  );
  wrapped.cause = err;
  return wrapped;
}
