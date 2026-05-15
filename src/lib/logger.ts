/**
 * Production-safe logger.
 *
 * In production builds (import.meta.env.PROD = true) all output is suppressed
 * so stack traces, internal state, and debug info never appear in the browser
 * console of a shipped app — reducing information leakage to attackers.
 *
 * Usage:
 *   import { logger } from '@/lib/logger';
 *   logger.warn('SRS fetch failed', err);   // silent in prod, visible in dev
 *   logger.error('Critical', err);          // always logs (prod + dev)
 */

const isDev = import.meta.env.DEV;

function noop() {}

export const logger = {
  /** Only visible in development builds. */
  log: isDev ? console.log.bind(console, '[df]') : noop,

  /** Only visible in development builds. */
  warn: isDev ? console.warn.bind(console, '[df]') : noop,

  /** Always visible — use only for genuine, unrecoverable errors. */
  error: console.error.bind(console, '[df:error]'),

  /** Only visible in development builds. */
  debug: isDev ? console.debug.bind(console, '[df:debug]') : noop,

  /** Only visible in development builds. */
  info: isDev ? console.info.bind(console, '[df:info]') : noop,
} as const;
