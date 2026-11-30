import { describe, expect, it } from "vitest";
import { productReservoirs, productSerums } from "@/lib/products-presentation";

describe("proposed Products inventory", () => {
  it("pairs 30 minutes with 5 mL fill and 7 mL capacity", () => {
    expect(productReservoirs.find((option) => option.durationMinutes === 30)).toEqual({ durationMinutes: 30, volumeMl: 5, capacityMl: 7 });
  });
  it("pairs 60 minutes with 10 mL fill and 12 mL capacity", () => {
    expect(productReservoirs.find((option) => option.durationMinutes === 60)).toEqual({ durationMinutes: 60, volumeMl: 10, capacityMl: 12 });
  });
  it("keeps only the three requested initial serum families on Products", () => {
    expect(productSerums.map((serum) => serum.name)).toEqual(["Hydrate & Glow", "Smooth & Firm", "Brighten & Even Tone"]);
  });
});