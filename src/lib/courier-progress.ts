import type { BadgeVariant } from "@/components/ui/badge";
import { COURIER_NAMES, COURIER_STEPS, courierStatusVariant, type CourierStep } from "@/config/couriers";
import type { Courier } from "@/types/courier";

type CourierProgress = {
  steps: CourierStep[];
  index: number;
  label: string;
  note: string;
  variant: BadgeVariant;
};

export function courierProgress(courier: Courier, status: string | null): CourierProgress {
  const steps = COURIER_STEPS[courier];
  const key = (status ?? steps[0].statuses[0]).toLowerCase();
  const index = steps.findIndex((step) => step.statuses.includes(key));
  const step = steps[index];

  if (step?.statuses[0] === key) return { steps, index, label: step.label, note: step.note, variant: step.variant };

  return {
    steps,
    index,
    label: status ?? "Sent",
    note: `Latest update from ${COURIER_NAMES[courier]}: ${status}.`,
    variant: courierStatusVariant(status),
  };
}
