import { describe, expect, it } from "vitest";
import { reservoirOptions, isIllustrativeZip } from "@/lib/professional-workflow";

describe("proposed reservoir workflow", () => {
  it("pairs 5 mL with 30 minutes", () => {
    expect(reservoirOptions.find((option) => option.volumeMl === 5)?.durationMinutes).toBe(30);
  });
  it("pairs 10 mL with 60 minutes", () => {
    expect(reservoirOptions.find((option) => option.volumeMl === 10)?.durationMinutes).toBe(60);
  });
  it("accepts a five-digit ZIP including leading zeros", () => {
    expect(isIllustrativeZip("08901")).toBe(true);
    expect(isIllustrativeZip("8901")).toBe(false);
    expect(isIllustrativeZip("0890x")).toBe(false);
  });
});