import { useState } from "react";
import {
  IconArrowRight,
  IconBooks,
  IconChevronDown,
  IconFileText,
  IconFolder,
  IconMail,
  IconScale,
  IconSearch,
  IconUserCircle,
} from "@tabler/icons-react";
import { Link } from "react-router";

import { useActionMutation, useActionQuery } from "@agent-native/core/client/hooks";
import { useSession } from "@agent-native/core/client/use-session";
import { ProfilePhotoCard } from "@/components/profile-photo-card";
import { APP_TITLE } from "@/lib/app-config";
import { LOCALES, useI18n, type LocaleCode } from "@/lib/i18n";
import { usePageStrings } from "@/lib/page-i18n";
import { cn } from "@/lib/utils";

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Your CrimePulse account and preferences" }];
}

const QUICK_ACTIONS = [
  { to: "/", label: "Analyze an incident", hint: "Find the applicable law", icon: IconSearch },
  { to: "/filing", label: "Filing guide", hint: "Documents and steps", icon: IconFileText },
  { to: "/library", label: "Law library", hint: "Browse offences", icon: IconBooks },
  { to: "/cases?view=mine", label: "My saved cases", hint: "Review your records", icon: IconFolder },
];

const sectionTitle = "text-sm font-semibold uppercase tracking-wider text-muted-foreground";
const panel = "rounded-xl border border-border bg-card p-6 shadow-sm";

