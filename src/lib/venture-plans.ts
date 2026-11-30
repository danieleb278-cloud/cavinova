export const openingCapital = { founders: 60000, friendsAndFamily: 30000, total: 90000 } as const;
export const commercialRoadmap = [
  {
    phase: "Feasibility",
    months: [1, 12],
    goal: "Test stability, ultrasound response, delivery and skin tolerability; review IP access and regulatory requirements.",
  },
  {
    phase: "Professional pilot",
    months: [13, 24],
    goal: "If feasibility and required permissions are met, evaluate the facial workflow with independent New Jersey and regional spas.",
  },
  {
    phase: "Manufacturing readiness",
    months: [25, 36],
    goal: "Use pilot findings to plan manufacturing, qualify suppliers and validate packaging and quality processes.",
  },
  {
    phase: "Conditional launch",
    months: [37, 48],
    goal: "Target a regional introduction only after technical, safety, legal, regulatory and manufacturing requirements are met.",
  },
  {
    phase: "Measured expansion",
    months: [49, 60],
    goal: "Assess regional growth, qualified med spas and cosmetic dermatology, then chain partnerships; develop a five-family serum collection.",
  },
] as const;
export const serumFamilies = [
  {
    name: "Hydrate & Glow",
    category: "Hydration & radiance",
    image: "/images/platform/hydrate-and-glow-pump.png",
    focus: "Dryness and dehydration; a fresh, dewy-looking finish.",
    stage: "initial",
  },
  {
    name: "Smooth & Firm",
    category: "Smoothness & firmness",
    image: "/images/platform/smooth-and-firm-pump.png",
    focus: "Fine lines and loss of firmness; smoother-looking skin.",
    stage: "initial",
  },
  {
    name: "Brighten & Even Tone",
    category: "Brightness & even tone",
    image: "/images/platform/brighten-and-even-tone-pump.png",
    focus: "Dullness and uneven-looking tone; a brighter-looking finish.",
    stage: "initial",
  },
  {
    name: "Texture & Polish",
    category: "Refinement",
    focus: "A smoother-looking, refined finish.",
    stage: "future",
  },
  {
    name: "Glass Skin",
    category: "Premium radiance",
    focus: "A luminous, glass-skin-inspired finish.",
    stage: "future",
  },
] as const;
