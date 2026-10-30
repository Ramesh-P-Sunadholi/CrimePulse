import { defineAction } from "@agent-native/core/action";
import { extractText, getDocumentProxy } from "unpdf";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

const MAX_PDF_TEXT_CHARS = 20000;

function scoreOffence(text: string, keywords: string[]) {
  return keywords.filter((keyword) => keyword && text.includes(keyword)).length;
}

async function readPdfText(pdfBase64: string) {
  const bytes = Buffer.from(pdfBase64, "base64");
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") {
    throw new Error("The uploaded file is not a PDF.");
  }
  const pdf = await getDocumentProxy(new Uint8Array(bytes));
  const { text } = await extractText(pdf, { mergePages: true });
  return text.slice(0, MAX_PDF_TEXT_CHARS);
}

export default defineAction({
  description:
    "Match a plain-language incident description, and optionally an uploaded PDF, to likely offences and return the applicable Act, Section, punishment and filing documents.",
  schema: z
    .object({
      description: z
        .string()
        .max(2000)
        .default("")
        .describe("What happened, in the user's own words"),
      pdfBase64: z
        .string()
        .max(14_000_000)
        .optional()
        .describe("Optional PDF file content, base64 encoded"),
    })
    .refine(
      (input) => input.description.trim().length >= 10 || !!input.pdfBase64,
      { message: "Describe the incident or upload a PDF." },
    ),
  run: async ({ description, pdfBase64 }) => {
    const pdfText = pdfBase64 ? await readPdfText(pdfBase64) : "";
    const text = `${description}\n${pdfText}`.toLowerCase();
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
