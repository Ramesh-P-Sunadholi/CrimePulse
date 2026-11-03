import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

const MAX_IMAGE_CHARS = 200_000;

export default defineAction({
  description: "Save the signed-in user's profile photo (a small JPEG/PNG/WebP data URL), or remove it with null.",
  schema: z.object({
    imageData: z
      .string()
      .max(MAX_IMAGE_CHARS)
      .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/)
      .nullable(),
  }),
  run: async ({ imageData }) => {
    try {
      const email = getRequestUserEmail();
      if (!email) throw new Error("Sign in to change your profile photo.");
      const normalized = email.toLowerCase();
      const db = getDb();
      if (imageData === null) {
        await db.delete(schema.profilePhotos).where(eq(schema.profilePhotos.email, normalized));
        return { imageData: null };
      }
      await db
        .insert(schema.profilePhotos)
        .values({ email: normalized, imageData, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: schema.profilePhotos.email,
          set: { imageData, updatedAt: new Date() },
        });
      return { imageData };
    } catch (error) {
      console.error("DEBUG set-profile-photo", error);
      throw error;
    }
  },
});
