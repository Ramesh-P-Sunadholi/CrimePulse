CREATE TABLE "incident_cases" (
	"id" text PRIMARY KEY NOT NULL,
	"owner_email" text NOT NULL,
	"description" text NOT NULL,
	"offence_ids" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
