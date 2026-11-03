import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { z } from "zod";

import { isAdminEmail } from "../server/admin.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description:
    "Grant lawyer access to an email address. The person must still sign up or sign in with that email. Admins only.",
  schema: z.object({
    email: z.string().trim().toLowerCase().email().max(254),
  }),
  run: async ({ email }) => {
    const adminEmail = getRequestUserEmail();
    if (!adminEmail) throw new Error("Sign in to add lawyers.");
    if (!isAdminEmail(adminEmail)) throw new Error("Only admins can add lawyers.");
    const [row] = await getDb()
      .insert(schema.lawyers)
      .values({ email, addedByEmail: adminEmail.toLowerCase() })
      .onConflictDoNothing()
      .returning();
    return row ?? { email, alreadyLawyer: true };
  },
});
