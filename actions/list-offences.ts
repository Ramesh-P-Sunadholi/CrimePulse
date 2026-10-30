import { defineAction } from "@agent-native/core/action";
import { asc } from "drizzle-orm";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List every offence in the legal reference library, sorted by title.",
  http: { method: "GET" },
  run: async () => {
    const db = getDb();
    return db.select().from(schema.offences).orderBy(asc(schema.offences.title));
  },
});
