-- Migration: add ToS acceptance fields to profile
-- Run once against your Heroku Postgres DB:
--   heroku pg:psql --app <your-app> < backend/migrations/add_tos_fields.sql

ALTER TABLE profile
  ADD COLUMN IF NOT EXISTS tos_accepted_at TIMESTAMP,
  ADD COLUMN IF NOT EXISTS tos_version     TEXT;
