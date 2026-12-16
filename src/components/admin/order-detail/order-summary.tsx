import { Fragment } from "react";
import { methodLabel, money, plural, unitCount } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";

type SummaryRow = { label: string; detail: string; value: string; className?: string };

function summaryRows(order: OrderDetail): SummaryRow[] {
  const discount = money(order.discountAmount);
  const refunded = money(order.refundedAmount);
  const rows: SummaryRow[] = [{ label: "Subtotal", detail: plural(unitCount(order.items), "item"), value: formatTaka(order.subtotal) }];

  if (discount > 0 || order.couponCode) {
    rows.push({
      label: "Discount",
      detail: order.couponCode ? `Coupon ${order.couponCode}` : "Promotion",
      value: discount ? `−${formatTaka(discount)}` : formatTaka(0),
    });
  }

  rows.push({ label: "Delivery", detail: order.deliveryZoneName, value: money(order.deliveryCharge) ? formatTaka(order.deliveryCharge) : "Free" });

  if (refunded > 0) {
    rows.push({
      label: "Refunded",
      detail: `to ${order.paymentMethod === "COD" ? "customer" : methodLabel(order.paymentMethod)}`,
      value: `−${formatTaka(refunded)}`,
      className: "text-danger",
    });
  }

  return rows;
}

export function OrderSummary({ order }: { order: OrderDetail }) {
  return (
    <dl className="mt-4 mb-0 ml-auto grid w-full max-w-95 grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 rounded-[14px] bg-surface-2 px-5 py-4.5 text-sm">
      {summaryRows(order).map((row) => (
        <Fragment key={row.label}>
          <dt className="text-ink-2">
            {row.label}
            <small className="block text-xs text-[#a3958e]">{row.detail}</small>
          </dt>
          <dd className={cn("m-0 text-right tabular-nums", row.className)}>{row.value}</dd>
        </Fragment>
      ))}
      <dt className="border-t border-[#e8dfd8] pt-3 text-base font-semibold text-ink">Total</dt>
      <dd className="m-0 border-t border-[#e8dfd8] pt-3 text-right font-heading text-[22px] leading-none font-semibold text-ink tabular-nums">
        {formatTaka(order.total)}
      </dd>
    </dl>
  );
}
