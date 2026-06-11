import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CITIES } from "@/lib/thai-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ThaiTips — Bons plans Thaïlande" },
      { name: "description", content: "Trouve les meilleurs bons plans en Thaïlande : food, transport, massage, activités. Simple, fun, local." },
      { property: "og:title", content: "ThaiTips — Bons plans Thaïlande" },
      { property: "og:description", content: "L'appli ludique pour voyager malin en Thaïlande." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-8 pt-12 text-white"
        style={{
          background:
            "linear-gradient(135deg, var(--color-coral) 0%, var(--color-sunset) 55%, var(--color-gold) 100%)",
        }}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" aria-hidden />
        <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" aria-hidden />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Sawasdee krap !
          </span>
          <h1 className="mt-3 text-3xl font-black leading-tight">
            ThaiTips
            <span className="block text-base font-medium opacity-90">
              Tes bons plans en Thaïlande 🇹🇭
            </span>
          </h1>
          <p className="mt-2 max-w-xs text-sm opacity-90">
            Choisis ta ville, filtre par envie, et découvre les meilleurs spots testés par les locaux.
          </p>
        </div>
      </header>

      <section className="px-5 pt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-xl font-bold">Choisis ta ville</h2>
          <Link to="/explore" className="text-xs font-semibold" style={{ color: "var(--color-coral)" }}>
            Tout voir
          </Link>
        </div>
        <div className="space-y-3">
          {CITIES.map((city) => (
            <Link
              key={city.slug}
              to="/city/$slug"
              params={{ slug: city.slug }}
              className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-4 shadow-sm transition-transform active:scale-[0.98]"
            >
              <div
                className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${city.gradient} text-3xl shadow-inner`}
              >
                {city.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-base font-bold">{city.name}</h3>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                    style={{
                      background: "color-mix(in oklab, var(--color-teal) 18%, transparent)",
                      color: "var(--color-teal)",
                    }}
                  >
                    {city.tagline}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-muted-foreground">{city.vibe}</p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      <section className="px-5 pt-8">
        <h2 className="mb-3 text-xl font-bold">Raccourcis</h2>
        <div className="grid grid-cols-2 gap-3">
          <ShortcutCard to="/apps" emoji="📲" title="Apps utiles" desc="Grab, 12Go, Line…" tint="teal" />
          <ShortcutCard to="/challenges" emoji="🏆" title="Défis" desc="Gagne des badges" tint="gold" />
          <ShortcutCard to="/safety" emoji="🛡️" title="Anti-arnaques" desc="Évite les pièges" tint="coral" />
          <ShortcutCard to="/trip" emoji="❤️" title="Mon voyage" desc="Tes favoris" tint="jungle" />
        </div>
      </section>
    </AppShell>
  );
}

function ShortcutCard({
  to, emoji, title, desc, tint,
}: { to: string; emoji: string; title: string; desc: string; tint: "teal" | "gold" | "coral" | "jungle" }) {
  return (
    <Link
      to={to}
      className="rounded-3xl border border-border bg-card p-4 shadow-sm transition-transform active:scale-[0.97]"
    >
      <div
        className="mb-2 grid h-11 w-11 place-items-center rounded-2xl text-2xl"
        style={{ background: `color-mix(in oklab, var(--color-${tint}) 18%, transparent)` }}
      >
        {emoji}
      </div>
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="text-[11px] text-muted-foreground">{desc}</p>
    </Link>
  );
}
