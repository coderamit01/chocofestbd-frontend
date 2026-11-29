"use client";

import { STORE_ROUTES } from "@/config/store-header";
import { useStoreWishlist } from "@/hooks/use-store-wishlist";
import { HeaderActionLink } from "./header-action";

export function WishlistAction() {
  const { count } = useStoreWishlist();

  return (
    <HeaderActionLink
      href={STORE_ROUTES.wishlist}
      icon="heart"
      label="Wishlist"
      badge={count}
      aria-label={`Wishlist, ${count} items`}
    />
  );
}
