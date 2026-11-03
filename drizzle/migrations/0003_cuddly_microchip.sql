CREATE TABLE "lawyers" (
	"email" text PRIMARY KEY NOT NULL,
	"added_by_email" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
