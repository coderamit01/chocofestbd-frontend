import Link from "next/link";
import type { ReactNode } from "react";
import { MonoThumb } from "@/components/shared/mono-thumb";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { customerPath, orderPath } from "@/config/orders";
import { dhakaDate, dhakaDayMonth, dhakaMonthYear } from "@/lib/dhaka-time";
import { plural } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { CustomerHistoryOrder, CustomerTopProduct, OrderDetail } from "@/types/order";
import { DetailCard } from "./detail-card";

const LIST_ROW = "flex items-center gap-2.5 border-b border-dashed border-[#efe6df] py-2 last:border-b-0";

function HistoryStat({ label, value, bad }: { label: string; value: string | number; bad?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-0.5 rounded-[12px] px-3.5 py-3", bad ? "bg-danger-soft" : "bg-surface-2")}>
      <b className={cn("font-heading text-lg leading-[1.2] font-semibold tabular-nums", bad ? "text-danger" : "text-ink")}>{value}</b>
      <span className={cn("text-xs", bad ? "text-[#a0473c]" : "text-[#8a7f79]")}>{label}</span>
    </div>
  );
}

function HistoryList({ title, empty, children }: { title: string; empty?: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <span className="eyebrow mb-1.5 block">{title}</span>
      {empty ? <p className="m-0 py-2 text-[12.5px] text-ink-3">{empty}</p> : <div className="flex flex-col">{children}</div>}
    </div>
  );
}

function TopProduct({ product }: { product: CustomerTopProduct }) {
  return (
    <div className={LIST_ROW}>
      <MonoThumb item={product} className="size-9 rounded-[9px] text-xs leading-none" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] text-ink">{product.name}</span>
        <small className="block text-[11.5px] text-[#a3958e]">Last bought {dhakaDayMonth(product.lastBoughtAt)}</small>
      </span>
      <span className="flex flex-col items-end">
        <b className="text-[13.5px] text-ink tabular-nums">{product.quantity}×</b>
        <small className="block text-[11.5px] text-[#a3958e] tabular-nums">{formatTaka(product.spent)}</small>
      </span>
    </div>
  );
}

function RecentOrder({ order }: { order: CustomerHistoryOrder }) {
  return (
    <Link href={orderPath(order.id)} className={cn(LIST_ROW, "group text-[13px] text-ink-2")}>
      <span className="font-medium text-ink tabular-nums group-hover:text-brand">#{order.orderNumber}</span>
      <span className="min-w-0 flex-1 text-xs text-ink-3">
        {dhakaDayMonth(order.createdAt)} · {plural(order.itemCount, "item")}
      </span>
      <span className="font-medium tabular-nums group-hover:text-brand">{formatTaka(order.total)}</span>
      <StatusBadge kind="order" status={order.status} size="sm" />
    </Link>
  );
}

export function OrderCustomerHistory({ order }: { order: OrderDetail }) {
  const history = order.customerHistory;
  const cancelledShare = history.totalOrders ? Math.round((history.cancelled / history.totalOrders) * 100) : 0;
  const cancelledText = `${history.cancelled} cancelled${history.cancelled ? ` (${formatTaka(history.cancelledAmount)})` : ""}`;

  return (
    <DetailCard
      title="Customer history"
      action={
        order.user && (
          <Link href={customerPath(order.user.id)} className={buttonVariants({ variant: "ghost", size: "sm" })}>
            All orders
          </Link>
        )
      }
    >
      {history.totalOrders === 0 ? (
        <p className="m-0 text-sm text-ink-3">This is the customer’s first order.</p>
      ) : (
        <>
          <div className="grid grid-cols-5 gap-3 max-[1180px]:grid-cols-2">
            <HistoryStat label={history.totalOrders === 1 ? "Past order" : "Past orders"} value={history.totalOrders} />
            <HistoryStat label="Products bought" value={history.productsBought} />
            <HistoryStat label="Total spent" value={formatTaka(history.totalSpent)} />
            <HistoryStat label="Avg. order" value={formatTaka(history.averageOrder)} />
            <HistoryStat bad label={`Cancelled · ${cancelledShare}% of orders`} value={history.cancelled} />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-3">
            <span>{[`${history.delivered} delivered`, cancelledText, `${history.returned} returned`].join(" · ")}</span>
            <span>
              Customer since {dhakaMonthYear(history.customerSince)}
              {history.lastOrderAt && ` · last order ${dhakaDate(history.lastOrderAt)}`}
            </span>
          </div>
          <div className="mt-4.5 grid grid-cols-2 gap-8 border-t border-line pt-4.5 max-[1180px]:grid-cols-1">
            <HistoryList title="Bought most" empty={history.topProducts.length ? undefined : "No delivered orders yet."}>
              {history.topProducts.map((product) => (
                <TopProduct key={product.id} product={product} />
              ))}
            </HistoryList>
            <HistoryList title="Recent orders">
              {history.orders.map((item) => (
                <RecentOrder key={item.id} order={item} />
              ))}
            </HistoryList>
          </div>
        </>
      )}
    </DetailCard>
  );
}
