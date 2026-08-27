import type { RequestHandler } from 'express';
import { auth } from '../auth.js';
import { fromNodeHeaders } from 'better-auth/node';
import { logSecurityEvent } from '../lib/security-events.js';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId:       string;
      sessionToken: string;
      user:         { id: string; name: string; email: string; image?: string | null };
    }
  }
}

export const requireAuth: RequestHandler = async (req, res, next) => {
  try {
    const result = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!result?.user || !result?.session) {
      // The code lets the client tell "your session is gone, sign in again" from
      // a transient failure. Without it a 401 was indistinguishable from noise,
      // and the app kept rendering a signed-in shell whose writes all failed.
      logSecurityEvent({
        type:    'auth_failure',
        userId:  null,
        ip:      req.ip,
        cid:     req.correlationId,
        details: { path: req.path, reason: 'no_session' },
      });
      res.status(401).json({ error: 'Authentication required.', code: 'SESSION_EXPIRED' });
      return;
    }
    req.userId       = result.user.id;
    req.user         = result.user;
    req.sessionToken = result.session.token;
    next();
  } catch {
    logSecurityEvent({
      type:    'auth_failure',
      userId:  null,
      ip:      req.ip,
      cid:     req.correlationId,
      details: { path: req.path, reason: 'invalid_session' },
    });
    res.status(401).json({ error: 'Invalid session.', code: 'SESSION_EXPIRED' });
  }
};

// ── Admin-only middleware ─────────────────────────────────────────────────────
// Server-side check against ADMIN_EMAILS env var. Call AFTER requireAuth.

const ADMIN_EMAILS_SET = new Set(
  (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim()).filter(Boolean),
);

export const requireAdmin: RequestHandler = (req, res, next) => {
  if (!ADMIN_EMAILS_SET.has(req.user?.email ?? '')) {
    logSecurityEvent({
      type:    'admin_access_denied',
      userId:  req.userId ?? null,
      ip:      req.ip,
      cid:     req.correlationId,
      details: { path: req.path, email: req.user?.email },
    });
    res.status(403).json({ error: 'Forbidden.' });
    return;
  }
  logSecurityEvent({
    type:    'admin_access',
    userId:  req.userId,
    ip:      req.ip,
    cid:     req.correlationId,
    details: { path: req.path },
  });
  next();
};
