import type { FaqTopic } from "@/types/store-faq";

export type Faq = {
  id: string;
  question: string;
  answer: string;
  topic: FaqTopic | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FaqFormValues = {
  question: string;
  answer: string;
  topic: FaqTopic | null;
  isActive: boolean;
};

export type FaqPayload = FaqFormValues & { sortOrder?: number };
