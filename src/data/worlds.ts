import type { World } from "@/lib/types";

// A small curated list including the project's focus world, Descubra.
// The full live list can be pulled from TibiaData (/v4/worlds) later.

export const WORLDS: World[] = [
  { name: "Descubra", region: "SA", pvpType: "Optional PvP", battleEye: true },
  { name: "Antica", region: "EU", pvpType: "Open PvP", battleEye: false },
  { name: "Belobra", region: "EU", pvpType: "Optional PvP", battleEye: true },
  { name: "Bona", region: "EU", pvpType: "Optional PvP", battleEye: true },
  { name: "Lutabra", region: "SA", pvpType: "Optional PvP", battleEye: true },
  { name: "Pacembra", region: "SA", pvpType: "Open PvP", battleEye: true },
  { name: "Yonabra", region: "SA", pvpType: "Open PvP", battleEye: true },
  { name: "Secura", region: "NA", pvpType: "Optional PvP", battleEye: false },
];

export const DEFAULT_WORLD = "Descubra";
