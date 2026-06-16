import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.js';

const connectionString = process.env.DATABASE_URL!;

// SSL follows the host, not NODE_ENV: a local Postgres (localhost / 127.0.0.1)
// runs plain TCP, while managed providers (Heroku, Neon, Supabase, …) require
// SSL — so a cloud DATABASE_URL works in dev too, and prod (non-local host) is
// unchanged. Opt out explicitly with DATABASE_SSL=false if ever needed.
const host = (() => {
  try { return new URL(connectionString).hostname; } catch { return ''; }
})();
const isLocalDb = host === 'localhost' || host === '127.0.0.1' || host === '::1';
const useSsl = process.env.DATABASE_SSL
  ? process.env.DATABASE_SSL !== 'false'
  : !isLocalDb;

const pool = new pg.Pool({
  connectionString,
  ssl:              useSsl ? { rejectUnauthorized: false } : false,
  max:              Number(process.env.DB_POOL_MAX ?? 20),   // override via env for pgBouncer
  idleTimeoutMillis:    30_000,
  connectionTimeoutMillis: 5_000,
});

export const db = drizzle(pool, { schema });
export type DB = typeof db;
