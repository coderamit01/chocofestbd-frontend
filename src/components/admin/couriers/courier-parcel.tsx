"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { refreshCourierStatusAction, requestCourierReturnAction } from "@/actions/courier.actions";
import { DangerDialog } from "@/components/shared/danger-dialog";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { COURIER_NAMES, courierTrackingUrl } from "@/config/couriers";
import { parcelLabelPath } from "@/config/orders";
import { courierProgress } from "@/lib/courier-progress";
import { dhakaDayTime, timeAgoFrom } from "@/lib/dhaka-time";
import { bookedBy, returnRequested } from "@/lib/order-activity";
import { cn, formatTaka } from "@/lib/utils";
import type { Courier } from "@/types/courier";
import type { OrderDetail } from "@/types/order";
import { CopyButton } from "../order-detail/copy-button";
import { KeyValues } from "../order-detail/detail-card";
import { CourierLogo } from "./courier-logo";
import { CourierSteps } from "./courier-steps";

type CourierParcelProps = {
  order: OrderDetail;
  courier: Courier;
  now: number;
};

const SOFT_BUTTON = buttonVariants({ variant: "soft", size: "sm" });

export function CourierParcel({ order, courier, now }: CourierParcelProps) {
  const [confirming, setConfirming] = useState(false);
  const [isChecking, startChecking] = useTransition();
  const [isReturning, startReturning] = useTransition();

  const name = COURIER_NAMES[courier];
  const consignmentId = order.courierConsignmentId ?? "";
  const { steps, index, note } = courierProgress(courier, order.courierStatus);
  const trackingUrl = courierTrackingUrl(order, order.recipientPhone);
  const staff = bookedBy(order);
  const requested = returnRequested(order);
  const closed = order.status === "DELIVERED" || order.status === "RETURNED";
  const canReturn = courier === "STEADFAST" && index >= 0 && index < steps.length - 1 && !requested && !closed;
  const checked = order.courierUpdatedAt && ` · checked ${timeAgoFrom(order.courierUpdatedAt, now).toLowerCase()}`;

  const check = () =>
    startChecking(async () => {
      const result = await refreshCourierStatusAction(order.id);
      if (result.success) toast.success("Courier status updated");
      else toast.error("Couldn’t check the status", { description: result.message });
    });

  const requestReturn = () =>
    startReturning(async () => {
      const result = await requestCourierReturnAction(order.id);
      setConfirming(false);
      if (result.success) toast.success("Return requested", { description: "Steadfast will bring it back to your store" });
      else toast.error("Couldn’t request the return", { description: result.message });
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <CourierLogo courier={courier} className="size-11 text-[13px]" />
        <span className="flex min-w-0 flex-col gap-0.5">
          <b className="text-ink">{name}</b>
          {order.courierSentAt && (
            <span className="text-xs text-ink-3">
              Booked {dhakaDayTime(order.courierSentAt)}
              {staff && ` by ${staff}`}
            </span>
          )}
        </span>
      </div>

      <KeyValues
        rows={[
          {
            label: "Consignment",
            value: (
              <>
                <span className="min-w-0 break-all tabular-nums">{consignmentId}</span>
                <CopyButton value={consignmentId} label="Copy consignment ID" />
              </>
            ),
            className: "flex items-center gap-1.5",
          },
          { label: "Tracking", value: order.courierTrackingCode ?? consignmentId, className: "font-mono break-all" },
          { label: "Invoice", value: order.orderNumber, className: "tabular-nums" },
          { label: "COD", value: formatTaka(order.courierCodAmount ?? 0), className: "font-semibold tabular-nums" },
          { label: "Charge", value: order.courierFee ? formatTaka(order.courierFee) : "—", className: "tabular-nums" },
        ]}
      />

      <CourierSteps steps={steps} index={index} />
      <p className="-mt-1 mb-0 text-xs text-ink-3">{note}</p>

      <div className="grid grid-cols-2 gap-2.5">
        {trackingUrl && (
          <a href={trackingUrl} target="_blank" rel="noreferrer" className={SOFT_BUTTON}>
            <Icon name="eye" size={17} strokeWidth={1.8} />
            Track
          </a>
        )}
        <Link href={parcelLabelPath(order.id)} className={cn(SOFT_BUTTON, !trackingUrl && "col-span-full")}>
          <Icon name="print" size={17} strokeWidth={1.8} />
          Print label
        </Link>
      </div>

      {courier === "PATHAO" && (
        <span className="text-center text-xs text-ink-3">To cancel or return, use your Pathao merchant panel — the API doesn’t support it.</span>
      )}
      {canReturn && (
        <Button variant="link" size="sm" className="self-center text-danger" onClick={() => setConfirming(true)}>
          Request return
        </Button>
      )}

      <button type="button" onClick={check} disabled={isChecking} title="Check now" className="cursor-pointer text-center text-xs text-ink-3 hover:text-ink">
        {isChecking ? `Checking with ${name}…` : `Status updates automatically from ${name}${checked || ""}`}
      </button>

      <DangerDialog
        open={confirming}
        title="Request a return?"
        description="Steadfast will bring the parcel back to you instead of delivering it. The order stays as it is."
        confirmLabel="Confirm"
        isPending={isReturning}
        onOpenChange={setConfirming}
        onConfirm={requestReturn}
      />
    </div>
  );
}
