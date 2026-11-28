import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import { toPrices } from "@/lib/store-catalog";
import type { ProductSummary } from "@/types/store-product";
import type { ServerWishlistItem } from "@/types/store-wishlist";

export const fromServerWishlistItem = ({ product }: ServerWishlistItem, known?: ProductSummary): ProductSummary => ({
  id: product.id,
  slug: product.slug,
  name: product.name,
  image: known?.image ?? product.image ?? PRODUCT_IMAGE_FALLBACK,
  ...toPrices(product),
  stock: known?.stock ?? null,
});
