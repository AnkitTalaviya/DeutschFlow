import type { RequestHandler } from 'express';
import { eq } from 'drizzle-orm';
import { auth } from '../auth.js';
import { fromNodeHeaders } from 'better-auth/node';
import { db } from '../db/client.js';
import { profile } from '../db/schema.js';
import { CURRENT_TOS_VERSION } from '../lib/tos.js';

/**
 * Blocks authenticated users who haven't accepted the current ToS/Privacy Policy.
 * Must run AFTER express.json() but BEFORE route handlers.
 *
 * - Unauthenticated requests pass through (requireAuth on the route returns 401).
 * - On DB/session errors, passes through rather than blocking (fail-open for resilience).
 * - Returns 403 { code: 'TOS_REQUIRED' } so the frontend can re-show the consent gate.
 *
 * Exempt paths (don't apply this middleware to):
 *   /api/user          — contains /me and /accept-tos, both needed before consent
 *   /api/billing       — payment must never be blocked
 *   /api/auth          — authentication itself
 *   /api/content       — read-only static content
 *   /api/tips          — read-only tips
 *   /delete-account    — account deletion must always work
 */
export const requireTosAccepted: RequestHandler = async (req, res, next) => {
  try {
    const result = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!result?.user) {
      // Not authenticated — pass through; requireAuth on the route will 401
      next();
      return;
    }

    const [row] = await db
      .select({ tosVersion: profile.tosVersion })
      .from(profile)
      .where(eq(profile.id, result.user.id))
      .limit(1);

    if (!row || row.tosVersion !== CURRENT_TOS_VERSION) {
      res.status(403).json({
        error: 'You must accept the Terms of Service and Privacy Policy to continue.',
        code: 'TOS_REQUIRED',
      });
      return;
    }

    next();
  } catch {
    // Fail-open: an unexpected error here shouldn't lock out the user.
    // The route's own requireAuth will catch genuine auth failures.
    next();
  }
};
