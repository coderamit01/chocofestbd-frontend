"use client";

import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { formatTaka } from "@/lib/utils";
import { ProductQuantity } from "./product-quantity";
import { useProductDetail } from "./product-detail-provider";

export function ProductBuyRow() {
  const { product, quantity, inStock, addToCart, buyNow } = useProductDetail();

  return (
    <div className="grid grid-cols-[auto_1fr_auto] gap-2.5 pt-1 max-[900px]:grid-cols-2 max-[900px]:pt-0">
      <ProductQuantity />
      <StoreButton
        onClick={addToCart}
        disabled={!inStock}
        className="h-[54px] text-[15px] max-[900px]:h-[50px] max-[900px]:px-3 max-[900px]:text-[14.5px]"
      >
        <Icon name="cart" size={18} strokeWidth={1.8} />
        {inStock ? (
          <span>
            Add to cart<span className="max-[900px]:hidden"> · {formatTaka(product.price * quantity)}</span>
          </span>
        ) : (
          "Out of stock"
        )}
      </StoreButton>
      <StoreButton
        onClick={buyNow}
        disabled={!inStock}
        className="h-[54px] bg-choco bg-none px-7 shadow-none hover:bg-ink max-[900px]:h-[50px] max-[900px]:px-3 max-[900px]:text-[14.5px]"
      >
        Buy now
      </StoreButton>
    </div>
  );
}
