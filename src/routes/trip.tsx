import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, MapPin, Check } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TipCard } from "@/components/TipCard";
import { CITIES, COUNTRIES, TIPS, CHECKLIST } from "@/lib/thai-data";
import { useSavedTips, useCompletedChallenges, useChecklist, useSelectedCountry } from "@/lib/storage";
import { Chip, Scroller } from "./explore";

export const Route = createFileRoute("/trip")({
  head: () => ({
    meta: [
      { title: "Mon voyage — TripTips" },
      { name: "description", content: "Tes favoris, ton mini itinéraire et ta checklist par pays." },
    ],
  }),
  component: TripPage,
});

function TripPage() {
  const [country, setCountry] = useSelectedCountry();
  const [saved] = useSavedTips();
  const [done] = useCompletedChallenges();
  const [checked, setChecked] = useChecklist();
  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];

  const savedTips = TIPS.filter((t) => saved.includes(t.id));
  const checklist = CHECKLIST.filter((c) => c.country === country);
  const countryCities = CITIES.filter((c) => c.country === country);

  const itinerary = countryCities.map((c) => ({
    city: c,
    items: savedTips.filter((t) => t.city === c.slug),
  })).filter((b) => b.items.length > 0);

  const countryChecked = checklist.filter((it) => checked.includes(it.id)).length;
  const checkPct = checklist.length ? Math.round((countryChecked / checklist.length) * 100) : 0;

  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-7 pt-10 text-white"
        style={{ background: "linear-gradient(135deg, var(--color-coral), var(--color-gold))" }}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl">❤️</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">Mon voyage</h1>
            <p className="text-sm opacity-90">
              {currentCountry.flag} {savedTips.length} favori{savedTips.length > 1 ? "s" : ""} · {done.length} défi{done.length > 1 ? "s" : ""} · {countryChecked}/{checklist.length} prêt
            </p>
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

      <section className="px-5 pt-5">
        <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-base font-bold">✅ Checklist — {currentCountry.name}</h2>
            <span className="text-xs font-bold" style={{ color: "var(--color-palm)" }}>{checkPct}%</span>
          </div>
          <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${checkPct}%`, background: "var(--color-palm)" }} />
          </div>
          <ul className="space-y-1.5">
            {checklist.map((it) => {
              const on = checked.includes(it.id);
              return (
                <li key={it.id}>
                  <button
                    onClick={() =>
                      setChecked((prev) =>
                        prev.includes(it.id) ? prev.filter((x) => x !== it.id) : [...prev, it.id],
                      )
                    }
                    className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-secondary/60"
                  >
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition-all"
                      style={{
                        borderColor: on ? "var(--color-palm)" : "var(--color-border)",
                        background: on ? "var(--color-palm)" : "transparent",
                      }}
                    >
                      {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3.5} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block text-sm font-semibold"
                        style={{
                          textDecoration: on ? "line-through" : "none",
                          color: on ? "var(--color-muted-foreground)" : "var(--color-foreground)",
                        }}
                      >
                        {it.label}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {it.cat}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {savedTips.length === 0 ? (
        <div className="mx-5 mt-6 rounded-3xl border border-dashed border-border p-10 text-center">
          <Heart className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="text-sm font-semibold">Aucun favori pour le moment</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Appuie sur le marque-page d'un bon plan pour le retrouver ici.
          </p>
          <Link to="/explore" className="mt-4 inline-block rounded-full px-5 py-2 text-sm font-bold text-white" style={{ background: "var(--color-coral)" }}>
            Découvrir des plans
          </Link>
        </div>
      ) : (
        <>
          <section className="px-5 pt-6">
            <h2 className="mb-3 text-lg font-bold">Mini itinéraire — {currentCountry.name}</h2>
            {itinerary.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border p-5 text-center text-xs text-muted-foreground">
                Pas de favori dans ce pays.
              </p>
            )}
            <div className="space-y-4">
              {itinerary.map((b) => (
                <div key={b.city.slug} className="rounded-3xl border border-border bg-card p-4 shadow-sm">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-2xl">{b.city.emoji}</span>
                    <h3 className="text-base font-bold">{b.city.name}</h3>
                    <span className="ml-auto text-xs font-semibold text-muted-foreground">
                      {b.items.length} stop{b.items.length > 1 ? "s" : ""}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {b.items.map((t, i) => (
                      <li key={t.id} className="flex items-start gap-2 text-sm">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: "var(--color-coral)" }}>
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-semibold">{t.title}</span>
                          <span className="ml-1 inline-flex items-center gap-0.5 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {t.area}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="px-5 pt-6">
            <h2 className="mb-3 text-lg font-bold">Tous tes favoris</h2>
            <div className="space-y-4">
              {savedTips.map((t) => (
                <TipCard key={t.id} tip={t} />
              ))}
            </div>
          </section>
        </>
      )}
    </AppShell>
  );
}
