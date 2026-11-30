import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  defaultProfessionalAssumptions,
  professionalEconomics,
  type ProfessionalAssumptions,
} from "@/lib/professional-economics";
const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
const fields: {
  key: keyof ProfessionalAssumptions;
  label: string;
  unit: string;
  max: number;
  step: number;
}[] = [
  { key: "price", label: "Service price", unit: "$ / facial", max: 10000, step: 1 },
  { key: "treatments", label: "Monthly treatments", unit: "facials / month", max: 10000, step: 1 },
  { key: "minutes", label: "Service duration", unit: "minutes / facial", max: 480, step: 1 },
  {
    key: "consumablesPerTreatment",
    label: "Consumables cost",
    unit: "$ / facial · your assumption",
    max: 10000,
    step: 1,
  },
  {
    key: "laborPerHour",
    label: "Labor cost",
    unit: "$ / hour · your assumption",
    max: 10000,
    step: 1,
  },
  {
    key: "monthlyOverhead",
    label: "Allocated overhead",
    unit: "$ / month · your assumption",
    max: 1000000,
    step: 1,
  },
  {
    key: "equipmentPurchase",
    label: "Equipment purchase cost",
    unit: "$ · your assumption, not a quoted price",
    max: 10000000,
    step: 1,
  },
];
export function ProfessionalCalculator() {
  const [assumptions, setAssumptions] = useState<ProfessionalAssumptions>({
    ...defaultProfessionalAssumptions,
  });
  const result = professionalEconomics(assumptions);
  return (
    <div className="mt-8 grid gap-10 border-y py-8 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ key, label, unit, max, step }) => (
            <div key={key}>
              <label htmlFor={`economics-${key}`} className="block text-sm font-semibold">
                {label}
              </label>
              <input
                id={`economics-${key}`}
                type="number"
                min={0}
                max={max}
                step={step}
                value={assumptions[key] ?? ""}
                placeholder="Enter your estimate"
                aria-describedby={`economics-${key}-unit`}
                className="mt-2 w-full rounded-md border bg-card px-3 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onChange={(event) => {
                  const value = event.target.value === "" ? null : Number(event.target.value);
                  if (value !== null && (!Number.isFinite(value) || value < 0 || value > max))
                    return;
                  setAssumptions((current) => ({
                    ...current,
                    [key]: value ?? (["price", "treatments", "minutes"].includes(key) ? 0 : null),
                  }));
                }}
              />
              <p id={`economics-${key}-unit`} className="mt-1 text-xs text-muted-foreground">
                {unit}
              </p>
            </div>
          ))}
        </div>
        <Button
          variant="ghost"
          onClick={() => setAssumptions({ ...defaultProfessionalAssumptions })}
          className="mt-5"
        >
          <RotateCcw aria-hidden /> Reset assumptions
        </Button>
      </div>
      <div className="bg-secondary/40 p-6" aria-live="polite" aria-atomic="true">
        <dl className="divide-y">
          <div className="pb-6">
            <dt className="text-sm">Monthly gross service revenue</dt>
            <dd className="mt-2 font-serif text-5xl" data-testid="gross-revenue">
              {currency(result.grossRevenue)}
            </dd>
            <dd className="mt-2 text-xs text-muted-foreground">
              Before costs. Based on your inputs—not a forecast.
            </dd>
          </div>
          <div className="py-5">
            <dt className="text-sm">Monthly contribution after entered costs</dt>
            <dd className="mt-2 font-serif text-3xl" data-testid="contribution">
              {result.contribution === null ? "Enter your costs" : currency(result.contribution)}
            </dd>
            <dd className="mt-2 text-xs text-muted-foreground">
              Revenue minus entered supplies, labor and overhead. Not net profit; taxes, financing
              and other costs are excluded.
            </dd>
          </div>
          <div className="py-5">
            <dt className="text-sm">Simple equipment purchase payback</dt>
            <dd className="mt-2 font-serif text-3xl" data-testid="payback">
              {result.paybackMonths === null
                ? "Enter equipment and costs"
                : `${result.paybackMonths.toFixed(1)} months`}
            </dd>
            <dd className="mt-2 text-xs text-muted-foreground">
              Equipment cost ÷ positive monthly contribution. Requires all cost inputs and assumes
              steady volume and costs—not guaranteed payback.
            </dd>
          </div>
          <div className="pt-5">
            <dt className="text-sm">Monthly service time</dt>
            <dd className="mt-1 font-semibold">{result.serviceHours.toFixed(1)} hours</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
