import { describe, expect, it } from "vitest";
import {
  defaultProfessionalAssumptions,
  professionalEconomics,
  proposedService,
} from "@/lib/professional-economics";

describe("approved professional planning assumptions", () => {
  it("starts with the proposed $129 service", () => expect(proposedService.price).toBe(129));
  it("starts with a 30-minute service", () => expect(proposedService.minutes).toBe(30));
  it("starts with 25 mature monthly treatments", () =>
    expect(proposedService.matureMonthlyTreatments).toBe(25));
  it("separates $3,225 gross revenue from unknown contribution", () => {
    const result = professionalEconomics(defaultProfessionalAssumptions);
    expect(result.grossRevenue).toBe(3225);
    expect(result.contribution).toBeNull();
    expect(result.paybackMonths).toBeNull();
    expect(result.serviceHours).toBe(12.5);
  });
  it("uses visitor costs and contribution, not revenue, for purchase payback", () => {
    const result = professionalEconomics({
      ...defaultProfessionalAssumptions,
      consumablesPerTreatment: 10,
      laborPerHour: 40,
      monthlyOverhead: 100,
      equipmentPurchase: 9500,
    });
    expect(result.grossRevenue).toBe(3225);
    expect(result.contribution).toBe(2375);
    expect(result.paybackMonths).toBe(4);
  });
  it("does not produce payback for a loss-making service", () => {
    const result = professionalEconomics({
      ...defaultProfessionalAssumptions,
      consumablesPerTreatment: 150,
      laborPerHour: 40,
      monthlyOverhead: 100,
      equipmentPurchase: 9500,
    });
    expect(result.contribution).toBe(-1125);
    expect(result.paybackMonths).toBeNull();
  });
  it("does not infer an equipment cost when it is missing", () => {
    expect(
      professionalEconomics({
        ...defaultProfessionalAssumptions,
        consumablesPerTreatment: 0,
        laborPerHour: 0,
        monthlyOverhead: 0,
      }).paybackMonths,
    ).toBeNull();
  });
  it("does not produce payback at zero volume or zero equipment cost", () => {
    expect(
      professionalEconomics({
        ...defaultProfessionalAssumptions,
        treatments: 0,
        consumablesPerTreatment: 0,
        laborPerHour: 0,
        monthlyOverhead: 0,
        equipmentPurchase: 9000,
      }).paybackMonths,
    ).toBeNull();
    expect(
      professionalEconomics({
        ...defaultProfessionalAssumptions,
        consumablesPerTreatment: 0,
        laborPerHour: 0,
        monthlyOverhead: 0,
        equipmentPurchase: 0,
      }).paybackMonths,
    ).toBeNull();
  });
  it("rejects invalid negative or nonfinite assumptions", () => {
    expect(() => professionalEconomics({ ...defaultProfessionalAssumptions, price: -1 })).toThrow();
    expect(() =>
      professionalEconomics({ ...defaultProfessionalAssumptions, laborPerHour: Infinity }),
    ).toThrow();
  });
});
