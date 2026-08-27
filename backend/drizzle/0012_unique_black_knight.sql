ALTER TABLE "game_challenge" ALTER COLUMN "challengee_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "game_challenge" ADD COLUMN "share_code" text;--> statement-breakpoint
ALTER TABLE "game_challenge" ADD COLUMN "challenger_progress" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "game_challenge" ADD COLUMN "challengee_progress" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "game_challenge" ADD COLUMN "live_started_at" timestamp;--> statement-breakpoint
CREATE INDEX "challenge_share_code_idx" ON "game_challenge" USING btree ("share_code");--> statement-breakpoint
ALTER TABLE "game_challenge" ADD CONSTRAINT "game_challenge_share_code_unique" UNIQUE("share_code");