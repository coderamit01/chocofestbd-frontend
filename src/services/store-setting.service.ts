import { cacheLife, cacheTag } from "next/cache";
import { EMPTY_LEGAL_PAGES, EMPTY_STORE_SETTINGS, STORE_SETTINGS_TAG } from "@/config/store-settings";
import { apiRequest } from "@/lib/api-client";
import type { PublicLegalPages, PublicStoreSettings } from "@/types/store-settings";

const withDefaults = (data: Partial<PublicStoreSettings> | undefined): PublicStoreSettings => ({
  general: { ...EMPTY_STORE_SETTINGS.general, ...data?.general },
  social: { ...EMPTY_STORE_SETTINGS.social, ...data?.social },
  seo: { ...EMPTY_STORE_SETTINGS.seo, ...data?.seo },
  tracking: { ...EMPTY_STORE_SETTINGS.tracking, ...data?.tracking },
  paymentMethods: data?.paymentMethods ?? EMPTY_STORE_SETTINGS.paymentMethods,
  storefront: { ...EMPTY_STORE_SETTINGS.storefront, ...data?.storefront },
  menus: { ...EMPTY_STORE_SETTINGS.menus, ...data?.menus },
  shopByCategory: { ...EMPTY_STORE_SETTINGS.shopByCategory, ...data?.shopByCategory },
});

export async function getStoreSettings(): Promise<PublicStoreSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_SETTINGS_TAG);

  try {
    const { data } = await apiRequest<Partial<PublicStoreSettings>>("/settings");
    return withDefaults(data);
  } catch {
    return EMPTY_STORE_SETTINGS;
  }
}

export async function getLegalPages(): Promise<PublicLegalPages> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_SETTINGS_TAG);

  try {
    const { data } = await apiRequest<Partial<PublicLegalPages>>("/settings/legal");
    return { ...EMPTY_LEGAL_PAGES, ...data };
  } catch {
    return EMPTY_LEGAL_PAGES;
  }
}
