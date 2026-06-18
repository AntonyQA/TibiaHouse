import Link from "next/link";
import { notFound } from "next/navigation";
import { ITEMS, getItem } from "@/data/items";
import { CREATURES } from "@/data/creatures";
import {
  snapshotHistory,
  latestSnapshot,
  variationPct,
  sellAdvice,
} from "@/lib/market";
import { formatGold, formatDate } from "@/lib/format";
import { Pill } from "@/components/badges";

export function generateStaticParams() {
  return ITEMS.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = getItem(params.slug);
  return { title: item ? `${item.name} — Market — TibiaHouse` : "Item não encontrado" };
}

export default function ItemDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = getItem(params.slug);
  if (!item) notFound();

  const history = snapshotHistory(item.slug);
  const latest = latestSnapshot(item.slug);
  const variation = variationPct(item.slug);
  const advice = sellAdvice(item);

  const droppedBy = CREATURES.filter((c) =>
    c.loot.some((l) => l.toLowerCase() === item.name.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div>
        <Link href="/market" className="text-sm text-gold-soft hover:underline">
          ← Voltar para o Market
        </Link>
        <h1 className="mt-2 text-2xl text-gold-soft">{item.name}</h1>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Pill>{item.category}</Pill>
          {item.npcSell ? <Pill>NPC venda: {formatGold(item.npcSell)}</Pill> : null}
        </div>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatBox label="Buy avg" value={latest ? formatGold(latest.buyAvg) : "—"} />
        <StatBox label="Sell avg" value={latest ? formatGold(latest.sellAvg) : "—"} />
        <StatBox
          label="Variação"
          value={variation != null ? `${variation >= 0 ? "+" : ""}${variation.toFixed(1)}%` : "—"}
        />
        <StatBox label="Melhor canal" value={advice.channel === "n/a" ? "—" : advice.channel.toUpperCase()} />
      </section>

      <section className="card">
        <h2 className="section-title">💡 Vender no Market ou NPC?</h2>
        <p className="text-sm text-parchment/80">{advice.reason}</p>
      </section>

      <section>
        <h2 className="section-title">📊 Histórico de preços</h2>
        {history.length ? (
          <div className="card overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold/20 text-left text-xs uppercase tracking-wide text-parchment/50">
                  <th className="px-4 py-3">Data</th>
                  <th className="px-4 py-3 text-right">Buy avg</th>
                  <th className="px-4 py-3 text-right">Sell avg</th>
                  <th className="px-4 py-3 text-right">Confiança</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Fonte</th>
                </tr>
              </thead>
              <tbody>
                {[...history].reverse().map((s) => (
                  <tr key={s.date} className="border-b border-gold/10">
                    <td className="px-4 py-3">{formatDate(s.date).split(" ")[0]}</td>
                    <td className="px-4 py-3 text-right">{formatGold(s.buyAvg)}</td>
                    <td className="px-4 py-3 text-right">{formatGold(s.sellAvg)}</td>
                    <td className="px-4 py-3 text-right text-parchment/60">
                      {(s.confidence * 100).toFixed(0)}%
                    </td>
                    <td className="hidden px-4 py-3 text-parchment/50 sm:table-cell">
                      {s.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card text-sm text-parchment/60">
            Sem snapshots de Market para este item ainda. Importe via CSV (ver
            README) ou adicione manualmente em <code>src/data/market.json</code>.
          </div>
        )}
      </section>

      {droppedBy.length > 0 && (
        <section>
          <h2 className="section-title">🐉 Dropado por</h2>
          <div className="flex flex-wrap gap-1.5">
            {droppedBy.map((c) => (
              <Link key={c.slug} href={`/creatures/${c.slug}`}>
                <Pill tone="gold">{c.name}</Pill>
              </Link>
            ))}
          </div>
        </section>
      )}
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
