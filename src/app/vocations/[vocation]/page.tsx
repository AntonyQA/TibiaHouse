import Link from "next/link";
import { notFound } from "next/navigation";
import { VOCATION_GUIDES, getVocationGuide } from "@/data/vocations";
import {
  VOCATION_LABELS,
  WHEEL_OBJECTIVE_LABELS,
} from "@/lib/types";
import { VocationBadge, Pill } from "@/components/badges";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return VOCATION_GUIDES.map((g) => ({ vocation: g.vocation.toLowerCase() }));
}

export function generateMetadata({
  params,
}: {
  params: { vocation: string };
}) {
  const g = getVocationGuide(params.vocation);
  return {
    title: g ? `${VOCATION_LABELS[g.vocation]} — Meta — TibiaHouse` : "Vocação não encontrada",
  };
}

export default function VocationDetailPage({
  params,
}: {
  params: { vocation: string };
}) {
  const g = getVocationGuide(params.vocation);
  if (!g) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/vocations" className="text-sm text-gold-soft hover:underline">
          ← Voltar para vocações
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl text-gold-soft">
            {VOCATION_LABELS[g.vocation]}
          </h1>
          <VocationBadge vocation={g.vocation} />
        </div>
        <p className="text-sm text-parchment/60">{g.tagline}</p>
      </div>

      {/* Versioning banner */}
      <div className="card flex flex-wrap items-center gap-2 border-gold/30 text-xs text-parchment/60">
        <Pill tone="gold">Patch: {g.patchVersion}</Pill>
        <Pill>Revisado: {formatDate(g.lastReviewedAt).split(" ")[0]}</Pill>
        <Pill tone={g.confidenceScore >= 0.6 ? "green" : "neutral"}>
          Confiança {(g.confidenceScore * 100).toFixed(0)}%
        </Pill>
        <span className="ml-auto">Fonte: {g.source}</span>
      </div>

      <section className="card">
        <h2 className="section-title">🧬 Identidade atual</h2>
        <p className="text-sm text-parchment/80">{g.identity}</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Builds */}
        <section>
          <h2 className="section-title">📦 Builds por faixa de level</h2>
          <div className="space-y-3">
            {g.builds.map((b) => (
              <div key={b.range} className="card">
                <div className="flex items-center gap-2">
                  <Pill tone="gold">Lvl {b.range}</Pill>
                </div>
                <p className="mt-2 text-sm text-parchment/80">{b.summary}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {b.keyItems.map((i) => (
                    <Pill key={i}>{i}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Wheel */}
        <section>
          <h2 className="section-title">☸️ Wheel of Destiny por objetivo</h2>
          <div className="card space-y-3 text-sm">
            {g.wheel.map((w) => (
              <div key={w.objective}>
                <Pill tone="gold">{WHEEL_OBJECTIVE_LABELS[w.objective]}</Pill>
                <p className="mt-1 text-parchment/80">{w.focus}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Rotation */}
      <section>
        <h2 className="section-title">🔁 Rotação sugerida</h2>
        <ol className="card list-decimal space-y-1 pl-6 text-sm text-parchment/80">
          {g.rotation.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="section-title">🎛️ Multi-action</h2>
          <ul className="card list-disc space-y-1 pl-6 text-sm text-parchment/80">
            {g.multiActionSetup.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="section-title">⌨️ Layout de hotkeys</h2>
          <ul className="card space-y-1 text-sm text-parchment/80">
            {g.hotkeyLayout.map((h, i) => (
              <li key={i} className="font-mono text-xs">
                {h}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Spells / charms / imbuements */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Block title="✨ Magias principais" items={g.mainSpells} />
        <Block title="🔮 Charms" items={g.recommendedCharms} tone="gold" />
        <Block title="💠 Imbuements" items={g.recommendedImbuements} tone="gold" />
      </section>

      <section>
        <h2 className="section-title">⚠️ Erros comuns</h2>
        <ul className="card list-disc space-y-1 pl-6 text-sm text-red-200/80">
          {g.commonMistakes.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Block({
  title,
  items,
  tone = "neutral",
}: {
  title: string;
  items: string[];
  tone?: "neutral" | "gold";
}) {
  return (
    <div>
      <h3 className="section-title text-base">{title}</h3>
      <div className="card flex flex-wrap gap-1.5">
        {items.map((i) => (
          <Pill key={i} tone={tone}>
            {i}
          </Pill>
        ))}
      </div>
    </div>
  );
}
