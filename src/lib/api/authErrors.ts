/**
 * better-auth reports a failed OAuth round-trip by redirecting the browser to
 * `/error?error=<code>` (or `/api/auth/error?error=<code>`). Nothing on the
 * server answers those paths, so they fall through to the SPA and used to render
 * the landing page with the param unread — every OAuth failure looked like the
 * sign-in button simply doing nothing.
 *
 * This turns the code into something a person can act on.
 */

const MESSAGES: Record<string, string> = {
  account_not_linked:
    'That email is already registered with a different sign-in method, so we can’t link it to Google. Contact support to get the accounts merged.',
  state_mismatch:
    'The sign-in took too long and expired. Please try again.',
  invalid_state:
    'The sign-in took too long and expired. Please try again.',
  please_restart_the_process:
    'The sign-in didn’t complete. Please try again.',
  oauth_code_missing:
    'Google didn’t send back a sign-in code. Please try again.',
  signup_disabled:
    'New accounts are not being created right now. Please try again later.',
  unable_to_create_user:
    'We couldn’t finish creating your account. Please try again, or contact support if it keeps happening.',
  access_denied:
    'Sign-in was cancelled. Tap “Continue with Google” to try again.',
};

const FALLBACK = 'Sign-in failed. Please try again.';

/** Human-readable message for a better-auth error code, or null if there is none. */
export function messageForAuthErrorCode(code: string | null | undefined): string | null {
  if (!code) return null;
  return MESSAGES[code] ?? FALLBACK;
}

/**
 * Reads the `error` param off the current URL and strips it, so the message
 * shows once rather than surviving every reload. Returns null when there is
 * nothing to report.
 */
export function consumeAuthErrorFromUrl(): string | null {
  if (typeof window === 'undefined') return null;

  const url  = new URL(window.location.href);
  const code = url.searchParams.get('error');
  if (!code) return null;

  url.searchParams.delete('error');
  url.searchParams.delete('error_description');
  // better-auth lands on /error; there is no such screen, so send the address
  // bar back to the landing page while keeping any other params intact.
  const path = url.pathname === '/error' ? '/' : url.pathname;
  window.history.replaceState({}, '', `${path}${url.search}${url.hash}`);

  return messageForAuthErrorCode(code);
}
