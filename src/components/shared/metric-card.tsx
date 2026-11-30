import { Icon } from "@/components/shared/icon";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { TILE_TONES } from "@/config/tones";
import type { Metric } from "@/types/metric";

export function MetricCard({ label, value, icon, tone, change, note = "from last week" }: Metric) {
  const hasChange = change !== undefined && change !== null;
  const direction = !hasChange || change === 0 ? "flat" : change > 0 ? "up" : "down";

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5 max-[560px]:gap-3 max-[560px]:p-3.5">
      <div className="flex items-center gap-3 max-[560px]:gap-2">
        <span
          className={cn(
            "flex size-14 flex-none items-center justify-center rounded-[36%] max-[560px]:size-9 max-[560px]:[&_svg]:size-[18px]",
            TILE_TONES[tone]
          )}
        >
          <Icon name={icon} size={24} strokeWidth={1.8} />
        </span>
        <span className="min-w-0 text-[14.5px] text-ink-2 max-[560px]:text-[12.5px] max-[560px]:leading-tight">{label}</span>
      </div>
      <div className="flex items-end justify-between gap-2 max-[560px]:flex-col max-[560px]:items-start">
        <span className="font-heading text-stat tabular-nums max-[560px]:text-[20px]">{value}</span>
        {hasChange && (
          <span className="flex flex-col items-end gap-1 max-[560px]:flex-row max-[560px]:items-center max-[560px]:gap-1.5">
            <span
              className={cn(
                "inline-flex h-6 items-center gap-1 rounded-[7px] px-2 text-xs leading-none font-medium",
                direction === "up" && "bg-success-soft text-success",
                direction === "down" && "bg-danger-soft text-danger",
                direction === "flat" && "bg-surface-3 text-ink-2"
              )}
            >
              <Icon name={change >= 0 ? "trendUp" : "trendDown"} size={13} strokeWidth={2.2} />
              {change > 0 ? "+" : ""}
              {change}%
            </span>
            <span className="text-xs text-ink-3">{note}</span>
          </span>
        )}
      </div>
    </article>
  );
}

const METRIC_GRID_CLASS =
  "grid grid-cols-[repeat(auto-fit,minmax(min(var(--metric-min),100%),1fr))] gap-6 max-[900px]:grid-cols-2 max-[900px]:gap-3";

export function MetricGrid({ metrics, min = 220, label = "Key figures" }: { metrics: Metric[]; min?: number; label?: string }) {
  return (
    <section
      aria-label={label}
      className={METRIC_GRID_CLASS}
      style={{ "--metric-min": `${min}px` } as CSSProperties}
    >
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} />
      ))}
    </section>
  );
}

export function MetricGridSkeleton({ count = 4, min = 220 }: { count?: number; min?: number }) {
  return (
    <section className={METRIC_GRID_CLASS} style={{ "--metric-min": `${min}px` } as CSSProperties} aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex flex-col gap-4 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5 max-[560px]:gap-3 max-[560px]:p-3.5">
          <div className="flex items-center gap-3 max-[560px]:gap-2">
            <span className="skel size-14 flex-none rounded-[36%] max-[560px]:size-9" />
            <span className="skel h-3.5 w-28 rounded-[6px] max-[560px]:w-20" />
          </div>
          <span className="skel h-8 w-24 rounded-[6px] max-[560px]:h-[22px] max-[560px]:w-20" />
        </div>
      ))}
    </section>
  );
}
