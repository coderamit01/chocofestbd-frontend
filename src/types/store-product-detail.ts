import type { ProductSummary } from "@/types/store-product";

export type ProductStockState = {
  label: string;
  tone: "ok" | "low" | "out";
};

export type RecentlyViewedState = {
  items: ProductSummary[];
};
