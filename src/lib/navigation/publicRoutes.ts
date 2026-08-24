/**
 * Routes a signed-out visitor can reach.
 *
 * Legal pages have to be public: a privacy policy that only exists behind a
 * sign-in wall is not a published policy, and app stores, payment processors
 * and GDPR notices all link to it directly. Everything else falls through to
 * the marketing home page rather than 404-ing, so a stale deep link to an
 * in-app screen lands somewhere useful and can sign in from there.
 */

export type PublicRoute = 'landing' | 'privacy-policy' | 'terms-of-service' | 'challenge';

const PATH_TO_PUBLIC: Record<string, PublicRoute> = {
  '/': 'landing',
  '/privacy': 'privacy-policy',
  '/terms': 'terms-of-service',
};

/** The code from a /duell/<code> link, or null if this is not one. */
export function challengeCodeFromPath(pathname: string): string | null {
  const match = /^\/duell\/([A-Za-z0-9_-]{6,512})\/?$/.exec(pathname);
  return match ? match[1] : null;
}

export function resolvePublicRoute(pathname: string): PublicRoute {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  // A challenge link has to work for someone with no account at all — that is
  // the entire point of sharing one.
  if (challengeCodeFromPath(normalized)) return 'challenge';
  return PATH_TO_PUBLIC[normalized] ?? 'landing';
}
