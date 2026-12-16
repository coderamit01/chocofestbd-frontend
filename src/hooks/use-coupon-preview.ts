"use client";

import { useEffect, useState } from "react";
import { previewOrderAction } from "@/actions/order.actions";
import { SEARCH_DEBOUNCE_MS } from "@/config/search";
import { money } from "@/lib/order-display";

type CouponRequest = Parameters<typeof previewOrderAction>[0] & { couponCode: string };

type CouponResult = { key: string; code: string; ok: boolean; message: string; discount: number; delivery: number | null };

const NO_RESULT: CouponResult = { key: "", code: "", ok: false, message: "", discount: 0, delivery: null };

export function useCouponPreview(request: CouponRequest | null) {
  const key = request ? JSON.stringify(request) : "";
  const [result, setResult] = useState(NO_RESULT);

  useEffect(() => {
    if (!key) return;
    let active = true;
    const timer = setTimeout(async () => {
      const payload = JSON.parse(key) as CouponRequest;
      const { success, data, message } = await previewOrderAction(payload);
      if (!active) return;
      setResult({
        key,
        code: payload.couponCode,
        ok: success && !!data,
        message: success ? `${payload.couponCode} applied` : message,
        discount: money(data?.discountAmount ?? 0),
        delivery: data?.deliveryCharge ? money(data.deliveryCharge) : null,
      });
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key]);

  const current = request && result.code === request.couponCode ? result : NO_RESULT;

  return { ...current, isChecking: !!key && result.key !== key };
}
