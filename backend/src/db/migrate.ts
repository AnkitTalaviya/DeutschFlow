import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import pg from 'pg';
import { fileURLToPath } from 'url';
import path from 'path';

// SSL follows the host (see db/client.ts): local Postgres = plain TCP, managed
// providers (Heroku, Neon, Supabase) = SSL — so migrations run against a cloud
// DATABASE_URL in dev too.
const connectionString = process.env.DATABASE_URL!;
const host = (() => {
  try { return new URL(connectionString).hostname; } catch { return ''; }
})();
const isLocalDb = host === 'localhost' || host === '127.0.0.1' || host === '::1';
const useSsl = process.env.DATABASE_SSL
  ? process.env.DATABASE_SSL !== 'false'
  : !isLocalDb;

const pool = new pg.Pool({
  connectionString,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
});

const db = drizzle(pool);

// Works whether running compiled dist/db/migrate.js or source src/db/migrate.ts
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Compiled: dist/db/ → ../../drizzle = drizzle/
// Source:   src/db/  → ../../drizzle = drizzle/
const migrationsFolder = path.resolve(__dirname, '../../drizzle');

console.log('Running migrations from:', migrationsFolder);
try {
  await migrate(db, { migrationsFolder });
  console.log('Migrations complete.');
} catch (err) {
  console.error('Migration failed:', err);
  process.exit(1);
} finally {
  await pool.end();
}
