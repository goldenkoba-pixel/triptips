import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { COUNTRIES, USEFUL_APPS } from "@/lib/thai-data";
import { useSelectedCountry } from "@/lib/storage";
import { Chip, Scroller } from "./explore";

export const Route = createFileRoute("/apps")({
  head: () => ({
    meta: [
      { title: "Apps utiles — TripTips" },
      { name: "description", content: "Les applis indispensables par destination : Thaïlande, Algérie, Maroc et plus." },
    ],
  }),
  component: AppsPage,
});

function AppsPage() {
  const [country, setCountry] = useSelectedCountry();
  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];

  const localApps = USEFUL_APPS.filter((a) => a.country === country);
  const globalApps = USEFUL_APPS.filter((a) => a.country === "global");

  return (
    <AppShell>
      <header className="px-5 pb-3 pt-10">
        <h1 className="text-2xl font-black">Apps utiles 📲</h1>
        <p className="text-sm text-muted-foreground">
          {currentCountry.flag} À installer avant de partir.
        </p>
      </header>

      <div className="px-5 pt-2">
        <Scroller>
          {COUNTRIES.map((c) => (
            <Chip key={c.slug} label={`${c.flag} ${c.name}`} active={country === c.slug} onClick={() => setCountry(c.slug)} />
          ))}
        </Scroller>
      </div>

      <section className="px-5 pt-5">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
          Locales — {currentCountry.name}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {localApps.map((a) => <AppCard key={a.name} app={a} />)}
          {localApps.length === 0 && (
            <p className="col-span-2 rounded-2xl border border-dashed border-border p-5 text-center text-xs text-muted-foreground">
              Pas d'apps locales spécifiques. Utilise les globales ci-dessous.
            </p>
          )}
        </div>
      </section>

      <section className="px-5 pt-6 pb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
          🌍 Utiles partout
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {globalApps.map((a) => <AppCard key={a.name} app={a} />)}
        </div>
      </section>
    </AppShell>
  );
}

function AppCard({ app }: { app: typeof USEFUL_APPS[number] }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
      <div
        className="mb-2 grid h-12 w-12 place-items-center rounded-2xl text-3xl"
        style={{ background: "color-mix(in oklab, var(--color-teal) 16%, transparent)" }}
      >
        {app.emoji}
      </div>
      <h3 className="text-sm font-bold">{app.name}</h3>
      {app.category && (
        <p className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: "var(--color-teal)" }}>
          {app.category}
        </p>
      )}
      <p className="mt-1 text-xs leading-snug text-muted-foreground">{app.desc}</p>
    </div>
  );
}
