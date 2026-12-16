import { Icon } from "@/components/shared/icon";
import { useDeliveryRate } from "@/hooks/use-delivery-rate";
import { monogram } from "@/lib/monogram";
import { isBangla, plural } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { CustomerMatch } from "@/types/order";
import { orderCreateStyles as styles } from "./order-create-styles";

const rateTone = (rate: number) => {
  if (rate >= 80) return "bg-[#e3f4ea] text-[#17663a]";
  return rate >= 60 ? "bg-[#fff3d6] text-[#7a5500]" : "bg-danger-soft text-[#8f2318]";
};

export function KnownCustomer({ customer, phone }: { customer: CustomerMatch; phone: string }) {
  const rate = useDeliveryRate(phone);

  return (
    <div className={cn(styles.customerBox, "max-[480px]:flex-wrap")}>
      <span className={styles.avatar}>{monogram(customer.name)}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <b className={cn("font-semibold text-ink", isBangla(customer.name) && "font-bengali")}>{customer.name}</b>
        <span className="text-xs text-ink-3">
          Returning customer · {plural(customer.orderCount, "order")} · {formatTaka(customer.totalSpent)} spent
        </span>
      </span>
      {rate !== null && (
        <span className={cn("inline-flex h-6 items-center gap-1.5 self-start rounded-[12px] px-2.5 text-[11.5px] leading-none font-semibold", rateTone(rate))}>
          <Icon name="shield" size={13} strokeWidth={1.8} />
          {Math.round(rate)}% delivery success
        </span>
      )}
    </div>
  );
}
