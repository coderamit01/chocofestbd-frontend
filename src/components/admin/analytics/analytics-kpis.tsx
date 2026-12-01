import { Icon } from "@/components/shared/icon";
import { ANALYTICS_KPIS } from "@/config/analytics";
import { TILE_TONES } from "@/config/tones";
import { formatKpi, kpiChange } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { AnalyticsKpi } from "@/types/analytics";

type AnalyticsKpisProps = { kpis: AnalyticsKpi[]; range: number; currency?: string };

export function AnalyticsKpis({ kpis, range, currency }: AnalyticsKpisProps) {
  return (
    <section aria-label="Key figures" className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 max-[560px]:grid-cols-2 max-[560px]:gap-3">
      {kpis.map((kpi) => {
        const meta = ANALYTICS_KPIS[kpi.key];
        if (!meta) return null;
        const change = kpiChange(kpi.value, kpi.previous);
        const flat = change === null || Math.abs(change) < 0.005;
        const good = !flat && (meta.invert ? change < 0 : change > 0);

        return (
          <article key={kpi.key} className="flex min-w-0 flex-col gap-2 rounded-xl bg-card px-5 py-4.5 max-[560px]:p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-ink-3">{meta.label}</span>
              <span className={cn("flex size-[34px] flex-none items-center justify-center rounded-[36%]", TILE_TONES[meta.tone])}>
                <Icon name={meta.icon} size={16} strokeWidth={1.8} />
              </span>
            </div>
            <b className="font-heading text-[28px] leading-[1.1] font-bold text-ink tabular-nums max-[700px]:text-2xl">
              {formatKpi(kpi.value, meta.format, currency)}
            </b>
            <span className={cn("text-[13px] font-semibold", flat ? "text-[#8a7f79]" : good ? "text-[#1f8a4c]" : "text-[#c43425]")}>
              {change === null ? "—" : `${change > 0 ? "▲ " : change < 0 ? "▼ " : ""}${Math.abs(change * 100).toFixed(1)}%`}
              <span className="ml-1 text-xs font-normal text-ink-3">vs previous {range} days</span>
            </span>
          </article>
        );
      })}
    </section>
  );
}
