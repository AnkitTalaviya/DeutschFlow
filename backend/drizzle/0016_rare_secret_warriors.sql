CREATE TABLE "tutor_message" (
	"id" text PRIMARY KEY NOT NULL,
	"thread_id" text NOT NULL,
	"role" text NOT NULL,
	"text" text NOT NULL,
	"parts" json DEFAULT '[]'::json NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tutor_thread" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"title" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "tutor_message" ADD CONSTRAINT "tutor_message_thread_id_tutor_thread_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."tutor_thread"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tutor_thread" ADD CONSTRAINT "tutor_thread_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "tutor_message_thread_idx" ON "tutor_message" USING btree ("thread_id","created_at");--> statement-breakpoint
CREATE INDEX "tutor_thread_user_idx" ON "tutor_thread" USING btree ("user_id","updated_at");