import {
  IconBook2,
  IconFileDescription,
  IconFileSearch,
  IconFileText,
  IconGavel,
  IconListNumbers,
  IconPaperclip,
  IconScale,
  IconSearch,
  IconSparkles,
  IconX,
} from "@tabler/icons-react";
import { useRef, useState, type FormEvent } from "react";

import { OffenceCard } from "@/components/offence-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  const answer = useActionMutation("answer-question");
  const saveCase = useActionMutation("save-case");
  const [savedCase, setSavedCase] = useState(false);
  const [submitted, setSubmitted] = useState<{
    question: string;
    results?: NonNullable<typeof analyze.data> | undefined;
    steps?: NonNullable<typeof answer.data> | undefined;
    error: boolean;
    stepsError: boolean;
  } | null>(null);

  const isLoading = analyze.isPending || answer.isPending;
  const canSubmit = (description.trim().length >= 10 || pdf !== null) && !isLoading;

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
    const question = description.trim();
    setSavedCase(false);
    saveCase.reset();
    const pdfBase64 = pdf ? await readAsBase64(pdf) : undefined;
    const [matchOutcome, stepOutcome] = await Promise.allSettled([
      analyze.mutateAsync({ description: question, pdfBase64 }),
      answer.mutateAsync({ question, pdfBase64 }),
    ]);
    setSubmitted({
      question,
      results: matchOutcome.status === "fulfilled" ? matchOutcome.value : undefined,
      steps: stepOutcome.status === "fulfilled" ? stepOutcome.value : undefined,
      error: matchOutcome.status === "rejected",
      stepsError: stepOutcome.status === "rejected",
    });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-6">
      <section className="relative min-w-0 space-y-4 overflow-hidden rounded-lg border border-border border-t-4 border-t-[#1d3f63] bg-card p-6 shadow-sm">
        <IconGavel aria-hidden className="pointer-events-none absolute -right-6 -top-6 size-48 rotate-12 text-primary/5" />
        <div className="records-kicker flex items-center gap-2 text-primary">
          <IconScale className="size-4" />
          {t.analyze.eyebrow}
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">
          {t.analyze.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{t.analyze.intro}</p>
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
            <Button type="submit" disabled={!canSubmit}>
              <IconSearch className="size-4" />
              {isLoading ? t.analyze.analyzing : t.analyze.submit}
            </Button>
          </div>
        </form>
      </section>

      {!submitted && (
        <section className="grid gap-4 md:grid-cols-3">
          {[
            { icon: IconFileDescription, title: "Describe", body: "Write what happened in your own words." },
            { icon: IconSparkles, title: "Match", body: "We find the offences and civil claims that fit." },
            { icon: IconBook2, title: "Act", body: "See the documents and the filing route for each." },
          ].map((step, index) => (
            <div key={step.title} className="flex items-start gap-4 rounded-lg border border-border bg-card p-4 shadow-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <step.icon className="size-5" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {index + 1}. {step.title}
                </p>
                <p className="text-sm text-muted-foreground">{step.body}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {submitted?.error && (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {t.analyze.error}
        </p>
      )}

      {submitted?.steps && (
        <Card className="space-y-4 p-5">
          <div className="space-y-1">
            <h2 className="records-kicker flex items-center gap-2 text-primary">
              <IconListNumbers className="size-4" />
              Step-by-step solution
            </h2>
            <p className="text-base font-medium leading-relaxed text-foreground">{submitted.steps.summary}</p>
          </div>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground">
            {submitted.steps.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
          {submitted.steps.references.length > 0 && (
            <p className="text-xs text-muted-foreground">Based on: {submitted.steps.references.join("; ")}</p>
          )}
        </Card>
      )}
      {submitted?.stepsError && (
        <p className="text-sm text-muted-foreground">A step-by-step answer is not available right now.</p>
      )}

      {submitted?.results && submitted.results.length === 0 && (
        <div className="flex flex-col items-center rounded-lg border border-dashed border-border bg-card/60 px-6 py-12 text-center">
          <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <IconFileSearch className="size-7" />
          </span>
          <p className="font-medium text-foreground">{t.analyze.noMatchTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.analyze.noMatchBody}</p>
        </div>
      )}

      {submitted?.results && submitted.results.length > 0 && (
        <section className="space-y-4">
          <h2 className="records-kicker text-primary">{t.analyze.resultsTitle}</h2>
          {submitted.results.map((match) => (
            <OffenceCard key={match.id} offence={match}>
              {match.documents.length > 0 && (
                <div className="space-y-2">
                  <p className="records-kicker">{t.common.documents}</p>
                  <ul className="space-y-2">
                    {match.documents.map((doc) => (
                      <li key={doc.id} className="rounded-md border border-border bg-background/60 px-3 py-2 text-sm">
                        <p className="flex items-center gap-2 font-medium text-foreground">
                          <IconFileText className="size-4 shrink-0 text-primary" />
                          {doc.name}
                        </p>
                        <p className="pl-6 text-muted-foreground">{doc.purpose} · {doc.filingRoute}</p>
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
              disabled={saveCase.isPending || savedCase}
              onClick={() =>
                saveCase.mutate(
                  {
                    description: submitted.question,
                    offenceIds: submitted.results!.map((match) => match.id),
                  },
                  { onSuccess: () => setSavedCase(true) },
                )
              }
            >
              {savedCase ? "Saved" : "Save this case"}
            </Button>
            {saveCase.isError && <p className="text-sm text-destructive">Could not save the case. Sign in and try again.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
