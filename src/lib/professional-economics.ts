export const proposedService = { price: 129, minutes: 30, matureMonthlyTreatments: 25 } as const;
export interface ProfessionalAssumptions {
  price: number;
  treatments: number;
  minutes: number;
  consumablesPerTreatment: number | null;
  laborPerHour: number | null;
  monthlyOverhead: number | null;
  equipmentPurchase: number | null;
}
export const defaultProfessionalAssumptions: ProfessionalAssumptions = {
  price: proposedService.price,
  treatments: proposedService.matureMonthlyTreatments,
  minutes: proposedService.minutes,
  consumablesPerTreatment: null,
  laborPerHour: null,
  monthlyOverhead: null,
  equipmentPurchase: null,
};
export function professionalEconomics(a: ProfessionalAssumptions) {
  const nonnegative = (n: number) => Number.isFinite(n) && n >= 0;
  if (![a.price, a.treatments, a.minutes].every(nonnegative))
    throw new Error("Use nonnegative, finite assumptions.");
  for (const n of [
    a.consumablesPerTreatment,
    a.laborPerHour,
    a.monthlyOverhead,
    a.equipmentPurchase,
  ]) {
    if (n !== null && !nonnegative(n)) throw new Error("Use nonnegative, finite costs.");
  }
  const grossRevenue = a.price * a.treatments;
  const serviceHours = (a.minutes * a.treatments) / 60;
  const contribution =
    a.consumablesPerTreatment !== null && a.laborPerHour !== null && a.monthlyOverhead !== null
      ? grossRevenue -
        a.consumablesPerTreatment * a.treatments -
        a.laborPerHour * serviceHours -
        a.monthlyOverhead
      : null;
  const paybackMonths =
    contribution !== null &&
    contribution > 0 &&
    a.equipmentPurchase !== null &&
    a.equipmentPurchase > 0
      ? a.equipmentPurchase / contribution
      : null;
  return { grossRevenue, serviceHours, contribution, paybackMonths };
}
