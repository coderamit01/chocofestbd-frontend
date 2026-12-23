import Link from "next/link";
import { Icon, type IconName } from "@/components/shared/icon";
import { Delta } from "./kpi-card";

export type DashKpi = {
  label: string;
  value: string;
  icon: IconName;
  change?: number | null;
  invert?: boolean;
  link?: { href: string; text: string };
};

export function DashKpiGrid({ kpis, compareLabel }: { kpis: DashKpi[]; compareLabel: string }) {
  return (
    <section aria-label="Key figures" className="grid grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[1100px]:gap-4 max-[600px]:gap-3">
      {kpis.map((kpi) => (
        <article key={kpi.label} className="flex min-w-0 flex-col gap-3 rounded-[20px] bg-card px-6 py-5 max-[600px]:p-4">
          <div className="flex items-center justify-between gap-2 text-sm text-ink-2">
            <span>{kpi.label}</span>
            <Icon name={kpi.icon} size={19} strokeWidth={1.7} className="flex-none text-ink-4" />
          </div>
          <b className="font-heading text-[30px] leading-[1.1] font-semibold tracking-[-0.02em] whitespace-nowrap text-ink tabular-nums max-[600px]:text-[23px]">
            {kpi.value}
          </b>
          <div className="flex min-h-6 items-center gap-2 text-xs whitespace-nowrap text-ink-3 max-[600px]:flex-wrap max-[600px]:whitespace-normal">
            {kpi.change !== undefined && kpi.change !== null && (
              <>
                <Delta change={kpi.change} invert={kpi.invert} />
                <span>vs previous {compareLabel}</span>
              </>
            )}
            {kpi.change === null && !kpi.link && <span>No earlier data to compare</span>}
            {kpi.link && (
              <Link href={kpi.link.href} className="text-[13px] font-medium text-brand-text hover:underline">
                {kpi.link.text}
              </Link>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
