import { getStoreProducts } from "@/services/store-product.service";
import type { HomeRail } from "@/types/store-home-rail";

export async function getRailProducts({ query, fallbackQuery }: HomeRail) {
  const products = await getStoreProducts(query);
  return products.length || !fallbackQuery ? products : getStoreProducts(fallbackQuery);
}
