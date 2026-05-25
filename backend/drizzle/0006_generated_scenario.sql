-- generated_scenario: stores AI-created custom scenarios durably.
-- Rows outlive the conversation session so the review worker and
-- history screens can always look up what the user was practising.
-- Redis caches the pending result between /generate-scenario and /start;
-- this table is the authoritative durable copy.

CREATE TABLE IF NOT EXISTS generated_scenario (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  character_id    TEXT NOT NULL,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL,
  scenario_prompt TEXT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS gen_scenario_user_idx
  ON generated_scenario(user_id);

-- Link conversation_session to its generated scenario so the session is
-- self-describing: worker + history screens never need to reconstruct it.
ALTER TABLE conversation_session
  ADD COLUMN IF NOT EXISTS generated_scenario_id TEXT
    REFERENCES generated_scenario(id);
