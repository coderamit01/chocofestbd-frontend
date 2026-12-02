"use server";

import { refresh, updateTag } from "next/cache";
import { STORE_PRODUCTS_TAG } from "@/config/store-catalog";
import { ApiError, type ApiResponse } from "@/lib/api-client";
import { CollectionService } from "@/services/collection.service";
import { ProductService } from "@/services/product.service";
import type { ActionResult } from "@/types/api";
import type { BulkProductChange } from "@/types/product";

type DataResult<T> = ActionResult & { data?: T };

async function runProductAction<T>(request: () => Promise<ApiResponse<T>>): Promise<DataResult<T>> {
  try {
    const { message, data } = await request();
    updateTag(STORE_PRODUCTS_TAG);
    refresh();
    return { success: true, message, data };
  } catch (error) {
    return {
      success: false,
      message: error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
    };
  }
}

/**
 * Clears the store’s cached products right away, so the next visit shows the saved version
 * (not one more visit with the old copy while a new one builds in the background).
 */
export async function refreshStoreProductsAction() {
  updateTag(STORE_PRODUCTS_TAG);
}

export async function updateProductsAction(productIds: string[], change: BulkProductChange) {
  return runProductAction(() => ProductService.bulkUpdate(productIds, change));
}

export async function trashProductsAction(productIds: string[]) {
  return runProductAction(() => ProductService.bulkTrash(productIds));
}

export async function restoreProductAction(productId: string) {
  return runProductAction(() => ProductService.restore(productId));
}

export async function duplicateProductAction(productId: string) {
  return runProductAction(() => ProductService.duplicate(productId));
}

export async function syncProductCollectionsAction(productId: string, added: string[], removed: string[]): Promise<ActionResult> {
  try {
    await Promise.all(
      [...added, ...removed].map(async (collectionId) => {
        const { data } = await CollectionService.getCollection(collectionId);
        const ids = (data?.products ?? []).map((product) => product.id).filter((id) => id !== productId);
        await CollectionService.setProducts(collectionId, added.includes(collectionId) ? [...ids, productId] : ids);
      })
    );
    refresh();
    return { success: true, message: "Collections updated" };
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Couldn’t update collections." };
  }
}

export async function deleteProductsPermanentlyAction(productIds: string[]): Promise<DataResult<{ deleted: number; failed: number }>> {
  try {
    await ProductService.bulkTrash(productIds);
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Something went wrong. Please try again." };
  }

  const results = await Promise.allSettled(productIds.map((productId) => ProductService.deletePermanently(productId)));
  const failures = results.filter((result): result is PromiseRejectedResult => result.status === "rejected");
  const deleted = results.length - failures.length;

  if (deleted) {
    updateTag(STORE_PRODUCTS_TAG);
    refresh();
  }

  if (!deleted) {
    const reason = failures[0]?.reason;
    return { success: false, message: reason instanceof ApiError ? reason.message : "Something went wrong. Please try again." };
  }

  return { success: true, message: "Deleted permanently", data: { deleted, failed: failures.length } };
}
