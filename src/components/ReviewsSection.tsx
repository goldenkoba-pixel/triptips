import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router";
import { Star, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

interface Review {
  id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  profiles?: { display_name: string | null; avatar_url: string | null } | null;
}

export function ReviewsSection({
  tipId,
  countrySlug,
  citySlug,
}: {
  tipId: string;
  countrySlug: string;
  citySlug?: string;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("reviews")
      .select("id, user_id, rating, comment, created_at, profiles(display_name, avatar_url)")
      .eq("tip_id", tipId)
      .order("created_at", { ascending: false });
    setReviews((data as Review[] | null) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, [tipId]);

  const myReview = reviews.find((r) => r.user_id === user?.id);
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  useEffect(() => {
    if (myReview) {
      setRating(myReview.rating);
      setComment(myReview.comment ?? "");
    }
  }, [myReview?.id]);

  const submit = async () => {
    if (!user) return;
    setSubmitting(true);
    setError(null);
    const { error: err } = await supabase.from("reviews").upsert(
      {
        user_id: user.id,
        tip_id: tipId,
        country_slug: countrySlug,
        city_slug: citySlug ?? null,
        rating,
        comment: comment.trim() || null,
      },
      { onConflict: "user_id,tip_id" },
    );
    setSubmitting(false);
    if (err) {
      setError(t("reviews.error"));
      return;
    }
    void load();
  };

  const remove = async () => {
    if (!myReview) return;
    await supabase.from("reviews").delete().eq("id", myReview.id);
    setComment("");
    setRating(5);
    void load();
  };

  return (
    <section className="space-y-3 rounded-3xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-foreground">{t("reviews.title")}</h3>
        {avg && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-foreground">
            <Star className="h-3.5 w-3.5" style={{ color: "var(--color-gold)", fill: "var(--color-gold)" }} />
            {t("reviews.average", { rating: avg, count: reviews.length })}
          </span>
        )}
      </div>

      {!user ? (
        <Link
          to="/auth"
          className="block rounded-2xl bg-secondary px-4 py-3 text-center text-xs font-bold text-secondary-foreground"
        >
          {t("auth.needLogin")} →
        </Link>
      ) : (
        <div className="space-y-2 rounded-2xl bg-secondary p-3">
          <div className="text-xs font-bold text-foreground">{t("reviews.yourRating")}</div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                aria-label={`${n}/5`}
                className="transition-transform active:scale-90"
              >
                <Star
                  className="h-7 w-7"
                  style={{
                    color: n <= rating ? "var(--color-gold)" : "var(--color-muted-foreground)",
                    fill: n <= rating ? "var(--color-gold)" : "transparent",
                  }}
                />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value.slice(0, 500))}
            placeholder={t("reviews.yourComment")}
            rows={2}
            className="w-full rounded-xl border border-border bg-card p-2 text-xs text-foreground"
          />
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={submit}
              disabled={submitting}
              className="flex-1 rounded-full bg-foreground px-4 py-2 text-xs font-bold text-background disabled:opacity-50"
            >
              {submitting ? t("common.loading") : myReview ? t("reviews.edit") : t("reviews.submit")}
            </button>
            {myReview && (
              <button onClick={remove} aria-label={t("reviews.delete")} className="rounded-full bg-card p-2">
                <Trash2 className="h-4 w-4 text-destructive" />
              </button>
            )}
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
      )}

      <div className="space-y-2">
        {loading ? (
          <p className="text-xs text-muted-foreground">{t("common.loading")}</p>
        ) : reviews.length === 0 ? (
          <p className="text-xs text-muted-foreground">{t("reviews.noneYet")}</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="rounded-2xl bg-secondary p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {r.profiles?.avatar_url ? (
                    <img src={r.profiles.avatar_url} alt="" className="h-6 w-6 rounded-full" />
                  ) : (
                    <div className="grid h-6 w-6 place-items-center rounded-full bg-muted text-[10px] font-bold">
                      {(r.profiles?.display_name ?? "?")[0]}
                    </div>
                  )}
                  <span className="text-xs font-bold text-foreground">
                    {r.profiles?.display_name ?? t("auth.anonymousProfile")}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3"
                      style={{ color: "var(--color-gold)", fill: "var(--color-gold)" }}
                    />
                  ))}
                </div>
              </div>
              {r.comment && <p className="mt-1.5 text-xs text-foreground">{r.comment}</p>}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
