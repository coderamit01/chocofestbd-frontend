"use client";

import { ProductGrid } from "@/components/store/ui/product-grid";
import { useStoreWishlist } from "@/hooks/use-store-wishlist";
import { AccountEmpty } from "./account-empty";
import { AccountHeading } from "./account-heading";
import { AddAllToCartButton } from "./add-all-to-cart-button";

export function WishlistView() {
  const { ready, items } = useStoreWishlist();

  return (
    <>
      <AccountHeading
        title={
          <>
            Wishlist {ready && <span className="font-sans text-base text-[#8a7f79]">({items.length})</span>}
          </>
        }
      >
        {items.length > 0 && <AddAllToCartButton products={items} />}
      </AccountHeading>
      {items.length > 0 && <ProductGrid products={items} columns={3} />}
      {ready && !items.length && (
        <AccountEmpty
          icon="heart"
          title="Your wishlist is empty"
          description="Tap the heart on any chocolate to save it here for later."
          actionLabel="Browse chocolates"
          actionHref="/shop"
        />
      )}
    </>
  );
}
