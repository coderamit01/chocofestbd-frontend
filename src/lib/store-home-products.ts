import { BEST_SELLING, OFFER_FOR_YOU } from "@/config/store-home";
import { getStoreProducts } from "@/services/store-product.service";
import type { ProductSummary } from "@/types/store-product";

const savingRatio = ({ price, oldPrice = 0 }: ProductSummary) => (oldPrice - price) / oldPrice;

export const getBestSellingProducts = () =>
  getStoreProducts({ sortBy: "popular", inStock: true, limit: BEST_SELLING.count });

export async function getOfferProducts() {
  const products = await getStoreProducts({ sortBy: "newest", inStock: true, limit: OFFER_FOR_YOU.sourceLimit });

  return products
    .filter((product) => product.oldPrice)
    .sort((a, b) => savingRatio(b) - savingRatio(a))
    .slice(0, OFFER_FOR_YOU.count);
}
