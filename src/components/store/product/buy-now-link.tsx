"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "cn";
import { STORE_ROUTES } from "@/config/store-header";
import { cartActions } from "@/hooks/use-store-cart";
import type { ProductSummary } from "@/types/store-product";

type BuyNowLinkProps = { product: ProductSummary; className?: string };

export function BuyNowLink({ product, className }: BuyNowLinkProps) {
  const buy = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!cartActions.ensure(product)) event.preventDefault();
  };

  return (
    <Link
      href={STORE_ROUTES.checkout}
      prefetch={false}
      onClick={buy}
      className={cn(
        "flex h-9.5 items-center justify-center rounded-sm border border-choco font-sans text-[13px] leading-none font-semibold text-choco no-underline transition-[background-color,color] duration-150 ease-[ease] hover:bg-choco hover:text-white",
        className,
      )}
    >
      Buy now
    </Link>
  );
}
