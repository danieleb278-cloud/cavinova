import { describe, expect, it } from "vitest";
import { shouldShowConceptNotice } from "@/lib/disclosure";

describe("homepage-only concept notice", () => {
  it("shows the slim notice only on Home", () => {
    expect(shouldShowConceptNotice("/")).toBe(true);
    for (const pathname of [
      "/science", "/platform", "/collections", "/opportunity",
      "/investors", "/team", "/contact", "/development",
    ]) {
      expect(shouldShowConceptNotice(pathname)).toBe(false);
    }
  });
});