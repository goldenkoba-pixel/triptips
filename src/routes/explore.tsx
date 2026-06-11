import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";
import { CATEGORIES, CITIES, TIPS, type Category } from "@/lib/thai-data";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore — ThaiTips" },
      { name: "description", content: "Explore tous les bons plans Thaïlande par catégorie et par ville." },
    ],
  }),
  component: Explore,
});

function Explore() {
  const [city, setCity] = useState<string | "all">("all");
  const [cat, setCat] = useState<Category | "all">("all");

  const filtered = TIPS.filter(
    (t) => (city === "all" || t.city === city) && (cat === "all" || t.category === cat),
  );

  return (
    <AppShell>
      <header className="px-5 pb-4 pt-10">
        <h1 className="text-2xl font-black">Explore</h1>
        <p className="text-sm text-muted-foreground">Filtre par ville et envie du moment.</p>
      </header>

      <div className="space-y-3 px-5">
        <Scroller>
          <Chip label="🇹🇭 Toutes" active={city === "all"} onClick={() => setCity("all")} />
          {CITIES.map((c) => (
            <Chip key={c.slug} label={`${c.emoji} ${c.name}`} active={city === c.slug} onClick={() => setCity(c.slug)} />
          ))}
        </Scroller>
        <Scroller>
          <Chip label="✨ Tous" active={cat === "all"} onClick={() => setCat("all")} />
          {CATEGORIES.map((c) => (
            <Chip key={c.id} label={`${c.emoji} ${c.label}`} active={cat === c.id} onClick={() => setCat(c.id)} />
          ))}
        </Scroller>
      </div>

      <section className="space-y-4 px-5 pt-6">
        <p className="text-xs font-semibold text-muted-foreground">
          {filtered.length} bon{filtered.length > 1 ? "s" : ""} plan{filtered.length > 1 ? "s" : ""}
        </p>
        {filtered.map((t) => (
          <TipCard key={t.id} tip={t} />
        ))}
        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Pas encore de plan pour ces filtres 🌴
          </div>
        )}
      </section>
    </AppShell>
  );
}

export function Scroller({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex gap-2 pb-1">{children}</div>
    </div>
  );
}

export function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all"
      style={{
        borderColor: active ? "var(--color-coral)" : "var(--color-border)",
        background: active ? "var(--color-coral)" : "var(--color-card)",
        color: active ? "var(--color-coral-foreground)" : "var(--color-foreground)",
      }}
    >
      {label}
    </button>
  );
}
