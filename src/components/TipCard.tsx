import { Bookmark, MapPin } from "lucide-react";
import type { Tip } from "@/lib/thai-data";
import { CATEGORIES } from "@/lib/thai-data";
import { useSavedTips } from "@/lib/storage";

export function TipCard({ tip }: { tip: Tip }) {
  const [saved, setSaved] = useSavedTips();
  const isSaved = saved.includes(tip.id);
  const cat = CATEGORIES.find((c) => c.id === tip.category);

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <div
        className="relative flex h-32 items-center justify-center text-6xl"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--color-coral) 18%, var(--color-background)), color-mix(in oklab, var(--color-gold) 22%, var(--color-background)))",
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
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-base font-bold leading-tight text-foreground">{tip.title}</h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {tip.area}
          </span>
          <span className="rounded-full bg-secondary px-2 py-0.5 font-semibold text-secondary-foreground">
            {tip.price}
          </span>
        </div>
        <p
          className="rounded-2xl p-3 text-xs leading-relaxed text-foreground"
          style={{ background: "color-mix(in oklab, var(--color-gold) 18%, transparent)" }}
        >
          <span className="font-bold">Astuce locale · </span>
          {tip.localTip}
        </p>
      </div>
    </article>
  );
}
