// EXP calculator using the official Tibia experience formula.
// Cumulative experience required to *reach* level L:
//   exp(L) = (50/3) * (L^3 - 6L^2 + 17L - 12)
// Source: TibiaWiki "Experience Formula". Verified: lvl 2 = 100, lvl 8 = 4200.

export function expToReachLevel(level: number): number {
  if (level <= 1) return 0;
  const L = Math.floor(level);
  return (50 / 3) * (L * L * L - 6 * L * L + 17 * L - 12);
}

export function expBetweenLevels(from: number, to: number): number {
  return Math.max(0, expToReachLevel(to) - expToReachLevel(from));
}

export interface ExpCalcInput {
  currentLevel: number;
  targetLevel: number;
  currentExp?: number; // optional absolute exp; if omitted, assumes start of currentLevel
  rawExpPerHour: number;
  hoursPerDay: number;
  // Multiplicative bonuses (as percentages, e.g. 50 = +50%)
  staminaBonus?: number; // green stamina = +50%
  xpBoost?: number; // xp boost (store) = +50%
  doubleXpEvent?: boolean; // server double xp = +100%
  preyBonus?: number; // prey % bonus on a creature, applied broadly
  eventBonus?: number; // misc event bonus %
}

export interface ExpCalcRow {
  level: number;
  expForThisLevel: number;
  cumulativeExp: number;
  hoursAtThisLevel: number;
}

export interface ExpCalcResult {
  expRemaining: number;
  effectiveExpPerHour: number;
  totalBonusPercent: number;
  hoursNeeded: number;
  daysNeeded: number;
  // Scenario comparisons
  hoursWithDoubleXp: number;
  hoursWithXpBoost: number;
  perLevelTable: ExpCalcRow[];
}

export function totalBonusMultiplier(input: ExpCalcInput): number {
  const pct =
    (input.staminaBonus ?? 0) +
    (input.xpBoost ?? 0) +
    (input.doubleXpEvent ? 100 : 0) +
    (input.preyBonus ?? 0) +
    (input.eventBonus ?? 0);
  return 1 + pct / 100;
}

export function calcExp(input: ExpCalcInput): ExpCalcResult {
  const startCumulative =
    input.currentExp != null
      ? input.currentExp
      : expToReachLevel(input.currentLevel);
  const targetCumulative = expToReachLevel(input.targetLevel);
  const expRemaining = Math.max(0, targetCumulative - startCumulative);

  const multiplier = totalBonusMultiplier(input);
  const totalBonusPercent = (multiplier - 1) * 100;
  const effectiveExpPerHour = Math.max(1, input.rawExpPerHour * multiplier);

  const hoursNeeded = expRemaining / effectiveExpPerHour;
  const daysNeeded =
    input.hoursPerDay > 0 ? hoursNeeded / input.hoursPerDay : Infinity;

  const baseRaw = Math.max(1, input.rawExpPerHour);
  const hoursWithDoubleXp = expRemaining / (baseRaw * 2);
  const hoursWithXpBoost = expRemaining / (baseRaw * 1.5);

  // Per-level breakdown
  const perLevelTable: ExpCalcRow[] = [];
  let cumulative = 0;
  for (
    let lvl = Math.floor(input.currentLevel);
    lvl < Math.floor(input.targetLevel);
    lvl++
  ) {
    const expForThisLevel = expBetweenLevels(lvl, lvl + 1);
    cumulative += expForThisLevel;
    perLevelTable.push({
      level: lvl + 1,
      expForThisLevel,
      cumulativeExp: cumulative,
      hoursAtThisLevel: expForThisLevel / effectiveExpPerHour,
    });
  }

  return {
    expRemaining,
    effectiveExpPerHour,
    totalBonusPercent,
    hoursNeeded,
    daysNeeded,
    hoursWithDoubleXp,
    hoursWithXpBoost,
    perLevelTable,
  };
}
