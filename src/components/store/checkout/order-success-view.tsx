"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/shared/icon";
import { OrderAccountCta } from "@/components/store/checkout/order-account-cta";
import { OrderDeliveryDetails } from "@/components/store/checkout/order-delivery-details";
import { OrderSuccessEmpty } from "@/components/store/checkout/order-success-empty";
import { OrderSuccessHero } from "@/components/store/checkout/order-success-hero";
import { OrderTimeline } from "@/components/store/checkout/order-timeline";
import { StoreButton } from "@/components/store/ui/store-button";
import { StoreCard } from "@/components/store/ui/store-card";
import { StoreCardTitle } from "@/components/store/ui/store-card-title";
import { PAYMENT_LABELS } from "@/config/store-checkout";
import { cartActions, useStoreCart } from "@/hooks/use-store-cart";
import { copyWithToast } from "@/lib/clipboard";
import { firstName } from "@/lib/store-cart";
import { deliveryDays } from "@/lib/store-checkout";
import { formatPhone, formatTaka } from "@/lib/utils";
import type { OrderTimelineStep } from "@/types/store-checkout";

export function OrderSuccessView() {
  const orderNumber = useSearchParams().get("order");
  const { ready, order: placed } = useStoreCart();
  const current = placed && (!orderNumber || placed.order.orderNumber === orderNumber) ? placed : null;

  useEffect(() => {
    if (current) cartActions.settleOrder();
  }, [current]);

  if (!ready) return <div className="min-h-[60vh]" />;
  if (!current) return <OrderSuccessEmpty orderNumber={orderNumber} />;

  const { order, estimatedDays, guest } = current;
  const phone = formatPhone(order.recipientPhone);
  const eta = deliveryDays({ estimatedDays });
  const cod = order.paymentMethod === "COD";

  const timeline: OrderTimelineStep[] = [
    { title: "Order placed", description: "Just now", state: "done" },
    cod
      ? { title: "Confirmation call", description: "We’ll call you shortly", state: "now" }
      : { title: "Payment check", description: `We’re verifying TrxID ${order.paymentTransactionId ?? ""}`, state: "now" },
    { title: "Packed & dispatched", description: "We’ll share the rider’s number", state: "todo" },
    { title: "Delivered", description: eta, state: "todo" },
  ];

  const details = [
    {
      label: "Deliver to",
      value: (
        <>
          {order.recipientName} · {phone}
          <br />
          {order.address}, {order.area}, {order.district}
        </>
      ),
    },
    { label: "Delivery", value: `${order.deliveryZoneName} · ${eta}` },
    {
      label: "Payment",
      value: (
        <>
          {PAYMENT_LABELS[order.paymentMethod]} · <b>{formatTaka(order.total)}</b>{" "}
          {cod ? "due on delivery" : "sent, awaiting verification"}
        </>
      ),
    },
  ];

  return (
    <div className="mx-auto flex max-w-[1040px] flex-col gap-[18px] pt-7 max-[900px]:pt-3.5">
      <OrderSuccessHero
        firstName={firstName(order.recipientName)}
        phone={phone}
        orderNumber={order.orderNumber}
        onCopy={() => copyWithToast(order.orderNumber, "Copied", `Order ${order.orderNumber}`)}
      />
      <div className="grid grid-cols-2 gap-[18px] max-[900px]:grid-cols-1">
        <StoreCard as="section">
          <StoreCardTitle>What happens next</StoreCardTitle>
          <OrderTimeline steps={timeline} />
          <div className="flex flex-wrap gap-2.5">
            <StoreButton href="/track-order" className="flex-1">
              <Icon name="truck" size={17} strokeWidth={1.8} />
              Track order
            </StoreButton>
            <StoreButton href="/" variant="ghost" className="flex-1">
              Continue shopping
            </StoreButton>
          </div>
        </StoreCard>
        <OrderDeliveryDetails details={details} items={order.items} />
      </div>
      {guest && <OrderAccountCta phone={order.recipientPhone} />}
    </div>
  );
}
