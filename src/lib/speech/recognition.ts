/**
 * Web Speech API recognition, wrapped.
 *
 * The spec is still prefixed in most engines and the DOM lib types are not
 * guaranteed to be present, so every call site was hand-rolling the same
 * `webkitSpeechRecognition || SpeechRecognition` dance with its own `any`.
 * This module is the one place that talks to the untyped global.
 *
 * Support is genuinely partial — Chrome, Edge and Safari implement it; Firefox
 * does not. Callers must handle `createRecognizer()` returning null and offer
 * the exercise in a form that does not need a microphone.
 */

export interface RecognitionAlternative {
  transcript: string;
  confidence: number;
}

/** Why recognition stopped, normalised across engines. */
export type RecognitionErrorKind =
  /** The user denied the mic, or the page is not on a secure origin. */
  | 'blocked'
  /** The engine heard nothing before it timed out. */
  | 'no-speech'
  /** No microphone was available to capture from. */
  | 'no-mic'
  /** Anything else — network failure, engine error, aborted session. */
  | 'failed';

export interface RecognizerOptions {
  /** BCP-47 tag. Defaults to German. */
  lang?: string;
  /** How many competing guesses to surface. Defaults to 3. */
  maxAlternatives?: number;
  /** Emit results while the user is still speaking. Defaults to false. */
  interimResults?: boolean;
  /** Keep listening after the first phrase. Defaults to false. */
  continuous?: boolean;
}

export interface Recognizer {
  start(): void;
  stop(): void;
  abort(): void;
  /** Final result: the best guess first, then the alternatives. */
  onResult: ((alternatives: RecognitionAlternative[]) => void) | null;
  /** Interim text, only when `interimResults` was requested. */
  onPartial: ((text: string) => void) | null;
  onError: ((kind: RecognitionErrorKind) => void) | null;
  onEnd: (() => void) | null;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
type NativeRecognitionCtor = new () => any;

function getConstructor(): NativeRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, NativeRecognitionCtor | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Whether this browser can transcribe speech at all. */
export function isSpeechRecognitionSupported(): boolean {
  return getConstructor() !== null;
}

function normalizeError(code: unknown): RecognitionErrorKind {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'blocked';
    case 'no-speech':
      return 'no-speech';
    case 'audio-capture':
      return 'no-mic';
    default:
      return 'failed';
  }
}

/**
 * Build a recognizer, or null when the browser has no Speech API.
 *
 * The returned object owns one underlying session: `start()` after `stop()`
 * works, but two overlapping `start()` calls throw in Chrome, so callers should
 * track their own listening flag (which they need for the UI anyway).
 */
export function createRecognizer(options: RecognizerOptions = {}): Recognizer | null {
  const Ctor = getConstructor();
  if (!Ctor) return null;

  const native = new Ctor();
  native.lang = options.lang ?? 'de-DE';
  native.maxAlternatives = options.maxAlternatives ?? 3;
  native.interimResults = options.interimResults ?? false;
  native.continuous = options.continuous ?? false;

  const recognizer: Recognizer = {
    start: () => native.start(),
    stop: () => native.stop(),
    abort: () => native.abort(),
    onResult: null,
    onPartial: null,
    onError: null,
    onEnd: null,
  };

  native.onresult = (event: any) => {
    // `resultIndex` is where this event's new results begin; earlier entries
    // were already delivered. Continuous mode replays the whole list otherwise.
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (!result) continue;

      if (!result.isFinal) {
        recognizer.onPartial?.(String(result[0]?.transcript ?? ''));
        continue;
      }

      const alternatives: RecognitionAlternative[] = [];
      for (let j = 0; j < result.length; j += 1) {
        const alt = result[j];
        const transcript = String(alt?.transcript ?? '').trim();
        if (transcript) {
          alternatives.push({ transcript, confidence: Number(alt?.confidence ?? 0) });
        }
      }
      if (alternatives.length > 0) recognizer.onResult?.(alternatives);
    }
  };

  native.onerror = (event: any) => {
    // 'aborted' fires on a normal stop() in some engines; onEnd already covers
    // that path, so surfacing it as an error would show a spurious warning.
    if (event?.error === 'aborted') return;
    recognizer.onError?.(normalizeError(event?.error));
  };

  native.onend = () => recognizer.onEnd?.();

  return recognizer;
}
