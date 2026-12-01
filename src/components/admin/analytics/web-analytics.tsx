import { ANALYTICS_CHARTS } from "@/config/analytics";
import { formatCount, formatDuration, formatPercent } from "@/lib/analytics";
import type { WebAnalytics as WebAnalyticsData } from "@/types/analytics";
import { BarListCard, DevicesCard } from "./analytics-bars";
import { AnalyticsChart } from "./analytics-chart";
import { AnalyticsKpis } from "./analytics-kpis";
import { AnalyticsTable, NameWithNote } from "./analytics-table";

export function WebAnalytics({ data, range }: { data: WebAnalyticsData; range: number }) {
  const chart = ANALYTICS_CHARTS.web;
  const peak = Math.max(1, ...data.realtime.minutes);

  return (
    <div className="flex flex-col gap-5">
      <AnalyticsKpis kpis={data.kpis} range={range} />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch gap-5 max-[1180px]:grid-cols-1">
        <AnalyticsChart title={chart.title} subtitle={`${chart.source} · last ${range} days`} series={chart.series} points={data.daily} />

        <section className="flex min-w-0 flex-col gap-3.5 rounded-xl bg-[linear-gradient(180deg,#fff_0,#fffaf6_100%)] p-6 max-[900px]:p-4.5 dark:bg-card">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[13px] leading-none font-semibold text-[#1f8a4c]">
              <i className="size-2 animate-[analytics-pulse_1.6s_ease-in-out_infinite] rounded-full bg-[#1f8a4c] motion-reduce:animate-none" />
              Realtime
            </span>
            <span className="text-xs text-ink-3">Last 30 minutes</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <b className="font-heading text-[44px] leading-none font-bold text-ink tabular-nums">{formatCount(data.realtime.active)}</b>
            <span className="text-[12.5px] text-ink-3">users on the site right now</span>
          </div>
          <div aria-hidden="true" className="flex h-16 items-end gap-[3px] border-b border-[#eee5de] pb-0.5">
            {data.realtime.minutes.map((users, index) => (
              <span
                key={index}
                className="min-h-[3px] flex-1 rounded-t-[3px] bg-brand"
                style={{ height: `${(users / peak) * 100}%`, opacity: 0.35 + (users / peak) * 0.65 }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="eyebrow">Active pages</span>
            {data.realtime.pages.length ? (
              data.realtime.pages.map((page) => (
                <div key={page.title} className="flex items-center justify-between gap-2 text-[12.5px] text-ink-3">
                  <span className="min-w-0 truncate">{page.title}</span>
                  <b className="text-ink tabular-nums">{formatCount(page.users)}</b>
                </div>
              ))
            ) : (
              <span className="text-[12.5px] text-ink-3">Nobody on the site right now.</span>
            )}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-3 items-stretch gap-5 max-[1180px]:grid-cols-1">
        <BarListCard title="Traffic sources" subtitle="Sessions by channel" rows={data.sources} />
        <DevicesCard rows={data.devices} />
        <BarListCard title="Top cities" subtitle="Users by city" rows={data.cities} />
      </div>

      <AnalyticsTable
        title="Top pages"
        subtitle="Most viewed pages on the store"
        rows={data.pages}
        rowKey={(page) => page.path}
        columns={[
          { label: "Page", render: (page) => <NameWithNote name={page.title || page.path} note={page.path} /> },
          { label: "Views", align: "right", render: (page) => formatCount(page.views) },
          { label: "Users", align: "right", render: (page) => formatCount(page.users) },
          { label: "Avg. time", align: "right", render: (page) => formatDuration(page.avgTimeSeconds) },
          { label: "Bounce", align: "right", render: (page) => formatPercent(page.bounceRate, 0) },
        ]}
      />
    </div>
  );
}
