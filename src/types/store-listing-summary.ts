import type { ProductRef } from "@/types/store-product";

export type ListingSummary = {
  total: number;
  minPrice: number | null;
  brands: ProductRef[];
  categories: ProductRef[];
};
