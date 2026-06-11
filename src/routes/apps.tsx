import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { USEFUL_APPS } from "@/lib/thai-data";

export const Route = createFileRoute("/apps")({
  head: () => ({
    meta: [
      { title: "Apps utiles — ThaiTips" },
      { name: "description", content: "Les applis indispensables pour voyager en Thaïlande." },
    ],
  }),
  component: AppsPage,
});

function AppsPage() {
  return (
    <AppShell>
      <header className="px-5 pb-3 pt-10">
        <h1 className="text-2xl font-black">Apps utiles 📲</h1>
        <p className="text-sm text-muted-foreground">À installer avant de partir.</p>
      </header>
      <section className="grid grid-cols-2 gap-3 px-5 pt-3">
        {USEFUL_APPS.map((a) => (
          <div
            key={a.name}
            className="rounded-3xl border border-border bg-card p-4 shadow-sm"
          >
            <div
              className="mb-2 grid h-12 w-12 place-items-center rounded-2xl text-3xl"
              style={{
                background: "color-mix(in oklab, var(--color-teal) 16%, transparent)",
              }}
            >
              {a.emoji}
            </div>
            <h3 className="text-sm font-bold">{a.name}</h3>
            {a.category && (
              <p className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: "var(--color-teal)" }}>
                {a.category}
              </p>
            )}
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{a.desc}</p>
          </div>
        ))}
      </section>
    </AppShell>
  );
}
