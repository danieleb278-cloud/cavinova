/** Proposed workflow specifications, not validated device operating instructions. */
export const reservoirOptions = [
  { volumeMl: 5, durationMinutes: 30 },
  { volumeMl: 10, durationMinutes: 60 },
] as const;

export const professionalWorkflow = [
  { title: "Fill the marked reservoir", description: reservoirOptions.map(({ volumeMl, durationMinutes }) => `${volumeMl} mL for a ${durationMinutes}-minute treatment`).join("; ") + ". Fill the selected serum to the corresponding reservoir mark." },
  { title: "Add the microbubble dose", description: "Add the pre-portioned microbubble blister dose to the selected serum and mix just before use." },
  { title: "Attach to the handpiece", description: "Screw the prepared reservoir into the rear of the handpiece. The concept dispenses serum at the edge of the ultrasound plate." },
  { title: "Select serum and duration", description: "Choose the serum family and 30- or 60-minute duration on the touchscreen. The concept uses preset acoustic settings and a single start/pause control, with automatic shutoff at the selected duration." },
] as const;

export function isIllustrativeZip(value: string): boolean {
  return /^\d{5}$/.test(value.trim());
}