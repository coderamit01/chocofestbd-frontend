import type { CartState } from "@/types/store-cart";

export const CART_STORAGE_KEY = "chocofest-cart-v3";

export const CART_MAX_QUANTITY = 20;

export const SERVER_CART_MAX_QUANTITY = 50;

export const UPSELL_MAX_PRICE = 500;

export const UPSELL_LIMIT = 4;

export const EMPTY_CART_PICK_LIMIT = 4;

export const EMPTY_CART_STATE: CartState = {
  userId: null,
  ready: false,
  items: [],
  saved: [],
  removed: null,
  zone: null,
  couponCode: "",
  order: null,
};
