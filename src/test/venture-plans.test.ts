import { describe, expect, it } from "vitest";
import { commercialRoadmap, openingCapital, serumFamilies } from "@/lib/venture-plans";

describe("approved Cavinova venture plans", () => {
  it("plans $90,000 opening capital", () => expect(openingCapital.total).toBe(90000));
  it("plans $60,000 from founders", () => expect(openingCapital.founders).toBe(60000));
  it("plans $30,000 from friends and family", () =>
    expect(openingCapital.friendsAndFamily).toBe(30000));
  it("reconciles the two planned capital sources", () =>
    expect(openingCapital.founders + openingCapital.friendsAndFamily).toBe(openingCapital.total));
  it("stages feasibility, pilot, manufacturing, launch and expansion over 60 months", () => {
    expect(commercialRoadmap.map((s) => s.phase)).toEqual([
      "Feasibility",
      "Professional pilot",
      "Manufacturing readiness",
      "Conditional launch",
      "Measured expansion",
    ]);
    expect(commercialRoadmap.map((s) => s.months)).toEqual([
      [1, 12],
      [13, 24],
      [25, 36],
      [37, 48],
      [49, 60],
    ]);
  });
  it("starts with three serum families, not three treatment types", () =>
    expect(serumFamilies.filter((s) => s.stage === "initial").map((s) => s.name)).toEqual([
      "Hydrate & Glow",
      "Smooth & Firm",
      "Brighten & Even Tone",
    ]));
  it("expands to five families including premium Glass Skin", () => {
    expect(serumFamilies).toHaveLength(5);
    expect(serumFamilies.filter((s) => s.stage === "future").map((s) => s.name)).toEqual([
      "Texture & Polish",
      "Glass Skin",
    ]);
    expect(serumFamilies.find((s) => s.name === "Glass Skin")?.category).toBe("Premium radiance");
  });
});
