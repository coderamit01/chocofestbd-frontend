import { productEditPath } from "@/config/products";
import type { SeoIssue, SeoItemType } from "@/types/seo-health";

export const SEO_ISSUES: { value: SeoIssue; label: string }[] = [
  { value: "duplicate-title", label: "Same title as another product" },
  { value: "no-description", label: "No description" },
  { value: "no-image", label: "No image" },
  { value: "weak-alt", label: "Unclear banner title" },
  { value: "weak-meta", label: "Meta description missing or short" },
];

export const SEO_ISSUE_LABELS = Object.fromEntries(SEO_ISSUES.map(({ value, label }) => [value, label])) as Record<SeoIssue, string>;

export const SEO_ITEM_LABELS: Record<SeoItemType, string> = {
  product: "Product",
  category: "Category",
  brand: "Brand",
  banner: "Banner",
};

export const SEO_ITEM_PATHS: Record<SeoItemType, (id: string) => string> = {
  product: productEditPath,
  category: () => "/admin/categories",
  brand: () => "/admin/brands",
  banner: () => "/admin/banners",
};
