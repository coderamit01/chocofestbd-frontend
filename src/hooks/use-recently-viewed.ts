"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  EMPTY_RECENTLY_VIEWED,
  RECENTLY_VIEWED_LIMIT,
  RECENTLY_VIEWED_STORAGE_KEY,
} from "@/config/store-product-detail";
import { createPersistedStore } from "@/lib/persisted-store";
import { toProductSnapshot } from "@/lib/store-catalog";
import type { ProductSummary } from "@/types/store-product";

const store = createPersistedStore({
  key: RECENTLY_VIEWED_STORAGE_KEY,
  initial: EMPTY_RECENTLY_VIEWED,
  persist: ["items"],
});

export const recentlyViewedActions = {
  record: (product: ProductSummary) =>
    store.setState(({ items }) => ({
      items: [toProductSnapshot(product), ...items.filter((item) => item.id !== product.id)].slice(
        0,
        RECENTLY_VIEWED_LIMIT,
      ),
    })),
  clear: () => store.setState(() => ({ items: [] })),
};

export function useRecentlyViewed(excludeId?: string, limit = RECENTLY_VIEWED_LIMIT) {
  const { items } = useSyncExternalStore(store.subscribe, store.getState, store.getServerState);
  return useMemo(
    () => items.filter((item) => item.id !== excludeId).slice(0, limit),
    [items, excludeId, limit],
  );
}
