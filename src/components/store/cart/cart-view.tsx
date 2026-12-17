"use client";

import type { ReactNode } from "react";
import { toast } from "sonner";
import { CartHeading } from "@/components/store/cart/cart-heading";
import { CartItemsBox } from "@/components/store/cart/cart-items-box";
import { CartSummary } from "@/components/store/cart/cart-summary";
import { CartUpsell } from "@/components/store/cart/cart-upsell";
import { SavedForLater } from "@/components/store/cart/saved-for-later";
import { useCouponForm } from "@/components/store/cart/use-coupon-form";
import { useOrderPreview } from "@/components/store/checkout/use-order-preview";
import { UPSELL_LIMIT } from "@/config/store-cart";
import { cartActions, useStoreCart } from "@/hooks/use-store-cart";
import { cartQuantity, cartTotals, findCartLine } from "@/lib/store-cart";
import { orderAmounts, resolveZone } from "@/lib/store-checkout";
import type { DeliveryZone, PaymentMethodId } from "@/types/store-checkout";
import type { ProductSummary } from "@/types/store-product";

type CartViewProps = {
  zones: DeliveryZone[];
  payments: PaymentMethodId[];
  upsell: ProductSummary[];
  empty: ReactNode;
};

export function CartView({ zones, payments, upsell, empty }: CartViewProps) {
  const cart = useStoreCart();
  const zone = resolveZone(zones, cart.zone);
  const coupon = useCouponForm({ lines: cart.items, zone });
  const { preview, error } = useOrderPreview({ lines: cart.items, zoneId: zone?.id, couponCode: cart.couponCode });

  const amounts = orderAmounts(cartTotals(cart.items), zone, preview);
  const extras = upsell.filter((product) => !cartQuantity(cart.items, product.id)).slice(0, UPSELL_LIMIT);

  const saveForLater = (productId: string) => {
    const name = findCartLine(cart.items, productId)?.product.name;
    cartActions.saveForLater(productId);
    toast.success("Saved for later", { description: name });
  };

  const addExtra = (product: ProductSummary) => {
    if (cartActions.add(product, 1)) toast.success("Added to cart", { description: product.name });
  };

  if (!cart.ready) {
    return (
      <div className="min-h-[60vh]">
        <CartHeading />
      </div>
    );
  }

  if (!cart.items.length) {
    return (
      <>
        <CartHeading count={0} />
        {empty}
      </>
    );
  }

  return (
    <>
      <CartHeading count={amounts.count} />
      <div className="grid grid-cols-[minmax(0,1fr)_380px] items-start gap-6 max-[1180px]:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-4">
          <CartItemsBox
            lines={cart.items}
            removedName={cart.removed?.product.name}
            onQuantity={cartActions.setQuantity}
            onRemove={cartActions.remove}
            onSave={saveForLater}
            onUndo={cartActions.undoRemove}
          />
          {cart.saved.length > 0 && <SavedForLater products={cart.saved} onMove={cartActions.moveToCart} />}
          {extras.length > 0 && <CartUpsell products={extras} onAdd={addExtra} className="max-[900px]:hidden" />}
        </div>
        <aside className="sticky top-[calc(var(--store-header-h)+16px)] flex flex-col gap-3 max-[1180px]:static">
          <CartSummary
            amounts={amounts}
            zones={zones}
            zone={zone}
            payments={payments}
            couponCode={cart.couponCode}
            couponInput={coupon.input}
            couponError={coupon.error}
            couponBusy={coupon.busy}
            error={error}
            onZone={cartActions.setZone}
            onCouponInput={coupon.change}
            onApplyCoupon={coupon.apply}
            onRemoveCoupon={cartActions.removeCoupon}
          />
          {extras.length > 0 && <CartUpsell products={extras} onAdd={addExtra} className="min-[901px]:hidden" />}
        </aside>
      </div>
    </>
  );
}
