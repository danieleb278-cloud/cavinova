export const openingCapital = { founders: 60000, friendsAndFamily: 30000, total: 90000 } as const;
export const commercialRoadmap = [
  {
    phase: "Feasibility",
    months: [1, 12],
    goal: "Evaluate formulation stability, acoustic response, ingredient delivery, tolerability, intellectual-property access and the applicable regulatory pathway.",
  },
  {
    phase: "Professional pilot",
    months: [13, 24],
    goal: "Subject to feasibility and required permissions, evaluate the integrated workflow with independent New Jersey and regional spas.",
  },
  {
    phase: "Manufacturing readiness",
    months: [25, 36],
    goal: "Develop quality processes, supplier qualification, packaging validation and a manufacturing plan informed by pilot findings.",
  },
  {
    phase: "Conditional launch",
    months: [37, 48],
    goal: "Target a regional introduction only after technical, safety, legal, regulatory and manufacturing requirements are met.",
  },
  {
    phase: "Measured expansion",
    months: [49, 60],
    goal: "Evaluate broader regional reach, qualified med spas and cosmetic dermatology, and later chain partnerships; expand the serum families toward five.",
  },
] as const;
export const serumFamilies = [
  {
    name: "Hydrate & Glow",
    category: "Hydration & radiance",
    image: "/images/platform/hydrate-and-glow-pump.png",
    focus: "Moisture, suppleness, and a dewy-looking finish.",
    stage: "initial",
  },
  {
    name: "Smooth & Firm",
    category: "Smoothness & firmness",
    image: "/images/platform/smooth-and-firm-pump.png",
    focus: "The appearance of fine lines, firmness, and texture.",
    stage: "initial",
  },
  {
    name: "Brighten & Even Tone",
    category: "Brightness & even tone",
    image: "/images/platform/brighten-and-even-tone-pump.png",
    focus: "Radiance and a more even-looking tone.",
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
    focus: "A premium family exploring a luminous, glass-skin-inspired appearance.",
    stage: "future",
  },
] as const;
