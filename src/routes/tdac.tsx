import { createFileRoute, Link } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { ArrowLeft, ExternalLink, CheckCircle2, AlertCircle, Globe, FileText } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/tdac")({
  head: () => ({
    meta: [
      { title: "TDAC — Carte d'arrivée digitale Thaïlande" },
      { name: "description", content: "Comment remplir le TDAC (Thailand Digital Arrival Card) en 5 minutes avant ton vol." },
    ],
  }),
  component: TdacPage,
});

const TDAC_URL = "https://tdac.immigration.go.th/";

function TdacPage() {
  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2.5rem] px-5 pb-8 pt-10 text-white"
        style={{
          background: "linear-gradient(135deg, var(--color-lagoon), var(--color-palm))",
        }}
      >
        <Link
          to="/"
          className="relative inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Accueil
        </Link>
        <div className="relative mt-4 flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl">🛂</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">TDAC</h1>
            <p className="text-sm opacity-90">Thailand Digital Arrival Card</p>
          </div>
        </div>
        <p className="relative mt-4 text-sm leading-relaxed opacity-95">
          Le TDAC est <b>obligatoire</b> pour tous les voyageurs entrants en Thaïlande depuis 2025.
          Remplis-le <b>en ligne</b> dans les 3 jours avant ton arrivée.
        </p>
      </header>

      <section className="px-5 pt-6">
        <a
          href={TDAC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-base font-bold text-white shadow-lg transition-transform active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, var(--color-coral), var(--color-sunset))",
            boxShadow: "0 12px 28px -12px color-mix(in oklab, var(--color-coral) 60%, transparent)",
          }}
        >
          Remplir mon TDAC <ExternalLink className="h-5 w-5" />
        </a>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Site officiel · tdac.immigration.go.th · 100% gratuit
        </p>
      </section>

      <section className="px-5 pt-7">
        <h2 className="mb-3 text-lg font-bold">Ce qu'il faut savoir</h2>
        <div className="space-y-2.5">
          <InfoCard icon={CheckCircle2} tint="palm" title="Quand le remplir ?" text="Au plus tôt 3 jours avant ton arrivée. Tu peux le faire dans l'avion si Wi-Fi." />
          <InfoCard icon={Globe} tint="lagoon" title="Pour qui ?" text="Tous les voyageurs étrangers, peu importe la durée ou le motif (tourisme, transit, business)." />
          <InfoCard icon={FileText} tint="gold" title="Combien de temps ?" text="5 minutes si tu as les infos sous la main. C'est totalement gratuit." />
          <InfoCard icon={AlertCircle} tint="coral" title="Et si je ne le fais pas ?" text="Tu seras retenu à l'immigration le temps de le remplir sur place. Fais-le avant !" />
        </div>
      </section>

      <section className="px-5 pt-7">
        <h2 className="mb-3 text-lg font-bold">Infos à préparer</h2>
        <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
          <ul className="space-y-2.5 text-sm">
            {[
              "Passeport (numéro, dates, nationalité)",
              "Numéro de vol et date d'arrivée",
              "Adresse complète du 1er hébergement",
              "Email valide (tu reçois le QR code)",
              "Détails santé (pays visités récemment)",
            ].map((it, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white"
                  style={{ background: "var(--color-lagoon)" }}
                >
                  {i + 1}
                </span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pt-7">
        <h2 className="mb-3 text-lg font-bold">Étapes</h2>
        <ol className="space-y-2.5">
          {[
            { t: "Va sur tdac.immigration.go.th", d: "Site officiel du gouvernement thaï. Méfie-toi des copies payantes." },
            { t: "Choisis 'Arrival Card'", d: "Remplis tes infos perso et celles du vol." },
            { t: "Reçois ton QR code par email", d: "Sauvegarde-le hors-ligne ou imprime-le." },
            { t: "Présente le QR à l'immigration", d: "À ton arrivée à BKK, DMK, HKT, CNX ou autre." },
          ].map((s, i) => (
            <li key={i} className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-xl font-black text-white"
                style={{ background: "var(--color-coral)" }}
              >
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-bold">{s.t}</p>
                <p className="text-xs text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 pt-7">
        <div
          className="rounded-3xl p-4"
          style={{
            background: "color-mix(in oklab, var(--color-destructive) 12%, transparent)",
            borderLeft: "4px solid var(--color-destructive)",
          }}
        >
          <p className="text-sm font-bold" style={{ color: "var(--color-destructive)" }}>
            ⚠️ Attention aux faux sites
          </p>
          <p className="mt-1 text-xs leading-relaxed">
            De nombreux sites payants se font passer pour le TDAC officiel.
            <b> tdac.immigration.go.th</b> est la SEULE URL légitime, et c'est <b>gratuit</b>.
          </p>
        </div>
      </section>
    </AppShell>
  );
}

function InfoCard({
  icon: Icon, title, text, tint,
}: { icon: ComponentType<{ className?: string }>; title: string; text: string; tint: "palm" | "gold" | "lagoon" | "coral" }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
      <div
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
        style={{ background: `color-mix(in oklab, var(--color-${tint}) 18%, transparent)`, color: `var(--color-${tint})` }}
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
