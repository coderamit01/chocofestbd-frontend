"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { TRACK_INVALID, TRACK_NOT_FOUND } from "@/config/store-track";
import { ApiError, apiErrorMessage } from "@/lib/api-client";
import { normalizePhone, orderStatusMeta } from "@/lib/store-account";
import { isTrackable, normalizeOrderNumber, toTrackedOrder } from "@/lib/store-track";
import { accountApi } from "@/services/store-account.client";
import type { TrackedOrder } from "@/types/store-order";
import { TrackLookupForm } from "./track-lookup-form";
import { TrackResult } from "./track-result";

type TrackOrderProps = {
  initialOrder?: string;
  initialPhone?: string;
};

export function TrackOrder({ initialOrder = "", initialPhone = "" }: TrackOrderProps) {
  const [orderNumber, setOrderNumber] = useState(normalizeOrderNumber(initialOrder));
  const [phone, setPhone] = useState(normalizePhone(initialPhone));
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [searching, startSearching] = useTransition();
  const autoSubmitted = useRef(false);

  const find = (number: string, mobile: string) => {
    if (!isTrackable(number, mobile)) {
      setError(TRACK_INVALID);
      setOrder(null);
      return;
    }

    startSearching(async () => {
      try {
        const { data } = await accountApi.track({ orderNumber: number.trim(), phone: mobile });
        if (!data) throw new ApiError(TRACK_NOT_FOUND, 404);
        const tracked = toTrackedOrder(data, mobile);
        setOrder(tracked);
        toast.success("Order found", {
          description: `${tracked.number} · ${orderStatusMeta(tracked.status).label}`,
        });
      } catch (caught) {
        setOrder(null);
        if (caught instanceof ApiError && caught.status === 404) setError(TRACK_NOT_FOUND);
        else toast.error(apiErrorMessage(caught));
      }
    });
  };

  useEffect(() => {
    if (autoSubmitted.current || !isTrackable(initialOrder, normalizePhone(initialPhone))) return;
    autoSubmitted.current = true;
    find(normalizeOrderNumber(initialOrder), normalizePhone(initialPhone));
  });

  return (
    <div className="grid grid-cols-[380px_1fr] items-start gap-5 pt-2.5 max-[900px]:grid-cols-1">
      <TrackLookupForm
        orderNumber={orderNumber}
        phone={phone}
        error={error}
        searching={searching}
        onOrderNumberChange={(value) => {
          setOrderNumber(normalizeOrderNumber(value));
          setError(null);
        }}
        onPhoneChange={(value) => {
          setPhone(normalizePhone(value));
          setError(null);
        }}
        onSubmit={() => find(orderNumber, phone)}
      />
      {order && <TrackResult order={order} />}
    </div>
  );
}
