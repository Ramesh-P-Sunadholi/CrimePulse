import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { desc } from "drizzle-orm";

import { isAdminEmail } from "../server/admin.js";
import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List lawyer accounts that can sign in to the lawyer dashboard. Admins only.",
  http: { method: "GET" },
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to view lawyers.");
    if (!isAdminEmail(email)) throw new Error("Only admins can view lawyers.");
    return getDb().select().from(schema.lawyers).orderBy(desc(schema.lawyers.createdAt));
  },
});
