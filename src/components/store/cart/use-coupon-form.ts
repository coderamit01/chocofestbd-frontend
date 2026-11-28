"use client";

import { useState } from "react";
import { toast } from "sonner";
import { cartActions } from "@/hooks/use-store-cart";
import { toCheckoutItems } from "@/lib/store-cart";
import { apiErrorDetail } from "@/lib/store-checkout";
import { formatTaka } from "@/lib/utils";
import { checkoutApi } from "@/services/store-checkout.client";
import type { CartLine } from "@/types/store-cart";
import type { DeliveryZone } from "@/types/store-checkout";

type CouponFormOptions = {
  lines: CartLine[];
  zone: DeliveryZone | null;
  phone?: string;
};

export function useCouponForm({ lines, zone, phone }: CouponFormOptions) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const apply = async () => {
    const code = input.trim().toUpperCase();
    if (!code) return setError("Enter a coupon code");
    if (busy) return;

    setBusy(true);
    try {
      const { data } = await checkoutApi.applyCoupon({
        code,
        items: toCheckoutItems(lines),
        ...(phone && { phone }),
        ...(zone && { deliveryCharge: zone.charge.toFixed(2) }),
      });
      cartActions.applyCoupon(data?.coupon.code ?? code);
      setInput("");
      setError(undefined);
      toast.success("Coupon applied", {
        description: data?.freeDelivery ? `${code} · free delivery` : `${code} · you save ${formatTaka(data?.discountAmount ?? 0)}`,
      });
    } catch (failure) {
      setError(apiErrorDetail(failure));
    } finally {
      setBusy(false);
    }
  };

  const change = (value: string) => {
    setInput(value);
    setError(undefined);
  };

  return { input, error, busy, change, apply };
}
