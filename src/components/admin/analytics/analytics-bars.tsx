import { ANALYTICS_SWATCHES } from "@/config/analytics";
import { formatCount, formatPercent } from "@/lib/analytics";
import type { AnalyticsShare } from "@/types/analytics";
import { AnalyticsCard, CardHeading } from "./analytics-card";

const swatch = (index: number) => ANALYTICS_SWATCHES[index % ANALYTICS_SWATCHES.length];

function EmptyNote() {
  return <p className="text-[12.5px] text-ink-3">No data for this period yet.</p>;
}

/** Horizontal bars, each sized against the largest row. */
export function BarListCard({ title, subtitle, rows }: { title: string; subtitle: string; rows: AnalyticsShare[] }) {
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const largest = rows[0]?.value || 1;

  return (
    <AnalyticsCard>
      <CardHeading title={title} subtitle={subtitle} />
      {rows.length ? (
        <ul className="flex flex-col gap-3">
          {rows.map((row, index) => (
            <li key={row.name} className="flex flex-col gap-[7px]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex min-w-0 items-center gap-2 text-[13.5px] text-[#3f3531]">
                  <i className="size-2.5 flex-none rounded-[3px]" style={{ background: swatch(index) }} />
                  <span className="truncate">{row.name}</span>
                </span>
                <span className="text-[12.5px] whitespace-nowrap text-ink-3 tabular-nums">
                  <b className="text-ink">{formatCount(row.value)}</b> · {formatPercent(total ? row.value / total : 0, 0)}
                </span>
              </div>
              <span className="block h-2 overflow-hidden rounded-full bg-[#f4eee9]">
                <span
                  className="block h-full rounded-[99px_4px_4px_99px]"
                  style={{ width: `${((row.value / largest) * 100).toFixed(1)}%`, background: swatch(index) }}
                />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyNote />
      )}
    </AnalyticsCard>
  );
}

export function DevicesCard({ rows }: { rows: AnalyticsShare[] }) {
  const total = rows.reduce((sum, row) => sum + row.value, 0) || 1;
  const label = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);
  const shares = rows.map((row) => ({ ...row, name: label(row.name), share: row.value / total }));

  return (
    <AnalyticsCard className="gap-4">
      <CardHeading title="Devices" subtitle="Share of users" />
      {shares.length ? (
        <>
          <div
            role="img"
            aria-label={shares.map((row) => `${row.name} ${formatPercent(row.share, 0)}`).join(", ")}
            className="flex h-3.5 gap-0.5 overflow-hidden rounded-full bg-card"
          >
            {shares.map((row, index) => (
              <span key={row.name} className="h-full" style={{ width: `${row.share * 100}%`, background: swatch(index) }} />
            ))}
          </div>
          <ul className="flex flex-col gap-2.5">
            {shares.map((row, index) => (
              <li key={row.name} className="flex items-center justify-between text-[12.5px] text-ink-3">
                <span className="inline-flex items-center gap-2 text-[13.5px] text-[#3f3531]">
                  <i className="size-2.5 flex-none rounded-[3px]" style={{ background: swatch(index) }} />
                  {row.name}
                </span>
                <span className="tabular-nums">
                  <b className="text-ink">{formatPercent(row.share, 0)}</b> · {formatCount(row.value)} users
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EmptyNote />
      )}
    </AnalyticsCard>
  );
}
