import { apiRequest } from "@/lib/api-client";
import type { CourierFraudCheck, CourierSendOptions, PathaoArea, PathaoCity, PathaoQuote, PathaoQuoteRequest, PathaoStore, PathaoZone } from "@/types/courier";

export const CourierClient = {
  sendOptions: (orderId: string) => apiRequest<CourierSendOptions>(`/couriers/orders/${orderId}/options`),
  fraudCheck: (orderId: string) => apiRequest<CourierFraudCheck>(`/couriers/orders/${orderId}/fraud-check`),
  phoneFraudCheck: (phone: string) => apiRequest<CourierFraudCheck>(`/couriers/fraud-check?${new URLSearchParams({ phone })}`),
  pathaoStores: () => apiRequest<PathaoStore[]>("/couriers/pathao/stores"),
  pathaoCities: () => apiRequest<PathaoCity[]>("/couriers/pathao/cities"),
  pathaoZones: (cityId: number) => apiRequest<PathaoZone[]>(`/couriers/pathao/cities/${cityId}/zones`),
  pathaoAreas: (zoneId: number) => apiRequest<PathaoArea[]>(`/couriers/pathao/zones/${zoneId}/areas`),
  pathaoQuote: (quote: PathaoQuoteRequest) =>
    apiRequest<PathaoQuote>("/couriers/pathao/quote", {
      method: "POST",
      body: JSON.stringify(quote),
    }),
};
