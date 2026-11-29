import type { ProductSummary } from "@/types/store-product";

export type ProductTrustItem = {
  icon: "shield" | "cash" | "lock";
  title: string;
  note: string;
};

export type ProductStockState = {
  label: string;
  tone: "ok" | "low" | "out";
};

export type RecentlyViewedState = {
  items: ProductSummary[];
};
