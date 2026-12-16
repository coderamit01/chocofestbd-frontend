"use client";

import { useEffect, useState } from "react";
import { CourierClient } from "@/services/courier.client";

export function useDeliveryRate(phone: string) {
  const [result, setResult] = useState<{ phone: string; rate: number | null } | null>(null);

  useEffect(() => {
    let active = true;
    CourierClient.phoneFraudCheck(phone)
      .then(({ data }) => active && setResult({ phone, rate: data?.successRate ?? null }))
      .catch(() => active && setResult(null));
    return () => {
      active = false;
    };
  }, [phone]);

  return result?.phone === phone ? result.rate : null;
}
