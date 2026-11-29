"use client";

import { MobileStickyBar } from "@/components/store/ui/mobile-sticky-bar";
import { useProductDetail } from "./product-detail-provider";

const ACTION =
  "flex h-[50px] flex-1 cursor-pointer items-center justify-center rounded-full border-0 font-sans text-[14.5px] leading-none font-semibold no-underline disabled:cursor-not-allowed disabled:opacity-45";

export function ProductStickyBar() {
  const { inStock, addToCart, buyNow } = useProductDetail();

  return (
    <MobileStickyBar className="mx-0 gap-2.5 rounded-[22px] p-2.5">
      <button type="button" onClick={addToCart} disabled={!inStock} className={`${ACTION} bg-[#fff1e8] text-brand-text`}>
        {inStock ? "Add to Cart" : "Out of stock"}
      </button>
      <button type="button" onClick={buyNow} disabled={!inStock} className={`${ACTION} bg-choco text-white`}>
        Buy Now
      </button>
    </MobileStickyBar>
  );
}
