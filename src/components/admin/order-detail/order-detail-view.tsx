"use client";

import { useState } from "react";
import Link from "next/link";
import { OrderCourierCard } from "@/components/admin/couriers/order-courier-card";
import { Icon } from "@/components/shared/icon";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { CANCELLABLE_STATUSES, invoicePath, ORDER_SOURCE_LABELS, ORDERS_PATH } from "@/config/orders";
import { dhakaDateTime } from "@/lib/dhaka-time";
import { paymentDisplay } from "@/lib/order-display";
import type { CourierBookingData } from "@/types/courier";
import type { OrderDetail } from "@/types/order";
import { CancelOrderDialog, ChangeStatusDialog, RefundDialog, VerifyPaymentDialog, type OrderDialog } from "./order-dialogs";
import { OrderActivityCard } from "./order-activity-card";
import { OrderCustomerCard } from "./order-customer-card";
import { OrderCustomerHistory } from "./order-customer-history";
import { OrderDeliveryCard } from "./order-delivery-card";
import { OrderItemsCard } from "./order-items-card";
import { OrderPaymentCard } from "./order-payment-card";
import { OrderProgressCard } from "./order-progress-card";

const COLUMN = "flex min-w-0 flex-col gap-6 max-[900px]:gap-4";

type OrderDetailViewProps = { order: OrderDetail; now: number; courierBooking: CourierBookingData | null };

export function OrderDetailView({ order, now, courierBooking }: OrderDetailViewProps) {
  const [dialog, setDialog] = useState<OrderDialog | null>(null);
  const close = () => setDialog(null);

  const display = paymentDisplay(order);
  const cancelled = order.status === "CANCELLED";
  const closed = cancelled || order.status === "RETURNED";
  const canCancel = CANCELLABLE_STATUSES.includes(order.status);
  const verification = order.paymentVerification.status;
  const canVerify = !closed && (verification === "PENDING" || verification === "REJECTED");
  const canRefund = order.paymentStatus === "PAID" || order.paymentStatus === "PARTIALLY_REFUNDED";
  const cancelEntry = order.statusHistory.find((entry) => entry.status === "CANCELLED");
  const cancelDetails = cancelEntry?.note && cancelEntry.note !== order.cancelReason ? cancelEntry.note : "No details added.";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link href={ORDERS_PATH} className="flex w-fit items-center gap-1.5 text-[12.5px] text-ink-3">
            <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
            Back to orders
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-heading text-[26px] leading-[1.2] font-semibold">
              Order ID: <span className="text-brand">#{order.orderNumber}</span>
            </h2>
            <Badge variant={display.variant}>{display.label}</Badge>
            <StatusBadge kind="order" status={order.status} />
          </div>
          <p className="text-[12.5px] text-ink-3">
            {dhakaDateTime(order.createdAt)} · Invoice {order.invoiceNumber} ·{" "}
            {order.sourceName ? `via ${order.sourceName}` : ORDER_SOURCE_LABELS[order.source]}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href={invoicePath(order.id)} className={buttonVariants({ variant: "outline" })}>
            <Icon name="print" size={18} strokeWidth={1.8} />
            Print invoice
          </Link>
          {canCancel && (
            <Button variant="destructive-soft" onClick={() => setDialog("cancel")}>
              Cancel order
            </Button>
          )}
          {!closed && (
            <Button onClick={() => setDialog("change")}>
              <Icon name="refresh" size={18} strokeWidth={1.8} />
              Change status
            </Button>
          )}
        </div>
      </div>

      {cancelled && (
        <div role="alert" className="flex items-center gap-3 rounded-[14px] bg-danger-soft px-4.5 py-4 text-[#8f2318]">
          <Icon name="xcircle" size={20} strokeWidth={1.8} className="flex-none" />
          <span className="min-w-0 flex-1">
            <b className="font-semibold">Cancelled — {order.cancelReason ?? "No reason given"}.</b> {cancelDetails}
          </span>
          {canRefund && (
            <Button variant="outline" size="sm" onClick={() => setDialog("refund")}>
              Issue refund
            </Button>
          )}
        </div>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)_360px] items-start gap-6 max-[1180px]:grid-cols-1 max-[900px]:gap-4">
        <div className={COLUMN}>
          <OrderItemsCard order={order} />
          <OrderProgressCard order={order} />
          <OrderActivityCard order={order} />
          <OrderCustomerHistory order={order} />
        </div>
        <aside className={COLUMN}>
          <OrderCustomerCard order={order} />
          <OrderDeliveryCard order={order} />
          <OrderCourierCard order={order} now={now} booking={courierBooking} />
          <OrderPaymentCard
            order={order}
            canVerify={canVerify}
            canRefund={canRefund}
            onVerify={() => setDialog("verify")}
            onRefund={() => setDialog("refund")}
          />
        </aside>
      </div>

      {dialog === "change" && <ChangeStatusDialog order={order} onClose={close} />}
      {dialog === "cancel" && <CancelOrderDialog order={order} onClose={close} />}
      {dialog === "verify" && <VerifyPaymentDialog order={order} onClose={close} />}
      {dialog === "refund" && <RefundDialog order={order} onClose={close} />}
    </>
  );
}
