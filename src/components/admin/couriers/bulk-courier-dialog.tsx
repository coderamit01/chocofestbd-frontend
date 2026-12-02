"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { sendOrdersToCourierAction } from "@/actions/courier.actions";
import { FormDialog } from "@/components/shared/form-dialog";
import { Icon } from "@/components/shared/icon";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Button } from "@/components/ui/button";
import { COURIER_NAMES, COURIER_SENDABLE_STATUSES, COURIERS } from "@/config/couriers";
import type { BulkCourierResult, Courier } from "@/types/courier";
import type { OrderListItem } from "@/types/order";

type BulkCourierDialogProps = {
  targets: OrderListItem[];
  onClose: () => void;
  onSent: () => void;
};

/** Sends many orders at once. Pathao uses each order’s auto-matched area with the default store and weight. */
export function BulkCourierDialog({ targets, onClose, onSent }: BulkCourierDialogProps) {
  const [courier, setCourier] = useState<Courier>("PATHAO");
  const [result, setResult] = useState<BulkCourierResult | null>(null);
  const [sending, startSending] = useTransition();
  const sendable = targets.filter((order) => COURIER_SENDABLE_STATUSES.includes(order.status));
  const skipped = targets.length - sendable.length;

  const send = () =>
    startSending(async () => {
      const response = await sendOrdersToCourierAction(
        courier,
        sendable.map((order) => order.id),
      );
      if (!response.success || !response.data) {
        toast.error(`Couldn’t send to ${COURIER_NAMES[courier]}`, { description: response.message });
        return;
      }
      setResult(response.data);
      if (response.data.sent) onSent();
      if (!response.data.failed) {
        toast.success(`${response.data.sent} order${response.data.sent === 1 ? "" : "s"} sent to ${COURIER_NAMES[courier]}`);
        onClose();
      }
    });

  const failures = result?.results.filter((item) => !item.ok) ?? [];

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="Send to courier"
      description={`${sendable.length} of ${targets.length} selected order${targets.length === 1 ? "" : "s"} can be sent.`}
      footer={
        result ? (
          <Button onClick={onClose}>Done</Button>
        ) : (
          <>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={send} disabled={!sendable.length} aria-busy={sending || undefined}>
              <Icon name="truck" size={17} strokeWidth={1.8} />
              {sending ? "Sending…" : `Send ${sendable.length} to ${COURIER_NAMES[courier]}`}
            </Button>
          </>
        )
      }
    >
      {result ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-ink">
            <b className="font-semibold text-success">{result.sent} sent</b>
            {result.failed > 0 && (
              <>
                {" · "}
                <b className="font-semibold text-danger">{result.failed} not sent</b>
              </>
            )}
          </p>
          {failures.length > 0 && (
            <ul className="flex max-h-60 flex-col gap-2 overflow-auto">
              {failures.map((item) => (
                <li key={item.orderId} className="rounded-[10px] bg-danger-soft px-3 py-2 text-[13px] text-[#8f2318]">
                  <b className="font-semibold">#{item.orderNumber ?? item.orderId}</b> — {item.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <>
          <SegmentedControl ariaLabel="Courier" options={COURIERS.map((item) => ({ value: item.value, label: item.name }))} value={courier} onChange={setCourier} />
          <ul className="flex flex-col gap-1.5 text-[13px] text-ink-2">
            <li>• Cash to collect is the order total, or 0 for paid orders.</li>
            {courier === "PATHAO" && <li>• Pathao city and zone are matched from each address; orders that can’t be matched are listed so you can send them from the order page.</li>}
            {skipped > 0 && <li>• {skipped} order{skipped === 1 ? " isn’t" : "s aren’t"} confirmed yet or already shipped, and will be skipped.</li>}
          </ul>
        </>
      )}
    </FormDialog>
  );
}
