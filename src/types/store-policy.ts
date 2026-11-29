import type { LegalSettings } from "@/types/setting";

export type PolicySection = {
  id: string;
  title: string;
  html: string;
};

export type PolicyCopy = {
  legalKey: keyof LegalSettings;
  title: string;
  description: string;
  kicker: string;
  lead: string;
  helpTitle: string;
};

export type StorePolicy = PolicyCopy & {
  intro: string;
  sections: PolicySection[];
  updated: string;
  helpText: string;
};
