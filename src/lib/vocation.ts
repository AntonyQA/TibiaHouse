import type { Vocation } from "./types";

/** Normalize any Tibia vocation string (promoted or not) to our enum. */
export function normalizeVocation(raw: string | undefined | null): Vocation | null {
  if (!raw) return null;
  const v = raw.toLowerCase();
  if (v.includes("knight")) return "EK";
  if (v.includes("paladin")) return "RP";
  if (v.includes("sorcerer")) return "MS";
  if (v.includes("druid")) return "ED";
  if (v.includes("monk")) return "Monk";
  return null;
}
