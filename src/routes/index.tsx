import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Sparkles, ChevronRight, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CITIES, COUNTRIES, PROFILES, type Profile } from "@/lib/thai-data";
import { useProfile, useSelectedCity, useSelectedCountry } from "@/lib/storage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TripTips — Bons plans voyage" },
      { name: "description", content: "L'app voyage fun et utile : Thaïlande, Algérie, Maroc, Turquie… Bons plans, anti-arnaques et conseils locaux." },
      { property: "og:title", content: "TripTips — Bons plans voyage" },
      { property: "og:description", content: "Voyage malin partout dans le monde. Bons plans, anti-arnaques, apps utiles." },
    ],
  }),
  component: Home,
});

function Home() {
  const [country, setCountry] = useSelectedCountry();
  const [city, setCity] = useSelectedCity();
  const [profile, setProfile] = useProfile();
  const navigate = useNavigate();

  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const countryCities = CITIES.filter((c) => c.country === country);

  const goExplore = () => {
    if (city && countryCities.find((c) => c.slug === city)) {
      navigate({ to: "/city/$slug", params: { slug: city } });
    } else {
      navigate({ to: "/explore" });
    }
  };

  const handleCountry = (slug: string) => {
    setCountry(slug);
    setCity(null);
  };

  return (
    <AppShell>
      <header
        className={`relative overflow-hidden rounded-b-[2.5rem] px-5 pb-8 pt-12 text-white bg-gradient-to-br ${currentCountry.gradient}`}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" aria-hidden />
        <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" aria-hidden />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Hello voyageur !
          </span>
          <h1 className="mt-3 text-3xl font-black leading-tight">
            TripTips
            <span className="block text-base font-medium opacity-90">
              {currentCountry.flag} {currentCountry.tagline}
            </span>
          </h1>
          <p className="mt-2 max-w-xs text-sm opacity-90">
            Choisis ton pays, ta ville, ton style — et découvre les vrais bons plans.
          </p>
        </div>
      </header>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-lg font-bold">1. Ton pays</h2>
        <div className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {COUNTRIES.map((c) => {
            const active = country === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => handleCountry(c.slug)}
                className="relative shrink-0 rounded-2xl border-2 px-3.5 py-2.5 text-left transition-all"
                style={{
                  borderColor: active ? "var(--color-coral)" : "var(--color-border)",
                  background: active ? "color-mix(in oklab, var(--color-coral) 10%, var(--color-card))" : "var(--color-card)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{c.flag}</span>
                  <div>
                    <p className="text-sm font-bold leading-tight">{c.name}</p>
                    <p className="text-[10px] text-muted-foreground">{c.currency.split(" ")[0]}</p>
                  </div>
                </div>
                {c.preview && (
                  <span className="absolute -right-1 -top-1 rounded-full bg-gold px-1.5 py-0.5 text-[8px] font-bold text-gold-foreground" style={{ background: "var(--color-gold)", color: "var(--color-gold-foreground)" }}>
                    beta
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold">2. Ta ville</h2>
          {city && (
            <button onClick={() => setCity(null)} className="text-xs font-semibold text-muted-foreground">
              Réinitialiser
            </button>
          )}
        </div>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {countryCities.length === 0 && (
            <p className="text-xs text-muted-foreground">Aucune ville pour ce pays pour le moment.</p>
          )}
          {countryCities.map((c) => {
            const active = city === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => setCity(c.slug)}
                className="shrink-0 rounded-3xl border-2 p-3 text-left transition-all"
                style={{
                  width: 130,
                  borderColor: active ? "var(--color-coral)" : "var(--color-border)",
                  background: active ? "color-mix(in oklab, var(--color-coral) 8%, var(--color-card))" : "var(--color-card)",
                }}
              >
                <div
                  className={`mb-2 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${c.gradient} text-3xl shadow-inner`}
                >
                  {c.emoji}
                </div>
                <p className="text-sm font-bold leading-tight">{c.name}</p>
                <p className="text-[10px] text-muted-foreground">{c.tagline}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-lg font-bold">3. Ton profil</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {PROFILES.map((p) => {
            const active = profile === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setProfile(active ? null : (p.id as Profile))}
                className="rounded-2xl border-2 p-3 text-left transition-all"
                style={{
                  borderColor: active ? "var(--color-palm)" : "var(--color-border)",
                  background: active ? "color-mix(in oklab, var(--color-palm) 10%, var(--color-card))" : "var(--color-card)",
                }}
              >
                <div className="mb-1 text-2xl">{p.emoji}</div>
                <p className="text-sm font-bold">{p.label}</p>
                <p className="text-[11px] leading-tight text-muted-foreground">{p.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-5 pt-7">
        <button
          onClick={goExplore}
          className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-base font-bold text-white shadow-lg transition-transform active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, var(--color-coral), var(--color-sunset))",
            boxShadow: "0 12px 28px -12px color-mix(in oklab, var(--color-coral) 60%, transparent)",
          }}
        >
          Voir mes bons plans <ArrowRight className="h-5 w-5" />
        </button>
        {!city && countryCities.length > 0 && (
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            Astuce : choisis une ville pour des plans plus ciblés.
          </p>
        )}
      </section>

      <section className="px-5 pt-7">
        <h2 className="mb-3 text-lg font-bold">Raccourcis</h2>
        <div className="grid grid-cols-2 gap-3">
          <ShortcutCard to="/map" emoji="🗺️" title="Carte" desc={`${currentCountry.name} interactive`} tint="lagoon" />
          {country === "thailand" && (
            <ShortcutCard to="/tdac" emoji="🛂" title="TDAC" desc="Obligatoire à l'arrivée" tint="coral" />
          )}
          <ShortcutCard to="/apps" emoji="📲" title="Apps utiles" desc={`Pour ${currentCountry.name}`} tint="palm" />
          <ShortcutCard to="/challenges" emoji="🏆" title="Défis & badges" desc="Gagne des trophées" tint="gold" />
        </div>
      </section>
    </AppShell>
  );
}

function ShortcutCard({
  to, emoji, title, desc, tint,
}: { to: string; emoji: string; title: string; desc: string; tint: "lagoon" | "gold" | "coral" | "palm" }) {
  return (
    <a
      href={to}
      className="rounded-3xl border border-border bg-card p-4 shadow-sm transition-transform active:scale-[0.97]"
    >
      <div
        className="mb-2 grid h-11 w-11 place-items-center rounded-2xl text-2xl"
        style={{ background: `color-mix(in oklab, var(--color-${tint}) 18%, transparent)` }}
      >
        {emoji}
      </div>
      <h3 className="flex items-center gap-1 text-sm font-bold">
        {title} <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
      </h3>
      <p className="text-[11px] text-muted-foreground">{desc}</p>
    </a>
  );
}
