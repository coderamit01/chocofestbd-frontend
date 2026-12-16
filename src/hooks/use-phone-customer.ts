"use client";

import { useEffect, useState } from "react";
import { searchCustomersAction } from "@/actions/order.actions";
import { SEARCH_DEBOUNCE_MS } from "@/config/search";
import { isPhone } from "@/lib/new-order";
import type { CustomerMatch } from "@/types/order";

export function usePhoneCustomer(phone: string, onFound: (customer: CustomerMatch) => void) {
  const [found, setFound] = useState<CustomerMatch | null>(null);

  useEffect(() => {
    if (!isPhone(phone)) return;
    let active = true;
    const timer = setTimeout(async () => {
      const { data } = await searchCustomersAction(phone);
      const match = data?.find((customer) => customer.phone === phone);
      if (!active || !match) return;
      setFound(match);
      onFound(match);
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [phone, onFound]);

  return found?.phone === phone ? found : null;
}
