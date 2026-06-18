import Link from "next/link";
import { notFound } from "next/navigation";
import { QUESTS, getQuest } from "@/data/quests";
import { Pill } from "@/components/badges";
import { VideoSection } from "@/components/VideoSection";

export function generateStaticParams() {
  return QUESTS.map((q) => ({ slug: q.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const quest = getQuest(params.slug);
  return { title: quest ? `${quest.name} — TibiaHouse` : "Quest não encontrada" };
}

export default function QuestDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const quest = getQuest(params.slug);
  if (!quest) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/quests" className="text-sm text-gold-soft hover:underline">
          ← Voltar para quests
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl text-gold-soft">{quest.name}</h1>
          {quest.essential && <Pill tone="gold">Essencial</Pill>}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Pill>Lvl {quest.levelMin}+</Pill>
          <Pill>{quest.difficulty}</Pill>
          <Pill>{quest.duration}</Pill>
          {quest.type.map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="section-title">📋 Passo a passo (resumo)</h2>
          <ol className="card list-decimal space-y-1 pl-6 text-sm text-parchment/80">
            {quest.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <a
            href={quest.guideUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-3"
          >
            📖 Guia completo (TibiaWiki) →
          </a>
        </section>

        <section className="space-y-4">
          <Block title="🎁 Recompensas" items={quest.rewards} />
          <Block title="🔓 Desbloqueia" items={quest.unlocks} tone="gold" />
          <Block title="🧩 Itens necessários" items={quest.requiredItems} />
          <Block title="🐉 Criaturas" items={quest.creatures} />
          <Block title="💀 Bosses" items={quest.bosses} tone="red" />
          {quest.prerequisites.length > 0 && (
            <Block title="⛓️ Pré-requisitos" items={quest.prerequisites} />
          )}
        </section>
      </div>

      <section>
        <h2 className="section-title">🎥 Vídeos</h2>
        <VideoSection query={`${quest.name} Tibia`} curated={quest.videos} />
      </section>

      <p className="text-xs text-parchment/40">Fonte: {quest.source}</p>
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
  tone?: "neutral" | "gold" | "red";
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
