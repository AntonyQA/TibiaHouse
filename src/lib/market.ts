import type { Item, MarketPriceSnapshot } from "./types";
import { ITEMS, getItem } from "@/data/items";
import marketJson from "@/data/market.json";

const SNAPSHOTS = marketJson as MarketPriceSnapshot[];

/** Normalize an item name to a slug (matches data/items.ts slugs). */
export function nameToSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function snapshotHistory(
  itemSlug: string,
  world = "Descubra",
): MarketPriceSnapshot[] {
  return SNAPSHOTS.filter(
    (s) => s.itemSlug === itemSlug && s.world === world,
  ).sort((a, b) => a.date.localeCompare(b.date));
}

export function latestSnapshot(
  itemSlug: string,
  world = "Descubra",
): MarketPriceSnapshot | undefined {
  const h = snapshotHistory(itemSlug, world);
  return h[h.length - 1];
}

export function previousSnapshot(
  itemSlug: string,
  world = "Descubra",
): MarketPriceSnapshot | undefined {
  const h = snapshotHistory(itemSlug, world);
  return h.length >= 2 ? h[h.length - 2] : undefined;
}

/** % change of buyAvg between the last two snapshots. */
export function variationPct(itemSlug: string, world = "Descubra"): number | null {
  const latest = latestSnapshot(itemSlug, world);
  const prev = previousSnapshot(itemSlug, world);
  if (!latest || !prev || prev.buyAvg === 0) return null;
  return ((latest.buyAvg - prev.buyAvg) / prev.buyAvg) * 100;
}

export type SellChannel = "market" | "npc" | "n/a";

export interface SellAdvice {
  channel: SellChannel;
  marketBuyAvg: number | null;
  npcSell: number | null;
  bestValue: number;
  reason: string;
}

/** Should you sell on the Market or to an NPC? Compares market buy offer vs NPC. */
export function sellAdvice(item: Item, world = "Descubra"): SellAdvice {
  const snap = latestSnapshot(item.slug, world);
  const marketBuyAvg = snap?.buyAvg ?? null;
  const npcSell = item.npcSell && item.npcSell > 0 ? item.npcSell : null;

  if (marketBuyAvg == null && npcSell == null) {
    return {
      channel: "n/a",
      marketBuyAvg,
      npcSell,
      bestValue: 0,
      reason: "Sem dados de preço.",
    };
  }
  if (marketBuyAvg != null && (npcSell == null || marketBuyAvg >= npcSell)) {
    return {
      channel: "market",
      marketBuyAvg,
      npcSell,
      bestValue: marketBuyAvg,
      reason:
        npcSell != null
          ? `Market paga ~${marketBuyAvg.toLocaleString("pt-BR")} vs NPC ${npcSell.toLocaleString("pt-BR")}.`
          : "Item sem preço de NPC relevante — venda no Market.",
    };
  }
  return {
    channel: "npc",
    marketBuyAvg,
    npcSell,
    bestValue: npcSell ?? 0,
    reason:
      marketBuyAvg != null
        ? `NPC paga ${npcSell!.toLocaleString("pt-BR")} vs Market ~${marketBuyAvg.toLocaleString("pt-BR")}.`
        : "Sem oferta de compra no Market — venda no NPC.",
  };
}

/** Best realistic value of an item (max of NPC sell and market buy offer). */
export function itemBestValue(item: Item, world = "Descubra"): number {
  return sellAdvice(item, world).bestValue;
}

export interface LootValue {
  total: number;
  matched: { name: string; value: number; channel: SellChannel }[];
  unmatched: string[];
}

/** Estimate the gold value of a loot list using world prices. */
export function lootValue(lootNames: string[], world = "Descubra"): LootValue {
  const matched: LootValue["matched"] = [];
  const unmatched: string[] = [];
  let total = 0;
  for (const name of lootNames) {
    if (name.toLowerCase() === "gold coin") continue; // currency, not priced here
    const item = getItem(nameToSlug(name));
    if (!item) {
      unmatched.push(name);
      continue;
    }
    const advice = sellAdvice(item, world);
    if (advice.bestValue > 0) {
      matched.push({ name: item.name, value: advice.bestValue, channel: advice.channel });
      total += advice.bestValue;
    } else {
      unmatched.push(name);
    }
  }
  return { total, matched, unmatched };
}

export function searchItems(query: string): Item[] {
  const q = query.trim().toLowerCase();
  if (!q) return ITEMS;
  return ITEMS.filter((i) => i.name.toLowerCase().includes(q));
}

/** Items that currently have at least one market snapshot for the world. */
export function itemsWithMarketData(world = "Descubra"): Item[] {
  return ITEMS.filter((i) => latestSnapshot(i.slug, world));
}
