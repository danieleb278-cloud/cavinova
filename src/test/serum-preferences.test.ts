import { describe, expect, it } from "vitest";
import { suggestSerumPreferences } from "@/lib/serum-preferences";

describe("preference-based serum suggestions", () => {
  it("suggests hydration for dryness and a dewy finish", () => {
    expect(suggestSerumPreferences({ 0: 0, 1: 0 })).toEqual([0]);
  });
  it("suggests smoothness for firmness concerns and a refined finish", () => {
    expect(suggestSerumPreferences({ 0: 1, 1: 1 })).toEqual([1]);
  });
  it("suggests tone for uneven tone and an even-looking finish", () => {
    expect(suggestSerumPreferences({ 0: 2, 1: 2 })).toEqual([2]);
  });
  it("offers both families for split preferences instead of a precise score", () => {
    expect(suggestSerumPreferences({ 0: 0, 1: 2 })).toEqual([0, 2]);
  });
  it("does not infer a serum from routine context alone", () => {
    expect(suggestSerumPreferences({ 2: 1 })).toEqual([]);
  });
  it("keeps home and professional context separate from concern preferences", () => {
    expect(suggestSerumPreferences({ 0: 1, 1: 1, 2: 0 })).toEqual([1]);
    expect(suggestSerumPreferences({ 0: 1, 1: 1, 2: 1 })).toEqual([1]);
  });
  it("clears suggestions on reset and ignores invalid choices", () => {
    expect(suggestSerumPreferences({})).toEqual([]);
    expect(suggestSerumPreferences({ 0: 9, 1: -1 })).toEqual([]);
  });
});
