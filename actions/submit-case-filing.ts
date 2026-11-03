import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Submit case filing details for an offence to the signed-in user's filings.",
  schema: z.object({
    offenceId: z.string().min(1).max(100),
    complainantName: z.string().trim().min(2).max(200),
    phone: z.string().trim().min(6).max(30),
    address: z.string().trim().min(5).max(500),
    incidentDate: z.string().trim().min(4).max(30),
    policeStation: z.string().trim().min(2).max(200),
    description: z.string().trim().min(10).max(4000),
  }),
  run: async (input) => {
    const ownerEmail = getRequestUserEmail();
    if (!ownerEmail) throw new Error("Sign in to submit a case filing.");
    const [row] = await getDb()
      .insert(schema.caseFilings)
      .values({ id: crypto.randomUUID(), ownerEmail, ...input })
      .returning();
    return row;
  },
});
