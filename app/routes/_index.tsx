import { IconScale, IconSearch } from "@tabler/icons-react";
import { useState } from "react";

import { OffenceCard } from "@/components/offence-card";
import { Button } from "@/components/ui/button";
import { useActionMutation } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Describe an incident and find the applicable law" }];
}

const EXAMPLES = [
  "Someone took my phone from my bag in the bus.",
  "A person received money online and never delivered the goods.",
  "My neighbour keeps sending threatening messages to kill me.",
];

export default function AnalyzeRoute() {
  const [description, setDescription] = useState("");
  const analyze = useActionMutation("analyze-incident");
  const results = analyze.data;
  const tooShort = description.trim().length < 10;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <IconScale className="size-4" />
          Legal guidance in plain language
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          What happened?
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Describe the incident in your own words. We will identify the Act and Section that may apply, the punishment, and the documents you need to file a case.
        </p>
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!tooShort) analyze.mutate({ description: description.trim() });
          }}
        >
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={5}
            placeholder="For example: Someone broke into my shop at night and took cash from the counter."
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map((example) => (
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
            <Button type="submit" disabled={tooShort || analyze.isPending}>
              <IconSearch className="size-4" />
              {analyze.isPending ? "Analyzing…" : "Find applicable law"}
            </Button>
          </div>
        </form>
      </section>

      {analyze.isError && (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          We could not analyze this incident. Please try again.
        </p>
      )}

      {results && results.length === 0 && (
        <div className="rounded-lg border border-dashed border-border px-6 py-10 text-center">
          <p className="font-medium text-foreground">No matching offence found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try describing the actions in more detail, or browse the Offence library.
          </p>
        </div>
      )}

      {results && results.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Likely applicable offences
          </h2>
          {results.map((match) => (
            <OffenceCard key={match.id} offence={match}>
              {match.documents.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Documents for filing
                  </p>
                  <ul className="space-y-2">
                    {match.documents.map((doc) => (
                      <li key={doc.id} className="rounded-md border border-border px-3 py-2 text-sm">
                        <p className="font-medium text-foreground">{doc.name}</p>
                        <p className="text-muted-foreground">{doc.purpose} · {doc.filingRoute}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </OffenceCard>
          ))}
        </section>
      )}
    </div>
  );
}
