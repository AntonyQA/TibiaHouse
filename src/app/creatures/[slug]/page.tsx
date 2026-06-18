import Link from "next/link";
import { notFound } from "next/navigation";
import { CREATURES, getCreature } from "@/data/creatures";
import { HUNTS } from "@/data/hunts";
import { Pill } from "@/components/badges";
import { CreatureImage } from "@/components/CreatureImage";
import { primaryElement } from "@/components/CreatureAvatar";
import { formatNumber, formatGold } from "@/lib/format";
import { easeScore, charmPointsPerHour } from "@/lib/charm";
import { lootValue, nameToSlug } from "@/lib/market";

export function generateStaticParams() {
  return CREATURES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getCreature(params.slug);
  return { title: c ? `${c.name} — TibiaHouse` : "Criatura não encontrada" };
}

export default function CreatureDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const c = getCreature(params.slug);
  if (!c) notFound();

  const huntsWith = HUNTS.filter((h) => h.creatures.includes(c.slug));
  const loot = lootValue(c.loot);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/creatures"
          className="text-sm text-gold-soft hover:underline"
        >
          ← Voltar para criaturas
        </Link>
        <div className="mt-2 flex items-center gap-4">
          <CreatureImage
            name={c.name}
            slug={c.slug}
            element={primaryElement(c)}
            imageUrl={c.imageUrl}
            size={96}
          />
          <div>
            <h1 className="text-2xl text-gold-soft">{c.name}</h1>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Pill>{c.difficulty}</Pill>
              <Pill tone="gold">{c.charmPoints} charm points</Pill>
              <Pill tone="green">ease {easeScore(c).toFixed(2)}</Pill>
            </div>
          </div>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatBox label="HP" value={formatNumber(c.hp)} />
        <StatBox label="EXP" value={formatNumber(c.exp)} />
        <StatBox label="Kills bestiary" value={formatNumber(c.bestiaryKills)} />
        <StatBox label="Charm/h (est.)" value={formatNumber(charmPointsPerHour(c))} />
        <StatBox label="Level rec." value={`${c.recommendedLevel}`} />
      </section>

      {loot.matched.length > 0 && (
        <section className="card">
          <h2 className="section-title">💰 Loot value estimado (Descubra)</h2>
          <p className="text-sm text-parchment/80">
            Itens precificados rendem ~
            <span className="font-semibold text-gold-soft">
              {formatGold(loot.total)} gp
            </span>{" "}
            (melhor entre Market e NPC), além de Gold Coin e itens sem preço
            cadastrado.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {loot.matched.map((m) => (
              <Link key={m.name} href={`/market/${nameToSlug(m.name)}`}>
                <Pill tone="gold">
                  {m.name}: {formatGold(m.value)} ({m.channel})
                </Pill>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <Block title="🔥 Fraco contra" items={c.weakTo} tone="green" />
          <Block title="🛡️ Forte contra" items={c.strongAgainst} />
          <Block title="⛔ Imune a" items={c.immuneTo} tone="red" />
          <Block title="📍 Localizações" items={c.locations} />
        </section>

        <section className="space-y-4">
          <Block title="💰 Loot" items={c.loot} tone="gold" />
          {c.relatedBoss && (
            <Block title="💀 Boss relacionado" items={[c.relatedBoss]} tone="red" />
          )}
          <div>
            <h3 className="section-title text-base">⚔️ Aparece nas hunts</h3>
            {huntsWith.length ? (
              <div className="flex flex-wrap gap-1.5">
                {huntsWith.map((h) => (
                  <Link key={h.slug} href={`/hunts/${h.slug}`}>
                    <Pill tone="gold">{h.name}</Pill>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-parchment/40">—</p>
            )}
          </div>
        </section>
      </div>

      <p className="text-xs text-parchment/40">Fonte: {c.source}</p>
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

function Block({
  title,
  items,
  tone = "neutral",
}: {
  title: string;
  items: string[];
  tone?: "neutral" | "gold" | "red" | "green";
}) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="section-title text-base">{title}</h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((i) => (
          <Pill key={i} tone={tone}>
            {i}
          </Pill>
        ))}
      </div>
    </div>
  );
}
