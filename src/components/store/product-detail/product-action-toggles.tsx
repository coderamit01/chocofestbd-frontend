"use client";

import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { useProductWishlist } from "./product-detail-provider";

export function ProductActionToggles() {
  const { wished, toggleWish } = useProductWishlist();

  return (
    <button
      type="button"
      aria-pressed={wished}
      onClick={toggleWish}
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-[7px] rounded-full border border-[#ece4de] bg-white px-3.5 font-sans text-[13px] leading-none font-medium text-[#3f3531] transition-[background-color,color,border-color] duration-150 hover:border-[#ffd0b5] hover:text-brand-text focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35",
        wished && "border-brand bg-brand-50 text-brand-text hover:border-brand [&_svg]:fill-current",
      )}
    >
      <Icon name="heart" size={16} strokeWidth={1.8} />
      {wished ? "In wishlist" : "Wishlist"}
    </button>
  );
}
