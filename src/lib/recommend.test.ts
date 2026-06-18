import { describe, it, expect } from "vitest";
import { recommendHunts, scoreHunt } from "./recommend";
import { HUNTS } from "@/data/hunts";
import type { Hunt } from "./types";

const sampleHunt: Hunt = HUNTS.find((h) => h.slug === "werehyenas")!;

describe("scoreHunt", () => {
  it("filters out hunts below the character min level", () => {
    const res = scoreHunt(sampleHunt, {
      level: 10,
      vocation: "EK",
      goal: "exp",
    });
    expect(res).toBeNull();
  });

  it("rewards being inside the recommended level band", () => {
    const inBand = scoreHunt(sampleHunt, {
      level: 200,
      vocation: "EK",
      goal: "exp",
    });
    const belowBand = scoreHunt(sampleHunt, {
      level: 160,
      vocation: "EK",
      goal: "exp",
    });
    expect(inBand!.score).toBeGreaterThan(belowBand!.score);
  });

  it("rewards recommended vocation", () => {
    const ek = scoreHunt(sampleHunt, { level: 200, vocation: "EK", goal: "exp" });
    // Monk is not in werehyenas recommended vocations
    const monk = scoreHunt(sampleHunt, {
      level: 200,
      vocation: "Monk",
      goal: "exp",
    });
    expect(ek!.score).toBeGreaterThan(monk!.score);
  });

  it("penalizes high-risk hunts near the minimum level", () => {
    const grim = HUNTS.find((h) => h.slug === "yalahar-grim-reapers")!;
    const near = scoreHunt(grim, { level: 255, vocation: "EK", goal: "exp" });
    expect(near!.reasons.some((r) => r.includes("⚠️"))).toBe(true);
  });
});

describe("recommendHunts", () => {
  it("returns sorted results limited to N", () => {
    const res = recommendHunts(
      HUNTS,
      { level: 300, vocation: "ED", goal: "exp" },
      5,
    );
    expect(res.length).toBeLessThanOrEqual(5);
    for (let i = 1; i < res.length; i++) {
      expect(res[i - 1].score).toBeGreaterThanOrEqual(res[i].score);
    }
  });

  it("profit goal surfaces high-profit hunts near the top", () => {
    const res = recommendHunts(HUNTS, {
      level: 400,
      vocation: "RP",
      goal: "profit",
    });
    // Asura Palace is the highest-profit seed hunt.
    const topSlugs = res.slice(0, 3).map((r) => r.hunt.slug);
    expect(topSlugs).toContain("asura-palace");
  });
});
