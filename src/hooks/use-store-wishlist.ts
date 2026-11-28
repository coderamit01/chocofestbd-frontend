"use client";

import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { EMPTY_WISHLIST_STATE, WISHLIST_STORAGE_KEY } from "@/config/store-wishlist";
import { apiErrorMessage } from "@/lib/api-client";
import { createPersistedStore } from "@/lib/persisted-store";
import { toProductSnapshot } from "@/lib/store-catalog";
import { fromServerWishlistItem } from "@/lib/store-wishlist";
import { wishlistApi } from "@/services/store-wishlist.client";
import type { ProductSummary } from "@/types/store-product";

const store = createPersistedStore({
  key: WISHLIST_STORAGE_KEY,
  initial: EMPTY_WISHLIST_STATE,
  persist: ["userId", "items", "ids"],
});

const update = store.setState;

const without = (items: ProductSummary[], productId: string) => items.filter((item) => item.id !== productId);

async function reload() {
  try {
    const [list, ids] = await Promise.all([wishlistApi.list(), wishlistApi.ids()]);
    update(({ items }) => ({
      ready: true,
      ids: ids.data ?? [],
      items: (list.data ?? []).map((item) =>
        fromServerWishlistItem(item, items.find((known) => known.id === item.product.id)),
      ),
    }));
  } catch (error) {
    toast.error(apiErrorMessage(error));
    update(() => ({ ready: true }));
  }
}

async function sync(userId: string | null) {
  const current = store.getState();

  if (!userId) {
    update(() => (current.userId ? { ...EMPTY_WISHLIST_STATE, ready: true } : { ready: true }));
    return;
  }

  if (current.userId === userId && current.ready) return;

  const guestIds = current.userId === null ? current.ids : [];
  update(() => ({ userId }));

  try {
    if (guestIds.length) await wishlistApi.merge(guestIds);
  } catch (error) {
    toast.error(apiErrorMessage(error));
  }
  await reload();
}

async function mirror(send: () => Promise<unknown>) {
  if (!store.getState().userId) return;
  try {
    await send();
  } catch (error) {
    toast.error(apiErrorMessage(error));
    void reload();
  }
}

function add(product: ProductSummary) {
  update(({ items, ids }) => ({
    items: [toProductSnapshot(product), ...without(items, product.id)],
    ids: ids.includes(product.id) ? ids : [product.id, ...ids],
  }));
  void mirror(() => wishlistApi.add(product.id));
}

function remove(productId: string) {
  update(({ items, ids }) => ({ items: without(items, productId), ids: ids.filter((id) => id !== productId) }));
  void mirror(() => wishlistApi.remove(productId));
}

const has = (productId: string) => store.getState().ids.includes(productId);

export const wishlistActions = {
  sync,
  reload,
  add,
  remove,
  has,
  toggle: (product: ProductSummary) => {
    const saved = has(product.id);
    if (saved) remove(product.id);
    else add(product);
    return !saved;
  },
  clear: () => {
    const { ids } = store.getState();
    update(() => ({ items: [], ids: [] }));
    void mirror(() => Promise.all(ids.map(wishlistApi.remove)));
  },
};

export function useStoreWishlist() {
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getServerState);
  return {
    ...state,
    count: state.ids.length,
    has: (productId: string) => state.ids.includes(productId),
  };
}

export function useIsWishlisted(productId: string) {
  return useSyncExternalStore(
    store.subscribe,
    () => store.getState().ids.includes(productId),
    () => false,
  );
}
