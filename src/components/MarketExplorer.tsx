"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pill } from "./badges";
import { formatGold } from "@/lib/format";

export interface MarketRow {
  slug: string;
  name: string;
  category: string;
  buyAvg: number | null;
  sellAvg: number | null;
  variation: number | null;
  channel: "market" | "npc" | "n/a";
  bestValue: number;
  npcSell: number | null;
  date: string | null;
}

type SortKey = "value" | "variation" | "name";

const CHANNEL_LABEL: Record<MarketRow["channel"], string> = {
  market: "Market",
  npc: "NPC",
  "n/a": "—",
};

export function MarketExplorer({ rows }: { rows: MarketRow[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("value");
  const [onlyMarket, setOnlyMarket] = useState(false);

  const filtered = useMemo(() => {
    return rows
      .filter((r) => (query ? r.name.toLowerCase().includes(query.toLowerCase()) : true))
      .filter((r) => (onlyMarket ? r.buyAvg != null : true))
      .sort((a, b) => {
        if (sort === "value") return b.bestValue - a.bestValue;
        if (sort === "variation") return (b.variation ?? -999) - (a.variation ?? -999);
        return a.name.localeCompare(b.name);
      });
  }, [rows, query, sort, onlyMarket]);

  return (
    <div>
      <div className="card mb-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="label">Buscar item</label>
          <input
            className="input"
            placeholder="Ex.: rope belt, pearl…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Ordenar por</label>
          <select
            className="input"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="value">Maior valor</option>
            <option value="variation">Variação</option>
            <option value="name">Nome (A-Z)</option>
          </select>
        </div>
        <label className="flex items-end gap-2 pb-2 text-sm text-parchment/80">
          <input
            type="checkbox"
            checked={onlyMarket}
            onChange={(e) => setOnlyMarket(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          Só com preço de Market
        </label>
      </div>

      <p className="mb-3 text-xs text-parchment/50">{filtered.length} item(ns)</p>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gold/20 text-left text-xs uppercase tracking-wide text-parchment/50">
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3 text-right">Buy avg</th>
              <th className="px-4 py-3 text-right">Sell avg</th>
              <th className="px-4 py-3 text-right">Variação</th>
              <th className="px-4 py-3 text-right">Vender em</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.slug} className="border-b border-gold/10 hover:bg-ink-600/40">
                <td className="px-4 py-3">
                  <Link
                    href={`/market/${r.slug}`}
                    className="text-gold-soft hover:underline"
                  >
                    {r.name}
                  </Link>
                  <span className="ml-2 text-[10px] text-parchment/40">
                    {r.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {r.buyAvg != null ? formatGold(r.buyAvg) : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  {r.sellAvg != null ? formatGold(r.sellAvg) : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  {r.variation != null ? (
                    <span
                      className={
                        r.variation > 0
                          ? "text-emerald-300"
                          : r.variation < 0
                            ? "text-red-300"
                            : "text-parchment/60"
                      }
                    >
                      {r.variation >= 0 ? "+" : ""}
                      {r.variation.toFixed(1)}%
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Pill tone={r.channel === "market" ? "gold" : "neutral"}>
                    {CHANNEL_LABEL[r.channel]}
                  </Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
