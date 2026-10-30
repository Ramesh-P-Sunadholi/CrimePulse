import { AgentSidebar } from "@agent-native/toolkit/app/chat/AgentSidebar";
import { HeaderActionsProvider } from "@agent-native/toolkit/app-shell";
import { NavLink } from "react-router";

import { APP_TITLE } from "@/lib/app-config";
import { TAB_ID } from "@/lib/tab-id";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { to: "/", label: "Analyze incident" },
  { to: "/library", label: "Offence library" },
  { to: "/filing", label: "Case filing" },
];

export function Layout({ children }: LayoutProps) {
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
          <header className="border-b border-border bg-card">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6">
              <span className="font-semibold tracking-tight text-primary">
                {APP_TITLE}
              </span>
              <nav className="flex items-center gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </header>
          <main className="agent-native-app-main min-w-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </main>
          <footer className="border-t border-border px-6 py-3 text-center text-xs text-muted-foreground">
            Preliminary legal information only. It is not a substitute for advice
            from a qualified lawyer.
          </footer>
        </div>
      </AgentSidebar>
    </HeaderActionsProvider>
  );
}
