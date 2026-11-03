CREATE TABLE "profile_photos" (
	"email" text PRIMARY KEY NOT NULL,
	"image_data" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
