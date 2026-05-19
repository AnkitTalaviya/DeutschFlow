import type { RequestHandler } from 'express';
import { auth } from '../auth.js';
import { fromNodeHeaders } from 'better-auth/node';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId: string;
      user:   { id: string; name: string; email: string; image?: string | null };
    }
  }
}

export const requireAuth: RequestHandler = async (req, res, next) => {
  try {
    const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!session?.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    req.userId = session.user.id;
    req.user   = session.user;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid session.' });
  }
};
