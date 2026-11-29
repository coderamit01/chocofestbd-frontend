"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiErrorMessage } from "@/lib/api-client";
import { checkoutApi } from "@/services/store-checkout.client";

export function useDistrictAreas(district: string) {
  const [loaded, setLoaded] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!district || loaded[district]) return;

    let active = true;
    checkoutApi
      .areas(district)
      .then(({ data }) => {
        if (active) setLoaded((current) => ({ ...current, [district]: (data ?? []).map((area) => area.name) }));
      })
      .catch((error) => {
        if (active) toast.error(apiErrorMessage(error, "Couldn’t load areas for this district"));
      });

    return () => {
      active = false;
    };
  }, [district, loaded]);

  return district ? (loaded[district] ?? null) : [];
}
