import { describe, it, expect } from "vitest";
import { calcSkill, manaToAdvanceMagic, pointsToAdvanceSkill } from "./skills";

describe("skill point formulas", () => {
  it("knight magic level costs much more mana than a mage", () => {
    const mage = manaToAdvanceMagic("MS", 5);
    const knight = manaToAdvanceMagic("EK", 5);
    expect(knight).toBeGreaterThan(mage);
  });

  it("knight advances melee faster than a mage", () => {
    const knight = pointsToAdvanceSkill("sword", "EK", 80);
    const mage = pointsToAdvanceSkill("sword", "MS", 80);
    expect(knight).toBeLessThan(mage);
  });
});

describe("calcSkill", () => {
  it("double skill halves the effective points", () => {
    const base = calcSkill({
      skill: "axe",
      vocation: "EK",
      currentSkill: 80,
      targetSkill: 90,
    });
    const doubled = calcSkill({
      skill: "axe",
      vocation: "EK",
      currentSkill: 80,
      targetSkill: 90,
      doubleSkill: true,
    });
    expect(doubled.effectivePointsNeeded).toBeCloseTo(
      base.effectivePointsNeeded / 2,
      3,
    );
  });

  it("computes exercise weapons needed when points-per-weapon given", () => {
    const res = calcSkill({
      skill: "magic",
      vocation: "MS",
      currentSkill: 0,
      targetSkill: 10,
      exerciseWeaponPointsEach: 100_000,
    });
    expect(res.isMagic).toBe(true);
    expect(res.rawPointsNeeded).toBeGreaterThan(0);
    expect(res.exerciseWeaponsNeeded).toBeGreaterThan(0);
  });

  it("loyalty reduces effective points needed", () => {
    const noLoyalty = calcSkill({
      skill: "distance",
      vocation: "RP",
      currentSkill: 90,
      targetSkill: 100,
    });
    const withLoyalty = calcSkill({
      skill: "distance",
      vocation: "RP",
      currentSkill: 90,
      targetSkill: 100,
      loyaltyBonusPercent: 5,
    });
    expect(withLoyalty.effectivePointsNeeded).toBeLessThan(
      noLoyalty.effectivePointsNeeded,
    );
  });
});
