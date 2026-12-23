import { serverApiRequest } from "@/lib/server-api";
import type {
  AdminOrderCourierInfo,
  BulkCourierResult,
  Courier,
  CourierFraudCheck,
  CourierSendOptions,
  CourierSettings,
  CourierSettingsPayload,
  PathaoStore,
  SendToCourierPayload,
} from "@/types/courier";

export const CourierService = {
  getSettings: () => serverApiRequest<CourierSettings>("/couriers/settings"),

  updateSettings: (payload: CourierSettingsPayload) =>
    serverApiRequest<CourierSettings>("/couriers/settings", { method: "PUT", body: JSON.stringify(payload) }),

  test: (courier: Courier) =>
    serverApiRequest<{ message: string; stores?: PathaoStore[]; balance?: number }>(`/couriers/settings/${courier}/test`, { method: "POST" }),

  getSendOptions: (orderId: string) => serverApiRequest<CourierSendOptions>(`/couriers/orders/${orderId}/options`),

  getFraudCheck: (orderId: string) => serverApiRequest<CourierFraudCheck>(`/couriers/orders/${orderId}/fraud-check`),

  send: (orderId: string, payload: SendToCourierPayload) =>
    serverApiRequest<AdminOrderCourierInfo>(`/couriers/orders/${orderId}/send`, { method: "POST", body: JSON.stringify(payload) }),

  sendBulk: (courier: Courier, orderIds: string[]) =>
    serverApiRequest<BulkCourierResult>("/couriers/orders/bulk", { method: "POST", body: JSON.stringify({ courier, orderIds }) }),

  requestReturn: (orderId: string) => serverApiRequest<AdminOrderCourierInfo>(`/couriers/orders/${orderId}/return`, { method: "POST" }),

  refresh: (orderId: string) => serverApiRequest<AdminOrderCourierInfo>(`/couriers/orders/${orderId}/refresh`, { method: "POST" }),
};
