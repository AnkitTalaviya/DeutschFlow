/**
 * Zero-dependency structured JSON logger.
 * Emits newline-delimited JSON to stdout/stderr — compatible with
 * Heroku log drains, Datadog, Loki, and any log aggregator.
 */

type Level = 'debug' | 'info' | 'warn' | 'error';
type Fields = Record<string, unknown>;

const IS_PROD = process.env.NODE_ENV === 'production';
const MIN_LEVEL: Level = (process.env.LOG_LEVEL as Level) ?? 'info';

const LEVEL_ORDER: Record<Level, number> = {
  debug: 0, info: 1, warn: 2, error: 3,
};

function shouldLog(level: Level): boolean {
  return LEVEL_ORDER[level] >= LEVEL_ORDER[MIN_LEVEL];
}

function serializeError(err: unknown): Fields | string | undefined {
  if (err instanceof Error) {
    return {
      name:    err.name,
      message: err.message,
      stack:   IS_PROD ? undefined : err.stack,
    };
  }
  if (err !== undefined) return String(err);
  return undefined;
}

function emit(level: Level, msg: string, fields?: Fields, err?: unknown): void {
  if (!shouldLog(level)) return;

  const entry: Record<string, unknown> = {
    ts:    new Date().toISOString(),
    level,
    msg,
    pid:   process.pid,
    ...fields,
  };

  const errSerialized = serializeError(err);
  if (errSerialized !== undefined) entry.err = errSerialized;

  const line = JSON.stringify(entry) + '\n';
  if (level === 'error' || level === 'warn') {
    process.stderr.write(line);
  } else {
    process.stdout.write(line);
  }
}

export const logger = {
  debug: (msg: string, fields?: Fields)              => emit('debug', msg, fields),
  info:  (msg: string, fields?: Fields)              => emit('info',  msg, fields),
  warn:  (msg: string, fields?: Fields, err?: unknown) => emit('warn',  msg, fields, err),
  error: (msg: string, fields?: Fields, err?: unknown) => emit('error', msg, fields, err),

  // Convenience: child logger with pre-bound fields (e.g. per-request logger)
  child: (bound: Fields) => ({
    debug: (msg: string, fields?: Fields)               => emit('debug', msg, { ...bound, ...fields }),
    info:  (msg: string, fields?: Fields)               => emit('info',  msg, { ...bound, ...fields }),
    warn:  (msg: string, fields?: Fields, err?: unknown) => emit('warn',  msg, { ...bound, ...fields }, err),
    error: (msg: string, fields?: Fields, err?: unknown) => emit('error', msg, { ...bound, ...fields }, err),
  }),
};

export type Logger = typeof logger;
export type ChildLogger = ReturnType<typeof logger.child>;
