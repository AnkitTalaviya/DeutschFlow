ALTER TABLE "ai_usage_log" ADD COLUMN "input_tokens" integer;--> statement-breakpoint
ALTER TABLE "ai_usage_log" ADD COLUMN "output_tokens" integer;--> statement-breakpoint
ALTER TABLE "ai_usage_log" ADD COLUMN "cached_input_tokens" integer;--> statement-breakpoint
ALTER TABLE "ai_usage_log" ADD COLUMN "estimated_cost_micro_usd" integer;--> statement-breakpoint
CREATE INDEX "ai_usage_feature_idx" ON "ai_usage_log" USING btree ("feature","created_at");