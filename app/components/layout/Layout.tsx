import { signOut } from "@agent-native/core/client/sign-out";
import { AgentSidebar } from "@agent-native/toolkit/app/chat/AgentSidebar";
import { HeaderActionsProvider } from "@agent-native/toolkit/app-shell";
import {
  IconBooks,
  IconFileText,
  IconFolder,
  IconGavel,
  IconListCheck,
  IconLogout,
  IconScale,
  IconSearch,
  IconUserCircle,
  type Icon,
} from "@tabler/icons-react";
import { NavLink } from "react-router";

import { I18nProvider, LOCALES, useI18n, type LocaleCode } from "@/lib/i18n";
import { APP_TITLE } from "@/lib/app-config";
import { usePageStrings } from "@/lib/page-i18n";
import { TAB_ID } from "@/lib/tab-id";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  to: string;
  label: string;
  icon: Icon;
}

export function Layout({ children }: LayoutProps) {
  return (
    <I18nProvider>
      <LayoutShell>{children}</LayoutShell>
    </I18nProvider>
  );
}

function LanguageSelect() {
  const { locale, setLocale, t } = useI18n();
  return (
    <select
      aria-label={t.language}
      value={locale}
      onChange={(event) => setLocale(event.target.value as LocaleCode)}
      className="h-9 w-full rounded-md border border-[hsl(var(--sidebar-border))] bg-[hsl(var(--sidebar-accent))] px-2 text-sm text-[hsl(var(--sidebar-foreground))] outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {LOCALES.map((option) => (
        <option key={option.code} value={option.code}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
    isActive
      ? "bg-primary text-primary-foreground shadow-sm"
      : "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--sidebar-accent-foreground))]",
  );
}

function LayoutShell({ children }: LayoutProps) {
  const { t } = useI18n();
  const page = usePageStrings();
  const navItems: NavItem[] = [
    { to: "/", label: t.nav.analyze, icon: IconSearch },
    { to: "/guided", label: page.nav.guided, icon: IconListCheck },
    { to: "/library", label: t.nav.library, icon: IconBooks },
    { to: "/filing", label: t.nav.filing, icon: IconFileText },
    { to: "/cases", label: "Saved cases", icon: IconFolder },
    { to: "/profile", label: page.nav.profile, icon: IconUserCircle },
    { to: "/lawyer", label: "Lawyer login", icon: IconGavel },
  ];

  return (
    <HeaderActionsProvider>
      <AgentSidebar
        position="right"
        storageKey="crimepulse-agent"
        browserTabId={TAB_ID}
        emptyStateText="Describe an incident and I will find the applicable law."
        suggestions={[
          "What is the punishment for cheating?",
          "Which documents do I need to file an FIR?",
          "Is criminal intimidation bailable?",
        ]}
      >
        <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
          <aside className="hidden w-64 shrink-0 flex-col border-r border-[hsl(var(--sidebar-border))] bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))] md:flex">
            <div className="flex items-center gap-3 px-5 py-6">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <IconScale className="size-5" />
              </span>
              <span className="text-base font-semibold tracking-tight text-[hsl(var(--sidebar-accent-foreground))]">{APP_TITLE}</span>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-[hsl(var(--sidebar-foreground))] opacity-60">
                Menu
              </p>
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === "/"} className={navLinkClass}>
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[hsl(var(--sidebar-border))] p-4">
              <LanguageSelect />
              <button
                type="button"
                onClick={() => void signOut()}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-[hsl(var(--sidebar-border))] px-3 py-2 text-sm font-medium text-[hsl(var(--sidebar-foreground))] transition-colors hover:bg-[hsl(var(--sidebar-accent))]"
              >
                <IconLogout className="size-4" />
                Log out
              </button>
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 md:hidden">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <IconScale className="size-4" />
                  </span>
                  <span className="font-semibold tracking-tight">{APP_TITLE}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32">
                    <LanguageSelect />
                  </div>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    aria-label="Log out"
                    className="flex size-9 items-center justify-center rounded-md border border-input text-foreground"
                  >
                    <IconLogout className="size-4" />
                  </button>
                </div>
              </div>
              <nav className="-mx-1 flex gap-1 overflow-x-auto pb-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium",
                        isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                      )
                    }
                  >
                    <item.icon className="size-3.5" />
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </header>

            <main className="records-paper agent-native-app-main min-w-0 flex-1 overflow-y-auto overscroll-contain">
              {children}
            </main>

            <footer className="border-t border-border bg-card/60 px-6 py-3 text-center text-xs text-muted-foreground">
              {t.disclaimer}
            </footer>
          </div>
        </div>
      </AgentSidebar>
    </HeaderActionsProvider>
  );
}
