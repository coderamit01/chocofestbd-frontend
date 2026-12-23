"use client";

import { useCallback, useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { INTEGRATIONS_SETTINGS_PATH } from "@/config/analytics";
import { DASHBOARD_RANGES } from "@/config/dashboard";
import { PAYMENTS_PATH } from "@/config/orders";
import { useDismiss } from "@/hooks/use-dismiss";
import { bucketTitle } from "@/lib/chart-format";
import { dashboardQueryParams } from "@/lib/dashboard-query";
import { formStyles } from "@/lib/form-styles";
import { downloadCsv, toCsv } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { DashboardData, DashboardQuery, DashboardSummary, StoreTraffic } from "@/types/dashboard";
import { AwaitingVerificationCard } from "./awaiting-verification-card";
import { DistrictsCard, PaymentMethodsCard, TopCategoriesCard } from "./dashboard-breakdowns";
import { ActiveCouponsCard, InventoryCard, PendingReviewsCard } from "./dashboard-cards";
import { CustomersCard, ProfitBreakdownCard, StoreTrafficCard } from "./dashboard-insights";
import { DashKpiGrid, type DashKpi } from "./dashboard-kpis";
import { DeliveryCard } from "./delivery-card";
import { ProductsCard } from "./products-card";
import { RecentOrdersCard } from "./recent-orders-card";
import { SalesChart } from "./sales-chart";
import { StatusDonut } from "./status-donut";
import { TodayTasks } from "./today-tasks";

const count = (value: number) => Math.round(value).toLocaleString("en-IN");

const percentChange = (current: number, previous: number) =>
  previous === 0 ? null : Math.round(((current - previous) / Math.abs(previous)) * 1000) / 10;

const conversionKpi = (summary: DashboardSummary, traffic: StoreTraffic): DashKpi => {
  const base: DashKpi = {
    label: "Conversion rate",
    value: "—",
    icon: "percent",
  };

  if (!traffic.connected)
    return {
      ...base,
      link: {
        href: INTEGRATIONS_SETTINGS_PATH,
        text: "Connect Google Analytics",
      },
    };
  if (!("sessions" in traffic) || !traffic.sessions) return { ...base, change: undefined };

  const rate = (summary.orders.value / traffic.sessions) * 100;
  const previous = traffic.previousSessions ? (summary.orders.previous / traffic.previousSessions) * 100 : 0;

  return {
    ...base,
    value: `${rate.toFixed(1)}%`,
    change: percentChange(rate, previous),
  };
};

const buildKpis = (summary: DashboardSummary, traffic: StoreTraffic, codWithCouriers: number): DashKpi[] => [
  {
    label: "Revenue",
    value: formatTaka(summary.revenue.value),
    icon: "trend",
    change: summary.revenue.change,
  },
  {
    label: "Net profit",
    value: formatTaka(summary.netProfit.value),
    icon: "payments",
    change: summary.netProfit.change,
  },
  {
    label: "Total orders",
    value: count(summary.orders.value),
    icon: "orders",
    change: summary.orders.change,
  },
  {
    label: "Avg. order value",
    value: formatTaka(summary.averageOrderValue.value),
    icon: "cash",
    change: summary.averageOrderValue.change,
  },
  conversionKpi(summary, traffic),
  {
    label: "New customers",
    value: count(summary.newCustomers.value),
    icon: "userAdd",
    change: summary.newCustomers.change,
  },
  {
    label: "Cancel / return rate",
    value: `${summary.cancelRate.value.toFixed(1)}%`,
    icon: "xcircle",
    change: summary.cancelRate.change,
    invert: true,
  },
  {
    label: "COD with couriers",
    value: formatTaka(codWithCouriers),
    icon: "truck",
    link: { href: PAYMENTS_PATH, text: "View payouts" },
  },
];

export function DashboardView({ data, query, greeting }: { data: DashboardData; query: DashboardQuery; greeting: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isNavigating, startNavigating] = useTransition();
  const [customOpen, setCustomOpen] = useState(false);
  const [from, setFrom] = useState(data.period.from);
  const [to, setTo] = useState(data.period.to);
  const [customError, setCustomError] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = rangeRef.current;
    const active = group?.querySelector<HTMLElement>("[data-on]");
    if (!group || !active || group.scrollWidth <= group.clientWidth) return;
    group.scrollLeft = active.offsetLeft - (group.clientWidth - active.offsetWidth) / 2;
  }, [query.range]);
  const closePicker = useCallback(() => setCustomOpen(false), []);
  useDismiss(pickerRef, customOpen, closePicker);

  const { period, summary, chart, overview, traffic, now } = data;

  const navigate = (next: Partial<DashboardQuery>) => {
    const params = new URLSearchParams(dashboardQueryParams({ ...query, ...next }));
    startNavigating(() =>
      router.push(params.toString() ? `${pathname}?${params}` : pathname, {
        scroll: false,
      })
    );
  };

  const applyCustom = () => {
    if (!from || !to || from > to) {
      setCustomError(true);
      return;
    }
    setCustomOpen(false);
    navigate({ range: "custom", from, to });
  };

  const exportIt = () => {
    const filename = `dashboard-${query.range}.csv`;
    const rows: (string | number)[][] = [
      ["Period", `${period.from} to ${period.to}`],
      [],
      ["Metric", "Value", "Previous", "Change %"],
      ...(["revenue", "netProfit", "orders", "averageOrderValue", "newCustomers", "discountGiven", "cancelRate"] as const).map((key) => [
        key,
        summary[key].value,
        summary[key].previous,
        summary[key].change ?? "",
      ]),
      ["pendingOrders", summary.pendingOrders, "", ""],
      ["codWithCouriers", overview.delivery.codWithCouriers, "", ""],
      [],
      ["Period", "Revenue", "Orders"],
      ...chart.points.map((point) => [bucketTitle(point.date, chart.groupBy), point.revenue, point.orders]),
    ];
    downloadCsv(filename, toCsv(rows));
    toast.success("Export started", { description: filename });
  };

  return (
    <div className={cn("flex flex-col gap-6 transition-opacity max-[900px]:gap-4", isNavigating && "opacity-60")}>
      <div className="flex flex-wrap items-center justify-between gap-4 max-[600px]:[&>*]:max-w-full">
        {greeting}
        <div className="flex flex-wrap items-center gap-2.5 max-[900px]:w-full max-[900px]:flex-nowrap">
          <div ref={pickerRef} className="relative max-[900px]:min-w-0 max-[900px]:flex-1">
            <div
              ref={rangeRef}
              role="group"
              aria-label="Date range"
              className="inline-flex max-w-full scrollbar-none gap-1 overflow-x-auto rounded-[12px] bg-surface-2 p-1 max-[900px]:flex max-[900px]:w-full"
            >
              {DASHBOARD_RANGES.map((range) => {
                const on = query.range === range.value;
                return (
                  <button
                    key={range.value}
                    type="button"
                    data-on={on || undefined}
                    aria-pressed={on}
                    aria-expanded={range.value === "custom" ? customOpen : undefined}
                    onClick={() =>
                      range.value === "custom"
                        ? setCustomOpen((open) => !open)
                        : navigate({
                            range: range.value,
                            from: undefined,
                            to: undefined,
                          })
                    }
                    className={cn(
                      "h-8 flex-none rounded-md px-3.5 text-[13px] leading-none font-medium whitespace-nowrap max-[900px]:flex-auto",
                      on ? "bg-surface text-ink shadow-seg" : "text-ink-2 hover:text-ink"
                    )}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
            {customOpen && (
              <div className="absolute top-[calc(100%+8px)] right-0 z-40 flex w-70 max-w-full animate-pop flex-col gap-3 rounded-[14px] bg-surface p-4 shadow-pop">
                <div className={formStyles.field}>
                  <label className={formStyles.label} htmlFor="df">
                    From
                  </label>
                  <input id="df" type="date" value={from} max={to} onChange={(event) => setFrom(event.target.value)} className={formStyles.input} />
                </div>
                <div className={formStyles.field}>
                  <label className={formStyles.label} htmlFor="dt">
                    To
                  </label>
                  <input id="dt" type="date" value={to} min={from} onChange={(event) => setTo(event.target.value)} className={formStyles.input} />
                </div>
                {customError && <span className={formStyles.error}>Pick a start date on or before the end date.</span>}
                <Button size="sm" onClick={applyCustom}>
                  Apply
                </Button>
              </div>
            )}
          </div>
          <Button variant="outline" onClick={exportIt} aria-label="Export" className="max-[900px]:size-10 max-[900px]:flex-none max-[900px]:px-0">
            <Icon name="download" size={18} strokeWidth={1.8} />
            <span className="max-[900px]:hidden">Export</span>
          </Button>
        </div>
      </div>

      <TodayTasks tasks={overview.tasks} payments={overview.pendingPayments.total} />

      <DashKpiGrid kpis={buildKpis(summary, traffic, overview.delivery.codWithCouriers)} compareLabel={period.compareLabel} />

      <div className="flex flex-wrap items-stretch gap-6 max-[900px]:gap-4">
        <SalesChart chart={chart} grain={query.grain} onGrainChange={(grain) => navigate({ grain })} />
        <StatusDonut counts={overview.statusCounts} />
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6 max-[900px]:gap-4">
        <PaymentMethodsCard methods={overview.paymentMethods} />
        <TopCategoriesCard categories={overview.topCategories} />
        <DistrictsCard districts={overview.districts} />
      </div>

      <DeliveryCard delivery={overview.delivery} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6 max-[900px]:gap-4">
        <ProfitBreakdownCard summary={summary} />
        <CustomersCard customers={overview.customers} />
        <StoreTrafficCard traffic={traffic} orders={summary.orders.value} sources={overview.sources} />
      </div>

      <div className="flex flex-wrap items-stretch gap-6 max-[900px]:gap-4">
        <RecentOrdersCard orders={overview.recentOrders} now={now} />
        <AwaitingVerificationCard pending={overview.pendingPayments} />
      </div>

      <div className="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1 max-[900px]:gap-4">
        <ProductsCard top={overview.topProducts} slow={overview.inventory.slowMovers} />
        <InventoryCard inventory={overview.inventory} lowStock={overview.lowStock} />
        <PendingReviewsCard reviews={overview.pendingReviews} />
        <ActiveCouponsCard coupons={overview.activeCoupons} />
      </div>
    </div>
  );
}
