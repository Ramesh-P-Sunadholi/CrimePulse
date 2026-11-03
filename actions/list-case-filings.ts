import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { desc, eq } from "drizzle-orm";

import { getUserRole } from "../server/admin.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description:
    "List case filings submitted by users. Admins and lawyers receive every filing; other users receive only their own.",
  http: { method: "GET" },
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to view case filings.");
    const canViewAll = (await getUserRole(email)) !== "user";
    return getDb()
      .select()
      .from(schema.caseFilings)
      .where(canViewAll ? undefined : eq(schema.caseFilings.ownerEmail, email))
      .orderBy(desc(schema.caseFilings.createdAt));
  },
});
