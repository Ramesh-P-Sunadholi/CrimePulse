import { IconArrowLeft, IconArrowRight, IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router";

import { OffenceCard } from "@/components/offence-card";
import { Button } from "@/components/ui/button";
import { useActionMutation } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";
import { useI18n } from "@/lib/i18n";
import { usePageStrings } from "@/lib/page-i18n";
import { cn } from "@/lib/utils";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Answer a few questions to find the applicable law" }];
}

const KINDS = [
  { id: "theft", phrase: "Someone stole my belongings." },
  { id: "fraud", phrase: "A person took money from me online and did not deliver what was promised." },
  { id: "threat", phrase: "Someone is threatening to hurt me through messages." },
  { id: "assault", phrase: "Someone physically attacked and injured me." },
] as const;

type KindId = (typeof KINDS)[number]["id"];

export default function GuidedRoute() {
  const { t } = useI18n();
  const page = usePageStrings();
  const { guided: g } = page;
  const analyze = useActionMutation("analyze-incident");
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<KindId | null>(null);
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [details, setDetails] = useState("");
  const selected = KINDS.find((item) => item.id === kind);
  const totalSteps = 3;
  const results = analyze.data;

  function buildDescription() {
    return [
      selected?.phrase,
      date && `Date of incident: ${date}.`,
      place.trim() && `Place: ${place.trim()}.`,
      details.trim(),
    ]
      .filter(Boolean)
      .join(" ");
  }

  function handleNext() {
    if (step === 0) setDetails((current) => current || buildDescription());
    setStep((current) => current + 1);
  }

  function handleSubmit() {
    analyze.mutate({ description: buildDescription() });
  }

  const canContinue = step === 0 ? kind !== null : true;

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <p className="records-kicker text-primary">{g.eyebrow}</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">
          {g.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{g.intro}</p>
      </section>

      <div className="space-y-6 rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2" aria-label={g.stepLabel(step + 1, totalSteps)}>
          {Array.from({ length: totalSteps }, (_, index) => (
            <span
              key={index}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                index <= step ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>
        <p className="records-kicker">{g.stepLabel(step + 1, totalSteps)}</p>

        {step === 0 && (
          <fieldset className="space-y-3">
            <legend className="mb-3 text-lg font-semibold tracking-tight text-foreground">{g.kindTitle}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {KINDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={kind === item.id}
                  onClick={() => setKind(item.id)}
                  className={cn(
                    "rounded-lg border px-4 py-4 text-left text-sm font-medium transition-colors",
                    kind === item.id
                      ? "border-primary bg-accent text-accent-foreground shadow-sm"
                      : "border-border bg-background/60 text-foreground hover:border-primary",
                  )}
                >
                  {g.kinds[item.id]}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">{g.whenTitle}</h2>
            <label className="block space-y-1.5 text-sm">
              <span className="font-medium text-foreground">{g.date}</span>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block space-y-1.5 text-sm">
              <span className="font-medium text-foreground">{g.place}</span>
              <input
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                placeholder={g.placePlaceholder}
                className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">{g.detailsTitle}</h2>
            <p className="text-sm text-muted-foreground">{g.detailsHint}</p>
            <textarea
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              rows={6}
              placeholder={g.detailsPlaceholder}
              className="w-full resize-y rounded-lg border border-input bg-background/60 px-4 py-3 text-sm leading-relaxed outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep((current) => current - 1)}
            disabled={step === 0}
          >
            <IconArrowLeft className="size-4" />
            {g.back}
          </Button>
          {step < totalSteps - 1 ? (
            <Button type="button" onClick={handleNext} disabled={!canContinue}>
              {g.next}
              <IconArrowRight className="size-4" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={details.trim().length < 10 || analyze.isPending}
            >
              <IconSearch className="size-4" />
              {analyze.isPending ? g.analyzing : g.analyze}
            </Button>
          )}
        </div>
      </div>

      {analyze.isError && (
        <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {t.analyze.error}
        </p>
      )}

      {results && results.length === 0 && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center text-sm text-muted-foreground">
          {g.noMatch}
        </div>
      )}

      {results && results.length > 0 && (
        <section className="space-y-4">
          <h2 className="records-kicker text-primary">{g.resultsTitle}</h2>
          {results.map((match) => (
            <OffenceCard key={match.id} offence={match} />
          ))}
          <Link to="/filing" className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
            {g.viewFiling}
          </Link>
        </section>
      )}
    </div>
  );
}
