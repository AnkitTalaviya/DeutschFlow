// One-time script to create user_streak table directly.
// Run with: heroku run "node backend/scripts/create_streak_table.mjs" --app deutschflow-ai
import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS "user_streak" (
      "user_id"          TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
      "current_streak"   INTEGER NOT NULL DEFAULT 0,
      "longest_streak"   INTEGER NOT NULL DEFAULT 0,
      "last_study_date"  TEXT,
      "streak_start_date" TEXT,
      "updated_at"       TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  console.log('Table created (or already existed).');

  const r = await pool.query(`
    INSERT INTO "user_streak" ("user_id", "current_streak", "longest_streak", "last_study_date", "updated_at")
    SELECT id, streak, streak, last_study_date, NOW()
    FROM "profile"
    WHERE streak > 0
    ON CONFLICT ("user_id") DO NOTHING
  `);
  console.log('Seeded', r.rowCount, 'rows from profile data.');

  // Mark migration as applied in Drizzle's journal table (so the runner won't try again)
  await pool.query(`
    INSERT INTO "drizzle"."__drizzle_migrations" (hash, created_at)
    VALUES ('0003_user_streak', extract(epoch from now()) * 1000)
    ON CONFLICT DO NOTHING
  `).catch(() => {
    // drizzle schema might not exist yet — ignore
  });

  console.log('Done!');
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
} finally {
  await pool.end();
}
