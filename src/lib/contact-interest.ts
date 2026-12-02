import { isIllustrativeZip } from "@/lib/professional-workflow";

const contactInterests = ["investment", "locator", "provider"] as const;

export type ContactInterest = (typeof contactInterests)[number];

export type ContactSearch = {
  interest?: ContactInterest;
  zip?: string;
};

function isContactInterest(value: unknown): value is ContactInterest {
  return typeof value === "string" && contactInterests.some((interest) => interest === value);
}

export function parseContactSearch(search: Record<string, unknown>): ContactSearch {
  const interest = isContactInterest(search["interest"]) ? search["interest"] : undefined;
  const rawZip = typeof search["zip"] === "string" ? search["zip"].trim() : "";
  const zip = interest === "locator" && isIllustrativeZip(rawZip) ? rawZip : undefined;

  return {
    ...(interest ? { interest } : {}),
    ...(zip ? { zip } : {}),
  };
}

export function contactMessagePrefill(interest: ContactInterest | undefined, zip?: string): string {
  if (interest === "locator" && zip) {
    return `I would like to register my interest in the Cavinova provider-locator concept for ZIP ${zip}. Please contact me about the academic project.`;
  }
  if (interest === "provider") {
    return "I’m interested in the Cavinova concept for my business and would like to share professional feedback and discuss potential future provider participation.";
  }
  return "";
}
