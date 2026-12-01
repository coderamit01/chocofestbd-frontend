import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { INTEGRATIONS_SETTINGS_PATH, META_FUNNEL_LABELS } from "@/config/analytics";
import { formatCount, formatMoney, formatPercent, groupDigits, metaLabel, roasTone, timeAgo } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { MetaAnalytics as MetaAnalyticsData } from "@/types/analytics";
import { SettingsTile } from "../settings/settings-field";
import { AnalyticsCard, CardHeading, TonePill } from "./analytics-card";
import { AnalyticsKpis } from "./analytics-kpis";
import { AnalyticsTable, NameWithNote } from "./analytics-table";

const statusVariant = (status: string): BadgeVariant =>
  status === "ACTIVE" ? "success" : /PAUSED|ARCHIVED|DELETED/.test(status) ? "neutral" : "warning";

export function MetaAnalytics({ data, range }: { data: MetaAnalyticsData; range: number }) {
  const money = (value: number) => formatMoney(value, data.currency);
  const first = data.funnel[0]?.count || 1;

  return (
    <div className="flex flex-col gap-5">
      <AnalyticsKpis kpis={data.kpis} range={range} currency={data.currency} />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-stretch gap-5 max-[1180px]:grid-cols-1">
        <AnalyticsCard className="gap-4">
          <CardHeading
            title="Pixel event funnel"
            subtitle="Events received by Meta Pixel + Conversions API"
            action={
              <Badge size="sm" variant="neutral">
                {range} days
              </Badge>
            }
          />
          <ul className="flex flex-col gap-2.5">
            {data.funnel.map((step, index) => {
              const before = data.funnel[index - 1]?.count;
              return (
                <li
                  key={step.event}
                  className="grid grid-cols-[150px_minmax(0,1fr)_64px] items-center gap-3 max-[700px]:grid-cols-[110px_minmax(0,1fr)_52px]"
                >
                  <span className="flex flex-col gap-0.5">
                    <b className="text-[13.5px] leading-[1.2] font-semibold text-ink">{META_FUNNEL_LABELS[step.event] ?? step.event}</b>
                    <small className="font-mono text-[11.5px] text-[#a3958e]">{step.event}</small>
                  </span>
                  <span className="h-[34px] overflow-hidden rounded-[9px] bg-[#f8f4f0]">
                    <span
                      className="box-border flex h-full min-w-[70px] items-center rounded-[9px] bg-[linear-gradient(90deg,#ee5615,#ff8a4c)] px-2.5"
                      style={{ width: `${Math.max(8, Math.sqrt(step.count / first) * 100).toFixed(1)}%` }}
                    >
                      <b className="text-[13px] leading-none font-semibold text-white tabular-nums">{formatCount(step.count)}</b>
                    </span>
                  </span>
                  <span className={cn("text-right text-[12.5px] leading-none", index ? "font-semibold text-ink-2" : "text-[#a3958e]")}>
                    {index ? formatPercent(before ? step.count / before : 0) : "—"}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-ink-3">Step % = share of the previous event that continued to this step.</p>
        </AnalyticsCard>

        <AnalyticsCard>
          <div className="flex items-center gap-3">
            <SettingsTile icon="meta" tone="sky" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <b className="font-heading text-base leading-[1.3] font-semibold">Pixel health</b>
              <span className="text-xs text-ink-3 tabular-nums">{data.pixel ? `Pixel ID ${groupDigits(data.pixel.id)}` : "No Pixel ID added"}</span>
            </div>
            <Badge size="sm" variant={data.pixel?.active ? "success" : "warning"}>
              {data.pixel?.active ? "Active" : "No events"}
            </Badge>
          </div>
          <dl className="flex flex-col gap-2.5 text-[13.5px]">
            {[
              ["Last event received", data.pixel?.lastFiredAt ? timeAgo(data.pixel.lastFiredAt) : "Never"],
              ["Conversions API", data.pixel?.conversionsApi ? "On" : "Off"],
              ["Ad account", data.adAccountId],
              ["Currency", data.currency],
            ].map(([label, value], index, list) => (
              <div
                key={label}
                className={cn("flex justify-between gap-3", index < list.length - 1 && "border-b border-dashed border-[#ece3dc] pb-2.5")}
              >
                <dt className="text-[#8a7f79]">{label}</dt>
                <dd className={cn("text-right font-semibold text-ink", label === "Conversions API" && data.pixel?.conversionsApi && "text-[#1f8a4c]")}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <Link href={INTEGRATIONS_SETTINGS_PATH} className={cn(buttonVariants({ variant: "soft", size: "sm" }), "self-start")}>
            <Icon name="settings" size={15} strokeWidth={1.8} />
            Integration settings
          </Link>
        </AnalyticsCard>
      </div>

      <AnalyticsTable
        title="Campaigns"
        subtitle={`Meta Ads · account ${data.adAccountId}`}
        rows={data.campaigns}
        rowKey={(row) => row.name}
        columns={[
          { label: "Campaign", render: (row) => <NameWithNote name={row.name} note={metaLabel(row.objective)} /> },
          {
            label: "Status",
            render: (row) => (
              <Badge size="sm" variant={statusVariant(row.status)}>
                {metaLabel(row.status)}
              </Badge>
            ),
          },
          { label: "Spent", align: "right", render: (row) => money(row.spend) },
          { label: "Reach", align: "right", render: (row) => formatCount(row.reach) },
          { label: "Purchases", align: "right", render: (row) => <b className="font-semibold">{formatCount(row.purchases)}</b> },
          { label: "Cost / purchase", align: "right", render: (row) => (row.purchases ? money(row.costPerPurchase) : "—") },
          { label: "ROAS", align: "right", render: (row) => <TonePill tone={roasTone(row.roas)}>{row.roas.toFixed(1)}×</TonePill> },
        ]}
      />
    </div>
  );
}
