import { apiRequest } from "@/lib/api-client";
import type { ServerCart, ServerCartMerge } from "@/types/store-cart";

type CartItemInput = { productId: string; quantity: number };

const send = <T>(path: string, method: string, body?: object) =>
  apiRequest<T>(path, { method, body: body && JSON.stringify(body) });

export const cartApi = {
  get: () => apiRequest<ServerCart>("/cart", { cache: "no-store" }),
  add: (productId: string, quantity: number) => send<ServerCart>("/cart/items", "POST", { productId, quantity }),
  update: (productId: string, quantity: number) =>
    send<ServerCart>(`/cart/items/${encodeURIComponent(productId)}`, "PATCH", { quantity }),
  remove: (productId: string) => send<ServerCart>(`/cart/items/${encodeURIComponent(productId)}`, "DELETE"),
  clear: () => send<ServerCart>("/cart", "DELETE"),
  merge: (items: CartItemInput[]) => send<ServerCartMerge>("/cart/merge", "POST", { items }),
};
