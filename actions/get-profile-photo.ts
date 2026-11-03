import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Get the signed-in user's profile photo as a data URL, or null if none is set.",
  http: { method: "GET" },
  schema: z.object({}),
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to view your profile photo.");
    const [row] = await getDb()
      .select({ imageData: schema.profilePhotos.imageData })
      .from(schema.profilePhotos)
      .where(eq(schema.profilePhotos.email, email.toLowerCase()));
    return { imageData: row?.imageData ?? null };
  },
});
