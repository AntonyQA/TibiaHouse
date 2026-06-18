// Skill calculator.
//
// Model (community-standard, TibiaWiki "Formulae"):
//   - Weapon/shielding/fist skills: points to advance from skill s -> s+1 is
//       points(s) = base * factor^(s - 11)
//     where `base` depends on the skill and `factor` on the vocation+skill.
//   - Magic level: mana to advance from ML m -> m+1 is
//       mana(m) = 1600 * factor^m
//     where `factor` ∈ { mage 1.1, paladin 1.4, knight 3.0 }.
//
// Constants are kept in editable tables so they can be tuned as the meta/rates
// change. Results are presented as estimates.

import type { Vocation } from "./types";

export type SkillKind =
  | "magic"
  | "fist"
  | "club"
  | "sword"
  | "axe"
  | "distance"
  | "shielding";

export const SKILL_LABELS: Record<SkillKind, string> = {
  magic: "Magic Level",
  fist: "Fist Fighting",
  club: "Club Fighting",
  sword: "Sword Fighting",
  axe: "Axe Fighting",
  distance: "Distance Fighting",
  shielding: "Shielding",
};

// Base point cost per skill (melee skills share the same base).
const SKILL_BASE: Record<Exclude<SkillKind, "magic">, number> = {
  fist: 50,
  club: 50,
  sword: 50,
  axe: 50,
  distance: 25,
  shielding: 100,
};

// Vocation factor per skill. Lower = trains faster (vocation's main skill).
const MELEE_FACTOR: Record<Vocation, number> = {
  EK: 1.1,
  RP: 1.2,
  MS: 2.0,
  ED: 2.0,
  Monk: 1.1,
};

const DISTANCE_FACTOR: Record<Vocation, number> = {
  EK: 1.2,
  RP: 1.1,
  MS: 2.0,
  ED: 2.0,
  Monk: 1.2,
};

const SHIELDING_FACTOR: Record<Vocation, number> = {
  EK: 1.1,
  RP: 1.1,
  MS: 1.5,
  ED: 1.5,
  Monk: 1.1,
};

// Magic level mana factor per vocation.
const MAGIC_FACTOR: Record<Vocation, number> = {
  EK: 3.0,
  RP: 1.4,
  MS: 1.1,
  ED: 1.1,
  Monk: 1.1,
};

function skillFactor(skill: SkillKind, vocation: Vocation): number {
  switch (skill) {
    case "distance":
      return DISTANCE_FACTOR[vocation];
    case "shielding":
      return SHIELDING_FACTOR[vocation];
    case "magic":
      return MAGIC_FACTOR[vocation];
    default:
      return MELEE_FACTOR[vocation];
  }
}

/** Points (hits) to advance a weapon/shielding skill from level s to s+1. */
export function pointsToAdvanceSkill(
  skill: Exclude<SkillKind, "magic">,
  vocation: Vocation,
  s: number,
): number {
  const base = SKILL_BASE[skill];
  const factor = skillFactor(skill, vocation);
  return base * Math.pow(factor, s - 11);
}

/** Mana to advance magic level from m to m+1. */
export function manaToAdvanceMagic(vocation: Vocation, m: number): number {
  return 1600 * Math.pow(MAGIC_FACTOR[vocation], m);
}

export interface SkillCalcInput {
  skill: SkillKind;
  vocation: Vocation;
  currentSkill: number;
  targetSkill: number;
  loyaltyBonusPercent?: number; // up to ~5% extra skill gain
  doubleSkill?: boolean; // event: doubles gain
  // Exercise weapons modeling
  exerciseWeaponPointsEach?: number; // points (or mana) a single weapon provides
  // Training modeling (training weapon on a dummy): points per second
  pointsPerSecond?: number;
}

export interface SkillCalcResult {
  isMagic: boolean;
  rawPointsNeeded: number; // hits for skills, mana for magic
  effectivePointsNeeded: number; // after loyalty + double skill
  exerciseWeaponsNeeded: number | null;
  estimatedHours: number | null;
  percentRemaining: number; // how far from target, as %
  doubleSkillSaves: number; // points saved if double skill enabled vs not
}

export function calcSkill(input: SkillCalcInput): SkillCalcResult {
  const isMagic = input.skill === "magic";
  const start = Math.floor(input.currentSkill);
  const target = Math.floor(input.targetSkill);

  let rawPointsNeeded = 0;
  for (let s = start; s < target; s++) {
    rawPointsNeeded += isMagic
      ? manaToAdvanceMagic(input.vocation, s)
      : pointsToAdvanceSkill(
          input.skill as Exclude<SkillKind, "magic">,
          input.vocation,
          s,
        );
  }

  const loyalty = 1 + (input.loyaltyBonusPercent ?? 0) / 100;
  const doubleMult = input.doubleSkill ? 2 : 1;
  const gainMultiplier = loyalty * doubleMult;
  const effectivePointsNeeded = rawPointsNeeded / gainMultiplier;

  const exerciseWeaponsNeeded =
    input.exerciseWeaponPointsEach && input.exerciseWeaponPointsEach > 0
      ? Math.ceil(effectivePointsNeeded / input.exerciseWeaponPointsEach)
      : null;

  const estimatedHours =
    input.pointsPerSecond && input.pointsPerSecond > 0
      ? effectivePointsNeeded / input.pointsPerSecond / 3600
      : null;

  // Progress toward target expressed as a percentage of total points needed.
  const percentRemaining = target > start ? 100 : 0;

  const withoutDouble = rawPointsNeeded / loyalty;
  const doubleSkillSaves = input.doubleSkill
    ? withoutDouble - effectivePointsNeeded
    : 0;

  return {
    isMagic,
    rawPointsNeeded,
    effectivePointsNeeded,
    exerciseWeaponsNeeded,
    estimatedHours,
    percentRemaining,
    doubleSkillSaves,
  };
}
