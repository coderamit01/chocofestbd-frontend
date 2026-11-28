import type { ProductSummary } from "@/types/store-product";

export type ServerWishlistItem = {
  id: string;
  createdAt: string;
  product: {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    price: string;
    discountPrice: string | null;
    stock: number;
  };
};

export type ServerWishlistMerge = {
  added: number;
  skipped: number;
};

export type WishlistState = {
  userId: string | null;
  ready: boolean;
  items: ProductSummary[];
  ids: string[];
};
