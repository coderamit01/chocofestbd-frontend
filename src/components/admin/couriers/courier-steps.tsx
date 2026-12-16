import type { CourierStep } from "@/config/couriers";
import { cn } from "@/lib/utils";

export function CourierSteps({ steps, index }: { steps: CourierStep[]; index: number }) {
  return (
    <div className="grid grid-cols-4 gap-1">
      {steps.map((step, position) => {
        const done = position < index;
        const current = position === index;

        return (
          <span
            key={step.label}
            className={cn("flex flex-col gap-1.5 text-[11px] leading-[1.25]", done || current ? "text-ink" : "text-[#a3958e]", current && "font-semibold")}
          >
            <i className={cn("h-1 rounded-[2px]", done ? "bg-[#1f8a4c]" : current ? "bg-brand" : "bg-line")} />
            {step.label}
          </span>
        );
      })}
    </div>
  );
}
