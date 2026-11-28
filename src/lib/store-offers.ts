import { discountPercent } from "@/lib/store-product";
import type { ProductSummary } from "@/types/store-product";

export const pickDeals = <T extends ProductSummary>(products: T[], limit: number) =>
  products
    .filter((product) => product.oldPrice)
    .sort((a, b) => discountPercent(b) - discountPercent(a))
    .slice(0, limit);
