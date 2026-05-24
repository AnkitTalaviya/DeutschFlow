/**
 * HTTP access log middleware.
 *
 * Emits one structured JSON line per request on response finish.
 * Fields are kept narrow to avoid leaking PII — no request bodies, no
 * response bodies. User-Agent is capped at 200 chars (bots send long UAs).
 *
 * Skips /health to avoid flooding logs on load-balancer probes.
 */

import type { RequestHandler } from 'express';
import { logger } from '../lib/logger.js';

export const requestLogger: RequestHandler = (req, res, next) => {
  if (req.path === '/health') { next(); return; }

  const startedAt = Date.now();

  res.on('finish', () => {
    const ms     = Date.now() - startedAt;
    const status = res.statusCode;
    const level  = status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info';

    logger[level]('http', {
      method: req.method,
      path:   req.path,
      status,
      ms,
      userId: req.userId,
      cid:    req.correlationId,
      ip:     req.ip ?? req.socket.remoteAddress,
      ua:     (req.headers['user-agent'] ?? '').slice(0, 200),
    });
  });

  next();
};
