"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { PageSection } from "@/components/store/ui/page-section";
import { PRODUCT_RAIL_SIZE } from "@/config/store-product-detail";
import { recentlyViewedActions, useRecentlyViewed } from "@/hooks/use-recently-viewed";
import type { ProductSummary } from "@/types/store-product";
import { ProductRailRow } from "./product-rail-row";

export function RecentlyViewed({ product }: { product: ProductSummary }) {
  const products = useRecentlyViewed(product.id, PRODUCT_RAIL_SIZE);

  useEffect(() => {
    recentlyViewedActions.record(product);
  }, [product]);

  if (!products.length) return null;

  const clear = () => {
    recentlyViewedActions.clear();
    toast.success("History cleared", { description: "Recently viewed products removed" });
  };

  return (
    <PageSection
      title="Recently viewed"
      action={
        <button
          type="button"
          onClick={clear}
          className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-sans text-sm font-semibold text-brand-text hover:text-brand"
        >
          Clear history
          <Icon name="chevronRight" size={16} strokeWidth={1.8} />
        </button>
      }
    >
      <ProductRailRow products={products} label="recently viewed products" />
    </PageSection>
  );
}
