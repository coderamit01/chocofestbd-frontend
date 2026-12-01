import type { IconName } from "@/components/shared/icon";
import type { AnalyticsRange, AnalyticsSource } from "@/types/analytics";
import type { MetricTone } from "@/types/metric";
import type { UserRole } from "@/types/auth";

export const ANALYTICS_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN"];

export const ANALYTICS_TABS: { value: AnalyticsSource; label: string; dot: string }[] = [
  { value: "web", label: "Website traffic", dot: "#ee5615" },
  { value: "search", label: "Google search", dot: "#2f5fb3" },
  { value: "meta", label: "Meta ads & pixel", dot: "#1877f2" },
];

export const ANALYTICS_RANGES: { value: `${AnalyticsRange}`; label: string }[] = [
  { value: "7", label: "7 days" },
  { value: "28", label: "28 days" },
  { value: "90", label: "90 days" },
];

export const ANALYTICS_DEFAULT_RANGE: AnalyticsRange = 28;

export type KpiFormat = "number" | "percent" | "money" | "decimal" | "multiplier";

/** `invert`: lower is better, so a drop shows in green. */
export const ANALYTICS_KPIS: Record<string, { label: string; icon: IconName; tone: MetricTone; format: KpiFormat; invert?: boolean }> = {
  users: { label: "Users", icon: "user", tone: "brand", format: "number" },
  sessions: { label: "Sessions", icon: "trend", tone: "sky", format: "number" },
  engagementRate: { label: "Engagement rate", icon: "clock", tone: "mint", format: "percent" },
  conversionRate: { label: "Conversion rate", icon: "cart", tone: "amber", format: "percent" },
  clicks: { label: "Total clicks", icon: "search", tone: "brand", format: "number" },
  impressions: { label: "Impressions", icon: "eye", tone: "sky", format: "number" },
  ctr: { label: "Average CTR", icon: "percent", tone: "mint", format: "percent" },
  position: { label: "Average position", icon: "trend", tone: "amber", format: "decimal", invert: true },
  spend: { label: "Amount spent", icon: "cash", tone: "brand", format: "money" },
  purchases: { label: "Purchases", icon: "cart", tone: "mint", format: "number" },
  costPerPurchase: { label: "Cost per purchase", icon: "payments", tone: "sky", format: "money", invert: true },
  roas: { label: "ROAS", icon: "trend", tone: "amber", format: "multiplier" },
};

export const ANALYTICS_CHARTS: Record<Exclude<AnalyticsSource, "meta">, { title: string; series: string; source: string }> = {
  web: { title: "Users per day", series: "Users", source: "Google Analytics 4" },
  search: { title: "Google clicks per day", series: "Clicks", source: "Google Search Console" },
};

export const ANALYTICS_SWATCHES = ["#ee5615", "#3d1104", "#e59a12", "#2f8f8a", "#b9aca4"];

export const META_FUNNEL_LABELS: Record<string, string> = {
  PageView: "Page views",
  ViewContent: "Viewed product",
  AddToCart: "Added to cart",
  InitiateCheckout: "Started checkout",
  Purchase: "Purchased",
};

export const INTEGRATIONS_SETTINGS_PATH = "/admin/settings?tab=integrations";
