import Link from "next/link";
import { CharacterSearchForm } from "@/components/CharacterSearchForm";
import { HuntCard } from "@/components/HuntCard";
import { Pill } from "@/components/badges";
import { HUNTS } from "@/data/hunts";
import { QUESTS } from "@/data/quests";
import { CREATURES } from "@/data/creatures";
import { latestCoinSnapshot } from "@/data/coins";
import { rankForCharm } from "@/lib/charm";
import { formatGold, formatNumber, formatDate } from "@/lib/format";

export default function HomePage() {
  const coin = latestCoinSnapshot("Descubra");
  const featuredHunts = [...HUNTS]
    .sort((a, b) => b.expBonusPerHour - a.expBonusPerHour)
    .slice(0, 3);
  const essentialQuests = QUESTS.filter((q) => q.essential).slice(0, 5);
  const easyCharm = rankForCharm(CREATURES).slice(0, 5);

  // 50 TC value in gold derived from latest snapshot.
  const tc50 = coin ? coin.goldPer50 : null;
  const tc25 = coin ? coin.goldPer25 : null;

  return (
    <div className="space-y-10">
      {/* Hero + search */}
      <section className="card border-gold/30">
        <h1 className="text-2xl text-gold-soft sm:text-3xl">
          O hub do Tibia para o servidor Descubra
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-parchment/60">
          Pesquise um personagem para receber hunts recomendadas por
          level/vocação, quests faltantes, sugestões de charm e estimativas de
          evolução.
        </p>
        <div className="mt-4">
          <CharacterSearchForm />
        </div>
      </section>

      {/* Price cards */}
      <section>
        <h2 className="section-title">💰 Preços em Descubra</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <PriceCard
            title="25 Tibia Coins"
            value={tc25 ? formatGold(tc25) : "—"}
            sub={tc25 ? `${formatNumber(Math.round(tc25 / 25))} gp / TC` : ""}
          />
          <PriceCard
            title="50 Tibia Coins"
            value={tc50 ? formatGold(tc50) : "—"}
            sub="Bundle mais comum no Market"
            highlight
          />
          <PriceCard
            title="Premium (via 250 TC)"
            value={coin ? formatGold(coin.goldPer250) : "—"}
            sub="Custo aproximado em gold"
          />
        </div>
        <p className="mt-2 text-xs text-parchment/40">
          Fonte: {coin?.source ?? "—"} · atualizado em{" "}
          {coin ? formatDate(coin.date) : "—"}.{" "}
          <Link href="/coins" className="text-gold-soft hover:underline">
            Ver histórico →
          </Link>
        </p>
      </section>

      {/* Recommended hunts */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="section-title">⚔️ Hunts em destaque</h2>
          <Link href="/hunts" className="text-sm text-gold-soft hover:underline">
            Ver todas →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredHunts.map((h) => (
            <HuntCard key={h.slug} hunt={h} />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Essential quests */}
        <section>
          <div className="flex items-center justify-between">
            <h2 className="section-title">📜 Quests para desbloquear áreas</h2>
            <Link href="/quests" className="text-sm text-gold-soft hover:underline">
              Ver todas →
            </Link>
          </div>
          <div className="card divide-y divide-gold/10 p-0">
            {essentialQuests.map((q) => (
              <Link
                key={q.slug}
                href={`/quests/${q.slug}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-ink-600/50"
              >
                <span className="text-sm text-parchment">{q.name}</span>
                <Pill tone="gold">Lvl {q.levelMin}+</Pill>
              </Link>
            ))}
          </div>
        </section>

        {/* Easy charm creatures */}
        <section>
          <div className="flex items-center justify-between">
            <h2 className="section-title">✨ Criaturas fáceis para charm</h2>
            <Link href="/charms" className="text-sm text-gold-soft hover:underline">
              Ranking →
            </Link>
          </div>
          <div className="card divide-y divide-gold/10 p-0">
            {easyCharm.map((item) => (
              <Link
                key={item.creature.slug}
                href={`/creatures/${item.creature.slug}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-ink-600/50"
              >
                <span className="text-sm text-parchment">
                  {item.creature.name}
                </span>
                <Pill tone="green">
                  {item.creature.charmPoints} charm · score {item.easeScore}
                </Pill>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* News placeholder */}
      <section>
        <h2 className="section-title">📰 Notícias recentes</h2>
        <div className="card text-sm text-parchment/60">
          Integração de notícias (TibiaData /news) entra na Fase 2. Por enquanto,
          confira o{" "}
          <a
            href="https://www.tibia.com/news/?subtopic=latestnews"
            target="_blank"
            rel="noreferrer"
            className="text-gold-soft hover:underline"
          >
            site oficial do Tibia
          </a>
          .
        </div>
      </section>
    </div>
  );
}

function PriceCard({
  title,
  value,
  sub,
  highlight,
}: {
  title: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}) {
  return (
    <div className={`card ${highlight ? "border-gold/60" : ""}`}>
      <div className="text-xs uppercase tracking-wide text-parchment/50">
        {title}
      </div>
      <div className="mt-1 text-2xl font-bold text-gold-soft">{value}</div>
      {sub && <div className="mt-1 text-xs text-parchment/40">{sub}</div>}
    </div>
  );
}
