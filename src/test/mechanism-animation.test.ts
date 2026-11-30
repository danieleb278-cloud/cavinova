import { describe, expect, it } from "vitest";
import { mechanismFrame, mechanismStages } from "@/lib/mechanism-animation";

describe("approved four-stage research animation", () => {
  it("keeps application before acoustic exposure", () => {
    expect(mechanismStages[0].frames).toEqual([0, 1]);
    expect(mechanismStages[1].frames).toEqual([2, 3, 4, 5, 4, 3]);
  });
  it("shows temporary channels before ingredient delivery", () => {
    expect(mechanismStages[2].channels).toBe(true);
    expect(mechanismStages[2].delivery).toBe(false);
    expect(mechanismStages[2].frames).toEqual([6]);
    expect(mechanismStages[3].channels).toBe(true);
    expect(mechanismStages[3].delivery).toBe(true);
    expect(mechanismStages[3].frames).toEqual([7, 8, 9, 10]);
  });
  it("loops only within the selected stage", () => {
    expect(mechanismFrame(1, 6, true)).toBe(2);
    expect(mechanismFrame(3, 4, true)).toBe(7);
    expect(mechanismFrame(2, 100, true)).toBe(6);
  });
  it("holds representative artwork when motion is disabled", () => {
    expect([0, 1, 2, 3].map((stage) => mechanismFrame(stage, 100, false))).toEqual([0, 4, 6, 9]);
  });
});