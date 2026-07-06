CREATE TABLE "mobile_bridge_token" (
	"token" text PRIMARY KEY NOT NULL,
	"session_token" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "mobile_bridge_token_expires_idx" ON "mobile_bridge_token" USING btree ("expires_at");