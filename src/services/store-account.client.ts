import { apiRequest } from "@/lib/api-client";
import type { OrderInvoice } from "@/types/order";
import type { Profile } from "@/types/profile";
import type { ProfileValues } from "@/types/store-account";
import type { ServerCustomerOrderDetail, ServerTrackedOrder, TrackQuery } from "@/types/store-order";

export const accountApi = {
  updateProfile: (userId: string, { name, phone }: ProfileValues) =>
    apiRequest<Profile>(`/users/${encodeURIComponent(userId)}`, {
      method: "PUT",
      body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
    }),
  order: (orderId: string) =>
    apiRequest<ServerCustomerOrderDetail>(`/orders/my/${encodeURIComponent(orderId)}`, { cache: "no-store" }),
  track: ({ orderNumber, phone }: TrackQuery) =>
    apiRequest<ServerTrackedOrder>(
      `/orders/track?${new URLSearchParams({ orderNumber, phone })}`,
      { cache: "no-store" },
    ),
  invoice: ({ orderNumber, phone }: TrackQuery) =>
    apiRequest<OrderInvoice>(
      `/orders/track/invoice?${new URLSearchParams({ orderNumber, phone })}`,
      { cache: "no-store" },
    ),
};
