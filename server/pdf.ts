import { extractText, getDocumentProxy } from "unpdf";

const MAX_PDF_TEXT_CHARS = 20000;

export async function readPdfText(pdfBase64: string) {
  const bytes = Buffer.from(pdfBase64, "base64");
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") {
    throw new Error("The uploaded file is not a PDF.");
  }
  const pdf = await getDocumentProxy(new Uint8Array(bytes));
  const { text } = await extractText(pdf, { mergePages: true });
  return text.slice(0, MAX_PDF_TEXT_CHARS);
}
