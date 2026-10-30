import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { desc, eq } from "drizzle-orm";

import { isAdminEmail } from "../server/admin.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description:
    "List saved incident cases. Admins receive every user's cases; other users receive only their own.",
  http: { method: "GET" },
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to view saved cases.");
    const isAdmin = isAdminEmail(email);
    const db = getDb();
    const cases = await db
      .select()
      .from(schema.incidentCases)
      .where(isAdmin ? undefined : eq(schema.incidentCases.ownerEmail, email))
      .orderBy(desc(schema.incidentCases.createdAt));
    return { isAdmin, cases };
  },
});
