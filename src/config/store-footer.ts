import type { IconName } from "@/components/shared/icon";
import type { SocialSettings } from "@/types/setting";
import type { FooterLink, FooterPaymentMethod } from "@/types/store-footer";

export const FOOTER_DEVELOPER = { name: "Amit", href: "https://www.linkedin.com/in/procoderamit/" };

export const FOOTER_SOCIAL_LINKS: { key: keyof SocialSettings; label: string; icon: IconName }[] = [
  { key: "facebook", label: "Facebook", icon: "facebook" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
  { key: "tiktok", label: "TikTok", icon: "tiktok" },
];

export const FOOTER_PAYMENT_STYLES: Record<string, FooterPaymentMethod> = {
  BKASH: { label: "bKash", color: "#e2136e" },
  NAGAD: { label: "Nagad", color: "#f6921e" },
  ROCKET: { label: "Rocket", color: "#8c3494" },
  BANK_TRANSFER: { label: "Bank", color: "#1a1f71" },
  COD: { label: "COD", icon: "cash" },
};

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Returns", href: "/returns" },
];
