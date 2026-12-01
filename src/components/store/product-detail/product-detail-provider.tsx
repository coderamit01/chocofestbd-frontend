"use client";

import { useRouter } from "next/navigation";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { STORE_ROUTES } from "@/config/store-header";
import { cartActions, useCartQuantity } from "@/hooks/use-store-cart";
import { useIsWishlisted, wishlistActions } from "@/hooks/use-store-wishlist";
import { maxCartQuantity } from "@/lib/store-cart";
import { tracking } from "@/lib/tracking";
import { formatTaka } from "@/lib/utils";
import type { ProductSummary } from "@/types/store-product";

type ProductDetailState = {
  product: ProductSummary;
  quantity: number;
  setQuantity: (value: number) => void;
  maxQuantity: number;
  inStock: boolean;
  inCart: number;
  added: boolean;
  addToCart: () => void;
  buyNow: () => void;
};

const ProductDetailContext = createContext<ProductDetailState | null>(null);

export function useProductDetail() {
  const value = use(ProductDetailContext);
  if (!value) throw new Error("useProductDetail must be used inside ProductDetailProvider");
  return value;
}

export function useProductWishlist() {
  const { product } = useProductDetail();
  const wished = useIsWishlisted(product.id);

  const toggleWish = () => {
    const saved = wishlistActions.toggle(product);
    toast.success(saved ? "Saved to wishlist" : "Removed from wishlist", { description: product.name });
  };

  return { wished, toggleWish };
}

type ProductDetailProviderProps = {
  product: ProductSummary;
  children: ReactNode;
};

export function ProductDetailProvider({ product, children }: ProductDetailProviderProps) {
  const router = useRouter();
  const maxQuantity = maxCartQuantity(product);
  const inCart = useCartQuantity(product.id);
  const [selected, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const quantity = Math.min(selected, Math.max(1, maxQuantity));

  useEffect(() => {
    tracking.viewItem({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }, [product.id, product.name, product.price]);

  const addToCart = () => {
    if (!cartActions.add(product, quantity)) return;
    setAdded(true);
    toast.success("Added to cart", {
      description: `${quantity} × ${product.name} · ${formatTaka(product.price * quantity)}`,
    });
  };

  const buyNow = () => {
    if (inCart || cartActions.add(product, quantity)) router.push(STORE_ROUTES.checkout);
  };

  return (
    <ProductDetailContext
      value={{
        product,
        quantity,
        setQuantity,
        maxQuantity,
        inStock: maxQuantity > 0,
        inCart,
        added: added && inCart > 0,
        addToCart,
        buyNow,
      }}
    >
      {children}
    </ProductDetailContext>
  );
}
