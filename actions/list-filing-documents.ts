import { defineAction } from "@agent-native/core/action";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List the forms and documents needed to file a case, for every offence.",
  http: { method: "GET" },
  run: async () => {
    const db = getDb();
    return db.select().from(schema.filingDocuments);
  },
});
