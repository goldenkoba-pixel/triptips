import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/use-auth";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"google" | "apple" | null>(null);

  useEffect(() => {
    if (user) void navigate({ to: "/" });
  }, [user, navigate]);

  const signIn = async (provider: "google" | "apple") => {
    setBusy(provider);
    setError(null);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setError(result.error.message || t("common.error"));
      setBusy(null);
      return;
    }
    if (result.redirected) return;
    void navigate({ to: "/" });
  };

  return (
    <AppShell>
      <div className="px-5 py-12">
        <div className="mx-auto max-w-sm space-y-6 text-center">
          <div className="text-5xl">🌴</div>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">{t("auth.signInTitle")}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{t("auth.signInSubtitle")}</p>
          </div>

          <div className="space-y-3 pt-4">
            <button
              onClick={() => signIn("google")}
              disabled={busy !== null}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-bold text-foreground shadow-sm transition-transform active:scale-[0.98] disabled:opacity-50"
            >
              <span className="text-lg">🔵</span>
              {busy === "google" ? t("common.loading") : t("auth.withGoogle")}
            </button>
            <button
              onClick={() => signIn("apple")}
              disabled={busy !== null}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground px-4 py-3 text-sm font-bold text-background shadow-sm transition-transform active:scale-[0.98] disabled:opacity-50"
            >
              <span className="text-lg"></span>
              {busy === "apple" ? t("common.loading") : t("auth.withApple")}
            </button>
          </div>

          {error && (
            <p className="rounded-2xl bg-destructive/10 px-4 py-3 text-xs text-destructive">{error}</p>
          )}
        </div>
      </div>
    </AppShell>
  );
}
