import { SETTINGS_TAB_VALUES } from "@/config/settings";
import type { ImageSettingGroup, MobileWallet, SettingGroupView, SettingImages, SettingsTab, SettingValues } from "@/types/setting";

export const parseSettingsTab = (value: string | string[] | undefined): SettingsTab => {
  const tab = Array.isArray(value) ? value[0] : value;
  return SETTINGS_TAB_VALUES.includes(tab as SettingsTab) ? (tab as SettingsTab) : "general";
};

export function toSettingsState(groups: SettingGroupView[]) {
  const byGroup = Object.fromEntries(groups.map((group) => [group.group, group]));
  const values = Object.fromEntries(
    (["general", "numbering", "payment", "notifications", "seo", "social", "storefront", "legal"] as const).map((key) => [key, byGroup[key]?.value])
  ) as SettingValues;

  const images = Object.fromEntries(
    (["general", "seo"] as ImageSettingGroup[]).map((key) => [key, byGroup[key]?.images ?? {}])
  ) as SettingImages;

  return { values, images };
}

export const socialHandle = (url: string, prefix: string) =>
  url.replace(/^https?:\/\/(www\.)?/i, "").replace(new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\/]/g, "\$&")}`, "i"), "").replace(/\/$/, "");

export const socialUrl = (handle: string, prefix: string) => (handle.trim() ? `https://${prefix}${handle.trim()}` : "");

export const isBdPhone = (value: string) => /^01[3-9]\d{8}$/.test(value);

export const walletNumberInvalid = (wallet: MobileWallet) => wallet.enabled && !!wallet.accountNumber && !isBdPhone(wallet.accountNumber);

export const walletNeedsNumber = (wallet: MobileWallet) => wallet.enabled && (!wallet.accountNumber || walletNumberInvalid(wallet));

export const settingsNeedingAttention = (values: SettingValues): Partial<Record<SettingsTab, boolean>> => ({
  payment: [values.payment.bkash, values.payment.nagad, values.payment.rocket].some(walletNeedsNumber),
  // Hidden from Google: easy to forget before launch
  seo: !values.seo.allowIndexing,
  pages: Object.values(values.legal).some((text) => !String(text ?? "").trim()),
});

const STORE_TIME = { timeZone: "Asia/Dhaka" } as const;
const dayKey = (date: Date) => date.toLocaleDateString("en-CA", STORE_TIME);

/** "updated today, 6:00 AM" / "updated yesterday, …" / "updated 28 Nov, …" */
export const sitemapUpdatedLabel = (iso: string, now = new Date()) => {
  const date = new Date(iso);
  const time = date.toLocaleTimeString("en-US", { ...STORE_TIME, hour: "numeric", minute: "2-digit" });
  const yesterday = new Date(now.getTime() - 86_400_000);
  const day =
    dayKey(date) === dayKey(now)
      ? "today"
      : dayKey(date) === dayKey(yesterday)
        ? "yesterday"
        : date.toLocaleDateString("en-GB", { ...STORE_TIME, day: "numeric", month: "short" });
  return `updated ${day}, ${time}`;
};
