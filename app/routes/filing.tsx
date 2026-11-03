import { IconFileText } from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useActionMutation, useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function meta() {
  return [{ title: `Case filing · ${APP_TITLE}` }];
}

const EMPTY_FORM = {
  complainantName: "",
  phone: "",
  address: "",
  incidentDate: "",
  policeStation: "",
  description: "",
};

export default function FilingRoute() {
  const { t, localizeOffence } = useI18n();
  const { data: offences = [] } = useActionQuery("list-offences");
  const { data: documents = [], isLoading } = useActionQuery("list-filing-documents");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const submissions = useActionQuery("list-case-filings");
  const submitFiling = useActionMutation("submit-case-filing");

  const selectedSource = offences.find((offence) => offence.id === selectedId) ?? offences[0];
  const selected = selectedSource ? localizeOffence(selectedSource) : undefined;
  const isCivil = selectedSource?.category === "civil";
  const selectedDocuments = useMemo(
    () => documents.filter((doc) => doc.offenceId === selectedSource?.id),
    [documents, selectedSource?.id],
  );

  function updateField(field: keyof typeof EMPTY_FORM, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSource) return;
    submitFiling.mutate(
      { offenceId: selectedSource.id, ...form },
      { onSuccess: () => setForm(EMPTY_FORM) },
    );
  }

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground";

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {t.filing.title}
        </h1>
        <p className="text-muted-foreground">{t.filing.intro}</p>
        <a
          href="#register-complaint"
          className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Register a complaint
        </a>
      </header>

      {isLoading && <p className="text-sm text-muted-foreground">{t.filing.loading}</p>}

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <nav className="flex flex-col gap-5">
          {(
            [
              { category: "criminal", label: "Criminal" },
              { category: "civil", label: "Civil" },
            ] as const
          ).map((group) => (
            <div key={group.category} className="flex flex-col gap-1">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {group.label}
              </p>
              {offences
                .filter((offence) => offence.category === group.category)
                .map((offence) => (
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
            </div>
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

      <section id="register-complaint" className="scroll-mt-24 space-y-4 rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Register a complaint</h2>
          <p className="text-sm text-muted-foreground">
            {isCivil
              ? "Civil matters are not filed with the police. Use the court, tribunal or authority listed in the documents above."
              : selected
                ? `Complaint for: ${selected.title}. Select a different offence above to change it. Your complaint is saved to your account and can be reviewed by a lawyer.`
                : "Select an offence above first."}
          </p>
        </div>
        {!isCivil && (
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-sm font-medium text-foreground">
            Complainant name
            <input required className={inputClass} value={form.complainantName} onChange={(e) => updateField("complainantName", e.target.value)} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">
            Phone number
            <input required className={inputClass} value={form.phone} onChange={(e) => updateField("phone", e.target.value)} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground sm:col-span-2">
            Address
            <input required className={inputClass} value={form.address} onChange={(e) => updateField("address", e.target.value)} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">
            Date of incident
            <input required className={inputClass} value={form.incidentDate} onChange={(e) => updateField("incidentDate", e.target.value)} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">
            Police station
            <input required className={inputClass} value={form.policeStation} onChange={(e) => updateField("policeStation", e.target.value)} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground sm:col-span-2">
            What happened
            <textarea required rows={4} className={inputClass} value={form.description} onChange={(e) => updateField("description", e.target.value)} />
          </label>
          <div className="sm:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={!selected || submitFiling.isPending}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
            >
              {submitFiling.isPending ? "Submitting..." : "Submit filing"}
            </button>
            {submitFiling.isSuccess && <p className="text-sm text-primary">Your filing has been submitted.</p>}
            {submitFiling.isError && <p className="text-sm text-destructive">Could not submit. Sign in and check the fields.</p>}
          </div>
        </form>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">Your registered complaints</h2>
        {submissions.isError && <p className="text-sm text-muted-foreground">Sign in to see your submitted filings.</p>}
        {submissions.data && submissions.data.length === 0 && (
          <p className="text-sm text-muted-foreground">No filings submitted yet.</p>
        )}
        {submissions.data?.map((filing) => {
          const offence = offences.find((item) => item.id === filing.offenceId);
          return (
            <div key={filing.id} className="rounded-lg border border-border bg-card p-4 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-medium text-foreground">{offence ? localizeOffence(offence).title : filing.offenceId}</p>
                <p className="text-xs text-muted-foreground">{new Date(filing.createdAt).toLocaleString()}</p>
              </div>
              <p className="mt-1 text-muted-foreground">
                {filing.complainantName} · {filing.phone} · {filing.policeStation} · {filing.incidentDate}
              </p>
              <p className="mt-2 text-foreground">{filing.description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
