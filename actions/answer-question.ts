import { defineAction } from "@agent-native/core/action";
import { anthropic } from "@ai-sdk/anthropic";
import { generateText, Output } from "ai";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";
import { readPdfText } from "../server/pdf.js";

const MODEL = "claude-sonnet-4-5";

const answerSchema = z.object({
  summary: z.string().describe("One or two sentences answering the question directly"),
  steps: z.array(z.string()).min(1).max(10).describe("Ordered, practical steps the person can take"),
  references: z.array(z.string()).describe("Acts and sections relied on, for example 'BNSS Section 413'"),
});

export default defineAction({
  description:
    "Answer any question about crime, police procedure, courts or filing a case as a numbered step-by-step solution, grounded in the offence library.",
  schema: z
    .object({
      question: z.string().max(2000).default("").describe("The user's question or incident in their own words"),
      pdfBase64: z.string().max(14_000_000).optional().describe("Optional PDF file content, base64 encoded"),
    })
    .refine((input) => input.question.trim().length >= 10 || !!input.pdfBase64, {
      message: "Ask a question or upload a PDF.",
    }),
  run: async ({ question, pdfBase64 }) => {
    const pdfText = pdfBase64 ? await readPdfText(pdfBase64) : "";
    const [offences, documents] = await Promise.all([
      getDb().select().from(schema.offences),
      getDb().select().from(schema.filingDocuments),
    ]);

    const library = offences
      .map((offence) => {
        const docs = documents
          .filter((doc) => doc.offenceId === offence.id)
          .map((doc) => `  - ${doc.name}: ${doc.purpose} (${doc.filingRoute})`)
          .join("\n");
        return `[${offence.act}, ${offence.section}] ${offence.title}\n${offence.summary}\nPunishment: ${offence.punishment}${docs ? `\nDocuments:\n${docs}` : ""}`;
      })
      .join("\n\n");

    const { output } = await generateText({
      model: anthropic(MODEL),
      output: Output.object({ schema: answerSchema }),
      system: [
        "You are a legal-information assistant for India's criminal justice system.",
        "Answer the user's question as a practical, numbered step-by-step solution.",
        "Prefer the offence library below for sections, punishments and documents. If the library does not cover the question, answer from general knowledge and say so in the summary.",
        "Keep steps short and concrete. Mention the forum, the authority to approach, and any time limits only when you are sure of them.",
        "This is general information, not legal advice; do not claim certainty about the user's own case.",
        "Reply in the language the user wrote in.",
        "",
        "Offence library:",
        library,
      ].join("\n"),
      prompt: pdfText ? `${question}\n\nUploaded document text:\n${pdfText}` : question,
    });

    return output;
  },
});
