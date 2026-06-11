import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";
import { CATEGORIES, CITIES, PROFILES, TIPS, type Category } from "@/lib/thai-data";
import { useProfile, useSelectedCity } from "@/lib/storage";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explorer — ThaiTips" },
      { name: "description", content: "Explore tous les bons plans Thaïlande par catégorie et par ville." },
    ],
  }),
  component: Explore,
});

function Explore() {
  const [savedCity] = useSelectedCity();
  const [profile] = useProfile();
  const [city, setCity] = useState<string | "all">(savedCity ?? "all");
  const [cat, setCat] = useState<Category | "all">("all");

  const profileObj = PROFILES.find((p) => p.id === profile);

  const filtered = TIPS.filter((t) => {
    if (city !== "all" && t.city !== city) return false;
    if (cat !== "all" && t.category !== cat) return false;
    return true;
  }).sort((a, b) => {
    // priorité au profil
    if (profileObj) {
      const aMatch = profileObj.cats.includes(a.category) ? 1 : 0;
      const bMatch = profileObj.cats.includes(b.category) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
    }
    return b.rating - a.rating;
  });

  return (
    <AppShell>
      <header className="px-5 pb-4 pt-10">
        <h1 className="text-2xl font-black">Explorer</h1>
        <p className="text-sm text-muted-foreground">
          {profileObj
            ? `Triés pour profil ${profileObj.emoji} ${profileObj.label.toLowerCase()}.`
            : "Filtre par ville et envie du moment."}
        </p>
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
