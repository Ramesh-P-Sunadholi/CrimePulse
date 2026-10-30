import { IconPaperclip, IconScale, IconSearch, IconX } from "@tabler/icons-react";
import { useRef, useState, type FormEvent } from "react";

import { OffenceCard } from "@/components/offence-card";
import { Button } from "@/components/ui/button";
import { useActionMutation } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";
import { useI18n } from "@/lib/i18n";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Describe an incident and find the applicable law" }];
}

const MAX_PDF_BYTES = 10 * 1024 * 1024;

function readAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export default function AnalyzeRoute() {
  const { t } = useI18n();
  const [description, setDescription] = useState("");
  const [pdf, setPdf] = useState<File | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const analyze = useActionMutation("analyze-incident");
  const saveCase = useActionMutation("save-case");
  const results = analyze.data;
  const submittedDescription = analyze.variables?.description ?? "";
  const canSubmit = description.trim().length >= 10 || pdf !== null;

  function handlePdfChange(file: File | undefined) {
    if (!file) return;
    if (file.type !== "application/pdf") {
      setPdfError(t.analyze.pdfNotPdf);
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setPdfError(t.analyze.pdfTooLarge);
      return;
    }
    setPdfError(null);
    setPdf(file);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit) return;
    saveCase.reset();
    analyze.mutate({
      description: description.trim(),
      pdfBase64: pdf ? await readAsBase64(pdf) : undefined,
    });
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <div className="records-kicker flex items-center gap-2 text-primary">
          <IconScale className="size-4" />
          {t.analyze.eyebrow}
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">
          {t.analyze.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{t.analyze.intro}</p>
        <p>this is example</p>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={5}
            placeholder={t.analyze.placeholder}
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm leading-relaxed shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus:border-primary focus:shadow-md"
          />
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInput}
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(event) => {
                handlePdfChange(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
            {pdf ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card py-1 pl-3 pr-1 text-xs text-foreground">
                <IconPaperclip className="size-3.5" />
                {pdf.name}
                <button
                  type="button"
                  aria-label={t.analyze.removePdf}
                  onClick={() => setPdf(null)}
                  className="rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <IconX className="size-3" />
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <IconPaperclip className="size-3.5" />
                {t.analyze.attachPdf}
              </button>
            )}
            {pdfError && <span className="text-xs text-destructive">{pdfError}</span>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {t.analyze.examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setDescription(example)}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {example.length > 42 ? `${example.slice(0, 42)}…` : example}
                </button>
              ))}
            </div>
            <Button type="submit" disabled={!canSubmit || analyze.isPending}>
              <IconSearch className="size-4" />
              {analyze.isPending ? t.analyze.analyzing : t.analyze.submit}
            </Button>
          </div>
        </form>
      </section>

      {analyze.isError && (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {t.analyze.error}
        </p>
      )}

      {results && results.length === 0 && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-12 text-center">
          <p className="font-medium text-foreground">{t.analyze.noMatchTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.analyze.noMatchBody}</p>
        </div>
      )}

      {results && results.length > 0 && (
        <section className="space-y-4">
          <h2 className="records-kicker text-primary">{t.analyze.resultsTitle}</h2>
          {results.map((match) => (
            <OffenceCard key={match.id} offence={match}>
              {match.documents.length > 0 && (
                <div className="space-y-2">
                  <p className="records-kicker">
                    {t.common.documents}
                  </p>
                  <ul className="space-y-2">
                    {match.documents.map((doc) => (
                      <li key={doc.id} className="rounded-md border border-border bg-background/60 px-3 py-2 text-sm">
                        <p className="font-medium text-foreground">{doc.name}</p>
                        <p className="text-muted-foreground">{doc.purpose} · {doc.filingRoute}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </OffenceCard>
          ))}
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={saveCase.isPending || saveCase.isSuccess || submittedDescription.length < 10}
              onClick={() =>
                saveCase.mutate({
                  description: submittedDescription,
                  offenceIds: results.map((match) => match.id),
                })
              }
            >
              {saveCase.isSuccess ? "Saved" : "Save this case"}
            </Button>
            {saveCase.isError && <p className="text-sm text-destructive">Could not save the case. Sign in and try again.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
