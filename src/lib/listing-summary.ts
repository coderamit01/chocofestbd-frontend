import { getAllStoreProducts } from "@/services/store-product.service";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ListingSummary } from "@/types/store-listing-summary";
import type { ProductRef } from "@/types/store-product";

const mostCommon = (refs: (ProductRef | null)[]): ProductRef[] => {
  const counts = new Map<string, { ref: ProductRef; count: number }>();
  refs.forEach((ref) => {
    if (ref) counts.set(ref.id, { ref, count: (counts.get(ref.id)?.count ?? 0) + 1 });
  });
  return [...counts.values()].sort((a, b) => b.count - a.count).map(({ ref }) => ref);
};

export async function getListingSummary(query: StoreProductQuery): Promise<ListingSummary> {
  const products = await getAllStoreProducts(query);

  return {
    total: products.length,
    minPrice: products.length ? Math.min(...products.map((product) => product.price)) : null,
    brands: mostCommon(products.map((product) => product.brand)),
    categories: mostCommon(products.map((product) => product.category)),
  };
}
