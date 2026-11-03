import { IconScale } from "@tabler/icons-react";
import { useSearchParams } from "react-router";

import { useSession } from "@agent-native/core/client/use-session";
import { useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Saved incident cases" }];
}

export default function CasesRoute() {
  const [searchParams] = useSearchParams();
  const { session } = useSession();
  const cases = useActionQuery("list-cases");
  const offences = useActionQuery("list-offences");
  const canViewAll = cases.data?.role === "admin" || cases.data?.role === "lawyer";
  const users = useActionQuery("list-users", undefined, { enabled: canViewAll });
  const owners = new Map((users.data ?? []).map((user) => [user.email, user]));
  const titles = new Map((offences.data ?? []).map((offence) => [offence.id, offence.title]));
  const mineOnly = searchParams.get("view") === "mine";
  const showAll = canViewAll && !mineOnly;
  const visibleCases = (cases.data?.cases ?? []).filter(
    (item) => !mineOnly || item.ownerEmail === session?.email,
  );

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <div className="records-kicker flex items-center gap-2 text-primary">
          <IconScale className="size-4" />
          Saved cases
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">
          {showAll ? "All users' cases" : "Your cases"}
        </h1>
      </section>

      {cases.isError && <p className="text-sm text-destructive">Sign in to view saved cases.</p>}

      {cases.data && visibleCases.length === 0 && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-12 text-center">
          <p className="font-medium text-foreground">No saved cases yet.</p>
          <p className="mt-1 text-sm text-muted-foreground">Analyse an incident and save it to see it here.</p>
        </div>
      )}

      {visibleCases.map((item) => (
        <article key={item.id} className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>{new Date(item.createdAt).toLocaleString()}</span>
            {showAll && <span className="font-medium text-foreground">{item.ownerEmail}</span>}
          </div>
          {showAll && (
            <div className="grid gap-1 rounded-md border border-border bg-background px-3 py-2 text-xs text-muted-foreground sm:grid-cols-2">
              <span>
                Name: <span className="text-foreground">{owners.get(item.ownerEmail)?.name || "—"}</span>
              </span>
              <span>
                Email: <span className="text-foreground">{item.ownerEmail}</span>
              </span>
              <span>
                Joined:{" "}
                <span className="text-foreground">
                  {owners.get(item.ownerEmail) ? new Date(owners.get(item.ownerEmail)!.createdAt).toLocaleDateString() : "—"}
                </span>
              </span>
              <span>
                Last active:{" "}
                <span className="text-foreground">
                  {owners.get(item.ownerEmail)?.lastSeen ? new Date(owners.get(item.ownerEmail)!.lastSeen!).toLocaleString() : "—"}
                </span>
              </span>
              <span>
                Total cases: <span className="text-foreground">{owners.get(item.ownerEmail)?.caseCount ?? "—"}</span>
              </span>
            </div>
          )}
          <p className="text-sm leading-relaxed text-foreground">{item.description}</p>
          <ul className="list-disc pl-5 text-sm text-muted-foreground">
            {item.offenceIds
              .split(",")
              .filter(Boolean)
              .map((id) => (
                <li key={id}>{titles.get(id) ?? id}</li>
              ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
