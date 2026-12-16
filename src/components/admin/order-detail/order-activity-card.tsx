import { Icon } from "@/components/shared/icon";
import { dhakaDayTime } from "@/lib/dhaka-time";
import { orderActivity } from "@/lib/order-activity";
import { cn } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard } from "./detail-card";
import { OrderStaffNote } from "./order-staff-note";

export function OrderActivityCard({ order }: { order: OrderDetail }) {
  return (
    <DetailCard title="Activity" action={<span className="text-[12.5px] text-ink-3">Newest first</span>}>
      <OrderStaffNote orderId={order.id} adminNote={order.adminNote} />
      <ol className="m-0 flex list-none flex-col p-0">
        {orderActivity(order).map((item, index) => (
          <li
            key={item.id}
            className="relative grid grid-cols-[30px_1fr_auto] gap-3 pb-4.5 not-last:before:absolute not-last:before:top-7.5 not-last:before:bottom-0 not-last:before:left-3.5 not-last:before:w-0.5 not-last:before:bg-line"
          >
            <span
              className={cn(
                "flex size-7.5 items-center justify-center rounded-full",
                index ? "bg-brand-50 text-brand" : item.bad ? "bg-danger text-white" : "bg-brand text-white"
              )}
            >
              <Icon name={item.icon} size={15} strokeWidth={1.8} />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-medium text-ink">{item.label}</span>
              <span className="text-[12.5px] wrap-break-word text-ink-3">{item.note}</span>
              <span className="text-xs text-ink-3">by {item.by}</span>
            </span>
            <span className="pt-[3px] text-xs whitespace-nowrap text-ink-3">{dhakaDayTime(item.createdAt)}</span>
          </li>
        ))}
      </ol>
    </DetailCard>
  );
}
