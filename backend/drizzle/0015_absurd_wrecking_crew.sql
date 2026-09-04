CREATE TABLE "topic_mastery" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"concept" text NOT NULL,
	"error_score" real DEFAULT 0 NOT NULL,
	"success_score" real DEFAULT 0 NOT NULL,
	"error_count" integer DEFAULT 0 NOT NULL,
	"success_count" integer DEFAULT 0 NOT NULL,
	"last_topic_id" text,
	"last_error_at" timestamp,
	"decayed_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "topic_mastery" ADD CONSTRAINT "topic_mastery_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "topic_mastery_user_concept_idx" ON "topic_mastery" USING btree ("user_id","concept");