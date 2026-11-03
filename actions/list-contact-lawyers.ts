import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { asc } from "drizzle-orm";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List lawyer contact emails so signed-in users can reach a lawyer. Signed-in users only.",
  http: { method: "GET" },
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to contact a lawyer.");
    const rows = await getDb()
      .select({ email: schema.lawyers.email })
      .from(schema.lawyers)
      .orderBy(asc(schema.lawyers.email));
    return rows.map((row) => row.email);
  },
});
