import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.js';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl:              process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max:              Number(process.env.DB_POOL_MAX ?? 20),   // override via env for pgBouncer
  idleTimeoutMillis:    30_000,
  connectionTimeoutMillis: 5_000,
});

export const db = drizzle(pool, { schema });
export type DB = typeof db;
