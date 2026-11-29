import { CART_MAX_QUANTITY, SERVER_CART_MAX_QUANTITY } from "@/config/store-cart";
import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import { toPrices } from "@/lib/store-catalog";
import type { CartLine, CartTotals, ServerCartLine } from "@/types/store-cart";
import type { CheckoutItemInput, DeliveryZone } from "@/types/store-checkout";
import type { ProductSummary } from "@/types/store-product";

export const maxCartQuantity = ({ stock }: ProductSummary) =>
  stock === null ? CART_MAX_QUANTITY : Math.min(CART_MAX_QUANTITY, stock);

export const clampCartQuantity = (product: ProductSummary, quantity: number) =>
  Math.max(0, Math.min(maxCartQuantity(product), quantity));

export const findCartLine = (lines: CartLine[], productId: string) =>
  lines.find((line) => line.product.id === productId);

export const cartQuantity = (lines: CartLine[], productId: string) => findCartLine(lines, productId)?.quantity ?? 0;

export const toServerStock = ({ inStock, maxQuantity }: ServerCartLine["product"]) => {
  if (!inStock) return 0;
  return maxQuantity < SERVER_CART_MAX_QUANTITY ? maxQuantity : null;
};

export const fromServerCartLine = (line: ServerCartLine, known?: ProductSummary): CartLine => ({
  product: {
    id: line.product.id,
    slug: line.product.slug,
    name: line.product.name,
    image: known?.image ?? line.product.image ?? PRODUCT_IMAGE_FALLBACK,
    ...toPrices({ price: line.regularPrice, discountPrice: line.unitPrice }),
    stock: toServerStock(line.product),
  },
  quantity: line.quantity,
  issue: line.issue,
});

export const lineTotal = ({ product, quantity }: CartLine) => product.price * quantity;

export const lineSaving = ({ product, quantity }: CartLine) =>
  product.oldPrice ? (product.oldPrice - product.price) * quantity : 0;

export const toCheckoutItems = (lines: CartLine[]): CheckoutItemInput[] =>
  lines.map(({ product, quantity }) => ({ productId: product.id, quantity }));

export function cartTotals(lines: CartLine[]): CartTotals {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const regular = lines.reduce((sum, { product, quantity }) => sum + (product.oldPrice || product.price) * quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  return { count, regular, subtotal, discount: regular - subtotal };
}

export function cartSummary(lines: CartLine[], zone: DeliveryZone | null) {
  const totals = cartTotals(lines);
  const shipping = zone ? zone.charge : 0;
  return {
    ...totals,
    shipping,
    total: totals.subtotal + shipping,
  };
}

export const pluralItems = (count: number) => `${count} item${count === 1 ? "" : "s"}`;

export const firstName = (name: string) => (name || "friend").trim().split(" ")[0];

export type CartSummaryTotals = ReturnType<typeof cartSummary>;
