"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PREVIEW_DELAY } from "@/config/store-checkout";
import { cartActions } from "@/hooks/use-store-cart";
import { toCheckoutItems } from "@/lib/store-cart";
import { apiErrorDetail, toCheckoutPreview } from "@/lib/store-checkout";
import { checkoutApi } from "@/services/store-checkout.client";
import type { CartLine } from "@/types/store-cart";
import type { CheckoutPreview, CheckoutPreviewInput } from "@/types/store-checkout";

type PreviewState = {
  key: string;
  preview: CheckoutPreview | null;
  error: string | null;
};

type OrderPreviewOptions = {
  lines: CartLine[];
  zoneId?: string;
  couponCode: string;
  phone?: string;
};

const fetchPreview = async (input: CheckoutPreviewInput, signal: AbortSignal) => {
  const { data } = await checkoutApi.preview(input, signal);
  return data ? toCheckoutPreview(data) : null;
};

export function useOrderPreview({ lines, zoneId, couponCode, phone }: OrderPreviewOptions) {
  const input: CheckoutPreviewInput = {
    items: toCheckoutItems(lines),
    ...(zoneId && { deliveryZoneId: zoneId }),
    ...(couponCode && { couponCode }),
    ...(phone && { phone }),
  };
  const key = JSON.stringify(input);
  const [state, setState] = useState<PreviewState>({ key: "", preview: null, error: null });

  useEffect(() => {
    const request: CheckoutPreviewInput = JSON.parse(key);
    if (!request.items.length) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        setState({ key, preview: await fetchPreview(request, controller.signal), error: null });
      } catch (error) {
        if (controller.signal.aborted) return;
        const message = apiErrorDetail(error);

        if (request.couponCode) {
          const { couponCode, ...rest } = request;
          const fallback = await fetchPreview(rest, controller.signal).catch(() => null);
          if (controller.signal.aborted) return;
          if (fallback) {
            cartActions.removeCoupon();
            toast.error(`Coupon ${couponCode} removed`, { description: message });
            return;
          }
        }

        setState({ key, preview: null, error: message });
      }
    }, PREVIEW_DELAY);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [key]);

  return {
    preview: state.preview,
    error: state.key === key ? state.error : null,
    loading: state.key !== key,
  };
}
