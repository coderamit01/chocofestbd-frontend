import type { BadgeVariant } from "@/components/ui/badge";
import { BOUGHT_TOGETHER_LOW_STOCK } from "@/config/products";
import { STATUS_BADGES } from "@/config/status-badges";
import { dhakaSlashDateTime } from "@/lib/dhaka-time";
import { formatTaka } from "@/lib/utils";
import type { AdminProduct } from "@/types/product";

export { monogram as productMonogram, monogramTint as productTint } from "@/lib/monogram";

export const productPrice = (product: AdminProduct) => {
  const sale = product.discountPrice !== null && Number(product.discountPrice) > 0;
  return {
    now: formatTaka(sale ? product.discountPrice! : product.price),
    was: sale ? formatTaka(product.price) : null,
  };
};

export const isLowStock = (product: AdminProduct) =>
  product.manageStock && product.stock > 0 && product.stock <= (product.lowStockThreshold ?? 0);

export const productStock = (product: AdminProduct): { label: string; variant: BadgeVariant } => {
  const out = product.manageStock ? product.stock <= 0 : product.stockStatus === "OUT_OF_STOCK";

  if (out) return { label: "Out of stock", variant: "danger" };
  if (!product.manageStock) return { label: "In stock", variant: "neutral" };
  if (isLowStock(product)) return { label: `${product.stock} · Low`, variant: "warning" };
  return { label: `${product.stock} in stock`, variant: "neutral" };
};

export const productStatus = (product: AdminProduct): { label: string; variant: BadgeVariant } =>
  product.deletedAt ? { label: "In trash", variant: "danger" } : STATUS_BADGES.product[product.status];

export const productRating = (product: AdminProduct) => {
  const rating = Number(product.averageRating);
  return rating > 0 ? rating.toFixed(1) : "—";
};

export const productDate = (product: AdminProduct) =>
  product.status === "ACTIVE"
    ? { label: "Published", value: dhakaSlashDateTime(product.createdAt) }
    : { label: "Last modified", value: dhakaSlashDateTime(product.updatedAt) };

type StockFields = Pick<AdminProduct, "manageStock" | "stock" | "stockStatus">;

export const isSoldOut = (product: StockFields) =>
  product.manageStock ? product.stock <= 0 : product.stockStatus === "OUT_OF_STOCK";

export const boughtTogetherStock = (product: StockFields): { label: string; variant: BadgeVariant } | null => {
  if (isSoldOut(product)) return { label: "Out of stock", variant: "danger" };
  if (product.manageStock && product.stock < BOUGHT_TOGETHER_LOW_STOCK) return { label: "Low stock", variant: "warning" };
  return null;
};

export const sellingPrice = (product: Pick<AdminProduct, "price" | "discountPrice">) =>
  product.discountPrice !== null && Number(product.discountPrice) > 0 ? Number(product.discountPrice) : Number(product.price);
