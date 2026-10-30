import { IconFileText } from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function meta() {
  return [{ title: `Case filing · ${APP_TITLE}` }];
}

export default function FilingRoute() {
  const { t, localizeOffence } = useI18n();
  const { data: offences = [] } = useActionQuery("list-offences");
  const { data: documents = [], isLoading } = useActionQuery("list-filing-documents");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedSource = offences.find((offence) => offence.id === selectedId) ?? offences[0];
  const selected = selectedSource ? localizeOffence(selectedSource) : undefined;
  const selectedDocuments = useMemo(
    () => documents.filter((doc) => doc.offenceId === selectedSource?.id),
    [documents, selectedSource?.id],
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {t.filing.title}
        </h1>
        <p className="text-muted-foreground">{t.filing.intro}</p>
      </header>

      {isLoading && <p className="text-sm text-muted-foreground">{t.filing.loading}</p>}

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <nav className="flex flex-col gap-1">
          {offences.map((offence) => (
            <button
              key={offence.id}
              type="button"
              onClick={() => setSelectedId(offence.id)}
              className={cn(
                "rounded-md px-3 py-2 text-left text-sm font-medium transition-colors",
                selectedSource?.id === offence.id
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              )}
            >
              {localizeOffence(offence).title}
            </button>
          ))}
        </nav>

        {selected && (
          <Card className="shadow-sm">
            <CardHeader className="space-y-1 pb-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {selected.act} · {selected.section}
              </p>
              <CardTitle className="text-lg font-semibold tracking-tight">
                {selected.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedDocuments.map((doc) => (
                <div key={doc.id} className="flex gap-3 rounded-md border border-border p-3">
                  <IconFileText className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">{doc.purpose}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.common.filingRoute}: {doc.filingRoute}
                    </p>
                  </div>
                </div>
              ))}
              {selectedDocuments.length === 0 && (
                <p className="text-sm text-muted-foreground">{t.filing.noDocuments}</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
