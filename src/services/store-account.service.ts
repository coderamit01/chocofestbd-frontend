import { cache } from "react";
import { MY_ORDERS_PAGE_LIMIT } from "@/config/store-account";
import { serverApiRequest } from "@/lib/server-api";
import { toCustomerOrder } from "@/lib/store-account";
import type { Profile } from "@/types/profile";
import type { CustomerOrder, ServerCustomerOrder } from "@/types/store-order";

export const getAccountProfile = cache(async (): Promise<Profile | null> => {
  try {
    const { data } = await serverApiRequest<Profile>("/auth/me");
    return data ?? null;
  } catch {
    return null;
  }
});

const fetchOrderPage = (page: number) =>
  serverApiRequest<ServerCustomerOrder[]>(`/orders/my?page=${page}&limit=${MY_ORDERS_PAGE_LIMIT}`).catch(() => null);

export const getMyOrders = cache(async (): Promise<CustomerOrder[]> => {
  const orders: ServerCustomerOrder[] = [];

  for (let page = 1; ; page += 1) {
    const response = await fetchOrderPage(page);
    orders.push(...(response?.data ?? []));
    if (!response?.meta || page >= response.meta.totalPages) break;
  }

  return orders.map(toCustomerOrder);
});
