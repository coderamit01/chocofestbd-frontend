import type { WishlistState } from "@/types/store-wishlist";

export const WISHLIST_STORAGE_KEY = "chocofest-wishlist";

export const EMPTY_WISHLIST_STATE: WishlistState = {
  userId: null,
  ready: false,
  items: [],
  ids: [],
};
