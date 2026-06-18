import { describe, it, expect } from "vitest";
import { expToReachLevel, expBetweenLevels, calcExp } from "./exp";

describe("exp formula", () => {
  it("matches known Tibia values", () => {
    expect(expToReachLevel(1)).toBe(0);
    expect(expToReachLevel(2)).toBe(100);
    expect(expToReachLevel(8)).toBe(4200);
  });

  it("computes exp between levels", () => {
    expect(expBetweenLevels(1, 2)).toBe(100);
    expect(expBetweenLevels(7, 8)).toBe(expToReachLevel(8) - expToReachLevel(7));
  });
});

describe("calcExp", () => {
  it("applies bonuses multiplicatively and computes hours", () => {
    const res = calcExp({
      currentLevel: 100,
      targetLevel: 101,
      rawExpPerHour: 1_000_000,
      hoursPerDay: 4,
      staminaBonus: 50,
      xpBoost: 50,
    });
    expect(res.totalBonusPercent).toBeCloseTo(100, 5);
    expect(res.effectiveExpPerHour).toBeCloseTo(2_000_000, 5);
    expect(res.expRemaining).toBe(expBetweenLevels(100, 101));
    expect(res.hoursNeeded).toBeGreaterThan(0);
  });

  it("builds a per-level table of the right length", () => {
    const res = calcExp({
      currentLevel: 50,
      targetLevel: 55,
      rawExpPerHour: 500_000,
      hoursPerDay: 2,
    });
    expect(res.perLevelTable).toHaveLength(5);
    expect(res.perLevelTable[0].level).toBe(51);
    expect(res.perLevelTable[4].level).toBe(55);
  });

  it("double xp scenario is faster than raw", () => {
    const res = calcExp({
      currentLevel: 200,
      targetLevel: 210,
      rawExpPerHour: 2_000_000,
      hoursPerDay: 5,
    });
    expect(res.hoursWithDoubleXp).toBeLessThan(res.hoursNeeded);
  });
});
