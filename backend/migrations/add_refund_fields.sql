-- Migration: add automated refund fields to transaction table
-- Run once:
--   heroku pg:psql --app <your-app> < backend/migrations/add_refund_fields.sql

ALTER TABLE transaction
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id  TEXT,
  ADD COLUMN IF NOT EXISTS refunded_at               TIMESTAMP,
  ADD COLUMN IF NOT EXISTS refund_stripe_id          TEXT,
  ADD COLUMN IF NOT EXISTS credits_consumed_at_refund INTEGER;
