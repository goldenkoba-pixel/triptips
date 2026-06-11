import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Info, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { COUNTRIES, SAFETY_TIPS } from "@/lib/thai-data";
import { useSelectedCountry } from "@/lib/storage";
import { Chip, Scroller } from "./explore";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Anti-arnaques — TripTips" },
      { name: "description", content: "Évite les pièges classiques par pays : Thaïlande, Algérie, Maroc et plus." },
    ],
  }),
  component: SafetyPage,
});

const STYLES = {
  info: { color: "var(--color-teal)", label: "Bon à savoir", Icon: Info },
  warn: { color: "var(--color-sunset)", label: "Attention", Icon: AlertTriangle },
  danger: { color: "var(--color-coral)", label: "Important", Icon: ShieldAlert },
} as const;

function SafetyPage() {
  const [country, setCountry] = useSelectedCountry();
  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const tips = SAFETY_TIPS.filter((t) => t.country === country);

  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-7 pt-10 text-white"
        style={{ background: "linear-gradient(135deg, var(--color-coral), var(--color-sunset))" }}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl">🛡️</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">Anti-arnaques</h1>
            <p className="text-sm opacity-90">{currentCountry.flag} {currentCountry.name} — pièges connus.</p>
          </div>
        </div>
      </header>

      <div className="px-5 pt-4">
        <Scroller>
          {COUNTRIES.map((c) => (
            <Chip key={c.slug} label={`${c.flag} ${c.name}`} active={country === c.slug} onClick={() => setCountry(c.slug)} />
          ))}
        </Scroller>
      </div>

      <section className="space-y-3 px-5 pt-5">
        {tips.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Pas encore de conseils pour {currentCountry.name}. À venir !
          </div>
        )}
        {tips.map((t) => {
          const s = STYLES[t.level];
          return (
            <article key={t.id} className="rounded-3xl border border-border bg-card p-4 shadow-sm">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
                  style={{
                    background: `color-mix(in oklab, ${s.color} 18%, transparent)`,
                    color: s.color,
                  }}
                >
                  <s.Icon className="h-3 w-3" /> {s.label}
                </span>
                <span className="text-2xl">{t.emoji}</span>
              </div>
              <h3 className="text-sm font-bold">{t.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.desc}</p>
            </article>
          );
        })}
      </section>
    </AppShell>
  );
}
