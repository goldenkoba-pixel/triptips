import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, Home, Trophy, Shield, Heart } from "lucide-react";
import type { ReactNode } from "react";

const TABS = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/challenges", label: "Défis", icon: Trophy },
  { to: "/safety", label: "Anti-arnaques", icon: Shield },
  { to: "/trip", label: "Mon voyage", icon: Heart },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
      <main className="flex-1 pb-24">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md border-t border-border bg-card/95 backdrop-blur-lg">
        <ul className="grid grid-cols-5 px-2 pb-2 pt-2">
          {TABS.map(({ to, label, icon: Icon }) => {
            const active =
              to === "/" ? pathname === "/" : pathname.startsWith(to);
            return (
              <li key={to}>
                <Link
                  to={to}
                  className="flex flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-semibold transition-colors"
                  style={{
                    color: active ? "var(--color-coral)" : "var(--color-muted-foreground)",
                  }}
                >
                  <div
                    className="grid h-9 w-9 place-items-center rounded-2xl transition-all"
                    style={{
                      background: active ? "color-mix(in oklab, var(--color-coral) 14%, transparent)" : "transparent",
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                  </div>
                  <span className="leading-none">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
