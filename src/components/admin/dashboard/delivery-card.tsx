import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { COURIER_LABELS } from "@/config/dashboard";
import { ORDERS_PATH } from "@/config/orders";
import { tableStyles } from "@/lib/table-styles";
import { cn, formatTaka } from "@/lib/utils";
import type { DashboardOverview } from "@/types/dashboard";
import { DashCard } from "./dashboard-cards";

const GOOD_SUCCESS_RATE = 92;

const deliveryTime = (hours: number | null) => {
  if (hours === null) return "—";
  if (hours < 24) return "Same day";
  const days = hours / 24;
  return `${days.toFixed(1)} ${days === 1 ? "day" : "days"}`;
};

export function DeliveryCard({ delivery }: { delivery: DashboardOverview["delivery"] }) {
  const head = tableStyles.head;
  const cell = tableStyles.cell;

  return (
    <DashCard
      id="cp"
      title="Delivery & couriers"
      subtitle={
        <>
          Cash on delivery still with couriers: <b className="font-semibold text-ink">{formatTaka(delivery.codWithCouriers)}</b>
        </>
      }
      action={
        <Link href={`${ORDERS_PATH}?tab=shipped`} className={buttonVariants({ variant: "soft", size: "sm" })}>
          Shipments
        </Link>
      }
    >
      <div className="flex flex-col gap-4">
        {delivery.couriers.length === 0 ? (
          <p className="py-6 text-center text-[12.5px] text-ink-3">No delivered or returned orders in this period.</p>
        ) : (
          <div className={tableStyles.wrapper}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  <th className={head}>Courier</th>
                  <th className={cn(head, "text-right")}>Delivered</th>
                  <th className={cn(head, "text-right")}>Returned</th>
                  <th className={cn(head, "text-right")}>Success</th>
                  <th className={cn(head, "text-right")}>Avg. time</th>
                  <th className={cn(head, "text-right")}>COD due</th>
                </tr>
              </thead>
              <tbody className={tableStyles.body}>
                {delivery.couriers.map((row) => (
                  <tr key={row.courier ?? "OWN"} className={tableStyles.row}>
                    <td className={cn(cell, "font-medium whitespace-nowrap")} data-label="Courier">
                      {COURIER_LABELS[row.courier ?? "OWN"]}
                    </td>
                    <td className={cn(cell, "text-right whitespace-nowrap tabular-nums")} data-label="Delivered">
                      {row.delivered.toLocaleString("en-IN")}
                    </td>
                    <td className={cn(cell, "text-right whitespace-nowrap tabular-nums")} data-label="Returned">
                      {row.returned.toLocaleString("en-IN")}
                    </td>
                    <td className={cn(cell, "text-right whitespace-nowrap tabular-nums")} data-label="Success">
                      {row.successRate === null ? (
                        "—"
                      ) : (
                        <span
                          className={cn(
                            "inline-flex h-6 items-center rounded-[7px] px-2 text-xs leading-none font-medium",
                            row.successRate >= GOOD_SUCCESS_RATE ? "bg-success-soft text-success" : "bg-danger-soft text-danger"
                          )}
                        >
                          {row.successRate.toFixed(1)}%
                        </span>
                      )}
                    </td>
                    <td className={cn(cell, "text-right whitespace-nowrap tabular-nums")} data-label="Avg. time">
                      {deliveryTime(row.avgHours)}
                    </td>
                    <td className={cn(cell, "text-right font-semibold whitespace-nowrap tabular-nums")} data-label="COD due">
                      {row.codDue ? formatTaka(row.codDue) : "Collected"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {delivery.zones.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-[12.5px] text-ink-3">Orders by delivery zone</span>
            <MiniStats
              items={delivery.zones.map((zone) => ({
                label: zone.name,
                value: `${zone.orders.toLocaleString("en-IN")} ${zone.orders === 1 ? "order" : "orders"}`,
                detail: `${formatTaka(zone.sales)} sales`,
                sub: `${Math.round(zone.share)}%${zone.estimatedDays ? ` · ${zone.estimatedDays}` : ""}`,
              }))}
            />
          </div>
        )}
      </div>
    </DashCard>
  );
}

export function MiniStats({
  items,
}: {
  items: {
    label: string;
    value: string;
    detail?: string;
    sub?: string;
    tone?: "warning" | "danger";
  }[];
}) {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col gap-1 rounded-xl bg-surface-2 p-3">
          <span className="truncate text-xs text-ink-3">{item.label}</span>
          <b
            className={cn(
              "font-heading text-lg leading-[1.1] font-semibold text-ink",
              item.tone === "warning" && "text-warning",
              item.tone === "danger" && "text-danger"
            )}
          >
            {item.value}
          </b>
          {item.detail && <span className="truncate text-[13px] font-medium text-ink tabular-nums">{item.detail}</span>}
          {item.sub && <span className="truncate text-xs text-ink-3">{item.sub}</span>}
        </div>
      ))}
    </div>
  );
}
