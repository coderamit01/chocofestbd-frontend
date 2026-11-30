"use client";

import { useCartCount } from "@/hooks/use-store-cart";
import { HeaderActionButton } from "./header-action";
import { useHeader } from "./header-provider";

export function CartAction() {
  const { panel, openPanel } = useHeader();
  const count = useCartCount();
  const label = `Cart, ${count} items`;

  return (
    <HeaderActionButton
      icon="cart"
      label="Cart"
      badge={count}
      aria-label={label}
      aria-expanded={panel === "cart"}
      onClick={() => openPanel("cart")}
    />
  );
}
