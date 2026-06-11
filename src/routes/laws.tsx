import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle, Scale, Info } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { COUNTRIES, LAWS, type Law } from "@/lib/thai-data";
import { useSelectedCountry } from "@/lib/storage";

export const Route = createFileRoute("/laws")({
  head: () => ({
    meta: [
      { title: "Lois à connaître — TripTips" },
      { name: "description", content: "Les lois primordiales à respecter pour voyager sereinement dans chaque pays : drogues, mœurs, religion, photos." },
    ],
  }),
  component: LawsPage,
});

const LEVELS: { id: Law["level"]; label: string; color: string; icon: typeof AlertTriangle }[] = [
  { id: "critique", label: "Critique", color: "var(--color-coral)", icon: AlertTriangle },
  { id: "important", label: "Important", color: "var(--color-gold)", icon: Scale },
  { id: "bon-à-savoir", label: "Bon à savoir", color: "var(--color-lagoon)", icon: Info },
];

function LawsPage() {
  const [country] = useSelectedCountry();
  const [filter, setFilter] = useState<Law["level"] | "all">("all");

  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const laws = useMemo(
    () => LAWS.filter((l) => l.country === country && (filter === "all" || l.level === filter)),
    [country, filter],
  );

  const counts = useMemo(() => {
    const all = LAWS.filter((l) => l.country === country);
    return {
      all: all.length,
      critique: all.filter((l) => l.level === "critique").length,
      important: all.filter((l) => l.level === "important").length,
      "bon-à-savoir": all.filter((l) => l.level === "bon-à-savoir").length,
    };
  }, [country]);

  return (
    <AppShell>
      <header
        className={`relative overflow-hidden rounded-b-[2.5rem] px-5 pb-7 pt-12 text-white bg-gradient-to-br ${currentCountry.gradient}`}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" aria-hidden />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur">
            <Scale className="h-3.5 w-3.5" /> Lois primordiales
          </span>
          <h1 className="mt-3 text-3xl font-black leading-tight">
            {currentCountry.flag} {currentCountry.name}
            <span className="block text-base font-medium opacity-90">
              Ce qu'il NE faut pas faire
            </span>
          </h1>
          <p className="mt-2 max-w-xs text-sm opacity-90">
            Lois locales essentielles pour ne pas finir au poste. Lis-les avant de partir.
          </p>
        </div>
      </header>

      <section className="px-5 pt-5">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(["all", ...LEVELS.map((l) => l.id)] as const).map((id) => {
            const active = filter === id;
            const level = LEVELS.find((l) => l.id === id);
            const label = id === "all" ? "Toutes" : level!.label;
            const count = counts[id as keyof typeof counts];
            return (
              <button
                key={id}
                onClick={() => setFilter(id as Law["level"] | "all")}
                className="shrink-0 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-all"
                style={{
                  borderColor: active ? (level?.color ?? "var(--color-coral)") : "var(--color-border)",
                  background: active
                    ? `color-mix(in oklab, ${level?.color ?? "var(--color-coral)"} 14%, var(--color-card))`
                    : "var(--color-card)",
                  color: active ? (level?.color ?? "var(--color-coral)") : "var(--color-foreground)",
                }}
              >
                {label} <span className="opacity-60">· {count}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3 px-5 pb-8 pt-5">
        {laws.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
            Aucune loi recensée pour ce filtre. Reviens vite, on enrichit les données.
          </div>
        )}
        {laws.map((law) => {
          const lvl = LEVELS.find((l) => l.id === law.level)!;
          const Icon = lvl.icon;
          return (
            <article
              key={law.id}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_2px_18px_-12px_rgba(0,0,0,0.15)]"
            >
              <div
                className="flex items-start gap-3 px-4 py-3"
                style={{ background: `color-mix(in oklab, ${lvl.color} 12%, transparent)` }}
              >
                <div className="text-3xl" aria-hidden>{law.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" style={{ color: lvl.color }} strokeWidth={2.6} />
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: lvl.color }}>
                      {lvl.label} · {law.category}
                    </span>
                  </div>
                  <h3 className="mt-0.5 text-base font-bold leading-tight">{law.title}</h3>
                </div>
              </div>
              <div className="space-y-2.5 px-4 pb-4 pt-3">
                <p className="text-sm leading-relaxed text-foreground">{law.description}</p>
                {law.penalty && (
                  <div
                    className="rounded-2xl p-3 text-xs font-semibold"
                    style={{
                      background: "color-mix(in oklab, var(--color-coral) 14%, transparent)",
                      color: "var(--color-coral)",
                    }}
                  >
                    ⚖️ Peine : {law.penalty}
                  </div>
                )}
                {law.tip && (
                  <p
                    className="rounded-2xl p-3 text-xs leading-relaxed"
                    style={{ background: "color-mix(in oklab, var(--color-gold) 16%, transparent)" }}
                  >
                    <span className="font-bold">💡 Astuce · </span>
                    {law.tip}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <section className="px-5 pb-8">
        <p className="rounded-2xl border border-border bg-card p-3 text-center text-[11px] text-muted-foreground">
          Infos données à titre informatif. Vérifie toujours le site officiel des Affaires étrangères avant le départ.
        </p>
      </section>
    </AppShell>
  );
}
