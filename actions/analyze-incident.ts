import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

function scoreOffence(text: string, keywords: string[]) {
  return keywords.filter((keyword) => keyword && text.includes(keyword)).length;
}

export default defineAction({
  description:
    "Match a plain-language incident description to likely offences and return the applicable Act, Section, punishment and filing documents.",
  schema: z.object({
    description: z
      .string()
      .min(10)
      .max(2000)
      .describe("What happened, in the user's own words"),
  }),
  run: async ({ description }) => {
    const text = description.toLowerCase();
    const db = getDb();
    const [allOffences, allDocuments] = await Promise.all([
      db.select().from(schema.offences),
      db.select().from(schema.filingDocuments),
    ]);

    const matches = allOffences
      .map((offence) => ({
        offence,
        score: scoreOffence(
          text,
          offence.keywords.split(",").map((keyword) => keyword.trim()),
        ),
      }))
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return matches.map(({ offence }) => ({
      ...offence,
      documents: allDocuments.filter((doc) => doc.offenceId === offence.id),
    }));
  },
});
