import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { invoicePath, orderPath } from "@/config/orders";
import { dhakaClock, dhakaDate } from "@/lib/dhaka-time";
import { isBangla, methodShort, unitCount } from "@/lib/order-display";
import { cn, formatPhone, formatTaka } from "@/lib/utils";
import type { OrderListItem } from "@/types/order";
import { CopyOrderNumber } from "./copy-order-number";

type OrderMobileCardProps = {
  order: OrderListItem;
  selected: boolean;
  onToggle: () => void;
  onChangeStatus: () => void;
  onDelete?: () => void;
};

const ACTION_CLASS = cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1 gap-1.5 px-2");

export function OrderMobileCard({ order, selected, onToggle, onChangeStatus, onDelete }: OrderMobileCardProps) {
  const units = unitCount(order.items);

  return (
    <li className={cn("flex gap-3 rounded-[14px] border border-dashed border-line-dash p-3.5", selected && "border-solid border-brand-200 bg-brand-50")}>
      <input type="checkbox" aria-label={`Select ${order.orderNumber}`} checked={selected} onChange={onToggle} className="mt-0.5" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1">
            <Link href={orderPath(order.id)} className="truncate font-semibold text-ink">
              {order.orderNumber}
            </Link>
            <CopyOrderNumber orderNumber={order.orderNumber} />
          </span>
          <StatusBadge kind="order" status={order.status} />
        </div>

        <p className="m-0 truncate text-[13.5px]">
          <span className={cn("font-medium text-ink", isBangla(order.recipientName) && "font-bengali")}>{order.recipientName}</span>
          <span className="text-ink-3"> · </span>
          <a href={`tel:+88${order.recipientPhone}`} className="text-ink-3">
            {formatPhone(order.recipientPhone)}
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13.5px]">
            <b className="font-semibold text-ink tabular-nums">{formatTaka(order.total)}</b>
            <span className="text-ink-3">
              {" "}
              · {units} item{units === 1 ? "" : "s"}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[13px] text-ink-2">{methodShort(order.paymentMethod)}</span>
            <StatusBadge kind="payment" status={order.paymentStatus} size="sm" />
          </span>
        </div>

        <p className="m-0 truncate text-xs text-ink-3">
          {dhakaDate(order.createdAt)}, {dhakaClock(order.createdAt)} · {order.deliveryZoneName}
        </p>

        <div className="mt-1 flex gap-2 border-t border-dashed border-line-dash pt-2.5">
          <Link href={orderPath(order.id)} className={ACTION_CLASS}>
            <Icon name="eye" size={15} strokeWidth={1.8} />
            View
          </Link>
          <button type="button" onClick={onChangeStatus} className={ACTION_CLASS}>
            <Icon name="refresh" size={15} strokeWidth={1.8} />
            Status
          </button>
          <Link href={invoicePath(order.id)} className={ACTION_CLASS}>
            <Icon name="print" size={15} strokeWidth={1.8} />
            Invoice
          </Link>
          {onDelete && (
            <button
              type="button"
              aria-label={`Delete ${order.orderNumber}`}
              onClick={onDelete}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-none px-2.5 text-danger")}
            >
              <Icon name="trash" size={15} strokeWidth={1.8} />
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
