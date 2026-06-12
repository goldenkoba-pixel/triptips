import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Wallet, Wifi, CreditCard, Bus } from "lucide-react";
import { useState } from "react";
import type { ComponentType } from "react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";

import { Chip, Scroller } from "./explore";
import { CATEGORIES, CITIES, TIPS, type Category, type City } from "@/lib/thai-data";

export const Route = createFileRoute("/city/$slug")({
  head: ({ params }) => {
    const city = CITIES.find((c) => c.slug === params.slug);
    const title = city ? `${city.name} — Bons plans & conseils | TripTips` : "Ville — TripTips";
    const desc = city?.vibe ?? "Bons plans voyage et conseils locaux.";
    const url = `https://triptips.lovable.app/city/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: url }],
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
  const { city } = Route.useLoaderData() as { city: City };
  const [cat, setCat] = useState<Category | "all">("all");
  const tips = TIPS.filter((t) => t.city === city.slug && (cat === "all" || t.category === cat));

  return (
    <AppShell>
      <header
        className={`relative overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br ${city.gradient} px-5 pb-8 pt-10 text-white`}
      >
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/15 blur-3xl" aria-hidden />
        <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-white/10 blur-3xl" aria-hidden />
        <Link
          to="/"
          className="relative inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour
        </Link>
        <div className="relative mt-4 flex items-end gap-3">
          <span className="text-5xl drop-shadow-sm">{city.emoji}</span>
          <div>
            <h1 className="text-3xl font-black leading-none">{city.name}</h1>
            <p className="mt-1 text-sm opacity-90">{city.vibe}</p>
          </div>
        </div>
      </header>

      <section className="px-5 pt-5">
        <h2 className="mb-2.5 text-lg font-bold">Budget moyen / jour</h2>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Backpacker", value: city.budgetPerDay.backpacker, emoji: "🎒" },
            { label: "Confort", value: city.budgetPerDay.mid, emoji: "✨" },
            { label: "Premium", value: city.budgetPerDay.comfort, emoji: "🛎️" },
          ].map((b) => (
            <div key={b.label} className="rounded-2xl border border-border bg-card p-3 text-center shadow-sm">
              <div className="text-xl">{b.emoji}</div>
              <p className="mt-1 text-sm font-black">{b.value}</p>
              <p className="text-[10px] font-semibold text-muted-foreground">{b.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-lg font-bold">Quartiers recommandés</h2>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {city.neighborhoods.map((n) => (
            <div
              key={n.name}
              className="shrink-0 rounded-3xl border border-border bg-card p-4 shadow-sm"
              style={{ width: 200 }}
            >
              <div
                className="mb-2 grid h-10 w-10 place-items-center rounded-2xl text-xl"
                style={{ background: "color-mix(in oklab, var(--color-lagoon) 16%, transparent)" }}
              >
                {n.emoji}
              </div>
              <p className="text-sm font-bold">{n.name}</p>
              <p className="text-xs text-muted-foreground">{n.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-lg font-bold">Conseils utiles</h2>
        <div className="space-y-2.5">
          <PracticalRow icon={Bus} title="Transport" text={city.practical.transport} tint="palm" />
          <PracticalRow icon={CreditCard} title="Paiement" text={city.practical.payment} tint="gold" />
          <PracticalRow icon={Wifi} title="Internet" text={city.practical.internet} tint="lagoon" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <Wallet className="h-3.5 w-3.5" /> Apps à installer :
          </span>
          {city.practical.apps.map((a) => (
            <span
              key={a}
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              style={{
                background: "color-mix(in oklab, var(--color-coral) 14%, transparent)",
                color: "var(--color-coral)",
              }}
            >
              {a}
            </span>
          ))}
        </div>
      </section>

      <section className="px-5 pt-7">
        <h2 className="mb-3 text-lg font-bold">Bons plans du moment</h2>
        <Scroller>
          <Chip label="✨ Tous" active={cat === "all"} onClick={() => setCat("all")} />
          {CATEGORIES.map((c) => (
            <Chip key={c.id} label={`${c.emoji} ${c.label}`} active={cat === c.id} onClick={() => setCat(c.id)} />
          ))}
        </Scroller>
      </section>

      <section className="space-y-4 px-5 pt-4">
        {tips.map((t) => (
          <TipCard key={t.id} tip={t} countrySlug={city.country} citySlug={city.slug} />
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

function PracticalRow({
  icon: Icon, title, text, tint,
}: { icon: ComponentType<{ className?: string }>; title: string; text: string; tint: "palm" | "gold" | "lagoon" }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
      <div
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
        style={{ background: `color-mix(in oklab, var(--color-${tint}) 18%, transparent)` }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs leading-snug text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
