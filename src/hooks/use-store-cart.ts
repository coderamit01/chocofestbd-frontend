"use client";

import { useMemo, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { CART_STORAGE_KEY, EMPTY_CART_STATE } from "@/config/store-cart";
import { apiErrorMessage, type ApiResponse } from "@/lib/api-client";
import { createPersistedStore } from "@/lib/persisted-store";
import {
  cartQuantity,
  cartSummary,
  clampCartQuantity,
  findCartLine,
  fromServerCartLine,
  maxCartQuantity,
} from "@/lib/store-cart";
import { toProductSnapshot } from "@/lib/store-catalog";
import { tracking } from "@/lib/tracking";
import { cartApi } from "@/services/store-cart.client";
import type { CartLine, CartState, PlacedOrder, ServerCart } from "@/types/store-cart";
import type { DeliveryZone } from "@/types/store-checkout";
import type { ProductSummary } from "@/types/store-product";

const store = createPersistedStore<CartState>({
  key: CART_STORAGE_KEY,
  initial: EMPTY_CART_STATE,
  persist: ["userId", "items", "saved", "zone", "couponCode", "order"],
});

let latestRequest = 0;

const update = store.setState;

const replaceLine = (items: CartLine[], line: CartLine) =>
  findCartLine(items, line.product.id)
    ? items.map((item) => (item.product.id === line.product.id ? line : item))
    : [...items, line];

function applyServerCart(cart: ServerCart) {
  update(({ items }) => ({
    ready: true,
    items: cart.items.map((line) => fromServerCartLine(line, findCartLine(items, line.product.id)?.product)),
  }));
}

async function reload() {
  const request = ++latestRequest;
  try {
    const { data } = await cartApi.get();
    if (request === latestRequest && data) applyServerCart(data);
  } catch (error) {
    toast.error(apiErrorMessage(error));
    update(() => ({ ready: true }));
  }
}

async function mirror(send: () => Promise<ApiResponse<ServerCart>>) {
  const { userId } = store.getState();
  if (!userId) return;

  const request = ++latestRequest;
  try {
    const { data } = await send();
    if (request === latestRequest && data && store.getState().userId === userId) applyServerCart(data);
  } catch (error) {
    toast.error(apiErrorMessage(error));
    if (request === latestRequest) void reload();
  }
}

async function sync(userId: string | null) {
  const current = store.getState();

  if (!userId) {
    update(() => (current.userId ? { userId: null, ready: true, items: [], removed: null } : { ready: true }));
    return;
  }

  if (current.userId === userId && current.ready) return;

  const guestItems = current.userId === null ? current.items : [];
  update(() => ({ userId }));

  if (!guestItems.length) return reload();

  const request = ++latestRequest;
  try {
    const { data } = await cartApi.merge(
      guestItems.map(({ product, quantity }) => ({ productId: product.id, quantity })),
    );
    if (request === latestRequest && data) applyServerCart(data.cart);
  } catch (error) {
    toast.error(apiErrorMessage(error));
    void reload();
  }
}

function add(product: ProductSummary, quantity = 1) {
  const current = cartQuantity(store.getState().items, product.id);
  const next = clampCartQuantity(product, current + quantity);

  if (next <= current) {
    const max = maxCartQuantity(product);
    toast.error(max ? `You can add at most ${max} of this product` : "This product is out of stock", {
      description: product.name,
    });
    return false;
  }

  update(({ items }) => ({ items: replaceLine(items, { product: toProductSnapshot(product), quantity: next }) }));
  void mirror(() => cartApi.add(product.id, next - current));
  tracking.addToCart({ id: product.id, name: product.name, price: product.price, quantity: next - current });
  return true;
}

function remove(productId: string) {
  const line = findCartLine(store.getState().items, productId);
  if (!line) return;

  update(({ items }) => ({ items: items.filter((item) => item.product.id !== productId), removed: line }));
  void mirror(() => cartApi.remove(productId));
}

function setQuantity(productId: string, quantity: number) {
  const line = findCartLine(store.getState().items, productId);
  if (!line) return;

  const next = clampCartQuantity(line.product, quantity);
  if (next === 0) return remove(productId);
  if (next === line.quantity) return;

  update(({ items }) => ({ items: replaceLine(items, { ...line, quantity: next }) }));
  void mirror(() => cartApi.update(productId, next));
}

export const cartActions = {
  sync,
  reload,
  add,
  remove,
  setQuantity,
  ensure: (product: ProductSummary) => cartQuantity(store.getState().items, product.id) > 0 || add(product),
  undoRemove: () => {
    const { removed } = store.getState();
    if (!removed) return;
    update(() => ({ removed: null }));
    add(removed.product, removed.quantity);
  },
  saveForLater: (productId: string) => {
    const line = findCartLine(store.getState().items, productId);
    if (!line) return;
    remove(productId);
    update(({ saved }) => ({
      removed: null,
      saved: [...saved.filter((product) => product.id !== productId), line.product],
    }));
  },
  moveToCart: (productId: string) => {
    const product = store.getState().saved.find((item) => item.id === productId);
    if (!product) return;
    update(({ saved }) => ({ saved: saved.filter((item) => item.id !== productId) }));
    if (!cartQuantity(store.getState().items, productId)) add(product);
  },
  removeSaved: (productId: string) =>
    update(({ saved }) => ({ saved: saved.filter((item) => item.id !== productId) })),
  clear: () => {
    update(() => ({ items: [], removed: null }));
    void mirror(cartApi.clear);
  },
  setZone: (zone: DeliveryZone) => update(() => ({ zone })),
  applyCoupon: (couponCode: string) => update(() => ({ couponCode: couponCode.trim().toUpperCase() })),
  removeCoupon: () => update(() => ({ couponCode: "" })),
  placeOrder: (order: PlacedOrder) => update(() => ({ order })),
  settleOrder: () => {
    const { order, userId } = store.getState();
    if (!order || order.settled) return;
    update(() => ({ order: { ...order, settled: true }, items: [], couponCode: "", removed: null }));
    if (userId) void mirror(cartApi.clear);
  },
};

export function useStoreCart() {
  return useSyncExternalStore(store.subscribe, store.getState, store.getServerState);
}

export function useCartQuantity(productId: string) {
  return useSyncExternalStore(
    store.subscribe,
    () => cartQuantity(store.getState().items, productId),
    () => 0,
  );
}

export function useCartCount() {
  return useSyncExternalStore(
    store.subscribe,
    () => store.getState().items.reduce((sum, line) => sum + line.quantity, 0),
    () => 0,
  );
}

export function useCartSummary() {
  const { items, zone } = useStoreCart();
  return useMemo(() => cartSummary(items, zone), [items, zone]);
}
