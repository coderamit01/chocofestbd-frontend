import type { IconName } from "@/components/shared/icon";

export type FaqTopic = "Delivery" | "Payment" | "Products" | "Returns" | "Gifting";

export type FaqFilter = FaqTopic | "All";

export type FaqCategory = {
  value: FaqFilter;
  icon: IconName;
};

export type FaqEntry = {
  id: string;
  topic: FaqTopic | null;
  question: string;
  answer: string;
};

export type PublicFaq = FaqEntry & { sortOrder: number };
