import { createFileRoute } from "@tanstack/react-router";
import { Check, Trophy } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CHALLENGES } from "@/lib/thai-data";
import { useCompletedChallenges } from "@/lib/storage";

export const Route = createFileRoute("/challenges")({
  head: () => ({
    meta: [
      { title: "Défis — ThaiTips" },
      { name: "description", content: "Relève des défis voyageurs et gagne des badges en Thaïlande." },
    ],
  }),
  component: ChallengesPage,
});

function ChallengesPage() {
  const [done, setDone] = useCompletedChallenges();
  const total = CHALLENGES.reduce((s, c) => s + c.points, 0);
  const earned = CHALLENGES.filter((c) => done.includes(c.id)).reduce((s, c) => s + c.points, 0);
  const pct = Math.round((earned / total) * 100);

  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-7 pt-10 text-white"
        style={{
          background:
            "linear-gradient(135deg, var(--color-jungle), var(--color-teal))",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl">🏆</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">Défis voyageurs</h1>
            <p className="text-sm opacity-90">
              {done.length} / {CHALLENGES.length} accomplis · {earned} pts
            </p>
          </div>
        </div>
        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full rounded-full bg-white transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs font-semibold opacity-90">{pct}% du voyage complété</p>
      </header>

      <section className="space-y-3 px-5 pt-5">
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
                    ? "color-mix(in oklab, var(--color-jungle) 22%, transparent)"
                    : "color-mix(in oklab, var(--color-gold) 18%, transparent)",
                }}
              >
                {completed ? <Check className="h-7 w-7" style={{ color: "var(--color-jungle)" }} strokeWidth={3} /> : c.emoji}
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

      <div className="px-5 pt-6 text-center text-xs text-muted-foreground">
        <Trophy className="mx-auto mb-1 h-4 w-4" /> Tape un défi pour le marquer comme accompli.
      </div>
    </AppShell>
  );
}
