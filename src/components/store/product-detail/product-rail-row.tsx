"use client";

import { useId } from "react";
import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { ProductCard } from "@/components/store/product/product-card";
import { scrollRail } from "@/lib/rail-scroll";
import type { ProductSummary } from "@/types/store-product";

type ProductRailRowProps = { products: ProductSummary[]; label: string };

export function ProductRailRow({ products, label }: ProductRailRowProps) {
  const rowId = useId();
  const count = products.length;
  // Only when the row overflows: 5 cards fit on desktop, 3 on tablet, about 2 on mobile
  const arrowVisibility = cn(count <= 5 && "min-[1181px]:hidden", count <= 3 && "min-[901px]:hidden", count <= 2 && "hidden");

  const arrow = (direction: 1 | -1) => (
    <button
      type="button"
      aria-label={`${direction < 0 ? "Previous" : "Next"} ${label}`}
      aria-controls={rowId}
      onClick={() => scrollRail(rowId, direction)}
      className={cn(
        "absolute top-[32%] z-2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink shadow-[0_4px_12px_rgba(34,21,16,.14)] transition-colors hover:bg-brand hover:text-white focus-visible:shadow-focus focus-visible:outline-none max-[900px]:size-7.5",
        direction < 0 ? "-left-4.5 max-[900px]:-left-1.5" : "-right-4.5 max-[900px]:-right-1.5",
        arrowVisibility,
      )}
    >
      <Icon name={direction < 0 ? "chevronLeft" : "chevronRight"} size={17} strokeWidth={2} className="max-[900px]:size-[15px]" />
    </button>
  );

  return (
    <div className="relative">
      {arrow(-1)}
      <div
        id={rowId}
        className="-mt-0.5 -mb-7 grid snap-x snap-mandatory auto-cols-[calc((100%-72px)/5)] grid-flow-col gap-4.5 overflow-x-auto pt-0.5 pb-7 scrollbar-none max-[1180px]:auto-cols-[calc((100%-36px)/3)] max-[900px]:-mb-5.5 max-[900px]:auto-cols-[calc((100%-10px)/2.15)] max-[900px]:gap-2.5"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="snap-start" />
        ))}
      </div>
      {arrow(1)}
    </div>
  );
}
