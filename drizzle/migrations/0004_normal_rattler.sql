CREATE TABLE "case_filings" (
	"id" text PRIMARY KEY NOT NULL,
	"owner_email" text NOT NULL,
	"offence_id" text NOT NULL,
	"complainant_name" text NOT NULL,
	"phone" text NOT NULL,
	"address" text NOT NULL,
	"incident_date" text NOT NULL,
	"police_station" text NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
