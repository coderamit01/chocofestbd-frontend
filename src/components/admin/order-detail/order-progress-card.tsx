import { Icon } from "@/components/shared/icon";
import { isHalted, progressIndex, progressSteps, type ProgressStep } from "@/lib/order-activity";
import { cn } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard } from "./detail-card";

const DOT: Record<ProgressStep["state"], string> = {
  current: "bg-brand text-white shadow-[0_0_0_5px_#ffe8db]",
  done: "border-2 border-brand bg-surface text-brand",
  todo: "bg-surface-2 text-ink-4",
};

export function OrderProgressCard({ order }: { order: OrderDetail }) {
  const halted = isHalted(order);
  const steps = progressSteps(order);
  const index = progressIndex(order);
  const filled = halted ? 0 : (Math.max(0, index) / (steps.length - 1)) * 100;

  return (
    <DetailCard
      title="Order progress"
      action={<span className="text-[12.5px] text-ink-3">{halted ? "Stopped" : `Step ${index + 1} of ${steps.length}`}</span>}
    >
      <div className="-my-1.5 overflow-x-auto py-1.5">
        <div className="relative min-w-130">
          <span aria-hidden="true" className="absolute top-4.5 right-[calc(100%/12)] left-[calc(100%/12)] h-[3px] rounded-[2px] bg-line">
            <span className="block h-full rounded-[2px] bg-brand" style={{ width: `${filled}%` }} />
          </span>
          <ol className="m-0 grid list-none grid-cols-6 p-0">
            {steps.map((step) => (
              <li
                key={step.label}
                aria-current={step.state === "current" ? "step" : undefined}
                className="relative flex flex-col items-center gap-1 text-center"
              >
                <span className={cn("flex size-9.5 flex-none items-center justify-center rounded-full", DOT[step.state])}>
                  <Icon name={step.icon} size={17} strokeWidth={1.8} />
                </span>
                <span className={cn("font-heading text-sm leading-[1.3] font-semibold", step.state === "todo" ? "text-ink-4" : "text-ink")}>
                  {step.label}
                </span>
                <small className="text-xs text-[#8a7f79]">{step.when}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </DetailCard>
  );
}
