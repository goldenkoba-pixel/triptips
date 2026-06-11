import { Link } from "@tanstack/react-router";
import { Bookmark, MapPin, MessageCircle, Star } from "lucide-react";
import { useState } from "react";
import type { Tip } from "@/lib/thai-data";
import { CATEGORIES, TAG_STYLES } from "@/lib/thai-data";
import { useSavedTips } from "@/lib/storage";
import { ReviewsSection } from "./ReviewsSection";

export function TipCard({
  tip,
  countrySlug,
  citySlug,
}: {
  tip: Tip;
  countrySlug?: string;
  citySlug?: string;
}) {
  const [saved, setSaved] = useSavedTips();
  const isSaved = saved.includes(tip.id);
  const cat = CATEGORIES.find((c) => c.id === tip.category);
  const [showReviews, setShowReviews] = useState(false);

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_2px_18px_-12px_rgba(0,0,0,0.15)] transition-transform active:scale-[0.99]">
      <div
        className="relative flex h-32 items-center justify-center text-6xl"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--color-lagoon) 18%, var(--color-card)), color-mix(in oklab, var(--color-gold) 22%, var(--color-card)))",
        }}
      >
        <span aria-hidden>{tip.emoji}</span>
        <button
          aria-label={isSaved ? "Retirer des favoris" : "Sauvegarder"}
          onClick={() =>
            setSaved((prev) =>
              prev.includes(tip.id) ? prev.filter((x) => x !== tip.id) : [...prev, tip.id],
            )
          }
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-card/95 shadow-md transition-transform active:scale-90"
        >
          <Bookmark
            className="h-5 w-5"
            strokeWidth={2.4}
            style={{
              color: isSaved ? "var(--color-coral)" : "var(--color-muted-foreground)",
              fill: isSaved ? "var(--color-coral)" : "transparent",
            }}
          />
        </button>
        {cat && (
          <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm">
            {cat.emoji} {cat.label}
          </span>
        )}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-card/95 px-2 py-1 text-[11px] font-bold text-foreground shadow-sm">
          <Star className="h-3 w-3" style={{ color: "var(--color-gold)", fill: "var(--color-gold)" }} />
          {tip.rating.toFixed(1)}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-base font-bold leading-tight text-foreground">{tip.title}</h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0" /> {tip.area}
          </span>
          <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 font-semibold text-secondary-foreground">
            {tip.price}
          </span>
        </div>
        {tip.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {tip.tags.map((t) => {
              const s = TAG_STYLES[t];
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    background: `color-mix(in oklab, ${s.color} 18%, transparent)`,
                    color: s.color,
                  }}
                >
                  <span>{s.emoji}</span>{s.label}
                </span>
              );
            })}
          </div>
        )}
        <p
          className="rounded-2xl p-3 text-xs leading-relaxed text-foreground"
          style={{ background: "color-mix(in oklab, var(--color-gold) 16%, transparent)" }}
        >
          <span className="font-bold">Astuce locale · </span>
          {tip.localTip}
        </p>
        {countrySlug && (
          <button
            onClick={() => setShowReviews((v) => !v)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold text-secondary-foreground"
          >
            <MessageCircle className="h-3 w-3" />
            {showReviews ? "—" : "💬"} Avis / Reviews
          </button>
        )}
        {showReviews && countrySlug && (
          <div className="pt-2">
            <ReviewsSection tipId={tip.id} countrySlug={countrySlug} citySlug={citySlug} />
          </div>
        )}
      </div>
    </article>
  );
}

export function TipCardLink({ tip }: { tip: Tip }) {
  return (
    <Link to="." className="block">
      <TipCard tip={tip} />
    </Link>
  );
}
