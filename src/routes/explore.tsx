import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";
import { CATEGORIES, CITIES, COUNTRIES, PROFILES, TIPS, type Category } from "@/lib/thai-data";
import { useProfile, useSelectedCity, useSelectedCountry } from "@/lib/storage";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explorer — TripTips" },
      { name: "description", content: "Explore les bons plans par pays, ville et catégorie." },
    ],
  }),
  component: Explore,
});

function Explore() {
  const [country, setCountry] = useSelectedCountry();
  const [savedCity] = useSelectedCity();
  const [profile] = useProfile();
  const [city, setCity] = useState<string | "all">(savedCity ?? "all");
  const [cat, setCat] = useState<Category | "all">("all");

  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const countryCities = CITIES.filter((c) => c.country === country);
  const profileObj = PROFILES.find((p) => p.id === profile);

  const filtered = TIPS.filter((t) => {
    if (t.country !== country) return false;
    if (city !== "all" && t.city !== city) return false;
    if (cat !== "all" && t.category !== cat) return false;
    return true;
  }).sort((a, b) => {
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
          {currentCountry.flag} {currentCountry.name}
          {profileObj && ` · profil ${profileObj.emoji} ${profileObj.label.toLowerCase()}`}
        </p>
      </header>

      <div className="space-y-3 px-5">
        <Scroller>
          {COUNTRIES.map((c) => (
            <Chip
              key={c.slug}
              label={`${c.flag} ${c.name}`}
              active={country === c.slug}
              onClick={() => {
                setCountry(c.slug);
                setCity("all");
              }}
            />
          ))}
        </Scroller>
        <Scroller>
          <Chip label="✨ Toutes villes" active={city === "all"} onClick={() => setCity("all")} />
          {countryCities.map((c) => (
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
            Pas encore de plan pour ces filtres. Élargis ta recherche ou change de pays 🌍
          </div>
        )}
      </section>
    </AppShell>
  );
}

export function Scroller({ children }: { children: ReactNode }) {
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
