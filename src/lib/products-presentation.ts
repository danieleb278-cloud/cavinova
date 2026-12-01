import { reservoirOptions } from "@/lib/professional-workflow";
import { serumFamilies } from "@/lib/venture-plans";
import hydrateGlowHome from "@/assets/cavinova-hydrate-glow-home-duo.webp.asset.json";
import smoothFirmHome from "@/assets/cavinova-smooth-firm-home-duo.webp.asset.json";
import brightenHome from "@/assets/cavinova-brighten-even-tone-home-duo.webp.asset.json";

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

// Approved home-care photography, one pair per initial family.
export const productHomeCollections = productSerums.map((family) => ({
  ...family,
  image:
    family.name === "Hydrate & Glow"
      ? hydrateGlowHome.url
      : family.name === "Smooth & Firm"
        ? smoothFirmHome.url
        : brightenHome.url,
}));
