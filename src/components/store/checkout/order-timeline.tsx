import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import type { OrderTimelineStep } from "@/types/store-checkout";

const STATES = {
  done: {
    line: "before:bg-[#1f8a4c]",
    dot: "bg-[#1f8a4c] text-white",
    title: "text-ink",
  },
  now: {
    line: "before:bg-[#1f8a4c]",
    dot: "bg-white shadow-[inset_0_0_0_2px_var(--color-brand),0_0_0_5px_#fff1e8]",
    title: "text-ink",
  },
  todo: {
    line: "before:bg-[#eee6df]",
    dot: "bg-[#f3eee9] shadow-[inset_0_0_0_2px_#e6ddd5]",
    title: "text-[#8a7a72]",
  },
};

/** Horizontal order progress: a dot per step, joined by a line that turns green as steps complete. */
export function OrderTimeline({ steps }: { steps: OrderTimelineStep[] }) {
  return (
    <ol className="m-0 grid list-none p-0" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((step) => (
        <li
          key={step.title}
          aria-current={step.state === "now" ? "step" : undefined}
          className={cn(
            "relative flex flex-col items-center gap-1 px-1.5 text-center",
            "not-first:before:absolute not-first:before:top-[15px] not-first:before:right-[calc(50%+18px)] not-first:before:left-[calc(-50%+18px)] not-first:before:h-[3px] not-first:before:rounded-full not-first:before:content-['']",
            STATES[step.state].line,
          )}
        >
          <span className={cn("mb-1.5 flex size-8 items-center justify-center rounded-full", STATES[step.state].dot)}>
            {step.state === "done" && <Icon name="check" size={14} strokeWidth={2.4} />}
            {step.state === "now" && <span className="size-2.5 rounded-full bg-brand" />}
          </span>
          <b className={cn("font-sans text-sm leading-[1.25] font-semibold max-[900px]:text-xs", STATES[step.state].title)}>
            {step.title}
          </b>
          <small className="text-[12.5px] text-[#8a7a72] max-[900px]:text-[11px]">{step.description}</small>
        </li>
      ))}
    </ol>
  );
}
