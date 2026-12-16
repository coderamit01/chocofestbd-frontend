import { Icon } from "@/components/shared/icon";
import { isBangla, plural, unitCount } from "@/lib/order-display";
import { cn } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard } from "./detail-card";
import { OrderItemsList } from "./order-items-list";
import { OrderSummary } from "./order-summary";

function CustomerNote({ note }: { note: string }) {
  return (
    <div className="mb-1.5 flex gap-3 rounded-[14px] bg-[#fff8e6] px-4 py-3.5 text-[#6b4a00]">
      <Icon name="chat" size={18} strokeWidth={1.8} className="flex-none" />
      <span className="min-w-0">
        <b className="mb-0.5 block text-[13px] font-semibold">Customer note</b>
        <span className={cn("text-[14.5px] wrap-break-word whitespace-pre-line", isBangla(note) && "font-bengali")}>{note}</span>
      </span>
    </div>
  );
}

export function OrderItemsCard({ order }: { order: OrderDetail }) {
  return (
    <DetailCard
      title="Order items"
      action={
        <span className="text-[12.5px] text-ink-3">
          {plural(order.items.length, "product")} · {plural(unitCount(order.items), "unit")}
        </span>
      }
    >
      {order.customerNote && <CustomerNote note={order.customerNote} />}
      <OrderItemsList items={order.items} />
      <OrderSummary order={order} />
    </DetailCard>
  );
}
