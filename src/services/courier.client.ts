import { apiRequest } from "@/lib/api-client";
import type { CourierSendOptions, PathaoArea, PathaoCity, PathaoStore, PathaoZone } from "@/types/courier";

/** Lookups the "Send to courier" dialog loads in the browser as staff pick options */
export const CourierClient = {
  sendOptions: (orderId: string) => apiRequest<CourierSendOptions>(`/couriers/orders/${orderId}/options`),
  steadfastBalance: () => apiRequest<{ balance: number }>("/couriers/steadfast/balance"),
  pathaoStores: () => apiRequest<PathaoStore[]>("/couriers/pathao/stores"),
  pathaoCities: () => apiRequest<PathaoCity[]>("/couriers/pathao/cities"),
  pathaoZones: (cityId: number) => apiRequest<PathaoZone[]>(`/couriers/pathao/cities/${cityId}/zones`),
  pathaoAreas: (zoneId: number) => apiRequest<PathaoArea[]>(`/couriers/pathao/zones/${zoneId}/areas`),
  pathaoQuote: (quote: { storeId: number; cityId: number; zoneId: number; weight: number }) =>
    apiRequest<{ price: number | null; discount: number; codPercentage: number | null }>("/couriers/pathao/quote", {
      method: "POST",
      body: JSON.stringify(quote),
    }),
};
