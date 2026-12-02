import { describe, expect, it } from "vitest";
import { contactMessagePrefill, parseContactSearch } from "@/lib/contact-interest";

describe("Contact interest handoff", () => {
  it("preserves a locator ZIP with leading zeros", () => {
    expect(parseContactSearch({ interest: "locator", zip: "08901" })).toEqual({
      interest: "locator",
      zip: "08901",
    });
  });

  it("does not carry an invalid ZIP into Contact", () => {
    expect(parseContactSearch({ interest: "locator", zip: "8901" })).toEqual({
      interest: "locator",
    });
  });

  it("includes the searched ZIP in the interest message", () => {
    expect(contactMessagePrefill("locator", "08901")).toContain("ZIP 08901");
  });

  it("uses a business inquiry message for providers", () => {
    expect(contactMessagePrefill("provider")).toContain("my business");
  });
});
