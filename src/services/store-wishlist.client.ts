import { apiRequest } from "@/lib/api-client";
import type { ServerWishlistItem, ServerWishlistMerge } from "@/types/store-wishlist";

const WISHLIST_FETCH_LIMIT = 100;

export const wishlistApi = {
  list: () => apiRequest<ServerWishlistItem[]>(`/wishlists?limit=${WISHLIST_FETCH_LIMIT}`, { cache: "no-store" }),
  ids: () => apiRequest<string[]>("/wishlists/product-ids", { cache: "no-store" }),
  add: (productId: string) => apiRequest<ServerWishlistItem>("/wishlists", { method: "POST", body: JSON.stringify({ productId }) }),
  remove: (productId: string) => apiRequest<null>(`/wishlists/${encodeURIComponent(productId)}`, { method: "DELETE" }),
  merge: (productIds: string[]) =>
    apiRequest<ServerWishlistMerge>("/wishlists/merge", { method: "POST", body: JSON.stringify({ productIds }) }),
};
