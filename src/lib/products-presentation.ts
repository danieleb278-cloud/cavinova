import { reservoirOptions } from "@/lib/professional-workflow";
import { serumFamilies } from "@/lib/venture-plans";

// Products-only proposed capacity options; existing workflow remains unchanged.
export const productReservoirs = reservoirOptions.map((option) => ({
  ...option,
  capacityMl: option.durationMinutes === 30 ? 7 : 12,
}));

export const productSerums = serumFamilies.filter((family) => family.stage === "initial").map((family) => ({
  ...family,
  goal: family.name === "Hydrate & Glow"
    ? "Moisture and radiant-looking skin."
    : family.name === "Smooth & Firm"
      ? "Smoother, plumper, firmer-looking skin."
      : "Dullness and uneven-looking tone.",
}));