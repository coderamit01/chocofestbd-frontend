import { STORE_SITE_URL } from "@/config/site";
import { REVIEW_AVATAR_COLORS } from "@/config/store-product-detail";
import { productHref } from "@/lib/store-product";
import { formatTaka, pickByHash } from "@/lib/utils";
import type { ProductDetail, ProductRef, ProductSummary } from "@/types/store-product";
import type { ProductStockState } from "@/types/store-product-detail";

export const categoryHref = (category: ProductRef) => `/category/${category.slug}`;

export const brandHref = (brand: ProductRef) => `/brand/${brand.slug}`;

export const productShareUrl = (product: ProductSummary) => `${STORE_SITE_URL}${productHref(product)}`;

export const productSavings = ({ price, oldPrice }: ProductSummary) => (oldPrice ? oldPrice - price : 0);

export function productStockState({ stock, lowStockThreshold }: ProductDetail): ProductStockState {
  if (stock === 0) return { label: "Out of stock", tone: "out" };
  if (stock !== null && stock <= lowStockThreshold) return { label: `Only ${stock} left`, tone: "low" };
  return { label: "In stock", tone: "ok" };
}

export const productBreadcrumbs = ({ name, category }: ProductDetail) => [
  { label: "Home", href: "/" },
  ...(category?.parent ? [{ label: category.parent.name, href: categoryHref(category.parent) }] : []),
  ...(category ? [{ label: category.name, href: categoryHref(category) }] : []),
  { label: name },
];

type WhatsappTarget = { number: string; storeName: string };

export const whatsappOrderHref = ({ number, storeName }: WhatsappTarget, product: ProductSummary, sku: string | null, quantity: number) => {
  const message = [
    `Hello! ${storeName}, I'm interested in:`,
    `Product: ${product.name}`,
    `Quantity: ${quantity}`,
    `Price: ${formatTaka(product.price * quantity)}`,
    ...(sku ? [`SKU: ${sku}`] : []),
    `Product URL: ${productShareUrl(product)}`,
  ].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const reviewAvatarColor = (name: string) => pickByHash(name, REVIEW_AVATAR_COLORS);

export const reviewStars = (rating: number) => "★".repeat(rating) + "☆".repeat(5 - rating);
