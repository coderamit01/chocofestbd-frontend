"use client";

import type { ReactNode } from "react";
import { toast } from "sonner";
import { cn } from "cn";
import { cartActions, useCartQuantity } from "@/hooks/use-store-cart";
import { formatTaka } from "@/lib/utils";
import type { ProductSummary } from "@/types/store-product";

type AddToCartButtonProps = {
  product: ProductSummary;
  quantity?: number;
  icon?: ReactNode;
  className?: string;
  labelClassName?: string;
};

export function AddToCartButton({ product, quantity = 1, icon, className, labelClassName }: AddToCartButtonProps) {
  const inCart = useCartQuantity(product.id);
  const label = inCart ? `✓ In cart (${inCart})` : "Add To Cart";

  const add = () => {
    if (!cartActions.add(product, quantity)) return;
    toast.success(inCart ? "Added one more" : "Added to cart", {
      description: `${product.name} · ${formatTaka(product.price)}`,
    });
  };

  return (
    <button
      type="button"
      onClick={add}
      aria-label={`${label}: ${product.name}`}
      className={cn(
        "inline-flex h-9.5 cursor-pointer items-center justify-center gap-1.5 rounded-sm border-0 bg-brand px-2 font-sans text-[14px] leading-none font-semibold whitespace-nowrap text-white transition-[background-color] duration-150 ease-[ease] hover:bg-[#d9490d]",
        inCart > 0 && "bg-[#e6f6ec] text-[#1f8a4c] hover:bg-[#e6f6ec]",
        className,
      )}
    >
      {icon}
      <span className={labelClassName}>{label}</span>
    </button>
  );
}
