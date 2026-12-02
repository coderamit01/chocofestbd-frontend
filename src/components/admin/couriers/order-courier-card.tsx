"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { refreshCourierStatusAction } from "@/actions/courier.actions";
import { Icon } from "@/components/shared/icon";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { COURIER_SENDABLE_STATUSES, COURIERS, courierStatusVariant, courierTrackingUrl } from "@/config/couriers";
import { copyWithToast } from "@/lib/clipboard";
import { dhakaDateTime } from "@/lib/dhaka-time";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard, KeyValues } from "../order-detail/detail-card";
import { SendToCourierDialog } from "./send-to-courier-dialog";

/** Parcel status on the order page, with sending, refreshing and the courier’s update log */
export function OrderCourierCard({ order }: { order: OrderDetail }) {
  const [sending, setSending] = useState(false);
  const [refreshing, startRefreshing] = useTransition();
  const courier = COURIERS.find((item) => item.value === order.courier);
  const canSend = !order.courier && COURIER_SENDABLE_STATUSES.includes(order.status);

  if (!courier && !canSend) return null;

  const address = [order.address, order.area, order.district].filter(Boolean).join(", ");
  const trackingUrl = courierTrackingUrl(order, order.recipientPhone);

  const refresh = () =>
    startRefreshing(async () => {
      const result = await refreshCourierStatusAction(order.id);
      if (result.success) toast.success("Courier status updated");
      else toast.error("Couldn’t refresh the status", { description: result.message });
    });

  return (
    <>
      <DetailCard
        title="Courier"
        className="w-full"
        action={
          courier && (
            <div className="flex flex-wrap items-center gap-2">
              {trackingUrl && (
                <a href={trackingUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                  <Icon name="external" size={15} strokeWidth={1.8} />
                  Track parcel
                </a>
              )}
              <Button variant="outline" size="sm" onClick={refresh} aria-busy={refreshing || undefined}>
                <Icon name="refresh" size={15} strokeWidth={1.8} className={cn(refreshing && "animate-spin")} />
                {refreshing ? "Refreshing…" : "Refresh status"}
              </Button>
            </div>
          )
        }
      >
        {!courier ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-surface-2 px-4 py-3.5">
            <span className="flex items-center gap-3 text-sm text-ink-2">
              <Icon name="truck" size={20} strokeWidth={1.8} className="text-ink-3" />
              Not sent to a courier yet.
            </span>
            <Button size="sm" onClick={() => setSending(true)}>
              <Icon name="truck" size={16} strokeWidth={1.8} />
              Send to courier
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 max-[900px]:grid-cols-1">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex size-10 flex-none items-center justify-center rounded-[11px] font-heading text-[13px] leading-none font-bold text-white"
                  style={{ background: courier.color }}
                >
                  {courier.short}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-heading text-base leading-[1.3] font-semibold text-ink">{courier.name}</span>
                  <span className="text-xs text-ink-3">
                    {order.courierUpdatedAt ? `Updated ${dhakaDateTime(order.courierUpdatedAt)}` : "Waiting for the first update"}
                  </span>
                </span>
                <Badge variant={courierStatusVariant(order.courierStatus)}>{order.courierStatus ?? "Sent"}</Badge>
              </div>
              <KeyValues
                rows={[
                  {
                    label: "Consignment",
                    value: (
                      <button
                        type="button"
                        onClick={() => copyWithToast(order.courierConsignmentId ?? "", "Consignment ID copied")}
                        className="inline-flex items-center gap-1.5 font-mono text-[13px] hover:text-brand-text"
                      >
                        {order.courierConsignmentId}
                        <Icon name="copy" size={13} strokeWidth={1.8} />
                      </button>
                    ),
                  },
                  ...(order.courierTrackingCode ? [{ label: "Tracking code", value: order.courierTrackingCode, className: "font-mono text-[13px]" }] : []),
                  { label: "Cash to collect", value: formatTaka(Number(order.courierCodAmount ?? 0)), className: "tabular-nums" },
                  { label: "Delivery fee", value: order.courierFee ? formatTaka(Number(order.courierFee)) : "—", className: "tabular-nums" },
                  { label: "Sent", value: order.courierSentAt ? dhakaDateTime(order.courierSentAt) : "—" },
                ]}
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2.5">
              <span className="eyebrow">Courier updates</span>
              {order.courierEvents.length ? (
                <ol className="flex flex-col">
                  {order.courierEvents.map((event, index) => (
                    <li key={event.id} className="relative flex gap-3 pb-3.5 last:pb-0">
                      {index < order.courierEvents.length - 1 && <span className="absolute top-4 bottom-0 left-[5px] w-px bg-line" />}
                      <span className={cn("relative mt-1.5 size-[11px] flex-none rounded-full border-2 border-card", index ? "bg-line-2" : "bg-brand")} />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-[13.5px] font-medium text-ink">{event.status}</span>
                        {event.message && <span className="text-xs text-ink-2">{event.message}</span>}
                        <span className="text-xs text-ink-3">{dhakaDateTime(event.createdAt)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-[13px] text-ink-3">No updates yet.</p>
              )}
            </div>
          </div>
        )}
      </DetailCard>

      {sending && <SendToCourierDialog orderId={order.id} orderNumber={order.orderNumber} address={address} onClose={() => setSending(false)} />}
    </>
  );
}
