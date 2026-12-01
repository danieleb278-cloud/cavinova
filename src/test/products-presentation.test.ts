import { describe, expect, it } from "vitest";
import { productHomeCollections, productReservoirs, productSerums } from "@/lib/products-presentation";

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
  it("gives each home collection its own approved photo", () => {
    expect(productHomeCollections.map((family) => family.name)).toEqual(["Hydrate & Glow", "Smooth & Firm", "Brighten & Even Tone"]);
    const images = productHomeCollections.map((family) => family.image);
    expect(new Set(images).size).toBe(3);
    for (const image of images) expect(image).toMatch(/^\/__l5e\/assets-v1\/.+\.webp$/);
  });
});