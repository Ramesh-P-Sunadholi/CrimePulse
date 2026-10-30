import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Save an incident description and its matched offence IDs to the signed-in user's cases.",
  schema: z.object({
    description: z.string().min(10).max(2000),
    offenceIds: z.array(z.string()).max(20),
  }),
  run: async ({ description, offenceIds }) => {
    const ownerEmail = getRequestUserEmail();
    if (!ownerEmail) throw new Error("Sign in to save a case.");
    const [row] = await getDb()
      .insert(schema.incidentCases)
      .values({
        id: crypto.randomUUID(),
        ownerEmail,
        description,
        offenceIds: offenceIds.join(","),
      })
      .returning();
    return row;
  },
});
