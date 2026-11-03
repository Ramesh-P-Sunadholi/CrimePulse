import { IconScale } from "@tabler/icons-react";
import { Link } from "react-router";

import { ProfilePhotoCard } from "@/components/profile-photo-card";
import { useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Lawyer dashboard for saved cases" }];
}

export default function LawyerRoute() {
  const cases = useActionQuery("list-cases");
  const role = cases.data?.role;
  const isLawyer = role === "lawyer" || role === "admin";
  const items = cases.data?.cases ?? [];
  const clients = new Set(items.map((item) => item.ownerEmail)).size;
  const recent = items.slice(0, 10);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <div className="records-kicker flex items-center gap-2 text-primary">
          <IconScale className="size-4" />
          Lawyer login
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">Lawyer dashboard</h1>
      </section>

      {cases.isError && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
          <p className="font-medium text-foreground">Sign in with a lawyer account to continue.</p>
          <Link to="/sign-in" className="mt-3 inline-block text-sm text-primary underline">
            Go to sign in
          </Link>
        </div>
      )}

      {cases.data && !isLawyer && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
          <p className="font-medium text-foreground">This page is only for lawyer accounts.</p>
          <p className="mt-1 text-sm text-muted-foreground">Regular users can use the home page and their saved cases.</p>
        </div>
      )}

      {cases.data && isLawyer && (
        <>
          <ProfilePhotoCard />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
              <p className="text-xs text-muted-foreground">Saved cases</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">{items.length}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
              <p className="text-xs text-muted-foreground">Clients with cases</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">{clients}</p>
            </div>
          </div>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="records-kicker text-primary">Recent cases</h2>
              <Link to="/cases" className="text-sm text-primary underline">
                View all cases
              </Link>
            </div>
            {recent.length === 0 && <p className="text-sm text-muted-foreground">No saved cases yet.</p>}
            {recent.map((item) => (
              <article key={item.id} className="space-y-2 rounded-lg border border-border bg-card p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                  <span className="font-medium text-foreground">{item.ownerEmail}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">{item.description}</p>
              </article>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
