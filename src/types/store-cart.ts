import type { DeliveryZone, StoreOrder } from "@/types/store-checkout";
import type { ProductSummary } from "@/types/store-product";

export type CartLine = {
  product: ProductSummary;
  quantity: number;
  issue?: string | null;
};

export type ServerCartLine = {
  id: string;
  quantity: number;
  unitPrice: string;
  regularPrice: string;
  lineTotal: string;
  isAvailable: boolean;
  issue: string | null;
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    image: string | null;
    inStock: boolean;
    maxQuantity: number;
  };
};

export type ServerCart = {
  items: ServerCartLine[];
  itemCount: number;
  totalQuantity: number;
  subtotal: string;
  canCheckout: boolean;
};

export type ServerCartMerge = {
  added: number;
  updated: number;
  skipped: number;
  cart: ServerCart;
};

export type CartZone = DeliveryZone | null;

export type PlacedOrder = {
  order: StoreOrder;
  estimatedDays: string | null;
  guest: boolean;
  settled: boolean;
};

export type CartState = {
  userId: string | null;
  ready: boolean;
  items: CartLine[];
  saved: ProductSummary[];
  removed: CartLine | null;
  zone: CartZone;
  couponCode: string;
  order: PlacedOrder | null;
};

export type CartTotals = {
  count: number;
  regular: number;
  subtotal: number;
  discount: number;
};
