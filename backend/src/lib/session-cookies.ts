import type { Request, Response } from 'express';
import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '../auth.js';
import { logger } from './logger.js';

/**
 * Ends the caller's session and expires their auth cookies.
 *
 * Delegates to better-auth's own sign-out rather than naming the cookies here:
 * the names carry a `__Secure-` prefix on https, the session data cookie can be
 * chunked, and the expiry has to repeat the exact attributes the cookies were
 * set with or the browser keeps them. Copying the Set-Cookie headers off
 * better-auth's own response keeps all of that in one place.
 *
 * Safe to call after the user row is gone — deleting the session it points at is
 * a no-op, and the cookies still need clearing either way.
 */
export async function endSession(req: Request, res: Response): Promise<void> {
  try {
    const authResponse = await auth.api.signOut({
      headers:    fromNodeHeaders(req.headers),
      asResponse: true,
    });

    const cookies = authResponse.headers.getSetCookie();
    if (cookies.length > 0) res.append('Set-Cookie', cookies);
  } catch (err) {
    // Never fail the caller's request over this. The session row is already
    // gone by the time we get here; the cookie expiring late is the fallback.
    logger.warn('session:clear-cookies failed', { cid: req.correlationId }, err);
  }
}
