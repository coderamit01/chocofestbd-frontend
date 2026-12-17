import { toProductSnapshot } from "@/lib/store-catalog";
import { getStoreProducts } from "@/services/store-product.service";
import type { HomeRail } from "@/types/store-home-rail";

export async function getRailProducts({ query, fallbackQuery }: HomeRail) {
  const products = await getStoreProducts(query);
  const rail = products.length || !fallbackQuery ? products : await getStoreProducts(fallbackQuery);
  return rail.map(toProductSnapshot);
}
