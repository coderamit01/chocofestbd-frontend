import type { PolicyCopy } from "@/types/store-policy";

export const POLICY_EMPTY_TEXT = "We’re updating this page. Please contact us if you have a question in the meantime.";

export const RETURNS_POLICY: PolicyCopy = {
  legalKey: "returnPolicy",
  title: "Return & refund policy",
  description: "How returns, replacements, refunds and cancellations work at ChocoFest BD.",
  kicker: "Policy",
  lead: "We want every box to arrive perfect. If it doesn’t, we make it right — quickly.",
  helpTitle: "Questions about a return?",
};

export const PRIVACY_POLICY: PolicyCopy = {
  legalKey: "privacyPolicy",
  title: "Privacy policy",
  description: "What personal information ChocoFest BD collects, why, and how we keep it safe.",
  kicker: "Policy",
  lead: "We only collect what we need to deliver your chocolates, and we never sell your data.",
  helpTitle: "Questions about your data?",
};

export const TERMS_POLICY: PolicyCopy = {
  legalKey: "terms",
  title: "Terms & conditions",
  description: "The terms that apply when you browse and order from ChocoFest BD.",
  kicker: "Policy",
  lead: "The simple rules that apply when you shop with us.",
  helpTitle: "Questions about these terms?",
};

export const DELIVERY_POLICY: PolicyCopy = {
  legalKey: "deliveryPolicy",
  title: "Delivery policy",
  description: "Delivery areas, charges and timings for ChocoFest BD orders.",
  kicker: "Policy",
  lead: "How and when your order reaches you, anywhere in Bangladesh.",
  helpTitle: "Questions about delivery?",
};
