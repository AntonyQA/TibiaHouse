// Charm ease ranking. ease_score = charm_points / estimated_time, adjusted by
// HP, spawn density and recommended level (lower = easier to grind).

import type { Creature } from "./types";

export interface CharmRankItem {
  creature: Creature;
  easeScore: number;
  charmPointsPerHour: number;
}

const DENSITY_FACTOR: Record<Creature["spawnDensity"], number> = {
  baixa: 0.8,
  média: 1.0,
  alta: 1.25,
};

export function easeScore(c: Creature): number {
  const base = c.charmPoints / Math.max(0.5, c.estimatedMinutesPerKill);
  const density = DENSITY_FACTOR[c.spawnDensity];
  // Penalize tanky / high-level targets slightly.
  const hpPenalty = c.hp > 2000 ? 0.85 : 1;
  const levelPenalty = c.recommendedLevel > 300 ? 0.9 : 1;
  return base * density * hpPenalty * levelPenalty;
}

export function charmPointsPerHour(c: Creature): number {
  const killsPerHour = 60 / Math.max(0.5, c.estimatedMinutesPerKill);
  return Math.round(killsPerHour * c.charmPoints);
}

export function rankForCharm(creatures: Creature[]): CharmRankItem[] {
  return creatures
    .map((creature) => ({
      creature,
      easeScore: Number(easeScore(creature).toFixed(2)),
      charmPointsPerHour: charmPointsPerHour(creature),
    }))
    .sort((a, b) => b.easeScore - a.easeScore);
}
