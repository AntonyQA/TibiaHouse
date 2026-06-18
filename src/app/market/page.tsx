import { ITEMS } from "@/data/items";
import {
  latestSnapshot,
  variationPct,
  sellAdvice,
} from "@/lib/market";
import { MarketExplorer, type MarketRow } from "@/components/MarketExplorer";

export const metadata = { title: "Market — TibiaHouse" };

export default function MarketPage() {
  const rows: MarketRow[] = ITEMS.map((item) => {
    const snap = latestSnapshot(item.slug);
    const advice = sellAdvice(item);
    return {
      slug: item.slug,
      name: item.name,
      category: item.category,
      buyAvg: snap?.buyAvg ?? null,
      sellAvg: snap?.sellAvg ?? null,
      variation: variationPct(item.slug),
      channel: advice.channel,
      bestValue: advice.bestValue,
      npcSell: item.npcSell ?? null,
      date: snap?.date ?? null,
    };
  });

  return (
    <div>
      <h1 className="mb-1 text-2xl text-gold-soft">Market — Descubra</h1>
      <p className="mb-5 max-w-2xl text-sm text-parchment/60">
        Preço médio de compra/venda no Market, variação e onde vale mais vender
        (Market vs NPC). Sem API oficial de market: preços são snapshots manuais —
        atualize via import CSV (ver README).
      </p>
      <MarketExplorer rows={rows} />
    </div>
  );
}
