import type { RefreshMinutes } from "@/types/integration";

export const REFRESH_OPTIONS: { value: `${RefreshMinutes}`; label: string }[] = [
  { value: "15", label: "15 min" },
  { value: "30", label: "30 min" },
  { value: "60", label: "1 hour" },
];

export const INTEGRATION_PATTERNS = {
  gaMeasurementId: /^G-[A-Z0-9]{6,12}$/,
  gaPropertyId: /^\d{6,15}$/,
  gscSite: /^(sc-domain:[a-z0-9.-]+\.[a-z]{2,}|https?:\/\/\S+\/)$/i,
  gscVerification: /^(google-site-verification[=:]\s*|<meta\b.*content=["'][\w-]{10,100}["'].*>|[\w-]{10,100}$)/i,
  metaPixelId: /^\d{15,16}$/,
  metaAdAccountId: /^act_\d{5,20}$/,
};
