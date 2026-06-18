import Link from "next/link";
import { notFound } from "next/navigation";
import { HUNTS, getHunt } from "@/data/hunts";
import { getCreature } from "@/data/creatures";
import { RiskBadge, VocationBadge, Pill } from "@/components/badges";
import { CreatureImage } from "@/components/CreatureImage";
import { primaryElement } from "@/components/CreatureAvatar";
import { VideoSection } from "@/components/VideoSection";
import { formatGold } from "@/lib/format";

export function generateStaticParams() {
  return HUNTS.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const hunt = getHunt(params.slug);
  return { title: hunt ? `${hunt.name} — TibiaHouse` : "Hunt não encontrada" };
}

export default function HuntDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const hunt = getHunt(params.slug);
  if (!hunt) notFound();

  const creatures = hunt.creatures
    .map((slug) => getCreature(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="space-y-6">
      <div>
        <Link href="/hunts" className="text-sm text-gold-soft hover:underline">
          ← Voltar para hunts
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl text-gold-soft">{hunt.name}</h1>
          <RiskBadge risk={hunt.risk} />
        </div>
        <p className="text-sm text-parchment/60">
          {hunt.city} · {hunt.area}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {hunt.recommendedVocations.map((v) => (
            <VocationBadge key={v} vocation={v} full />
          ))}
        </div>
      </div>

      <p className="card text-sm text-parchment/80">{hunt.summary}</p>

      {/* Key stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatBox label="Level mín." value={`${hunt.levelMin}`} />
        <StatBox
          label="Recomendado"
          value={`${hunt.levelRecommendedStart}-${hunt.levelRecommendedEnd}`}
        />
        <StatBox label="EXP raw/h" value={formatGold(hunt.expRawPerHour)} />
        <StatBox label="EXP bônus/h" value={formatGold(hunt.expBonusPerHour)} />
        <StatBox label="Profit/h" value={formatGold(hunt.profitPerHour)} />
        <StatBox label="Waste/h" value={formatGold(hunt.wastePerHour)} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="section-title">🧭 Como chegar</h2>
          <p className="card text-sm text-parchment/80">{hunt.howToGet}</p>
          <h2 className="section-title mt-4">🗺️ Rota</h2>
          <p className="card text-sm text-parchment/80">{hunt.route}</p>
        </section>

        <section>
          <h2 className="section-title">⚙️ Setup recomendado</h2>
          <div className="card space-y-3 text-sm">
            <SetupRow label="Charms" items={hunt.recommendedCharms} />
            <SetupRow label="Imbuements" items={hunt.recommendedImbuements} />
            <SetupRow label="Supplies" items={hunt.recommendedSupplies} />
            <SetupRow
              label="Elementos recomendados"
              items={hunt.recommendedElements}
            />
            <SetupRow label="Dano recebido" items={hunt.damageReceived} />
          </div>
        </section>
      </div>

      <section>
        <h2 className="section-title">🐉 Criaturas encontradas</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {creatures.map((c) => (
            <Link
              key={c.slug}
              href={`/creatures/${c.slug}`}
              className="card card-hover flex items-center gap-3"
            >
              <CreatureImage
                name={c.name}
                slug={c.slug}
                element={primaryElement(c)}
                imageUrl={c.imageUrl}
                size={48}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-parchment">{c.name}</span>
                  <Pill tone="gold">{c.charmPoints} charm</Pill>
                </div>
                <div className="mt-1 text-xs text-parchment/50">
                  {c.hp.toLocaleString("pt-BR")} HP ·{" "}
                  {c.exp.toLocaleString("pt-BR")} EXP
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">🎥 Vídeos</h2>
        <VideoSection
          query={`${hunt.name} Tibia hunt`}
          curated={hunt.videos}
        />
      </section>

      <p className="text-xs text-parchment/40">Fonte: {hunt.source}</p>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="card text-center">
      <div className="text-[10px] uppercase tracking-wide text-parchment/40">
        {label}
      </div>
      <div className="mt-1 font-semibold text-gold-soft">{value}</div>
    </div>
  );
}

function SetupRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <div className="label">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {items.length ? (
          items.map((i) => <Pill key={i}>{i}</Pill>)
        ) : (
          <span className="text-parchment/40">—</span>
        )}
      </div>
    </div>
  );
}
