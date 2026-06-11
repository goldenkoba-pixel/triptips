import { createFileRoute } from "@tanstack/react-router";
import { Check, Lock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CHALLENGES, BADGES, COUNTRIES } from "@/lib/thai-data";
import { useCompletedChallenges, useSelectedCountry } from "@/lib/storage";
import { Chip, Scroller } from "./explore";

export const Route = createFileRoute("/challenges")({
  head: () => ({
    meta: [
      { title: "Défis & badges — TripTips" },
      { name: "description", content: "Relève des défis voyageurs et débloque des badges." },
    ],
  }),
  component: ChallengesPage,
});

function ChallengesPage() {
  const [country, setCountry] = useSelectedCountry();
  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const [done, setDone] = useCompletedChallenges();
  const challenges = CHALLENGES.filter((c) => !c.country || c.country === country);
  const total = challenges.reduce((s, c) => s + c.points, 0);
  const earned = challenges.filter((c) => done.includes(c.id)).reduce((s, c) => s + c.points, 0);
  const pct = total ? Math.round((earned / total) * 100) : 0;

  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-7 pt-10 text-white"
        style={{ background: "linear-gradient(135deg, var(--color-palm), var(--color-lagoon))" }}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl">🏆</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">Défis voyageurs</h1>
            <p className="text-sm opacity-90">
              {currentCountry.flag} {done.length} accomplis · {earned} pts
            </p>
          </div>
        </div>
        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1.5 text-xs font-semibold opacity-90">{pct}% complété sur {currentCountry.name}</p>
      </header>

      <div className="px-5 pt-4">
        <Scroller>
          {COUNTRIES.map((c) => (
            <Chip key={c.slug} label={`${c.flag} ${c.name}`} active={country === c.slug} onClick={() => setCountry(c.slug)} />
          ))}
        </Scroller>
      </div>

      <section className="px-5 pt-6">
        <h2 className="mb-3 text-lg font-bold">Tes badges</h2>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BADGES.map((b) => {
            const unlocked = earned >= b.threshold;
            return (
              <div
                key={b.id}
                className="shrink-0 rounded-3xl border border-border p-3 text-center shadow-sm"
                style={{
                  width: 120,
                  background: unlocked ? "var(--color-card)" : "color-mix(in oklab, var(--color-muted) 80%, transparent)",
                  opacity: unlocked ? 1 : 0.65,
                }}
              >
                <div
                  className="mx-auto grid h-14 w-14 place-items-center rounded-full text-3xl"
                  style={{
                    background: unlocked
                      ? `color-mix(in oklab, ${b.color} 30%, transparent)`
                      : "var(--color-secondary)",
                    boxShadow: unlocked ? `0 8px 18px -10px ${b.color}` : "none",
                  }}
                >
                  {unlocked ? b.emoji : <Lock className="h-5 w-5 text-muted-foreground" />}
                </div>
                <p className="mt-2 text-xs font-bold leading-tight">{b.title}</p>
                <p className="text-[10px] text-muted-foreground">
                  {unlocked ? b.desc : `${b.threshold} pts`}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-3 px-5 pt-6">
        <h2 className="text-lg font-bold">Défis</h2>
        {CHALLENGES.map((c) => {
          const completed = done.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() =>
                setDone((prev) =>
                  prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id],
                )
              }
              className="flex w-full items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-sm transition-transform active:scale-[0.98]"
            >
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl"
                style={{
                  background: completed
                    ? "color-mix(in oklab, var(--color-palm) 22%, transparent)"
                    : "color-mix(in oklab, var(--color-gold) 18%, transparent)",
                }}
              >
                {completed ? <Check className="h-7 w-7" style={{ color: "var(--color-palm)" }} strokeWidth={3} /> : c.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <h3
                  className="truncate text-sm font-bold"
                  style={{
                    textDecoration: completed ? "line-through" : "none",
                    color: completed ? "var(--color-muted-foreground)" : "var(--color-foreground)",
                  }}
                >
                  {c.title}
                </h3>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
              </div>
              <span
                className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"
                style={{
                  background: "color-mix(in oklab, var(--color-gold) 25%, transparent)",
                  color: "var(--color-gold-foreground)",
                }}
              >
                +{c.points}
              </span>
            </button>
          );
        })}
      </section>
    </AppShell>
  );
}
