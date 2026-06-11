import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, Home, Shield, Heart, Scale } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UserMenu } from "./UserMenu";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t } = useTranslation();

  const tabs = [
    { to: "/", label: t("nav.home"), icon: Home },
    { to: "/explore", label: t("nav.explore"), icon: Compass },
    { to: "/laws", label: t("nav.laws"), icon: Scale },
    { to: "/safety", label: t("nav.safety"), icon: Shield },
    { to: "/trip", label: t("nav.trip"), icon: Heart },
  ] as const;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
      <div className="sticky top-0 z-40 flex items-center justify-between gap-2 bg-background/80 px-4 pb-2 pt-3 backdrop-blur-lg">
        <Link to="/" className="text-base font-extrabold tracking-tight" style={{ color: "var(--color-coral)" }}>
          ThaiTips 🌴
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <UserMenu />
        </div>
      </div>
      <main className="flex-1 pb-24">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md border-t border-border bg-card/95 backdrop-blur-lg">
        <ul className="grid grid-cols-5 px-2 pb-2 pt-2">
          {tabs.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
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
