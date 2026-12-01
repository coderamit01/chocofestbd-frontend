"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { OrderAccountCta } from "@/components/store/checkout/order-account-cta";
import { OrderDeliveryDetails, type DeliveryDetail } from "@/components/store/checkout/order-delivery-details";
import { OrderInvoiceDialog } from "@/components/store/checkout/order-invoice-dialog";
import { OrderHelpCard } from "@/components/store/checkout/order-help-card";
import { OrderSuccessEmpty } from "@/components/store/checkout/order-success-empty";
import { OrderSuccessHero } from "@/components/store/checkout/order-success-hero";
import { OrderSummaryCard } from "@/components/store/checkout/order-summary-card";
import { OrderTimeline } from "@/components/store/checkout/order-timeline";
import { StoreCard } from "@/components/store/ui/store-card";
import { PAYMENT_LABELS } from "@/config/store-checkout";
import { cartActions, useStoreCart } from "@/hooks/use-store-cart";
import { copyWithToast } from "@/lib/clipboard";
import { firstName } from "@/lib/store-cart";
import { tracking } from "@/lib/tracking";
import { deliveryDays } from "@/lib/store-checkout";
import { formatPhone, formatTaka } from "@/lib/utils";
import type { OrderTimelineStep } from "@/types/store-checkout";
import type { StoreContact } from "@/types/store-settings";

export function OrderSuccessView({ contact }: { contact: StoreContact }) {
  const orderNumber = useSearchParams().get("order");
  const { ready, order: placed } = useStoreCart();
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const current = placed && (!orderNumber || placed.order.orderNumber === orderNumber) ? placed : null;

  useEffect(() => {
    if (!current) return;
    // Settling marks the order as seen, so a reload doesn’t count the purchase again
    if (!current.settled) {
      const { order } = current;
      tracking.purchase(
        order.orderNumber,
        order.items.map((item) => ({
          id: item.productId ?? item.id,
          name: item.productName,
          price: Number(item.unitPrice),
          quantity: item.quantity,
        })),
        Number(order.total),
      );
    }
    cartActions.settleOrder();
  }, [current]);

  if (!ready) return <div className="min-h-[60vh]" />;
  if (!current) return <OrderSuccessEmpty orderNumber={orderNumber} />;

  const { order, estimatedDays, guest } = current;
  const eta = deliveryDays({ estimatedDays });
  const cod = order.paymentMethod === "COD";

  const steps: OrderTimelineStep[] = [
    { title: "Order placed", description: "Just now", state: "done" },
    cod
      ? { title: "Confirmation call", description: "Within 30 min", state: "now" }
      : { title: "Payment check", description: "We’re verifying it", state: "now" },
    { title: "Packed & on the way", description: "We’ll SMS you", state: "todo" },
    { title: "Delivered", description: eta, state: "todo" },
  ];

  const details: DeliveryDetail[] = [
    {
      icon: "deliveries",
      label: "Deliver to",
      title: order.recipientName,
      text: `${order.address}, ${order.area}, ${order.district}`,
    },
    { icon: "phone", label: "Phone", title: formatPhone(order.recipientPhone) },
    { icon: "truck", label: "Delivery", title: order.deliveryZoneName, text: `Arrives ${eta}` },
  ];

  return (
    <div className="mx-auto mt-2 flex max-w-[1080px] flex-col gap-[18px] max-[900px]:mt-0">
      <OrderSuccessHero
        firstName={firstName(order.recipientName)}
        orderNumber={order.orderNumber}
        eta={eta}
        paymentLabel={PAYMENT_LABELS[order.paymentMethod]}
        total={formatTaka(Number(order.total))}
        paymentNote={cod ? "due on delivery" : "being verified"}
        onCopy={() => copyWithToast(order.orderNumber, "Copied", `Order ${order.orderNumber}`)}
        onInvoice={() => setInvoiceOpen(true)}
      />

      <StoreCard as="section" aria-label="Order progress" className="px-[30px] pt-[26px] pb-[22px] max-[900px]:px-3.5 max-[900px]:pt-5 max-[900px]:pb-[18px]">
        <OrderTimeline steps={steps} />
      </StoreCard>

      <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-start gap-[18px] max-[900px]:grid-cols-1">
        <OrderSummaryCard order={order} />
        <div className="flex flex-col gap-[18px]">
          <OrderDeliveryDetails details={details} />
          <OrderHelpCard contact={contact} />
        </div>
      </div>

      {guest && <OrderAccountCta phone={order.recipientPhone} />}

      {invoiceOpen && (
        <OrderInvoiceDialog orderNumber={order.orderNumber} phone={order.recipientPhone} onClose={() => setInvoiceOpen(false)} />
      )}
    </div>
  );
}
