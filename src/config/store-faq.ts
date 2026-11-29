import type { FaqCategory, FaqTopic } from "@/types/store-faq";

export const FAQ_CATEGORIES: FaqCategory[] = [
  { value: "All", icon: "grid" },
  { value: "Delivery", icon: "truck" },
  { value: "Payment", icon: "cash" },
  { value: "Products", icon: "box" },
  { value: "Returns", icon: "refresh" },
  { value: "Gifting", icon: "gift" },
];

export const FAQ_TOPICS: FaqTopic[] = ["Delivery", "Payment", "Products", "Returns", "Gifting"];

export const FAQ_SEARCH_PLACEHOLDER = "Search e.g. delivery charge, bKash, melted";
