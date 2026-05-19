CREATE TABLE "daily_tip" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"date" text NOT NULL,
	"level" "cefr_level" DEFAULT 'A1' NOT NULL,
	"category" text NOT NULL,
	"title" text NOT NULL,
	"tip" text NOT NULL,
	"examples" json DEFAULT '[]'::json,
	"memory_trick" text,
	"pro_tip" text,
	"helpful" boolean,
	"saved" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "daily_tip" ADD CONSTRAINT "daily_tip_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "daily_tip_user_idx" ON "daily_tip" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "daily_tip_date_idx" ON "daily_tip" USING btree ("user_id","date");--> statement-breakpoint
CREATE INDEX "daily_tip_saved_idx" ON "daily_tip" USING btree ("user_id","saved");