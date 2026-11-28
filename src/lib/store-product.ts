import type { ProductSummary } from "@/types/store-product";

export const productHref = (product: ProductSummary) => `/product/${product.slug}`;

export const discountPercent = ({ price, oldPrice }: ProductSummary) =>
  oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;

export const isInStock = ({ stock }: ProductSummary) => stock === null || stock > 0;

export const isLowStock = ({ stock }: ProductSummary) => stock !== null && stock > 0 && stock < 10;
