import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertTriangle, Check, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { moderateScamReport } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  // Don't SSR admin content — avoids leaking pending reports in initial HTML
  // before the client-side auth check redirects non-admins.
  ssr: false,
  component: AdminPage,
});

interface PendingReport {
  id: string;
  title: string;
  description: string;
  severity: string;
  country_slug: string;
  city_slug: string | null;
  status: string;
  created_at: string;
  profiles?: { display_name: string | null } | null;
}

function AdminPage() {
  const { t } = useTranslation();
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState<PendingReport[]>([]);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) void navigate({ to: "/auth" });
    if (!loading && user && !isAdmin) void navigate({ to: "/" });
  }, [loading, user, isAdmin, navigate]);

  const load = async () => {
    const { data } = await supabase
      .from("scam_reports")
      .select("id, title, description, severity, country_slug, city_slug, status, created_at, profiles(display_name)")
      .eq("status", "pending")
      .order("created_at", { ascending: false });
    setReports((data as PendingReport[] | null) ?? []);
  };

  useEffect(() => {
    if (isAdmin) void load();
  }, [isAdmin]);

  const moderate = async (id: string, status: "approved" | "rejected") => {
    setBusy(id);
    try {
      await moderateScamReport({ data: { id, status } });
    } finally {
      setBusy(null);
      void load();
    }
  };

  if (loading || !isAdmin) {
    return (
      <AppShell>
        <div className="p-6 text-sm text-muted-foreground">{t("common.loading")}</div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-4 px-5 py-6">
        <h1 className="text-2xl font-extrabold text-foreground">{t("admin.title")}</h1>
        <h2 className="text-sm font-bold text-foreground">{t("admin.pendingReports")}</h2>
        {reports.length === 0 ? (
          <p className="text-xs text-muted-foreground">{t("admin.noPending")}</p>
        ) : (
          <ul className="space-y-3">
            {reports.map((r) => (
              <li key={r.id} className="rounded-2xl border border-border bg-card p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-foreground">{r.title}</div>
                    <p className="mt-1 text-xs text-foreground">{r.description}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {r.country_slug}
                      {r.city_slug ? ` / ${r.city_slug}` : ""} ·{" "}
                      {t("scams.reportedBy", { name: r.profiles?.display_name ?? "?" })}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => moderate(r.id, "approved")}
                    disabled={busy === r.id}
                    className="flex flex-1 items-center justify-center gap-1 rounded-full bg-foreground px-3 py-2 text-xs font-bold text-background disabled:opacity-50"
                  >
                    <Check className="h-3.5 w-3.5" /> {t("admin.approve")}
                  </button>
                  <button
                    onClick={() => moderate(r.id, "rejected")}
                    disabled={busy === r.id}
                    className="flex flex-1 items-center justify-center gap-1 rounded-full bg-secondary px-3 py-2 text-xs font-bold text-secondary-foreground disabled:opacity-50"
                  >
                    <X className="h-3.5 w-3.5" /> {t("admin.reject")}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  );
}
