"use server";

import { revalidateTag } from "next/cache";
import { STORE_COLLECTIONS_TAG } from "@/config/store-catalog";
import type { ApiResponse } from "@/lib/api-client";
import { CollectionService } from "@/services/collection.service";
import type { CollectionPayload } from "@/types/collection";
import { runCatalogAction } from "./catalog-action";

/** Collections feed home page sections such as Best Selling, so the store cache is refreshed after each change. */
async function runCollectionAction<T>(request: () => Promise<ApiResponse<T>>) {
  const result = await runCatalogAction(request);
  if (result.success) revalidateTag(STORE_COLLECTIONS_TAG, "max");
  return result;
}

export async function saveCollectionAction(collectionId: string | null, payload: CollectionPayload) {
  return runCollectionAction(() =>
    collectionId ? CollectionService.updateCollection(collectionId, payload) : CollectionService.createCollection(payload)
  );
}

export async function setCollectionActiveAction(collectionId: string, isActive: boolean) {
  return runCollectionAction(() => CollectionService.updateCollection(collectionId, { isActive }));
}

export async function setCollectionProductsAction(collectionId: string, productIds: string[]) {
  return runCollectionAction(() => CollectionService.setProducts(collectionId, productIds));
}

export async function deleteCollectionAction(collectionId: string) {
  return runCollectionAction(() => CollectionService.deleteCollection(collectionId));
}
