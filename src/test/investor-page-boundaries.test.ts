import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const investorRoute = readFileSync("src/routes/investors.tsx", "utf8");

describe("Public investor-page planning boundaries", () => {
  it("does not import archived market, pricing or financial-planning modules", () => {
    expect(investorRoute).not.toMatch(
      /from ["']@\/lib\/(?:investor-opportunity|market|economics|professional-economics|venture-plans)["']/,
    );
  });

  it("does not use the archived five-year roadmap artwork", () => {
    expect(investorRoute).not.toContain("cavinova_five_year_roadmap");
  });
});
