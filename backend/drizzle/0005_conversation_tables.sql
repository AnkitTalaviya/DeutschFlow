-- Migration: 0005_conversation_tables
-- Phase 4 Sprechen: conversation session tracking + srsItem mistake sourcing
-- All changes are purely additive — no existing tables or enums are modified in a breaking way.

--> statement-breakpoint
ALTER TYPE session_type ADD VALUE IF NOT EXISTS 'conversation';

--> statement-breakpoint
CREATE TABLE IF NOT EXISTS conversation_session (
  id               text PRIMARY KEY,
  user_id          text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  character_id     text NOT NULL,
  scenario_id      text NOT NULL,
  status           text NOT NULL DEFAULT 'active',
  credits_deducted integer NOT NULL DEFAULT 0,
  turn_count       integer NOT NULL DEFAULT 0,
  started_at       timestamp NOT NULL DEFAULT now(),
  ended_at         timestamp
);

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS conv_session_user_idx   ON conversation_session (user_id);
CREATE INDEX IF NOT EXISTS conv_session_status_idx ON conversation_session (user_id, status);

--> statement-breakpoint
CREATE TABLE IF NOT EXISTS conversation_turn (
  id              text PRIMARY KEY,
  session_id      text NOT NULL REFERENCES conversation_session(id) ON DELETE CASCADE,
  role            text NOT NULL,
  text            text NOT NULL,
  correction_note jsonb DEFAULT NULL,
  created_at      timestamp NOT NULL DEFAULT now()
);

--> statement-breakpoint
CREATE INDEX IF NOT EXISTS conv_turn_session_idx ON conversation_turn (session_id, created_at);
