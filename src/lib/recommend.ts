// Hunt recommendation engine. Pure functions so it can be unit-tested.

import type { Goal, Hunt, Vocation } from "./types";

export interface RecommendInput {
  level: number;
  vocation: Vocation;
  goal: Goal;
  hasPremium?: boolean;
  group?: "solo" | "party"; // preference
  maxWastePerHour?: number;
}

export interface RecommendedHunt {
  hunt: Hunt;
  score: number;
  reasons: string[];
}

const GOAL_LABEL: Record<Goal, string> = {
  exp: "EXP",
  profit: "profit",
  charm: "charm",
  seguranca: "segurança",
};

/**
 * Scores a single hunt for a character. Returns null when the hunt is below the
 * character's minimum level (hard filter).
 */
export function scoreHunt(
  hunt: Hunt,
  input: RecommendInput,
): RecommendedHunt | null {
  if (input.level < hunt.levelMin) return null;
  if (input.maxWastePerHour != null && hunt.wastePerHour > input.maxWastePerHour)
    return null;

  let score = 0;
  const reasons: string[] = [];

  // Level band: best when within recommended window.
  if (
    input.level >= hunt.levelRecommendedStart &&
    input.level <= hunt.levelRecommendedEnd
  ) {
    score += 40;
    reasons.push(
      `Seu level ${input.level} está na faixa recomendada (${hunt.levelRecommendedStart}-${hunt.levelRecommendedEnd}).`,
    );
  } else if (input.level > hunt.levelRecommendedEnd) {
    score += 20;
    reasons.push(
      `Você está acima da faixa recomendada — hunt tranquila para o seu level.`,
    );
  } else {
    // Above min but below recommended start.
    score += 10;
    reasons.push(
      `Você passa do level mínimo, mas ainda abaixo do ideal (${hunt.levelRecommendedStart}+).`,
    );
  }

  // Vocation match.
  if (hunt.recommendedVocations.includes(input.vocation)) {
    score += 30;
    reasons.push(`Vocação recomendada para essa hunt.`);
  } else {
    score += 5;
  }

  // Goal alignment.
  switch (input.goal) {
    case "exp":
      score += normalize(hunt.expBonusPerHour, 0, 4_000_000) * 30;
      reasons.push(
        `~${formatK(hunt.expBonusPerHour)} EXP/h com bônus — bom para o objetivo de ${GOAL_LABEL[input.goal]}.`,
      );
      break;
    case "profit":
      score += normalize(hunt.profitPerHour, -200_000, 1_500_000) * 30;
      reasons.push(
        `~${formatK(hunt.profitPerHour)} gp/h de profit — alinhado ao objetivo de ${GOAL_LABEL[input.goal]}.`,
      );
      break;
    case "charm":
      score += Math.min(hunt.recommendedCharms.length, 4) * 6;
      reasons.push(
        `${hunt.creatures.length} criaturas para farmar charm/bestiary.`,
      );
      break;
    case "seguranca":
      score += riskSafetyScore(hunt.risk) * 30;
      reasons.push(`Risco ${hunt.risk} — adequado ao objetivo de segurança.`);
      break;
  }

  // Risk penalty when close to the minimum level.
  const closeToMin = input.level < hunt.levelRecommendedStart;
  if (closeToMin && (hunt.risk === "alto" || hunt.risk === "extremo")) {
    score -= 25;
    reasons.push(
      `⚠️ Risco ${hunt.risk} e você está perto do level mínimo — cuidado.`,
    );
  }

  // Group preference.
  if (input.group) {
    const matches =
      input.group === "solo"
        ? hunt.group.includes("solo")
        : hunt.group.some((g) => g !== "solo");
    if (matches) score += 8;
  }

  // Premium gating (most good hunts are in premium areas).
  if (input.hasPremium === false) {
    score -= 5;
  }

  return { hunt, score: Math.round(score), reasons };
}

export function recommendHunts(
  hunts: Hunt[],
  input: RecommendInput,
  limit = 8,
): RecommendedHunt[] {
  return hunts
    .map((h) => scoreHunt(h, input))
    .filter((r): r is RecommendedHunt => r !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function riskSafetyScore(risk: Hunt["risk"]): number {
  switch (risk) {
    case "baixo":
      return 1;
    case "médio":
      return 0.65;
    case "alto":
      return 0.3;
    case "extremo":
      return 0.05;
  }
}

function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

function formatK(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}kk`;
  if (Math.abs(n) >= 1_000) return `${Math.round(n / 1_000)}k`;
  return `${n}`;
}
