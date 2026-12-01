import { Icon } from "@/components/shared/icon";
import { ANALYTICS_CHARTS } from "@/config/analytics";
import { formatCount, formatPercent, positionTone, shortDate } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { SearchAnalytics as SearchAnalyticsData } from "@/types/analytics";
import { TonePill } from "./analytics-card";
import { AnalyticsChart } from "./analytics-chart";
import { AnalyticsKpis } from "./analytics-kpis";
import { AnalyticsTable } from "./analytics-table";

const isBangla = (text: string) => /[ঀ-৿]/.test(text);

export function SearchAnalytics({ data, range }: { data: SearchAnalyticsData; range: number }) {
  const chart = ANALYTICS_CHARTS.search;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2.5 rounded-[14px] bg-[#eef4ff] px-4 py-3 text-[13.5px] text-[#2f5fb3]">
        <Icon name="info" size={16} strokeWidth={1.8} className="flex-none" />
        <span>Search Console data is about 2 days behind. Showing results up to {shortDate(data.dataUntil)}.</span>
      </div>

      <AnalyticsKpis kpis={data.kpis} range={range} />

      <AnalyticsChart title={chart.title} subtitle={`${chart.source} · last ${range} days`} series={chart.series} points={data.daily} />

      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-stretch gap-5 max-[1180px]:grid-cols-1">
        <AnalyticsTable
          title="Top search queries"
          subtitle="What people typed on Google before visiting"
          rows={data.queries}
          rowKey={(row) => row.query}
          columns={[
            { label: "Query", render: (row) => <span className={cn(isBangla(row.query) && "font-bengali")}>{row.query}</span> },
            { label: "Clicks", align: "right", render: (row) => <b className="font-semibold">{formatCount(row.clicks)}</b> },
            { label: "Impr.", align: "right", render: (row) => formatCount(row.impressions) },
            { label: "CTR", align: "right", render: (row) => formatPercent(row.ctr) },
            {
              label: "Position",
              align: "right",
              render: (row) => <TonePill tone={positionTone(row.position)}>{row.position.toFixed(1)}</TonePill>,
            },
          ]}
        />
        <AnalyticsTable
          title="Top pages in Google"
          subtitle="Pages earning the most search clicks"
          rows={data.pages}
          rowKey={(row) => row.path}
          columns={[
            { label: "Page", render: (row) => <span className="block max-w-65 truncate">{row.path}</span> },
            { label: "Clicks", align: "right", render: (row) => <b className="font-semibold">{formatCount(row.clicks)}</b> },
            { label: "Impr.", align: "right", render: (row) => formatCount(row.impressions) },
            { label: "Position", align: "right", render: (row) => row.position.toFixed(1) },
          ]}
        />
      </div>
    </div>
  );
}
