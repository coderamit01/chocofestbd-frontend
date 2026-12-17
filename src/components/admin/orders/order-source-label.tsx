import { Icon } from "@/components/shared/icon";
import { ORDER_SOURCES } from "@/config/new-order";
import { orderSourceName } from "@/lib/order-display";
import type { OrderListItem } from "@/types/order";
import { SourceIcon } from "./source-icon";

export function OrderSourceLabel({ order }: { order: Pick<OrderListItem, "source" | "sourceName"> }) {
  const name = orderSourceName(order);
  const source = ORDER_SOURCES.find((item) => item.label === order.sourceName);

  if (!order.sourceName && order.source === "staff") return <span className="text-[13px] text-ink-3">{name}</span>;

  return (
    <span className="inline-flex max-w-28 items-center gap-1.5 text-[13px] text-ink-2">
      {source ? (
        <SourceIcon source={source} size={15} />
      ) : (
        <Icon name={order.source === "website" ? "site" : "user"} size={15} strokeWidth={1.8} className="flex-none text-ink-3" />
      )}
      <span title={name} className="truncate">
        {name}
      </span>
    </span>
  );
}
