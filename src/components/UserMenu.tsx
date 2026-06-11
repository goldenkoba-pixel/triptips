import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Shield, User as UserIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export function UserMenu() {
  const { t } = useTranslation();
  const { user, isAdmin, displayName, avatarUrl, loading } = useAuth();
  const [open, setOpen] = useState(false);

  if (loading) {
    return <div className="h-9 w-9 animate-pulse rounded-full bg-muted" />;
  }

  if (!user) {
    return (
      <Link
        to="/auth"
        className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-bold shadow-sm transition-transform active:scale-95"
        style={{ color: "var(--color-foreground)" }}
      >
        <LogIn className="h-3.5 w-3.5" />
        {t("auth.signIn")}
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-card shadow-sm transition-transform active:scale-95"
        aria-label={t("auth.myAccount")}
      >
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <UserIcon className="h-4 w-4" style={{ color: "var(--color-foreground)" }} />
        )}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 z-50 w-56 rounded-2xl border border-border bg-card p-2 shadow-lg">
            <div className="border-b border-border px-3 py-2 text-xs">
              <div className="font-bold text-foreground">{displayName ?? t("auth.anonymousProfile")}</div>
              <div className="truncate text-muted-foreground">{user.email}</div>
            </div>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
              >
                <Shield className="h-4 w-4" />
                {t("auth.admin")}
              </Link>
            )}
            <button
              onClick={async () => {
                setOpen(false);
                await supabase.auth.signOut();
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" />
              {t("auth.signOut")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
