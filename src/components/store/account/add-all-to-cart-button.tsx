"use client";

import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { cartActions } from "@/hooks/use-store-cart";
import { itemsLabel } from "@/lib/store-account";
import { isInStock } from "@/lib/store-product";
import type { ProductSummary } from "@/types/store-product";

export function AddAllToCartButton({ products }: { products: ProductSummary[] }) {
  const addAll = () => {
    const added = products.filter(isInStock).filter((product) => cartActions.ensure(product)).length;
    if (added) toast.success("Added to cart", { description: `${itemsLabel(added)} from your wishlist` });
    else toast.error("Nothing to add", { description: "Your saved items are out of stock" });
  };

  return (
    <StoreButton className="h-[42px]" onClick={addAll}>
      <Icon name="cart" size={16} strokeWidth={1.8} />
      Add all to cart
    </StoreButton>
  );
}
