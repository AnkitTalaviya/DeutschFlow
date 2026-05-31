ALTER TABLE "profile" ADD COLUMN "onboarding_completed" boolean NOT NULL DEFAULT false;

-- Backfill: users with a username already completed onboarding.
UPDATE "profile" SET "onboarding_completed" = TRUE WHERE username IS NOT NULL;
