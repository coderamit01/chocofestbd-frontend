export type SeoItemType = "product" | "category" | "brand" | "banner";

export type SeoIssue = "no-description" | "weak-meta" | "duplicate-title" | "no-image" | "weak-alt";

export type SeoHealthItem = {
  type: SeoItemType;
  id: string;
  name: string;
  issues: SeoIssue[];
};
