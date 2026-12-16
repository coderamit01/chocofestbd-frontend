import { InvoiceLogo } from "@/components/shared/invoice/invoice-logo";
import { COURIER_NAMES } from "@/config/couriers";
import { dhakaDate } from "@/lib/dhaka-time";
import { fullAddress, isBangla, money, plural, unitCount } from "@/lib/order-display";
import { cn, formatPhone, formatTaka } from "@/lib/utils";
import type { Courier } from "@/types/courier";
import type { OrderDetail, OrderInvoice } from "@/types/order";

type ParcelLabelSheetProps = {
  order: OrderDetail;
  courier: Courier;
  store: OrderInvoice["store"];
};

export function ParcelLabelSheet({ order, courier, store }: ParcelLabelSheetProps) {
  const address = fullAddress(order);
  const sender = [store.name, store.phone && formatPhone(store.phone), store.address].filter(Boolean).join(" · ");

  return (
    <>
      <style>{"@page { size: 4in 6in; margin: 0; }"}</style>
      <article
        data-print-sheet
        className="mx-auto box-border flex h-[6in] w-[4in] flex-none flex-col gap-4 bg-white p-[0.25in] font-sans text-[13px] leading-normal text-black shadow-pop"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-black pb-3">
          <InvoiceLogo src={store.logo} alt={store.name} />
          <span className="flex flex-col items-end">
            <b className="font-heading text-xl leading-tight font-bold">{COURIER_NAMES[courier]}</b>
            {order.courierSentAt && <span>{dhakaDate(order.courierSentAt)}</span>}
          </span>
        </div>

        <div className="flex flex-col">
          <span className="text-[11px]">Consignment ID</span>
          <b className="font-mono text-[22px] leading-tight font-bold break-all">{order.courierConsignmentId}</b>
          {order.courierTrackingCode && <span className="font-mono">Tracking {order.courierTrackingCode}</span>}
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-hidden border-y border-black py-3">
          <span className="text-[11px]">Deliver to</span>
          <b className={cn("text-[17px] leading-tight font-semibold", isBangla(order.recipientName) && "font-bengali")}>{order.recipientName}</b>
          <b className="text-[17px] leading-tight font-semibold tabular-nums">{formatPhone(order.recipientPhone)}</b>
          <span className={cn("mt-1 text-sm leading-snug", isBangla(address) && "font-bengali")}>{address}</span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="flex flex-col">
            <span>Invoice {order.orderNumber}</span>
            <span>{plural(unitCount(order.items), "item")}</span>
          </span>
          <span className="flex flex-col items-end">
            <span className="text-[11px]">Cash to collect</span>
            <b className="font-heading text-[26px] leading-none font-bold tabular-nums">{formatTaka(money(order.courierCodAmount ?? 0))}</b>
          </span>
        </div>

        <div className="border-t border-black pt-2 text-[11px]">From {sender}</div>
      </article>
    </>
  );
}
