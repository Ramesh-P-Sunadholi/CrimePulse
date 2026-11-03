import { signOut } from "@agent-native/core/client/sign-out";
import { AgentSidebar } from "@agent-native/toolkit/app/chat/AgentSidebar";
import { HeaderActionsProvider } from "@agent-native/toolkit/app-shell";
import { IconLogout, IconScale } from "@tabler/icons-react";
import { NavLink } from "react-router";

import { I18nProvider, LOCALES, useI18n, type LocaleCode } from "@/lib/i18n";
import { APP_TITLE } from "@/lib/app-config";
import { usePageStrings } from "@/lib/page-i18n";
import { TAB_ID } from "@/lib/tab-id";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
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
      className="h-8 rounded-md border border-input bg-card px-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {LOCALES.map((option) => (
        <option key={option.code} value={option.code}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function LayoutShell({ children }: LayoutProps) {
  const { t } = useI18n();
  const page = usePageStrings();
  const navItems = [
    { to: "/", label: t.nav.analyze },
    { to: "/guided", label: page.nav.guided },
    { to: "/library", label: t.nav.library },
    { to: "/filing", label: t.nav.filing },
    { to: "/profile", label: page.nav.profile },
    { to: "/cases", label: "Saved cases" },
    { to: "/lawyer", label: "Lawyer login" },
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
        <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground">
          <header className="border-b border-border bg-card/95 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
                  <IconScale className="size-4" />
                </span>
                <span className="font-semibold tracking-tight text-foreground">
                  {APP_TITLE}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <nav className="flex items-center gap-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[1.1rem] after:h-0.5 after:rounded-full after:transition-colors",
                          isActive
                            ? "text-primary after:bg-primary"
                            : "text-muted-foreground after:bg-transparent hover:text-foreground",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <LanguageSelect />
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <IconLogout className="size-4" />
                  Log out
                </button>
              </div>
            </div>
          </header>
          <main className="records-paper agent-native-app-main min-w-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </main>
          <footer className="border-t border-border px-6 py-3 text-center text-xs text-muted-foreground">
            {t.disclaimer}
          </footer>
        </div>
      </AgentSidebar>
    </HeaderActionsProvider>
  );
}
