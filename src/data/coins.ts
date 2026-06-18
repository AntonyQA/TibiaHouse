import type { TibiaCoinSnapshot } from "@/lib/types";

// Tibia Coin price history for Descubra. There is no official market API, so
// these are MANUAL snapshots — update them from the in-game Market / community
// sources via the (future) admin panel. Prices are gold per Tibia Coin bundle.
//
// "gp per 1 TC" can be derived as goldPer25 / 25, etc.

export const TIBIA_COIN_HISTORY: TibiaCoinSnapshot[] = [
  {
    world: "Descubra",
    date: "2026-06-10",
    goldPer25: 1_050_000,
    goldPer50: 2_100_000,
    goldPer100: 4_200_000,
    goldPer250: 10_500_000,
    source: "Manual (Market in-game)",
  },
  {
    world: "Descubra",
    date: "2026-06-13",
    goldPer25: 1_075_000,
    goldPer50: 2_150_000,
    goldPer100: 4_300_000,
    goldPer250: 10_750_000,
    source: "Manual (Market in-game)",
  },
  {
    world: "Descubra",
    date: "2026-06-17",
    goldPer25: 1_100_000,
    goldPer50: 2_200_000,
    goldPer100: 4_400_000,
    goldPer250: 11_000_000,
    source: "Manual (Market in-game)",
  },
];

export function latestCoinSnapshot(world = "Descubra"): TibiaCoinSnapshot | undefined {
  return [...TIBIA_COIN_HISTORY]
    .filter((s) => s.world === world)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function coinHistory(world = "Descubra"): TibiaCoinSnapshot[] {
  return [...TIBIA_COIN_HISTORY]
    .filter((s) => s.world === world)
    .sort((a, b) => a.date.localeCompare(b.date));
}
