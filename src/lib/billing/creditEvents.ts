/**
 * Surfacing "you have run out of AI credits" once, instead of eight times.
 *
 * The backend has always returned a helpful 402 (backend/src/routes/ai.ts),
 * and useAIProvider.tsx says in its own comment that "a 402 response shows the
 * 'buy credits' prompt" — but nothing ever caught it. Every AI screen showed
 * whatever generic error string it happened to have, so the one thing the user
 * needed to know (this costs credits, here is how to get more) never appeared.
 *
 * Both AI calls funnel through billingService, so catching it there and
 * announcing it on the window means the eight call sites need no changes at all.
 */

export const CREDITS_EXHAUSTED_EVENT = 'sprako:ai:no-credits';
/** A billed AI call succeeded, so the shown balance is now stale. */
export const CREDITS_SPENT_EVENT = 'sprako:ai:spent';

export interface CreditsExhaustedDetail {
  /** The AI feature that was refused, e.g. 'storyGeneration'. */
  feature: string;
  /** The backend's own explanation — it already names the cost and balance. */
  message: string;
  /** False for a feature that runs on the server, where a key saved on this device is no help. */
  deviceKeyHelps?: boolean;
}

/** Thrown in place of the raw ApiError so callers can recognise the case. */
export class InsufficientCreditsError extends Error {
  constructor(
    message: string,
    public readonly feature: string,
  ) {
    super(message);
    this.name = 'InsufficientCreditsError';
  }
}

export function announceCreditsExhausted(detail: CreditsExhaustedDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<CreditsExhaustedDetail>(CREDITS_EXHAUSTED_EVENT, { detail }));
}

export function onCreditsExhausted(
  handler: (detail: CreditsExhaustedDetail) => void,
): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<CreditsExhaustedDetail>).detail);
  window.addEventListener(CREDITS_EXHAUSTED_EVENT, listener);
  return () => window.removeEventListener(CREDITS_EXHAUSTED_EVENT, listener);
}

/**
 * Announce that credits were just spent.
 *
 * The balance is fetched once on mount, so without this the number in the top
 * bar would sit at its old value until a reload — which would make showing it
 * worse than not showing it at all.
 */
export function announceCreditsSpent(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(CREDITS_SPENT_EVENT));
}

export function onCreditsSpent(handler: () => void): () => void {
  window.addEventListener(CREDITS_SPENT_EVENT, handler);
  return () => window.removeEventListener(CREDITS_SPENT_EVENT, handler);
}
