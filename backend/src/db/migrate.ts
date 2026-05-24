import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import pg from 'pg';
import { fileURLToPath } from 'url';
import path from 'path';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL!,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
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
