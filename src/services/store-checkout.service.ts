import { cacheLife } from "next/cache";
import { apiRequest } from "@/lib/api-client";
import { toDeliveryZone, toPaymentOptions } from "@/lib/store-checkout";
import { getStoreSettings } from "@/services/store-setting.service";
import type {
  DeliveryZone,
  LocationOption,
  PaymentOption,
  PublicDeliveryZone,
} from "@/types/store-checkout";

export async function getDeliveryZones(): Promise<DeliveryZone[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const { data } = await apiRequest<PublicDeliveryZone[]>("/delivery-zones");
    return (data ?? []).map(toDeliveryZone);
  } catch {
    return [];
  }
}

export async function getPaymentOptions(): Promise<PaymentOption[]> {
  const { paymentMethods } = await getStoreSettings();
  return toPaymentOptions(paymentMethods);
}

export async function getDistricts(): Promise<string[]> {
  "use cache";
  cacheLife("days");

  try {
    const { data } = await apiRequest<LocationOption[]>("/locations/districts");
    return (data ?? []).map((district) => district.name);
  } catch {
    return [];
  }
}
