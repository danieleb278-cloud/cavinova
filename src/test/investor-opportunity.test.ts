import { describe, expect, it } from "vitest";
import { investorMarketEstimate } from "@/lib/investor-opportunity";

describe("Investor market estimate", () => {
  it("uses the company estimate of approximately 35,500 U.S. professional aesthetic locations", () => {
    expect(investorMarketEstimate.usProfessionalAestheticLocations).toBe(35500);
  });
});