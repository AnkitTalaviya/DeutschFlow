-- Migration: 0004_performance_indexes
-- Adds indexes for high-frequency query patterns:
--   1. profile.xp DESC  — leaderboard ORDER BY (avoids full-table sort for top-50)
--   2. ai_usage_log.created_at + user_id — usage analytics queries
--   3. study_session.created_at — recent activity aggregation
--   4. notification.created_at — sorted notification feed
--
-- NOTE: plain CREATE INDEX (not CONCURRENTLY). The Drizzle migrator wraps each
-- migration in a transaction, and CONCURRENTLY cannot run inside one — so the
-- concurrent form broke every fresh DB setup. IF NOT EXISTS keeps this idempotent
-- and safe to re-run against environments where the indexes already exist.

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS profile_xp_desc_idx
  ON profile (xp DESC);

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS ai_usage_feature_idx
  ON ai_usage_log (feature, created_at DESC);

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS study_session_created_idx
  ON study_session (user_id, created_at DESC);

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS notification_created_idx
  ON notification (user_id, created_at DESC);
