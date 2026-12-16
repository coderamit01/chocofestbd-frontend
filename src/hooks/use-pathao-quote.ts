"use client";

import { useEffect, useState } from "react";
import { CourierClient } from "@/services/courier.client";
import type { PathaoQuote, PathaoQuoteRequest } from "@/types/courier";

export function usePathaoQuote(request: PathaoQuoteRequest | null) {
  const key = request ? JSON.stringify(request) : "";
  const [quote, setQuote] = useState<{ key: string; data: PathaoQuote | null }>({ key: "", data: null });

  useEffect(() => {
    if (!key) return;
    let active = true;
    const timer = setTimeout(() => {
      CourierClient.pathaoQuote(JSON.parse(key) as PathaoQuoteRequest)
        .then(({ data }) => active && setQuote({ key, data: data ?? null }))
        .catch(() => active && setQuote({ key, data: null }));
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key]);

  return key && quote.key === key ? quote.data : null;
}
