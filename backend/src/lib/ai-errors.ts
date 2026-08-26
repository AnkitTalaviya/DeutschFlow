/**
 * Shared error type for every AI vendor the gateway can talk to.
 *
 * The routes decide two things from an AI failure: which HTTP status to return,
 * and whether to refund credits (`status >= 500` means our infrastructure broke,
 * not the user's input). Both checks are `instanceof`, so every vendor error has
 * to share one base — otherwise adding a provider silently disables the refunds.
 */
export class AIProviderError extends Error {
  constructor(message: string, public status = 500) {
    super(message);
    this.name = 'AIProviderError';
  }
}
