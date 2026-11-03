import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { isAdminEmail } from "../server/admin.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Remove lawyer access from an email address. Admins only.",
  schema: z.object({
    email: z.string().trim().toLowerCase().max(254),
  }),
  run: async ({ email }) => {
    const adminEmail = getRequestUserEmail();
    if (!adminEmail) throw new Error("Sign in to remove lawyers.");
    if (!isAdminEmail(adminEmail)) throw new Error("Only admins can remove lawyers.");
    await getDb().delete(schema.lawyers).where(eq(schema.lawyers.email, email));
    return { email, removed: true };
  },
});
