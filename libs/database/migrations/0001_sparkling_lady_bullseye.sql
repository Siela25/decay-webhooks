ALTER TABLE "applications" ADD COLUMN "api_key_hash" varchar(64) NOT NULL;--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_api_key_hash_unique" UNIQUE("api_key_hash");