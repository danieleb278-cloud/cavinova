// Frame ranges refer to the approved 12-frame research illustration, not a simulation.
export const mechanismStages = [
  { title: "Application", description: "Acoustic-responsive microbubbles are introduced alongside targeted skincare ingredients in a topical formulation.", frames: [0, 1], still: 0, channels: false, delivery: false },
  { title: "Acoustic Activation", description: "Ultrasound energy causes responsive microbubbles to oscillate, expanding and contracting in response to acoustic pressure.", frames: [2, 3, 4, 5, 4, 3], still: 4, channels: false, delivery: false },
  { title: "Temporary Pathways", description: "The underlying research explores how interactions between ultrasound and microbubbles can temporarily alter the skin barrier and create pathways for ingredient movement.", frames: [6], still: 6, channels: true, delivery: false },
  { title: "Ingredient Delivery", description: "Researchers investigate how these temporary pathways can facilitate the movement of topical ingredients through the skin barrier.", frames: [7, 8, 9, 10], still: 9, channels: true, delivery: true },
] as const;

export function mechanismFrame(stage: number, tick: number, moving: boolean) {
  const selected = mechanismStages[stage] ?? mechanismStages[0];
  return moving ? (selected.frames[tick % selected.frames.length] ?? selected.still) : selected.still;
}