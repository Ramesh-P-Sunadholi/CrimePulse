import { IconPaperclip, IconScale, IconSend, IconX } from "@tabler/icons-react";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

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
  const [savedMessageId, setSavedMessageId] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const threadEnd = useRef<HTMLDivElement>(null);
  const analyze = useActionMutation("analyze-incident");
  const answer = useActionMutation("answer-question");
  const saveCase = useActionMutation("save-case");

  type Results = NonNullable<typeof analyze.data>;
  type Steps = NonNullable<typeof answer.data>;
  type ChatMessage =
    | { id: string; role: "user"; text: string; pdfName: string | undefined }
    | {
        id: string;
        role: "assistant";
        question: string;
        results?: Results | undefined;
        steps?: Steps | undefined;
        error: boolean;
        stepsError: boolean;
      };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const isLoading = analyze.isPending || answer.isPending;
  const canSubmit = (description.trim().length >= 10 || pdf !== null) && !isLoading;

  useEffect(() => {
    threadEnd.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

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

  async function sendMessage() {
    if (!canSubmit) return;
    const question = description.trim();
    const attached = pdf;
    const userId = crypto.randomUUID();
    const assistantId = crypto.randomUUID();

    setMessages((current) => [
      ...current,
      { id: userId, role: "user", text: question, pdfName: attached?.name },
    ]);
    setDescription("");
    setPdf(null);

    const pdfBase64 = attached ? await readAsBase64(attached) : undefined;
    const [matchOutcome, stepOutcome] = await Promise.allSettled([
      analyze.mutateAsync({ description: question, pdfBase64 }),
      answer.mutateAsync({ question, pdfBase64 }),
    ]);

    setMessages((current) => [
      ...current,
      {
        id: assistantId,
        role: "assistant",
        question,
        results: matchOutcome.status === "fulfilled" ? matchOutcome.value : undefined,
        steps: stepOutcome.status === "fulfilled" ? stepOutcome.value : undefined,
        error: matchOutcome.status === "rejected",
        stepsError: stepOutcome.status === "rejected",
      },
    ]);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void sendMessage();
    }
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="mx-auto flex max-w-4xl flex-col px-6 py-10">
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
      </section>

      <section className="mt-8 space-y-6">
        {messages.map((message) =>
          message.role === "user" ? (
            <div key={message.id} className="flex justify-end">
              <div className="max-w-[85%] space-y-2 rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground">
                <p className="whitespace-pre-wrap">{message.text}</p>
                {message.pdfName && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/15 px-2 py-0.5 text-xs">
                    <IconPaperclip className="size-3" />
                    {message.pdfName}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div key={message.id} className="space-y-4">
              {message.error && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {t.analyze.error}
                </p>
              )}

              {message.steps && (
                <Card className="space-y-4 p-5">
                  <div className="space-y-1">
                    <h2 className="records-kicker text-primary">Step-by-step solution</h2>
                    <p className="text-base font-medium leading-relaxed text-foreground">{message.steps.summary}</p>
                  </div>
                  <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground">
                    {message.steps.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                  {message.steps.references.length > 0 && (
                    <p className="text-xs text-muted-foreground">Based on: {message.steps.references.join("; ")}</p>
                  )}
                </Card>
              )}
              {message.stepsError && (
                <p className="text-sm text-muted-foreground">A step-by-step answer is not available right now.</p>
              )}

              {message.results && message.results.length === 0 && (
                <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-8 text-center">
                  <p className="font-medium text-foreground">{t.analyze.noMatchTitle}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.analyze.noMatchBody}</p>
                </div>
              )}

              {message.results && message.results.length > 0 && (
                <div className="space-y-4">
                  <h2 className="records-kicker text-primary">{t.analyze.resultsTitle}</h2>
                  {message.results.map((match) => (
                    <OffenceCard key={match.id} offence={match}>
                      {match.documents.length > 0 && (
                        <div className="space-y-2">
                          <p className="records-kicker">{t.common.documents}</p>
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
                      disabled={
                        (saveCase.isPending && saveCase.variables?.description === message.question) ||
                        savedMessageId === message.id
                      }
                      onClick={() =>
                        saveCase.mutate(
                          {
                            description: message.question,
                            offenceIds: message.results!.map((match) => match.id),
                          },
                          { onSuccess: () => setSavedMessageId(message.id) },
                        )
                      }
                    >
                      {savedMessageId === message.id ? "Saved" : "Save this case"}
                    </Button>
                    {saveCase.isError && saveCase.variables?.description === message.question && (
                      <p className="text-sm text-destructive">Could not save the case. Sign in and try again.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ),
        )}

        {isLoading && <p className="text-sm text-muted-foreground">{t.analyze.analyzing}</p>}
        <div ref={threadEnd} />
      </section>

      <form
        className="sticky bottom-4 mt-8 space-y-3 rounded-2xl border border-input bg-card p-3 shadow-md"
        onSubmit={handleSubmit}
      >
        {isEmpty && (
          <div className="flex flex-wrap gap-2 px-1">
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
        )}
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          placeholder={t.analyze.placeholder}
          className="w-full resize-none bg-transparent px-2 py-1 text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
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
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background py-1 pl-3 pr-1 text-xs text-foreground">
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
          <Button type="submit" disabled={!canSubmit}>
            <IconSend className="size-4" />
            {isLoading ? t.analyze.analyzing : t.analyze.submit}
          </Button>
        </div>
      </form>
    </div>
  );
}
