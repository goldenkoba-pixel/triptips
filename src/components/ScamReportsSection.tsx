import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ThumbsUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

interface ScamReport {
  id: string;
  title: string;
  description: string;
  severity: "low" | "med" | "high";
  upvotes_count: number;
  status: string;
  user_id: string;
  created_at: string;
  profiles?: { display_name: string | null } | null;
}

export function ScamReportsSection({
  countrySlug,
  citySlug,
}: {
  countrySlug: string;
  citySlug?: string;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [reports, setReports] = useState<ScamReport[]>([]);
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [severity, setSeverity] = useState<"low" | "med" | "high">("med");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const load = async () => {
    let q = supabase
      .from("scam_reports")
      .select("id, title, description, severity, upvotes_count, status, user_id, created_at, profiles(display_name)")
      .eq("country_slug", countrySlug)
      .eq("status", "approved")
      .order("upvotes_count", { ascending: false })
      .limit(20);
    if (citySlug) q = q.eq("city_slug", citySlug);
    const { data } = await q;
    setReports((data as ScamReport[] | null) ?? []);

    if (user) {
      const { data: ups } = await supabase
        .from("scam_upvotes")
        .select("scam_id")
        .eq("user_id", user.id);
      setUpvoted(new Set((ups ?? []).map((u) => u.scam_id)));
    }
  };

  useEffect(() => {
    void load();
  }, [countrySlug, citySlug, user?.id]);

  const toggleUpvote = async (scamId: string) => {
    if (!user) return;
    if (upvoted.has(scamId)) {
      await supabase.from("scam_upvotes").delete().eq("user_id", user.id).eq("scam_id", scamId);
    } else {
      await supabase.from("scam_upvotes").insert({ user_id: user.id, scam_id: scamId });
    }
    void load();
  };

  const submit = async () => {
    if (!user) return;
    if (title.trim().length < 3 || desc.trim().length < 10) return;
    setSubmitting(true);
    const { error } = await supabase.from("scam_reports").insert({
      user_id: user.id,
      country_slug: countrySlug,
      city_slug: citySlug ?? null,
      title: title.trim(),
      description: desc.trim(),
      severity,
    });
    setSubmitting(false);
    if (!error) {
      setSubmitted(true);
      setTitle("");
      setDesc("");
      setShowForm(false);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const sevColor = (s: string) =>
    s === "high" ? "var(--color-coral)" : s === "med" ? "var(--color-gold)" : "var(--color-muted-foreground)";

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-extrabold text-foreground">{t("scams.communityTitle")}</h2>
      </div>

      {submitted && (
        <p className="rounded-2xl bg-secondary px-4 py-2 text-xs font-bold text-foreground">
          ✓ {t("scams.submitted")}
        </p>
      )}

      {reports.length === 0 ? (
        <p className="text-xs text-muted-foreground">{t("scams.noneYet")}</p>
      ) : (
        <ul className="space-y-2">
          {reports.map((r) => (
            <li key={r.id} className="rounded-2xl border border-border bg-card p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0" style={{ color: sevColor(r.severity) }} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-foreground">{r.title}</div>
                  <p className="mt-1 text-xs text-foreground">{r.description}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">
                      {t("scams.reportedBy", { name: r.profiles?.display_name ?? "?" })}
                    </span>
                    <button
                      onClick={() => toggleUpvote(r.id)}
                      disabled={!user}
                      className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-foreground disabled:opacity-50"
                      style={
                        upvoted.has(r.id)
                          ? { background: "color-mix(in oklab, var(--color-coral) 18%, transparent)", color: "var(--color-coral)" }
                          : undefined
                      }
                    >
                      <ThumbsUp className="h-3 w-3" />
                      {r.upvotes_count}
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!user ? (
        <Link
          to="/auth"
          className="block rounded-2xl bg-secondary px-4 py-3 text-center text-xs font-bold text-secondary-foreground"
        >
          {t("auth.needLogin")} → {t("scams.reportButton")}
        </Link>
      ) : !showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full rounded-2xl bg-foreground px-4 py-3 text-xs font-bold text-background"
        >
          + {t("scams.reportButton")}
        </button>
      ) : (
        <div className="space-y-2 rounded-2xl border border-border bg-card p-3">
          <div className="text-xs font-bold text-foreground">{t("scams.reportTitle")}</div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 120))}
            placeholder={t("scams.fieldTitle")}
            className="w-full rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground"
          />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value.slice(0, 1000))}
            placeholder={t("scams.fieldDescription")}
            rows={3}
            className="w-full rounded-xl border border-border bg-card px-3 py-2 text-xs text-foreground"
          />
          <div className="flex gap-2">
            {(["low", "med", "high"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSeverity(s)}
                className="flex-1 rounded-full px-2 py-1.5 text-[11px] font-bold transition-all"
                style={{
                  background:
                    severity === s
                      ? `color-mix(in oklab, ${sevColor(s)} 22%, transparent)`
                      : "var(--color-secondary)",
                  color: severity === s ? sevColor(s) : "var(--color-foreground)",
                }}
              >
                {t(`scams.severity${s.charAt(0).toUpperCase() + s.slice(1)}` as const)}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 rounded-full bg-secondary px-3 py-2 text-xs font-bold text-secondary-foreground"
            >
              {t("common.cancel")}
            </button>
            <button
              onClick={submit}
              disabled={submitting || title.trim().length < 3 || desc.trim().length < 10}
              className="flex-1 rounded-full bg-foreground px-3 py-2 text-xs font-bold text-background disabled:opacity-50"
            >
              {submitting ? t("common.loading") : t("scams.submitReport")}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
