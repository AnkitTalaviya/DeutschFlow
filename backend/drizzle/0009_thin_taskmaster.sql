-- ToS acceptance fields (profile)
ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "tos_accepted_at" timestamp;
ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "tos_version" text;

-- Refund tracking fields (transaction)
ALTER TABLE "transaction" ADD COLUMN IF NOT EXISTS "stripe_payment_intent_id" text;
ALTER TABLE "transaction" ADD COLUMN IF NOT EXISTS "refunded_at" timestamp;
ALTER TABLE "transaction" ADD COLUMN IF NOT EXISTS "refund_stripe_id" text;
ALTER TABLE "transaction" ADD COLUMN IF NOT EXISTS "credits_consumed_at_refund" integer;