export default function ProfileRoute() {
  const { locale, setLocale } = useI18n();
  const page = usePageStrings();
  const { session, isLoading } = useSession();
  const cases = useActionQuery("list-cases");
  const role = cases.data?.role;
  const isAdmin = role === "admin";
  const users = useActionQuery("list-users", undefined, { enabled: isAdmin });
  const lawyers = useActionQuery("list-lawyers", undefined, { enabled: isAdmin });
  const addLawyer = useActionMutation("add-lawyer");
  const removeLawyer = useActionMutation("remove-lawyer");
  const [lawyerEmail, setLawyerEmail] = useState("");
  const [showContact, setShowContact] = useState(false);
  const contactLawyers = useActionQuery("list-contact-lawyers", undefined, { enabled: showContact });
  const { profile: p } = page;

  const displayName = session?.name || session?.email?.split("@")[0] || "";
  const initial = (displayName || "?").charAt(0).toUpperCase();
  const caseCount = cases.data?.cases.length ?? 0;
  const roleLabel = role ? role.charAt(0).toUpperCase() + role.slice(1) : "";

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-10">
      <section className="flex flex-col gap-6 rounded-2xl bg-primary p-8 text-primary-foreground shadow-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-2xl font-semibold">
            {isLoading ? <IconUserCircle className="size-8" /> : initial}
          </span>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">{p.eyebrow}</p>
            <h1 className="text-3xl font-semibold tracking-tight">
              {displayName ? `Welcome, ${displayName}` : p.title}
            </h1>
            <p className="text-sm opacity-90">{session?.email ?? p.notSignedIn}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="rounded-lg bg-primary-foreground/10 px-4 py-3 text-center">
            <p className="text-2xl font-semibold">{caseCount}</p>
            <p className="text-xs opacity-80">Saved cases</p>
          </div>
          {roleLabel && (
            <div className="rounded-lg bg-primary-foreground/10 px-4 py-3 text-center">
              <p className="text-2xl font-semibold">{roleLabel}</p>
              <p className="text-xs opacity-80">Access level</p>
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className={sectionTitle}>{p.quickLinksTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <action.icon className="size-5" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">{action.label}</p>
                <p className="text-xs text-muted-foreground">{action.hint}</p>
              </div>
              <IconArrowRight className="mt-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className={cn(panel, "space-y-4")}>
        <button
          type="button"
          onClick={() => setShowContact((open) => !open)}
          aria-expanded={showContact}
          className="flex w-full items-center justify-between gap-4 text-left"
        >
          <span className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <IconMail className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">Contact a lawyer</span>
              <span className="block text-xs text-muted-foreground">Email a lawyer about your case</span>
            </span>
          </span>
          <IconChevronDown className={cn("size-5 text-muted-foreground transition-transform", showContact && "rotate-180")} />
        </button>

        {showContact && (
          <div className="space-y-3 border-t border-border pt-4">
            {contactLawyers.isLoading ? (
              <p className="text-sm text-muted-foreground">Loading lawyers...</p>
            ) : contactLawyers.data?.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {contactLawyers.data.map((lawyerContact) => (
                  <li key={lawyerContact}>
                    <a
                      href={`mailto:${lawyerContact}`}
                      className="flex items-center gap-3 rounded-lg border border-border p-4 text-sm transition-colors hover:border-primary hover:bg-accent"
                    >
                      <IconScale className="size-5 shrink-0 text-primary" />
                      <span className="truncate font-medium text-foreground">{lawyerContact}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No lawyers are available to contact yet.</p>
            )}
          </div>
        )}
      </section>

      <ProfilePhotoCard />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className={cn(panel, "space-y-4 lg:col-span-2")}>
          <h2 className={sectionTitle}>{p.accountTitle}</h2>
          {isLoading ? null : session ? (
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">{p.name}</dt>
                <dd className="mt-1 font-medium text-foreground">{session.name || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{p.email}</dt>
                <dd className="mt-1 font-medium text-foreground">{session.email}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{p.notSignedIn}</p>
          )}
        </section>

        <section className={cn(panel, "space-y-4")}>
          <h2 className={sectionTitle}>{p.preferencesTitle}</h2>
          <label className="block space-y-1.5 text-sm">
            <span className="font-medium text-foreground">{p.languageLabel}</span>
            <select
              value={locale}
              onChange={(event) => setLocale(event.target.value as LocaleCode)}
              className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-primary"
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
      </div>

      {isAdmin && (
        <section className="space-y-4">
          <h2 className={sectionTitle}>Administration</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className={cn(panel, "space-y-4")}>
              <div className="flex items-center gap-2">
                <IconScale className="size-5 text-primary" />
                <h3 className="font-semibold text-foreground">Lawyers</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                A lawyer signs in with email and password on the sign-in page. They must create an account with the same email first.
              </p>
              <form
                className="flex flex-col gap-2 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  addLawyer.mutate({ email: lawyerEmail }, { onSuccess: () => setLawyerEmail("") });
                }}
              >
                <input
                  type="email"
                  required
                  value={lawyerEmail}
                  onChange={(event) => setLawyerEmail(event.target.value)}
                  placeholder="lawyer@example.com"
                  className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
                />
                <button
                  type="submit"
                  disabled={addLawyer.isPending}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
                >
                  {addLawyer.isPending ? "Adding..." : "Add lawyer"}
                </button>
              </form>
              {addLawyer.isError && <p className="text-sm text-destructive">Could not add lawyer. Check the email and try again.</p>}
              {lawyers.isError && <p className="text-sm text-destructive">Could not load lawyers.</p>}
              {lawyers.data && lawyers.data.length === 0 && <p className="text-sm text-muted-foreground">No lawyers added yet.</p>}
              {lawyers.data && lawyers.data.length > 0 && (
                <ul className="divide-y divide-border">
                  {lawyers.data.map((lawyer) => (
                    <li key={lawyer.email} className="flex items-center justify-between py-2 text-sm">
                      <span className="text-foreground">{lawyer.email}</span>
                      <button
                        type="button"
                        onClick={() => removeLawyer.mutate({ email: lawyer.email })}
                        disabled={removeLawyer.isPending}
                        className="text-sm text-destructive hover:underline disabled:opacity-60"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={cn(panel, "space-y-4")}>
              <h3 className="font-semibold text-foreground">Users</h3>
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
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
