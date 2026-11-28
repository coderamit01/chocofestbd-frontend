"use client";

import { cartActions, useCartSummary, useStoreCart } from "@/hooks/use-store-cart";
import { CartEmpty } from "./cart-empty";
import { CartLineItem } from "./cart-line-item";
import { CartSummary } from "./cart-summary";
import { DrawerHeader } from "./drawer-header";
import { useHeader } from "./header-provider";
import { Scrim } from "./scrim";
import { SideDrawer } from "./side-drawer";
import { useOverlay } from "./use-overlay";

export function CartDrawer() {
  const { panel, closePanel } = useHeader();
  const { items, zone } = useStoreCart();
  const summary = useCartSummary();
  const open = panel === "cart";
  const closeRef = useOverlay<HTMLButtonElement>(open, closePanel);

  if (!open) return null;

  return (
    <>
      <Scrim onClick={closePanel} />
      <SideDrawer side="right" aria-label="Your cart">
        <DrawerHeader closeLabel="Close cart" onClose={closePanel} closeRef={closeRef} className="px-5 py-[18px]">
          <b className="font-bold">
            Your cart <span className="text-xs font-medium text-ink-3">({summary.count} items)</span>
          </b>
        </DrawerHeader>
        <div className="flex-1 overflow-auto px-5 py-2">
          {items.map((line) => (
            <CartLineItem
              key={line.product.id}
              line={line}
              onNavigate={closePanel}
              onQuantityChange={(quantity) => cartActions.setQuantity(line.product.id, quantity)}
              onRemove={() => cartActions.remove(line.product.id)}
            />
          ))}
          {items.length === 0 && <CartEmpty onNavigate={closePanel} />}
        </div>
        {items.length > 0 && <CartSummary zone={zone} summary={summary} onNavigate={closePanel} />}
      </SideDrawer>
    </>
  );
}
