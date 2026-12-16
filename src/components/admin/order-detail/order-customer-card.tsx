import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { customerPath } from "@/config/orders";
import { dhakaMonthYear } from "@/lib/dhaka-time";
import { monogram } from "@/lib/monogram";
import { isBangla, plural } from "@/lib/order-display";
import { cn, formatPhone } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard, KeyValues } from "./detail-card";

export function OrderCustomerCard({ order }: { order: OrderDetail }) {
  const phone = order.recipientPhone;
  const email = order.recipientEmail ?? order.user?.email;
  const { totalOrders, customerSince } = order.customerHistory;

  return (
    <DetailCard
      title="Customer"
      action={
        order.user && (
          <Link href={customerPath(order.user.id)} className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Profile
          </Link>
        )
      }
    >
      <div className="flex items-center gap-3">
        <span className="flex size-11 flex-none items-center justify-center rounded-full bg-choco font-heading text-[15px] leading-none font-semibold text-white">
          {monogram(order.recipientName)}
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className={cn("font-semibold text-ink", isBangla(order.recipientName) && "font-bengali")}>{order.recipientName}</span>
          <span className="text-xs text-ink-3">
            {totalOrders ? `${plural(totalOrders, "previous order")} · since ${dhakaMonthYear(customerSince)}` : "First order"}
          </span>
        </span>
      </div>
      <KeyValues
        className="mt-4"
        rows={[
          { label: "Phone", value: formatPhone(phone), className: "tabular-nums" },
          { label: "Email", value: email ?? "—", className: "break-all" },
        ]}
      />
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <a href={`tel:+88${phone}`} className={buttonVariants({ variant: "soft", size: "sm" })}>
          <Icon name="phone" size={17} strokeWidth={1.8} />
          Call
        </a>
        <a
          href={`https://wa.me/88${phone}`}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "soft", size: "sm" }), "bg-[#25D366] text-white hover:bg-[#1EBE5D] hover:text-white")}
        >
          <Icon name="whatsappSolid" fill="currentColor" stroke="none" className="size-[19px]" />
          WhatsApp
        </a>
      </div>
    </DetailCard>
  );
}
