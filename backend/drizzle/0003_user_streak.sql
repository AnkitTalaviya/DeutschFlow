CREATE TABLE IF NOT EXISTS "user_streak" (
  "user_id" TEXT PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  "current_streak" INTEGER NOT NULL DEFAULT 0,
  "longest_streak" INTEGER NOT NULL DEFAULT 0,
  "last_study_date" TEXT,
  "streak_start_date" TEXT,
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);
--> statement-breakpoint
-- Seed from existing profile streak data so no user loses their streak on deploy.
-- We use streak as both current and longest since we have no history to compute
-- the true longest. As users study, longest_streak will be maintained correctly.
INSERT INTO "user_streak" ("user_id", "current_streak", "longest_streak", "last_study_date", "updated_at")
SELECT id, streak, streak, last_study_date, NOW()
FROM "profile"
WHERE streak > 0
ON CONFLICT ("user_id") DO NOTHING;
