import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";
import { Chip, Scroller } from "./explore";
import { CATEGORIES, CITIES, TIPS, type Category } from "@/lib/thai-data";

export const Route = createFileRoute("/city/$slug")({
  head: ({ params }) => {
    const city = CITIES.find((c) => c.slug === params.slug);
    return {
      meta: [
        { title: city ? `${city.name} — ThaiTips` : "Ville — ThaiTips" },
        { name: "description", content: city?.vibe ?? "Bons plans Thaïlande." },
      ],
    };
  },
  loader: ({ params }) => {
    const city = CITIES.find((c) => c.slug === params.slug);
    if (!city) throw notFound();
    return { city };
  },
  notFoundComponent: () => (
    <AppShell>
      <div className="p-10 text-center">
        <p className="text-sm text-muted-foreground">Ville inconnue.</p>
        <Link to="/" className="mt-4 inline-block font-semibold" style={{ color: "var(--color-coral)" }}>
          Retour
        </Link>
      </div>
    </AppShell>
  ),
  errorComponent: () => (
    <AppShell>
      <div className="p-10 text-center text-sm text-muted-foreground">Erreur de chargement.</div>
    </AppShell>
  ),
  component: CityPage,
});

function CityPage() {
  const { city } = Route.useLoaderData();
  const [cat, setCat] = useState<Category | "all">("all");
  const tips = TIPS.filter((t) => t.city === city.slug && (cat === "all" || t.category === cat));

  return (
    <AppShell>
      <header
        className={`relative overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br ${city.gradient} px-5 pb-8 pt-10 text-white`}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour
        </Link>
        <div className="mt-4 flex items-end gap-3">
          <span className="text-5xl">{city.emoji}</span>
          <div>
            <h1 className="text-3xl font-black leading-none">{city.name}</h1>
            <p className="mt-1 text-sm opacity-90">{city.vibe}</p>
          </div>
        </div>
      </header>

      <div className="px-5 pt-5">
        <Scroller>
          <Chip label="✨ Tous" active={cat === "all"} onClick={() => setCat("all")} />
          {CATEGORIES.map((c) => (
            <Chip key={c.id} label={`${c.emoji} ${c.label}`} active={cat === c.id} onClick={() => setCat(c.id)} />
          ))}
        </Scroller>
      </div>

      <section className="space-y-4 px-5 pt-5">
        {tips.map((t) => (
          <TipCard key={t.id} tip={t} />
        ))}
        {tips.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Pas encore de plans dans cette catégorie 🌴
          </div>
        )}
      </section>
    </AppShell>
  );
}
