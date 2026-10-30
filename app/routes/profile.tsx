import { IconArrowRight, IconUserCircle } from "@tabler/icons-react";
import { Link } from "react-router";

import { useActionQuery } from "@agent-native/core/client/hooks";
import { useSession } from "@agent-native/core/client/use-session";
import { APP_TITLE } from "@/lib/app-config";
import { LOCALES, useI18n, type LocaleCode } from "@/lib/i18n";
import { usePageStrings } from "@/lib/page-i18n";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Your CrimePulse account and preferences" }];
}

export default function ProfileRoute() {
  const { locale, setLocale } = useI18n();
  const page = usePageStrings();
  const { session, isLoading } = useSession();
  const cases = useActionQuery("list-cases");
  const isAdmin = cases.data?.isAdmin === true;
  const users = useActionQuery("list-users", undefined, { enabled: isAdmin });
  const { profile: p } = page;

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <p className="records-kicker text-primary">{p.eyebrow}</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">{p.title}</h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{p.intro}</p>
      </section>

      <section className="space-y-3 rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 className="records-kicker text-primary">{p.accountTitle}</h2>
        {isLoading ? null : session ? (
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <IconUserCircle className="size-7" />
            </span>
            <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
              <dt className="text-muted-foreground">{p.name}</dt>
              <dd className="font-medium text-foreground">{session.name || "—"}</dd>
              <dt className="text-muted-foreground">{p.email}</dt>
              <dd className="font-medium text-foreground">{session.email}</dd>
            </dl>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{p.notSignedIn}</p>
        )}
      </section>

      <section className="space-y-3 rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 className="records-kicker text-primary">{p.preferencesTitle}</h2>
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-foreground">{p.languageLabel}</span>
          <select
            value={locale}
            onChange={(event) => setLocale(event.target.value as LocaleCode)}
            className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-primary sm:w-72"
          >
            {LOCALES.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="block text-xs text-muted-foreground">{p.languageHint}</span>
        </label>
      </section>

      {isAdmin && (
        <section className="space-y-3 rounded-lg border border-border bg-card p-6 shadow-sm">
          <h2 className="records-kicker text-primary">Users</h2>
          {users.isError && <p className="text-sm text-destructive">Could not load users.</p>}
          {users.data && users.data.length === 0 && <p className="text-sm text-muted-foreground">No users yet.</p>}
          {users.data && users.data.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Name</th>
                    <th className="py-2 pr-4 font-medium">Email</th>
                    <th className="py-2 pr-4 font-medium">Joined</th>
                    <th className="py-2 pr-4 font-medium">Last active</th>
                    <th className="py-2 font-medium">Cases</th>
                  </tr>
                </thead>
                <tbody>
                  {users.data.map((user) => (
                    <tr key={user.email} className="border-t border-border">
                      <td className="py-2 pr-4 text-foreground">{user.name || "—"}</td>
                      <td className="py-2 pr-4 text-foreground">{user.email}</td>
                      <td className="py-2 pr-4 text-muted-foreground">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="py-2 pr-4 text-muted-foreground">
                        {user.lastSeen ? new Date(user.lastSeen).toLocaleString() : "—"}
                      </td>
                      <td className="py-2 text-foreground">{user.caseCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="records-kicker text-primary">Saved cases</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            to="/cases?view=all"
            className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
          >
            Admin: all users' cases
            <IconArrowRight className="size-4 text-muted-foreground" />
          </Link>
          <Link
            to="/cases?view=mine"
            className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
          >
            User: my cases
            <IconArrowRight className="size-4 text-muted-foreground" />
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="records-kicker text-primary">{p.quickLinksTitle}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { to: "/filing", label: p.openFiling },
            { to: "/library", label: p.openLibrary },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              {link.label}
              <IconArrowRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
